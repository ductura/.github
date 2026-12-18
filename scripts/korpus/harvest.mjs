// Harvests Croatian abstracts under CC BY or CC0 from Hrčak's OAI-PMH
// endpoint into docs/korpus/izvori.jsonl (RAZ-1-KORPUS), journal by journal
// from docs/korpus/casopisi.json (survey.mjs), at most --po-casopisu works
// from each, so no single field fills the corpus.
//
//   node scripts/korpus/harvest.mjs --from 2021-01-01 --po-casopisu 20 --target 700
//
// One request at a time with a pause between them (http.mjs waits on 429).
// The file is written after every page, so a stopped run loses nothing, and
// works already in it are kept, counted and not fetched twice.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { parseRecords, resumptionToken } from "./oai.mjs";
import { get } from "./http.mjs";

const BASE = "https://hrcak.srce.hr/oai";
const dir = new URL("../../docs/korpus/", import.meta.url);
const OUT = new URL("izvori.jsonl", dir);
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const from = arg("from", "2021-01-01");
const perJournal = Number(arg("po-casopisu", "20"));
const target = Number(arg("target", "700"));
const pause = Number(arg("pause-ms", "3000"));

// Journals excluded by hand (casopisi.json, "iskljuceni": student or pupil
// work found in the journal's description on Hrčak) are skipped.
const list = JSON.parse(readFileSync(new URL("casopisi.json", dir), "utf8"));
const excluded = new Set((list.iskljuceni ?? []).map((j) => j.set));
const journals = list.casopisi.filter((j) => !excluded.has(j.set));
const known = new Map();
if (existsSync(OUT)) {
  for (const line of readFileSync(OUT, "utf8").split("\n")) if (line) known.set(JSON.parse(line).id, line);
}
const save = () => {
  const lines = [...known.entries()].sort(([a], [b]) => Number(a.slice(6)) - Number(b.slice(6))).map(([, l]) => l);
  writeFileSync(OUT, lines.join("\n") + "\n");
};
const countOf = (journal) => [...known.values()].filter((l) => JSON.parse(l).journal === journal).length;

for (const j of journals) {
  if (known.size >= target) break;
  let url = `${BASE}?verb=ListRecords&metadataPrefix=oai_openaire&set=${j.set}&from=${from}`;
  let journalName = null;
  while (url && known.size < target && (journalName === null || countOf(journalName) < perJournal)) {
    const xml = await get(url);
    for (const rec of parseRecords(xml)) {
      journalName ??= rec.journal;
      if (!known.has(rec.id) && countOf(rec.journal) < perJournal) known.set(rec.id, JSON.stringify(rec));
    }
    const token = resumptionToken(xml);
    url = token ? `${BASE}?verb=ListRecords&resumptionToken=${encodeURIComponent(token)}` : null;
    save();
    process.stderr.write(`${j.set} ${j.name}: ${journalName ? countOf(journalName) : 0}; total ${known.size}\n`);
    await new Promise((r) => setTimeout(r, pause));
    if (journalName === null) break;
  }
}
save();
process.stderr.write(`${known.size} works in ${OUT.pathname}\n`);
