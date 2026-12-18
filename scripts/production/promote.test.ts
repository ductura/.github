// Production promotion (PROD-GRANA) against a fake REST API, and the shape of
// the two reusable workflows. Invented repository and commits only.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { parse } from "yaml";
import { GateError, readInputs, run } from "./promote.ts";

const repo = "example-org/example";
const sha = "a".repeat(40);
const older = "b".repeat(40);
const other = "c".repeat(40);
const API = "https://api.example.test";

type CheckRun = { id: number; name: string; head_sha: string; status: string; conclusion: string | null; app: { slug: string } };
const green = (name: string, id = 10, extra: Partial<CheckRun> = {}): CheckRun => ({
  id,
  name,
  head_sha: sha,
  status: "completed",
  conclusion: "success",
  app: { slug: "github-actions" },
  ...extra,
});

type State = {
  onMain: string;
  checks: Record<string, CheckRun[]>;
  environment: unknown;
  tip: string | null;
  forward: string;
  branchPolicies: unknown;
  refreshTip?: string | null;
  refuseUpdate?: boolean;
};

const greenState = (): State => ({
  onMain: "ahead",
  checks: { "ci-ok": [green("ci-ok")], "A01–A10": [green("A01–A10")], "smoke": [green("smoke")], migrations: [green("migrations")] },
  environment: {
    name: "produkcija",
    protection_rules: [{ type: "required_reviewers", reviewers: [{ type: "User", reviewer: { login: "owner-x" } }] }],
    deployment_branch_policy: { protected_branches: false, custom_branch_policies: true },
  },
  tip: older,
  forward: "ahead",
  branchPolicies: { total_count: 1, branch_policies: [{ id: 1, name: "main", type: "branch" }] },
});
const WRITE_TOKEN = "fixture-write-token-not-a-secret";

const baseEnv = (extra: Record<string, string | undefined> = {}) => ({
  GITHUB_TOKEN: "fixture-token-not-a-secret",
  GITHUB_REPOSITORY: repo,
  GITHUB_REF: "refs/heads/main",
  GITHUB_API_URL: API,
  PROMOTE_MODE: "promote",
  PROMOTE_SHA: sha,
  PROMOTE_STAGING_CHECKS: "A01–A10\nsmoke\n",
  PROMOTE_MIGRATION_CHECK: "migrations",
  ...extra,
});

function fake(state: State, writeToken = "fixture-token-not-a-secret") {
  const calls: { method: string; path: string; body: unknown }[] = [];
  let tipReads = 0;
  const fetchImpl = async (url: string, init: RequestInit = {}) => {
    const method = init.method ?? "GET";
    const path = url.replace(API, "");
    const body = init.body ? (JSON.parse(String(init.body)) as unknown) : null;
    calls.push({ method, path, body });
    // Reads always go with GITHUB_TOKEN; the ref update with the write token when one is set.
    const token = method === "GET" ? "fixture-token-not-a-secret" : writeToken;
    assert.equal((init.headers as Record<string, string>).authorization, `Bearer ${token}`, `${method} ${path}`);
    const base = `/repos/${repo}`;
    if (method === "GET" && path === `${base}/compare/${sha}...main?per_page=1`) return Response.json({ status: state.onMain });
    if (method === "GET" && path === `${base}/compare/${older}...${sha}?per_page=1`) return Response.json({ status: state.forward });
    const check = new RegExp(`^${base}/commits/${sha}/check-runs\\?check_name=([^&]+)&filter=latest&per_page=100$`).exec(path);
    if (method === "GET" && check) {
      const runs = state.checks[decodeURIComponent(check[1] ?? "")] ?? [];
      const extra = "pages" in state ? 1 : 0;
      return Response.json({ total_count: runs.length + extra, check_runs: runs });
    }
    if (method === "GET" && path === `${base}/environments/produkcija`) {
      return state.environment === null ? new Response('{"message":"Not Found"}', { status: 404 }) : Response.json(state.environment);
    }
    if (method === "GET" && path === `${base}/environments/produkcija/deployment-branch-policies?per_page=100`) {
      return Response.json(state.branchPolicies);
    }
    if (method === "GET" && path === `${base}/git/ref/heads/produkcija`) {
      tipReads += 1;
      const tip = tipReads > 1 && "refreshTip" in state ? state.refreshTip : state.tip;
      return tip === null || tip === undefined
        ? new Response('{"message":"Not Found"}', { status: 404 })
        : Response.json({ ref: "refs/heads/produkcija", object: { sha: tip, type: "commit" } });
    }
    if (method === "PATCH" && path === `${base}/git/refs/heads/produkcija`) {
      if (state.refuseUpdate) return Response.json({ message: "Update is not a fast forward" }, { status: 422 });
      state.tip = (body as { sha: string }).sha;
      return Response.json({ ref: "refs/heads/produkcija", object: { sha: state.tip } });
    }
    if (method === "POST" && path === `${base}/git/refs`) {
      state.tip = (body as { sha: string }).sha;
      return Response.json({ ref: "refs/heads/produkcija", object: { sha: state.tip } }, { status: 201 });
    }
    return new Response("unexpected", { status: 500 });
  };
  return { calls, fetchImpl, writes: () => calls.filter((c) => c.method !== "GET") };
}

