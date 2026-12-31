import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { format, report, summarize, taskLabel } from "./tokeni-izvjestaj.mjs";

const at = new Date().toISOString();
const user = (content) => JSON.stringify({ type: "user", timestamp: at, message: { content } });
const call = (id, model, output, timestamp = at) => JSON.stringify({
  type: "assistant", timestamp,
  message: { id, model, usage: { input_tokens: 10, cache_creation_input_tokens: 100, cache_read_input_tokens: 1000, output_tokens: output } },
});

test("task label is short and safe", () => {
  assert.equal(taskLabel("Agent: X\nTask: skripte za štednju.\n"), "skripte za štednju");
  assert.equal(taskLabel("radi UTF-8 pa CI-12"), "CI-12");
  assert.equal(taskLabel("PR: `Agent:`, `Task: skripte za štednju` i SHA"), "skripte za štednju");
  assert.equal(taskLabel("plan docs/WORKFLOW-MODELI-2026-12-29.md"), null);
  assert.equal(taskLabel("bez ičega"), null);
});

test("repeated message ids count once; old and broken lines are not counted", () => {
  const r = summarize([call("a", "m", 1), call("a", "m", 7), call("b", "m", 2, "2000-01-01T00:00:00Z"), "{"], Date.now() - 1000 * 60);
  assert.deepEqual(r.models.m, { calls: 1, input: 10, cacheWrite: 100, cacheRead: 1000, output: 7 });
  assert.equal(r.max, 1110);
  assert.equal(r.bad, 1);
});

test("report groups by model and task and joins subagents, without message content", () => {
  const root = mkdtempSync(join(tmpdir(), "tokeni-"));
  try {
    mkdirSync(join(root, "p", "s1", "subagents"), { recursive: true });
    writeFileSync(join(root, "p", "s1.jsonl"), [user("Task: AB-1\ntajna=xyz"), call("a", "opus", 5)].join("\n"));
    writeFileSync(join(root, "p", "s1", "subagents", "x.jsonl"), [user("Task: CD-2"), call("b", "haiku", 3)].join("\n"));
    const r = report(root);
    assert.equal(r.sessions.length, 1);
    assert.equal(r.sessions[0].subagents, 1);
    assert.deepEqual(Object.keys(r.tasks), ["AB-1"]);
    assert.deepEqual(Object.keys(r.models).sort(), ["haiku", "opus"]);
    assert.equal(r.total.output, 8);
    assert.doesNotMatch(format(r), /tajna|xyz/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
