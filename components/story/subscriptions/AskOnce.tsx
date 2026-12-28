"use client";

import { useState } from "react";
import { Paper } from "../Paper";

const EVERY = [
  { id: 2, label: "2 weeks" },
  { id: 4, label: "4 weeks" },
  { id: 8, label: "8 weeks" },
];

/** The question on the product page. Say yes once and the boxes line up by themselves. */
export function AskOnce() {
  const [sub, setSub] = useState(true);
  const [every, setEvery] = useState(4);
  const boxes = sub ? [0, 1, 2, 3] : [0];
  return (
    <div className="askonce">
      <div className="askonce-card">
        <fieldset>
          <legend>Lavender soap</legend>
          <label className="askonce-pick">
            <input type="radio" name="how" checked={!sub} onChange={() => setSub(false)} />
            <span>Just this once</span>
            <strong>$9.00</strong>
          </label>
          <label className="askonce-pick">
            <input type="radio" name="how" checked={sub} onChange={() => setSub(true)} />
            <span>Subscribe and save 10%</span>
            <strong>$8.10</strong>
          </label>
        </fieldset>
        <div className="picks" role="group" aria-label="How often">
          {EVERY.map((e) => (
            <button key={e.id} type="button" disabled={!sub} aria-pressed={sub && every === e.id} onClick={() => setEvery(e.id)}>
              {e.label}
            </button>
          ))}
        </div>
      </div>
      <ol className="askonce-line" aria-live="polite">
        {boxes.map((n) => (
          <li key={`${n}-${every}`} style={{ animationDelay: `${n * 0.09}s` }}>
            <Paper name="parcel" />
            {n ? `Week ${n * every}` : "Today"}
          </li>
        ))}
      </ol>
      <p className="small">Example shop. {sub ? "You asked once. The rest books itself." : "One box, and then you hope."}</p>
    </div>
  );
}
