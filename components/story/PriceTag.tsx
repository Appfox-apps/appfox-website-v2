import { Paper } from "./Paper";

/** The offer, on a tag that turns over once. */
export function PriceTag({ text, children, as: Heading = "h2" }: { text: React.ReactNode; children?: React.ReactNode; as?: "h1" | "h2" }) {
  return (
    <section id="pricing" data-sky="#f5f3fa" className="price">
      <div data-hang="0.5" data-flip="" className="tag">
        <svg className="tag-string" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 100C6 60 46 52 62 2M0 100C22 74 60 60 62 2" />
          <path className="tag-pin" d="M62 2h.01" />
        </svg>
        <div data-turns="" className="tag-turn">
          <div className="tag-face">
            <Paper name="tag" />
            <Heading className="tag-words">
              Free. And yes, <span>“for now”.</span>
            </Heading>
          </div>
          <div className="tag-face tag-back" aria-hidden="true">
            <Paper name="tag" />
          </div>
        </div>
      </div>
      <div className="price-copy">
        <p className="lead">{text}</p>
        {children}
      </div>
    </section>
  );
}