test("promote: every gate green moves produkcija forward without force", async () => {
  const state = greenState();
  const { fetchImpl, writes } = fake(state);
  const outcome = await run(baseEnv(), fetchImpl);
  assert.deepEqual(outcome, { promoted: true, from: older, to: sha, checks: ["ci-ok", "A01–A10", "smoke", "migrations"] });
  assert.deepEqual(writes(), [{ method: "PATCH", path: `/repos/${repo}/git/refs/heads/produkcija`, body: { sha, force: false } }]);
});

test("promote: the first promotion creates produkcija at the commit", async () => {
  const state = { ...greenState(), tip: null };
  const { fetchImpl, writes } = fake(state);
  const outcome = await run(baseEnv(), fetchImpl);
  assert.equal(outcome.promoted, true);
  assert.deepEqual(writes(), [{ method: "POST", path: `/repos/${repo}/git/refs`, body: { ref: "refs/heads/produkcija", sha } }]);
});

test("promote: produkcija already at the commit writes nothing", async () => {
  const { fetchImpl, writes } = fake({ ...greenState(), tip: sha });
  assert.equal((await run(baseEnv(), fetchImpl)).promoted, false);
  assert.deepEqual(writes(), []);
});

test("verify: all green reads only and writes nothing", async () => {
  const { fetchImpl, writes } = fake(greenState());
  const outcome = await run(baseEnv({ PROMOTE_MODE: "verify" }), fetchImpl);
  assert.equal(outcome.promoted, false);
  assert.deepEqual(writes(), []);
});

test("migration-check none: a repository without migrations needs ci-ok and staging only", async () => {
  const state = greenState();
  delete state.checks.migrations;
  const { fetchImpl } = fake(state);
  const outcome = await run(baseEnv({ PROMOTE_MIGRATION_CHECK: "none" }), fetchImpl);
  assert.deepEqual(outcome.checks, ["ci-ok", "A01–A10", "smoke"]);
});

