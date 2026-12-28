import Link from "next/link";
import { FillTheBox } from "../FillTheBox";

/** 6. The first question, and the thing you can touch. */
export function FirstQuestion() {
  return (
    <section id="apps" data-sky="#fbe3e2" className="ask">
      <div className="ask-copy">
        <h2 data-rise="">Anything to go with that?</h2>
        <p className="lead" data-rise="">
          Product Bundles asks on your product page. Offer the set, any three, or buy one get one. The discount lands by itself, with no code to copy.
        </p>
        <p data-rise="">
          <Link href="/product-bundles" className="btn-secondary btn-big">
            See Product Bundles
          </Link>
        </p>
      </div>
      <FillTheBox />
    </section>
  );
}
