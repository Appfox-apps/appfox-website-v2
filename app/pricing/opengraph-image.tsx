import { brandOgImage } from "@/lib/og";

export const alt = "Appfox pricing - both apps free for now";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return brandOgImage("Both apps are free for now.");
}
