// Stanje PR-ova za orkestratora u oblaku, bez modela. Samo čita GitHub kroz `gh api`.
// Ispisuje po jedan redak za svaki PR kojem se stanje promijenilo, a bez novosti ne
// ispisuje ništa. Tako se model budi samo kad postoji odluka.
//
// Upotreba:
//   node scripts/oblak-stanje.mjs --repo ductura/Institution_front_web_chrome \
//     [--grane claude/student-,claude/editor-] [--pr 3104,3108] [--stanje <datoteka>] [--sve]
// --stanje: datoteka s prošlim stanjem (zadano u privremenoj mapi). --sve: ispiši i nepromijenjeno.
//
// SPOJI znači: izvan nacrta, bez sukoba, zadnji `ci-ok` zelen na glavi, a za critical i
// ODOBRENO na istoj glavi. Neriješene niti i QA skripta ne provjerava.
import { execFile } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const ghApi = async (path) =>
  JSON.parse((await run("gh", ["api", path], { maxBuffer: 64 * 1024 * 1024 })).stdout);

export function parseArgs(argv) {
  const opts = { repo: "", grane: [], pr: [], stanje: "", sve: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--sve") {
      opts.sve = true;
      continue;
    }
    if (!["--repo", "--grane", "--pr", "--stanje"].includes(a)) throw new Error(`Nepoznat argument ${a}`);
    const v = argv[++i];
    if (v === undefined || v.startsWith("--")) throw new Error(`${a} traži vrijednost`);
    if (a === "--grane") opts.grane = v.split(",").filter(Boolean);
    else if (a === "--pr") opts.pr = v.split(",").map(Number);
    else opts[a.slice(2)] = v;
  }
  if (!/^[\w.-]+\/[\w.-]+$/.test(opts.repo)) throw new Error("--repo traži oblik vlasnik/repo");
  if (opts.pr.some((n) => !Number.isInteger(n) || n < 1)) throw new Error("--pr traži brojeve");
  return opts;
}

/** Zadnji `ci-ok` na glavi: zelen, crven, u tijeku ili ga nema. */
export function ciState(checkRuns) {
  const last = checkRuns
    .filter((c) => c.name === "ci-ok")
    .sort((a, b) => b.id - a.id)[0];
  if (!last) return "nema";
  if (last.status !== "completed") return "traje";
  return last.conclusion === "success" ? "zelen" : "crven";
}

export function riskOf(body) {
  const risk = /^\W*Risk\W*:\W*([a-z]+)/im.exec(body ?? "")?.[1]?.toLowerCase();
  // Bez poznatog rizika PR se tretira kao kritičan.
  return ["low", "standard", "medium", "normal"].includes(risk) ? "standard" : "critical";
}

/** Zadnja presuda člana repozitorija koja navodi punu trenutačnu glavu; repo je javan, pa se tuđi komentari ne broje. */
export function verdictFor(comments, head) {
  const verdicts = comments
    .filter((c) => ["OWNER", "MEMBER", "COLLABORATOR"].includes(c.author_association) && c.body?.includes(head))
    .map((c) => /^\W*PRESUDA\W*:\W*(ODOBRENO|TRAŽI IZMJENE)/im.exec(c.body)?.[1]?.toUpperCase())
    .filter(Boolean);
  return verdicts.at(-1) ?? "nema";
}

export function decide({ draft, mergeable, ci, risk, verdict }) {
  if (mergeable === "dirty") return "SUKOB";
  if (verdict === "TRAŽI IZMJENE") return "TRAŽI IZMJENE";
  if (draft) return "NACRT";
  if (ci === "crven") return "CI CRVEN";
  if (ci !== "zelen") return "ČEKA CI";
  // GitHub stanje spajanja računa naknadno; dok nije poznato, ne tvrdi se da je spremno.
  if (!["clean", "unstable"].includes(mergeable)) return "ČEKA GITHUB";
  if (risk === "critical" && verdict !== "ODOBRENO") return "TREBA PREGLED";
  return "SPOJI";
}

/** Redci samo za ono što se promijenilo, uključujući PR-ove koji više nisu otvoreni. */
export function changes(before, now, all = false) {
  const lines = [];
  for (const [n, p] of Object.entries(now)) {
    const old = before[n];
    if (!all && old?.state === p.state && old?.head === p.head) continue;
    const from = old && old.state !== p.state ? ` (prije ${old.state})` : "";
    const failed = p.failed?.length ? ` | pada: ${p.failed.slice(0, 3).join(", ")}` : "";
    lines.push(`#${n} ${p.state}${from} | ${p.head.slice(0, 8)} | ${p.title.slice(0, 70)}${failed}`);
  }
  for (const n of Object.keys(before)) if (!now[n]) lines.push(`#${n} ZATVOREN ILI SPOJEN`);
  return lines;
}

async function readPr(api, repo, number) {
  const pr = await api(`repos/${repo}/pulls/${number}`);
  const head = pr.head.sha;
  const [checks, comments] = await Promise.all([
    pages(api, `repos/${repo}/commits/${head}/check-runs`, "check_runs"),
    pages(api, `repos/${repo}/issues/${number}/comments`),
  ]);
  const ci = ciState(checks);
  const state = decide({
    draft: pr.draft,
    mergeable: pr.mergeable_state,
    ci,
    risk: riskOf(pr.body),
    verdict: verdictFor(comments, head),
  });
  const failed =
    state === "CI CRVEN"
      ? [...new Set(checks.filter((c) => c.conclusion === "failure" && c.name !== "ci-ok").map((c) => c.name))]
      : [];
  return { state, head, title: pr.title, failed };
}

/** Čita sve stranice; `gh --paginate` se ovdje može tiho zaustaviti nakon prve. */
export async function pages(api, path, key) {
  const all = [];
  for (let page = 1; ; page++) {
    const data = await api(`${path}?per_page=100&page=${page}`);
    const items = key ? data[key] : data;
    all.push(...items);
    if (items.length < 100) return all;
  }
}

export async function collect(api, { repo, grane, pr }) {
  const open = await pages(api, `repos/${repo}/pulls`);
  const wanted = open.filter(
    (p) =>
      (!grane.length && !pr.length) ||
      pr.includes(p.number) ||
      grane.some((g) => p.head.ref.startsWith(g)),
  );
  const now = {};
  for (let i = 0; i < wanted.length; i += 8)
    await Promise.all(
      wanted.slice(i, i + 8).map(async (p) => {
        now[p.number] = await readPr(api, repo, p.number);
      }),
    );
  return now;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const file = opts.stanje || join(tmpdir(), `oblak-stanje-${opts.repo.replace("/", "-")}.json`);
  const before = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  const now = await collect(ghApi, opts);
  const lines = changes(before, now, opts.sve);
  writeFileSync(file, JSON.stringify(now));
  if (lines.length) console.log(lines.join("\n"));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((e) => {
    console.error(`oblak-stanje: ${e.message}`);
    process.exitCode = 1;
  });
