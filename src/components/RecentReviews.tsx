import { RecentReview } from "../data/mockData";

interface Props {
  reviews: RecentReview[];
}

export function RecentReviews({ reviews }: Props) {
  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Recent reviews</h2>
      </div>
      <ul className="review-list">
        {reviews.map((r) => (
          <li key={r.id} className="review-item">
            <div className="review-top">
              <strong>Week {r.week}</strong>
              <span>{r.date}</span>
              <span className="score-pill">{r.avgScore.toFixed(1)} avg</span>
            </div>
            <p>
              <span className="label-win">Win</span> {r.topWin}
            </p>
            <p>
              <span className="label-gap">Gap</span> {r.topGap}
            </p>
            <code>{r.filePath}</code>
          </li>
        ))}
      </ul>
    </section>
  );
}
