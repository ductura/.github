// Provjere i snimke: 1440, 1250, 1050 i 400 px, svijetlo i tamno.
// Upotreba: node snimi.cjs <@playwright/test> <axe.min.js> [putanja do Chromiuma]
'use strict';
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const { chromium } = require(process.argv[2]), axe = process.argv[3];
const url = pathToFileURL(path.join(__dirname, 'dist/index.html')).href, mapa = path.join(__dirname, 'snimke');
let n = 0, provjera = 0;
const bad = (g, t) => { n++; console.log('LOSE', g, String(t).slice(0, 600)); };
const mora = (g, uvjet, t) => { provjera++; if (!uvjet) bad(g, t); };

async function provjeri(okvir, ime, mob) {
  const r = await okvir.evaluate(mob => {
    const lose = [], vidi = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && r.width && r.height && s.pointerEvents !== 'none'; };
    const t = document.body.innerText, m = t.match(/.{0,30}(?:·|\bundefined\b|\bNaN\b|[Ii]zmišljen).{0,30}/);
    if (m) lose.push('tekst: ' + m[0]);
    const v = document.documentElement.scrollWidth - innerWidth;
    if (v > 0) lose.push('vodoravni višak ' + v);
    for (const e of document.querySelectorAll('button,input:not([type=hidden]):not([type=file]),select,textarea')) {
      if (!vidi(e)) continue;
      const r = e.getBoundingClientRect(), ime = (e.getAttribute('aria-label') || e.innerText || e.title || e.labels?.[0]?.innerText || '').trim(), oznaka = e.closest('label')?.getBoundingClientRect();
      if (!ime) lose.push('bez imena: ' + e.outerHTML.slice(0, 120));
      // U samom radu mjere se samo dijelovi prototipa; ostalo je dio oglednog rada.
      if ((!document.querySelector('#writing') || e.closest('.studioUlaz,#prijedlogStudija')) && Math.min(r.width, r.height) < 23.5 && !(oznaka && oznaka.height >= 23.5)) lose.push('malo: ' + ime + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
      if (e.closest('.studioUlaz,.su-glava,.su-pocetna,#prijedlogStudija')) {
        if (r.right > innerWidth + 1 || r.left < -1) lose.push('izvan zaslona: ' + ime);
        if (mob && !e.closest('#head') && r.height < 43.5 && e.type !== 'search') lose.push('prenisko na mobitelu: ' + ime + ' ' + r.height);
      }
    }
    return lose;
  }, mob);
  provjera++;
  for (const l of r) bad(ime, l);
  if (!await okvir.evaluate(() => !!window.axe)) await okvir.addScriptTag({ path: axe });
  const a = await okvir.evaluate(() => axe.run(document, { iframes: false, preload: false, runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }).then(r => r.violations.map(v => v.id + ' x' + v.nodes.length + ': ' + v.nodes[0].target + ' | ' + (v.nodes[0].any[0]?.message || ''))));
  provjera++;
  for (const v of a) bad(ime, 'axe ' + v);
}

