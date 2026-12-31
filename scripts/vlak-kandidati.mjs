// Odabir za idući vlak: otvoreni PR-ovi prema mainu s ODOBRENO na točnoj glavi koji nisu već u vlaku.
// Samo čita.
//
// Upotreba: node scripts/vlak-kandidati.mjs [--repo vlasnik/repo] [--vlak 12,15]
//   --vlak  brojevi otvorenih vlakova; članovi s istom glavom više se ne nude
import { pathToFileURL } from "node:url";
import { ghApi, pages, riskOf, verdictFor } from "./oblak-stanje.mjs";

export function parseArgs(argv) {
  const opts = { repo: "ductura/Institution_front_web_chrome", vlak: [] };
  for (let i = 0; i < argv.length; i += 2) {
    const [flag, value] = [argv[i], argv[i + 1]];
    if (!["--repo", "--vlak"].includes(flag)) throw new Error(`Nepoznat argument ${flag}`);
    if (value === undefined || value.startsWith("--")) throw new Error(`${flag} traži vrijednost`);
    opts[flag.slice(2)] = flag === "--vlak" ? value.split(",").map(Number) : value;
  }
  if (!/^[\w.-]+\/[\w.-]+$/.test(opts.repo)) throw new Error("--repo traži oblik vlasnik/repo");
  if (opts.vlak.some((n) => !Number.isInteger(n) || n < 1)) throw new Error("--vlak traži brojeve");
  return opts;
}

/** Članovi iz opisa vlaka: popis "- #N <glava>" ili redak tablice "| #N | <glava> |". */
export const trainHeads = (body) =>
  new Map([...(body ?? "").matchAll(/^(?:- |\| )#(\d+)(?: \|)? ([0-9a-f]{40})\b/gm)].map(([, n, head]) => [Number(n), head]));

export async function candidates(api, { repo, vlak }) {
  const taken = new Map();
  for (const n of vlak) {
    const heads = trainHeads((await api(`repos/${repo}/pulls/${n}`)).body);
    if (!heads.size) throw new Error(`#${n} nema popis članova`);
    for (const [k, v] of heads) taken.set(k, v);
  }
  const open = await pages(api, `repos/${repo}/pulls`, undefined, "&state=open&base=main");
  const found = [];
  for (const pr of open) {
    if (vlak.includes(pr.number) || taken.get(pr.number) === pr.head.sha) continue;
    const comments = await pages(api, `repos/${repo}/issues/${pr.number}/comments`);
    if (verdictFor(comments, pr.head.sha) !== "ODOBRENO") continue;
    found.push({ number: pr.number, head: pr.head.sha, risk: riskOf(pr.body), title: pr.title });
  }
  return found.sort((a, b) => a.number - b.number);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  (async () => {
    const found = await candidates(ghApi, parseArgs(process.argv.slice(2)));
    for (const m of found) console.log(`#${m.number} ${m.head} ${m.risk} ${m.title}`);
    console.log(found.length ? `--pr ${found.map((m) => m.number).join(",")}` : "Nema novih odobrenih.");
  })().catch((e) => {
    console.error(`vlak-kandidati: ${String(e.message).split("\n")[0]}`);
    process.exitCode = 1;
  });
