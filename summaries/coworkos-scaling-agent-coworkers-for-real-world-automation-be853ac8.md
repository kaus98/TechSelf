---
title: "CoworkOS:Scaling Agent Coworkers for Real-world Automation"
article: "coworkos-scaling-agent-coworkers-for-real-world-automation-be853ac8.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.03178"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:56:17+00:00"
---

# Summary: CoworkOS:Scaling Agent Coworkers for Real-world Automation

## Summary
COWORKOS is a general-purpose harness designed for long-horizon, human-in-the-loop agent collaboration, addressing the challenge of combining complex productivity tasks with continuous monitoring. It features a three-layer architecture (Main Agent, Coordinator Runtime, Subagents) that separates task strategy from execution management. Across 12 benchmarks and 6 application categories, COWORKOS proved highly competitive, and in a sustained-work case study using GLM-5.3, it boosted the average score of Qwen3.6-35B-A3B from 33.19 to 42.95 over five rounds.

## Key points
- **Three-layer architecture:** Main Agent sets the plan, Coordinator Runtime manages dispatch/monitoring, and Subagents execute tasks.
- **Division of Responsibility:** The model chooses the task-execution strategy, while the runtime maintains long-horizon cowork mechanisms.
- **Human-in-the-Loop Ecosystem:** Supports shared, evolving application objects (documents, CAD, Blender scenes) allowing human input via conversation or direct modification.
- **Persistence Mechanisms:** Utilizes hierarchical workspaces and persistent semantic memory to keep working files, decisions, and Job logs shareable and resumable.
- **Evaluation:** Tested across 12 benchmarks and 6 real-world application categories, showing competitiveness against Codex and DeepSeek Harness.
- **RSI Capability:** Demonstrated Recursive Self-Improvement (RSI) by automating post-training over five rounds, increasing the average score by 9.76 points.

## Why it matters
Software engineers and data practitioners should care because COWORKOS provides a robust, general-purpose framework ready for real-world automation, allowing them to build agents capable of sustained, complex, and human-guided productivity.
