import { PhraseReminder, WeekProgress, programMeta, quickLinks } from "../data/mockData";

interface Props {
  phrases: PhraseReminder[];
  weeks: WeekProgress[];
}

export function Sidebar({ phrases, weeks }: Props) {
  const current = weeks.find((w) => w.week === programMeta.currentWeek);

  return (
    <aside className="sidebar">
      <section className="panel panel-compact">
        <h2>12-week progress</h2>
        <div className="plan-bar">
          <div
            className="plan-fill"
            style={{
              width: `${(programMeta.planProgress / programMeta.planTotalWeeks) * 100}%`,
            }}
          />
        </div>
        <p className="plan-text">
          Week {programMeta.currentWeek} of {programMeta.planTotalWeeks} ·{" "}
          {programMeta.weekLabel}
        </p>
        {current && (
          <p className="session-count">
            Sessions {current.sessionsDone}/{current.sessionsTotal} this week
          </p>
        )}
      </section>

      <section className="panel panel-compact">
        <h2>Phrase drill</h2>
        <ul className="phrase-list">
          {phrases.map((p, i) => (
            <li key={i}>
              <span className="phrase-cat">{p.category}</span>
              <em>{p.phrase}</em>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel panel-compact">
        <h2>Repo links</h2>
        <ul className="link-list">
          {quickLinks.map((l) => (
            <li key={l.path}>
              <span>{l.label}</span>
              <code>{l.path}</code>
            </li>
          ))}
        </ul>
      </section>

      <p className="privacy-note">
        Private repo · Do not commit company secrets in session files.
      </p>
    </aside>
  );
}
