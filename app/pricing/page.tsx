import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AppDoors } from "@/components/story/AppDoors";
import { ChooseButton } from "@/components/story/ChooseButton";
import { LivingRoot } from "@/components/story/LivingRoot";
import { PriceTag } from "@/components/story/PriceTag";
import { StepAgain } from "@/components/story/StepAgain";
import { routeMeta } from "@/lib/seo";
import { publicApps } from "@/data/apps";
import { isAppPublic } from "@/lib/visibility";

export const metadata = routeMeta.pricing;

/**
 * /pricing - the hub. The offer on one tag, then a door per app. The detail
 * lives on /pricing/<app>.
 */
export default function PricingHubPage() {
  // Order Editing has paid plans. While it is hidden, everything on sale is free.
  const allFree = !isAppPublic("order-editing");

  return (
    <>
      <Navbar />
      <LivingRoot className="is-short">
        <PriceTag
          as="h1"
          text={
            allFree
              ? "Both Shopify apps, every feature, no card. No transaction fees on renewals, and we don’t take a cut of your sales. We say “for now” because it’s true."
              : "Subscriptions and Product Bundles are free for now, with every feature. Order Editing has a free plan and flat monthly plans above it. We don’t take a cut of your sales."
          }
        >
          <ChooseButton />
        </PriceTag>
        <section data-sky="#d8caf8" className="doors-section">
          <AppDoors apps={publicApps} moreLabel="See what’s included" moreHref={(app) => `/pricing/${app.slug}`} />
        </section>
        <StepAgain headline="Back so soon?" text="Pick the question you want asked first." />
      </LivingRoot>
      <Footer />
    </>
  );
}
