# Session C — Micro Mock (Deep Dive Block)

**Duration:** 60 min  
**Template:** [`mock-interview-template.md`](../../templates/mock-interview-template.md)

---

## Setup

| Block | Time |
|-------|------|
| Warm-up pitch | 2 min |
| Main deep dive | 15 min |
| Follow-ups | 20 min |
| Debrief | 10 min |
| Phrase repair | 8 min |

Use timer. **English only** during blocks.

---

## Warm-up (2 min)

Deliver 90-sec ORDER-PIPELINE pitch from Session A.

---

## Main prompt (15 min)

> *Walk me through the hardest technical problem in the order pipeline migration.*

### Example answer skeleton (practice)

```text
The hardest problem was exactly-once illusion at the ingestion boundary.

We couldn't rely on clients sending perfect requests — mobile retries and 
gateway timeouts caused duplicate submits. Losing a duplicate meant double 
charges; rejecting valid retries meant lost orders.

I evaluated: (1) DB unique constraint only — fails on async client retries 
before write ack; (2) distributed lock — ops heavy; (3) idempotency keys with 
TTL in Redis plus outbox pattern in Postgres.

We chose (3). Ingestion writes idempotency record + outbox in one transaction. 
Consumers stay idempotent via business keys.

Validation: shadow traffic for two weeks, chaos tests on Redis failover, 
runbook for TTL edge cases.

Tradeoff: Redis dependency on hot path — mitigated with circuit breaker to 
degraded mode with stricter DB constraint.
```

---

## Follow-ups (20 min — 4 min each)

1. Why Redis and not just Postgres unique index?  
2. What happens when Kafka lags?  
3. How did you roll out without dual-write nightmares?  
4. What broke in prod?  
5. How would this work at 10× traffic?

Use [`follow-up-questions.md`](../../interview-bank/follow-up-questions.md).

---

## Debrief scores

| Dimension | Score |
|-----------|-------|
| Structure | 4 |
| Technical precision | 4 |
| Concision | 3 |
| Tradeoffs | 4 |
| Follow-ups | 3 |
| Tone | 4 |

**Average:** 3.7 — Week 1 baseline

---

## Top 3 fixes

1. Shorten setup in main answer — lead with problem statement in one sentence  
2. Prepare 10× scale answer with numbers  
3. One pushback phrase from [`pushback-phrases.md`](../../phrase-bank/pushback-phrases.md)  

---

## Awkward → better

| Used | Better |
|------|--------|
| "very complex distributed system" | *event-driven order pipeline with idempotent ingestion* |
