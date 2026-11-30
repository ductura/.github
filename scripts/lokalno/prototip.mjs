// prototip.mjs: compares key screens of the running local stack with Daniel's prototypes in
// docs/prototip (WEB repo). For each pair it saves a screenshot of the prototype and of the app
// at the same viewport, and a structural check: the visible control and heading texts of the
// prototype (buttons, links, headings, tabs, landmarks) that the app screen does not show.
// A pixel diff of static HTML against the app says nothing, so the report is side-by-side images
// plus the list of missing texts and the share of prototype texts present.
//
// usage (C:\Program Files\nodejs\node.exe, cwd anywhere):
//   node prototip.mjs --web <WEB stablo pod _lokalno> [--par editor,student,nastavnik] [--sirina 1366]
// Needs only the WEB server from `pregled.py start --web <stablo> --za prototip` (next start on localhost:5173,
// no SRV, Docker, Preloader or edge). The institution server is faked in the browser with the WEB repo's own
// invented e2e vectors (the same reads as e2e/a11y/fake-server.ts), so there is no sign-in and no seed; the
// tool checks that WEB answers before it starts a browser. Pairs run one at a time, each in its own headless Chromium
// that is closed before the next pair starts, so only one browser holds memory next to the stack.
// Writes the
// report to _lokalno/_alati/izlaz/prototip/<datum>/index.html (outside every repo: screenshots
// may show seed names, so they are never committed or posted; post only the text summary).
//   node prototip.mjs samotest        pure-function checks
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { freemem } from 'node:os';

const WEB = process.env.PROTOTIP_WEB_URL || 'http://localhost:5173';
const LOKALNO = process.env.DUCTURA_LOKALNO || 'D:\\Ductura\\_lokalno';
/** The tool runs only while this much RAM is free; start WEB with pregled.py start --web <stablo> --za prototip (>= 5 GB). */
export const MIN_RAM_GB = 4;
const slobodnoGb = () => freemem() / 1024 ** 3;

/** "Izmišljeni zadatak 1" of the "ready" vector of student.assignments.get (WEB e2e/a11y/fake-server.ts). */
export const ZADATAK = '1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e01';
/** Pairs: prototype file (relative to WEB docs/prototip), its screen in the prototype's "Ekran prototipa"
 *  list (the prototype opens on S-01 Prijava otherwise), faked role, app path. */
export const PAROVI = {
  editor: { prototip: 'editor/index.html', uloga: 'student', put: `/aplikacija/rad/${ZADATAK}` },
  student: { prototip: 'Ductura_student.html', ekran: 'S-02 Početna', uloga: 'student', put: '/aplikacija/zadaci' },
  nastavnik: { prototip: 'Ductura_nastavnik.html', ekran: 'N-01 Moji kolegiji', uloga: 'teacher', put: '/aplikacija/nastavnik' },
};

/** Answers of the faked institution server, path under /api/v1 -> JSON body, from the WEB tree's invented vectors. */
export function lazniOdgovori(web, uloga, procitaj = (p) => JSON.parse(readFileSync(join(web, p), 'utf8'))) {
  const zadaci = procitaj('src/components/student/fixtures/student.assignments.get.json').vectors.find((v) => v.name === 'ready').response.body;
  const nastavnik = procitaj('packages/app/e2e/fixtures/teacher.json');
  return {
    // the editor opens a work only with a journal scope and session tag (WEB e2e/editor-prototip-izgled.spec.ts)
    me: { role: uloga, displayName: 'Iva Izmišljena', institution: { slug: 'izm', displayName: 'Izmišljeni fakultet' },
      journalScope: 'd'.repeat(64), sessionTag: 'izmisljena-oznaka-prijave-0201' },
    'profile/interface-locale': { locale: null },
    'student/assignments': zadaci,
    'student/assignment-work': { assignments: [{ assignmentId: ZADATAK, workState: 'in_progress' }] },
    'teacher/courses': nastavnik['teacher.courses.get'],
    'teacher/mentorships': nastavnik['teacher.mentorships.get'],
  };
}

