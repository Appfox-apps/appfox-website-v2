import Link from "next/link";
import { Arrow, Product } from "@/components/storefront/StorefrontParts";
import { GuideLink, ProductPage } from "@/components/storefront/ProductPage";
import p from "@/components/storefront/product.module.css";
import s from "@/components/storefront/storefront.module.css";
import { BundleDemo } from "@/components/storefront/BundleDemo";
import { bundlesFaqs } from "@/components/bundles/BundlesFaq";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getApp } from "@/data/apps";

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
      <ProductPage
        app={bundlesApp}
        title={<>Build bundles <br />on <em>Shopify.</em></>}
        description="Offer a ready-made set, let shoppers mix and match, or give them a better price for buying more."
        faqs={bundlesFaqs}
        closing={<>What goes with your <em>bestseller?</em></>}
        invitation="Start with one pairing. Appfox Product Bundles is free for now, with unlimited bundles and every feature included."
      >
        <section id="how-it-works" className={s.feature} data-sky="#fff6e9">
          <div data-keep="">
            <p className={s.kicker}>How it works</p>
            <h2>The cap belongs beside the <em>sneakers.</em></h2>
            <p>Choose the products, set the discount and add the bundle to your product page in Shopify’s theme editor. Offer a ready-made set or let shoppers choose.</p>
            <GuideLink app={bundlesApp} />
          </div>
          <div className={s.pair} role="img" aria-label="A lavender cap matches the trim on the sneakers">
            <Product name="cap" /><span>+</span><Product name="shoe" />
          </div>
        </section>
        <BundleDemo />
        <section id="features" className={p.lesson} data-sky="#ffe2cd">
          <h2>See which bundles <em>sell.</em></h2>
          <p>Track revenue by offer. Test a different discount, reward larger quantities or give shoppers a free item when they buy another.</p>
          <Link className={p.link} href="/features/product-bundles">See all features <Arrow /></Link>
        </section>
      </ProductPage>
    </>
  );
}
