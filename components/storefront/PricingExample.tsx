"use client";

import { useState, useSyncExternalStore } from "react";
import p from "./product.module.css";
import c from "./pricing.module.css";

const subscribe = () => () => {};
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function PricingExample({ bundles }: { bundles: boolean }) {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const [count, setCount] = useState(100);
  // Same sample orders as the two product demos.
  const unitPrice = bundles ? 85 : 18;
  const label = bundles ? "Bundles sold" : "Renewals";

  return (
    <div className={`${p.paper} ${c.receipt}`}>
      <h3>{bundles ? "Example sales" : "Example renewals"}</h3>
      <p>{bundles ? "Sneakers and cap · $85 each" : "Lime soda · $18 per delivery"}</p>
      <fieldset disabled={!interactive}>
        <legend>{label}</legend>
        {[1, 100, 1000].map((n) => (
          <label key={n}>
            <input type="radio" name="volume" value={n} checked={count === n}
              onChange={() => setCount(n)} />
            <span>{n.toLocaleString("en-US")}</span>
          </label>
        ))}
      </fieldset>
      <div role="status" aria-atomic="true">
        <div>
          {bundles ? "Bundle sales" : "Renewal sales"}
          <strong key={count}>{money.format(count * unitPrice)}</strong>
        </div>
        <div>Appfox fee <strong>$0.00</strong></div>
      </div>
    </div>
  );
}
