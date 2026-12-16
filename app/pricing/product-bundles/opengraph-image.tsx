import { brandOgImage } from "@/lib/og";

export const alt = "Appfox Product Bundles Pricing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return brandOgImage("Free for now. Every feature included.");
}
