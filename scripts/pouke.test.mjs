import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { AREAS, causeReport, ciFailures, main, parseArgs, reading, readLessons, testReport, verdicts, testNames } from "./pouke.mjs";

const comment = (pr, body) => ({ issue_url: `https://api.github.com/repos/o/r/issues/${pr}`, body });
const lesson = (over) => ({ podrucje: "web", dogodilo: "x", zastita: "y", automatska: false, datum: "2026-01-01", ...over });
const log = "2026-01-01T00:00:00.0000000Z  FAIL  src/a.test.ts > font-scale\n";

test("verdicts: cita uzrok i oznacava presudu bez njega", () => {
  const found = verdicts([
    comment(1, "Presuda: TRAŽI IZMJENE\nHead: abc\nUzrok: brza-provjera"),
    comment(2, "**Presuda:** TRAŽI IZMJENE\nUzrok:\nDrugi redak"),
    comment(3, "Presuda: ODOBRENO"),
    comment(4, "Sesija piše o „Presuda: TRAŽI” usred rečenice"),
  ]);
  assert.deepEqual(found, [{ pr: 1, uzrok: "brza-provjera" }, { pr: 2, uzrok: null }]);
});

test("verdicts: napomena u zagradi ne radi zaseban uzrok", () => {
  const body = "Presuda: TRAŽI IZMJENE\nUzrok: brza-provjera (provjereno samo dio)";
  assert.equal(verdicts([{ body, issue_url: "x/1" }])[0].uzrok, "brza-provjera");
});

test("causeReport: broji, navodi PR-ove i ponovljeno bez zastite", () => {
  const text = causeReport([{ pr: 1, uzrok: "a" }, { pr: 2, uzrok: "a" }, { pr: 3, uzrok: null }], []).join("\n");
  assert.match(text, /2× a \| #1 #2 \| PONOVLJENO BEZ ZAŠTITE/);
  assert.match(text, /bez retka „Uzrok:” \(1\): #3/);
});

test("testReport: samo testovi s vise grana, sa zastitom iz pouka", () => {
  const failures = [
    { name: "t font-scale", branch: "a", pr: 1 },
    { name: "t font-scale", branch: "b", pr: 2 },
    { name: "jednom", branch: "a", pr: 1 },
    { name: "jednom", branch: "a", pr: 1 },
  ];
  const text = testReport(failures, [lesson({ kljucevi: ["font-scale"], zastita: "cuvari" })]).join("\n");
  assert.match(text, /2× t font-scale \| #1 #2 \| zaštita: cuvari/);
  assert.doesNotMatch(text, /jednom/);
});

test("reading: bez automatskih, najvise 10, ukljucuje svi", () => {
  const lessons = [
    lesson({ dogodilo: "auto", automatska: true }),
    lesson({ dogodilo: "zajednicka", podrucje: "svi", datum: "2026-02-01" }),
    lesson({ dogodilo: "tudja", podrucje: "posluzitelj" }),
    ...Array.from({ length: 12 }, (_, i) => lesson({ dogodilo: `p${i}` })),
  ];
  const lines = reading(lessons, "web");
  assert.equal(lines.length, 10);
  assert.equal(lines[0], "- zajednicka → y");
  assert.doesNotMatch(lines.join(), /auto|tudja/);
  assert.throws(() => reading(lessons, "nema"), /nepoznato područje/);
});

test("svako područje iz uputa radi nad stvarnim NAUCENO.jsonl", async () => {
  const docs = ["UPUTE-SESIJAMA.md", "SKRIPTE-KATALOG.md"].map((f) => readFileSync(new URL(`../docs/plan/${f}`, import.meta.url), "utf8")).join("\n");
  const named = [...docs.matchAll(/pouke\.mjs --podrucje <?([a-z\\|…]+)/g)].flatMap((m) => m[1].split(/[\\|…]+/)).filter(Boolean);
  assert.ok(named.includes("editor") && named.includes("reprodukcija"), named.join(","));
  for (const area of new Set([...named, ...Object.keys(AREAS)])) assert.equal(await main(["--podrucje", area], { out: () => {} }), 0, area);
  for (const l of readLessons()) assert.ok(Object.hasOwn(AREAS, l.podrucje), l.podrucje);
});

test("NAUCENO.jsonl: svaki redak ima sva polja", () => {
  for (const l of readLessons()) {
    for (const key of ["podrucje", "dogodilo", "uzrok", "zastita", "datum"]) assert.ok(l[key], `${key}: ${l.dogodilo}`);
    assert.equal(typeof l.automatska, "boolean");
  }
});

const fakeApi = (path) => {
  if (path.includes("/issues/comments")) return JSON.stringify([comment(7, "Presuda: TRAŽI IZMJENE\nUzrok: a")]);
  if (path.includes("/actions/runs?")) {
    const run = (id, branch) => ({ id, name: "CI", head_branch: branch, pull_requests: [{ number: id }] });
    return JSON.stringify({ workflow_runs: [run(1, "a"), run(2, "b")] });
  }
  if (path.includes("/logs")) return log;
  return JSON.stringify({ jobs: [{ id: 5, name: "test", conclusion: "failure" }, { id: 6, name: "ci-ok", conclusion: "failure" }] });
};

test("main: spaja presude, CI i nestabilne poslove", async () => {
  let text = "";
  const code = await main(["--repo", "o/r"], { api: fakeApi, flaky: async () => ({ e2e: 2 }), out: (s) => (text += s), lessons: [] });
  assert.equal(code, 0);
  assert.match(text, /1× a \| #7/);
  assert.match(text, /2× src\/a\.test\.ts > font-scale \| #1 #2/);
  assert.match(text, /nestabilni poslovi na mainu: e2e 2×/);
});

test("main: sto se ne procita kaze i vraca 2", async () => {
  let text = "";
  const api = () => {
    throw new Error("403");
  };
  assert.equal(await main(["--repo", "o/r"], { api, flaky: async () => null, out: (s) => (text += s), lessons: [] }), 2);
  assert.match(text, /NIJE PROČITAN/);
});

test("ciFailures: nakon roka broji neprocitane runove", async () => {
  const res = await ciFailures("o/r", "2026-01-01T00:00:00Z", fakeApi, 0, () => 1);
  assert.deepEqual([res.unread, res.failures.length], [2, 0]);
});

test("parseArgs: zadani repozitoriji i pogreske", () => {
  assert.equal(parseArgs([]).repos.length, 2);
  assert.throws(() => parseArgs(["--dana", "0"]), /--dana/);
  assert.throws(() => parseArgs(["--repo"]), /traži vrijednost/);
});

test("testNames čita GitHub anotacije kad zapis nema prepoznatljiv oblik", () => {
  const line = "packages/app test: ::error file=a.test.ts,title=a.test.ts > guard > rejects a%2C b,line=1,column=2::boom";
  assert.deepEqual(testNames(`${line}\n${line}\n`), ["a.test.ts > guard > rejects a, b"]);
});
