/* The colour journey, from the living-page kit. */
import { clamp, mix, range, smooth } from "./core.js";

/* ---- colour journey. data-sky="#fffaf0" on a section, or stops inside a track: data-sky="0 #cfe8ff, .5 #ffb27a, 1 #141a3c".
   The page colour (--bg) glides between them and the ink (--ink) flips by itself so text stays readable. */
const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)), gam = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
const lab = (h) => { h = h.trim().replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3"); const n = parseInt(h.slice(1), 16), r = lin((n >> 16) / 255), g = lin(((n >> 8) & 255) / 255), b = lin((n & 255) / 255), l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
const rgb = ([L, a, b]) => { const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((v) => Math.round(clamp(gam(clamp(v))) * 255)); };
export function sky(P) {
  const S = P.all("[data-sky]").map((el) => { const q = el.dataset.sky.split(",").map((s) => { const m = s.trim().split(/\s+/); return m.length > 1 ? [+m[0], lab(m[1])] : [0, lab(m[0])]; }); return { el, q, track: P.tracks.find((t) => t.el === el), top: el.dataset.skyJoin === "cut" }; });
  if (!S.length) return null; let was = "", dark = null;
  const at = (s, p) => { const q = s.q; if (p <= q[0][0]) return q[0][1]; for (let i = 1; i < q.length; i++) if (p <= q[i][0]) { const t = smooth(range(p, q[i - 1][0], q[i][0])); return q[i - 1][1].map((v, j) => mix(v, q[i][1][j], t)); } return q[q.length - 1][1]; };
  return { name: "sky", step() {
    let c = null; const H = P.h;
    S.forEach((s) => { const r = P.rect(s.el); if (r.top > H * 0.75 && c) return; const v = at(s, s.track ? s.track.p : clamp((H * 0.5 - r.top) / r.height)); if (!c) { c = v; return; } const t = s.top ? (r.top <= 1 ? 1 : 0) : smooth(range(H * 0.75 - r.top, 0, H * 0.55)); if (t > 0) c = c.map((x, j) => mix(x, v[j], t)); });
    if (!c) return; const k = rgb(c).join(" "); if (k === was) return; was = k; P.root.style.setProperty("--bg-rgb", k); P.root.style.setProperty("--bg", `rgb(${k})`);
    /* flips at the lightness where white and near-black text are equally readable */
    const d = dark ? c[0] < 0.64 : c[0] < 0.6; if (d !== dark) { dark = d; P.root.classList.toggle("on-dark", d); P.emit("ink", { dark: d }); }
  } };
}

