"""graditelj: kontrolna točka, početni pregled i praćenje za lokalnog graditelja Ducture.

Upotreba (C:\\Python314\\python.exe, PYTHONIOENCODING=utf-8):
  graditelj.py pocetak            jedan sažet pregled nakon pokretanja ili kompresije konteksta:
                                  kontrolna točka, RAM i stog, CI mojih PR-ova, nove poruke za
                                  graditelja na Ductus kanalu (koord.mjs), neuređena radna stabla
  graditelj.py zapis [polje=vrijednost ...] [+pr=web#638] [-pr=web#638] [+stablo=g-pocetna] [-stablo=...]
                                  ažurira kontrolnu točku (polja: zadatak, korak, sljedece, blokada)
  graditelj.py ci <repo#broj>     zašto PR pada: neuspjele provjere i prvi redovi greške iz loga
  graditelj.py prati [minuta]     petlja za Monitor: ispisuje red samo kad se nešto promijeni
                                  (CI zaključak PR-a, nova poruka za graditelja, stog pao);
                                  sama završava nakon zadanih minuta (zadano 25)
  graditelj.py ocisti [--obrisi]  izgradne mape (.next, dist, test-results, playwright-report) u
                                  stablima pod _lokalno iz kojih ne radi nijedan proces, s veličinom,
                                  i stabla čija je grana obrisana na originu (spojeni PR-ovi);
                                  --obrisi briše samo te izgradne mape, nikad stabla ni grane
  graditelj.py pnpm               usporedi lokalni pnpm s verzijom iz CI-ja (CI_PNPM); kod
                                  razlike u glavnoj verziji ispiše naredbu s npx pnpm@<CI_PNPM>
  graditelj.py samotest           provjera čistih funkcija bez mreže (pokreće je CI test)

Kontrolna točka je u DUCTURA_LOKALNO/_alati/graditelj.json. Nije izvor istine: zadatak, status i
nositelja vode Linear i kanal na Ductusu; `pocetak` ih uspoređuje s točkom i javlja razliku.
Alat samo čita GitHub; ništa ne objavljuje, ne spaja i ne gasi. Jedino `ocisti --obrisi` briše
izgradne mape koje se ponovno izgrade.
"""
from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

LOKALNO = Path(os.environ.get("DUCTURA_LOKALNO", r"D:\Ductura\_lokalno"))
TOCKA = LOKALNO / "_alati" / "graditelj.json"
REPOI = {
    "web": "ductura/Institution_front_web_chrome",
    "srv": "ductura/Institution_server",
    "gh": "ductura/.github",
    "ductus": "danielrisavi77-create/Ductus",
}
# Kanal za pisanje čita se iz `_raspored/koord.mjs` (jedini izvor, D:\Ductura\CLAUDE.md §3):
# tvrdi broj je zaostao na punom #2058 i `pocetak` nije vidio naloge na #2059 (28. 11.).
KOORD_MJS = Path(os.environ.get("DUCTURA_KOORD_MJS", r"D:\Ductura\_raspored\koord.mjs"))
KOORD_ZADANO = 2059
POLJA = ("zadatak", "korak", "sljedece", "blokada")
LOSE = {"failure", "timed_out", "cancelled", "action_required", "startup_failure"}


# ---------- čiste funkcije (samotest) ----------

def koord_iz(tekst: str | None) -> int:
    """Broj kanala iz `export const KOORD = N;` u koord.mjs; bez datoteke zadani broj."""
    m = re.search(r"^export\s+const\s+KOORD\s*=\s*(\d+)\s*;", tekst or "", re.M)
    return int(m.group(1)) if m else KOORD_ZADANO


def procitano_kljuc(broj: int) -> str:
    """Kontrolna točka čitanja po kanalu: pri promjeni kanala novi kreće ispočetka (zadnja 24 h)."""
    return f"procitano_{broj}"


def koordinacija() -> tuple[str, int]:
    try:
        tekst = KOORD_MJS.read_text(encoding="utf-8")
    except OSError:
        tekst = None
    return ("ductus", koord_iz(tekst))


