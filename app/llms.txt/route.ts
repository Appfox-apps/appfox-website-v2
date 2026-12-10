import { site } from "@/lib/site";
import { competitors } from "@/data/competitors";
import { posts } from "@/data/posts";
import { publicApps } from "@/data/apps";
import { SUBSCRIPTION_FREE_FEATURES } from "@/data/subscription-pricing";
import { BUNDLES_FEATURES, BUNDLES_PAUSE_RULE, bundlesPlans } from "@/data/bundles-pricing";
import { isAppHidden, isAppPublic } from "@/lib/visibility";

/**
 * /llms.txt - a plain-text product summary for LLM crawlers and AI
 * assistants. Every fact is sourced from lib/site.ts, data/competitors.ts,
 * data/posts.ts, or data/subscription-pricing.ts; only the four allowed
 * metric claims appear.
 */
export const dynamic = "force-static";

function bundlesPricingBlock(): string {
  const lines = bundlesPlans.map((plan) => {
    const yearly = plan.yearly ? `, or ${plan.yearly}` : "";
    const trial = plan.trial ? ` ${plan.trial}.` : "";
    return `- ${plan.name}: ${plan.monthly}/month${yearly}. ${plan.forWhom}${trial}`;
  });
  return `Appfox Product Bundles has three plans. Every plan includes the same features. You move up when additional revenue from Appfox bundles, measured over the last 30 days, crosses that plan's line.

${lines.join("\n")}

Included on every plan:
${BUNDLES_FEATURES.map((feature) => `- ${feature}`).join("\n")}

${BUNDLES_PAUSE_RULE}

Stores that installed before December 2026 keep the free plan.`;
}

function hiddenLlms(): string {
  const appNames = publicApps.map((app) => app.name).join(" and ");
  const pages = [
    {
      title: "Home",
      path: "/",
      description: `Brand overview - Appfox apps for Shopify (${appNames}), what each does, and why merchants run them together.`,
    },
    {
      title: "Apps",
      path: "/apps",
      description: `Appfox apps for Shopify in one place - ${publicApps.map((app) => app.shortName).join(" and ")}.`,
    },
    {
      title: "Appfox Subscription",
      path: "/subscription",
      description:
        "Shopify subscription app, free for now - subscribe-and-save widgets, auto-renewal billing on native checkout, and a self-service customer portal.",
    },
    {
      title: "Appfox Product Bundles",
      path: "/product-bundles",
      description:
        "Shopify product bundles app - unlimited bundles, volume discounts, quantity breaks, BOGO offers, and mix-and-match deals with theme-friendly widgets.",
    },
    {
      title: "Features",
      path: "/features",
      description: "Feature hub - each app's full tour on its own page.",
    },
    {
      title: "Subscription features",
      path: "/features/subscription",
      description:
        "Full feature tour: subscribe & save widgets, recurring billing on Shopify Checkout, a self-service customer portal, subscription models, integrations, Shopify Sidekick, and MCP for developers.",
    },
    {
      title: "Product Bundles features",
      path: "/features/product-bundles",
      description:
        "Full feature tour: unlimited bundles, volume discounts, quantity breaks, BOGO offers, mix-and-match, theme-integrated Shopify 2.0 widgets, and bundle analytics.",
    },
    {
      title: "Pricing",
      path: "/pricing",
      description: "Pricing hub - each app's plans on its own page.",
    },
    {
      title: "Subscription pricing",
      path: "/pricing/subscription",
      description: "Free for now - every feature unlocked, no cap on active subscriptions, 0% transaction fees on renewals.",
    },
    {
      title: "Product Bundles pricing",
      path: "/pricing/product-bundles",
      description:
        "Free ($0) up to $1,000 of additional revenue over the last 30 days, with every feature included. Growth is $9.99/month or $69.99/year. Scale is $29.99/month or $179.99/year. 10-day trial on paid plans.",
    },
    {
      title: "Subscriptions comparison table",
      path: "/subscription/compare",
      description:
        "Multi-competitor table: Appfox Subscriptions vs Recharge, Appstle, Seal, Loop, and Skio. Public docs, checked 10 October 2026.",
    },
    {
      title: "Best Shopify bundle apps compared",
      path: "/product-bundles/compare",
      description:
        "Hub table of Appfox Product Bundles vs Kaching, Fast Bundle, Bundler, Simple Bundles, and Shopify Bundles, plus one-to-one alternative pages for Wide Bundles and Rebolt. Public sources, checked October 2026.",
    },
    {
      title: "Comparison hub",
      path: "/vs",
      description: `Side-by-side comparisons of ${site.name} and other Shopify subscription and product bundle apps.`,
    },
    {
      title: "Blog",
      path: "/blog",
      description: `${posts.length} guides and playbooks on subscriptions and product bundles for Shopify merchants.`,
    },
  ];

  const visibleCompetitors = competitors.filter((competitor) => isAppPublic(competitor.app));

  return `# ${site.name}

> Shopify apps for subscriptions and product bundles.

${site.name} makes ${publicApps.length} Shopify apps: Appfox Subscription (recurring subscriptions on Shopify's native checkout with a free plan, formerly Trust Subscriptions), and Appfox Product Bundles (product bundles, volume discounts, and BOGO offers).

## Appfox Subscription

Appfox Subscription (formerly Trust Subscriptions) is a Shopify subscription app. Merchants add subscribe-and-save widgets to product pages, and customers pay through Shopify's native checkout with auto-renewal on the schedule they picked. A self-service customer portal handles skips, pauses, swaps, payment updates, and cancellations. Supports replenishment, subscription boxes, memberships, digital products, and bundles, with discounts, trials, and tiered pricing. Integrates with Klaviyo, PageFly, Loyalty Lion, and Shopify Flow. Shopify Sidekick (admin AI assistant) integration lets merchants ask natural-language questions about subscriptions and jump to the right page. For developers: hosted MCP (Model Context Protocol) server connects Cursor, Claude Desktop, and VS Code to read subscription data with Appfox API keys. Rated 5.0/5 from 1 review on the Shopify App Store.

### Subscription pricing

Appfox Subscription is free for now. Every new install gets every feature at $0, with no plan to pick and no cap on active subscriptions:

${SUBSCRIPTION_FREE_FEATURES.map((f) => `- ${f}`).join("\n")}

## Appfox Product Bundles pricing

${bundlesPricingBlock()}

## Pages

${pages.map((p) => `- [${p.title}](${site.url}${p.path}): ${p.description}`).join("\n")}

## Comparisons

${visibleCompetitors
  .map((c) => `- [${site.name} vs ${c.shortName}](${site.url}/vs/${c.slug}): ${c.metaDescription}`)
  .join("\n")}

## Blog

${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.metaDescription}`).join("\n")}

