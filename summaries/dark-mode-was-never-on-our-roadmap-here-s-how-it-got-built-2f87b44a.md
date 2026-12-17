---
title: "Dark mode was never on our roadmap. Here’s how it got built."
article: "dark-mode-was-never-on-our-roadmap-here-s-how-it-got-built-2f87b44a.md"
source: "Medium Engineering"
url: "https://medium.engineering/dark-mode-was-never-on-our-roadmap-heres-how-it-got-built-b8e0a54c1d12?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:53:07+00:00"
---

# Summary: Dark mode was never on our roadmap. Here’s how it got built.

## Summary
Medium successfully implemented dark mode, a feature that had been on the roadmap for years despite reader demand. The implementation was achieved by adhering to three guardrails: keeping the project safe, small, and concrete, which allowed a single engineer to drive it without disrupting existing product work. The key technical hurdle overcome was eliminating the "flash of white" by refactoring color tokens to use the CSS `light-dark()` function, enabling the browser to choose the theme before the first paint. This resulted in a seamless dark theme experience across the platform.

## Key points
- The project was driven by an engineer taking initiative to close a gap in the roadmap, starting as a proof of concept.
- **Guardrails:** The implementation prioritized being safe (not neglecting priorities or disturbing UX), small (small tickets and easy-to-review PRs), and concrete (providing tangible results to drive conversation).
- The initial challenge involved safely deploying the feature across the entire front-end codebase.
- Dark mode was initially deployed behind a feature flag using Statsig, temporarily splitting the edge cache in two.
- The "flash of white" was addressed by refactoring hard-coded color tokens to use the CSS `light-dark()` function and declaring `color-scheme: light dark;`.
- The final remaining issues involved pages that hard-coded colors instead of using tokens, or pulling colors from other sources.

## Why it matters
Software engineers and data practitioners should care because this case study demonstrates how to successfully ship a large, highly requested feature by breaking it down into manageable, low-risk components. It provides a practical blueprint for tackling "someday projects" that get perpetually sidelined.
