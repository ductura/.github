import assert from "node:assert/strict";
import { test } from "node:test";
import { action, mainState, parseList, release, round } from "./straza.mjs";

const HEAD = "a".repeat(40);
const KEY = "a/b#5";
const list = (extra = {}) => ({ repo: { "a/b": ["claude/"] }, smije: {}, zna: [], main: {}, pusti: [], prolaza: 2, ...extra });
const allow = (extra = {}) => ({ smije: { [KEY]: { glava: HEAD.slice(0, 8), ...extra } } });

/** Lažni GitHub s jednim otvorenim PR-om #5. */
function fake({ head = HEAD, ci = "success", threads = [], body = "Risk: low", merged = [], later = head, main = ["success"], fail = false } = {}) {
  const puts = [];
  let reads = 0;
  const api = async (path) => {
    if (path.includes("/actions/workflows/"))
      return { workflow_runs: main.map((conclusion, i) => ({ conclusion, run_number: 100 - i, head_sha: "f".repeat(40) })) };
    if (/\/pulls\?/.test(path)) return [{ number: 5, head: { ref: "claude/x" } }];
    if (path.includes("/check-runs")) return { check_runs: [{ id: 1, name: "ci-ok", status: "completed", conclusion: ci }] };
    if (path.includes("/comments")) return [];
    if (path.includes("review_threads")) return threads;
    const n = Number(/\/pulls\/(\d+)$/.exec(path)[1]);
    if (n !== 5) return { merged: merged.includes(n) };
    return { head: { sha: reads++ ? later : head }, draft: false, mergeable_state: "clean", title: "t", body };
  };
  const put = async (path, fields) => {
    if (fail) throw new Error("HTTP 405");
    puts.push({ path, ...fields });
    return { merged: true, sha: "c".repeat(40) };
  };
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
  const known = list({ zna: [`${KEY}@${HEAD.slice(0, 8)}`] });
  assert.equal(action(KEY, pr("TREBA PREGLED"), known), "ništa");
  assert.equal(action(KEY, pr("TREBA PREGLED"), list()), "budi");
  assert.equal(action(KEY, { ...pr("TREBA PREGLED"), head: "b".repeat(40) }, known), "budi", "a new head asks again");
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

test("a red or unknown main lets in only a marked fix, and says so", async () => {
  for (const [main, state] of [
    [["failure"], /main CRVEN/],
    [["cancelled", "timed_out", "success"], /main CRVEN/],
    [["cancelled"], /main NEPOZNAT/],
  ]) {
    const f = fake({ main });
    const r = await round(f.api, f.put, list(allow()));
    assert.equal(f.puts.length, 0);
    assert.match(r.decide["a/b#main"], state);
    const fix = fake({ main });
    await round(fix.api, fix.put, list(allow({ popravak: true })));
    assert.equal(fix.puts.length, 1);
  }
  const quiet = fake({ main: ["failure"] });
  const r = await round(quiet.api, quiet.put, list({ ...allow(), zna: ["a/b#main@ffffffff"] }));
  assert.deepEqual([quiet.puts.length, r.decide], [0, {}]);
});

test("the newest judged run on main decides, whatever order they come in", async () => {
  const api = async () => ({
    workflow_runs: [
      { conclusion: "success", run_number: 1, head_sha: HEAD },
      { conclusion: "failure", run_number: 3, head_sha: HEAD },
      { conclusion: "cancelled", run_number: 4, head_sha: HEAD },
    ],
  });
  assert.equal((await mainState(api, "a/b")).state, "CRVEN");
});

test("a failed merge is reported instead of ending the round", async () => {
  const f = fake({ fail: true });
  assert.match((await round(f.api, f.put, list(allow()))).decide[KEY], /GREŠKA PRI SPAJANJU: HTTP 405/);
});

test("a typo in the list stops it instead of opening a gate", () => {
  const text = (rule, extra = {}) => JSON.stringify({ repo: { "a/b": [] }, smije: { [KEY]: { glava: HEAD, ...rule } }, ...extra });
  assert.throws(() => parseList(text({ nakon: "21" })), /popis brojeva/);
  assert.throws(() => parseList(text({ nakon: ["21"] })), /popis brojeva/);
  assert.throws(() => parseList(text({ nakom: [21] })), /nepoznat ključ nakom/);
  assert.throws(() => parseList(text({ popravak: "ne" })), /popravak/);
  assert.throws(() => parseList(text({}, { smje: {} })), /nepoznat ključ smje/);
  assert.throws(() => parseList(text({}, { zna: [KEY] })), /zna/);
  assert.deepEqual(parseList(text({ nakon: [21] })).smije[KEY].nakon, [21]);
});

test("drafts are released in order, on their exact head and only into free places", () => {
  const draft = { state: "NACRT", head: HEAD };
  // GitHub nakon pomaka maina ponovno računa spajanje, a prolaz i dalje teče.
  const running = { state: "ČEKA GITHUB", head: HEAD, running: true };
  const pusti = [7, 5, 6].map((n) => ({ pr: `a/b#${n}`, glava: HEAD.slice(0, 8) }));
  const opts = { pusti, prolaza: 2 };
  assert.deepEqual(release("a/b", { 5: draft, 6: draft, 7: draft }, opts), [7, 5]);
  assert.deepEqual(release("a/b", { 5: draft, 6: draft, 7: draft, 8: running }, opts), [7]);
  assert.deepEqual(release("a/b", { 5: draft, 8: running, 9: running, 10: running }, opts), []);
  assert.deepEqual(release("a/b", { 5: { ...draft, head: "b".repeat(40) } }, opts), []);
  assert.deepEqual(release("a/bc", { 5: draft }, opts), []);
});

test("the queue of drafts is checked when it is read", () => {
  const text = (extra) => JSON.stringify({ repo: { "a/b": ["claude/"] }, ...extra });
  assert.deepEqual(parseList(text({ pusti: [{ pr: KEY, glava: HEAD }] })).prolaza, 2);
  for (const bad of [{ pusti: [{ pr: KEY }] }, { pusti: [{ pr: "5", glava: HEAD }] }, { pusti: {} }, { prolaza: 0 }]) assert.throws(() => parseList(text(bad)));
});

test("a draft with a new head stays a draft", async () => {
  const sent = [];
  const f = fake({ later: "e".repeat(40) });
  const api = async (path) => (/\/pulls\/5$/.test(path) ? { ...(await f.api(path)), draft: true } : f.api(path));
  await round(api, f.put, list({ pusti: [{ pr: KEY, glava: HEAD.slice(0, 8) }] }), async (repo, n) => sent.push(n));
  assert.deepEqual(sent, []);
});

test("an objection to a member stops the train", async () => {
  const other = "b".repeat(40);
  const go = async ({ body = `Risk: low\n- #7 ${HEAD} x`, member = {}, comments = [], threads = [] } = {}) => {
    const f = fake({ body });
    const api = async (path) => {
      if (/\/pulls\?/.test(path)) return [{ number: 5, head: { ref: "vlak/1" } }];
      if (/\/pulls\/5$/.test(path)) {
        const pr = await f.api(path);
        return { ...pr, head: { ...pr.head, ref: "vlak/1" } };
      }
      if (/\/pulls\/7$/.test(path)) return { state: "open", merged: false, head: { sha: other }, ...member };
      if (path.includes("/issues/7/comments")) return comments;
      if (path.includes("/pulls/7/ccr")) return threads;
      return f.api(path);
    };
    const r = await round(api, f.put, { ...list(allow()), repo: { "a/b": ["vlak/"] } });
    return { puts: f.puts.length, said: r.decide[KEY] ?? "" };
  };
  const no = (head) => [{ author_association: "MEMBER", body: `PRESUDA: TRAŽI IZMJENE\n${head}` }];
  assert.equal((await go()).puts, 1);
  assert.equal((await go({ member: { state: "closed", merged: true } })).puts, 1);
  for (const [bad, why] of [
    [{ comments: no(HEAD) }, /#7 TRAŽI IZMJENE/],
    [{ comments: no(other) }, /#7 TRAŽI IZMJENE/],
    [{ threads: [{ resolved: false }] }, /#7 otvorene niti/],
    [{ threads: null }, /#7 niti se ne mogu/],
    [{ member: { state: "closed" } }, /#7 je zatvoren/],
    [{ body: "Risk: low" }, /nema popis/],
  ]) {
    const r = await go(bad);
    assert.equal(r.puts, 0);
    assert.match(r.said, why);
  }
});

test("a red main releases nothing", async () => {
  const sent = [];
  const gh = fake();
  const api = async (path) => {
    const said = await gh.api(path);
    return /\/pulls\/5$/.test(path) ? { ...said, draft: true } : said;
  };
  const pusti = [{ pr: KEY, glava: HEAD.slice(0, 8) }];
  const ready = async (repo, n) => sent.push(`${repo}#${n}`);
  await round(api, gh.put, list({ pusti }), ready);
  assert.deepEqual(sent, [KEY]);
  const red = fake({ main: ["failure"] });
  const redApi = async (path) => (/\/pulls\/5$/.test(path) ? { ...(await red.api(path)), draft: true } : red.api(path));
  await round(redApi, red.put, list({ pusti }), ready);
  assert.deepEqual(sent, [KEY]);
});
