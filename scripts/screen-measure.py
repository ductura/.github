"""Local read-only measurement helpers. No screenshot uploads."""
import argparse
import hashlib
import json
from pathlib import Path


def widths(breaks=(), dense=False):
    if dense:
        return range(320, 1921)
    sizes = {320, 390, 600, 768, 820, 900, 1024, 1180, 1366, 1440, 1920}
    for b in breaks:
        sizes.update(w for w in (b-1, b, b+1) if 320 <= w <= 1920)
    return sorted(sizes)


def scan(page, root, sizes, aligned=None, tolerance=1):
    """Call from the signed-in Playwright test after selecting the state."""
    results = []
    for width in sizes:
        page.set_viewport_size(dict(width=width, height=1050 if width == 820 else 900))
        page.locator(root).first.wait_for(state="visible", timeout=5000)
        data = page.evaluate("""async ([root,selector]) => {
          await document.fonts.ready;
          await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
          const rects = sel => [...document.querySelectorAll(sel)].map(e=>e.getBoundingClientRect())
            .filter(r=>r.width && r.height);
          const xs = selector ? rects(selector).map(r=>r.left+r.width/2) : [];
          const boxes = rects(root);
          return {width:innerWidth, overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth,
            ...boxes.flatMap(r=>[-r.left,r.right-innerWidth])),
            heights:boxes.map(r=>r.height), aligned:xs.length,
            drift:xs.length ? Math.max(...xs)-Math.min(...xs) : 0};
        }""", [root, aligned])
        data['ok'] = bool(data['heights']) and data['width'] == width and data['overflow'] <= tolerance and (
            not aligned or data['aligned'] >= 2 and data['drift'] <= tolerance)
        results.append(data)
    return results


def compare(reference, web):
    from PIL import Image, ImageChops
    names = {p.name for p in reference.glob('*.png')}
    if not names or names != {p.name for p in web.glob('*.png')}:
        raise ValueError('Nedostaju parovi snimki')
    out = []
    for name in sorted(names):
        files = [folder / name for folder in (reference, web)]
        a, b = [Image.open(p).convert('RGBA') for p in files]
        if a.size != b.size:
            raise ValueError(name + ' različite dimenzije')
        r, g, blue, alpha = ImageChops.difference(a, b).split()
        diff = ImageChops.lighter(ImageChops.lighter(r, g), ImageChops.lighter(blue, alpha))
        out.append(dict(file=name, width=a.width, height=a.height,
                        different=a.width*a.height-diff.histogram()[0],
                        hashes=[hashlib.sha256(p.read_bytes()).hexdigest() for p in files]))
    return out


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('reference', type=Path)
    ap.add_argument('web', type=Path)
    ap.add_argument('--review', action='store_true', help='Mjerenje za ručni pregled odstupanja')
    args = ap.parse_args()
    pairs = compare(args.reference, args.web)
    print(json.dumps(pairs, indent=2))
    if not args.review and any(p['different'] for p in pairs):
        raise SystemExit(1)
