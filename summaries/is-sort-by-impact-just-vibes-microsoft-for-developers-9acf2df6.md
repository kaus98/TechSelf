---
title: "Is \"sort by impact\" just vibes? - Microsoft for Developers"
article: "is-sort-by-impact-just-vibes-microsoft-for-developers-9acf2df6.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/is-sort-by-impact-just-vibes/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:41:14+00:00"
---

# Summary: Is "sort by impact" just vibes? - Microsoft for Developers

## Summary
Agents sorting lists by "impact" are surprisingly consistent across runs and models, though the resulting order is determined by an unstated definition the agent selects based on the context. For example, on a developer-tool backlog, impact defaults to "users reached," while on a shop list, it defaults to "revenue." The key finding is that when explicit data is provided, the agent often defaults to sorting by the largest dollar figure, even if other metrics (like reach or effort) suggest a different priority.

## Key points
- Across 1,500 runs with four models, agents consistently ranked the same list in nearly the same order.
- The agent's definition of "impact" changes based on the subject matter (e.g., reach for developer tools, revenue for shops, severity for security).
- If all items have dollar figures, the agent strongly defaults to sorting by the biggest dollar figure.
- The three "kinds of vibes" are Noise (inconsistent runs), Artifact (copying input order), and Hidden default (consistent, context-driven definition).
- Asking the agent to define impact first did not significantly improve ranking consistency; in some cases, it made it worse.
- The ranking is relatively robust to input order; reversing a list only slightly changes the full ranking.
- When data is present, agents agree on 87% to 100% of item pairs, depending on the list.
- The definition of impact is context-dependent, even when the prompt is identical across different domains.

## Why it matters
Software engineers and data practitioners should care because relying on vague prompts like "sort by impact" leads to predictable, yet context-specific, results that may not align with the intended business logic. You must define the metric to get the desired outcome.
