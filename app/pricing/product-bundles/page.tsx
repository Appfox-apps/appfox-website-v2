import Link from "next/link";
import { isAppPublic } from "@/lib/visibility";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionSlug } from "@/components/site/SectionSlug";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { BundlesFreePlanCard } from "@/components/bundles/BundlesPricing";
import { routeMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { getApp } from "@/data/apps";

export const metadata = routeMeta.pricingProductBundles;

const bundlesApp = getApp("product-bundles")!;

/** The four questions merchants ask about an app that is free for now. */
export const bundlesPricingFaqs: { q: string; a: string }[] = [
  {
    q: "Is the free plan actually free?",
    a: "Yes. Appfox Product Bundles is free for now, with every feature included. There is no monthly fee, no trial clock, and no card required to install.",
  },
  {
    q: "What types of bundles can I create on the free plan?",
    a: "All of them. Fixed bundles, mix-and-match, volume discounts, quantity breaks, and BOGO are all included, with no cap on how many bundles you create. You also get the full widget system, A/B testing, and the analytics dashboard.",
  },
  {
    q: "Do bundles work with discount codes?",
    a: "Bundle discounts stack with most Shopify discount codes, but behavior depends on your store's settings. You control whether bundles are eligible for additional discounts through your Shopify admin. Bundle analytics show the effective discount rate on every sale.",
  },
  {
    q: "Is there a paid plan?",
    a: "Not right now. There is one plan, it is free, and it includes every feature.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.url}/pricing/product-bundles#faq`,
  mainEntity: bundlesPricingFaqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function ProductBundlesPricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <JsonLd data={faqJsonLd} />

        {/* ── Cream hero ── */}
        <section className="paper-wash grain grain-soft relative overflow-hidden">
          <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-14 sm:px-8 sm:pt-36 sm:pb-20 lg:px-10">
            <div className="enter-fade-rise" style={{ animationDelay: "60ms" }}>
              <SectionSlug
                no="01"
                label="PRICING"
                caption="Appfox Product Bundles · free for now"
              />
            </div>

            <h1 className="enter-rise mt-10 max-w-3xl">
              Starts{" "}
              <span className="wonk relative inline-block">
                free
                {/* hand-drawn marigold underline, draws on at ~600ms */}
                <svg
                  className="absolute -bottom-[0.04em] left-0 h-[0.2em] w-full"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8.5C20 5 38 9.5 56 7 72 4.8 88 7.5 98 5.5"
                    fill="none"
                    stroke="var(--color-marigold-300)"
                    strokeWidth={5}
                    strokeLinecap="round"
                    pathLength={400}
                    className="draw-path is-visible"
                    style={{ "--draw-delay": "600ms" } as React.CSSProperties}
                  />
                </svg>
              </span>
              . Stays simple.
            </h1>

            <p
              className="enter-fade-rise mt-6 max-w-[58ch] text-xl leading-[1.55] text-ink-700"
              style={{ animationDelay: "140ms" }}
            >
              <Link
                href="/product-bundles"
                className="text-brand-700 underline decoration-brand-300 underline-offset-2 transition-colors hover:decoration-brand-700"
              >
                Appfox Product Bundles
              </Link>{" "}
              is free for now, with every feature included: unlimited bundles, all bundle types, and
              full analytics. Weighing us against{" "}
              <Link
                href="/vs/kaching-bundles"
                className="text-brand-700 underline decoration-brand-300 underline-offset-2 transition-colors hover:decoration-brand-700"
              >
                Kaching
              </Link>{" "}
              or{" "}
              <Link
                href="/product-bundles/compare"
                className="text-brand-700 underline decoration-brand-300 underline-offset-2 transition-colors hover:decoration-brand-700"
              >
                other bundle apps
              </Link>
              ? The comparisons are public.
            </p>
          </div>
        </section>

        {/* ── Free plan card - sunken band ── */}
        <section id="plans" className="bg-paper-sunken">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-10">
            <Reveal variant="none">
              <SectionSlug
                no="02"
                label="THE PLAN"
                caption="One plan. Free, with every feature included."
              />
            </Reveal>
            <h2 className="sr-only">Free plan</h2>

            <div className="mt-12 flex justify-center">
              <Reveal className="w-full max-w-xl">
                <BundlesFreePlanCard />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Four straight answers - light ── */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
            <Reveal variant="none">
              <SectionSlug no="03" label="QUESTIONS" caption="The fine print, minus the squinting" />
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {bundlesPricingFaqs.map((faq, i) => (
                <Reveal key={faq.q} delay={i * 90}>
                  <article className="card h-full p-7">
                    <h3 className="text-[1.125rem]">{faq.q}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-700">{faq.a}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── The paid siblings, one line each ── */}
        <section className="bg-paper-sunken">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="space-y-5">
              {isAppPublic("order-editing") ? (
              <div className="card-tinted flex flex-col items-start justify-between gap-5 rounded-2xl border p-7 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <p className="till text-[0.8125rem] uppercase tracking-[0.12em] text-ink-500">
                    Also from Appfox
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink-900">
                    Order Editing &amp; Upsell starts free, with paid plans from $19/mo.
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-ink-700">
                    Self-service order edits and one-click upsells - no per-edit fees, no revenue
                    caps.
                  </p>
                </div>
                <Link href="/pricing/order-editing" className="btn-secondary shrink-0">
                  Order Editing pricing
                </Link>
              </div>
              ) : null}

              <div className="card-tinted flex flex-col items-start justify-between gap-5 rounded-2xl border p-7 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <p className="till text-[0.8125rem] uppercase tracking-[0.12em] text-ink-500">
                    Also from Appfox
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink-900">
                    Subscription is free for now, with every feature included.
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-ink-700">
                    Recurring billing and a self-service portal - 0% transaction fees on all plans.
                  </p>
                </div>
                <Link href="/pricing/subscription" className="btn-secondary shrink-0">
                  Subscription pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CtaBand
          headline="Install free, start bundling"
          body="Free for now, with every feature included. Unlimited bundles, all bundle types, and full analytics. Set up your first bundle in about 5 minutes."
          primaryHref={bundlesApp.installUrl}
          secondaryLabel="See all features"
          secondaryHref="/features/product-bundles"
          from="paper"
        />
      </main>
      <Footer />
    </>
  );
}
