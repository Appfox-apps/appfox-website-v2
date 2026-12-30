/* Our own moving parts. Each one is a factory: (page, element) => { step(time, dt) }.
   They only ever write transform, opacity and class names, and they all run on the one clock in core.js. */
import { clamp, mix, pull, range, smooth, spring } from "./core.js";

type Rect = { left: number; top: number; width: number; height: number; right: number; bottom: number };
export type Page = {
  root: HTMLElement;
  calm: boolean;
  phone: boolean;
  w: number;
  h: number;
  time: number;
  pointer: { x: number; y: number; seen: number };
  rect: (el: Element) => Rect;
  near: (el: Element, screens?: number) => boolean;
  progress: (el: Element) => number;
  all: (query: string, el?: Element) => HTMLElement[];
  on: (target: EventTarget, type: string, fn: (e: Event) => void, o?: AddEventListenerOptions) => void;
};
export type Part = { name: string; el: HTMLElement; step?: (time: number, dt: number) => void };
export type Factory = (P: Page, el: HTMLElement) => Part;

const px = (n: number) => n.toFixed(2) + "px";
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/* The fox. Breathes, blinks, twitches an ear, and turns a little towards the pointer.
   data-leaves="0.4 0.95": hops off to the right with the parcel during that slice of its track. */
const fox: Factory = (P, el) => {
  const q = (s: string) => el.querySelector<HTMLElement>(s);
  const head = q(".fox-head"), body = q(".fox-body"), tail = q(".fox-tail"), lids = q(".fox-lids"), earL = q(".fox-ear-l"), earR = q(".fox-ear-r");
  const leaves = el.dataset.leaves?.split(" ").map(Number);
  const x = spring(0), y = spring(0), l = spring(0), r = spring(0);
  let blink = 1.6, shut = 0, twitch = 2.4, up = 0;
  return {
    name: "fox", el,
    step(T, dt) {
      if (P.calm || !P.near(el, 0.1)) return;
      const box = P.rect(el), cx = box.left + box.width / 2, cy = box.top + box.height * 0.36, live = P.pointer.seen && T - P.pointer.seen < 6;
      const gx = live ? clamp((P.pointer.x - cx) / (P.w * 0.5), -1, 1) : Math.sin(T * 0.35) * 0.35, gy = live ? clamp((P.pointer.y - cy) / (P.h * 0.5), -1, 1) : 0;
      pull(x, gx, 38, 0.86, dt); pull(y, gy, 38, 0.86, dt);
      const breath = Math.sin(T * 1.35), s = box.width / 100;
      if (body) body.style.transform = `scale(${(1 + breath * 0.004).toFixed(4)},${(1 + breath * 0.011).toFixed(4)})`;
      if (head) head.style.transform = `translate3d(${px(x.x * 1.9 * s)},${px((y.x * 1.3 - breath * 0.55) * s)},0) rotate(${(x.x * 3.4).toFixed(2)}deg)`;
      if (tail) tail.style.transform = `rotate(${(Math.sin(T * 0.8) * 2.2 + Math.sin(T * 2.1) * 0.7).toFixed(2)}deg)`;
      if (T > twitch) { (Math.random() < 0.5 ? l : r).v += rand(60, 110) * (Math.random() < 0.5 ? -1 : 1); twitch = T + rand(2.2, 6); }
      pull(l, 0, 190, 0.2, dt); pull(r, 0, 190, 0.2, dt);
      if (earL) earL.style.transform = `rotate(${(l.x - x.x * 2).toFixed(2)}deg)`;
      if (earR) earR.style.transform = `rotate(${(r.x - x.x * 2).toFixed(2)}deg)`;
      if (T > blink) { shut = T + 0.13; blink = T + (Math.random() < 0.18 ? 0.3 : rand(2.4, 6)); }
      if (lids) lids.style.opacity = T < shut ? "1" : "0";
      if (leaves) {
        const p = range(P.progress(el), leaves[0], leaves[1]), hops = P.phone ? 3 : 5, a = p * hops * Math.PI;
        up = Math.abs(Math.sin(a)) * (p > 0 && p < 1 ? 1 : 0);
        el.style.transform = p ? `translate3d(${px(p * P.w * (P.phone ? 1.15 : 0.62))},${px(-up * box.height * 0.16)},0) rotate(${(Math.cos(a) * -3.2 * (p > 0 ? 1 : 0)).toFixed(2)}deg)` : "";
        el.style.visibility = p >= 1 ? "hidden" : "";
      }
    },
  };
};

