---
title: "Measure Less to Learn More: Using Fewer, Higher-quality Metrics to Capture What Matters"
article: "measure-less-to-learn-more-using-fewer-higher-quality-metrics-to-capture-what-ma-d301b841.md"
source: "Discord Engineering"
url: "https://discord.com/blog/measure-less-to-learn-more-using-fewer-higher-quality-metrics-to-capture-what-matters"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:50:10+00:00"
---

# Summary: Measure Less to Learn More: Using Fewer, Higher-quality Metrics to Capture What Matters

## Summary
The article argues that organizations should prioritize measuring fewer, high-quality metrics rather than accumulating an ever-growing list due to "Metrics FOMO." While more metrics increase coverage, they exacerbate the multiple comparisons problem, leading to higher false positive rates and reduced recall when using corrections like Benjamini-Hochberg (BH). Simulations showed that reducing metrics improves both false alarm rates (e.g., from 93% at 50 metrics to near 5% with BH) and recall. The outcome is a stronger ability to confidently detect true signals by focusing on distinct, high-impact measurements.

## Key points
- The core issue is the trade-off between coverage (measuring many things) and recall (detecting true effects) when using multiple metrics.
- Applying Benjamini-Hochberg (BH) correction controls the False Discovery Rate (FDR) at or below 5% but reduces recall.
- Simulations demonstrated that increasing metrics from 5 to 50 caused the uncorrected false alarm rate to climb from $\approx 23\%$ to $93\%$, while BH recall dropped from $\approx 80\%$ to $30\%$.
- Initial steps involved standardizing metrics using 7-day lookback windows (7d).
- Metric correlation analysis helps identify pairs of metrics that move similarly, suggesting consolidation candidates.
- Principal Component Analysis (PCA) was used to quantify redundancy, showing that a few components capture a large proportion of variance (e.g., PC1 explains $\approx 63\%$ of variance).
- Future directions include using Empirical Bayes to estimate informative priors and automating redundancy detection.

## Why it matters
Software engineers and data practitioners should care because this framework provides a data-driven methodology for curating their experiment metrics, allowing them to move away from metric overload toward actionable, high-signal insights.
