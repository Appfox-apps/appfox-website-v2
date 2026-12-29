import Link from "next/link";
import { getApp } from "@/data/apps";
import { TourStep } from "@/components/storefront/FeatureTour";
import { GuideLink } from "@/components/storefront/ProductPage";
import { Arrow, Product } from "@/components/storefront/StorefrontParts";
import p from "@/components/storefront/product.module.css";
import f from "@/components/storefront/tour.module.css";
import { PurchaseChoice, SkipDelivery } from "./TourExamples";

function BillingSchedule() {
  return (
    <figure className={f.billing}>
      <figcaption>Example subscription · Every 4 weeks</figcaption>
      <ol>
        {["May 8", "June 5", "July 3"].map((date, index) => (
          <li key={date}>
            <Product name="lime" />
            <strong>{date}</strong>
            <span>{index ? "Renewal" : "First order"}</span>
            <span>$18</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Connections() {
  return (
    <div className={f.connections}>
      <div>
        <h3>Storefront</h3>
        <p>PageFly and Shopify customer accounts</p>
      </div>
      <div>
        <h3>Email and loyalty</h3>
        <p>Klaviyo and LoyaltyLion</p>
      </div>
      <div>
        <h3>Store operations</h3>
        <p>Shopify Flow triggers and actions</p>
        <a href="https://subscriptions-docs.getappfox.com/sidekick">Shopify Sidekick <Arrow /></a>
        <a href="https://subscriptions-docs.getappfox.com/api/mcp">MCP server <Arrow /></a>
      </div>
    </div>
  );
}

export function SubscriptionFeatureClusters() {
  return (
    <>
      <TourStep number={1} id="widgets" label="Product widgets"
        title={<>Buy once or <em>subscribe?</em></>}
        body="Put both prices beside the product. You choose the discount and how often customers can restock."
        action={<GuideLink app={getApp("subscription")!} />}
        visual={<PurchaseChoice />}>
        <li>Match a template to your fonts and colors in the theme editor. Widgets also work on PageFly pages.</li>
        <li>Offer a percentage or a fixed discount. Set delivery options from weekly to monthly.</li>
      </TourStep>
      <TourStep number={2} id="billing" label="Recurring billing"
        title={<>Shopify handles <em>the next payment.</em></>}
        body="Customers check out once. Shopify bills them on the schedule they chose. If a payment fails, Appfox retries it and sends a reminder."
        action={<Link className={p.link} href="/pricing/subscription">See pricing <Arrow /></Link>}
        visual={<BillingSchedule />}>
        <li>Use fixed, tiered or custom prices and trial periods. Shopify manages checkout and stores the subscription contracts.</li>
        <li>Appfox takes 0% of renewals. Normal Shopify payment processing fees apply.</li>
      </TourStep>
      <TourStep number={3} id="portal" label="Customer portal"
        title={<>Skip a delivery. <em>Keep the subscription.</em></>}
        body="Your customer is away on June 5. They can skip that box in the portal and keep the next one on the calendar."
        visual={<SkipDelivery />}>
        <li>Subscribers can pause, reschedule or cancel. They can swap products, change quantities and choose a new frequency.</li>
        <li>They can also update their card or shipping address in a portal styled to match your store.</li>
      </TourStep>
      <TourStep number={4} id="models" label="Models and integrations"
        title={<>From refills to <em>memberships.</em></>}
        body="Sell a monthly box, a digital product or access to a service. Use the tools you already know."
        action={<Link className={p.link} href="/subscription/integrations">Explore integrations <Arrow /></Link>}
        visual={<Connections />}>
        <li>Offer replenishment, bundles, memberships, digital access, services or curated boxes.</li>
        <li>Ask Sidekick about subscriptions in Shopify admin. Developers can read subscription data through the MCP server with an Appfox API key.</li>
        <li>Switching from <Link href="/vs/recharge">Recharge</Link>? Our team can help. Cards saved in Shopify carry over. Customers need to add cards stored elsewhere again.</li>
        <li>Chat and email support are included.</li>
      </TourStep>
    </>
  );
}
