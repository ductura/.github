"""pregled: cijeli lokalni stog s maina za pregled stranice jednom naredbom (izmišljeni podaci).

Upotreba (C:\\Python314\\python.exe, PYTHONIOENCODING=utf-8):
  pregled.py provjera --srv <stablo> --web <stablo> --pre <stablo>
                                 samo provjere: RAM, slobodni portovi, svježina stabala prema
                                 origin/main, Preloader stablo sadrži granu koju WEB sistem uzima,
                                 postoje li izgradnje (.next); ništa ne pokreće
  pregled.py start --srv <stablo> --web <stablo> --pre <stablo>
                                 provjera, pa SRV (stog.py start --seed redovni), WEB (5173),
                                 Preloader (3100) i edge (8000); čeka da edge odgovara na
                                 /, /aplikacija, /api/v1 i /ulaz, ispiše adresu i ostaje u prvom
                                 planu (pokreći kao pozadinski zadatak). Kad pregled.py završi,
                                 gasi sve što je pokrenuo.
  pregled.py start --srv <stablo> --web <stablo> --pre <stablo> --bez-seeda
                                 isto, ali SRV se diže bez --seed redovni: baza `ductura` se NE
                                 briše i ne puni ponovno. Za rad na postojećoj bazi, npr. nakon
                                 backup:restore (BACKUP-PROBA-LOK, 3. 12.). Baza mora već imati
                                 migracije maina; inače SRV ne krene.
  pregled.py start --web <stablo> --za prototip
  pregled.py provjera --web <stablo> --za prototip
                                 lagani način za prototip.mjs: samo WEB (next start na 5173, bez SRV-a,
                                 Dockera, Preloadera i edgea); prototip.mjs poslužitelj ustanove glumi u
                                 pregledniku izmišljenim e2e vektorima WEB repoa, bez prijave i seeda
  pregled.py stop                gasi 8000, 3100, 5173 i 4000 (samo procese iz stabala pod
                                 _lokalno, preko stog.py stop) pa Docker (stog.py docker-ugasi)
  pregled.py samotest            provjera čistih funkcija

Zašto: pregled maina 30. 11. tražio je ručno oko sat vremena (četiri procesa, tri stabla,
Preloader s druge grane nego main) i pao je kad je čuvar memorije ugasio stog na 3,5 GB.

Pravila ugrađena u alat:
  - start traži >= 6 GB slobodnog RAM-a (stog + preglednik; 4 GB nije bilo dovoljno 30. 11.)
  - --za prototip diže samo WEB i traži >= 5 GB: cijeli stog je 30. 11. dvaput spustio slobodni RAM
    ispod 4 GB (7,7 -> 3,6), a WEB s jednim preglednikom uzima oko 0,75 GB (izmjereno 30. 11.:
    8,0 -> 7,25); prag = izmjereno + 4 GB (granica ispod koje prototip.mjs staje), zaokruženo
  - stabla se ne prebacuju sama: alat samo javlja zastarjelo stablo i naredbu za popravak
  - nikad ne sluša na 0.0.0.0; sve je na localhostu, prosljeđivanje na drugi uređaj nije dio alata
  - nakon pada procesa (npr. čuvar memorije) ne pokreće ništa ponovno; javlja i gasi ostatak
"""
from __future__ import annotations

import os
import re
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

OVDJE = Path(__file__).resolve().parent
sys.path.insert(0, str(OVDJE))
import stog  # noqa: E402