def pr_ref(s: str) -> tuple[str, int]:
    m = re.fullmatch(r"(web|srv|gh|ductus)#(\d+)", s.strip())
    if not m:
        raise ValueError(f"neispravan PR '{s}'; oblik: web#638, srv#697, gh#83, ductus#2059")
    return m.group(1), int(m.group(2))


def primijeni_zapis(tocka: dict, argumenti: list[str], sada: str) -> dict:
    t = {"prs": [], "stabla": [], **tocka}
    for a in argumenti:
        if a.startswith(("+pr=", "-pr=")):
            ref = a[4:]
            pr_ref(ref)
            t["prs"] = [p for p in t["prs"] if p != ref] + ([ref] if a[0] == "+" else [])
        elif a.startswith(("+stablo=", "-stablo=")):
            ime = a[8:]
            t["stabla"] = [s for s in t["stabla"] if s != ime] + ([ime] if a[0] == "+" else [])
        elif "=" in a and a.split("=", 1)[0] in POLJA:
            k, v = a.split("=", 1)
            t[k] = v
        else:
            raise ValueError(f"nepoznat argument '{a}'; polja: {', '.join(POLJA)}, +pr=, -pr=, +stablo=, -stablo=")
    t["azurirano"] = sada
    return t


def sazmi_provjere(runs: list[dict]) -> tuple[str, list[str]]:
    """Zaključak PR-a iz check-runova: CEKA, PAD (s imenima) ili PROLAZ."""
    pali = sorted({r["name"] for r in runs if r.get("conclusion") in LOSE})
    if pali:
        return "PAD", pali
    if any(r.get("status") != "completed" for r in runs):
        return "CEKA", []
    return ("PROLAZ" if runs else "NEMA PROVJERA"), []


def za_graditelja(tijelo: str) -> bool:
    """Poruka na kanalu koja se tiče graditelja, a nije moja vlastita predaja."""
    prvi = tijelo.lstrip().split("\n", 1)[0][:200]
    if re.match(r"\**\s*GRADITELJ\b", prvi) or re.search(r"·\s*GRADITELJ\s*\**\s*$", prvi):
        return False
    # NALOG w… ide piscima u oblaku (Daniel 25. 11.: nikad graditeljev), a IZVJEŠTAJ graditelj je moja poruka.
    if re.match(r"\**\s*NALOG\**\s+w", prvi) or re.match(r"\**\s*IZVJEŠTAJ\s+graditelj\b", prvi, re.I):
        return False
    return bool(re.search(r"graditelj|\bLOK-|\bINT-\d+", tijelo, re.I))


def kljucni_redovi(log: str, koliko: int = 8) -> list[str]:
    """Redovi loga koji objašnjavaju pad: bez vremenske oznake i ANSI boja, bez ponavljanja."""
    vidjeni: list[str] = []
    for x in log.splitlines():
        x = re.sub(r"\x1b\[[0-9;]*m", "", re.sub(r"^\ufeff?\S+Z ", "", x)).strip()
        if re.search(r"FAIL|✘|✗|×|\bError\b|error TS|AssertionError|Expected|\d+ failed|##\[error\]", x) and x not in vidjeni:
            vidjeni.append(x)
    return vidjeni[:koliko]


def razlike(staro: dict, novo: dict) -> list[str]:
    return [f"{k}: {staro.get(k, '—')} → {v}" for k, v in sorted(novo.items()) if staro.get(k) != v]


# ---------- vanjsko (gh, git, stog) ----------

def gh(path: str) -> object:
    r = subprocess.run(["gh", "api", path], capture_output=True, text=True, encoding="utf-8", timeout=60)
    if r.returncode != 0:
        raise RuntimeError(f"gh api {path.split('?')[0]}: {r.stderr.strip()[:200]}")
    return json.loads(r.stdout or "null")


def stanje_pr(ref: str) -> tuple[str, list[str], str]:
    kratko, broj = pr_ref(ref)
    pr = gh(f"repos/{REPOI[kratko]}/pulls/{broj}")
    if pr["state"] != "open":
        return ("SPOJEN" if pr.get("merged_at") else "ZATVOREN"), [], pr["head"]["sha"][:8]
    sha = pr["head"]["sha"]
    runs = gh(f"repos/{REPOI[kratko]}/commits/{sha}/check-runs?per_page=100")["check_runs"]
    z, pali = sazmi_provjere(runs)
    return z, pali, sha[:8]


