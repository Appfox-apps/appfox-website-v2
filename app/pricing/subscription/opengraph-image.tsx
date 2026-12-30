import { brandOgImage } from "@/lib/og";

export const alt = "Appfox Subscription Pricing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return brandOgImage("Appfox Subscription is free for now.");
}
