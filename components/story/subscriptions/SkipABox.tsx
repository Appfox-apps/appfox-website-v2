"use client";

import { useState } from "react";
import { Paper } from "../Paper";

const MONTHS = ["June", "July", "August", "September"];

/** Four boxes, and the customer decides. Tap a door to skip that month. */
export function SkipABox() {
  const [away, setAway] = useState<string[]>(["August"]);
  const next = MONTHS.find((m) => !away.includes(m));
  return (
    <div className="skip">
      <ul className="skip-doors">
        {MONTHS.map((m) => {
          const off = away.includes(m);
          return (
            <li key={m}>
              <button type="button" aria-pressed={off} aria-label={`${m}. ${off ? "Skipped. Bring this box back" : "Skip this box"}`} onClick={() => setAway((a) => (off ? a.filter((x) => x !== m) : [...a, m]))}>
                <span className="skip-door">
                  <Paper name={off ? "door-dark" : "door-lit"} />
                  <Paper name="parcel" className="skip-parcel" />
                </span>
                <span className="skip-month">{m}</span>
                <span className="skip-state">{off ? "Skipped" : "Coming"}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="skip-line" aria-live="polite">
        {next ? `Next box in ${next}.` : "Nothing until October. Have a good trip."}
      </p>
      <p className="small">Example shop. Tap a door to skip that month.</p>
    </div>
  );
}
