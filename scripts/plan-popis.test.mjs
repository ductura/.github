import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import {
  argumenti,
  jeKandidat,
  korisniciIzRedaka,
  opisKorisnika,
  podrucje,
  popisi,
  sudbina,
  tablica,
  uzorak,
  vrstaKorisnika,
} from './plan-popis.mjs';

const dat = (putanja, o = {}) => sudbina({ repo: 'o/r', putanja, bajtova: 5000, ...o });

test('kandidati: planovi i prilozi da, ugovorni vektori i kod ne', () => {
  assert.ok(jeKandidat('docs/plan/PLAN.md'));
  assert.ok(jeKandidat('docs/nalazi/nalaz.md'));
  assert.ok(!jeKandidat('server/contracts/vectors/plan.json'));
  assert.ok(!jeKandidat('src/plan.ts'));
});

test('područje: ručna dodjela ima prednost, nepoznato ostaje neodređeno', () => {
  assert.equal(podrucje('o/r', 'docs/plan/ISTR-2-TSA.md'), '2');
  assert.equal(podrucje('o/r', 'docs/plan/NOVE-FUNKCIJE.md'), 'V');
  assert.equal(podrucje('o/r', 'docs/plan/STANJE.md'), 'P');
  assert.equal(podrucje('o/r', 'docs/xyz.md'), '?');
});

test('sudbina: adapteri, pravni dokumenti i prototip ostaju', () => {
  for (const putanja of ['CLAUDE.md', 'docs/plan/DPIA-OBRADE.md', 'docs/plan/podaci-i-izracuni/uzorak.html']) {
    assert.equal(dat(putanja).vrsta, 'ostaje', putanja);
  }
});

test('nalazi su u popisu i ostaju kao dokaz, popisi zadataka u njima se spajaju', () => {
  assert.ok(jeKandidat('docs/nalazi/nalaz.md'));
  assert.equal(dat('docs/nalazi/nalaz.md').vrsta, 'ostaje');
  assert.equal(dat('docs/nalazi/nove-funkcije-3-predaja.md').vrsta, 'spojiti');
});

test('sudbina: kratka povijesna poveznica briše se, plan se spaja', () => {
  assert.equal(dat('docs/plan/STARI-PLAN.md', { bajtova: 300, tekst: 'Povijesna poveznica.' }).vrsta, 'izbrisati');
  assert.equal(dat('docs/plan/PLAN-LEKTA.md').vrsta, 'spojiti');
});

test('uzorak: opće i ponovljeno ime traže se punom putanjom', () => {
  assert.equal(uzorak('docs/plan/README.md', new Set()), 'docs/plan/README.md');
  assert.equal(uzorak('docs/plan/PLAN-LEKTA.md', new Set(['PLAN-LEKTA.md'])), 'docs/plan/PLAN-LEKTA.md');
  assert.equal(uzorak('docs/plan/PLAN-LEKTA.md', new Set()), 'PLAN-LEKTA.md');
});

test('korisnici: vlastiti repo po uzorku, tuđi samo uz izričitu poveznicu', () => {
  const k = { repo: 'o/a', putanja: 'docs/plan/X.md', uzorak: 'X.md' };
  assert.equal(korisniciIzRedaka(['scripts/a.mjs:3:read("X.md")'], 'o/a', [k]).length, 1);
  assert.equal(korisniciIzRedaka(['docs/plan/X.md:1:# X.md'], 'o/a', [k]).length, 0);
  assert.equal(korisniciIzRedaka(['README.md:1:vidi docs/plan/X.md'], 'o/b', [k]).length, 0);
  assert.equal(korisniciIzRedaka(['README.md:1:o/a:docs/plan/X.md'], 'o/b', [k]).length, 1);
});

test('vrsta korisnika', () => {
  assert.equal(vrstaKorisnika('scripts/x.test.mjs'), 'testovi');
  assert.equal(vrstaKorisnika('docs/a.md'), 'dokumenti');
  assert.equal(vrstaKorisnika('scripts/x.mjs'), 'kod');
});

test('argumenti: zadani repo, privatni repo i pogreške', () => {
  assert.equal(argumenti([]).repozitoriji[0].put, '.');
  assert.deepEqual(argumenti(['--privatan', 'o/p=/x']).repozitoriji, [{ ime: 'o/p', put: '/x', privatan: true }]);
  assert.throws(() => argumenti(['--repo']), /nedostaje vrijednost/);
  assert.throws(() => argumenti(['--repo', 'bez']), /ime=putanja/);
  assert.throws(() => argumenti(['--nepoznato', '1']), /nepoznata zastavica/);
});

test('tablica ne ponavlja ime ukinutog alata iz naziva datoteka', () => {
  const md = tablica([{ repo: 'o/r', putanja: 'docs/plan/a.md', bajtova: 1, datum: '2026-01-01', podrucje: '1', privatan: false,
    sudbina: { vrsta: 'ostaje', zasto: 'test' }, koriste: { testovi: new Set(['plan-mergify.test.mjs']), kod: new Set(), dokumenti: new Set(), drugi: new Set() } }],
    [{ ime: 'o/r', put: '.', privatan: false, sha: 'abc' }]);
  assert.match(md, /plan-merg\*\.test\.mjs/);
  assert.doesNotMatch(md, /mergify/i);
});

test('javni ispis ne otkriva putanje privatnih repozitorija', () => {
  const koriste = { testovi: new Set(), kod: new Set(), dokumenti: new Set(), drugi: new Set(['o/tajni:docs/skriveno.md']) };
  assert.equal(opisKorisnika({ koriste }, new Set(['o/tajni'])), 'iz privatnih: 1');
  const d = (repo, putanja, privatan) => ({
    repo,
    putanja,
    privatan,
    bajtova: 2048,
    datum: '2026-12-31',
    podrucje: '3',
    sudbina: { vrsta: 'spojiti', zasto: 'x' },
    koriste,
  });
  const md = tablica(
    [d('o/javni', 'docs/plan/A.md', false), d('o/tajni', 'docs/plan/B.md', true)],
    [
      { ime: 'o/javni', sha: 'a'.repeat(40), privatan: false },
      { ime: 'o/tajni', sha: 'b'.repeat(40), privatan: true },
    ],
  );
  assert.match(md, /docs\/plan\/A\.md/);
  assert.doesNotMatch(md, /B\.md|skriveno|bbbbbbbbbb/);
});

test('popisi: čita praćene datoteke iz gita i nalazi tko ih koristi', (t) => {
  const put = mkdtempSync(join(tmpdir(), 'plan-popis-'));
  t.after(() => rmSync(put, { recursive: true, force: true }));
  const pisi = (ime, tekst) => {
    mkdirSync(dirname(join(put, ime)), { recursive: true });
    writeFileSync(join(put, ime), tekst);
  };
  const git = (...a) => execFileSync('git', ['-C', put, '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', ...a]);
  pisi('docs/plan/PLAN-LEKTA.md', '# Lekta\n');
  pisi('scripts/citaj.test.mjs', "read('PLAN-LEKTA.md');\n");
  git('init', '-q');
  git('add', 'docs', 'scripts');
  git('commit', '-q', '--no-gpg-sign', '-m', 'init');
  const [d, ...ostale] = popisi([{ ime: 'o/r', put, privatan: false }]);
  assert.equal(ostale.length, 0);
  assert.equal(d.putanja, 'docs/plan/PLAN-LEKTA.md');
  assert.deepEqual([...d.koriste.testovi], ['scripts/citaj.test.mjs']);
});
