import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { ispis, pretrazi, zaProvjeru } from './razrada-pretraga.mjs';

const korijen = mkdtempSync(path.join(tmpdir(), 'pretraga-'));
const repo = path.join(korijen, 'web');
after(() => rmSync(korijen, { recursive: true, force: true }));

const git = (...args) => execFileSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args]);
mkdirSync(path.join(repo, 'src'), { recursive: true });
execFileSync('git', ['init', '-q', repo]);
writeFileSync(path.join(repo, 'src', 'plot.ts'), `${'const phasor = 1;\n'.repeat(8)}const gantt = 2;\n`);
writeFileSync(path.join(repo, 'src', 'plot.test.ts'), '// TEH-23 drag\n');
writeFileSync(path.join(repo, 'README.md'), 'sankey\n');
git('add', 'src', 'README.md');
git('commit', '-q', '-m', 'feat: drag points (TEH-23)');
git('update-ref', 'refs/remotes/origin/main', 'HEAD');

test('nalazi commit i test po ID-u, a kraći ID ne pogađa dulji', () => {
  const redovi = pretrazi('TEH-23', ['nema-toga', 'ni-toga'], [repo]);
  assert.match(redovi[0], /^web commit \w+ feat: drag points/);
  assert.match(redovi[1], /^test web\/src\/plot\.test\.ts:1:/);
  assert.deepEqual(pretrazi('TEH-2', ['nema-toga', 'ni-toga'], [repo]), []);
});

test('najviše pet redaka, svaki pojam dolazi na red, dokumenti se ne broje', () => {
  const redovi = pretrazi('TEH-64', ['phasor', 'GANTT'], [repo]);
  assert.equal(redovi.length, 5);
  assert.match(redovi[0], /^\[phasor x8\] web\/src\/plot\.ts:1:/);
  assert.match(redovi[1], /^\[GANTT x1\] web\/src\/plot\.ts:9:/);
  assert.deepEqual(pretrazi('TEH-195', ['sankey', 'ni-toga'], [repo]), []);
});

test('provjeravaju se samo kartice sa stanjem Nema', () => {
  assert.deepEqual(zaProvjeru([{ id: 'A', stanje: 'Nema.' }, { id: 'B', stanje: 'Dio: nešto' }]).map((k) => k.id), ['A']);
  assert.equal(ispis([{ id: 'A', redovi: [] }]), '## A (bez pogotka)\n');
});
