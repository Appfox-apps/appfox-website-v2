/* node .design/art/build.mjs   draws every layer on the site into public/images/paper */
import * as F from "./fox.mjs"; import * as S from "./street.mjs"; import * as T from "./things.mjs"; import { draw } from "./render.mjs";
const j = (a) => a.join(""), fox = (name, layers, width = 640) => ({ name, size: F.size, defs: F.defs, svg: j(layers), width });
const nap = (name, layers) => ({ name, size: F.napSize, defs: F.defs, svg: j(layers), width: 820 });
const t = (name, size, svg, width) => ({ name, size, defs: T.defs, svg, width: width || size[0] });
const only = process.argv.slice(2);
const jobs = [
  fox("fox-tail", F.tail), fox("fox-body", F.body), fox("fox-ear-l", F.earL), fox("fox-ear-r", F.earR), fox("fox-head", [...F.head, ...F.eyes]), fox("fox-lids", F.lids),
  fox("fox", [...F.tail, ...F.body, ...F.earL, ...F.earR, ...F.head, ...F.eyes]),
  nap("nap-body", F.napBody), nap("nap-head", F.napHead), nap("nap-tail", F.napTail),
  { name: "roofs", size: [2600, 760], defs: S.defs, svg: S.roofs, width: 2000, q: 80 },
  { name: "shop-lit", size: [1500, 1240], defs: S.defs, svg: S.shop(true), width: 1500 }, { name: "shop-dark", size: [1500, 1240], defs: S.defs, svg: S.shop(false), width: 1200 },
  { name: "spill", size: [1500, 300], defs: S.defs, svg: S.spill, width: 750 },
  { name: "door-lit", size: [560, 760], defs: S.defs, svg: S.door(true), width: 420 }, { name: "door-big", size: [560, 760], defs: S.defs, svg: S.door(true), width: 960 }, { name: "door-dark", size: [560, 760], defs: S.defs, svg: S.door(false), width: 420 },
  t("soap", [700, 480], T.soap(), 620), t("wrap-l", [560, 510], T.wrapL(), 500), t("wrap-r", [560, 510], T.wrapR(), 500), t("twine", [760, 500], T.twine(), 680), t("card", [480, 340], T.card()),
  t("box-flaps", [2000, 1300], T.boxFlaps(), 1600), t("box-floor", [2000, 1300], T.boxFloor(), 1600), t("lid-l", [760, 800], T.lidL(), 600), t("lid-r", [760, 800], T.lidR(), 600),
  t("crate-back", [1100, 680], T.crateBack(), 1000), t("crate-front", [1100, 680], T.crateFront(), 1000),
  t("crate-lid", [1100, 680], T.crateLid(), 1000), { name: "fox-scrap", size: F.size, defs: T.defs, svg: T.scrap(), width: 640 }, fox("fox-up", [...F.head, ...F.eyesUp]),
  ...Object.entries(T.items).map(([k, f]) => t("item-" + k, [420, 420], f(), 360)),
  t("dish-back", [1000, 400], T.dishBack(), 900), t("dish-front", [1000, 400], T.dishFront(), 900), t("bar", [700, 310], T.bar(), 640), t("suds", [240, 170], T.suds()),
  t("sign", [1200, 860], T.sign(), 1100), t("tag", [1000, 610], T.tag(), 900), t("note", [500, 520], T.note()), t("parcel", [500, 440], T.parcel(), 420),
  { name: "grain", size: [420, 420], defs: T.grain, svg: `<rect width="420" height="420" filter="url(#g)"/>`, q: 60 },
].filter((x) => !only.length || only.includes(x.name));
await draw(jobs);
