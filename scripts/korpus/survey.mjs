// Surveys Hrčak's journals once: for each journal set, one page of recent
// records, and how many of them the corpus may take (Croatian abstract, CC BY
// or CC0, research type, not a student journal). Writes the journals with at
// least --min such records to docs/korpus/casopisi.json, which harvest.mjs
// --casopisi then reads (RAZ-1-KORPUS).
//
//   node scripts/korpus/survey.mjs --from 2021-01-01 --min 3
import { writeFileSync } from "node:fs";
import { parseRecords } from "./oai.mjs";
import { get } from "./http.mjs";

const BASE = "https://hrcak.srce.hr/oai";
const OUT = new URL("../../docs/korpus/casopisi.json", import.meta.url);
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const from = arg("from", "2021-01-01");
const min = Number(arg("min", "3"));
const pause = Number(arg("pause-ms", "3000"));

const setsXml = await get(`${BASE}?verb=ListSets`);
const sets = [...setsXml.matchAll(/<setSpec>(journal:[0-9]+)<\/setSpec>\s*<setName>([^<]*)<\/setName>/g)].map((m) => ({
  set: m[1],
  name: m[2].trim(),
}));

const kept = [];
for (const [n, s] of sets.entries()) {
  const xml = await get(`${BASE}?verb=ListRecords&metadataPrefix=oai_openaire&set=${s.set}&from=${from}`);
  const total = (xml.match(/<record>/g) ?? []).length;
  const accepted = parseRecords(xml).length;
  if (accepted >= min) kept.push({ ...s, na_prvoj_stranici: accepted, od: total });
  process.stderr.write(`${n + 1}/${sets.length} ${s.set} ${accepted}/${total}\n`);
  writeFileSync(OUT, JSON.stringify({ od: from, najmanje: min, casopisi: kept }, null, 2) + "\n");
  await new Promise((r) => setTimeout(r, pause));
}
process.stderr.write(`${kept.length} journals in ${OUT.pathname}\n`);
