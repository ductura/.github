// prototip.mjs: compares key screens of the running local stack with Daniel's prototypes in
// docs/prototip (WEB repo). For each pair it saves a screenshot of the prototype and of the app
// at the same viewport, and a structural check: the visible control and heading texts of the
// prototype (buttons, links, headings, tabs, landmarks) that the app screen does not show.
// A pixel diff of static HTML against the app says nothing, so the report is side-by-side images
// plus the list of missing texts and the share of prototype texts present.
//
// usage (C:\Program Files\nodejs\node.exe, cwd anywhere):
//   node prototip.mjs --web <WEB stablo pod _lokalno> [--par editor,student,nastavnik] [--sirina 1366]
// Needs the stack from pregled.py (edge on localhost:8000, fake OIDC on :8090). Writes the
// report to _lokalno/_alati/izlaz/prototip/<datum>/index.html (outside every repo: screenshots
// may show seed names, so they are never committed or posted; post only the text summary).
//   node prototip.mjs samotest        pure-function checks
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const EDGE = 'http://localhost:8000';
const OIDC = 'http://localhost:8090';
const LOKALNO = process.env.DUCTURA_LOKALNO || 'D:\\Ductura\\_lokalno';

/** Pairs: prototype file (relative to WEB docs/prototip), seed account, how to reach the app screen. */
export const PAROVI = {
  editor: { prototip: 'editor/index.html', racun: 'demo-student', put: 'prvi-rad' },
  student: { prototip: 'Ductura_student.html', racun: 'demo-student', put: '/aplikacija/zadaci' },
  nastavnik: { prototip: 'Ductura_nastavnik.html', racun: 'demo-teacher', put: '/aplikacija/nastavnik' },
};

/** Normalises a UI text for comparison: whitespace, case, trailing counters and punctuation. */
export function normaliziraj(t) {
  return t.replace(/\s+/g, ' ').trim().toLowerCase().replace(/[\s:·•…,.]+$/u, '').replace(/\s*\(\d+\)$/, '');
}

/** Texts of `proto` missing from `app` and the share present (0..1). Ignores 1-char and numeric texts. */
export function usporedi(proto, app) {
  const p = [...new Set(proto.map(normaliziraj))].filter((t) => t.length > 1 && !/^[\d\s.,:%/-]+$/.test(t));
  const a = new Set(app.map(normaliziraj));
  const nedostaje = p.filter((t) => !a.has(t));
  return { ukupno: p.length, nedostaje, udio: p.length ? (p.length - nedostaje.length) / p.length : 1 };
}

const TEKSTOVI = `(() => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const sel = 'button, a[href], [role=button], [role=tab], [role=menuitem], h1, h2, h3, label, summary, [aria-label]';
  const out = [];
  for (const e of document.querySelectorAll(sel)) {
    if (!vis(e)) continue;
    const t = (e.getAttribute('aria-label') || e.textContent || '').replace(/\\s+/g, ' ').trim();
    if (t && t.length <= 60) out.push(t);
  }
  return out;
})()`;

async function prijava(page, racun) {
  await page.goto(EDGE + '/aplikacija/prijava');
  await page.getByRole('link', { name: 'Prijava sustavom AAI@EduHr', exact: true }).click();
  await page.waitForURL((u) => u.origin === OIDC, { timeout: 30000 });
  await page.locator(`button[name="account"][value="${racun}"]`).click();
  await page.waitForURL((u) => u.origin === EDGE && u.pathname.startsWith('/aplikacija/'), { timeout: 60000 });
}

