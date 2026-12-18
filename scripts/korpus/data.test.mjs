// Checks of the committed corpus files (RAZ-1-KORPUS): every harvested work
// has an accepted licence and an attribution link, no student journal, every
// label is known, the sentences and the sample are what build.mjs makes from
// the sources, and the check file (the blind agent's test set) is well formed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { isStudentJournal, looksCroatian } from "./oai.mjs";
import { LABELS } from "./rules.mjs";
import { drawSample, sentencesOfInvented, sentencesOfWork } from "./corpus.mjs";
import { reconciledFromFiles } from "./uskladi.mjs";

const dir = new URL("../../docs/korpus/", import.meta.url);
const lines = (name) =>
  readFileSync(new URL(name, dir), "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));

const works = lines("izvori.jsonl");
const sentences = lines("recenice.jsonl");
const sample = lines("uzorak-500.jsonl");
const invented = JSON.parse(readFileSync(new URL("izmisljeno.json", dir), "utf8")).radovi;

test("every harvested work is CC BY or CC0, from Hrčak, with a link for attribution", () => {
  assert.ok(works.length > 0);
  const ids = new Set();
  for (const w of works) {
    assert.match(w.licence, /^(CC-BY(-[0-9.]+)?|CC0-1\.0)$/, w.id);
    assert.match(w.id, /^hrcak-[0-9]+$/);
    assert.equal(w.url, `https://hrcak.srce.hr/${w.id.slice(6)}`);
    assert.ok(w.journal && !isStudentJournal(w.journal), w.id);
    assert.ok(w.abstract.length > 0 && looksCroatian(w.abstract), w.id);
    assert.ok(!ids.has(w.id), `${w.id} twice`);
    ids.add(w.id);
  }
});

test("no work comes from a journal excluded by hand", () => {
  const list = JSON.parse(readFileSync(new URL("casopisi.json", dir), "utf8"));
  const excluded = new Set(list.iskljuceni.map((j) => j.name));
  assert.ok(excluded.has("Bioznalac"));
  for (const w of works) assert.ok(!excluded.has(w.journal), `${w.id} ${w.journal}`);
});

test("the sentence file is exactly what build.mjs makes from the sources", () => {
  const expected = [...works.flatMap(sentencesOfWork), ...invented.flatMap(sentencesOfInvented)];
  assert.deepEqual(sentences, expected);
  for (const s of sentences) assert.ok(LABELS.includes(s.oznaka), s.id);
});

test("the corpus holds 3 000 to 5 000 sentences, as RAZ-1 asks", () => {
  assert.ok(sentences.length >= 3000 && sentences.length <= 5000, `${sentences.length}`);
});

test("the sample is the fixed draw of 500 harvested sentences", () => {
  const harvested = sentences.filter((s) => s.izvor_oznake.startsWith("pravilo:"));
  assert.deepEqual(sample, drawSample(harvested, 500, 20261218));
  assert.equal(sample.length, 500);
  assert.ok(sample.every((s) => s.id.startsWith("hrcak-")));
});

test("the test set, once it exists, names who labelled it, blind, with known labels", () => {
  if (!existsSync(new URL("provjera-500.jsonl", dir))) return;
  const inSample = new Set(sample.map((s) => s.id));
  for (const c of lines("provjera-500.jsonl")) {
    assert.ok(inSample.has(c.id), c.id);
    assert.ok(LABELS.includes(c.oznaka), c.id);
    assert.ok(typeof c.tko === "string" && c.tko.length > 0, c.id);
    assert.equal(typeof c.slijepo, "boolean", c.id);
  }
});

test("the agent's pre-check covers the sample, says it is an agent's, and is not the test set", () => {
  const pre = lines("predprovjera-agent-500.jsonl");
  assert.deepEqual(pre.map((p) => p.id), sample.map((s) => s.id));
  for (const p of pre) {
    assert.ok(LABELS.includes(p.oznaka), p.id);
    assert.match(p.tko, /^agent/);
    assert.equal(p.slijepo, true);
  }
  // The test set is a new, independent labelling: not a copy of the
  // pre-check, against which the settings of RAZ-3 were chosen.
  const check = lines("provjera-500.jsonl");
  for (const c of check) assert.doesNotMatch(c.tko, /predprovjera/i, c.id);
  const preById = new Map(pre.map((p) => [p.id, p.oznaka]));
  assert.ok(check.some((c) => preById.get(c.id) !== c.oznaka), "provjera-500.jsonl copies the pre-check");
});

// Decision of 18. 12. 2026. (Daniel: „Da, agent ne ja, doslovno agent je
// pametniji od mene.”): the test set is labelled by an independent blind agent.
test("the test set is the blind agent's labelling of the whole sample, and the report says so", () => {
  const check = lines("provjera-500.jsonl");
  assert.deepEqual(check.map((c) => c.id), sample.map((s) => s.id));
  for (const c of check) {
    assert.equal(c.tko, "agent (Daniel 18. 12.)", c.id);
    assert.equal(c.slijepo, true, c.id);
  }
  const report = spawnSync(process.execPath, [fileURLToPath(new URL("agreement.mjs", import.meta.url))], { encoding: "utf8" });
  assert.match(report.stdout, /označio: agent \(Daniel 18\. 12\.\)/);
  assert.match(report.stdout, /prag mjeri slaganje s agentom, ne s čovjekom/);
});

// RAZ-ISPITNI-USKLADEN (orchestrator, 18. 12. 2026., option B): the test set is
// the label provjera-500 and a second blind agent agree on, or a third blind
// agent's verdict where they differ. The pre-check never votes.
test("the second agent labelled the whole sample blind and is not a copy of another labelling", () => {
  const second = lines("drugi-500.jsonl");
  assert.deepEqual(second.map((l) => l.id), sample.map((s) => s.id));
  for (const l of second) {
    assert.ok(LABELS.includes(l.oznaka), l.id);
    assert.match(l.tko, /^agent \(drugi/, l.id);
    assert.equal(l.slijepo, true, l.id);
  }
  for (const other of ["provjera-500.jsonl", "predprovjera-agent-500.jsonl"]) {
    const by = new Map(lines(other).map((l) => [l.id, l.oznaka]));
    assert.ok(second.some((l) => by.get(l.id) !== l.oznaka), `drugi-500.jsonl copies ${other}`);
  }
});

test("the third agent judged exactly the disputed sentences, blind, with known labels", () => {
  const second = new Map(lines("drugi-500.jsonl").map((p) => [p.id, p.oznaka]));
  const check = new Map(lines("provjera-500.jsonl").map((c) => [c.id, c.oznaka]));
  const disputed = sample.filter((s) => second.get(s.id) !== check.get(s.id)).map((s) => s.id);
  const verdicts = lines("presuda-500.jsonl");
  assert.deepEqual(verdicts.map((v) => v.id), disputed);
  for (const v of verdicts) {
    assert.ok(LABELS.includes(v.oznaka), v.id);
    assert.match(v.tko, /^agent \(treći/, v.id);
    assert.equal(v.slijepo, true, v.id);
  }
});

test("the reconciled test set is exactly what uskladi.mjs makes, and the report says so", () => {
  const test = lines("ispitni-500.jsonl");
  assert.deepEqual(test, reconciledFromFiles());
  assert.deepEqual(test.map((t) => t.id), sample.map((s) => s.id));
  const report = spawnSync(process.execPath, [fileURLToPath(new URL("agreement.mjs", import.meta.url))], { encoding: "utf8" });
  assert.match(report.stdout, /ispitni skup je usklađen \(ispitni-500\.jsonl\)/);
  assert.match(report.stdout, /slaganje dvaju slijepih agenata: kappa 0\.4/);
  for (const pair of ["provjera-500 – drugi-500", "drugi-500 – predprovjera-agent-500", "provjera-500 – predprovjera-agent-500", "ispitni-500 – provjera-500", "ispitni-500 – drugi-500"])
    assert.match(report.stdout, new RegExp(`${pair}: kappa \\d\\.\\d{3}`));
  assert.match(report.stdout, /presude trećeg agenta: \d+ uz provjera-500, \d+ uz drugi-500, \d+ uz nijednog/);
  assert.match(report.stdout, /ne strop: provjera-500 odstupa/);
});
