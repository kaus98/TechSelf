---
title: "ToolSpace: Scaling Tool-Centric Environment Synthesis for Long-Horizon Agents"
article: "toolspace-scaling-tool-centric-environment-synthesis-for-long-horizon-agents-00047fe3.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.05036"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:20:28+00:00"
---

# Summary: ToolSpace: Scaling Tool-Centric Environment Synthesis for Long-Horizon Agents

## Summary
ToolSpace introduces a tool-centric framework that reverses the traditional data-centric approach to scaling long-horizon agent environments. It mines data, state, and retry dependencies from real execution traces to build a weighted tool-composition graph, which is then clustered into environments. This allows for state-aware random walks to synthesize verifiable, cross-environment tasks, resulting in the creation of "Pro" versions of benchmarks like AutomationBench and $\tau$3-Bench Banking. These synthesized environments lead to significant performance gains, with seven frontier models dropping up to 38.2 points on AutomationBench Pro, and Qwen3.6-35B-A3B improving from 23.0 to 41.0 average score.

## Key points
- ToolSpace reverses the Data-Centric Environment Synthesis by prioritizing tool structure over environment data.
- It mines data, state, and retry dependencies from real MCP service execution traces using deterministic rules.
- The resulting weighted tool-composition graph is clustered into environments, with databases synthesized only for state-mutating environments.
- Cross-Environment Verifiable Task Synthesis uses State-Aware Random Walks with Rollback Sampling over the ToolSpace graph.
- Synthesized chains are decompiled into natural-language tasks with assertion-based checks, ensuring replayability from the initial state ($s_0$).
- Applied to AutomationBench, it creates AutomationBench Pro, causing seven frontier models to drop up to 38.2 points.
- Across seven benchmarks, ToolSpace raises Qwen3.6-35B-A3B from 23.0 to 41.0 average score.
- Execution-witnessed edges are shown to outperform LLM-judged edges, and performance scales with data and environment size.

## Why it matters
Software engineers and data practitioners working on large language model agents should care because ToolSpace provides a robust, execution-grounded method for creating harder, more realistic training data. This allows for the development of agents capable of reliably mastering complex, multi-environment tasks.
