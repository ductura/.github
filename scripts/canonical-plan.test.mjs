// Run automatically in self-test.yml via node --test scripts/*.test.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { decisions } from "./stanje-plana.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dir = join(root, "docs/plan");
const read = path => readFileSync(path, "utf8");
const doc = name => read(join(dir, name));
const plan = doc("PLAN.md");
const url = "https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md";
const legacy = /(?:DUCTURA-)?MASTER-PLAN-[\d.]+\.md|PLAN-(?:MIGRACIJE|ARHIVA)\.md|arhiva\//i;
const claim = /(?:^#+ .*?(?:kanonski|glavni) plan|(?:ovo je|ovaj dokument je|jedini) (?:kanonski|glavni) plan|^\*{0,2}(?:kanonski|glavni) plan\s*:)/im;

test("one development plan and a readable decision table", () => {
  assert.ok(claim.test(plan));
  assert.ok(decisions(plan).length);
  for (const name of readdirSync(dir, { recursive: true })) {
    if (!name.endsWith(".md") || name.startsWith("arhiva/")) continue;
    const source = doc(name);
    if (name !== "PLAN.md") {
      assert.doesNotMatch(source.replaceAll("[jedini kanonski plan](" + url + ")", ""), claim, name);
      if (!["MASTER-PLAN-2.0.md", "DUCTURA-MASTER-PLAN-5.0.md"].includes(name)) {
        assert.doesNotMatch(name, /(?:^|\/)(?:DUCTURA-)?MASTER-PLAN-[\d.]+\.md$/i, name);
      }
    }
    for (const [, path] of source.matchAll(/\]\(([^)#\s]+)/g)) {
      if (/^(?:https?:|mailto:)/.test(path)) continue;
      const target = resolve(dirname(join(dir, name)), decodeURIComponent(path));
      assert.ok(target.startsWith(resolve(root) + sep) && existsSync(target), name + " → " + path);
    }
    for (const line of source.split(/\n|\. +/)) {
      if (/prioritet|redoslijed|prvo pročitaj|kanonski plan/i.test(line) && /\]\([^)]*arhiva\//i.test(line))
        assert.fail(name + " → " + line);
    }
  }
});

test("every launch and handoff reads the same main revision", () => {
  const entries = ["AGENTS.md", "CLAUDE.md", "README.md", "scripts/new-repo/generate.mjs",
    "scripts/new-repo/templates/common/README.md"];
  const names = ["MASTER-5-ORKESTRATOR", "OBLAK-NALOG", "AUTONOMIJA"];
  for (const mode of ["DUAL", "CODEX_ONLY", "CLAUDE_ONLY"]) {
    for (const prefix of ["A2", "FAZE-0.1-0.6", "NASTAVAK"]) names.push(prefix + "-" + mode);
  }
  for (const path of [...entries, ...names.map(n => "docs/plan/" + n + ".md")]) {
    const source = read(join(root, path));
    assert.ok(source.includes(url), path);
    assert.doesNotMatch(source, legacy, path);
    if (!path.endsWith("README.md")) assert.match(source, /puni SHA/, path);
  }
});

function validateTasks(queue, matrix) {
  const areas = new Map();
  for (const [, area, prefixes] of plan.matchAll(/^\| (\d+) \| ([A-Z0-9, -]+) \|$/gm)) {
    if (!plan.includes("](MASTER-5-DIO-" + area + "-")) continue;
    for (const prefix of prefixes.split(", ")) areas.set(prefix, area);
  }
  const ids = [];
  const lines = new Map();
  let section;
  for (const [index, line] of queue.split("\n").entries()) {
    if (line.startsWith("# ")) section = line;
    const cells = line.split("|").map(s => s.trim());
    if (cells.length !== 11 || ["ID", "---"].includes(cells[1])) continue;
    let id = cells[1];
    if (/^R\d+$/.test(id)) {
      const area = /dio (3|9)\b/.exec(section)?.[1];
      assert.ok(area, section);
      id = area + "-" + id;
    }
    assert.ok(/\d$/.test(id) && areas.has(id.replace(/\d+$/, "")), "Bez stavke plana: " + id);
    ids.push(id);
    lines.set(id, index + 1);
  }
  const assignments = [];
  for (const [, id, number] of matrix.matchAll(/^\| \[([^\]]+)\]\([^)]*#L(\d+)\)/gm)) {
    assert.equal(lines.get(id), Number(number), id + ": redak kartice mora odgovarati matrici");
    assignments.push(id);
  }
  assert.ok(ids.length >= 467, "Nedostaju izvorni zadaci");
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(ids.sort(), assignments.sort());
}

test("all queue IDs map to plan sections and exactly one matrix entry", () => {
  const queue = doc("MASTER-5-OPERATIVNI-RED-ZADATAKA.md");
  const matrix = doc("MASTER-5-MATRICA.md");
  validateTasks(queue, matrix);
  assert.throws(() => validateTasks(queue.replace("| M5-01 |", "| X-01 |"), matrix), /Bez stavke/);
  assert.throws(() => validateTasks(queue, matrix.replace("[M5-01]", "[M5-02]")));
});
