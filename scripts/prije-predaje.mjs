#!/usr/bin/env node
// Catches the mistakes reviewers keep returning, before a PR is handed over (ductura/.github#383).
// Read-only: publishes and changes nothing. Exit 0 = passed, 1 = PADA, 2 = a check could not run.
//   node scripts/prije-predaje.mjs [--repo <clone>] [--base origin/main] [--web <clone>] [--srv <clone>]
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dijelovi, greskePolja, idoviIzTablica, model, nedostaje } from './razrada-red.mjs';

const MAX_LINES = 30;
const CARD_DIR = 'docs/plan/reprodukcija-i-editor';
const SOURCE = ['*.ts', '*.tsx', '*.mjs', '*.js', ':(exclude,glob)**/dist/**'];
const TEST_FILE = /(\.test\.|\.spec\.|(^|\/)(test|tests|e2e)\/)/;
// Strong words fail the card, ambiguous ones only ask for a look.
const OPUS_STRONG = /ovlast|migracij|dokazn\w* zapis|nepouzdan|lozink/i;
// Words that are often harmless ("nema ocjene", "izvor ocjena"), so they only ask for a look. "procjena" is not "ocjena".
const OPUS_WEAK = /(?<!pr)ocjen|prijav|pristup|dozvol|dokaz|uvoz|očišćen|učitavanj\w* datotek|geojson|ipynb|\bsvg\b|\/import\/|work-drawings/i;
const CLAIMS_MISSING = /nema[^.;]{0,20}test\w*|ne postoj|nema ga|nije izveden/i;

export function tool(cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1e8, timeout: 600_000 });
  return { code: r.error ? null : r.status, out: `${r.stdout ?? ''}${r.stderr ?? ''}` };
}

function git(repo, ...args) {
  const r = spawnSync('git', ['-c', 'core.quotePath=false', '-C', repo, ...args], { encoding: 'utf8', maxBuffer: 1e8 });
  return { code: r.status, out: r.stdout ?? '', err: r.stderr ?? '' };
}

const lines = (s) => s.split('\n').filter(Boolean);
const short = (list, n = 3) => list.slice(0, n).join(', ') + (list.length > n ? ` (+${list.length - n})` : '');

export function repoKind(repo) {
  if (existsSync(path.join(repo, 'server/contracts/version.ts'))) return 'srv';
  if (existsSync(path.join(repo, 'scripts/tekst-lint/cli.mjs'))) return 'web';
  if (existsSync(path.join(repo, 'docs/plan/PLAN.md'))) return '.github';
  return null;
}

function changedFiles(repo, base) {
  const r = git(repo, 'diff', '--name-status', '--no-renames', `${base}...HEAD`);
  if (r.code !== 0) throw new Error(`git diff ${base}...HEAD: ${r.err.trim()}`);
  return lines(r.out).map((l) => { const [status, file] = l.split('\t'); return { status, file }; });
}

function checkShared(repo, base, files, res) {
  const merge = git(repo, 'merge-tree', '--write-tree', '--name-only', base, 'HEAD');
  if (merge.code === 0) res.ok('nema sukoba s bazom');
  else if (merge.code === 1) res.fail(`sukob s ${base}: ${short(merge.out.split('\n\n')[0].split('\n').slice(1))}`);
  else res.skipped(`sukob s bazom: git merge-tree (${lines(merge.err)[0] ?? merge.code})`);

  const dirty = lines(git(repo, 'status', '--porcelain').out).map((l) => l.slice(3));
  if (dirty.length) res.fail(`nepredane datoteke: ${short(dirty)}`);
  else res.ok('sve je predano');

  checkReaders(repo, base, files, res);
}

