import { brandOgImage } from "@/lib/og";

export const alt = "Appfox features - See how each app works";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return brandOgImage("See how each app works.");
}
