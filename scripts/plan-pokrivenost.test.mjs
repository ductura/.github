import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { idevi, pokrivenost } from './plan-pokrivenost.mjs';

const SKRIPTA = fileURLToPath(new URL('./plan-pokrivenost.mjs', import.meta.url));

const STARI = `# Stari plan

| ID | Zadatak |
|---|---|
| ED-01 | prvi |
| GR-49 | drugi |

Vidi A01 do A03.

## Otvorena pitanja

- Tko održava uzorke nakon pilota?
`;
const NOVI = 'ED-01, GR-49 do GR-50, A01–A03.\n\n- Tko održava uzorke nakon pilota?\n';

function stablo(t, novi, dodatno = {}) {
  const root = mkdtempSync(join(tmpdir(), 'pokrivenost-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [ime, tekst] of Object.entries({ 'STARI.md': STARI, 'podrucja/editor.md': novi, ...dodatno })) {
    const put = join(root, 'docs', 'plan', ime);
    mkdirSync(dirname(put), { recursive: true });
    writeFileSync(put, tekst);
  }
  return root;
}

const pokreni = (root) => spawnSync(process.execPath, [SKRIPTA, '--root', root, '--detalji'], { encoding: 'utf8' });

test('rasponi se proširuju, a nazivi normi nisu ID-evi', () => {
  assert.deepEqual([...idevi('A01 do A03')].sort(), ['A01', 'A02', 'A03']);
  assert.deepEqual([...idevi('P12–15')].sort(), ['P12', 'P13', 'P14', 'P15']);
  assert.deepEqual([...idevi('FAK-SRV-08..FAK-SRV-10')].sort(), ['FAK-SRV-08', 'FAK-SRV-09', 'FAK-SRV-10']);
  assert.deepEqual([...idevi('M1-M3')].sort(), ['M1', 'M2', 'M3']);
  assert.deepEqual([...idevi('UTF-8, SHA-256, WCAG-21, 2026-12-31, faze 1–3')], []);
});

test('sve preneseno daje izlaz 0', (t) => {
  const r = pokreni(stablo(t, NOVI));
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /Pokriveno 1 od 1/);
});

for (const [sto, novi, ocekivano] of [
  ['jedan ID', NOVI.replace('ED-01, ', ''), /nedostaje: ED-01\n/],
  ['kraj raspona', NOVI.replace('A01–A03', 'A01–A02'), /nedostaje: A03\n/],
  ['otvoreno pitanje bez ID-a', NOVI.replace(/- Tko.*\n/, ''), /retci: 12\n/],
]) {
  test(`pada kad nedostaje ${sto}`, (t) => {
    const r = pokreni(stablo(t, novi));
    assert.equal(r.status, 1, r.stdout + r.stderr);
    assert.match(r.stdout, ocekivano);
  });
}

test('dokument bez ID-a je nepokriven i kad ništa ne nedostaje', (t) => {
  const r = pokreni(stablo(t, NOVI, { 'BEZ-ID.md': '# Bilješka\n\nSamo opis.\n' }));
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /nepokriven: nema nijednog ID-a/);
  assert.match(r.stdout, /Pokriveno 1 od 2/);
});

test('pravilo i rok bez ID-a moraju biti preneseni, uz navedeno mjesto', (t) => {
  const stari = 'ED-01\n\nRad se nikad ne briše bez potvrde.\nPredaja traje do 2027-01-15 u ponoć.\n';
  const root = stablo(t, NOVI, { 'PRAVILA.md': stari });
  const dokument = () => pokrivenost(root).find((d) => d.ime === 'PRAVILA.md');
  assert.deepEqual(dokument().rucno, [3, 4]);
  assert.equal(dokument().pokriven, false);
  writeFileSync(join(root, 'docs', 'plan', 'ODLUKE.md'), stari);
  assert.equal(dokument().pokriven, true);
  assert.deepEqual(dokument().nadjeno.map(([, m]) => m), ['ODLUKE.md:1', 'ODLUKE.md:3', 'ODLUKE.md:4']);
});

test('registar JSONL broji samo polje id, a zadržani dokument pokriva', (t) => {
  const registar = `${JSON.stringify({ id: 'R-51', dokaz: 'web/X-99.ts' })}\n`;
  const root = stablo(t, NOVI, { 'r/registar.jsonl': registar });
  assert.deepEqual(pokrivenost(root).find((d) => d.ime === 'r/registar.jsonl').nedostaje, ['R-51']);
  writeFileSync(join(root, 'docs', 'plan', 'PLAN-MIGRACIJE.md'), 'R-51\n');
  assert.deepEqual(pokrivenost(root).flatMap((d) => d.nedostaje), []);
});

test('kartica reprodukcije i editora pokriva stavku i nije stari dokument', (t) => {
  const root = stablo(t, NOVI.replace('ED-01, ', ''), { 'reprodukcija-i-editor/RED.md': '### ED-01 · prvi\n' });
  const dokumenti = pokrivenost(root);
  assert.deepEqual(dokumenti.map((d) => d.ime), ['STARI.md']);
  assert.deepEqual(dokumenti[0].nedostaje, []);
});

test('popis zadataka prijave i ISVU-a pokriva izvornu oznaku i nije stari dokument', (t) => {
  const stavka = `${JSON.stringify({ id: 'AAI-1', izvorno: '[ED-01] Prva stavka' })}\n`;
  const root = stablo(t, NOVI.replace('ED-01, ', ''), {
    'prijava-isvu/stavke.jsonl': stavka,
    'PLAN-PRIJAVA-ISVU.md': '| AAI-1 | prva |\n| IDN-2 | samo ovdje |\n',
  });
  const dokumenti = pokrivenost(root);
  assert.deepEqual(dokumenti.map((d) => d.ime), ['PLAN-PRIJAVA-ISVU.md', 'STARI.md']);
  assert.deepEqual(dokumenti[0].nedostaje, ['IDN-2']);
  assert.deepEqual(dokumenti[1].nedostaje, []);
});
