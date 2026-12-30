import { pictureOgImage } from "@/lib/og";

export const alt = "Free. And yes, “for now”. Appfox pricing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return pictureOgImage("pricing");
}
