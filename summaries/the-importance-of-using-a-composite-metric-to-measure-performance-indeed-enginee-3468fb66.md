---
title: "The Importance of Using a Composite Metric to Measure Performance - Indeed Engineering Blog"
article: "the-importance-of-using-a-composite-metric-to-measure-performance-indeed-enginee-3468fb66.md"
source: "Indeed Engineering"
url: "https://engineering.indeedblog.com/blog/2024/01/composite-web-performance-metric/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:25:17+00:00"
---

# Summary: The Importance of Using a Composite Metric to Measure Performance - Indeed Engineering Blog

## Summary
Indeed has historically relied on single performance metrics to gauge user experience, but this approach leads to degraded performance and wasted effort because it lacks context. Metrics like JSV Delay, domContentLoadEnd, and Largest Contentful Paint (LCP) each capture different aspects of page loading. The key outcome is that a composite metric is necessary to holistically measure user perception, as no single metric can capture the entire complex page lifecycle.

## Key points
- **JSV Delay:** Measured when main JavaScript executes; failed to capture third-party content impact or true usability.
- **domContentLoadEnd:** Fires when HTML is parsed and deferred scripts download/execute; improved overall view but missed async scripts and interactivity.
- **Largest Contentful Paint (LCP):** Measures when the most important content is seen; a Google-recommended metric capturing perceived performance, but lacks support on some browsers and doesn't guarantee interactivity.
- **Single Metric Problem:** Holistic performance cannot be captured by one data point, leading to observability gaps.
- **Context Loss:** Single metrics remove context, meaning improvements in one area might be masked or ignored (e.g., improving LCP while TTI remains slow).
- **Degradation Risk:** Focusing on one metric often causes unintended degradation in others, even if the primary metric improves.

## Why it matters
Software engineers and data practitioners should care because relying on single metrics creates an observability gap, leading to incorrect assumptions about performance and potentially driving engineering efforts toward improvements that don't actually benefit the user experience.