/** Routes every /api/v1 request of the page: `odgovori` first, then `zadano(method, pathname)` (the WEB
 *  e2e default of that contract operation); anything else answers 404 and is counted. */
async function lazniPosluzitelj(page, odgovori, zadano = () => null) {
  const nepoznato = new Set();
  await page.route('**/api/v1/**', (r) => {
    const { pathname } = new URL(r.request().url());
    const put = pathname.replace(/^\/api\/v1\//, '');
    if (put in odgovori) return r.fulfill({ json: odgovori[put] });
    const z = zadano(r.request().method(), pathname)?.answer;
    if (z) return r.fulfill({ status: z.status, contentType: z.contentType, body: z.body });
    nepoznato.add(put);
    return r.fulfill({ status: 404, json: { code: 'not_found' } });
  });
  return nepoznato;
}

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
    if (!vis(e) || e.closest('#proto-bar, .proto-note')) continue; // the prototype's own switcher and notes
    // both the accessible name and the visible text: an aria-label such as "Predaje: <task>" must not hide
    // the visible "Predaje", and "Otvori rad: <title>" also counts as its action "Otvori rad"
    const oznaka = (e.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').trim();
    // only what is shown: innerText skips hidden descendants, and a select shows just its chosen option
    const prikaz = e instanceof HTMLSelectElement ? (e.selectedOptions[0]?.text || '') : (e.innerText || '');
    const tekst = prikaz.replace(/\\s+/g, ' ').trim();
    for (const t of [oznaka, oznaka.split(': ')[0], tekst]) if (t && t.length <= 60) out.push(t);
  }
  return out;
})()`;

/** Launches headless Chromium with a bounded wait. A launch that never answers (seen once next to
 *  the running stack: the process started but its DevTools pipe stayed silent until Playwright's
 *  180 s default) is abandoned and retried with a fresh process instead of waiting longer. */
export async function pokreniPreglednik(chromium, { pokusaja = 2, cekanje = 30000, ispis = console.log } = {}) {
  for (let i = 1; ; i++) {
    const t = Date.now();
    try {
      const b = await chromium.launch({ headless: true, timeout: cekanje, args: ['--disable-gpu', '--disable-extensions'] });
      ispis(`preglednik spreman za ${Date.now() - t} ms`);
      return b;
    } catch (e) {
      if (i >= pokusaja) throw e;
      ispis(`preglednik se nije javio za ${Date.now() - t} ms (${String(e.message).split('\n')[0]}), novi pokušaj`);
    }
  }
}

/** Runs `obradi(browser, ime)` for each pair in its own browser, closed before the next pair starts.
 *  A failed pair is reported and the rest still run. Before each pair free RAM is checked: below
 *  MIN_RAM_GB the run stops and the remaining pairs count as failed. Returns the failed names. */
export async function obradiParove(imena, pokreni, obradi, ispis = console.log, slobodno = slobodnoGb) {
  const pali = [];
  for (const [i, ime] of imena.entries()) {
    const ram = slobodno();
    if (ram < MIN_RAM_GB) {
      ispis(`STOP: slobodno ${ram.toFixed(2)} GB < ${MIN_RAM_GB} GB, preostali parovi se ne pokreću: ${imena.slice(i).join(', ')}`);
      pali.push(...imena.slice(i));
      break;
    }
    let browser;
    try {
      browser = await pokreni();
      await obradi(browser, ime);
    } catch (e) {
      pali.push(ime);
      ispis(`${ime}: PAD ${String(e.message).split('\n')[0]}`);
    } finally {
      if (browser) await browser.close().catch(() => {});
    }
  }
  return pali;
}

/** True when the WEB server answers on /aplikacija/; otherwise the problem as text. */
export async function stogSpreman(dohvati = fetch) {
  const url = WEB + '/aplikacija/';
  try {
    const r = await dohvati(url, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
    if (r.status >= 500) return `WEB vraća ${r.status}`;
  } catch (e) {
    return `WEB (${url}) ne odgovara: ${e.message}`;
  }
  return true;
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
  const spreman = await stogSpreman();
  if (spreman !== true) { console.log(`WEB nije spreman: ${spreman} (pokreni pregled.py start --web <stablo> --za prototip)`); return 2; }
  // the WEB host e2e's default answer of every server-contract operation (e2e/fixtures/contract-api.ts, invented vectors)
  const { generatedDefaults } = await import(pathToFileURL(join(web, 'packages', 'app', 'e2e', 'fixtures', 'contract-api.ts')).href);
  const zadano = generatedDefaults();
  const ugovor = (metoda, put) => zadano.operation(metoda, put);
  const redovi = [];
  const pali = await obradiParove(parovi, () => pokreniPreglednik(chromium), async (browser, ime) => {
    const par = PAROVI[ime];
    if (!par) throw new Error(`nepoznat par ${ime}`);
    const datoteka = join(web, 'docs', 'prototip', par.prototip);
    if (!existsSync(datoteka)) throw new Error(`nema ${datoteka}`);
    const ctx = await browser.newContext({ viewport: { width: sirina, height: 900 } });
    const page = await ctx.newPage();
    // the prototype loads Google Fonts; block every non-file request so it renders offline and leaks nothing
    await page.route((u) => !u.href.startsWith('file:'), (r) => r.abort());
    await page.goto(pathToFileURL(datoteka).href, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (par.ekran) await page.selectOption('#proto-view', { label: par.ekran });
    await page.waitForTimeout(800);
    const protoT = await page.evaluate(TEKSTOVI);
    await page.screenshot({ path: join(izlaz, `${ime}-prototip.png`) });
    await page.unrouteAll();
    const nepoznato = await lazniPosluzitelj(page, lazniOdgovori(web, par.uloga), ugovor);
    await page.goto(WEB + par.put, { waitUntil: 'networkidle', timeout: 60000 });
    try {
      if (ime === 'editor') await page.locator('.ProseMirror[contenteditable="true"]').first().waitFor({ timeout: 20000 });
    } finally {
      if (nepoznato.size) console.log(`${ime}: lažni poslužitelj nema odgovor za ${[...nepoznato].join(', ')} (404)`);
    }
    const appT = await page.evaluate(TEKSTOVI);
    await page.screenshot({ path: join(izlaz, `${ime}-aplikacija.png`) });
    const r = usporedi(protoT, appT);
    redovi.push({ ime, ...r });
    console.log(`${ime}: ${Math.round(r.udio * 100)} % tekstova prototipa vidljivo u aplikaciji (${r.ukupno - r.nedostaje.length}/${r.ukupno}); nedostaje npr.: ${r.nedostaje.slice(0, 8).join(' | ')}`);
  });
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  writeFileSync(join(izlaz, 'index.html'), `<!doctype html><meta charset="utf-8"><title>Prototip i aplikacija</title>
<style>body{font:14px system-ui;margin:16px}img{width:100%;border:1px solid #ccc}.p{display:grid;grid-template-columns:1fr 1fr;gap:12px}</style>
${redovi.map((r) => `<h2>${r.ime}: ${Math.round(r.udio * 100)} % (${r.ukupno - r.nedostaje.length}/${r.ukupno})</h2>
<div class="p"><figure><figcaption>prototip</figcaption><img src="${r.ime}-prototip.png"></figure><figure><figcaption>aplikacija</figcaption><img src="${r.ime}-aplikacija.png"></figure></div>
<details><summary>nedostaje u aplikaciji (${r.nedostaje.length})</summary><ul>${r.nedostaje.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>`).join('\n')}`);
  writeFileSync(join(izlaz, 'sazetak.json'), JSON.stringify(redovi, null, 1));
  console.log(`izvještaj: ${join(izlaz, 'index.html')}`);
  return pali.length ? 1 : 0;
}

async function samotest() {
  const ok = (c, m) => { if (!c) throw new Error(m); };
  ok(normaliziraj('  Predaja  rada: ') === 'predaja rada', 'normaliziraj razmake i dvotočku');
  ok(normaliziraj('Komentari (3)') === 'komentari', 'normaliziraj brojač');
  const r = usporedi(['Pisanje', 'Kako vidi nastavnik', 'Izvori', '12', 'x'], ['pisanje', 'Izvori (2)']);
  ok(r.ukupno === 3 && r.nedostaje.length === 1 && r.nedostaje[0] === 'kako vidi nastavnik', 'usporedi');
  ok(usporedi([], ['a']).udio === 1, 'prazan prototip');
  ok(Object.values(PAROVI).every((p) => p.prototip && p.uloga && p.put), 'parovi potpuni');
  // launch: bounded wait, headless, a silent launch is retried with a fresh process
  const pozivi = [];
  const lazni = (odgovori) => ({ launch: async (o) => { pozivi.push(o); const x = odgovori.shift(); if (x instanceof Error) throw x; return x; } });
  const tiho = () => {};
  ok(await pokreniPreglednik(lazni([new Error('Timeout 30000ms exceeded.'), 'B']), { ispis: tiho }) === 'B', 'drugi pokušaj');
  ok(pozivi.length === 2 && pozivi.every((o) => o.headless === true && o.timeout === 30000), 'headless i ograničeno čekanje');
  let bacio = false;
  try { await pokreniPreglednik(lazni([new Error('a'), new Error('b'), 'C']), { ispis: tiho }); } catch { bacio = true; }
  ok(bacio && pozivi.length === 4, 'odustaje nakon dva pokušaja');
  // pairs: one browser at a time, closed after each pair, a failed pair does not stop the rest
  let otvoreno = 0, najvise = 0, zatvoreno = 0;
  const pokreni = async () => { otvoreno++; najvise = Math.max(najvise, otvoreno); return { close: async () => { otvoreno--; zatvoreno++; } }; };
  const pali = await obradiParove(['a', 'b', 'c'], pokreni, async (_b, ime) => { if (ime === 'b') throw new Error('x'); }, tiho, () => 6);
  ok(najvise === 1 && zatvoreno === 3 && otvoreno === 0, 'jedan preglednik po paru');
  ok(pali.length === 1 && pali[0] === 'b', 'pad jednog para');
  // RAM: below MIN_RAM_GB before a pair, no further browser starts
  const ramovi = [6, 3.9];
  let pokrenuto = 0;
  const stop = await obradiParove(['a', 'b', 'c'], async () => { pokrenuto++; return { close: async () => {} }; }, async () => {}, tiho, () => ramovi.shift());
  ok(pokrenuto === 1 && stop.join() === 'b,c', 'stop ispod 4 GB');
  // readiness: a refused or 5xx endpoint is reported before any browser starts
  ok(await stogSpreman(async () => ({ status: 200 })) === true, 'WEB spreman');
  ok(/WEB vraća 502/.test(await stogSpreman(async () => ({ status: 502 }))), 'WEB 502');
  ok(/WEB .* ne odgovara/.test(await stogSpreman(async () => { throw new Error('ECONNREFUSED'); })), 'WEB ne odgovara');
  // fake institution server: role and the invented vectors, no real data
  const vektori = { 'src/components/student/fixtures/student.assignments.get.json': { vectors: [{ name: 'ready', response: { body: { courses: [] } } }] },
    'packages/app/e2e/fixtures/teacher.json': { 'teacher.courses.get': { courses: [] }, 'teacher.mentorships.get': { items: [] } } };
  const o = lazniOdgovori('w', 'teacher', (p) => vektori[p]);
  ok(o.me.role === 'teacher' && o['student/assignments'].courses && o['teacher/courses'].courses, 'lažni odgovori');
  console.log('samotest u redu');
  return 0;
}

const argv = process.argv.slice(2);
process.exitCode = argv[0] === 'samotest' ? await samotest() : await main(argv);
