export type ModuleId =
  | "technical-deep-dive"
  | "system-design"
  | "behavioral"
  | "design-review"
  | "fluency";

export interface Dimension {
  id: string;
  label: string;
  score: number;
  target: number;
}

export interface TodaySession {
  id: string;
  title: string;
  module: ModuleId;
  durationMin: number;
  filePath: string;
  status: "pending" | "in-progress" | "done";
  promptEn: string;
}

export interface WeekProgress {
  week: number;
  label: string;
  sessionsDone: number;
  sessionsTotal: number;
  phase: string;
}

export interface RecentReview {
  id: string;
  week: number;
  date: string;
  avgScore: number;
  topWin: string;
  topGap: string;
  filePath: string;
}

export interface PhraseReminder {
  phrase: string;
  category: string;
}

export const programMeta = {
  title: "Yunmu English Lab",
  subtitle: "Senior / Staff Interview Workbench",
  currentWeek: 1,
  weekLabel: "Reactivation & Project Spine",
  planProgress: 8,
  planTotalWeeks: 12,
};

export const dimensions: Dimension[] = [
  { id: "structure", label: "Structure", score: 4.0, target: 4.5 },
  { id: "precision", label: "Technical precision", score: 3.5, target: 4.5 },
  { id: "concision", label: "Concision", score: 3.0, target: 4.0 },
  { id: "tradeoffs", label: "Tradeoffs", score: 3.5, target: 4.5 },
  { id: "followups", label: "Follow-ups", score: 3.0, target: 4.0 },
  { id: "tone", label: "Professional tone", score: 4.0, target: 4.5 },
];

export const todaySessions: TodaySession[] = [
  {
    id: "w1-b",
    title: "Phrase Drill & Fluency",
    module: "fluency",
    durationMin: 45,
    filePath: "sessions/week-01/session-b-phrase-drill.md",
    status: "pending",
    promptEn:
      "Read aloud 20 phrases from architecture + tradeoff banks; write 3 personal Chinglish repairs.",
  },
  {
    id: "w1-a-done",
    title: "90-Second Pitch (completed)",
    module: "technical-deep-dive",
    durationMin: 60,
    filePath: "sessions/week-01/session-a-technical-pitch.md",
    status: "done",
    promptEn:
      "Walk me through a system you owned — 90 seconds, clear ownership and one metric.",
  },
];

export const weekProgress: WeekProgress[] = [
  { week: 1, label: "Project spine", sessionsDone: 2, sessionsTotal: 4, phase: "Reactivation" },
  { week: 2, label: "Deep dive", sessionsDone: 0, sessionsTotal: 4, phase: "Reactivation" },
  { week: 3, label: "Failure narrative", sessionsDone: 0, sessionsTotal: 4, phase: "Reactivation" },
];

export const recentReviews: RecentReview[] = [
  {
    id: "r1",
    week: 1,
    date: "2026-05-23",
    avgScore: 3.5,
    topWin: "90-sec pitch framework + idempotency story arc",
    topGap: "Concision in Situation; swap in real project (private)",
    filePath: "reviews/weekly/week-01-review.md",
  },
];

export const phraseOfDay: PhraseReminder[] = [
  {
    phrase: "The core tradeoff was ___ vs ___. We chose ___ because ___.",
    category: "tradeoff",
  },
  {
    phrase: "That's a fair concern — the mitigation I'd propose is ___.",
    category: "pushback",
  },
  {
    phrase: "My ownership was ___; the broader program involved ___.",
    category: "architecture",
  },
];

export const moduleLabels: Record<ModuleId, string> = {
  "technical-deep-dive": "Technical Deep Dive",
  "system-design": "System Design",
  behavioral: "Behavioral / Leadership",
  "design-review": "Design Review",
  fluency: "Interview Fluency",
};

export const quickLinks = [
  { label: "12-Week Plan", path: "curriculum/12-week-interview-plan.md" },
  { label: "TDD Template", path: "templates/technical-deep-dive-template.md" },
  { label: "SD Template", path: "templates/system-design-template.md" },
  { label: "STAR Template", path: "templates/behavioral-star-template.md" },
  { label: "English Rubric", path: "rubrics/interview-english-rubric.md" },
  { label: "Follow-ups Bank", path: "interview-bank/follow-up-questions.md" },
];
