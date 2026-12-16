import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionSlug } from "@/components/site/SectionSlug";
import { Tick } from "@/components/pricing/Tick";
import { getApp } from "@/data/apps";
import { BUNDLES_FEATURES } from "@/data/bundles-pricing";

const bundlesApp = getApp("product-bundles")!;

/** The one Product Bundles plan. Used on /product-bundles and /pricing/product-bundles. */
export function BundlesFreePlanCard() {
  return (
    <article className="card lift p-7 sm:p-9">
      <p className="till text-[0.8125rem] uppercase tracking-[0.12em] text-ink-500">Free</p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-700">
        Every feature included. No plan to pick.
      </p>

      <p className="mt-4 flex items-baseline gap-1.5">
        <span className="font-display font-[560] text-5xl tracking-tight text-ink-900">$0</span>
        <span className="till text-sm text-ink-500">free for now</span>
      </p>

      <ul className="mt-6 space-y-3 border-t border-paper-edge pt-6">
        {BUNDLES_FEATURES.map((feature, i) => (
          <li key={feature} className="flex items-start gap-2.5 text-[0.9375rem] text-ink-700">
            <Tick delay={250 + i * 40} className="h-4 w-4 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a href={bundlesApp.installUrl} className="btn-primary mt-8 w-full">
        Install free on Shopify
      </a>

      <p className="till mt-4 text-center text-[0.75rem] text-ink-500">
        No credit card required · Works on all Shopify plans
      </p>
    </article>
  );
}

/**
 * NO. 03 - PRICING. Product Bundles is free for now, with every feature included.
 */
export function BundlesPricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <Reveal variant="none">
          <SectionSlug no="03" label="PRICING" caption="Free for now · every feature included" />
        </Reveal>
        <Reveal>
          <h2 className="mt-8 max-w-2xl">Free for now. Every feature included.</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
            Appfox Product Bundles is free for now. Every store gets the full app, with no plan to
            pick and no card required.
          </p>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <Reveal className="w-full max-w-md">
            <BundlesFreePlanCard />
          </Reveal>
        </div>

        <p className="mt-8 text-center">
          <Link
            href="/pricing/product-bundles"
            className="text-[0.9375rem] font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 transition-colors hover:decoration-brand-700"
          >
            See full pricing
          </Link>
        </p>
      </div>
    </section>
  );
}
