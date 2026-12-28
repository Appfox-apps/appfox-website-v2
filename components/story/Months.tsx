import { Paper } from "./Paper";

const MONTHS = [
  { name: "March" },
  { name: "April" },
  { name: "May" },
  { name: "June" },
  { name: "July" },
  { name: "August", skipped: true },
  { name: "September" },
];

/** One door for every month. The fox is back on every step, except the month it skipped. */
export function Months() {
  return (
    <div className="months-view" role="img" aria-label="The same shop door every month from March to September. The fox is back each time, except in August, which it skipped">
      <div data-months="" className="months" aria-hidden="true">
        {MONTHS.map((m) => (
          <div key={m.name} data-month="" className={`month${m.skipped ? " is-skipped" : ""}`}>
            <p className="month-name">{m.name}</p>
            <div className="month-door">
              <Paper name={m.skipped ? "door-dark" : "door-lit"} />
              {m.skipped ? (
                <p className="month-note">Skipped</p>
              ) : (
                <>
                  <Paper name="fox" className="month-fox" />
                  <Paper name="parcel" className="month-parcel" />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
