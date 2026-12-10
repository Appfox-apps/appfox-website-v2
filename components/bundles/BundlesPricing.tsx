import Link from "next/link";
import { Reveal, StaggerGroup } from "@/components/ui/Reveal";
import { SectionSlug } from "@/components/site/SectionSlug";
import { Tick } from "@/components/pricing/Tick";
import { getApp } from "@/data/apps";
import {
  BUNDLES_FEATURES,
  BUNDLES_GRANDFATHER_NOTE,
  bundlesPlans,
  type BundlesPlan,
} from "@/data/bundles-pricing";

const bundlesApp = getApp("product-bundles")!;

function PlanCard({ plan }: { plan: BundlesPlan }) {
  return (
    <article className="card lift flex h-full flex-col p-6 sm:p-8">
      <p className="till text-[0.8125rem] uppercase tracking-[0.12em] text-ink-500">{plan.name}</p>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-700">{plan.forWhom}</p>

      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="font-display font-[560] text-5xl tracking-tight text-ink-900">
          {plan.monthly}
        </span>
        <span className="till text-sm text-ink-500">/month</span>
      </p>
      <p className="till mt-1 min-h-[1.25rem] text-[0.8125rem] text-ink-500">
        {plan.yearly ? `or ${plan.yearly}` : "Stays $0"}
        {plan.trial ? ` · ${plan.trial}` : ""}
      </p>

      <ul className="mt-6 flex-1 space-y-3 border-t border-paper-edge pt-6">
        {BUNDLES_FEATURES.map((feature, i) => (
          <li key={feature} className="flex items-start gap-2.5 text-[0.9375rem] text-ink-700">
            <Tick delay={250 + i * 40} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a href={bundlesApp.installUrl} className="btn-primary mt-8 w-full">
        {plan.cta}
      </a>
    </article>
  );
}

/** Three listing plans. Used on /product-bundles and /pricing/product-bundles. */
export function BundlesPlanGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
      <StaggerGroup step={120}>
        {bundlesPlans.map((plan, i) => (
          <Reveal key={plan.name} index={i} className="h-full">
            <PlanCard plan={plan} />
          </Reveal>
        ))}
      </StaggerGroup>
    </div>
  );
}

export function BundlesPlanFootnote({ detailsHref }: { detailsHref?: string }) {
  return (
    <div className="mt-10 space-y-3 text-center">
      <p className="till text-[0.8125rem] text-ink-500">
        Additional revenue means revenue generated through Appfox bundles. Paid plans include a
        10-day free trial. {BUNDLES_GRANDFATHER_NOTE}
      </p>
      {detailsHref ? (
        <p>
          <Link
            href={detailsHref}
            className="text-[0.9375rem] font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 transition-colors hover:decoration-brand-700"
          >
            See full pricing
          </Link>
        </p>
      ) : null}
    </div>
  );
}

/**
 * NO. 03 - PRICING. Three plans on the Product Bundles landing page.
 */
export function BundlesPricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <Reveal variant="none">
          <SectionSlug no="03" label="PRICING" caption="Free, Growth, and Scale" />
        </Reveal>
        <Reveal>
          <h2 className="mt-8 max-w-2xl">Free up to $1,000. Then a flat plan.</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
            Every plan includes the same features. Free covers up to $1,000 of additional revenue
            a month. Growth and Scale are there when bundle revenue grows.
          </p>
        </Reveal>

        <div className="mt-12">
          <BundlesPlanGrid />
          <BundlesPlanFootnote detailsHref="/pricing/product-bundles" />
        </div>
      </div>
    </section>
  );
}
