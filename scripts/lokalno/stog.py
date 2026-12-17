"""stog: lokalni stog Ducture za graditelja (izmišljeni podaci, samo lokalno).

Upotreba (C:\\Python314\\python.exe, PYTHONIOENCODING=utf-8):
  stog.py status                 RAM, portovi, Docker, iz kojeg stabla rade SRV i WEB i
                                 koliko su commita iza svoje baze (zastarjela kopija daje
                                 „Stranica ne postoji” za rute koje su u bazi već spojene)
  stog.py start <stablo> [--local-iz <stablo>] [--seed redovni --web <web-stablo>] [--pdf]
                                 pokreće `pnpm lokalno` u stablu i ostaje u prvom planu;
                                 pokreći kao pozadinski Bash zadatak (odvojeni proces tiho umre).
                                 --seed redovni: podaci kao u CI poslu sistem (WEB sistem.yml):
                                 nova baza ductus_redovni, migracije i seed.sql (pnpm lokalno),
                                 pa e2e/sistem/seed-int04.sql iz WEB stabla preko psql u spremniku
                                 --pdf: pinani Gotenberg 8.40.0 na 127.0.0.1:8095 (slika mora biti lokalno,
                                 alat je ne preuzima) i SRV-u DUCTURA_PDF_RENDERER_ORIGIN; bez toga PDF izvoz daje 503
  stog.py upit "<sql>" [...]     upit u glavnu bazu stoga, samo za čitanje (READ ONLY transakcija)
  stog.py stop <port> [...]      gasi stablo procesa koji sluša na portu, samo ako radi iz stabla
                                 pod _lokalno (TaskStop na Windowsu ostavi `next start` živim)
  stog.py docker-upali           pali Docker Desktop i kontejner baze (start to radi sam)
  stog.py docker-ugasi           gasi kontejner baze i Docker Desktop kad stog ne radi
  stog.py samotest               provjera čistih funkcija

Status provjerava i Preloader: stablo na 3100 mora sadržavati granu Preloadera koju WEB-ov
posao sistem uzima (`preloader_ref` iz .github/workflows/sistem.yml stabla na 5173). Stari edge
šalje /aplikacija na staru putanju i sistemski testovi padnu s 404.

Pravila ugrađena u alat:
  - lozinka baze čita se iz compose.yaml u memoriju i ide samo u okolinu procesa; nikad se ne ispisuje
  - start traži >= 4 GB slobodnog RAM-a i slobodan port 4000
  - pnpm je uvijek verzija koju stablo pina (packageManager, inače pnpm/action-setup u CI-ju),
    iz corepack cachea, nikad globalni (pnpm 11 ruši WEB stablo na pnpm 10)
  - lokalni S3 (.local) mora biti prava mapa, ne spojnica; --local-iz radi pravu kopiju
  - Daniel 27. 11.: kad stog ne radi, Docker se gasi; start ga pali sam
  - docker-ugasi odbija ako radi ijedan port stoga, ako bazu koristi neki klijent ili ako
    radi neki drugi kontejner; alat ne zaustavlja procese koje nije pokrenuo
  - --seed redovni briše i stvara samo bazu ductus_redovni; ostale baze (ductus, ductus_legal,
    ductus_pr693_2511) nikad ne dira i upisuje samo seed-int04.sql iz WEB stabla
"""
from __future__ import annotations

import ctypes
import json
import os
import re
import shutil
import socket
import subprocess
import tempfile
import sys
import time
import urllib.request
from pathlib import Path

# Radna stabla i stanje stoga su izvan repoa: DUCTURA_LOKALNO (zadano D:\Ductura\_lokalno).
LOKALNO = Path(os.environ.get("DUCTURA_LOKALNO", r"D:\Ductura\_lokalno"))
ALATI = LOKALNO / "_alati"
STANJE = ALATI / "stanje.json"
IZLAZ = ALATI / "izlaz"
PORTOVI = {4000: "SRV", 3100: "Preloader", 8000: "Edge", 5173: "WEB", 54329: "baza (postgres-main)", 8090: "lažni OIDC"}
HTTP = {8000: "/", 3100: "/"}
# Daniel 27. 11.: jednokratno niži prag uz STOG_MIN_RAM_START_GB (ne ispod 1,5 GB)
MIN_RAM_START_GB = max(1.5, float(os.environ.get("STOG_MIN_RAM_START_GB", "4.0")))
MIN_RAM_GB = 1.5
# Baza grane iz koje radna stabla stoga moraju biti svježa.
# Daniel 29. 11.: migracija je u mainu, sabirne grane migracija/kopija-ductus-* su arhiva.
BAZE = {"SRV": "main", "WEB": "main"}
# --seed redovni: zasebna baza koju alat smije obrisati i ponovno stvoriti.
BAZA_REDOVNI = "ductus_redovni"
NEDIRATI_BAZE = {"ductus", "ductus_legal", "ductus_pr693_2511", "postgres", "template0", "template1"}
SEED_INT04 = Path("e2e") / "sistem" / "seed-int04.sql"


def slobodni_ram_gb() -> float:
    class MS(ctypes.Structure):
        _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong), ("ullTotalPhys", ctypes.c_ulonglong),
                    ("ullAvailPhys", ctypes.c_ulonglong), ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
                    ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong), ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]
    m = MS()
    m.dwLength = ctypes.sizeof(MS)
    ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
    return m.ullAvailPhys / 1024**3


def port_otvoren(port: int) -> bool:
    """Sluša li netko lokalno na portu, preko IPv4 ili IPv6 (next sluša na [::], edge na 127.0.0.1)."""
    for obitelj, adresa in ((socket.AF_INET, "127.0.0.1"), (socket.AF_INET6, "::1")):
        try:
            with socket.socket(obitelj, socket.SOCK_STREAM) as s:
                s.settimeout(1.5)
                if s.connect_ex((adresa, port)) == 0:
                    return True
        except OSError:
            continue
    return False


def http_status(port: int, path: str) -> str:
    try:
        with urllib.request.urlopen(f"http://localhost:{port}{path}", timeout=8) as r:
            return str(r.status)
    except urllib.error.HTTPError as e:
        return str(e.code)
    except Exception as e:  # noqa: BLE001
        return type(e).__name__


def lozinka_baze(stablo: Path) -> str:
    """POSTGRES_PASSWORD iz bloka postgres-main u compose.yaml. Vraća se pozivatelju, nikad se ne ispisuje."""
    tekst = (stablo / "compose.yaml").read_text(encoding="utf-8")
    blok = re.search(r"^  postgres-main:\n(.*?)(?=^  \S)", tekst, re.S | re.M)
    if blok is None:
        raise SystemExit("compose.yaml: nema bloka postgres-main")
    m = re.search(r"^\s+POSTGRES_PASSWORD:\s*\"?([^\"\n]+?)\"?\s*$", blok.group(1), re.M)
    if m is None:
        raise SystemExit("compose.yaml: nema POSTGRES_PASSWORD u postgres-main")
    return m.group(1)


