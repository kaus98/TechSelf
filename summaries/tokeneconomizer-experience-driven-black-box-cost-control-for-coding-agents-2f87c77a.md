---
title: "TokenEconomizer: Experience-Driven Black-Box Cost Control for Coding Agents"
article: "tokeneconomizer-experience-driven-black-box-cost-control-for-coding-agents-2f87c77a.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2610.22732"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:10:03+00:00"
---

# Summary: TokenEconomizer: Experience-Driven Black-Box Cost Control for Coding Agents

## Summary
TokenEconomizer introduces an external, experience-driven controller to reduce the high token costs incurred by coding agents during long-horizon software engineering tasks. The controller adaptively determines which operational micro-skills to inject, which tools to prune, and when to intervene in unproductive failure loops based on execution traces. Across Claude Code, Codex, and GitHub Copilot CLI, TokenEconomizer reduces the average token cost by 18.4–30.9% while maintaining comparable task success, demonstrating adaptive black-box cost control is a viable approach.

## Key points
- TokenEconomizer acts as an external controller, treating coding agents as black boxes without modifying model weights or agent-loop code.
- It optimizes cumulative token cost across a sequence of tasks within a shared environment (e.g., a code repository).
- The controller determines three key policies: injecting operational micro-skills, pruning irrelevant tools, and intervening in failure loops.
- On SWE-Bench, TokenEconomizer reduces mean per-task cost by 18.4–30.9% while improving Pass@1 in 4 of 5 agent–model settings.
- Cost savings are consistent across every repository under every tested agent–model setting.
- Fixed strategies (RTK, Serena, RepoMap) show mixed repository-level cost changes, motivating adaptive control.
- Three sources of cost headroom were identified: repeated operational actions, unused loaded tools, and disproportionate cost from failed trajectories.

## Why it matters
Software engineers and data practitioners using frontier coding agents should care because TokenEconomizer provides a robust, plug-and-play method to significantly cut operational costs without sacrificing task quality.
