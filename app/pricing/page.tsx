import Link from "next/link";
import { SitePage } from "@/components/storefront/SitePage";
import { Arrow } from "@/components/storefront/StorefrontParts";
import { ProductPortrait } from "@/components/storefront/ProductPage";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";
import { routeMeta } from "@/lib/seo";
import { getApp } from "@/data/apps";
import { isAppPublic } from "@/lib/visibility";

export const metadata = routeMeta.pricing;

const subscription = getApp("subscription")!;
const bundles = getApp("product-bundles")!;

export default function PricingHubPage() {
  return (
    <SitePage
      close={{
        title: <>Start free with <em>either app.</em></>,
        body: "Subscription and Product Bundles are both free for now, with every feature included. Neither app takes a cut of your revenue.",
        primary: <Link className={s.button} href="/pricing/product-bundles">Product Bundles pricing <Arrow /></Link>,
        secondary: <Link className={s.button} href="/pricing/subscription">Subscription pricing <Arrow /></Link>,
      }}
    >
      <section className={i.hero} data-sky="#fff2db">
        <div data-keep="">
          <p className={s.kicker}>Pricing · $0/month</p>
          <h1>Both apps are <em>free for now.</em></h1>
          <p>Every feature is included. There is no plan to pick, and neither app takes a cut of your sales or renewals.</p>
          <div className={s.actions}>
            <Link className={s.button} href="/pricing/product-bundles">Product Bundles <Arrow /></Link>
            <Link className={s.button} href="/pricing/subscription">Subscription <Arrow /></Link>
          </div>
          <small>No card required to install.</small>
        </div>
        <div className={i.art}><ProductPortrait slug="product-bundles" /></div>
      </section>
      <section className={i.pair} data-sky="#faf8f2">
        {isAppPublic("product-bundles") && (
          <article className={i.card}>
            <p className={s.kicker}>{bundles.name}</p>
            <h2>Free <em>for now.</em></h2>
            <p className={i.price}>$0 <span>free for now</span></p>
            <p>Create unlimited bundles. Every offer type, A/B testing and sales reports are included.</p>
            <ul className={i.list}>
              <li>Unlimited product bundles</li>
              <li>Fixed sets, mix-and-match, BOGO and volume discounts</li>
              <li>Theme widgets and performance analytics</li>
            </ul>
            <div className={`${s.actions} ${i.actions}`}>
              <Link className={s.button} href="/pricing/product-bundles">See Product Bundles pricing <Arrow /></Link>
              <a className={s.button} href={bundles.installUrl}>Install free <Arrow /></a>
            </div>
          </article>
        )}
        {isAppPublic("subscription") && (
          <article className={i.card}>
            <p className={s.kicker}>{subscription.name}</p>
            <h2>Free <em>for now.</em></h2>
            <p className={i.price}>$0 <span>free for now</span></p>
            <p>Add as many subscribers as you like. Every feature is included, and Appfox takes 0% of renewals.</p>
            <ul className={i.list}>
              <li>Unlimited active subscriptions</li>
              <li>Portal, discounts and custom emails included</li>
              <li>0% transaction fees on renewals</li>
            </ul>
            <div className={`${s.actions} ${i.actions}`}>
              <Link className={s.button} href="/pricing/subscription">See Subscription pricing <Arrow /></Link>
              <a className={s.button} href={subscription.installUrl}>Install free <Arrow /></a>
            </div>
          </article>
        )}
      </section>
    </SitePage>
  );
}
