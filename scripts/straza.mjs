// Straža nad PR-ovima za orkestratora u oblaku, bez modela. Sama spaja ono što je orkestrator
// već pregledao i dopustio, a model budi skupno i samo kad ostane nešto za odluku.
//
// Upotreba: node scripts/straza.mjs <popis.json> [--jednom]
//
// popis.json (čita se u svakom krugu, pa se dopuštenje dodaje bez ponovnog pokretanja):
//   {
//     "repo": { "ductura/Institution_server": ["claude/pisanje", "claude/repro"] },
//     "smije": { "ductura/Institution_server#2082": { "glava": "bb8069ed", "nakon": [2081] } },
//     "zna": ["ductura/Institution_server#2083"],
//     "skupi": 20, "najdulje": 115
//   }
// smije: točno ta glava smije u main kad je SPOJI (nova glava traži novo dopuštenje);
//        nakon: brojevi u istom repou koji moraju biti spojeni prije (redoslijed migracija).
// zna:   PR-ovi za koje orkestrator već zna da čekaju pregled ili popravak; zbog njih se ne budi.
// skupi: koliko minuta skupljati odluke od prve; najdulje: kad završiti i bez odluke.
//
// Spajanje ide kroz `merge` iz oblak-stanje.mjs: zelen ci-ok, za critical i ODOBRENO na istoj
// glavi, bez otvorenih niti. Straža ništa od toga ne može preskočiti.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { collect, DECISIONS, ghApi, ghPut, merge } from "./oblak-stanje.mjs";

const EVERY_MS = 120_000;
const MAX_FAILURES = 5;

export function parseList(text) {
  const list = { repo: {}, smije: {}, zna: [], skupi: 20, najdulje: 115, ...JSON.parse(text) };
  for (const [key, rule] of Object.entries(list.smije)) {
    if (!/^[\w.-]+\/[\w.-]+#\d+$/.test(key)) throw new Error(`smije: ${key} nije vlasnik/repo#broj`);
    if (!/^[0-9a-f]{8,40}$/.test(rule.glava ?? "")) throw new Error(`smije: ${key} traži glavu od barem 8 znakova`);
  }
  if (!Object.keys(list.repo).length) throw new Error("popis nema nijedan repo");
  return list;
}

/** Što s PR-om: spoji ga, čekaj prethodnike, probudi model ili ništa. */
export function action(key, pr, { smije, zna }) {
  const rule = smije[key];
  if (pr.state === "SPOJI" && rule && pr.head.startsWith(rule.glava)) return "spoji";
  if (!DECISIONS.includes(pr.state)) return "ništa";
  // Pregled i popravak rade drugi; zelen PR bez dopuštenja uvijek je odluka.
  return zna.includes(key) && pr.state !== "SPOJI" ? "ništa" : "budi";
}

async function mergedAll(api, repo, numbers) {
  for (const n of numbers) if (!(await api(`repos/${repo}/pulls/${n}`)).merged) return false;
  return true;
}

/** Jedan krug: spoji dopušteno, vrati retke o spojenom i ono što traži odluku. */
export async function round(api, put, list) {
  const done = [];
  const decide = {};
  for (const [repo, grane] of Object.entries(list.repo)) {
    const now = await collect(api, { repo, grane, pr: [] });
    for (const [n, pr] of Object.entries(now)) {
      const key = `${repo}#${n}`;
      const what = action(key, pr, list);
      const line = `${key} ${pr.state} | ${pr.head.slice(0, 8)} | ${pr.title.slice(0, 70)}`;
      if (what === "budi") decide[key] = pr.failed.length ? `${line} | pada: ${pr.failed.slice(0, 3).join(", ")}` : line;
      if (what !== "spoji" || !(await mergedAll(api, repo, list.smije[key].nakon ?? []))) continue;
      const said = await merge(api, put, repo, Number(n), pr.head);
      if (said.includes("NIJE")) decide[key] = `${repo}${said}`;
      else done.push(`${repo}${said} | ${pr.title.slice(0, 70)}`);
    }
  }
  return { done, decide };
}

async function main() {
  const [file, once] = process.argv.slice(2);
  if (!file) throw new Error("nedostaje popis.json");
  const start = Date.now();
  const merged = [];
  let since = 0;
  for (let failures = 0; ; ) {
    let decide = {};
    const list = parseList(readFileSync(file, "utf8"));
    try {
      const r = await round(ghApi, ghPut, list);
      failures = 0;
      merged.push(...r.done);
      decide = r.decide;
      since = Object.keys(decide).length ? since || Date.now() : 0;
    } catch (e) {
      if (once || ++failures >= MAX_FAILURES) throw e;
    }
    const minutes = (from) => (Date.now() - from) / 60_000;
    if (once || (since && minutes(since) >= list.skupi) || minutes(start) >= list.najdulje) {
      if (merged.length) console.log(`SPOJENO\n${merged.join("\n")}`);
      if (Object.keys(decide).length) console.log(`ODLUKA\n${Object.values(decide).join("\n")}`);
      return;
    }
    await new Promise((r) => setTimeout(r, EVERY_MS));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((e) => {
    console.error(`straza: ${e.message}`);
    process.exitCode = 1;
  });
