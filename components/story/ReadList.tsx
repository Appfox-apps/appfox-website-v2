import Link from "next/link";

/** Plain links for people who would rather read. */
export function ReadList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="read">
      <h3>{title}</h3>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
