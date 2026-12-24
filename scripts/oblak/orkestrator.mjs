#!/usr/bin/env node
// Alati orkestratora za sesiju u oblaku, bez diska D:. Samo REST. Upute: scripts/oblak/README.md
import { execFile, execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

import { kriticnost, otvoreneNiti, presudaZaHead, stanjeCiOk, zapreke } from "./jezgra.mjs";

const REPO = { web: "ductura/Institution_front_web_chrome", srv: "ductura/Institution_server" };
// Pun kanal ostaje za čitanje: presude na njemu vrijede za svoj head.
const KANALI = [2077, 2083].map((n) => `repos/danielrisavi77-create/Ductus/issues/${n}/comments`);
const pokreni = promisify(execFile);
const gh = async (...a) => JSON.parse((await pokreni("gh", ["api", ...a], { maxBuffer: 256 << 20 })).stdout || "null");
async function sve(putanja, uzmi = (x) => x) {
  const redci = [];
  for (let s = 1; ; s++) {
    const dio = uzmi(await gh(`${putanja}${putanja.includes("?") ? "&" : "?"}per_page=100&page=${s}`));
    redci.push(...dio);
    if (dio.length < 100) return redci;
  }
}
const provjere = (r, sha) => sve(`repos/${r}/commits/${sha}/check-runs`, (x) => x.check_runs);
const kanalOd = async (sati) => (await Promise.all(KANALI.map((k) => sve(`${k}?since=${new Date(Date.now() - sati * 36e5).toISOString()}`)))).flat();
const klon = (koji) => process.env[`KLON_${koji.toUpperCase()}`] ?? `/home/user/${koji === "web" ? "Institution_front_web_chrome" : "Institution_server"}`;
const git = (mapa, ...a) => execFileSync("git", ["-C", mapa, ...a], { maxBuffer: 256 << 20, stdio: ["ignore", "pipe", "pipe"] }).toString().trim();

/** Provjera ugovora na stablu koje bi nastalo spajanjem, prema mainu poslužitelja. */
async function ugovorNakonSpajanja(head) {
  const k = klon("web");
  const mapa = mkdtempSync(join(tmpdir(), "ugovor-"));
  try {
    git(k, "fetch", "-q", "origin", "main", head);
    const stablo = git(k, "merge-tree", "--write-tree", "origin/main", head).split("\n")[0];
    const main = await gh(`repos/${REPO.srv}/commits/main`);
    execFileSync("bash", ["-c", 'set -euo pipefail; git -C "$1" archive "$2" scripts src packages package.json | tar -x -C "$3"; gh api -H "Accept: application/vnd.github.raw" "repos/$4/contents/openapi/v1.json?ref=$5" > "$3/v1.json"', "_", k, stablo, mapa, REPO.srv, main.sha], { stdio: ["ignore", "ignore", "pipe"] });
    // Obavezna je tek kad je u stablu posao iz ARH-G1; prije toga ugovor nije dio ci-ok.
    const obavezan = existsSync(join(mapa, "scripts/ci/contract-drift.mjs"));
    try {
      await pokreni("node", ["scripts/server-contract-diff.mjs", "v1.json"], { cwd: mapa, maxBuffer: 64 << 20 });
      return { prolazi: true, obavezan };
    } catch (e) {
      const pad = `${e.stdout ?? ""}`.split("\n").find((r) => r.startsWith("FAIL"));
      return { prolazi: false, obavezan, poruka: pad ?? `provjera nije uspjela: ${e.message.split("\n")[0]}` };
    }
  } finally { rmSync(mapa, { recursive: true, force: true }); }
}

async function vrata(koji, n, { komentari, brzo = false, odobren } = {}) {
  const r = REPO[koji];
  const pr = await gh(`repos/${r}/pulls/${n}`);
  const [pp, mp, niti, datoteke, k] = await Promise.all([
    provjere(r, pr.head.sha), provjere(r, "main"), gh(`repos/${r}/pulls/${n}/ccr/review_threads`), sve(`repos/${r}/pulls/${n}/files`), komentari ?? kanalOd(96),
  ]);
  if (!Array.isArray(niti)) throw new Error("niti pregleda nisu čitljive");
  const otvorene = otvoreneNiti(niti);
  const kriticno = kriticnost(pr.body, datoteke.flatMap((d) => [d.filename, d.previous_filename ?? d.filename]));
  let presuda = presudaZaHead(k, pr.head.sha);
  // Odobrenje ranijeg heada vrijedi samo uz dokaz da je otad ušao jedino main bez sukoba.
  if (!presuda && odobren && presudaZaHead(k, odobren)?.odobreno) {
    git(klon(koji), "fetch", "-q", "origin", "main", pr.head.sha, odobren);
    if (samoMain(klon(koji), odobren, pr.head.sha, "origin/main") === null) presuda = { ...presudaZaHead(k, odobren), preneseno: odobren };
  }
  const ugovor = koji === "web" && !brzo && pr.mergeable ? await ugovorNakonSpajanja(pr.head.sha) : null;
  const napomene = [];
  if (stanjeCiOk(mp) === "traje") napomene.push("provjere maina još traju");
  if (ugovor && !ugovor.prolazi && !ugovor.obavezan) napomene.push(`ugovor (još nije obavezan): ${ugovor.poruka}`);
  return { pr, kriticno, presuda, napomene, zapreke: zapreke({ pr, provjere: pp, niti: otvorene, mainCi: stanjeCiOk(mp), presuda, kriticno, ugovor }) };
}
const ispisi = (koji, n, v) => {
  console.log(`${koji.toUpperCase()} #${n} ${v.pr.head.sha.slice(0, 8)} ${v.kriticno.kriticno ? "kritičan" : "običan"}${v.presuda ? ` ${v.presuda.odobreno ? "ODOBRENO" : "TRAŽI IZMJENE"} c.${v.presuda.id}${v.presuda.preneseno ? ` (preneseno s ${v.presuda.preneseno.slice(0, 8)})` : ""}` : ""}: ${v.zapreke.length === 0 ? "MOŽE" : v.zapreke.join("; ")}`);
  console.log(`   ${v.pr.title}`);
  for (const t of v.napomene) console.log(`   napomena: ${t}`);
};

async function krug(sati = 2) {
  const komentari = await kanalOd(96);
  await Promise.all(Object.entries(REPO).map(async ([koji, r]) => {
    const [ci, otvoreni] = await Promise.all([provjere(r, "main"), sve(`repos/${r}/pulls?state=open`)]);
    const redci = await Promise.all(otvoreni.filter((p) => !p.draft).map(async (p) => [p.number, await vrata(koji, p.number, { komentari, brzo: true })]));
    console.log(`\n== ${koji.toUpperCase()} main ci-ok: ${stanjeCiOk(ci)}; otvoreno ${otvoreni.length}, nacrta ${otvoreni.filter((p) => p.draft).length}`);
    for (const [n, v] of redci) ispisi(koji, n, v);
  }));
  const od = new Date(Date.now() - sati * 36e5).toISOString();
  console.log(`\n== Kanal, zadnjih ${sati} h`);
  for (const k of komentari.filter((x) => x.created_at > od)) console.log(`${k.created_at.slice(11, 16)} c.${k.id} ${k.body.split("\n")[0].slice(0, 150)}`);
  console.log("\nU krugu se ugovor ne provjerava; prije spajanja pokreni „vrata”.");
}

/** Dokaz da je od odobrenog heada u granu ušao samo main, bez sukoba i ručnih izmjena. */
async function prijenos(koji, n, stari) {
  if (!/^[0-9a-f]{40}$/.test(stari ?? "")) throw new Error("treba puni SHA odobrenog heada");
  const { head } = await gh(`repos/${REPO[koji]}/pulls/${n}`);
  const k = klon(koji);
  git(k, "fetch", "-q", "origin", "main", head.sha, stari);
  const razlog = samoMain(k, stari, head.sha, "origin/main");
  console.log(razlog ? `NE: ${razlog}` : `DA: ${stari} → ${head.sha}, ušao je samo main bez sukoba`);
  return razlog ? 1 : 0;
}
export function samoMain(k, stari, novi, main) {
  for (let c = novi; c !== stari;) {
    const [, p1, p2, visak] = git(k, "rev-list", "--parents", "-n", "1", c).split(" ");
    if (!p2 || visak) return `${c.slice(0, 8)} nije spajanje`;
    try { git(k, "merge-base", "--is-ancestor", p2, main); } catch { return `${c.slice(0, 8)} ne spaja main`; }
    let stablo;
    try { stablo = git(k, "merge-tree", "--write-tree", p1, p2); } catch { return `${c.slice(0, 8)} je imao sukob`; }
    if (stablo !== git(k, "rev-parse", `${c}^{tree}`)) return `${c.slice(0, 8)} ima ručne izmjene`;
    c = p1;
  }
  return null;
}

async function main([naredba, koji, n, ...ostalo]) {
  if (naredba === "krug") { await krug(koji ? Number(koji) : undefined); return 0; }
  if (!REPO[koji] || !/^\d+$/.test(n ?? "")) throw new Error("upotreba: krug [sati] | vrata <web|srv> <N> [odobreni head] | spoji <web|srv> <N> <head> [odobreni head] | prijenos <web|srv> <N> <odobreni head>");
  if (naredba === "prijenos") return prijenos(koji, n, ostalo[0]);
  if (naredba !== "vrata" && naredba !== "spoji") throw new Error(`nepoznata naredba ${naredba}`);
  const odobren = ostalo[naredba === "spoji" ? 1 : 0];
  if (odobren && !/^[0-9a-f]{40}$/.test(odobren)) throw new Error("odobreni head mora biti puni SHA");
  const v = await vrata(koji, n, { odobren });
  ispisi(koji, n, v);
  if (v.zapreke.length > 0) return 1;
  if (naredba === "spoji") {
    if (ostalo[0] !== v.pr.head.sha) throw new Error("za spajanje navedi puni head koji si provjerio/la");
    const r = await gh("-X", "PUT", `repos/${REPO[koji]}/pulls/${n}/merge`, "-f", "merge_method=squash", "-f", `sha=${v.pr.head.sha}`);
    console.log(`SPOJENO ${r.sha}`);
  }
  return 0;
}
if (process.argv[1]?.endsWith("orkestrator.mjs")) main(process.argv.slice(2)).then((k) => { process.exitCode = k; }, (e) => { console.error(`GREŠKA: ${e.message.split("\n")[0]}`); process.exitCode = 2; });
