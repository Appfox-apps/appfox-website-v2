import { pictureOgImage } from "@/lib/og";

export const alt = "Same again next month? Appfox Subscriptions for Shopify";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return pictureOgImage("subscription");
}
