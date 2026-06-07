# System Design Rubric (Senior / Staff)

Use after each SD session. Staff bar requires **judgment under ambiguity**, not diagram beauty.

---

## 1. Requirements clarification (1–5)

- 1: Jumps to solution  
- 3: Asks functional questions  
- 5: Functional + NFR + explicit assumptions + scope boundaries  

## 2. Estimation (1–5)

- 1: No numbers  
- 3: Order-of-magnitude QPS/storage  
- 5: Sensible assumptions stated; sanity-checks bandwidth/cost  

## 3. High-level architecture (1–5)

- 1: Monolith blob  
- 3: Sensible services + data store  
- 5: Clear critical path; separates hot vs cold paths  

## 4. Data model & API (1–5)

- 1: Vague "database"  
- 3: Entities + key queries identified  
- 5: Indexes, idempotency, versioning where relevant  

## 5. Scaling & performance (1–5)

- 1: "Add cache" only  
- 3: Caching + sharding discussion  
- 5: Bottleneck analysis; horizontal scale plan  

## 6. Reliability & failure modes (1–5)

- 1: Happy path only  
- 3: Mentions retries or replication  
- 5: Timeouts, DLQ, degradation, DR sketch  

## 7. Tradeoffs & evolution (1–5)

- 1: One design presented as obvious  
- 3: Compares 2 options  
- 5: Migration path; what you'd defer in v1  

---

## Staff signal checklist

- [ ] Said what you **would not** build in v1  
- [ ] Named **operational** concerns (on-call, deploy)  
- [ ] Connected design to **business** constraint  
- [ ] Invited interviewer input ("Does this match your scale expectations?")

---

## Score log

| Date | Prompt | Req | Est | Arch | Data | Scale | Rel | Trade | Total /35 |
