#!/usr/bin/env python3
"""Dokaz validatora: pozitivan primjer prolazi, svaki tests/pad/*.json pada
s razlogom. Kategorije pada: whyHr, zabranjen pojam, predicate code,
nepoznato polje, NN kod, NN podrucje, vrsta rada, ISCED-F, languageId,
countryId, extends, duplikat, enum, prazan tekst, raspon broja, const,
obvezno polje, uniqueItems, nepoznat predicate op, area pravila.
Izlaz 0 samo ako pozitivan prolazi i svi negativni padaju."""
import pathlib, subprocess, sys

BASE = pathlib.Path(__file__).resolve().parent.parent
VALIDATE = BASE / "validate.py"


def run(args):
    return subprocess.run([sys.executable, str(VALIDATE), *args],
                          capture_output=True, text=True)


def main():
    ok = True
    pos = run([str(BASE / "tests/prolaz-general.json")])
    print(pos.stdout.strip())
    if pos.returncode != 0:
        ok = False
        print("GRESKA: pozitivan primjer mora proci")
    pads = sorted((BASE / "tests/pad").glob("*.json"))
    for f in pads:
        r = run(["--provjeri-extends", str(f)])
        reason = [line for line in r.stdout.splitlines() if line.startswith("- ")]
        status = "PAD kako treba" if r.returncode == 1 and reason else "GRESKA"
        if status == "GRESKA":
            ok = False
        print(f"{status}: {f.name}: {reason[0][2:] if reason else r.stdout.strip()}")
    print(f"\n{'PROLAZ' if ok else 'PAD'}: 1 pozitivan, {len(pads)} negativnih kategorija")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
