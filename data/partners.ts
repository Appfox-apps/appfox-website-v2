/**
 * Recommended partner apps shown on /partners.
 * Add a new entry here to list another partner. These are independent
 * Shopify apps Appfox recommends, not integrations.
 */
export type PartnerApp = {
  slug: string;
  /** App Store listing name. Keep verbatim. */
  name: string;
  studio: string;
  /** Listing description. Keep verbatim. */
  description: string;
  /** Shopify App Store URL. Keep verbatim. */
  href: string;
  /** Path under /public. */
  iconSrc: string;
};

export const partnerApps: PartnerApp[] = [
  {
    slug: "rondo-search-filter",
    name: "Rondo Search & Filter",
    studio: "Pepin Studio",
    description:
      "Fast product search for Shopify stores with large catalogs. Exact SKU and barcode matches rank first, and it handles typos, plurals and multiple languages, with flat pricing.",
    href: "https://apps.shopify.com/marutto-search",
    iconSrc: "/images/partners/rondo-search-logo.png",
  },
  {
    slug: "rondo-appointments-events",
    name: "Rondo Appointments & Events",
    studio: "Pepin Studio",
    description:
      "Bookings and appointments in the same Shopify store as products, with 0% booking fees and a guided setup, available in 12 languages.",
    href: "https://apps.shopify.com/yoyaku",
    iconSrc: "/images/partners/rondo-booking-logo.png",
  },
];
