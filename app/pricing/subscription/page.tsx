import { PricingPage } from "@/components/storefront/PricingPage";
import { routeMeta } from "@/lib/seo";

export const metadata = routeMeta.pricingSubscription;

const faqs = [
  {
    q: "Do I need a credit card to install?",
    a: "No. New installs are free for now, with no trial period, monthly fee or card required. Every feature is included.",
  },
  {
    q: "Is there a limit on active subscriptions?",
    a: "No. The current free plan lets you add as many active subscriptions as you like.",
  },
  {
    q: "Who charges for processing a renewal?",
    a: "Shopify processes renewals at your usual payment processing rates. Appfox takes 0% of each renewal.",
  },
  {
    q: "What if I’m already on a paid plan?",
    a: "Your existing plan stays the same. The free offer applies to new installs. Contact support if you have questions about your bill.",
  },
];

export default function SubscriptionPricingPage() {
  return <PricingPage slug="subscription" faqs={faqs} />;
}