# Corepack cache: %LOCALAPPDATA%\node\corepack (or COREPACK_HOME), layout v1/pnpm/<version>/bin/pnpm.cjs.
PNPM_CACHE = Path(os.environ.get("COREPACK_HOME") or Path(os.environ.get("LOCALAPPDATA", "")) / "node" / "corepack") / "v1" / "pnpm"


def pnpm_verzija(package_json: str) -> str | None:
    """pnpm version pinned in `packageManager` ("pnpm@10.33.0", optionally "+sha512..."); None otherwise."""
    try:
        pm = json.loads(package_json).get("packageManager")
    except (ValueError, AttributeError):
        return None
    m = re.fullmatch(r"pnpm@(\d+\.\d+\.\d+)(?:\+[\w.-]+)?", pm) if isinstance(pm, str) else None
    return m.group(1) if m else None


def pnpm_ci_verzije(workflows: list[str]) -> set[str]:
    """Versions given to pnpm/action-setup in CI workflows (WEB pins pnpm only there, without packageManager)."""
    uzorak = r"pnpm/action-setup@[^\n]*\n\s*with:\s*\{?\s*version:\s*['\"]?(\d+\.\d+\.\d+)"
    return {m for w in workflows for m in re.findall(uzorak, w)}


def pnpm_verzija_stabla(stablo: Path) -> tuple[str | None, str]:
    """(version, source): packageManager first, else the single version pinned in .github/workflows."""
    pj = stablo / "package.json"
    v = pnpm_verzija(pj.read_text(encoding="utf-8")) if pj.is_file() else None
    if v is not None:
        return v, "packageManager"
    tokovi = sorted((stablo / ".github" / "workflows").glob("*.y*ml"))
    ci = pnpm_ci_verzije([f.read_text(encoding="utf-8") for f in tokovi])
    if len(ci) == 1:
        return ci.pop(), "CI"
    if ci:
        return None, f"{stablo.name}: CI pina više verzija pnpm-a ({', '.join(sorted(ci))})"
    return None, f"{stablo.name}: nema packageManager pnpm@x.y.z ni verzije u pnpm/action-setup"


def pnpm_zapreka(stablo: Path, cache: Path | None = None) -> str | None:
    """Why the tree's pinned pnpm cannot run here, or None. Never falls back to the global pnpm:
    pnpm 11 against a pnpm 10 tree aborts on `node_modules` purge (ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY)."""
    v, izvor = pnpm_verzija_stabla(stablo)
    if v is None:
        return izvor
    cjs = (cache or PNPM_CACHE) / v / "bin" / "pnpm.cjs"
    if not cjs.is_file():
        return f"pnpm {v} ({izvor} stabla {stablo.name}) nije u {cjs.parent.parent.parent}; alat ga ne preuzima"
    return None


def pnpm_put(stablo: Path, cache: Path | None = None) -> dict[str, str]:
    """PATH with a `pnpm` shim for the version the tree pins (same as CI) in front,
    so nested `pnpm` calls in package scripts get the same version. Raises SystemExit if missing."""
    razlog = pnpm_zapreka(stablo, cache)
    if razlog is not None:
        raise SystemExit(f"ODBIJENO: {razlog}")
    v, _ = pnpm_verzija_stabla(stablo)
    cjs = (cache or PNPM_CACHE) / v / "bin" / "pnpm.cjs"
    node = shutil.which("node") or "node"
    shim = ALATI / f"pnpm-{v}"
    shim.mkdir(parents=True, exist_ok=True)
    (shim / "pnpm.cmd").write_text(f'@echo off\r\n"{node}" "{cjs}" %*\r\n', encoding="utf-8", newline="")
    (shim / "pnpm").write_text(f'#!/bin/sh\nexec "{node}" "{cjs}" "$@"\n', encoding="utf-8", newline="")
    return {"PATH": str(shim) + os.pathsep + os.environ.get("PATH", "")}


def stablo_iz(ime: str) -> Path:
    p = Path(ime) if Path(ime).is_absolute() else LOKALNO / ime
    if not (p / "compose.yaml").is_file() or not (p / "package.json").is_file():
        raise SystemExit(f"{p}: nije SRV stablo (nema compose.yaml ili package.json)")
    return p


def web_stablo_iz(ime: str) -> Path:
    """WEB tree for --web: only the seed file is read from it, so it needs no compose.yaml."""
    p = Path(ime) if Path(ime).is_absolute() else LOKALNO / ime
    if not (p / "package.json").is_file():
        raise SystemExit(f"{p}: nije WEB stablo (nema package.json)")
    return p


def stablo_iz_naredbe(naredba: str) -> str | None:
    """Ime radnog stabla pod _lokalno iz naredbenog retka procesa (npr. next dev iz g-demo-web)."""
    m = re.search(r"[\\/]_lokalno[\\/]([^\\/\"' ]+)", naredba or "")
    return m.group(1) if m and not m.group(1).startswith("_") else None


# Adrese na kojima sluša stog. Ostale (npr. tailscale na istom portu) nisu stog i alat ih ne dira.
LOKALNE_ADRESE = ("127.0.0.1", "0.0.0.0", "[::1]", "[::]")


def slusaci_iz_netstat(izlaz: str, port: int) -> list[int]:
    """PID-ovi koji slušaju na portu na lokalnoj adresi, iz `netstat -ano` (IPv4 i IPv6), redom bez ponavljanja."""
    pidovi: list[int] = []
    for red in izlaz.splitlines():
        dijelovi = red.split()
        if len(dijelovi) != 5 or dijelovi[0].upper() != "TCP" or dijelovi[3].upper() != "LISTENING":
            continue
        adresa, _, p = dijelovi[1].rpartition(":")
        if p != str(port) or adresa not in LOKALNE_ADRESE or not dijelovi[4].isdigit():
            continue
        pid = int(dijelovi[4])
        if pid not in pidovi:
            pidovi.append(pid)
    return pidovi


def naredba_procesa(pid: int) -> str:
    """Naredbeni redak procesa ili prazno kad se ne može pročitati (samo čitanje)."""
    ps = f"(Get-CimInstance Win32_Process -Filter \"ProcessId={pid}\").CommandLine"
    try:
        r = subprocess.run(["powershell", "-NoProfile", "-Command", ps], capture_output=True, text=True, timeout=30)
    except Exception:  # noqa: BLE001
        return ""
    return " ".join(r.stdout.split())