def nove_poruke(od: str | None) -> list[dict]:
    kratko, broj = koordinacija()
    od = od or time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(time.time() - 86400))  # prvi put: zadnja 24 h
    return [c for c in gh(f"repos/{REPOI[kratko]}/issues/{broj}/comments?since={od}&per_page=100") if c["created_at"] > od]


def ucitaj() -> dict:
    try:
        return json.loads(TOCKA.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def spremi(t: dict) -> None:
    TOCKA.parent.mkdir(parents=True, exist_ok=True)
    TOCKA.write_text(json.dumps(t, ensure_ascii=False, indent=1), encoding="utf-8")


def sada() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())


def stog_kratko() -> str:
    sys.path.insert(0, str(Path(__file__).parent))
    import stog  # noqa: E402
    dolje = [ime for port, ime in stog.PORTOVI.items() if not stog.port_otvoren(port)]
    return f"RAM {stog.slobodni_ram_gb():.1f} GB; stog " + ("sav radi" if not dolje else "NE RADI: " + ", ".join(dolje))


def neuredno(ime: str) -> str:
    stablo = LOKALNO / ime
    if not stablo.is_dir():
        return f"{ime}: NE POSTOJI"
    r = subprocess.run(["git", "status", "--porcelain", "-b"], cwd=stablo, capture_output=True, text=True, encoding="utf-8")
    redovi = r.stdout.splitlines()
    grana = redovi[0][3:] if redovi else "?"
    izmjene = [x for x in redovi[1:] if not x.startswith("??")]
    return f"{ime}: {grana}" + (f"; {len(izmjene)} neuvedenih izmjena" if izmjene else "")


# CI (WEB ci.yml pnpm/action-setup, SRV packageManager) koristi ovu verziju. pnpm 11 lokalno
# ne instalira WEB ni na čistom mainu (ERR_PNPM_MISSING_TARBALL_INTEGRITY), pa se uz razliku
# u glavnoj verziji instalira s npx pnpm@CI_PNPM. Kad CI podigne pnpm, podigni i ovo.
CI_PNPM = "10.33.0"


def pnpm_upozorenje(lokalna: str | None, ci: str = CI_PNPM) -> str | None:
    """Vrati upozorenje ako se glavna verzija lokalnog pnpm-a razlikuje od CI-jeve, inače None."""
    lok = (lokalna or "").strip().lstrip("v")
    if not lok:
        return f"pnpm nije nađen; instaliraj s: npx pnpm@{ci} install --frozen-lockfile"
    if lok.split(".")[0] == ci.split(".")[0]:
        return None
    return (f"pnpm {lok} lokalno, CI koristi {ci}; instaliraj s: "
            f"npx pnpm@{ci} install --frozen-lockfile")


def lokalni_pnpm() -> str | None:
    try:
        r = subprocess.run("pnpm --version", shell=True, capture_output=True, text=True,
                           encoding="utf-8", timeout=30, stdin=subprocess.DEVNULL)
    except (OSError, subprocess.TimeoutExpired):
        return None
    return (r.stdout.strip() or None) if r.returncode == 0 else None


# ---------- naredbe ----------

