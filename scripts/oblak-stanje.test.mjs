import assert from "node:assert/strict";
import { test } from "node:test";
import { changes, ciState, collect, decide, merge, needsDecision, pages, parseArgs, reports, riskOf, verdictFor } from "./oblak-stanje.mjs";

const HEAD = "a".repeat(40);
const ready = { draft: false, mergeable: "clean", ci: "zelen", risk: "standard", verdict: "nema" };
const said = (body, author_association = "MEMBER") => ({ body, author_association });

test("a ready PR is merged only when nothing stands in the way", () => {
  assert.equal(decide(ready), "SPOJI");
  assert.equal(decide({ ...ready, draft: true }), "NACRT");
  assert.equal(decide({ ...ready, mergeable: "dirty" }), "SUKOB");
  assert.equal(decide({ ...ready, mergeable: "unknown" }), "ČEKA GITHUB");
  assert.equal(decide({ ...ready, mergeable: "unknown", ci: "crven" }), "ČEKA GITHUB");
  assert.equal(decide({ ...ready, ci: "crven" }), "CI CRVEN");
  assert.equal(decide({ ...ready, ci: "nema" }), "ČEKA CI");
  assert.equal(decide({ ...ready, verdict: "TRAŽI IZMJENE" }), "TRAŽI IZMJENE");
});

test("a critical PR waits for an approval of this very head", () => {
  const critical = { ...ready, risk: "critical" };
  assert.equal(decide(critical), "TREBA PREGLED");
  assert.equal(decide({ ...critical, verdict: "ODOBRENO" }), "SPOJI");
  assert.equal(verdictFor([said(`PRESUDA: ODOBRENO\nHead: ${"b".repeat(40)}`)], HEAD), "nema");
});

test("the last verdict of a member counts, a stranger's never does", () => {
  const ok = said(`PRESUDA: ODOBRENO\nHead: ${HEAD}`);
  const no = said(`**PRESUDA: TRAŽI IZMJENE**\nHead: ${HEAD}`);
  assert.equal(verdictFor([ok, no], HEAD), "TRAŽI IZMJENE");
  assert.equal(verdictFor([no, ok], HEAD), "ODOBRENO");
  assert.equal(verdictFor([said(ok.body, "NONE")], HEAD), "nema");
});

test("an unknown or missing risk is treated as critical", () => {
  assert.equal(riskOf("Risk: standard"), "standard");
  assert.equal(riskOf("**Risk:** low"), "standard");
  assert.equal(riskOf("Risk: critical"), "critical");
  assert.equal(riskOf("Risk: ?"), "critical");
  assert.equal(riskOf(null), "critical");
});

test("only the newest ci-ok decides", () => {
  const c = (id, status, conclusion) => ({ id, name: "ci-ok", status, conclusion });
  assert.equal(ciState([c(2, "completed", "success"), c(1, "completed", "failure")]), "zelen");
  assert.equal(ciState([c(1, "completed", "success"), c(2, "in_progress", null)]), "traje");
  assert.equal(ciState([c(1, "completed", "skipped")]), "crven");
  assert.equal(ciState([]), "nema");
  // A cancelled run leaves a red ci-ok while its replacement is still queued.
  const queued = { id: 1, name: "changes", status: "queued", conclusion: null };
  assert.equal(ciState([c(2, "completed", "failure"), queued]), "traje");
  assert.equal(ciState([c(2, "completed", "success"), queued]), "zelen");
});

test("nothing is said when nothing changed", () => {
  const one = { 5: { state: "NACRT", head: HEAD, title: "x", failed: [] } };
  assert.deepEqual(changes(one, one), []);
  assert.equal(changes(one, one, true).length, 1);
  assert.match(changes(one, { 5: { ...one[5], state: "SPOJI" } })[0], /SPOJI \(prije NACRT\)/);
  assert.deepEqual(changes(one, {}), ["#5 ZATVOREN ILI SPOJEN"]);
});

