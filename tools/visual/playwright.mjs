import { chromium } from "playwright";
process.argv = [
  process.execPath,
  "playwright-mcp",
  "--isolated",
  "--headless",
  "--executable-path",
  process.env.DUCTURA_CHROMIUM || chromium.executablePath(),
];
await import("./node_modules/@playwright/mcp/cli.js");
