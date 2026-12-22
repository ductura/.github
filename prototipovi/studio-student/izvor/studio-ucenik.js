// Studio za studenta: domaćin alata u prozoru nad radom i kratka početna.
(() => {
'use strict';
const D = window.D30, { h, icon, register, groups, entries } = D;
const javi = o => parent.postMessage(o, '*');

// Alati koji pripadaju nastavniku ne prikazuju se studentu.
const nastavnikovi = new Set(['blind', 'coMentor', 'standards', 'groupGuide']);
for (const g of groups) g[2].splice(0, g[2].length, ...g[2].filter(([id]) => !nastavnikovi.has(id)));
entries.splice(0, entries.length, ...entries.filter(t => !nastavnikovi.has(t.id)));

let model = null, sidro = { id: '', quote: '', offset: 0 };
const blok = id => model?.blocks.find(b => b.id === id);
const prijedlog = o => {
  javi({ studio: 'prijedlog', alat: document.querySelector('.d30 #d30-title')?.textContent || '', ...o });
  // Alat prvo zapiše svoju bilješku, a zatim se vraćamo na rad.
  queueMicrotask(() => D.close());
  return true;
};
D.host = {
  edition: '1',
  scope: () => model?.key || 'student',
  read: () => model,
  prepare: () => sidro,
  jump: b => javi({ studio: 'skok', id: b.id }),
  goToWord(id, offset = 0) { D.close(); javi({ studio: 'skok', id, offset, pisi: true }); },
  toggleRole() {}, teacher: () => false, canWrite: () => true, typing: () => false, resetDock() {}, contextBlock: () => null,
  editor: () => document.getElementById('paper'),
  replace(id, staro, novo) {
    const t = blok(id)?.text;
    if (!t || t.split(staro).length !== 2) return false;
    return prijedlog({ vrsta: 'zamjena', id, staro: t, novo: t.replace(staro, () => novo) });
  },
  applyDraft(id, staro, novo) {
    if (blok(id)?.text !== staro || !novo.trim() || novo === staro) return false;
    return prijedlog({ vrsta: 'zamjena', id, staro, novo });
  },
  insertAfter(id, novo, { before = false, table } = {}) {
    if (table || !blok(id) || !novo?.trim()) return false;
    return prijedlog({ vrsta: 'umetni', id, novo, prije: before });
  },
  park(id, staro) { return blok(id)?.text === staro && prijedlog({ vrsta: 'ukloni', id, staro }); },
  reorder: red => prijedlog({ vrsta: 'premjesti', red }),
  resume: () => false,
};
D.onExit = () => javi({ studio: 'zatvori' });

const normalize = t => t.toLocaleLowerCase('hr').normalize('NFD').replace(/\p{M}/gu, '');
const alat = id => entries.find(t => t.id === id);
const zaOznaku = t => /\d/.test(t) ? ['calculations', 'charts', 'values', 'impact', 'live'] : /[„“”"(]/.test(t) ? ['citation', 'impact', 'pdf', 'matrix', 'live'] : ['alternatives', 'shelf', 'understanding', 'map', 'live'];
const redak = (t, id = '', opis = t.desc) => `<button type="button" class="su-red" data-dgo="${t.id}"${id ? ` data-on-selection data-dblock="${h(id)}"` : ''}>${icon(t.icon, 17)}<span><b>${h(t.title)}</b><small>${h(opis)}</small></span>${icon('ChevronRight', 15)}</button>`;
const izvora = n => { const d = n % 10, s = n % 100; return n + (d === 1 && s !== 11 ? ' izvor' : d > 1 && d < 5 && (s < 12 || s > 14) ? ' izvora' : ' izvora'); };

register('home', {
  render(c) {
    const oznaka = c.quote.trim(), ovdje = c.blocks.find(b => b.id === c.selected) || c.blocks[0];
    const bez = c.data.continuity?.student, nastavak = c.blocks.find(b => b.id === bez?.id);
    const obrana = c.data.committee?.rounds?.at(-1);
    let vrh;
    if (oznaka) {
      vrh = `<h2>Označeno u radu</h2><blockquote class="su-citat">${h(oznaka.slice(0, 260))}${oznaka.length > 260 ? '…' : ''}</blockquote>
        <div class="su-redci">${zaOznaku(oznaka).map(alat).filter(Boolean).map(t => redak(t, ovdje?.id)).join('')}</div>`;
    } else {
      const r = [];
      if (nastavak) r.push(redak(alat('writing'), nastavak.id, `Nastavi u dijelu „${nastavak.heading}”.`));
      if (obrana && !obrana.closed) r.push(redak(alat('live'), '', 'Obrana je u tijeku. Nastavi od zadnjeg pitanja.'));
      if (c.sources.length) r.push(redak(alat('impact'), ovdje?.id, `Rad ima ${izvora(c.sources.length)}. Pogledaj što ostaje kad jedan izostaviš.`));
      if (ovdje) r.push(redak(alat('understanding'), ovdje.id, `Provjeri je li jasan odlomak na kojem si stao: „${ovdje.text.slice(0, 70).trim()}…”`));
      r.push(redak(alat('preflight')));
      vrh = `<h2>Za ovaj rad</h2><div class="su-redci">${r.slice(0, 4).join('')}</div>`;
    }
    return `<div class="su-pocetna"><h1 tabindex="-1" id="d30-title" class="su-naslov">${oznaka ? 'Što želiš s ovim dijelom?' : 'Što želiš napraviti?'}</h1>
      <label class="d-search su-trazi">${icon('Search', 17)}<input type="search" autocomplete="off" aria-label="Pretraži alate" placeholder="Pretraži alate"></label>
      <section class="su-vrh">${vrh}</section>
      <section class="su-svi"><h2>Svi alati</h2><div class="su-popis">${groups.map(([g, , sub]) => `<section><h3>${h(g)}</h3>${sub.map(([id, t, ic, opis]) => `<button type="button" data-dgo="${id}" title="${h(opis)}">${icon(ic, 16)}<span>${h(t)}</span></button>`).join('')}</section>`).join('')}</div>
      <p role="status" class="su-nema" hidden>Nema takvog alata. Pokušaj s drugom riječi.</p></section>
      <p class="su-dno">Bilješke Studija čuvaju se na ovom uređaju.</p></div>`;
  },
  mount(c) {
    const q = c.root.querySelector('input'), popis = c.root.querySelector('.su-popis'), vrh = c.root.querySelector('.su-vrh');
    const trazi = () => {
      const s = normalize(q.value.trim());
      vrh.hidden = !!s;
      for (const n of popis.querySelectorAll('button')) {
        const t = alat(n.dataset.dgo);
        n.hidden = !normalize([t.title, t.group, t.desc, window.STUDIO_ALIASES?.[t.id] || ''].join(' ')).includes(s);
      }
      for (const g of popis.children) g.hidden = !g.querySelector('button:not([hidden])');
      c.root.querySelector('.su-nema').hidden = !!popis.querySelector('button:not([hidden])');
    };
    q.addEventListener('input', trazi);
    q.addEventListener('keydown', e => { if (e.key === 'Enter') popis.querySelector('button:not([hidden])')?.click(); });
  },
});

D.boot();
const ljuska = document.querySelector('.d30');
// Zaglavlje alata postaje zaglavlje prozora: naziv, rad, „Svi alati” i zatvaranje.
function zaglavlje() {
  const g = ljuska.querySelector('.d-head');
  if (!g || g.querySelector('.su-glava')) return;
  const n = document.createElement('div');
  n.className = 'su-glava';
  n.innerHTML = `<strong>Studio</strong><span class="su-rad">${h(model?.title || '')}</span>
    <button type="button" class="su-alati" data-dgo="home">${icon('LayoutGrid', 16)}<span>Svi alati</span></button>
    <button type="button" class="su-x" data-sys="close" aria-label="Zatvori Studio i vrati se na rad" title="Natrag na rad">${icon('X', 19)}</button>`;
  g.replaceChildren(n);
}
new MutationObserver(zaglavlje).observe(ljuska, { childList: true, subtree: true });
// Tekstovi iz podataka mogu donijeti „·”; u sučelju ga nema.
const bezTocke = s => s.replace(/\s*·\s*/g, ', ');
new MutationObserver(ms => {
  for (const m of ms) for (const n of m.type === 'characterData' ? [m.target] : m.addedNodes) {
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
    for (let t = n.nodeType === 3 ? n : w.nextNode(); t; t = w.nextNode()) if (t.data.includes('·')) t.data = bezTocke(t.data);
  }
}).observe(ljuska, { childList: true, subtree: true, characterData: true });

addEventListener('message', e => {
  if (e.source !== parent || !e.data?.studio) return;
  const m = e.data;
  if (m.studio === 'jesi') return javi({ studio: 'spreman' });
  if (m.studio === 'zatvori') return D.close();
  if (m.studio !== 'otvori') return;
  document.documentElement.dataset.theme = m.theme;
  document.documentElement.dataset.paper = m.paper;
  model = m.model;
  sidro = m.anchor;
  D.open(m.alat || 'home', { block: sidro.id });
  zaglavlje();
});
if (parent === window) document.body.insertAdjacentHTML('afterbegin', '<p style="padding:24px">Studio se otvara iz rada. Otvori index.html.</p>');
else javi({ studio: 'spreman' });
})();