(async () => {
  fs.rmSync(mapa, { recursive: true, force: true });
  fs.mkdirSync(mapa);
  const b = await chromium.launch(process.argv[4] ? { executablePath: process.argv[4] } : {});
  for (const tema of ['dark', 'light']) for (const w of [1440, 1250, 1050, 400]) {
    const mob = w === 400, g = w + '-' + (tema === 'dark' ? 'tamno' : 'svijetlo');
    const ctx = await b.newContext({ viewport: { width: w, height: mob ? 844 : 900 }, deviceScaleFactor: mob ? 2 : 1, colorScheme: tema, hasTouch: mob, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    p.on('pageerror', e => bad(g, 'pageerror ' + e.stack));
    p.on('console', m => { if (m.type() === 'error') bad(g, 'console ' + m.text()); });
    await p.goto(url);
    await p.evaluate(async t => { prefs.theme = t; prefs.smooth = false; looks(); await document.fonts.ready; }, tema);
    await p.waitForTimeout(500);
    const S = () => p.frames().find(f => f.url().includes('studio60'));
    const slika = i => p.screenshot({ path: path.join(mapa, i + '-' + g + '.png') });
    const otvoren = () => p.evaluate(() => document.querySelector('#studio').open);
    const cekajOtvoreno = async () => { await p.waitForFunction(() => document.querySelector('#studio').open); await S().waitForSelector('#d30-title'); await p.waitForTimeout(250); };
    const cekajZatvoreno = () => p.waitForFunction(() => !document.querySelector('#studio').open, null, { timeout: 5000 });
    const html = () => p.evaluate(() => ed.innerHTML);
    // Oznaka usred rada, u odlomku bez navoda i brojki
    const oznaci = () => p.evaluate(() => {
      const o = [...ed.querySelectorAll(':scope>p')].filter(x => !x.querySelector('a,sup,[data-cite],[data-foot]') && !/[\d„(]/.test(x.textContent) && x.textContent.length > 140)[1] || ed.querySelector(':scope>p');
      ed.focus({ preventScroll: true }); scrollToNode(o, 220);
      const t = document.createTreeWalker(o, NodeFilter.SHOW_TEXT).nextNode(), r = document.createRange();
      r.setStart(t, 0); r.setEnd(t, Math.min(t.length, 90)); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      return { id: o.id, tekst: o.textContent, dio: r.toString() };
    });
    const stanje = () => p.evaluate(() => ({ top: Math.round(scrollBox.scrollTop), dio: getSelection().toString() }));
    const ulazOznake = mob ? '#dock [data-studio-otvori]' : '#bubble [data-studio-otvori]';

    // 1. Gumb u gornjoj traci, bez oznake
    await p.evaluate(() => { scrollBox.scrollTop = 900; });
    await p.waitForTimeout(150);
    const prije = await stanje();
    mora(g, await p.locator('#head [data-studio-otvori]').isVisible(), 'nema gumba Studio');
    await slika('1-rad');
    await provjeri(p, g + ' rad', false);
    await p.click('#head [data-studio-otvori]');
    await cekajOtvoreno();
    await slika('2-pocetna');
    await provjeri(S(), g + ' početna', mob);
    await S().fill('input[type=search]', 'csv');
    mora(g, await S().locator('.su-popis button:visible').count() > 0, 'pretraga ne nalazi csv');
    await S().fill('input[type=search]', 'xyzq');
    mora(g, await S().locator('.su-nema').isVisible(), 'nema poruke za praznu pretragu');
    await S().click('.su-x');
    await cekajZatvoreno();
    mora(g, (await stanje()).top === prije.top, 'X ne vraća na isto mjesto ' + JSON.stringify([prije, await stanje()]));

    // 2. Oznaka
    let o = await oznaci();
    await p.waitForTimeout(600);
    mora(g, await p.locator(ulazOznake).isVisible(), 'nema ulaza na oznaci');
    mora(g, await p.evaluate(() => { const b = [...document.querySelectorAll('#bubble>*')]; return b.every((n, i) => n.scrollWidth <= n.clientWidth + 1 && b.slice(i + 1).every(m => { const x = n.getBoundingClientRect(), y = m.getBoundingClientRect(); return !x.width || !y.width || x.right <= y.left + 1 || x.bottom <= y.top + 1; })); }), 'gumbi u oblačiću se preklapaju');
    await slika('3-oznaka');
    await provjeri(p, g + ' oznaka', false);
    const s1 = await stanje();
    await p.click(ulazOznake);
    await cekajOtvoreno();
    mora(g, (await S().locator('.su-citat').innerText()).startsWith(o.dio.trim().slice(0, 60)), 'oznaka nije stigla');
    await slika('4-oznaceno');
    await provjeri(S(), g + ' označeno', mob);

    // 3. Esc: alat, početna, rad
    await S().click('.su-red[data-dgo=alternatives]');
    await p.waitForTimeout(250);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(200);
    mora(g, await S().locator('.su-pocetna').count() === 1 && await otvoren(), 'Esc iz alata ne vodi na početnu');
    await p.keyboard.press('Escape');
    await cekajZatvoreno().catch(() => bad(g, 'Esc ne zatvara Studio'));
    await p.waitForTimeout(350);
    const s2 = await stanje();
    mora(g, s1.top === s2.top && s1.dio === s2.dio, 'Esc ne vraća isto mjesto ' + JSON.stringify([s1, s2]));

    // 4. Prijedlog kroz stvarni alat
    const izvorno = await html();
    const novi = o.tekst.replace(/^(\S+ \S+)/, '$1 doista').replace(/\.\s*$/, ', što je važno za nastavak rada.');
    const posalji = async snimi => {
      await oznaci();
      await p.waitForTimeout(600);
      await p.click(ulazOznake);
      await cekajOtvoreno();
      await S().click('.su-red[data-dgo=alternatives]');
      await S().waitForSelector('textarea[data-side=B]');
      await S().fill('textarea[data-side=B]', novi);
      mora(g, await S().locator('[data-uradu=A]').isVisible() && !await S().locator('[data-uradu=B]').isVisible(), 'oznaka „U radu” ne prati tekst');
      if (snimi) { await slika('5-alat'); await provjeri(S(), g + ' dvije verzije', false); }
      await S().click('[data-do=df-save-pair]');
      if (await S().locator('[data-do=df-choose][data-letter=B][aria-pressed=false]').count()) await S().click('[data-do=df-choose][data-letter=B]');
      await S().click('[data-do=df-apply]');
      await S().click('[data-do=df-confirm-apply]');
      await cekajZatvoreno();
      await p.waitForTimeout(500);
    };
    await posalji(true);
    mora(g, await p.locator('#prijedlogStudija').isVisible(), 'prijedlog se ne vidi');
    mora(g, await html() === izvorno, 'rad je promijenjen prije potvrde');
    const poklapa = await p.evaluate(() => { const t = document.querySelector('#prijedlogStudija').getBoundingClientRect(), s = scrollBox.getBoundingClientRect(); return { preko: [...ed.children].filter(n => { const d = document.createRange(); d.selectNodeContents(n); const r = d.getBoundingClientRect(); return r.height && r.bottom > t.top + 1 && r.top < t.bottom - 1; }).length, prijelom: [...document.querySelectorAll('#paper>[data-page-band]')].filter(n => { const r = n.getBoundingClientRect(); return r.bottom > t.top + 1 && r.top < t.bottom - 1; }).length, oznaka: !getSelection().isCollapsed || !document.querySelector('#bubble').hidden, vidi: t.bottom <= s.bottom + 1 && t.top >= s.top }; });
    mora(g, !poklapa.preko && !poklapa.prijelom && !poklapa.oznaka && poklapa.vidi, 'prijedlog prekriva tekst ili nije u vidu ' + JSON.stringify(poklapa));
    await slika('6-prijedlog');
    await provjeri(p, g + ' prijedlog', mob);
    await p.click('[data-prijedlog=ne]');
    mora(g, await html() === izvorno && !await p.locator('#prijedlogStudija').count(), 'odbijanje mijenja rad');
    await posalji(false);
    await p.click('[data-prijedlog=da]');
    await p.waitForTimeout(300);
    const t = await p.evaluate(id => document.getElementById(id)?.textContent, o.id);
    mora(g, t === novi, 'prihvaćeni tekst nije točan: ' + t);
    mora(g, await p.evaluate(() => work.trace[0]?.action === 'Iz Studija'), 'nema zapisa iz Studija');
    await slika('7-prihvaceno');
    await p.evaluate(() => undo());
    await p.waitForTimeout(300);
    mora(g, await html() === izvorno, 'poništavanje ne vraća rad');

    // 5. Ostale vrste prijedloga i svi alati
    if (w === 1440 || mob) {
      const red = await p.evaluate(() => [...ed.querySelectorAll(':scope>h2')].map(x => x.id));
      const drugi = [...red]; [drugi[1], drugi[2]] = [drugi[2], drugi[1]];
      for (const [ime, f, a] of [
        ['umetni', a => D30.host.insertAfter(a.id, 'Ovo je odlomak s police.', { before: true }), o],
        ['ukloni', a => D30.host.park(a.id, a.tekst), o],
        ['premjesti', a => D30.host.reorder(a), drugi],
      ]) {
        await p.click('#head [data-studio-otvori]');
        await cekajOtvoreno();
        mora(g, await S().evaluate(f, a), ime + ' je odbijen');
        await cekajZatvoreno();
        await p.waitForTimeout(400);
        mora(g, await p.locator('#prijedlogStudija').isVisible(), ime + ' se ne vidi');
        await slika('8-' + ime);
        await p.click('[data-prijedlog=da]');
        await p.waitForTimeout(300);
        const poslije = await html();
        mora(g, poslije !== izvorno, ime + ' nije primijenjen');
        if (ime === 'premjesti') mora(g, JSON.stringify(await p.evaluate(() => [...ed.querySelectorAll(':scope>h2')].map(x => x.id))) === JSON.stringify(drugi), 'redoslijed nije točan');
        await p.evaluate(() => undo());
        await p.waitForTimeout(300);
        mora(g, await html() === izvorno, ime + ' se ne poništava');
      }
      await p.click('#head [data-studio-otvori]');
      await cekajOtvoreno();
      const alati = await S().evaluate(() => D30.entries.map(e => e.id));
      for (const id of alati) {
        await S().evaluate(id => D30.open(id, {}), id);
        await p.waitForTimeout(120);
        mora(g, await S().locator('#d30-title').isVisible(), id + ' se ne otvara');
        await provjeri(S(), g + ' ' + id, false);
      }
      console.log(g, 'alata otvoreno:', alati.length);
    }
    await ctx.close();
    console.log('gotovo', g);
  }
  await b.close();
  console.log('provjera:', provjera, 'lose:', n);
  process.exit(n ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
