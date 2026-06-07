# Tradeoff Phrases

---

## Introducing alternatives

- *We considered three options: A, B, and C. I'll explain why we ruled out A first.*  
- *The core tradeoff was **consistency vs availability** under partition.*  
- *We chose **simplicity at v1** and deferred ___ until we had production signal.*  
- *There isn't a perfect answer here — we optimized for ___ given ___ constraints.*  

---

## Comparing options

| Instead of… | Say… |
|-------------|------|
| "This is better" | *For our workload, X wins because our read ratio is ___ and latency target is ___.* |
| "We didn't use Kafka" | *We didn't need durable fan-out at this stage; a queue would add ops cost without proven volume.* |
| "SQL wasn't enough" | *Relational fit accounting rules; we added cache only on the hot read path.* |

---

## Staff-level judgment

- *If I were staffing this today, I'd **invest earlier** in ___ because ___.*  
- *The **reversible** decision was ___; the **one-way door** was ___.*  
- *We explicitly **did not** build ___ in v1 to avoid ___ operational burden.*  
- *The business could tolerate ___ minutes of staleness on this view.*  

---

## When challenged

- *That's fair — if the requirement were ___, I'd lean toward ___ instead.*  
- *Under a stricter SLA, I'd add ___ at the cost of ___.*  
- *We could get 80% of the benefit by ___ without full ___.*  

---

## Personal additions

1.  
2.  