const refused: [string, (s: State) => void, RegExp][] = [
  ["commit not on main (diverged)", (s) => { s.onMain = "diverged"; }, /is not on main \(compare: diverged\)/],
  ["commit ahead of main (only on a branch)", (s) => { s.onMain = "behind"; }, /is not on main/],
  ["ci-ok red", (s) => { s.checks["ci-ok"] = [green("ci-ok", 10, { conclusion: "failure" })]; }, /ci-ok: failure/],
  ["ci-ok missing", (s) => { s.checks["ci-ok"] = []; }, /ci-ok: missing/],
  ["A01–A10 still running", (s) => { s.checks["A01–A10"] = [green("A01–A10", 10, { status: "in_progress", conclusion: null })]; }, /A01–A10: in_progress/],
  ["smoke skipped", (s) => { s.checks.smoke = [green("smoke", 10, { conclusion: "skipped" })]; }, /smoke: skipped/],
  ["migration check missing", (s) => { s.checks.migrations = []; }, /migrations: missing/],
  ["red re-run after a green run", (s) => { s.checks.smoke = [green("smoke", 10), green("smoke", 11, { conclusion: "failure" })]; }, /smoke: failure/],
  ["green check of another app", (s) => { s.checks["ci-ok"] = [green("ci-ok", 10, { app: { slug: "other-app" } })]; }, /ci-ok: missing/],
  ["green check of another commit", (s) => { s.checks["ci-ok"] = [green("ci-ok", 10, { head_sha: other })]; }, /ci-ok: missing/],
  ["green check of another name", (s) => { s.checks.smoke = [green("smoke-old", 10)]; }, /smoke: missing/],
  ["environment missing", (s) => { s.environment = null; }, /Environment produkcija does not exist/],
  ["environment without reviewers", (s) => { s.environment = { protection_rules: [{ type: "wait_timer", wait_timer: 5 }] }; }, /has no required reviewers/],
  ["environment with an empty reviewer list", (s) => { s.environment = { protection_rules: [{ type: "required_reviewers", reviewers: [] }] }; }, /has no required reviewers/],
  ["environment open to every branch", (s) => { (s.environment as Record<string, unknown>).deployment_branch_policy = null; }, /allows every branch/],
  ["environment open to protected branches", (s) => { (s.environment as Record<string, unknown>).deployment_branch_policy = { protected_branches: true, custom_branch_policies: false }; }, /only selected branches/],
  ["environment also deploys from another branch", (s) => { s.branchPolicies = { total_count: 2, branch_policies: [{ name: "main", type: "branch" }, { name: "feature/*", type: "branch" }] }; }, /must be exactly main/],
  ["environment deploys from a tag named main", (s) => { s.branchPolicies = { total_count: 1, branch_policies: [{ name: "main", type: "tag" }] }; }, /must be exactly main/],
  ["environment without a deployment branch", (s) => { s.branchPolicies = { total_count: 0, branch_policies: [] }; }, /no branch/],
  ["produkcija ahead of the commit (rollback)", (s) => { s.forward = "behind"; }, /is not an ancestor/],
  ["produkcija diverged", (s) => { s.forward = "diverged"; }, /is not an ancestor/],
];
for (const [name, change, message] of refused) {
  for (const mode of ["verify", "promote"]) {
    test(`${mode} refuses without a write: ${name}`, async () => {
      const state = greenState();
      change(state);
      const { fetchImpl, writes } = fake(state);
      await assert.rejects(run(baseEnv({ PROMOTE_MODE: mode }), fetchImpl), (error: Error) => {
        assert.ok(error instanceof GateError, error.message);
        assert.match(error.message, message);
        return true;
      });
      assert.deepEqual(writes(), []);
    });
  }
}

test("unreadable answers fail closed without a write", async () => {
  const cases: [string, (s: State) => void][] = [
    ["environment without protection rules", (s) => { s.environment = { name: "produkcija" }; }],
    ["compare without status", (s) => { s.onMain = undefined as unknown as string; }],
    ["more than one page of check runs", (s) => { Object.assign(s, { pages: true }); }],
    ["check run without an id", (s) => { s.checks.smoke = [green("smoke", 10, { id: "x" as unknown as number })]; }],
    ["branch policies cut short", (s) => { s.branchPolicies = { total_count: 2, branch_policies: [{ name: "main", type: "branch" }] }; }],
  ];
  for (const [name, change] of cases) {
    const state = greenState();
    change(state);
    const { fetchImpl, writes } = fake(state);
    await assert.rejects(run(baseEnv(), fetchImpl), name);
    assert.deepEqual(writes(), [], name);
  }
  const broken = async () => new Response("<html>", { status: 200 });
  await assert.rejects(run(baseEnv(), broken), /unreadable answer/);
  const down = async () => new Response("boom", { status: 502 });
  await assert.rejects(run(baseEnv(), down), /502/);
});

