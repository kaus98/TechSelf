---
title: "Running a Software Factory Efficiently at Uber Scale"
article: "running-a-software-factory-efficiently-at-uber-scale-0a437174.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/efficient-software-factory/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:09:31+00:00"
---

# Summary: Running a Software Factory Efficiently at Uber Scale

## Summary
Uber has embedded AI tools across all phases of software development, resulting in over 3,600 agent skills and 30K daily executions. From February to August 2026, weekly active users across agentic offerings grew 7x, and agent requests grew 9.4x, while total AI spend stabilized due to optimizations. By holding one model constant, the cost per 1,000 model requests dropped nearly 34% from its peak, and cost per session fell 52% from its June peak. These gains are achieved by systematically optimizing the four layers of agent usage across the cost equation.

## Key points
- AI tools are utilized in every phase of software development, with over 70% of pull requests attributed to local or cloud agents.
- AI usage is organized into four layers, ranging from specialized to general, with higher layers offering more control over cost and quality.
- The cost of an agentic session is decomposed into six multiplicative terms: adoption, engagement, and four workload/optimization factors.
- Optimization levers include benchmark-driven model selection, default model configuration (e.g., subagent defaults), prompt caching strategy, and efficient tool execution.
- Benchmark-driven model selection involves running agents on a harness and moving to the Pareto optimal model based on cost/task, quality, and reliability.
- Defaults include a 400K context cap and Medium reasoning effort by default, and a transition from 5-minute to 1-hour TTL for interactive sessions.
- To reduce token overhead, Uber uses a unified gateway to route MCP interactions and employs mechanisms to avoid pre-loading all tool schemas into every session.
- Key metrics tracked span Portfolio, Unit economics, Model economics, Driver decomposition, and Managed agent outcomes.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a universally applicable framework for understanding, measuring, and aggressively optimizing AI operational costs within their own development workflows.
