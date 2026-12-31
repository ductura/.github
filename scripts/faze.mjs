#!/usr/bin/env node
// Splits every open card of RED.jsonl into the first version and the list for after the faculty rehearsal.
// Usage: node scripts/faze.mjs [--provjeri]   (--provjeri fails when FAZE.md is out of date)
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MAPA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs/plan/reprodukcija-i-editor');

export function podijeli(kartice, faze) {
  const iznimke = new Set([...faze.osnovnoOcjenjivanje, ...faze.zapoceto]);
  const odgodeni = new Set(faze.odgodeniPaketi);
  const poznate = new Map(kartice.map((k) => [k.id, k]));
  for (const id of iznimke) {
    if (!poznate.has(id)) throw new Error(`${id} nije u RED.jsonl.`);
    if (!odgodeni.has(poznate.get(id).paket)) throw new Error(`${id} je ionako u prvoj verziji.`);
  }
  for (const paket of odgodeni) if (!kartice.some((k) => k.paket === paket)) throw new Error(`Paket ${paket} ne postoji.`);
  const otvorene = kartice.filter((k) => k.status !== 'gotovo');
  const kasnije = (k) => odgodeni.has(k.paket) && !iznimke.has(k.id);
  return { prva: otvorene.filter((k) => !kasnije(k)), poslije: otvorene.filter(kasnije) };
}

const popis = (kartice) => [...new Set(kartice.map((k) => k.paket))].flatMap((paket) => {
  const svoje = kartice.filter((k) => k.paket === paket);
  return [`### ${paket} (${svoje.length})`, '', ...svoje.map((k) => `- ${k.id}: ${k.naziv}`), ''];
});

export function ispis({ prva, poslije }, faze) {
  return [
    '# Prva verzija i poslije probe', '',
    'Generirano: `node scripts/faze.mjs`. Ne uređuje se ručno; iznimke su u `PRVA-VERZIJA.json`, a kartice u `RED.jsonl`.', '',
    faze.odluka, '',
    `- Prva verzija: ${prva.length} otvorenih kartica. Samo se one sada rade.`,
    `- Poslije probe: ${poslije.length} otvorenih kartica. Ostaju u planu i uzimaju se nakon probe.`, '',
    '## Prva verzija', '', ...popis(prva),
    '## Poslije probe', '', ...popis(poslije),
  ].join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const kartice = readFileSync(path.join(MAPA, 'RED.jsonl'), 'utf8').split('\n').filter(Boolean).map((r) => JSON.parse(r));
  const faze = JSON.parse(readFileSync(path.join(MAPA, 'PRVA-VERZIJA.json'), 'utf8'));
  const podjela = podijeli(kartice, faze);
  const tekst = ispis(podjela, faze);
  const izlaz = path.join(MAPA, 'FAZE.md');
  if (process.argv.includes('--provjeri')) {
    if (readFileSync(izlaz, 'utf8') !== tekst) {
      console.error('FAZE.md nije ažuran: pokreni node scripts/faze.mjs.');
      process.exitCode = 1;
    }
  } else writeFileSync(izlaz, tekst);
  console.log(`prva ${podjela.prva.length}, poslije ${podjela.poslije.length}`);
}
