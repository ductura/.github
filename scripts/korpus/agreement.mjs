// Agreement between the weak labels and the human check (plan §6.5).
//
//   node scripts/korpus/agreement.mjs
//
// Exit code 0 only when the whole sample is checked by a person, kappa is at
// least 0.7 and F1 on each main label at least 0.75; then RAZ-3 may train on
// the weak labels. Otherwise it prints what is missing and exits with 1.
//
//   node scripts/korpus/agreement.mjs --predprovjera
//
// compares the rules with the agent's blind pre-check instead
// (predprovjera-agent-500.jsonl). That is an estimate for tuning the rules
// only: it always exits with 1, because an agent's labels never release RAZ-3.
import { readFileSync, existsSync } from "node:fs";
import { releaseCheck } from "./corpus.mjs";

const dir = new URL("../../docs/korpus/", import.meta.url);
const read = (name) =>
  existsSync(new URL(name, dir))
    ? readFileSync(new URL(name, dir), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l))
    : [];

const sample = read("uzorak-500.jsonl");
const precheck = process.argv.includes("--predprovjera");
const checked = read(precheck ? "predprovjera-agent-500.jsonl" : "provjera-500.jsonl");
const r = releaseCheck(sample, checked);
const blind = checked.length > 0 && checked.every((c) => c.slijepo === true);
const passes = r.passes && !precheck;
const fmt = (x) => x.toFixed(3);
process.stdout.write(
  `provjereno ${r.checked}/${r.of} (${blind ? "slijepo" : "uz prikazan prijedlog ili bez provjere"})\n` +
    `kappa ${fmt(r.kappa)} (prag 0,7)\n` +
    r.perLabel.map((p) => `${p.label}: F1 ${fmt(p.f1)}, P ${fmt(p.precision)}, R ${fmt(p.recall)}, n ${p.support}`).join("\n") +
    `\n${precheck ? "PROCJENA AGENTA, ne otključava RAZ-3" : passes ? "PROLAZI" : "NE PROLAZI"}\n`,
);
process.exit(passes ? 0 : 1);
