#!/usr/bin/env node
/**
 * Sažetak PR-a za čitanje umjesto cijelog diffa: datoteke po području, kritične, izvan kartice.
 * Diff kritičnih datoteka ispisuje se cijeli (ili u datoteku s --diff), nikad skraćen.
 * Kritično se prepoznaje po putanji (pravila §4), zato to nije dokaz da ostalo nije kritično.
 *
 *   node scripts/pr-sazetak.mjs <broj> [--repo ductura/web] [--kartica "src/a/**,docs/*.md"] [--diff datoteka]
 *
 * Izlaz: 0 ispisano, 1 podaci nedostupni ili nepotpuni, 2 loši argumenti. Ne piše na GitHub.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const RULES = [
  [".github", /^\.github\//],
  ["prijava/sesije", /(^|[/_.-])(auth|login|logout|signin|session|prijav|sesij)/i],
  ["prava/RLS", /(^|[/_.-])(rls|polic(y|ies)|permissions?|roles?|prav(a|o|ima)([/_.-]|$)|access)/i],
  ["migracije", /migrat|migracij|(^|\/)[^/]*\.sql$/i],
  ["evidencija", /(^|[/_.-])(audit|evidenc|ledger|zapis)/i],
  ["predaja", /(^|[/_.-])(submission|submit|handover|predaj)/i],
  ["ugovor/sigurnost", /(^|[/_.-])(contracts?|ugovor|secur|sigurnost|crypto|secrets?)/i],
  ["pravila za agente", /(^|\/)(CLAUDE|AGENTS)\.md$|^docs\/pravila\//],
];

export function criticalReason(path) {
  return RULES.find(([, re]) => re.test(path))?.[0] ?? null;
}

export function globToRegExp(glob) {
  const g = glob.endsWith("/") ? `${glob}**` : glob;
  const src = g.split(/(\*\*\/|\*\*|\*)/).map((p) =>
    p === "**/" ? "(?:.*/)?" : p === "**" ? ".*" : p === "*" ? "[^/]*" : p.replace(/[.+?^${}()|[\]\\]/g, "\\$&"),
  ).join("");
  return new RegExp(`^${src}$`);
}

export function area(path) {
  const parts = path.split("/");
  return parts.length === 1 ? "(korijen)" : parts.slice(0, Math.min(2, parts.length - 1)).join("/");
}

export function redact(text) {
  return text
    .replace(/\bhttps?:\/\/[\w.-]*\.(vercel\.app|netlify\.app|workers\.dev|pages\.dev)\b[^\s'")\]]*/g, "<adresa>")
    .replace(/\b[\w-]+(\.[\w-]+)*\.(vercel\.app|netlify\.app|workers\.dev|pages\.dev)\b[^\s'")\]]*/g, "<adresa>")
    .replace(/\b(gh[pousr]_\w{16,}|github_pat_\w{20,}|sk-[\w-]{16,}|eyJ[\w-]{10,}\.[\w-]+\.[\w-]+)/g, "<tajna>");
}

const names = (f) => [f.filename, f.previous_filename].filter(Boolean);

/** pr i files su REST odgovori za pulls/{n} i pulls/{n}/files. */
export function summarize(pr, files, kartica = []) {
  const scope = kartica.map(globToRegExp);
  const rows = files.map((f) => ({
    ...f,
    reason: names(f).map(criticalReason).find(Boolean) ?? null,
    outside: scope.length > 0 && names(f).some((n) => !scope.some((re) => re.test(n))),
  }));
  const areas = new Map();
  for (const f of rows) {
    const a = areas.get(area(f.filename)) ?? { files: 0, add: 0, del: 0 };
    areas.set(area(f.filename), { files: a.files + 1, add: a.add + f.additions, del: a.del + f.deletions });
  }
  return { pr, rows, areas, scoped: scope.length > 0, missing: Math.max(0, (pr.changed_files ?? rows.length) - rows.length) };
}

const label = (f) =>
  `${f.previous_filename ? `${f.previous_filename} → ` : ""}${f.filename} +${f.additions}/-${f.deletions}`;

export function renderSummary({ pr, rows, areas, scoped, missing }) {
  const out = [
    `PR #${pr.number}: ${pr.title} (${pr.head.sha.slice(0, 7)}${pr.draft ? ", nacrt" : ""})`,
    `Ukupno: ${rows.length} datoteka, +${pr.additions}/-${pr.deletions}`,
  ];
  if (missing) out.push(`NEPOTPUNO: GitHub nije vratio ${missing} datoteka.`);
  out.push("Po području:");
  for (const [name, a] of [...areas].sort((x, y) => y[1].add + y[1].del - x[1].add - x[1].del))
    out.push(`  ${name}: ${a.files} dat. +${a.add}/-${a.del}`);
  const critical = rows.filter((f) => f.reason);
  out.push(critical.length ? `KRITIČNO (${critical.length}):` : "Kritično po putanji: ništa.");
  for (const f of critical) out.push(`  [${f.reason}] ${label(f)}`);
  if (!scoped) out.push("Kartica: nije zadana (--kartica), opseg nije provjeren.");
  else {
    const outside = rows.filter((f) => f.outside);
    out.push(outside.length ? `Izvan kartice (${outside.length}):` : "Izvan kartice: ništa.");
    for (const f of outside) out.push(`  ${label(f)}`);
  }
  return redact(out.join("\n"));
}

/** Cijeli diff svih kritičnih datoteka; kad ga GitHub ne daje, to piše. */
export function renderDiff({ rows }) {
  return redact(rows.filter((f) => f.reason).map((f) =>
    `=== ${label(f)} [${f.reason}]\n${f.patch ?? "DIFF NIJE DOSTUPAN (binarna, prevelika ili samo preimenovana): pregledaj na GitHubu."}`,
  ).join("\n\n"));
}

export function parseArgs(argv) {
  const opts = { repo: "{owner}/{repo}", kartica: [], diff: null, pr: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (["--repo", "--kartica", "--diff"].includes(a)) {
      const v = argv[++i];
      if (!v) throw new Error(`Nedostaje vrijednost za ${a}.`);
      if (a === "--kartica") opts.kartica.push(...v.split(",").map((s) => s.trim()).filter(Boolean));
      else opts[a.slice(2)] = v;
    } else if (/^\d+$/.test(a) && !opts.pr) opts.pr = a;
    else throw new Error(`Nepoznat argument: ${a}`);
  }
  if (!opts.pr) throw new Error("Zadaj broj PR-a.");
  return opts;
}

const gh = (path) =>
  JSON.parse(execFileSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] }));

export function collect(opts, api = gh) {
  const base = `repos/${opts.repo}/pulls/${opts.pr}`;
  const pr = api(base);
  const files = [];
  for (let page = 1; page <= 30; page++) {
    const batch = api(`${base}/files?per_page=100&page=${page}`);
    files.push(...batch);
    if (batch.length < 100) break;
  }
  return summarize(pr, files, opts.kartica);
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exit(2);
  }
  try {
    const data = collect(opts);
    console.log(renderSummary(data));
    const diff = renderDiff(data);
    if (diff && opts.diff) {
      writeFileSync(opts.diff, `${diff}\n`);
      console.log(`Kritični diff (${diff.split("\n").length} redaka) je u ${opts.diff}. Pročitaj ga cijeli.`);
    } else if (diff) console.log(`\n${diff}`);
    if (data.missing) process.exit(1);
  } catch (e) {
    console.error(redact(`Nije dostupno: ${String(e.stderr || e.message).trim().replace(/^gh: /, "")}`));
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
