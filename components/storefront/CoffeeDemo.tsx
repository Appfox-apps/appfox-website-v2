"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import s from "./storefront.module.css";

const samples = [
  ["sunrise", "Sunrise"],
  ["house", "House Blend"],
  ["night", "Night Owl"],
  ["decaf", "Decaf"],
] as const;
const subscribe = () => () => {};

export function CoffeeDemo() {
  // Render useful examples until the controls are interactive, including without JS.
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [picks, setPicks] = useState<string[]>(["sunrise", "house"]);
  const [recurring, setRecurring] = useState(true);
  const [weeks, setWeeks] = useState(4);
  const [skipped, setSkipped] = useState(false);
  const next = weeks === 4 ? "June 5" : "May 22";
  const status = ["Pick three samples", "Pick two more", "Pick one more", "Your box is full. Remove a sample to change it."];

  return (
    <section id="demo" tabIndex={-1} className={s.demo} data-sky="#ffe2cd">
      <div data-keep="">
        <p className={s.kicker}>Example store · No order will be placed</p>
        <h2>Try both apps in a <em>coffee shop.</em></h2>
        <p>Pick three samples for a tasting box, or set up regular deliveries of your favorite roast.</p>
      </div>
      <div className={s.shop}>
        <div>
          <h3>Build a box</h3>
          <div className={s.samples}>
            {samples.map(([id, label], i) => {
              const inBox = interactive ? picks.includes(id) : i < 3;
              return (
                <button key={id} type="button" aria-pressed={inBox}
                  disabled={!interactive || (!inBox && picks.length === 3)}
                  onClick={() => setPicks(inBox ? picks.filter((pick) => pick !== id) : [...picks, id])}>
                  <Image src={`/images/store/${id}.webp`} alt="" width={224} height={390} unoptimized />
                  {label}
                  <span aria-hidden="true">{inBox ? "✓" : "+"}</span>
                </button>
              );
            })}
          </div>
          <div className={s.status}>
            <span role="status">{interactive ? status[picks.length] : "Three samples in your box"}</span>
            {interactive && <button onClick={() => setPicks([])} disabled={!picks.length}>Start over</button>}
          </div>
        </div>
        <div>
          <h3>Subscribe &amp; save</h3>
          <div className={s.bean}>
            <Image src="/images/store/sunrise.webp" alt="" width={224} height={390} unoptimized />
            <div>Sunrise<small>Whole beans · 12 oz</small></div>
          </div>
          <fieldset disabled={!interactive}>
            <legend className="sr-only">Purchase options for Sunrise</legend>
            <label className={s.price}>
              <input type="radio" name="purchase" checked={!recurring} onChange={() => setRecurring(false)} />
              One-time purchase <span>$18.00</span>
            </label>
            <label className={s.price}>
              <input type="radio" name="purchase" checked={recurring} onChange={() => setRecurring(true)} />
              Subscribe &amp; save 10% <span>$16.20</span>
            </label>
          </fieldset>
          {recurring ? <label className={s.interval}>Deliver every
            <select value={weeks} disabled={!interactive} onChange={(event) => {
              setWeeks(Number(event.target.value));
              setSkipped(false);
            }}>
              <option value={2}>2 weeks</option>
              <option value={4}>4 weeks</option>
            </select>
          </label> : <div className={s.interval} role="status">One delivery · $18.00</div>}
        </div>
      </div>
      <div className={s.portal}>
        <div>
          <h2>Half a bag left? <em>Skip a delivery.</em></h2>
          <p>Customers can skip, pause or swap items in their subscription portal.</p>
        </div>
        <div>
          <small>Example subscription · Every {weeks} weeks</small>
          <div role="status">
            {skipped ? "May 8 skipped. " : ""}Next delivery
            <strong>{skipped ? next : "May 8"}</strong>
          </div>
          {interactive ? (
            <button className={s.button} onClick={() => setSkipped(!skipped)}>
              {skipped ? "Undo skip" : "Skip this delivery"}
            </button>
          ) : <span>Skip May 8 to get your next bag on {next}.</span>}
        </div>
      </div>
    </section>
  );
}
