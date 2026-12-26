// Stanje PR-ova za orkestratora u oblaku, bez modela. Samo čita GitHub kroz `gh api`.
// Ispisuje po jedan redak za svaki PR kojem se stanje promijenilo, a bez novosti ne
// ispisuje ništa. Tako se model budi samo kad postoji odluka.
//
// Upotreba:
//   node scripts/oblak-stanje.mjs --repo ductura/Institution_front_web_chrome \
//     [--grane claude/student-,claude/editor-] [--pr 3104,3108] [--stanje <datoteka>] [--sve]
//   … --cekaj <minuta>   čeka bez modela i završi čim neki PR traži odluku ili sesija javi na kanal
//   … --spoji 3104       spoji taj PR (squash, točna glava) samo ako je SPOJI i nema otvorenih niti
//   … --kanal vlasnik/repo#broj --uloge STUDENT-A,STUDENT-B   prati i kratke javke sesija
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
export const ghApi = async (path) =>
  JSON.parse((await run("gh", ["api", path], { maxBuffer: 64 * 1024 * 1024 })).stdout);

export function parseArgs(argv) {
  const opts = { repo: "", grane: [], pr: [], stanje: "", sve: false, cekaj: 0, spoji: 0, kanal: "", uloge: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--sve") {
      opts.sve = true;
      continue;
    }
    if (!["--repo", "--grane", "--pr", "--stanje", "--cekaj", "--spoji", "--kanal", "--uloge"].includes(a)) throw new Error(`Nepoznat argument ${a}`);
    const v = argv[++i];
    if (v === undefined || v.startsWith("--")) throw new Error(`${a} traži vrijednost`);
    if (a === "--grane") opts.grane = v.split(",").filter(Boolean);
    else if (a === "--uloge") opts.uloge = v.split(",").filter(Boolean);
    else if (a === "--cekaj" || a === "--spoji") {
      const n = Number(v);
      if (!Number.isInteger(n) || n < 1) throw new Error(`${a} traži cijeli broj veći od 0`);
      opts[a.slice(2)] = n;
    } else if (a === "--pr") opts.pr = v.split(",").map(Number);
    else opts[a.slice(2)] = v;
  }
  if (!/^[\w.-]+\/[\w.-]+$/.test(opts.repo)) throw new Error("--repo traži oblik vlasnik/repo");
  if (opts.pr.some((n) => !Number.isInteger(n) || n < 1)) throw new Error("--pr traži brojeve");
  if (opts.kanal && !/^[\w.-]+\/[\w.-]+#\d+$/.test(opts.kanal)) throw new Error("--kanal traži oblik vlasnik/repo#broj");
  if (opts.kanal && !opts.uloge.length) throw new Error("--kanal traži i --uloge");
  return opts;
}

/** Zadnji `ci-ok` na glavi: zelen, crven, u tijeku ili ga nema. */
export function ciState(checkRuns) {
  const last = checkRuns
    .filter((c) => c.name === "ci-ok")
    .sort((a, b) => b.id - a.id)[0];
  if (!last) return "nema";
  if (last.status !== "completed") return "traje";
  if (last.conclusion === "success") return "zelen";
  // `ci-ok` završava zadnji: ako još nešto čeka, crven je od otkazanog pokretanja, a novo tek kreće.
  return checkRuns.some((c) => c.status !== "completed") ? "traje" : "crven";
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
  if (verdict === "TRAŽI IZMJENE") return "TRAŽI IZMJENE";
  // Nacrt je u rukama pisca, pa ni njegov sukob ne traži odluku.
  if (draft) return "NACRT";
  if (mergeable === "dirty") return "SUKOB";
  // GitHub stanje spajanja računa naknadno; dok nije poznato, ništa se ne tvrdi.
  if (mergeable === "unknown") return "ČEKA GITHUB";
  if (ci === "crven") return "CI CRVEN";
  if (ci !== "zelen") return "ČEKA CI";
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
  // Neovisno o stanju: dok GitHub računa spajanje, puni prolaz i dalje zauzima strojeve. PR u sukobu ga ne dobiva.
  const running = !pr.draft && (ci === "traje" || (ci === "nema" && pr.mergeable_state !== "dirty"));
  return { state, head, title: pr.title, failed, running, ref: pr.head.ref };
}

