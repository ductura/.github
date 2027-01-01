#!/usr/bin/env node
// Evidence of finished work: merged web and srv PRs (train members included) against the cards in RED.jsonl,
// and a check before starting a card. It never removes a card; see SKRIPTE-KATALOG.md.
//
//   node scripts/red-gotovo.mjs --repo <web>,<srv> [--upisi --potvrdi ID,ID]
// A merged PR is not proof by itself: a card is closed only after a look at the code, by naming it in --potvrdi.
//   node scripts/red-gotovo.mjs --zauzeto <ID>
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { osvjezi } from './faze.mjs';
import { OD_KAD_VRIJEDI, pregled } from './razrada-red.mjs';

const MAPA = 'docs/plan/reprodukcija-i-editor';
export const REPOZITORIJI = { web: 'ductura/institution_front_web_chrome', srv: 'ductura/institution_server' };

const ID = /(?<![A-Za-zČĆŠŽĐčćšžđ0-9])([A-ZČĆŠŽĐ][A-ZČĆŠŽĐ0-9]*(?:-[A-ZČĆŠŽĐ0-9]+)+(?:\.[a-z0-9]+)?)/g;

// IDs from the `Task:` lines of one PR body; `dio` marks a claim of only a part.
const OZNAKE = /^(paket\b|plan\b|skupina\b|RED\.jsonl|[\w-]+\.md\b)/i;

export function zadaciIzOpisa(opis) {
  const nadeni = new Map();
  const nejasni = new Map();
  for (const [, redak] of (opis ?? '').matchAll(/^[ \t>*-]*Task:[ \t]*(.+)$/gm)) {
    // A train's own line repeats its members, whose bodies are read one by one.
    if (/^vlak\b/i.test(redak)) continue;
    const dijelovi = [...redak.matchAll(/\(([^()]*)\)/g)]
      .filter((z) => /(^|\s)dio\s*:/i.test(z[1]) || /^[^)]*,\s*dio\s*\d/i.test(z[1]))
      .map((z) => [z.index, z.index + z[0].length]);
    for (const z of redak.matchAll(ID)) {
      const iza = redak.slice(z.index + z[0].length);
      const dio = dijelovi.some(([a, b]) => z.index > a && z.index < b)
        || /^\s*\([^()]*(\bdio\b|djelomi)[^()]*\)/i.test(iza)
        || /^\s*[,–-]?\s*(dio\b|djelomi)/i.test(iza);
      // A bracket right after the ID may narrow the claim; only known labels are ignored.
      const zagrada = iza.match(/^\s*\(([^()]*)\)/)?.[1].trim();
      if (!dio && zagrada && !OZNAKE.test(zagrada)) nejasni.set(z[1], `(${zagrada})`);
      nadeni.set(z[1], dio || (nadeni.get(z[1]) ?? false));
    }
  }
  return [...nadeni].map(([id, dio]) => ({ id, dio, ...(!dio && nejasni.has(id) ? { nejasno: nejasni.get(id) } : {}) }));
}

