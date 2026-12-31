import assert from "node:assert/strict";
import { test } from "node:test";
import { MAX_LINES, collect, parseArgs, parseFailures, redact, render } from "./ci-uzrok.mjs";

const stamp = (lines) => lines.map((l) => `2030-01-01T00:00:00.0000000Z ${l}`).join("\n");

const NODE_LOG = stamp([
  "##[error]noise printed by a passing test",
  "✖ adds numbers (1.2ms)",
  "✖ failing tests:",
  "",
  "test at scripts/sum.test.mjs:3:1",
  "✖ adds numbers (1.2ms)",
  "  AssertionError [ERR_ASSERTION]: 1 + 1",
  "  ",
  "      at TestContext.<anonymous> (file:///home/runner/work/repo/repo/scripts/sum.test.mjs:9:10)",
  "      at Test.run (node:internal/test_runner/test:1:1) {",
  "    code: 'ERR_ASSERTION'",
  "  }",
  "##[error]Process completed with exit code 1.",
]);

test("node:test: name, assertion line and message", () => {
  const { tool, failures } = parseFailures(NODE_LOG);
  assert.equal(tool, "node:test");
  assert.deepEqual(failures, [{ name: "adds numbers", at: "scripts/sum.test.mjs:9", error: "AssertionError [ERR_ASSERTION]: 1 + 1" }]);
});

test("vitest and unittest headers", () => {
  const vitest = parseFailures(stamp([" FAIL  test/a.test.ts > login > rejects", "AssertionError: expected 200 to be 401", " ❯ test/a.test.ts:12:5"]));
  assert.equal(vitest.tool, "vitest");
  assert.equal(vitest.failures[0].at, "test/a.test.ts:12");
  const py = parseFailures(stamp(["FAIL: test_x (mod.T.test_x)", "-----", "Traceback (most recent call last):", '  File "tools/test_mod.py", line 4, in test_x', "AssertionError: 1 != 2"]));
  assert.equal(py.tool, "unittest");
  assert.equal(py.failures[0].at, "tools/test_mod.py:4");
  assert.match(py.failures[0].error, /1 != 2/);
});

test("unknown tool: says so and shows the tail", () => {
  const out = render("t", [{ name: "lint", step: "Lint", log: stamp(["a", "b.yml:3: bad key", "##[error]Process completed with exit code 1."]) }]);
  assert.match(out[1], /test nije prepoznat/);
  assert.ok(out.some((l) => l.includes("b.yml:3: bad key")));
});

test("never more than MAX_LINES", () => {
  const jobs = Array.from({ length: 12 }, (_, i) => ({ name: `job ${i}`, step: "s", log: NODE_LOG }));
  assert.ok(render("t", jobs).length <= MAX_LINES);
});

test("redacts addresses and secret-like values", () => {
  const out = redact("see https://x.example/a app-abc.vercel.app/p ghp_abcdefghijklmnopqrst API_TOKEN=abc123");
  assert.doesNotMatch(out, /example|vercel|ghp_|abc123/);
});

test("pr: skips ci-ok and reports an unreadable log", () => {
  const api = (path) => {
    if (path.endsWith("/pulls/7")) return JSON.stringify({ head: { sha: "a".repeat(40) } });
    if (path.includes("check-runs")) {
      return JSON.stringify({ check_runs: ["unit", "ci-ok"].map((name, id) => ({ id, name, status: "completed", conclusion: "failure", app: { slug: "github-actions" } })) });
    }
    if (path.endsWith("/logs")) throw Object.assign(new Error("x"), { stderr: "gh: HTTP 410: logs expired" });
    return JSON.stringify({ id: 0, name: "unit", steps: [{ name: "Tests", conclusion: "failure" }] });
  };
  const { title, jobs } = collect({ repo: "o/r", pr: "7" }, api);
  assert.equal(title, "PR #7 @ aaaaaaa");
  assert.deepEqual(jobs, [{ name: "unit", step: "Tests", log: null, reason: "HTTP 410: logs expired" }]);
});

test("args: exactly one numeric target", () => {
  assert.equal(parseArgs(["--run", "5"]).run, "5");
  assert.throws(() => parseArgs([]));
  assert.throws(() => parseArgs(["--run", "5", "--pr", "1"]));
  assert.throws(() => parseArgs(["--run", "x"]));
});
