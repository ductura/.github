// The check of the sample (plan §6.5): shows each sentence of
// docs/korpus/uzorak-500.jsonl with the sentences around it and the proposed
// label, and records the label in docs/korpus/provjera-500.jsonl.
//
// Decision of 18. 12. 2026. (Daniel, verbatim: „Da, agent ne ja, doslovno
// agent je pametniji od mene.”): the test set is labelled by an independent,
// blind agent, not by a person. The agent writes the same rows this tool
// writes, with tko "agent (Daniel 18. 12.)" and slijepo true; this tool reads
// them as done and only asks about sentences that are still missing.
//
//   node scripts/korpus/check.mjs --tko "Lab" [--prikazi-prijedlog]
//
// Keys: Enter keeps the proposal (only with --prikazi-prijedlog), 1–9 pick a
// label, "p" goes back one, "q" saves and stops. Every answer is saved at once,
// so the check can stop and continue another day.
//
// Without --prikazi-prijedlog the proposal stays hidden: the person labels
// blind, which is what kappa assumes. With it the check is faster but leans
// towards the proposal; the agreement report states which way was used.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { LABELS } from "./rules.mjs";

const dir = new URL("../../docs/korpus/", import.meta.url);
const OUT = new URL("provjera-500.jsonl", dir);
const i = process.argv.indexOf("--tko");
const who = i > 0 ? process.argv[i + 1] : null;
const showProposal = process.argv.includes("--prikazi-prijedlog");
if (!who) {
  process.stderr.write('Napiši tko provjerava: --tko "Lab" ili --tko "vlasnik".\n');
  process.exit(2);
}

const sample = readFileSync(new URL("uzorak-500.jsonl", dir), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
const done = new Map();
if (existsSync(OUT)) {
  for (const line of readFileSync(OUT, "utf8").split("\n").filter(Boolean)) {
    const row = JSON.parse(line);
    done.set(row.id, row);
  }
}
const save = () => {
  const rows = sample.filter((s) => done.has(s.id)).map((s) => JSON.stringify(done.get(s.id)));
  writeFileSync(OUT, rows.length ? rows.join("\n") + "\n" : "");
};

const rl = createInterface({ input: process.stdin, output: process.stdout });
const menu = LABELS.map((l, n) => `${n + 1} ${l}`).join("  ");
let at = sample.findIndex((s) => !done.has(s.id));
while (at >= 0 && at < sample.length) {
  const s = sample[at];
  process.stdout.write(
    `\n[${at + 1}/${sample.length}] ${s.id}\n` +
      (s.prije ? `   prije: ${s.prije}\n` : "") +
      `>> ${s.tekst}\n` +
      (s.poslije ? `   poslije: ${s.poslije}\n` : "") +
      (showProposal ? `   prijedlog: ${s.prijedlog}\n` : "") +
      `${menu}\n`,
  );
  const answer = (await rl.question("> ")).trim();
  if (answer === "q") break;
  if (answer === "p") {
    at = Math.max(0, at - 1);
    continue;
  }
  const label = answer === "" && showProposal ? s.prijedlog : LABELS[Number(answer) - 1];
  if (!label) continue;
  done.set(s.id, { id: s.id, oznaka: label, tko: who, slijepo: !showProposal, kada: new Date().toISOString().slice(0, 10) });
  save();
  at += 1;
}
rl.close();
process.stdout.write(`\nProvjereno ${done.size} od ${sample.length}.\n`);
