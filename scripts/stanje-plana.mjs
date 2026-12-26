// Živo stanje za docs/plan: glave repozitorija, otvoreni PR-ovi, spremnost staginga i odluke
// iz PLAN.md §8 koje kasne ili navode zatvoren PR. Piše se samo ono što se može pročitati;
// tekst plana i odluke i dalje mijenja čovjek kroz PR.
// Upotreba: node scripts/stanje-plana.mjs [--objavi]
//   bez zastavice ispisuje STANJE.md, a s njom ga sprema na granu `stanje` ovog repozitorija.
// Okolina: GITHUB_TOKEN, GITHUB_API_URL (neobavezno).
// Izlaz: 0 u redu, 2 kad se nijedan repozitorij ne može pročitati ili objava ne uspije.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const REPO = "ductura/.github";
export const BRANCH = "stanje";
export const FILE = "STANJE.md";
export const READY_URL = "https://ductura-staging.vercel.app/api/v1/ready";
const CAPABILITIES = ["database", "storage", "signing"];
const PAGE = 100;
const MAX_PAGES = 20;

/** Client for the GitHub REST API; an error carries the status, never the token. */
export function githubApi(token, base = "https://api.github.com", fetchFn = fetch) {
  return async (path, { method = "GET", body } = {}) => {
    const res = await fetchFn(`${base}/${path}`, {
      method,
      headers: {
        accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) throw Object.assign(new Error(`${method} ${path}: HTTP ${res.status}`), { status: res.status });
    return res.json();
  };
}

/** Head of the default branch and the number of open pull requests, drafts apart. */
export async function readRepo(api, org, name) {
  const { default_branch: branch } = await api(`repos/${org}/${name}`);
  const head = await api(`repos/${org}/${name}/commits/${encodeURIComponent(branch)}`);
  let open = 0;
  let drafts = 0;
  for (let page = 1; page <= MAX_PAGES; page++) {
    const list = await api(`repos/${org}/${name}/pulls?state=open&per_page=${PAGE}&page=${page}`);
    open += list.length;
    drafts += list.filter((p) => p.draft).length;
    if (list.length < PAGE) return { name, branch, sha: head.sha, open, drafts };
  }
  throw new Error(`${name}: more than ${PAGE * MAX_PAGES} open pull requests`);
}

/** Readiness of staging; anything but a clear answer is "nepoznato", never "ok". */
export async function readStaging(fetchFn = fetch, url = READY_URL) {
  try {
    // A sleeping service needs time to wake up.
    const res = await fetchFn(url, { signal: AbortSignal.timeout(90_000) });
    const { capabilities } = await res.json();
    return CAPABILITIES.map((name) => {
      const v = capabilities?.[name];
      return [name, typeof v === "string" && /^[a-z_]{1,30}$/.test(v) ? v : "nepoznato"];
    });
  } catch {
    return CAPABILITIES.map((name) => [name, "nepoznato"]);
  }
}

/** Rows of the table in "## 8." of PLAN.md: the decision and its deadline. */
export function decisions(plan) {
  const section = /^## 8\. .*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(plan)?.[1];
  if (!section) throw new Error("PLAN.md has no section 8");
  const rows = section
    .split("\n")
    .filter((l) => l.startsWith("|"))
    .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()))
    .filter((c) => c.length === 2 && c[0] !== "Odluka" && !/^-+$/.test(c[0]));
  if (rows.length === 0) throw new Error("PLAN.md section 8 has no decisions");
  return rows.map(([text, due]) => ({ text, due }));
}

/** A full Croatian date ("15. 1. 2027.") as YYYY-MM-DD; null when there is none. */
export function dueDate(text) {
  const m = /(?<!\d)(\d{1,2})\. ?(\d{1,2})\. ?(\d{4})\./.exec(text);
  return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : null;
}