def pocetak() -> int:
    t = ucitaj()
    if not t:
        print("kontrolne točke nema; zapiši je: graditelj.py zapis zadatak=… korak=… sljedece=…")
    else:
        print(f"TOČKA ({t.get('azurirano', '?')}): {t.get('zadatak', '—')}")
        for k in ("korak", "sljedece", "blokada"):
            if t.get(k):
                print(f"  {k}: {t[k]}")
    print(stog_kratko())
    upoz = pnpm_upozorenje(lokalni_pnpm())
    if upoz:
        print("  UPOZORENJE " + upoz)
    import stog  # noqa: E402  (stog_kratko je već dodao putanju)
    for red in stog.svjezina():
        print("  " + red)
    for ref in t.get("prs", []):
        try:
            z, pali, sha = stanje_pr(ref)
            print(f"  {ref} {sha} {z}" + (f": {', '.join(pali[:4])}" if pali else ""))
        except Exception as e:  # mreža ili gh: javi i nastavi
            print(f"  {ref} NEPROVJERENO ({e})")
    for ime in t.get("stabla", []):
        print("  " + neuredno(ime))
    try:
        kljuc, pocelo = procitano_kljuc(koordinacija()[1]), sada()  # vrijeme prije dohvata: ništa ne pada u procjep
        poruke = [c for c in nove_poruke(t.get(kljuc)) if za_graditelja(c["body"])]
        for c in poruke[-5:]:
            prvi = c["body"].strip().splitlines()[0][:160]
            print(f"  #{koordinacija()[1]} {c['created_at']} {c['html_url'].rsplit('-', 1)[-1]}: {prvi}")
        if not poruke:
            print(f"  #{koordinacija()[1]}: ništa novo za graditelja")
        t[kljuc] = pocelo
        spremi(t)
    except Exception as e:
        print(f"  #{koordinacija()[1]} NEPROVJERENO ({e})")
    return 0


def ci(argv: list[str]) -> int:
    kratko, broj = pr_ref(argv[0])
    repo = REPOI[kratko]
    sha = gh(f"repos/{repo}/pulls/{broj}")["head"]["sha"]
    runs = gh(f"repos/{repo}/commits/{sha}/check-runs?per_page=100")["check_runs"]
    z, pali = sazmi_provjere(runs)
    print(f"{argv[0]} {sha[:8]} {z}")
    for r in runs:
        if r.get("conclusion") not in LOSE:
            continue
        m = re.search(r"/job/(\d+)", r.get("html_url") or "")
        print(f"- {r['name']}")
        if not m:
            continue
        log = subprocess.run(["gh", "api", "--allow-escape-sequences", f"repos/{repo}/actions/jobs/{m.group(1)}/logs"],
                             capture_output=True, text=True, encoding="utf-8", errors="replace")
        if log.returncode != 0:
            print(f"    log nedostupan: {log.stderr.strip()[:160]}")
            continue
        kljucni = kljucni_redovi(log.stdout)
        for x in kljucni[:8]:
            print("    " + x.strip()[:220])
    return 0


def prati(argv: list[str]) -> int:
    kraj = time.time() + 60 * (int(argv[0]) if argv else 25)
    prije: dict = {}
    while time.time() < kraj:
        t = ucitaj()
        sad: dict = {"stog": stog_kratko().split("; ", 1)[1]}
        for ref in t.get("prs", []):
            try:
                z, pali, sha = stanje_pr(ref)
                sad[ref] = f"{sha} {z}" + (f" ({', '.join(pali[:3])})" if pali else "")
            except Exception:
                pass  # privremena greška mreže ne smije ubiti praćenje
        if prije:
            for red in razlike(prije, sad):
                print(red, flush=True)
        try:
            kljuc, pocelo = procitano_kljuc(koordinacija()[1]), sada()
            for c in nove_poruke(t.get(kljuc)):
                if za_graditelja(c["body"]):
                    print(f"#{koordinacija()[1]} nova poruka {c['html_url']}: {c['body'].strip().splitlines()[0][:140]}", flush=True)
            t[kljuc] = pocelo
            spremi(t)
        except Exception:
            pass
        prije = sad
        time.sleep(120)
    print("praćenje završilo (rok); ponovno pokreni ako treba", flush=True)
    return 0



# ---------- ocisti ----------

IZGRADNE = {".next", "dist", "test-results", "playwright-report", "blob-report"}
PRESKOCI = {"node_modules", ".git", ".pnpm-store"}
# Stabla koja graditelj ne dira (dogovor s orkestratorom); ocisti ih ni ne čita.
ZABRANJENA = {"g-loksrv2", "g-int29", "g-int08"}


