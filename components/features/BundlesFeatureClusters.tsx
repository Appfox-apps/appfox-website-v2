import Link from "next/link";
import { getApp } from "@/data/apps";
import { TourStep } from "@/components/storefront/FeatureTour";
import { GuideLink } from "@/components/storefront/ProductPage";
import { Arrow } from "@/components/storefront/StorefrontParts";
import p from "@/components/storefront/product.module.css";
import f from "@/components/storefront/tour.module.css";
import { BundleDiscount, BundleFormats, ThemePreview } from "./TourExamples";

const sales = [
  { name: "Sneakers + cap", orders: 3, price: 85 },
  { name: "Cap + sunscreen", orders: 5, price: 42.50 },
];

function BundleReport() {
  const peak = Math.max(...sales.map(item => item.orders * item.price));
  return (
    <figure className={f.report}>
      <figcaption>Bundle revenue · Example data</figcaption>
      {sales.map(({ name, orders, price }) => (
        <div key={name}>
          <div>{name}<strong>${(orders * price).toFixed(2)}</strong></div>
          <div className={f.track}><span style={{ width: orders * price / peak * 100 + "%" }} /></div>
          <small>{orders} orders at ${price.toFixed(2)}</small>
        </div>
      ))}
    </figure>
  );
}

export function BundlesFeatureClusters() {
  return (
    <>
      <TourStep number={1} id="types" label="Bundle types"
        title={<>Sell a set or let <em>shoppers choose.</em></>}
        body="Pick the exact items in a set, offer a selection to mix and match, or add a gift with purchase."
        visual={<BundleFormats />}>
        <li>Choose products and variants across collections.</li>
        <li>Set quantity breaks so the price drops as shoppers add more.</li>
        <li>Run a limited-time offer or a buy-one-get-one promotion.</li>
      </TourStep>
      <TourStep number={2} id="widgets" label="Storefront widgets"
        title={<>Put the offer <em>beside the product.</em></>}
        body="Add an app block in Shopify’s theme editor. The bundle picks up your store’s fonts, colors and spacing."
        action={<GuideLink app={getApp("product-bundles")!} />}
        visual={<ThemePreview />}>
        <li>Place the widget on product, collection or home pages in Shopify 2.0 themes without editing code.</li>
        <li>The layout fits mobile screens. Prices update as shoppers choose products.</li>
      </TourStep>
      <TourStep number={3} id="discounts" label="Pricing rules"
        title={<>Show the savings <em>before checkout.</em></>}
        body="Change the discount on this pair. Shoppers see the new price as they choose, and the savings apply automatically in the cart."
        visual={<BundleDiscount />}>
        <li>Set a percentage, a fixed amount or tiers based on quantity.</li>
        <li>Customers see savings on the product page, in the cart and at checkout. Your Shopify settings control which discount codes can combine.</li>
        <li>Appfox checks stock for each variant as shoppers build a bundle.</li>
      </TourStep>
      <TourStep number={4} id="analytics" label="Analytics"
        title={<>Which bundle <em>earns more?</em></>}
        body="Compare sales, conversion rates and average order values. Run an A/B test to see how a different offer performs."
        action={<Link className={p.link} href="/product-bundles/compare">Compare bundle apps <Arrow /></Link>}
        visual={<BundleReport />}>
        <li>Rank bundles by revenue and compare average order values with standalone products.</li>
        <li>See where shoppers drop off, follow results over time and export the data.</li>
      </TourStep>
    </>
  );
}
