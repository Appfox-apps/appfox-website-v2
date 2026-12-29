import { SubscriptionFeatureClusters } from "@/components/features/SubscriptionFeatureClusters";
import { FeatureTour } from "@/components/storefront/FeatureTour";
import { routeMeta } from "@/lib/seo";

export const metadata = routeMeta.featuresSubscription;

export default function SubscriptionFeaturesPage() {
  return (
    <FeatureTour
      slug="subscription"
      title={<>Run subscriptions <br />on <em>Shopify.</em></>}
      description="Shoppers sign up on the product page. They pay through Shopify and can change their next order."
      closing={<>Give regulars a say in <em>what comes next.</em></>}
      invitation="Pick one product and offer a schedule your customers can change."
    >
      <SubscriptionFeatureClusters />
    </FeatureTour>
  );
}
