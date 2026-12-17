---
title: "When Can You Ship on Offline Evals Alone?"
article: "when-can-you-ship-on-offline-evals-alone-1767b9e8.md"
source: "Spotify Engineering"
url: "https://engineering.atspotify.com/2026/11/when-can-you-ship-on-offline-evals-alone/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:41:43+00:00"
---

# Summary: When Can You Ship on Offline Evals Alone?

## Summary
The article explores the conditions under which product teams can confidently make shipping decisions based solely on offline evaluations, bypassing time-consuming A/B tests. The core requirement is bounding the risk of shipping a change that harms the online metric by knowing the conditional distribution of the true online treatment effect given the observed offline eval effect. A key challenge is that naive estimators can severely underestimate the true relationship strength, such as reporting 24% when the true value is 60%. By constructing a decision gate based on the estimated correlation, teams can decide to ship, kill, or defer to an A/B test, provided strong assumptions about data homogeneity and measurement error are met.

## Key points
- The goal is to bound the risk of shipping a change that harms the online metric using only offline eval results.
- A simplified working model assumes paired, homogeneous data following a bivariate normal distribution with known, independent measurement errors.
- A naive estimator for the squared correlation ($R^2$) is attenuated by measurement errors, potentially leading to significant underestimation (e.g., 24% observed vs. 60% true).
- A decision gate is constructed where thresholds on the offline eval effect dictate the action: ship, kill, or A/B test.
- The strength of the surrogate relationship dictates the required evidence; weaker relationships demand stronger signals from the offline eval.
- A major pitfall is dataset heterogeneity, where pooling data from different change classes can create spurious strong relationships (Simpson's paradox).
- LLM-as-judges bias is manageable if the bias is independent of the treatment arm, as it cancels out when calculating the treatment effect difference.

## Why it matters
Software engineers and data practitioners building LLM-based products should care because this framework allows for significantly faster iteration cycles by enabling decisions to be made without waiting for lengthy A/B test results.
