import {
  dimensions,
  phraseOfDay,
  programMeta,
  recentReviews,
  todaySessions,
  weekProgress,
} from "../data/mockData";
import { DimensionBars } from "../components/DimensionBars";
import { TodayTraining } from "../components/TodayTraining";
import { RecentReviews } from "../components/RecentReviews";
import { Sidebar } from "../components/Sidebar";

export function Dashboard() {
  return (
    <div className="workbench">
      <header className="topbar">
        <div>
          <h1>{programMeta.title}</h1>
          <p>{programMeta.subtitle}</p>
        </div>
        <div className="topbar-meta">
          <span className="phase-pill">Phase: Reactivation</span>
          <span>Markdown-first · English output</span>
        </div>
      </header>

      <div className="layout">
        <main className="main-col">
          <TodayTraining sessions={todaySessions} />
          <DimensionBars dimensions={dimensions} />
          <RecentReviews reviews={recentReviews} />
        </main>
        <Sidebar phrases={phraseOfDay} weeks={weekProgress} />
      </div>
    </div>
  );
}
