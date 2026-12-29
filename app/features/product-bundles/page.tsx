import { BundlesFeatureClusters } from "@/components/features/BundlesFeatureClusters";
import { FeatureTour } from "@/components/storefront/FeatureTour";
import { routeMeta } from "@/lib/seo";

export const metadata = routeMeta.featuresProductBundles;

export default function ProductBundlesFeaturesPage() {
  return (
    <FeatureTour
      slug="product-bundles"
      title={<>Build and test <br /><em>Shopify bundles.</em></>}
      description="Pair products, set a discount and see which offers sell. Try it with a pair of sneakers and a cap."
      closing={<>Put your first pairing <em>to the test.</em></>}
      invitation="Start with two items your customers already buy together."
    >
      <BundlesFeatureClusters />
    </FeatureTour>
  );
}
