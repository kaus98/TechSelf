---
title: "LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?"
article: "looptitan-what-does-parameter-revisit-buy-a-mixture-of-experts-6aecee1c.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.34821"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:06:08+00:00"
---

# Summary: LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?

## Summary
Parameter revisit in Looped Mixture-of-Experts (MoE) architectures, which revisits layer parameters across depths to increase effective depth without adding parameters, buys almost nothing on its own when compared to non-revisit controls. The primary gains come from the network shape change (deeper, narrower stack with finer experts) and residual scaling. Specifically, under Muon, a standard MoE adopting the non-revisit control matches the state-of-the-art looped recipe, and even when adding compute, a deeper control achieves 90.2% of the gain seen with one extra revisit.

## Key points
- Parameter revisit itself buys almost nothing when compared to non-revisit controls at matched budgets.
- The main gains in looped MoE come from network shape (deeper, narrower stack with finer experts) and residual scaling.
- Under AdamW, the non-revisit control retains the full recipe gain (e.g., 7.0 mBPB loss reduction vs. 6.3 mBPB for looped MoE).
- Under Muon, the gain from residual scaling disappears, and the non-revisit control retains the full recipe gain (e.g., 3.2 mBPB loss reduction).
- Beyond matched budgets, one extra visit gains more than doubling the experts, but a deeper non-revisit control obtains 90.2% of that gain.
- The proposed **LoopTitan-Base** matches the state-of-the-art looped recipe under Muon without revisit or residual scaling.
- The core argument is that revisit offers a freedom MoE already possesses: trading experts for depth at fixed parameters.

## Why it matters
Software engineers and data practitioners should care because this research provides a crucial baseline (**LoopTitan-Base**) for evaluating looped MoE designs, showing that much of the perceived benefit is structural, not purely due to revisiting.
