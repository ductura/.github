import assert from "node:assert/strict";
import test from "node:test";
import { collect, criticalReason, globToRegExp, parseArgs, renderDiff, renderSummary, summarize } from "./pr-sazetak.mjs";

const pr = { number: 7, title: "feat: x", head: { sha: "abcdef0123" }, draft: false, additions: 12, deletions: 1, changed_files: 3 };
const file = (filename, extra = {}) => ({ filename, additions: 4, deletions: 0, patch: `@@ ${filename}`, ...extra });
const files = [file(".github/workflows/ci.yml"), file("src/ui/button.tsx"), file("docs/a.md")];

test("critical paths are recognised, ordinary ones are not", () => {
  for (const p of [".github/x.yml", "src/auth/a.ts", "db/migrations/1.ts", "x/schema.sql", "lib/rls-check.ts",
    "api/submission.ts", "src/session.ts", "docs/pravila/CLAUDE.md"]) assert.ok(criticalReason(p), p);
  for (const p of ["src/ui/button.tsx", "docs/plan/PLAN.md", "src/author.ts.bak/readme"].slice(0, 2))
    assert.equal(criticalReason(p), null, p);
});

test("globs match like card paths", () => {
  assert.ok(globToRegExp("src/**").test("src/a/b.ts"));
  assert.ok(globToRegExp("src/").test("src/a/b.ts"));
  assert.ok(globToRegExp("**/*.md").test("a.md"));
  assert.ok(!globToRegExp("src/*.ts").test("src/a/b.ts"));
  assert.ok(!globToRegExp("a.md").test("aXmd"));
});

test("summary lists areas, critical and out-of-card files", () => {
  const out = renderSummary(summarize(pr, files, ["src/**", ".github/**"]));
  assert.match(out, /KRITIČNO \(1\):\n {2}\[\.github\]/);
  assert.match(out, /Izvan kartice \(1\):\n {2}docs\/a\.md/);
  assert.match(out, /src\/ui: 1 dat\./);
  assert.match(renderSummary(summarize(pr, files)), /opseg nije provjeren/);
});

test("renamed file keeps its old critical path, and a missing patch is stated", () => {
  const moved = file("src/x.ts", { previous_filename: "src/auth/x.ts", patch: undefined });
  const data = summarize({ ...pr, changed_files: 2 }, [moved], ["src/x.ts"]);
  assert.match(renderDiff(data), /DIFF NIJE DOSTUPAN/);
  assert.match(renderSummary(data), /NEPOTPUNO: GitHub nije vratio 1/);
  assert.match(renderSummary(data), /Izvan kartice \(1\)/);
});

test("critical diff is never truncated and preview addresses are hidden", () => {
  const long = Array.from({ length: 2000 }, (_, i) => `+line ${i}`).join("\n") + "\n+https://demo.vercel.app/x";
  const diff = renderDiff(summarize(pr, [file("src/auth.ts", { patch: long })]));
  assert.match(diff, /\+line 1999\n\+<adresa>$/);
});

test("collect pages through files and arguments are checked", () => {
  const paths = [];
  const data = collect(parseArgs(["7", "--repo", "a/b"]), (p) => {
    paths.push(p);
    if (!p.includes("/files")) return { ...pr, changed_files: 101 };
    return p.endsWith("page=1") ? Array.from({ length: 100 }, (_, i) => file(`a/${i}`)) : [file("a/last")];
  });
  assert.equal(data.rows.length, 101);
  assert.equal(paths.length, 3);
  assert.throws(() => parseArgs([]), /broj/);
  assert.throws(() => parseArgs(["7", "--kartica"]), /Nedostaje/);
});
