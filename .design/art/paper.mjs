/* The paper. Every picture on the site goes through this filter: grain, a cut edge
   that catches the light, and two shadows (contact and cast). Light: upper left. */
export const paper = ({ id = "paper", cut = 3, lift = 1, grain = 1, seed = 3 } = {}) => `
<filter id="${id}" x="-15%" y="-15%" width="130%" height="135%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="${seed}" result="wob"/>
  <feDisplacementMap in="SourceGraphic" in2="wob" scale="${cut}" xChannelSelector="R" yChannelSelector="G" result="shape"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.82 0.9" numOctaves="3" seed="${seed + 4}" result="fibre"/>
  <feDiffuseLighting in="fibre" surfaceScale="${0.62 * grain}" diffuseConstant="1.13" lighting-color="#fff" result="lit"><feDistantLight azimuth="225" elevation="62"/></feDiffuseLighting>
  <feComposite in="shape" in2="lit" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="tex"/>
  <feComposite in="tex" in2="shape" operator="in" result="sheet"/>
  <feOffset in="shape" dx="2.2" dy="2.6" result="in1"/>
  <feComposite in="shape" in2="in1" operator="out" result="rimA"/>
  <feFlood flood-color="#fff" flood-opacity=".34"/><feComposite in2="rimA" operator="in" result="rim"/>
  <feOffset in="shape" dx="-2" dy="-2.4" result="in2"/>
  <feComposite in="shape" in2="in2" operator="out" result="lowA"/>
  <feFlood flood-color="#1a0b24" flood-opacity=".22"/><feComposite in2="lowA" operator="in" result="low"/>
  <feGaussianBlur in="shape" stdDeviation="${2.4 * lift}" result="b1"/><feOffset in="b1" dx="${2 * lift}" dy="${4 * lift}" result="b1o"/>
  <feFlood flood-color="#150a22" flood-opacity=".34"/><feComposite in2="b1o" operator="in" result="contact"/>
  <feGaussianBlur in="shape" stdDeviation="${11 * lift}" result="b2"/><feOffset in="b2" dx="${7 * lift}" dy="${15 * lift}" result="b2o"/>
  <feFlood flood-color="#150a22" flood-opacity=".26"/><feComposite in2="b2o" operator="in" result="cast"/>
  <feMerge><feMergeNode in="cast"/><feMergeNode in="contact"/><feMergeNode in="sheet"/><feMergeNode in="low"/><feMergeNode in="rim"/></feMerge>
</filter>`;

export const P = (d, fill, f = "paper", extra = "") => `<path d="${d}" fill="${fill}" filter="url(#${f})" ${extra}/>`;
export const flat = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;

/* mirror a path made of absolute M, L, C and Z by its numbers, so the light still comes from the left */
export const flip = (d, axis) => d.replace(/(-?[\d.]+)([ ,]+)(-?[\d.]+)/g, (_, x, s, y) => `${+(2 * axis - x).toFixed(1)}${s}${y}`);
export const shift = (d, dx, dy, k = 1) => d.replace(/(-?[\d.]+)([ ,]+)(-?[\d.]+)/g, (_, x, s, y) => `${+(x * k + dx).toFixed(1)}${s}${+(y * k + dy).toFixed(1)}`);

export const C = {
  fox: "#e9732b", foxDeep: "#cf5a1c", foxLight: "#f4904a", cream: "#fbeedb", creamDim: "#efd9bd", sock: "#3b2136", ink: "#22131f",
  plum: "#3a2a66", plumDeep: "#2a1d4d", plumDark: "#1c1338", violet: "#7c3aed", violetDeep: "#5a27b8", violetDim: "#4a2690",
  lamp: "#ffc95c", lampHot: "#ffe2a0", lampDeep: "#eb9d34", kraft: "#c98d52", kraftDeep: "#a86f3a", kraftLight: "#dda66b",
  card: "#fbf6ec", tissue: "#f7dfe0", sage: "#7f9b78", sageDeep: "#55704f", soap: "#c9b3f5", soapDeep: "#a98ee6", tile: "#cfe4e4", stone: "#8d7fa8", stoneDeep: "#6a5c88",
};
