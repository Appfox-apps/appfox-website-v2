const STAR = "M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6l-5.2 2.9L6 11.7l-4.4-4 5.9-.7z";

export function Stars({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 108 20" className={`stars ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={STAR} transform={`translate(${i * 22} 0)`} />
      ))}
    </svg>
  );
}
