---
title: "EponaX: Recipes for Training and Deploying World-Action Models in the Real World"
article: "eponax-recipes-for-training-and-deploying-world-action-models-in-the-real-world-d9e6bde3.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.35081"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:00:17+00:00"
---

# Summary: EponaX: Recipes for Training and Deploying World-Action Models in the Real World

## Summary
EponaX is a world-action model designed for onboard autonomous driving planning, which processes multi-camera visual history and structured navigation inputs. It is trained on approximately 35K hours of driving videos, achieving 92.5 PDMS on NAVSIM v1 and 91.8 EPDMS on NAVSIM v2 navtest. In real-world deployment in Shanghai, it sustains 10 Hz planning over 240 km, averaging 3–5 safety-related interventions per 100 km.

## Key points
- **Inputs:** Multi-View Visual History (T0 ~ T-2) and Structured Navigation (e.g., 320 m Turn Right).
- **Representation:** Combines asymmetric tokenization (more tokens for front view) with semantically aligned navigation tokens.
- **Training Supervision:** Predicts future RGB, depth, and semantics up to 20 seconds ahead, guiding the shared temporal backbone.
- **Action Generation:** Uses **TrajLoop** to update block-local conditions iteratively, refining the trajectory hypothesis as it evolves.
- **Performance (NAVSIM):** Achieves 92.5 PDMS (v1) and 91.8 EPDMS (v2 navtest) after GRPO.
- **Performance (Real-World):** Achieves 48.3 EPDMS on NAVSIM v2 navhard.
- **Deployment:** Runs onboard at 10 Hz over $\approx 240 \text{ km}$ across four urban routes in Shanghai.
- **Data:** Trained on $\approx 35\text{K}$ hours of driving videos, covering various characteristics like Straight (27%), Right Turn (19%), and Fork (11%).

## Why it matters
Software engineers and data practitioners in autonomous systems should care because EponaX provides a highly performant, compact, and deployable framework for translating complex visual and navigational context directly into real-time driving decisions.
