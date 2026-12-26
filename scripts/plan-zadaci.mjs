// Ispisuje samo sljedeće zadatke jedne linije iz registra plana, da sesija ne čita cijele planove.
// Gotovo se prepoznaje iz povijesti spojenog koda: redak `Task: <ID>`; `Task: <ID> (dio)` ostaje otvoren.
// node scripts/plan-zadaci.mjs --paketi E2,E3 [--iduci 8] [--repo ../Institution_front_web_chrome,../Institution_server]
// node scripts/plan-zadaci.mjs --id ED-POB-18      puni tekst zadatka i svega što je u njega spojeno
// node scripts/plan-zadaci.mjs --stanje            broj otvorenih po skupini
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const REGISTAR = new URL('../docs/plan/reprodukcija-i-editor/registar.jsonl', import.meta.url);
// Raniji commiti nisu razlikovali dio od cijelog zadatka, pa samo prebacuju zadatak u „dio”: provjeri ga u kodu.
const OD_KAD_VRIJEDI = '2026-12-26T15:00:00Z';
const RED = { DIO: 0, NEJASNO: 1, NEMA: 2 };

export function citajRegistar(tekst) {
  return tekst.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));
}

export function spojeniZadaci(povijest) {
  const gotovo = new Set();
  const dio = new Set();
  for (const [, popis] of povijest.matchAll(/^[ \t>*-]*Task:[ \t]*(.+)$/gm)) {
    for (const [, id, oznaka] of popis.matchAll(/([A-ZČĆŠŽĐ]+(?:-[A-ZČĆŠŽĐ0-9]+)+)([ \t]*\(dio\))?/g)) {
      (oznaka ? dio : gotovo).add(id);
    }
  }
  return { gotovo, dio };
}

export function otvoreni(registar, { gotovo, dio }, paketi) {
  return registar
    .filter((z) => z.odluka === 'UVESTI' && z.stanje !== 'IMA' && !gotovo.has(z.id))
    .filter((z) => !paketi || paketi.includes(z.paket))
    .map((z) => (dio.has(z.id) ? { ...z, stanje: 'DIO' } : z))
    .sort((a, b) => (paketi ? paketi.indexOf(a.paket) - paketi.indexOf(b.paket) : 0) || RED[a.stanje] - RED[b.stanje]);
}

export function redak(z) {
  const oznake = [z.stanje.toLowerCase(), z.server && 'srv', z.kriticno && 'krit'].filter(Boolean).join(', ');
  const nap = z.napomena ? `\n    ${z.napomena.slice(0, 260)}` : '';
  return `${z.paket} ${z.id} [${oznake}] ${z.naziv}${nap}`;
}

export function detalj(registar, id) {
  const z = registar.find((r) => r.id === id);
  if (!z) return `${id}: nema u registru`;
  const spojeno = registar.filter((r) => r.cilj === id);
  return [
    redak({ ...z, napomena: '' }),
    `Tekst: ${z.tekst}`,
    z.napomena && `Napomena: ${z.napomena}`,
    z.dokaz && `Dokaz: ${z.dokaz}`,
    ...spojeno.map((s) => `+ ${s.id}: ${s.tekst}${s.napomena ? ` (${s.napomena})` : ''}`),
  ].filter(Boolean).join('\n');
}

function glavno(argv) {
  const arg = (ime) => (argv.includes(ime) ? argv[argv.indexOf(ime) + 1] : undefined);
  const registar = citajRegistar(readFileSync(REGISTAR, 'utf8'));
  if (arg('--id')) {
    for (const id of arg('--id').split(',')) console.log(detalj(registar, id), '\n');
    return;
  }
  const korijen = fileURLToPath(new URL('../../', import.meta.url));
  const repoi = (arg('--repo') ?? `${korijen}Institution_front_web_chrome,${korijen}Institution_server`).split(',');
  const log = (repo, ...raspon) => execFileSync('git', ['-C', repo, 'log', 'origin/main', ...raspon, '--format=%B%n'], {
    encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'],
  });
  const stanje = { gotovo: new Set(), dio: new Set() };
  for (const repo of repoi) {
    try {
      const staro = spojeniZadaci(log(repo, '--since=2026-12-24', `--until=${OD_KAD_VRIJEDI}`));
      const novo = spojeniZadaci(log(repo, `--since=${OD_KAD_VRIJEDI}`));
      for (const id of [...staro.gotovo, ...staro.dio, ...novo.dio]) stanje.dio.add(id);
      for (const id of novo.gotovo) stanje.gotovo.add(id);
    } catch {
      console.error(`UPOZORENJE: ${repo} nije pročitan, spojeni zadaci iz njega nisu uračunati`);
    }
  }
  const paketi = arg('--paketi')?.split(',');
  const popis = otvoreni(registar, stanje, paketi);
  if (argv.includes('--stanje')) {
    const broj = {};
    for (const z of popis) broj[z.paket] = (broj[z.paket] ?? 0) + 1;
    console.log(Object.entries(broj).map(([p, n]) => `${p}: ${n}`).join('\n'), `\nukupno: ${popis.length}`);
    return;
  }
  const n = Number(arg('--iduci') ?? 8);
  console.log(popis.slice(0, n).map(redak).join('\n'), `\n(${Math.min(n, popis.length)} od ${popis.length} otvorenih)`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) glavno(process.argv.slice(2));
