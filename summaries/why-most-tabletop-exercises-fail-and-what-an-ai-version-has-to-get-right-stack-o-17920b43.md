---
title: "Why Most Tabletop Exercises Fail, and What an AI Version Has to Get Right - Stack Overflow"
article: "why-most-tabletop-exercises-fail-and-what-an-ai-version-has-to-get-right-stack-o-17920b43.md"
source: "Stack Overflow Engineering"
url: "https://stackoverflow.blog/2026/12/07/why-most-tabletop-exercises-fail-and-what-an-ai-version-has-to-get-right/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:43:17+00:00"
---

# Summary: Why Most Tabletop Exercises Fail, and What an AI Version Has to Get Right - Stack Overflow

## Summary
Traditional tabletop exercises often fail because they are generic, costly, and lack measurable evidence, leading to a false sense of security. AI can address these issues by contextualizing scenarios, dynamically injecting new information based on participant decisions, and structuring the results for measurement. This AI-driven approach moves beyond simple performance checks to provide auditable evidence of organizational resilience. The outcome is a more realistic, data-rich exercise that can satisfy regulatory demands, such as those under DORA and NIS2.

## Key points
- **Design Flaws:** Traditional exercises suffer from high cost (over $30,000 for some), rarity (66% run them only once every 1-2 years), and generic scenarios.
- **AI Solutions:** AI can address these flaws by enabling contextualization (understanding org specifics), dynamic injection (new, decision-dependent information), and measurement (recording decisions and timing).
- **Practical Application:** In a logistics company example, AI-driven injects force decision-making, and the resulting report details actions and rankings (e.g., "Containment took nineteen minutes and used the second-ranked action").
- **Evidence Focus:** The emphasis is shifting from speed to evidence, which is increasingly required by regulations like the EU's DORA and NIS2 Directive.
- **AI Failure Modes:** Challenges include poor playbook ingestion (breaking procedural links), maintaining context across long sessions, and the risk of hallucination.
- **Mitigation Techniques:** Defenses include enforcing JSON schemas for injects and using a fallback chain of models.
- **Human Limitations:** AI struggles to fully model human factors like poor communication or inter-departmental disagreements.
- **The Open Problem:** The weakest point is the ranking itself; the system must verify the AI's judgment against a ground truth, ideally with facilitator oversight.

## Why it matters
Software engineers and data practitioners should care because AI is moving beyond simple automation to solve complex, high-stakes problems in security testing. Mastering the AI design patterns (Contextualize, Inject, Measure) is crucial for building reliable, evidence-generating security tools.
