import { getApp } from "@/data/apps";
import { AppHero } from "../AppHero";
import { Fox } from "../Fox";
import { Paper } from "../Paper";
import { Scene } from "../Scene";
import { AskOnce } from "./AskOnce";
import { SkipABox } from "./SkipABox";

const app = getApp("subscription")!;

/** The shop door in the morning. The fox is already there. */
export function Doorstep() {
  return (
    <AppHero
      question="Same again next month?"
      text="Subscribe and save, subscription boxes and memberships for your Shopify store. A Shopify app that brings the customer back."
      action="Install Subscriptions"
      href={app.installUrl}
      sky="#d8caf8"
      className="is-doorstep"
    >
      <div className="doorstep-ground" />
      <Paper name="door-big" className="doorstep-door" eager />
      <Fox className="doorstep-fox" label="The fox on the step of the soap shop, next to a parcel" eager>
        <Paper name="parcel" className="fox-parcel" eager />
      </Fox>
    </AppHero>
  );
}

export function TheyMeantTo() {
  return (
    <Scene
      sky="#cfe3e6"
      headline="They meant to reorder."
      turn
      art={
        <div className="wears" role="img" aria-label="The same soap dish three times: a full bar, a half bar, and an empty dish">
          {(["new", "half", "gone"] as const).map((wear, i) => (
            <div key={wear} className={`dish-still is-${wear}`} data-rise="" style={{ transitionDelay: `${i * 0.22}s` }}>
              <Paper name="dish-back" className="d-back" />
              <Paper name="bar" className="d-bar" />
              <Paper name="dish-front" className="d-front" />
            </div>
          ))}
        </div>
      }
    >
      <p className="lead" data-rise="">The bar ran out in a busy week, and the supermarket was closer.</p>
    </Scene>
  );
}

export function AskOnceScene() {
  return (
    <Scene id="how-it-works" sky="#fbe3e2" headline="Ask once. Then stop asking." art={<AskOnce />}>
      <p className="lead" data-rise="">They subscribe on your product page and pick how often. After that, Shopify Checkout takes each payment.</p>
      <p className="lead" data-rise="">It works for refills, boxes, memberships and digital products. The widget takes your fonts and colors, and setup is about five minutes.</p>
    </Scene>
  );
}

export function GoingAway() {
  return (
    <Scene id="features" sky="#d8caf8" headline="Going away? Skip a box." turn art={<SkipABox />}>
      <p className="lead" data-rise="">Customers skip, pause, swap or cancel from their own account, so nobody has to email you about it.</p>
    </Scene>
  );
}

const SLIPS = [
  { head: "Card said no", text: "Lavender soap, monthly" },
  { head: "Trying it again", text: "Nobody had to ask" },
  { head: "Paid", text: "The box goes out" },
];

export function CardSaidNo() {
  return (
    <Scene
      sky="#17112f"
      dusk
      headline="The card said no. We asked again."
      art={
        <ul className="slips is-loose">
          {SLIPS.map((s, i) => (
            <li key={s.head} data-rise="" style={{ transitionDelay: `${0.2 + i * 0.4}s` }}>
              <strong>{s.head}</strong>
              {s.text}
            </li>
          ))}
        </ul>
      }
    >
      <p className="lead" data-rise="">When a payment fails, it’s tried again automatically. You don’t have to chase it.</p>
      <p className="small">Example order.</p>
    </Scene>
  );
}

export function MovingIn() {
  return (
    <Scene
      sky="#ecd3ae"
      headline="Bring your regulars with you."
      turn
      art={
        <div className="moving" role="img" aria-label="The fox looking out of a moving box, with two parcels next to it">
          <Paper name="crate-back" />
          <div className="moving-fox">
            <Paper name="fox-ear-l" />
            <Paper name="fox-ear-r" />
            <Paper name="fox-head" />
          </div>
          <Paper name="crate-front" />
          <Paper name="parcel" className="moving-parcel" />
        </div>
      }
    >
      <p className="lead" data-rise="">On another subscription app, like Recharge? Your subscribers can come along. Write to us before you switch and we’ll do the move together.</p>
    </Scene>
  );
}