export const clanovi = (opis) => [...(opis ?? '').matchAll(/^- #(\d+) [@`]?[0-9a-f]{7,40}\b/gm)].map((z) => Number(z[1]));

// One mention per (PR, ID). A train member's proof is the train's squash commit, which is what is on main.
export function spomeni(repo, prs) {
  const poBroju = new Map(prs.map((p) => [p.broj, p]));
  const spojeni = prs.filter((p) => p.spojen);
  const izravni = spojeni.map((p) => ({ p, kroz: p }));
  const uVlaku = spojeni.flatMap((vlak) => clanovi(vlak.opis).map((n) => ({ p: poBroju.get(n), kroz: vlak })).filter((x) => x.p && !x.p.spojen));
  return [...izravni, ...uVlaku].flatMap(({ p, kroz }) =>
    zadaciIzOpisa(p.opis).map((z) => ({
      ...z,
      dio: z.dio || kroz.spojen < OD_KAD_VRIJEDI,
      repo,
      pr: p.broj,
      sha: kroz.sha,
      spojen: kroz.spojen,
    })),
  );
}

// Splits open cards into those a merged PR claims as whole and those it claims only partly.
// One proof per PR: a PR carried by two trains has two squash commits.
const poPr = (dokazi) => [...new Map(dokazi.map((d) => [`${d.repo}#${d.pr}`, d])).values()];

export function prijedlozi(kartice, svi, nijeGotovo = new Map(), otvoreni = []) {
  const djelomicne = [];
  const cijele = [];
  for (const k of kartice.filter((c) => c.status !== 'gotovo' && c.status !== 'otpalo')) {
    const izravni = svi.filter((s) => s.id === k.id).sort((a, b) => a.spojen.localeCompare(b.spojen));
    const roditelj = k.id.replace(/\.[a-z0-9]+$/, '');
    const ostali = svi.filter((s) => (k.spojeno ?? []).includes(s.id) || (roditelj !== k.id && s.id === roditelj));
    if (!izravni.length && !ostali.length) continue;
    const zadnji = izravni.at(-1);
    if (!zadnji || zadnji.dio) {
      djelomicne.push({ k, dokazi: poPr([...izravni, ...ostali]) });
      continue;
    }
    const dokazi = poPr(izravni.filter((s) => !s.dio));
    const repo = new Set(izravni.map((s) => s.repo));
    const upozorenja = [
      ...(nijeGotovo.has(k.id) ? [`nije gotovo: ${nijeGotovo.get(k.id)}`] : []),
      ...otvoreni.filter((s) => s.id === k.id).map((s) => `otvoren PR ${s.repo}#${s.pr} ima istu karticu`),
      ...izravni.filter((s) => s.nejasno).map((s) => `${s.repo}#${s.pr} piše ${s.nejasno}`),
      ...(k.nedostaje?.includes('provjera ostatka u kodu') ? ['razrada traži provjeru ostatka'] : []),
      ...(k.nedostaje ?? []).filter((n) => /čeka|ceka|odluk/i.test(n)),
      ...(k.mape?.some((m) => m.startsWith('web/')) && !repo.has('web') ? ['nema PR-a weba'] : []),
      ...(k.mape?.some((m) => m.startsWith('srv/')) && !repo.has('srv') ? ['nema PR-a srv-a'] : []),
    ];
    cijele.push({ k, dokazi, upozorenja });
  }
  return { cijele, djelomicne };
}

// Only cards a person or agent has checked and named are closed; a warning cannot be confirmed away.
export function potvrdjene(cijele, idovi) {
  return idovi.map((id) => {
    const c = cijele.find((x) => x.k.id === id);
    if (!c) throw new Error(`${id}: nema prijedloga za tu karticu.`);
    if (c.upozorenja.length) throw new Error(`${id}: ne može se potvrditi (${c.upozorenja.join('; ')}).`);
    return c;
  });
}

export const dokazTekst = (dokazi) => dokazi.map((d) => `${d.repo}#${d.pr} (squash ${d.sha.slice(0, 12)})`).join(', ');

export function gotovaKartica(k, dokaz) {
  const { nedostaje, ...ostalo } = k;
  const redom = {};
  for (const [kljuc, v] of Object.entries(ostalo)) {
    redom[kljuc] = kljuc === 'status' ? 'gotovo' : v;
    if (kljuc === 'status') redom.dokaz_gotovosti = dokaz;
  }
  return redom;
}

// Writes `gotovo` into the hand-written row (or one of its parts) so the generator keeps it.
export function upisiURazradu(redci, id, dokaz) {
  const [roditelj, nastavak] = id.split('.');
  for (const r of redci) {
    if (r.id === id) {
      r.gotovo = dokaz;
      return true;
    }
    const dio = r.id === roditelj && r.dijelovi?.find((d) => d.nastavak === nastavak);
    if (dio) {
      dio.gotovo = dokaz;
      return true;
    }
  }
  return false;
}

export function obrazacID(id) {
  const tijelo = id.toLowerCase().split(/[-.]/).map((d) => d.replace(/[^a-z0-9čćšžđ]/g, '')).join('[-_.]?');
  return new RegExp(`(?<![a-z0-9])${tijelo}(?![a-z0-9]|[-_.]\\d)`, 'i');
}

// What already exists for a card (or its aliases): merged PRs, open PRs and branches without either.
export function zauzece(idovi, repo, prs, grane) {
  const obrasci = idovi.map(obrazacID);
  const pogada = (tekst) => obrasci.some((o) => o.test(tekst ?? ''));
  const prPogada = (p) => zadaciIzOpisa(p.opis).some((z) => idovi.includes(z.id)) || pogada(p.naslov) || pogada(p.grana);
  const nadeno = [];
  const uVlaku = new Map(prs.filter((p) => p.spojen).flatMap((v) => clanovi(v.opis).map((n) => [n, v.broj])));
  for (const p of prs.filter(prPogada)) {
    if (p.spojen) nadeno.push(`spojen PR ${repo}#${p.broj}: ${p.naslov}`);
    else if (uVlaku.has(p.broj)) nadeno.push(`spojen PR ${repo}#${p.broj} (u vlaku #${uVlaku.get(p.broj)}): ${p.naslov}`);
    else if (p.otvoren) nadeno.push(`otvoren PR ${repo}#${p.broj}: ${p.naslov}`);
  }
  const sPR = new Set(prs.filter((p) => p.otvoren || p.spojen || uVlaku.has(p.broj)).map((p) => p.grana));
  for (const g of grane.filter((g) => !sPR.has(g) && pogada(g))) nadeno.push(`grana bez otvorenog ili spojenog PR-a ${repo}: ${g}`);
  return nadeno;
}

// A card without a PR claim may still be built: its ID in a file name or in code on main is only a hint for a manual check.
// Each run of words joined by - _ . is read once; every span of it is looked up among the IDs, so the cost does not grow with the card count.
export function uKodu(kartice, datoteke, redci) {
  const kljuc = (v) => v.toLowerCase().replace(/[-_.]/g, '');
  const idovi = kartice.flatMap((k) => [k.id, ...(k.spojeno ?? [])]);
  const trazeni = new Set(idovi.map(kljuc));
  const najdulji = Math.max(0, ...idovi.map((id) => id.split(/[-.]/).length));
  const mjesta = new Map();
  const dodaj = (tekst, mjesto) => {
    for (const [niz] of tekst.toLowerCase().matchAll(/[a-z0-9čćšžđ]+(?:[-_.][a-z0-9čćšžđ]+)*/g)) {
      const dijelovi = niz.split(/[-_.]/);
      for (let i = 0; i < dijelovi.length; i += 1) {
        let k = '';
        for (let j = i; j < Math.min(dijelovi.length, i + najdulji); j += 1) {
          k += dijelovi[j];
          // A following number means a longer ID.
          if (!trazeni.has(k) || /^\d/.test(dijelovi[j + 1] ?? '')) continue;
          if (!mjesta.has(k)) mjesta.set(k, new Set());
          mjesta.get(k).add(mjesto);
        }
      }
    }
  };
  for (const d of datoteke) dodaj(d.put, `${d.repo}:${d.put}`);
  for (const r of redci) dodaj(r.tekst, `${r.repo}:${r.put}`);
  return kartice.flatMap((k) => {
    const nadeno = [...new Set([k.id, ...(k.spojeno ?? [])].flatMap((id) => [...(mjesta.get(kljuc(id)) ?? [])]))];
    return nadeno.length ? [{ k, mjesta: nadeno }] : [];
  });
}

const git = (klon, args) => {
  try {
    return execFileSync('git', ['-C', klon, ...args], { maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
  } catch (greska) {
    // git grep exits with 1 when nothing matches.
    if (args[0] === 'grep' && greska.status === 1) return '';
    throw greska;
  }
};

const datotekeMaina = (klonovi) => Object.entries(klonovi).flatMap(([repo, klon]) =>
  git(klon, ['ls-tree', '-r', '-z', '--name-only', 'origin/main']).split('\0').filter(Boolean).map((put) => ({ repo, put })));

// All lines: git grep with many patterns is far slower than reading everything once.
const redciMaina = (klonovi) => Object.entries(klonovi).flatMap(([repo, klon]) =>
  git(klon, ['grep', '-I', '-z', '-e', '', 'origin/main', '--', '.', ':(exclude)*.md', ':(exclude)*lock*'])
    .split('\n').filter(Boolean).map((r) => {
      const [put, tekst] = r.split('\0');
      return { repo, put: put.replace(/^origin\/main:/, ''), tekst: tekst ?? '' };
    }));

function svihStranica(put) {
  const sve = [];
  for (let stranica = 1; ; stranica += 1) {
    const url = `${put}${put.includes('?') ? '&' : '?'}per_page=100&page=${stranica}`;
    const odgovor = JSON.parse(execFileSync('gh', ['api', url], { maxBuffer: 1e8 }).toString());
    sve.push(...odgovor);
    if (odgovor.length < 100) return sve;
  }
}

const citajPR = (repo) =>
  svihStranica(`repos/${repo}/pulls?state=all`).map((p) => ({
    broj: p.number,
    naslov: p.title,
    opis: p.body ?? '',
    grana: p.head.ref,
    otvoren: p.state === 'open',
    spojen: p.merged_at,
    sha: p.merge_commit_sha,
  }));

const jsonl = (datoteka) => readFileSync(datoteka, 'utf8').split('\n').filter(Boolean).map((r) => JSON.parse(r));
// Untouched rows keep their exact text; changed rows follow the file's spacing.
export function serijaliziraj(staro, redci) {
  const izvorni = new Map(staro.split('\n').filter(Boolean).map((r) => [JSON.stringify(JSON.parse(r)), r]));
  const razmaknuto = staro.startsWith('{"id": ');
  const razmakni = (v) => {
    if (Array.isArray(v)) return `[${v.map(razmakni).join(', ')}]`;
    if (v && typeof v === 'object') return `{${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${razmakni(x)}`).join(', ')}}`;
    return JSON.stringify(v);
  };
  return redci.map((r) => izvorni.get(JSON.stringify(r)) ?? (razmaknuto ? razmakni(r) : JSON.stringify(r))).join('\n') + '\n';
}
const upisi = (datoteka, redci) => writeFileSync(datoteka, serijaliziraj(existsSync(datoteka) ? readFileSync(datoteka, 'utf8') : '', redci));

const naMainu = (klon, sha) => {
  try {
    execFileSync('git', ['-C', klon, 'merge-base', '--is-ancestor', sha, 'origin/main'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
};

function zauzeto(id, korijen) {
  const kartica = jsonl(path.join(korijen, MAPA, 'RED.jsonl')).find((k) => k.id === id);
  const idovi = [id, ...(kartica?.spojeno ?? [])];
  const nadeno = Object.entries(REPOZITORIJI).flatMap(([ime, repo]) =>
    zauzece(idovi, ime, citajPR(repo), svihStranica(`repos/${repo}/branches`).map((g) => g.name)));
  const oznaka = kartica ? `${id}: status u RED.jsonl „${kartica.status}”` : `${id}: nema kartice u RED.jsonl`;
  console.log([oznaka, ...nadeno, nadeno.length ? 'ZAUZETO: pogledaj navedeno prije početka.' : 'SLOBODNO: nema PR-a ni grane.'].join('\n'));
  process.exitCode = nadeno.length || kartica?.status === 'gotovo' ? 1 : 0;
}

function glavno(argv) {
  const korijen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const arg = (ime) => (argv.includes(ime) ? argv[argv.indexOf(ime) + 1] : undefined);
  if (argv.includes('--zauzeto')) {
    if (!arg('--zauzeto')) throw new Error('Nedostaje ID iza --zauzeto.');
    return zauzeto(arg('--zauzeto'), korijen);
  }
  if (!arg('--repo')) throw new Error('Nedostaje --repo <web>,<srv>: dokaz se provjerava na njihovu origin/main.');
  const [web, srv] = arg('--repo').split(',');
  const klonovi = { web, srv };
  for (const klon of [web, srv]) execFileSync('git', ['-C', klon, 'fetch', '--quiet', 'origin', 'main']);
  const prs = Object.entries(REPOZITORIJI).map(([ime, repo]) => [ime, citajPR(repo)]);
  const otvoreni = prs.flatMap(([repo, popis]) => popis.filter((p) => p.otvoren).flatMap((p) => zadaciIzOpisa(p.opis).map((z) => ({ id: z.id, repo, pr: p.broj }))));
  const svi = prs
    .flatMap(([ime, popis]) => spomeni(ime, popis))
    .filter((s) => naMainu(klonovi[s.repo], s.sha));

  const red = path.join(korijen, MAPA, 'RED.jsonl');
  const kartice = jsonl(red);
  const mapaRazrade = path.join(korijen, MAPA, 'razrada');
  const datoteke = new Map(readdirSync(mapaRazrade).filter((f) => f.endsWith('.jsonl')).map((f) => [f, jsonl(path.join(mapaRazrade, f))]));
  const nijeGotovo = new Map([...datoteke.values()].flat().filter((r) => r.nijeGotovo).map((r) => [r.id, r.nijeGotovo]));
  const { cijele, djelomicne } = prijedlozi(kartice, svi, nijeGotovo, otvoreni);
  const upisive = potvrdjene(cijele, (arg('--potvrdi') ?? '').split(',').filter(Boolean));

  console.log(`cijele: ${cijele.length} (potvrđeno ${upisive.length}), djelomične: ${djelomicne.length}`);
  for (const c of cijele) {
    const zasto = c.upozorenja.join('; ');
    console.log(`${zasto ? 'PROVJERI' : 'PRIJEDLOG'} ${c.k.id}: ${dokazTekst(c.dokazi)}${zasto ? ` [${zasto}]` : ''}`);
  }
  for (const d of djelomicne) console.log(`DIO ${d.k.id}: ${dokazTekst(d.dokazi)}`);
  const sPR = new Set([...cijele, ...djelomicne].map((x) => x.k.id));
  const ostale = kartice.filter((k) => k.status !== 'gotovo' && k.status !== 'otpalo' && !sPR.has(k.id));
  for (const { k, mjesta } of uKodu(ostale, datotekeMaina(klonovi), redciMaina(klonovi))) {
    const jos = mjesta.length > 3 ? ` i još ${mjesta.length - 3}` : '';
    console.log(`KOD ${k.id}: ${mjesta.slice(0, 3).join(', ')}${jos} [ručno provjeri]`);
  }
  if (!argv.includes('--upisi')) return undefined;

  const dokazi = new Map(upisive.map((c) => [c.k.id, dokazTekst(c.dokazi)]));
  const promijenjene = new Set();
  for (const { k } of upisive) {
    let ime = [...datoteke].find(([, redci]) => upisiURazradu(redci, k.id, dokazi.get(k.id)))?.[0];
    if (!ime) {
      ime = `${k.paket}.jsonl`;
      datoteke.set(ime, [...(datoteke.get(ime) ?? []), { id: k.id, gotovo: dokazi.get(k.id) }]);
    }
    promijenjene.add(ime);
  }
  for (const ime of promijenjene) upisi(path.join(mapaRazrade, ime), datoteke.get(ime));
  const nove = kartice.map((k) => (dokazi.has(k.id) ? gotovaKartica(k, dokazi.get(k.id)) : k));
  upisi(red, nove);
  writeFileSync(path.join(korijen, MAPA, 'RED.md'), pregled(nove));
  console.log(`upisano ${dokazi.size}; ${osvjezi()}`);
  return undefined;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  try {
    glavno(process.argv.slice(2));
  } catch (greska) {
    console.error(greska.message);
    process.exitCode = 2;
  }
}
