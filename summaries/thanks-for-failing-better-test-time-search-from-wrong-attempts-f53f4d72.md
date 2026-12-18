---
title: "Thanks for Failing: Better Test-Time Search from Wrong Attempts"
article: "thanks-for-failing-better-test-time-search-from-wrong-attempts-f53f4d72.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.21487"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:20:07+00:00"
---

# Summary: Thanks for Failing: Better Test-Time Search from Wrong Attempts

## Summary
Failure Logit Extrapolation (FLEx) is a training-free, contrastive decoding algorithm designed to improve test-time search in LLMs by extrapolating token-level logits between independent and failure-conditioned sampling. Across six math, coding, and instruction-following benchmarks using eight models (4B to 235B parameters), FLEx improves solve@8 by an average of 3.3pp over independent sampling and 11.5pp over sequential sampling. This method successfully combines the diversity of independent sampling with the failure-leveraging capability of sequential revision, and it also yields higher downstream accuracy when used for rejection sampling.

## Key points
- **Method:** FLEx is a training-free, contrastive decoding algorithm that extrapolates the difference between token-level logits from a clean context ($H_c$) and a failure-conditioned context ($H_f$).
- **Contexts:** $H_c$ maintains the original problem context, while $H_f$ accumulates the problem context plus previous failed attempts and their associated verifier feedback.
- **Mechanism:** At each step, FLEx calculates the token distribution $z$ as $z = z_c + \lambda(z_c - z_f)$, then masks it using the plausibility threshold $\alpha$.
- **Performance (Average):** FLEx improves solve@8 over independent sampling by 3.3pp and over sequential sampling by 11.5pp across six benchmarks.
- **Diversity:** On four math benchmarks, FLEx increases answer diversity by 5.9pp, reaching 7.3pp on problems where all three methods fail.
- **Scaling:** FLEx's gains increase as more failed attempts are retained in the context and as more sampling budget is provided.
- **Post-Training Benefit:** When used for rejection sampling, FLEx-collected trajectories result in higher downstream accuracy than independently sampled trajectories under matched training-token budgets.

## Why it matters
Software engineers and data practitioners working with LLM inference pipelines should care because FLEx offers a simple, plug-and-play method to significantly boost model performance without requiring model retraining. It provides a direct path to better search and more diverse solutions during deployment.
