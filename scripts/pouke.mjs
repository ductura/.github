#!/usr/bin/env node
// Učenje na greškama (#383): uzroci iz presuda TRAŽI IZMJENE i testovi koji u
// CI-ju padaju na više grana. Samo čita, bez modela.
//
//   node scripts/pouke.mjs [--repo o/r ...] [--dana 3]
//   node scripts/pouke.mjs --podrucje posluzitelj     (10 redaka prije nove kartice)
import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseFailures, redact } from "./ci-uzrok.mjs";

export const REPOS = ["ductura/Institution_front_web_chrome", "ductura/Institution_server"];
export const LESSONS = fileURLToPath(new URL("../docs/plan/NAUCENO.jsonl", import.meta.url));
const NESTABILNI = fileURLToPath(new URL("./ci-nestabilni.mjs", import.meta.url));
const BAD = new Set(["failure", "timed_out"]);
const MAX_RUNS = 100;
const DEADLINE_MS = 45_000;
const MAX_READING = 10;
// Koje retke čita pojedino područje, i kad ih u popisu još nema.
export const AREAS = {
  editor: ["editor", "web", "svi"],
  reprodukcija: ["reprodukcija", "web", "svi"],
  web: ["web", "svi"],
  posluzitelj: ["posluzitelj", "svi"],
  svi: ["svi"],
};

export function parseArgs(argv) {
  const opts = { repos: [], dana: 3 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => {
      const v = argv[++i];
      if (v === undefined || v.startsWith("--")) throw new Error(`${a} traži vrijednost`);
      return v;
    };
    if (a === "--repo") opts.repos.push(val());
    else if (a === "--dana") opts.dana = Number(val());
    else if (a === "--podrucje") opts.podrucje = val();
    else throw new Error(`nepoznat argument ${a}`);
  }
  if (!opts.repos.length) opts.repos = REPOS;
  if (!opts.repos.every((r) => /^[\w.-]+\/[\w.-]+$/.test(r))) throw new Error("--repo mora biti vlasnik/ime");
  if (!Number.isInteger(opts.dana) || opts.dana < 1 || opts.dana > 60) throw new Error("--dana mora biti cijeli broj 1–60");
  return opts;
}

export const readLessons = (file = LESSONS) =>
  readFileSync(file, "utf8").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));

/** Pouke za čitanje: one s automatskom provjerom izlaze iz popisa. */
export function reading(lessons, podrucje) {
  if (!Object.hasOwn(AREAS, podrucje)) throw new Error(`nepoznato područje ${podrucje}; postoje: ${Object.keys(AREAS).join(", ")}`);
  return lessons
    .filter((l) => !l.automatska && AREAS[podrucje].includes(l.podrucje))
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .slice(0, MAX_READING)
    .map((l) => `- ${l.dogodilo} → ${l.zastita}`);
}

const plain = (s) => redact(s.replace(/[*`]/g, "").trim()).slice(0, 80);

/** Presude TRAŽI IZMJENE iz komentara: broj PR-a i uzrok (null ako ga nema). */
export function verdicts(comments) {
  return comments
    .filter((c) => /^[\s*>#-]*Presuda:[\s*]*TRAŽI/m.test(c.body ?? ""))
    .map((c) => ({
      pr: Number(c.issue_url.split("/").pop()),
      uzrok: plain(c.body.match(/^[\s*>-]*Uzrok:(.*)$/m)?.[1].replace(/\s\(.*$/, "") ?? "") || null,
    }));
}

/** Zaštita za uzrok ili ime testa: prva pouka čiji se ključ nalazi u nazivu. */
export function protection(name, lessons) {
  const low = name.toLowerCase();
  return lessons.find((l) => (l.kljucevi ?? []).some((k) => low.includes(k.toLowerCase())))?.zastita ?? null;
}

const prList = (prs) => [...prs].sort((a, b) => a - b).map((n) => `#${n}`).slice(-8).join(" ");

function row(name, count, where, lessons) {
  const guard = protection(name, lessons);
  return `  ${count}× ${name} | ${where} | ${guard ? `zaštita: ${guard}` : count > 1 ? "PONOVLJENO BEZ ZAŠTITE" : "bez zaštite"}`;
}

export function causeReport(found, lessons) {
  const groups = new Map();
  for (const v of found.filter((v) => v.uzrok)) {
    if (!groups.has(v.uzrok)) groups.set(v.uzrok, []);
    groups.get(v.uzrok).push(v.pr);
  }
  const lines = [...groups].sort((a, b) => b[1].length - a[1].length).map(([u, prs]) => row(u, prs.length, prList(new Set(prs)), lessons));
  const missing = found.filter((v) => !v.uzrok);
  if (missing.length) lines.push(`  bez retka „Uzrok:” (${missing.length}): ${prList(new Set(missing.map((v) => v.pr)))}`);
  return [`presude TRAŽI IZMJENE: ${found.length}`, ...lines];
}

export function testReport(failures, lessons) {
  const groups = new Map();
  for (const f of failures) {
    if (!groups.has(f.name)) groups.set(f.name, { branches: new Set(), prs: new Set() });
    const g = groups.get(f.name);
    g.branches.add(f.branch);
    if (f.pr) g.prs.add(f.pr);
  }
  const many = [...groups].filter(([, g]) => g.branches.size > 1).sort((a, b) => b[1].branches.size - a[1].branches.size).slice(0, 15);
  return [
    `testovi koji padaju na više grana: ${many.length}`,
    ...many.map(([name, g]) => row(name, g.branches.size, g.prs.size ? prList(g.prs) : `${g.branches.size} grane`, lessons)),
  ];
}

async function pool(items, size, fn) {
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < items.length) await fn(items[next++]);
  }));
}