def izgradne_mape(stablo: Path, dubina: int = 3) -> list[Path]:
    """Izgradne mape do zadane dubine, bez ulaska u node_modules i .git."""
    nadeno: list[Path] = []
    def obidi(mapa: Path, d: int) -> None:
        try:
            djeca = [x for x in mapa.iterdir() if x.is_dir() and not x.is_symlink()]
        except OSError:
            return
        for x in djeca:
            if x.name in IZGRADNE:
                nadeno.append(x)
            elif x.name not in PRESKOCI and d < dubina:
                obidi(x, d + 1)
    obidi(stablo, 1)
    return nadeno


def velicina(mapa: Path) -> int:
    ukupno = 0
    for korijen, _, datoteke in os.walk(mapa):
        for f in datoteke:
            try:
                ukupno += os.path.getsize(os.path.join(korijen, f))
            except OSError:
                pass
    return ukupno


def grana_nestala(status_b: str) -> bool:
    """Prvi red `git status -b --porcelain`: upstream obrisan na originu (spojen PR)."""
    return status_b.startswith("## ") and "[gone]" in status_b


def stablo_pod(naredba: str, korijen: Path) -> str | None:
    """Ime radnog stabla neposredno pod korijenom (DUCTURA_LOKALNO) iz naredbenog retka procesa."""
    n = (naredba or "").replace("\\", "/")
    k = str(korijen).replace("\\", "/").rstrip("/").lower() + "/"
    i = n.lower().find(k)
    if i < 0:
        return None
    ime = re.split(r"[/\"' ]", n[i + len(k):], maxsplit=1)[0]
    return ime if ime and not ime.startswith("_") else None


def aktivna_stabla(naredbe: list[str], korijen: Path) -> set[str]:
    return {ime for n in naredbe if (ime := stablo_pod(n, korijen))}


def naredbe_procesa() -> list[str]:
    """Naredbeni retci svih procesa. Baca RuntimeError kad popis ne uspije, jer se bez njega
    ne zna koja su stabla aktivna."""
    r = subprocess.run(["powershell", "-NoProfile", "-Command",
                        "Get-CimInstance Win32_Process | ForEach-Object { $_.CommandLine }"],
                       capture_output=True, text=True, timeout=60)
    retci = [x for x in r.stdout.splitlines() if x.strip()]
    if r.returncode != 0 or not retci:
        raise RuntimeError(f"popis procesa nije uspio (izlaz {r.returncode})")
    return retci


def obrisi_mapu(m: Path) -> tuple[int, list[str]]:
    """Briše mapu; vraća (oslobođeno bajtova, greške). Zaključane datoteke ostaju i javljaju se."""
    prije = velicina(m)
    greske: list[str] = []
    shutil.rmtree(m, onexc=lambda _f, put, e: greske.append(f"{put}: {e.__class__.__name__}"))
    ostalo = velicina(m) if m.exists() else 0
    return prije - ostalo, greske


def ocisti(argv: list[str]) -> int:
    obrisi = "--obrisi" in argv
    try:
        naredbe = naredbe_procesa()
    except (RuntimeError, OSError, subprocess.TimeoutExpired) as e:
        if obrisi:
            print(f"ODBIJENO: {e}; bez popisa procesa ne znam koja su stabla aktivna, ništa ne brišem")
            return 2
        print(f"upozorenje: {e}; aktivna stabla nepoznata, ispis uključuje sva stabla")
        naredbe = []
    aktivna = {ime for ime in aktivna_stabla(naredbe, LOKALNO) if (LOKALNO / ime).is_dir()}
    ukupno = 0
    neuspjelo: list[str] = []
    nestale = []
    for stablo in sorted(x for x in LOKALNO.iterdir() if x.is_dir() and not x.name.startswith("_")):
        if stablo.name in ZABRANJENA or not (stablo / ".git").exists():
            continue
        r = subprocess.run(["git", "status", "-b", "--porcelain"], cwd=stablo, capture_output=True, text=True, encoding="utf-8")
        prvi = (r.stdout.splitlines() or [""])[0]
        if grana_nestala(prvi):
            nestale.append(stablo.name)
        if stablo.name in aktivna:
            continue
        for m in izgradne_mape(stablo):
            ime = f"{stablo.name}/{m.relative_to(stablo).as_posix()}"
            if not obrisi:
                v = velicina(m)
                ukupno += v
                print(f"{ime}: {v / 1024**2:.0f} MB")
                continue
            v, greske = obrisi_mapu(m)
            ukupno += v
            if greske:
                neuspjelo.append(ime)
                print(f"{ime}: djelomično, oslobođeno {v / 1024**2:.0f} MB, ostalo {len(greske)} stavki (npr. {greske[0]})")
            else:
                print(f"{ime}: {v / 1024**2:.0f} MB obrisano")
    print(f"ukupno {ukupno / 1024**3:.2f} GB" + (" oslobođeno" if obrisi else " (graditelj.py ocisti --obrisi briše)")
          + f"; preskočena aktivna stabla: {', '.join(sorted(aktivna)) or 'nema'}")
    if neuspjelo:
        print("nije potpuno obrisano (zaključano ili bez prava): " + ", ".join(neuspjelo))
    if nestale:
        print("grana obrisana na originu (stablo se može ukloniti s git worktree remove): " + ", ".join(nestale))
    return 1 if neuspjelo else 0


