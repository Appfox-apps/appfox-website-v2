import { Paper } from "../Paper";

/** 3. The same soap, tiny, in a box made for ten. It slides. The lid closes. */
export function BigBox() {
  return (
    <section data-track="" data-sky="#ecd3ae" className="t-box">
      <div data-pin="" className="bigbox">
        <div className="bigbox-copy">
          <h2>One soap, in a very big box.</h2>
          <p className="lead">You make the dish as well. And the brush. They never saw either.</p>
        </div>
        <div className="bigbox-art" role="img" aria-label="A large open box, seen from above, with one small wrapped soap in it">
          <Paper name="box-flaps" className="bb-flaps" />
          <Paper name="box-floor" className="bb-floor" />
          <div className="bb-room">
            <div data-slide="" className="bb-soap">
              <Paper name="wrap-l" className="w-l" />
              <Paper name="wrap-r" className="w-r" />
              <Paper name="twine" className="w-twine" />
            </div>
          </div>
          <Paper name="lid-l" className="bb-lid bb-lid-l" />
          <Paper name="lid-r" className="bb-lid bb-lid-r" />
        </div>
      </div>
    </section>
  );
}
