import { getApp } from "@/data/apps";
import { AppHero } from "../AppHero";
import { FillTheBox } from "../FillTheBox";
import { Fox } from "../Fox";
import { Paper } from "../Paper";
import { Scene } from "../Scene";
import { YourTheme } from "./YourTheme";

const app = getApp("product-bundles")!;

/** The counter, from the shopkeeper's side. Somebody has brought one soap. */
export function Counter() {
  return (
    <AppHero
      question="Anything to go with that?"
      text="Product bundles, volume discounts and BOGO offers for your Shopify store. A Shopify app that asks the question on your product page."
      action="Install Product Bundles"
      href={app.installUrl}
      sky="#ffcf73"
      className="is-counter"
    >
      <div className="counter-shelf" aria-hidden="true">
        <Paper name="item-candle" /><Paper name="item-towel" /><Paper name="item-salts" /><Paper name="item-brush" />
      </div>
      <Fox className="counter-fox" label="The fox at the counter of the soap shop, with one bar of soap in front of it" eager />
      <div className="counter-top" />
      <Paper name="item-soap" className="counter-soap" eager />
      <Paper name="item-dish" className="counter-dish" />
    </AppHero>
  );
}

export function SoapGetsLonely() {
  return (
    <Scene
      sky="#cfe3e6"
      headline="Soap gets lonely."
      turn
      art={
        <div className="shelf" role="img" aria-label="A bar of soap on a shelf. A dish, a brush and a candle move in next to it">
          <Paper name="item-soap" />
          {(["item-dish", "item-brush", "item-candle"] as const).map((n, i) => (
            <div key={n} data-rise="" style={{ transitionDelay: `${0.35 + i * 0.18}s` }}>
              <Paper name={n} />
            </div>
          ))}
        </div>
      }
    >
      <p className="lead" data-rise="">They came for the soap. You also make the dish, the brush and the candle, and nobody brought it up.</p>
    </Scene>
  );
}

export function GoOnFillIt() {
  return (
    <Scene id="features" sky="#fbe3e2" headline="Go on, fill the box." art={<FillTheBox />}>
      <p className="lead" data-rise="">This is a volume discount. The price drops as the box fills, and it lands at checkout with no code to copy.</p>
      <p className="lead" data-rise="">You can also sell a fixed set, let them pick any three, or run buy one get one. Make as many as you like.</p>
    </Scene>
  );
}

export function LooksLikeYou() {
  return (
    <Scene id="how-it-works" sky="#d8caf8" headline="It looks like you made it." turn art={<YourTheme />}>
      <p className="lead" data-rise="">The widget takes your theme’s fonts, colors and spacing. You don’t touch code.</p>
      <ol className="steps" data-rise="">
        <li>Pick the products and the discount.</li>
        <li>Drop the block on the page.</li>
        <li>Open the shop. It takes about five minutes.</li>
      </ol>
    </Scene>
  );
}

export function SoldOut() {
  return (
    <Scene
      sky="#ecd3ae"
      headline="When the dish sells out, so does the set."
      art={
        <div className="shelf is-short" role="img" aria-label="A set of soap, dish and brush on a shelf. The dish is gone, with a card in its place that says sold out">
          <Paper name="item-soap" />
          <div className="gap">
            <Paper name="item-dish" />
            <span>Sold out</span>
          </div>
          <Paper name="item-brush" />
        </div>
      }
    >
      <p className="lead" data-rise="">Stock follows Shopify in real time. A fixed set waits until the dish is back. In a pick-any-three, the dish isn’t offered.</p>
    </Scene>
  );
}
