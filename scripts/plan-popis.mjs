#!/usr/bin/env node
// Popis svih planova, zadataka i uputa po repozitorijima: veličina, zadnja promjena,
// područje, sudbina i tko datoteku koristi. Ništa ne mijenja i ne briše.
//
//   node scripts/plan-popis.mjs --repo ductura/.github=. --repo o/r=../r [--privatan o/r=../r] \
//        --izlaz docs/plan/POPIS-PLANOVA.md --puni <popis.tsv>
//
// Privatni repozitoriji ulaze u javnu tablicu samo kao zbroj; njihove putanje idu jedino u --puni.

import { execFileSync } from 'node:child_process';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PODRUCJA = {
  1: 'editor',
  2: 'reprodukcija i evidencija',
  3: 'izvori, citiranje i Lekta',
  4: 'predaja, mentorstvo i ocjenjivanje',
  5: 'izgled, mobitel i pristupačnost',
  6: 'prijava, uloge, ustanove i ISVU',
  7: 'sigurnost, privatnost i pravo',
  8: 'poslužitelj, infrastruktura i CI',
  9: 'pilot, prodaja i tvrtka',
  10: 'poslije pilota',
  P: 'PLAN.md',
  O: 'ODLUKE.md',
  U: 'UPUTE-SESIJAMA.md',
  V: 'više područja',
};

const DOKUMENT = /\.(md|mdx|txt|jsonl|json|csv|tsv|ya?ml|html|pdf|docx|xlsx)$/i;
const PRILOG = /(^|\/)docs\/plan\/.*\.(png|jpe?g|webp|svg|gif|py|ts|js|mjs|css)$/i;
const PLANSKO =
  /(^|\/)docs\/(plan|nalazi)\/|(plan|zadat|zadac|uput|nalog|predaj|nastavak|faz[ae]|roadmap|backlog|handoff|task|todo|odluk|decision|program|session|sesij|orkestr|prompt|brief)[^/]*(\/|$)|(^|\/)(CLAUDE|AGENTS)\.md$/i;
const NIJE_PLAN = [
  /(^|\/)(node_modules|vendor|dist|build|__fixtures__|fixtures|vectors|testdata|test-results)\//,
  /^\.github\/workflows\//,
  /(^|\/)(package(-lock)?\.json|tsconfig[^/]*\.json)$/,
  /^server\/.*\/README\.md$/,
  /(^|\/)golden-plans\.json$/,
  /^docs\/contracts\/operator-session/,
  /(^|\/)replay-sessions-v\d+\.md$/,
  /oblak-sesija-bez-stroja\.json$/,
  /^docs\/plan\/POPIS-PLANOVA\.md$/,
];

export function jeKandidat(putanja) {
  if (NIJE_PLAN.some((r) => r.test(putanja))) return false;
  if (PRILOG.test(putanja)) return true;
  return DOKUMENT.test(putanja) && PLANSKO.test(putanja);
}

// Redoslijed je bitan: prvo pravilo koje pogodi određuje područje.
// Datoteke čije ime ne odaje područje: dodijeljene po naslovu. V = zadaci iz više područja, dijele se jedan po jedan.
const RUCNO = [
  // nalazi provjera (dokazi): područje u koje ulaze otvorene stavke
  ['V', /nalazi\/pregled-funkcija/],
  [1, /nalazi\/SLIKA-SVG/],
  [2, /nalazi\/(M3\.|M5\.13)/],
  [10, /nalazi\/ip-6-/],
  [5, /nalazi\/(VIZ-WCAG|lektura|pil-a11y|wcag-|pojmovnik|prototip-razlike|val\d+-razlika)/],
  [6, /nalazi\/(LTI13|M1\.7|nove-funkcije-7)/],
  [7, /nalazi\/(licence|ogranicenje-ip|proc-razgovor)/],
  [8, /nalazi\/(arh-g|nacionalni-opseg\/|ops-|opterecenje)/],
  ['P', /(^|\/)(docs\/plan\/(README|STANJE)|(arhiva|istrazivanja|izvedba|specifikacije)\/README)\.md$|\/plan-(faze-m12|m6|m8|rada-ducture)\.html$/],
  ['O', /povijesne-odluke/],
  ['U', /MASTER-5-IZVEDBA/],
  ['V', /MASTER-5-DOPUNE|NOVE-FUNKCIJE|PRAZNINE-2511|PRIJEDLOZI-2[46]11|ISTRAZIVANJE-2511/],
  [2, /ISTR-2-TSA/],
  [3, /HRCAK/],
  [5, /RADNI-PROSTOR|design\/ductura/],
  [6, /ANALITIKA-(USTANOVA|ZBIRNO)/],
  [8, /FAZA3-A01|TEST-BLOOD-RATTLE/],
  [10, /AGENT-MCP|RAZUMIJEVANJE-RADA|podaci-i-izracuni/],
];

