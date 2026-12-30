import Image from "next/image";

/** Drawn sizes of the layers in public/images/paper. Rebuilt by .design/art/build.mjs. */
const SIZES = {
  "fox": [640, 711], "fox-tail": [640, 711], "fox-body": [640, 711], "fox-ear-l": [640, 711], "fox-ear-r": [640, 711], "fox-head": [640, 711], "fox-up": [640, 711], "fox-lids": [640, 711], "fox-scrap": [640, 711],
  "nap-body": [820, 462], "nap-head": [820, 462], "nap-tail": [820, 462],
  "roofs": [2000, 585], "shop-lit": [1500, 1240], "shop-dark": [1200, 992], "spill": [750, 150], "door-lit": [420, 570], "door-dark": [420, 570], "door-big": [960, 1303],
  "soap": [620, 425], "wrap-l": [500, 455], "wrap-r": [500, 455], "twine": [680, 447], "card": [480, 340],
  "box-flaps": [1600, 1040], "box-floor": [1600, 1040], "lid-l": [600, 632], "lid-r": [600, 632],
  "crate-back": [1000, 618], "crate-front": [1000, 618], "crate-lid": [1000, 618],
  "item-soap": [360, 360], "item-dish": [360, 360], "item-brush": [360, 360], "item-candle": [360, 360], "item-towel": [360, 360], "item-salts": [360, 360],
  "dish-back": [900, 360], "dish-front": [900, 360], "bar": [640, 283], "suds": [240, 170],
  "sign": [1100, 788], "tag": [900, 549], "note": [500, 520], "parcel": [420, 370],
} as const;

export type PaperName = keyof typeof SIZES;

/**
 * One cut-paper layer. Decorative unless `alt` says otherwise.
 * `unoptimized`: the files are already WebP at the size they are shown.
 */
export function Paper({ name, className = "", alt = "", eager = false }: { name: PaperName; className?: string; alt?: string; eager?: boolean }) {
  const [width, height] = SIZES[name];
  return (
    <Image
      src={`/images/paper/${name}.webp`}
      width={width}
      height={height}
      alt={alt}
      unoptimized
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`paper ${className}`}
    />
  );
}
