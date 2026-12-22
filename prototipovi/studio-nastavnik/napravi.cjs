// Slaže prototip u dist/ iz odobrenog ekrana predanog rada, izvora aplikacije i mape izvor/.
// Upotreba: node napravi.cjs <WEB root>   (prije toga složi ../editor-nastavnik-predano)
'use strict';
const fs = require('fs'), path = require('path');
const web = path.resolve(process.argv[2] || '.');
const st = path.join(web, 'packages/app/public/studio60');
const pred = path.join(__dirname, '../editor-nastavnik-predano/dist');
const izvor = path.join(__dirname, 'izvor'), dist = path.join(__dirname, 'dist');
const citaj = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const pisi = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const kopiraj = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); };
// Oznaka „·” se u sučelju ne koristi.
const bezTocke = s => s.replaceAll(' · ', ', ').replaceAll('·', '');
const greske = [];
const zamijeni = (ime, s, parovi) => {
  for (const [a, b, n = 1] of parovi) {
    const k = s.split(a).length - 1;
    if (k !== n) greske.push(`${ime}: očekujem ${n}, nađeno ${k}: ${a}`);
    s = s.split(a).join(b);
  }
  return s;
};

if (!fs.existsSync(path.join(pred, 'predaja/index.html'))) { console.error('Prvo složi ../editor-nastavnik-predano'); process.exit(1); }
fs.rmSync(dist, { recursive: true, force: true });

