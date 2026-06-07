# Follow-Up & Challenge Questions

Use after Technical Deep Dive and System Design blocks. **Practice answers in English**, not just reading.

---

## Technical deep dive — universal follow-ups

| Challenge | What they're testing |
|-----------|---------------------|
| Why not use [alternative tech]? | Tradeoff thinking |
| How did you validate it would work? | Rigor |
| What was the p99 before/after? | Metrics literacy |
| Single point of failure? | Reliability |
| How would this fail at 10× load? | Scale |
| What monitoring would you add? | Ops maturity |
| How did you roll this out? | Safe deploy |
| What tech debt did you accept? | Judgment |
| If you joined today, first refactor? | Fresh eyes |
| How did you document / hand off? | Staff scope |

---

## System design — pushbacks

| Pushback | Strong response pattern |
|----------|-------------------------|
| "That's over-engineered." | Restate v1 scope; deferrals |
| "This won't meet latency." | Critical path + numbers |
| "How do you split the database?" | Shard key + migration pain |
| "What if the cache goes down?" | Degradation mode |
| "Consistency?" | Which paths need strong vs eventual |
| "Cost at your scale?" | Order-of-magnitude $ awareness |
| "Security hole here?" | Threat + mitigation |
| "Ops burden?" | On-call, runbooks, automation |

---

## Behavioral — dig deeper

- "What would **you** do differently?"  
- "What did **others** think of your approach?"  
- "Be more specific about **your** contribution."  
- "What was the **metric**?"  
- "Why was that the **right** call for the business?"  

---

## Design review — live challenges

```text
"I'm concerned about operational complexity — how would on-call handle this?"
"What's the rollback plan if the migration stalls at 50%?"
"Have we considered the privacy implications of storing X?"
"Could we achieve 80% of the value with a simpler design?"
```

**Response frame:**

```text
"That's a fair concern. The main risk is ___. Mitigation I'd propose is ___.
If we need to de-scope, I'd cut ___ first because ___."
```

---

## Drill format (15 min)

1. Pick one answered story from your session  
2. Draw 5 random follow-ups from this list  
3. 60-second impromptu answers, recorded  
4. Log weak answers → next session phrase bank

---

## Week 1 mini-set (practice with sample project)

1. Why event-driven instead of synchronous RPC for order creation?  
2. How do you handle duplicate events?  
3. What breaks if the message broker lag spikes?  
4. How did you test the migration?  
5. What would Staff interviewer still not know about your ownership?
