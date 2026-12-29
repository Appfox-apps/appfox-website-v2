import Link from "next/link";
import { SitePage } from "@/components/storefront/SitePage";
import { Arrow, Product } from "@/components/storefront/StorefrontParts";
import { ProductPortrait } from "@/components/storefront/ProductPage";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";
import { routeMeta } from "@/lib/seo";
import { getApp } from "@/data/apps";
import { isAppPublic } from "@/lib/visibility";

export const metadata = routeMeta.features;

const subscription = getApp("subscription")!;
const bundles = getApp("product-bundles")!;

export default function FeaturesHubPage() {
  return (
    <SitePage
      close={{
        title: <>Try the offer before you <em>install.</em></>,
        body: "Open a tour, change a pick or skip a delivery, then install the app that fits.",
        primary: <Link className={s.button} href="/features/product-bundles">Tour Product Bundles <Arrow /></Link>,
        secondary: <Link className={s.button} href="/features/subscription">Tour Subscription <Arrow /></Link>,
      }}
    >
      <section className={i.hero} data-sky="#eee9ff">
        <div data-keep="">
          <p className={s.kicker}>Features</p>
          <h1>See how each app <em>works.</em></h1>
          <p>Take the Product Bundles tour with a cap and sneakers, or the Subscription tour with a repeating can.</p>
          <div className={s.actions}>
            <Link className={s.button} href="/features/product-bundles">Product Bundles <Arrow /></Link>
            <Link className={s.button} href="/features/subscription">Subscription <Arrow /></Link>
          </div>
        </div>
        <div className={i.art}><ProductPortrait slug="product-bundles" /></div>
      </section>
      <section className={i.pair} data-sky="#fff4df">
        {isAppPublic("product-bundles") && (
          <article className={i.card}>
            <p className={s.kicker}>{bundles.name}</p>
            <h2>Build and test <em>Shopify bundles.</em></h2>
            <p>Pair products, set a discount and see which offers sell. Try it with a pair of sneakers and a cap.</p>
            <div className={i.visual} aria-hidden="true">
              <div className={i.pairShot}><Product name="cap" /><Product name="shoe" /></div>
            </div>
            <div className={`${s.actions} ${i.actions}`}>
              <Link className={s.button} href="/features/product-bundles">Take the tour <Arrow /></Link>
              <a className={s.button} href={bundles.installUrl}>Install free on Shopify <Arrow /></a>
            </div>
          </article>
        )}
        {isAppPublic("subscription") && (
          <article className={i.card}>
            <p className={s.kicker}>{subscription.name}</p>
            <h2>Run subscriptions on <em>Shopify.</em></h2>
            <p>Shoppers sign up on the product page. They pay through Shopify and can change their next order.</p>
            <div className={i.visual} aria-hidden="true">
              <div className={i.cans}><Product name="lime" /><Product name="lime" /><Product name="lime" /></div>
            </div>
            <div className={`${s.actions} ${i.actions}`}>
              <Link className={s.button} href="/features/subscription">Take the tour <Arrow /></Link>
              <a className={s.button} href={subscription.installUrl}>Install free on Shopify <Arrow /></a>
            </div>
          </article>
        )}
      </section>
    </SitePage>
  );
}
