import { Arrow, Header, Fox, Product } from "./StorefrontParts";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { publicApps } from "@/data/apps";
import { CoffeeDemo } from "./CoffeeDemo";
import { LivingPage } from "./LivingPage";
import s from "./storefront.module.css";

const products = ["shoe", "lime", "cap", "sun"] as const;
const bundles = publicApps.find((app) => app.slug === "product-bundles")!;
const subscription = publicApps.find((app) => app.slug === "subscription")!;

function AppLinks() {
  return (
    <div className={s.actions}>
      {[bundles, subscription].map((app) => (
        <Link key={app.slug} href={app.href} className={s.button} aria-label={app.name}>
          {app.shortName} <Arrow />
        </Link>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className={s.hero} data-track="" data-sky="#eee9ff">
      <div className={s.stage}>
        <Header />
        <div data-keep="" className={s.intro}>
          <h1>Sell bundles.<br />Bring customers <em>back.</em></h1>
          <p>Two Shopify apps for bigger orders and repeat sales. Both free for now.</p>
          <AppLinks />
        </div>
        <div className={s.scene}>
          {products.map((name) => (
            <div className={s[name]} key={name}><Product name={name} /></div>
          ))}
          <Fox />
        </div>
        <Link className={s.scroll} href="#apps" aria-label="Scroll to the apps"><Arrow /></Link>
      </div>
    </section>
  );
}

export function Storefront() {
  return (
    <div className={s.page}>
      <Link className={s.skip} href="#demo">Skip to the demo</Link>
      <LivingPage>
        <Hero />
        <section id="apps" tabIndex={-1} data-sky="#fff4df" className={s.feature}>
          <div data-keep="">
            <p className={s.kicker}>{bundles.name}</p>
            <h2>Let shoppers build their own <em>bundle.</em></h2>
            <p>Pair a cap with your best-selling sneakers, or let shoppers mix and match. You pick the products and set the discount.</p>
            <Link href={bundles.href}>Explore Product Bundles <Arrow /></Link>
          </div>
          <div className={s.pair} role="img" aria-label="A matching cap and sneaker">
            <Product name="cap" /><span>+</span><Product name="shoe" />
          </div>
        </section>
        <section data-sky="#e9f3d6" className={`${s.feature} ${s.repeat}`}>
          <div data-keep="">
            <p className={s.kicker}>{subscription.name}</p>
            <h2>Turn a favorite into a <em>subscription.</em></h2>
            <p>Add a subscribe-and-save option to your product page. Shoppers choose how often to restock, and Shopify handles recurring payments.</p>
            <Link href={subscription.href}>Explore Subscription <Arrow /></Link>
          </div>
          <div className={s.cans} role="img" aria-label="Lime soda delivered every four weeks">
            <Product name="lime" /><Product name="lime" /><Product name="lime" />
            <span>Every 4 weeks</span>
          </div>
        </section>
        <CoffeeDemo />
        <section className={s.close}>
          <div data-keep="">
            <h2>Which app fits <em>your store?</em></h2>
            <p>Start with a bundle for your next sale or a subscription for your regulars.</p>
            <AppLinks />
            <small>Both apps are free for now.</small>
          </div>
          <Fox closing />
        </section>
      </LivingPage>
      <Footer />
    </div>
  );
}
