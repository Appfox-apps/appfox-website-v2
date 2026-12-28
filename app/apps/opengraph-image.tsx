import { pictureOgImage } from "@/lib/og";

export const alt = "Which question first? The Appfox apps for Shopify";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return pictureOgImage("apps");
}
