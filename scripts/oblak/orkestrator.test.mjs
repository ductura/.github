import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { kriticnost, otvoreneNiti, presudaZaHead, stanjeCiOk, zapreke } from "./jezgra.mjs";
import { samoMain } from "./orkestrator.mjs";

const H = "a".repeat(40);
const kom = (body, created_at, author_association = "OWNER") => ({ id: 1, body, created_at, author_association });
const presuda = (p, h = H) => `PRESUDA-OBLAK web #1\nPresuda: ${p}\nHead: ${h}\n`;
const ok = { id: 2, name: "ci-ok", status: "completed", conclusion: "success" };
const cisto = { pr: { state: "open", draft: false, base: { ref: "main" }, mergeable: true }, provjere: [ok], niti: 0, mainCi: "zeleno", presuda: null, kriticno: { kriticno: false }, ugovor: null };

test("a verdict counts only for the exact head, from the owner, and the newest wins", () => {
  assert.equal(presudaZaHead([kom(presuda("ODOBRENO"), "1")], H).odobreno, true);
  assert.equal(presudaZaHead([kom(presuda("ODOBRENO"), "1"), kom(presuda("TRAŽI IZMJENE"), "2")], H).odobreno, false);
  assert.equal(presudaZaHead([kom(presuda("ODOBRENO", "b".repeat(40)), "1")], H), null);
  assert.equal(presudaZaHead([kom(presuda("ODOBRENO"), "1", "NONE")], H), null);
  assert.equal(presudaZaHead([kom(`Citat:\n${presuda("ODOBRENO")}`, "1")], H), null);
});

test("critical by declaration, by path, and when the line is missing", () => {
  assert.equal(kriticnost("Risk: standard", ["src/a.ts"]).kriticno, false);
  assert.equal(kriticnost("Risk: critical", ["src/a.ts"]).kriticno, true);
  assert.equal(kriticnost("Risk: low", ["db/main/migrations/1.sql"]).kriticno, true);
  assert.equal(kriticnost("Risk: low", [".github/workflows/ci.yml"]).kriticno, true);
  assert.equal(kriticnost("", ["src/a.ts"]).kriticno, true);
});

test("ci-ok uses the newest run", () => {
  assert.equal(stanjeCiOk([{ ...ok, id: 1, conclusion: "failure" }, ok]), "zeleno");
  assert.equal(stanjeCiOk([ok, { ...ok, id: 3, status: "in_progress", conclusion: null }]), "traje");
  assert.equal(stanjeCiOk([]), "nema");
});

test("each missing condition stops the merge", () => {
  assert.deepEqual(zapreke(cisto), []);
  for (const promjena of [
    { pr: { ...cisto.pr, draft: true } }, { pr: { ...cisto.pr, mergeable: null } }, { pr: { ...cisto.pr, base: { ref: "x" } } }, { provjere: [] }, { niti: 1 }, { mainCi: "crveno" }, { mainCi: "nema" },
    { presuda: { odobreno: false, id: 1 } }, { kriticno: { kriticno: true, razlog: "r" } }, { ugovor: { obavezan: true, prolazi: false, poruka: "FAIL" } }, { provjere: [ok, { id: 3, name: "axe", status: "completed", conclusion: "failure" }] },
  ]) assert.equal(zapreke({ ...cisto, ...promjena }).length > 0, true, JSON.stringify(promjena));
});

test("a main still running and an advisory contract check do not stop it", () => {
  assert.deepEqual(zapreke({ ...cisto, mainCi: "traje", ugovor: { obavezan: false, prolazi: false, poruka: "FAIL" } }), []);
});

test("an approval carries over only a clean merge of main", () => {
  const m = mkdtempSync(join(tmpdir(), "prijenos-"));
  const g = (...a) => execFileSync("git", ["-C", m, "-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "commit.gpgsign=false", ...a], { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  const upisi = (ime, t) => { writeFileSync(join(m, ime), t); g("add", ime); g("commit", "-m", ime); return g("rev-parse", "HEAD"); };
  try {
    g("init", "-b", "main"); upisi("a", "1"); g("checkout", "-b", "grana"); const odobren = upisi("b", "1");
    g("checkout", "main"); upisi("c", "1"); g("checkout", "grana"); g("merge", "--no-edit", "main");
    const spoj = g("rev-parse", "HEAD");
    assert.equal(samoMain(m, odobren, spoj, "main"), null);
    assert.match(samoMain(m, odobren, upisi("d", "1"), "main"), /nije spajanje/);
    g("reset", "--hard", spoj); writeFileSync(join(m, "b"), "2"); g("add", "b"); g("commit", "--amend", "--no-edit");
    assert.match(samoMain(m, odobren, g("rev-parse", "HEAD"), "main"), /ručne izmjene/);
    g("checkout", "-b", "druga", odobren); upisi("e", "1"); g("checkout", "-B", "grana", odobren); g("merge", "--no-ff", "--no-edit", "druga");
    assert.match(samoMain(m, odobren, g("rev-parse", "HEAD"), "main"), /ne spaja main/);
  } finally { rmSync(m, { recursive: true, force: true }); }
});

test("riješena nit ne koči, a nit bez poznatog stanja koči", () => {
  assert.equal(otvoreneNiti([{ resolved: true, outdated: true }, { resolved: true }]), 0);
  assert.equal(otvoreneNiti([{ resolved: true }, { resolved: false }, {}]), 2);
});

test("an unexpanded matrix left by a cancelled run is ignored only when its own jobs later passed", () => {
  const ostatak = { id: 3, name: "Provjere (${{ matrix.leg }})", status: "completed", conclusion: "cancelled" };
  const dio = (id, n, conclusion) => ({ id, name: `Provjere (${n})`, status: "completed", conclusion });
  const s = (...p) => zapreke({ ...cisto, provjere: p }).length;
  assert.equal(s(ok, ostatak, dio(4, "1/2", "success"), dio(5, "2/2", "success")), 0);
  assert.equal(s(ok, ostatak) > 0, true);
  assert.equal(s(ok, ostatak, dio(4, "1/2", "success"), dio(5, "2/2", "cancelled")) > 0, true);
  assert.equal(s(ok, { ...ostatak, conclusion: "failure" }, dio(4, "1/2", "success")) > 0, true);
  assert.equal(s(ok, ostatak, { id: 4, name: "Baza (1/1)", status: "completed", conclusion: "success" }) > 0, true);
  assert.equal(s({ ...ok, conclusion: "failure" }, ostatak, dio(4, "1/2", "success")) > 0, true);
});
