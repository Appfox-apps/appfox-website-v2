/* node .design/art/render.mjs [name ...]   draws the layers and writes WebP into public/images/paper
   Needs playwright-core and a Chromium. Both are looked for in the usual caches. */
import { createRequire } from "node:module";
import { readdirSync, existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
const require = createRequire(import.meta.url), root = path.resolve(import.meta.dirname, "../..");
const sharp = require(path.join(root, "node_modules/sharp"));
export function chromium() {
  const npx = path.join(homedir(), ".npm/_npx"), hit = readdirSync(npx).map((d) => path.join(npx, d, "node_modules/playwright-core")).find(existsSync);
  const cache = path.join(homedir(), "Library/Caches/ms-playwright"), v = readdirSync(cache).filter((d) => d.startsWith("chromium_headless_shell")).sort().pop();
  return { api: require(hit).chromium, exe: path.join(cache, v, "chrome-headless-shell-mac-arm64/chrome-headless-shell") };
}
export async function draw(jobs, out = path.join(root, "public/images/paper")) {
  mkdirSync(out, { recursive: true });
  const { api, exe } = chromium(), b = await api.launch({ executablePath: exe });
  for (const j of jobs) {
    const [w, h] = j.size, page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: j.scale || 1 });
    await page.setContent(`<style>*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${j.defs}</defs>${j.svg}</svg>`);
    const png = await page.screenshot({ omitBackground: true });
    let s = sharp(png); if (j.width) s = s.resize({ width: j.width });
    const info = await s.webp({ quality: j.q || 84, alphaQuality: 90, effort: 6 }).toFile(path.join(out, j.name + ".webp"));
    console.log(j.name, info.width + "x" + info.height, Math.round(info.size / 1024) + " KB"); await page.close();
  }
  await b.close();
}
