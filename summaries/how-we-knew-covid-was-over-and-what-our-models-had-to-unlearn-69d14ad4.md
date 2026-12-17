---
title: "How we knew COVID was over (and what our models had to unlearn)"
article: "how-we-knew-covid-was-over-and-what-our-models-had-to-unlearn-69d14ad4.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/how-we-knew-covid-was-over-and-what-our-models-had-to-unlearn-c606b9bdb0ab?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:33:21+00:00"
---

# Summary: How we knew COVID was over (and what our models had to unlearn)

## Summary
The article details the disciplined approach Airbnb's Forecasting Data Science team uses to decide how to address forecast drift, moving beyond the simple concept of "retraining." The three distinct actions—refitting, respecifying, or holding—allow teams to diagnose the root cause of a forecast miss rather than just applying a routine update. By rigorously applying this framework, Airbnb can avoid common pitfalls like chasing noise, carrying stale structural assumptions, or overcorrecting to temporary shocks. This disciplined decision-making ensures that model updates are targeted, leading to more accurate and reliable forecasts.

## Key points
- The core decision is not just "retrain," but choosing between three distinct actions: refitting, respecifying, or holding.
- **Refitting** involves updating the model with newer data while keeping the structure and features the same; it is the cheapest option.
- **Respecifying** involves changing the model's structure, features, or priors; this is where most actual improvement is found.
- **Holding** means taking no action, which is often the correct call, despite the perceived need to act.
- **Chasing noise** is the failure of performing an off-cycle refit due to a temporary blip.
- **Carrying ghosts** is the failure of holding onto a structural assumption after the underlying shock has passed, often hidden during routine refits.
- **Respec-as-panic** is the failure of overcorrecting by rebuilding a model for a temporary shock when a simple prior adjustment would suffice.
- The decision logic prioritizes: If the process is stable $\rightarrow$ **Refit**; If the process has changed $\rightarrow$ **Respecify**; If the miss is within the normal range $\rightarrow$ **Hold**.

## Why it matters
Software engineers and data practitioners should care because this framework provides a concrete, actionable methodology for model maintenance beyond simple scheduled retraining. It forces a deeper diagnostic step, ensuring that model updates are appropriate for the nature of the data drift.
