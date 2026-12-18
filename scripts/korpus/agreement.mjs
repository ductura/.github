// Agreement with the test-set labels of the sample (plan §6.5).
//
// RAZ-ISPITNI-USKLADEN (orchestrator, 18. 12. 2026.): once
// ispitni-500.jsonl exists (uskladi.mjs), it is the test set: the label two
// blind agents agree on, or a third blind agent's verdict where they differ.
// The report then also gives how far the two agents agree with each other,
// as an upper bound for any model.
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
  ? [...read("provjera-500.jsonl"), ...read("predprovjera-agent-500.jsonl"), ...read("presuda-500.jsonl")]
  : checked;
const agentsKappa = (() => {
  if (precheck) return null;
  const a = new Map(read("predprovjera-agent-500.jsonl").map((l) => [l.id, l.oznaka]));
  const b = read("provjera-500.jsonl").filter((l) => a.has(l.id));
  return b.length ? cohenKappa(b.map((l) => a.get(l.id)), b.map((l) => l.oznaka)) : null;
})();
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
    (agentsKappa === null ? "" : `slaganje dvaju slijepih agenata: kappa ${fmt(agentsKappa)} (gornja granica za model mjeren prema jednom od njih)\n`) +
    `kappa ${fmt(r.kappa)} (prag 0,7)\n` +
    r.perLabel.map((p) => `${p.label}: F1 ${fmt(p.f1)}, P ${fmt(p.precision)}, R ${fmt(p.recall)}, n ${p.support}`).join("\n") +
    `\n${precheck ? "PROCJENA AGENTA, ne otključava RAZ-3" : passes ? "PROLAZI" : "NE PROLAZI"}\n`,
);
process.exit(passes ? 0 : 1);
