// Runner of the production promotion (PROD-GRANA, Daniel 9. 12. 2026.): main is
// the integration branch and goes to staging; the protected branch
// `produkcija` only ever moves forward to a commit of main that passed every
// gate. Called by .github/workflows/promote-production.yml in two modes:
//   verify   read only: the commit and its gates (job without the environment)
//   promote  in the job of the `produkcija` environment, after the required
//            reviewer approved it: the same gates read again, then a
//            fast-forward of `produkcija` to the commit, never a force.
// Gates: the run comes from main; the commit is on main; the latest GitHub
// Actions check run of `ci-ok`, of every staging check (A01–A10, smoke) and of
// the migration check is a success on the commit and is the job of a workflow
// run on main (not a check run any workflow could post through the API);
// `produkcija` is the commit or its ancestor; the environment `produkcija` has
// required reviewers and exactly main as its only deployment branch. Every
// unreadable answer fails closed. REST only.
// Tokens: GITHUB_TOKEN (the job's own, read only) reads; only the write to
// `produkcija` uses PROMOTE_TOKEN, the secret of the environment `produkcija`
// that the ruleset of `produkcija` lets update it (sigurnosni-nalazi#113).
// Environment: GITHUB_TOKEN, PROMOTE_TOKEN (promote mode), GITHUB_REPOSITORY,
// GITHUB_REF, PROMOTE_MODE, PROMOTE_SHA, PROMOTE_STAGING_CHECKS,
// PROMOTE_MIGRATION_CHECK, optional GITHUB_API_URL and GITHUB_STEP_SUMMARY.
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const SOURCE_BRANCH = "main";
export const TARGET_BRANCH = "produkcija";
export const ENVIRONMENT = "produkcija";
export const CI_CHECK = "ci-ok";
export const NO_MIGRATIONS = "none";
// Check runs written by workflows; a check of another app does not count.
export const CHECK_APP = "github-actions";
const TIMEOUT_MS = 20_000;
const CHECK_NAME = /^[A-Za-z0-9][A-Za-z0-9 ._/()–-]{0,99}$/;

type Fetch = (url: string, init?: RequestInit) => Promise<Response>;
type Env = Record<string, string | undefined>;
export type Mode = "verify" | "promote";
export type Inputs = {
  repository: string;
  mode: Mode;
  sha: string;
  checks: string[];
};
export type Outcome = { promoted: boolean; from: string | null; to: string; checks: string[] };

export class GateError extends Error {}

/** Validates the environment; throws GateError before any request. */
export function readInputs(env: Env): Inputs {
  const repository = env.GITHUB_REPOSITORY ?? "";
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository)) throw new GateError("GITHUB_REPOSITORY is missing or invalid.");
  const mode = env.PROMOTE_MODE;
  if (mode !== "verify" && mode !== "promote") throw new GateError("PROMOTE_MODE must be verify or promote.");
  if (mode === "promote" && !env.PROMOTE_TOKEN) {
    throw new GateError("PROMOTE_TOKEN is empty: it must be a secret of the environment produkcija, passed by name.");
  }
  // The caller's workflow file and inputs must come from main, not from a branch
  // where the list of gates could be shortened.
  if (env.GITHUB_REF !== `refs/heads/${SOURCE_BRANCH}`) {
    throw new GateError(`Promotion runs only from ${SOURCE_BRANCH}; this run is on ${env.GITHUB_REF ?? "no ref"}.`);
  }
  const sha = env.PROMOTE_SHA ?? "";
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new GateError("sha must be a full 40-character lowercase commit SHA.");
  const staging = (env.PROMOTE_STAGING_CHECKS ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  if (staging.length === 0) throw new GateError("staging-checks must name at least one check (A01–A10 on staging).");
  const migration = (env.PROMOTE_MIGRATION_CHECK ?? "").trim();
  if (!migration) throw new GateError(`migration-check must name a check, or be "${NO_MIGRATIONS}" for a repository without migrations.`);
  const named = migration === NO_MIGRATIONS ? staging : [...staging, migration];
  for (const name of named) {
    if (!CHECK_NAME.test(name)) throw new GateError(`Invalid check name: ${JSON.stringify(name)}.`);
    if (name === CI_CHECK) throw new GateError(`${CI_CHECK} is always required; it cannot stand for a staging or migration check.`);
  }
  if (new Set(named).size !== named.length) throw new GateError("A check is named twice.");
  return { repository, mode, sha, checks: [CI_CHECK, ...named] };
}

type Reply = { status: number; body: unknown };

