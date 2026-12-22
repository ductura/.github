import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pokreni, parsiraj, ocisti, provjeriKonektor, Greska } from './pokreni-pisca.mjs';

const kratkoOk = { connectors: ['Claude_Code_Remote'] };
function lazni(nad = {}) {
  const poziv = [];
  return {
    poziv,
    nalog: (z) => (poziv.push(['nalog', z.nacin]), '/n.md'),
    kratko: () => (poziv.push(['kratko']), '/k.json'),
    citaj: () => kratkoOk,
    okidac: async () => ({
      create: async () => (poziv.push(['create']), { id: 'trig_1' }),
      run: async (id) => (poziv.push(['run', id]), { session: 'session_9' }),
    }),
    red: (s, t, ses) => poziv.push(['red', s, t, ses]),
    ...nad,
  };
}

test('happy path prints one line and queues "pokrenuto" last', async () => {
  const k = lazni();
  const out = await pokreni(['claude:x:frontend'], k);
  assert.equal(out, 'claude:x:frontend trig_1 session_9');
  assert.deepEqual(k.poziv.map((p) => p[0]), ['nalog', 'kratko', 'create', 'run', 'red']);
  assert.deepEqual(k.poziv.at(-1), ['red', 'claude:x:frontend', 'trig_1', 'session_9']);
});

test('modes: nastavak and pregled', async () => {
  assert.deepEqual(parsiraj(['W1', '--nastavak', 'migracija/a:12', 'dodaj x']), {
    id: 'W1', nacin: 'nastavak', grana: 'migracija/a', pr: '12', dodatak: 'dodaj x',
  });
  assert.deepEqual(parsiraj(['W1', '--pregled', 'srv', '7']), { id: 'W1', nacin: 'pregled', repo: 'srv', pr: '7' });
  const k = lazni();
  await pokreni(['W1', '--pregled', 'web', '3'], k);
  assert.deepEqual(k.poziv[0], ['nalog', 'pregled']);
});

test('bad input is rejected', () => {
  for (const a of [[], ['--nastavak'], ['W1', '--nastavak', 'bezPR'], ['W1', '--pregled', 'xyz', '1'],
    ['W1', '--pregled', 'web', 'abc'], ['W1', '--nastavak', 'g:1', '--pregled', 'web', '1'], ['a b'], ['W1', '--x']]) {
    assert.throws(() => parsiraj(a), Greska, JSON.stringify(a));
  }
});

test('connector other than Claude_Code_Remote stops before create', async () => {
  const k = lazni({ citaj: () => ({ connectors: ['Drugi'] }) });
  const out = await pokreni(['W1'], k);
  assert.match(out, /^GREŠKA W1 konektor: /);
  assert.ok(!k.poziv.some((p) => p[0] === 'create'));
  assert.throws(() => provjeriKonektor({}), Greska);
});

test('failed run reports trigger, writes no queue row, leaks no token', async () => {
  const k = lazni({
    okidac: async () => ({
      create: async () => ({ id: 'trig_2' }),
      run: async () => { throw new Error('401 Bearer sk-abcdefghij12345 token=zzz'); },
    }),
  });
  const out = await pokreni(['W1'], k);
  assert.match(out, /^GREŠKA W1 run: trigger trig_2: /);
  assert.doesNotMatch(out, /sk-abcdef|zzz/);
  assert.equal(out.split('\n').length, 1);
  assert.ok(!k.poziv.some((p) => p[0] === 'red'));
});

test('ocisti hides tokens and collapses lines', () => {
  assert.equal(ocisti('a\nb ghp_abcdefgh1234'), 'a b …');
  assert.equal(ocisti('x?token=abc&y=1'), 'x?token=…&y=1');
});

test('JSON-formatted credentials in an error are redacted end to end', async () => {
  const k = lazni({
    okidac: async () => ({
      create: async () => { throw new Error('{"token":"sensitive-credential","api_key": \'abc-123\'} password=hunter2'); },
      run: async () => ({}),
    }),
  });
  const out = await pokreni(['W1'], k);
  assert.match(out, /^GREŠKA W1 create: /);
  assert.doesNotMatch(out, /sensitive-credential|abc-123|hunter2/);
  assert.equal(ocisti('x?token=abc&y=1'), 'x?token=…&y=1');
});
