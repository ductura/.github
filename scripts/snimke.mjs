#!/usr/bin/env node
/**
 * Snimke jedne rute na 390, 820 i 1440 u obje teme, popis preljeva i jedna složena slika.
 * Traži globalno instalirani Playwright (u oblaku je tu); nema nove ovisnosti repozitorija.
 *
 *   node scripts/snimke.mjs /ruta [--baza http://localhost:3000] [--izlaz mapa] [--sirine 390,820,1440]
 *        [--kljuc ductura.theme] [--stanje prijava.json] [--puna]
 *
 * Tema se zadaje kroz prefers-color-scheme, localStorage i data-theme na <html>.
 * Ako aplikacija temu čita iz adrese, u ruti se piše {tema} (light ili dark): "/?theme={tema}".
 * Adresa poslužitelja ne ispisuje se. Izlaz: 0 snimljeno, 1 nije snimljeno, 2 loši argumenti.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const THEMES = ["light", "dark"];
const NAMES = { light: "svijetla", dark: "tamna" };

export function parseArgs(argv) {
  const opts = { route: null, baza: "http://localhost:3000", izlaz: null, sirine: [390, 820, 1440], kljuc: "ductura.theme", stanje: null, puna: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--puna") opts.puna = true;
    else if (["--baza", "--izlaz", "--sirine", "--kljuc", "--stanje"].includes(a)) {
      const v = argv[++i];
      if (!v) throw new Error(`Nedostaje vrijednost za ${a}.`);
      opts[a.slice(2)] = a === "--sirine" ? v.split(",").map(Number) : v;
    } else if (!a.startsWith("--") && !opts.route) opts.route = a;
    else throw new Error(`Nepoznat argument: ${a}`);
  }
  if (!opts.route) throw new Error("Zadaj rutu, npr. /prijava.");
  if (!opts.sirine.every((w) => Number.isInteger(w) && w >= 200 && w <= 4000)) throw new Error("Loše širine.");
  return opts;
}

export function slug(url) {
  const { pathname, search } = new URL(url);
  return `${pathname}${search}`.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 60) || "pocetna";
}

export const hideAddresses = (text) => String(text).replace(/\b(https?|wss?):\/\/[^\s'")\]]+/g, "<adresa>");

export function report(shots, sheet, identical) {
  const out = [];
  for (const s of shots) {
    const bad = [];
    if (s.status >= 400) bad.push(`HTTP ${s.status}`);
    if (s.overflow) bad.push(`preljev ${s.overflow} px${s.elements.length ? ` (${s.elements.join(", ")})` : ""}`);
    out.push(`${s.width} ${NAMES[s.theme]}: ${bad.join("; ") || "u redu"}`);
  }
  if (identical.length) out.push(`PAZI: svijetla i tamna snimka su iste na ${identical.join(", ")}; tema se možda nije primijenila.`);
  out.push(`Složena slika: ${sheet}`);
  return out.join("\n");
}

/** Jedna stranica s redom po temi i stupcem po širini, u zajedničkom mjerilu. */
export function sheetHtml(shots, widths, total = 1600, gap = 12) {
  const scale = Math.min(1, (total - gap * (widths.length + 1)) / widths.reduce((a, b) => a + b, 0));
  const rows = THEMES.map((theme) => `<div class="r">${shots.filter((s) => s.theme === theme).map((s) =>
    `<figure style="width:${Math.floor(s.width * scale)}px"><figcaption>${s.width} · ${NAMES[theme]}</figcaption>` +
    `<img src="data:image/png;base64,${s.png.toString("base64")}"></figure>`).join("")}</div>`).join("");
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#888;font:12px sans-serif;width:max-content}` +
    `.r{display:flex;gap:${gap}px;padding:${gap}px;align-items:flex-start}figure{margin:0}img{display:block;width:100%}</style>${rows}`;
}

/** U stranici: koliko je dokument širi od prozora i koji elementi to uzrokuju. */
function measureOverflow() {
  const view = document.documentElement.clientWidth;
  const overflow = Math.max(0, document.documentElement.scrollWidth - view);
  const clipped = (el) => {
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement)
      if (getComputedStyle(p).overflowX !== "visible") return true;
    return false;
  };
  const wide = [...document.body.querySelectorAll("*")].filter((el) => el.getBoundingClientRect().right > view + 1 && !clipped(el));
  const elements = wide.filter((el) => !wide.includes(el.parentElement)).slice(0, 4).map((el) =>
    el.tagName.toLowerCase() + (el.id ? `#${el.id}` : el.classList.length ? `.${el.classList[0]}` : ""));
  return { overflow, elements };
}

export function loadPlaywright() {
  try {
    return createRequire(import.meta.url)("playwright");
  } catch {
    return null;
  }
}

export async function capture(opts, playwright = loadPlaywright()) {
  if (!playwright) throw new Error("Playwright nije dostupan.");
  const url = new URL(opts.route, opts.baza).href;
  const name = slug(url.replaceAll("%7Btema%7D", "tema"));
  const dir = resolve(opts.izlaz ?? join(tmpdir(), `snimke-${name}`));
  mkdirSync(dir, { recursive: true });
  const storageState = opts.stanje ? JSON.parse(readFileSync(opts.stanje, "utf8")) : undefined;
  const browser = await playwright.chromium.launch();
  try {
    const shots = [];
    for (const theme of THEMES) {
      for (const width of opts.sirine) {
        const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, storageState, reducedMotion: "reduce" });
        await context.addInitScript(([k, v]) => { try { localStorage.setItem(k, v); } catch {} }, [opts.kljuc, theme]);
        const page = await context.newPage();
        const response = await page.goto(url.replaceAll("%7Btema%7D", theme).replaceAll("{tema}", theme), { waitUntil: "load", timeout: 30000 });
        await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
        await page.evaluate((t) => document.documentElement.setAttribute("data-theme", t), theme);
        await page.evaluate(() => document.fonts.ready.then(() => {}));
        const measured = await page.evaluate(measureOverflow);
        const png = await page.screenshot({ fullPage: opts.puna, animations: "disabled" });
        writeFileSync(join(dir, `${name}-${NAMES[theme]}-${width}.png`), png);
        shots.push({ theme, width, status: response?.status() ?? 0, png, ...measured });
        await context.close();
      }
    }
    const identical = opts.sirine.filter((w) => {
      const [a, b] = shots.filter((s) => s.width === w);
      return a.png.equals(b.png);
    });
    const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
    await page.setContent(sheetHtml(shots, opts.sirine), { waitUntil: "load" });
    const sheet = join(dir, `${name}-sve.png`);
    await page.screenshot({ path: sheet, fullPage: true });
    return { shots, sheet, identical };
  } finally {
    await browser.close();
  }
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exit(2);
  }
  try {
    const { shots, sheet, identical } = await capture(opts);
    console.log(report(shots, sheet, identical));
  } catch (e) {
    console.error(`Nije snimljeno: ${hideAddresses(e.message).split("\n")[0]}`);
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
