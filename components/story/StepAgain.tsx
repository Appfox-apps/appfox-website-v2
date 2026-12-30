import { ChooseButton } from "./ChooseButton";
import { Fox } from "./Fox";
import { HangingSign } from "./HangingSign";
import { Paper } from "./Paper";

/** The end: the first scene, a month later and closer. Somebody has turned the sign round. */
export function StepAgain({ headline, text, action, small = "Free for now, with every feature. No card.", signWas = "Come back soon.", long = false, wasLong = long }: { headline: string; text: string; action?: React.ReactNode; small?: string; signWas?: string; long?: boolean; wasLong?: boolean }) {
  return (
    <section data-sky="#4b3785" className="back dusk">
      <div className="back-ground" />
      <div className="shop back-shop">
        <Paper name="spill" className="shop-spill" />
        <Paper name="shop-lit" />
        <Fox looksUp className="shop-fox" label="The same fox, back on the same step">
          <Paper name="fox-scrap" />
        </Fox>
      </div>
      <HangingSign turnedFrom={signWas} turnedLong={wasLong} className={`back-sign${long ? " sign-long" : ""}`}>
        <h2 className="sign-words">{headline}</h2>
      </HangingSign>
      <div className="back-copy">
        <p className="lead">{text}</p>
        {action ?? <ChooseButton />}
        <p className="small">{small}</p>
      </div>
    </section>
  );
}
