import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/storefront/SitePage";
import { Arrow } from "@/components/storefront/StorefrontParts";
import { ProductPortrait } from "@/components/storefront/ProductPage";
import { SubscriptionIntegrations } from "@/components/subscription/SubscriptionIntegrations";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";
import { pageMetadata } from "@/lib/seo";
import { getApp } from "@/data/apps";

const subscriptionApp = getApp("subscription")!;

export const metadata: Metadata = pageMetadata({
  title: "Appfox Subscription Integrations - Works with Klaviyo, Flow & More",
  description:
    "Appfox Subscription integrates with Klaviyo, LoyaltyLion, Shopify Flow, PageFly, and more. Connect subscriptions to your marketing, loyalty, and automation stack.",
  path: "/subscription/integrations",
});

export default function SubscriptionIntegrationsPage() {
  return (
    <SitePage
      demoHref="/subscription#demo"
      close={{
        title: <>Connect the tools you <em>already run.</em></>,
        body: "Install Appfox Subscription free, then connect the marketing, loyalty and automation tools that fit your store.",
        primary: <a className={s.button} href={subscriptionApp.installUrl}>Install free on Shopify <Arrow /></a>,
        secondary: <Link className={s.button} href="/pricing/subscription">View pricing <Arrow /></Link>,
      }}
    >
      <section className={i.hero} data-sky="#e9f5cf">
        <div data-keep="">
          <p className={s.kicker}>{subscriptionApp.name} · Integrations</p>
          <h1>Subscriptions that plug into your <em>stack.</em></h1>
          <p>Native connections where they matter, and Shopify-compatible tools everywhere else. No subscription lives alone.</p>
          <div className={s.actions}>
            <a className={s.button} href={subscriptionApp.installUrl}>Install free on Shopify <Arrow /></a>
            <Link className={s.button} href="/subscription">See Subscription <Arrow /></Link>
          </div>
        </div>
        <ProductPortrait slug="subscription" />
      </section>
      <SubscriptionIntegrations />
    </SitePage>
  );
}
