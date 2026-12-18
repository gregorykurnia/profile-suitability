// Development plan (design v1.1): screenshots and layout checks of the new section on the report and in the PDF.
// Needs an existing production build (npm run build) and pdftotext. Starts its own server on 3202 and stops it.
// Run: node tests/development-plan-look.mjs
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, openSync } from "node:fs";
import { chromium } from "@playwright/test";

const output = "docs/screenshots/development-plan";
const origin = "http://127.0.0.1:3202";
// Reference, first name, plan kind, number of areas is checked against the page itself.
const cases = [
  ["DEUS-2026-09614", "intan", "focus"], // one gap
  ["DEUS-2026-09611", "agus", "focus"], // many gaps: "also below" line
  ["DEUS-2026-09615", "hendra", "focus"], // gap inside the Strong band
  ["DEUS-2026-09612", "rina", "stretch"],
  ["DEUS-2026-09622", "nadia", "foundations"],
];
const issues = [];
mkdirSync(output, { recursive: true });

async function audit(page, name) {
  const failures = await page.evaluate(() => {
    const errors = [];
    const width = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > width + 1) errors.push("horizontal page overflow");
    const section = document.querySelector("section[aria-labelledby='plan-heading']");
    if (!section) return ["no development plan section"];
    for (const el of section.querySelectorAll("h2,h3,p,dt,dd,span,li")) {
      const box = el.getBoundingClientRect();
      if (!box.width || el.closest(".sr")) continue;
      if (box.right > width + 1) errors.push(`outside right edge: ${el.textContent.trim().slice(0, 60)}`);
      const style = getComputedStyle(el);
      if (style.display !== "inline" && el.scrollWidth > el.clientWidth + 1) {
        errors.push(`text overflow: ${el.textContent.trim().slice(0, 60)}`);
      }
    }
    return [...new Set(errors)];
  });
  if (failures.length) issues.push(`${name}: ${failures.join("; ")}`);
}

const log = openSync("/tmp/profile-development-plan-server.log", "w");
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3202"], {
  stdio: ["ignore", log, log],
  detached: true,
});
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 150 && !ready; attempt++) {
    if (server.exitCode !== null) throw new Error(`server exited: ${server.exitCode}`);
    try {
      ready = (await fetch(origin)).ok;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  assert(ready, "local production server became ready");
  browser = await chromium.launch();

  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 1440 ? 1000 : 844 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
      acceptDownloads: true,
    });
    // Demo checks only ever reach the server started here.
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    );
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

    for (const [ref, name, kind] of cases) {
      await page.goto(`${origin}/report/${ref}`);
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => document.fonts.ready);
      const section = page.locator("section[aria-labelledby='plan-heading']");
      await section.scrollIntoViewIfNeeded();
      const areas = await section.locator("ol > li").count();
      const [fewest, most] = kind === "foundations" ? [2, 2] : kind === "stretch" ? [1, 2] : [1, 3];
      if (areas < fewest || areas > most) issues.push(`${name} ${width}: ${areas} areas for a ${kind} plan`);
      if (kind === "foundations" && !(await section.getByText("Assess again.").count())) {
        issues.push(`${name} ${width}: no "Assess again" line`);
      }
      // From the risks heading to the end of the page: the plan next to the section before it.
      const top = await page.locator("#risks-heading").evaluate((el) => el.getBoundingClientRect().top + scrollY - 24);
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.screenshot({
        path: `${output}/${name}-${width}.png`,
        fullPage: true,
        clip: { x: 0, y: top, width, height: height - top },
        animations: "disabled",
      });
      await audit(page, `${name} ${width}`);
    }

    if (width === 1440) {
      // The A4 pages: shoot the page where the plan starts, then save the PDF and read its text back.
      await page.goto(`${origin}/report/DEUS-2026-09611/preview`);
      await page.waitForLoadState("networkidle");
      const pdfPage = page.locator(".doc-onscreen .doc-pg", { hasText: "Development plan" }).first();
      await pdfPage.waitFor();
      // The preview's sticky bar would cover the top of the page in an element shot.
      await page.addStyleTag({ content: ".on-dark.sticky { position: static !important; }" });
      await pdfPage.screenshot({ path: `${output}/agus-pdf-plan-${width}.png` });
      const [download] = await Promise.all([
        page.waitForEvent("download", { timeout: 60_000 }),
        page.getByRole("button", { name: "Save PDF" }).first().click(),
      ]);
      const text = execFileSync("pdftotext", ["-layout", await download.path(), "-"]).toString();
      for (const words of ["Development plan", "Led by", "Progress.", "points", "Also below what the role expects, for later."]) {
        if (!text.includes(words)) issues.push(`saved PDF lacks "${words}"`);
      }
    }
    if (errors.length) issues.push(`console at ${width}: ${[...new Set(errors)].join(" | ")}`);
    await context.close();
  }
} finally {
  await browser?.close();
  try {
    process.kill(-server.pid, "SIGTERM"); // this script's server and its children only
  } catch { /* already gone */ }
}

if (issues.length) {
  console.error(issues.join("\n"));
  process.exit(1);
}
console.log(`development plan look: ${cases.length} reports at 1440 and 390, PDF page and saved text checked`);