MIN_RAM_PREGLED_GB = 6.0
MIN_RAM_PROTOTIP_GB = 5.0  # samo WEB + jedan preglednik (0,75 GB izmjereno 30. 11.) + 4 GB granice prototip.mjs
# Lagani način: nijedan /api/v1 zahtjev ne smije otići nikamo (prototip.mjs ih sve glumi u pregledniku).
PROTOTIP_ENV = {"INSTITUTION_SERVER_URL": "http://127.0.0.1:9"}
PORTOVI = [4000, 5173, 3100, 8000]
EDGE = "http://localhost:8000"
# Putanja na edgeu -> dopušteni HTTP statusi kad je stog spreman.
SPREMNO = {"/": {200}, "/aplikacija": {200, 302, 303, 307, 308}, "/api/v1/health": {200, 401, 404}, "/ulaz": {200}}
WEB_ENV = {"INSTITUTION_SERVER_URL": "http://127.0.0.1:4000", "OIDC_ISSUER": "http://localhost:8090"}


def iza_maina(stablo: Path, grana: str = "main") -> int | None:
    """Koliko je commita HEAD stabla iza origin/<grana> (None ako se ne može utvrditi)."""
    try:
        subprocess.run(["git", "fetch", "-q", "origin", grana], cwd=stablo, capture_output=True, timeout=90)
        r = subprocess.run(["git", "rev-list", "--count", f"HEAD..origin/{grana}"], cwd=stablo,
                           capture_output=True, text=True, timeout=30)
        return int(r.stdout.strip())
    except Exception:  # noqa: BLE001
        return None


def preloader_grana(sistem_yml: str) -> str | None:
    """Zadnja zadana grana Preloadera u WEB sistem.yml (`... || 'grana' }}`), uz stari oblik iz stog.py."""
    m = re.search(r"preloader_ref\s*\|\|[^}]*?['\"]([^'\"]+)['\"]\s*\}\}", sistem_yml)
    return m.group(1) if m else stog.preloader_ref(sistem_yml)


def spreman(status: dict[str, int | None]) -> list[str]:
    """Putanje edgea koje još ne odgovaraju očekivano (prazno = spremno)."""
    return [p for p, ok in SPREMNO.items() if status.get(p) not in ok]


def http_kod(url: str) -> int | None:
    class BezPreusmjeravanja(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):  # noqa: ANN002, ANN003
            return None
    try:
        return urllib.request.build_opener(BezPreusmjeravanja).open(url, timeout=10).status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception:  # noqa: BLE001
        return None


def preloader_stablo_iz(ime: str) -> Path:
    """Preloader je Next aplikacija bez compose.yaml, pa ga stog.stablo_iz (SRV) odbija."""
    p = Path(ime) if Path(ime).is_absolute() else stog.LOKALNO / ime
    if not (p / "package.json").is_file() or not any((p / f"next.config.{k}").is_file() for k in ("ts", "mjs", "js")):
        raise SystemExit(f"{p}: nije Preloader stablo (nema package.json ili next.config)")
    return p


def opcije(argv: list[str]) -> tuple[Path, Path, Path]:
    imena = [stog.opcija(argv, f"--{k}") for k in ("srv", "web", "pre")]
    if None in imena:
        raise SystemExit("upotreba: pregled.py start|provjera --srv <stablo> --web <stablo> --pre <stablo>")
    return stog.stablo_iz(imena[0]), stog.web_stablo_iz(imena[1]), preloader_stablo_iz(imena[2])


def prag_ram(argv: list[str]) -> float:
    """Najmanji slobodni RAM prije starta: --za prototip traži više (prototip.mjs radi samo iznad 4 GB)."""
    za = stog.opcija(argv, "--za")
    if za not in (None, "prototip"):
        raise SystemExit(f"nepoznato --za {za} (dopušteno: prototip)")
    return MIN_RAM_PROTOTIP_GB if za == "prototip" else MIN_RAM_PREGLED_GB


