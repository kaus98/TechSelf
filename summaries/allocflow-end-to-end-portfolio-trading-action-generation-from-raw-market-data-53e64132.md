---
title: "AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data"
article: "allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.19937"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:51:40+00:00"
---

# Summary: AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

## Summary
AllocFlow is an end-to-end flow-matching framework designed to directly generate coordinated, simultaneous portfolio allocations from raw multi-asset market histories. It employs a cross-asset flow Transformer conditioned on temporal market representations, utilizing a two-stage training scheme: strategy-supervised imitation followed by group-relative reinforcement learning (RL). On hourly cryptocurrency perpetual futures, RL refinement boosted the annualized net return from 27.79% to 51.38% and the Calmar ratio from 0.955 to 4.043, achieving a Calmar ratio of 4.90 on subsequent unseen data.

## Key points
- AllocFlow generates continuous, signed position weights jointly across all instruments using a cross-asset flow Transformer.
- The framework is end-to-end, mapping raw market histories directly to executable target weights without intermediate forecasts or optimizers.
- Training involves two stages: Imitation Learning (IL) to shape a structured distribution of candidate portfolios based on a teacher strategy.
- Group-relative RL refines these joint decisions using portfolio-level financial rewards and a frozen policy reference.
- On hourly crypto perpetual futures, the IL policy achieved a Calmar ratio of 0.955, which RL improved to 4.043.
- AllocFlow surpassed the teacher strategy on every metric, reaching a Calmar ratio of 4.90 on six months of unseen 2026 data.
- The model pipeline uses a frozen encoder (Kronos) to condense raw OHLCV market data into allocation state tokens.

## Why it matters
Software engineers and data practitioners in quantitative finance should care because AllocFlow provides a complete, generative solution for portfolio construction, moving beyond decoupled signal forecasting to directly optimize executable trading actions.
