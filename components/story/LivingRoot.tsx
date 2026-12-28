"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps a story page and brings it to life after hydration. The children are
 * server-rendered and complete on their own: this only adds movement.
 */
export function LivingRoot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let page: { destroy: () => void } | undefined;
    let gone = false;
    import("@/lib/living").then(({ mount }) => {
      if (!gone && ref.current) page = mount(ref.current);
    });
    return () => {
      gone = true;
      page?.destroy();
    };
  }, []);

  return (
    <main id="main" data-living ref={ref} className={`flex-1 ${className}`}>
      {children}
    </main>
  );
}
