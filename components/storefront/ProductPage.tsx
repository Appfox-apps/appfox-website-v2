import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { AppEntry } from "@/data/apps";
import { competitorsForApp } from "@/data/competitors";
import { docsNavItem } from "@/lib/docs-nav";
import { site } from "@/lib/site";
import { Footer } from "@/components/site/Footer";
import { BuiltForShopifyBadge } from "@/components/bundles/BuiltForShopifyBadge";
import { LivingPage } from "./LivingPage";
import { Arrow, Fox, Header } from "./StorefrontParts";
import s from "./storefront.module.css";
import p from "./product.module.css";

// Keep the shoes, cans and paws still. Each portrait uses its own padded canvas.
const portraits = {
  "product-bundles": {
    src: "bundle-fox",
    size: [1077, 1077] as const,
    alt: "The Appfox fox wears a lavender cap and rests its chin on a matching sneaker.",
    parts: [
      { does: "breathe", at: [640, 560], reach: [280, 170], pivot: [720, 800], amount: .013, every: 5 },
      { does: "tilt", at: [400, 480], reach: [250, 190], pivot: [430, 640], amount: 0, follow: .028, soft: .5 },
      { does: "twitch", at: [200, 360], reach: [85, 95], pivot: [230, 425], amount: .08, every: [3, 7] },
      { does: "twitch", at: [500, 265], reach: [80, 95], pivot: [490, 340], amount: .075, every: [5, 9] },
      { does: "nudge", at: [450, 555], reach: [52, 40], amount: 2.6 },
    ],
  },
  subscription: {
    src: "delivery-fox",
    size: [907, 907] as const,
    alt: "The Appfox fox carries a small carton of lime soda.",
    parts: [
      { does: "breathe", at: [500, 430], reach: [180, 150], pivot: [500, 700], amount: .024, every: 5.4 },
      { does: "tilt", at: [250, 220], reach: [190, 170], pivot: [255, 360], amount: 0, follow: .03 },
      { does: "twitch", at: [140, 110], reach: [75, 85], pivot: [165, 175], amount: .09, every: [4, 8] },
      { does: "twitch", at: [360, 110], reach: [75, 85], pivot: [340, 175], amount: .06, every: [5, 10] },
      { does: "sway", at: [760, 180], reach: [140, 180], pivot: [700, 340], amount: .046, every: 5.8 },
    ],
  },
};

export function GuideLink({ app }: { app: AppEntry }) {
  const item = docsNavItem(app.slug === "subscription" ? "subscriptions" : "bundles");
  return item && <a className={p.link} href={item.href}>Read the setup guide <Arrow /></a>;
}

type Props = {
  app: AppEntry;
  title: ReactNode;
  description: string;
  children: ReactNode;
  faqs: { q: string; a: string }[];
  closing: ReactNode;
  invitation: string;
};

export function ProductPortrait({ slug }: { slug: keyof typeof portraits }) {
  const portrait = portraits[slug];
  return (
    <div className={p.portrait} data-photo={JSON.stringify({
      size: [...portrait.size], wake: { always: true, near: 0, peek: false }, parts: portrait.parts,
    })}>
      <Image src={`/images/store/${portrait.src}.webp`} alt={portrait.alt}
        width={portrait.size[0]} height={portrait.size[1]} unoptimized preload />
    </div>
  );
}

export function ProductQuestions({ name, faqs }: { name: string; faqs: Props["faqs"] }) {
  return (
    <div className={p.faq}>
      {faqs.map(({ q, a }) => (
        <details key={q} name={name}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function ProductPage({ app, title, description, children, faqs, closing, invitation }: Props) {
  const slug = app.slug === "subscription" ? "subscription" : "product-bundles";
  const bundles = slug === "product-bundles";
  const install = <a className={s.button} href={app.installUrl}>Install free on Shopify <Arrow /></a>;
  return (
    <div className={`${s.page} ${p.product} ${bundles ? p.bundles : p.subscription}`}>
      <Link href="#demo" className={s.skip}>Skip to the demo</Link>
      <LivingPage>
        <section data-sky={bundles ? "#fff2db" : "#e9f5cf"}>
          <Header productPage />
          <div className={p.hero}>
            <div data-keep="">
              <p className={s.kicker}>{app.name}</p>
              <h1>{title}</h1>
              <p>{description}</p>
              <div className={s.actions}>
                {install}
                <Link className={s.button} href="#how-it-works">How it works <Arrow /></Link>
              </div>
              <small>Free for now · Every feature included</small>
            </div>
            <ProductPortrait slug={slug} />
          </div>
        </section>
        {children}
        <div className={p.info} data-sky="#faf8f2">
          <section id="pricing" className={p.row}>
            <div>
              <p className={s.kicker}>Pricing</p>
              <h2>Free <em>for now.</em></h2>
            </div>
            <div>
              <p>{bundles
                ? "Create unlimited bundles. Every offer type, A/B testing and sales reports are included."
                : "Add as many subscribers as you like. Every feature is included, and Appfox takes 0% of renewals."}</p>
              <Link className={p.link} href={`/pricing${app.href}`}>View pricing <Arrow /></Link>
              {bundles && <BuiltForShopifyBadge href={app.installUrl} />}
            </div>
          </section>
          <section id="faq" className={p.row}>
            <div>
              <h2>Before you <em>install.</em></h2>
              <a className={p.link} href={`mailto:${site.supportEmail}`}>Contact support <Arrow /></a>
            </div>
            <ProductQuestions name={slug} faqs={faqs} />
          </section>
          <section id="compare" className={p.row}>
            <h2>Compare <em>{bundles ? "bundle" : "subscription"} apps.</em></h2>
            <div>
              <Link className={p.link} href={`${app.href}/compare`}>See the full comparison <Arrow /></Link>
              <div className={p.comparisons}>
                {competitorsForApp(slug).map((c) => (
                  <Link key={c.slug} href={`/vs/${c.slug}`}>Appfox vs {c.shortName}</Link>
                ))}
              </div>
            </div>
          </section>
        </div>
        <section className={s.close}>
          <div data-keep="">
            <h2>{closing}</h2>
            <p>{invitation}</p>
            <div className={s.actions}>{install}</div>
          </div>
          <Fox closing preload={false} />
        </section>
      </LivingPage>
      <Footer />
    </div>
  );
}
