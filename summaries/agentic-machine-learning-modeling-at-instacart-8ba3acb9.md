---
title: "Agentic Machine Learning Modeling at Instacart"
article: "agentic-machine-learning-modeling-at-instacart-8ba3acb9.md"
source: "Instacart Tech"
url: "https://tech.instacart.com/agentic-machine-learning-modeling-at-instacart-fb3ecd295ee7?source=rss----587883b5d2ee---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:05:30+00:00"
---

# Summary: Agentic Machine Learning Modeling at Instacart

## Summary
Instacart is leveraging AI-agent-assisted modeling to overcome the time-consuming nature of traditional machine learning model development. In the Delivery Time case study, agents achieved 3–5% offline improvements in held-out Mean Absolute Error (MAE) over the production baseline through iterative hypothesis testing. For Catalog Attribute Extraction, the agent optimized the setup, achieving a 9.1-point recall gain while maintaining precision above a floor over 25 rounds. These efforts demonstrate that agents can autonomously explore, test, and refine modeling decisions, significantly accelerating the ML lifecycle.

## Key points
- Agent-assisted modeling is treated as a human-in-the-loop problem where agents develop, code, and evaluate hypotheses under MLE supervision.
- The process heavily utilizes Instacart's in-house ML platform, Griffin, to facilitate model estimation and evaluation.
- **Delivery Time Model:** Agents found meaningful improvements over the production baseline (a traffic-aware gradient-boosted tree model), yielding 3–5% offline MAE improvements.
- **Delivery Time Search Stages:** The agent process involved trying different model families (e.g., LightGBM, MLP), tuning architectures (e.g., deeper MLP with batch normalization), and combining smaller improvements (e.g., recency weighting).
- **Catalog Attribute Extraction:** The agent optimized the setup for LLM-based extraction, maximizing recall while keeping precision above a floor.
- **Catalog Attribute Results:** In a 25-round run, the agent achieved a 9.1-point recall gain, notably by increasing reasoning effort and switching models.
- **Adaptive Nature:** The agent demonstrated the ability to adapt its strategy, such as discarding an initial idea (increasing leaves) and later revisiting it successfully (with seed averaging).

## Why it matters
Software engineers and data practitioners should care because this approach automates the most complex, iterative parts of ML modeling, allowing them to move from manual optimization to supervising autonomous research loops.