function client(fetchImpl: Fetch, env: Env, token: string | undefined) {
  const base = (env.GITHUB_API_URL ?? "https://api.github.com").replace(/\/+$/, "");
  return async (path: string, init: RequestInit = {}): Promise<Reply> => {
    const response = await fetchImpl(`${base}${path}`, {
      ...init,
      headers: {
        accept: "application/vnd.github+json",
        authorization: `Bearer ${token ?? ""}`,
        "x-github-api-version": "2022-11-28",
        ...(init.body ? { "content-type": "application/json" } : {}),
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const text = await response.text();
    let body: unknown = null;
    if (text) {
      try {
        body = JSON.parse(text) as unknown;
      } catch {
        throw new Error(`GitHub API ${init.method ?? "GET"} ${path}: unreadable answer (${response.status}).`);
      }
    }
    return { status: response.status, body };
  };
}

type Api = ReturnType<typeof client>;

async function ok(api: Api, path: string, init?: RequestInit): Promise<unknown> {
  const reply = await api(path, init);
  if (reply.status < 200 || reply.status > 299) throw new Error(`GitHub API ${init?.method ?? "GET"} ${path}: ${reply.status}`);
  return reply.body;
}

const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

/** Status of base...head from the compare API: identical, ahead, behind or diverged. */
async function compare(api: Api, repository: string, base: string, head: string): Promise<string> {
  const status = record(await ok(api, `/repos/${repository}/compare/${base}...${head}?per_page=1`)).status;
  if (typeof status !== "string") throw new Error(`Compare ${base}...${head}: unreadable status.`);
  return status;
}

/** The commit must be main or behind it (on main's first-parent history or merged into it). */
async function assertOnMain(api: Api, repository: string, sha: string): Promise<void> {
  const status = await compare(api, repository, sha, SOURCE_BRANCH);
  if (status !== "identical" && status !== "ahead") {
    throw new GateError(`${sha} is not on ${SOURCE_BRANCH} (compare: ${status}).`);
  }
}

/**
 * A check run of a workflow job has the id of that job. A check run that a
 * workflow posted through the API has no job, and a job of a run on another
 * branch or of a pull request does not count: the gate must come from main.
 */
async function fromMainWorkflow(api: Api, repository: string, sha: string, id: number): Promise<boolean> {
  const jobReply = await api(`/repos/${repository}/actions/jobs/${id}`);
  if (jobReply.status === 404) return false;
  if (jobReply.status !== 200) throw new Error(`Job ${id}: ${jobReply.status}`);
  const job = record(jobReply.body);
  if (job.id !== id || typeof job.run_id !== "number" || typeof job.head_sha !== "string") throw new Error(`Job ${id}: unreadable answer.`);
  if (job.head_sha !== sha) return false;
  const run = record(await ok(api, `/repos/${repository}/actions/runs/${job.run_id}`));
  if (typeof run.event !== "string" || typeof run.head_branch !== "string" || typeof run.head_sha !== "string") {
    throw new Error(`Workflow run ${job.run_id}: unreadable answer.`);
  }
  return run.head_branch === SOURCE_BRANCH && run.head_sha === sha && !run.event.startsWith("pull_request");
}

/** The latest GitHub Actions check run of each name must be a completed success of a workflow job on main. */
async function assertChecks(api: Api, repository: string, sha: string, checks: string[]): Promise<void> {
  const failed: string[] = [];
  for (const name of checks) {
    const body = record(
      await ok(api, `/repos/${repository}/commits/${sha}/check-runs?check_name=${encodeURIComponent(name)}&filter=latest&per_page=100`),
    );
    const runs = body.check_runs;
    if (!Array.isArray(runs) || typeof body.total_count !== "number") throw new Error(`Check runs of ${name}: unreadable answer.`);
    if (body.total_count > runs.length) throw new Error(`Check runs of ${name}: more than one page.`);
    const own = runs
      .map(record)
      .filter((run) => run.name === name && run.head_sha === sha && record(run.app).slug === CHECK_APP);
    if (own.some((run) => typeof run.id !== "number")) throw new Error(`Check runs of ${name}: unreadable id.`);
    const latest = own.sort((a, b) => (b.id as number) - (a.id as number))[0];
    if (!latest) failed.push(`${name}: missing`);
    else if (latest.status !== "completed") failed.push(`${name}: ${String(latest.status)}`);
    else if (latest.conclusion !== "success") failed.push(`${name}: ${String(latest.conclusion)}`);
    else if (!(await fromMainWorkflow(api, repository, sha, latest.id as number))) failed.push(`${name}: not a job of a workflow run on ${SOURCE_BRANCH}`);
  }
  if (failed.length) throw new GateError(`Gates not green on ${sha}: ${failed.join("; ")}.`);
}

/** The approval is the environment's required reviewers; without them there is no approval. */
async function assertEnvironment(api: Api, repository: string): Promise<void> {
  const reply = await api(`/repos/${repository}/environments/${ENVIRONMENT}`);
  if (reply.status === 404) throw new GateError(`Environment ${ENVIRONMENT} does not exist; the owner creates it with required reviewers.`);
  if (reply.status !== 200) throw new Error(`Environment ${ENVIRONMENT}: ${reply.status}`);
  const rules = record(reply.body).protection_rules;
  if (!Array.isArray(rules)) throw new Error(`Environment ${ENVIRONMENT}: unreadable protection rules.`);
  const reviewers = rules
    .map(record)
    .filter((rule) => rule.type === "required_reviewers")
    .flatMap((rule) => (Array.isArray(rule.reviewers) ? rule.reviewers : []));
  if (reviewers.length === 0) {
    throw new GateError(`Environment ${ENVIRONMENT} has no required reviewers; the owner's approval would be skipped.`);
  }
  // Its secrets (the write token) are released only to runs from these
  // branches: exactly main, never every branch or every protected branch.
  const policy = record(reply.body).deployment_branch_policy;
  if (policy === null || policy === undefined) {
    throw new GateError(`Environment ${ENVIRONMENT} allows every branch; its only deployment branch must be ${SOURCE_BRANCH}.`);
  }
  if (record(policy).custom_branch_policies !== true || record(policy).protected_branches !== false) {
    throw new GateError(`Environment ${ENVIRONMENT} must allow only selected branches (exactly ${SOURCE_BRANCH}).`);
  }
  const branches = await ok(api, `/repos/${repository}/environments/${ENVIRONMENT}/deployment-branch-policies?per_page=100`);
  const list = record(branches).branch_policies;
  if (!Array.isArray(list) || record(branches).total_count !== list.length) throw new Error(`Environment ${ENVIRONMENT}: unreadable branch policies.`);
  const names = list.map(record).map((p) => `${String(p.type ?? "branch")}:${String(p.name)}`);
  if (names.length !== 1 || names[0] !== `branch:${SOURCE_BRANCH}`) {
    throw new GateError(`Environment ${ENVIRONMENT} deploys from ${names.join(", ") || "no branch"}; it must be exactly ${SOURCE_BRANCH}.`);
  }
}

/** The current tip of produkcija, or null before the first promotion. */
async function targetTip(api: Api, repository: string): Promise<string | null> {
  const reply = await api(`/repos/${repository}/git/ref/heads/${TARGET_BRANCH}`);
  if (reply.status === 404) return null;
  if (reply.status !== 200) throw new Error(`Branch ${TARGET_BRANCH}: ${reply.status}`);
  const object = record(record(reply.body).object);
  if (record(reply.body).ref !== `refs/heads/${TARGET_BRANCH}` || typeof object.sha !== "string" || !/^[0-9a-f]{40}$/.test(object.sha)) {
    throw new Error(`Branch ${TARGET_BRANCH}: unreadable ref.`);
  }
  return object.sha;
}

/** produkcija only moves forward: its tip must be the commit or an ancestor of it. */
async function assertForward(api: Api, repository: string, tip: string | null, sha: string): Promise<void> {
  if (tip === null || tip === sha) return;
  const status = await compare(api, repository, tip, sha);
  if (status !== "ahead") throw new GateError(`${TARGET_BRANCH} (${tip}) is not an ancestor of ${sha} (compare: ${status}); no rollback or rewrite here.`);
}

function summary(env: Env, lines: string[]): void {
  console.log(lines.join("\n"));
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `${lines.join("\n")}\n`);
}

/** Checks every gate and, in promote mode, moves produkcija forward to the commit. */
export async function run(env: Env, fetchImpl: Fetch = fetch): Promise<Outcome> {
  const inputs = readInputs(env);
  const { repository, sha, checks } = inputs;
  const api = client(fetchImpl, env, env.GITHUB_TOKEN);
  // Only the write uses the environment's token; reads never need it.
  const write = client(fetchImpl, env, env.PROMOTE_TOKEN);
  await assertOnMain(api, repository, sha);
  await assertChecks(api, repository, sha, checks);
  await assertEnvironment(api, repository);
  const tip = await targetTip(api, repository);
  await assertForward(api, repository, tip, sha);
  const lines = [
    `### Promotion to ${TARGET_BRANCH} (${inputs.mode})`,
    `- commit: \`${sha}\` (on ${SOURCE_BRANCH})`,
    ...checks.map((name) => `- ${name}: success`),
    `- ${TARGET_BRANCH} now: ${tip ? `\`${tip}\`` : "does not exist yet"}`,
  ];
  if (inputs.mode === "verify" || tip === sha) {
    summary(env, [...lines, tip === sha ? `- nothing to move: ${TARGET_BRANCH} is already this commit` : "- every gate is green; promotion waits for the owner's approval"]);
    return { promoted: false, from: tip, to: sha, checks };
  }
  if (tip === null) {
    await ok(write, `/repos/${repository}/git/refs`, {
      method: "POST",
      body: JSON.stringify({ ref: `refs/heads/${TARGET_BRANCH}`, sha }),
    });
  } else {
    // force: false makes GitHub refuse anything but a fast-forward, even if the
    // branch moved after the check above.
    await ok(write, `/repos/${repository}/git/refs/heads/${TARGET_BRANCH}`, {
      method: "PATCH",
      body: JSON.stringify({ sha, force: false }),
    });
  }
  const after = await targetTip(api, repository);
  if (after !== sha) throw new Error(`${TARGET_BRANCH} is ${after ?? "missing"} after the update, not ${sha}.`);
  summary(env, [...lines, `- promoted: ${TARGET_BRANCH} is now \`${sha}\``]);
  return { promoted: true, from: tip, to: sha, checks };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  run(process.env).catch((error: unknown) => {
    console.log(`::error::${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  });
}