## Contact

- Support: ${site.supportEmail}
`;
}

export function GET(): Response {
  if (isAppHidden("order-editing")) {
    return new Response(hiddenLlms(), {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const { free, growth, pro } = site.pricing;

  const pages = [
    {
      title: "Home",
      path: "/",
      description:
        "Brand overview - all three Appfox apps for Shopify, what each does, and why merchants run them together.",
    },
    {
      title: "Apps",
      path: "/apps",
      description: "All Appfox apps for Shopify in one place - Order Editing, Subscription, and Product Bundles.",
    },
    {
      title: "Appfox Order Editing & Upsell",
      path: "/order-editing",
      description:
        "Product overview - self-service editing on the thank-you and order status pages, eligibility rules, approval queue, and in-flow upsells.",
    },
    {
      title: "Appfox Subscription",
      path: "/subscription",
      description:
        "Shopify subscription app, free for now - subscribe-and-save widgets, auto-renewal billing on native checkout, and a self-service customer portal.",
    },
    {
      title: "Appfox Product Bundles",
      path: "/product-bundles",
      description:
        "Shopify product bundles app - unlimited bundles, volume discounts, quantity breaks, BOGO offers, and mix-and-match deals with theme-friendly widgets.",
    },
    {
      title: "Features",
      path: "/features",
      description: "Feature hub for all three apps - each app's full tour on its own page.",
    },
    {
      title: "Order Editing features",
      path: "/features/order-editing",
      description:
        "Full feature tour: thank-you and order status page editing, eligibility windows, approval queues, automatic payments and refunds, and post-purchase upsells.",
    },
    {
      title: "Subscription features",
      path: "/features/subscription",
      description:
        "Full feature tour: subscribe & save widgets, recurring billing on Shopify Checkout, a self-service customer portal, subscription models, integrations, Shopify Sidekick, and MCP for developers.",
    },
    {
      title: "Product Bundles features",
      path: "/features/product-bundles",
      description:
        "Full feature tour: unlimited bundles, volume discounts, quantity breaks, BOGO offers, mix-and-match, theme-integrated Shopify 2.0 widgets, and bundle analytics.",
    },
    {
      title: "Pricing",
      path: "/pricing",
      description: "Pricing hub for all three apps - each app's plans on its own page.",
    },
    {
      title: "Order Editing pricing",
      path: "/pricing/order-editing",
      description: `Plans from $${free.price} to $${pro.price}/mo - no per-edit fees or revenue caps on paid plans.`,
    },
    {
      title: "Subscription pricing",
      path: "/pricing/subscription",
      description: "Free for now - every feature unlocked, no cap on active subscriptions, 0% transaction fees on renewals.",
    },
    {
      title: "Product Bundles pricing",
      path: "/pricing/product-bundles",
      description:
        "Free ($0) up to $1,000 of additional revenue over the last 30 days, with every feature included. Growth is $9.99/month or $69.99/year. Scale is $29.99/month or $179.99/year. 10-day trial on paid plans.",
    },
    {
      title: "Subscriptions comparison table",
      path: "/subscription/compare",
      description:
        "Multi-competitor table: Appfox Subscriptions vs Recharge, Appstle, Seal, Loop, and Skio. Public docs, checked 10 October 2026.",
    },
    {
      title: "Best Shopify bundle apps compared",
      path: "/product-bundles/compare",
      description:
        "Hub table of Appfox Product Bundles vs Kaching, Fast Bundle, Bundler, Simple Bundles, and Shopify Bundles, plus one-to-one alternative pages for Wide Bundles and Rebolt. Public sources, checked October 2026.",
    },
    {
      title: "Comparison hub",
      path: "/vs",
      description: `Side-by-side comparisons of ${site.name} and ${competitors.length} other Shopify order editing, upsell, subscription, and product bundle apps.`,
    },
    {
      title: "Blog",
      path: "/blog",
      description: `${posts.length} guides and playbooks on post-purchase order editing, upsells, and subscriptions for Shopify merchants.`,
    },
  ];

  const body = `# ${site.name}

