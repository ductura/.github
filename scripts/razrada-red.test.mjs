import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

import { greskePolja, idoviIzTablica, citajRazradu, citajRed467, dijelovi, ispraviPovijest, kartica, model, nadredeni, pregled, provjere, skupine, skripte, tragoviIz } from './razrada-red.mjs';

const z = (id, dodatno = {}) => ({
  id, tekst: `tekst ${id}`, odluka: 'UVESTI', cilj: '', paket: 'E2', stanje: 'NEMA',
  dokaz: '', naziv: id, napomena: '', kriticno: false, server: false, ...dodatno,
});
const puna = (dodatno = {}) => ({
  promjena: 'p', stanje: 's', mjesta: ['web/src/a.ts:3'], mape: ['web/src/components/editor/tour'],
  uzorak: 'web/src/b.ts', kriterij: 'k', velicina: 'S', ...dodatno,
});
const RED = citajRed467(`| ID | Naziv | Val |
|---|---|---|
| 6-M07 | IDE-T8 i ED-X-1 | 1 |
| 6-M08 | ED-X-10 | 1 |

tekst
| Ne | zadatak |
`);
const kontekst = { red467: RED, spojene: [z('EF-1', { odluka: 'SPOJENO', cilj: 'IDE-T8' })], dio: new Set() };

test('iz reda od 467 čitaju se samo tablice sa stupcem ID', () => {
  assert.deepEqual(RED.map((r) => r.id), ['6-M07', '6-M08']);
});

test('veza s redom traži cijeli ID, a ručni upis ima prednost', () => {
  assert.deepEqual(nadredeni('ED-X-1', RED), ['6-M07']);
  assert.deepEqual(nadredeni('ED-X-1', RED, ''), []);
  assert.deepEqual(nadredeni('TEH-9', RED, '6-M08'), ['6-M08']);
});

test('model: Haiku za mali i potpun posao, Opus za prijavu, ovlasti, migracije, dokaze i nepouzdane datoteke', () => {
  assert.equal(model(z('A'), puna()), 'Haiku');
  for (const mapa of ['web/packages/editor-core/src/journal', 'web/packages/app/src/host/teacher/gradebook', 'web/src/components/editor/import']) {
    assert.equal(model(z('A'), puna({ mape: [mapa] })), 'Opus', mapa);
  }
  assert.equal(model(z('A'), puna({ opus: 'ocjene' })), 'Opus');
  assert.equal(model(z('A'), puna({ uzorak: '' })), 'Sonnet');
  assert.equal(model(z('A'), puna({ kriterij: '' })), 'Sonnet');
  assert.equal(model(z('A'), puna({ mjesta: ['web/a.ts', 'web/b.ts', 'web/c.ts'] })), 'Sonnet');
  assert.equal(model(z('A', { server: true }), puna()), 'Sonnet');
  assert.equal(model(z('A', { kriticno: true }), puna()), 'Sonnet');
  assert.equal(model(z('A', { kriticno: true }), puna({ velicina: 'L' })), 'Sonnet');
  for (const mapa of ['web/packages/app/src/host/auth', 'srv/server/external/srce-auth', 'srv/server/identity', 'srv/db/main/migrations', 'srv/server/evidence', 'srv/server/import']) {
    assert.equal(model(z('A'), puna({ mape: [mapa] })), 'Opus', mapa);
  }
  for (const mape of [['srv/server/contracts', 'srv/server/import'], ['web/src/authorship'], ['web/src/components/editor/import-menu']]) {
    assert.equal(model(z('A'), puna({ velicina: 'M', mape })), 'Sonnet', mape.join());
  }
});

test('razrada se čita iz svih datoteka i odbija dvostruki ID', () => {
  const mapa = mkdtempSync(path.join(tmpdir(), 'razrada-'));
  writeFileSync(path.join(mapa, 'E1.jsonl'), '{"id":"A"}\n');
  writeFileSync(path.join(mapa, 'E2.jsonl'), '{"id":"B"}\n');
  assert.deepEqual([...citajRazradu(mapa).keys()], ['A', 'B']);
  writeFileSync(path.join(mapa, 'R1.jsonl'), '{"id":"A"}\n');
  assert.throws(() => citajRazradu(mapa), /Dvostruki ID u razradi: A/);
  rmSync(mapa, { recursive: true });
});

test('kartica bez činjenica je nepotpuna i nabraja što joj fali', () => {
  const k = kartica(z('IDE-T8'), { id: 'IDE-T8', promjena: 'p' }, kontekst);
  assert.equal(k.status, 'razrada: nepotpuna');
  assert.deepEqual(k.nedostaje, ['stanje', 'mjesta', 'mape', 'kriterij', 'velicina']);
  assert.deepEqual(k.spojeno, ['EF-1']);
  assert.deepEqual(k.zadatak467, ['6-M07']);
  assert.equal(k.novi, false);
});

test('stavka već u kodu nosi dokaz i ne broji se među otvorenima', () => {
  const k = kartica(z('B'), puna({ gotovo: 'web/src/a.ts:3' }), kontekst);
  assert.equal(k.status, 'gotovo');
  assert.match(pregled([k]), /već u kodu 1\)/);
  assert.match(pregled([k]), /Haiku 0, Sonnet 0, Opus 0/);
});

test('otpala stavka nosi razlog, nije spremna i ne broji se među otvorenima', () => {
  const k = kartica(z('B'), puna({ otpalo: 'samo stari radovi' }), kontekst);
  assert.equal(k.status, 'otpalo');
  assert.equal(k.razlog_otpadanja, 'samo stari radovi');
  assert.deepEqual(skupine([k]), []);
  assert.match(pregled([k]), /otpalo 1\)\./);
  assert.match(pregled([k]), /Otvorene: 0 u sklopu zadatka od 467, 0 novih\./);
});

