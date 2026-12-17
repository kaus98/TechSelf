---
title: "How Nova helps Dropbox connect AI token spend to measurable engineering ROI"
article: "how-nova-helps-dropbox-connect-ai-token-spend-to-measurable-engineering-roi-af14df99.md"
source: "Dropbox Tech Blog"
url: "https://dropbox.tech/machine-learning/nova-helps-dropbox-connect-ai-token-spend-to-measurable-engineering-roi"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:25:58+00:00"
---

# Summary: How Nova helps Dropbox connect AI token spend to measurable engineering ROI

## Summary
Nova, Dropbox's internal platform for running AI coding agents, addresses the difficulty of connecting AI token spend to tangible engineering Return on Investment (ROI). It provides a standardized way to run tasks like testing and debugging, allowing teams to see token usage alongside code review outcomes. By tracking these metrics, Dropbox can determine where AI agents provide the most value, such as reducing rework time or accelerating feature shipping. This allows engineering leaders to strategically allocate resources and improve AI usage across the company.

## Key points
- Nova is an internal platform for running AI agents, standardizing tasks like testing, debugging, and code review.
- It allows teams to choose the right AI model for a job to balance cost and effectiveness.
- Nova runs agents in an isolated environment within the monorepo, using consistent Bazel builds and CI checks.
- The platform records token usage, whether engineers accept the change, and the time taken for review.
- Teams have reused Nova's building blocks to create over 40 internal tools (e.g., code migrations, on-call triage).
- Nova connects agent activity to pull requests, allowing reviewers to see exactly what the agent changed.
- It enables comparison of cost and quality by running different models on the same task under identical checks.
- By accounting for revision time, Nova provides a clearer picture of true cost beyond just token count.

## Why it matters
Software engineers and data practitioners should care because Nova provides the necessary infrastructure to move beyond raw token counts and quantify the true business value of AI-assisted development. This allows for data-driven decisions on where to invest AI resources for maximum engineering efficiency.
