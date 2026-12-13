#!/usr/bin/env node
// Launches a cloud writer in one command:
//   node pokreni-pisca.mjs <ID|slot> [--nastavak <grana>:<PR> "<dodatak>"] [--pregled web|srv <N>]
// Steps: order (mk-pisac / nastavak / oblak-pregled) -> short form (kratko) -> connector check
//        -> trigger create -> run -> cloud-queue row "pokrenuto".
// Prints exactly ONE line: "<slot> <trigger> <sesija>" or "GREŠKA <slot> <korak>: <poruka>".
// Sibling local tools are called as child processes; the trigger API client is the module
// named by PISAC_OKIDAC (default ./okidac.mjs) exporting create(kratko) and run(id).
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const DIR = dirname(fileURLToPath(import.meta.url));
export const CONNECTOR = 'Claude_Code_Remote';

export class Greska extends Error {
  constructor(korak, poruka) {
    super(poruka);
    this.korak = korak;
  }
}

// Never let a token reach the output line.
export function ocisti(tekst) {
  return String(tekst ?? '')
    .replace(/\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]+/gi, '$1 …')
    .replace(/\b(sk|ghp|gho|ghs|github_pat|xox[a-z])[-_][A-Za-z0-9_-]{8,}/g, '…')
    .replace(/(["']?\b[\w-]*(?:token|key|secret|password|passwd|authorization|credential)s?["']?\s*[:=]\s*)("[^"]*"|'[^']*'|[^&\s,;}"']+)/gi, '$1…')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parsiraj(argv) {
  const a = [...argv];
  const id = a.shift();
  if (!id || id.startsWith('--')) throw new Greska('argumenti', 'nedostaje <ID|slot>');
  if (!/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(id)) throw new Greska('argumenti', 'neispravan ID ili slot');
  const r = { id, nacin: 'pisac' };
  while (a.length) {
    const z = a.shift();
    if (z === '--nastavak') {
      const par = a.shift() ?? '';
      const m = /^(.+):(\d+)$/.exec(par);
      if (!m) throw new Greska('argumenti', '--nastavak traži <grana>:<PR>');
      if (r.nacin !== 'pisac') throw new Greska('argumenti', '--nastavak i --pregled se isključuju');
      r.nacin = 'nastavak';
      r.grana = m[1];
      r.pr = m[2];
      r.dodatak = a.length && !a[0].startsWith('--') ? a.shift() : '';
    } else if (z === '--pregled') {
      const repo = a.shift();
      const n = a.shift();
      if (!['web', 'srv'].includes(repo) || !/^\d+$/.test(n ?? '')) {
        throw new Greska('argumenti', '--pregled traži web|srv <N>');
      }
      if (r.nacin !== 'pisac') throw new Greska('argumenti', '--nastavak i --pregled se isključuju');
      r.nacin = 'pregled';
      r.repo = repo;
      r.pr = n;
    } else throw new Greska('argumenti', `nepoznat argument ${z}`);
  }
  return r;
}

// Default step: run a sibling .mjs, return the last non-empty stdout line.
function skripta(korak, ime, args) {
  const r = spawnSync(process.execPath, [resolve(DIR, ime), ...args], { encoding: 'utf8' });
  if (r.error) throw new Greska(korak, ocisti(r.error.message));
  if (r.status !== 0) throw new Greska(korak, ocisti(r.stderr || r.stdout || `${ime} izlaz ${r.status}`));
  const redovi = r.stdout.split('\n').map((s) => s.trim()).filter(Boolean);
  if (!redovi.length) throw new Greska(korak, `${ime} nije ispisao putanju`);
  return redovi.at(-1);
}

export const zadani = {
  // returns the path of the written order file
  nalog(z) {
    if (z.nacin === 'pregled') return skripta('nalog', 'oblak-pregled.mjs', [z.repo, z.pr]);
    const args = [z.id];
    if (z.nacin === 'nastavak') args.push('--nastavak', `${z.grana}:${z.pr}`, z.dodatak);
    return skripta('nalog', 'mk-pisac.mjs', args);
  },
  // returns the path of the short form JSON
  kratko: (nalog) => skripta('kratko', 'kratko.mjs', [nalog]),
  citaj: (putanja) => JSON.parse(readFileSync(putanja, 'utf8')),
  async okidac() {
    const mod = process.env.PISAC_OKIDAC || resolve(DIR, 'okidac.mjs');
    return import(pathToFileURL(mod).href);
  },
  red: (slot, okidac, sesija) => skripta('oblak-red', 'oblak-red.mjs', ['pokrenuto', slot, okidac, sesija]),
};

export function provjeriKonektor(kratko) {
  const k = kratko?.connectors ?? kratko?.session_context?.connectors ?? kratko?.job_config?.connectors;
  const popis = Array.isArray(k) ? k.map((x) => (typeof x === 'string' ? x : x?.name)) : [];
  if (!popis.includes(CONNECTOR)) throw new Greska('konektor', `kratko nema Connectors ${CONNECTOR}`);
}

export async function pokreni(argv, koraci = zadani) {
  const z = parsiraj(argv);
  const slot = z.id;
  try {
    const nalog = await koraci.nalog(z);
    const kratkoPutanja = await koraci.kratko(nalog);
    const kratko = await koraci.citaj(kratkoPutanja);
    provjeriKonektor(kratko);
    const okidac = await koraci.okidac();
    let t;
    try {
      t = await okidac.create(kratko);
      if (!t?.id) throw new Error('create nije vratio id');
    } catch (e) {
      throw new Greska('create', ocisti(e.message));
    }
    let s;
    try {
      s = await okidac.run(t.id);
      if (!s?.session && !s?.sesija) throw new Error('run nije vratio sesiju');
    } catch (e) {
      throw new Greska('run', `trigger ${t.id}: ${ocisti(e.message)}`);
    }
    const sesija = s.session ?? s.sesija;
    await koraci.red(slot, t.id, sesija);
    return `${slot} ${t.id} ${sesija}`;
  } catch (e) {
    const korak = e instanceof Greska ? e.korak : 'neočekivano';
    return `GREŠKA ${slot} ${korak}: ${ocisti(e.message)}`;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let izlaz;
  try {
    izlaz = await pokreni(process.argv.slice(2));
  } catch (e) {
    izlaz = `GREŠKA - ${e.korak ?? 'argumenti'}: ${ocisti(e.message)}`;
  }
  console.log(izlaz);
  process.exit(izlaz.startsWith('GREŠKA') ? 1 : 0);
}
