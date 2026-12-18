---
title: "Evaluating alignment of behavioral dispositions in LLMs"
article: "evaluating-alignment-of-behavioral-dispositions-in-llms-8a68248f.md"
source: "Google Research Blog"
url: "https://research.google/blog/evaluating-alignment-of-behavioral-dispositions-in-llms/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:10:53+00:00"
---

# Summary: Evaluating alignment of behavioral dispositions in LLMs

## Summary
This work introduces a systematic evaluation framework to quantify how closely Large Language Model (LLM) behavioral dispositions align with human social inclinations by transforming established psychological assessments into situational judgment tests (SJTs). The study analyzed 25 LLMs across four traits, revealing two key gaps: deviations from human consensus and a failure to capture the full range of human opinions when consensus is low. Overall, while large models show strong directional alignment (approaching perfect alignment in unanimous cases), they systematically overconfidently represent human ambiguity.

## Key points
- The framework adapts scientifically validated questionnaires (IRI, ERQ) into SJTs for LLMs, moving beyond simple self-report.
- Evaluation involves prompting LLMs with SJTs and mapping their responses to one of two courses of action, judged by human annotators.
- **Directional Alignment** measures the percentage of scenarios where the model assigns a higher probability to the human majority's preferred action.
- Smaller models (<25B) show markedly lower directional alignment, often near chance rates.
- Large/frontier models achieve near-perfect directional alignment when human consensus is unanimous (10/10).
- **Distributional Alignment** shows that all 25 models exhibit systematic overconfidence, failing to scale confidence proportionally to human consensus.
- In low-consensus scenarios, the direction of overconfidence varies substantially across different LLMs.
- A notable divergence exists between LLMs' self-reported traits and their revealed behavior.

## Why it matters
Software engineers and data practitioners should care because this framework provides quantifiable metrics (directional and distributional alignment) to assess the true behavioral reliability of LLMs in practical, real-world scenarios, not just in isolated prompts.
