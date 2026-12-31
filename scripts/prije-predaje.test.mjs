import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { check, exitCode, namesFromDiff, report } from './prije-predaje.mjs';

const root = mkdtempSync(path.join(tmpdir(), 'prije-predaje-'));
after(() => rmSync(root, { recursive: true, force: true }));

let n = 0;
const git = (dir, ...args) =>
  execFileSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...args], { stdio: 'pipe' }).toString();

function write(dir, files) {
  for (const [file, content] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    writeFileSync(path.join(dir, file), content);
  }
}

function commit(dir, files) {
  write(dir, files);
  git(dir, 'add', '.');
  git(dir, 'commit', '-qm', 'x');
}

// A clone whose `origin/main` is the first commit and whose branch holds the change.
function clone(base, change = {}, name = `r${n++}`) {
  const dir = path.join(root, name);
  mkdirSync(dir, { recursive: true });
  git(dir, 'init', '-q', '-b', 'main');
  git(dir, 'remote', 'add', 'origin', 'https://github.com/o/r.git');
  commit(dir, base);
  git(dir, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  git(dir, 'checkout', '-qb', 'work');
  if (Object.keys(change).length) commit(dir, change);
  return dir;
}

const has = (list, re) => list.some((m) => re.test(m));
const ok = () => ({ code: 0, out: '' });
const DOCS = { 'docs/plan/PLAN.md': '# Plan\n' };

test('conflict with the base fails, a clean merge passes', () => {
  const dir = clone({ ...DOCS, 'a.txt': 'one\n' }, { 'a.txt': 'two\n' });
  assert.ok(has(check({ repo: dir }).passed, /nema sukoba/));
  git(dir, 'checkout', '-q', 'main');
  commit(dir, { 'a.txt': 'three\n' });
  git(dir, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  git(dir, 'checkout', '-q', 'work');
  assert.ok(has(check({ repo: dir }).failed, /sukob s origin\/main: a\.txt/));
});

test('uncommitted files fail', () => {
  const dir = clone(DOCS);
  assert.equal(exitCode(check({ repo: dir })), 0);
  write(dir, { 'new.txt': 'x' });
  const res = check({ repo: dir });
  assert.ok(has(res.failed, /nepredane datoteke: new\.txt/));
  assert.equal(exitCode(res), 1);
});

test('readers outside the diff are listed, updated readers are not', () => {
  const base = { ...DOCS, 'lib.mjs': 'export const total = 1;\n', 'print.mjs': "import { total } from './lib.mjs';\n" };
  const alone = check({ repo: clone(base, { 'lib.mjs': 'export const total = 2;\n' }) });
  assert.ok(has(alone.looks, /„total”.*print\.mjs/));
  const both = check({ repo: clone(base, { 'lib.mjs': 'export const total = 2;\n', 'print.mjs': "import { total } from './lib.mjs'; // ok\n" }) });
  assert.equal(both.looks.length, 0);
});

test('storage keys and exported names are read from the diff', () => {
  const diff = ["+++ b/a.ts", "@@ -1 +1 @@ export function load() {", "+  localStorage.getItem('draft-v2');", "+const DRAFT_KEY = 'draft-key';", ' export const untouched = 1;'].join('\n');
  assert.deepEqual(namesFromDiff(diff), ['load', 'draft-v2', 'draft-key']);
});

const WEB = {
  'scripts/tekst-lint/cli.mjs': '',
  'package.json': JSON.stringify({ scripts: { 'tekst:lint': 'lint-text', 'mrtvi-kod': 'dead-code' } }),
  'scripts/forbidden-terms/ui-text.test.ts': '',
  '.gitignore': 'node_modules\n',
};

test('web runs only what the diff asks for and reports each failure', () => {
  const dir = clone(WEB, { 'packages/ui/src/components/Card.tsx': 'export {};\n', 'packages/ui/src/card.css': 'a{}\n' });
  mkdirSync(path.join(dir, 'node_modules'));
  const passed = check({ repo: dir, run: ok });
  for (const label of ['tekst:lint', 'mrtvi-kod', 'ui-text.test', 'catalog coverage', 'css-uzora --provjeri']) assert.ok(passed.passed.includes(label), label);
  const failed = check({ repo: dir, run: () => ({ code: 1, out: 'error in a.ts\n' }) });
  assert.equal(failed.failed.length, 5);

  const docsOnly = check({ repo: clone(WEB, { 'README.md': 'x\n' }), run: () => assert.fail('nothing should run') });
  assert.equal(exitCode(docsOnly), 0);
});

test('ui-text runs inside its own package and fresh lines do not hide the stale one', () => {
  const dir = clone(WEB, { 'packages/app/a.uzor.json': '{}\n' });
  mkdirSync(path.join(dir, 'node_modules'));
  const calls = [];
  const res = check({ repo: dir, run: (cmd, args) => (calls.push([cmd, ...args].join(' ')), { code: 1, out: 'x.json u redu\ny.json: izlaz nije svjež\n' }) });
  assert.ok(calls.includes('pnpm --dir scripts/forbidden-terms exec vitest run ui-text.test.ts'));
  assert.ok(res.failed.every((f) => f.includes('nije svjež') && !f.includes('u redu')));
});

test('a diff that touches device storage runs the device-forget test', () => {
  const ran = (source) => {
    const dir = clone({ ...WEB, 'src/client/device-forget.test.ts': '' }, { 'src/a.ts': source });
    mkdirSync(path.join(dir, 'node_modules'));
    const res = check({ repo: dir, run: (cmd, args) => ({ code: args.includes('device-forget.test.ts') ? 1 : 0, out: 'error: key not forgotten\n' }) });
    return has(res.failed, /device-forget\.test/);
  };
  assert.ok(ran('export const k = `ductura:comments-view:${1}`;\n'));
  assert.ok(ran('export const read = () => localStorage.getItem(name);\n'));
  assert.ok(!ran('export const a = 1;\n'));
});

test('a check that cannot run is never a pass', () => {
  const dir = clone(WEB, { 'packages/a.ts': 'export {};\n' });
  const res = check({ repo: dir, run: ok });
  assert.ok(has(res.skips, /mrtvi-kod: nema node_modules/));
  assert.equal(exitCode(res), 2);
  assert.match(report(res), /ne računa se kao prolaz/);
  assert.equal(exitCode(check({ repo: dir, base: 'origin/nope' })), 2);
  assert.equal(exitCode(check({ repo: root })), 2);
});

const server = (version, extra = '') => ({
  'server/contracts/version.ts': `export const API_VERSION = "${version}";\n`,
  'openapi/v1.json': JSON.stringify({ info: { version }, paths: extra ? { [extra]: {} } : {} }),
});
const gh = (other) => (cmd, args) => {
  if (cmd !== 'gh') return ok();
  return args[1].includes('/pulls?') ? { code: 0, out: '7\tabc\tother\n' } : { code: 0, out: `export const API_VERSION = "${other}";` };
};
const contractRun = (version, run = gh('1.0.0'), change = '/x') => {
  const dir = clone({ ...server('1.0.0'), '.gitignore': 'node_modules\n' }, server(version, change));
  mkdirSync(path.join(dir, 'node_modules'));
  return check({ repo: dir, run });
};

test('contract version must rise above the base', () => {
  assert.ok(has(contractRun('1.0.0').failed, /verzija nije porasla/));
  assert.equal(exitCode(contractRun('1.1.0')), 0);
});

test('a branch that only lags behind the base contract does not fail', () => {
  const dir = clone({ ...server('1.0.0'), '.gitignore': 'node_modules\n' }, { 'server/other.ts': 'export {};\n' });
  mkdirSync(path.join(dir, 'node_modules'));
  git(dir, 'checkout', '-q', '-b', 'main-moved', 'origin/main');
  commit(dir, server('1.1.0'));
  git(dir, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  git(dir, 'checkout', '-q', '-');
  const res = check({ repo: dir, run: gh('1.0.0') });
  assert.ok(!has(res.failed, /verzija ugovora/));
  assert.ok(has(res.passed, /ugovor nije diran/));
  assert.ok(res.passed.includes('generirani ugovor svjež'));
});

test('a change to contract sources alone still checks that the generated contract is fresh', () => {
  const dir = clone({ ...server('1.0.0'), '.gitignore': 'node_modules\n' }, { 'server/contracts/routes/x.ts': 'export {};\n' });
  mkdirSync(path.join(dir, 'node_modules'));
  const res = check({ repo: dir, run: (cmd, args) => (cmd === 'pnpm' ? { code: 1, out: 'FAIL contracts.test.ts\n' } : gh('1.0.0')(cmd, args)) });
  assert.ok(has(res.failed, /generirani ugovor svjež/));
  assert.match(report(res), /NE PROVJERAVA: jedinične testove/);
});

test('contract version taken by an open PR fails; an unreachable API is not a pass', () => {
  assert.ok(has(contractRun('1.1.0', gh('1.1.0')).failed, /već uzima otvoren PR: #7/));
  assert.ok(has(contractRun('1.1.0', gh('1.0.5')).passed, /ne uzima nijedan/));
  const down = contractRun('1.1.0', (cmd) => (cmd === 'gh' ? { code: 1, out: '' } : ok()));
  assert.equal(exitCode(down), 2);
});

test('stale generated contract fails', () => {
  const res = contractRun('1.1.0', (cmd, args) => (cmd === 'pnpm' ? { code: 1, out: 'FAIL contracts.test.ts\n' } : gh('1.0.0')(cmd, args)));
  assert.ok(has(res.failed, /generirani ugovor svjež/));
  assert.ok(contractRun('1.1.0').passed.includes('generirani ugovor svjež'));
});

const CARDS = 'docs/plan/reprodukcija-i-editor/razrada/E1.jsonl';
const web = clone({ 'src/editor/save/view.ts': 'x' }, {}, 'web-tree');
const card = (over = {}) => ({
  id: 'ED-1', promjena: 'Jasnije stanje spremanja.', stanje: 'Stanje postoji.', mjesta: ['web/src/editor/save/view.ts:1'],
  mape: ['web/src/editor/save'], kriterij: 'Test: stanje to jasno kaže korisniku.', velicina: 'S', ...over,
});
function cardRun(cards, before = []) {
  const jsonl = (list) => list.map((c) => `${JSON.stringify(c)}\n`).join('');
  return check({ repo: clone({ ...DOCS, [CARDS]: jsonl(before) }, { [CARDS]: jsonl([...before, ...cards]) }), web });
}

test('a complete card passes', () => {
  const res = cardRun([card()]);
  assert.deepEqual([res.failed, res.skips, res.looks], [[], [], []]);
});

for (const [name, over, expected] of [
  ['empty field', { kriterij: '' }, /prazna polja: kriterij/],
  ['criterion swapped with size', { kriterij: 'S', velicina: 'Test: stanje to jasno kaže korisniku.' }, /kriterij nije rečenica/],
  ['missing folder', { mape: ['web/src/editor/nope'] }, /mape "web\/src\/editor\/nope"/],
  ['folder too wide', { mape: ['web/src'] }, /preširoka mapa/],
  ['opus words without the field', { promjena: 'Nastavnik mijenja ovlasti suradnika.' }, /upućuje na opus/],
]) {
  test(`card with ${name} fails`, () => assert.ok(has(cardRun([card(over)]).failed, expected)));
}

test('a weak opus word asks for a look, "procjena" does not', () => {
  const asked = cardRun([card({ promjena: 'Nastavnik mijenja ocjene rada.' })]);
  assert.equal(asked.failed.length, 0);
  assert.match(asked.looks.join('\n'), /treba li opus\? „ocjen”/);
  assert.doesNotMatch(cardRun([card({ promjena: 'Ispisuje se procjena troška.' })]).looks.join('\n'), /treba li opus/);
});

test('the opus field satisfies the opus check', () => {
  assert.equal(cardRun([card({ promjena: 'Nastavnik mijenja ovlasti suradnika.', opus: true })]).failed.length, 0);
});

test('duplicate ID fails', () => {
  assert.ok(has(cardRun([card()], [card({ stanje: 'Drugo stanje.' })]).failed, /dvostruki ID/));
});

test('a claim that something is missing asks for a look', () => {
  assert.ok(has(cardRun([card({ stanje: 'Zaslon postoji, nema testa.' })]).looks, /nema testa/));
});

test('the report stays within 30 lines', () => {
  const many = cardRun(Array.from({ length: 40 }, (_, i) => card({ id: `ED-${i}`, kriterij: '' })));
  assert.ok(report(many).split('\n').length <= 30);
});

test('cuvari run when the clone has the command and are only announced when it does not', () => {
  const calls = [];
  const run = (cmd, args) => (calls.push([cmd, ...args].join(' ')), ok());
  const without = check({ repo: clone(WEB, { 'README.md': 'y\n' }), run });
  assert.ok(without.passed.some((p) => p.includes('preskočeno')));
  assert.deepEqual(calls, []);

  const dir = clone({ ...WEB, 'package.json': JSON.stringify({ scripts: { cuvari: 'guards' } }) }, { 'README.md': 'z\n' });
  mkdirSync(path.join(dir, 'node_modules'));
  assert.ok(check({ repo: dir, run }).passed.includes('cuvari'));
  assert.deepEqual(calls, ['pnpm cuvari']);
});