def slusac(port: int) -> tuple[int, str] | None:
    """PID i naredbeni redak procesa koji sluša na portu na lokalnoj adresi (samo čitanje).

    netstat umjesto Get-NetTCPConnection: ovaj je pod opterećenjem istjecao (30 s) pa je stop javljao
    „nitko ne sluša” za portove koji su slušali, a uzimao je i prvog slušatelja bez obzira na adresu."""
    try:
        r = subprocess.run(["netstat", "-ano"], capture_output=True, text=True, timeout=30)
    except Exception:  # noqa: BLE001
        return None
    pidovi = slusaci_iz_netstat(r.stdout, port)
    if not pidovi:
        return None
    return pidovi[0], naredba_procesa(pidovi[0])


def stablo_na_portu(port: int) -> str | None:
    s = slusac(port)
    return stablo_iz_naredbe(s[1]) if s else None


def web_stablo() -> str | None:
    """Stablo iz kojeg radi WEB: naredbeni redak procesa koji sluša na 5173 (samo čitanje)."""
    return stablo_na_portu(5173)


def preloader_ref(sistem_yml: str) -> str | None:
    """Zadana grana Preloadera u WEB-ovu poslu sistem: `inputs.preloader_ref || '<grana>'`."""
    m = re.search(r"inputs\.preloader_ref\s*\|\|\s*['\"]([^'\"]+)['\"]", sistem_yml)
    return m.group(1) if m else None


def iza_baze(ime: str, baza: str) -> str:
    """Koliko je commita HEAD stabla iza origin/<baza>; dohvaća samo tu granu."""
    stablo = LOKALNO / ime
    if not stablo.is_dir():
        return f"{ime}: ne postoji"
    try:
        subprocess.run(["git", "fetch", "-q", "origin", baza], cwd=stablo, capture_output=True, timeout=90)
        r = subprocess.run(["git", "rev-list", "--count", f"HEAD..origin/{baza}"], cwd=stablo,
                           capture_output=True, text=True, timeout=30)
        n = int(r.stdout.strip())
    except Exception as e:  # noqa: BLE001
        return f"{ime}: svježina nepoznata ({type(e).__name__})"
    return f"{ime}: svjež prema origin/{baza}" if n == 0 else         f"{ime}: UPOZORENJE {n} commita iza origin/{baza}; nove rute iz baze ovdje ne postoje"


def svjezina() -> list[str]:
    """Po jedan redak za SRV i WEB stablo stoga koje radi."""
    redovi = []
    if STANJE.is_file() and port_otvoren(4000):
        ime = json.loads(STANJE.read_text(encoding="utf-8")).get("stablo")
        if ime:
            redovi.append("SRV " + iza_baze(ime, BAZE["SRV"]))
    if port_otvoren(5173):
        ime = web_stablo()
        redovi.append("WEB " + (iza_baze(ime, BAZE["WEB"]) if ime else "stablo nepoznato (proces na 5173 nije pod _lokalno)"))
        if port_otvoren(3100) and ime:
            redovi.append("Preloader " + preloader_svjezina(ime))
    return redovi


def preloader_svjezina(web_ime: str) -> str:
    yml = LOKALNO / web_ime / ".github" / "workflows" / "sistem.yml"
    ref = preloader_ref(yml.read_text(encoding="utf-8")) if yml.is_file() else None
    if ref is None:
        return f"grana nepoznata (nema preloader_ref u {web_ime}/.github/workflows/sistem.yml)"
    ime = stablo_na_portu(3100)
    if ime is None:
        return f"stablo nepoznato (proces na 3100 nije pod _lokalno); WEB sistem uzima {ref}"
    red = iza_baze(ime, ref)
    if "UPOZORENJE" in red:
        red += f" (WEB sistem uzima {ref}: prebaci {ime}, izgradi Preloader i ponovno pokreni Preloader i edge)"
    return red


def je_spojnica(p: Path) -> bool:
    try:
        return p.is_symlink() or bool(os.readlink(p))
    except OSError:
        return False


def status() -> int:
    ram = slobodni_ram_gb()
    print(f"RAM slobodno {ram:.1f} GB" + ("  (ISPOD 1,5 GB)" if ram < MIN_RAM_GB else ""))
    for port, ime in PORTOVI.items():
        otv = port_otvoren(port)
        dod = f" http {http_status(port, HTTP[port])}" if otv and port in HTTP else ""
        print(f"  {port:>5} {ime:<22} {'radi' if otv else '-'}{dod}")
    try:
        d = subprocess.run(["docker", "ps", "--format", "{{.Names}} {{.Status}}"], capture_output=True, text=True, timeout=25)
        imena = [l for l in d.stdout.splitlines() if l.strip()]
        print(f"Docker: {len(imena)} kontejnera" + "".join(f"\n  {l[:70]}" for l in imena))
    except Exception as e:  # noqa: BLE001
        print(f"Docker: nedostupan ({type(e).__name__})")
    if STANJE.is_file():
        s = json.loads(STANJE.read_text(encoding="utf-8"))
        print(f"SRV stablo: {s.get('stablo')}, baza {s.get('baza', 'ductus')}, seed {s.get('seed', 'demo')} (pokrenuto {s.get('pokrenuto')}, log {s.get('log')})")
    else:
        print("SRV stablo: nepoznato (nije pokrenut ovim alatom)")
    for red in svjezina():
        print(red)
    return 0


def opcija(argv: list[str], ime: str) -> str | None:
    if ime not in argv:
        return None
    i = argv.index(ime)
    if i + 1 >= len(argv) or argv[i + 1].startswith("--"):
        raise SystemExit(f"{ime} traži vrijednost")
    return argv[i + 1]


def baza_za_seed(seed: str | None) -> str:
    """Ime baze za SRV: zadano `ductus`, za --seed redovni zasebna ductus_redovni."""
    if seed is None:
        return "ductus"
    if seed != "redovni":
        raise SystemExit(f"nepoznat seed: {seed} (dopušteno: redovni)")
    assert BAZA_REDOVNI not in NEDIRATI_BAZE
    assert BAZE == {"SRV": "main", "WEB": "main"}, "stabla stoga se mjere prema mainu (Daniel 29. 11.)"
    return BAZA_REDOVNI


def baza_stabla(config_ts: str) -> str | None:
    """Fixed database of SRV `pnpm lokalno` (`export const DATABASE = "ductura"`, SRV #1032), or None for older trees."""
    m = re.search(r'export const DATABASE\s*=\s*"([a-z][a-z0-9_]*)"', config_ts)
    return m.group(1) if m else None


