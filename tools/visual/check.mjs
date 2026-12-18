import { PNG } from "pngjs";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, cp, rm } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { chromium } from "playwright";

const base = "http://127.0.0.1:6007";
const client = () => new Client({ name: "ductura-check", version: "1.0.0" });
const pw = client();
try {
  await pw.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: ["playwright.mjs"],
      env: {
        ...(process.env.DUCTURA_CHROMIUM
          ? { DUCTURA_CHROMIUM: process.env.DUCTURA_CHROMIUM }
          : {}),
        PLAYWRIGHT_MCP_OUTPUT_DIR: "artifacts",
      },
    }),
  );
  const result = await pw.callTool({
    name: "browser_navigate",
    arguments: { url: "about:blank" },
  });
  assert(!result.isError, result.content[0]?.text);
  console.log("Playwright MCP OK");
} finally {
  await pw.close();
}

if (process.env.DUCTURA_UI) {
  await rm(".ui", { force: true, recursive: true });
  await cp(process.env.DUCTURA_UI, ".ui", { recursive: true });
}
const server = spawn(
  process.execPath,
  [
    "node_modules/storybook/dist/bin/dispatcher.js",
    "dev",
    "--host",
    "127.0.0.1",
    "--port",
    "6007",
    "--exact-port",
    "--ci",
  ],
  {
    stdio: "inherit",
    env: { ...process.env, STORYBOOK_DISABLE_TELEMETRY: "1" },
  },
);
const sb = client();
let browser;
try {
  let index;
  for (let i = 0; i < 120; i++) {
    await sleep(500);
    assert.equal(server.exitCode, null, "Storybook nije pokrenut");
    const response = await fetch(base + "/index.json").catch(() => null);
    if (response?.ok) {
      index = (await response.json()).entries;
      break;
    }
  }
  assert(index, "Nema popisa komponenti");
  await sb.connect(new StreamableHTTPClientTransport(new URL(base + "/mcp")));
  const docs = await sb.callTool({ name: "docs-list", arguments: {} });
  assert(!docs.isError && JSON.stringify(docs.content).includes("Indicator"));
  console.log("Storybook MCP OK");
  browser = await chromium.launch({
    executablePath: process.env.DUCTURA_CHROMIUM || chromium.executablePath(),
  });
  await mkdir("artifacts", { recursive: true });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const stories = Object.values(index).filter((s) => s.type === "story");
  assert(stories.some((s) => s.importPath.endsWith("Indicator.stories.tsx")));
  if (process.env.DUCTURA_UI)
    assert(
      stories.filter((s) => s.importPath.endsWith("SaveStatus.stories.tsx"))
        .length >= 7,
    );
  for (const story of stories) {
    await page.goto(
      base + "/iframe.html?viewMode=story&id=" + encodeURIComponent(story.id),
    );
    await page
      .locator("#storybook-root > *")
      .first()
      .waitFor({ timeout: 10000 });
    if (story.importPath.endsWith("Indicator.stories.tsx")) {
      assert.equal(
        await page
          .locator("canvas")
          .evaluate((c) => c.getContext("2d").getImageData(5, 5, 1, 1).data[3]),
        255,
      );
      const marker = page.locator("svg circle");
      const start = await marker.boundingBox();
      await page.getByRole("button", { name: "Pokreni" }).click();
      await page.waitForFunction(
        (x) =>
          document.querySelector("svg circle").getBoundingClientRect().x >
          x + 210,
        start.x,
      );
      console.log("Canvas, SVG, Motion OK");
    }
    await page.screenshot({ path: "artifacts/" + story.id + ".png" });
  }
  const changed = [];
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(
      new URL("../../docs/prototip/reprodukcija/index.html", import.meta.url)
        .href,
    );
    await page.evaluate(() => document.fonts.ready);
    for (const selector of ["#stage", "#play"]) {
      const box = await page.locator(selector).boundingBox();
      assert(
        box &&
          box.width > 0 &&
          box.height > 0 &&
          box.x >= -1 &&
          box.x + box.width <= width + 1,
        selector,
      );
    }
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const current = await page.screenshot({
      path: "artifacts/reference-" + width + ".png",
      animations: "disabled",
    });
    if (process.env.VISUAL_BASE) {
      const previous = await browser.newPage({
        viewport: { width, height: 844 },
      });
      await previous.goto(
        new URL("./artifacts/base.html", import.meta.url).href,
      );
      await previous.evaluate(() => document.fonts.ready);
      const before = await previous.screenshot({
        path: "artifacts/base-" + width + ".png",
        animations: "disabled",
      });
      // Tolerate minor rasterisation differences on thin timeline strokes.
      const a = PNG.sync.read(current).data;
      const b = PNG.sync.read(before).data;
      let pixels = 0;
      for (let i = 0; i < a.length; i += 4) {
        if (a.readUInt32BE(i) !== b.readUInt32BE(i)) pixels++;
      }
      console.log(width, "px, promijenjenih piksela", pixels);
      if (pixels > width * 844 * 0.0005) changed.push(width);
      await previous.close();
    }
    await page.locator("#play").click({ trial: true, timeout: 5000 });
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(
    changed,
    [],
    "Promijenjen prikaz referentnog prototipa. Pregledaj snimke.",
  );
  console.log("390 i 1440 px OK. Figma se provjerava zasebno u sesiji agenta.");
} finally {
  server.kill();
  await Promise.all([sb.close(), browser?.close()]);
}
