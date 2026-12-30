import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal, StaggerGroup } from "@/components/ui/Reveal";
import { SectionSlug } from "@/components/site/SectionSlug";
import { partnerApps } from "@/data/partners";
import { routeMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = routeMeta.partners;

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${site.url}/partners#list`,
  name: "Recommended partner apps",
  itemListElement: partnerApps.map((app, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: app.name,
    url: app.href,
  })),
};

/**
 * /partners - recommended partner apps, driven by data/partners.ts.
 * Two-up cards on desktop, stacked on mobile. Independent Shopify apps,
 * not Appfox integrations.
 */
export default function PartnersPage() {
  return (
    <>
      <JsonLd data={itemListJsonLd} />
      <Navbar />
      <main className="flex-1">
        <section className="paper-wash grain grain-soft relative overflow-hidden">
          <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-14 sm:px-8 sm:pt-36 sm:pb-20 lg:px-10">
            <p
              className="enter-fade-rise till text-[0.8125rem] uppercase tracking-[0.14em] text-marigold-700"
              style={{ animationDelay: "60ms" }}
            >
              Partners
            </p>
            <h1 className="enter-rise mt-4 max-w-3xl">Recommended partner apps</h1>
            <p
              className="enter-fade-rise mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-700 sm:text-xl sm:leading-[1.55]"
              style={{ animationDelay: "140ms" }}
            >
              Appfox recommends these Shopify apps from partner studios. Each
              listing is an independent product, with its own App Store page.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
            <Reveal variant="none">
              <SectionSlug
                no="01"
                label="RECOMMENDED APPS"
                caption="Independent Shopify apps we recommend"
              />
            </Reveal>

            <ul className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
              <StaggerGroup step={120}>
                {partnerApps.map((app, i) => (
                  <Reveal key={app.slug} as="li" index={i} className="h-full">
                    <article className="card lift flex h-full flex-col p-7 sm:p-9">
                      <div className="flex items-start gap-4">
                        <Image
                          src={app.iconSrc}
                          alt={`${app.name} icon`}
                          width={72}
                          height={72}
                          className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-2xl"
                        />
                        <div className="min-w-0">
                          <p className="till text-[0.8125rem] uppercase tracking-[0.12em] text-ink-500">
                            {app.studio}
                          </p>
                          <h2 className="mt-2 !text-[1.5rem] sm:!text-[1.75rem]">
                            {app.name}
                          </h2>
                        </div>
                      </div>
                      <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-700">
                        {app.description}
                      </p>
                      <div className="mt-auto pt-8">
                        <a
                          href={app.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          View on the Shopify App Store
                        </a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </StaggerGroup>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
