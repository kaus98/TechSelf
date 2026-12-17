---
title: "Beyond the Prompt: Engineering the Loop for Software Change at Scale"
article: "beyond-the-prompt-engineering-the-loop-for-software-change-at-scale-738f4f78.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/beyond-the-prompt-engineering-the-loop-for-software-change-at-scale-9ac26e3b2706?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:35:14+00:00"
---

# Summary: Beyond the Prompt: Engineering the Loop for Software Change at Scale

## Summary
Expedia Group successfully compressed an estimated two years of iOS modularization work into about three months by engineering a robust "Loop" operating model around coding agents. This system moves beyond simple prompting by integrating reusable skills, bounded sub-agents, and a defined control flow: Analyze $\rightarrow$ Decide $\rightarrow$ Act $\rightarrow$ Verify $\rightarrow$ Memory $\rightarrow$ Route $\rightarrow$ Repeat. The outcome was the ability to migrate domains autonomously, even running for over eight hours before requiring human architectural input, all while maintaining a weekly release cadence.

## Key points
- The core concept is the **Loop**: the operating model that carries progress across execution, failures, and human decisions, distinguishing it from a simple prompt or skill.
- The system was built around three north stars: preparing isolated workspaces, shortening feedback loops, and improving developer flow.
- The migration involved transforming a monolithic Shared iOS Components Stack into decoupled domains with implementation and API packages.
- The control loop sequence is: **Analyze $\rightarrow$ Decide $\rightarrow$ Act $\rightarrow$ Verify $\rightarrow$ Memory $\rightarrow$ Route $\rightarrow$ Repeat**.
- The architecture separates deterministic work (handled by the MCP) from judgment (handled by the Main Agent).
- Verification is determined by a hierarchy of builds and tests, ensuring completion only when executable evidence is green.
- Memory allows the Main Agent to reuse recorded resolutions for familiar failures, reducing the need for fresh reasoning.
- Token cost was managed by optimizing for the least expensive safe path, leveraging deterministic tooling and focused workspaces.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how to move beyond simple AI assistance to build autonomous, scalable engineering systems capable of handling complex, long-running refactoring tasks without human intervention at every step.
