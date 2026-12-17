---
title: "Can you use autoregressive diffusion to generate market data?"
article: "can-you-use-autoregressive-diffusion-to-generate-market-data-8dd66e73.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/can-you-use-autoregressive-diffusion-to-generate-market-data/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:44:43+00:00"
---

# Summary: Can you use autoregressive diffusion to generate market data?

## Summary
Autoregressive diffusion models can be successfully applied to generate market data, which exhibits characteristics of both continuous and discrete processes. The research intern found that while standard DDPMs were unstable, a flow-matching approach combined with "atom smoothing" yielded strong results. The model demonstrated realistic sample generation when compared against real data, showing improved marginal distributions and high discriminative power in one-step predictions.

## Key points
- The model generates market data events (e.g., trade, order, cancel) autoregressively by predicting features for the next event.
- An encoder-diffuser architecture using a causally masked transformer was employed, conditioned via AdaLN.
- Flow matching performed significantly better than DDPM, which suffered from exploding denoising trajectories under the tested configuration.
- The primary challenge addressed was market data's hybrid nature (continuous snapshots, discrete evolution), characterized by sharp feature distributions.
- Initial attempts involved fracturing event-kind classes (e.g., breaking BBO changes into 20 classes) to explicitly model discontinuities.
- "Atom smoothing" was a key technique to sculpt the true, spiky distribution by smoothing it and then re-introducing the probability mass at sharp points.
- Results showed the model achieved better marginal distributions compared to the true data, quantified by Total Variational (TV) divergence.
- The model was validated by a classifier that could distinguish between model-generated and real events, and it successfully produced autoregressive rollouts.

## Why it matters
Software engineers and data practitioners in quantitative finance should care because this work provides a robust framework for moving beyond point estimates to synthesize entire sequences of market events. It offers a path to generating highly textured, realistic market simulations for backtesting and stress testing.
