import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/storefront/SitePage";
import { Arrow, Fox } from "@/components/storefront/StorefrontParts";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";
import { competitorsForApp } from "@/data/competitors";
import { routeMeta } from "@/lib/seo";
import { isAppPublic } from "@/lib/visibility";
import { getApp } from "@/data/apps";

export const metadata: Metadata = routeMeta.vs;

const subscriptionComps = competitorsForApp("subscription");
const bundleComps = competitorsForApp("product-bundles");

export default function ComparisonHubPage() {
  const subscriptionApp = getApp("subscription");

  return (
    <SitePage
      variant="reading"
      close={{
        title: <>Compare the apps, then <em>install free.</em></>,
        body: "Subscription and Product Bundles are both free for now, with every feature included.",
        primary: <a className={s.button} href={subscriptionApp?.installUrl}>Install Subscription <Arrow /></a>,
        secondary: <Link className={s.button} href="/product-bundles">See Product Bundles <Arrow /></Link>,
      }}
    >
      <section className={i.hero} data-sky="#eee9ff">
        <div data-keep="">
          <p className={s.kicker}>Comparisons</p>
          <h1>Compare Appfox to the <em>alternatives.</em></h1>
          <p>These pages lay out pricing, features and trade-offs from public listings. Where another app is the better fit, the page says so.</p>
          <div className={s.actions}>
            <Link className={s.button} href="/product-bundles/compare">Bundle apps <Arrow /></Link>
            <Link className={s.button} href="/subscription/compare">Subscription apps <Arrow /></Link>
          </div>
        </div>
        <div className={i.fox}><Fox /></div>
      </section>

      {isAppPublic("subscription") && (
        <section id="subscription" className={i.index} data-sky="#e9f5cf">
          <p className={s.kicker}>Subscription</p>
          <h2>One table, then a page per <em>app.</em></h2>
          <ul className={i.rows}>
            <li>
              <Link href="/subscription/compare">
                <small>00</small>
                <span>
                  Appfox vs five subscription apps
                  <p>Recharge, Appstle, Seal, Loop and Skio in one table, including where they win.</p>
                </span>
                <span>Open table</span>
              </Link>
            </li>
            {subscriptionComps.map((c, index) => (
              <li key={c.slug}>
                <Link href={`/vs/${c.slug}`}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  <span>
                    Appfox vs {c.shortName}
                    <p>{c.framing}</p>
                  </span>
                  <span>Read</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {isAppPublic("product-bundles") && (
        <section id="product-bundles" className={i.index} data-sky="#fff4df">
          <p className={s.kicker}>Product Bundles</p>
          <h2>One table, then optional <em>one-to-one</em> pages.</h2>
          <ul className={i.rows}>
            <li>
              <Link href="/product-bundles/compare">
                <small>00</small>
                <span>
                  Appfox vs five bundle apps
                  <p>Kaching, Fast Bundle, Bundler, Simple Bundles and Shopify Bundles in one table, including where they win.</p>
                </span>
                <span>Open table</span>
              </Link>
            </li>
            {bundleComps.map((c, index) => (
              <li key={c.slug}>
                <Link href={`/vs/${c.slug}`}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  <span>
                    Appfox vs {c.shortName}
                    <p>{c.framing}</p>
                  </span>
                  <span>Read</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </SitePage>
  );
}
