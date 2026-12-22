// RAZ-ISPITNI-USKLADEN: the reconciled test set of the sample (plan §6.5).
//
// The two voters are the test set of 18. 12. (provjera-500.jsonl) and a
// second blind agent of another model (drugi-500.jsonl). Where they agree,
// their label stands; where they differ, a third blind agent decides
// (presuda-500.jsonl). Each agent saw only the sentences with the sentences
// around them and OZNAKE.md, never another label, the rules or a model.
// Orchestrator, 18. 12. 2026. (Ductus#2074), option B.
//
// The pre-check (predprovjera-agent-500.jsonl) does not vote: the settings of
// RAZ-3 were chosen against it. A first attempt with it as a voter gave a set
// almost equal to it (the third agent sided with it in 203 of 218 verdicts,
// kappa 0.96 with it), so it stays a raw file only.
//
//   node scripts/korpus/uskladi.mjs
//
// writes docs/korpus/ispitni-500.jsonl, the test set a model is released
// against. The two raw labellings stay as they are, so this can always be
// redone.
import { readFileSync, writeFileSync } from "node:fs";

/**
 * One line per sample sentence, in sample order: the agreed label
 * (`izvor: "slozni"`) or the third agent's (`izvor: "presuda"`). Throws when a
 * labelling misses a sentence, or the verdicts are not exactly the disputed
 * sentences: the test set is never partly guessed.
 */
export function reconcile(sample, first, second, verdicts) {
  const a = new Map(first.map((l) => [l.id, l.oznaka]));
  const b = new Map(second.map((l) => [l.id, l.oznaka]));
  const v = new Map(verdicts.map((l) => [l.id, l.oznaka]));
  if (v.size !== verdicts.length) throw new Error("a verdict is given twice");
  const disputed = new Set();
  const out = sample.map((s) => {
    if (!a.has(s.id) || !b.has(s.id)) throw new Error(`not labelled twice: ${s.id}`);
    if (a.get(s.id) === b.get(s.id)) return { id: s.id, oznaka: a.get(s.id), izvor: "slozni", slijepo: true };
    disputed.add(s.id);
    if (!v.has(s.id)) throw new Error(`no verdict for a disputed sentence: ${s.id}`);
    return { id: s.id, oznaka: v.get(s.id), izvor: "presuda", slijepo: true };
  });
  for (const id of v.keys()) if (!disputed.has(id)) throw new Error(`a verdict for an agreed sentence: ${id}`);
  return out;
}

const dir = new URL("../../docs/korpus/", import.meta.url);
export const lines = (name) =>
  readFileSync(new URL(name, dir), "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));

/** The reconciled test set from the committed files. */
export function reconciledFromFiles() {
  return reconcile(
    lines("uzorak-500.jsonl"),
    lines("provjera-500.jsonl"),
    lines("drugi-500.jsonl"),
    lines("presuda-500.jsonl"),
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = reconciledFromFiles();
  writeFileSync(new URL("ispitni-500.jsonl", dir), out.map((l) => JSON.stringify(l)).join("\n") + "\n");
  const verdicts = out.filter((l) => l.izvor === "presuda").length;
  process.stdout.write(`ispitni-500.jsonl: ${out.length} rečenica, ${out.length - verdicts} složnih, ${verdicts} presuda\n`);
}
