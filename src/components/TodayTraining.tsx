import { TodaySession } from "../data/mockData";
import { ModuleTag } from "./ModuleTag";

interface Props {
  sessions: TodaySession[];
}

export function TodayTraining({ sessions }: Props) {
  const pending = sessions.filter((s) => s.status !== "done");
  const done = sessions.filter((s) => s.status === "done");

  return (
    <section className="panel panel-primary">
      <div className="panel-head">
        <h2>Today&apos;s training</h2>
        <span className="badge badge-accent">Week 1 · Session B next</span>
      </div>

      {pending.length > 0 && (
        <div className="session-card session-next">
          <ModuleTag module={pending[0].module} />
          <h3>{pending[0].title}</h3>
          <p className="prompt-en">{pending[0].promptEn}</p>
          <div className="session-meta">
            <span>{pending[0].durationMin} min</span>
            <code>{pending[0].filePath}</code>
          </div>
          <p className="hint">
            Open the markdown file in your editor — speak answers in English.
          </p>
        </div>
      )}

      {done.length > 0 && (
        <ul className="session-done-list">
          {done.map((s) => (
            <li key={s.id}>
              <ModuleTag module={s.module} />
              <span>{s.title}</span>
              <code>{s.filePath}</code>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
