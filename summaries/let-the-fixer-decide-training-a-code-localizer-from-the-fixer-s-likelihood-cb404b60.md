---
title: "Let the Fixer Decide: Training a Code Localizer from the Fixer's Likelihood"
article: "let-the-fixer-decide-training-a-code-localizer-from-the-fixer-s-likelihood-cb404b60.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.12164"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:05:11+00:00"
---

# Summary: Let the Fixer Decide: Training a Code Localizer from the Fixer's Likelihood

## Summary
Fixer-Guided Localization (FGL) proposes training a code localizer by having a frozen "fixer" score the likelihood of a verified patch for several candidate localizations. This process uses weighted supervised fine-tuning, avoiding expensive test execution or reinforcement learning. On the Kaggle Gemma-4 Developer Agent competition, FGL helped the agent find the bug as often as the teacher's localization while using 27.5% less code. The trained agent showed improved behavior, exploring three times more and solving up to 11 of 78 tasks.

## Key points
- **Method:** Fixer-Guided Localization (FGL) treats localization as a hidden variable, using the fixer's log-probability of a verified patch to weight the localizer's training.
- **Training:** The localizer is fine-tuned using weighted supervised fine-tuning, leveraging EM principles without running tests.
- **Architecture:** A two-agent system uses a frozen base model with two LoRA adapters: the fixer and the localizer.
- **Data:** The pipeline was built on 1,629 test-verified Kimi K3 trajectories from the Kaggle Gemma-4 Developer Agent competition.
- **Performance:** FGL helped the agent find the bug as often as the teacher's localization while using 27.5% less code.
- **Behavioral Change:** Trained agents explored about three times more than the base model and wrote far fewer wrong patches.
- **Evaluation:** On the development set, one EM round improved task resolution (53 vs. 46) and reduced tasks stuck on non-existent files (43 vs. 54).
- **Training Detail:** Training uses two folds to prevent memorization, generating $K=8$ candidates per task, and weighting them with softmax scores.

## Why it matters
Software engineers and data practitioners working with LLM agents for code fixing should care because FGL provides a highly efficient, outcome-driven training paradigm that significantly boosts performance without the overhead of full test-based RL.
