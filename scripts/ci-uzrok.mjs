// Zašto je CI pao, u najviše 15 redaka: posao, korak, test, prva greška i redak.
// Čita samo GitHub API preko `gh api`; ništa ne mijenja i ne ponavlja run.
//
//   node scripts/ci-uzrok.mjs --pr 384 [--repo ductura/.github]
//   node scripts/ci-uzrok.mjs --run 52870425189
//   node scripts/ci-uzrok.mjs --job 163674219064
//
// Izlaz 0: ispisano (ili nema pada). Izlaz 1: ne može se pročitati. Izlaz 2: krive opcije.
// Prepoznaje ispis alata node:test, vitest, Playwright i Python unittest; za ostalo
// ispisuje zadnje retke prije pada i to kaže. Adrese i vrijednosti nalik tajnama briše.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export const MAX_LINES = 15;
const WIDTH = 160;
const BAD = new Set(["failure", "timed_out", "startup_failure", "action_required"]);

export function redact(text) {
  return text
    .replace(/\bhttps?:\/\/[^\s'")\]]+/g, "<adresa>")
    .replace(/\b[\w-]+(\.[\w-]+)*\.(vercel\.app|netlify\.app|workers\.dev|pages\.dev)\b[^\s'")\]]*/g, "<adresa>")
    .replace(/\b(gh[pousr]_\w{16,}|github_pat_\w{20,}|sk-[\w-]{16,}|eyJ[\w-]{10,}\.[\w-]+\.[\w-]+)/g, "<tajna>")
    .replace(/\b([A-Z0-9_]*(TOKEN|SECRET|PASSWORD|API_KEY|DATABASE_URL)[A-Z0-9_]*)\s*[=:]\s*\S+/g, "$1=<tajna>");
}

/** Log posla bez vremenskih oznaka, boja i putanje runnera. */
export function cleanLog(log) {
  return log.split("\n").map((l) =>
    l.replace(/^\uFEFF?\d{4}-\d\d-\d\dT[\d:.]+Z ?/, "")
      // eslint-disable-next-line no-control-regex
      .replace(/\u001b\[[0-9;]*m/g, "")
      .replace(/(file:\/\/)?\/home\/runner\/work\/[^/\s]+\/[^/\s]+\//g, "")
      .replace(/\r$/, ""));
}

const stripMs = (s) => s.replace(/\s*\(\d+(\.\d+)?m?s\)\s*$/, "");
const where = (lines) => {
  for (const l of lines) {
    if (/node:internal|node_modules/.test(l)) continue;
    const m = l.match(/(?:\(|\s|^)([\w./-]+\.(?:[cm]?[jt]sx?|py)):(\d+)(?::\d+)?\)?/) ?? l.match(/File "([^"]+\.py)", line (\d+)/);
    if (m) return `${m[1]}:${m[2]}`;
  }
  return null;
};
const message = (lines) => {
  const body = lines.map((l) => l.trim()).filter((l) => l && !/^(at |[{}]$|(generatedMessage|code|actual|expected|operator|diff):)/.test(l));
  const i = body.findIndex((l) => /(Error|Exception|expect\()\b|^\w*Error[ :[]/.test(l));
  return i < 0 ? (body[0] ?? null) : body.slice(i, i + 2).join(" ").replace(/\s*\{$/, "");
};

function nodeTest(lines) {
  const start = lines.findIndex((l) => /^✖ failing tests:/.test(l));
  if (start < 0) return [];
  const found = [];
  for (let i = start + 1; i < lines.length; i++) {
    const at = lines[i].match(/^test at (.+?):(\d+):\d+$/);
    if (!at) continue;
    const name = stripMs((lines[i + 1] ?? "").replace(/^\s*✖\s*/, ""));
    const block = [];
    for (let j = i + 2; j < lines.length && !/^test at |^##\[/.test(lines[j]); j++) block.push(lines[j]);
    found.push({ name, at: where(block) ?? `${at[1]}:${at[2]}`, error: message(block) });
  }
  return found;
}

// Blokovi koji počinju zaglavljem pada i traju do sljedećeg zaglavlja.
function blocks(lines, header, nameOf) {
  const found = new Map();
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(header);
    if (!m) continue;
    const block = [];
    for (let j = i + 1; j < lines.length && j < i + 60 && !header.test(lines[j]) && !/^##\[/.test(lines[j]); j++) block.push(lines[j]);
    const name = nameOf(m);
    if (!found.has(name)) found.set(name, { name, at: where(block) ?? where([name]), error: message(block.filter((l) => !/^\s*(Traceback|File "|-{5,}|={5,}|─|⎯)/.test(l))) });
  }
  return [...found.values()];
}

export function parseFailures(log) {
  const lines = cleanLog(log);
  const node = nodeTest(lines);
  if (node.length) return { tool: "node:test", failures: node };
  const tools = [
    ["vitest", /^\s*FAIL\s+(\S+\.[cm]?[jt]sx?(?:\s+>.*)?)$/, (m) => m[1].trim()],
    ["playwright", /^\s+\d+\) (?:\[[^\]]+\] › )?(.+? › .+?)\s*[─-]*$/, (m) => m[1].trim()],
    ["unittest", /^(?:FAIL|ERROR): (.+)$/, (m) => m[1].trim()],
  ];
  for (const [tool, header, nameOf] of tools) {
    const failures = blocks(lines, header, nameOf);
    if (failures.length) return { tool, failures };
  }
  const end = lines.findIndex((l) => /^##\[error\]Process completed with exit code/.test(l));
  const tail = (end < 0 ? lines : lines.slice(0, end))
    .filter((l) => l.trim() && !/^##\[(group|endgroup)\]/.test(l))
    .slice(-6);
  return { tool: null, failures: [], tail };
}

const cut = (s) => (s.length > WIDTH ? `${s.slice(0, WIDTH - 1)}…` : s);

/** jobs: [{name, step, log|null, reason?}] → najviše MAX_LINES redaka. */
export function render(title, jobs) {
  const out = [title];
  if (!jobs.length) out.push("Nijedan posao nije pao.");
  const perJob = Math.max(2, Math.floor((MAX_LINES - 1) / Math.max(1, jobs.length)));
  for (const job of jobs) {
    const rows = [`${job.name}${job.step ? ` · korak „${job.step}”` : ""}`];
    if (job.log === null) rows.push(`  log nedostupan: ${job.reason ?? "nepoznat razlog"}`);
    else {
      const { tool, failures, tail } = parseFailures(job.log);
      if (tool) {
        const shown = Math.max(1, Math.floor((perJob - 1) / 2));
        for (const f of failures.slice(0, shown)) {
          rows.push(`  ✖ ${f.name}${f.at ? ` (${f.at})` : ""}`);
          if (f.error) rows.push(`    ${f.error}`);
        }
        if (failures.length > shown) rows[0] += ` · padova: ${failures.length}, prikazano: ${shown}`;
      } else {
        rows[0] += " · test nije prepoznat, zadnji retci:";
        rows.push(...tail.slice(-(perJob - 1)).map((l) => `  ${l.trim()}`));
      }
    }
    out.push(...rows.slice(0, perJob));
  }
  const lines = out.map((l) => cut(redact(l)));
  if (lines.length <= MAX_LINES) return lines;
  return [...lines.slice(0, MAX_LINES - 1), `… još poslova: pokreni s --job <id>`];
}

export function parseArgs(argv) {
  const opts = { repo: "{owner}/{repo}" };
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i].replace(/^--/, "");
    const value = argv[i + 1];
    if (!argv[i].startsWith("--") || !["pr", "run", "job", "repo"].includes(key)) throw new Error(`nepoznata opcija ${argv[i]}`);
    if (!value || value.startsWith("--")) throw new Error(`${argv[i]} traži vrijednost`);
    if (key !== "repo" && !/^\d+$/.test(value)) throw new Error(`${argv[i]} traži broj`);
    opts[key] = value;
  }
  if (["pr", "run", "job"].filter((k) => opts[k]).length !== 1) throw new Error("zadaj točno jedno: --pr, --run ili --job");
  return opts;
}

const gh = (path) => execFileSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
const reasonOf = (e) => (String(e.stderr || e.message).replace(/^gh: /, "").match(/HTTP \d{3}[^\n]*|[^\n]+/) ?? ["nepoznata greška"])[0].trim();

export function collect(opts, api = gh) {
  const base = `repos/${opts.repo}`;
  const json = (path) => JSON.parse(api(path));
  const withLog = (job) => {
    const step = job.steps?.find((s) => BAD.has(s.conclusion))?.name ?? null;
    try {
      return { name: job.name, step, log: api(`${base}/actions/jobs/${job.id}/logs`) };
    } catch (e) {
      return { name: job.name, step, log: null, reason: reasonOf(e) };
    }
  };
  if (opts.job) {
    const job = json(`${base}/actions/jobs/${opts.job}`);
    return { title: `posao ${opts.job}: ${job.conclusion ?? job.status}`, jobs: BAD.has(job.conclusion) ? [withLog(job)] : [] };
  }
  // ci-ok samo zbraja ostale poslove; sam po sebi nije uzrok.
  const failed = (jobs) => {
    const bad = jobs.filter((j) => BAD.has(j.conclusion));
    const real = bad.filter((j) => j.name !== "ci-ok");
    return real.length ? real : bad;
  };
  const list = (path, key) => {
    const all = [];
    for (let page = 1; page <= 10; page++) {
      const items = json(`${path}${path.includes("?") ? "&" : "?"}per_page=100&page=${page}`)[key];
      all.push(...items);
      if (items.length < 100) break;
    }
    return all;
  };
  if (opts.run) {
    const jobs = list(`${base}/actions/runs/${opts.run}/jobs?filter=latest`, "jobs");
    const open = jobs.filter((j) => j.status !== "completed").length;
    return { title: `run ${opts.run}${open ? ` (još teče poslova: ${open})` : ""}`, jobs: failed(jobs).map(withLog) };
  }
  const head = json(`${base}/pulls/${opts.pr}`).head.sha;
  const checks = list(`${base}/commits/${head}/check-runs?filter=latest`, "check_runs");
  const open = checks.filter((c) => c.status !== "completed").length;
  const jobs = failed(checks).map((c) => {
    if (c.app?.slug !== "github-actions") return { name: c.name, step: null, log: null, reason: "provjera nije GitHub Actions posao" };
    try {
      return withLog(json(`${base}/actions/jobs/${c.id}`));
    } catch (e) {
      return { name: c.name, step: null, log: null, reason: reasonOf(e) };
    }
  });
  const state = checks.length ? (open ? ` (još teče provjera: ${open})` : "") : " (nema nijedne provjere)";
  return { title: `PR #${opts.pr} @ ${head.slice(0, 7)}${state}`, jobs };
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error(`ci-uzrok: ${e.message}`);
    process.exit(2);
  }
  try {
    const { title, jobs } = collect(opts);
    console.log(render(title, jobs).join("\n"));
  } catch (e) {
    console.error(`ci-uzrok: nije se dalo pročitati: ${redact(reasonOf(e))}`);
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
