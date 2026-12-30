/* Put data- attributes on ordinary, server-rendered html, then mount(element) once.
   The page has to read and work without any of this. */
import { createPage } from "./core.js";
import { sky } from "./sky.js";
import { PARTS, type Page, type Part } from "./parts";

type Running = Page & { add: (part: Part) => Part; step: (dt?: number) => void; start: () => void; destroy: () => void };

export function mount(root: HTMLElement): { destroy: () => void } {
  const P = createPage(root) as unknown as Running;
  for (const [name, make] of Object.entries(PARTS))
    for (const el of P.all(`[data-${name}]`)) P.add(make(P, el));
  const s = sky(P) as Part | null;
  if (s) P.add(s);
  P.step(0.016);
  P.start();
  root.classList.add("is-ready");
  return { destroy: () => { P.destroy(); root.classList.remove("is-ready"); } };
}
