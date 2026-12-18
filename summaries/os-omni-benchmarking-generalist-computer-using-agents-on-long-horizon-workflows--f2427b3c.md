---
title: "OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms"
article: "os-omni-benchmarking-generalist-computer-using-agents-on-long-horizon-workflows--f2427b3c.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.34232"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:11:24+00:00"
---

# Summary: OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms

## Summary
OS-OMNI is a new live, cross-platform benchmark designed to evaluate generalist computer-using agents on complex, long-horizon workflows across multiple operating systems. The first release (v1) contains 48 tasks per platform and 12 cross-platform workflows, requiring an average of 67.54 interaction steps for humans. The strongest evaluated agent, Claude Opus 5.5, achieved 68.5% average success on v1, falling short of the human reference of 77.3% by 8.8 points, indicating agents are not yet robust across all platforms.

## Key points
- OS-OMNI evaluates agents across Windows, Ubuntu, macOS, iOS, Android, and Web environments.
- The benchmark is released in versioned waves of 300 tasks, with v1 featuring 48 tasks per platform and 12 cross-platform workflows.
- Human completion of OS-OMNI tasks requires 67.54 interaction steps and 200.97 seconds.
- The evaluation is based on final-state correctness, not intermediate visual progress.
- On v1, Claude Opus 5.5 achieved 68.5% average success, compared to 77.3% for humans.
- Performance is highly uneven; frontier models exceed humans on Linux, but trail by over 25 points on iOS and macOS.
- The environment supports controlled service-backed applications (e.g., cart, budget, calendar).

## Why it matters
Software engineers and data practitioners working on agentic systems should care because OS-OMNI provides a rigorous, standardized testbed to determine if their models can handle real-world, multi-platform, stateful tasks beyond isolated GUI actions.
