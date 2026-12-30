import { HangingSign } from "./HangingSign";

/** First screen of an app page: the question on the sign, what the app is, one button. */
export function AppHero({ question, text, action, href, sky, className = "", children }: { question: string; text: string; action: string; href: string; sky: string; className?: string; children: React.ReactNode }) {
  return (
    <section data-sky={sky} className={`app-hero ${className}`}>
      <div className="app-art">{children}</div>
      <HangingSign className="step-sign sign-long" eager>
        <h1 className="sign-words">{question}</h1>
      </HangingSign>
      <div className="step-copy">
        <p className="lead">{text}</p>
        <a href={href} className="btn-primary btn-big">
          {action}
        </a>
        <p className="small">Free for now, with every feature. No card.</p>
      </div>
    </section>
  );
}
