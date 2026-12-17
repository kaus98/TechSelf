---
title: "How GitHub Copilot Fusion can save energy on coding agent tasks"
article: "how-github-copilot-fusion-can-save-energy-on-coding-agent-tasks-1f050099.md"
source: "GitHub Blog (Engineering)"
url: "https://blog.github.com/ai-and-ml/github-copilot/how-github-copilot-fusion-can-save-energy-on-coding-agent-tasks/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:23:29+00:00"
---

# Summary: How GitHub Copilot Fusion can save energy on coding agent tasks

## Summary
Copilot Fusion demonstrated significant energy efficiency while maintaining high coding performance in a new analysis with Microsoft's AI for Good Lab. Specifically, Copilot Fusion Max used an estimated 41% less energy per attempt than the runner-up (Opus 5.5 Max with Claude Code) on Terminal-Bench 4.1. This efficiency was achieved by orchestrating model calls, resulting in Copilot Fusion Max succeeding on 235 attempts (71.2%) at an estimated 471 watt-hours (Wh) per attempt.

## Key points
- Copilot Fusion orchestrates model calls, deciding which models to use and when, rather than using a single model for the entire task.
- Copilot Fusion Max achieved a 41% reduction in estimated energy per attempt compared to the runner-up (Opus 5.5 Max with Claude Code).
- Copilot Fusion Max succeeded on 235 attempts (71.2%) with an estimated energy cost of 471 Wh per attempt.
- The energy savings stemmed largely from using lower-cost models for most calls, leading to 56% fewer total tokens used per attempt than the runner-up.
- The energy equation used is $E_{\text{attempt}} = \text{PUE} \times \sum_{m} k_m \times (O_m + rF_m + r \times sC_m)$.
- The best open-weight model achieved 258 Wh per attempt, showing a trade-off between performance and energy use compared to Fusion Max.
- The analysis was conducted across 330 attempts on 66 tasks in Terminal-Bench 4.1.

## Why it matters
Software engineers and data practitioners should care because 80% of over 1,000 GitHub users expressed interest in tools that make their code more energy efficient, making resource optimization a key driver for AI adoption.
