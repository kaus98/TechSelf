---
title: "Leveraging PyFixest for High-Cardinality Marketplace Modeling at Instacart"
article: "leveraging-pyfixest-for-high-cardinality-marketplace-modeling-at-instacart-a1ecdc06.md"
source: "Instacart Tech"
url: "https://tech.instacart.com/leveraging-pyfixest-for-high-cardinality-marketplace-modeling-at-instacart-3913df91a04b?source=rss----587883b5d2ee---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:44:56+00:00"
---

# Summary: Leveraging PyFixest for High-Cardinality Marketplace Modeling at Instacart

## Summary
The article addresses the computational intractability of standard Ordinary Least Squares (OLS) regression when controlling for high-cardinality fixed effects in marketplace modeling, such as at Instacart. The core problem stems from the $O(k^3)$ complexity of inverting the Gram matrix, which explodes as the number of predictors ($k$) increases. Instacart leverages the Frisch-Waugh-Lovell (FWL) theorem and the Method of Alternating Projections (MAP) via packages like Pyfixest to bypass these limitations, resulting in efficient processing speed, memory efficiency, and precise estimator calculation.

## Key points
- Standard OLS complexity for matrix inversion is $O(k^3)$, which becomes prohibitive with high-cardinality fixed effects (e.g., 1,000 regions leading to nearly a billion times increase in compute time).
- Instacart uses Geo:Time Switchback and Static-Geo experiment designs to manage treatment spillage in Marketplace analysis.
- The FWL theorem allows for the separation of $\beta$ estimates, enabling the reduction of the Gram matrix size by demeaning variables, effectively dispensing with dummy variables.
- The Method of Alternating Projections (MAP) is introduced as a solution to handle the complexities of multiple fixed effects after applying demeaning.
- Pyfixest and Fixest implement the FWL theorem and MAP to achieve efficient, non-stochastic estimation.
- While demeaning is powerful, it necessitates MAP to handle multiple fixed effects and affects how standard errors are obtained.

## Why it matters
Software engineers and data practitioners working on large-scale modeling, especially in areas with many categorical variables (like e-commerce or ride-sharing), should care because these techniques allow them to move beyond computationally intractable models without resorting to stochastic gradient descent or iterative methods.