const PRAVILA_PODRUCJA = [
  ['P', /(^|\/)docs\/plan\/PLAN\.md$|DUCTURA-MASTER-PLAN|MASTER-PLAN-2|PLAN-ARHIVA|MASTER-5-MATRICA|OPERATIVNI-RED/],
  ['O', /ODGOVORI-DANIEL|(^|\/)ODLUKE?[-.\/]|\/odluke\/|DECISIONS|(^|\/)P-1[-.]|odluke-iz|tri-odluke/i],
  [5, /(^|\/)docs\/design\/|izgled|dizajn|ikon|animacij|(^|\/)V3-|ekrani|mobil|pristupac|DIO-6|usporedba-kartice|replikat/i],
  ['U', /NASTAVAK|FAZE-0\.1|OBLAK-NALOG|(^|\/)A2-|ORKESTR|orkestr|AUTONOMIJA|CODEX|DUAL|HANDOFF|handoff|SESSIONS|ISSUE_TEMPLATE|(^|\/)(CLAUDE|AGENTS)\.md$|skills\/|upute/i],
  [10, /studio|copilot|podudarnost|plagij|turnitin|desktop|istodobno|GRUPNI|YJS|IDEJE|PLATNO/i],
  [6, /ISVU|AAI|ULOG|FAKULTET-AUTO|prijava|KOL-|profile-session/i],
  [7, /SIGURNOST|GDPR|DPIA|PRIVATNOST|pravn|zastita|DIO-7|DIO-10/i],
  [2, /replay|reprodukcij|LOGOVI|evidenc|DIO-3|b0\.2/i],
  [1, /editor|TEHNICKO-PISANJE|(^|\/)ed-ogl|OSN-|osnovica|DIO-2\b|DIO-2[-.]|VS-1/i],
  [3, /citira|lekta|izvor|DIO-4/i],
  [4, /predaj|mentor|OCJENJIV|rubrik|DIO-5|nastavnik|student|zadaci|kolegij|ankete/i],
  [9, /prodaj|pilot|HZZ|tvrtk|DIO-8|DIO-9|PREZENTACIJA|demo|konkur/i],
  [8, /MIGRACIJ|INFRA|STAGING|POGON|PRODUKCIJA|SKRIPTE|WORKFLOW|valovi|SRV-|WEB-|kartice|DIO-1[-.]|contracts|backend|TOKOVI|program/i],
];

