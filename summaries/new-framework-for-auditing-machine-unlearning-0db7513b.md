---
title: "New framework for auditing machine unlearning"
article: "new-framework-for-auditing-machine-unlearning-0db7513b.md"
source: "Google Research Blog"
url: "https://research.google/blog/new-framework-for-auditing-machine-unlearning/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:31:47+00:00"
---

# Summary: New framework for auditing machine unlearning

## Summary
A new framework, Regularized f-Divergence Kernel Tests, is introduced to confidently determine statistical differences between data distributions, specifically addressing the challenges in auditing machine unlearning. Standard two-sample testing struggles with computational expense and lacks specificity for complex anomalies, leading to potential false positives. The proposed framework uses an adaptive approach across various f-divergences, demonstrating superior performance by catching subtle errors across diverse scenarios, notably proving highly effective for differential privacy auditing.

## Key points
- The framework addresses the need to verify machine unlearning mathematically, as auditors often lack access to internal model workings.
- Standard two-sample testing is computationally expensive and loses statistical power with large, complex models.
- The framework leverages f-divergences (including Chi-squared, KL, and Hockey-stick) to pinpoint specific data shifts.
- Kernel regularization methods are used to make the calculation of these complex divergences tractable without massive compute requirements.
- The approach automatically selects the best divergence and optimal hyperparameters, eliminating the need for manual tuning and sample splitting.
- For machine unlearning, a three-sample relative test is used to measure closeness to the safe gold standard versus the original compromised model.
- The Hockey-stick divergence proved powerful for privacy auditing as it aligns with pure differential privacy foundations.
- The framework successfully outperformed previous baselines with less manual tuning across experiments on perturbed uniforms and Expo1D.

## Why it matters
Software engineers and data practitioners working on privacy-preserving AI systems should care because this framework provides a highly sensitive, flexible, and computationally efficient method to mathematically prove that data has been successfully forgotten or that a model adheres to privacy guarantees.
