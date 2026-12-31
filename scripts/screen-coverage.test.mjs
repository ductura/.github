import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCoverage } from './screen-coverage.mjs';

const screen = (route, role = 'Student') => [{ id: 'S1', route, roles: [role], type: 'Popis' }];
const matrix = (...rows) => ({ rows });
const row = (route, role = 'student', status = 'prolaz') => ({ route_expression: route, role, status });

test('veže samo istu ulogu i točnu statičku rutu', () => {
  assert.equal(buildCoverage(screen('/student/home'), matrix(row('"/student/home"', 'teacher')))[0].status, 'missing-evidence');
  assert.equal(buildCoverage(screen('/student/home'), matrix(row('"/student/homes"')))[0].status, 'missing-evidence');
  assert.equal(buildCoverage(screen('/student/home'), matrix(row('"/student/home"')))[0].status, 'evidence-present-limited');
});

test('podržava parametre u uglatim zagradama i JS template izrazu', () => {
  assert.equal(buildCoverage(screen('/student/work/[id]'), matrix(row('`/student/work/${WORK_ID}`')))[0].status, 'evidence-present-limited');
});

test('ne izjednačava statički segment s dinamičkim segmentom', () => {
  assert.equal(buildCoverage(screen('/student/work/static'), matrix(row('`/student/work/${WORK_ID}`')))[0].status, 'missing-evidence');
  assert.equal(buildCoverage(screen('/student/work/[id]'), matrix(row('"/student/work/static"')))[0].status, 'missing-evidence');
});

test('query mora biti jednak, uključujući izostanak queryja', () => {
  assert.equal(buildCoverage(screen('/student/home?tab=a'), matrix(row('"/student/home?tab=b"')))[0].status, 'missing-evidence');
  assert.equal(buildCoverage(screen('/student/home'), matrix(row('"/student/home?tab=a"')))[0].status, 'missing-evidence');
});

test('odbacuje vanjske URL-ove i nepoznate izraze kao neispravan ulaz', () => {
  for (const route of ['https://example.test/student/home', '`/student/${unknown + value}`', 'student/home']) {
    assert.throws(() => buildCoverage(screen('/student/home'), matrix(row(route))), /Neispravan redak matrice/);
  }
});

test('neispravne zapise registra ne preskače tiho', () => {
  assert.throws(() => buildCoverage([null], matrix()), /Neispravan zapis registra/);
});

test('razlikuje prisutan neprolazan dokaz od nedostajućeg dokaza', () => {
  assert.equal(buildCoverage(screen('/student/home'), matrix(row('"/student/home"', 'student', 'blokirano')))[0].status, 'evidence-not-passing');
  assert.equal(buildCoverage(screen('/student/home'), matrix())[0].status, 'missing-evidence');
});

test('rezultat prolaza ne tvrdi tip-specifično ni potpuno pokriće', () => {
  const result = buildCoverage(screen('/student/home'), matrix(row('"/student/home"')))[0];
  assert.match(result.claim, /not type-specific/);
  assert.equal(result.type, 'Popis');
});

test('miješani ishodi istoga ključa ne skrivaju pad i čuvaju identitete redaka', () => {
  const result = buildCoverage(screen('/student/home'), matrix(
    { ...row('"/student/home"'), name: 'first', line: 12, job: 41, attempts: 1 },
    { ...row('"/student/home"', 'student', 'blokirano'), name: 'second', line: 13, job: 42, attempts: 2 },
  ), 'catalog-sha');
  assert.equal(result[0].status, 'evidence-not-passing');
  assert.deepEqual(result[0].matchedRows.map(item => item.name), ['first', 'second']);
  assert.equal(result[0].catalogRevision, 'catalog-sha');
});

test('izvještaj zadržava neuparene retke matrice zasebno', () => {
  const matched = { ...row('"/student/home"'), name: 'matched', line: 1, job: 11, attempts: 1 };
  const unmatched = { ...row('"/teacher/home"', 'teacher'), name: 'unmatched', line: 2, job: 12, attempts: 1 };
  const contexts = buildCoverage(screen('/student/home'), matrix(matched, unmatched), 'catalog-sha');
  const matchedKeys = new Set(contexts.flatMap(context => context.matchedRows.map(item => item.name)));
  assert.deepEqual([...matchedKeys], ['matched']);
  assert.equal(unmatched.name, 'unmatched');
});

test('zajednički izvještaj čuva duplicirane neuparene retke prema točnom indeksu', async () => {
  const { buildReport } = await import('./screen-coverage.mjs');
  const duplicated = [
    row('"/student/home"'),
    { ...row('"/teacher/a"', 'teacher'), rowIndex: 0 },
    { ...row('"/teacher/a"', 'teacher'), rowIndex: 0 },
  ];
  const report = buildReport(screen('/student/home'), matrix(...duplicated), 'catalog-r7');
  assert.deepEqual(report.unmatchedRows.map(item => item.rowIndex), [1, 2]);
  assert.equal(report.catalogRevision, 'catalog-r7');
  assert.match(report.evidence.limitation, /does not establish coverage/);
});
