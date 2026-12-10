/**
 * Appfox Product Bundles pricing, matched to the Shopify App Store listing
 * (https://apps.shopify.com/trust-bundles).
 *
 * Every plan includes the same features. The plan changes with additional
 * revenue, which means revenue generated through Appfox bundles.
 * Order Editing prices live in lib/site.ts and are not these plans.
 */

export const BUNDLES_FEATURES = [
  "Unlimited bundles",
  "All bundle types",
  "Foxy AI assistant",
  "A/B testing",
  "Analytics dashboard",
  "Priority support",
] as const;

export type BundlesPlan = {
  name: "Free" | "Growth" | "Scale";
  /** Headline monthly price, as shown on the listing. */
  monthly: string;
  /** Yearly price line, when the listing has one. */
  yearly: string | null;
  /** Who the plan is for. */
  forWhom: string;
  trial: string | null;
  cta: string;
};

export const bundlesPlans: BundlesPlan[] = [
  {
    name: "Free",
    monthly: "$0",
    yearly: null,
    forWhom:
      "For up to $1,000 of additional revenue per month. Additional revenue is revenue generated through Appfox bundles. All features included.",
    trial: null,
    cta: "Install free on Shopify",
  },
  {
    name: "Growth",
    monthly: "$9.99",
    yearly: "$69.99/year (save 42%)",
    forWhom: "For stores with over $1,000 of additional revenue.",
    trial: "10-day free trial",
    cta: "Start 10-day trial",
  },
  {
    name: "Scale",
    monthly: "$29.99",
    yearly: "$179.99/year (save 50%)",
    forWhom:
      "For stores with over $10,000 of additional revenue. Same features as Growth.",
    trial: "10-day free trial",
    cta: "Start 10-day trial",
  },
];

/** One sentence for cards, meta, and llms.txt. */
export const BUNDLES_PRICING_LINE =
  "Free up to $1,000 of additional revenue a month, then $9.99 or $29.99";

export const BUNDLES_GRANDFATHER_NOTE =
  "Stores that installed before December 2026 keep the free plan.";
