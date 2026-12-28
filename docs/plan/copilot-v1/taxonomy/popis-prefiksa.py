#!/usr/bin/env python3
"""Popis prefiksa Lekta paketa iz lokalnog Institution_server repozitorija.
Upotreba: python3 popis-prefiksa.py /put/do/Institution_server/server/domain/lekta/paketi
Ispisuje broj datoteka, broj prefiksa i popis prefiksa s brojem paketa."""
import collections, pathlib, sys
folder = pathlib.Path(sys.argv[1])
names = sorted(p.name for p in folder.glob("*.json"))
pref = collections.Counter(n.split("-")[0] for n in names)
print(f"datoteka: {len(names)}")
print(f"prefiksa: {len(pref)}")
for p in sorted(pref): print(p, pref[p])