def provjera(srv: Path, web: Path, pre: Path, prag: float = MIN_RAM_PREGLED_GB) -> list[str]:
    """Popis zapreka; prazno znači da se smije pokrenuti."""
    zapreke = []
    ram = stog.slobodni_ram_gb()
    if ram < prag:
        zapreke.append(f"slobodno {ram:.1f} GB RAM-a, za pregled treba {prag:.1f} GB")
    for port in PORTOVI:
        if stog.port_otvoren(port):
            zapreke.append(f"port {port} je zauzet (stog.py status)")
    for ime, stablo in (("SRV", srv), ("WEB", web)):
        n = iza_maina(stablo)
        if n is None:
            zapreke.append(f"{ime} {stablo.name}: svježina nepoznata")
        elif n:
            zapreke.append(f"{ime} {stablo.name}: {n} commita iza origin/main (git -C {stablo} checkout --detach origin/main)")
    yml = web / ".github" / "workflows" / "sistem.yml"
    grana = preloader_grana(yml.read_text(encoding="utf-8")) if yml.is_file() else None
    if grana is None:
        zapreke.append("u WEB sistem.yml nema zadane grane Preloadera")
    else:
        n = iza_maina(pre, grana)
        if n:
            zapreke.append(f"Preloader {pre.name}: {n} commita iza origin/{grana} (WEB main traži tu granu)")
        if grana != "main":
            print(f"napomena: WEB main uzima Preloader s grane {grana}, ne s maina")
    for stablo in (srv, web, pre):
        razlog = stog.pnpm_zapreka(stablo)
        if razlog is not None:
            zapreke.append(razlog)
    for ime, stablo in (("WEB", web / "packages" / "app"), ("Preloader", pre)):
        if not (stablo / ".next" / "BUILD_ID").is_file():
            zapreke.append(f"{ime}: nema izgradnje u {stablo} (pnpm build)")
    return zapreke


def provjera_prototip(web: Path, prag: float = MIN_RAM_PROTOTIP_GB) -> list[str]:
    """Zapreke laganog načina: RAM, port 5173, svježina WEB stabla i njegova izgradnja."""
    zapreke = []
    ram = stog.slobodni_ram_gb()
    if ram < prag:
        zapreke.append(f"slobodno {ram:.1f} GB RAM-a, za prototip treba {prag:.1f} GB")
    if stog.port_otvoren(5173):
        zapreke.append("port 5173 je zauzet (stog.py status)")
    n = iza_maina(web)
    if n is None:
        zapreke.append(f"WEB {web.name}: svježina nepoznata")
    elif n:
        zapreke.append(f"WEB {web.name}: {n} commita iza origin/main (git -C {web} checkout --detach origin/main)")
    if not (web / "packages" / "app" / ".next" / "BUILD_ID").is_file():
        zapreke.append(f"WEB: nema izgradnje u {web / 'packages' / 'app'} (pnpm build)")
    razlog = stog.pnpm_zapreka(web)
    if razlog is not None:
        zapreke.append(razlog)
    return zapreke


def web_opcija(argv: list[str]) -> Path:
    ime = stog.opcija(argv, "--web")
    if ime is None:
        raise SystemExit("upotreba: pregled.py start|provjera --web <stablo> --za prototip")
    return stog.web_stablo_iz(ime)


def start_prototip(argv: list[str]) -> int:
    web = web_opcija(argv)
    zapreke = provjera_prototip(web)
    if zapreke:
        print("ODBIJENO:\n  " + "\n  ".join(zapreke))
        return 2
    stog.IZLAZ.mkdir(parents=True, exist_ok=True)
    prije = stog.slobodni_ram_gb()
    p = pokreni("pnpm start", web, stog.IZLAZ / "pregled-web.log", {**PROTOTIP_ENV, **stog.pnpm_put(web)})
    try:
        if not cekaj_port(5173, [p], 180):
            print("WEB 5173 se nije otvorio (vidi izlaz/pregled-web.log)")
            return 1
        print(f"SPREMNO: http://localhost:5173/aplikacija/  (samo WEB, za prototip.mjs); RAM slobodno "
              f"{stog.slobodni_ram_gb():.1f} GB (prije {prije:.1f} GB)", flush=True)
        while p.poll() is None:
            time.sleep(5)
        print(f"WEB je završio; ništa ne pokrećem ponovno (RAM slobodno {stog.slobodni_ram_gb():.1f} GB)")
        return 1
    finally:
        if p.poll() is None:
            stog.ugasi_stablo(p)


