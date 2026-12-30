import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { competitors } from "@/data/competitors";
import { bundleAlternativeSlugs } from "@/data/bundle-compare";
import { posts } from "@/data/posts";
import docsUrlList from "@/data/docs-url-list.json";
import { docsPublicUrl, docsSites } from "@/lib/docs-sites";
import { hiddenPathnames } from "@/lib/hidden-routes";
import { isAppPublic } from "@/lib/visibility";

/**
 * Bump when marketing content meaningfully changes. A perpetually-fresh
 * build-time date would teach crawlers to ignore lastModified entirely.
 */
const CONTENT_UPDATED = new Date("2026-12-30");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  const hidden = new Set(hiddenPathnames());

  const allStaticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/apps`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/order-editing`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/subscription`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/subscription/compare`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/product-bundles`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/product-bundles/compare`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/features`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/features/order-editing`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/features/subscription`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/features/product-bundles`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/pricing/order-editing`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/pricing/subscription`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/pricing/product-bundles`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/vs`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/blog`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site.url}/partners`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
  const staticRoutes = allStaticRoutes.filter(
    (route) => !hidden.has(route.url.slice(site.url.length)),
  );

  const comparisonSlugs = new Set([
    ...competitors.filter((c) => isAppPublic(c.app)).map((c) => c.slug),
    ...bundleAlternativeSlugs(),
  ]);
  const comparisonRoutes: MetadataRoute.Sitemap = [...comparisonSlugs].map((slug) => ({
    url: `${site.url}/vs/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const docsRoutes: MetadataRoute.Sitemap = docsUrlList.urls.flatMap((entry) => {
    const docsSite = docsSites.find((item) => item.id === entry.siteId);
    if (!docsSite?.enabled) return [];
    const parsed = entry.lastmod ? new Date(entry.lastmod) : lastModified;
    return [
      {
        url: docsPublicUrl(docsSite.basePath, entry.path),
        lastModified: Number.isNaN(parsed.getTime()) ? lastModified : parsed,
        changeFrequency: "weekly",
        priority: entry.path === "/" ? 0.6 : 0.5,
      },
    ];
  });

  return [...staticRoutes, ...comparisonRoutes, ...blogRoutes, ...docsRoutes];
}
