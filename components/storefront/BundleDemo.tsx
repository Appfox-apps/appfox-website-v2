"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Product } from "./StorefrontParts";
import s from "./storefront.module.css";
import p from "./product.module.css";

const items = [
  { name: "Sneakers", image: "shoe", price: 80 },
  { name: "Cap", image: "cap", price: 20 },
  { name: "Sunscreen", image: "sun", price: 30 },
] as const;
const subscribe = () => () => {};
const dollars = (value: number) => "$" + value.toFixed(2);

export function BundleDemo() {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [picks, setPicks] = useState<number[]>([0, 1]);
  const subtotal = picks.reduce((sum, id) => sum + items[id].price, 0);
  const complete = picks.length === 2;
  const discount = complete ? subtotal * .15 : 0;

  function toggle(id: number) {
    setPicks((previous) => previous.includes(id)
      ? previous.filter((pick) => pick !== id)
      : [...previous.slice(-1), id]);
  }

  return (
    <section id="demo" tabIndex={-1} className={p.builder} data-sky="#eee9ff">
      <p className={s.kicker}>Example store · No order will be placed</p>
      <h2>Pick two. Watch the <em>price change.</em></h2>
      <p>Choose any two items to save 15%. Pick a third to replace your first choice.</p>
      <div className={p.picker}>
        {items.map((item, i) => (
          <button key={item.name} disabled={!interactive} aria-pressed={picks.includes(i)}
            onClick={() => toggle(i)}>
            <Product name={item.image} />
            <span>{item.name}</span>
            <span>${item.price}</span>
            <b aria-hidden="true">{picks.includes(i) ? "✓" : "+"}</b>
          </button>
        ))}
      </div>
      <div className={p.pickStatus}>
        <span role="status">
          {complete ? `You save ${dollars(discount)} · Total ${dollars(subtotal - discount)}`
            : picks.length ? "Pick one more" : "Pick two items"}
        </span>
        {interactive && <button onClick={() => setPicks([])} disabled={!picks.length}>Start over</button>}
      </div>
      <div className={p.row}>
        <div>
          <h2>The savings follow them to <em>checkout.</em></h2>
          <p>Appfox applies the bundle discount in the cart. Your customer can see what they saved without hunting for a code.</p>
          <Link className={p.link} href="#demo">Change your picks ↑</Link>
        </div>
        <div className={`${p.paper} ${p.receipt}`}>
          <h3>Order summary</h3>
          {picks.map((i) => (
            <div key={i}><span>{items[i].name}</span><span>{dollars(items[i].price)}</span></div>
          ))}
          {!complete && <small>Choose two items to see your savings.</small>}
          <div><span>Subtotal</span><span>{dollars(subtotal)}</span></div>
          <div><span>Bundle discount</span><span>{complete && "−"}{dollars(discount)}</span></div>
          <div><span>Total</span><span>{dollars(subtotal - discount)}</span></div>
        </div>
      </div>
    </section>
  );
}
