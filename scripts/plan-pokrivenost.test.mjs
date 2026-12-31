import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { idevi, kljuc, pokrivenost, povijestIdeva } from './plan-pokrivenost.mjs';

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
const NOVI = 'ED-01, GR-49, GR-50, A01, A02, A03.\n\n- Tko održava uzorke nakon pilota?\n';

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
  ['kraj raspona', NOVI.replace(', A03.', '.'), /nedostaje: A03\n/],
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

// Stari i novi dokument u istom stablu; vraća redak rezultata za STARI.md.
const usporedi = (t, stari, novi, dodatno = {}, povijest = {}) => {
  const root = stablo(t, novi, { 'STARI.md': stari, ...dodatno });
  return pokrivenost(root, [], povijest).find((d) => d.ime === 'STARI.md');
};

test('kratica je puni ID, a vodeća nula se zanemaruje', (t) => {
  assert.equal(kljuc('POB-38'), kljuc('ED-POB-38'));
  assert.equal(kljuc('NOV-07'), kljuc('ED-NOV-7'));
  assert.deepEqual(usporedi(t, 'POB-38, NOV-07, GR-05.', 'ED-POB-38, ED-NOV-7, GR-5.\n').nedostaje, []);
});

test('rasponi i popisi razvijaju se u starom dokumentu', (t) => {
  assert.deepEqual([...idevi('POB-76 do 78')], ['POB-76', 'POB-77', 'POB-78']);
  assert.deepEqual([...idevi('POB-65, 66 i 74')].sort(), ['POB-65', 'POB-66', 'POB-74']);
  assert.deepEqual([...idevi('POB-65, 30.12.2026. i 40 %')], ['POB-65']);
  assert.deepEqual(usporedi(t, 'POB-65, 66 i 74.', 'ED-POB-65.\n').nedostaje, ['POB-66', 'POB-74']);
});

test('goli raspon u novom planu nije prijenos', (t) => {
  assert.deepEqual(usporedi(t, 'GR-1, GR-2, GR-3.', 'GR-1 do GR-3.\n').nedostaje, ['GR-2']);
});

test('-SRV traži posao na poslužitelju u registru', (t) => {
  const registar = (zapisi) => ({ 'reprodukcija-i-editor/RED.jsonl': zapisi.map((z) => JSON.stringify(z)).join('\n') });
  const stari = 'ED-POB-1-SRV, ED-POB-2-SRV, ED-POB-3-SRV, ED-POB-4-SRV.';
  const rezultat = usporedi(t, stari, 'ED-POB-4-SRV samo u tekstu.\n', registar([
    { id: 'ED-POB-1', server: true },
    { id: 'ED-POB-2', mape: ['srv/api'] },
    { id: 'ED-POB-3-SRV' },
    { id: 'ED-POB-4', server: false, mape: ['web/src'] },
  ]));
  assert.deepEqual(rezultat.manjakSrv, ['ED-POB-4-SRV']);
  assert.deepEqual(rezultat.nedostaje, []);
  assert.equal(rezultat.pokriven, false);
});

test('ID iz povijesti commitova je gotov, osim uz „(dio)” i tuđeg -SRV dijela', (t) => {
  const repo = mkdtempSync(join(tmpdir(), 'povijest-'));
  t.after(() => rmSync(repo, { recursive: true, force: true }));
  const git = (...a) => spawnSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a]);
  git('init', '-q');
  git('commit', '-q', '--allow-empty', '-m', 'feat: x (ED-POB-1)\n\nTask: ED-POB-2-SRV (dio)');
  git('commit', '-q', '--allow-empty', '-m', 'feat: y\n\nTask: ED-POB-3');
  assert.deepEqual([...povijestIdeva(repo).keys()].sort(), ['ED-POB-1', 'ED-POB-3']);
  const stari = 'POB-1, POB-2-SRV, POB-3, POB-3-SRV.';
  const rezultat = usporedi(t, stari, 'Ništa.\n', {}, { srv: repo });
  assert.deepEqual(rezultat.gotovo.map(([id]) => id), ['POB-1', 'POB-3-SRV']);
  assert.match(rezultat.gotovo[0][1], /^[0-9a-f]{7,}$/);
  assert.deepEqual(rezultat.nedostaje, ['POB-3']);
  assert.deepEqual(rezultat.manjakSrv, ['POB-2-SRV']);
});