/* Asleep. Slower than awake: one breath every five seconds. */
const nap: Factory = (P, el) => {
  const body = el.querySelector<HTMLElement>(".nap-body"), head = el.querySelector<HTMLElement>(".nap-head"), tail = el.querySelector<HTMLElement>(".nap-tail");
  return {
    name: "nap", el,
    step(T) {
      if (P.calm || !P.near(el, 0.1)) return;
      const b = Math.sin(T * 1.2), w = P.rect(el).width / 100;
      if (body) body.style.transform = `scale(${(1 + b * 0.006).toFixed(4)},${(1 + b * 0.022).toFixed(4)})`;
      if (head) head.style.transform = `translate3d(0,${px(-b * 0.35 * w)},0) rotate(${(b * 0.5).toFixed(2)}deg)`;
      if (tail) tail.style.transform = `translate3d(0,${px(-b * 0.12 * w)},0)`;
    },
  };
};

/* Something hanging from two chains, a string or a pin. It swings once when it arrives and moves with the air you make by scrolling. */
const hang: Factory = (P, el) => {
  const s = spring(0), push = +(el.dataset.hang || 1), flip = el.dataset.flip != null, inner = el.querySelector<HTMLElement>("[data-turns]"), t = spring(flip ? 180 : 0);
  let seen = false, last = P.rect(el).top;
  return {
    name: "hang", el,
    step(_T, dt) {
      const box = P.rect(el);
      if (P.calm) { if (inner) inner.style.transform = ""; return; }
      if (!P.near(el, 0.05)) { last = box.top; return; }
      const v = clamp((box.top - last) / Math.max(dt, 0.008) / P.h, -3, 3); last = box.top;
      if (!seen && box.top < P.h * 0.8) { seen = true; s.v += 26 * push; }
      s.v += v * dt * 60 * push; pull(s, 0, 22, 0.13, dt); s.x = clamp(s.x, -9, 9);
      el.style.transform = `rotate(${s.x.toFixed(3)}deg)`;
      if (inner && flip) { pull(t, box.top + box.height * 0.5 < P.h * 0.72 ? 0 : 180, 26, 0.52, dt); inner.style.transform = `rotateY(${t.x.toFixed(2)}deg)`; }
    },
  };
};

/* The months. A strip slides past while the track is pinned, and each door knows when it is in front of you. */
const months: Factory = (P, el) => {
  const doors = P.all("[data-month]", el);
  const from = 0.04, to = 0.96;
  return {
    name: "months", el,
    step() {
      if (P.calm) { doors.forEach((d) => d.classList.add("is-here")); return; }
      if (!P.near(el, 0.2)) return;
      const p = range(P.progress(el), from, to), a = doors[0], z = doors[doors.length - 1], room = z.offsetLeft - a.offsetLeft;
      el.style.transform = `translate3d(${px(-p * room)},0,0)`;
      const at = a.offsetLeft + p * room;
      doors.forEach((d) => d.classList.toggle("is-here", d.offsetLeft < at + a.offsetWidth * (P.phone ? 0.45 : 1.3)));
    },
  };
};

/* Words that arrive once, out of a soft blur, when they come into view. */
const rise: Factory = (P, el) => {
  const part: Part = { name: "rise", el };
  part.step = () => { const r = P.rect(el); if (P.calm || (r.top < P.h * 0.88 && r.bottom > 0) || r.bottom <= 0) { el.classList.add("is-in"); part.step = undefined; } };
  return part;
};

/* Writes how far an element has travelled up the screen as --v, for things that move only in css. */
const view: Factory = (P, el) => {
  let was = -1;
  return { name: "view", el, step() { if (!P.near(el, 0.3)) return; const r = P.rect(el), v = P.calm ? 1 : smooth(range(P.h - r.top, 0, P.h * 0.5 + r.height * 0.5)); if (Math.abs(v - was) > 0.0005) { was = v; el.style.setProperty("--v", v.toFixed(4)); } } };
};

/* The soap in the box: slides from corner to corner and arrives late, because it has weight. */
const slide: Factory = (P, el) => {
  const x = spring(0), y = spring(0), a = spring(0);
  return {
    name: "slide", el,
    step(_T, dt) {
      if (P.calm || !P.near(el, 0.3)) return;
      const p = P.progress(el), u = smooth(range(p, 0.1, 0.36)), w = smooth(range(p, 0.42, 0.66)), room = el.parentElement ? P.rect(el.parentElement) : { width: 0, height: 0 }, own = P.rect(el);
      const X = mix(mix(0.04, 0.96, u), 0.12, w), Y = mix(mix(0.1, 0.52, u), 0.86, w);
      pull(x, X * (room.width - own.width), 60, 0.62, dt); pull(y, Y * (room.height - own.height), 60, 0.62, dt); pull(a, clamp(-x.v / 60, -26, 26) + mix(-8, 14, u) - w * 20, 50, 0.5, dt);
      el.style.transform = `translate3d(${px(x.x)},${px(y.x)},0) rotate(${a.x.toFixed(2)}deg)`;
    },
  };
};

export const PARTS: Record<string, Factory> = { fox, nap, hang, months, rise, view, slide };
