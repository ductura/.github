import assert from "node:assert/strict";
import { test } from "node:test";
import { action, parseList, round } from "./straza.mjs";

const HEAD = "a".repeat(40);
const KEY = "a/b#5";
const list = (extra = {}) => ({ repo: { "a/b": ["claude/"] }, smije: {}, zna: [], ...extra });
const allow = (extra = {}) => ({ smije: { [KEY]: { glava: HEAD.slice(0, 8), ...extra } } });

/** Lažni GitHub s jednim otvorenim PR-om #5. */
function fake({ head = HEAD, ci = "success", threads = [], body = "Risk: low", merged = [], later = head } = {}) {
  const puts = [];
  let reads = 0;
  const api = async (path) => {
    if (/\/pulls\?/.test(path)) return [{ number: 5, head: { ref: "claude/x" } }];
    if (path.includes("/check-runs")) return { check_runs: [{ id: 1, name: "ci-ok", status: "completed", conclusion: ci }] };
    if (path.includes("/comments")) return [];
    if (path.includes("review_threads")) return threads;
    const n = Number(/\/pulls\/(\d+)$/.exec(path)[1]);
    if (n !== 5) return { merged: merged.includes(n) };
    return { head: { sha: reads++ ? later : head }, draft: false, mergeable_state: "clean", title: "t", body };
  };
  const put = async (path, fields) => (puts.push({ path, ...fields }), { merged: true, sha: "c".repeat(40) });
  return { api, put, puts };
}

test("only the allowed head is merged by itself", async () => {
  const ok = fake();
  assert.match((await round(ok.api, ok.put, list(allow()))).done[0], /a\/b#5 SPOJEN cccccccc/);
  assert.equal(ok.puts[0].sha, HEAD);

  const other = fake({ head: "d".repeat(40) });
  const r = await round(other.api, other.put, list(allow()));
  assert.equal(other.puts.length, 0);
  assert.match(r.decide[KEY], /SPOJI/);
});

test("a head pushed after the check is not merged", async () => {
  const f = fake({ later: "e".repeat(40) });
  const r = await round(f.api, f.put, list(allow()));
  assert.equal(f.puts.length, 0);
  assert.match(r.decide[KEY], /nova glava/);
});

test("allowance never skips red CI, a missing approval or an open thread", async () => {
  for (const [bad, state] of [
    [{ ci: "failure" }, /CI CRVEN/],
    [{ body: "Risk: critical" }, /TREBA PREGLED/],
    [{ threads: [{ resolved: false }] }, /otvorene niti/],
  ]) {
    const f = fake(bad);
    const r = await round(f.api, f.put, list(allow()));
    assert.equal(f.puts.length, 0);
    assert.match(r.decide[KEY], state);
  }
});

test("a later migration waits for the earlier one without waking anyone", async () => {
  const waits = fake();
  const r = await round(waits.api, waits.put, list(allow({ nakon: [4] })));
  assert.deepEqual([waits.puts.length, r.decide], [0, {}]);
  const goes = fake({ merged: [4] });
  await round(goes.api, goes.put, list(allow({ nakon: [4] })));
  assert.equal(goes.puts.length, 1);
});

test("known waiting is quiet, but a green PR without allowance always asks", () => {
  const pr = (state) => ({ state, head: HEAD });
  const known = list({ zna: [KEY] });
  assert.equal(action(KEY, pr("TREBA PREGLED"), known), "ništa");
  assert.equal(action(KEY, pr("TREBA PREGLED"), list()), "budi");
  assert.equal(action(KEY, pr("SPOJI"), known), "budi");
  assert.equal(action(KEY, pr("ČEKA CI"), list()), "ništa");
});

test("a short head or a bad key is refused", () => {
  const text = (smije) => JSON.stringify({ repo: { "a/b": [] }, smije });
  assert.throws(() => parseList(text({ [KEY]: { glava: "abc" } })), /glavu/);
  assert.throws(() => parseList(text({ [KEY]: {} })), /glavu/);
  assert.throws(() => parseList(text({ 5: { glava: HEAD } })), /vlasnik\/repo#broj/);
  assert.throws(() => parseList("{}"), /nijedan repo/);
});
