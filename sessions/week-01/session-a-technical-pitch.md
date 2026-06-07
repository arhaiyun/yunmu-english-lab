# Session A — 90-Second Pitch + Architecture Spine

**Date:** 2026-05-23 (example)  
**Duration:** 60 min  
**Module:** Technical Deep Dive

---

## Warm-up (5 min)

Read aloud 3 phrases from [`architecture-phrases.md`](../../phrase-bank/architecture-phrases.md).

---

## Task 1 — Write 90-second script (20 min)

**Prompt:** *Walk me through a system you owned.*

### Example script (ORDER-PIPELINE — fictional)

```text
I'll describe a checkout modernization I led at [COMPANY].

Context: our monolith handled order creation synchronously. At peak we saw about 
two thousand orders per minute, and any downstream slowdown directly blocked 
the user checkout API.

My ownership was the order ingestion service and the idempotency layer — not 
the full payment stack. I was the tech lead for a team of four.

Architecture in one breath: clients hit an API gateway, then our ingestion 
service validates and writes an outbox event to Kafka. Fulfillment and 
payment consumers process asynchronously. We use a dedupe store — Redis with 
TTL — keyed by client request ID.

Success: we cut checkout p99 latency by roughly forty percent and removed 
cascade failures when the legacy inventory service slowed down.

Happy to go deeper on idempotency, rollout, or the migration strategy.
```

**Your script (replace with real or keep fictional):**

```text

```

---

## Task 2 — Architecture table (15 min)

| Layer | Component | One line |
|-------|-----------|----------|
| Edge | API Gateway | Auth, rate limit |
| Service | Order Ingestion | Validate, dedupe, publish |
| Bus | Kafka | Durable events |
| Consumers | Payment / Inventory | Async processing |
| Store | Postgres + Redis | Orders + dedupe keys |

---

## Task 3 — Speak timed (15 min)

- Record 90-sec pitch × 3  
- Target: no slide, no reading verbatim — bullet prompts only  

---

## Task 4 — Self-score (5 min)

| Dimension | 1–5 |
|-----------|-----|
| Structure | 4 |
| Technical precision | 3 |
| Concision | 3 |
| Tradeoffs | 2 |
| Follow-ups | — |
| Tone | 3 |

**Fix for next rep:** Add one explicit tradeoff sentence in the pitch.

---

## Privacy note

When replacing `[COMPANY]` with real details, do not commit unreleased metrics. Use ranges or `[METRIC]` in git-tracked files.