export const citedPulls = (text) => [...new Set([...text.matchAll(/(?<![\w/])#(\d{1,6})\b/g)].map((m) => Number(m[1])))];

/** Decisions that need a person's look: past their date, or citing a closed pull request of this repository. */
export async function warnings(api, rows, today) {
  const out = [];
  for (const { text, due } of rows) {
    const date = dueDate(due);
    if (date && date < today) out.push(`Rok je prošao (${due}): ${text}`);
    for (const n of citedPulls(text)) {
      try {
        if ((await api(`repos/${REPO}/pulls/${n}`)).state === "closed") out.push(`PR #${n} je zatvoren, a odluka ga navodi: ${text}`);
      } catch {
        out.push(`PR #${n} nije se mogao provjeriti: ${text}`);
      }
    }
  }
  return out;
}

export function render({ now, repos, staging, rows, notes }) {
  const time = `${now.toISOString().slice(0, 16).replace("T", " ")} UTC`;
  return [
    "# Ductura: živo stanje",
    "",
    `Generirano ${time} skriptom \`scripts/stanje-plana.mjs\`. Ne uređuje se ručno. Pravila i odluke su u [PLAN.md](https://github.com/${REPO}/blob/main/docs/plan/PLAN.md).`,
    "",
    "## Staging",
    "",
    "| Servis | Stanje |",
    "|---|---|",
    ...staging.map(([k, v]) => `| ${k} | ${v} |`),
    "",
    "`ok` znači da je servis spreman, a ne da tokovi A01–A10 prolaze.",
    "",
    "## Repozitoriji",
    "",
    "| Repo | Grana | Glava | Otvoreni PR-ovi | Od toga nacrti |",
    "|---|---|---|---|---|",
    ...repos.map((r) => (r.error ? `| ${r.name} | nije pročitano | | | |` : `| ${r.name} | \`${r.branch}\` | \`${r.sha.slice(0, 12)}\` | ${r.open} | ${r.drafts} |`)),
    "",
    "## Odluke koje čekaju Daniela",
    "",
    "| Odluka | Rok |",
    "|---|---|",
    ...rows.map((r) => `| ${r.text} | ${r.due} |`),
    "",
    "## Što u planu treba pogledati",
    "",
    ...(notes.length ? notes.map((n) => `- ${n}`) : ["Ništa: nijedan rok nije prošao i nijedna odluka ne navodi zatvoren PR."]),
    "",
  ].join("\n");
}

/** Saves the text on the branch of its own; the branch starts without history and holds only this file. */
export async function publish(api, text, message) {
  const base = `repos/${REPO}`;
  let parent = null;
  try {
    parent = (await api(`${base}/git/ref/heads/${BRANCH}`)).object.sha;
  } catch (e) {
    if (e.status !== 404) throw e;
  }
  const tree = await api(`${base}/git/trees`, { method: "POST", body: { tree: [{ path: FILE, mode: "100644", type: "blob", content: text }] } });
  const commit = await api(`${base}/git/commits`, { method: "POST", body: { message, tree: tree.sha, parents: parent ? [parent] : [] } });
  if (parent) await api(`${base}/git/refs/heads/${BRANCH}`, { method: "PATCH", body: { sha: commit.sha, force: false } });
  else await api(`${base}/git/refs`, { method: "POST", body: { ref: `refs/heads/${BRANCH}`, sha: commit.sha } });
  return commit.sha;
}

export async function collect({ api, fetchFn = fetch, now = new Date(), root = ROOT }) {
  const { org, repos: listed } = JSON.parse(readFileSync(join(root, "drift", "expected.json"), "utf8"));
  const rows = decisions(readFileSync(join(root, "docs", "plan", "PLAN.md"), "utf8"));
  const repos = [];
  for (const { name } of listed) {
    try {
      repos.push(await readRepo(api, org, name));
    } catch (e) {
      console.error(`::warning::${e.message}`);
      repos.push({ name, error: true });
    }
  }
  if (repos.every((r) => r.error)) throw new Error("no repository could be read");
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Zagreb" }).format(now);
  return render({ now, repos, staging: await readStaging(fetchFn), rows, notes: await warnings(api, rows, today) });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const args = process.argv.slice(2);
    if (args.some((a) => a !== "--objavi")) throw new Error("usage: node scripts/stanje-plana.mjs [--objavi]");
    const api = githubApi(process.env.GITHUB_TOKEN, process.env.GITHUB_API_URL);
    const text = await collect({ api });
    if (args.length) console.log(`Objavljeno: ${await publish(api, text, "docs: refresh the live status")}`);
    else process.stdout.write(text);
  } catch (e) {
    console.error(`::error::${e.message}`);
    process.exitCode = 2;
  }
}
