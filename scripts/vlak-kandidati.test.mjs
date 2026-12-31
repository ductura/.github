import assert from "node:assert/strict";
import { test } from "node:test";
import { candidates, parseArgs, trainHeads } from "./vlak-kandidati.mjs";

const sha = (c) => c.repeat(40);

test("članovi se čitaju iz popisa i iz tablice", () => {
  assert.deepEqual([...trainHeads(`- #5 ${sha("a")} naslov\n| #6 | ${sha("b")} | naslov |\n- #7 bez glave`)], [[5, sha("a")], [6, sha("b")]]);
});

test("nudi samo odobrene na točnoj glavi koji nisu u vlaku", async () => {
  const pr = (number, c) => ({ number, title: `t${number}`, body: "Risk: standard", head: { sha: sha(c) } });
  const ok = (c) => [{ author_association: "MEMBER", body: `Presuda: ODOBRENO\nHead: ${sha(c)}` }];
  const comments = { 1: ok("1"), 2: ok("9"), 3: ok("3"), 4: ok("4") };
  const api = async (path) => {
    if (path === "repos/a/b/pulls/10") return { body: `- #3 ${sha("3")} t\n- #4 ${sha("8")} t` };
    if (/\/pulls\?/.test(path)) return [pr(4, "4"), pr(1, "1"), pr(2, "2"), pr(3, "3")];
    return comments[/issues\/(\d+)\//.exec(path)[1]];
  };
  const found = await candidates(api, { repo: "a/b", vlak: [10] });
  assert.deepEqual(found.map((m) => m.number), [1, 4]);
});

test("krivi argumenti se odbijaju", () => {
  assert.throws(() => parseArgs(["--vlak", "x"]));
  assert.throws(() => parseArgs(["--spoji", "1"]));
});
