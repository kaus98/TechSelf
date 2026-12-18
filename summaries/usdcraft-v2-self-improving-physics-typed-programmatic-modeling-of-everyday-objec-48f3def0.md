---
title: "USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation"
article: "usdcraft-v2-self-improving-physics-typed-programmatic-modeling-of-everyday-objec-48f3def0.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.03411"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:21:42+00:00"
---

# Summary: USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation

## Summary
USDCraft v2 introduces self-improving physics-typed programmatic modeling for generating simulation-ready everyday objects, addressing limitations in existing generators that struggle with mixed-part stability. It employs a self-improving loop that uses in-simulation validation (running everyday actions in Isaac Sim) to drive improvements in stability rules and simulation-free validation. Experiments on the DailyAct benchmark show USDCraft v2 generates more stable and functional objects, and the self-improvement loop successfully transfers improvements to unseen objects and liquids.

## Key points
- Formulates everyday-object generation as self-improving physics-typed programmatic modeling using a coding agent.
- Builds a self-improving loop that applies fixes to the harness system, benefiting all subsequent object generations.
- Improves three modules: stability rules (setting solver parameters from material/geometry), simulation-free validation (static physical validity checks), and in-simulation validation.
- Represents objects by writing executable part programs where parts are typed (rigid body, rod, shell, or volume) and coupled.
- Evaluated on DailyAct, a benchmark of 60 objects tested under everyday actions (pressing, folding, hanging, squeezing).
- Achieves 90.0% action success rate on deformable objects, compared to at most 50.1% for prior generators.
- The self-improvement loop alone raises action success on unseen test objects from 64.4% to 76.4%.
- Policies trained on USDCraft v2 assets transfer to a real robot with 65% to 85% success.

## Why it matters
Software engineers and data practitioners focused on robotics simulation should care because USDCraft v2 provides a robust, scalable method for generating complex, physically accurate assets that perform well in simulation and transfer effectively to real-world robots.