def baza_za_stablo(stablo: Path, seed: str | None) -> str:
    """A newer SRV only runs on its own fixed database, so --seed redovni recreates that one."""
    zadana = baza_za_seed(seed)
    cfg = stablo / "scripts" / "lokalno" / "config.ts"
    fiksna = baza_stabla(cfg.read_text(encoding="utf-8")) if cfg.is_file() else None
    if fiksna is None:
        return zadana
    if fiksna in NEDIRATI_BAZE:
        raise SystemExit(f"ODBIJENO: SRV traži bazu {fiksna}, koju alat ne dira")
    return fiksna


# 4. 12.: seed INT-04 visio je 180 s na zaključavanju dok je SRV već radio, pa je TimeoutExpired srušio cijeli stog.py.
# Kratki lock_timeout i statement_timeout (ispod vanjskih 180 s) daju jasnu grešku umjesto visenja.
PGOPTIONS = "-c lock_timeout=30s -c statement_timeout=150s"
SEED_POKUSAJA = 3
DIJAGNOZA_SQL = (
    "select pid, state, wait_event_type, wait_event, now() - query_start as traje, left(query, 200) as upit"
    " from pg_stat_activity where datname = current_database() and pid <> pg_backend_pid() order by query_start;\n"
    "select l.pid, l.locktype, l.mode, l.relation::regclass as relacija, left(a.query, 200) as upit"
    " from pg_locks l left join pg_stat_activity a using (pid) where not l.granted;\n"
)


def psql_naredba(kontejner: str, baza: str) -> list[str]:
    return ["docker", "exec", "-i", "-e", f"PGOPTIONS={PGOPTIONS}", kontejner,
            "psql", "-U", "ductus", "-d", baza, "-v", "ON_ERROR_STOP=1", "-q"]


def psql(kontejner: str, baza: str, ulaz: str) -> subprocess.CompletedProcess:
    """psql preko lokalnog socketa u spremniku (seed-int04.sql to traži), kao CI-jev docker compose exec.
    Piše samo u ductus_redovni; `postgres` služi samo za DROP/CREATE te baze."""
    if baza in NEDIRATI_BAZE - {"postgres"}:
        raise SystemExit(f"ODBIJENO: alat ne piše u bazu {baza}")
    return subprocess.run(psql_naredba(kontejner, baza), input=ulaz, capture_output=True, text=True, encoding="utf-8", timeout=180)


def je_cekanje_locka(stderr: str) -> bool:
    return "lock timeout" in stderr or "lock_timeout" in stderr


def primijeni_seed(ulaz: str, izvrsi, dijagnoza, pokusaja: int = SEED_POKUSAJA) -> str | None:
    """Seed je jedna transakcija, pa je ponovni pokušaj nakon lock_timeouta siguran (prethodni je vraćen).
    Vraća None kad je seed primijenjen, inače poruku. `dijagnoza(razlog)` zapisuje stanje baze prije odustajanja."""
    for i in range(1, pokusaja + 1):
        try:
            r = izvrsi(ulaz)
        except subprocess.TimeoutExpired as e:
            dijagnoza(f"psql nije završio u {e.timeout:.0f} s")
            return f"psql nije završio u {e.timeout:.0f} s"
        if r.returncode == 0:
            return None
        greska = (r.stderr or "").strip()[:300]
        if not je_cekanje_locka(greska) or i == pokusaja:
            dijagnoza(greska)
            return greska
        print(f"seed INT-04 čekao zaključavanje (pokušaj {i}/{pokusaja}), pokušavam ponovno", flush=True)
        time.sleep(5)
    return "nedostižno"


def dijagnoza_baze(kontejner: str, baza: str, log: Path, razlog: str) -> None:
    """Stanje sesija i neodobrenih zaključavanja u log, da idući put znamo na čemu je seed čekao."""
    try:
        r = subprocess.run(psql_naredba(kontejner, baza)[:-1] + ["-X", "-A"], input=DIJAGNOZA_SQL,
                           capture_output=True, text=True, encoding="utf-8", timeout=60)
        stanje = (r.stdout + r.stderr).strip()
    except subprocess.TimeoutExpired:
        stanje = "dijagnoza nije završila u 60 s"
    with open(log, "a", encoding="utf-8") as out:
        out.write(f"\n--- seed INT-04: {razlog}\n{stanje}\n")
    print(f"stanje baze zapisano u {log}", flush=True)


def kontejner_s_portom(redovi: str, port: int = 54329) -> str | None:
    """Iz `docker ps --format {{.Names}}|{{.Ports}}` bira jedini spremnik čiji je port domaćina `port`."""
    uzorak = re.compile(rf"(?:^|[\s,])(?:[\d.]+|\[[^\]]*\]):{port}->")
    imena = sorted({ime for red in redovi.splitlines() if "|" in red
                    for ime, portovi in [red.split("|", 1)] if uzorak.search(" " + portovi)})
    return imena[0] if len(imena) == 1 else None


def kontejner_baze() -> str | None:
    r = subprocess.run(["docker", "ps", "--format", "{{.Names}}|{{.Ports}}"], capture_output=True, text=True, timeout=30)
    return kontejner_s_portom(r.stdout) if r.returncode == 0 else None


def ugasi_stablo(p: subprocess.Popen) -> None:
    """Gasi samo stablo procesa koje je ovaj start pokrenuo."""
    if p.poll() is None:
        subprocess.run(["taskkill", "/PID", str(p.pid), "/T", "/F"], capture_output=True, timeout=60)
        try:
            p.wait(timeout=30)
        except subprocess.TimeoutExpired:
            pass


def cekaj_spremnost(provjera, sekundi: float = 120, korak: float = 2, spavaj=time.sleep, sat=time.monotonic) -> bool:
    """Ponavlja `provjera()` dok ne vrati True ili ne istekne `sekundi`; True ako je spremno."""
    kraj = sat() + sekundi
    while True:
        if provjera():
            return True
        if sat() >= kraj:
            return False
        spavaj(korak)


def postgres_spreman(kontejner: str) -> bool:
    """pg_isready preko lokalnog socketa u spremniku; pri hladnom startu Dockera socket kasni."""
    try:
        r = subprocess.run(["docker", "exec", kontejner, "pg_isready", "-U", "ductus", "-d", "postgres", "-q"],
                           capture_output=True, timeout=30)
    except subprocess.TimeoutExpired:
        return False
    return r.returncode == 0


