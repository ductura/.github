// Provjere i snimke: 1440, 1250, 1050 i 400 px, svijetlo i tamno.
// Upotreba: node snimi.cjs <@playwright/test> <axe.min.js> [putanja do Chromiuma]
'use strict';
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const { chromium } = require(process.argv[2]), axe = process.argv[3];
const url = pathToFileURL(path.join(__dirname, 'dist/predaja/index.html')).href, mapa = path.join(__dirname, 'snimke');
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
    for (const i of document.images) if (/swallow|grad/.test(i.src)) lose.push('crtež ili ptica: ' + i.src);
    // Naslov s fokusom nema okvir.
    const a = document.activeElement;
    if (/^H[1-4]$/.test(a?.tagName || '') && getComputedStyle(a).outlineStyle !== 'none') lose.push('okvir oko naslova: ' + a.innerText);
    for (const e of document.querySelectorAll('button,input:not([type=hidden]):not([type=file]),select,textarea')) {
      if (!vidi(e)) continue;
      const r = e.getBoundingClientRect(), ime = (e.getAttribute('aria-label') || e.innerText || e.title || e.labels?.[0]?.innerText || '').trim(), oznaka = e.closest('label')?.getBoundingClientRect();
      if (!ime) lose.push('bez imena: ' + e.outerHTML.slice(0, 120));
      if (Math.min(r.width, r.height) < 23.5 && !(oznaka && oznaka.height >= 23.5)) lose.push('malo: ' + ime + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
      if (e.closest('.su-glava,.su-pocetna')) {
        if (r.right > innerWidth + 1 || r.left < -1) lose.push('izvan zaslona: ' + ime);
        if (mob && r.height < 43.5 && e.type !== 'search') lose.push('prenisko na mobitelu: ' + ime + ' ' + r.height);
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
    await ctx.addInitScript(t => { if (!localStorage['ductura.final-look']) localStorage['ductura.final-look'] = JSON.stringify({ theme: t, paper: 'light', size: 100, sans: false }); }, tema);
    const p = await ctx.newPage();
    p.setDefaultTimeout(8000);
    p.on('pageerror', e => bad(g, 'pageerror ' + e.stack));
    p.on('console', m => { if (m.type() === 'error') bad(g, 'console ' + m.text()); });
    try {
      await p.goto(url);
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(500);
      const S = () => p.frames().find(f => f.url().includes('studio60'));
      const slika = i => p.screenshot({ path: path.join(mapa, i + '-' + g + '.png') });
      const otvoren = () => p.evaluate(() => document.querySelector('#studio').open);
      const cekajOtvoreno = async () => { await p.waitForFunction(() => document.querySelector('#studio').open); await S().waitForSelector('#d30-title'); await p.waitForTimeout(250); };
      const cekajZatvoreno = () => p.waitForFunction(() => !document.querySelector('#studio').open, null, { timeout: 5000 });
      const top = () => p.evaluate(() => Math.round(document.querySelector('#flow').scrollTop));
      const gumb = p.locator('.fr-studio');

      // 1. Predani rad i ulaz u Studio
      await p.evaluate(() => { document.querySelector('#flow').scrollTop = 900; });
      await p.waitForTimeout(200);
      const prije = await top();
      mora(g, await gumb.isVisible(), 'nema gumba Studio');
      await slika('1-predani-rad');
      await provjeri(p, g + ' rad', mob);
      const prvi = await p.evaluate(() => [...document.querySelectorAll('[data-p]')].map(x => x.textContent).join(''));
      await gumb.click();
      await cekajOtvoreno();
      mora(g, await S().evaluate(t => document.documentElement.dataset.theme === t, tema), 'tema nije prenesena');
      await slika('2-pocetna');
      await provjeri(S(), g + ' početna', mob);
      await S().fill('input[type=search]', 'csv');
      mora(g, await S().locator('.su-popis button:visible').count() > 0, 'pretraga ne nalazi csv');
      await S().fill('input[type=search]', 'xyzq');
      mora(g, await S().locator('.su-nema').isVisible() && !await S().locator('.su-pogledi').isVisible(), 'prazna pretraga');
      await S().click('.su-x');
      await cekajZatvoreno();
      mora(g, await top() === prije, 'X ne vraća na isto mjesto ' + prije + ' ' + await top());

      // 2. Oznaka u radu
      const dio = await p.evaluate(() => {
        const f = document.querySelector('#flow').getBoundingClientRect();
        const o = [...document.querySelectorAll('#flow [data-p]')].find(x => x.textContent.length > 120 && !/[\d„(]/.test(x.textContent.slice(0, 90)) && x.getBoundingClientRect().top > f.top + 120) || document.querySelector('#flow [data-p]');
        o.scrollIntoView({ block: 'center' });
        const t = document.createTreeWalker(o, NodeFilter.SHOW_TEXT).nextNode(), r = document.createRange();
        r.setStart(t, 0); r.setEnd(t, Math.min(t.length, 80));
        const s = getSelection(); s.removeAllRanges(); s.addRange(r);
        o.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); o.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
        return r.toString();
      });
      await p.waitForTimeout(500);
      const ulaz = p.locator('[data-act="studio:sel"],[data-a="studio:sel"],[data-do="studio:sel"]').first();
      mora(g, await ulaz.isVisible(), 'nema ulaza na oznaci');
      await slika('3-oznaka');
      await provjeri(p, g + ' oznaka', mob);
      await ulaz.click();
      await cekajOtvoreno();
      mora(g, (await S().locator('.su-citat').innerText()).startsWith(dio.trim().slice(0, 50)), 'oznaka nije stigla');
      await slika('4-oznaceno');
      await provjeri(S(), g + ' označeno', mob);

      // 3. Esc: alat, početna, rad
      await S().click('.su-red[data-dgo]');
      await p.waitForTimeout(250);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(200);
      mora(g, await S().locator('.su-pocetna').count() === 1 && await otvoren(), 'Esc iz alata ne vodi na početnu');
      await p.keyboard.press('Escape');
      await cekajZatvoreno().catch(() => bad(g, 'Esc ne zatvara Studio'));

      // 4. Pogledi na rad
      for (const k of ['diff', 'remarks', 'review', 'preview', 'receipt']) {
        await gumb.click();
        await cekajOtvoreno();
        await S().click(`[data-pogled=${k}]`);
        await cekajZatvoreno();
        await p.waitForTimeout(450);
        await slika('5-pogled-' + k);
        await provjeri(p, g + ' pogled ' + k, mob);
        await p.reload();
        await p.waitForTimeout(500);
      }

      // 5. Obrana uživo
      await gumb.click();
      await cekajOtvoreno();
      await S().click('.su-red[data-dgo=live]');
      await S().waitForSelector('[data-do=cm-whole]');
      await S().click('[data-do=cm-whole]');
      await S().fill('#cm-question', 'Na čemu temeljiš ovaj zaključak?');
      await p.waitForTimeout(150);
      await slika('6-obrana-pitanje');
      await provjeri(S(), g + ' obrana pitanje', false);
      await S().click('[data-do=cm-start]');
      await p.waitForTimeout(300);
      await slika('7-obrana-ceka');
      await provjeri(S(), g + ' obrana čeka', false);
      await S().click('[data-do=cm-demo]');
      await p.waitForTimeout(300);
      await slika('8-obrana-dokaz');
      mora(g, await S().locator('.d-quote').first().isVisible(), 'dokaz se ne vidi');
      await provjeri(S(), g + ' obrana dokaz', false);
      await S().locator('.sn-dokaz [data-dgo],.sn-dokaz button').first().click();
      await cekajZatvoreno().catch(() => bad(g, '„Otvori u radu” ne vraća na rad'));
      await p.waitForTimeout(400);
      await slika('9-skok-u-rad');

      // 6. Svi alati
      if (w === 1440 || mob) {
        await gumb.click();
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
      mora(g, prvi === await p.evaluate(() => [...document.querySelectorAll('[data-p]')].map(x => x.textContent).join('')), 'tekst rada je promijenjen');
    } catch (e) { bad(g, 'prekid ' + e.stack); await p.screenshot({ path: path.join(mapa, 'prekid-' + g + '.png') }); }
    await ctx.close();
    console.log('gotovo', g);
  }
  await b.close();
  console.log('provjera:', provjera, 'lose:', n);
  process.exit(n ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
