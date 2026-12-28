/* node .design/art/share.mjs [base]   photographs the first screens for link previews into public/images/share.
   Needs the site running (default http://localhost:4321). */
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { chromium } from "./render.mjs";
const root = path.resolve(import.meta.dirname, "../.."), out = path.join(root, "public/images/share"), sharp = createRequire(import.meta.url)(path.join(root, "node_modules/sharp"));
const base = process.argv[2] || "http://localhost:4321"; mkdirSync(out, { recursive: true });
const hide = "body > div > div:has(> nav), nav, header, nextjs-portal, .btn-big, .step-copy .small, .crisp-client { display: none !important } ";
const jobs = {
  "home": ["/", ""], "product-bundles": ["/product-bundles", ""], "subscription": ["/subscription", ""],
  "pricing": ["/pricing", ".price { min-height: 100svh !important; padding: 0 60px !important } .tag { width: 640px !important } [data-living] .tag-words { font-size: 68px !important } .price .lead { font-size: 26px }"],
  "apps": ["/apps", ".doors-section { padding: 48px 60px !important } .doors-section .lead { margin: 14px 0 30px !important; font-size: 24px } .ticks, .door-row { display: none !important } [data-living] .doors-section h1 { font-size: 76px }"],
  "street": ["/", ".step-sign, .step-copy { display: none !important }"],
};
const { api, exe } = chromium(), b = await api.launch({ executablePath: exe });
await Promise.all(Object.entries(jobs).map(async ([name, [url, css]]) => {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await p.route(/googletagmanager|crisp|_vercel/, (r) => r.abort());
  await p.goto(base + url, { waitUntil: "load" }); await p.waitForSelector(".is-ready"); await p.addStyleTag({ content: hide + css });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(900);
  const i = await sharp(await p.screenshot()).png({ palette: true, quality: 90, effort: 8 }).toFile(path.join(out, name + ".png"));
  console.log(name, Math.round(i.size / 1024) + " KB");
}));
await b.close();