def pripremi_redovni(kontejner: str, baza: str) -> int:
    if baza in NEDIRATI_BAZE:
        raise SystemExit(f"ODBIJENO: alat ne stvara iznova bazu {baza}")
    if not cekaj_spremnost(lambda: postgres_spreman(kontejner)):
        print(f"ODBIJENO: Postgres u {kontejner} nije spreman ni nakon 120 s (pg_isready)")
        return 1
    r = psql(kontejner, "postgres", f"DROP DATABASE IF EXISTS {baza} WITH (FORCE);\nCREATE DATABASE {baza} OWNER ductus;\n")
    if r.returncode != 0:
        print(f"ODBIJENO: stvaranje baze {baza} nije uspjelo: {r.stderr.strip()[:300]}")
    return r.returncode


def cekaj_srv(p: subprocess.Popen, sekundi: int = 600) -> bool:
    kraj = time.time() + sekundi
    while time.time() < kraj and p.poll() is None:
        try:
            with urllib.request.urlopen("http://127.0.0.1:4000/api/v1/health", timeout=5) as o:
                if o.status == 200:
                    return True
        except Exception:  # noqa: BLE001
            pass
        time.sleep(5)
    return False


# Spremnik compose baze (postgres-main); start ga pali ako je zaustavljen.
BAZA_KONTEJNER_IME = "ductura-server-postgres-main-1"

# start --pdf: lokalni pretvornik za PDF izvoz (SRV DUCTURA_PDF_RENDERER_ORIGIN). Isti digest kao
# SRV .github/workflows/verapdf.yml; alat sliku nikad ne preuzima (preuzimanje traži Danielovo dopuštenje).
GOTENBERG_SLIKA = "gotenberg/gotenberg@sha256:53073e798c8ef39ea2187e44cb67bab77894ea2509100b94c4fe3b461f7b2996"  # 8.40.0
GOTENBERG_IME = "ductura-gotenberg"
GOTENBERG_PORT = 8095
# SRV prihvaća samo točno http://127.0.0.1:<port> (server/downloads/export/pdf/slides-pdf.ts LOOPBACK).
GOTENBERG_ORIGIN = f"http://127.0.0.1:{GOTENBERG_PORT}"
# Treba samo LibreOffice: Chromium, webhook i preuzimanje s URL-a su ugašeni, port je samo na loopbacku.
GOTENBERG_ZASTAVICE = ["--chromium-auto-start=false", "--chromium-disable-routes=true", "--webhook-disable=true",
                       "--api-disable-download-from=true", "--prometheus-disable-collect=true", "--log-level=warn"]


def gotenberg_run_args() -> list[str]:
    return ["run", "-d", "--name", GOTENBERG_IME, "-p", f"127.0.0.1:{GOTENBERG_PORT}:3000",
            "--cap-drop", "ALL", "--security-opt", "no-new-privileges", "--memory", "1g", "--pids-limit", "256",
            GOTENBERG_SLIKA, "gotenberg", *GOTENBERG_ZASTAVICE]


def gotenberg_zdrav() -> bool:
    try:
        with urllib.request.urlopen(f"{GOTENBERG_ORIGIN}/health", timeout=5) as r:
            return r.status == 200
    except Exception:  # noqa: BLE001
        return False


def gotenberg_upali() -> str | None:
    """Pali pretvornik i vraća njegov origin; None kad ga nema (SRV tada za PDF vraća 503)."""
    if subprocess.run(["docker", "image", "inspect", GOTENBERG_SLIKA], capture_output=True, text=True, timeout=60).returncode != 0:
        print("upozorenje: pinana slika Gotenberga nije lokalno; alat je ne preuzima. PDF izvoz će dati 503")
        return None
    d = subprocess.run(["docker", "ps", "-a", "--filter", f"name=^/{GOTENBERG_IME}$", "--format", "{{.Status}}"],
                       capture_output=True, text=True, timeout=30)
    if not d.stdout.strip():
        r = subprocess.run(["docker", *gotenberg_run_args()], capture_output=True, text=True, timeout=120)
    elif not d.stdout.startswith("Up"):
        r = subprocess.run(["docker", "start", GOTENBERG_IME], capture_output=True, text=True, timeout=120)
    else:
        r = subprocess.CompletedProcess([], 0, "", "")
    if r.returncode != 0:
        print(f"upozorenje: Gotenberg se nije pokrenuo ({r.stderr.strip()[:200]}); PDF izvoz će dati 503")
        return None
    for _ in range(30):
        if gotenberg_zdrav():
            print(f"Gotenberg radi na {GOTENBERG_ORIGIN}", flush=True)
            return GOTENBERG_ORIGIN
        time.sleep(2)
    print("upozorenje: Gotenberg ne odgovara na /health u 60 s; PDF izvoz će dati 503")
    return None


def docker_procesi() -> list[str]:
    """Imena živih procesa Docker Desktopa (Windows), neovisno o tome odgovara li engine."""
    try:
        r = subprocess.run(["tasklist", "/FO", "CSV", "/NH"], capture_output=True, text=True, timeout=30)
    except Exception:  # noqa: BLE001
        return []
    imena = {l.split(",")[0].strip('"') for l in r.stdout.splitlines() if l.strip()}
    return sorted(i for i in imena if i in {"Docker Desktop.exe", "com.docker.backend.exe", "com.docker.build.exe"})


def docker_radi() -> bool:
    try:
        return subprocess.run(["docker", "version", "--format", "{{.Server.Version}}"], capture_output=True, text=True, timeout=30).returncode == 0
    except Exception:  # noqa: BLE001
        return False


def docker_upali() -> int:
    if port_otvoren(54329):
        print("Docker i baza rade")
        return 0
    if not docker_radi():
        print("palim Docker Desktop…", flush=True)
        subprocess.run(["docker", "desktop", "start", "--timeout", "240"], capture_output=True, text=True, timeout=300)
        for _ in range(60):
            if docker_radi():
                break
            time.sleep(4)
        else:
            print("ODBIJENO: Docker se nije upalio u 4 minute")
            return 2
    if not port_otvoren(54329):
        # 4. 12.: odmah nakon paljenja Docker Desktopa `docker start` baze trajao je dulje od 120 s.
        try:
            r = subprocess.run(["docker", "start", BAZA_KONTEJNER_IME], capture_output=True, text=True, timeout=300)
        except subprocess.TimeoutExpired:
            print("ODBIJENO: kontejner baze se nije pokrenuo u 300 s")
            return 2
        if r.returncode != 0:
            print(f"ODBIJENO: kontejner baze se nije pokrenuo ({r.stderr.strip()[:200]})")
            return 2
        for _ in range(30):
            if port_otvoren(54329):
                break
            time.sleep(2)
    print("Docker i baza rade")
    return 0


