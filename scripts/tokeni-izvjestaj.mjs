#!/usr/bin/env node
/**
 * Potrošnja tokena iz zapisa razgovora (~/.claude/projects) po modelu, zadatku i sesiji.
 * Iz razgovora ispisuje samo oznaku zadatka; sadržaj poruka i alata ne ispisuje.
 *
 *   node scripts/tokeni-izvjestaj.mjs [--dana 7] [--mapa put] [--top 10] [--json]
 *
 * Vidi samo zapise na ovom stroju: u oblaku je to u pravilu jedna sesija.
 * Izlaz: 0 ispisano, 1 nema zapisa, 2 loši argumenti.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join, sep } from "node:path";
import { pathToFileURL } from "node:url";

const KEYS = ["calls", "input", "cacheWrite", "cacheRead", "output"];
const empty = () => Object.fromEntries(KEYS.map((k) => [k, 0]));
const add = (to, from) => KEYS.forEach((k) => (to[k] += from[k]));

/** Zadatak iz retka "Task: ..." ili ID poput CI-12; samo bezopasni znakovi, najviše 40. */
export function taskLabel(text) {
  const line = /(?:^|\n|`)\s*(?:Task|Zadatak|ID zadatka)\s*:\s*`?([\p{L}\p{N} ._/#-]{2,40})/u.exec(text);
  if (line) return line[1].trim().replace(/[ .]+$/, "");
  return /(?<![\w/.-])(?!UTF-|SHA-|ISO-|CVE-)[A-Z]{2,6}-\d{1,4}(?![\w/]|-\d|\.\w)/.exec(text)?.[0] ?? null;
}

function userText(entry) {
  const c = entry.message?.content;
  if (entry.type !== "user" || entry.isMeta) return "";
  if (typeof c === "string") return c;
  return Array.isArray(c) ? c.filter((p) => p.type === "text").map((p) => p.text).join("\n") : "";
}

/** Jedan zapis → potrošnja po modelu. Isti message.id broji se jednom, s najvećim vrijednostima. */
export function summarize(lines, since = 0) {
  const messages = new Map();
  let task = null;
  let bad = 0;
  for (const line of lines) {
    if (!line.trim()) continue;
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      bad++;
      continue;
    }
    task ??= taskLabel(userText(entry));
    const { id, model, usage } = entry.message ?? {};
    if (entry.type !== "assistant" || !usage || !id || model === "<synthetic>") continue;
    if (since && Date.parse(entry.timestamp) < since) continue;
    const now = {
      calls: 1,
      input: usage.input_tokens ?? 0,
      cacheWrite: usage.cache_creation_input_tokens ?? 0,
      cacheRead: usage.cache_read_input_tokens ?? 0,
      output: usage.output_tokens ?? 0,
    };
    const old = messages.get(id);
    if (old) KEYS.forEach((k) => (now[k] = Math.max(now[k], old[k])));
    messages.set(id, { ...now, model: model ?? "nepoznat" });
  }
  const models = {};
  let max = 0;
  for (const { model, ...u } of messages.values()) {
    add((models[model] ??= empty()), u);
    max = Math.max(max, u.input + u.cacheWrite + u.cacheRead);
  }
  return { task, models, max, bad };
}

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    return e.isDirectory() ? files(path) : e.name.endsWith(".jsonl") ? [path] : [];
  });
}

/** Zapisi podagenata (…/<sesija>/subagents/x.jsonl) pripisuju se svojoj sesiji i njezinu zadatku. */
export function report(root, { days = 7, now = Date.now() } = {}) {
  const since = now - days * 864e5;
  const sessions = new Map();
  let bad = 0;
  for (const path of files(root)) {
    if (statSync(path).mtimeMs < since) continue;
    const parts = path.split(sep);
    const sub = parts.indexOf("subagents");
    const id = sub > 0 ? parts[sub - 1] : basename(path, ".jsonl");
    const one = summarize(readFileSync(path, "utf8").split("\n"), since);
    bad += one.bad;
    const s = sessions.get(id) ?? { id, task: null, models: {}, max: 0, subagents: 0, total: empty() };
    if (sub > 0) s.subagents++;
    else s.task = one.task;
    for (const [model, u] of Object.entries(one.models)) {
      add((s.models[model] ??= empty()), u);
      add(s.total, u);
    }
    s.max = Math.max(s.max, one.max);
    sessions.set(id, s);
  }
  const list = [...sessions.values()].filter((s) => s.total.calls);
  const models = {};
  const tasks = {};
  const total = empty();
  for (const s of list) {
    for (const [model, u] of Object.entries(s.models)) add((models[model] ??= empty()), u);
    add((tasks[s.task ?? "bez oznake"] ??= empty()), s.total);
    add(total, s.total);
  }
  const weight = (u) => u.input + u.cacheWrite + u.cacheRead + u.output;
  list.sort((a, b) => weight(b.total) - weight(a.total));
  return { days, total, models, tasks, sessions: list, bad };
}

const short = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} M` : n >= 1e3 ? `${Math.round(n / 1e3)} k` : String(n));
const row = (name, u) =>
  `  ${name}: ${u.calls} poziva, ulaz ${short(u.input)}, upis u predmemoriju ${short(u.cacheWrite)}, čitanje ${short(u.cacheRead)}, izlaz ${short(u.output)}`;
const rows = (object, top) =>
  Object.entries(object).sort((a, b) => b[1].cacheRead - a[1].cacheRead).slice(0, top).map(([k, v]) => row(k, v));

export function format(r, top = 10) {
  return [
    `Zadnjih ${r.days} dana, sesija: ${r.sessions.length}`,
    row("ukupno", r.total),
    "Po modelu:",
    ...rows(r.models, top),
    "Po zadatku:",
    ...rows(r.tasks, top),
    "Najveće sesije:",
    ...r.sessions.slice(0, top).map((s) =>
      `${row(s.id.slice(0, 8), s.total)}, najveći kontekst ${short(s.max)}, ${s.task ?? "bez oznake"}` +
      (s.subagents ? `, podagenata ${s.subagents}` : "")),
    ...(r.bad ? [`Nečitljivih redaka: ${r.bad} (nisu uračunati).`] : []),
  ].join("\n");
}

function main(argv) {
  const opts = { dana: 7, top: 10, mapa: join(homedir(), ".claude", "projects"), json: false };
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i].slice(2);
    if (argv[i] === "--json") opts.json = true;
    else if (argv[i] === "--mapa" && argv[i + 1]) opts.mapa = argv[++i];
    else if ((argv[i] === "--dana" || argv[i] === "--top") && Number(argv[i + 1]) > 0) opts[key] = Number(argv[++i]);
    else {
      console.error(`Loš argument: ${argv[i]}`);
      return 2;
    }
  }
  let r;
  try {
    r = report(opts.mapa, { days: opts.dana });
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
  if (!r?.sessions.length) {
    console.log(`Nema zapisa s potrošnjom u zadnjih ${opts.dana} dana.`);
    return 1;
  }
  console.log(opts.json ? JSON.stringify(r) : format(r, opts.top));
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
