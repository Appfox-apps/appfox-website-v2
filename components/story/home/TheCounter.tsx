import { Paper } from "../Paper";

/** 5. A stop. Nothing moves here, on purpose. */
export function TheCounter() {
  return (
    <section data-sky="#1d1230" className="nobody dusk">
      <h2>
        Nobody <span>asked.</span>
      </h2>
      <div className="nobody-low">
        <p className="lead">Across a counter, you would have said something. Online, there’s nobody at the counter.</p>
        <Paper name="door-lit" alt="The same shop step, lit and empty" className="nobody-door" />
      </div>
    </section>
  );
}
