import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { ispis, podijeli } from './faze.mjs';

const MAPA = new URL('../docs/plan/reprodukcija-i-editor/', import.meta.url);
const kartice = readFileSync(new URL('RED.jsonl', MAPA), 'utf8').split('\n').filter(Boolean).map((r) => JSON.parse(r));
const faze = JSON.parse(readFileSync(new URL('PRVA-VERZIJA.json', MAPA), 'utf8'));

test('every open card is in exactly one list, so none is forgotten', () => {
  const { prva, poslije } = podijeli(kartice, faze);
  const ids = [...prva, ...poslije].map((k) => k.id).sort();
  assert.deepEqual(ids, kartice.filter((k) => k.status !== 'gotovo').map((k) => k.id).sort());
  assert.equal(new Set(ids).size, ids.length);
});

test('FAZE.md lists every card with its name under the right heading', () => {
  const podjela = podijeli(kartice, faze);
  const [prva, poslije] = ispis(podjela, faze).split('\n## Poslije probe\n');
  for (const k of podjela.prva) assert.ok(prva.includes(`- ${k.id}: ${k.naziv}\n`), k.id);
  for (const k of podjela.poslije) assert.ok(`${poslije}\n`.includes(`- ${k.id}: ${k.naziv}\n`), k.id);
});

test('an unknown exception or package is an error', () => {
  const k = [{ id: 'A-1', paket: 'N1', status: 'spremno', naziv: 'a' }, { id: 'B-1', paket: 'E1', status: 'spremno', naziv: 'b' }];
  const f = { odgodeniPaketi: ['N1'], odgodeneKartice: [], osnovnoOcjenjivanje: [], pravilaFakulteta: [], zapoceto: [] };
  assert.deepEqual(podijeli(k, f).poslije.map((x) => x.id), ['A-1']);
  assert.deepEqual(podijeli(k, { ...f, odgodeneKartice: ['B-1'] }).prva, []);
  assert.throws(() => podijeli(k, { ...f, odgodeneKartice: ['A-1'] }), /ionako/);
  assert.throws(() => podijeli(k, { ...f, zapoceto: ['A-2'] }), /nije u RED/);
  assert.throws(() => podijeli(k, { ...f, zapoceto: ['B-1'] }), /ionako/);
  assert.throws(() => podijeli(k, { ...f, odgodeniPaketi: ['N9'] }), /ne postoji/);
});

test('a first-version card must not wait for a deferred one', () => {
  const k = [{ id: 'A-1', paket: 'N1', status: 'spremno', naziv: 'a' }, { id: 'B-1', paket: 'E1', status: 'spremno', naziv: 'b', ovisnosti: ['A-1'] }];
  const f = { odgodeniPaketi: ['N1'], odgodeneKartice: [], osnovnoOcjenjivanje: [], pravilaFakulteta: [], zapoceto: [] };
  assert.throws(() => podijeli(k, f), /B-1 .* A-1/);
});
