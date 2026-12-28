import { ChooseButton } from "../ChooseButton";
import { Fox } from "../Fox";
import { HangingSign } from "../HangingSign";
import { Paper } from "../Paper";

/** 1. Dusk. Someone left a light on. The fox leaves with a parcel as you scroll. */
export function TheStep() {
  return (
    <section data-track="" data-sky="0 #4b3785, 0.7 #3f2d72, 1 #3f2d72" className="t-step dusk">
      <div data-pin="" className="step">
        <Paper name="roofs" className="step-roofs" eager />
        <div className="step-ground" />
        <div className="shop">
          <Paper name="spill" className="shop-spill" />
          <Paper name="shop-lit" eager />
          <Fox eager leaves="0.42 0.98" className="shop-fox" label="A fox sitting on the step of a small lit shop at dusk">
            <Paper name="parcel" className="fox-parcel" />
          </Fox>
        </div>
        <HangingSign eager className="step-sign">
          <h1 className="sign-words">Come back soon.</h1>
        </HangingSign>
        <div className="step-copy">
          <p className="lead">
            Appfox makes two free Shopify apps. Product Bundles puts more in the box. Subscriptions brings the customer back.
          </p>
          <ChooseButton />
          <p className="small">Free for now, with every feature. No card.</p>
        </div>
      </div>
    </section>
  );
}
