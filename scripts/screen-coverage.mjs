#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const aliases = {
  'Javnost': ['public'], Student: ['student'], Nastavnik: ['teacher'],
  'Administrator ustanove': ['institution_admin'], Operater: ['operator'],
  'Administrator aplikacije': [], 'Mrežni inženjer': [],
};

function safeReadJson(file, label) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { throw new Error(`Ne mogu pročitati valjani ${label} JSON.`); }
}

function routePattern(input) {
  if (typeof input !== 'string') return null;
  let value = input.trim();
  if (value.startsWith('"')) {
    try { value = JSON.parse(value); } catch { return null; }
  } else if (value.startsWith('`') && value.endsWith('`')) {
    value = value.slice(1, -1).replace(/\$\{([A-Za-z_$][\w$]*)\}/g, ':param');
    if (/[`{}]/.test(value)) return null;
  } else if (/[`$]/.test(value)) return null;
  if (!value.startsWith('/') || value.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(value)) return null;
  const [pathname, query = ''] = value.split('?');
  if (value.split('?').length > 2 || pathname.includes('#') || /\s/.test(value)) return null;
  const normalized = pathname.split('/').map(segment => {
    if (!segment) return '';
    if (/^\[[A-Za-z_$][\w$]*\]$/.test(segment) || segment === ':param') return ':param';
    if (/[\[\]{}:$]/.test(segment)) return null;
    return segment;
  });
  if (normalized.includes(null)) return null;
  const pairs = query ? query.split('&').map(part => part.split('=')) : [];
  if (pairs.some(pair => pair.length !== 2 || !pair[0] || /[{}$]/.test(pair.join('=')))) return null;
  pairs.sort(([a, av], [b, bv]) => a.localeCompare(b) || av.localeCompare(bv));
  return { path: normalized.join('/') || '/', query: pairs.map(pair => pair.join('=')).join('&') };
}

function routeMatches(left, right) {
  const a = routePattern(left), b = routePattern(right);
  if (!a || !b || a.query !== b.query) return false;
  const xs = a.path.split('/'), ys = b.path.split('/');
  return xs.length === ys.length && xs.every((segment, i) => segment === ys[i] || segment === ':param' && ys[i] === ':param');
}

export function buildCoverage(catalog, matrix, catalogRevision = null) {
  if (!Array.isArray(catalog) || !Array.isArray(matrix?.rows)) throw new Error('Neispravan oblik registra ili matrice.');
  for (const [index, row] of matrix.rows.entries()) if (!row || typeof row.role !== 'string' || typeof row.route_expression !== 'string' || typeof row.status !== 'string' || !routePattern(row.route_expression)) throw new Error(`Neispravan redak matrice na indeksu ${index}.`);
  const contexts = [];
  const indexedRows = matrix.rows.map((row, rowIndex) => ({ ...row, rowIndex }));
  for (const [index, screen] of catalog.entries()) {
    if (!screen || typeof screen.id !== 'string' || typeof screen.route !== 'string' || !Array.isArray(screen.roles) || typeof screen.type !== 'string' || !screen.roles.length || !routePattern(screen.route)) throw new Error(`Neispravan zapis registra na indeksu ${index}.`);
    for (const role of screen.roles) {
      if (typeof role !== 'string' || !Object.hasOwn(aliases, role)) throw new Error(`Nepoznata uloga u registru na indeksu ${index}.`);
      const candidates = (aliases[role] ?? []).flatMap(alias => indexedRows
        .filter(row => row.role === alias && routeMatches(screen.route, row.route_expression)));
      const passing = candidates.filter(row => row.status === 'prolaz');
      const failing = candidates.filter(row => row.status !== 'prolaz');
      const status = candidates.length === 0 ? 'missing-evidence' : failing.length ? 'evidence-not-passing' : 'evidence-present-limited';
      contexts.push({
        id: screen.id, role, route: screen.route, type: screen.type ?? 'unknown',
        status,
        matchedRows: candidates.map(row => ({ rowIndex: row.rowIndex, name: row.name, line: row.line, job: row.job, status: row.status, attempts: row.attempts })),
        catalogRevision,
        evidenceRevision: matrix.web ?? null,
        evidenceLimit: matrix.scope ?? null,
        claim: passing.length ? 'WEB axe/Chromium evidence only; not type-specific or full-context acceptance' : null,
      });
    }
  }
  return contexts;
}

export function buildReport(catalog, matrix, catalogRevision = 'unspecified') {
  const contexts = buildCoverage(catalog, matrix, catalogRevision);
  const counts = contexts.reduce((result, context) => ({ ...result, [context.status]: (result[context.status] ?? 0) + 1 }), {});
  const matchedIndexes = new Set(contexts.flatMap(context => context.matchedRows.map(row => row.rowIndex)));
  const unmatchedRows = matrix.rows.flatMap((row, rowIndex) => matchedIndexes.has(rowIndex) ? [] : [{ ...row, rowIndex }]);
  return {
    total: contexts.length,
    catalogRevision,
    evidence: { web: matrix.web ?? null, plan: matrix.plan ?? null, run: matrix.run ?? null, scope: matrix.scope ?? null,
      limitation: 'Evidence applies only to the recorded WEB SHA and stated scope; it does not establish coverage for the catalog revision.' },
    counts, contexts, unmatchedRows,
  };
}

function main(args) {
  const options = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--registry') options.registry = args[++i];
    else if (args[i] === '--matrix') options.matrix = args[++i];
    else if (args[i] === '--json') options.json = true;
    else if (args[i] === '--registry-revision') options.registryRevision = args[++i];
    else if (args[i] === '--help') { process.stdout.write('Usage: node scripts/screen-coverage.mjs [--registry FILE] --matrix FILE [--registry-revision LABEL] [--json]\n'); return 0; }
    else throw new Error('Nepoznata opcija. Koristite --help.');
  }
  if (!options.matrix) throw new Error('Nedostaje --matrix putanja.');
  const registry = safeReadJson(options.registry ? path.resolve(options.registry) : path.join(root, 'docs/plan/ekrani/catalog.json'), 'registra');
  const matrix = safeReadJson(path.resolve(options.matrix), 'matrice');
  const report = buildReport(registry, matrix, options.registryRevision ?? 'unspecified');
  if (options.json) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  else process.stdout.write(`Katalog: ${report.catalogRevision}; WEB SHA: ${report.evidence.web ?? 'nepoznat'}; ograničenje: dokaz vrijedi samo za navedeni WEB SHA i opseg (${report.evidence.scope ?? 'nepoznat'}), ne potvrđuje reviziju kataloga. Konteksti: ${report.total}; ${Object.entries(report.counts).map(([key, value]) => `${key}=${value}`).join(', ')}; neupareni retci=${report.unmatchedRows.length}\n`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { process.stderr.write(`${error.message}\n`); process.exitCode = 2; }
}
