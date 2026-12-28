import Link from "next/link";
import type { AppEntry } from "@/data/apps";
import { Paper } from "./Paper";

/** What each app asks. An app without a question falls back to its tagline. */
const QUESTIONS: Record<string, string> = {
  "product-bundles": "Anything to go with that?",
  subscription: "Same again next month?",
};
const NAMES: Record<string, string> = { subscription: "Subscriptions" };

/** One door per app, with what is behind it. */
export function AppDoors({ apps, moreLabel, moreHref }: { apps: AppEntry[]; moreLabel: string; moreHref: (app: AppEntry) => string }) {
  return (
    <div className="doors">
      {apps.map((app) => {
        const name = NAMES[app.slug] ?? app.shortName;
        return (
          <article key={app.slug} className="door-card">
            <Paper name="door-lit" />
            <div>
              <h2>{QUESTIONS[app.slug] ?? app.tagline}</h2>
              <p className="door-name">{name}</p>
              <ul className="ticks">
                {app.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="door-row">
                <a href={app.installUrl} className="btn-primary">
                  Install {name}
                </a>
                <Link href={moreHref(app)} className="btn-secondary">
                  {moreLabel}
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
