// Agreement with the test-set labels of the sample (plan §6.5).
//
// RAZ-ISPITNI-USKLADEN (orchestrator, 18. 12. 2026.): once
// ispitni-500.jsonl exists (uskladi.mjs), it is the test set: the label two
// blind agents agree on, or a third blind agent's verdict where they differ.
// The voters are provjera-500.jsonl and a second blind agent of another model
// (drugi-500.jsonl); the pre-check does not vote. The report then also gives
// how far the two voters agree with each other, as an upper bound.
//
// Decision of 18. 12. 2026. (Daniel, verbatim: „Da, agent ne ja, doslovno
// agent je pametniji od mene.”): the test set (provjera-500.jsonl) is labelled
// by an independent, blind agent, not by a person. The release threshold then
// measures agreement with that agent, and the report says so.
//
//   node scripts/korpus/agreement.mjs --oznake <file>
//
// compares a model's labels (RAZ-3; lines {"id", "oznaka"}, one per sample
// sentence) with the test set. Exit code 0 only when the whole sample is
// labelled, blind when the labeller is an agent, and has a model label, kappa
// is at least 0.7 and F1 on each main label at least 0.75: then the model may
// be released (decision of 18. 12. 2026.: the threshold measures the model).
// Without --oznake it measures the rules, as a baseline.
//
//   node scripts/korpus/agreement.mjs --predprovjera
//
// compares the rules with the agent's earlier pre-check instead
// (predprovjera-agent-500.jsonl). That is an estimate for tuning the rules
// only: it always exits with 1, because the settings of RAZ-3 were chosen
// against it, so it can never release a model.
import { readFileSync, existsSync } from "node:fs";
import { cohenKappa, releaseCheck } from "./corpus.mjs";

const dir = new URL("../../docs/korpus/", import.meta.url);
const read = (name) =>
  existsSync(new URL(name, dir))
    ? readFileSync(new URL(name, dir), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l))
    : [];

const i = process.argv.indexOf("--oznake");
const own = i > 0 ? process.argv[i + 1] : null;
const predicted = own
  ? new Map(
      readFileSync(own, "utf8")
        .split("\n")
        .filter(Boolean)
        .map((l) => JSON.parse(l))
        .map((p) => [p.id, p.oznaka]),
    )
  : null;
// A sample sentence without a model label counts as missed ("ostalo" never
// stands in for it): the comparison runs on what the model said.
const sample = read("uzorak-500.jsonl").map((s) => (predicted ? { ...s, prijedlog: predicted.get(s.id) ?? null } : s));
const precheck = process.argv.includes("--predprovjera");
const reconciled = !precheck && existsSync(new URL("ispitni-500.jsonl", dir));
const checked = read(precheck ? "predprovjera-agent-500.jsonl" : reconciled ? "ispitni-500.jsonl" : "provjera-500.jsonl");
// Who labelled the test set: for the reconciled one, the agents behind it.
const sources = reconciled
  ? [...read("provjera-500.jsonl"), ...read("drugi-500.jsonl"), ...read("presuda-500.jsonl")]
  : checked;
const agentsKappa = (() => {
  if (precheck) return null;
  const a = new Map(read(reconciled ? "drugi-500.jsonl" : "predprovjera-agent-500.jsonl").map((l) => [l.id, l.oznaka]));
  const b = read("provjera-500.jsonl").filter((l) => a.has(l.id));
  return b.length ? cohenKappa(b.map((l) => a.get(l.id)), b.map((l) => l.oznaka)) : null;
})();
// For the reconciled set the report gives every pair of agents and the set
// against each voter (orchestrator, 18. 12. 2026.). The voters were fixed
// before any result: they are never chosen afterwards by how they score.
const pairKappa = (x, y) => {
  const a = new Map(read(x).map((l) => [l.id, l.oznaka]));
  const b = read(y).filter((l) => a.has(l.id));
  return b.length ? cohenKappa(b.map((l) => a.get(l.id)), b.map((l) => l.oznaka)) : null;
};
const pairs = reconciled
  ? [
      ["provjera-500", "drugi-500"],
      ["drugi-500", "predprovjera-agent-500"],
      ["provjera-500", "predprovjera-agent-500"],
      ["ispitni-500", "provjera-500"],
      ["ispitni-500", "drugi-500"],
    ].map(([x, y]) => `${x} – ${y}: kappa ${pairKappa(`${x}.jsonl`, `${y}.jsonl`).toFixed(3)}`)
  : [];
const sided = reconciled
  ? (() => {
      const first = new Map(read("provjera-500.jsonl").map((l) => [l.id, l.oznaka]));
      const second = new Map(read("drugi-500.jsonl").map((l) => [l.id, l.oznaka]));
      const v = read("presuda-500.jsonl");
      const withFirst = v.filter((l) => l.oznaka === first.get(l.id)).length;
      const withSecond = v.filter((l) => l.oznaka === second.get(l.id)).length;
      return `presude trećeg agenta: ${withFirst} uz provjera-500, ${withSecond} uz drugi-500, ${v.length - withFirst - withSecond} uz nijednog\n`;
    })()
  : "";
const r = releaseCheck(sample, checked);
const blind = checked.length > 0 && [...checked, ...sources].every((c) => c.slijepo === true);
const labellers = [...new Set(sources.map((c) => c.tko))];
const byAgent = sources.some((c) => /^agent/i.test(c.tko ?? ""));
const verdicts = checked.filter((c) => c.izvor === "presuda").length;
// An agent's test set releases RAZ-3 only when every label was given blind.
const passes = r.passes && !precheck && (!byAgent || blind);
const fmt = (x) => x.toFixed(3);
process.stdout.write(
  `${own ? `model: ${own}` : "pravila (polazna točka)"}\n` +
    `provjereno ${r.checked}/${r.of} (${blind ? "slijepo" : "uz prikazan prijedlog ili bez provjere"})\n` +
    `označio: ${labellers.join(", ") || "nitko"}\n` +
    (byAgent && !precheck ? "ispitni skup označio je neovisni slijepi agent (odluka 18. 12. 2026.): prag mjeri slaganje s agentom, ne s čovjekom\n" : "") +
    (reconciled ? `ispitni skup je usklađen (ispitni-500.jsonl): ${checked.length - verdicts} složnih oznaka dvaju agenata, ${verdicts} presuda trećeg slijepog agenta\n` : "") +
    (agentsKappa === null
      ? ""
      : `slaganje dvaju slijepih agenata: kappa ${fmt(agentsKappa)} (${reconciled ? "procjena gornje granice za model, ne strop: provjera-500 odstupa od dvaju neovisnih agenata" : "gornja granica za model"})\n`) +
    (pairs.length ? `${pairs.join("\n")}\n` : "") +
    sided +
    `kappa ${fmt(r.kappa)} (prag 0,7)\n` +
    r.perLabel.map((p) => `${p.label}: F1 ${fmt(p.f1)}, P ${fmt(p.precision)}, R ${fmt(p.recall)}, n ${p.support}`).join("\n") +
    `\n${precheck ? "PROCJENA AGENTA, ne otključava RAZ-3" : passes ? "PROLAZI" : "NE PROLAZI"}\n`,
);
process.exit(passes ? 0 : 1);
