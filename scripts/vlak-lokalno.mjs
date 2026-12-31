// Lokalna proba vlaka: odobreni PR-ovi spajaju se u lokalnu granu i provjeravaju prije slaganja
// pravog vlaka (`vlak.mjs`). Ništa ne šalje, ne komentira i ne spaja na GitHubu.
//
// Upotreba (mapa je radni klon s instaliranim ovisnostima i bez nespremljenih izmjena):
//   node scripts/vlak-lokalno.mjs --pr 12,15,18 --mapa <klon> [--grana ime] [--od 2026-12-01]
//   [--repo vlasnik/repo] [--bez-provjera]
//
// Ulazi samo PR koji bi ušao u vlak i ima ODOBRENO na točnoj glavi. Član u sukobu preskače se uz
// popis datoteka. Postojeća se grana samo nadograđuje; nova kreće od maina. Klon ostaje na toj grani.
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { ghApi, pages, riskOf, verdictFor } from "./oblak-stanje.mjs";
import { MAX_MEMBERS, assemble, gitIn, readThreads, refusal, trainBody } from "./vlak.mjs";

const run = promisify(execFile);
export const TEST_ROOTS = ["packages/app", "src/components", "src/client", "src/lib"];
const TEST_FILE = /\.(test|spec)\.[cm]?[jt]sx?$/;

export function parseArgs(argv, now = new Date()) {
  const opts = { repo: "ductura/Institution_front_web_chrome", pr: [], mapa: "", grana: "", od: "", checks: true };
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (flag === "--bez-provjera") {
      opts.checks = false;
      continue;
    }
    if (!["--repo", "--pr", "--mapa", "--grana", "--od"].includes(flag)) throw new Error(`Nepoznat argument ${flag}`);
    const value = argv[++i];
    if (value === undefined || value.startsWith("--")) throw new Error(`${flag} traži vrijednost`);
    opts[flag.slice(2)] = flag === "--pr" ? value.split(",").map(Number) : value;
  }
  if (!/^[\w.-]+\/[\w.-]+$/.test(opts.repo)) throw new Error("--repo traži oblik vlasnik/repo");
  if (!opts.pr.length || opts.pr.length > MAX_MEMBERS || opts.pr.some((n) => !Number.isInteger(n) || n < 1))
    throw new Error(`--pr traži od 1 do ${MAX_MEMBERS} brojeva`);
  if (new Set(opts.pr).size !== opts.pr.length) throw new Error("isti PR naveden je dvaput");
  if (!opts.mapa) throw new Error("nedostaje --mapa");
  opts.od ||= new Date(now.getTime() - 14 * 86400000).toISOString().slice(0, 10);
  opts.grana ||= `proba/vlak-${now.toISOString().slice(0, 16).replace(/\D/g, "")}`;
  if (["main", "master"].includes(opts.grana)) throw new Error("--grana ne smije biti main");
  return opts;
}

export async function readMember(api, repo, number) {
  const pr = await api(`repos/${repo}/pulls/${number}`);
  const [checks, comments, threads] = await Promise.all([
    pages(api, `repos/${repo}/commits/${pr.head.sha}/check-runs`, "check_runs"),
    pages(api, `repos/${repo}/issues/${number}/comments`),
    readThreads(api, repo, number),
  ]);
  const why =
    refusal({ pr, checks, comments, threads }) ||
    (verdictFor(comments, pr.head.sha) === "ODOBRENO" ? "" : "nema ODOBRENO na ovoj glavi");
  return { number, head: pr.head.sha, title: pr.title, risk: riskOf(pr.body), why };
}

/** Datoteke u sukobu; prazno ako se glave spajaju čisto. */
async function conflictFiles(git, tip, head) {
  try {
    await git("merge-tree", "--write-tree", "--name-only", "--no-messages", tip, head);
    return [];
  } catch (e) {
    if (e.code !== 1) throw e;
    return e.stdout.trim().split("\n").slice(1);
  }
}

export async function merge(git, base, members) {
  let tip = base;
  const taken = [];
  const skipped = [];
  for (const m of members) {
    try {
      await git("merge-base", tip, m.head);
    } catch (e) {
      if (e.code !== 1) throw e;
      skipped.push({ ...m, why: "nema zajedničke povijesti, zadaj raniji --od" });
      continue;
    }
    const step = await assemble(git, tip, [m]);
    if (step.taken.length) taken.push(m);
    else skipped.push({ ...m, why: `sukob: ${(await conflictFiles(git, tip, m.head)).join(", ")}` });
    tip = step.tip;
  }
  return { tip, taken, skipped };
}

