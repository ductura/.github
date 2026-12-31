import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { parseArgs, plan, rehearse } from "./vlak-lokalno.mjs";

Object.assign(process.env, { GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@example.test", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@example.test" });

test("arguments: defaults, and main is never the target branch", () => {
  const opts = parseArgs(["--pr", "3", "--mapa", "x"], new Date("2026-12-31T10:00:00Z"));
  assert.deepEqual([opts.pr, opts.od, opts.grana, opts.checks], [[3], "2026-12-17", "proba/vlak-202612311000", true]);
  assert.throws(() => parseArgs(["--pr", "3", "--mapa", "x", "--grana", "main"]), /main/);
  assert.throws(() => parseArgs(["--pr", "3,3", "--mapa", "x"]), /dvaput/);
  assert.throws(() => parseArgs(["--mapa", "x"]), /--pr/);
});

test("changed tests run from their own folder; unknown ones are reported", () => {
  const { jobs, missing } = plan(
    ["src/lib/a.test.ts", "packages/app/src/b.test.tsx", "packages/app/e2e/c.spec.ts", "scripts/d.test.mjs", "src/lib/e.ts"],
    { typecheck: "tsc", "tekst:lint": "x" },
  );
  assert.deepEqual(jobs.map((j) => [j.name, j.cwd, j.args.at(-1)]), [
    ["tipovi", "", "typecheck"],
    ["tekst:lint", "", "tekst:lint"],
    ["testovi packages/app", "packages/app", "src/b.test.tsx"],
    ["testovi src/lib", "src/lib", "a.test.ts"],
    ["testovi node", "", "scripts/d.test.mjs"],
  ]);
  assert.equal(missing.length, 2);
  assert.match(missing.join(), /mrtvi-kod.*c\.spec\.ts/);
});

function world(t) {
  const root = mkdtempSync(join(tmpdir(), "vlak-lokalno-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const origin = join(root, "origin");
  const git = (dir, ...args) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8" }).trim();
  execFileSync("git", ["init", "-q", "-b", "main", origin]);
  const commit = (path, text) => {
    mkdirSync(dirname(join(origin, path)), { recursive: true });
    writeFileSync(join(origin, path), text);
    git(origin, "add", path);
    git(origin, "commit", "-q", "-m", path);
    return git(origin, "rev-parse", "HEAD");
  };
  commit("package.json", JSON.stringify({ scripts: { typecheck: "x", "tekst:lint": "x", "mrtvi-kod": "x" } }));
  const main = commit("shared.txt", "base\n");
  const branch = (name, path, text) => {
    git(origin, "checkout", "-q", "-b", name, main);
    const head = commit(path, text);
    git(origin, "checkout", "-q", "main");
    return head;
  };
  const heads = { 1: branch("a", "shared.txt", "one\n"), 2: branch("b", "shared.txt", "two\n"), 3: branch("c", "src/lib/c.test.ts", "c\n"), 4: branch("d", "d.txt", "d\n") };
  const mapa = join(root, "clone");
  execFileSync("git", ["clone", "-q", "--depth", "1", `file://${origin}`, mapa]);
  const api = async (path) => {
    if (path.endsWith("/commits/main")) return { sha: main };
    if (path.includes("check-runs"))
      return { check_runs: ["changes", "ci-ok"].map((name, id) => ({ id, name, status: "completed", conclusion: "success" })) };
    if (path.includes("review_threads")) return [];
    const n = Number(/(?:pulls|issues)\/(\d+)/.exec(path)[1]);
    if (path.includes("comments")) return n === 4 ? [] : [{ author_association: "OWNER", body: `PRESUDA: ODOBRENO\n${heads[n]}` }];
    return { state: "open", title: `PR ${n}`, body: "Risk: low", base: { ref: "main", repo: { full_name: "a/b" } }, head: { sha: heads[n], repo: { full_name: "a/b" } } };
  };
  return { mapa, api, main, heads, git };
}

test("merges approved members, skips the conflict and the unapproved, and describes the result", async (t) => {
  const { mapa, api, main, heads, git } = world(t);
  const lines = [];
  const job = async (j) => (j.name === "mrtvi-kod" ? { ok: false, out: "unused export x" } : { ok: true, out: "" });
  const opts = parseArgs(["--repo", "a/b", "--pr", "1,2,3,4", "--mapa", mapa, "--grana", "proba", "--od", "2000-01-01"]);
  const done = await rehearse(opts, { api, job, log: (l) => lines.push(l) });

  assert.deepEqual(done.taken.map((m) => m.number), [1, 3]);
  assert.match(lines.join("\n"), /#2 NE ULAZI: sukob: shared\.txt/);
  assert.match(lines.join("\n"), /#4 NE ULAZI: nema ODOBRENO/);
  assert.match(lines.join("\n"), /mrtvi-kod: PADA/);
  assert.equal(git(mapa, "rev-parse", "proba"), done.tip);
  git(mapa, "merge-base", "--is-ancestor", heads[3], "proba");
  assert.equal(git(mapa, "rev-parse", "origin/main"), main);
  const body = readFileSync(done.body, "utf8");
  assert.match(body, new RegExp(`- #1 ${heads[1]} PR 1`));
  assert.match(body, /testovi src\/lib: prolazi/);
  assert.match(body, /mrtvi-kod: PADA/);
  rmSync(dirname(done.body), { recursive: true, force: true });
});

test("a dirty clone is left alone", async (t) => {
  const { mapa, api } = world(t);
  writeFileSync(join(mapa, "novo.txt"), "x");
  await assert.rejects(rehearse(parseArgs(["--pr", "1", "--mapa", mapa]), { api }), /nespremljene/);
});
