"use client";

import { useEffect, useRef } from "react";
import { getApp } from "@/data/apps";
import { Paper } from "./Paper";

const DOORS = [
  { question: "Anything to go with that?", label: "Install Product Bundles", href: getApp("product-bundles")!.installUrl },
  { question: "Same again next month?", label: "Install Subscriptions", href: getApp("subscription")!.installUrl },
];

/**
 * "Choose your app": two doors. Any link marked `data-choose` opens it.
 * Without JavaScript those links simply go to /apps.
 */
export function Chooser() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const link = (e.target as Element | null)?.closest?.("a[data-choose]");
      if (!link || !ref.current?.showModal) return;
      e.preventDefault();
      // The phone menu closes behind the dialog, so focus should come back to its button, not the link.
      if (link.closest("nav[aria-label='Mobile']")) document.getElementById("menu-button")?.focus();
      ref.current.showModal();
    };
    // Capture, so the click is ours before the router's link handler sees it.
    document.addEventListener("click", open, true);
    return () => document.removeEventListener("click", open, true);
  }, []);

  return (
    <dialog
      ref={ref}
      className="chooser"
      aria-labelledby="chooser-title"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="chooser-in">
        <div className="chooser-top">
          <h2 id="chooser-title">Which question first?</h2>
          <button type="button" className="chooser-close" onClick={() => ref.current?.close()} aria-label="Close">
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="chooser-doors">
          {DOORS.map((d) => (
            <a key={d.href} href={d.href} className="chooser-door">
              <Paper name="door-lit" />
              <span className="chooser-q">{d.question}</span>
              <span className="btn-primary">{d.label}</span>
            </a>
          ))}
        </div>
        <p className="chooser-small">Free for now, with every feature. No card.</p>
      </div>
    </dialog>
  );
}
