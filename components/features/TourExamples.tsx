"use client";

import { useState, useSyncExternalStore } from "react";
import { Product } from "@/components/storefront/StorefrontParts";
import s from "@/components/storefront/storefront.module.css";
import p from "@/components/storefront/product.module.css";
import f from "@/components/storefront/tour.module.css";

const subscribe = () => () => {};
function useInteractive() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

function Choices({ name, label, options, selected, onSelect }: {
  name: string;
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  const ready = useInteractive();
  return (
    <fieldset className={f.choices} disabled={!ready}>
      <legend className="sr-only">{label}</legend>
      {options.map((option, index) => (
        <label key={option}>
          <input type="radio" name={name} value={option} checked={index === selected}
            onChange={() => onSelect(index)} />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function BundleFormats() {
  const [format, setFormat] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const sunscreen = format === 1 && swapped;
  return (
    <div className={f.formats}>
      <div className={f.pair}>
        <Product name="shoe" />
        <span aria-hidden="true">+</span>
        <Product name={sunscreen ? "sun" : "cap"} />
        {format === 2 && <strong>Free gift</strong>}
      </div>
      <Choices name="format" label="Example bundle type" options={["Fixed set", "Mix & match", "Free gift"]}
        selected={format} onSelect={setFormat} />
      <div className={f.caption} role="status">
        {format === 0 && "Sneakers and cap sold as a set"}
        {format === 1 && (sunscreen ? "Sneakers and sunscreen" : "Sneakers and cap")}
        {format === 2 && "Buy the sneakers, get the cap free"}
      </div>
      {format === 1 && (
        <button className={f.swap} onClick={() => setSwapped(!swapped)}>
          Swap {sunscreen ? "sunscreen for the cap" : "the cap for sunscreen"} ↔
        </button>
      )}
    </div>
  );
}

export function ThemePreview() {
  const [theme, setTheme] = useState(0);
  return (
    <div className={f.themes}>
      <div className={f.shop} data-classic={theme === 1}>
        <small>Example store</small>
        <h3>Sneakers + cap</h3>
        <div><Product name="shoe" /><Product name="cap" /></div>
        <div className={f.price}>Bundle price <strong><s>$100</s> $85</strong></div>
      </div>
      <Choices name="theme" label="Preview theme" options={["Modern", "Classic"]}
        selected={theme} onSelect={setTheme} />
    </div>
  );
}

const rates = [10, 15, 20];
export function BundleDiscount() {
  const [index, setIndex] = useState(1);
  const discount = (80 + 20) * rates[index] / 100;
  return (
    <div className={`${p.paper} ${f.cart}`}>
      <h3>Example cart</h3>
      <dl>
        <div><dt>Sneakers</dt><dd>$80</dd></div>
        <div><dt>Cap</dt><dd>$20</dd></div>
        <div><dt>Subtotal</dt><dd>$100</dd></div>
      </dl>
      <Choices name="discount" label="Bundle discount" options={rates.map(rate => rate + "%")}
        selected={index} onSelect={setIndex} />
      <dl role="status" aria-atomic="true">
        <div><dt>You save</dt><dd>${discount}</dd></div>
        <div><dt>Total</dt><dd key={discount}>${100 - discount}</dd></div>
      </dl>
    </div>
  );
}

export function PurchaseChoice() {
  const [plan, setPlan] = useState(1);
  return (
    <div className={f.purchase}>
      <div className={p.pack}>
        <Product name="lime" />
        <div>
          <small>Example store</small>
          <h3>Lime soda</h3>
          <span>12 cans</span>
        </div>
      </div>
      <Choices name="purchase" label="Purchase options" options={["Buy once · $20", "Subscribe & save 10% · $18"]}
        selected={plan} onSelect={setPlan} />
      <div className={f.due} role="status">
        {plan ? "Every 4 weeks" : "One delivery"}<strong key={plan}>{plan ? "$18" : "$20"}</strong>
      </div>
    </div>
  );
}

export function SkipDelivery() {
  const [skipped, setSkipped] = useState(false);
  const ready = useInteractive();
  return (
    <div className={f.calendar}>
      <div className={f.calendarTop}>Example subscription</div>
      <div role="status" aria-atomic="true">
        <small>Next delivery</small>
        <strong key={String(skipped)}>{skipped ? "July 3" : "June 5"}</strong>
        <span>{skipped ? "June 5 skipped · Plan active" : "Lime soda · Every 4 weeks"}</span>
      </div>
      {ready && <button className={s.button} onClick={() => setSkipped(!skipped)}>
        {skipped ? "Undo skip" : "Skip delivery"}
      </button>}
    </div>
  );
}
