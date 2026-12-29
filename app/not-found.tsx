import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/storefront/SitePage";
import { Arrow, Fox } from "@/components/storefront/StorefrontParts";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist, or it moved without telling anyone.",
};

export default function NotFound() {
  return (
    <SitePage
      close={{
        title: <>Back to the <em>packing table.</em></>,
        body: "Pick an app, or start from the homepage.",
        primary: <Link className={s.button} href="/">Back to home <Arrow /></Link>,
        secondary: <Link className={s.button} href="/apps">See the apps <Arrow /></Link>,
      }}
    >
      <section className={i.missing} data-sky="#eee9ff">
        <div className={i.slip}>
          <div>Route lookup · HTTP/404</div>
          <div>Page not found · undeliverable</div>
        </div>
        <h1>This page is <em>missing.</em></h1>
        <p>The page you’re looking for doesn’t exist, or it moved without telling anyone.</p>
        <div className={s.actions}>
          <Link className={s.button} href="/">Back to home <Arrow /></Link>
          <Link className={s.button} href="/pricing">See pricing <Arrow /></Link>
          <Link className={s.button} href="/vs">Compare apps <Arrow /></Link>
        </div>
        <div className={i.fox}><Fox /></div>
      </section>
    </SitePage>
  );
}
