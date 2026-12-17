---
title: "Designing Custom Evaluation Metrics in ADK for NL2SQL Data Agents"
article: "designing-custom-evaluation-metrics-in-adk-for-nl2sql-data-agents-f7068894.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/designing-custom-evaluation-metrics-in-adk-for-nl2sql-data-agents"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:55:39+00:00"
---

# Summary: Designing Custom Evaluation Metrics in ADK for NL2SQL Data Agents

## Summary
This article details the necessity and methodology for designing custom evaluation metrics within Google's Agent Development Kit (ADK) to accurately assess Natural Language to SQL (NL2SQL) data agents. Standard metrics often fail due to rigid assumptions about SQL semantics, such as Exact String Match or Naive Table Diff. The solution involves creating custom semantic evaluators that handle five common SQL evaluation traps: aliasing, permutation, sorting, data type/precision, and superset columns. By implementing a six-step pipeline, these custom metrics ensure robust, domain-aware validation for production readiness.

## Key points
- ADK agents are evolving from simple translators to autonomous data agents connected to cloud warehouses like BigQuery.
- Built-in ADK metrics like `tool_trajectory_avg_score` and `response_match_score` can be insufficient for complex SQL variations.
- The evaluator's dilemma arises from the mismatch between rigid test assertions and flexible SQL semantics.
- Custom metrics can be combined with built-in ones across three layers: Trajectory, Deterministic Semantic Equivalence, and Rubric-Based evaluation.
- Five SQL complexities break standard benchmarks: Alias problem (different column names), Permutation problem (different column order), Sorting problem (different row order), Data type/precision problem, and Superset problem (extra, helpful columns).
- The custom metric pipeline involves six steps: value normalization, column alignment by value counts, superset filtering, one-to-one column mapping, order-invariant row hashing, and final equality verdict.

## Why it matters
Software engineers and data practitioners building NL2SQL agents should care because relying on default metrics risks false negatives, leading to the deployment of agents that appear correct but fail in real-world, nuanced data scenarios.
