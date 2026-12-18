---
title: "Evolving Infra: Agent-Adaptive LLM Serving at Scale"
article: "evolving-infra-agent-adaptive-llm-serving-at-scale-87e77af0.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.12304"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:02:41+00:00"
---

# Summary: Evolving Infra: Agent-Adaptive LLM Serving at Scale

## Summary
EVOLVING INFRA is an agent-adaptive serving framework designed to address the limitations of existing prefill–decode (PD) disaggregated LLM serving systems when handling dynamic agent workloads. It decouples compute allocation from KV cache management, allowing runtime adaptation of both the PD split and cache eviction based on agent context. Across coding, math, and computer-use tasks using GLM-5.2 and Kimi K2.6 on up to 256 GB300 GPUs, EVOLVING INFRA achieved up to 4.1$\times$ reduction in mean end-to-end request latency and 14$\times$ reduction in P95 TTFT compared to Dynamo.

## Key points
- Decouples compute allocation from KV cache management, enabling efficient node phase switching without restarts.
- Uses an online planner to match the PD split to workload composition by learning iteration-time models that incorporate KV reuse.
- Implements an agent-aware distributed KV manager that guides cache eviction and transfer based on agent context management.
- Reduces costly phase switches, where Dynamo took 681s on average per switch in Claude Code traces.
- Achieves up to 2.7$\times$ throughput improvement over Dynamo for stationary load.
- Adapts the PD split online to handle shifting workload composition, achieving 2.1$\times$ throughput over Dynamo during composition shifts.
- Agent-adaptive KV management prioritizes evicting KV from replaced histories, finished sub-agents, and duplicates first.

## Why it matters
Software engineers and data practitioners working with large-scale LLM inference, especially in agentic workflows, should care because this framework significantly boosts performance metrics like latency and throughput while dynamically adapting to unpredictable workload shifts.
