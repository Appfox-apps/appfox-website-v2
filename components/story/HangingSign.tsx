import { Paper } from "./Paper";

/** The sign on the shop. `turnedFrom` puts the old words on the back and turns it over as you arrive. */
export function HangingSign({ children, turnedFrom, turnedLong = false, className = "", eager = false }: { children: React.ReactNode; turnedFrom?: string; turnedLong?: boolean; className?: string; eager?: boolean }) {
  return (
    <div data-hang="1" data-flip={turnedFrom ? "" : undefined} className={`sign ${className}`}>
      <svg className="sign-chains" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
        <path d="M14.8 0V24M85.2 0V24" />
      </svg>
      <div data-turns="" className="sign-board">
        <div className="sign-face">
          <Paper name="sign" eager={eager} />
          {children}
        </div>
        {turnedFrom ? (
          <div className="sign-face sign-back" aria-hidden="true">
            <Paper name="sign" />
            <p className={`sign-words${turnedLong ? " is-long" : ""}`}>{turnedFrom}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
