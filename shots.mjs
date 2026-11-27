// DealHound screenshot capture: renders the local site in headless Chrome
// at the exact sizes the entry needs and converts each capture to JPEG.
// Run with the server up: `node serve.mjs 8080` in another shell, then
// `node shots.mjs`. Usage: node shots.mjs [port]
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const CHROME = process.env.CHROME_BIN || "/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome";
const PORT = process.argv[2] || "8080";
const BASE = `http://localhost:${PORT}`;
const OUT = join(process.cwd(), "screenshots");

const SHOTS = [
  { file: "1-deals.jpg", path: "/#/?min=40&sort=discount", width: 1280, height: 800 },
  { file: "2-deal.jpg", path: "/#/deal/sony-xm5", width: 1280, height: 800 },
  { file: "3-phone.jpg", path: "/#/", width: 390, height: 844 },
  { file: "4-best.jpg", path: "/#/?sort=saved", width: 1280, height: 800 },
];

mkdirSync(OUT, { recursive: true });

function shotPng(s) {
  const png = join(OUT, s.file.replace(/\.jpg$/, ".png"));
  execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    `--window-size=${s.width},${s.height}`,
    "--virtual-time-budget=6000",
    `--screenshot=${png}`,
    BASE + s.path,
  ], { stdio: "inherit" });
  return png;
}

function toJpeg(png, jpg) {
  // Python PIL is the converter; quality 82 keeps text crisp under 256 KiB.
  execFileSync("python3", ["-c",
    "import sys; from PIL import Image; im = Image.open(sys.argv[1]).convert('RGB'); im.save(sys.argv[2], 'JPEG', quality=82)",
    png, jpg], { stdio: "inherit" });
}

for (const s of SHOTS) {
  const png = shotPng(s);
  const jpg = join(OUT, s.file);
  toJpeg(png, jpg);
  const { size } = statSync(jpg);
  console.log(`${s.file}: ${size} bytes`);
  if (size > 262144) throw new Error(`${s.file} over the 256 KiB cap`);
}
console.log("all screenshots done");
