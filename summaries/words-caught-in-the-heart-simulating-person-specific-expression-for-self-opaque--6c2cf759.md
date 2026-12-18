---
title: "Words Caught in the Heart: Simulating Person-Specific Expression for Self-Opaque Clients in Psychotherapy"
article: "words-caught-in-the-heart-simulating-person-specific-expression-for-self-opaque--6c2cf759.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.00617"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:25:30+00:00"
---

# Summary: Words Caught in the Heart: Simulating Person-Specific Expression for Self-Opaque Clients in Psychotherapy

## Summary
Pandora is a proposed psychotherapy client simulation framework designed to model how psychological experience translates into individual, situated expression, addressing the limitation of existing models relying solely on clinically organized case descriptions. The framework updates psychological and relational states, constructs subjective appraisals, plans response content/strategy, and uses a separate expression planner to guide linguistic realization based on distilled client language patterns. Evaluations on 115 cases showed Pandora achieved the highest expression similarity and disclosure-alignment score, and in human studies, it resulted in a low AI-like judgment rate of 7.2% compared to 43.3–67.2% for baselines. These results confirm that explicit expression planning is crucial for improving alignment with individual language patterns and reducing perceived artificiality.

## Key points
- Pandora models the transition from psychological experience to individual expression in psychotherapy clients.
- The framework updates psychological and relational states in response to therapist interventions.
- It constructs subjective appraisals and attribution frames to capture how the client experiences the situation.
- A separate expression planner combines internal decisions with distilled language patterns to guide linguistic realization (e.g., hedging, length).
- Evaluation involved 115 cases from four counseling/motivational interviewing datasets, comparing Pandora against five baselines.
- Pandora achieved the highest expression similarity and overall disclosure-alignment score across the tested systems.
- In human evaluation of 45 items, Pandora received an AI-like judgment rate of 7.2%, significantly lower than baselines (43.3–67.2%).
- Ablation studies confirmed that expression planning is vital, as removing it raises the AI-like judgment rate to 35.6% and reduces expression similarity.

## Why it matters
Software engineers and data practitioners working on LLM-based therapeutic agents should care because Pandora provides a robust, explicit mechanism to ensure simulated clients express themselves authentically, moving beyond merely stating the "correct" content.
