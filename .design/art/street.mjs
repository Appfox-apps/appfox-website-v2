import { P, flat, paper, shift, C } from "./paper.mjs";
const R = (x, y, w, h, r = 0) => r ? `M${x + r} ${y}L${x + w - r} ${y}C${x + w} ${y} ${x + w} ${y} ${x + w} ${y + r}L${x + w} ${y + h - r}C${x + w} ${y + h} ${x + w} ${y + h} ${x + w - r} ${y + h}L${x + r} ${y + h}C${x} ${y + h} ${x} ${y + h} ${x} ${y + h - r}L${x} ${y + r}C${x} ${y} ${x} ${y} ${x + r} ${y}Z` : `M${x} ${y}L${x + w} ${y}L${x + w} ${y + h}L${x} ${y + h}Z`;
export { R };
export const defs = paper({ id: "paper", cut: 3 }) + paper({ id: "thin", cut: 1.4, lift: 0.3 }) + paper({ id: "deep", cut: 3, lift: 1.7 }) +
  `<filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="26"/></filter>`;

/* far roofs, 2600 by 760 */
export const roofs = (() => {
  const far = "M0 760L0 420L120 420L120 330L210 250L300 330L300 400L460 400L460 300L520 300L520 240L560 240L560 300L690 300L690 440L800 440L920 330L1040 440L1040 380L1240 380L1240 460L1330 460L1330 290L1430 200L1530 290L1530 420L1700 420L1700 350L1900 350L1900 280L1940 280L1940 350L2010 350L2010 470L2140 470L2260 360L2380 470L2380 400L2600 400L2600 760Z";
  const near = "M0 760L0 560L170 560L170 500L240 500L240 560L380 560L500 450L620 560L620 610L820 610L820 520L1000 520L1000 460L1040 460L1040 520L1120 520L1120 640L1400 640L1400 540L1520 440L1640 540L1640 600L1880 600L1880 520L2080 520L2080 620L2260 620L2260 540L2600 540L2600 760Z";
  /* none on the left: words sit there */
  const lit = [[1420, 330], [1470, 330], [1800, 400], [1510, 540], [1960, 560], [2360, 580]];
  return P(far, "#33245c") + P(near, "#291b4c") + lit.map(([x, y]) => flat(R(x, y, 24, 34), C.lamp, 'opacity=".8"')).join("");
})();

const soap = (x, y, c, w = 78, h = 44) => P(R(x, y - h, w, h, 9), c, "thin");
const bottle = (x, y, c, h = 104) => P(`M${x} ${y}L${x} ${y - h * 0.62}C${x} ${y - h * 0.76} ${x + 14} ${y - h * 0.76} ${x + 14} ${y - h * 0.84}L${x + 14} ${y - h}L${x + 34} ${y - h}L${x + 34} ${y - h * 0.84}C${x + 34} ${y - h * 0.76} ${x + 48} ${y - h * 0.76} ${x + 48} ${y - h * 0.62}L${x + 48} ${y}Z`, c, "thin");
const inside = (on) => {
  const bg = on ? C.lamp : "#1a1236", back = on ? "#f3ae3f" : "#231946", plank = on ? "#a4602a" : "#120c28", c = (a, b) => (on ? a : b);
  return [
    flat(R(590, 580, 780, 440), bg), flat(R(590, 890, 780, 130), back),
    P(R(630, 740, 330, 18), plank, "thin"), P(R(630, 860, 330, 18), plank, "thin"), P(R(1030, 740, 310, 18), plank, "thin"),
    soap(648, 740, c(C.soap, "#2b2054")), soap(736, 740, c(C.cream, "#33275f")), soap(824, 740, c("#f2a7a0", "#2b2054")), soap(692, 696, c("#8fb8a8", "#33275f")), soap(780, 696, c(C.soap, "#2b2054")),
    bottle(652, 860, c(C.sageDeep, "#231946")), bottle(714, 860, c("#b5482a", "#2b2054"), 90), bottle(776, 860, c(C.sage, "#231946"), 112), soap(846, 860, c(C.cream, "#33275f"), 92, 60),
    soap(1050, 740, c(C.cream, "#33275f"), 88, 50), bottle(1156, 740, c("#6b4bb0", "#2b2054"), 108), bottle(1216, 740, c("#b5482a", "#231946"), 86), soap(1270, 740, c("#f2a7a0", "#2b2054"), 62, 40),
    /* the counter, with nobody at it */
    P(R(1000, 880, 380, 150), c("#8a4a22", "#0f0a22"), "thin"), P(R(986, 862, 406, 26, 6), c("#c47a3c", "#1b1338"), "thin"),
    P(`M1170 862L1180 804L1270 804L1282 862Z`, c("#4a2690", "#241a49"), "thin"), P(R(1188, 772, 74, 40, 6), c("#5b35a8", "#2b2054"), "thin"),
    on ? `<ellipse cx="980" cy="690" rx="190" ry="120" fill="${C.lampHot}" opacity=".75" filter="url(#soft)"/>` : "",
    `<path d="M980 575L980 616" stroke="${c("#6b3a18", "#0f0a22")}" stroke-width="5"/>`, P("M934 668L956 616L1004 616L1026 668Z", c("#b5482a", "#1b1338"), "thin"), on ? `<ellipse cx="980" cy="670" rx="34" ry="13" fill="#fff6dc"/>` : "",
  ].join("");
};
const letters = `<g transform="translate(-91 0)" fill="none" stroke="${C.cream}" stroke-width="34" stroke-linejoin="round" filter="url(#thin)">
 <path d="M664 268C640 244 584 248 584 280C584 318 666 296 666 334C666 366 606 370 578 344"/><path d="M764 252C722 252 704 280 704 308C704 336 722 364 764 364C806 364 824 336 824 308C824 280 806 252 764 252Z"/>
 <path d="M862 372L912 252L962 372M884 338L940 338"/><path d="M1010 372L1010 256L1050 256C1104 256 1104 322 1050 322L1010 322"/></g>`;