def pokreni(naredba: str, cwd: Path, log: Path, env: dict[str, str] | None = None) -> subprocess.Popen:
    out = open(log, "w", encoding="utf-8")  # noqa: SIM115 - ostaje otvoren dok proces radi
    return subprocess.Popen(naredba, cwd=cwd, env=dict(os.environ, **(env or {})), stdout=out,
                            stderr=subprocess.STDOUT, shell=True)


def cekaj_port(port: int, procesi: list[subprocess.Popen], sekundi: int) -> bool:
    kraj = time.time() + sekundi
    while time.time() < kraj:
        if stog.port_otvoren(port):
            return True
        if any(p.poll() is not None for p in procesi):
            return False
        time.sleep(2)
    return False


def srv_seed(argv: list[str]) -> str:
    """Seed argument for stog.py start: none with --bez-seeda, so the existing `ductura` stays."""
    return "" if "--bez-seeda" in argv else " --seed redovni"


def start(argv: list[str]) -> int:
    if prag_ram(argv) == MIN_RAM_PROTOTIP_GB:
        return start_prototip(argv)
    srv, web, pre = opcije(argv)
    zapreke = provjera(srv, web, pre, prag_ram(argv))
    if zapreke:
        print("ODBIJENO:\n  " + "\n  ".join(zapreke))
        return 2
    stog.IZLAZ.mkdir(parents=True, exist_ok=True)
    py = sys.executable
    procesi: list[subprocess.Popen] = []
    try:
        seed = srv_seed(argv)
        print(f"SRV (stog.py start{seed or ' bez seeda'}) ...", flush=True)
        procesi.append(pokreni(f'"{py}" "{OVDJE / "stog.py"}" start {srv.name}{seed} --web {web.name}',
                               OVDJE, stog.IZLAZ / "pregled-srv.log", {"PYTHONIOENCODING": "utf-8"}))
        if not cekaj_port(4000, procesi, 900):
            print("SRV se nije podigao (vidi izlaz/pregled-srv.log)")
            return 1
        print("WEB 5173, Preloader 3100, edge 8000 ...", flush=True)
        procesi.append(pokreni("pnpm start", web, stog.IZLAZ / "pregled-web.log", {**WEB_ENV, **stog.pnpm_put(web)}))
        # Bez INSTITUTION_SERVER_URL stranica preuzimanja nema poveznica (Preloader src/downloads/manifest.ts).
        procesi.append(pokreni("pnpm start", pre, stog.IZLAZ / "pregled-pre.log",
                               {"INSTITUTION_SERVER_URL": "http://127.0.0.1:4000", **stog.pnpm_put(pre)}))
        procesi.append(pokreni("node deploy/edge/dev-proxy.mjs", pre, stog.IZLAZ / "pregled-edge.log",
                               {"DUCTURA_EDGE_PORT": "8000"}))
        for port in (5173, 3100, 8000):
            if not cekaj_port(port, procesi, 180):
                print(f"port {port} se nije otvorio (vidi izlaz/pregled-*.log)")
                return 1
        nespremno: list[str] = []
        for _ in range(60):
            nespremno = spreman({p: http_kod(EDGE + p) for p in SPREMNO})
            if not nespremno:
                break
            time.sleep(3)
        if nespremno:
            print("edge ne odgovara očekivano na: " + ", ".join(nespremno))
            return 1
        print(f"SPREMNO: {EDGE}/  (prijava preko lažnog OIDC-a na :8090); RAM slobodno {stog.slobodni_ram_gb():.1f} GB", flush=True)
        while all(p.poll() is None for p in procesi):
            time.sleep(5)
        pali = [i for i, p in enumerate(procesi) if p.poll() is not None]
        print(f"proces {['SRV', 'WEB', 'Preloader', 'edge'][pali[0]]} je završio; gasim ostatak, ništa ne pokrećem ponovno "
              f"(RAM slobodno {stog.slobodni_ram_gb():.1f} GB)")
        return 1
    finally:
        for p in reversed(procesi):
            if p.poll() is None:
                stog.ugasi_stablo(p)


