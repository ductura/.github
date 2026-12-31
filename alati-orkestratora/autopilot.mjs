// Sam spaja odobrene i zelene PR-ove (WEB i SRV). node autopilot.mjs [--jednom] [--proba]
import { appendFileSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { ghApi, ghPut, merge, pages, collect, verdictFor } from "../scripts/oblak-stanje.mjs";
import { mainState } from "../scripts/straza.mjs";
const [once, dry] = ["--jednom", "--proba"].map((f) => process.argv.includes(f));
const REPOS = ["ductura/Institution_front_web_chrome", "ductura/Institution_server", "ductura/.github"];
const SKIP = /^(claude\/lekta-|dependabot\/|codex\/)/; // Lekta i ovisnosti idu ručno; Codexov rad ulazi kroz grane sesija
const HOLD = new Set(["plan#407"]); // čeka orkestratorovo čitanje
const TRAIN = "claude/festive-meitner-s8dd22";
const MIG = /^db\/[^/]+\/migrations/;
const LOG = new URL("./autopilot.log", import.meta.url).pathname;
const log = (l) => { console.log(l); if (!dry) appendFileSync(LOG, `${new Date().toISOString()} ${l}\n`); };
const files = async (r, n) => (await pages(ghApi, `repos/${r}/pulls/${n}/files`)).flatMap((f) => [f.filename, f.previous_filename].filter(Boolean));
async function round() {
  const wake = [], note = [];
  for (const repo of REPOS) {
    const short = repo.includes("server") ? "srv" : repo.endsWith(".github") ? "plan" : "web";
    const main = await mainState(ghApi, repo, short === "plan" ? "self-test.yml" : undefined);
    if (main.state !== "ZELEN") { wake.push(`${short} main ${main.state} ${main.head.slice(0, 8)}`); continue; }
    if (short !== "plan") {
      // Vlak: odobreni PR-ovi (i nacrti) koji još čekaju puni CI idu zajedno u jedan prolaz.
      const all = await pages(ghApi, `repos/${repo}/pulls`);
      const train = all.filter((p) => p.head.ref === TRAIN).map((p) => p.body ?? "").join("\n");
      const ready = [];
      for (const p of all) {
        if (p.base.ref !== "main" || p.head.repo?.full_name !== repo || p.head.ref === TRAIN || SKIP.test(p.head.ref) || train.includes(`#${p.number} `)) continue;
        if (verdictFor(await pages(ghApi, `repos/${repo}/issues/${p.number}/comments`), p.head.sha) === "ODOBRENO") ready.push(p.number);
      }
      if (ready.length >= 3 && !train) wake.push(`${short} VLAK spreman`); 
      if (ready.length) note.push(`${short} odobreni izvan vlaka: ${ready.join(",")}`);
    }
    const open = (await pages(ghApi, `repos/${repo}/pulls`)).filter((p) => !p.draft && p.base.ref === "main" && p.head.repo?.full_name === repo && !SKIP.test(p.head.ref));
    const now = open.length ? await collect(ghApi, { repo, grane: [], pr: open.map((p) => p.number) }) : {};
    for (const [n, pr] of Object.entries(now)) {
      if (!open.some((p) => p.number === Number(n))) continue;
      if (HOLD.has(`${short}#${n}`)) { note.push(`${short}#${n} DRŽI ORKESTRATOR`); continue; } 
      const tag = `${short}#${n} ${pr.head.slice(0, 8)}`;
      if (pr.state !== "SPOJI") { note.push(`${tag} ${pr.state}`); continue; }
      // Svaki PR, i nekritičan, traži neovisno odobrenje na istoj glavi.
      if (verdictFor(await pages(ghApi, `repos/${repo}/issues/${n}/comments`), pr.head) !== "ODOBRENO") { note.push(`${tag} TREBA PREGLED`); continue; }
      const mine = await files(repo, n);
      if (mine.some((f) => MIG.test(f))) { wake.push(`${tag} SPREMAN, ima migraciju: redoslijed određuje orkestrator`); continue; }
      // Ono što je ušlo nakon zadnjeg zelenog maina još nije provjereno zajedno; dira li iste datoteke, čeka se.
      const cmp = await ghApi(`repos/${repo}/compare/${main.head}...main`);
      const fresh = new Set(cmp.files?.map((f) => f.filename) ?? []);
      if ((cmp.files?.length ?? 0) >= 300 || mine.some((f) => fresh.has(f))) { note.push(`${tag} čeka zelen main`); continue; }
      if (dry) { log(`SPOJIO BI ${tag} ${pr.title.slice(0, 70)}`); continue; }
      const said = await merge(ghApi, ghPut, repo, Number(n), pr.head);
      if (said.includes("ČEKA GITHUB")) note.push(`${tag} GitHub još računa`); else if (said.includes("NIJE")) wake.push(`${short}${said}`); else { log(`${short}${said} | ${pr.title.slice(0, 80)}`); merged++; }
    }
  }
  return { wake, note };
}
let merged = 0, fails = 0; const since = new Map(); const start = Date.now(); const known = new Set(process.env.ZNAM?.split(";") ?? []);
for (;;) {
  try {
    const r = await round(); fails = 0;
    if (!once) { const o = spawnSync("python3", [new URL("./u-nacrt.py", import.meta.url).pathname, "--da"], { encoding: "utf8", timeout: 90_000 }).stdout ?? ""; for (const l of o.split("\n").filter((x) => x.includes("ZA NACRT"))) log(`U NACRT ${l}`); }
    if (once) { console.log(r.note.join("\n")); console.log("BUDI", r.wake.join(" | ")); break; }
    const news = r.wake.filter((w) => !known.has(w));
    // Svaki razlog mora trajati 6 minuta sam za sebe; prolazna stanja ne bude orkestratora.
    for (const k of since.keys()) if (!news.includes(k)) since.delete(k);
    for (const k of news) if (!since.has(k)) since.set(k, Date.now());
    const old = news.filter((k) => Date.now() - since.get(k) > 6 * 60_000);
    if (old.length) { console.log("ODLUKA\n" + old.join("\n")); break; }
  } catch (e) { if (once || ++fails > 8) { console.error("GREŠKA", e.message.slice(0, 300)); process.exit(1); } }
  if (Date.now() - start > 110 * 60_000) { console.log(`KRAJ KRUGA, spojeno ${merged}`); break; }
  await new Promise((r) => setTimeout(r, 120_000));
}
