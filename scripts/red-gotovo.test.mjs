import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  clanovi, dokazTekst, gotovaKartica, obrazacID, potvrdjene, prijedlozi, spomeni, upisiURazradu, zadaciIzOpisa, zauzece,
  serijaliziraj, uKodu,
} from './red-gotovo.mjs';

const SHA = 'a'.repeat(40);
const pr = (broj, o = {}) => ({ broj, naslov: '', opis: '', grana: `g${broj}`, otvoren: false, spojen: null, sha: SHA, ...o });

test('Task lines: whole and partial claims, train line skipped', () => {
  assert.deepEqual(zadaciIzOpisa('Task: ED-POB-1, R-16 (djelomično), plan E2\nTask: TEH-54 (dio)\nTask: IDE-T2, dio 1'), [
    { id: 'ED-POB-1', dio: false },
    { id: 'R-16', dio: true },
    { id: 'TEH-54', dio: true },
    { id: 'IDE-T2', dio: true },
  ]);
  assert.deepEqual(zadaciIzOpisa('Task: vlak 3 (ED-POB-1)'), []);
});

test('a train member is proven by the squash commit of the train', () => {
  const vlak = pr(9, { spojen: '2027-01-01T00:00:00Z', sha: 'b'.repeat(40), opis: `- #3 ${SHA}` });
  assert.deepEqual(clanovi(vlak.opis), [3]);
  const [z] = spomeni('web', [pr(3, { opis: 'Task: EF-1' }), vlak]);
  assert.deepEqual([z.pr, z.sha, z.dio], [3, vlak.sha, false]);
});

test('only a whole claim proposes a card as done, one proof per PR', () => {
  const s = (id, o = {}) => ({ id, dio: false, repo: 'web', pr: 1, sha: SHA, spojen: '2027-01-01', ...o });
  const kartice = [{ id: 'EF-1', status: 'otvoreno' }, { id: 'EF-2', status: 'otvoreno' }, { id: 'EF-3', status: 'gotovo' }];
  const { cijele, djelomicne } = prijedlozi(kartice, [s('EF-1'), s('EF-1', { sha: 'b'.repeat(40) }), s('EF-2', { dio: true }), s('EF-3')]);
  assert.deepEqual(cijele.map((c) => [c.k.id, c.dokazi.length]), [['EF-1', 1]]);
  assert.deepEqual(djelomicne.map((d) => d.k.id), ['EF-2']);
  assert.equal(dokazTekst(cijele[0].dokazi), `web#1 (squash ${'b'.repeat(12)})`);
});

test('a done card keeps its fields and the row in razrada gets the proof', () => {
  assert.deepEqual(Object.keys(gotovaKartica({ id: 'EF-1', status: 'otvoreno', nedostaje: ['x'], promjena: 'p' }, 'd')),
    ['id', 'status', 'dokaz_gotovosti', 'promjena']);
  const redci = [{ id: 'EF-1', dijelovi: [{ nastavak: 'a' }] }];
  assert.equal(upisiURazradu(redci, 'EF-1.a', 'd'), true);
  assert.equal(redci[0].dijelovi[0].gotovo, 'd');
  assert.equal(upisiURazradu(redci, 'EF-2', 'd'), false);
});

test('a card is taken by a merged PR, an open PR or a branch without either', () => {
  assert.ok(obrazacID('TEH-54').test('claude/teh54-login'));
  assert.ok(!obrazacID('TEH-5').test('claude/teh-54'));
  const prs = [
    pr(1, { spojen: '2027-01-01', opis: 'Task: TEH-54' }),
    pr(2, { otvoren: true, naslov: 'TEH-54 rest' }),
    pr(3, { grana: 'claude/teh-54-old' }),
  ];
  const nadeno = zauzece(['TEH-54'], 'web', prs, ['claude/teh-54-old', 'claude/teh-54-new', 'g2', 'main']);
  assert.deepEqual(nadeno.map((n) => n.split(' ')[0]), ['spojen', 'otvoren', 'grana', 'grana']);
  assert.deepEqual(zauzece(['EF-9'], 'web', prs, ['main']), []);
});

test('unchanged rows keep their text and changed rows keep the file spacing', () => {
  const staro = '{"id": "A", "x": [1, 2]}\n{"id": "B", "x": []}\n';
  const out = serijaliziraj(staro, [{ id: 'A', x: [1, 2] }, { id: 'B', x: [], gotovo: 'g' }]);
  assert.equal(out, '{"id": "A", "x": [1, 2]}\n{"id": "B", "x": [], "gotovo": "g"}\n');
});

test('unknown bracket after an ID and a nijeGotovo row are left for a check', () => {
  assert.deepEqual(zadaciIzOpisa('Task: ED-1 (priprema prikaza), ED-2 (paket E7)'), [
    { id: 'ED-1', dio: false, nejasno: '(priprema prikaza)' },
    { id: 'ED-2', dio: false },
  ]);
  const kartica = (id) => ({ id, status: 'spremno', mape: [] });
  const spomen = (id, nejasno) => ({ id, dio: false, nejasno, repo: 'web', pr: 1, sha: 'a'.repeat(40), spojen: '2027-01-01' });
  const { cijele } = prijedlozi([kartica('ED-1'), kartica('ED-2')], [spomen('ED-1', '(x)'), spomen('ED-2')], new Map([['ED-2', 'nema testa']]));
  assert.deepEqual(cijele.map((c) => c.upozorenja), [['web#1 piše (x)'], ['nije gotovo: nema testa']]);
});

test('only a named card without a warning is closed', () => {
  const cijele = [{ k: { id: 'EF-1' }, upozorenja: [] }, { k: { id: 'EF-2' }, upozorenja: ['nema PR-a weba'] }];
  assert.deepEqual(potvrdjene(cijele, []), []);
  assert.deepEqual(potvrdjene(cijele, ['EF-1']), [cijele[0]]);
  assert.throws(() => potvrdjene(cijele, ['EF-2']), /ne može se potvrditi/);
  assert.throws(() => potvrdjene(cijele, ['EF-3']), /nema prijedloga/);
});

test('otvoren PR s istom karticom traži provjeru', () => {
  const svi = [{ id: 'A-1', dio: false, repo: 'web', pr: 1, sha: 'a'.repeat(40), spojen: '2026-12-31' }];
  const { cijele } = prijedlozi([{ id: 'A-1', status: 'spremno' }], svi, new Map(), [{ id: 'A-1', repo: 'web', pr: 2 }]);
  assert.match(cijele[0].upozorenja.join(), /otvoren PR web#2/);
});

test('an ID in a file name or in code is found regardless of case, a longer number is not', () => {
  const datoteke = [{ repo: 'web', put: 'e2e/editor-gr80.spec.ts' }, { repo: 'web', put: 'e2e/gr801.spec.ts' }];
  const redci = [{ repo: 'srv', put: 'a.ts', tekst: '// Gr-80 keyboard' }, { repo: 'srv', put: 'b.ts', tekst: 'GR-800' }];
  const nadeno = uKodu([{ id: 'GR-80' }, { id: 'GR-9' }], datoteke, redci);
  assert.deepEqual(nadeno.map((x) => [x.k.id, x.mjesta]), [['GR-80', ['web:e2e/editor-gr80.spec.ts', 'srv:a.ts']]]);
});
