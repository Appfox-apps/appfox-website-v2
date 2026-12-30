import { AccordionItem } from "@/components/ui/Accordion";

/** Doubts, answered. Nothing moves but the answers opening. */
export function Questions({ items, children }: { items: { q: string; a: string }[]; children?: React.ReactNode }) {
  return (
    <section id="faq" data-sky="#f5f3fa" className="doubts">
      <h2>Before you let us in.</h2>
      <div className="doubts-list">
        {items.map((f) => (
          <AccordionItem
            key={f.q}
            className="doubt"
            buttonClassName="doubt-q"
            panelClassName="doubt-a"
            title={f.q}
            icon={
              <svg viewBox="0 0 14 14" width="16" height="16" aria-hidden="true" className="doubt-plus">
                <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          >
            <p>{f.a}</p>
          </AccordionItem>
        ))}
      </div>
      {children}
    </section>
  );
}
