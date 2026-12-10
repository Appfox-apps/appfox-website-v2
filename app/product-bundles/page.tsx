import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getApp } from "@/data/apps";
import { BundlesHero } from "@/components/bundles/BundlesHero";
import { BundlesFeatures } from "@/components/bundles/BundlesFeatures";
import { BundlesHowItWorks } from "@/components/bundles/BundlesHowItWorks";
import { BundlesPricing } from "@/components/bundles/BundlesPricing";
import { BundlesFaq, bundlesFaqs } from "@/components/bundles/BundlesFaq";
import { BundlesCompare } from "@/components/bundles/BundlesCompare";

const bundlesApp = getApp("product-bundles")!;

export const metadata: Metadata = pageMetadata({
  title: "Shopify Product Bundles App - Boost AOV with Bundle Offers",
  description:
    "Appfox Product Bundles is Built for Shopify. Volume discounts, BOGO, and mix-and-match. Free up to $1,000 of additional revenue over the last 30 days. Paid plans from $9.99.",
  path: "/product-bundles",
});

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${site.url}/product-bundles#app`,
  name: bundlesApp.name,
  url: `${site.url}/product-bundles`,
  description:
    "Appfox Product Bundles is Built for Shopify. Volume discounts, BOGO, and mix-and-match. Free up to $1,000 of additional revenue over the last 30 days. Paid plans from $9.99.",
  award: "Built for Shopify",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Shopify App",
  operatingSystem: "Web",
  author: { "@id": `${site.url}/#organization` },
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "0",
    highPrice: "29.99",
    priceCurrency: "USD",
    offerCount: 3,
    offers: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
      {
        "@type": "Offer",
        name: "Growth",
        price: "9.99",
        priceCurrency: "USD",
        description: "$9.99/month or $69.99/year",
      },
      {
        "@type": "Offer",
        name: "Scale",
        price: "29.99",
        priceCurrency: "USD",
        description: "$29.99/month or $179.99/year",
      },
    ],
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
      <main className="flex-1">
        <BundlesHero />
        <BundlesFeatures />
        <BundlesHowItWorks />
        <BundlesPricing />
        <BundlesFaq />
        <BundlesCompare />
        <CtaBand
          headline="Turn one item into three, and three into five"
          body="Install Appfox Product Bundles and create your first bundle in about 5 minutes. Free covers up to $1,000 of additional revenue over the last 30 days. Growth is $9.99 and Scale is $29.99 when that revenue grows."
          primaryHref={bundlesApp.installUrl}
          secondaryLabel="Compare alternatives"
          secondaryHref="/product-bundles/compare"
          from="paper"
        />
      </main>
      <Footer />
    </>
  );
}
