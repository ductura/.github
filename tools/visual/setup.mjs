import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
if (!process.env.DUCTURA_CHROMIUM && !existsSync(chromium.executablePath())) {
  execFileSync(
    process.execPath,
    ["node_modules/playwright/cli.js", "install", "chromium"],
    { stdio: "inherit" },
  );
}
