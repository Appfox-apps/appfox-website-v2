import Link from "next/link";
import { Paper } from "@/components/story/Paper";
import { site } from "@/lib/site";
import { isAppPublic } from "@/lib/visibility";

/**
 * The end of every quiet page: the same shop, lamp on, fox on the step.
 * Place directly above the <Footer />.
 */
export function CtaBand({
  headline,
  body,
  primaryLabel = "Install free on Shopify",
  primaryHref = isAppPublic("order-editing") ? site.installUrl : "/apps",
  secondaryLabel,
  secondaryHref,
}: {
  headline: string;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** background of the section above; kept for existing calls, no longer drawn */
  from?: "paper" | "sunken" | "raised";
}) {
  return (
    <section className="cta-band dusk on-night">
      <div className="cta-street" aria-hidden="true">
        <Paper name="shop-lit" className="cta-shop" />
        <Paper name="fox" className="cta-fox" />
      </div>
      <div className="cta-copy">
        <h2 className="text-cream-on-night">{headline}</h2>
        <p className="text-lg leading-relaxed text-cream-on-night">{body}</p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={primaryHref} className="btn-marigold">
            {primaryLabel}
          </a>
          {secondaryLabel && secondaryHref ? (
            secondaryHref.startsWith("/") ? (
              <Link href={secondaryHref} className="btn-secondary on-night">
                {secondaryLabel}
              </Link>
            ) : (
              <a href={secondaryHref} className="btn-secondary on-night">
                {secondaryLabel}
              </a>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}
