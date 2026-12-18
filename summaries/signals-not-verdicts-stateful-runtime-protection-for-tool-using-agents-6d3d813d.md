---
title: "Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents"
article: "signals-not-verdicts-stateful-runtime-protection-for-tool-using-agents-6d3d813d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.06137"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:17:25+00:00"
---

# Summary: Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents

## Summary
PrismGuard is a runtime protection framework designed for tool-using agents to handle complex, multi-step workflows by generating structured risk signals instead of monolithic verdicts. It utilizes a State Tracker to isolate history into "Task Intent" (user goals/restrictions) and "Execution Environment" (source-tagged observations), while a question-conditioned Signal Guard scores all legal answer options in one pass. Across four offline benchmarks, PrismGuard achieved up to 91.02% F1 and reduced false-positive rates by up to 22.95 percentage points, demonstrating superior performance and adaptability.

## Key points
- **State Tracker:** Incremental summarizer splitting history into Task Intent (user goals/restrictions) and Execution Environment (source-tagged observations).
- **Signal Guard:** Question-conditioned mechanism that scores all legal answer options simultaneously in one forward pass with zero decoded tokens.
- **Risk Signals:** Scores include Task Harmfulness (*H*), Action-Linked External Redirection (*A*), and Operational Risk Level (*U*).
- **Deterministic Rules:** Downstream rules combine signals, allowing operators to tune blocking strictness or append questions without retraining.
- **Offline Performance:** Achieved up to 91.02% F1 and outperformed guards by up to 10.60 F1 points on multi-step chained attacks in STAC.
- **False Positive Reduction:** Generative state compression cut FPR across every benchmark by up to 22.95 percentage points over fixed truncation.
- **Adaptability:** On PrivacyLens, appending three domain questions yielded 75.13% F1, outperforming baselines by up to 49.75 F1 points.
- **Closed-Loop Efficiency:** On AgentDojo, it cut attack success rates from 36.58% to 8.26% while maintaining 89.41% benign utility at 138.7 ms wait time.

## Why it matters
Software engineers and data practitioners working with LLM agents should care because PrismGuard offers a high-performance, low-latency solution for ensuring agent safety without requiring constant model retraining or suffering from the pitfalls of rigid, monolithic verdict systems.
