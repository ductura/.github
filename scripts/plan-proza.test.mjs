import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { odlomci, proza } from './plan-proza.mjs';

test('splits paragraphs, list items, table rows and code blocks', () => {
  const tekst = '# H\n\nfirst line\nsecond line\n\n- item\n  more\n- next\n\n| a |\n|---|\n| 1 |\n\n```\n# code\n\nx\n```\n';
  assert.deepEqual(odlomci(tekst).map((o) => [o.redak, o.retci.length]), [[3, 2], [6, 2], [8, 1], [12, 1], [15, 3]]);
});

test('lists only prose without an id, decision or literal copy in the new plan', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'proza-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'docs/plan/podrucja'), { recursive: true });
  writeFileSync(join(root, 'docs/plan/podrucja/a.md'), 'Copied paragraph on one line.\n');
  writeFileSync(join(root, 'docs/plan/old.md'), [
    'Copied paragraph\non one line.', 'Task AB-1 has an id.', 'Ovo mora ostati.', 'Plain background prose.',
  ].join('\n\n'));
  assert.deepEqual(proza(root), [{ ime: 'old.md', odlomci: [{ redak: 8, tekst: 'Plain background prose.' }] }]);
});
