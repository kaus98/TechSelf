---
title: "ClickWise: From Target Presence to Actionability in GUI Grounding"
article: "clickwise-from-target-presence-to-actionability-in-gui-grounding-9c5ff406.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11116"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:54:44+00:00"
---

# Summary: ClickWise: From Target Presence to Actionability in GUI Grounding

## Summary
ClickWise introduces a new benchmark to evaluate GUI grounding by focusing on actionability—whether a click will actually work—beyond just target presence. The benchmark comprises 3,473 instruction-screenshot pairs from 97 real applications, testing four states: Actionable, Missing, Blocked, and Disabled. The study found that while specialized models refuse up to 42% of Missing instructions, they only refuse 2% of Blocked or Disabled ones, revealing a grounding-judgment gap. By applying training-free *Ground-then-Judge*, the average performance across 15 models improved from 56.1 to 75.7.

## Key points
- ClickWise evaluates grounding on actionability: a target must be visible, reachable, and enabled to be considered actionable.
- The benchmark consists of 3,473 instruction-screenshot pairs sourced from 97 real applications.
- It tests four states: Actionable (click), Missing (not visible), Blocked (not reachable), and Disabled (not enabled).
- GUI-specialized models refuse up to 42% of Missing instructions but only $\le 2\%$ of Blocked or Disabled ones.
- The grounding-judgment gap is observed, where models judge better than they ground (e.g., specialized models reject 54.3% of non-actionable clicks when asked to judge).
- Training-free *Ground-then-Judge* improves the mean overall score from 56.1 to 75.7 across 15 models.
- ClickWise includes evaluation for actionability recovery (e.g., closing a dialog).

## Why it matters
Software engineers and data practitioners working on GUI agents should care because ClickWise provides a more realistic evaluation standard, exposing the true limitations of models beyond simple target presence. This allows for the application of techniques like *Ground-then-Judge* to significantly boost decision-making accuracy.
