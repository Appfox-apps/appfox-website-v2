"use client";

import { useState } from "react";
import { Paper } from "../Paper";

const THEMES = [
  { id: "plain", label: "Plain" },
  { id: "bold", label: "Bold" },
  { id: "old", label: "Old-fashioned" },
];

/** The same bundle widget in three shops. Example shop, real behavior: it takes the theme it lands in. */
export function YourTheme() {
  const [theme, setTheme] = useState("plain");
  return (
    <div className="theme">
      <div className={`theme-page is-${theme}`}>
        <p className="theme-title">Bath time set</p>
        <ul className="theme-items">
          <li><Paper name="item-soap" />Lavender soap</li>
          <li><Paper name="item-dish" />Soap dish</li>
          <li><Paper name="item-brush" />Nail brush</li>
        </ul>
        <p className="theme-row">
          <span><s>$34.00</s> <strong>$28.90</strong></span>
          <span className="theme-off">Save 15%</span>
        </p>
        <span className="theme-add" aria-hidden="true">Add the set</span>
      </div>
      <div className="picks" role="group" aria-label="Try the widget in another theme">
        {THEMES.map((t) => (
          <button key={t.id} type="button" aria-pressed={theme === t.id} onClick={() => setTheme(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <p className="small">Example shop. Same widget, three themes.</p>
    </div>
  );
}