async function doAppa(page, put) {
  if (put !== 'prvi-rad') return page.goto(EDGE + put, { waitUntil: 'networkidle' });
  // the seed's first work from the student's home page (same as e2e/sistem/student.ts openDemoWork)
  await page.goto(EDGE + '/aplikacija/zadaci', { waitUntil: 'networkidle' });
  const rad = page.locator('a[href*="/aplikacija/rad/"]').first();
  await rad.click({ timeout: 15000 });
  await page.waitForURL(/\/aplikacija\/rad\//, { timeout: 30000 });
  await page.waitForLoadState('networkidle');
}

async function main(argv) {
  const opt = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
  const webIme = opt('--web');
  if (!webIme) { console.log('upotreba: node prototip.mjs --web <stablo> [--par editor,student,nastavnik] [--sirina 1366]'); return 2; }
  const web = resolve(LOKALNO, webIme);
  const sirina = Number(opt('--sirina') || 1366);
  const parovi = (opt('--par') || Object.keys(PAROVI).join(',')).split(',');
  const require = createRequire(join(web, 'package.json'));
  const { chromium } = require('@playwright/test');
  const dan = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
  const izlaz = join(LOKALNO, '_alati', 'izlaz', 'prototip', dan);
  mkdirSync(izlaz, { recursive: true });
  const browser = await chromium.launch();
  const redovi = [];
  try {
    for (const ime of parovi) {
      const par = PAROVI[ime];
      if (!par) { console.log(`nepoznat par ${ime}`); continue; }
      const datoteka = join(web, 'docs', 'prototip', par.prototip);
      if (!existsSync(datoteka)) { console.log(`${ime}: nema ${datoteka}`); continue; }
      const ctx = await browser.newContext({ viewport: { width: sirina, height: 900 } });
      const page = await ctx.newPage();
      // the prototype loads Google Fonts; block every non-file request so it renders offline and leaks nothing
      await page.route((u) => !u.href.startsWith('file:'), (r) => r.abort());
      await page.goto(pathToFileURL(datoteka).href, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(800);
      const protoT = await page.evaluate(TEKSTOVI);
      await page.screenshot({ path: join(izlaz, `${ime}-prototip.png`) });
      await page.unrouteAll();
      await prijava(page, par.racun);
      await doAppa(page, par.put);
      const appT = await page.evaluate(TEKSTOVI);
      await page.screenshot({ path: join(izlaz, `${ime}-aplikacija.png`) });
      const r = usporedi(protoT, appT);
      redovi.push({ ime, ...r });
      console.log(`${ime}: ${Math.round(r.udio * 100)} % tekstova prototipa vidljivo u aplikaciji (${r.ukupno - r.nedostaje.length}/${r.ukupno}); nedostaje npr.: ${r.nedostaje.slice(0, 8).join(' | ')}`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  writeFileSync(join(izlaz, 'index.html'), `<!doctype html><meta charset="utf-8"><title>Prototip i aplikacija</title>
<style>body{font:14px system-ui;margin:16px}img{width:100%;border:1px solid #ccc}.p{display:grid;grid-template-columns:1fr 1fr;gap:12px}</style>
${redovi.map((r) => `<h2>${r.ime}: ${Math.round(r.udio * 100)} % (${r.ukupno - r.nedostaje.length}/${r.ukupno})</h2>
<div class="p"><figure><figcaption>prototip</figcaption><img src="${r.ime}-prototip.png"></figure><figure><figcaption>aplikacija</figcaption><img src="${r.ime}-aplikacija.png"></figure></div>
<details><summary>nedostaje u aplikaciji (${r.nedostaje.length})</summary><ul>${r.nedostaje.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>`).join('\n')}`);
  writeFileSync(join(izlaz, 'sazetak.json'), JSON.stringify(redovi, null, 1));
  console.log(`izvještaj: ${join(izlaz, 'index.html')}`);
  return 0;
}

function samotest() {
  const ok = (c, m) => { if (!c) throw new Error(m); };
  ok(normaliziraj('  Predaja  rada: ') === 'predaja rada', 'normaliziraj razmake i dvotočku');
  ok(normaliziraj('Komentari (3)') === 'komentari', 'normaliziraj brojač');
  const r = usporedi(['Pisanje', 'Kako vidi nastavnik', 'Izvori', '12', 'x'], ['pisanje', 'Izvori (2)']);
  ok(r.ukupno === 3 && r.nedostaje.length === 1 && r.nedostaje[0] === 'kako vidi nastavnik', 'usporedi');
  ok(usporedi([], ['a']).udio === 1, 'prazan prototip');
  ok(Object.values(PAROVI).every((p) => p.prototip && p.racun && p.put), 'parovi potpuni');
  console.log('samotest u redu');
  return 0;
}

const argv = process.argv.slice(2);
process.exitCode = argv[0] === 'samotest' ? samotest() : await main(argv);
