import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";
import { publicApps } from "@/data/apps";
import { LivingRoot } from "@/components/story/LivingRoot";
import { ChooseButton } from "@/components/story/ChooseButton";
import { PriceTag } from "@/components/story/PriceTag";
import { Questions } from "@/components/story/Questions";
import { StepAgain } from "@/components/story/StepAgain";
import { TheStep } from "@/components/story/home/TheStep";
import { FirstSale } from "@/components/story/home/FirstSale";
import { BigBox } from "@/components/story/home/BigBox";
import { TheDish } from "@/components/story/home/TheDish";
import { TheCounter } from "@/components/story/home/TheCounter";
import { FirstQuestion } from "@/components/story/home/FirstQuestion";
import { SecondQuestion } from "@/components/story/home/SecondQuestion";
import { Night } from "@/components/story/home/Night";
import { TheWall } from "@/components/story/home/TheWall";
import { ReadFirst } from "@/components/story/home/ReadFirst";
import { homeQuestions } from "@/components/story/home/questions";
import type { Metadata } from "next";

/** Dusk, so the browser bar joins the street. */
export const viewport = { themeColor: "#4b3785" };

export const metadata: Metadata = {
  title: { absolute: "Appfox: Shopify apps for bundles and subscriptions" },
  description:
    "Two free Shopify apps. Product Bundles puts more in every box. Subscriptions brings customers back each month. Free for now, no card.",
  other: {
    "business-profile-verification": "xsjxKm1f23VH0o2hthOFPxUL6E8g-kF9oaAgKOSOXyw",
  },
};

const appListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${site.url}/#apps`,
  name: "Appfox apps for Shopify",
  itemListElement: publicApps.map((app, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: app.name,
    url: `${site.url}${app.href}`,
  })),
};

/** The story behind this page, section by section: .design/story.md */
export default function Home() {
  return (
    <>
      <JsonLd data={appListJsonLd} />
      <Navbar />
      <LivingRoot>
        <TheStep />
        <FirstSale />
        <BigBox />
        <TheDish />
        <TheCounter />
        <FirstQuestion />
        <SecondQuestion />
        <Night />
        <TheWall />
        <PriceTag text="Both apps, every feature, no card. We don’t take a cut of your sales. We say “for now” because it’s true.">
          <ChooseButton />
        </PriceTag>
        <Questions items={homeQuestions}>
          <ReadFirst />
        </Questions>
        <StepAgain headline="Back so soon?" text="Pick the question you want asked first." />
      </LivingRoot>
      <Footer />
    </>
  );
}
