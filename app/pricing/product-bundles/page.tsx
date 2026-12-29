import { PricingPage } from "@/components/storefront/PricingPage";
import { routeMeta } from "@/lib/seo";

export const metadata = routeMeta.pricingProductBundles;

const faqs = [
  {
    q: "Do I need a credit card to install?",
    a: "No. You can install Appfox Product Bundles without a card. The app has no monthly fee or trial period.",
  },
  {
    q: "Which offers can I create?",
    a: "Create unlimited fixed sets, mix-and-match bundles, volume discounts, quantity breaks and buy-one-get-one offers. A/B tests and analytics are included.",
  },
  {
    q: "Can shoppers use discount codes with a bundle?",
    a: "Yes, if your Shopify discount settings allow the combination. You can choose which discounts combine in your Shopify admin.",
  },
  {
    q: "Does the price go up when I sell more?",
    a: "No. The current free plan has no revenue limit. You can add more bundles and sell more without moving to a paid tier.",
  },
];

export default function ProductBundlesPricingPage() {
  return <PricingPage slug="product-bundles" faqs={faqs} />;
}
