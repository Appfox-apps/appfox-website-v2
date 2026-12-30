import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/site/Wordmark";
import { enabledDocsNavItems } from "@/lib/docs-nav";
import s from "./storefront.module.css";

export function Arrow() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Header({ productPage = false, demoHref = "#demo" }: { productPage?: boolean; demoHref?: string }) {
  const docs = enabledDocsNavItems().map((item) => <a key={item.id} href={item.href}>{item.label}</a>);
  const links = (
    <>
      <Link href="/apps">Apps</Link>
      <Link href={productPage ? "#features" : "/features"}>Features</Link>
      <Link href={productPage ? "#pricing" : "/pricing"}>Pricing</Link>
      <Link href={productPage ? "#compare" : "/vs"}>Compare</Link>
      <Link href="/blog">Blog</Link>
    </>
  );
  return (
    <header className={s.header}>
      <Link className={s.logo} href="/" aria-label="Appfox home">
        <Image src="/images/brand/appfox-icon.png" alt="" width={36} height={36} />
        <Wordmark />
      </Link>
      <nav aria-label="Main">
        {links}
        {docs.length > 0 && (
          <details className={s.docs}>
            <summary>Docs</summary>
            <div>{docs}</div>
          </details>
        )}
      </nav>
      <Link className={s.try} href={demoHref}>Try the demo <Arrow /></Link>
      <details className={s.menu}>
        <summary aria-label="Menu"><span /><span /></summary>
        <nav aria-label="Mobile">
          {links}
          {docs}
        </nav>
      </details>
    </header>
  );
}

// Coordinates refer to the padded 1027px photo. Keep the cardboard and paws still.
const foxRig = JSON.stringify({
  size: [1027, 1027],
  wake: { always: true, near: 0, peek: false },
  parts: [
    { does: "breathe", at: [500, 360], reach: [280, 260], pivot: [510, 540], amount: 0.015, every: 5.5 },
    { does: "tilt", at: [510, 280], reach: [270, 230], pivot: [520, 500], amount: 0, follow: 0.035, soft: 0.48 },
    { does: "twitch", at: [310, 190], reach: [95, 115], pivot: [340, 255], amount: 0.09, every: [4, 8] },
    { does: "twitch", at: [630, 125], reach: [90, 120], pivot: [605, 210], amount: 0.07, every: [6, 10] },
    { does: "nudge", at: [590, 450], reach: [52, 40], amount: 2.5 },
  ],
});

export function Fox({ closing = false, preload = true }: { closing?: boolean; preload?: boolean }) {
  return (
    <div className={s.fox} data-photo={foxRig}>
      <Image src="/images/store/fox.webp" alt={closing ? "" : "A fox peeks out of an open shipping box."}
        unoptimized width={1027} height={1027} preload={preload} />
    </div>
  );
}

export function Product({ name }: { name: "shoe" | "cap" | "lime" | "sun" }) {
  return (
    <Image src={`/images/store/${name}.webp`} width={480} height={name === "shoe" || name === "cap" ? 420 : 540}
      unoptimized alt="" data-float="7" data-tilt="12" />
  );
}
