// Builds docs/korpus/recenice.jsonl from the harvested abstracts and the
// invented works, and draws the fixed sample docs/korpus/uzorak-500.jsonl
// for the human check (RAZ-1-KORPUS). Same files in, same files out.
//
//   node scripts/korpus/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { drawSample, sentencesOfInvented, sentencesOfWork } from "./corpus.mjs";

const dir = new URL("../../docs/korpus/", import.meta.url);
const SAMPLE_SIZE = 500;
// Fixed so the sample does not change when the script runs again; a new
// sample needs a new seed and a note in docs/korpus/README.md.
const SEED = 20261218;

const works = readFileSync(new URL("izvori.jsonl", dir), "utf8")
  .split("\n")
  .filter(Boolean)
  .map((line) => JSON.parse(line));
const invented = JSON.parse(readFileSync(new URL("izmisljeno.json", dir), "utf8")).radovi;

const harvested = works.flatMap(sentencesOfWork);
const all = [...harvested, ...invented.flatMap(sentencesOfInvented)];
writeFileSync(new URL("recenice.jsonl", dir), all.map((s) => JSON.stringify(s)).join("\n") + "\n");

// Only harvested sentences go into the sample: invented ones carry the label
// they were written with, so checking them would measure nothing.
const sample = drawSample(harvested, SAMPLE_SIZE, SEED);
writeFileSync(new URL("uzorak-500.jsonl", dir), sample.map((s) => JSON.stringify(s)).join("\n") + "\n");

const counts = {};
for (const s of all) counts[s.oznaka] = (counts[s.oznaka] ?? 0) + 1;
process.stdout.write(
  `${works.length} works, ${harvested.length} harvested and ${all.length - harvested.length} invented sentences, sample ${sample.length}\n` +
    `${JSON.stringify(counts)}\n`,
);