def stop(_argv: list[str]) -> int:
    kod = subprocess.run([sys.executable, str(OVDJE / "stog.py"), "stop", *map(str, reversed(PORTOVI))],
                         env=dict(os.environ, PYTHONIOENCODING="utf-8")).returncode
    if any(stog.port_otvoren(p) for p in PORTOVI):
        print("neki port i dalje sluša; Docker ostaje upaljen")
        return 1
    return subprocess.run([sys.executable, str(OVDJE / "stog.py"), "docker-ugasi"],
                          env=dict(os.environ, PYTHONIOENCODING="utf-8")).returncode or kod


def samotest() -> int:
    novi = "ref: ${{ inputs.preloader_ref || steps.pins.outputs.preloader || 'migracija/nextjs' }}"
    assert preloader_grana(novi) == "migracija/nextjs"
    assert preloader_grana("ref: ${{ inputs.preloader_ref || 'main' }}") == "main"
    assert preloader_grana("nema") is None
    sve = {"/": 200, "/aplikacija": 307, "/api/v1/health": 404, "/ulaz": 200}
    assert spreman(sve) == []
    assert spreman({**sve, "/ulaz": 404}) == ["/ulaz"]
    assert spreman({**sve, "/": None}) == ["/"]
    assert MIN_RAM_PREGLED_GB >= stog.MIN_RAM_START_GB
    assert prag_ram(["--srv", "a"]) == MIN_RAM_PREGLED_GB
    assert srv_seed(["--srv", "a"]) == " --seed redovni"
    assert srv_seed(["--srv", "a", "--bez-seeda"]) == ""
    assert prag_ram(["--srv", "a", "--bez-seeda"]) == MIN_RAM_PREGLED_GB
    assert prag_ram(["--za", "prototip"]) == MIN_RAM_PROTOTIP_GB == 5.0
    assert MIN_RAM_PROTOTIP_GB - 4 >= 0.75  # izmjereno WEB + preglednik iznad granice prototip.mjs
    assert PROTOTIP_ENV["INSTITUTION_SERVER_URL"] == "http://127.0.0.1:9"
    try:
        web_opcija(["--za", "prototip"])
        raise AssertionError("prototip bez --web prihvaćen")
    except SystemExit:
        pass
    try:
        prag_ram(["--za", "nesto"])
        raise AssertionError("nepoznat --za prihvaćen")
    except SystemExit:
        pass
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "package.json").write_text("{}", encoding="utf-8")
        (Path(d) / "next.config.ts").write_text("", encoding="utf-8")
        assert preloader_stablo_iz(d) == Path(d)
        (Path(d) / "next.config.ts").unlink()
        try:
            preloader_stablo_iz(d)
            raise AssertionError("stablo bez next.config prihvaćeno")
        except SystemExit:
            pass
    print("samotest u redu")
    return 0


def main() -> int:
    def provjeri(a: list[str]) -> int:
        z = provjera_prototip(web_opcija(a)) if prag_ram(a) == MIN_RAM_PROTOTIP_GB else provjera(*opcije(a), prag_ram(a))
        print("u redu" if not z else "ZAPREKE:\n  " + "\n  ".join(z))
        return 2 if z else 0

    naredbe = {"provjera": provjeri,
               "start": start, "stop": stop, "samotest": lambda _a: samotest()}
    if len(sys.argv) < 2 or sys.argv[1] not in naredbe:
        print(__doc__)
        return 2
    return naredbe[sys.argv[1]](sys.argv[2:])


if __name__ == "__main__":
    sys.exit(main())