test("a tip that is not the commit after the update fails", async () => {
  const state = { ...greenState(), refreshTip: other };
  const original = fake(state);
  // The second read of the ref (after PATCH) shows another commit.
  let reads = 0;
  const fetchImpl = async (url: string, init: RequestInit = {}) => {
    if (url.endsWith("/git/ref/heads/produkcija") && (init.method ?? "GET") === "GET") {
      reads += 1;
      if (reads > 1) return Response.json({ ref: "refs/heads/produkcija", object: { sha: other } });
    }
    return original.fetchImpl(url, init);
  };
  await assert.rejects(run(baseEnv(), fetchImpl), /after the update, not/);
});

const badInputs: [string, Record<string, string | undefined>, RegExp][] = [
  ["run from a branch", { GITHUB_REF: "refs/heads/feature" }, /only from main/],
  ["run from a tag", { GITHUB_REF: "refs/tags/main" }, /only from main/],
  ["run without ref", { GITHUB_REF: undefined }, /only from main/],
  ["short sha", { PROMOTE_SHA: "a".repeat(7) }, /40-character/],
  ["upper-case sha", { PROMOTE_SHA: "A".repeat(40) }, /40-character/],
  ["branch name as sha", { PROMOTE_SHA: "main" }, /40-character/],
  ["no staging check", { PROMOTE_STAGING_CHECKS: " \n " }, /at least one check/],
  ["no migration check", { PROMOTE_MIGRATION_CHECK: "" }, /migration-check must name a check/],
  ["ci-ok as the staging check", { PROMOTE_STAGING_CHECKS: "ci-ok" }, /always required/],
  ["ci-ok as the migration check", { PROMOTE_MIGRATION_CHECK: "ci-ok" }, /always required/],
  ["duplicate check", { PROMOTE_STAGING_CHECKS: "smoke\nsmoke" }, /named twice/],
  ["staging check equal to migration check", { PROMOTE_MIGRATION_CHECK: "smoke" }, /named twice/],
  ["check name with a query", { PROMOTE_STAGING_CHECKS: "smoke&check_name=ci-ok" }, /Invalid check name/],
  ["unknown mode", { PROMOTE_MODE: "force" }, /verify or promote/],
  ["bad repository", { GITHUB_REPOSITORY: "example/../x y" }, /GITHUB_REPOSITORY/],
];
for (const [name, extra, message] of badInputs) {
  test(`inputs refused before any request: ${name}`, async () => {
    assert.throws(() => readInputs(baseEnv(extra)), message);
    const { fetchImpl, calls } = fake(greenState());
    await assert.rejects(run(baseEnv(extra), fetchImpl), message);
    assert.equal(calls.length, 0);
  });
}

// --- workflows -------------------------------------------------------------

const workflows = new URL("../../.github/workflows/", import.meta.url);
const read = (file: string) => readFileSync(new URL(file, workflows), "utf8");
type Job = { needs?: string; environment?: unknown; permissions?: Record<string, string>; steps: { uses?: string; with?: Record<string, unknown>; env?: Record<string, string>; run?: string }[] };
const promoteYml = parse(read("promote-production.yml")) as { on: Record<string, unknown>; permissions: unknown; jobs: Record<string, Job> };

test("promote-production.yml is only reusable and asks no permission at file level", () => {
  assert.deepEqual(Object.keys(promoteYml.on), ["workflow_call"]);
  assert.deepEqual(promoteYml.permissions, {});
});

test("the caller passes no secret: the write token is only the produkcija environment's own", () => {
  const call = promoteYml.on.workflow_call as Record<string, unknown>;
  assert.equal(call.secrets, undefined);
  const text = read("promote-production.yml");
  // One use of a secret in the whole file, in the job of the environment.
  assert.deepEqual(text.match(/secrets\./g), ["secrets."]);
  const { verify, promote } = promoteYml.jobs;
  assert.ok(!JSON.stringify(verify).includes("secrets."));
  const runner = promote?.steps.at(-1)?.env;
  assert.equal(runner?.GITHUB_TOKEN, "${{ github.token }}");
  assert.equal(runner?.PROMOTE_WRITE_TOKEN, "${{ secrets.PROMOTE_TOKEN || github.token }}");
});