/** Koje se provjere vrte za te izmijenjene datoteke i koji testovi ostaju nepokrenuti. */
export function plan(files, scripts) {
  const jobs = [];
  const missing = [];
  for (const [name, options] of [["tipovi", ["typecheck:brzo", "typecheck"]], ["tekst:lint", ["tekst:lint"]], ["mrtvi-kod", ["mrtvi-kod"]]]) {
    const script = options.find((s) => scripts[s]);
    if (script) jobs.push({ name, cmd: "pnpm", args: ["run", script], cwd: "" });
    else missing.push(`${name}: nema skripte u package.json`);
  }
  let rest = files.filter((f) => TEST_FILE.test(f));
  for (const root of TEST_ROOTS) {
    const own = rest.filter((f) => f.startsWith(`${root}/`) && !/\.spec\./.test(f));
    if (!own.length) continue;
    rest = rest.filter((f) => !own.includes(f));
    jobs.push({ name: `testovi ${root}`, cmd: "pnpm", args: ["exec", "vitest", "run", ...own.map((f) => f.slice(root.length + 1))], cwd: root });
  }
  const node = rest.filter((f) => /^(scripts|test\/unit)\/.*\.test\.mjs$/.test(f));
  if (node.length) jobs.push({ name: "testovi node", cmd: "node", args: ["--test", ...node], cwd: "" });
  missing.push(...rest.filter((f) => !node.includes(f)).map((f) => `${f}: nije u poznatim postavkama`));
  return { jobs, missing };
}

async function execJob(job, dir) {
  try {
    await run(job.cmd, job.args, { cwd: join(dir, job.cwd), maxBuffer: 64 * 1024 * 1024 });
    return { ok: true, out: "" };
  } catch (e) {
    return { ok: false, out: `${e.stdout ?? ""}${e.stderr ?? ""}` || e.message };
  }
}

export function description(taken, skipped, results, missing) {
  const risk = taken.some((m) => m.risk === "critical") ? "critical" : "standard";
  const local = [
    "## Lokalna provjera",
    ...(results.length ? results.map((r) => `- ${r.name}: ${r.ok ? "prolazi" : "PADA"}`) : ["- provjere nisu pokrenute"]),
    ...missing.map((m) => `- NIJE POKRENUTO: ${m}`),
    ...skipped.map((m) => `- #${m.number} izostavljen: ${m.why}`),
    "",
    "## Engineering metadata",
  ].join("\n");
  return trainBody(taken, risk).replace("## Engineering metadata", () => local);
}

export async function rehearse(opts, { api = ghApi, job = execJob, log = console.log } = {}) {
  const git = gitIn(opts.mapa);
  if (await git("status", "--porcelain")) throw new Error("klon ima nespremljene izmjene, ne diram ga");
  const read = await Promise.all(opts.pr.map((n) => readMember(api, opts.repo, n)));
  for (const m of read.filter((x) => x.why)) log(`#${m.number} NE ULAZI: ${m.why}`);
  const ready = read.filter((m) => !m.why);
  if (!ready.length) throw new Error("nijedan PR ne smije u vlak");

  // --shallow-since na potpunom klonu skratio bi povijest, pa se daje samo plitkom.
  const shallow = (await git("rev-parse", "--is-shallow-repository")) === "true";
  await git("fetch", "-q", ...(shallow ? [`--shallow-since=${opts.od}`] : []), "origin", "main", ...ready.map((m) => m.head));
  const main = (await api(`repos/${opts.repo}/commits/main`)).sha;
  await git("fetch", "-q", "origin", main);
  const exists = await git("rev-parse", "-q", "--verify", `refs/heads/${opts.grana}`).catch(() => "");
  const base = exists || main;

  const { tip, taken, skipped } = await merge(git, base, ready);
  for (const m of skipped) log(`#${m.number} NE ULAZI: ${m.why}`);
  if (!taken.length) throw new Error("nijedan PR nije se spojio");
  await git("checkout", "-q", "-B", opts.grana, tip);
  log(`GRANA ${opts.grana} ${tip} | ${taken.map((m) => `#${m.number}`).join(" ")}${exists ? " | nadograđena" : ""}`);

  const files = (await git("diff", "--name-only", "--diff-filter=d", base, tip)).split("\n").filter(Boolean);
  if ((await git("diff", "--name-only", base, tip, "--", "pnpm-lock.yaml")) !== "")
    log("PAŽNJA: mijenja se pnpm-lock.yaml; prije povjerenja u provjere pokreni pnpm install");

  const out = mkdtempSync(join(tmpdir(), "vlak-lokalno-"));
  let results = [];
  let missing = [];
  if (opts.checks) {
    const file = join(opts.mapa, "package.json");
    const todo = plan(files, existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).scripts ?? {} : {});
    missing = todo.missing;
    results = await Promise.all(todo.jobs.map(async (j) => ({ name: j.name, ...(await job(j, opts.mapa)) })));
    for (const [i, r] of results.entries()) {
      if (r.ok) log(`${r.name}: prolazi`);
      else {
        const path = join(out, `provjera-${i + 1}.log`);
        writeFileSync(path, r.out);
        log(`${r.name}: PADA (${path})`);
        for (const line of r.out.trim().split("\n").slice(-6)) log(`  ${line.slice(0, 200)}`);
      }
    }
    for (const m of missing) log(`NIJE POKRENUTO: ${m}`);
  }
  const body = join(out, "opis.md");
  writeFileSync(body, description(taken, skipped, results, missing));
  log(`OPIS ${body}`);
  return { tip, taken, skipped, results, missing, body };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  (async () => {
    const { results } = await rehearse(parseArgs(process.argv.slice(2)));
    if (results.some((r) => !r.ok)) process.exitCode = 1;
  })().catch((e) => {
    console.error(`vlak-lokalno: ${String(e.message).split("\n").filter(Boolean).slice(0, 2).join(" | ")}`);
    process.exitCode = 1;
  });
