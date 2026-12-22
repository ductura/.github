// Ulazi u Studio, prozor nad radom i prijedlog koji student prihvaća ili odbija.
// Dijeli opseg s oglednim radom (work, ed, selection, changed, undo …).
(() => {
'use strict';
const prozor = $('#studio'), okvir = $('#studioOkvir');
let spreman = false, ceka = null, mjesto = null, prijedlog = null;

/* Ulazi */
const ulaz = (opis, klasa, tekst) => `<button type="button" class="${klasa}" data-studio-otvori aria-label="${opis}" title="${opis}">${svg('Waypoints', 17)}${tekst ? `<span>${tekst}</span>` : ''}</button>`;
const vrh0 = renderTop;
renderTop = function () {
  vrh0();
  if (!mentor) $('#head .headActions .role')?.insertAdjacentHTML('beforebegin', ulaz('Studio', 'role studioUlaz', 'Studio'));
};
const oznaka0 = popSelection;
popSelection = function () {
  oznaka0();
  const b = $('#bubble');
  // Na mobitelu ogledni rad ne pokazuje oblačić; tamo je ulaz u donjoj traci.
  if (b.hidden || mentor) return;
  b.insertAdjacentHTML('beforeend', ulaz('Otvori u Studiju', 'soft studioUlaz', 'Otvori u Studiju'));
  const r = selection.getBoundingClientRect(), s = $('#stage').getBoundingClientRect();
  b.style.left = Math.max(5, Math.min(s.width - b.offsetWidth - 5, r.left - s.left + r.width / 2 - b.offsetWidth / 2)) + 'px';
  b.style.top = Math.max(1, Math.min(s.height - b.offsetHeight - 8, r.top - s.top > b.offsetHeight + 6 ? r.top - s.top - b.offsetHeight - 6 : r.bottom - s.top + 6)) + 'px';
};
const oznaceno = () => { const s = getSelection(); return !!s?.rangeCount && !s.isCollapsed && ed.contains(s.anchorNode) && !!s.toString().trim(); };
const dock0 = dock;
dock = function () {
  dock0();
  if (mentor) return;
  if (oznaceno() && small()) $('#dock').innerHTML = icon('copy', 'Copy', 'Kopiraj') + ulaz('Otvori u Studiju', 'studioUlaz studioDock', 'Otvori u Studiju');
};
// Donja traka na mobitelu prati oznaku i kad tipkovnica nije otvorena.
let bilo = false;
document.addEventListener('selectionchange', () => { const j = oznaceno() && small(); if (j !== bilo) { bilo = j; dock(); } });

// Dodir gumba ne smije skinuti oznaku.
for (const t of ['pointerdown', 'mousedown']) document.addEventListener(t, e => { if (e.target.closest?.('[data-studio-otvori]')) e.preventDefault(); }, true);
document.addEventListener('click', e => {
  const u = e.target.closest?.('[data-studio-otvori]');
  if (u) { e.preventDefault(); e.stopPropagation(); return otvori(u); }
  const p = e.target.closest?.('[data-prijedlog]');
  if (p) { e.preventDefault(); e.stopPropagation(); p.dataset.prijedlog === 'da' ? prihvati() : odbij(); }
}, true);

/* Rad za Studio */
const cisto = n => n.textContent.replace(/ /g, ' ').trim();
function model() {
  const chapters = [], blocks = [];
  let gl = null;
  for (const n of ed.children) {
    if (n.matches('h2,h3,h4')) { gl = { id: n.id, title: cisto(n) || 'Bez naslova', depth: +n.tagName[1] - 2, blocks: [] }; chapters.push(gl); continue; }
    if (!n.matches('p,blockquote') || !cisto(n)) continue;
    if (!gl) { gl = { id: 'pocetak', title: 'Početak', depth: 0, blocks: [] }; chapters.push(gl); }
    const b = { id: n.id, kind: 'p', text: n.textContent, chapter: gl.id, heading: gl.title };
    gl.blocks.push(b); blocks.push(b);
  }
  return {
    host: 'student', key: 'student-' + work.id, teacher: false, canEdit: editable(), frozen: !!work.frozen, demo: false,
    title: work.name, author: work.author, mentor: work.mentor, version: 'Trenutačni rad',
    history: work.versions.map(v => ({ title: v.title || v.label, version: String(v.n), when: v.date })),
    chapters, blocks, rules: [], workTitles: [work.name],
    sources: work.sources.map(({ id, name, who, year }) => ({ id, name, who, year: String(year ?? '') })),
  };
}

/* Prozor */
function otvori(gumb) {
  if (prozor.open) return;
  const r = oznaceno() ? getSelection().getRangeAt(0).cloneRange() : null;
  if (r) { selection = r.cloneRange(); lastBlock = blockAt() || lastBlock; }
  let b = r || (selection && ed.contains(selection.startContainer)) ? currentBlock() : null;
  if (!b) { // bez kursora vrijedi odlomak koji se vidi na vrhu
    const y = scrollBox.getBoundingClientRect().top;
    b = [...ed.children].find(n => n.matches('p') && n.getBoundingClientRect().bottom > y + 40) || ed.querySelector('p');
  }
  while (b && !(b.matches('p,blockquote') && cisto(b))) b = b.nextElementSibling;
  mjesto = { top: scrollBox.scrollTop, r: r || selection?.cloneRange() || null, pisao: document.activeElement === ed, gumb };
  $('#bubble').hidden = true;
  hide();
  ceka = {
    studio: 'otvori', model: model(), theme: document.documentElement.dataset.theme || 'dark', paper: document.documentElement.dataset.paper || 'light',
    anchor: { id: b?.id || '', quote: r ? r.toString().trim() : '', offset: 0 },
  };
  prozor.showModal();
  posalji();
}
function posalji() { if (!spreman || !ceka) return; okvir.contentWindow.postMessage(ceka, '*'); ceka = null; okvir.focus(); }
function zatvori() {
  if (!prozor.open) return;
  prozor.close();
  const m = mjesto;
  if (!m) return;
  // Isto mjesto: ista oznaka i isti pomak.
  if (m.r && ed.contains(m.r.startContainer)) putRange(m.r, m.pisao || !m.r.collapsed);
  else (document.contains(m.gumb) ? m.gumb : $('#head .studioUlaz'))?.focus({ preventScroll: true });
  scrollBox.scrollTop = m.top;
}
const traziZatvaranje = () => { ceka = null; if (spreman) okvir.contentWindow.postMessage({ studio: 'zatvori' }, '*'); zatvori(); };
prozor.addEventListener('cancel', e => { e.preventDefault(); traziZatvaranje(); });
prozor.addEventListener('click', e => { if (e.target === prozor) traziZatvaranje(); });
prozor.addEventListener('keydown', e => e.stopPropagation());

addEventListener('message', e => {
  if (e.source !== okvir.contentWindow || !e.data?.studio) return;
  const m = e.data;
  if (m.studio === 'spreman') { spreman = true; posalji(); }
  if (m.studio === 'zatvori') { zatvori(); if (prijedlog && !prijedlog.vidjen) { prijedlog.vidjen = true; pokazi(); } }
  if (m.studio === 'prijedlog') { makni(); prijedlog = m; }
  if (m.studio === 'skok') {
    zatvori();
    jump(m.id);
    const n = document.getElementById(m.id);
    if (m.pisi && editable() && n) putRange(tocka(n, m.offset || 0));
  }
});
function tocka(n, pomak) {
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), r = document.createRange();
  for (let t = w.nextNode(); t; t = w.nextNode()) { if (pomak <= t.length) { r.setStart(t, pomak); r.collapse(true); return r; } pomak -= t.length; }
  return atNode(n, true);
}

/* Razlika po riječima: precrtava se samo ono što se stvarno mijenja. */
function razlika(staro, novo) {
  const rijeci = s => s.match(/\s+|[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) || [];
  const a = rijeci(staro), b = rijeci(novo), W = b.length + 1, L = new Uint32Array((a.length + 1) * W);
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i * W + j] = a[i] === b[j] ? L[(i + 1) * W + j + 1] + 1 : Math.max(L[(i + 1) * W + j], L[i * W + j + 1]);
  let i = 0, j = 0, van = '', unutra = '', html = '';
  const isprazni = () => { html += (van ? '<del>' + esc(van) + '</del>' : '') + (unutra ? '<ins>' + esc(unutra) + '</ins>' : ''); van = unutra = ''; };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      // Razmak između dviju zamijenjenih riječi ostaje dio iste izmjene.
      if (van && unutra && !a[i].trim() && a[i + 1] !== b[j + 1]) { van += a[i]; unutra += b[j]; } else { isprazni(); html += esc(a[i]); }
      i++; j++;
    } else if (j >= b.length || (i < a.length && L[(i + 1) * W + j] >= L[i * W + j + 1])) van += a[i++];
    else unutra += b[j++];
  }
  isprazni();
  return html;
}

