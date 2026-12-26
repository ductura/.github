import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { citajRegistar, detalj, otvoreni, spojeniZadaci } from './plan-zadaci.mjs';

const z = (id, dodatno = {}) => ({ id, tekst: `tekst ${id}`, odluka: 'UVESTI', cilj: '', paket: 'E2', stanje: 'NEMA', dokaz: '', naziv: id, napomena: '', kriticno: false, server: false, ...dodatno });

test('gotov je samo zadatak iz retka Task, dio ostaje otvoren', () => {
  const s = spojeniZadaci('feat: nešto (ED-POB-1)\n\nTask: ED-POB-2, R-15\nTask: ED-POB-3 (dio)\n');
  assert.deepEqual([...s.gotovo], ['ED-POB-2', 'R-15']);
  assert.deepEqual([...s.dio], ['ED-POB-3']);
});

test('otvoreni: bez gotovih, spojenih i postojećih; djelomični su prvi', () => {
  const r = [z('A-1'), z('A-2', { stanje: 'DIO' }), z('A-3', { stanje: 'IMA' }), z('A-4', { odluka: 'SPOJENO', cilj: 'A-1' }), z('A-5'), z('B-1', { paket: 'E3' })];
  const ids = otvoreni(r, spojeniZadaci('Task: A-5'), ['E2']).map((x) => x.id);
  assert.deepEqual(ids, ['A-2', 'A-1']);
});

test('detalj donosi i tekst zadataka spojenih u ovaj', () => {
  assert.match(detalj([z('A-1'), z('A-4', { odluka: 'SPOJENO', cilj: 'A-1' })], 'A-1'), /\+ A-4: tekst A-4/);
});

test('pravi registar se čita i ima otvorenih zadataka reprodukcije', () => {
  const r = citajRegistar(readFileSync(new URL('../docs/plan/reprodukcija-i-editor/registar.jsonl', import.meta.url), 'utf8'));
  assert.ok(otvoreni(r, spojeniZadaci(''), ['R1']).length > 0);
});
