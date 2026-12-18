---
title: "Does batch size matter?"
article: "does-batch-size-matter-ee425bf0.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/does-batch-size-matter/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:07:38+00:00"
---

# Summary: Does batch size matter?

## Summary
Batch size in Stochastic Gradient Descent (SGD) mostly does not matter, provided it is not excessively large, although this perception often arises from expressing SGD using averaged gradients rather than summed gradients. Empirical evidence from Smith and Le supports the notion that test performance is a function of "temperature" ($\tau$) rather than batch size ($B$) when $\epsilon$ is fixed. The key scaling rule derived is $\tau \propto 1/N$, which implies $B \propto \epsilon N$, suggesting that the optimal batch size scales linearly with the learning rate ($\epsilon$) and the training set size ($N$).

## Key points
- SGD can be written as $\theta_{new} = \theta_{old} - \epsilon g_{avg}$ (averaged gradient) or $\theta_{new} = \theta_{old} - \tau g_{sum}$ (summed gradient), where $\epsilon/B = \tau$.
- Test performance appears to be a function of temperature ($\tau$), suggesting $B$ doesn't matter much when $\tau$ is fixed.
- The relationship $B \propto \epsilon N$ is derived from treating SGD as a sampler, leading to the scaling rule $\tau \propto 1/N$.
- For burn-in, the optimal initial temperature should probably not vary much with $N$, even though the long-term optimal temperature follows $\tau \propto 1/N$.
- When using momentum, the rule $B \propto \epsilon N/(1-\mu)$ is expected, where $\mu$ is the momentum decay per point.
- For algorithms like RMSProp and Adam, indifference to batch size is expected if the algorithms are stated in terms of per-point gradient standard deviations.

## Why it matters
Software engineers and data practitioners should care because understanding the role of batch size allows them to choose $B$ based on factors other than just optimization performance (like hardware constraints or batch normalization needs) by focusing on the temperature ($\tau$).
