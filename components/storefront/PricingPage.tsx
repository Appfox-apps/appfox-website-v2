import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/components/site/Footer";
import { getApp } from "@/data/apps";
import { BUNDLES_FEATURES } from "@/data/bundles-pricing";
import { SUBSCRIPTION_FREE_FEATURES } from "@/data/subscription-pricing";
import { site } from "@/lib/site";
import { isAppPublic } from "@/lib/visibility";
import { LivingPage } from "./LivingPage";
import { ProductPortrait, ProductQuestions } from "./ProductPage";
import { PricingExample } from "./PricingExample";
import { Arrow, Fox, Header } from "./StorefrontParts";
import s from "./storefront.module.css";
import p from "./product.module.css";
import c from "./pricing.module.css";

type Props = {
  slug: "product-bundles" | "subscription";
  faqs: { q: string; a: string }[];
};

function PriceTag() {
  return (
    <div className={c.tag} aria-hidden="true">
      <svg viewBox="0 0 200 290" fill="none">
        <path d="M100 104C-38 11 122 -41 100 104" stroke="#9a673f" strokeWidth="6" />
        <path d="M100 104C-38 11 122 -41 100 104" stroke="#ffe2b9" strokeWidth="3" />
        <path d="M10 141L68 83Q100 54 132 83L190 141V264Q190 280 174 280H26Q10 280 10 264Z"
          fill="currentColor" />
        <circle cx="100" cy="104" r="14" fill="#f5c580" />
        <circle cx="100" cy="104" r="8" fill="#241625" />
        <path d="M100 104Q69 83 56 66" stroke="#916139" strokeWidth="6" strokeLinecap="round" />
        <path d="M100 104Q69 83 56 66" stroke="#ffe2b9" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span>$0</span>
    </div>
  );
}

export function PricingPage({ slug, faqs }: Props) {
  const bundles = slug === "product-bundles";
  const app = getApp(slug)!;
  const other = getApp(bundles ? "subscription" : "product-bundles")!;
  const features = bundles ? BUNDLES_FEATURES : SUBSCRIPTION_FREE_FEATURES;
  const install = <a className={s.button} href={app.installUrl}>Install free on Shopify <Arrow /></a>;
  return (
    <div className={`${s.page} ${p.product} ${bundles ? p.bundles : p.subscription} ${c.pricing}`}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${site.url}/pricing${app.href}#faq`,
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
      <Link href="#faq" className={s.skip}>Skip to questions</Link>
      <LivingPage>
        <section data-sky={bundles ? "#fff2db" : "#e9f5cf"}>
          <Header demoHref={`${app.href}#demo`} />
          <div className={`${p.hero} ${c.intro}`}>
            <div data-keep="">
              <p className={s.kicker}>Shopify app pricing · $0/month</p>
              <h1 className={bundles ? c.bundles : c.subscription}>
                {bundles ? app.shortName : app.name} <br />is <em>free for now.</em>
              </h1>
              <p>{bundles
                ? "Create as many bundles as you like. Every feature is included, and Appfox takes 0% of bundle sales."
                : "New installs include every feature and unlimited active subscriptions. Appfox takes 0% of renewals."}</p>
              <div className={s.actions}>
                {install}
                <Link className={s.button} href="#plans">What’s included <Arrow /></Link>
              </div>
              <small>{bundles ? "No trial or credit card required." : "Already on a paid plan? Your plan stays the same."}</small>
            </div>
            <div className={c.art}>
              <ProductPortrait slug={slug} />
              <PriceTag />
            </div>
          </div>
        </section>
        <section className={`${p.row} ${c.example}`} data-sky="#eee9ff">
          <div>
            <h2>{bundles
              ? <>What does your <em>100th bundle</em> cost?</>
              : <>What does Appfox take from <em>each renewal?</em></>}</h2>
            <p>{bundles
              ? "The same as your first. Appfox charges $0 per sale, with no revenue limit on the current plan."
              : "$0. Your usual Shopify payment processing fees still apply."}</p>
            <Link className={p.link} href={app.href}>Explore {app.shortName} <Arrow /></Link>
          </div>
          <PricingExample bundles={bundles} />
        </section>
        <div className={p.info} data-sky="#faf8f2">
          <section className={p.row} id="plans" tabIndex={-1}>
            <div>
              <p className={s.kicker}>$0 · {app.shortName}</p>
              <h2>{bundles
                ? <>Every bundle type <em>is included.</em></>
                : <>Every subscriber gets the <em>full portal.</em></>}</h2>
              <p>{bundles
                ? "Pair two favorites, let shoppers mix and match, or offer a better price when they buy more."
                : "Customers can skip a delivery, swap products or pause their plan. You can match the portal to your store."}</p>
              <Link className={p.link} href={`/features${app.href}`}>See all features <Arrow /></Link>
            </div>
            <ul className={c.list}>
              {features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
          <section className={p.row} id="faq" tabIndex={-1}>
            <div>
              <h2>{bundles
                ? <>What does <em>“free for now”</em> mean?</>
                : <>What if paid plans <em>return?</em></>}</h2>
              <p>{bundles
                ? "There’s one free plan today. There’s no trial countdown or paid tier to choose."
                : "If you install free today, you’ll need to approve a paid plan in Shopify before Appfox can charge you."}</p>
              <a className={p.link} href={`mailto:${site.supportEmail}`}>Contact support <Arrow /></a>
            </div>
            <ProductQuestions name={slug} faqs={faqs} />
          </section>
          <nav className={c.links} aria-label="More pricing information">
            <Link href={`${app.href}/compare`}>Compare {bundles ? "bundle" : "subscription"} apps <Arrow /></Link>
            {bundles && <Link href="/vs/kaching-bundles">Appfox vs Kaching <Arrow /></Link>}
            {isAppPublic(other.slug) && <Link href={`/pricing${other.href}`}>{other.shortName} pricing <Arrow /></Link>}
            {isAppPublic("order-editing") && <Link href="/pricing/order-editing">Order Editing pricing <Arrow /></Link>}
          </nav>
        </div>
        <section className={s.close}>
          <div data-keep="">
            <h2>{bundles
              ? <>Start with two products that <em>belong together.</em></>
              : <>Start with a product they <em>buy again.</em></>}</h2>
            <p>{bundles
              ? "Pick the pair and set your discount in Shopify."
              : "Choose a delivery schedule and let shoppers subscribe on the product page."}</p>
            <div className={s.actions}>{install}</div>
          </div>
          <Fox closing preload={false} />
        </section>
      </LivingPage>
      <Footer />
    </div>
  );
}
