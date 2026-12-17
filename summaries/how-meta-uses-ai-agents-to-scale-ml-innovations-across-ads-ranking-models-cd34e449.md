---
title: "How Meta Uses AI Agents to Scale ML Innovations Across Ads Ranking Models"
article: "how-meta-uses-ai-agents-to-scale-ml-innovations-across-ads-ranking-models-cd34e449.md"
source: "Meta Engineering"
url: "https://engineering.fb.com/2026/11/18/ml-applications/ai-agents-to-scale-ml-innovations-across-ads-ranking-models/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:25:22+00:00"
---

# Summary: How Meta Uses AI Agents to Scale ML Innovations Across Ads Ranking Models

## Summary
Meta uses AI agents to automate and accelerate "technique propagation"—the process of applying proven machine learning advancements across a diverse fleet of ads ranking models. These agents handle discovery, generalization, and adoption by making complex, judgment-heavy decisions, significantly reducing the manual effort required. Since agents began driving execution in March 2026, they handle over 60% of all technique propagation, resulting in 3x greater engineering productivity and a median 4x reduction in training compute.

## Key points
- A "technique" is any improvement to a ranking model, such as architectural advancements (e.g., Wukong, Interformer), data representation enhancements, or training optimizations.
- Technique propagation is constrained by the combinatorial explosion of technique-model combinations and the limits of engineering bandwidth and compute.
- The system relies on standardization (template-driven models) and automation to handle deterministic steps, but AI agents manage the non-deterministic judgment calls.
- **Discovery:** Agents assess the entire model fleet simultaneously, prioritizing techniques based on expected impact, rather than one model at a time.
- **Generalization:** Agents assist in template generalization (improving reusable blocks) and bespoke generalization (customizing for high-revenue models), efficiently navigating hyperparameter search spaces.
- **Adoption:** Agents manage the full lifecycle of adaptation, including launching experiments, monitoring convergence, diagnosing failures, and prioritizing jobs based on revenue and potential.
- Early results show AI agents handle over 60% of technique propagation, leading to 3x greater engineering productivity and a median 4x reduction in training compute.

## Why it matters
Software engineers and data practitioners working on large-scale ML systems should care because this demonstrates a scalable, automated blueprint for moving innovations from research to production across a vast, heterogeneous model fleet.
