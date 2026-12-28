import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getApp } from "@/data/apps";
import { subscriptionFaqs } from "@/components/subscription/SubscriptionFaq";
import { LivingRoot } from "@/components/story/LivingRoot";
import { PriceTag } from "@/components/story/PriceTag";
import { Questions } from "@/components/story/Questions";
import { ReadList } from "@/components/story/ReadList";
import { StepAgain } from "@/components/story/StepAgain";
import { AskOnceScene, CardSaidNo, Doorstep, GoingAway, MovingIn, TheyMeantTo } from "@/components/story/subscriptions/scenes";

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
      <Navbar />
      <LivingRoot>
        <Doorstep />
        <TheyMeantTo />
        <AskOnceScene />
        <GoingAway />
        <CardSaidNo />
        <MovingIn />
        <PriceTag text="As many subscribers as you like, no transaction fees, every feature. No card. We say “for now” because it’s true.">
          <a href={subscriptionApp.installUrl} className="btn-primary btn-big">
            Install Subscriptions
          </a>
        </PriceTag>
        <Questions items={subscriptionFaqs}>
          <ReadList
            title="Rather compare first?"
            links={[
              { href: "/subscription/compare", label: "Subscriptions next to other subscription apps" },
              { href: "/subscription/integrations", label: "Works with Klaviyo, PageFly, Loyalty Lion and Shopify Flow" },
              { href: "/features/subscription", label: "Every feature, listed" },
            ]}
          />
        </Questions>
        <StepAgain
          headline="The usual?"
          signWas="Same again next month?"
          wasLong
          text="Ask your next customer once."
          action={
            <a href={subscriptionApp.installUrl} className="btn-primary btn-big">
              Install Subscriptions
            </a>
          }
        />
      </LivingRoot>
      <Footer />
    </>
  );
}