test("every page is read and only the wanted branches are asked for", async () => {
  const asked = [];
  const api = async (path) => {
    asked.push(path);
    const page = Number(/&page=(\d+)/.exec(path)?.[1] ?? 0);
    if (path.includes("/check-runs")) return { check_runs: [{ id: 1, name: "ci-ok", status: "completed", conclusion: "success" }] };
    if (path.includes("/comments")) return [];
    if (page === 1) return Array.from({ length: 100 }, (_, i) => ({ number: i + 1, head: { ref: "other/x" } }));
    if (page === 2) return [{ number: 101, head: { ref: "claude/student-a" } }];
    return { head: { sha: HEAD }, draft: false, mergeable_state: "clean", body: "Risk: low", title: "t" };
  };
  assert.equal((await pages(api, "repos/a/b/pulls")).length, 101);
  asked.length = 0;
  const now = await collect(api, { repo: "a/b", grane: ["claude/student-"], pr: [] });
  assert.deepEqual(Object.keys(now), ["101"]);
  assert.equal(now[101].state, "SPOJI");
  assert.equal(asked.filter((p) => /pulls\/\d+$/.test(p)).length, 1);
});

test("arguments are checked", () => {
  assert.throws(() => parseArgs([]), /--repo/);
  assert.throws(() => parseArgs(["--repo", "a/b", "--pr", "x"]), /brojeve/);
  assert.throws(() => parseArgs(["--repo", "a/b", "--što"]), /Nepoznat/);
  assert.deepEqual(parseArgs(["--repo", "a/b", "--grane", "x,y"]).grane, ["x", "y"]);
});

test("waiting ends for a decision, not for a draft or a running CI", () => {
  const p = (state, head = HEAD) => ({ 5: { state, head } });
  assert.equal(needsDecision({}, p("NACRT")), false);
  assert.equal(needsDecision(p("NACRT"), p("ČEKA CI")), false);
  assert.equal(needsDecision(p("ČEKA CI"), p("SPOJI")), true);
  assert.equal(needsDecision(p("CI CRVEN"), p("CI CRVEN")), false);
  assert.equal(needsDecision(p("CI CRVEN"), p("CI CRVEN", "b".repeat(40))), true);
});

test("the channel gives only the first line of new reports of the asked roles", () => {
  const c = (id, body, author_association = "MEMBER") => ({ id, body, author_association });
  const all = [c(1, "STUDENT-A · POČETAK"), c(2, "**STUDENT-A · BLOK**\nlong"), c(3, "CODEX · x"), c(4, "STUDENT-A · x", "NONE")];
  assert.deepEqual(reports(all, ["STUDENT-A"], 1), [{ id: 2, line: "STUDENT-A · BLOK" }]);
});

test("merging takes the checked head and stops at an open or unreadable thread", async () => {
  const api = (threads, state = "clean") => async (path) => {
    if (path.includes("/check-runs")) return { check_runs: [{ id: 1, name: "ci-ok", status: "completed", conclusion: "success" }] };
    if (path.includes("/comments")) return [];
    if (path.endsWith("review_threads")) return threads;
    return { head: { sha: HEAD }, draft: false, mergeable_state: state, body: "Risk: low", title: "t" };
  };
  const sent = [];
  const put = async (path, fields) => (sent.push(fields), { merged: true, sha: "c".repeat(40) });
  assert.match(await merge(api([{ isResolved: false }]), put, "a/b", 5), /otvorene niti/);
  assert.match(await merge(api([{ resolved: true }, { resolved: false }]), put, "a/b", 5), /otvorene niti/);
  assert.match(await merge(api({}), put, "a/b", 5), /ne mogu pročitati/);
  assert.match(await merge(api([], "dirty"), put, "a/b", 5), /SUKOB/);
  assert.equal(sent.length, 0);
  assert.match(await merge(api([{ resolved: true }]), put, "a/b", 5), /SPOJEN cccccccc/);
  assert.deepEqual(sent, [{ merge_method: "squash", sha: HEAD }]);
});
