---
title: "Real world machine learning (part 1)"
article: "real-world-machine-learning-part-1-7219fe1e.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/real-world-machine-learning-part-1/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:35:30+00:00"
---

# Summary: Real world machine learning (part 1)

## Summary
Machine learning at Jane Street involves a complex pipeline starting with collecting and storing approximately 2.3TB of daily market data. This process moves through data cleaning, exploration, leveraging domain expertise, model building, validation, and deployment, where the latter step is crucial for profitability. The outcome is the development and running of profitable trading strategies, often by combining various ML techniques, including growing use of deep learning.

## Key points
- Data collection involves building infrastructure for efficient storage and retrieval with microsecond-level accuracy.
- Data cleaning addresses issues like missing, corrupted, or misaligned raw data.
- Domain expertise informs choices regarding objective functions, approximations, and algorithms.
- Model building often requires modifying standard techniques because they rarely work out-of-the-box.
- Validation is necessary to confirm a new ML system shows high probability of outperforming previous ones.
- Deployment requires ensuring efficiency, reliability, and mitigating catastrophic prediction errors.
- Techniques used include Gaussian processes, random forests, adaptive regression splines, and genetic algorithms, with increasing focus on deep learning.
- The financial world presents complex problems, exemplified by issues like arbitrage bounds on price differences (e.g., ETF vs. basket).

## Why it matters
Software engineers and data practitioners should care because this outlines the entire MLOps lifecycle applied to a high-stakes, competitive environment like trading. It highlights that success depends not just on the model, but on the entire data-to-production pipeline.
