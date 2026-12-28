import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AppDoors } from "@/components/story/AppDoors";
import { LivingRoot } from "@/components/story/LivingRoot";
import { StepAgain } from "@/components/story/StepAgain";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { publicApps } from "@/data/apps";
import { isAppPublic } from "@/lib/visibility";

export const metadata: Metadata = pageMetadata({
  title: isAppPublic("order-editing")
    ? "Shopify Apps by Appfox - Order Editing & Subscriptions"
    : "Shopify Apps by Appfox - Subscriptions & Product Bundles",
  description: isAppPublic("order-editing")
    ? "Every Appfox app for Shopify in one place: self-service order editing with post-purchase upsells, and recurring subscriptions. Both install in minutes."
    : "Every Appfox app for Shopify in one place: recurring subscriptions, and product bundles with volume discounts. Both install in minutes.",
  path: "/apps",
});

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${site.url}/apps#list`,
  itemListElement: publicApps.map((app, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: app.name,
    url: `${site.url}${app.href}`,
  })),
};

export default function AppsPage() {
  return (
    <>
      <JsonLd data={itemListJsonLd} />
      <Navbar />
      <LivingRoot className="is-short">
        <section data-sky="#d8caf8" className="doors-section is-first">
          <h1>Which question first?</h1>
          <p className="lead">
            {isAppPublic("order-editing")
              ? "Shopify apps for product bundles, subscriptions and order editing. Start with one. They work without each other."
              : "Two free Shopify apps, for product bundles and subscriptions. Start with one. They work without each other."}
          </p>
          <AppDoors apps={publicApps} moreLabel="Look inside" moreHref={(app) => app.href} />
        </section>
        <StepAgain headline="Back so soon?" text="Pick the question you want asked first." />
      </LivingRoot>
      <Footer />
    </>
  );
}
