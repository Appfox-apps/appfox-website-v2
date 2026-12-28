/** One idea, one picture. `turn` puts the picture on the left. */
export function Scene({ id, sky, headline, art, turn = false, dusk = false, className = "", children }: { id?: string; sky: string; headline: string; art: React.ReactNode; turn?: boolean; dusk?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} data-sky={sky} style={{ "--sky": sky } as React.CSSProperties} className={`scene${turn ? " is-turned" : ""}${dusk ? " dusk" : ""} ${className}`}>
      <div className="scene-copy">
        <h2 data-rise="">{headline}</h2>
        {children}
      </div>
      <div className="scene-art">{art}</div>
    </section>
  );
}
