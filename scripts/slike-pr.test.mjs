import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

const py = (code) =>
  JSON.parse(
    execFileSync("python3", ["-c", `import importlib.util, json\ns = importlib.util.spec_from_file_location("s", "scripts/slike-pr.py")\nm = importlib.util.module_from_spec(s)\ns.loader.exec_module(m)\nprint(json.dumps(${code}))`], {
      cwd: new URL("..", import.meta.url).pathname,
      encoding: "utf8",
    }),
  );

test("only new pictures of the asked theme are taken", () => {
  const names = [
    "docs/snimke/x/poslije-1440-dark.png",
    "docs/snimke/x/poslije-1440-svijetla.png",
    "docs/snimke/x/prije-1440-dark.png",
    "docs/snimke/x/prije/popis-tamna.png",
    "docs/snimke/x/prijedlog-tamna.png",
    "docs/snimke/x/README.md",
    "e2e/shot-dark.png",
  ];
  assert.deepEqual(py(`[n for n in ${JSON.stringify(names)} if m.wanted(n, "tamna")]`), [names[0], names[4]]);
  assert.deepEqual(py(`[n for n in ${JSON.stringify(names)} if m.wanted(n, "obje")]`), [names[0], names[1], names[4]]);
});

test("pictures never overlap and never leave the sheet", () => {
  assert.deepEqual(py("m.place([(560, 350), (230, 480), (560, 350), (560, 350)], 1600, 10)"), [
    [[0, 0], [570, 0], [810, 0], [0, 490]],
    840,
  ]);
});