/* the shop, 1500 by 1240. Ground at 1130 */
export const shop = (on) => {
  const v = on ? ["#5c36ad", "#6b45bf", "#4a2690", "#2f1c5e"] : ["#2c1f58", "#35276a", "#241a4b", "#17102f"], cream = on ? C.cream : "#6f6393", brass = on ? C.lamp : "#5c4f86";
  const stripes = Array.from({ length: 14 }, (_, i) => { const x = 90 + i * 94.5, t = 118 + i * 90.6; return P(`M${t} 392L${t + 91} 392L${x + 95} 500C${x + 95} 548 ${x} 548 ${x} 500Z`, i % 2 ? (on ? "#7c4de0" : "#3d2d75") : cream, "thin"); }).join("");
  return [
    P(R(60, 190, 1380, 945), v[0], "deep"), P(R(60, 190, 70, 945), v[1]), P(R(1370, 190, 70, 945), v[1]), P(R(24, 142, 1452, 58, 6), v[1]), P(R(110, 214, 1280, 172, 4), v[3]), on ? letters : `<g opacity=".34">${letters}</g>`,
    P(R(562, 552, 836, 496, 4), v[2]), inside(on), flat("M600 1020L760 580L840 580L680 1020Z", "#fff", `opacity="${on ? 0.13 : 0.05}"`), flat("M1060 1020L1220 580L1256 580L1096 1020Z", "#fff", `opacity="${on ? 0.1 : 0.04}"`),
    P(`${R(562, 552, 836, 28)}${R(562, 1020, 836, 28)}${R(562, 552, 28, 496)}${R(1370, 552, 28, 496)}${R(966, 552, 22, 496)}`, cream, "thin"),
    P(R(596, 1066, 768, 66, 4), v[2], "thin"),
    /* door */
    P(R(168, 540, 330, 596, 4), v[3]), P(R(196, 566, 274, 566, 4), on ? "#7546d6" : "#33256a", "thin"), P(R(226, 598, 214, 300, 4), on ? C.lamp : "#1a1236", "thin"), on ? flat(R(226, 800, 214, 98), "#f3ae3f") : "", flat("M246 896L340 600L386 600L292 896Z", "#fff", `opacity="${on ? 0.16 : 0.05}"`),
    P(R(226, 930, 214, 160, 4), on ? "#6236bd" : "#2b1f59", "thin"), `<circle cx="452" cy="862" r="12" fill="${brass}" filter="url(#thin)"/>`,
    stripes, P(R(100, 384, 1300, 22, 4), v[1], "thin"),
    /* the step */
    P(R(120, 1112, 426, 52, 5), on ? "#a596c4" : "#4a3f6e"), P(R(96, 1152, 474, 50, 5), on ? C.stone : "#3b3160"),
    /* bay tree */
    P("M540 1110L552 1020L612 1020L624 1110Z", on ? "#b5613a" : "#3a2550"), `<path d="M582 1020L582 930" stroke="${on ? "#6b3a18" : "#1a1030"}" stroke-width="9"/>`, P("M582 760C632 760 654 806 648 846C674 878 650 948 582 948C514 948 490 878 516 846C510 806 532 760 582 760Z", on ? C.sageDeep : "#27284a"), P("M574 776C606 776 622 806 616 834C632 860 616 902 574 902C540 902 522 862 540 836C534 806 546 776 574 776Z", on ? C.sage : "#2f325a", "thin"),
  ].join("");
};
/* light on the pavement, 1500 by 300 */
export const spill = `<g filter="url(#soft)"><path d="M210 40L450 40L560 260L60 260Z" fill="${C.lamp}" opacity=".75"/><path d="M590 40L1370 40L1480 260L470 260Z" fill="${C.lamp}" opacity=".6"/></g>`;
/* one door and its step, 560 by 720 */
export const door = (on = true) => {
  const m = (d) => shift(d, -52, -470);
  return [P(m(R(148, 500, 370, 640, 4)), on ? "#4a2690" : "#2f2454", "deep"), P(m(R(196, 556, 274, 580, 4)), on ? "#7c4de0" : "#4a3b7c", "thin"), P(m(R(226, 592, 214, 306, 4)), on ? C.lamp : "#2a2050", "thin"), on ? flat(m(R(226, 800, 214, 98)), "#f3ae3f") : "", flat(m("M246 896L340 594L386 594L292 896Z"), "#fff", `opacity="${on ? 0.18 : 0.06}"`), P(m(R(226, 932, 214, 160, 4)), on ? "#6a3dcb" : "#3f316e", "thin"), `<circle cx="400" cy="392" r="12" fill="${on ? C.lamp : "#6f6393"}" filter="url(#thin)"/>`, P(m(R(112, 1112, 442, 48, 5)), on ? "#b8abd3" : "#5f5488"), P(m(R(84, 1146, 498, 40, 5)), on ? "#9a8cb8" : "#50467a")].join("");
};
