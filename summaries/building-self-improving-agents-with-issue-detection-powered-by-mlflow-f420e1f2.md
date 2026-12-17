---
title: "Building self-improving agents with Issue Detection powered by MLflow"
article: "building-self-improving-agents-with-issue-detection-powered-by-mlflow-f420e1f2.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/building-self-improving-agents-issue-detection-powered-mlflow"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:42:20+00:00"
---

# Summary: Building self-improving agents with Issue Detection powered by MLflow

## Summary
Issue Detection, powered by MLflow, continuously analyzes production agent traces to automate the discovery, clustering, and root-cause analysis of failures, thereby establishing a self-improvement loop. This system monitors for issues like multi-turn friction, silent tool fallbacks, and context bloat, which are often hidden even when HTTP 200 responses are returned. By turning these patterns into new evaluation coverage, agents can continuously improve without manual scaling bottlenecks, allowing teams to maintain consistent quality and reliability.

## Key points
- **Functionality:** Continuously analyzes agent traces to uncover hidden failures, propose fixes, and monitor for regressions.
- **Failure Types Monitored:** Includes multi-turn friction, silent tool fallbacks, and context bloat.
- **Lifecycle Integration:** Part of a continuous evaluation lifecycle: trace $\rightarrow$ Issue Detection $\rightarrow$ verify & fix $\rightarrow$ monitor in production.
- **Trace Capture:** MLflow traces capture execution steps, inputs/outputs, LLM/tool calls, latency, and token usage across 20+ frameworks.
- **Detection Features:** Clusters related failures, merges duplicates, and ranks issues by severity across eight categories (correctness, latency, etc.).
- **Fix Proposal:** Connects to GitHub to identify the source of problems and propose fixes as pull requests with supporting evidence.
- **Monitoring:** Generates asynchronous scorers to detect specific issues on live traffic and can be used in offline CI evaluations.
- **Customization:** Users can define custom categories and set detection priorities in natural language.

## Why it matters
Software engineers and data practitioners should care because Issue Detection automates the scaling challenge of maintaining agent quality in production, allowing teams to focus on high-impact fixes rather than manual trace review.
