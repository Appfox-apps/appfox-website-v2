import type { Metadata } from "next";
import { isAppHidden } from "@/lib/visibility";

/**
 * Per-route metadata, centralized so titles/descriptions/canonicals can be
 * audited in one file. Home metadata lives in app/layout.tsx as the default.
 * /vs/[slug] metadata is built in that route's generateMetadata from
 * data/competitors.ts (metaTitle/metaDescription fields).
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** skip the "| Appfox" template (for titles that already contain Appfox) */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
    },
  };
}

export const routeMeta = {
  features: pageMetadata({
    title: "Features - Appfox Apps for Shopify",
    description: isAppHidden("order-editing")
      ? "The full feature tour for every Appfox app: recurring subscriptions with a customer portal, and product bundles with volume discounts. Start free."
      : "The full feature tour for every Appfox app: self-service order editing with in-flow upsells, and recurring subscriptions with a customer portal. Start free.",
    path: "/features",
  }),
  featuresOrderEditing: pageMetadata({
    title: "Self-Service Order Editing Features for Shopify",
    description:
      "Thank-you and order status page editing, eligibility rules, approval queues, automatic refunds, and in-flow upsells. Start free, 5-minute setup, no code.",
    path: "/features/order-editing",
  }),
  featuresSubscription: pageMetadata({
    title: "Shopify Subscription App Features",
    description:
      "Subscribe & save widgets, auto-renewal on Shopify's native checkout, a self-service customer portal, boxes and memberships, and Klaviyo integration. Start free.",
    path: "/features/subscription",
  }),
  featuresProductBundles: pageMetadata({
    title: "Product Bundles App Features for Shopify",
    description:
      "Unlimited bundles, volume discounts, BOGO offers, and mix-and-match deals. Theme-friendly Shopify 2.0 widgets, bundle analytics. Free for now, with every feature included.",
    path: "/features/product-bundles",
  }),
  pricing: pageMetadata({
    title: "Pricing - Appfox Apps for Shopify",
    description: isAppHidden("order-editing")
      ? "Pricing for every Appfox app: Subscription and Product Bundles are both free for now, with every feature included."
      : "Pricing for every Appfox app: Order Editing from $0 with paid plans from $19/mo, and Subscription and Product Bundles free for now with every feature included.",
    path: "/pricing",
  }),
  pricingOrderEditing: pageMetadata({
    title: "Order Editing Pricing - Shopify App Plans from $0",
    description:
      "Free plan with 50 edits/mo. Unlimited edits and upsells from $19/mo, no per-edit fees or revenue caps. Start your 14-day free trial - no card required.",
    path: "/pricing/order-editing",
  }),
  pricingSubscription: pageMetadata({
    title: "Subscription App Pricing - Free for Now on Shopify",
    description:
      "Appfox Subscription is free for now: every feature unlocked, no cap on active subscriptions, and 0% transaction fees. No plan to pick, no card required.",
    path: "/pricing/subscription",
  }),
  pricingProductBundles: pageMetadata({
    title: "Product Bundles Pricing - Free for Now on Shopify",
    description:
      "Appfox Product Bundles is free for now, with every feature included: unlimited bundles, volume discounts, A/B testing, and analytics. No plan to pick, no card required.",
    path: "/pricing/product-bundles",
  }),
  vs: pageMetadata({
    title: isAppHidden("order-editing")
      ? "Compare Shopify Subscription & Bundle Apps"
      : "Compare Shopify Order Editing, Subscription & Bundle Apps",
    description: isAppHidden("order-editing")
      ? "Side-by-side comparisons of Appfox and Shopify subscription and product bundle apps - pricing, features, and honest trade-offs. Start free."
      : "Side-by-side comparisons of Appfox and Shopify order editing, subscription, and product bundle apps - pricing, features, and honest trade-offs. Start free.",
    path: "/vs",
  }),
  subscriptionCompare: pageMetadata({
    title: "Appfox vs Recharge, Appstle, Seal, Loop & Skio",
    description:
      "Honest side-by-side of Appfox Subscriptions vs Recharge, Appstle, Seal, Loop, and Skio. Free for new installs, public listings, checked 10 October 2026.",
    path: "/subscription/compare",
    absoluteTitle: true,
  }),
  productBundlesCompare: pageMetadata({
    title: "Best Shopify Bundle Apps Compared (2026)",
    description:
      "Honest table of Appfox Product Bundles vs Kaching, Fast Bundle, Bundler, Simple Bundles, Shopify Bundles, Wide Bundles, and Rebolt. Public sources, checked October 2026.",
    path: "/product-bundles/compare",
    absoluteTitle: true,
  }),
  blog: pageMetadata({
    title: isAppHidden("order-editing")
      ? "Blog - Subscriptions & Product Bundles for Shopify"
      : "Blog - Order Editing & Post-Purchase Upsells for Shopify",
    description: isAppHidden("order-editing")
      ? "Guides and playbooks on Shopify subscriptions and product bundles. Practical, no fluff."
      : "Guides and playbooks on self-service order editing, cutting support tickets, and post-purchase upsells for Shopify stores. Practical, no fluff.",
    path: "/blog",
  }),
  partners: pageMetadata({
    title: "Recommended Partner Apps for Shopify",
    description:
      "Shopify apps Appfox recommends from partner studios, including Rondo Search & Filter and Rondo Appointments & Events from Pepin Studio.",
    path: "/partners",
  }),
  privacy: pageMetadata({
    title: "Privacy Policy",
    description: isAppHidden("order-editing")
      ? "How Appfox handles merchant and customer data across subscriptions, product bundles, and analytics. Read the policy or email support@getappfox.com."
      : "How Appfox handles merchant and customer data across order editing, subscriptions, approvals, and analytics. Read the policy or email support@getappfox.com.",
    path: "/privacy",
  }),
  terms: pageMetadata({
    title: "Terms of Service",
    description: isAppHidden("order-editing")
      ? "The terms that govern your use of Appfox's Shopify apps for subscriptions and product bundles - billing, trials, and acceptable use. Questions? Email support@getappfox.com."
      : "The terms that govern your use of Appfox's Shopify apps for order editing, upsells, and subscriptions - billing, trials, and acceptable use. Questions? Email support@getappfox.com.",
    path: "/terms",
  }),
} satisfies Record<string, Metadata>;
