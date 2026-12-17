---
title: "Zalando Engineering Blog - Scaling Reliable Experimentation in a Two-Sided AdTech Marketplace: ZMS Budget Split"
article: "zalando-engineering-blog-scaling-reliable-experimentation-in-a-two-sided-adtech--8fec62ad.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/09/scaling-reliable-experimentation-in-two-sided-adtech-marketplace.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:46:55+00:00"
---

# Summary: Zalando Engineering Blog - Scaling Reliable Experimentation in a Two-Sided AdTech Marketplace: ZMS Budget Split

## Summary
This article details how Zalando addressed statistical validity issues in its two-sided AdTech marketplace experimentation by implementing Budget Split and Orthogonal Concurrency. The core problem is Cannibalization Bias, where variants drawing from a shared budget interfere with each other's performance. By creating isolated budget pools, Zalando successfully scaled its experimentation from 8 tests in 2023 to over 60 tests in 2025, enabling more frequent and reliable decision-making.

## Key points
- **Cannibalization Bias:** Occurs when variants in an A/B test deplete a shared budget, artificially depressing the performance of the other variant.
- **Budget Split:** Allocates separate budget pools to each experiment variant, creating isolated "universes" by partitioning campaigns upstream.
- **Orthogonal Concurrency:** Allows multiple experiments to run simultaneously by splitting a single campaign budget into multiple orthogonal buckets (e.g., 1A2A, 1A2B, 1B2B).
- **SUTVA Violation:** The core assumption of no interference between variants is violated in the shared budget environment of retail media.
- **Residual Violations:** Monitoring is required for algorithmic steering, pre-experiment ML effects (pCTR/pCVR training contamination), and manual operational interventions.
- **Scaling Result:** Experiment volume increased from 8 tests (2023) to over 60 tests (2025) due to improved isolation and concurrency.

## Why it matters
Software engineers and data practitioners working in complex, multi-variant systems (like ad tech or e-commerce) must care because these techniques are prerequisites for trusting experimental results and scaling innovation velocity.
