---
title: "Simulated Bootstrapped A/A tests"
article: "simulated-bootstrapped-a-a-tests-44799944.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2021/11/04/simulated-bootstrapped-aa-tests-1/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:15:11+00:00"
---

# Summary: Simulated Bootstrapped A/A tests

## Summary
The article introduces the simulated bootstrapped A/A test methodology, which is adapted from Kohavi et al. to address challenges when analyzing A/B tests on metrics with long-right-tailed skewed distributions. This method runs bootstrapped A/A tests on historical data to validate the t-test calculation before an actual A/B test. For the *hours watched* metric, the resulting p-value distribution was uniform (p-value > 0.05), indicating the metric is suitable for testing, whereas the *hours watched with outlier* metric showed a non-uniform distribution.

## Key points
- The methodology is used to deal with issues like high variance, outliers, and required split ratios in skewed metrics.
- It involves running bootstrapped A/A tests on historical data to generate a p-value distribution.
- The null hypothesis ($H_0$) for the A/A test is that the average metric in group A equals the average metric in group B.
- A valid test should yield a uniform p-value distribution, meaning a p-value $< 0.05$ should occur 5% of the time.
- Statistical tests like the Kolmogorov-Smirnov (KS) test or Chi-squared test can confirm the uniformity of the p-value distribution.
- The process requires creating a historical dataset and then repeatedly splitting it into control and treatment groups to calculate t-test p-values.
- The provided code demonstrates this using dummy metrics: *hours\_watched* (not skewed/outliers), *hours\_watched\_outlier*, and *hours\_watched\_skewed*.

## Why it matters
Data scientists and practitioners analyzing experiments on skewed metrics should care because this method provides a statistical check to ensure their t-test results are valid before committing to an A/B test design.