/* Prijedlog u radu */
const traka = document.createElement('section');
traka.id = 'prijedlogStudija';
traka.setAttribute('aria-label', 'Prijedlog iz Studija');
traka.tabIndex = -1;
const mjestoU = document.createElement('style');
document.head.append(mjestoU);
const nova = m => m.vrsta === 'premjesti' ? ed.firstElementChild : document.getElementById(m.id);
const iznad = m => m.vrsta === 'premjesti' || !!m.prije;
const glave = red => red.map(id => { const n = document.getElementById(id); return n ? cisto(n) : 'Početak'; });
const naslovi = { zamjena: 'Izmjena odlomka iznad', umetni: 'Novi odlomak na ovom mjestu', ukloni: 'Odlomak iznad odlazi iz rada', premjesti: 'Novi redoslijed poglavlja' };
function pokazi() {
  const m = prijedlog, n = nova(m);
  if (!n || !editable()) { prijedlog = null; return toast('Prijedlog se ne može prikazati u ovom radu.'); }
  const tekst = m.vrsta === 'zamjena' ? '<p>' + razlika(m.staro, m.novo) + '</p>'
    : m.vrsta === 'umetni' ? '<p><ins>' + esc(m.novo) + '</ins></p>'
    : m.vrsta === 'ukloni' ? '<p>Kopija ostaje na polici odlomaka u Studiju.</p>'
    : '<ol>' + glave(m.red).map(t => '<li>' + esc(t) + '</li>').join('') + '</ol>';
  traka.innerHTML = `<div class="psGlava"><strong>${naslovi[m.vrsta]}</strong><span>Studio${m.alat ? ', ' + esc(m.alat) : ''}</span></div>${tekst}
    <div class="psRadnje"><button type="button" class="primary" data-prijedlog="da">${svg('Check', 16)}<span>Prihvati</span></button><button type="button" class="quiet" data-prijedlog="ne">Odbij</button></div>`;
  // Dok prijedlog čeka, oznaka i njezine radnje ne stoje preko rada.
  getSelection().removeAllRanges();
  $('#bubble').hidden = true;
  dock();
  $('#paper').append(traka);
  smjesti();
  // Vidi se i odlomak na koji se prijedlog odnosi.
  const s = scrollBox.getBoundingClientRect(), t = traka.getBoundingClientRect(), v = n.getBoundingClientRect();
  if (iznad(m)) scrollBox.scrollTop += t.top - s.top - 24;
  else if (t.bottom > s.bottom - 16 || v.top < s.top) scrollBox.scrollTop += Math.max(v.top - s.top - 24, Math.min(t.bottom - s.bottom + 20, t.top - s.top - 24));
  traka.focus({ preventScroll: true });
}
function smjesti() {
  if (!traka.isConnected || !prijedlog) return;
  const n = nova(prijedlog);
  if (!n) return makni();
  const gore = iznad(prijedlog), p = $('#paper').getBoundingClientRect();
  mjestoU.textContent = '';
  const e = ed.getBoundingClientRect(), cs = getComputedStyle(ed);
  traka.style.left = e.left - p.left + parseFloat(cs.paddingLeft) + 'px';
  traka.style.width = e.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + 'px';
  const v = traka.offsetHeight + 24;
  // Prostor se otvara pravilom stila, pa se sam tekst rada ne mijenja. Dio je odlomka,
  // zato prijelom stranice nikad ne prolazi kroz prijedlog.
  mjestoU.textContent = `#writing>[id="${CSS.escape(n.id)}"]{padding-${gore ? 'top' : 'bottom'}:${v}px!important}`;
  layoutPages();
  schedulePins();
  const b = n.getBoundingClientRect();
  traka.style.top = (gore ? b.top + 8 : b.bottom - v + 12) - $('#paper').getBoundingClientRect().top + 'px';
}
new ResizeObserver(() => smjesti()).observe(ed);
function makni() { const bila = traka.isConnected; traka.remove(); mjestoU.textContent = ''; prijedlog = null; if (bila) { layoutPages(); schedulePins(); } }
function odbij() {
  const n = nova(prijedlog);
  makni();
  if (n) putRange(atNode(n, true));
  toast('Prijedlog je odbijen. Rad je ostao isti.');
}

