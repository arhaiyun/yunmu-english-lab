# System Design Prompts (Senior / Staff)

Templates: [`system-design-template.md`](../templates/system-design-template.md)  
Rubric: [`system-design-rubric.md`](../rubrics/system-design-rubric.md)

---

## Tier 1 — Foundation (Week 4–5)

| # | Prompt | Staff twist |
|---|--------|-------------|
| 1 | Design a URL shortener | Global low latency; analytics; abuse |
| 2 | Design a rate limiter (API gateway) | Distributed; fairness; burst |
| 3 | Design a news feed (home timeline) | Celebrity problem; fan-out vs fan-in |
| 4 | Design a key-value store (subset of Redis) | Persistence; eviction; cluster |
| 5 | Design a unique ID generator | Clock skew; sortable IDs |

---

## Tier 2 — Senior product systems (Week 7–9)

| # | Prompt | Staff twist |
|---|--------|-------------|
| 6 | Design Uber / ride matching (simplified) | Surge; consistency; geo index |
| 7 | Design a chat system (WhatsApp-lite) | Delivery guarantees; groups; presence |
| 8 | Design a payment ledger | Double-entry; idempotency; reconciliation |
| 9 | Design a video upload & transcode pipeline | Cost; priority queues; failure retry |
| 10 | Design a search autocomplete | Prefix index; personalization; freshness |
| 11 | Design a notification system | Multi-channel; preferences; dedup |
| 12 | Design a distributed cron / job scheduler | Exactly-once illusion; leader election |

---

## Tier 3 — Staff judgment (Week 10+)

| # | Prompt | What they're really testing |
|---|--------|----------------------------|
| 13 | Design Google Docs (collab editing) | Conflict resolution; OT/CRDT awareness |
| 14 | Design a multi-tenant SaaS control plane | Noisy neighbor; isolation; billing |
| 15 | Migrate monolith to microservices (plan) | Strangler; data split; org alignment |
| 16 | Design observability platform for 500 services | Cardinality; cost; SLO workflow |
| 17 | Design a feature flag system at scale | Consistency; audit; rollback |

---

## Clarifying question cheat sheet (say aloud)

```text
"I'd like to nail down read vs write ratio and latency expectations."
"Should we optimize for strong consistency or is eventual OK on this path?"
"Is this single-region or do we need multi-region from day one?"
"What's the retention policy for stored data?"
"Are there compliance constraints — PCI, HIPAA, data residency?"
```

---

## 12-week assignment map

| Week | Suggested prompt |
|------|------------------|
| 4 | URL shortener |
| 5 | News feed |
| 7 | Notification system |
| 8 | Payment ledger (sketch) |
| 9 | Job scheduler |
| 10+ | Pick Tier 3 by weak area |