test('djelomično provjerena stavka nije spremna ni za Haiku', () => {
  const k = kartica(z('B'), puna({ uKodu: 'dio' }), kontekst);
  assert.equal(k.status, 'razrada: nepotpuna');
  assert.deepEqual(k.nedostaje, ['provjera ostatka u kodu']);
  assert.notEqual(k.model, 'Haiku');
});

test('provjere slijede iz mapa', () => {
  assert.ok(provjere(['srv/db/main/migrations']).includes('srv: pnpm test:database'));
  assert.ok(!provjere(['web/packages/editor-core/src']).includes('web: pnpm tekst:lint'));
});

test('istodobne skupine nemaju zajedničke mape ni ovisne zadatke', () => {
  const k = (id, mape, ovisnosti = []) => ({ id, status: 'spremno', mape, ovisnosti });
  assert.deepEqual(
    skupine([k('1', ['web/a']), k('2', ['web/a/b']), k('3', ['web/c']), k('4', ['web/d'], ['1'])]),
    [['1', '3'], ['2']],
  );
});

test('kartica nosi skripte prema mapama', () => {
  const z = { id: 'X-1', naziv: 'Gumb po prototipu', tekst: '' };
  assert.deepEqual(skripte(z, ['srv/src/']), ['.github: node scripts/plan-zadaci.mjs --id X-1']);
  const web = skripte(z, ['web/packages/app/src/host/']);
  assert.ok(web.includes('web: pnpm ci:quick') && web.includes('web: pnpm uzor:usporedi'));
  assert.ok(!skripte(z, ['web/packages/editor-core/src/']).includes('web: pnpm run tekst:lint'));
});

test('veliki posao dijeli se na dijelove koji čekaju prethodni', () => {
  const [a, b] = dijelovi(z('A'), puna({ dijelovi: [{ nastavak: 'a', velicina: 'M' }, { nastavak: 'b', velicina: 'S' }] }));
  assert.deepEqual([a[0].id, b[0].id], ['A.a', 'A.b']);
  assert.deepEqual(b[1].ovisnosti, ['A.a']);
  assert.equal(b[1].velicina, 'S');
  const [, c] = dijelovi(z('A'), puna({ dijelovi: [{ nastavak: 'a' }, { nastavak: 'b', ovisnosti: ['X-SRV'] }] }));
  assert.deepEqual(c[1].ovisnosti, ['X-SRV', 'A.a']);
});

test('posao koji čeka odluku ostaje nepotpun i kaže što čeka', () => {
  const k = kartica(z('A'), puna({ ceka: 'odluka o formatu' }), kontekst);
  assert.equal(k.status, 'razrada: nepotpuna');
  assert.deepEqual(k.nedostaje, ['odluka o formatu']);
});

test('tragovi vežu redak samo uz točan ID', () => {
  const t = tragoviIz('a/b.ts:4:// OC-1 demo\na/c.ts:9:// OC-10\n', ['OC-1'], 'web/');
  assert.deepEqual(t.get('OC-1'), ['web/a/b.ts:4']);
});

test('plan_id iz razrade prenosi se na karticu', () => {
  assert.deepEqual(kartica(z('B'), puna({ plan_id: ['E01'] }), kontekst).plan_id, ['E01']);
  assert.equal('plan_id' in kartica(z('B'), puna(), kontekst), false);
});

const ispravna = { id: 'A-1', velicina: 'M', model: 'Sonnet', kriterij: 'Test potvrđuje da se rad spremi.', mape: ['web/src/lib'], ovisnosti: ['A-2'] };
const okvir = { idovi: new Set(['A-1', 'A-2']), postoji: (m) => m !== 'web/nema' };

test('ispravna polja prolaze provjeru', () => {
  assert.deepEqual(greskePolja([ispravna], okvir), []);
});

test('zamijenjeni kriterij i veličina padaju', () => {
  const greske = greskePolja([{ ...ispravna, kriterij: ispravna.velicina, velicina: ispravna.kriterij }], okvir);
  assert.equal(greske.length, 2);
  assert.match(greske.join('\n'), /velicina[\s\S]*kriterij/);
});

test('model, mape i ovisnosti izvan popisa padaju', () => {
  const greske = greskePolja([{ ...ispravna, model: 'brzi', mape: ['src/lib', 'web/nema'], ovisnosti: ['A-2 (napomena)'] }], okvir);
  assert.equal(greske.length, 4);
});

test('ID-evi se čitaju iz prvog stupca tablica', () => {
  assert.deepEqual(idoviIzTablica('| ID | Naziv |\n|---|---|\n| **IP-12** | x |\n| ADM-ZNK-1-SRV | y |'), ['IP-12', 'ADM-ZNK-1-SRV']);
});

test('nijeGotovo drži otvorenom stavku koju povijest proglašava gotovom', () => {
  const redci = new Map([['A-1', { id: 'A-1', nijeGotovo: 'web' }], ['A-2', { id: 'A-2' }], ['A-3', { id: 'A-3', nijeGotovo: 'web' }]]);
  const p = ispraviPovijest({ gotovo: new Set(['A-1', 'A-2']), dio: new Set() }, redci);
  assert.deepEqual([...p.gotovo], ['A-2']);
  assert.deepEqual([...p.dio], ['A-1']);
});

test('nijeGotovo nadjačava raniji dokaz gotovosti u razradi', () => {
  const k = kartica(z('A-1'), { id: 'A-1', gotovo: 'web#1', nijeGotovo: 'web' }, { red467: [], spojene: [], dio: new Set() });
  assert.notEqual(k.status, 'gotovo');
  assert.equal(k.dokaz_gotovosti, undefined);
});
