/**
 * App Store reviews for Appfox Product Bundles, read by hand from
 * https://apps.shopify.com/trust-bundles. This is the only place the count
 * lives: change it here when a new review comes in, and the page follows.
 */
export const bundlesReviews = {
  count: 11,
  rating: 5,
  allFiveStars: true,
  listingUrl: "https://apps.shopify.com/trust-bundles",
  checked: "28 December 2026",
} as const;

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

export const reviewHeadline = `${WORDS[bundlesReviews.count] ?? bundlesReviews.count} reviews so far.${bundlesReviews.allFiveStars ? " All five stars." : ""}`;