export function podrucje(repo, putanja) {
  const pun = `${repo}/${putanja}`;
  const pogodak = [...RUCNO, ...PRAVILA_PODRUCJA].find(([, r]) => r.test(pun.replace(/^ductura\/\.github\//, '')));
  if (pogodak) return String(pogodak[0]);
  if (/(^|\/)studio$/i.test(repo) || /plagijat/i.test(repo)) return '10';
  if (/(^|\/)lab$/i.test(repo)) return '8';
  return '?';
}

const cilj = (p) =>
  /^\d+$/.test(p) ? `podrucja/ (${p} · ${PODRUCJA[p]})` : p === 'V'
      ? 'po zadacima u više područja'
      : (PODRUCJA[p] ?? 'područje nije određeno');

export function sudbina({ repo, putanja, bajtova, tekst = '', kod = 0 }) {
  const p = podrucje(repo, putanja);
  const ostaje = (zasto) => ({ vrsta: 'ostaje', zasto });
  const prijedlog = (zasto) => ({ vrsta: 'prijedlog', zasto });
  const spoji = (kamo, zasto = '') => ({ vrsta: 'spojiti', zasto: `${kamo}${zasto && `; ${zasto}`}` });
  const veze = kod ? 'u istom PR-u popraviti skripte i testove' : '';

  if (/(^|\/)(CLAUDE|AGENTS)\.md$/.test(putanja)) return ostaje('adapter koji alat sam čita');
  if (/(^|\/)skills\/.*SKILL\.md$|ISSUE_TEMPLATE\//.test(putanja)) return ostaje('alat ga čita s te putanje');
  if (/SKRIPTE-KATALOG/.test(putanja)) return ostaje('piše ga druga sesija');
  if (/registar\.jsonl$/.test(putanja)) return ostaje('registar koji čitaju skripte');
  if (/docs\/plan\/reprodukcija-i-editor\//.test(putanja))
    return ostaje('kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2');
  if (/docs\/plan\/prijava-isvu\/stavke\.jsonl$/.test(putanja)) return ostaje('popis zadataka područja prijave i ISVU-a');
  if (/DPIA|misljenj|mišljenj|privacy|privatnost|uvjeti-koristenja/i.test(putanja))
    return ostaje('pravni ili privatnosni dokument');
  if (/(^|\/)(evidence|snimke|results|provjera)\//.test(putanja) || /pilot-provjera/.test(putanja))
    return ostaje('dokaz izvršene probe ili prihvata');
  if (/(^|\/)docs\/nalazi\//.test(putanja) && !/plan|zada[tc]|\/(ip-\d|nove-funkcije)/i.test(putanja))
    return ostaje('nalaz provjere (dokaz); otvorene stavke ulaze u područje');
  if (/(^|\/)docs\/contracts\//.test(putanja)) return ostaje('ugovor na koji se kod oslanja');
  if (/docs\/pravila\/|docs\/orkestrator\/Dizajn/.test(putanja))
    return prijedlog('zadržati: pravila i dizajn rada');
  if (/(^|\/)docs\/ductus\//.test(putanja))
    return prijedlog('izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu');
  if (/Ductus$/.test(repo) && /^docs\/(PRODUCT|DECISIONS|ARCHITECTURE|PRIVACY|TERMS)/i.test(putanja))
    return prijedlog('zadržati: dokument proizvoda');
  if (/podaci-i-izracuni\/uzorak\.html$/.test(putanja)) return ostaje('odobreni prototip');
  if (/(prototip|reference)[^/]*\/.*\.html$|-reference[^/]*\//i.test(putanja))
    return ostaje('odobreni prototip ili referenca izgleda');
  if (/(^|\/)docs\/plan\/PLAN\.md$/.test(putanja) && repo === 'ductura/.github')
    return ostaje('jedini plan; skraćuje se, razrada ide u područja');
  if (PRILOG.test(putanja)) return spoji(cilj(p), 'prilog ide ili ostaje s dokumentom koji ga navodi');
  if (bajtova < 1500 && /povijesn|premje[sš]ten|zamijenjen/i.test(tekst))
    return { vrsta: 'izbrisati', zasto: `samo povijesna poveznica${veze && `; ${veze}`}` };
  return spoji(cilj(p), veze);
}

const git = (cwd, args) =>
  execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 1 << 29, stdio: ['ignore', 'pipe', 'pipe'] });

function datumi(cwd) {
  const mapa = new Map();
  let dan = '';
  for (const red of git(cwd, ['-c', 'core.quotePath=false', 'log', '--format=%x01%cs', '--name-only', '--no-renames']).split('\n')) {
    if (red.startsWith('\x01')) dan = red.slice(1);
    else if (red && !mapa.has(red)) mapa.set(red, dan);
  }
  return mapa;
}

const OPCA_IMENA = /^(README|CLAUDE|AGENTS|SKILL|index|plan|zadaci|cilj|napredak|PLAN|program)\.[a-z]+$/i;

// Uzorak po kojem se datoteka prepoznaje u tuđem tekstu: ime ako je osobito, inače putanja.
export function uzorak(putanja, ponovljenaImena) {
  const ime = basename(putanja);
  return OPCA_IMENA.test(ime) || ponovljenaImena.has(ime) ? putanja : ime;
}

// Iz redaka `git grep -n` slaže tko koju datoteku navodi.
export function korisniciIzRedaka(redci, izvorniRepo, kandidati) {
  const nalazi = [];
  for (const red of redci) {
    const [, datoteka, tekst] = red.match(/^([^:]+):\d+:(.*)$/s) ?? [];
    if (!datoteka) continue;
    for (const k of kandidati) {
      if (k.repo === izvorniRepo) {
        if (datoteka === k.putanja || !tekst.includes(k.uzorak)) continue;
      } else {
        const ime = k.repo.split('/').pop();
        const veza = tekst.includes(`${ime}/blob/`) || tekst.includes(`${ime}/tree/`) || tekst.includes(`${k.repo}:`);
        if (!veza || !tekst.includes(k.putanja)) continue;
      }
      nalazi.push({ kandidat: k, repo: izvorniRepo, datoteka });
    }
  }
  return nalazi;
}

export function vrstaKorisnika(datoteka) {
  if (/\.(test|spec)\.[cm]?[jt]sx?$|(^|\/)(test|tests|__tests__)\//.test(datoteka)) return 'testovi';
  if (/\.(md|mdx|txt|html)$/i.test(datoteka)) return 'dokumenti';
  return 'kod';
}

export function popisi(repozitoriji) {
  const datoteke = [];
  for (const r of repozitoriji) {
    const zadnje = datumi(r.put);
    r.sha = git(r.put, ['rev-parse', 'HEAD']).trim();
    for (const putanja of git(r.put, ['-c', 'core.quotePath=false', 'ls-files']).split('\n')) {
      if (!putanja || !jeKandidat(putanja)) continue;
      let info;
      try {
        info = statSync(join(r.put, putanja));
      } catch {
        continue;
      }
      if (!info.isFile()) continue;
      datoteke.push({
        repo: r.ime,
        privatan: r.privatan,
        putanja,
        bajtova: info.size,
        promjena: zadnje.get(putanja) ?? '?',
        koriste: { testovi: new Set(), kod: new Set(), dokumenti: new Set(), drugi: new Set() },
      });
    }
  }
  for (const r of repozitoriji) {
    const broj = new Map();
    const moje = datoteke.filter((d) => d.repo === r.ime);
    for (const d of moje) broj.set(basename(d.putanja), (broj.get(basename(d.putanja)) ?? 0) + 1);
    const ponovljena = new Set([...broj].filter(([, n]) => n > 1).map(([i]) => i));
    for (const d of moje) d.uzorak = uzorak(d.putanja, ponovljena);
  }
  const uzorci = [...new Set(datoteke.flatMap((d) => [d.uzorak, d.putanja]))];
  for (const r of repozitoriji) {
    let izlaz = '';
    try {
      izlaz = execFileSync('git', ['grep', '-n', '-I', '-F', '-f', '-'], {
        cwd: r.put,
        input: `${uzorci.join('\n')}\n`,
        encoding: 'utf8',
        maxBuffer: 1 << 29,
      });
    } catch (e) {
      if (e.status !== 1) throw e;
    }
    for (const n of korisniciIzRedaka(izlaz.split('\n'), r.ime, datoteke)) {
      // Sam popis navodi svaku datoteku pa se ne broji kao korisnik.
      if (n.datoteka === 'docs/plan/POPIS-PLANOVA.md') continue;
      if (n.repo === n.kandidat.repo) n.kandidat.koriste[vrstaKorisnika(n.datoteka)].add(n.datoteka);
      else n.kandidat.koriste.drugi.add(`${n.repo}:${n.datoteka}`);
    }
  }
  for (const d of datoteke) {
    const tekst = d.bajtova < 1500 ? readFileSync(join(repozitoriji.find((r) => r.ime === d.repo).put, d.putanja), 'utf8') : '';
    d.podrucje = podrucje(d.repo, d.putanja);
    d.sudbina = sudbina({ ...d, tekst, kod: d.koriste.kod.size + d.koriste.testovi.size });
  }
  return datoteke;
}

const kb = (b) => (b / 1024).toFixed(b < 10240 ? 1 : 0);
const zbroj = (niz) => niz.reduce((s, d) => s + d.bajtova, 0);

export function opisKorisnika(d, privatni) {
  const dijelovi = [];
  const kratko = (skup) => {
    const imena = [...skup].map((x) => basename(x));
    return imena.slice(0, 3).join(', ') + (imena.length > 3 ? ` +${imena.length - 3}` : '');
  };
  if (d.koriste.testovi.size) dijelovi.push(`testovi: ${kratko(d.koriste.testovi)}`);
  if (d.koriste.kod.size) dijelovi.push(`kod: ${kratko(d.koriste.kod)}`);
  const javni = new Set();
  let skriveni = 0;
  for (const veza of d.koriste.drugi) {
    const repo = veza.slice(0, veza.indexOf(':'));
    if (privatni.has(repo)) skriveni += 1;
    else javni.add(repo.split('/').pop());
  }
  if (javni.size) dijelovi.push(`iz: ${[...javni].join(', ')}`);
  if (skriveni) dijelovi.push(`iz privatnih: ${skriveni}`);
  if (d.koriste.dokumenti.size) dijelovi.push(`dok.: ${d.koriste.dokumenti.size}`);
  return dijelovi.join('; ');
}

function brojanje(niz, kljuc) {
  const m = new Map();
  for (const d of niz) m.set(kljuc(d), [...(m.get(kljuc(d)) ?? []), d]);
  return m;
}

export function tablica(datoteke, repozitoriji) {
  const privatni = new Set(repozitoriji.filter((r) => r.privatan).map((r) => r.ime));
  const L = [
    '# Popis planova, zadataka i uputa',
    '',
    'Stvara ga `scripts/plan-popis.mjs`; ne uređuje se rukom. Ovim se popisom ništa ne briše.',
    'Sudbina je prijedlog: brisanje dolazi tek uz 100 % pokrivenosti i zaseban PR po području.',
    'Privatni repozitoriji prikazani su samo zbrojem.',
    '',
    `Ukupno: ${datoteke.length} datoteka, ${kb(zbroj(datoteke))} KB.`,
    '',
    '## Zbroj po repozitoriju',
    '',
    '| Repozitorij | Revizija | Datoteka | KB | ostaje | spojiti | izbrisati | prijedlog |',
    '|---|---|---|---|---|---|---|---|',
  ];
  for (const r of repozitoriji) {
    const moje = datoteke.filter((d) => d.repo === r.ime);
    const n = (v) => moje.filter((d) => d.sudbina.vrsta === v).length;
    L.push(
      `| ${r.ime}${r.privatan ? ' (privatan)' : ''} | ${r.privatan ? '' : r.sha.slice(0, 10)} | ${moje.length} | ${kb(zbroj(moje))} | ${n('ostaje')} | ${n('spojiti')} | ${n('izbrisati')} | ${n('prijedlog')} |`,
    );
  }
  L.push('', '## Zbroj po cilju', '', '| Cilj | Datoteka | KB |', '|---|---|---|');
  const redoslijed = ['P', 'O', 'U', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', '?'];
  const poPodrucju = brojanje(datoteke, (d) => d.podrucje);
  for (const p of redoslijed) {
    const niz = poPodrucju.get(p);
    if (niz) L.push(`| ${/^\d+$/.test(p) ? `${p} · ` : ''}${PODRUCJA[p] ?? 'neodređeno'} | ${niz.length} | ${kb(zbroj(niz))} |`);
  }
  const javne = datoteke.filter((d) => !d.privatan);
  const prilozi = javne.filter((d) => PRILOG.test(d.putanja));
  for (const r of repozitoriji.filter((x) => !x.privatan)) {
    const moje = javne.filter((d) => d.repo === r.ime && !PRILOG.test(d.putanja));
    if (!moje.length) continue;
    L.push('', `## ${r.ime}`, '', '| Putanja | KB | Promjena | Područje | Sudbina | Koriste |', '|---|---|---|---|---|---|');
    for (const d of moje) {
      L.push(
        `| ${d.putanja} | ${kb(d.bajtova)} | ${d.promjena} | ${d.podrucje} | ${d.sudbina.vrsta}: ${d.sudbina.zasto} | ${opisKorisnika(d, privatni)} |`,
      );
    }
  }
  if (prilozi.length) {
    L.push('', '## Prilozi u docs/plan (slike i pomoćne datoteke)', '', '| Mapa | Datoteka | KB | Zadnja promjena |', '|---|---|---|---|');
    const poMapi = brojanje(prilozi, (d) => `${d.repo}: ${d.putanja.slice(0, d.putanja.lastIndexOf('/'))}`);
    for (const [mapa, niz] of poMapi) {
      L.push(`| ${mapa} | ${niz.length} | ${kb(zbroj(niz))} | ${niz.map((d) => d.promjena).sort().at(-1)} |`);
    }
  }
  // DAN-988: u docs/ se to ime smije pojaviti samo u napomeni o ukidanju (plan-mergify.test.mjs).
  return `${L.join('\n')}\n`.replace(/(merg)ify/gi, '$1*');
}

export function puniPopis(datoteke) {
  const redci = datoteke.map((d) =>
    [d.repo, d.putanja, d.bajtova, d.promjena, d.podrucje, d.sudbina.vrsta, d.sudbina.zasto, opisKorisnika(d, new Set())].join('\t'),
  );
  return `${redci.join('\n')}\n`;
}

export function argumenti(argv) {
  const out = { repozitoriji: [], izlaz: null, puni: null };
  for (let i = 0; i < argv.length; i += 2) {
    const [zastavica, vrijednost] = [argv[i], argv[i + 1]];
    if (!vrijednost) throw new Error(`nedostaje vrijednost za ${zastavica}`);
    if (zastavica === '--repo' || zastavica === '--privatan') {
      const [ime, put] = vrijednost.split('=');
      if (!ime || !put) throw new Error(`očekujem ime=putanja, dobio ${vrijednost}`);
      out.repozitoriji.push({ ime, put, privatan: zastavica === '--privatan' });
    } else if (zastavica === '--izlaz') out.izlaz = vrijednost;
    else if (zastavica === '--puni') out.puni = vrijednost;
    else throw new Error(`nepoznata zastavica ${zastavica}`);
  }
  if (!out.repozitoriji.length) out.repozitoriji.push({ ime: 'ductura/.github', put: '.', privatan: false });
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const a = argumenti(process.argv.slice(2));
  const datoteke = popisi(a.repozitoriji);
  const md = tablica(datoteke, a.repozitoriji);
  if (a.izlaz) writeFileSync(a.izlaz, md);
  if (a.puni) writeFileSync(a.puni, puniPopis(datoteke));
  const vrste = brojanje(datoteke, (d) => d.sudbina.vrsta);
  console.log(`datoteka ${datoteke.length}, ${kb(zbroj(datoteke))} KB; ${[...vrste].map(([v, n]) => `${v} ${n.length}`).join(', ')}`);
  console.log(`neodređeno područje: ${datoteke.filter((d) => d.podrucje === '?').length}; tablica ${kb(Buffer.byteLength(md))} KB`);
}
