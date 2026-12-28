import { Paper } from "./Paper";

/** The fox: the customer who comes back. Jointed, so the engine can let it breathe, blink and look. */
export function Fox({ className = "", label, leaves, looksUp = false, eager = false, children }: { className?: string; label?: string; leaves?: string; looksUp?: boolean; eager?: boolean; children?: React.ReactNode }) {
  return (
    <div data-fox="" data-leaves={leaves} className={`fox ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Paper name="fox-tail" className="fox-tail" eager={eager} />
      <Paper name="fox-body" className="fox-body" eager={eager} />
      <div className="fox-head">
        <Paper name="fox-ear-l" className="fox-ear-l" eager={eager} />
        <Paper name="fox-ear-r" className="fox-ear-r" eager={eager} />
        <Paper name={looksUp ? "fox-up" : "fox-head"} eager={eager} />
        <Paper name="fox-lids" className="fox-lids" eager={eager} />
      </div>
      {children}
    </div>
  );
}

/** The fox asleep, nose under tail. */
export function SleepingFox({ className = "", label }: { className?: string; label?: string }) {
  return (
    <div data-nap="" className={`nap ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Paper name="nap-body" className="nap-body" />
      <Paper name="nap-head" className="nap-head" />
      <Paper name="nap-tail" className="nap-tail" />
    </div>
  );
}
