import { Paper } from "../Paper";

const DAYS = ["Friday", "Thursday", "Sunday", "Wednesday", "Tuesday"];

/** 4. The customer's sink. Scrolling wears the soap down, day after day, until the dish is empty. */
export function TheDish() {
  return (
    <section data-track="" data-sky="0 #cfe3e6, 0.84 #cfe3e6, 0.93 #1d1230, 1 #1d1230" className="t-dish">
      <div data-pin="" className="dish">
        <div className="dish-tiles" aria-hidden="true" />
        <div className="dish-window" aria-hidden="true">
          <div className="dish-sky" />
          <div className="dish-sun" />
          <div className="dish-moon" />
          <div className="dish-frame" />
        </div>
        <div className="dish-calendar" aria-hidden="true">
          {DAYS.map((day, i) => (
            <span key={day} data-beat={`${(i * 0.158).toFixed(3)} ${i === DAYS.length - 1 ? 1 : ((i + 1) * 0.158).toFixed(3)}`}>
              {day}
            </span>
          ))}
        </div>
        <div className="dish-shelf" aria-hidden="true" />
        <div className="dish-art" role="img" aria-label="A soap dish by a bathroom sink. The soap wears down to nothing">
          <Paper name="dish-back" className="d-back" />
          <Paper name="suds" className="d-suds" />
          <Paper name="bar" className="d-bar" />
          <Paper name="dish-front" className="d-front" />
        </div>
        <div className="dish-stills" aria-hidden="true">
          {["new", "half", "sliver"].map((wear) => (
            <div key={wear} className={`dish-still is-${wear}`}>
              <Paper name="dish-back" className="d-back" />
              <Paper name="bar" className="d-bar" />
              <Paper name="dish-front" className="d-front" />
            </div>
          ))}
        </div>
        <div className="dish-copy">
          <h2>It ran out on a Tuesday.</h2>
          <p className="lead">
            <span data-beat="0.12 1" data-fade="">They loved it. </span>
            <span data-beat="0.36 1" data-fade="">They meant to order more. </span>
            <span data-beat="0.62 1" data-fade="">Then they were in the supermarket, and the supermarket had soap.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
