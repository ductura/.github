// Slaže prototip u dist/ iz izvora aplikacije i mape izvor/.
// Upotreba: node napravi.cjs <WEB root>
'use strict';
const fs = require('fs'), path = require('path');
const web = path.resolve(process.argv[2] || '.');
const ogl = path.join(web, 'packages/app/public/ogledni-rad');
const st = path.join(web, 'packages/app/public/studio60');
const iskustvo = path.join(web, 'src/components/editor');
const izvor = path.join(__dirname, 'izvor'), dist = path.join(__dirname, 'dist');
const citaj = f => fs.readFileSync(f, 'utf8').replace(/^﻿/, '');
const pisi = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const kopiraj = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); };
// Oznaka „·” se u sučelju ne koristi.
const bezTocke = s => s.replaceAll(' · ', ', ').replaceAll('·', '');

fs.rmSync(dist, { recursive: true, force: true });

// 1. Editor oglednog rada
for (const f of ['theme.css', 'editor.css', 'mobile.css']) pisi(path.join(dist, f), citaj(path.join(ogl, f)));
for (const f of ['profiles', 'sample', 'model', 'office', 'workspace', 'faculties', 'engine', 'review', 'tools', 'app'])
  pisi(path.join(dist, f + '.js'), bezTocke(citaj(path.join(ogl, f + '.js'))));
kopiraj(path.join(ogl, 'vendor/icons.js'), path.join(dist, 'vendor/icons.js'));
kopiraj(path.join(ogl, 'vendor/lucide-LICENSE.txt'), path.join(dist, 'vendor/lucide-LICENSE.txt'));
kopiraj(path.join(ogl, 'swallow.svg'), path.join(dist, 'swallow.svg'));
kopiraj(path.join(ogl, 'swallow.svg'), path.join(dist, 'favicon.svg'));
for (const f of fs.readdirSync(path.join(ogl, 'fonts'))) kopiraj(path.join(ogl, 'fonts', f), path.join(dist, 'fonts', f));
pisi(path.join(dist, 'work-experience.css'), citaj(path.join(iskustvo, 'experience/work-experience.css')));

// CSS modul papira: lokalne klase dobivaju ms-, a :global(...) se odmotava.
function odmotaj(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const lokalne = s => s.replace(/\.(mast|byline|frame|paper|kind|writing|details|autoColumns|sampleToast)(?![\w-])/g, '.ms-$1');
  let van = '', i = 0;
  for (;;) {
    const a = css.indexOf(':global(', i);
    if (a < 0) return van + lokalne(css.slice(i));
    van += lokalne(css.slice(i, a));
    let b = a + 8, dubina = 1;
    while (dubina) { const z = css[b++]; if (z === '(') dubina++; if (z === ')') dubina--; }
    van += css.slice(a + 8, b - 1);
    i = b;
  }
}
pisi(path.join(dist, 'manuscript.css'), odmotaj(citaj(path.join(iskustvo, 'layout-prefs/StudentManuscript.module.css'))));

const pnpm = path.join(web, 'node_modules/.pnpm');
const ts = require(path.join(pnpm, fs.readdirSync(pnpm).find(n => /^typescript@5/.test(n)), 'node_modules/typescript'));
const modul = f => '(()=>{const exports={};' + ts.transpileModule(citaj(f), { compilerOptions: { module: 'CommonJS', target: 'ES2022' } }).outputText + '\nreturn exports})()';
pisi(path.join(dist, 'globalno.js'), bezTocke(`(()=>{
const iskustvo=${modul(path.join(iskustvo, 'experience/work-experience.ts'))};
const stranice=${modul(path.join(iskustvo, 'pages/page-label.ts'))};
const brojevi=${modul(path.join(web, 'packages/app/app/ogledni-rad/numbering.ts'))};
const manuscript=Object.fromEntries(['frame','paper','writing','mast','byline','details','kind','autoColumns','sampleToast'].map(k=>[k,'ms-'+k]));
const nema=async()=>{throw Error('Datoteke nisu dio prototipa.')};
window.ducturaExerciseFiles={readZip:nema,writeZip:nema,downloadBlob:nema};
window.ducturaWorkExperience={...iskustvo.WORK_EXPERIENCE,manuscript,numberingFor:brojevi.numberingFor,pageLabel:stranice.pageLabel,isIntro:stranice.isIntro};
})();`));

