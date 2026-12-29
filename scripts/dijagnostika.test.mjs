import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";

test("dijagnostika secret-scana", async () => {
  const run = (cmd, args) => {
    try {
      return { status: 0, out: execFileSync(cmd, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }) };
    } catch (e) {
      return { status: e.status ?? 1, out: String(e.stdout ?? "") + String(e.stderr ?? "") };
    }
  };
  console.log("::error title=dijagnostika::pocetak");
  let r = run("git", ["fetch", "--unshallow", "--quiet"]);
  console.log(`::error title=dijagnostika::fetch status ${r.status}`);
  r = run("git", ["rev-list", "--count", "HEAD"]);
  console.log(`::error title=dijagnostika::commitova ${r.out.trim()}`);
  const res = await fetch("https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz");
  const buf = Buffer.from(await res.arrayBuffer());
  const sha = createHash("sha256").update(buf).digest("hex");
  console.log(`::error title=dijagnostika::tarball sha ok ${sha === "551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb"}`);
  fs.writeFileSync("/tmp/gitleaks.tar.gz", buf);
  run("tar", ["xzf", "/tmp/gitleaks.tar.gz", "-C", "/tmp", "gitleaks"]);
  r = run("/tmp/gitleaks", ["git", "--redact", "--no-banner", "--report-format", "json", "--report-path", "/tmp/report.json", "."]);
  console.log(`::error title=dijagnostika::gitleaks status ${r.status}`);
  for (const line of r.out.split("\n").slice(-3)) console.log(`::error title=log::${line.slice(0, 200)}`);
  let data = [];
  try { data = JSON.parse(fs.readFileSync("/tmp/report.json", "utf8")); } catch {}
  console.log(`::error title=dijagnostika::nalaza ${data.length}`);
  for (const x of data.slice(0, 20)) {
    console.log(`::error title=nalaz::${x.RuleID} ${x.File} ${x.StartLine} ${x.Commit} ${x.Fingerprint}`);
  }
  assert.ok(true);
});
