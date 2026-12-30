import Link from "next/link";

/** The one action on the site. Opens the chooser; without JavaScript it goes to /apps. */
export function ChooseButton({ className = "btn-primary btn-big" }: { className?: string }) {
  return (
    <Link href="/apps" data-choose="" className={className}>
      Choose your app
    </Link>
  );
}
