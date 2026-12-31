import assert from 'node:assert/strict';
import { test } from 'node:test';
import { nadeno, razvrstaj, uzorakId } from './razrada-spremne.mjs';

test('word boundaries keep neighbouring IDs apart', () => {
  assert.ok(uzorakId('TEH-4').test('fix: TEH-4 done'));
  assert.ok(!uzorakId('TEH-4').test('fix: TEH-43 done'));
  assert.ok(!uzorakId('ED-POB-63').test('ED-POB-63-SRV'));
});

test('mentions are split into commits, tests and code', () => {
  const commiti = nadeno(['V8', 'R-9'], [{ tekst: 'V8: add field', zapis: 'web abc V8: add field' }]);
  const pogoci = nadeno(['V8', 'R-9'], [
    { tekst: "test('V8 field')", zapis: 'web/e2e/a.spec.ts:1' },
    { tekst: '// V8', zapis: 'web/src/a.ts:2' },
  ]);
  assert.deepEqual(razvrstaj('V8', commiti, pogoci), {
    id: 'V8', commiti: ['web abc V8: add field'], testovi: ['web/e2e/a.spec.ts:1'], kod: ['web/src/a.ts:2'],
  });
  assert.equal(commiti.has('R-9'), false);
});
