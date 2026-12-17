---
title: "Transfer learning for genomic prediction in underrepresented populations"
article: "transfer-learning-for-genomic-prediction-in-underrepresented-populations-98769dd2.md"
source: "Google Research Blog"
url: "https://research.google/blog/transfer-learning-for-genomic-prediction-in-underrepresented-populations/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:29:59+00:00"
---

# Summary: Transfer learning for genomic prediction in underrepresented populations

## Summary
Transfer learning from European cohorts improves genetic risk prediction in small underrepresented populations, but this benefit diminishes as the target cohort sample size grows, particularly for traits with population-specific genetic architectures. The study evaluated eight traits across varying UK Biobank (UKB) and Biobank Japan (BBJ) sample sizes using three methods: UKB-Discovery + elastic net, Meta-analysis + elastic net, and PRS-CSx. The outcome showed that while pooling European data helps small target populations, the optimal UKB size decreases for highly population-specific traits (like HDL/LDL) at larger target sizes.

## Key points
- PRS models are used to predict disease risk from genetic variants, but historical GWAS have overwhelmingly focused on European cohorts, causing accuracy drops in non-European populations.
- The study evaluated PRS performance across eight traits (e.g., BMI, HDL, blood glucose) by varying sample sizes in UKB (European) and BBJ (Japanese).
- Three methods were tested: 1) UKB-Discovery + elastic net, 2) Meta-analysis + elastic net, and 3) PRS-CSx.
- For small target samples ($\le 15\text{k}$), pooling European data provides a significant statistical boost to prediction accuracy.
- For "conserved" traits (high genetic correlation), pooling benefits persist up to larger target sizes ($25\text{k}-40\text{k}+$).
- For "unique" traits (population-specific), the optimal UKB size is smaller and the crossover point is reached earlier.
- Meta-analysis substantially outperforms single-population discovery for population-specific traits like HDL/LDL.
- PRS-CSx requires more data than elastic net models to perform well, but it matches or exceeds the best elastic net model near $100\text{k}$ samples.

## Why it matters
Software engineers and data practitioners working on genomic AI/ML should care because these findings provide empirical guidelines on how to optimally train cross-population PRS models to ensure reliable predictive performance across diverse patient populations.