/** Čita sve stranice; `gh --paginate` se ovdje može tiho zaustaviti nakon prve. */
export async function pages(api, path, key, query = "") {
  const all = [];
  for (let page = 1; ; page++) {
    const data = await api(`${path}?per_page=100&page=${page}${query}`);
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

/** Stanja zbog kojih se model budi; ostala samo čekaju. */
export const DECISIONS = ["SPOJI", "CI CRVEN", "SUKOB", "TREBA PREGLED", "TRAŽI IZMJENE"];

export function needsDecision(before, now) {
  return Object.entries(now).some(
    ([n, p]) => DECISIONS.includes(p.state) && (before[n]?.state !== p.state || before[n]?.head !== p.head),
  );
}

/** Javke koje ne traže odluku pa zbog njih model ne treba buditi. */
const QUIET = /·\s*(POČETAK|PREUZETO)\b/;

/** Prvi redak svake nove javke zadanih uloga (`ULOGA · RIJEČ`), bez ostatka komentara. */
export function reports(comments, roles, lastId) {
  return comments
    .filter((c) => c.id > lastId && ["OWNER", "MEMBER", "COLLABORATOR"].includes(c.author_association))
    .map((c) => ({ id: c.id, line: (c.body ?? "").split("\n")[0].replace(/[*#]/g, "").trim().slice(0, 100) }))
    .filter((c) => roles.some((r) => c.line.startsWith(`${r} `)));
}

async function readChannel(api, { kanal, uloge }, seen) {
  if (!kanal) return { lines: [], seen };
  const [, repo, issue] = /^(.+)#(\d+)$/.exec(kanal);
  const comments = await pages(api, `repos/${repo}/issues/${issue}/comments`, undefined, `&since=${seen.at}`);
  const found = reports(comments, uloge, seen.id);
  const last = comments.at(-1);
  return {
    lines: found.map((c) => `kanal c.${c.id}: ${c.line}`),
    seen: last ? { id: Math.max(seen.id, last.id), at: last.updated_at } : seen,
  };
}

/** Spaja samo ono što je sada spremno, i to točno glavu koja je provjerena; `head` traži baš tu glavu. */
export async function merge(api, put, repo, number, head = "") {
  const pr = await readPr(api, repo, number);
  if (head && pr.head !== head) return `#${number} NIJE SPOJEN: nova glava`;
  if (pr.state !== "SPOJI") return `#${number} NIJE SPOJEN: ${pr.state}`;
  const threads = await api(`repos/${repo}/pulls/${number}/ccr/review_threads`);
  // Oblik odgovora nije zajamčen: bez jasnog popisa niti ne spaja se.
  const list = Array.isArray(threads) ? threads : threads?.review_threads ?? threads?.threads;
  if (!Array.isArray(list)) return `#${number} NIJE SPOJEN: niti se ne mogu pročitati`;
  if (list.some((t) => (t.resolved ?? t.isResolved ?? t.is_resolved) !== true)) return `#${number} NIJE SPOJEN: otvorene niti`;
  const done = await put(`repos/${repo}/pulls/${number}/merge`, { merge_method: "squash", sha: pr.head });
  return done.merged ? `#${number} SPOJEN ${done.sha.slice(0, 8)}` : `#${number} NIJE SPOJEN: ${done.message}`;
}

export const ghPut = async (path, fields) =>
  JSON.parse(
    (await run("gh", ["api", "-X", "PUT", path, ...Object.entries(fields).flatMap(([k, v]) => ["-f", `${k}=${v}`])]))
      .stdout,
  );

const EVERY_MS = 120_000;
const MAX_FAILURES = 5;

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.spoji) {
    const line = await merge(ghApi, ghPut, opts.repo, opts.spoji);
    console.log(line);
    if (!line.includes(" SPOJEN ") || line.includes("NIJE")) process.exitCode = 1;
    return;
  }
  const file = opts.stanje || join(tmpdir(), `oblak-stanje-${opts.repo.replace("/", "-")}.json`);
  const saved = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  const before = saved.pr ?? {};
  let seen = saved.kanal ?? { id: 0, at: new Date().toISOString() };
  const until = Date.now() + opts.cekaj * 60_000;
  const said = [];
  for (let failures = 0; ; ) {
    try {
      const now = await collect(ghApi, opts);
      const channel = await readChannel(ghApi, opts, seen);
      failures = 0;
      seen = channel.seen;
      said.push(...channel.lines);
      if (!opts.cekaj || said.some((l) => !QUIET.test(l)) || needsDecision(before, now) || Date.now() >= until) {
        const lines = [...changes(before, now, opts.sve), ...said];
        writeFileSync(file, JSON.stringify({ pr: now, kanal: seen }));
        if (lines.length) console.log(lines.join("\n"));
        return;
      }
    } catch (e) {
      // Kratak prekid mreže ne prekida čekanje; trajan se javlja.
      if (!opts.cekaj || ++failures >= MAX_FAILURES) throw e;
    }
    await new Promise((r) => setTimeout(r, EVERY_MS));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((e) => {
    console.error(`oblak-stanje: ${e.message}`);
    process.exitCode = 1;
  });
