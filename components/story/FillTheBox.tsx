"use client";

import { useState } from "react";
import { Paper, type PaperName } from "./Paper";

const SHELF: { id: string; name: string; price: number; art: PaperName }[] = [
  { id: "soap", name: "Lavender soap", price: 9, art: "item-soap" },
  { id: "dish", name: "Soap dish", price: 14, art: "item-dish" },
  { id: "brush", name: "Nail brush", price: 11, art: "item-brush" },
  { id: "candle", name: "Candle", price: 18, art: "item-candle" },
  { id: "towel", name: "Hand towels", price: 16, art: "item-towel" },
  { id: "salts", name: "Bath salts", price: 12, art: "item-salts" },
];

const TIERS = [
  { at: 2, off: 10 },
  { at: 3, off: 15 },
  { at: 6, off: 20 },
];

const money = (n: number) => `$${n.toFixed(2)}`;

/**
 * The thing you can touch. An example shop with a volume discount: put things
 * in the box and the price drops by itself, the way Product Bundles does it.
 */
export function FillTheBox() {
  const [box, setBox] = useState<string[]>([]);
  const full = box.length === SHELF.length;
  const tier = [...TIERS].reverse().find((t) => box.length >= t.at);
  const next = TIERS.find((t) => box.length < t.at);
  const sum = SHELF.filter((i) => box.includes(i.id)).reduce((n, i) => n + i.price, 0);
  const pays = sum * (1 - (tier?.off ?? 0) / 100);
  const toggle = (id: string) => setBox((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]));
  const more = next ? next.at - box.length : 0;

  const line = !box.length
    ? "Nothing in here yet. Tap the soap."
    : full
      ? "That’s a proper order."
      : `Add ${more} more and take ${next!.off}% off.`;

  return (
    <div className={`fill${full ? " is-full" : ""}`} data-count={box.length}>
      <div className="fill-box">
        <div className="fill-peek" aria-hidden="true">
          <Paper name="fox-ear-l" />
          <Paper name="fox-ear-r" />
          <Paper name="fox-head" />
        </div>
        <Paper name="crate-back" className="fill-back" />
        <div className="fill-in" aria-hidden="true">
          {SHELF.map((i) => (
            <span key={i.id} className={`fill-item fill-${i.id}${box.includes(i.id) ? " is-in" : ""}`}>
              <Paper name={i.art} />
            </span>
          ))}
        </div>
        <Paper name="crate-front" className="fill-front" />
        <Paper name="crate-lid" className="fill-lid" />
      </div>

      <div className="fill-till">
        <p className="fill-line" aria-live="polite">
          {line}
        </p>
        <p className="fill-price">
          <span className="fill-off" data-on={tier ? "" : undefined}>
            {tier ? `${tier.off}% off` : ""}
          </span>
          <s aria-label={tier ? `Before the discount, ${money(sum)}` : undefined}>{tier ? money(sum) : ""}</s>
          <strong>{money(pays)}</strong>
        </p>
      </div>

      <ul className="fill-shelf">
        {SHELF.map((i) => {
          const inBox = box.includes(i.id);
          return (
            <li key={i.id}>
              <button type="button" aria-pressed={inBox} aria-label={`${i.name}, ${money(i.price)}. ${inBox ? "Take out of the box" : "Put in the box"}`} onClick={() => toggle(i.id)}>
                <span className="fill-art">
                  <Paper name={i.art} />
                </span>
                <span className="fill-name">{i.name}</span>
                <span className="fill-tag">{inBox ? "In the box" : money(i.price)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="small fill-note">
        Example shop. Go on, fill the box.
        {full ? (
          <button type="button" className="fill-again" onClick={() => setBox([])}>
            Empty it
          </button>
        ) : null}
      </p>
    </div>
  );
}
