// Straža nad PR-ovima za orkestratora u oblaku, bez modela. Sama spaja ono što je orkestrator
// već pregledao i dopustio, a model budi skupno i samo kad ostane nešto za odluku.
//
// Upotreba: node scripts/straza.mjs <popis.json> [--jednom]
//
// popis.json (čita se u svakom krugu, pa se dopuštenje dodaje bez ponovnog pokretanja):
//   {
//     "repo": { "ductura/Institution_server": ["claude/pisanje", "claude/repro"] },
//     "smije": { "ductura/Institution_server#2082": { "glava": "bb8069ed", "nakon": [2081] } },
//     "zna": ["ductura/Institution_server#2083@302572d6"],
//     "main": { "ductura/.github": "self-test.yml" },
//     "pusti": [{ "pr": "ductura/Institution_server#2087", "glava": "24e01a98" }], "prolaza": 2,
//     "skupi": 20, "najdulje": 115
//   }
// smije: točno ta glava smije u main kad je SPOJI (nova glava traži novo dopuštenje);
//        nakon: brojevi u istom repou koji moraju biti spojeni prije (redoslijed migracija);
//        popravak: true pušta taj PR i dok je main crven (inače tada ne ulazi ništa).
// zna:   glave za koje orkestrator već zna da čekaju pregled ili popravak; zbog njih se ne budi,
//        a nova glava opet budi. Crveni main ima ključ vlasnik/repo#main@glava.
// main:  workflow koji govori je li main zelen; zadano ci.yml.
// pusti: nacrti koje straža redom vadi iz nacrta, svaki samo na zadanoj glavi i samo dok u njegovu
//        repou puni prolaz teče na manje od `prolaza` praćenih PR-ova (dva već zauzmu sve strojeve).
// skupi: koliko minuta skupljati odluke od prve; najdulje: kad završiti i bez odluke.
//
// Spajanje ide kroz `merge` iz oblak-stanje.mjs: zelen ci-ok, za critical i ODOBRENO na istoj
// glavi, bez otvorenih niti. Straža ništa od toga ne može preskočiti.
import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { collect, DECISIONS, ghApi, ghPut, merge } from "./oblak-stanje.mjs";
import { objection } from "./vlak.mjs";

const EVERY_MS = 120_000;
const MAX_FAILURES = 5;

const SHA = /^[0-9a-f]{8,40}$/;
const DEFAULTS = { repo: {}, smije: {}, zna: [], main: {}, pusti: [], prolaza: 2, skupi: 20, najdulje: 115 };
const RULE_KEYS = ["glava", "nakon", "popravak"];

