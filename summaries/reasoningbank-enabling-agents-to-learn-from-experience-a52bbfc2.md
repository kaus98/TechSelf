---
title: "ReasoningBank: Enabling agents to learn from experience"
article: "reasoningbank-enabling-agents-to-learn-from-experience-a52bbfc2.md"
source: "Google Research Blog"
url: "https://research.google/blog/reasoningbank-enabling-agents-to-learn-from-experience/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:36:01+00:00"
---

# Summary: ReasoningBank: Enabling agents to learn from experience

## Summary
ReasoningBank is a novel agent memory framework designed to enable agents to continuously learn generalizable reasoning strategies from both successful and failed experiences after deployment. It distills insights into structured memories containing a Title, Description, and Content, which are used during test-time to guide agent actions. When evaluated on web browsing and software engineering benchmarks, ReasoningBank shows superior effectiveness (higher success rates) and efficiency (fewer task steps) compared to existing memory methods.

## Key points
- ReasoningBank distills global reasoning patterns into structured memories (Title, Description, Content).
- The memory workflow involves retrieval, extraction (using an LLM-as-a-judge), and consolidation in a closed loop.
- It actively analyzes failed experiences to source counterfactual signals, unlike workflow memory which often only focuses on successes.
- Memory-aware Test-Time Scaling (MaTTS) links memory with scaling by using ReasoningBank to distill exploration into high-quality memories.
- MaTTS supports two forms of scaling: Parallel scaling (self-contrast) and Sequential scaling (iterative refinement).
- On WebArena, ReasoningBank without scaling outperformed memory-free agents by 8.3% and saved almost 3 steps per task on SWE-Bench-Verified.
- The synergy of ReasoningBank + MaTTS further boosts performance, yielding a 3% success rate increase over ReasoningBank alone on WebArena.
- Strategic maturity emerges over time, evolving from simple procedural checklists to complex, compositional, preventative logic.

## Why it matters
Software engineers and data practitioners working with persistent AI agents should care because ReasoningBank provides a robust mechanism for agents to self-evolve, leading to more reliable and efficient performance in complex, long-running tasks.