def docker_ugasi() -> int:
    if not docker_radi():
        zivi = docker_procesi()
        if zivi:
            # 28. 11.: engine nije odgovarao dok je Docker Desktop radio; ne javljaj lažno „ne radi”.
            r = subprocess.run(["docker", "version"], capture_output=True, text=True, timeout=60)
            print(f"upozorenje: engine ne odgovara (izlaz {r.returncode}: {(r.stderr or r.stdout).strip()[-200:]}), "
                  f"a procesi Dockera rade: {', '.join(zivi)}. Ponovi docker-ugasi za minutu")
            return 1
        print("Docker već ne radi")
        return 0
    zauzeti = [f"{p} {i}" for p, i in PORTOVI.items() if p != 54329 and port_otvoren(p)]
    if zauzeti:
        print("ODBIJENO: stog još radi: " + ", ".join(zauzeti))
        return 2
    d = subprocess.run(["docker", "ps", "--format", "{{.Names}}"], capture_output=True, text=True, timeout=30)
    baza = kontejner_baze()
    drugi = [n for n in d.stdout.split() if n not in (baza, GOTENBERG_IME)]
    if drugi:
        print("ODBIJENO: rade drugi kontejneri: " + ", ".join(drugi))
        return 2
    if baza is not None:
        q = "select count(*) from pg_stat_activity where backend_type='client backend' and pid<>pg_backend_pid()"
        r = subprocess.run(["docker", "exec", baza, "psql", "-U", "ductus", "-d", "ductus", "-tAc", q], capture_output=True, text=True, timeout=60)
        if r.returncode != 0 or r.stdout.strip() != "0":
            print(f"ODBIJENO: bazu koristi klijent ili provjera nije uspjela ({(r.stdout or r.stderr).strip()[:80]})")
            return 2
        subprocess.run(["docker", "stop", baza], capture_output=True, text=True, timeout=120)
    if GOTENBERG_IME in d.stdout.split():
        subprocess.run(["docker", "stop", GOTENBERG_IME], capture_output=True, text=True, timeout=120)
    # Prvi `docker desktop stop` zna se vratiti dok Docker još radi (28. 11.); drugi ga ugasi.
    for _ in range(2):
        subprocess.run(["docker", "desktop", "stop", "--timeout", "120"], capture_output=True, text=True, timeout=180)
        if not docker_radi():
            break
    print("Docker ugašen" if not docker_radi() else "upozorenje: Docker još radi")
    return 0


def makni_stari_s3(stablo: Path) -> Path | None:
    """Fresh DB means a new institution id; SRV refuses a bucket labelled for the old one.

    The old bucket is moved aside (never deleted) so its objects stay inspectable.
    """
    s3 = stablo / ".local" / "s3"
    if not s3.is_dir():
        return None
    cilj = s3.with_name(f"s3-stari-{time.strftime('%Y%m%d-%H%M%S')}")
    s3.rename(cilj)
    return cilj


def start(argv: list[str]) -> int:
    if not argv:
        raise SystemExit("upotreba: stog.py start <stablo> [--local-iz <stablo>] [--seed redovni --web <web-stablo>] [--pdf]")
    stablo = stablo_iz(argv[0])
    local_iz = opcija(argv, "--local-iz")
    seed = opcija(argv, "--seed")
    pdf = "--pdf" in argv
    baza = baza_za_stablo(stablo, seed)
    seed_int04 = None
    if seed is not None:
        web = opcija(argv, "--web")
        if web is None:
            raise SystemExit("--seed redovni traži --web <web-stablo> (odatle se uzima e2e/sistem/seed-int04.sql)")
        seed_int04 = web_stablo_iz(web) / SEED_INT04
        if not seed_int04.is_file():
            print(f"ODBIJENO: {seed_int04} ne postoji")
            return 2
    ram = slobodni_ram_gb()
    if ram < MIN_RAM_START_GB:
        print(f"ODBIJENO: slobodno {ram:.1f} GB, za start treba {MIN_RAM_START_GB:.0f} GB")
        return 2
    if port_otvoren(4000):
        print("ODBIJENO: port 4000 je zauzet, SRV već radi (stog.py status)")
        return 2
    if docker_upali() != 0:
        return 2
    pdf_origin = gotenberg_upali() if pdf else None
    local = stablo / ".local"
    if je_spojnica(local):
        print(f"ODBIJENO: {local} je spojnica; lokalni S3 traži pravu mapu. Ukloni samo poveznicu (cmd rmdir) pa pokreni s --local-iz")
        return 2
    if local_iz is not None:
        izvor = stablo_iz(local_iz) / ".local"
        if local.exists():
            print(f"ODBIJENO: {local} već postoji; --local-iz ne prepisuje postojeću mapu")
            return 2
        shutil.copytree(izvor, local, symlinks=False)
        print(f"kopirano {izvor} -> {local}")
    elif not local.is_dir():
        print(f"upozorenje: {local} ne postoji; radovi zapisani iz drugog stabla dat će 409 record_mismatch (--local-iz <stablo>)")
    env = dict(os.environ, **pnpm_put(stablo))
    from urllib.parse import quote
    kontejner = None
    if seed is not None:
        kontejner = kontejner_baze()
        if kontejner is None:
            print("ODBIJENO: nije nađen jedan spremnik baze na portu 54329")
            return 2
        if pripremi_redovni(kontejner, baza) != 0:
            return 2
        print(f"baza {baza} stvorena iznova u {kontejner}", flush=True)
        stari = makni_stari_s3(stablo)
        if stari is not None:
            print(f"lokalni S3 iz prošle baze premješten u {stari.name} (nova baza = nova institucija)", flush=True)
    if pdf_origin is not None:
        # SRV pnpm lokalno ovo predaje poslužitelju samo ako je loopback (scripts/lokalno/config.ts localSwitches).
        env["DUCTURA_PDF_RENDERER_ORIGIN"] = pdf_origin
    env["DATABASE_URL"] = f"postgres://ductus:{quote(lozinka_baze(stablo), safe='')}@127.0.0.1:54329/{baza}"
    log = LOKALNO / f"srv-{stablo.name}.log"
    STANJE.write_text(json.dumps({"stablo": stablo.name, "log": str(log), "baza": baza, "seed": seed or "demo", "pdf": pdf_origin is not None,
                                  "pokrenuto": time.strftime("%Y-%m-%d %H:%M:%S")}, ensure_ascii=False), encoding="utf-8")
    print(f"pokrećem pnpm lokalno u {stablo.name} (baza {baza}), log {log}", flush=True)
    with open(log, "w", encoding="utf-8") as out:
        p = subprocess.Popen("pnpm lokalno --izvor=http://localhost:8000", cwd=stablo, env=env, stdout=out, stderr=subprocess.STDOUT, shell=True)
        if seed_int04 is not None and kontejner is not None:
            if not cekaj_srv(p):
                print("SRV se nije podigao; seed INT-04 nije primijenjen, gasim pokrenuti SRV (vidi log)", flush=True)
                ugasi_stablo(p)
                return 1
            # Seed treba SRV-ove migracije, koje pokreće tek `pnpm lokalno`, pa ne može prije SRV-a.
            greska = primijeni_seed(seed_int04.read_text(encoding="utf-8"), lambda ulaz: psql(kontejner, baza, ulaz),
                                    lambda razlog: dijagnoza_baze(kontejner, baza, IZLAZ / "seed-int04-dijagnoza.log", razlog))
            if greska is not None:
                print(f"seed INT-04 PAO, gasim pokrenuti SRV: {greska}", flush=True)
                ugasi_stablo(p)
                return 1
            print("seed INT-04 primijenjen", flush=True)
        kod = p.wait()
    print(f"SRV završio, izlaz {kod}")
    return kod


