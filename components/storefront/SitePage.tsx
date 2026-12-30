import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { LivingPage } from "./LivingPage";
import { Fox, Header } from "./StorefrontParts";
import s from "./storefront.module.css";
import p from "./product.module.css";
import i from "./inner.module.css";


type Close = {
  title: ReactNode;
  body: string;
  primary: ReactNode;
  secondary?: ReactNode;
};

export function SitePage({
  children,
  skipHref = "#content",
  skipLabel = "Skip to content",
  demoHref = "/#demo",
  variant = "hub",
  close,
}: {
  children: ReactNode;
  skipHref?: string;
  skipLabel?: string;
  demoHref?: string;
  variant?: "hub" | "reading";
  close?: Close;
}) {
  return (
    <div className={`${s.page} ${p.product} ${i.inner} ${variant === "reading" ? i.reading : i.hub}`}>
      <Link className={s.skip} href={skipHref}>{skipLabel}</Link>
      <LivingPage>
        <Header demoHref={demoHref} />
        <div id="content" tabIndex={-1}>{children}</div>
        {close ? (
          <section className={`${s.close} ${i.end}`}>
            <div data-keep="">
              <h2>{close.title}</h2>
              <p>{close.body}</p>
              <div className={s.actions}>
                {close.primary}
                {close.secondary}
              </div>
            </div>
            <Fox closing preload={false} />
          </section>
        ) : null}
      </LivingPage>
      <Footer />
    </div>
  );
}

export function Crumb({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className={i.crumb}>
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
