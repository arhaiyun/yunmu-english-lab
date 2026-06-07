# Architecture Phrases

Reusable English for deep dives and design reviews. **Read aloud daily.**

---

## Opening & framing

- *Let me start with a one-minute overview of the system context and my ownership.*  
- *I'll walk through the architecture top-down, then drill into the piece I owned.*  
- *The system sits in a larger platform — I'll focus on the boundary our team controlled.*  
- *At a high level, traffic flows from X through Y to Z.*  

---

## Describing components

- *This service is the **source of truth** for ___.*  
- *We treat this as a **stateless** tier so we can scale horizontally.*  
- *The **critical path** for user-facing latency is ___.*  
- *We isolated this into a separate module to **contain blast radius**.*  
- *This layer is **best-effort**; downstream must handle gaps.*  

---

## Evolution & constraints

- *When we built v1, we optimized for **time-to-market**; v2 addressed ___.*  
- *We inherited this design from ___, so we worked within ___ constraints.*  
- *The main **technical debt** we consciously took was ___.*  
- *We planned a **strangler migration** rather than a big-bang rewrite.*  

---

## Observability

- *We instrumented **golden signals** — latency, traffic, errors, saturation.*  
- *Alerts were tied to **SLO burn**, not arbitrary CPU thresholds.*  
- *Distributed tracing let us pinpoint which hop added p99 latency.*  

---

## Closing a section

- *That's the architecture snapshot — happy to go deeper on data model or failure modes.*  
- *Before I continue, does this level of detail match what you're looking for?*  

---

## Personal additions (append after sessions)

1.  
2.  