// Mijenja se samo dio koji se razlikuje, a navodi i oblikovanje oko njega ostaju.
function zamijeni(n, novo) {
  const s = n.textContent;
  let a = 0, z = 0;
  while (a < s.length && a < novo.length && s[a] === novo[a]) a++;
  while (z < s.length - a && z < novo.length - a && s[s.length - 1 - z] === novo[novo.length - 1 - z]) z++;
  const kraj = s.length - z, umetak = novo.slice(a, novo.length - z);
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), dijelovi = [];
  let i = 0;
  for (let t = w.nextNode(); t; t = w.nextNode()) { dijelovi.push({ t, od: i, do: i + t.length }); i += t.length; }
  const dira = dijelovi.filter(d => d.do > a && d.od < kraj);
  // Navod unutar izmijenjenog dijela ne brišemo potiho.
  if (dira.some(d => { const c = d.t.parentElement.closest('[data-cite],[data-foot]'); return c && n.contains(c); })) return false;
  const prvi = dira[0] || dijelovi.find(d => a >= d.od && a <= d.do && !d.t.parentElement.closest('[data-cite],[data-foot]'));
  if (!prvi) { if (dijelovi.length) return false; n.textContent = novo; return true; }
  for (const d of dira) if (d !== prvi) d.t.data = d.t.data.slice(0, Math.max(0, a - d.od)) + d.t.data.slice(Math.min(d.t.length, kraj - d.od));
  const od = a - prvi.od, dok = Math.max(od, Math.min(prvi.t.length, kraj - prvi.od));
  prvi.t.data = prvi.t.data.slice(0, od) + umetak + prvi.t.data.slice(dok);
  return true;
}
function presloziPoglavlja(red) {
  const dio = new Map();
  let k = null;
  for (const n of [...ed.children]) { if (n.matches('h2')) k = n.id; else if (!k) k = 'pocetak'; if (!dio.has(k)) dio.set(k, []); dio.get(k).push(n); }
  if (red.length !== dio.size || red.some(id => !dio.has(id))) return false;
  ed.append(...red.flatMap(id => dio.get(id)));
  return true;
}
function prihvati() {
  const m = prijedlog;
  if (!m) return;
  let n = document.getElementById(m.id);
  if ((m.vrsta === 'zamjena' || m.vrsta === 'ukloni') && n?.textContent !== m.staro) { makni(); return toast('Odlomak se u međuvremenu promijenio. Otvori Studio ponovno.'); }
  const y = scrollBox.scrollTop;
  makni();
  if (n) putRange(atNode(n, true));
  beforeAction();
  let duljina = 0;
  if (m.vrsta === 'zamjena') {
    if (!zamijeni(n, m.novo)) return toast('Izmjena prelazi preko navoda ili fusnote. Prenesi je ručno.');
    duljina = m.novo.length;
  } else if (m.vrsta === 'umetni') {
    const p = document.createElement('p');
    p.textContent = m.novo; m.prije ? n.before(p) : n.after(p);
    n = p; duljina = m.novo.length;
  } else if (m.vrsta === 'ukloni') {
    const d = n.nextElementSibling || n.previousElementSibling;
    n.remove(); n = d; duljina = m.staro.length;
  } else if (!presloziPoglavlja(m.red)) return toast('Poglavlja su se u međuvremenu promijenila. Otvori Studio ponovno.');
  else n = null;
  changed('Preuzeto iz Studija', true);
  trace('Iz Studija', duljina);
  if (n && ed.contains(n)) putRange(atNode(n, true));
  scrollBox.scrollTop = y;
  toast('Prihvaćeno iz Studija. Možeš poništiti.');
}

// Tekstovi iz podataka mogu donijeti „·”; u sučelju ga nema. Tekst rada se ne dira.
const ocisti = n => {
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
  for (let t = n.nodeType === 3 ? n : w.nextNode(); t; t = w.nextNode()) if (t.data.includes('·') && !ed.contains(t)) t.data = t.data.replace(/\s*·\s*/g, ', ');
};
new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(ocisti); }).observe(document.body, { childList: true, subtree: true });
ocisti(document.body);
refresh();
// Studio se može učitati prije ove skripte; tada ponovno javlja da je spreman.
okvir.contentWindow.postMessage({ studio: 'jesi' }, '*');
})();
