# Technical Deep Dive — Question Bank

Use with [`templates/technical-deep-dive-template.md`](../templates/technical-deep-dive-template.md).

---

## Core prompts (interviewer openers)

1. **Walk me through the most complex system you've built or owned.**  
2. **Pick a project you're proud of. What was your role end-to-end?**  
3. **Describe the architecture of [system on your resume].**  
4. **What was the hardest technical decision you made on that project?**  
5. **Tell me about a performance problem you solved.**  
6. **Describe a production incident you led or heavily contributed to.**  
7. **How did you ensure quality — testing, rollout, observability?**  
8. **What would you redesign if you started over today?**  
9. **How did you work with product / other teams on technical scope?**  
10. **Deep dive into [specific component you claim expertise in].**

---

## By theme (Senior / Staff)

### Architecture & ownership
- Where were the boundaries between your service and others?  
- What did you explicitly **not** own, and how did handoffs work?  
- How did the system evolve over 12–24 months?

### Scale & performance
- What broke first as load grew?  
- How did you measure before/after?  
- Cache coherency / hot keys / connection pools?

### Reliability
- SLOs or error budgets?  
- Idempotency and duplicate handling?  
- Rollback strategy?

### Security & privacy (if applicable)
- AuthN/AuthZ model in one minute  
- PII handling and audit  

### Technical leadership
- RFC or design doc you drove  
- Standard you introduced (testing, API, observability)  

---

## Drill: map your real projects

| Project (codename) | 90-sec pitch ready? | Deepest problem story | Incident story |
|--------------------|---------------------|------------------------|----------------|
| `[PROJECT A]` | ☐ | ☐ | ☐ |
| `[PROJECT B]` | ☐ | ☐ | ☐ |
| `[PROJECT C]` | ☐ | ☐ | ☐ |

---

## Week 1 starter (generic senior backend)

Practice on a **fictionalized** high-traffic API migration:

> "You led migration from monolith checkout to event-driven order pipeline. 2k peak orders/min, 99.95% target."

Fill template without real company names first, then swap in your story.
