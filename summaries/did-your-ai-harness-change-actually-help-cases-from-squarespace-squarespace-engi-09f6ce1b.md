---
title: "Did Your AI Harness Change Actually Help? Cases From Squarespace — Squarespace Engineering Blog"
article: "did-your-ai-harness-change-actually-help-cases-from-squarespace-squarespace-engi-09f6ce1b.md"
source: "Squarespace Engineering"
url: "https://engineering.squarespace.com/blog/2026/did-your-ai-harness-change-actually-help-cases-from-squarespace"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:57:07+00:00"
---

# Summary: Did Your AI Harness Change Actually Help? Cases From Squarespace — Squarespace Engineering Blog

## Summary
Squarespace rigorously evaluated four harness changes to their AI agent, finding that improvements are quantifiable beyond mere subjective feeling. Specifically, a table-comparison skill made routine checks 24% faster while maintaining accuracy, and a read-only allow list nearly halved permission requests, cutting median cost by 10%. Overall, these tests confirm that targeted harness enhancements yield measurable performance gains in speed, cost, and efficiency.

## Key points
- The evaluation framework involved running the agent with and without a change repeatedly on tasks with known answers, judged by a pre-documented rule.
- Four changes were tested: a code-review skill, a table-comparison skill, an enforcement hook, and a read-only allow list.
- The table-comparison skill improved routine check speed by 24% and reduced cost per correct answer by 14%.
- The read-only allow list nearly halved permission requests and cut median cost per run by 10% with no accuracy loss.
- The code-review skill resulted in four to five times more code-quality comments, though it didn't significantly change bug catch rates.
- Noise measurement (A/A testing) is crucial; across 13 tasks, two runs disagreed on bug catching 4.6% of the time on Opus 5.5.
- The evaluation framework required running each configuration five times per task across 13 total tasks.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a robust, quantifiable way to validate whether changes to an AI agent's control layer (the harness) truly improve performance before deployment.