// 2. Studio: alati ostaju isti, samo tekstovi kažu da u rad ide prijedlog.
const zamjene = {
  drafting: [
    ['saved.base=value;saved.applied=p.pick;', 'saved.base=b.text;'],
    ['Student je primijenio inačicu ', 'Student je poslao prijedlog inačice '],
    ['Odlomak je ažuriran.', 'Prijedlog čeka u radu.'],
    ['Umetnuto u rad', 'Poslano u rad'],
    ['Odlomak s police umetnut je u rad', 'Odlomak s police poslan je kao prijedlog'],
    ['Odlomak je umetnut. Kopija je dostupna u povijesti police.', 'Prijedlog čeka u radu. Kopija je u povijesti police.'],
    ['Odlomak je premješten na policu', 'Poslan je prijedlog da odlomak prijeđe na policu'],
    ['Odlomak je premješten.', 'Kopija je na polici, a prijedlog uklanjanja čeka u radu.'],
    ['Zamijeniti odlomak inačicom ', 'Poslati u rad prijedlog inačice '],
    ["'Zamijeni odlomak'", "'Pošalji prijedlog'"],
    ["'Primijeni '+p.pick", "'Predloži '+p.pick"],
    // Oznaka „U radu” prati tekst i dok student piše, ne tek nakon spremanja.
    ["p[k]===b.text?status('U radu'):''", "`<span data-uradu=\"${k}\"${p[k]===b.text?'':' hidden'}>${status('U radu')}</span>`"],
    ["p.querySelector('.df-unsaved').hidden=false;", "p.querySelector('[data-uradu=\"'+k+'\"]').hidden=f.value!==b.text;p.querySelector('.df-unsaved').hidden=false;"],
  ],
  evidence: [['Broj u tekstu je usklađen.', 'Prijedlog ispravka broja čeka u radu.']],
  portable: [['Poglavlja su premještena s pripadajućim tekstom.', 'Prijedlog redoslijeda čeka u radu.'], ['Primijeni na rad', 'Predloži u radu'], ['class="d-caret" aria-label', 'class="d-caret" role="img" aria-label']],
  worktable: [['Promijenjen redoslijed poglavlja', 'Predložen redoslijed poglavlja'], ['Poglavlja su premještena s pripadajućim tekstom.', 'Prijedlog redoslijeda čeka u radu.'], ['Student je potvrdio novi raspored u editoru.', 'Student je poslao novi raspored u rad.']],
};
const S = path.join(dist, 'studio60');
const alati = ['icons', 'core', 'portable', 'assessment', 'coaching', 'creative', 'evidence', 'reasoning', 'sources', 'writing', 'drafting', 'literature', 'science', 'mentoring', 'committee', 'worktable'];
const nema = [];
for (const f of alati) {
  let s = citaj(path.join(st, 'studio', f + '.js'));
  for (const [a, b] of zamjene[f] || []) { if (!s.includes(a)) nema.push(f + ': ' + a); s = s.replaceAll(a, b); }
  pisi(path.join(S, 'studio', f + '.js'), bezTocke(s));
}
if (nema.length) { console.error('Ovih tekstova više nema u izvoru:\n' + nema.join('\n')); process.exit(1); }
for (const f of ['style.css', 'workshop.css']) pisi(path.join(S, f), citaj(path.join(st, f)));
for (const f of fs.readdirSync(path.join(st, 'studio')).filter(f => f.endsWith('.css'))) pisi(path.join(S, 'studio', f), bezTocke(citaj(path.join(st, 'studio', f))));
fs.cpSync(path.join(st, 'studio/source-assets'), path.join(S, 'studio/source-assets'), { recursive: true });
kopiraj(path.join(st, 'studio/lucide-LICENSE.txt'), path.join(S, 'studio/lucide-LICENSE.txt'));
fs.cpSync(path.join(st, 'fonts'), path.join(S, 'fonts'), { recursive: true });
kopiraj(path.join(st, 'swallow.svg'), path.join(S, 'swallow.svg'));

// Sinonimi za pretragu ostaju isti kao na postojećoj početnoj.
const home = citaj(path.join(st, 'studio/home.js'));
const a = home.indexOf('const aliases='), b = home.indexOf('const related=');
if (a < 0 || b < a) { console.error('Sinonimi nisu pronađeni u home.js'); process.exit(1); }
pisi(path.join(S, 'sinonimi.js'), '(()=>{\n' + bezTocke(home.slice(a, b)) + '\nwindow.STUDIO_ALIASES=aliases;\n})();');

// 3. Vlastiti dijelovi prototipa
kopiraj(path.join(izvor, 'index.html'), path.join(dist, 'index.html'));
for (const f of ['prozor.js', 'prozor.css']) kopiraj(path.join(izvor, f), path.join(dist, f));
for (const f of ['studio.html', 'studio-ucenik.js', 'studio-ucenik.css']) kopiraj(path.join(izvor, f), path.join(S, f));
console.log('dist je gotov:', path.join(dist, 'index.html'));
