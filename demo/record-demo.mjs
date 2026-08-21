/**
 * Records a live walk of the portfolio (no slides).
 * Sleeps are aligned to demo/narration.txt (~3:19).
 */
import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "out");
const BASE =
  process.env.PORTFOLIO_DEMO_URL || "https://mahmoud-ahmed-abdelkream.vercel.app";

fs.mkdirSync(OUT_DIR, { recursive: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function clickNav(page, label) {
  const btn = page.locator("nav").getByText(label, { exact: true }).first();
  if (await btn.count()) {
    await btn.click({ timeout: 8000 });
    return;
  }
  const fallback = page.getByRole("button", { name: new RegExp(`^${label}$`, "i") });
  if (await fallback.count()) await fallback.first().click();
}

const browser = await chromium.launch({
  headless: true,
  args: ["--window-size=1440,900"],
});

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: OUT_DIR, size: { width: 1440, height: 900 } },
  locale: "en-US",
});

const page = await context.newPage();
console.log("Opening", BASE);
const started = Date.now();
await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 120000 });

await page.locator("nav").waitFor({ timeout: 25000 }).catch(() => {});
await sleep(2000);

// 0:00 intro + “not a gallery”
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(38000);

await clickNav(page, "Journey");
await sleep(22000);

await clickNav(page, "Research");
await sleep(5000);
const medoniqCase = page.getByRole("button", { name: /Medoniq/i }).first();
if (await medoniqCase.count()) {
  await medoniqCase.click();
}
await sleep(18000);

await clickNav(page, "Impact");
await sleep(18000);

await clickNav(page, "Projects");
await sleep(5000);

const medoniqCard = page.locator("#projects").getByText("Medoniq", { exact: true }).first();
if (await medoniqCard.count()) {
  await medoniqCard.click();
  const overlay = page.locator("[data-lenis-prevent]").first();
  await sleep(8000);
  if (await overlay.count()) {
    await overlay.evaluate((el) => el.scrollTo({ top: 480, behavior: "smooth" }));
  }
  await sleep(12000);
  if (await overlay.count()) {
    await overlay.evaluate((el) => el.scrollTo({ top: 980, behavior: "smooth" }));
  }
  await sleep(14000);
  await page.keyboard.press("Escape");
  await sleep(2500);
}

// Limitation: design-only cards still visible in the grid
await clickNav(page, "Projects");
await sleep(8000);
const weflex = page.locator("#projects").getByText("WEflex", { exact: true }).first();
if (await weflex.count()) {
  await weflex.scrollIntoViewIfNeeded();
  await sleep(6000);
}
const serinia = page.locator("#projects").getByText("Serinia", { exact: true }).first();
if (await serinia.count()) {
  await serinia.scrollIntoViewIfNeeded();
  await sleep(10000);
} else {
  await sleep(10000);
}

await clickNav(page, "Contact");
await sleep(22000);

await clickNav(page, "Home");
const elapsed = Date.now() - started;
const pad = Math.max(4000, 205000 - elapsed);
console.log("padding", pad, "ms  elapsed", elapsed);
await sleep(pad);

const videoPath = await page.video()?.path();
await context.close();
await browser.close();
console.log("VIDEO", videoPath);
