import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SitePage } from "@/components/storefront/SitePage";
import { Arrow, Fox, Product } from "@/components/storefront/StorefrontParts";
import { ProductPortrait } from "@/components/storefront/ProductPage";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";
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

const bundles = publicApps.find((app) => app.slug === "product-bundles");
const subscription = publicApps.find((app) => app.slug === "subscription");

export default function AppsPage() {
  return (
    <>
      <JsonLd data={itemListJsonLd} />
      <SitePage
        close={{
          title: <>Which app fits <em>your store?</em></>,
          body: "Start with a bundle for your next sale or a subscription for your regulars.",
          primary: bundles ? <Link className={s.button} href={bundles.href}>Product Bundles <Arrow /></Link> : null,
          secondary: subscription ? <Link className={s.button} href={subscription.href}>Subscription <Arrow /></Link> : null,
        }}
      >
        <section className={i.hero} data-sky="#eee9ff">
          <div data-keep="">
            <p className={s.kicker}>Apps</p>
            <h1>Two Shopify apps, <em>side by side.</em></h1>
            <p>Product Bundles lets shoppers choose products together. Subscription lets them decide what comes back and when. Both are free for now.</p>
            <div className={s.actions}>
              {bundles && <Link className={s.button} href={bundles.href}>Product Bundles <Arrow /></Link>}
              {subscription && <Link className={s.button} href={subscription.href}>Subscription <Arrow /></Link>}
            </div>
            <small>Both apps are free for now.</small>
          </div>
          <div className={i.fox}><Fox /></div>
        </section>
        <section className={i.pair} data-sky="#fff4df">
          {bundles && (
            <article className={i.card}>
              <p className={s.kicker}>{bundles.name}</p>
              <h2>Let shoppers build their own <em>bundle.</em></h2>
              <p>{bundles.description}</p>
              <div className={i.visual} aria-hidden="true">
                <div className={i.pairShot}><Product name="cap" /><Product name="shoe" /></div>
              </div>
              <ul className={i.list}>
                {bundles.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className={`${s.actions} ${i.actions}`}>
                <a className={s.button} href={bundles.installUrl}>Install free on Shopify <Arrow /></a>
                <Link className={s.button} href={bundles.href}>See Product Bundles <Arrow /></Link>
              </div>
            </article>
          )}
          {subscription && (
            <article className={i.card}>
              <p className={s.kicker}>{subscription.name}</p>
              <h2>Turn a favorite into a <em>subscription.</em></h2>
              <p>{subscription.description}</p>
              <div className={i.visual} aria-hidden="true">
                <div className={i.cans}><Product name="lime" /><Product name="lime" /><Product name="lime" /></div>
              </div>
              <ul className={i.list}>
                {subscription.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className={`${s.actions} ${i.actions}`}>
                <a className={s.button} href={subscription.installUrl}>Install free on Shopify <Arrow /></a>
                <Link className={s.button} href={subscription.href}>See Subscription <Arrow /></Link>
              </div>
            </article>
          )}
        </section>
        <section className={i.pair} data-sky="#faf8f2">
          {bundles && (
            <div className={i.art}>
              <ProductPortrait slug="product-bundles" />
            </div>
          )}
          {subscription && (
            <div className={i.art}>
              <ProductPortrait slug="subscription" />
            </div>
          )}
        </section>
      </SitePage>
    </>
  );
}