test("verify reads only; promote waits for the produkcija environment after verify", () => {
  const { verify, promote } = promoteYml.jobs;
  assert.ok(verify && promote);
  assert.equal(verify.environment, undefined);
  assert.deepEqual(verify.permissions, { contents: "read", checks: "read", actions: "read" });
  assert.equal(promote.needs, "verify");
  assert.equal(promote.environment, "produkcija");
  assert.deepEqual(promote.permissions, { contents: "write", checks: "read", actions: "read" });
  assert.deepEqual(Object.keys(promoteYml.jobs), ["verify", "promote"]);
});

test("both jobs run the runner from this repository at tool-sha, never the caller's code", () => {
  for (const [name, job] of Object.entries(promoteYml.jobs)) {
    const checkouts = job.steps.filter((s) => s.uses?.startsWith("actions/checkout@"));
    assert.equal(checkouts.length, 1, name);
    assert.deepEqual(checkouts[0]?.with, { repository: "ductura/.github", ref: "${{ inputs.tool-sha }}", "persist-credentials": false }, name);
    const runner = job.steps.at(-1);
    assert.equal(runner?.run, "node scripts/production/promote.ts", name);
    assert.equal(runner?.env?.PROMOTE_MODE, name === "verify" ? "verify" : "promote");
    assert.equal(runner?.env?.PROMOTE_SHA, "${{ inputs.sha }}");
    // Inputs reach scripts only through env, never interpolated into a script.
    for (const step of job.steps) assert.ok(!step.run?.includes("${{"), `${name}: expression in run`);
  }
});

test("promote: GitHub refusing the update (not a fast-forward) fails and leaves produkcija", async () => {
  const state = { ...greenState(), refuseUpdate: true };
  const { fetchImpl, writes } = fake(state);
  await assert.rejects(run(baseEnv(), fetchImpl), /422/);
  assert.deepEqual(writes().map((w) => w.body), [{ sha, force: false }]);
  assert.equal(state.tip, older);
});

test("promote: only the ref update uses PROMOTE_WRITE_TOKEN; every read uses GITHUB_TOKEN", async () => {
  const state = greenState();
  const { fetchImpl, writes } = fake(state, WRITE_TOKEN);
  assert.equal((await run(baseEnv({ PROMOTE_WRITE_TOKEN: WRITE_TOKEN }), fetchImpl)).promoted, true);
  assert.equal(writes().length, 1);
  const created = fake({ ...greenState(), tip: null }, WRITE_TOKEN);
  assert.equal((await run(baseEnv({ PROMOTE_WRITE_TOKEN: WRITE_TOKEN }), created.fetchImpl)).promoted, true);
  assert.equal(created.writes()[0]?.method, "POST");
});

const guard = parse(read("production-pr-guard.yml")) as { on: Record<string, unknown>; jobs: Record<string, Job> };

test("production-pr-guard.yml fails every pull request into produkcija", () => {
  assert.deepEqual(Object.keys(guard.on), ["workflow_call"]);
  const dir = mkdtempSync(join(tmpdir(), "guard-"));
  const script = join(dir, "guard.sh");
  writeFileSync(script, execFileSync("node", ["scripts/extract-run.mjs", ".github/workflows/production-pr-guard.yml", "production-pr-guard"], { cwd: new URL("../../", import.meta.url) }));
  const guardRun = (base: string) => {
    try {
      return { code: 0, out: execFileSync("bash", [script], { env: { ...process.env, BASE_REF: base }, encoding: "utf8" }) };
    } catch (error) {
      const e = error as { status: number; stdout: string };
      return { code: e.status, out: e.stdout };
    }
  };
  const into = guardRun("produkcija");
  assert.equal(into.code, 1);
  assert.match(into.out, /::error::produkcija takes no pull requests/);
  assert.equal(guardRun("main").code, 0);
});
