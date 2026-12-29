import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogSearch } from "@/components/blog/BlogSearch";
import { SitePage } from "@/components/storefront/SitePage";
import { Arrow, Fox } from "@/components/storefront/StorefrontParts";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";
import { posts, readingMinutes, formatPostDate } from "@/data/posts";
import { routeMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { isAppPublic } from "@/lib/visibility";

export const metadata: Metadata = routeMeta.blog;

export default function BlogIndexPage() {
  const searchablePosts = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date: post.date,
    formattedDate: formatPostDate(post.date),
    readingMinutes: readingMinutes(post),
  }));

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site.url}/blog#blog`,
    name: "Appfox Blog",
    url: `${site.url}/blog`,
    publisher: { "@id": `${site.url}/#organization` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": `${site.url}/blog/${p.slug}#post`,
      headline: p.title,
      description: p.excerpt,
      datePublished: p.date,
      url: `${site.url}/blog/${p.slug}`,
      author: { "@type": "Organization", name: p.author },
    })),
  };

  return (
    <>
      <JsonLd data={blogLd} />
      <SitePage
        variant="reading"
        close={{
          title: <>Put the next order on a <em>schedule.</em></>,
          body: "Subscribe-and-save on the product page, and bundles that raise the order value. Both apps are free for now.",
          primary: <Link className={s.button} href="/apps">See the apps <Arrow /></Link>,
          secondary: <Link className={s.button} href="/pricing">See pricing <Arrow /></Link>,
        }}
      >
        <section className={i.hero} data-sky="#eee9ff">
          <div data-keep="">
            <p className={s.kicker}>Blog</p>
            <h1>
              {isAppPublic("order-editing")
                ? <>Notes on order editing, subscriptions and <em>bundles.</em></>
                : <>Notes on subscriptions and <em>product bundles.</em></>}
            </h1>
            <p>
              {isAppPublic("order-editing")
                ? "Practical guides for Shopify merchants: helping customers fix orders, building recurring revenue, and growing order value with product bundles."
                : "Practical guides for Shopify merchants: building recurring revenue with subscriptions, and growing order value with product bundles."}
            </p>
          </div>
          <div className={i.fox}><Fox /></div>
        </section>
        <section className={i.index} data-sky="#faf8f2">
          <p className={s.kicker}>Latest</p>
          <h2>Newest <em>first.</em></h2>
          <BlogSearch posts={searchablePosts} />
        </section>
      </SitePage>
    </>
  );
}
