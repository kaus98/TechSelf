---
title: "ConvApparel: Measuring and bridging the realism gap in user simulators"
article: "convapparel-measuring-and-bridging-the-realism-gap-in-user-simulators-87907835.md"
source: "Google Research Blog"
url: "https://research.google/blog/convapparel-measuring-and-bridging-the-realism-gap-in-user-simulators/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:05:14+00:00"
---

# Summary: ConvApparel: Measuring and bridging the realism gap in user simulators

## Summary
ConvApparel introduces a new human-AI conversation dataset and a comprehensive evaluation framework to quantify the "realism gap" in LLM-based user simulators. The dataset comprises over 4,000 human-AI conversations in the apparel domain, collected using a dual-agent protocol involving "Good" and "Bad" agents. The three-pillar framework (statistical alignment, human-likeness score, and counterfactual validation) demonstrated that while data-driven simulators perform well, counterfactual validation proves their robustness, showing they can realistically adapt to unseen, frustrating scenarios.

## Key points
- **ConvApparel Dataset:** Contains over 4,000 human-AI multi-turn conversations (nearly 15,000 turns) in the apparel domain.
- **Dual-Agent Protocol:** Participants interacted with either a "Good" (helpful) or "Bad" (unhelpful/tangential) agent.
- **Three-Pillar Framework:** Used to assess simulator fidelity: Population-level statistical alignment, Human-likeness score (HLS), and Counterfactual validation.
- **Counterfactual Validation:** Tests a simulator's ability to adapt to unexpected, out-of-distribution assistant behavior (e.g., interacting with the "Bad" agent).
- **Simulator Types Tested:** Prompted, In-Context Learning (ICL), and Supervised Fine-Tuning (SFT) simulators built on the Gemini model family.
- **Key Finding (HLS):** The trained discriminator confidently identified nearly all simulated conversations as synthetic.
- **Key Finding (Counterfactual):** ICL and SFT simulators realistically shifted behavior (increased frustration) when interacting with the "Bad" agent, unlike the prompted baseline.

## Why it matters
Software engineers and data practitioners working on Conversational Recommender Systems (CRSs) should care because this research provides the necessary tools to rigorously measure if their AI testers are realistic enough to prevent poor real-world performance.
