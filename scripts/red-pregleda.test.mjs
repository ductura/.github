import assert from "node:assert/strict";
import { test } from "node:test";
import { own, parseArgs, parseClaims, ready, risk, run } from "./red-pregleda.mjs";

const sha = (c) => c.repeat(40);
const REPO = "o/r";
const pr = (number, head, body, more = {}) => ({
  number, title: `PR ${number}`, body: `Spremno za pregled: da\n${body}`, head: { sha: sha(head), ref: `claude/x${number}` },
  created_at: `2026-12-0${number}T00:00:00Z`, ...more,
});
const member = (body) => ({ id: 1, author_association: "MEMBER", body });

function fake(prs, comments = {}) {
  const state = { board: null, writes: 0 };
  const api = async (path) => {
    if (path.startsWith(`repos/${REPO}/pulls?`)) return prs;
    if (path.startsWith("repos/o/g/issues/1/comments")) return state.board ? [{ ...member(state.board), id: 9 }] : [];
    if (path.includes("/compare/")) return { files: [{ filename: "novo.ts" }] };
    if (path.includes("/files?")) return Array.from({ length: 20 }, (_, i) => ({ filename: `a/${i}.ts` }));
    const n = /issues\/(\d+)\/comments/.exec(path)?.[1];
    if (n) return comments[n] ?? [];
    throw new Error(`neočekivano ${path}`);
  };
  const write = async (_method, _path, { body }) => {
    state.writes++;
    state.board = body;
  };
  return { api, write, state };
}

const opts = (moj, razina = "opus") => parseArgs(["--moj", moj, "--razina", razina, "--repo", REPO, "--komentar", "o/g#1"]);
const quiet = { sleep: async () => {} };

test("argumenti se provjeravaju", () => {
  assert.throws(() => parseArgs(["--razina", "opus"]), /--moj/);
  assert.throws(() => parseArgs(["--moj", "20", "--razina", "haiku"]), /--razina/);
  assert.equal(parseArgs(["--stanje"]).stanje, true);
});

test("spremnost, rizik i vlastiti PR", () => {
  assert.equal(ready({ body: "**Spremno za pregled:** da" }), true);
  assert.equal(ready({ body: "Spremno za pregled: ne" }), false);
  assert.equal(risk("Risk: nisko (skripta)"), "standard");
  assert.equal(risk("Risk: kritično"), "critical");
  assert.equal(risk("bez retka"), "critical");
  assert.equal(own({ body: "Agent: pisac 45" }, "45"), true);
  assert.equal(own({ body: "Agent: pisac 145" }, "45"), false);
  assert.equal(own({ body: "…/session_AB" }, "45", "cse_AB"), true);
});

test("dvije sesije dobivaju različite PR-ove, ista sesija opet svoj", async () => {
  const f = fake([pr(1, "a", "Risk: low"), pr(2, "b", "Risk: low")]);
  assert.match((await run(f.api, f.write, opts("12"), quiet))[0], /#1 /);
  assert.match((await run(f.api, f.write, opts("20"), quiet))[0], /#2 /);
  assert.match((await run(f.api, f.write, opts("12"), quiet))[0], /#1 /);
  assert.equal((await run(f.api, f.write, opts("43"), quiet))[0], "Nema PR-a koji čeka tvoj pregled.");
  assert.equal(parseClaims(f.state.board).length, 2);
});

test("vlak i E1 prvi; sonnet ne dobiva critical; presuđeni i vlastiti otpadaju", async () => {
  const prs = [
    pr(1, "a", "Risk: low"),
    pr(2, "b", "Risk: low\nTask: E1"),
    pr(3, "c", "Risk: critical", { head: { sha: sha("c"), ref: "claude/vlak-7" }, created_at: "2026-09-01T00:00:00Z" }),
    pr(4, "d", "Risk: low\nAgent: sesija 20", { created_at: "2026-11-01T00:00:00Z" }),
    pr(5, "e", "Risk: low", { created_at: "2026-10-01T00:00:00Z" }),
  ];
  const comments = { 5: [member(`Presuda: ODOBRENO\nHead: ${sha("e")}`)] };
  const first = async (razina) => {
    const f = fake(prs, comments);
    return (await run(f.api, f.write, opts("20", razina), quiet))[0];
  };
  assert.match(await first("opus"), /#3 /);
  assert.match(await first("sonnet"), /#2 /);
});

test("istekla rezervacija i nova glava oslobađaju PR", async () => {
  const f = fake([pr(1, "a", "Risk: low")]);
  let time = Date.parse("2026-12-31T10:00:00Z");
  const clock = { ...quiet, now: () => time };
  await run(f.api, f.write, opts("12"), clock);
  time += 59 * 60_000;
  assert.match((await run(f.api, f.write, opts("20"), clock))[0], /^Nema/);
  time += 2 * 60_000;
  assert.match((await run(f.api, f.write, opts("20"), clock))[0], /#1 /);
  const g = fake([pr(1, "b", "Risk: low")]);
  g.state.board = f.state.board;
  assert.match((await run(g.api, g.write, opts("12"), clock))[0], /#1 /);
});

test("prepisana rezervacija se ponavlja na drugom PR-u", async () => {
  const f = fake([pr(1, "a", "Risk: low"), pr(2, "b", "Risk: low")]);
  let raced = false;
  const sleep = async () => {
    if (raced) return;
    raced = true;
    f.state.board = f.state.board.replace("| 12 |", "| 20 |");
  };
  assert.match((await run(f.api, f.write, opts("12"), { sleep }))[0], /#2 /);
});

test("ispis: najviše 10 redaka, razlika od zadnje presude, stanje u jednom retku", async () => {
  const f = fake([pr(1, "a", "Risk: low")]);
  const full = await run(f.api, f.write, opts("12"), quiet);
  assert.ok(full.length <= 10);
  assert.match(full[2], /cijeli pregled/);
  assert.match(full.join(" "), /a\/19\.ts/);
  const g = fake([pr(1, "a", "Risk: low")], { 1: [member(`Presuda: TRAŽI IZMJENE\nHead: ${sha("f")}`)] });
  const diff = await run(g.api, g.write, opts("12"), quiet);
  assert.match(diff[2], new RegExp(`razlika od ${sha("f")}`));
  assert.equal(diff.at(-1), "  novo.ts");
  const s = await run(g.api, g.write, parseArgs(["--stanje", "--repo", REPO]), quiet);
  assert.deepEqual(s, ["Čeka presudu: 1 (critical 0, ostalo 1)"]);
});

test("nedostupan repo se preskače uz upozorenje", async () => {
  const warned = [];
  const out = await run(async () => Promise.reject(new Error("HTTP 403")), null, parseArgs(["--stanje"]), { warn: (m) => warned.push(m) });
  assert.equal(warned.length, 3);
  assert.match(out[0], /: 0 /);
});
