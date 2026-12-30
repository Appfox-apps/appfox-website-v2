/**
 * Quiet line above a section heading: what this part is, and an optional
 * aside. `no` is kept so existing calls still type-check; it is not shown.
 */
export function SectionSlug({
  label,
  caption,
  onNight = false,
}: {
  no?: string;
  label: string;
  caption?: string;
  onNight?: boolean;
}) {
  return (
    <div className={`section-slug${onNight ? " on-night" : ""}`}>
      <span className="slug-label">{label.charAt(0) + label.slice(1).toLowerCase()}</span>
      {caption ? <span className="slug-caption">{caption}</span> : null}
    </div>
  );
}
