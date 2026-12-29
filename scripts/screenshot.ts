import { execFileSync } from "node:child_process";
import { once } from "node:events";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { chromium, devices } from "@playwright/test";
import next from "next";
import config from "../next.config";

const profiles = {
  desktop: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
  mobile: devices["Pixel 7"],
};

async function capture() {
  const [task = "", input = "/", mode = "desktop"] = process.argv.slice(2);
  const route = input.startsWith("/") ? input : `/${input}`;
  const origin = "http://localhost";
  if (!/^t-[a-z0-9-]+$/i.test(task) || /^\/[/\\]/.test(route) ||
      new URL(route, origin).origin !== origin || (mode !== "desktop" && mode !== "mobile")) {
    throw new Error("Gebruik: npm run screenshot -- t-845127 / [desktop|mobile]");
  }
  const commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8" }).trim();
  const path = `${task}-${commit}-${mode}.png`;

  // Serve this worktree only, never a server left running on another branch.
  process.env.DATABASE_URL = "";
  const types = readFileSync("next-env.d.ts");
  const app = next({ dev: true, webpack: true, conf: { ...config, devIndicators: false, logging: false } });
  const server = createServer(app.getRequestHandler());
  try {
    await app.prepare();
    server.listen(0, "localhost");
    await once(server, "listening");
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Geen lokale poort");
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage(profiles[mode]);
      const response = await page.goto(new URL(route, `${origin}:${address.port}`).href);
      if (!response?.ok()) throw new Error(`${route}: HTTP ${response?.status()}`);
      await page.locator("main").first().waitFor();
      await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
      await page.screenshot({ path, animations: "disabled", scale: "css" });
      console.log(`${page.url()} -> ${path}`);
    } finally {
      await browser.close();
    }
  } finally {
    server.close();
    await app.close();
    // Next dev switches the tracked type imports to its dev output directory.
    const generated = readFileSync("next-env.d.ts", "utf8");
    if (generated.replaceAll(".next/dev/types/", ".next/types/") === types.toString()) {
      writeFileSync("next-env.d.ts", types);
    }
  }
}

// Next's development watchers can keep the event loop alive after close().
capture().then(() => process.exit(0), (error) => {
  console.error(error);
  process.exit(1);
});
