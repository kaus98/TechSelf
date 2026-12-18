---
title: "ReEmbody: Cross-Embodiment Robot Learning via Zero-Shot Data Transfer"
article: "reembody-cross-embodiment-robot-learning-via-zero-shot-data-transfer-e278513d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11007"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:13:53+00:00"
---

# Summary: ReEmbody: Cross-Embodiment Robot Learning via Zero-Shot Data Transfer

## Summary
ReEmbody is a framework that enables zero-shot cross-embodiment data transfer, converting demonstrations from one robot into usable training data for a different robot without collecting new task demonstrations. It achieves this by binding predefined task-family relation contracts to reconstructed source objects and extracting contact and timing evidence via source replay. The framework guides an LLM agent to develop controllers, which are then refined using measured task and physical feedback, resulting in synchronized target-camera observations and actions. Across three tasks on two real robots, policies fine-tuned on transferred data achieved 78.3–85.0% mean success, and across 16 RoboTwin 2.0 pairs, it reached 67.7% controller success.

## Key points
- ReEmbody converts source demonstrations into real-ready training data for new embodiments without collecting target demonstrations.
- It uses predefined task-family relation contracts bound to reconstructed source objects to preserve task relations and interaction order.
- Source replay extracts crucial evidence, including contact and timing information, to guide target execution.
- An LLM agent develops initial target controllers, which are refined using measured task and physical feedback.
- Admitted executions are rendered in a target workspace model, producing synchronized target-camera observations paired with target actions.
- On three tasks across two real robots, policies achieved 78.3–85.0% mean success without further real-world training.
- Across 16 RoboTwin 2.0 task–body pairs, ReEmbody achieved 67.7% controller success and 51.8% learned-policy success.
- These results surpass the RoboTwin code-generation baseline (50.9% controller success and 33.3% learned-policy success).

## Why it matters
Software engineers and data practitioners working with multi-robot systems or robotics simulation should care because ReEmbody provides a scalable method to leverage existing data across diverse hardware platforms, significantly reducing the need for costly, time-consuming target-specific data collection.
