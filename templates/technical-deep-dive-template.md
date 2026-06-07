# Technical Deep Dive Template

**Session date:** YYYY-MM-DD  
**Project codename:** `[INTERNAL NAME — do not commit real confidential names]`  
**Target time:** 5 min overview · 15 min deep · 10 min follow-ups

> ⚠️ **Privacy:** Replace company/product names with `[COMPANY]` / `[PRODUCT]`. Remove unreleased features before any public export.

---

## 1. Elevator pitch (90 seconds, spoken English)

**Prompt:** *Walk me through the most impactful system you owned.*

```text
[Write your script here — present tense or past tense consistently]

Structure:
- Context (business + scale: QPS, users, data size — use ranges if sensitive)
- Your scope (what YOU owned vs team)
- Core architecture (3–5 components max)
- One metric of success
```

**Self-check:**
- [ ] Stopped at 90s
- [ ] Said "I" for ownership, "we" for team wins
- [ ] No jargon without one-line definition

---

## 2. Architecture narrative (5 minutes)

| Layer | Component | Your responsibility |
|-------|-----------|---------------------|
| Client / API | | |
| Service | | |
| Data | | |
| Async / queue | | |
| Observability | | |

**Diagram:** (link local file or ASCII — do not commit confidential diagrams)

**One-sentence data flow:**

```text

```

---

## 3. Deepest technical problem

**Prompt:** *What was the hardest technical problem?*

| Field | English notes |
|-------|----------------|
| Problem statement | |
| Why it was hard (constraints) | |
| Options considered (≥2) | |
| Decision + tradeoff | |
| Outcome (metric or qualitative) | |
| What you'd do differently | |

---

## 4. Performance / scale / reliability (pick one)

- Bottleneck identified:  
- Measurement method:  
- Fix:  
- Validation:  

---

## 5. Anticipated follow-ups (write answers in English)

| Follow-up | Your answer (bullet script) |
|-----------|----------------------------|
| Why not X instead? | |
| How did you test this? | |
| What broke in prod? | |
| How would this scale 10×? | |
| Security / privacy angle? | |

See also: [`interview-bank/follow-up-questions.md`](../interview-bank/follow-up-questions.md)

---

## 6. Rubric self-score (1–5)

| Dimension | Score | One line evidence |
|-----------|-------|-------------------|
| Structure | | |
| Technical precision | | |
| Concision | | |
| Tradeoffs | | |
| Follow-up handling | | |

**Phrases to add to phrase-bank after session:**

1.  
2.  
3.  

---

## 7. Recording log (optional)

- Recorded: Y / N  
- File path (local only):  
- Top 3 fixes for next rep:
