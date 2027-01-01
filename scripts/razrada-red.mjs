#!/usr/bin/env node
// Builds one task card per open item of the editor/reproduction registry.
//
//   node scripts/razrada-red.mjs --repo <web>,<server>[,<hub>] [--provjeri-mjesta]
//
// Inputs: registar.jsonl, razrada/<package>.jsonl (hand-written facts per item), the 467-task queue.
// Outputs: RED.jsonl, RED.md and FAZE.md next to the registry.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { osvjezi } from './faze.mjs';
import { citajRegistar, otvoreni, spojeniZadaci } from './plan-zadaci.mjs';

export const OD_KAD_VRIJEDI = '2026-12-26T15:00:00Z';
const MAPA = 'docs/plan/reprodukcija-i-editor';
const PAKETI = [
  'P0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'E10', 'E11', 'E12',
  'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8', 'R9', 'R10', 'R11',
  'E13', 'E14', 'E15', 'E16', 'N1', 'N2', 'N3', 'N4', 'T1', 'T2', 'G1', 'G2', 'G3', 'X',
];
// Areas where Opus writes regardless of size: sign-in, access, migrations, evidence record and grades.
const OPUS_MAPE = /(^|\/)db\/main(\/|$)|(^|\/|-)(migrations|auth|identity|prijava|login|session|permissions|access|evidence|forensics|journal|grades|grading|gradebook|ocjene)(\/|$|-|\.)/;
// Processing untrusted files: import or upload code, unless the card only carries a format through the contracts.
const DATOTEKE_MAPE = /^srv\/server\/(import|uploads?)(\/|$)|^web\/.*\/(import|sheet-import|import-text|import-repair|lekta-docx)(\/|$)/;
const osjetljivo = (mape) =>
  mape.some((m) => OPUS_MAPE.test(m)) || (mape.some((m) => DATOTEKE_MAPE.test(m)) && !mape.some((m) => m.startsWith('srv/server/contracts')));

export function citajRed467(markdown) {
  const zadaci = [];
  let zaglavlje = null;
  for (const redak of markdown.split('\n')) {
    if (!redak.startsWith('|')) {
      zaglavlje = null;
      continue;
    }
    const celije = redak.split('|').slice(1, -1).map((c) => c.trim());
    if (celije[0] === 'ID') zaglavlje = celije;
    else if (zaglavlje && !/^:?-+:?$/.test(celije[0])) zadaci.push({ id: celije[0], tekst: celije.slice(1).join(' | ') });
  }
  return zadaci;
}

// A queue task that names the register ID does the same work, unless the hand-written row says otherwise.
export function nadredeni(id, red467, rucno) {
  if (rucno !== undefined) return rucno ? [rucno].flat() : [];
  const rijec = new RegExp(`(^|[^A-ZČĆŠŽĐ0-9-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-ZČĆŠŽĐ0-9]|-[A-ZČĆŠŽĐ0-9])`);
  return red467.filter((z) => rijec.test(z.tekst)).map((z) => z.id);
}

// Lines in the code that mention an item ID: a starting point for the hand audit, not proof that it is done.
export function tragoviIz(ispis, ids, prefiks, najvise = 3) {
  const t = new Map();
  for (const red of ispis.split('\n')) {
    const m = red.match(/^([^:]+):(\d+):(.*)$/);
    if (!m) continue;
    for (const id of ids) {
      if (!new RegExp(`(?<![\\w-])${id}(?![\\w-])`).test(m[3])) continue;
      const popis = t.get(id) ?? [];
      if (popis.length < najvise) popis.push(`${prefiks}${m[1]}:${m[2]}`);
      t.set(id, popis);
    }
  }
  return t;
}

