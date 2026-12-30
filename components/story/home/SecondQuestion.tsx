import Link from "next/link";
import { Months } from "../Months";

/** 7. The second question. Scrolling turns the months. */
export function SecondQuestion() {
  return (
    <section data-track="" data-sky="0 #d8caf8, 0.86 #d8caf8, 1 #8a78c4" className="t-months">
      <div data-pin="" className="again">
        <div className="again-copy">
          <h2>Same again next month?</h2>
          <div>
            <p className="lead">
              Subscriptions asks once. They pick how often, and Shopify Checkout takes each payment. If they’re going away, they skip a box themselves.
            </p>
            <Link href="/subscription" className="btn-secondary btn-big">
              See Subscriptions
            </Link>
          </div>
        </div>
        <Months />
        <div className="again-ground" aria-hidden="true" />
      </div>
    </section>
  );
}
