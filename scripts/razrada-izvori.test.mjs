import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const dir = new URL('../docs/plan/reprodukcija-i-editor/', import.meta.url);
const rows = (name) => readFileSync(new URL(name, dir), 'utf8').trim().split('\n').map((l) => JSON.parse(l));

test('every source row points to a real card and names its source exactly', () => {
  const cards = new Set(rows('RED.jsonl').map((c) => c.id));
  const seen = new Set();
  for (const row of rows('IZVORI.jsonl')) {
    assert.ok(cards.has(row.id), `${row.id}: unknown card`);
    assert.ok(!seen.has(row.id), `${row.id}: duplicate row`);
    seen.add(row.id);
    assert.ok(['LEKTA-PAKET', 'PRENESI', 'SAMO UZOR'].includes(row.nacin), `${row.id}: nacin`);
    assert.ok(['nema', 'djelomično', 'gotovo'].includes(row.u_mainu), `${row.id}: u_mainu`);
    assert.ok(row.prilagodba.trim(), `${row.id}: prilagodba`);
    assert.ok(Array.isArray(row.test), `${row.id}: test`);
    assert.ok(row.izvor.length > 0, `${row.id}: izvor`);
    for (const source of row.izvor) {
      assert.match(source.sha, /^[0-9a-f]{40}$/, `${row.id}: sha`);
      assert.ok(source.repo && source.putanje.length > 0, `${row.id}: repo and paths`);
    }
  }
});
