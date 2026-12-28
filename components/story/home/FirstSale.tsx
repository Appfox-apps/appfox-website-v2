import { Paper } from "../Paper";

/** 2. The good part. Scrolling folds the paper round one bar of soap. */
export function FirstSale() {
  return (
    <section data-track="" data-sky="#ffcf73" className="t-wrap">
      <div data-pin="" className="wrap">
        <div className="wrap-art" role="img" aria-label="One bar of soap wrapped in tissue and twine, with a card that says thank you">
          <Paper name="soap" className="w-soap" />
          <Paper name="wrap-l" className="w-l" />
          <Paper name="wrap-r" className="w-r" />
          <Paper name="twine" className="w-twine" />
          <Paper name="card" className="w-card" />
        </div>
        <div className="wrap-copy">
          <h2>Somebody picked yours.</h2>
          <p className="lead">
            They had the whole internet, and they chose the soap you made. You wrapped it twice. You wrote thank you on the card.
          </p>
        </div>
      </div>
    </section>
  );
}
