import { BuiltForShopifyBadge } from "@/components/bundles/BuiltForShopifyBadge";
import { bundlesReviews, reviewHeadline } from "@/data/reviews";
import { Paper } from "../Paper";
import { Stars } from "../Stars";

/**
 * 9. The wall by the till: one paper note for every real review. The notes
 * carry only the stars. No review text is shown until the owner says which
 * one may be quoted.
 */
export function TheWall() {
  return (
    <section data-sky="#f5f3fa" className="wall">
      <div className="wall-notes" aria-hidden="true">
        {Array.from({ length: bundlesReviews.count }, (_, i) => (
          <div key={i} data-hang="0.7" className={`wall-note wn-${i + 1}`}>
            <Paper name="note" />
            {i === 0 ? (
              <span className="wall-big">
                <b>{bundlesReviews.rating.toFixed(1)}</b>
                <Stars />
                <span>Product Bundles, on the Shopify App Store</span>
              </span>
            ) : (
              <Stars />
            )}
          </div>
        ))}
      </div>
      <div className="wall-copy">
        <h2 data-rise="">{reviewHeadline}</h2>
        <p className="lead" data-rise="">
          They’re for Product Bundles, on the Shopify App Store. It’s also Built for Shopify. Subscriptions is newer there, so judge that one by trying it.
        </p>
        <div className="wall-row">
          <a href={bundlesReviews.listingUrl} className="btn-secondary btn-big">
            Read them on the App Store
          </a>
          <BuiltForShopifyBadge />
        </div>
      </div>
    </section>
  );
}
