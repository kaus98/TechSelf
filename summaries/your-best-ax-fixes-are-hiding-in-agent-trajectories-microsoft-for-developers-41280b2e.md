---
title: "Your best AX fixes are hiding in agent trajectories - Microsoft for Developers"
article: "your-best-ax-fixes-are-hiding-in-agent-trajectories-microsoft-for-developers-41280b2e.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/your-best-ax-fixes-are-hiding-in-agent-trajectories/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:45:19+00:00"
---

# Summary: Your best AX fixes are hiding in agent trajectories - Microsoft for Developers

## Summary
Agent evaluation scores only confirm task completion, but the agent trajectory—the record of every step—reveals where agents struggle. In one evaluation of Dev Proxy, five successful runs generated trajectories showing 15 problems, with each run consuming 29 to 39 requests and up to 1.2 million tokens. By analyzing these trajectories, engineers can identify specific issues like incorrect URL guessing, missing feature documentation, and outdated search results. This analysis allows for targeted fixes to improve agent performance beyond simple pass/fail metrics.

## Key points
- **URL Guessing:** Agents often predict and fetch incorrect URLs (e.g., `.../technical-reference/api` instead of `.../technical-reference/proxy-api`), leading to wasted steps and tokens.
- **Probing Shortfalls:** If help output only states what's wrong (e.g., a 400 error requiring a format field), the agent must guess valid inputs (e.g., `pem`, `crt`, `der`).
- **Reinventing Workarounds:** Agents build features themselves when the product lacks them (e.g., polling for report completion or searching DLLs for plugin names).
- **Memory Gaps:** Agents fill knowledge gaps from training data, which can lead to successful but unverified code if the docs don't cover the integration point.
- **Trusting Search:** Agents rely on search index snapshots, meaning outdated content can cause failures long after the source has been fixed.
- **Default Assumptions:** Agents take help text literally; if an option is on by default, the agent may never explicitly pass the value to turn it off.

## Why it matters
Software engineers and data practitioners should care because relying solely on evaluation scores hides significant inefficiencies and fragility in agent interactions. Analyzing trajectories provides the granular data needed to proactively fix product gaps before they cause failures in production or CI environments.
