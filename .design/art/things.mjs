import { P, flat, paper, flip, C } from "./paper.mjs";
import { R } from "./street.mjs";
export const defs = paper({ id: "paper", cut: 3 }) + paper({ id: "thin", cut: 1.4, lift: 0.35 }) + paper({ id: "deep", cut: 3, lift: 2 }) + paper({ id: "sheet", cut: 2, lift: 1, grain: 1.5 });
const rr = (x, y, w, h, r) => `M${x + r} ${y}L${x + w - r} ${y}C${x + w - r * .3} ${y} ${x + w} ${y + r * .3} ${x + w} ${y + r}L${x + w} ${y + h - r}C${x + w} ${y + h - r * .3} ${x + w - r * .3} ${y + h} ${x + w - r} ${y + h}L${x + r} ${y + h}C${x + r * .3} ${y + h} ${x} ${y + h - r * .3} ${x} ${y + h - r}L${x} ${y + r}C${x} ${y + r * .3} ${x + r * .3} ${y} ${x + r} ${y}Z`;
/* a sprig, pressed into the soap */
const sprig = (x, y, s, c) => { const l = "M0 0C-10 -22 6 -44 26 -50C30 -28 20 -8 0 0Z"; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 70C2 20 0 -40 0 -92" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>${[[0, 40, 0], [0, 4, 0], [0, -34, 0]].map(([a, b]) => `<g transform="translate(${a} ${b})"><path d="${l}" fill="${c}"/><path d="${flip(l, 0)}" fill="${c}"/></g>`).join("")}<path d="M0 -84C-14 -104 -8 -128 0 -142C8 -128 14 -104 0 -84Z" fill="${c}"/></g>`; };
export const soap = () => P(rr(40, 40, 620, 390, 84), C.soap) + P(rr(82, 82, 536, 306, 62), "#d5c3f8", "thin") + sprig(350, 262, 0.98, C.soapDeep);

/* tissue that folds over the soap */
export const wrapL = () => P("M40 40L430 40L520 250L430 460L40 460Z", C.tissue, "sheet") + flat("M120 40L190 460L176 460L100 40Z", "#e9c5c9", 'opacity=".5"') + flat("M300 40L330 460L322 460L286 40Z", "#fff", 'opacity=".5"');
export const wrapR = () => P("M520 40L130 40L40 250L130 460L520 460Z", "#fae6e6", "sheet") + flat("M420 40L372 460L384 460L440 40Z", "#e9c5c9", 'opacity=".5"');
export const twine = () => `<g fill="none" stroke-linecap="round" filter="url(#thin)"><path d="M20 170L740 170M380 20L380 460" stroke="#b9854a" stroke-width="11"/><path d="M380 170C300 90 210 90 220 140C228 184 320 180 380 170C460 90 550 86 542 138C534 184 440 180 380 170" stroke="#c99a5c" stroke-width="11"/><path d="M380 170C360 210 330 246 296 262M380 170C402 214 436 250 470 260" stroke="#c99a5c" stroke-width="11"/></g><g stroke="#8d6030" stroke-width="2" opacity=".5">${Array.from({ length: 34 }, (_, i) => `<path d="M${30 + i * 21} 166l7 9"/>`).join("")}</g>`;
export const card = () => P(rr(30, 30, 420, 270, 10), C.card, "paper") + `<circle cx="62" cy="62" r="9" fill="#d9c9b0"/><text x="240" y="186" text-anchor="middle" font-family="Bradley Hand, Noteworthy" font-weight="700" font-size="78" fill="#4a2690">thank you</text><path d="M118 214C180 226 300 224 366 208" stroke="#e9732b" stroke-width="5" fill="none" stroke-linecap="round"/>`;

/* the big box from above, 2000 by 1300, floor and four flaps lying open */
export const boxFlaps = () => P("M330 300L1670 300L1590 60L410 60Z", C.kraftLight, "deep") + P("M330 1000L1670 1000L1590 1240L410 1240Z", C.kraftLight, "deep") + P("M330 300L330 1000L90 920L90 380Z", C.kraft, "deep") + P("M1670 300L1670 1000L1910 920L1910 380Z", C.kraft, "deep");
export const boxFloor = () => P(R(320, 290, 1360, 720), "#8a5629", "paper") + P("M320 290L1680 290L1600 380L400 380Z", "#6f4420", "thin") + P("M320 290L400 380L400 930L320 1010Z", "#7a4b24", "thin") + P("M1680 290L1600 380L1600 930L1680 1010Z", "#94602f", "thin") + P("M320 1010L400 930L1600 930L1680 1010Z", "#a66d38", "thin") + flat(R(400, 380, 1200, 550), "#b27a45") + `<rect x="400" y="380" width="1200" height="550" fill="url(#none)"/>` + flat("M400 380L1600 380L1600 430L470 430L470 930L400 930Z", "#5b3518", 'opacity=".32"');
export const lidL = () => P(R(20, 20, 690, 740), C.kraftLight, "deep") + `<path d="M20 390L710 390" stroke="#e8c491" stroke-width="54" opacity=".75"/>`;
export const lidR = () => P(R(20, 20, 690, 740), C.kraft, "deep") + `<path d="M20 390L710 390" stroke="#e8c491" stroke-width="54" opacity=".75"/>` + `<g transform="translate(520 610)" fill="none" stroke="#8a5629" stroke-width="9" opacity=".6"><path d="M0 70L0 0M-22 24L0 0L22 24M60 70L60 0M38 24L60 0L82 24M-30 88L92 88"/></g>`;

/* the box from the side: back wall and front wall, so things can stand in it. 1100 by 640 */
export const crateBack = () => P("M150 250L950 250L1050 120L870 60L230 60L50 120Z", C.kraftLight, "paper") + P(R(150, 240, 800, 330), "#7a4b24", "thin");
export const crateFront = () => P("M130 300L970 300L950 610L150 610Z", C.kraft, "deep") + P("M130 300L970 300L1040 376L60 376Z", C.kraftLight, "paper") + `<g fill="none" stroke="#8a5629" stroke-width="8" opacity=".55" transform="translate(800 470)"><path d="M0 66L0 0M-20 22L0 0L20 22M56 66L56 0M36 22L56 0L76 22M-28 84L84 84"/></g>`;

/* the lid, shut: same sheet as the crate */
export const crateLid = () => P("M130 300L970 300L916 214L184 214Z", C.kraftLight, "paper") + P("M500 214L600 214L612 300L488 300Z", "#e8c491", "thin") + P("M488 300L612 300L612 372L550 360L488 372Z", "#e8c491", "thin");

/* what is on the shelf. 420 by 420 each, standing on y 390 */
export const items = {
  soap: () => P(rr(50, 200, 320, 190, 40), C.soap) + P(R(150, 196, 120, 198), C.card, "thin") + sprig(210, 310, 0.42, C.soapDeep),
  dish: () => P("M34 300L386 300C380 356 340 390 290 390L130 390C80 390 40 356 34 300Z", C.sage) + P("M22 280L398 280C404 280 404 306 398 306L22 306C16 306 16 280 22 280Z", "#93ad8b", "thin") + flat("M80 340C110 366 150 372 200 374C150 384 104 372 80 340Z", "#fff", 'opacity=".25"'),
  brush: () => P("M120 250L300 250L316 372C318 388 306 392 298 392L122 392C114 392 102 388 104 372Z", C.cream) + Array.from({ length: 9 }, (_, i) => `<path d="M${124 + i * 21.5} 262L${118 + i * 23} 386" stroke="#cdb48c" stroke-width="4"/>`).join("") + P(rr(94, 206, 232, 58, 24), "#b5613a", "paper") + P("M178 214L186 60C188 28 232 28 234 60L242 214Z", "#c97a4c", "paper") + `<circle cx="210" cy="66" r="11" fill="#6b3216"/>`,
  candle: () => P("M110 190L310 190L302 372C301 386 292 392 282 392L138 392C128 392 119 386 118 372Z", "#5a4a8c") + P(R(116, 176, 188, 30, 8), "#efe3cf", "thin") + `<path d="M210 178L210 146" stroke="#2a1a14" stroke-width="7" stroke-linecap="round"/>` + P("M210 60C240 96 246 122 230 142C218 154 202 154 190 142C174 122 180 96 210 60Z", C.lampDeep, "thin") + flat("M210 96C224 114 226 128 218 138C212 143 206 143 202 138C194 128 198 112 210 96Z", "#fff3cf") + P(R(150, 260, 120, 84, 4), C.card, "thin") + `<path d="M170 290L250 290M182 312L238 312" stroke="#5a4a8c" stroke-width="7" stroke-linecap="round"/>`,
  towel: () => P(rr(40, 310, 340, 80, 30), "#f2a7a0") + P(rr(52, 236, 316, 82, 30), "#fbeedb") + P(rr(46, 162, 328, 82, 30), "#e98d84") + `<path d="M330 176C352 188 352 222 330 232M334 250C354 262 354 294 332 304M340 324C360 336 360 368 340 378" stroke="#9c4a44" stroke-width="5" fill="none" opacity=".45"/>`,
  salts: () => P("M96 176L324 176C338 206 338 350 316 378C308 390 296 392 282 392L138 392C124 392 112 390 104 378C82 350 82 206 96 176Z", "#cfe4e4") + flat("M92 262C130 246 172 276 214 260C256 246 296 270 332 256C334 310 330 356 314 374C306 384 296 386 282 386L138 386C124 386 114 384 106 374C90 356 88 306 92 262Z", "#f3b8c6") + P(R(116, 122, 188, 60, 6), "#c98d52", "thin") + P(R(140, 250, 140, 84, 4), C.card, "thin") + `<path d="M162 280L258 280M176 304L244 304" stroke="#b5613a" stroke-width="7" stroke-linecap="round"/>`,
};

/* the dish in the bathroom, 1000 by 380, seen from the front. Back edge, then the soap, then the front */
export const dishBack = () => P("M60 150L940 150C950 150 950 190 940 190L60 190C50 190 50 150 60 150Z", "#6d8a67", "paper");
export const dishFront = () => P("M70 176L930 176C916 290 820 340 700 340L300 340C180 340 84 290 70 176Z", C.sage, "deep") + flat("M150 240C220 300 330 312 470 316C330 332 200 316 150 240Z", "#fff", 'opacity=".22"');
export const bar = () => P(rr(30, 30, 640, 250, 92), C.soap) + flat("M90 90C150 58 330 56 470 60C330 74 170 84 104 128C84 132 78 104 90 90Z", "#fff", 'opacity=".5"') + sprig(350, 178, 0.62, C.soapDeep);
export const suds = () => [[60, 90, 44], [120, 110, 30], [170, 84, 22], [16, 116, 20]].map(([x, y, r]) => `<circle cx="${x + 20}" cy="${y}" r="${r}" fill="#fff" opacity=".85" filter="url(#thin)"/>`).join("");

/* the sign on the door, 1200 by 860 */
export const sign = () => P(rr(40, 60, 1120, 740, 46), C.cream, "deep") + `<path d="${rr(78, 98, 1044, 664, 30)}" fill="none" stroke="${C.violetDeep}" stroke-width="7" opacity=".9"/>` + [180, 1020].map((x) => `<circle cx="${x}" cy="126" r="19" fill="#22143f"/><circle cx="${x}" cy="126" r="25" fill="none" stroke="${C.lampDeep}" stroke-width="8" filter="url(#thin)"/>`).join("");
export const tag = () => P("M190 50L920 50C946 50 960 66 960 90L960 510C960 534 946 550 920 550L190 550L40 380L40 220Z", C.lamp, "deep") + `<circle cx="136" cy="300" r="30" fill="none" stroke="${C.lampDeep}" stroke-width="14" filter="url(#thin)"/>` + `<circle cx="136" cy="300" r="23" fill="#6a4a1c"/>`;
/* the torn wrapping paper round one paw, on the fox sheet */
export const scrap = () => P("M352 900L372 884L396 896L420 880L446 894L462 886L468 950L452 966L430 958L404 972L378 958L356 968L344 946Z", "#fae6e6", "thin") + flat("M366 916L452 906L454 912L368 924Z", "#b9854a");
export const note = (c = C.card, seed) => P("M30 34L470 26L476 470L24 476Z", c, "paper") + `<circle cx="250" cy="60" r="17" fill="${C.violet}" filter="url(#thin)"/><circle cx="245" cy="54" r="5" fill="#fff" opacity=".7"/>`;
export const parcel = () => P(R(40, 90, 420, 300, 6), C.kraftLight, "deep") + flat(R(222, 90, 56, 300), "#e8c491", 'opacity=".8"') + `<path d="M40 240L460 240M250 90L250 390" stroke="#7c3aed" stroke-width="12" fill="none" filter="url(#thin)"/>` + P("M250 92C200 20 130 30 150 72C164 96 220 96 250 92C300 20 370 30 350 72C336 96 280 96 250 92Z", C.violet, "thin");
/* paper texture for flat html blocks: neutral grain on transparent, 420 square */
export const grain = `<filter id="g" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.82 0.9" numOctaves="3" seed="7" stitchTiles="stitch"/><feDiffuseLighting surfaceScale=".62" diffuseConstant="1.13" lighting-color="#fff"><feDistantLight azimuth="225" elevation="62"/></feDiffuseLighting></filter>`;