UPIT_JS = r"""
const R=require("module").createRequire(process.cwd()+"/package.json");const {Client}=R("pg");
(async()=>{const c=new Client({host:"127.0.0.1",port:54329,user:"ductus",database:process.env.STOG_DB||"ductus",password:process.env.STOG_PG});
await c.connect();await c.query("BEGIN TRANSACTION READ ONLY");
for(const q of process.argv.slice(1)){try{const r=await c.query(q);console.log(JSON.stringify(r.rows).slice(0,3000))}catch(e){console.log("ERR",e.message)}}
await c.query("ROLLBACK");await c.end()})();
"""


def upit(argv: list[str]) -> int:
    if not argv:
        raise SystemExit('upotreba: stog.py upit "<sql>" [...]')
    s = json.loads(STANJE.read_text(encoding="utf-8")) if STANJE.is_file() else {}
    stablo = stablo_iz(s.get("stablo", "g-pdf"))
    env = dict(os.environ, STOG_PG=lozinka_baze(stablo), STOG_DB=s.get("baza", "ductus"))
    return subprocess.run(["node", "-e", UPIT_JS, *argv], cwd=stablo, env=env, timeout=120).returncode


def smije_gasiti(port: int, naredba: str) -> str | None:
    """Razlog odbijanja ili None. Gase se samo procesi iz stabla pod _lokalno, nikad baza u Dockeru."""
    if port == 54329:
        return "port 54329 je baza u Dockeru; alat ne zaustavlja Docker"
    if stablo_iz_naredbe(naredba) is None:
        return "proces nije pokrenut iz stabla pod _lokalno"
    return None


def stop(argv: list[str]) -> int:
    if not argv or not all(a.isdigit() for a in argv):
        raise SystemExit("upotreba: stog.py stop <port> [...]")
    kod = 0
    for port in map(int, argv):
        s = slusac(port)
        if s is None:
            if port_otvoren(port):
                print(f"{port}: port je otvoren, ali se slušatelj ne može pročitati; ništa nije ugašeno")
                kod = kod or 1
            else:
                print(f"{port}: nitko ne sluša")
            continue
        pid, naredba = s
        razlog = smije_gasiti(port, naredba)
        if razlog:
            print(f"{port}: ODBIJENO, {razlog}")
            kod = 2
            continue
        r = subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"], capture_output=True, text=True, timeout=30)
        for _ in range(10):
            if not port_otvoren(port):
                break
            time.sleep(0.5)
        stanje = "ugašen" if not port_otvoren(port) else "i dalje sluša"
        print(f"{port}: PID {pid} iz {stablo_iz_naredbe(naredba)} {stanje} (taskkill {r.returncode})")
        kod = kod or (0 if stanje == "ugašen" else 1)
    return kod


