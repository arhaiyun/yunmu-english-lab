# System Design Template (Senior / Staff)

**Session date:** YYYY-MM-DD  
**Prompt:**  
**Target time:** 45–50 min (simulate interview)

---

## 0. Clarifying questions (5–8 min, English script)

Ask before designing. Write **exact questions** you would say aloud.

```text
Example starters:
- "Before I sketch anything, I'd like to clarify functional vs non-functional requirements..."
- "Who is the primary user and what's the critical path?"
- "What scale should we design for — DAU, QPS, data retention?"
```

| Topic | Your question | Assumption if interviewer says "your call" |
|-------|---------------|------------------------------------------|
| Functional scope | | |
| Read/write ratio | | |
| Latency target | | |
| Consistency | | |
| Multi-region | | |
| Durability | | |

---

## 1. Capacity estimation (back-of-envelope)

| Metric | Calculation | Result |
|--------|-------------|--------|
| QPS (peak) | | |
| Storage / year | | |
| Bandwidth | | |

**Say aloud summary (2 sentences):**

```text

```

---

## 2. High-level architecture

```text
[ASCII or link — keep in repo without secrets]

```

**Components (name + one-line responsibility):**

1.  
2.  
3.  

---

## 3. Data model

| Entity | Key fields | Indexes | Notes |
|--------|------------|---------|-------|
| | | | |

**Hot path read:**  
**Hot path write:**  

---

## 4. API / interface sketch

```text
POST /...
GET  /...
```

Idempotency / versioning notes:

---

## 5. Deep dives (pick 2)

### 5a. Scaling strategy

### 5b. Caching

### 5c. Consistency & conflicts

### 5d. Failure modes & recovery

---

## 6. Tradeoffs table

| Decision | Option A | Option B | Why you chose |
|----------|----------|----------|---------------|
| | | | |

---

## 7. Observability & rollout

- Metrics:  
- Alerts:  
- Feature flags / canary:  

---

## 8. Follow-ups practiced

| Challenge from interviewer | Response script |
|----------------------------|-----------------|
| Single point of failure? | |
| Cost at scale? | |
| Schema migration? | |

---

## 9. Rubric self-score

See [`rubrics/system-design-rubric.md`](../rubrics/system-design-rubric.md)

| Area | 1–5 |
|------|-----|
| Requirements | |
| Estimation | |
| Architecture | |
| Data/API | |
| Tradeoffs | |
| Reliability | |

**Phrases saved:**

1.  
2.  
