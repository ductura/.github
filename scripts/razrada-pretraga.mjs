#!/usr/bin/env node
// Checks breakdown cards marked "Nema" against origin/main of the application repositories.
// Usage: node scripts/razrada-pretraga.mjs --repo <web>,<server> --pojmovi terms.json --izlaz hits.txt [--bez-dohvata] T1 T2
// terms.json: {"<ID>": ["term", "term"]}, 2 to 4 extended regular expressions per card, matched case-insensitively.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REF = 'origin/main';
const NAJVISE = 5;
const TESTOVI = [':(glob)**/*.test.*', ':(glob)**/*.spec.*', ':(glob)**/test/**', ':(glob)**/tests/**', ':(glob)**/e2e/**'];
const IZVAN = [':!*.md', ':!*.svg', ':!*.snap', ':!*lock.json', ':!pnpm-lock.yaml', ':!*.min.js'];

function git(repo, args) {
  try {
    return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  } catch (greska) {
    if (greska.status === 1 && args[0] === 'grep') return '';
    throw greska;
  }
}

const redci = (ispis) => ispis.split('\n').filter(Boolean);
const skrati = (tekst) => (tekst.length > 140 ? `${tekst.slice(0, 137)}...` : tekst);
const oznaka = (repo) => path.basename(repo).includes('server') ? 'srv' : 'web';

// The ID must not run into a longer one: TEH-2 is not TEH-23.
export const uzorakId = (id) => `(^|[^A-Za-z0-9-])${id}($|[^0-9])`;

export function pretrazi(id, pojmovi, repoi) {
  const commiti = [];
  const testovi = [];
  const poPojmu = pojmovi.map(() => []);
  for (const repo of repoi) {
    const ime = oznaka(repo);
    for (const r of redci(git(repo, ['log', REF, '-E', `--grep=${uzorakId(id)}`, '--format=%h %s', '-n', '2']))) commiti.push(`${ime} commit ${r}`);
    const grep = (args, staze) => redci(git(repo, ['grep', '-n', '-I', '-E', ...args, REF, '--', ...staze]))
      .map((r) => `${ime}/${r.slice(REF.length + 1)}`);
    for (const r of grep(['-e', uzorakId(id)], TESTOVI)) testovi.push(`test ${r}`);
    pojmovi.forEach((pojam, i) => poPojmu[i].push(...grep(['-i', '-e', pojam], ['.', ...IZVAN])));
  }
  // One line per term first, so that no single frequent term fills the whole quota.
  const pogoci = [];
  for (let krug = 0; krug < NAJVISE; krug += 1) {
    poPojmu.forEach((lista, i) => { if (lista[krug]) pogoci.push(`[${pojmovi[i]} x${lista.length}] ${lista[krug]}`); });
  }
  return [...commiti, ...testovi, ...pogoci].slice(0, NAJVISE).map(skrati);
}

export function zaProvjeru(kartice) {
  return kartice.filter((k) => k.stanje.startsWith('Nema'));
}

export function ispis(rezultati) {
  return rezultati.map(({ id, redovi }) => [`## ${id} (${redovi.length ? 'pogodak' : 'bez pogotka'})`, ...redovi].join('\n')).join('\n') + '\n';
}

export function main(argv) {
  const opcije = { repo: '', pojmovi: '', izlaz: '' };
  const paketi = [];
  let dohvat = true;
  for (let i = 0; i < argv.length; i += 1) {
    const kljuc = argv[i].replace(/^--/, '');
    if (argv[i] === '--bez-dohvata') dohvat = false;
    else if (argv[i].startsWith('--') && kljuc in opcije) opcije[kljuc] = argv[++i];
    else paketi.push(argv[i]);
  }
  if (!opcije.repo || !opcije.pojmovi || !opcije.izlaz || !paketi.length) {
    throw new Error('Potrebno: --repo, --pojmovi, --izlaz i barem jedan paket.');
  }
  const repoi = opcije.repo.split(',');
  if (dohvat) for (const repo of repoi) git(repo, ['fetch', '-q', 'origin', 'main']);
  const pojmovi = JSON.parse(readFileSync(opcije.pojmovi, 'utf8'));
  const mapa = new URL('../docs/plan/reprodukcija-i-editor/razrada/', import.meta.url);
  const kartice = zaProvjeru(paketi.flatMap((p) => redci(readFileSync(new URL(`${p}.jsonl`, mapa), 'utf8')).map((r) => JSON.parse(r))));
  const bez = kartice.filter((k) => !(pojmovi[k.id]?.length >= 2 && pojmovi[k.id].length <= 4));
  if (bez.length) throw new Error(`Za ove kartice treba 2 do 4 pojma: ${bez.map((k) => k.id).join(', ')}`);
  const rezultati = kartice.map((k) => ({ id: k.id, redovi: pretrazi(k.id, pojmovi[k.id], repoi) }));
  writeFileSync(opcije.izlaz, ispis(rezultati));
  for (const repo of repoi) console.log(`${oznaka(repo)} ${git(repo, ['rev-parse', REF]).trim()}`);
  console.log(`kartica ${kartice.length}, s pogotkom ${rezultati.filter((r) => r.redovi.length).length}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main(process.argv.slice(2));