> Shopify apps for the whole order journey - self-service order editing, post-purchase upsells, product bundles, and subscriptions.

${site.name} makes three Shopify apps: ${site.appName} (self-service order editing with in-flow upsells), Appfox Subscription (recurring subscriptions on Shopify's native checkout with a free plan, formerly Trust Subscriptions), and Appfox Product Bundles (product bundles, volume discounts, and BOGO offers).

${site.appName} is a Shopify app that lets customers edit their own orders right on the store's thank-you page and order status page, with post-purchase upsells in the same flow. Customers fix a shipping address, swap a variant, change quantities, add or remove items, or cancel - all within rules the merchant sets (edit windows, fulfillment cutoffs, per-action eligibility). Sensitive changes route through a merchant approval queue; everything else applies automatically. Edits happen in place through Shopify's native Order Editing API rather than cancel-and-reorder, and the edit flow doubles as an upsell surface with one-click product offers.

## Key facts

- ~80% of common edits self-served - address fixes, size swaps, quantity changes, and cancellations resolve without a support ticket.
- 5-minute setup - no theme code changes required, works on every Shopify plan.
- 1.5–2.9% Shopify Payments fees lost per cancel-and-reorder edit - the hidden cost of apps that "edit" by canceling and recreating orders. ${site.name} edits in place, so payment fees are preserved.

## Pricing

| Plan | Price | What's included |
| --- | --- | --- |
| ${free.name} | $${free.price}/mo | Up to 50 self-service edits per month |
| ${growth.name} | $${growth.price}/mo | Unlimited edits and upsells - most popular plan |
| ${pro.name} | $${pro.price}/mo | Everything in Growth, plus API access and white-label branding |

No per-edit fees or revenue caps on paid plans.

## Appfox Subscription

Appfox Subscription (formerly Trust Subscriptions) is a Shopify subscription app. Merchants add subscribe-and-save widgets to product pages, and customers pay through Shopify's native checkout with auto-renewal on the schedule they picked. A self-service customer portal handles skips, pauses, swaps, payment updates, and cancellations. Supports replenishment, subscription boxes, memberships, digital products, and bundles, with discounts, trials, and tiered pricing. Integrates with Klaviyo, PageFly, Loyalty Lion, and Shopify Flow. Shopify Sidekick (admin AI assistant) integration lets merchants ask natural-language questions about subscriptions and jump to the right page. For developers: hosted MCP (Model Context Protocol) server connects Cursor, Claude Desktop, and VS Code to read subscription data with Appfox API keys. Rated 5.0/5 from 1 review on the Shopify App Store.

### Subscription pricing

Appfox Subscription is free for now. Every new install gets every feature at $0, with no plan to pick and no cap on active subscriptions:

${SUBSCRIPTION_FREE_FEATURES.map((f) => `- ${f}`).join("\n")}

## Appfox Product Bundles pricing

${bundlesPricingBlock()}

## Pages

${pages.map((p) => `- [${p.title}](${site.url}${p.path}): ${p.description}`).join("\n")}

## Comparisons

${competitors
  .map((c) => `- [${site.name} vs ${c.shortName}](${site.url}/vs/${c.slug}): ${c.metaDescription}`)
  .join("\n")}

## Blog

${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.metaDescription}`).join("\n")}

## Contact

- Support: ${site.supportEmail}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