/** Popis piše čovjek ili model, pa tipfeler mora stati odmah, a ne tiho pustiti spajanje. */
export function parseList(text) {
  const given = JSON.parse(text);
  const unknown = Object.keys(given).find((k) => !(k in DEFAULTS));
  if (unknown) throw new Error(`nepoznat ključ ${unknown}`);
  const list = { ...DEFAULTS, ...given };
  for (const [key, rule] of Object.entries(list.smije)) {
    if (!/^[\w.-]+\/[\w.-]+#\d+$/.test(key)) throw new Error(`smije: ${key} nije vlasnik/repo#broj`);
    const extra = Object.keys(rule).find((k) => !RULE_KEYS.includes(k));
    if (extra) throw new Error(`smije: ${key} ima nepoznat ključ ${extra}`);
    if (!SHA.test(rule.glava ?? "")) throw new Error(`smije: ${key} traži glavu od barem 8 znakova`);
    const { nakon = [], popravak = false } = rule;
    if (!Array.isArray(nakon) || nakon.some((n) => !Number.isInteger(n) || n < 1)) throw new Error(`smije: ${key} traži nakon kao popis brojeva`);
    if (typeof popravak !== "boolean") throw new Error(`smije: ${key} traži popravak true ili false`);
  }
  if (!Array.isArray(list.zna)) throw new Error("zna mora biti popis");
  for (const z of list.zna) if (!/^[\w.-]+\/[\w.-]+#(\d+|main)@[0-9a-f]{8,40}$/.test(z)) throw new Error(`zna: ${z} nije vlasnik/repo#broj@glava`);
  if (!Array.isArray(list.pusti)) throw new Error("pusti mora biti popis");
  for (const q of list.pusti) {
    if (!/^[\w.-]+\/[\w.-]+#\d+$/.test(q.pr ?? "") || !SHA.test(q.glava ?? "") || Object.keys(q).length !== 2)
      throw new Error("pusti: svaki član ima samo pr (vlasnik/repo#broj) i glavu od barem 8 znakova");
  }
  if (!Number.isInteger(list.prolaza) || list.prolaza < 1) throw new Error("prolaza mora biti cijeli broj veći od 0");
  if (!Object.keys(list.repo).length) throw new Error("popis nema nijedan repo");
  return list;
}

const known = (zna, key, head) => zna.some((z) => z.startsWith(`${key}@`) && head.startsWith(z.slice(key.length + 1)));

/** Zadnji presuđeni CI na main: otkazan ili preskočen ne govori ništa, a bez ijednog se ne spaja. */
export async function mainState(api, repo, workflow = "ci.yml") {
  const { workflow_runs: runs } = await api(
    `repos/${repo}/actions/workflows/${workflow}/runs?branch=main&event=push&status=completed&per_page=100`,
  );
  const last = runs
    .filter((r) => !["cancelled", "skipped", "neutral", "stale"].includes(r.conclusion))
    .sort((a, b) => b.run_number - a.run_number)[0];
  if (!last) return { state: "NEPOZNAT", head: "00000000" };
  return { state: last.conclusion === "success" ? "ZELEN" : "CRVEN", head: last.head_sha };
}

/** Što s PR-om: spoji ga, čekaj prethodnike, probudi model ili ništa. */
export function action(key, pr, { smije, zna }) {
  const rule = smije[key];
  if (pr.state === "SPOJI" && rule && pr.head.startsWith(rule.glava)) return "spoji";
  if (!DECISIONS.includes(pr.state)) return "ništa";
  // Pregled i popravak rade drugi; zelen PR bez dopuštenja uvijek je odluka.
  return known(zna, key, pr.head) && pr.state !== "SPOJI" ? "ništa" : "budi";
}

/** Nacrti koji sada smiju u puni prolaz, redom s popisa i najviše do slobodnih mjesta. */
export function release(repo, now, { pusti, prolaza }) {
  const free = prolaza - Object.values(now).filter((pr) => pr.running).length;
  return pusti
    .map((q) => ({ ...q, number: q.pr.slice(repo.length + 1), mine: q.pr.startsWith(`${repo}#`) }))
    .filter((q) => q.mine && now[q.number]?.state === "NACRT" && now[q.number].head.startsWith(q.glava))
    .slice(0, Math.max(0, free))
    .map((q) => Number(q.number));
}

async function mergedAll(api, repo, numbers) {
  for (const n of numbers) if (!(await api(`repos/${repo}/pulls/${n}`)).merged) return false;
  return true;
}

const ghReady = (repo, n) => promisify(execFile)("gh", ["api", "-X", "POST", `repos/${repo}/pulls/${n}/ccr/ready_for_review`]);

/** Jedan krug: spoji dopušteno, vrati retke o spojenom i ono što traži odluku. */
export async function round(api, put, list, ready = ghReady) {
  const done = [];
  const decide = {};
  for (const [repo, grane] of Object.entries(list.repo)) {
    const main = await mainState(api, repo, list.main[repo]);
    if (main.state !== "ZELEN" && !known(list.zna, `${repo}#main`, main.head))
      decide[`${repo}#main`] = `${repo}#main ${main.state} | ${main.head.slice(0, 8)} | ne spajam ništa osim popravka`;
    const now = await collect(api, { repo, grane, pr: [] });
    for (const [n, pr] of Object.entries(now)) {
      const key = `${repo}#${n}`;
      const what = action(key, pr, list);
      const line = `${key} ${pr.state} | ${pr.head.slice(0, 8)} | ${pr.title.slice(0, 70)}`;
      if (what === "budi") decide[key] = pr.failed.length ? `${line} | pada: ${pr.failed.slice(0, 3).join(", ")}` : line;
      if (what !== "spoji") continue;
      const rule = list.smije[key];
      if (main.state !== "ZELEN" && !rule.popravak) continue;
      try {
        if (!(await mergedAll(api, repo, rule.nakon ?? []))) continue;
        const why = pr.ref?.startsWith("vlak/") ? await objection(api, repo, Number(n)) : "";
        if (why) {
          decide[key] = `${key} VLAK STOJI: ${why}`;
          continue;
        }
        const said = await merge(api, put, repo, Number(n), pr.head);
        if (said.includes("NIJE")) decide[key] = `${repo}${said}`;
        else done.push(`${repo}${said} | ${pr.title.slice(0, 70)}`);
      } catch (e) {
        // Greška na jednom PR-u ne smije izgubiti ono što je u ovom krugu već spojeno.
        decide[key] = `${key} GREŠKA PRI SPAJANJU: ${String(e.message).split("\n")[0].slice(0, 120)}`;
      }
    }
    // Dok je main crven, ništa ne bi ušlo, pa se ni strojevi ne troše.
    if (main.state !== "ZELEN") continue;
    for (const n of release(repo, now, list)) {
      try {
        // Između čitanja i ovoga su spajanja, pa je pisac mogao gurnuti novu glavu.
        const pr = await api(`repos/${repo}/pulls/${n}`);
        if (pr.draft && pr.head.sha === now[n].head) await ready(repo, n);
      } catch (e) {
        decide[`${repo}#${n}`] = `${repo}#${n} NIJE IZVAĐEN IZ NACRTA: ${String(e.message).split("\n")[0].slice(0, 120)}`;
      }
    }
  }
  return { done, decide };
}

async function main() {
  const [file, once] = process.argv.slice(2);
  if (!file) throw new Error("nedostaje popis.json");
  const start = Date.now();
  const merged = [];
  const minutes = (from) => (Date.now() - from) / 60_000;
  let list = parseList(readFileSync(file, "utf8"));
  let since = 0;
  for (let failures = 0; ; ) {
    let decide = {};
    try {
      // Napola zapisan popis vrijedi kao neuspjeli krug, ne kao kraj straže.
      list = parseList(readFileSync(file, "utf8"));
      const r = await round(ghApi, ghPut, list);
      failures = 0;
      merged.push(...r.done);
      decide = r.decide;
      since = Object.keys(decide).length ? since || Date.now() : 0;
    } catch (e) {
      if (once || ++failures >= MAX_FAILURES) {
        if (merged.length) console.log(`SPOJENO\n${merged.join("\n")}`);
        throw e;
      }
    }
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
