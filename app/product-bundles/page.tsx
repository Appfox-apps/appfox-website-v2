import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getApp } from "@/data/apps";
import { bundlesFaqs } from "@/components/bundles/BundlesFaq";
import { LivingRoot } from "@/components/story/LivingRoot";
import { PriceTag } from "@/components/story/PriceTag";
import { Questions } from "@/components/story/Questions";
import { ReadList } from "@/components/story/ReadList";
import { StepAgain } from "@/components/story/StepAgain";
import { Counter, GoOnFillIt, LooksLikeYou, SoapGetsLonely, SoldOut } from "@/components/story/bundles/scenes";

const bundlesApp = getApp("product-bundles")!;

export const metadata: Metadata = pageMetadata({
  title: "Shopify Product Bundles App - Boost AOV with Bundle Offers",
  description:
    "Appfox Product Bundles is Built for Shopify. Unlimited bundles, volume discounts, BOGO, and mix-and-match. Theme-friendly widgets. Free for now, with every feature included.",
  path: "/product-bundles",
});

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${site.url}/product-bundles#app`,
  name: bundlesApp.name,
  url: `${site.url}/product-bundles`,
  description:
    "Appfox Product Bundles is Built for Shopify. Unlimited bundles, volume discounts, BOGO, and mix-and-match. Theme-friendly widgets. Free for now, with every feature included.",
  award: "Built for Shopify",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Shopify App",
  operatingSystem: "Web",
  author: { "@id": `${site.url}/#organization` },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Unlimited product bundles with custom discounts",
    "Automatic bundle discounts: percentage, fixed amount, or tiered pricing",
    "Mix-and-match bundles from selected items",
    "Quantity breaks and volume discounts",
    "BOGO and Buy X Get Y offers",
    "Fixed and curated product bundles",
    "Responsive, theme-integrated widgets (Shopify 2.0 app blocks)",
    "Bundle performance and sales analytics",
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.url}/product-bundles#faq`,
  mainEntity: bundlesFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ProductBundlesPage() {
  return (
    <>
      <JsonLd data={softwareApplicationJsonLd} />
      <JsonLd data={faqJsonLd} />
      <Navbar />
      <LivingRoot>
        <Counter />
        <SoapGetsLonely />
        <GoOnFillIt />
        <LooksLikeYou />
        <SoldOut />
        <PriceTag text="Unlimited bundles, every type, A/B tests and analytics. No card. We say “for now” because it’s true.">
          <a href={bundlesApp.installUrl} className="btn-primary btn-big">
            Install Product Bundles
          </a>
        </PriceTag>
        <Questions items={bundlesFaqs}>
          <ReadList
            title="Rather compare first?"
            links={[
              { href: "/product-bundles/compare", label: "Product Bundles next to five other bundle apps" },
              { href: "/features/product-bundles", label: "Every feature, listed" },
              { href: "/blog/how-to-create-mix-and-match-bundles-on-shopify", label: "How to create mix-and-match bundles on Shopify" },
            ]}
          />
        </Questions>
        <StepAgain
          headline="Will that be everything?"
          signWas="Anything to go with that?"
          long
          text="Ask it on your product page."
          action={
            <a href={bundlesApp.installUrl} className="btn-primary btn-big">
              Install Product Bundles
            </a>
          }
        />
      </LivingRoot>
      <Footer />
    </>
  );
}
