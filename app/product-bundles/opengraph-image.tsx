import { pictureOgImage } from "@/lib/og";

export const alt = "Anything to go with that? Appfox Product Bundles for Shopify";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return pictureOgImage("product-bundles");
}