test('oznake faza, izvora, verzija i dokumenata broje se odvojeno', (t) => {
  const rezultat = usporedi(t, 'FAZA-2, MASTER-PLAN-2, WEB-V22, NIS2, CC-BY-SA-3, GR-1.', 'GR-1.\n');
  assert.deepEqual(rezultat.oznake, ['FAZA-2', 'MASTER-PLAN-2', 'WEB-V22']);
  assert.equal(rezultat.ideva, 1);
  const root = stablo(t, 'GR-1.\n', { 'editor-istrazivanje/F.md': '| GR-1 | A-5 |', 'STARI.md': 'A-5.' });
  const d = pokrivenost(root);
  assert.deepEqual(d.find((x) => x.ime === 'editor-istrazivanje/F.md').oznake, ['A-5']);
  assert.deepEqual(d.find((x) => x.ime === 'STARI.md').nedostaje, ['A-5']);
});

test('goli ID kartice koja postoji samo kao „-SRV” znači taj posao', (t) => {
  const registar = { 'reprodukcija-i-editor/RED.jsonl': '{"id":"ED-POB-5-SRV"}' };
  assert.deepEqual(usporedi(t, '| POB-5-SRV test |\n\nPaket: POB-5.', 'Ništa.\n', registar).nedostaje, []);
  assert.deepEqual(usporedi(t, '| POB-5 zaslon |\n| POB-5-SRV test |', 'Ništa.\n', registar).nedostaje, ['POB-5']);
});

test('odluka vlasnika nije oznaka izvora i bez prijenosa ruši pokrivenost', (t) => {
  const dokument = { 'editor-istrazivanje/F.md': '| GR-1 | D-14, D-27, D-28 |\n\nBez CSL-a (D-255).' };
  const d = pokrivenost(stablo(t, 'GR-1.\n', dokument)).find((x) => x.ime === 'editor-istrazivanje/F.md');
  assert.deepEqual(d.oznake, ['D-14', 'D-27']);
  assert.deepEqual(d.odluke, ['D-28', 'D-255']);
  assert.deepEqual(d.nedostaje, []);
  assert.equal(d.ideva, 1);
  assert.equal(d.pokriven, false);
  const preneseno = pokrivenost(stablo(t, 'GR-1, D-28, D-255.\n', dokument));
  assert.equal(preneseno.find((x) => x.ime === 'editor-istrazivanje/F.md').pokriven, true);
  assert.deepEqual(usporedi(t, 'GR-1, D-14.', 'GR-1.\n').odluke, ['D-14']);
});

test('Linear brojevi i oznake ekrana nisu zadaci, a V0n i X0n jesu', (t) => {
  const rezultat = usporedi(t, 'DAN-856, S035, S156, V01a, V08, X02, S14, GR-1.', 'GR-1.\n');
  assert.deepEqual(rezultat.oznake, ['DAN-856', 'S035', 'S156']);
  assert.deepEqual(rezultat.nedostaje, ['S14', 'V01a', 'V08', 'X02']);
});

test('datum iza oznake ne stvara lažni ID iz popisa', () => {
  assert.deepEqual([...idevi('D-316, 26. 11. 2026.; D-300, 2. prosinca.')], ['D-316', 'D-300']);
  assert.deepEqual([...idevi('POB-65, 66 i 74.')].sort(), ['POB-65', 'POB-66', 'POB-74']);
});