export function namesFromDiff(diff) {
  const names = new Set();
  const decl = /export\s+(?:default\s+)?(?:declare\s+)?(?:async\s+)?(?:function\*?|const|let|class|type|interface|enum)\s+([A-Za-z_$][\w$]{2,})/;
  const storage = /(?:Storage\.(?:get|set|remove)Item\(\s*|\b\w*(?:STORAGE|_KEY|StorageKey)\w*\s*=\s*)['"`]([^'"`$]{3,})['"`]/g;
  for (const line of diff.split('\n')) {
    if (/^(\+\+\+|---) /.test(line)) continue;
    const hunk = line.match(/^@@.*?@@ (.*)$/);
    if (!hunk && !/^[+-]/.test(line)) continue;
    const text = hunk ? hunk[1] : line.slice(1);
    const d = text.match(decl);
    if (d && !/^(main|run)$/.test(d[1])) names.add(d[1]);
    for (const k of text.matchAll(storage)) names.add(k[1]);
  }
  return [...names];
}

function checkReaders(repo, base, files, res) {
  const changed = new Set(files.map((f) => f.file));
  const sources = files.map((f) => f.file).filter((f) => /\.(tsx?|m?js)$/.test(f) && !TEST_FILE.test(f));
  if (!sources.length) return;
  const diff = git(repo, 'diff', '-U0', '--no-renames', `${base}...HEAD`, '--', ...sources).out;
  const found = [];
  for (const name of namesFromDiff(diff)) {
    const word = /^[\w$]+$/.test(name) ? ['-w'] : [];
    const hits = lines(git(repo, 'grep', '-l', '-F', ...word, '-e', name, 'HEAD', '--', ...SOURCE).out)
      .map((l) => l.replace(/^HEAD:/, ''))
      .filter((f) => !changed.has(f) && !TEST_FILE.test(f));
    if (hits.length) found.push({ name, hits });
  }
  for (const { name, hits } of found.slice(0, 10)) res.look(`čita „${name}”, a nije u diffu: ${short(hits)}`);
  if (found.length > 10) res.look(`još ${found.length - 10} naziva s čitateljima izvan diffa`);
  if (!found.length) res.ok('nema čitatelja izvan diffa');
}

function runCheck(res, label, cmd, args, cwd, run) {
  const r = run(cmd, args, cwd);
  if (r.code === 0) return res.ok(label);
  if (r.code === null || r.code === 127 || /ERR_MODULE_NOT_FOUND|Cannot find (module|package)|command not found|ERR_PNPM_RECURSIVE_EXEC_FIRST_FAIL.*not found/i.test(r.out)) {
    return res.skipped(`${label}: alat se nije mogao pokrenuti (pnpm install?)`);
  }
  const loud = lines(r.out).filter((l) => !/\bu redu\b|✓/.test(l));
  const why = loud.filter((l) => /error|fail|nije|✗|×|\.(tsx?|css|json|mjs)\b/i.test(l));
  res.fail(`${label}: ${(why.length ? why : loud.slice(-2)).slice(0, 2).map((l) => l.trim().slice(0, 110)).join(' | ')}`);
}

const FORGET = 'src/client/device-forget.test.ts';
const STORES = /['"`]ductura[.:]|\b(local|session)Storage\b|\bindexedDB\b|\bcaches\.(open|delete)\b/;

function touchesStorage(repo, base, files) {
  const sources = files.map((f) => f.file).filter((f) => /^(src|packages)\/.*\.(tsx?|jsx?|mjs)$/.test(f) && !TEST_FILE.test(f));
  if (!sources.length) return false;
  const diff = git(repo, 'diff', '-U0', '--no-renames', `${base}...HEAD`, '--', ...sources).out;
  return diff.split('\n').some((l) => /^[+-](?![+-]{2} )/.test(l) && STORES.test(l));
}

function checkWeb(repo, base, files, res, run) {
  const names = files.map((f) => f.file);
  const code = names.some((f) => /\.(tsx?|jsx?|mjs)$/.test(f));
  const text = names.some((f) => /^(packages|catalog|src|locales|scripts\/(forbidden-terms|tekst-lint))\//.test(f));
  const added = files.filter((f) => f.status === 'A' && /(^|\/)(ui|components)\/(.*\/)?[A-Z]\w*\.tsx$/.test(f.file) && !TEST_FILE.test(f.file));
  const css = names.some((f) => /\.css$|\.uzor\.json$|^scripts\/css-uzora\//.test(f));
  const scripts = existsSync(path.join(repo, 'package.json')) ? JSON.parse(readFileSync(path.join(repo, 'package.json'), 'utf8')).scripts ?? {} : {};
  const installed = existsSync(path.join(repo, 'node_modules'));
  const needsModules = (label, fn) => (installed ? fn() : res.skipped(`${label}: nema node_modules (pnpm install)`));

  if (text) runCheck(res, 'tekst:lint', 'sh', ['-c', scripts['tekst:lint'] ?? 'node scripts/tekst-lint/cli.mjs'], repo, run);
  if (code) needsModules('mrtvi-kod', () => runCheck(res, 'mrtvi-kod', 'sh', ['-c', scripts['mrtvi-kod'] ?? 'node scripts/mrtvi-kod/cli.mjs'], repo, run));
  if (text && existsSync(path.join(repo, 'scripts/forbidden-terms/ui-text.test.ts'))) {
    needsModules('ui-text.test', () => runCheck(res, 'ui-text.test', 'pnpm', ['--dir', 'scripts/forbidden-terms', 'exec', 'vitest', 'run', 'ui-text.test.ts'], repo, run));
  }
  if (added.length) needsModules('catalog coverage', () => runCheck(res, 'catalog coverage', 'pnpm', ['--dir', 'catalog', 'exec', 'vitest', 'run', 'src/coverage.test.ts'], repo, run));
  if (existsSync(path.join(repo, FORGET)) && touchesStorage(repo, base, files)) {
    needsModules('device-forget.test', () => runCheck(res, 'device-forget.test', 'pnpm', ['--dir', 'src/client', 'exec', 'vitest', 'run', 'device-forget.test.ts'], repo, run));
  }
  if (css) runCheck(res, 'css-uzora --provjeri', 'node', ['scripts/css-uzora/cli.mjs', '--provjeri'], repo, run);
}

/** Testovi čuvari (#383). Dok naredbe nema, preskok nije pad ni neizvedena provjera. */
function checkGuards(repo, res, run) {
  const file = path.join(repo, 'package.json');
  if (!existsSync(file) || !JSON.parse(readFileSync(file, 'utf8')).scripts?.cuvari) return res.ok('cuvari: naredbe pnpm cuvari još nema, preskočeno');
  if (!existsSync(path.join(repo, 'node_modules'))) return res.skipped('cuvari: nema node_modules (pnpm install)');
  return runCheck(res, 'cuvari', 'pnpm', ['cuvari'], repo, run);
}

const VERSION = /API_VERSION\s*=\s*"(\d+\.\d+\.\d+)"/;
const readVersion = (s) => s.match(VERSION)?.[1];
export const newer = (a, b) => a.localeCompare(b, 'en', { numeric: true }) > 0;

function contractShape(json) {
  const doc = JSON.parse(json);
  if (doc.info) delete doc.info.version;
  return JSON.stringify(doc);
}

function checkServer(repo, base, files, res, run) {
  const names = files.map((f) => f.file);
  const at = (ref, file) => git(repo, 'show', `${ref}:${file}`);
  const mine = readVersion(at('HEAD', 'server/contracts/version.ts').out);
  const main = readVersion(at(base, 'server/contracts/version.ts').out);
  if (!mine || !main) return res.skipped('verzija ugovora: ne čita se server/contracts/version.ts');

  let shapeChanged = false;
  if (names.includes('openapi/v1.json')) {
    try {
      shapeChanged = contractShape(at('HEAD', 'openapi/v1.json').out) !== contractShape(at(base, 'openapi/v1.json').out);
    } catch {
      res.skipped('verzija ugovora: openapi/v1.json se ne čita');
    }
  }
  const touches = names.includes('server/contracts/version.ts') || names.includes('openapi/v1.json');
  if (!touches) res.ok(`ugovor nije diran (baza ${main})`);
  else {
    if (newer(main, mine)) res.fail(`verzija ugovora ${mine} niža je od one na ${base} (${main})`);
    else if (shapeChanged && !newer(mine, main)) res.fail(`ugovor je promijenjen, a verzija nije porasla iznad ${main}`);
    else res.ok(`verzija ugovora ${mine} (baza ${main})`);
    if (newer(mine, main)) checkOpenPrs(repo, mine, res, run);
  }

  if (names.some((f) => /^(server|openapi|scripts)\//.test(f))) {
    if (!existsSync(path.join(repo, 'node_modules'))) res.skipped('svježina ugovora: nema node_modules (pnpm install)');
    else runCheck(res, 'generirani ugovor svjež', 'pnpm', ['exec', 'vitest', 'run', 'server/contracts/contracts.test.ts'], repo, run);
  }
}

function checkOpenPrs(repo, mine, res, run) {
  const slug = git(repo, 'remote', 'get-url', 'origin').out.trim().replace(/\.git$/, '').split(/[/:]/).slice(-2).join('/');
  const branch = git(repo, 'rev-parse', '--abbrev-ref', 'HEAD').out.trim();
  const head = git(repo, 'rev-parse', 'HEAD').out.trim();
  const list = run('gh', ['api', `repos/${slug}/pulls?state=open&per_page=100`, '--jq', '.[]|[.number,.head.sha,.head.ref]|@tsv'], repo);
  if (list.code !== 0) return res.skipped('verzija u otvorenim PR-ovima: gh api nije odgovorio');
  const taken = [];
  for (const row of lines(list.out)) {
    const [number, sha, ref] = row.split('\t');
    if (sha === head || ref === branch) continue;
    const file = run('gh', ['api', `repos/${slug}/contents/server/contracts/version.ts?ref=${sha}`, '-H', 'Accept: application/vnd.github.raw'], repo);
    if (file.code !== 0) return res.skipped(`verzija u otvorenim PR-ovima: ne čita se #${number}`);
    if (readVersion(file.out) === mine) taken.push(`#${number}`);
  }
  if (taken.length) res.fail(`verziju ugovora ${mine} već uzima otvoren PR: ${short(taken)}`);
  else res.ok(`verziju ${mine} ne uzima nijedan otvoren PR`);
}

const readJsonl = (file) => lines(readFileSync(file, 'utf8')).map((l) => JSON.parse(l));

function knownIds(repo) {
  const ids = new Set();
  const plan = path.join(repo, 'docs/plan');
  for (const f of readdirSync(plan, { recursive: true })) {
    const full = path.join(plan, f);
    if (f.endsWith('.md') && !f.endsWith('RED.md')) idoviIzTablica(readFileSync(full, 'utf8')).forEach((id) => ids.add(id));
  }
  const registry = path.join(repo, CARD_DIR, 'registar.jsonl');
  if (existsSync(registry)) readJsonl(registry).forEach((z) => ids.add(z.id));
  return ids;
}

export function findClone(repo, name) {
  const parent = path.dirname(repo);
  return [path.join(parent, name), path.join(parent, 'ductura', name), path.join(path.dirname(parent), name), path.join(path.dirname(parent), 'ductura', name)]
    .find((p) => existsSync(path.join(p, '.git')));
}

function checkCards(repo, base, files, res, clones) {
  const changed = files.filter((f) => f.status !== 'D' && /(^|\/)razrada\/[^/]+\.jsonl$/.test(f.file));
  if (!changed.length) return;
  const cards = [];
  for (const { file } of changed) {
    for (const line of git(repo, 'diff', '-U0', `${base}...HEAD`, '--', file).out.split('\n')) {
      if (!line.startsWith('+') || line.startsWith('+++') || !line.slice(1).trim()) continue;
      try {
        cards.push(JSON.parse(line.slice(1)));
      } catch {
        res.fail(`${path.basename(file)}: redak nije JSON: ${line.slice(1, 60)}`);
      }
    }
  }

  const ids = knownIds(repo);
  const seen = new Map();
  for (const dir of new Set(changed.map((f) => path.dirname(f.file)))) {
    for (const name of readdirSync(path.join(repo, dir)).filter((f) => f.endsWith('.jsonl'))) {
      for (const line of lines(readFileSync(path.join(repo, dir, name), 'utf8'))) {
        let r;
        try { r = JSON.parse(line); } catch { continue; }
        seen.set(r.id, [...(seen.get(r.id) ?? []), name]);
        ids.add(r.id);
        r.dijelovi?.forEach((d) => ids.add(`${r.id}.${d.nastavak}`));
      }
    }
  }
  for (const r of cards) {
    if (seen.get(r.id)?.length > 1) res.fail(`${r.id}: dvostruki ID (${seen.get(r.id).join(', ')})`);
  }

  const trees = new Map();
  const tree = (prefix) => {
    if (!trees.has(prefix)) {
      const clone = clones[prefix];
      const r = clone ? git(clone, 'ls-tree', '-r', '--name-only', 'origin/main') : { code: 1 };
      trees.set(prefix, r.code === 0 ? lines(r.out) : null);
      if (r.code !== 0) res.skipped(`mape ${prefix}/: nema klona s origin/main (--${prefix} <klon>)`);
    }
    return trees.get(prefix);
  };
  const under = (m) => {
    const [prefix, ...rest] = m.replace(/\/+$/, '').split('/');
    const all = tree(prefix);
    const p = rest.join('/');
    return all && all.filter((f) => f === p || f.startsWith(`${p}/`)).length;
  };

  const expanded = cards.flatMap((r) => dijelovi({ id: r.id }, r));
  const before = res.failed.length;
  const ask = new Map();
  const wide = new Map();
  for (const [z, r] of expanded) {
    if (r.gotovo) continue;
    const missing = nedostaje(r);
    if (missing.length && !r.ceka) res.fail(`${z.id}: prazna polja: ${missing.join(', ')}`);
    const content = greskePolja([{ ...r, id: z.id, model: r.model }], {
      idovi: ids,
      postoji: (m) => !/^(web|srv)\//.test(m) || under(m) !== 0,
    });
    content.forEach((e) => res.fail(e.slice(0, 130)));
    for (const m of r.mape ?? []) {
      if (/^(web|srv)\/(src|server|packages|scripts)?\/?$/.test(m)) res.fail(`${z.id}: preširoka mapa ${m}`);
      else if (/^(web|srv)\//.test(m) && !/migrations/.test(m) && under(m) > 80) wide.set(m, [...(wide.get(m) ?? []), z.id]);
    }
    const words = `${r.promjena ?? ''} ${r.kriterij ?? ''} ${(r.mape ?? []).join(' ')}`;
    if (model(z, r) !== 'Opus') {
      if (OPUS_STRONG.test(words)) res.fail(`${z.id}: riječ „${words.match(OPUS_STRONG)[0]}” upućuje na opus, a polja nema`);
      else if (OPUS_WEAK.test(words)) {
        const word = words.match(OPUS_WEAK)[0].toLowerCase();
        ask.set(word, [...(ask.get(word) ?? []), z.id]);
      }
    }
    if (CLAIMS_MISSING.test(r.stanje ?? '')) res.look(`${z.id}: stanje tvrdi „${r.stanje.match(CLAIMS_MISSING)[0]}”; provjeri git grepom na mainu`);
  }
  for (const [word, idsFor] of ask) res.look(`treba li opus? „${word}”: ${idsFor.slice(0, 8).join(', ')}${idsFor.length > 8 ? ` i još ${idsFor.length - 8}` : ''}`);
  for (const [m, idsFor] of wide) res.look(`preširoka? ${m} (${under(m)} datoteka): ${idsFor.slice(0, 4).join(', ')}${idsFor.length > 4 ? ` i još ${idsFor.length - 4}` : ''}`);
  if (res.failed.length === before) res.ok(`kartice (${expanded.length}): polja i mape`);
}

function results() {
  const r = { failed: [], looks: [], passed: [], skips: [] };
  r.fail = (m) => r.failed.push(m);
  r.look = (m) => r.looks.push(m);
  r.ok = (m) => r.passed.push(m);
  r.skipped = (m) => r.skips.push(m);
  return r;
}

export function check({ repo, base = 'origin/main', web, srv, run = tool }) {
  const res = results();
  const top = git(repo, 'rev-parse', '--show-toplevel');
  const kind = top.code === 0 ? repoKind(top.out.trim()) : null;
  const sha = git(repo, 'rev-parse', '--short', '--verify', `${base}^{commit}`);
  res.kind = kind;
  if (!kind || sha.code !== 0) {
    res.skipped(!kind ? `${repo}: nije klon weba, srv-a ni .github-a` : `nema baze ${base} (git fetch origin main)`);
    return res;
  }
  const root = top.out.trim();
  res.base = `${base} ${sha.out.trim()}`;
  try {
    const files = changedFiles(root, base);
    checkShared(root, base, files, res);
    if (kind === 'web') checkWeb(root, base, files, res, run);
    if (kind === 'srv') checkServer(root, base, files, res, run);
    if (kind === 'web' || kind === 'srv') checkGuards(root, res, run);
    if (kind === '.github') {
      checkCards(root, base, files, res, {
        web: web ?? findClone(root, 'institution_front_web_chrome'),
        srv: srv ?? findClone(root, 'institution_server'),
      });
    }
  } catch (e) {
    res.skipped(e.message.slice(0, 140));
  }
  return res;
}

export const exitCode = (res) => (res.failed.length ? 1 : res.skips.length ? 2 : 0);

export function report(res) {
  const code = exitCode(res);
  const out = [`prije-predaje: ${res.kind ?? '?'}, baza ${res.base ?? '?'}`];
  const body = [
    ...res.failed.map((m) => `PADA      ${m}`),
    ...res.skips.map((m) => `NIJE IZVEDENO  ${m}`),
    ...res.looks.map((m) => `PROVJERI  ${m}`),
  ];
  const room = MAX_LINES - 4;
  out.push(...body.slice(0, body.length > room ? room - 1 : room));
  if (body.length > room) out.push(`… još ${body.length - room + 1} redaka`);
  if (res.passed.length) out.push(`U REDU    ${res.passed.join('; ')}`);
  out.push('NE PROVJERAVA: jedinične testove ni stanje nakon spajanja s mainom (to javlja CI)');
  out.push(['ISHOD: prošlo', `ISHOD: PADA (${res.failed.length})`, `ISHOD: nije provjereno (${res.skips.length}), ne računa se kao prolaz`][code]);
  return out.join('\n');
}

function main(argv) {
  const opt = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
  const clone = (name) => opt(name) && path.resolve(opt(name));
  const res = check({ repo: clone('--repo') ?? process.cwd(), base: opt('--base'), web: clone('--web'), srv: clone('--srv') });
  console.log(report(res));
  process.exitCode = exitCode(res);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main(process.argv.slice(2));
