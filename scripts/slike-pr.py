#!/usr/bin/env python3
"""Nove snimke jednog PR-a u jednoj slici, da ih model pregleda jednim čitanjem.

Upotreba: python3 -I scripts/slike-pr.py <klon> <puna glava> <izlazna mapa> [--tema tamna|svijetla|obje]

Iz klona vadi snimke iz docs/snimke/ koje je glava dodala ili promijenila prema origin/main, bez
snimaka „prije”. Ispisuje putanje izvučenih datoteka, a zadnji redak je kolaž. Traži Pillow.
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

DARK = re.compile(r"dark|tamna", re.I)
LIGHT = re.compile(r"light|svijetla", re.I)
BEFORE = re.compile(r"(^|[/_-])prije([/_.-]|$)", re.I)
WIDTH, GAP, MAX_HEIGHT = 1600, 10, 640


def wanted(path, theme):
    if not path.startswith("docs/snimke/") or not path.endswith(".png") or BEFORE.search(path):
        return False
    other = {"tamna": LIGHT, "svijetla": DARK}.get(theme)
    return not (other and other.search(path))


def place(sizes, width=WIDTH, gap=GAP):
    """Položaj svake slike u redovima zadane širine i ukupna visina."""
    spots, x, y, row = [], 0, 0, 0
    for w, h in sizes:
        if x and x + w > width:
            x, y, row = 0, y + row + gap, 0
        spots.append((x, y))
        x, row = x + w + gap, max(row, h)
    return spots, y + row


def git(clone, *args):
    return subprocess.run(["git", "-C", clone, *args], check=True, capture_output=True).stdout


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("klon")
    ap.add_argument("glava")
    ap.add_argument("mapa")
    ap.add_argument("--tema", choices=["tamna", "svijetla", "obje"], default="tamna")
    a = ap.parse_args()
    if not re.fullmatch(r"[0-9a-f]{40}", a.glava):
        sys.exit("slike-pr: glava mora imati 40 znakova")
    from PIL import Image

    git(a.klon, "fetch", "-q", "origin", "main", a.glava)
    names = git(a.klon, "diff", "--name-only", "--diff-filter=AM", f"origin/main...{a.glava}", "--", "docs/snimke").decode().split("\n")
    names = [n for n in names if wanted(n, a.tema)]
    if not names:
        print("Nema novih snimaka.")
        return
    out = Path(a.mapa)
    out.mkdir(parents=True, exist_ok=True)
    pictures = []
    for name in names:
        file = out / name.removeprefix("docs/snimke/").replace("/", "_")
        file.write_bytes(git(a.klon, "show", f"{a.glava}:{name}"))
        print(file)
        im = Image.open(file).convert("RGB")
        w = 230 if im.height > im.width else 560
        im = im.resize((w, max(1, im.height * w // im.width)))
        pictures.append(im.crop((0, 0, w, min(im.height, MAX_HEIGHT))))
    spots, height = place([p.size for p in pictures])
    sheet = Image.new("RGB", (WIDTH, height), (110, 60, 60))
    for p, spot in zip(pictures, spots):
        sheet.paste(p, spot)
    sheet.save(out / "kolaz.png")
    print(out / "kolaz.png")


if __name__ == "__main__":
    main()
