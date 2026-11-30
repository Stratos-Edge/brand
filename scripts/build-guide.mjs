#!/usr/bin/env node
// Builds the brand guide from scripts/guide/guide.html: each page as a 2448x3168 PNG in brand/guide/ and brand/stratos-brand-guide.pdf (US letter).
// Fonts from scripts/fonts/, the mark and icons from brand/ (build those first with `npm run build`), drawings from scripts/src/type/.
// Rounds go to review/guide/NN/ unless FINAL=1.
import { mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(path.join(root, "scripts", "guide", "guide.html"), "utf8");
const file = (...p) => readFile(path.join(root, ...p));
const svg = async (...p) => [await file(...p), "image/svg+xml"];
const png = async (name) => [await file("scripts", "src", "type", name), "image/png"];
const assets = {
  "font.ttf": [await file("scripts", "fonts", "WorkSans-VariableFont_wght.ttf"), "font/ttf"],
  "caveat.ttf": [await file("scripts", "fonts", "Caveat-Medium.ttf"), "font/ttf"],
  "lockup-ink.svg": await svg("brand", "lockup", "lockup-ink.svg"),
  "lockup-white.svg": await svg("brand", "lockup", "lockup-white.svg"),
  "mark-colour.svg": await svg("brand", "mark", "element", "mark-s-colour.svg"),
  "mark-white.svg": await svg("brand", "mark", "element", "mark-s-white.svg"),
  "dots.svg": await svg("brand", "mark", "states", "dots-stacked-colour.svg"),
  "icon-s.svg": await svg("brand", "icon", "icon-s.svg"),
  "icon-s-dark.svg": await svg("brand", "icon", "icon-s-dark.svg"),
  "seller.png": await png("seller.png"),
  "figure.png": await png("figure.png"),
  "bush.png": await png("bush.png"),
};

let out;
if (process.env.FINAL) out = path.join(root, "brand", "guide");
else {
  const dir = path.join(root, "review", "guide");
  await mkdir(dir, { recursive: true });
  const n = (await readdir(dir)).filter(d => /^\d+$/.test(d)).map(Number).reduce((a, b) => Math.max(a, b), 0) + 1;
  out = path.join(dir, String(n).padStart(2, "0"));
}
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1224, height: 1584 }, deviceScaleFactor: 2 });
await page.route("https://brand.local/**", r => {
  const a = assets[new URL(r.request().url()).pathname.split("/").pop()];
  return a ? r.fulfill({ body: a[0], contentType: a[1] }) : r.fulfill({ body: html, contentType: "text/html" });
});
const count = (html.match(/class="page" id=/g) || []).length;
for (let i = 1; i <= count; i++) {
  await page.goto(`https://brand.local/guide.html?page=${i}`);
  await page.evaluate(() => document.fonts.ready);
  // ponytail: the gate is numbers: anything that overflows its box, and anything below the bottom margin
  const report = await page.evaluate(() => {
    const over = [...document.querySelectorAll(".page:not([hidden]) *")].filter(el => el.scrollWidth > el.clientWidth + 12 || el.scrollHeight > el.clientHeight + 12).filter(el => getComputedStyle(el).overflow !== "hidden").map(el => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")} ${el.scrollWidth}x${el.scrollHeight} in ${el.clientWidth}x${el.clientHeight}`);
    const low = [...document.querySelectorAll(".page:not([hidden]) > section")].filter(el => el.getBoundingClientRect().bottom > 1584 - 90).map(el => "section bottom " + Math.round(el.getBoundingClientRect().bottom));
    return { over, low };
  });
  console.log(`page ${i}`, JSON.stringify(report));
  await page.screenshot({ path: path.join(out, `page-${i}.png`) });
}
await page.goto("https://brand.local/guide.html?all=1");
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "screen" });
const pdf = process.env.FINAL ? path.join(root, "brand", "stratos-brand-guide.pdf") : path.join(out, "stratos-brand-guide.pdf");
await page.pdf({ path: pdf, width: "8.5in", height: "11in", scale: 8.5 * 96 / 1224, printBackground: true, pageRanges: `1-${count}` });
await browser.close();
console.log("wrote", out, "and", pdf);
