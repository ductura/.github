#!/usr/bin/env node
// Lists cards that RED.jsonl still marks "spremno" although their ID already appears on origin/main
// of the application repositories. A mention is a lead, not proof: check the card criterion and its test.
// Usage: node scripts/razrada-spremne.mjs --repo <web>,<server> [--bez-dohvata] [--dokazi <file>]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REF = 'origin/main';
const RED = 'docs/plan/reprodukcija-i-editor/RED.jsonl';
const NAJVISE = 8;
export const TEST = /(\.(test|spec)\.[cm]?[jt]sx?$)|((^|\/)(tests?|e2e|__tests__)\/)/;

// Word boundaries that keep TEH-4 apart from TEH-43 and ED-POB-63 apart from ED-POB-63-SRV.
export const uzorakId = (id) => new RegExp(`(?<![\\w-])${id}(?![\\w-])`);

export function nadeno(ids, redci) {
  const t = new Map();
  const uzorci = ids.map((id) => [id, uzorakId(id)]);
  for (const { tekst, zapis } of redci) {
    for (const [id, uzorak] of uzorci) if (uzorak.test(tekst)) t.set(id, [...(t.get(id) ?? []), zapis]);
  }
  return t;
}

export function razvrstaj(id, commiti, pogoci) {
  const c = commiti.get(id) ?? [];
  const p = pogoci.get(id) ?? [];
  const testovi = p.filter((x) => TEST.test(x.split(':')[0]));
  return { id, commiti: c, testovi, kod: p.filter((x) => !testovi.includes(x)) };
}

function git(repo, args, input) {
  try {
    return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', input, maxBuffer: 128 * 1024 * 1024 });
  } catch (greska) {
    if (greska.status === 1 && args[0] === 'grep') return '';
    throw greska;
  }
}

function glavno(argv) {
  const opcija = (ime) => (argv.includes(ime) ? argv[argv.indexOf(ime) + 1] : undefined);
  const repo = opcija('--repo');
  if (!repo) throw new Error('Nedostaje --repo <web>,<server>.');
  const korijen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const ids = readFileSync(path.join(korijen, RED), 'utf8').split('\n').filter(Boolean)
    .map((r) => JSON.parse(r)).filter((k) => k.status === 'spremno').map((k) => k.id);
  const commiti = [];
  const pogoci = [];
  repo.split(',').forEach((mapa, i) => {
    const ime = i === 0 ? 'web' : 'srv';
    if (!argv.includes('--bez-dohvata')) git(mapa, ['fetch', '--quiet', 'origin', 'main']);
    if (git(mapa, ['rev-parse', '--is-shallow-repository']).trim() === 'true') {
      throw new Error(`${mapa} je plitki klon; prvo pokreni git fetch --unshallow.`);
    }
    for (const zapis of git(mapa, ['log', REF, '--format=%h%x09%B%x00']).split('\0')) {
      const [sha, ...ostalo] = zapis.trim().split('\t');
      if (!sha) continue;
      const tekst = ostalo.join('\t');
      commiti.push({ tekst, zapis: `${ime} ${sha} ${tekst.split('\n')[0]}` });
    }
    const ispis = git(mapa, ['grep', '-n', '-I', '-w', '-F', '-f', '-', REF, '--', ':!*.md', ':!*.jsonl'], ids.join('\n'));
    for (const red of ispis.split('\n').filter(Boolean)) {
      const m = red.slice(REF.length + 1).match(/^([^:]+):(\d+):(.*)$/);
      if (m) pogoci.push({ tekst: m[3], zapis: `${ime}/${m[1]}:${m[2]}` });
    }
  });
  const c = nadeno(ids, commiti);
  const p = nadeno(ids, pogoci);
  const kartice = ids.filter((id) => c.has(id) || p.has(id)).map((id) => razvrstaj(id, c, p));
  for (const k of kartice) console.log(`${k.id}\tcommit ${k.commiti.length}\ttest ${k.testovi.length}\tkod ${k.kod.length}`);
  console.log(`spremnih ${ids.length}, spomenutih na ${REF} ${kartice.length}`);
  const izlaz = opcija('--dokazi');
  if (izlaz) {
    writeFileSync(izlaz, kartice.map((k) => [`## ${k.id}`, ...['commiti', 'testovi', 'kod'].flatMap((v) => k[v].slice(0, NAJVISE))].join('\n')).join('\n\n') + '\n');
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) glavno(process.argv.slice(2));
