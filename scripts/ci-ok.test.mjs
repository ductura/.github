// The required status of this repository: every job is counted, none may be
// skipped, and the block is the exact one of ductura/zajednicke-provjere ci-ok.yml.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";

const dir = new URL("../.github/workflows/", import.meta.url);
const text = readFileSync(new URL("self-test.yml", dir), "utf8");
const { jobs } = parse(text);
const step = jobs["ci-ok"].steps[0];
const run = (needs) => spawnSync("bash", ["-c", step.run], { env: { PATH: process.env.PATH, RESULTS: JSON.stringify(needs), ALLOW_SKIPPED: step.env.ALLOW_SKIPPED }, encoding: "utf8" });
const all = (over = {}) => Object.fromEntries(jobs["ci-ok"].needs.map((j) => [j, { result: over[j] ?? "success" }]));

test("ci-ok needs every other job, always runs and allows no skip", () => {
  assert.deepEqual([...jobs["ci-ok"].needs].sort(), Object.keys(jobs).filter((j) => j !== "ci-ok").sort());
  assert.equal(jobs["ci-ok"].if, "${{ always() }}");
  assert.equal(jobs["ci-ok"].name, "ci-ok");
  assert.equal(step.env.RESULTS, "${{ toJSON(needs) }}");
  assert.equal(step.env.ALLOW_SKIPPED, "");
  for (const [name, job] of Object.entries(jobs)) if (name !== "ci-ok") assert.equal(job.if, undefined, name);
});

test("ci-ok is green only over success of every job", () => {
  assert.equal(run(all()).status, 0);
  for (const job of jobs["ci-ok"].needs)
    for (const result of ["failure", "cancelled", "skipped"]) assert.equal(run(all({ [job]: result })).status, 1, `${job} ${result}`);
  assert.equal(run({}).status, 1);
});

test("the block is the one of the shared ci-ok.yml", () => {
  assert.equal(createHash("sha256").update(step.run).digest("hex"), "745e49eac5a5f871e51b02a08f29f0a101e644f6abe0cd1c5262de0b68adb8a2");
});

test("no step may fail unseen and no other workflow runs on a pull request or push", () => {
  assert.doesNotMatch(text, /continue-on-error/);
  for (const file of readdirSync(dir)) {
    if (file === "self-test.yml") continue;
    const on = parse(readFileSync(new URL(file, dir), "utf8")).on;
    const events = typeof on === "string" ? [on] : Array.isArray(on) ? on : Object.keys(on);
    for (const e of events) assert.ok(["workflow_call", "workflow_dispatch", "schedule"].includes(e), `${file}: ${e}`);
  }
});
