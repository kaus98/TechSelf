---
title: "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills"
article: "from-my-robot-to-yours-turning-local-experience-into-transferable-robot-skills-97ca760e.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.17072"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:01:05+00:00"
---

# Summary: From My Robot to Yours: Turning Local Experience into Transferable Robot Skills

## Summary
OpenSauce introduces a framework to transfer robot development experience from one agent/robot setup to another by distilling it into explicit, platform-agnostic *task skills* rather than relying solely on model weights. The framework separates these skills from platform-bound *environment MCPs* (Model Context Protocols) and was evaluated across sim-to-sim, sim-to-real, and real-to-real transfers. Skills significantly reduce adaptation time by 33.5–46.5% and token use by 29.8–47.7%, while boosting mean test success from 41.1% to 93.3% in sim-to-sim transfer. This suggests explicit skills are a promising complement to model weights, enabling rapid, data-free adaptation.

## Key points
- **OpenSauce:** A framework and sharing platform for distilling and sharing robot skills.
- **Task Skills:** Explicit, platform-agnostic representations of solved tasks (the "recipe").
- **Environment MCPs:** Interfaces describing the specific capabilities and limits of a platform (the "kitchen").
- **Transfer Modes:** Evaluated across sim-to-sim, sim-to-real, and real-to-real transfers.
- **Performance Gains:** Skills reduce adaptation time by 33.5–46.5% and token use by 29.8–47.7%.
- **Success Rates:** Mean test success increases from 41.1% to 93.3% (sim-to-sim) and 30.0% to 94.4% (real-to-real).
- **Superiority:** OpenSauce transfers better across platforms (100% mean success vs. $\leq 61.3\%$ for learned models) and generalizes better under scene perturbations (83.3% vs. $\leq 70.7\%$).
- **Cost Efficiency:** A low-cost open-weight model can reduce estimated adaptation cost by 73.9% while maintaining high success.

## Why it matters
Software engineers and data practitioners working on robotics should care because OpenSauce provides a mechanism to rapidly reuse learned solutions across different robotic embodiments or environments without needing extensive retraining or new demonstrations.
