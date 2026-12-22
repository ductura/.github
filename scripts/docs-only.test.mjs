// docs-only.mjs: which pull requests may skip the fixture jobs of self-test.yml.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { docsOnly } from "./docs-only.mjs";

const cases = [
  [["docs/plan/a.md"], true],
  [["docs/plan/a.md", "docs/plan/b/c.json"], true],
  [[], false],
  [["docs/plan/a.md", ".github/workflows/self-test.yml"], false],
  [["README.md"], false],
  [[".github/pull_request_template.md"], false],
  [["fixtures/tests-table/template.json"], false],
  [["scripts/tests-table.mjs"], false],
  [["docsx/a.md"], false],
  [["docs"], false],
  [["docs/../scripts/a.mjs"], false],
  [["x/docs/a.md"], false],
];
for (const [files, want] of cases) {
  test(`docs-only ${JSON.stringify(files)} → ${want}`, () => {
    assert.equal(docsOnly(files), want);
  });
}

test("docs-only CLI prints the output line and fails closed on empty input", () => {
  const run = (input) =>
    spawnSync(process.execPath, [fileURLToPath(new URL("docs-only.mjs", import.meta.url))], { input, encoding: "utf8" });
  assert.equal(run("docs/plan/a.md\r\ndocs/b.md\n").stdout, "fixtures=false\n");
  assert.equal(run("docs/plan/a.md\nscripts/x.mjs\n").stdout, "fixtures=true\n");
  assert.equal(run("").stdout, "fixtures=true\n");
});

// The command of the changes job itself, over a real rename: moving a fixture
// into docs/ must list the old path too, so the fixture jobs run.
test("the changes job lists the old path of a file moved into docs/", (t) => {
  const workflow = parse(readFileSync(new URL("../.github/workflows/self-test.yml", import.meta.url), "utf8"));
  const step = workflow.jobs.changes.steps.find((s) => s.id === "files");
  const command = step.run.match(/^git (diff .+) > "\$RUNNER_TEMP\/files\.txt"$/m);
  assert.ok(command, "the changes job lists the files with git diff");
  const dir = mkdtempSync(join(tmpdir(), "docs-only-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const git = (...args) => {
    const r = spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "commit.gpgsign=false", "-c", "diff.renames=true", ...args], { cwd: dir, encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  git("init", "-q");
  mkdirSync(join(dir, "fixtures"));
  mkdirSync(join(dir, "docs"));
  writeFileSync(join(dir, "fixtures/template.json"), '{ "a": 1 }\n');
  git("add", "fixtures/template.json");
  git("commit", "-qm", "base");
  renameSync(join(dir, "fixtures/template.json"), join(dir, "docs/template.json"));
  git("add", "--all");
  git("commit", "-qm", "move");
  const files = git(...command[1].split(" ")).split("\n").filter(Boolean);
  assert.deepEqual(files, ["docs/template.json", "fixtures/template.json"]);
  assert.equal(docsOnly(files), false);
});
