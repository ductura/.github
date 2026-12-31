import assert from "node:assert/strict";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { capture, hideAddresses, loadPlaywright, parseArgs, report, slug } from "./snimke.mjs";

test("arguments, names and hidden addresses", () => {
  assert.deepEqual(parseArgs(["/a", "--sirine", "390,820"]).sirine, [390, 820]);
  assert.throws(() => parseArgs([]), /rutu/);
  assert.throws(() => parseArgs(["/a", "--sirine", "x"]), /širine/);
  assert.equal(slug("http://h/a/b?c=1"), "a-b-c-1");
  assert.equal(slug("http://h/"), "pocetna");
  assert.equal(hideAddresses("goto https://demo.vercel.app/x failed"), "goto <adresa> failed");
});

test("report names overflow, HTTP error and identical themes", () => {
  const out = report([{ width: 390, theme: "light", status: 404, overflow: 20, elements: ["div.a"] }], "/x/sve.png", [390]);
  assert.match(out, /390 svijetla: HTTP 404; preljev 20 px \(div\.a\)/);
  assert.match(out, /PAZI/);
});

const playwright = loadPlaywright();

test("captures both themes from a local page", { skip: !playwright && "no Playwright here" }, async () => {
  const server = createServer((_, res) => res.end(
    `<!doctype html><style>body{margin:0}:root[data-theme=dark]{background:#000;color:#fff}</style><div id="w" style="width:500px">x</div>`));
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const out = mkdtempSync(join(tmpdir(), "snimke-test-"));
  try {
    const opts = parseArgs(["/", "--baza", `http://127.0.0.1:${server.address().port}`, "--izlaz", out, "--sirine", "390,820"]);
    const { shots, sheet, identical } = await capture(opts, playwright);
    assert.equal(shots.length, 4);
    assert.deepEqual(identical, []);
    assert.equal(shots[0].overflow, 110);
    assert.deepEqual(shots[0].elements, ["div#w"]);
    assert.equal(shots[1].overflow, 0);
    assert.ok(statSync(sheet).size > 1000);
  } finally {
    server.close();
    rmSync(out, { recursive: true, force: true });
  }
});