def samotest() -> int:
    yml = "        with:\n          ref: ${{ inputs.preloader_ref || 'migracija/nextjs' }}\n"
    assert preloader_ref(yml) == "migracija/nextjs"
    assert preloader_ref('ref: ${{ inputs.preloader_ref || "main" }}') == "main"
    assert preloader_ref("ref: main") is None
    nxt = r'node "D:\Ductura\_lokalno\g-pre64\node_modules\.bin\..\next\dist\bin\next" start -p 3100'
    assert stablo_iz_naredbe(nxt) == "g-pre64"
    assert stablo_iz_naredbe(r"node D:\Ductura\_lokalno\_alati\x.mjs") is None
    assert smije_gasiti(3100, nxt) is None
    assert smije_gasiti(54329, nxt) is not None
    ns = ("  Proto  Local Address          Foreign Address        State           PID\n"
          "  TCP    0.0.0.0:3100           0.0.0.0:0              LISTENING       11648\n"
          "  TCP    127.0.0.1:8000         0.0.0.0:0              LISTENING       18772\n"
          "  TCP    127.0.0.1:8000         127.0.0.1:50123        ESTABLISHED     18772\n"
          "  TCP    192.0.2.10:8090        0.0.0.0:0              LISTENING       16408\n"
          "  TCP    127.0.0.1:8090         0.0.0.0:0              LISTENING       9492\n"
          "  TCP    [::]:3100              [::]:0                 LISTENING       11648\n"
          "  TCP    [::1]:5173             [::]:0                 LISTENING       23740\n"
          "  TCP    127.0.0.1:40000        0.0.0.0:0              LISTENING       1\n"
          "  UDP    0.0.0.0:4000           *:*                                    7\n")
    assert slusaci_iz_netstat(ns, 3100) == [11648]
    assert slusaci_iz_netstat(ns, 8000) == [18772]
    assert slusaci_iz_netstat(ns, 8090) == [9492]
    assert slusaci_iz_netstat(ns, 5173) == [23740]
    assert slusaci_iz_netstat(ns, 4000) == []
    assert smije_gasiti(8000, r"node C:\Users\x\krug.mjs") is not None
    assert baza_za_seed(None) == "ductus" and baza_za_seed("redovni") == BAZA_REDOVNI
    for los in ("demo", "ductus_pr693_2511"):
        try:
            baza_za_seed(los)
            raise AssertionError(los)
        except SystemExit:
            pass
    for zabranjena in ("ductus", "ductus_legal", "ductus_pr693_2511"):
        try:
            psql("x", zabranjena, "")
            raise AssertionError(zabranjena)
        except SystemExit:
            pass
    n = psql_naredba("k", "ductus_redovni")
    assert n[n.index("-e") + 1] == f"PGOPTIONS={PGOPTIONS}" and n.index("-e") < n.index("k") < n.index("psql")
    assert "lock_timeout=30s" in PGOPTIONS and "statement_timeout=150s" in PGOPTIONS
    lock = subprocess.CompletedProcess([], 3, "", "ERROR:  canceling statement due to lock timeout")
    for odgovori, ocekivano, pozvano, dijagnoza in (
        ([subprocess.CompletedProcess([], 0, "", "")], None, 1, 0),
        ([lock, subprocess.CompletedProcess([], 0, "", "")], None, 2, 0),
        ([lock, lock, lock], "lock timeout", 3, 1),
        ([subprocess.CompletedProcess([], 3, "", "ERROR:  syntax error")], "syntax error", 1, 1),
        ([subprocess.TimeoutExpired(["psql"], 180)], "180 s", 1, 1),
    ):
        red, zapisi = list(odgovori), []

        def izvrsi(_ulaz, red=red):
            o = red.pop(0)
            if isinstance(o, BaseException):
                raise o
            return o
        stari_sleep, time.sleep = time.sleep, lambda _s: None
        try:
            g = primijeni_seed("BEGIN; COMMIT;", izvrsi, zapisi.append)
        finally:
            time.sleep = stari_sleep
        assert (g is None) if ocekivano is None else (ocekivano in g), (g, ocekivano)
        assert len(odgovori) - len(red) == pozvano and len(zapisi) == dijagnoza, (pozvano, dijagnoza)
    assert "not l.granted" in DIJAGNOZA_SQL and "pg_stat_activity" in DIJAGNOZA_SQL
    assert kontejner_s_portom("ductura-server-postgres-main-1|127.0.0.1:54329->5432/tcp") == "ductura-server-postgres-main-1"
    assert kontejner_s_portom("a|0.0.0.0:54329->5432/tcp, [::]:54329->5432/tcp") == "a"
    assert kontejner_s_portom("a|0.0.0.0:32768->54329/tcp") is None
    assert kontejner_s_portom("a|0.0.0.0:543290->5432/tcp") is None
    assert kontejner_s_portom("a|127.0.0.1:54329->5432/tcp\nb|127.0.0.1:54329->5432/tcp") is None
    assert opcija(["g-x", "--seed", "redovni", "--web", "g-w"], "--web") == "g-w" and opcija(["g-x"], "--seed") is None
    try:
        opcija(["g-x", "--seed", "--web", "g-w"], "--seed")
        raise AssertionError("prazna opcija")
    except SystemExit:
        pass
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "package.json").write_text("{}", encoding="utf-8")
        assert web_stablo_iz(d) == Path(d)
        try:
            stablo_iz(d)
            raise AssertionError("WEB tree accepted as SRV tree")
        except SystemExit:
            pass
    assert baza_stabla('export const DATABASE = "ductura";') == "ductura"
    assert baza_stabla("const x = 1;") is None
    for los in ("ductus", "postgres"):
        try:
            pripremi_redovni("x", los)
            raise AssertionError(los)
        except SystemExit:
            pass
    odgovori, spavanja = iter([False, False, True]), []
    assert cekaj_spremnost(lambda: next(odgovori), sekundi=10, spavaj=spavanja.append, sat=lambda: 0)
    assert spavanja == [2, 2]
    sat_niz = iter([0, 1, 3, 5])
    assert not cekaj_spremnost(lambda: False, sekundi=4, spavaj=lambda _: None, sat=lambda: next(sat_niz))
    a = gotenberg_run_args()
    assert GOTENBERG_SLIKA in a and "@sha256:" in GOTENBERG_SLIKA and len(GOTENBERG_SLIKA.split(":")[-1]) == 64
    assert a[a.index("-p") + 1] == f"127.0.0.1:{GOTENBERG_PORT}:3000" and not any("0.0.0.0" in x for x in a)
    assert re.fullmatch(r"http://(?:127\.0\.0\.1|\[::1\]):[1-9][0-9]{0,4}", GOTENBERG_ORIGIN)
    assert GOTENBERG_PORT not in PORTOVI and "--webhook-disable=true" in a and "--api-disable-download-from=true" in a
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        assert makni_stari_s3(t) is None
        (t / ".local" / "s3" / "b").mkdir(parents=True)
        cilj = makni_stari_s3(t)
        assert cilj is not None and (cilj / "b").is_dir() and not (t / ".local" / "s3").exists()
    assert pnpm_verzija('{"packageManager": "pnpm@10.33.0"}') == "10.33.0"
    assert pnpm_verzija('{"packageManager": "pnpm@10.33.0+sha512.abc"}') == "10.33.0"
    for los in ('{"packageManager": "yarn@4.1.0"}', '{"packageManager": "pnpm@10"}', "{}", "[]", "nije json"):
        assert pnpm_verzija(los) is None, los
    with tempfile.TemporaryDirectory() as tmp:
        t, cache = Path(tmp) / "stablo", Path(tmp) / "cache"
        t.mkdir()
        (t / "package.json").write_text('{"packageManager": "pnpm@10.33.0"}', encoding="utf-8")
        assert "10.33.0" in (pnpm_zapreka(t, cache) or "")
        (cache / "10.33.0" / "bin").mkdir(parents=True)
        (cache / "10.33.0" / "bin" / "pnpm.cjs").write_text("", encoding="utf-8")
        assert pnpm_zapreka(t, cache) is None
        (t / "package.json").write_text("{}", encoding="utf-8")
        assert "packageManager" in (pnpm_zapreka(t, cache) or "")
        wf = t / ".github" / "workflows"
        wf.mkdir(parents=True)
        (wf / "ci.yml").write_text("      - uses: pnpm/action-setup@73e4 # v6.1.1\n        with: { version: 10.33.0 }\n", encoding="utf-8")
        assert pnpm_verzija_stabla(t) == ("10.33.0", "CI") and pnpm_zapreka(t, cache) is None
        (wf / "b.yml").write_text("- uses: pnpm/action-setup@x\n  with:\n    version: 11.0.0\n", encoding="utf-8")
        assert pnpm_verzija_stabla(t)[0] is None and "11.0.0" in (pnpm_zapreka(t, cache) or "")
    print("samotest prolazi")
    return 0


def main() -> int:
    naredbe = {"status": lambda: status(), "start": lambda: start(sys.argv[2:]), "upit": lambda: upit(sys.argv[2:]),
               "stop": lambda: stop(sys.argv[2:]), "samotest": samotest,
               "docker-upali": docker_upali, "docker-ugasi": docker_ugasi}
    if len(sys.argv) < 2 or sys.argv[1] not in naredbe:
        print(__doc__)
        return 1
    if sys.argv[1] != "samotest":
        IZLAZ.mkdir(parents=True, exist_ok=True)
    return naredbe[sys.argv[1]]()


if __name__ == "__main__":
    sys.exit(main())
