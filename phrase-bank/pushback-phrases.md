# Pushback & Design Review Phrases

For architecture review, RFC discussions, and interview challenges.

---

## Inviting feedback

- *I'd especially like pushback on ___ — that's where I'm least confident.*  
- *Assumptions I've made: ___, ___, ___. Please challenge any of these.*  
- *What would make you uncomfortable putting this on-call tomorrow?*  

---

## Responding to concerns (non-defensive)

- *That's a valid concern. The main risk is ___; here's how we'd detect and mitigate it.*  
- *I agree that's a gap in v1. We'd either scope it in or document it as a known limitation.*  
- *If we had to ship two weeks earlier, I'd cut ___ first because ___.*  
- *Let me steel-man the alternative: ___. The reason we still chose ___ is ___.*  

---

## Alignment & escalation

- *Can we agree on **success criteria** before debating the solution?*  
- *I propose we **time-box** a spike on ___ before committing.*  
- *This needs a **one-way door** decision from ___ because ___.*  
- *I'm not blocked on opinion — I'm blocked on ___. Here's what I need.*  

---

## Risk articulation

- *The **blast radius** of failure here is ___.*  
- *Worst case isn't downtime alone — it's ___ (data loss, duplicate charges, etc.).*  
- *We need a **rollback** story that works when we're at 50% traffic on the new path.*  

---

## Polite firmness

- *I don't think that tradeoff holds at our scale because ___.*  
- *I'm willing to revisit if we get new data on ___.*  
- *I'd rather **delay** than ship without ___ in place.*  

---

## Personal additions

1.  
2.  
