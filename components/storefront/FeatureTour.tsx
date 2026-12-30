import Link from "next/link";
import type { ReactNode } from "react";
import { getApp } from "@/data/apps";
import { Footer } from "@/components/site/Footer";
import { LivingPage } from "./LivingPage";
import { ProductPortrait } from "./ProductPage";
import { Arrow, Fox, Header } from "./StorefrontParts";
import s from "./storefront.module.css";
import p from "./product.module.css";
import f from "./tour.module.css";

type TourProps = {
  slug: "product-bundles" | "subscription";
  title: ReactNode;
  description: string;
  closing: ReactNode;
  invitation: string;
  children: ReactNode;
};

export function FeatureTour({ slug, title, description, closing, invitation, children }: TourProps) {
  const app = getApp(slug)!;
  const bundles = slug === "product-bundles";
  const install = <a className={s.button} href={app.installUrl}>Install free on Shopify <Arrow /></a>;
  const first = bundles ? "#types" : "#widgets";
  return (
    <div className={`${s.page} ${p.product} ${bundles ? p.bundles : p.subscription} ${f.tour}`}>
      <Link className={s.skip} href={first}>Skip to features</Link>
      <LivingPage>
        <section data-sky={bundles ? "#fff2db" : "#e9f5cf"}>
          <Header demoHref={bundles ? "#discounts" : "#portal"} />
          <div className={`${p.hero} ${f.intro}`}>
            <div data-keep="">
              <p className={s.kicker}>{app.name} · Features</p>
              <h1 className={bundles ? f.bundles : f.subscription}>{title}</h1>
              <p>{description}</p>
              <div className={s.actions}>
                {install}
                <Link className={s.button} href={first}>Take the tour <Arrow /></Link>
              </div>
              <small>{bundles ? "Free for now" : "Free for now on new installs"} · Every feature included</small>
            </div>
            <div className={f.art}>
              <ProductPortrait slug={slug} />
              <svg viewBox="0 0 500 500" aria-hidden="true" fill="none">
                <path d={bundles ? "M395 58Q371 142 223 120" : "M395 58Q289 12 194 58"} />
                <circle cx={bundles ? 223 : 194} cy={bundles ? 120 : 58} r="7" />
                <path d={bundles ? "M88 454Q54 393 207 351" : "M88 454Q33 338 140 285"} />
                <circle cx={bundles ? 207 : 140} cy={bundles ? 351 : 285} r="7" />
              </svg>
              <Link href={bundles ? first : "#billing"}>{bundles ? "Mix & match" : "Renewals"} <Arrow /></Link>
              <Link href={bundles ? "#discounts" : "#portal"}>{bundles ? "Discounts" : "Skip a delivery"} <Arrow /></Link>
            </div>
          </div>
        </section>
        <div className={f.steps}>{children}</div>
        <section className={s.close}>
          <div data-keep="">
            <h2>{closing}</h2>
            <p>{invitation}</p>
            <div className={s.actions}>
              {install}
              <Link className={s.button} href={`/pricing${app.href}`}>See pricing <Arrow /></Link>
            </div>
          </div>
          <Fox closing preload={false} />
        </section>
      </LivingPage>
      <Footer />
    </div>
  );
}

type StepProps = {
  id: string;
  number: 1 | 2 | 3 | 4;
  label: string;
  title: ReactNode;
  body: string;
  visual: ReactNode;
  action?: ReactNode;
  children: ReactNode;
};

const colors = ["#eee9ff", "#ffe6d4", "#e9f5cf", "#faf8f2"];

export function TourStep({ id, number, label, title, body, visual, action, children }: StepProps) {
  return (
    <section id={id} tabIndex={-1} className={f.step} data-sky={colors[number - 1]}>
      <div className={f.copy} data-keep="">
        <p className={s.kicker}>0{number} / 04 · {label}</p>
        <h2>{title}</h2>
        <p>{body}</p>
        <details>
          <summary>More about {label.toLowerCase()}</summary>
          <ul>{children}</ul>
        </details>
        {action}
      </div>
      <div className={f.visual}>{visual}</div>
    </section>
  );
}
