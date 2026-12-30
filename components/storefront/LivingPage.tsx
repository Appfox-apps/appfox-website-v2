"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type ReactNode } from "react";

type LivingEngine = {
  mount(root: HTMLElement, options: { glide: number }): { destroy(): void };
};

export function LivingPage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = root.current;
    const engine = (window as Window & { Living?: LivingEngine }).Living;
    if (!ready || !el || !engine) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let page: ReturnType<LivingEngine["mount"]> | undefined;
    function syncMotion() {
      page?.destroy();
      page = !reduced.matches && el && engine ? engine.mount(el, { glide: 12 }) : undefined;
    }
    syncMotion();
    reduced.addEventListener("change", syncMotion);
    return () => {
      reduced.removeEventListener("change", syncMotion);
      page?.destroy();
    };
  }, [ready]);

  return (
    <>
      <main data-living="" ref={root}>{children}</main>
      <Script src="/kit/living.js" onReady={() => setReady(true)} />
    </>
  );
}