def samotest() -> int:
    k = Path(r"D:\builds")
    assert stablo_pod(r"node D:\builds\g-x\node_modules\next\dist\bin\next start", k) == "g-x"
    assert stablo_pod(r"node d:/BUILDS/g-y/server.js", k) == "g-y"
    assert stablo_pod(r"node D:\builds\_alati\x.js", k) is None
    assert stablo_pod(r"node D:\buildsX\g-z\a.js", k) is None
    assert aktivna_stabla([r"x D:\Ductura\_lokalno\g-a\b", "y"], Path(r"D:\Ductura\_lokalno")) == {"g-a"}
    assert pr_ref("web#638") == ("web", 638)
    assert koord_iz("// KOORD_STARI\nexport const KOORD = 2061; // pun\nexport const KOORD_STARI = [2059];") == 2061
    assert procitano_kljuc(2059) == "procitano_2059" != procitano_kljuc(2061)
    assert koord_iz(None) == KOORD_ZADANO and koord_iz("const KOORD = 7;") == KOORD_ZADANO
    for los in ("x#1", "web638", "web#"):
        try:
            pr_ref(los)
            raise AssertionError(los)
        except ValueError:
            pass
    t = primijeni_zapis({}, ["zadatak=INT-31", "+pr=web#638", "+pr=srv#697", "-pr=web#638", "+stablo=g-pocetna"], "T")
    assert t["zadatak"] == "INT-31" and t["prs"] == ["srv#697"] and t["stabla"] == ["g-pocetna"] and t["azurirano"] == "T"
    assert primijeni_zapis(t, ["+pr=srv#697"], "U")["prs"] == ["srv#697"]
    try:
        primijeni_zapis({}, ["lozinka=x"], "T")
        raise AssertionError("nepoznato polje prošlo")
    except ValueError:
        pass
    assert sazmi_provjere([{"name": "a", "status": "completed", "conclusion": "success"}]) == ("PROLAZ", [])
    assert sazmi_provjere([{"name": "a", "status": "in_progress", "conclusion": None}]) == ("CEKA", [])
    assert sazmi_provjere([{"name": "b", "status": "completed", "conclusion": "failure"},
                           {"name": "a", "status": "in_progress", "conclusion": None}]) == ("PAD", ["b"])
    assert sazmi_provjere([{"name": "s", "status": "completed", "conclusion": "skipped"}]) == ("PROLAZ", [])
    assert sazmi_provjere([]) == ("NEMA PROVJERA", [])
    assert za_graditelja("NALOG graditelju: INT-32")
    assert not za_graditelja("NALOG wpilk-shema-v3 za pisca u oblaku")
    assert not za_graditelja("**GRADITELJ, PREDAJA** INT-31")
    assert not za_graditelja("**PREDAJA · INT-31 (DAN-1499) · 2026-11-24T22:10Z** · GRADITELJ\nSljedeći korak: INT-32")
    assert not za_graditelja("**PREDAJA · INT-32 (DAN-1500) · GRADITELJ**\n\nTablica")
    assert za_graditelja("**NALOG · INT-32**\nRadi graditelj; potpis · GRADITELJ nije u prvom retku")
    assert not za_graditelja("Izvještaj kruga bez ičega")
    assert not za_graditelja("NALOG wwebed25-popisv2\nZA LAB: graditelj nije potreban")
    assert not za_graditelja("**NALOG** wsrv-x\nINT-35 graditelj")
    assert not za_graditelja("IZVJEŠTAJ graditelj: tri lokalna posla\nINT-35")
    assert razlike({"a": "1"}, {"a": "1", "b": "2"}) == ["b: — → 2"]
    log = ("2026-11-24T21:27:46.1Z \x1b[31m  ✘ 3 [app] e2e/a.spec.ts:50\x1b[0m\n2026-11-24T21:27:46.2Z ok\n"
           "2026-11-24T21:27:46.3Z   1 failed\n2026-11-24T21:27:46.4Z   1 failed\n")
    assert kljucni_redovi(log) == ["✘ 3 [app] e2e/a.spec.ts:50", "1 failed"], kljucni_redovi(log)
    sys.path.insert(0, str(Path(__file__).parent))
    import stog  # noqa: E402
    n = r'"C:\Program Files\nodejs\node.exe" D:\Ductura\_lokalno\g-demo-web\node_modules\next\dist\server\lib\start-server.js'
    assert stog.stablo_iz_naredbe(n) == "g-demo-web", stog.stablo_iz_naredbe(n)
    assert stog.stablo_iz_naredbe("node D:/Ductura/_lokalno/g-pop4/packages/app/x.js") == "g-pop4"
    assert stog.stablo_iz_naredbe(r"node D:\Ductura\_lokalno\_alati\x.js") is None
    assert stog.stablo_iz_naredbe("node D:/drugo/app.js") is None and stog.stablo_iz_naredbe("") is None
    assert grana_nestala("## feat/x...origin/feat/x [gone]") and not grana_nestala("## main...origin/main [behind 2]")
    assert not grana_nestala(" M [gone].txt")
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        k = Path(d)
        for rel in ("packages/app/.next/x", "dist", "node_modules/a/dist", "e2e/test-results", "a/b/c/d/dist"):
            (k / rel).mkdir(parents=True)
        nadeno = sorted(m.relative_to(k).as_posix() for m in izgradne_mape(k))
        assert nadeno == ["dist", "e2e/test-results", "packages/app/.next"], nadeno
    assert aktivna_stabla([r"node D:\Ductura\_lokalno\g-ka03\node_modules\next start", r"node D:\Ductura\_lokalno\_alati\x"], Path(r"D:\Ductura\_lokalno")) == {"g-ka03"}
    assert pnpm_upozorenje("10.33.0") is None and pnpm_upozorenje("10.12.1") is None
    assert pnpm_upozorenje("v10.33.0\n") is None
    assert "npx pnpm@10.33.0" in (pnpm_upozorenje("11.9.0") or "")
    assert "nije nađen" in (pnpm_upozorenje(None) or "") and "nije nađen" in (pnpm_upozorenje("") or "")
    assert pnpm_upozorenje("9.15.0", "9.1.0") is None
    print("samotest prolazi")
    return 0


def main() -> int:
    naredba, argv = (sys.argv[1], sys.argv[2:]) if len(sys.argv) > 1 else ("", [])
    if naredba == "pocetak":
        return pocetak()
    if naredba == "zapis":
        spremi(primijeni_zapis(ucitaj(), argv, sada()))
        print(f"točka zapisana: {TOCKA}")
        return 0
    if naredba == "ci" and argv:
        return ci(argv)
    if naredba == "prati":
        return prati(argv)
    if naredba == "ocisti":
        return ocisti(argv)
    if naredba == "pnpm":
        lok = lokalni_pnpm()
        upoz = pnpm_upozorenje(lok)
        print(upoz or f"pnpm {lok} odgovara CI-ju ({CI_PNPM})")
        return 1 if upoz else 0
    if naredba == "samotest":
        return samotest()
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())