// 1. Predani rad: odobreni ekran, bez crteža, a Studio se otvara nad njim.
fs.cpSync(path.join(pred, 'predaja'), path.join(dist, 'predaja'), { recursive: true });
fs.rmSync(path.join(dist, 'predaja/grad.svg'), { force: true });
fs.cpSync(path.join(pred, 'fonts'), path.join(dist, 'fonts'), { recursive: true });
kopiraj(path.join(pred, 'studio/icons.js'), path.join(dist, 'studio/icons.js'));
pisi(path.join(dist, 'style.css'), citaj(path.join(pred, 'style.css')));
for (const f of ['content.js', 'ui.js', 'review.js']) pisi(path.join(dist, f), bezTocke(citaj(path.join(pred, f))).replaceAll('swallow.svg', 'znak.svg'));
const P = path.join(dist, 'predaja');
const model = path.join(P, 'model.js');
if (fs.existsSync(model)) pisi(model, citaj(model).split(' · ').join(', '));
let r = citaj(path.join(P, 'reader.js'));
r = zamijeni('reader', r, [
  ["'ductura.final-reader.v1.lana.'", "'ductura.studio-teacher.v1.lana.'"],
  ['../swallow.svg', '../znak.svg', 2],
  ["<span>·</span>'+M.words(version)", "'+M.words(version)"],
  [`' riječi<span class="fr-ext">·</span><span class="fr-ext">'`, `' riječi<span class="fr-ext">'`],
]);
for (const t of ['Natrag', 'Rezultati', 'Izmijenjeni odlomci', 'Otvoreni', 'Svi', 'Uz tekst', 'Pročitana poglavlja']) r = r.split(t + ' · ').join(t + ': ');
r = r.split(' · ').join(', ');
r = zamijeni('reader', r, [
  ["${B('review',done?'Pregled završen':'Završni osvrt'", "${B('studio:home','Studio','Waypoints','soft fr-studio')}${B('review',done?'Pregled završen':'Završni osvrt'"],
  ["+B('sel:question','Pitanje','Speech','soft');", "+B('sel:question','Pitanje','Speech','soft')+B('studio:sel','Studio','Waypoints','soft');"],
  ['<a class="secondary fr-linkbtn" href="../index.html?studio=live&pair=teacher&edition=${version}">${I(\'Speech\')} Otvori obranu uživo</a>', "${B('studio:live','Otvori obranu uživo','Speech','secondary')}"],
  ['<a class="fr-link" href="../index.html?v=${version}&amp;komentar=${c.id}">${I(\'MessagesSquare\',15)} Razgovor</a>', ''],
  ["if(a!=='sel')float.hidden=true;", "if(a!=='sel')float.hidden=true;\n if(a==='studio'){otvoriStudio(k);return}"],
  ["\ntheme();view('read');", '\n' + citaj(path.join(izvor, 'prozor.js')) + "\ntheme();view('read');"],
]);
// Izbornik: četiri poveznice na staru stranicu postaju dvije radnje u istom prozoru.
const veze = r.split('\n').filter(l => l.includes("remoteLink('../index.html"));
if (veze.length !== 4) greske.push('reader: remoteLink ' + veze.length);
veze.forEach((v, i) => { r = r.replace(v + '\n', () => ["${option('studio:live','Speech','Obrana uživo','Pitanja i dokazi iz ove verzije')}\n", "${option('studio:home','LayoutGrid','Studio','Svi alati za ovaj rad')}\n"][i] || ''); });
// Potvrda o predaji: poveznice na staru stranicu.
const stare = [...r.matchAll(/<a class="fr-option" href="\.\.\/index\.html[^\n]*?<\/a>/g)].map(m => m[0]);
if (stare.length !== 2) greske.push('reader: fr-option poveznice ' + stare.length);
stare.forEach((v, i) => { r = r.replace(v, () => i ? '' : "${B('panel:remarks','Komentari','MessagesSquare','fr-option')}"); });
r = zamijeni('reader', r, [['Za razgovor uz određeno mjesto otvori mentorski prikaz.', 'Razgovor uz određeno mjesto je u komentarima.']]);
if (/\.\.\/index\.html/.test(r)) greske.push('reader: ostala je poveznica na staru stranicu: ' + r.match(/.{60}\.\.\/index\.html.{60}/)?.[0]);
pisi(path.join(P, 'reader.js'), r);
// Preload fontova ne radi kad se stranica otvori izravno s diska.
pisi(path.join(P, 'index.html'), zamijeni('index', citaj(path.join(P, 'index.html')).replace(/<link rel="preload"[^>]*as="font"[^>]*>\n/g, ''), [
  ['Predani rad · Ductura', 'Predani rad, Ductura'],
  ['../swallow.svg', '../znak.svg'],
  ['<link rel="preload" href="grad.svg" as="image">', ''],
  ['</head>', '<link rel="stylesheet" href="../prozor.css">\n</head>'],
  ['</body>', '<dialog id="studio" aria-label="Studio"><iframe id="studioOkvir" title="Studio" src="../studio60/studio.html"></iframe></dialog>\n</body>'],
]));
for (const f of fs.readdirSync(P).filter(f => f.endsWith('.css'))) pisi(path.join(P, f), citaj(path.join(P, f)).replace(/url\((['"]?)[^)]*grad\.svg\1\)/g, 'none'));

// 2. Studio: svi alati, ali obrana i dokazi dobivaju miran prikaz bez crteža.
const primjer = 'Slažem se da tvrdnja vrijedi samo za ispitane sudionike. Zato sam zaključak ograničio na njih, a u ovom odlomku navodim na čemu ga temeljim.';
const zamjene = {
  committee: [
    ['function emblem(){', "function emblem(){return '';"],
    ['function stage(label,body,sub,reverse=false){', 'function stage(label,body,sub,reverse=false){return `<header class="sn-pitanje"><small>${h(label)}</small><h2>${h(body)}</h2>${sub?`<p>${h(sub)}</p>`:\'\'}</header>`;'],
    ["stage('Povjerenstvo','Od tvrdnje do dokaza','01   Tvrdnja     /     02   Dokaz     /     03   Suprotni stav')", "''"],
    ['function proof(c,p,open=true){', 'function proof(c,p,open=true){const m=get(c,p.pid);return `<div class="sn-dokaz">${open?`<blockquote class="cm-marked">${markup(p)}</blockquote>`:\'\'}${matches(p,m)?\'\':small(m?\'Odlomak se u međuvremenu promijenio. Prikazan je sačuvani tekst.\':\'Sačuvani odlomak više nije u radu.\')}${m?row(go(\'jump\',\'Otvori u radu\',\'ArrowUpRight\',p.pid)):\'\'}</div>`;'],
    ['const card=s=>', "const skrij=()=>'';\nconst card=s=>"],
    ["card(heading('Dvije uloge na uređaju')+", "skrij(heading('Dvije uloge na uređaju')+"],
    ['return pair(c)+waitRoom(c)', 'return waitRoom(c)'],
    ['return pair(c)+split(cue+', 'return split(cue+'],
    ["row(c.privateReview?previewSwitch(c,'waiting'):roleSwitch(c))", "row(act('demo','Prikaži ogledni odgovor','MessageSquareText',t.id))"],
    ["if(op==='rehearse')return c.go('defense');", `if(op==='rehearse')return c.go('defense');
 if(op==='demo'){const r=running(c),t=r?.turns.at(-1);if(t&&!t.reply){const l=paragraphs(c).filter(b=>b.id!==r.pid),b=l[t.reverse?l.length>>1:0];t.reply={argument:${JSON.stringify(primjer)},evidence:copy(b)};update(c,'Odgovor je stigao.')}return}`],
  ],
  portable: [['class="d-caret" aria-label', 'class="d-caret" role="img" aria-label']],
};
const S = path.join(dist, 'studio60');
for (const f of ['icons', 'core', 'portable', 'assessment', 'coaching', 'creative', 'evidence', 'reasoning', 'sources', 'writing', 'drafting', 'literature', 'science', 'mentoring', 'committee', 'worktable']) {
  let s = citaj(path.join(st, 'studio', f + '.js'));
  for (const [a, b] of zamjene[f] || []) { if (!s.includes(a)) greske.push(f + ': ' + a); s = s.split(a).join(b); }
  pisi(path.join(S, 'studio', f + '.js'), bezTocke(s));
}
for (const f of ['style.css', 'workshop.css']) pisi(path.join(S, f), citaj(path.join(st, f)));
for (const f of fs.readdirSync(path.join(st, 'studio')).filter(f => f.endsWith('.css'))) pisi(path.join(S, 'studio', f), bezTocke(citaj(path.join(st, 'studio', f))));
fs.cpSync(path.join(st, 'studio/source-assets'), path.join(S, 'studio/source-assets'), { recursive: true });
kopiraj(path.join(st, 'studio/lucide-LICENSE.txt'), path.join(S, 'studio/lucide-LICENSE.txt'));
fs.cpSync(path.join(st, 'fonts'), path.join(S, 'fonts'), { recursive: true });

// Ikone koje domaćin nema uzimaju se iz ikona Studija.
const domace = citaj(path.join(dist, 'studio/icons.js'));
for (const i of ['Waypoints', 'LayoutGrid', 'Speech']) if (!domace.includes(i)) greske.push('ikona nedostaje: ' + i);

// Sinonimi za pretragu ostaju isti kao na postojećoj početnoj.
const home = citaj(path.join(st, 'studio/home.js'));
const a = home.indexOf('const aliases='), b = home.indexOf('const related=');
if (a < 0 || b < a) greske.push('Sinonimi nisu pronađeni u home.js');
pisi(path.join(S, 'sinonimi.js'), '(()=>{\n' + bezTocke(home.slice(a, b)) + '\nwindow.STUDIO_ALIASES=aliases;\n})();');

// 3. Vlastiti dijelovi prototipa
for (const d of [dist, S]) kopiraj(path.join(izvor, 'znak.svg'), path.join(d, 'znak.svg'));
{ const c = path.join(S, 'studio/core.js'); pisi(c, zamijeni('core', citaj(c), [['swallow.svg', 'znak.svg']])); }
kopiraj(path.join(izvor, 'prozor.css'), path.join(dist, 'prozor.css'));
for (const f of ['studio.html', 'studio-nastavnik.js', 'studio-nastavnik.css']) kopiraj(path.join(izvor, f), path.join(S, f));
pisi(path.join(dist, 'index.html'), '<!doctype html><html lang="hr"><meta charset="utf-8"><title>Predani rad, Ductura</title><meta http-equiv="refresh" content="0;url=predaja/index.html"><a href="predaja/index.html">Otvori predani rad</a></html>\n');
if (greske.length) { console.error(greske.join('\n')); process.exit(1); }
console.log('dist je gotov:', path.join(P, 'index.html'));
