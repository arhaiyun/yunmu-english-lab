import { Dimension } from "../data/mockData";

interface Props {
  dimensions: Dimension[];
}

export function DimensionBars({ dimensions }: Props) {
  const avg =
    dimensions.reduce((s, d) => s + d.score, 0) / dimensions.length;

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Capability dimensions</h2>
        <span className="badge">Avg {avg.toFixed(1)} / 5</span>
      </div>
      <ul className="dimension-list">
        {dimensions.map((d) => (
          <li key={d.id} className="dimension-row">
            <span className="dimension-label">{d.label}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${(d.score / 5) * 100}%` }}
              />
              <div
                className="bar-target"
                style={{ left: `${(d.target / 5) * 100}%` }}
                title={`Target ${d.target}`}
              />
            </div>
            <span className="dimension-score">{d.score.toFixed(1)}</span>
          </li>
        ))}
      </ul>
      <p className="panel-foot">
        Target Staff bar: ≥ 4.0 on all dimensions by Week 10+
      </p>
    </section>
  );
}
