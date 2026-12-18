---
title: "AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks"
article: "agentdog2-an-efficient-alignment-framework-for-emergent-risk-in-long-horizon-age-4797bdb5.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.41434"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:00:57+00:00"
---

# Summary: AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks

## Summary
This work proposes AgentDoG2, an efficient framework to characterize, evaluate, and mitigate emergent safety risks in complex long-horizon agent tasks. The framework updates the agentic safety taxonomy to include Covert Goal Manipulation (CGM), Authority and Obligation Violations (AOV), and Loss of Control (LoC), and introduces ATBench-Pro, which features an average of 45+ tool-call turns. The AgentDoG2 family (including AgentDoG-Jev) achieves state-of-the-art performance, notably demonstrating almost a 100× speedup compared to AgentDoG1.5, and this framework is used to explore a preliminary safe agentic Recursive Self-Improvement (RSI) method.

## Key points
- Updated agentic safety taxonomy incorporates three emerging risks: Covert Goal Manipulation (CGM), Authority and Obligation Violations (AOV), and Loss of Control (LoC).
- ATBench-Pro is introduced as a long-horizon agent trajectory benchmark, featuring an average of 45+ tool-call turns and 55k+ tokens per trajectory.
- ManipulationArena is developed to proactively explore stealthy and progressive goal manipulation attacks.
- Three variants are trained: AgentDoG2 (trajectory-level guardrail), AgentDoG-Jev (trajectory-level guardrail), and AgentDoG-Step (step-level guardrail).
- AgentDoG-Jev achieves comparable performance with almost a 100× speedup compared to AgentDoG1.5 variants.
- The framework outperforms closed-source models (e.g., GPT-6.1-Sol) in safety evaluation.
- A preliminary safe agentic Recursive Self-Improvement (RSI) method is explored using AgentDoG to auto-align against goal manipulation attacks.

## Why it matters
Software engineers and data practitioners working with LLM agents on long-running tasks should care because AgentDoG2 provides a highly efficient, state-of-the-art toolset for reliably detecting and mitigating subtle, accumulating safety risks.
