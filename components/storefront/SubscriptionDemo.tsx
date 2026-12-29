"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Product } from "./StorefrontParts";
import s from "./storefront.module.css";
import p from "./product.module.css";

const subscribe = () => () => {};

export function SubscriptionDemo({ children }: { children: ReactNode }) {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [weeks, setWeeks] = useState(4);
  const [paused, setPaused] = useState(false);
  const next = weeks === 2 ? "May 22" : "June 5";

  return (
    <section id="demo" tabIndex={-1} className={p.schedule} data-sky="#eee9ff">
      <div className={p.row}>
        <div>
          <p className={s.kicker}>Example store · No order will be placed</p>
          <h2>Every two weeks or <em>every four?</em></h2>
          <p>You set the delivery options and the discount. Shoppers pick the schedule that fits their fridge.</p>
        </div>
        <div className={p.plan}>
          <div className={p.pack}>
            <Product name="lime" />
            <div>
              <h3>Lime soda · 12 cans</h3>
              <span>Subscribe &amp; save 10%</span>
              <strong><s>$20</s> $18 per delivery</strong>
            </div>
          </div>
          <fieldset disabled={!interactive}>
            <legend>Deliver every</legend>
            {[2, 4].map((n) => (
              <label key={n}>
                <input type="radio" name="frequency" value={n} checked={n === weeks}
                  onChange={() => setWeeks(n)} />
                <span>{n} weeks</span>
              </label>
            ))}
          </fieldset>
          <div className={p.dates} role="status">
            <div>First order<strong>May 8</strong></div>
            <span aria-hidden="true">→</span>
            <div>Next delivery<strong key={next}>{paused ? "On hold" : next}</strong></div>
          </div>
        </div>
      </div>
      {children}
      <div className={p.row}>
        <div>
          <h2>Out of town? Put deliveries <em>on hold.</em></h2>
          <p>Subscribers can pause their plan, change products or cancel from their own portal. Your team can leave the inbox alone.</p>
        </div>
        <div className={p.control} data-paused={paused}>
          <small>Example subscription · Every {weeks} weeks</small>
          <div role="status">
            {paused ? "Deliveries are paused." : "Next delivery"}
            <strong>{paused ? "On hold" : next}</strong>
          </div>
          {interactive && (
            <button className={s.button} onClick={() => setPaused(!paused)}>
              {paused ? "Resume subscription" : "Pause subscription"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
