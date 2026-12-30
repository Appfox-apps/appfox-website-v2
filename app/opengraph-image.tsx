import { pictureOgImage } from "@/lib/og";

export const alt = "Come back soon. Appfox makes two free Shopify apps, for bundles and subscriptions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return pictureOgImage("home");
}
