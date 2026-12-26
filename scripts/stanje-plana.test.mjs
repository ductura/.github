import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BRANCH, FILE, citedPulls, collect, decisions, dueDate, githubApi, publish, readRepo, readStaging, warnings } from "./stanje-plana.mjs";

const PLAN = "## 7. Prije\n| X | Y |\n\n## 8. Odluke\n\n| Odluka | Rok |\n|---|---|\n| C1: prva (#48) | 15. 1. 2027. |\n| C2: druga | prije pilota |\n\n**Riješeno:** D-71.\n\n## 9. Dalje\n| Z | 1. 1. 2020. |\n";
const notFound = () => Object.assign(new Error("HTTP 404"), { status: 404 });

test("decisions reads only the table of section 8, also in the real plan", () => {
  assert.deepEqual(decisions(PLAN), [
    { text: "C1: prva (#48)", due: "15. 1. 2027." },
    { text: "C2: druga", due: "prije pilota" },
  ]);
  assert.throws(() => decisions("## 7. Nema"), /section 8/);
  assert.throws(() => decisions("## 8. Prazno\n\ntekst\n"), /no decisions/);
  assert.ok(decisions(readFileSync(new URL("../docs/plan/PLAN.md", import.meta.url), "utf8")).length > 0);
});

test("dueDate needs a full date", () => {
  assert.equal(dueDate("15. 1. 2027."), "2027-01-15");
  assert.equal(dueDate("C16 15. 12."), null);
  assert.equal(dueDate("prije pilota"), null);
});

test("citedPulls skips pull requests of other repositories", () => {
  assert.deepEqual(citedPulls("#48, #49 i #48; Ductus#2055, ductura/Lab#7"), [48, 49]);
});

test("warnings: a passed deadline and a closed pull request, but not the day itself", async () => {
  const api = async () => ({ state: "closed" });
  const rows = decisions(PLAN);
  assert.equal((await warnings(api, rows, "2027-01-15")).length, 1);
  assert.equal((await warnings(api, rows, "2027-01-16")).length, 2);
  assert.deepEqual(await warnings(async () => ({ state: "open" }), rows, "2027-01-15"), []);
  assert.match((await warnings(async () => { throw notFound(); }, rows, "2027-01-15"))[0], /nije se mogao provjeriti/);
});

test("readRepo counts every page", async () => {
  const api = async (path) => {
    if (path.includes("/pulls?")) return path.endsWith("page=1") ? Array(100).fill({ draft: false }) : [{ draft: true }, { draft: false }];
    return path.includes("/commits/") ? { sha: "a".repeat(40) } : { default_branch: "main" };
  };
  assert.deepEqual(await readRepo(api, "ductura", "Lab"), { name: "Lab", branch: "main", sha: "a".repeat(40), open: 102, drafts: 1 });
});

test("readStaging never turns an unclear answer into ok", async () => {
  const json = (body) => async () => ({ json: async () => body });
  assert.deepEqual(await readStaging(json({ capabilities: { database: "ok", storage: "nedostupno", signing: "| <b>" } })), [
    ["database", "ok"], ["storage", "nedostupno"], ["signing", "nepoznato"],
  ]);
  assert.ok((await readStaging(async () => { throw new Error("offline"); })).every(([, v]) => v === "nepoznato"));
});

test("githubApi reports the status without the token", async () => {
  const api = githubApi("tajna", "https://api.example", async () => ({ ok: false, status: 403 }));
  await assert.rejects(api("repos/x"), (e) => e.status === 403 && !e.message.includes("tajna"));
});

function recorder(refExists) {
  const calls = [];
  const api = async (path, { method = "GET", body } = {}) => {
    calls.push([method, path, body]);
    if (path.endsWith(`/git/ref/heads/${BRANCH}`)) {
      if (!refExists) throw notFound();
      return { object: { sha: "old" } };
    }
    return { sha: path.endsWith("/trees") ? "tree" : "new" };
  };
  return { api, calls };
}

test("publish creates the branch once, then only adds commits, never by force and only one file", async () => {
  const first = recorder(false);
  await publish(first.api, "tekst", "m");
  assert.deepEqual(first.calls.at(-1)[2], { ref: `refs/heads/${BRANCH}`, sha: "new" });
  const next = recorder(true);
  await publish(next.api, "tekst", "m");
  assert.deepEqual(next.calls.at(-1).slice(0, 1).concat(next.calls.at(-1)[2]), ["PATCH", { sha: "new", force: false }]);
  assert.deepEqual(next.calls[2][2].parents, ["old"]);
  for (const { calls } of [first, next]) {
    assert.deepEqual(calls[1][2].tree.map((t) => t.path), [FILE]);
    assert.ok(calls.filter(([m]) => m !== "GET").every(([, p]) => /\/git\/(trees|commits|refs(\/heads\/stanje)?)$/.test(p)));
  }
});

test("publish stops on any error but a missing branch", async () => {
  await assert.rejects(publish(async () => { throw Object.assign(new Error("HTTP 500"), { status: 500 }); }, "t", "m"), /500/);
});

test("collect marks an unreadable repository and fails when none can be read", async () => {
  const fetchFn = async () => ({ json: async () => ({}) });
  const api = async (path) => {
    if (path.includes("/Lab")) throw notFound();
    if (/\/pulls\/\d+$/.test(path)) return { state: "open" };
    if (path.includes("/pulls?")) return [];
    return path.includes("/commits/") ? { sha: "b".repeat(40) } : { default_branch: "main" };
  };
  const text = await collect({ api, fetchFn });
  assert.match(text, /\| Lab \| nije pročitano \|/);
  assert.match(text, /\| Institution_server \| `main` \| `bbbbbbbbbbbb` \| 0 \| 0 \|/);
  assert.doesNotMatch(text, /sigurnosni-nalazi/);
  await assert.rejects(collect({ api: async () => { throw notFound(); }, fetchFn }), /no repository/);
});