function tragovi(ids, repozitoriji) {
  const sve = new Map();
  repozitoriji.forEach((repo, i) => {
    let ispis = '';
    try {
      ispis = execFileSync('git', ['-C', repo, 'grep', '-n', '-w', '-F', '-f', '-', '--', ':!*.md', ':!*.json', ':!*.jsonl'], { input: ids.join('\n'), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    } catch (e) {
      if (e.status !== 1) throw e;
    }
    for (const [id, popis] of tragoviIz(ispis, ids, i === 0 ? 'web/' : 'srv/')) sve.set(id, [...(sve.get(id) ?? []), ...popis].slice(0, 3));
  });
  return sve;
}

// Ready-made scripts (issue #383) that do part of the work, so the executor need not look for them.
export function skripte(z, mape = []) {
  const s = [`.github: node scripts/plan-zadaci.mjs --id ${z.id}`];
  if (mape.some((m) => m.startsWith('web/'))) {
    s.push('web: pnpm ci:quick', 'web: pnpm ci:local --changed --base origin/main', 'web: pnpm run mrtvi-kod');
    if (mape.some((m) => /^web\/(packages\/(app|ui)|src\/components)/.test(m))) {
      s.push('web: pnpm run tekst:lint', 'web: node scripts/e2e-povezano.mjs --popis', '.github: python3 -I scripts/slike-pr.py');
      if (/prototip|uzor/i.test(`${z.naziv} ${z.tekst}`)) s.push('web: pnpm uzor:usporedi');
    }
  }
  return s;
}

export function provjere(mape = []) {
  const p = new Set();
  for (const m of mape) {
    if (m.startsWith('web/')) {
      p.add('web: pnpm typecheck').add('web: pnpm test:helpers');
      if (/packages\/(app|ui)|src\/components|e2e/.test(m)) p.add('web: pnpm test:functional (pogođeni spec)').add('web: pnpm tekst:lint');
    } else if (m.startsWith('srv/')) {
      p.add('srv: pnpm typecheck').add('srv: pnpm lint').add('srv: pnpm test:unit');
      if (/db\//.test(m)) p.add('srv: pnpm test:database').add('srv: pnpm test:db:main');
      if (/openapi|contract/.test(m)) p.add('srv: pnpm contracts:breaking');
    }
  }
  return [...p];
}

export function datotekaIz(mjesto) {
  return mjesto.replace(/:\d+(-\d+)?$/, '');
}

export function nedostaje(r) {
  return ['promjena', 'stanje', 'mjesta', 'mape', 'kriterij', 'velicina'].filter((k) => !r?.[k]?.length);
}

export function model(z, r) {
  if (r?.opus || osjetljivo(r?.mape ?? [])) return 'Opus';
  const datoteke = new Set((r?.mjesta ?? []).map(datotekaIz));
  const mali =
    !nedostaje(r).length && !r.ceka && r.uKodu !== 'dio' && r.velicina === 'S' && datoteke.size <= 2 && !z.kriticno && !z.server &&
    Boolean(r.uzorak) && !(r.mape ?? []).some((m) => m.startsWith('srv/'));
  return mali ? 'Haiku' : 'Sonnet';
}

// A large item is split into parts `ID.a`, `ID.b`…; each part waits for the one before it.
export const VELICINE = ['S', 'M', 'L'];
export const MODELI = ['Opus', 'Sonnet', 'Haiku'];

// IDs defined outside the registry: first cell of a table row in the plan documents.
export function idoviIzTablica(markdown) {
  return [...markdown.matchAll(/^\|\s*\**([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)\**\s*\|/gm)].map((m) => m[1]).filter((id) => /\d/.test(id));
}

// Content of filled fields, so swapped or garbled values fail instead of reaching a card.
export function greskePolja(kartice, { idovi, postoji }) {
  const greske = [];
  for (const k of kartice) {
    const g = (polje, v) => greske.push(`${k.id}: ${polje} ${JSON.stringify(v)}`);
    if (k.velicina && !VELICINE.includes(k.velicina)) g('velicina', k.velicina);
    if (k.model && !MODELI.includes(k.model)) g('model', k.model);
    if (k.kriterij && (k.kriterij.length < 20 || k.kriterij.trim().split(/\s+/).length < 4)) g('kriterij nije rečenica', k.kriterij);
    for (const m of k.mape ?? []) if (!/^(web|srv)\/\S/.test(m) || (postoji && !postoji(m))) g('mape', m);
    for (const o of k.ovisnosti ?? []) if (!idovi.has(o)) g('ovisnosti', o);
  }
  return greske;
}

export function dijelovi(z, r) {
  if (!r?.dijelovi) return [[z, r]];
  const { dijelovi: popis, ...zajednicko } = r;
  return popis.map(({ nastavak, ...dio }, i) => [
    { ...z, id: `${z.id}.${nastavak}`, kriticno: dio.kriticno ?? z.kriticno },
    { ...zajednicko, ...dio, ovisnosti: [...(zajednicko.ovisnosti ?? []), ...(dio.ovisnosti ?? []), ...(i ? [`${z.id}.${popis[i - 1].nastavak}`] : [])] },
  ]);
}

export function kartica(z, r, { red467, spojene, dio }) {
  const fali = [...nedostaje(r), ...(r?.uKodu === 'dio' ? ['provjera ostatka u kodu'] : []), ...(r?.ceka ? [r.ceka] : [])];
  const gotovo = r?.nijeGotovo ? undefined : r?.gotovo;
  const otpalo = r?.otpalo;
  const veze = nadredeni(z.id, red467, r?.zadatak467);
  return {
    id: z.id,
    paket: z.paket,
    naziv: z.naziv === z.id ? z.tekst.slice(0, 80) : z.naziv,
    spojeno: spojene.filter((s) => s.cilj === z.id).map((s) => s.id),
    status: otpalo ? 'otpalo' : gotovo ? 'gotovo' : fali.length ? 'razrada: nepotpuna' : 'spremno',
    ...(otpalo ? { razlog_otpadanja: otpalo } : {}),
    ...(!otpalo && gotovo ? { dokaz_gotovosti: gotovo } : {}),
    ...(!otpalo && !gotovo && fali.length ? { nedostaje: fali } : {}),
    ...(!otpalo && r?.nijeGotovo ? { nijeGotovo: r.nijeGotovo } : {}),
    ...(dio.has(z.id) ? { provjeri_u_kodu: 'postoji Task: redak za dio ili prije 26. 12.' } : {}),
    promjena: r?.promjena ?? z.tekst,
    stanje: r?.stanje ?? `${z.stanje}${z.napomena ? `: ${z.napomena}` : ''}`,
    mjesta: r?.mjesta ?? [],
    mape: r?.mape ?? [],
    ovisnosti: r?.ovisnosti ?? [],
    zadatak467: veze,
    novi: veze.length === 0,
    uzorak: r?.uzorak ?? '',
    kriterij: r?.kriterij ?? '',
    provjere: provjere(r?.mape),
    skripte: skripte(z, r?.mape),
    velicina: r?.velicina ?? '',
    ...(r?.plan_id ? { plan_id: r.plan_id } : {}),
    kriticno: Boolean(z.kriticno),
    server: Boolean(z.server),
    model: model(z, r),
    pregled: 'Opus',
  };
}

const preklapa = (a, b) => a === b || a.startsWith(`${b}/`) || b.startsWith(`${a}/`);

// Greedy groups of ready cards whose folders do not overlap and that do not depend on each other.
export function skupine(kartice) {
  const grupe = [];
  for (const k of kartice.filter((c) => c.status === 'spremno' && c.ovisnosti.length === 0)) {
    let grupa = grupe.find((g) => g.every((c) => !c.mape.some((a) => k.mape.some((b) => preklapa(a, b)))));
    if (!grupa) grupe.push((grupa = []));
    grupa.push(k);
  }
  return grupe.map((g) => g.map((k) => k.id));
}

export function pregled(kartice) {
  const razradena = (k) => k.status !== 'razrada: nepotpuna' || k.mjesta.length > 0;
  const paketi = new Map();
  for (const k of kartice.filter((k) => !razradena(k))) paketi.set(k.paket, (paketi.get(k.paket) ?? 0) + 1);
  const broj = (f) => kartice.filter(f).length;
  const otvorene = kartice.filter((k) => k.status !== 'gotovo' && k.status !== 'otpalo');
  const red = (k) =>
    `| ${k.id} | ${k.paket} | ${k.status === 'razrada: nepotpuna' ? 'nepotpuna' : k.status} | ${k.model} | ${k.velicina || '-'} | ${k.zadatak467.join(', ') || 'novi'} |`;
  return `# Red reprodukcije i editora

Generirano: \`node scripts/razrada-red.mjs\`. Ne uređuje se ručno; činjenice se upisuju u \`razrada/<paket>.jsonl\`. Puna kartica je redak u \`RED.jsonl\`.

- Kartica: ${kartice.length} (spremno ${broj((k) => k.status === 'spremno')}, nepotpuno ${broj((k) => k.status === 'razrada: nepotpuna')}, već u kodu ${broj((k) => k.status === 'gotovo')}${kartice.some((k) => k.status === 'otpalo') ? `, otpalo ${broj((k) => k.status === 'otpalo')}` : ''}).
- Otvorene: ${otvorene.filter((k) => !k.novi).length} u sklopu zadatka od 467, ${otvorene.filter((k) => k.novi).length} novih.
- Model (otvorene): Haiku ${otvorene.filter((k) => k.model === 'Haiku').length}, Sonnet ${otvorene.filter((k) => k.model === 'Sonnet').length}, Opus ${otvorene.filter((k) => k.model === 'Opus').length}. Svaki PR pregledava Opus.

## Skupine koje mogu istodobno

Samo spremne kartice bez ovisnosti; unutar skupine mape se ne preklapaju.

${skupine(kartice).map((g, i) => `${i + 1}. ${g.join(', ')}`).join('\n') || 'Nema.'}

## Kartice

| ID | Paket | Status | Model | Veličina | Zadatak od 467 |
|---|---|---|---|---|---|
${kartice.filter(razradena).map(red).join('\n')}

## Još nerazrađeno (samo u RED.jsonl)

${[...paketi].map(([p, n]) => `${p} ${n}`).join(', ') || 'Ništa.'}
`;
}

const jsonl = (datoteka) =>
  readFileSync(datoteka, 'utf8').split('\n').filter(Boolean).map((r) => JSON.parse(r));

// Each package has its own file, so parallel writers never touch the same one.
export function citajRazradu(mapa) {
  const redci = new Map();
  for (const ime of readdirSync(mapa).filter((f) => f.endsWith('.jsonl')).sort()) {
    for (const r of jsonl(path.join(mapa, ime))) {
      if (redci.has(r.id)) throw new Error(`Dvostruki ID u razradi: ${r.id} (${ime})`);
      redci.set(r.id, r);
    }
  }
  return redci;
}

// A merged `Task:` line can claim more than the code does. A row with `nijeGotovo` (what is still
// missing) keeps such an item open, otherwise it would silently drop out of the queue.
export function ispraviPovijest({ gotovo, dio }, redci) {
  const otvorene = new Set([...redci.values()].filter((r) => r.nijeGotovo).map((r) => r.id));
  return {
    gotovo: new Set([...gotovo].filter((id) => !otvorene.has(id))),
    dio: new Set([...dio, ...[...otvorene].filter((id) => gotovo.has(id))]),
  };
}

function povijest(repozitoriji) {
  const gotovo = new Set();
  const dio = new Set();
  for (const repo of repozitoriji) {
    const log = (arg) =>
      execFileSync('git', ['-C', repo, 'log', 'origin/main', '--format=%B%x00', arg], { maxBuffer: 1e8 }).toString();
    const novo = spojeniZadaci(log(`--since=${OD_KAD_VRIJEDI}`));
    novo.gotovo.forEach((id) => gotovo.add(id));
    novo.dio.forEach((id) => dio.add(id));
    const staro = spojeniZadaci(log(`--until=${OD_KAD_VRIJEDI}`));
    [...staro.gotovo, ...staro.dio].forEach((id) => dio.add(id));
  }
  return { gotovo, dio };
}

function glavno(argv) {
  const korijen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const repo = argv[argv.indexOf('--repo') + 1];
  if (!argv.includes('--repo') || !repo) throw new Error('Nedostaje --repo <web>,<server>: bez povijesti bi gotove stavke ostale otvorene.');
  const repozitoriji = repo.split(',');
  const registar = citajRegistar(readFileSync(path.join(korijen, MAPA, 'registar.jsonl'), 'utf8'));
  const red467 = citajRed467(readFileSync(path.join(korijen, 'docs/plan/MASTER-5-OPERATIVNI-RED-ZADATAKA.md'), 'utf8'));
  const rucno = citajRazradu(path.join(korijen, MAPA, 'razrada'));
  const { gotovo, dio } = ispraviPovijest(povijest([korijen, ...repozitoriji]), rucno);
  const otvorene = otvoreni(registar, { gotovo, dio }, PAKETI);
  const spojene = registar.filter((z) => z.odluka === 'SPOJENO');
  // Every open item gets a card; those without a hand-written row stay marked incomplete.
  const trag = tragovi(otvorene.map((z) => z.id), repozitoriji);
  const kartice = otvorene.flatMap((z) =>
    dijelovi(z, rucno.get(z.id)).map(([dio_, r]) => {
      const k = kartica(dio_, r, { red467, spojene, dio });
      return trag.has(z.id) ? { ...k, tragovi: trag.get(z.id) } : k;
    }),
  );

  const planMapa = path.join(korijen, 'docs/plan');
  const idovi = new Set([
    ...[...registar, ...kartice].map((z) => z.id),
    ...rucno.keys(),
    ...readdirSync(planMapa, { recursive: true })
      .filter((f) => f.endsWith('.md') && !f.endsWith('RED.md'))
      .flatMap((f) => idoviIzTablica(readFileSync(path.join(planMapa, f), 'utf8'))),
  ]);
  const provjeri = argv.includes('--provjeri-mjesta');
  const [webMapa, srvMapa] = repozitoriji;
  const postoji = provjeri ? (m) => existsSync(path.join(m.startsWith('srv/') ? srvMapa : webMapa, m.replace(/^(web|srv)\//, ''))) : undefined;
  const sadrzaj = greskePolja(
    [...kartice, ...[...rucno.values()].filter((r) => r.model).map((r) => ({ id: r.id, model: r.model }))],
    { idovi, postoji },
  );
  if (sadrzaj.length) throw new Error(`Neispravna polja:\n${sadrzaj.join('\n')}`);

  if (provjeri) {
    const [web, srv] = repozitoriji;
    const put = (m) => path.join(m.startsWith('srv/') ? srv : web, datotekaIz(m).replace(/^(web|srv)\//, ''));
    const krivo = kartice.flatMap((k) => k.mjesta.filter((m) => !existsSync(put(m))).map((m) => `${k.id}: ${m}`));
    if (krivo.length) throw new Error(`Nepostojeće datoteke:\n${krivo.join('\n')}`);
  }

  writeFileSync(path.join(korijen, MAPA, 'RED.jsonl'), kartice.map((k) => JSON.stringify(k)).join('\n') + '\n');
  writeFileSync(path.join(korijen, MAPA, 'RED.md'), pregled(kartice));
  osvjezi();
  const neobradene = [...rucno.keys()].filter((id) => !kartice.some((k) => k.id === id || k.id.startsWith(`${id}.`)));
  console.log(`otvorenih ${otvorene.length}, kartica ${kartice.length}${neobradene.length ? `, razrada bez otvorene stavke: ${neobradene.join(' ')}` : ''}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) glavno(process.argv.slice(2));
