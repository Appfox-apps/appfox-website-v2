import { SleepingFox } from "../Fox";
import { Paper } from "../Paper";

const SLIPS = [
  { at: "0.2 1", title: "Order renewed", detail: "Lavender soap" },
  { at: "0.42 1", title: "Card said no", detail: "Trying it again" },
  { at: "0.64 1", title: "August skipped", detail: "Next box in September" },
];

/** 8. Quiet. The shop works while the fox sleeps. */
export function Night() {
  return (
    <section data-track="" data-sky="0 #17112f, 0.88 #17112f, 1 #2a2050" className="t-night dusk">
      <div data-pin="" className="night">
        <div className="night-moon" aria-hidden="true" />
        <Paper name="roofs" className="night-roofs" />
        <div className="night-ground" />
        <div className="shop night-shop">
          <Paper name="shop-dark" />
          <SleepingFox className="night-fox" label="The fox asleep on the step of the dark shop" />
          <ul className="slips">
            {SLIPS.map((s) => (
              <li key={s.title} data-beat={s.at} data-fade="">
                <strong>{s.title}</strong>
                <span>{s.detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="night-copy">
          <h2>It’s 3 a.m. You just sold soap.</h2>
          <p className="lead">
            One order renewed. One card said no, so it was tried again. One customer skipped August. You slept through all of it.
          </p>
          <p className="small">Example orders.</p>
        </div>
      </div>
    </section>
  );
}
