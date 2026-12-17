---
title: "Variance Reduction Below the Randomization Grain"
article: "variance-reduction-below-the-randomization-grain-f8ea6a3d.md"
source: "Instacart Tech"
url: "https://tech.instacart.com/variance-reduction-below-the-randomization-grain-31719f87a7d2?source=rss----587883b5d2ee---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:35:55+00:00"
---

# Summary: Variance Reduction Below the Randomization Grain

## Summary
In marketplace settings, interference forces randomization to coarse clusters, which reduces statistical power and slows down experimentation. The article demonstrates that by exploiting the predictability of outcomes at finer grains, variance can be reduced even when experiments are run coarsely. Specifically, using order-level predictions aggregated up to the region-day grain (Order-Level CUPED) can cut variance by 18% to 40% compared to standard region-day CUPED. This leads to an average reduction in experimental runtimes by about one-third, significantly boosting experimentation velocity.

## Key points
- Interference in marketplaces (like Instacart's delivery system) requires randomization at a coarse cluster level (e.g., geographical region).
- Standard switchback designs help, but power remains an issue, leading to long experiment durations.
- CUPED (Controlled Experiment Using Pre-treatment Covariates) reduces variance by subtracting predictable noise from the outcome metric.
- Standard CUPED is constrained to the coarse randomization level (region-day), yielding 5% to 10% variance reduction.
- The proposed method, Order-Level CUPED, trains a model on order-specific features ($\hat{y}_i = g(z_i)$) and aggregates these predictions ($\hat{Y}_k$) for the CUPED adjustment.
- A crucial caution is that all features used in the order-level model must be unaffected by the treatment to avoid introducing bias.
- The method is applicable to any setting where the unit of observation is finer than the unit of randomization (e.g., social networks, ad auctions).
- Testing the method involves a placebo mean difference test on the aggregated prediction ($\hat{Y}_k$) to check for feature contamination.

## Why it matters
Software engineers and data practitioners working on large-scale marketplaces should care because this technique provides a direct, powerful method to accelerate the pace of product decision-making by drastically reducing the time required to run statistically significant experiments.
