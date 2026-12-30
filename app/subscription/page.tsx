import Link from "next/link";
import { Arrow, Product } from "@/components/storefront/StorefrontParts";
import { GuideLink, ProductPage } from "@/components/storefront/ProductPage";
import p from "@/components/storefront/product.module.css";
import s from "@/components/storefront/storefront.module.css";
import { SubscriptionDemo } from "@/components/storefront/SubscriptionDemo";
import { subscriptionFaqs } from "@/components/subscription/SubscriptionFaq";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getApp } from "@/data/apps";

const subscriptionApp = getApp("subscription")!;

export const metadata: Metadata = pageMetadata({
  title: "Shopify Subscription App - Recurring Payments, Free for Now",
  description:
    "Subscribe-and-save widgets, auto-renewal billing on Shopify Checkout, and a self-service customer portal. Free for now - formerly Trust Subscriptions.",
  path: "/subscription",
});

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${site.url}/subscription#app`,
  name: subscriptionApp.name,
  url: `${site.url}/subscription`,
  description: subscriptionApp.description,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Shopify App",
  operatingSystem: "Web",
  author: { "@id": `${site.url}/#organization` },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  // Live App Store listing, checked 10 October 2026: 5.0 from 1 review.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: 1,
    bestRating: "5",
  },
  featureList: [
    "Customizable subscription widgets and templates",
    "Auto-renewal and recurring billing on Shopify's native checkout",
    "Customer self-service portal: skip, pause, swap, cancel",
    "Subscribe & save discounts, trials, and tiered pricing",
    "Subscription boxes, memberships, replenishment, and digital products",
    "Klaviyo, PageFly, Loyalty Lion, and Shopify Flow integrations",
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.url}/subscription#faq`,
  mainEntity: subscriptionFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function SubscriptionPage() {
  return (
    <>
      <JsonLd data={softwareApplicationJsonLd} />
      <JsonLd data={faqJsonLd} />
      <ProductPage
        app={subscriptionApp}
        title={<>Sell subscriptions <br />on <em>Shopify.</em></>}
        description="Shoppers choose when to restock. They can pause or swap products. Shopify handles repeat payments."
        faqs={subscriptionFaqs}
        closing={<>What do your regulars <em>run out of?</em></>}
        invitation="Start with the product they keep coming back for. Appfox Subscription is free for now, with no cap on active subscriptions."
      >
        <SubscriptionDemo>
          <section id="how-it-works" className={p.row} data-sky="#ffe2cd">
            <div>
              <p className={s.kicker}>How it works</p>
              <h2>One checkout starts the <em>routine.</em></h2>
              <p>Choose your products and add the subscription widget to your theme. Customers pay through Shopify Checkout. Shopify bills them automatically on the schedule they chose.</p>
              <GuideLink app={subscriptionApp} />
            </div>
            <div className={s.cans} role="img" aria-label="Lime soda arrives on a regular schedule">
              <Product name="lime" /><Product name="lime" /><Product name="lime" />
            </div>
          </section>
        </SubscriptionDemo>
        <section id="features" className={p.lesson} data-sky="#e9f5cf">
          <h2>A declined card gets <em>another try.</em></h2>
          <p>Appfox tries the charge again. A reminder gives your customer a chance to update their card.</p>
          <Link className={p.link} href="/features/subscription">See all features <Arrow /></Link>
          <Link className={p.link} href="/subscription/integrations">Integrations <Arrow /></Link>
        </section>
      </ProductPage>
    </>
  );
}