export async function comments(repo, since, api) {
  const all = [];
  for (let page = 1; page <= 15; page++) {
    const items = JSON.parse(await api(`repos/${repo}/issues/comments?since=${since}&per_page=100&page=${page}`));
    all.push(...items);
    if (items.length < 100) return { all, cut: false };
  }
  return { all, cut: true };
}

/** Imena palih testova; kad ih parseFailures ne prepozna (vitest iza `pnpm -r`), iz GitHub anotacija. */
export function testNames(log) {
  const { failures } = parseFailures(log);
  if (failures.length) return failures.map((f) => f.name);
  const names = [...log.matchAll(/::error file=[^\n]*?[, ]title=([^,\n]+?)(?:,|::)/g)].map((m) =>
    m[1].replace(/%([0-9A-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))),
  );
  return [...new Set(names)];
}

export async function ciFailures(repo, since, api, until, now = Date.now) {
  const runs = JSON.parse(await api(`repos/${repo}/actions/runs?status=failure&per_page=100&created=%3E%3D${since.slice(0, 10)}`))
    .workflow_runs.filter((r) => r.name === "CI")
    .slice(0, MAX_RUNS);
  const failures = [];
  let unread = 0;
  await pool(runs, 8, async (run) => {
    if (now() > until) return void unread++;
    try {
      const jobs = JSON.parse(await api(`repos/${repo}/actions/runs/${run.id}/jobs?filter=latest&per_page=100`)).jobs;
      for (const job of jobs.filter((j) => BAD.has(j.conclusion) && j.name !== "ci-ok")) {
        const found = testNames(await api(`repos/${repo}/actions/jobs/${job.id}/logs`));
        for (const name of found) failures.push({ name: plain(name), branch: run.head_branch, pr: run.pull_requests?.[0]?.number });
      }
    } catch {
      unread++;
    }
  });
  return { failures, runs: runs.length, unread };
}

const ghText = (path) =>
  new Promise((resolve, reject) =>
    execFile("gh", ["api", path], { maxBuffer: 64 * 1024 * 1024, timeout: 30_000 }, (e, out) => (e ? reject(e) : resolve(out))),
  );

/** Nestabilni poslovi na mainu, iz izlaza ci-nestabilni.mjs. */
const flakyJobs = (repo) =>
  new Promise((resolve) =>
    execFile(process.execPath, [NESTABILNI, "--repo", repo, "--branch", "main", "--runs", "15", "--json"], { maxBuffer: 16 * 1024 * 1024, timeout: DEADLINE_MS }, (e, out) => {
      try {
        resolve(JSON.parse(out).flakyByJob);
      } catch {
        resolve(null);
      }
    }),
  );

export async function main(argv, { api = ghText, flaky = flakyJobs, now = Date.now, out = console.log, lessons = readLessons() } = {}) {
  const opts = parseArgs(argv);
  if (opts.podrucje) {
    const lines = reading(lessons, opts.podrucje);
    out(lines.length ? lines.join("\n") : `nema pouka za čitanje u području ${opts.podrucje}`);
    return 0;
  }
  const since = new Date(now() - opts.dana * 86_400_000).toISOString().replace(/\.\d+Z$/, "Z");
  const until = now() + DEADLINE_MS;
  let unread = false;
  const reports = await Promise.all(opts.repos.map(async (repo) => {
    const lines = [`## ${repo} (od ${since.slice(0, 10)})`];
    const [talk, ci, jobs] = await Promise.all([
      comments(repo, since, api).catch(() => null),
      ciFailures(repo, since, api, until, now).catch(() => null),
      flaky(repo),
    ]);
    if (talk) lines.push(...causeReport(verdicts(talk.all), lessons), ...(talk.cut ? ["  (komentara je više nego što je pročitano; smanji --dana)"] : []));
    else lines.push("presude: NIJE PROČITANO");
    if (ci) lines.push(...testReport(ci.failures, lessons), ...(ci.unread ? [`  (nepročitanih runova: ${ci.unread} od ${ci.runs})`] : []));
    else lines.push("CI: NIJE PROČITAN");
    const unstable = jobs && Object.entries(jobs);
    if (!jobs) lines.push("nestabilni poslovi: NIJE PROČITANO");
    else if (unstable.length) lines.push(`nestabilni poslovi na mainu: ${unstable.map(([j, n]) => `${j} ${n}×`).join(", ")}`);
    if (!talk || !ci || !jobs) unread = true;
    return lines.join("\n");
  }));
  out(reports.join("\n\n"));
  return unread ? 2 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main(process.argv.slice(2)).then(
    (code) => (process.exitCode = code),
    (e) => {
      console.error(`pouke: ${e.message}`);
      process.exitCode = 2;
    },
  );
}
