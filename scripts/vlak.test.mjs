import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { assemble, contained, isTrainBranch, membersOf, openTrain, proven, parseArgs, refusal, trainBody } from "./vlak.mjs";

const HEAD = "a".repeat(40);
const verdict = (word, head = HEAD) => [{ author_association: "MEMBER", body: `PRESUDA: ${word}\n${head}` }];
const member = ({ body = "Risk: low", ...extra } = {}) => ({
  pr: {
    state: "open",
    body,
    base: { ref: "main", repo: { full_name: "a/b" } },
    head: { sha: HEAD, repo: { full_name: "a/b" } },
  },
  checks: [
    { id: 1, name: "changes", status: "completed", conclusion: "success" },
    { id: 2, name: "ci-ok", status: "completed", conclusion: "failure" },
  ],
  comments: [],
  threads: [],
  ...extra,
});

test("a reviewed draft may board although its ci-ok is red", () => {
  assert.equal(refusal(member()), "");
  assert.equal(refusal(member({ body: "Risk: critical", comments: verdict("ODOBRENO") })), "");
});

test("a critical change needs the approval of exactly this head", () => {
  assert.match(refusal(member({ body: "Risk: critical" })), /critical bez/);
  assert.match(refusal(member({ body: "" })), /critical bez/);
  assert.match(refusal(member({ body: "Risk: critical", comments: verdict("ODOBRENO", "b".repeat(40)) })), /critical bez/);
  assert.equal(refusal(member({ comments: verdict("TRAŽI IZMJENE") })), "TRAŽI IZMJENE");
});

test("a red or missing quick check, an open thread and a foreign branch stay out", () => {
  const checks = member().checks;
  assert.match(refusal(member({ checks: [...checks, { id: 3, name: "app (1/16)", status: "completed", conclusion: "failure" }] })), /app \(1\/16\)/);
  assert.match(refusal(member({ checks: checks.slice(1) })), /brza provjera/);
  assert.equal(refusal(member({ threads: [{ resolved: false }] })), "otvorene niti");
  assert.match(refusal(member({ threads: null })), /niti se ne mogu/);
  const foreign = member();
  foreign.pr.head.repo = { full_name: "x/b" };
  assert.match(refusal(foreign), /nije iz ovog/);
});

test("the last run of a job counts", () => {
  const checks = [
    { id: 1, name: "changes", status: "completed", conclusion: "failure" },
    { id: 9, name: "changes", status: "completed", conclusion: "success" },
    { id: 10, name: "ci-ok", status: "completed", conclusion: "failure" },
  ];
  assert.equal(refusal(member({ checks })), "");
});

test("a quick check that still runs keeps the member out", () => {
  const checks = member().checks;
  const lint = (id, status, conclusion = null) => ({ id, name: "ui (checks)", status, conclusion });
  for (const bad of [
    [],
    checks.slice(0, 1),
    [...checks, lint(3, "in_progress")],
    [...checks, lint(3, "completed", "failure"), lint(4, "queued")],
    [...checks, { id: 5, name: "ci-ok", status: "queued", conclusion: null }],
  ]) assert.match(refusal(member({ checks: bad })), /još teče/);
  assert.equal(refusal(member({ checks: [...checks, lint(3, "completed", "success")] })), "");
});

test("the body keeps the members and their heads", () => {
  const body = trainBody([{ number: 5, head: HEAD, title: "x" }], "critical");
  assert.deepEqual(membersOf(body), [{ number: 5, head: HEAD }]);
  assert.match(body, /^Risk: critical$/m);
});

test("the train is opened ready, in one call, so CI starts only once", async () => {
  const calls = [];
  const send = async (...call) => (calls.push(call), { number: 7 });
  const members = [{ number: 5, head: HEAD, title: "x" }, { number: 6, head: HEAD, title: "y" }];
  assert.deepEqual(await openTrain(send, "a/b", "vlak/1", members, "standard"), { number: 7 });
  assert.deepEqual(calls, [["POST", "repos/a/b/pulls", { title: "chore: train #5 #6", head: "vlak/1", base: "main", body: trainBody(members, "standard"), draft: false }]]);
});

test("arguments: two to eight members, each once", () => {
  const args = (pr, what = "sastavi") => [what, "--repo", "a/b", "--pr", pr, "--mapa", "x"];
  assert.deepEqual(parseArgs(args("1,2")).pr, [1, 2]);
  for (const bad of ["1", "1,1", "1,x", "1,2,3,4,5,6,7,8,9"]) assert.throws(() => parseArgs(args(bad)));
  assert.throws(() => parseArgs(args("1,2", "zatvori")));
});

test("a conflicting member is left out and the rest is proven to be in the train", async () => {
  const dir = mkdtempSync(join(tmpdir(), "vlak-"));
  const sync = (...a) => execFileSync("git", ["-C", dir, "-c", "user.name=t", "-c", "user.email=t@example.com", ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const git = async (...a) => {
    try {
      return sync(...a);
    } catch (e) {
      throw Object.assign(e, { code: e.status });
    }
  };
  try {
    sync("init", "-q", "-b", "main");
    const commit = (name, text) => {
      writeFileSync(join(dir, name), text);
      sync("add", name);
      sync("commit", "-q", "-m", name);
      return sync("rev-parse", "HEAD");
    };
    const base = commit("a.txt", "1\n");
    const branch = (n, name, text) => {
      sync("checkout", "-q", "-B", `b${n}`, base);
      return { number: n, head: commit(name, text), title: name };
    };
    const members = [branch(1, "a.txt", "2\n"), branch(2, "a.txt", "3\n"), branch(3, "c.txt", "c\n")];
    const { tip, taken, conflicted } = await assemble(git, base, members);
    assert.deepEqual(taken.map((m) => m.number), [1, 3]);
    assert.deepEqual(conflicted.map((m) => m.number), [2]);
    // Squash: isto stablo, ali bez predaka iz članova.
    const squash = sync("commit-tree", `${tip}^{tree}`, "-p", base, "-m", "train");
    assert.equal(await contained(git, squash, members[0].head), true);
    assert.equal(await contained(git, squash, members[2].head), true);
    assert.equal(await contained(git, squash, members[1].head), false);
    assert.equal(await contained(git, base, members[2].head), false);
    // Ručno riješen sukob: dokaz je predak vlaka uz isto stablo u mainu.
    const resolved = sync("commit-tree", `${tip}^{tree}`, "-p", tip, "-p", members[1].head, "-m", "resolved");
    assert.equal(await proven(git, squash, resolved, members[1].head), true);
    assert.equal(await proven(git, squash, tip, members[1].head), false);
    assert.equal(await proven(git, base, resolved, members[1].head), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("grana vlaka", () => {
  assert.ok(isTrainBranch("vlak/1") && isTrainBranch("claude/vlak-3"));
  assert.ok(!isTrainBranch("claude/vlakno"));
});

test("članovi se čitaju iz popisa bez naslova i iz tablice", () => {
  const [a, b] = ["a".repeat(40), "b".repeat(40)];
  assert.deepEqual(membersOf(`- #5 ${a}\n- #6 ${b}\n`), [{ number: 5, head: a }, { number: 6, head: b }]);
  assert.deepEqual(membersOf(`| PR | glava |\n| --- | --- |\n| #7 | ${a} | naslov |\n| #8 | ${b} |`), [{ number: 7, head: a }, { number: 8, head: b }]);
  assert.deepEqual(membersOf("bez popisa"), []);
});
