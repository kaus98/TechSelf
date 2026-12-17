---
title: "Part 2: Generative bidders for ads at Grab"
article: "part-2-generative-bidders-for-ads-at-grab-4f12c489.md"
source: "Grab Engineering"
url: "https://engineering.grab.com/part-2-ads-simulation-blogpost"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:01:05+00:00"
---

# Summary: Part 2: Generative bidders for ads at Grab

## Summary
Generative bidders are proposed for Grab Ads to improve merchant budget delivery by planning future pacing actions rather than reacting to current performance, following a diffusion completer-aligner approach. The system generates sequences of pacing actions, which are then evaluated by an Aligner to predict outcomes like fulfillment and ROAS, before being refined via gradient descent. This entire process is trained and stress-tested using a simulator that replays historical traffic, enabling the model to explore safe and diverse strategies before live deployment.

## Key points
- The generative bidder produces a sequence of future pacing actions (e.g., for a 30-minute window) conditioned on campaign state and business goals.
- The architecture uses a Generator (diffusion model) to propose plans and an Aligner to predict outcomes ($\hat{y} = A\phi(c, x)$).
- Inference-time refinement uses gradient descent ($\nabla_x J$) to iteratively adjust candidate trajectories toward minimizing target error $J(x; c)$.
- Training begins with behavioral cloning from historical production data to establish a baseline.
- Simulator-driven training involves running candidate bidders through replayed historical traffic to generate training examples.
- Ray is utilized to orchestrate the training loop, enabling massive parallelization across traffic slices, dates, markets, and policy variants.
- The training loop involves 7 steps, culminating in registering versioned Generator and Aligner artifacts for validation.

## Why it matters
Software engineers and data practitioners should care because this framework provides a robust, simulation-backed method for moving beyond reactive AI to proactive, goal-oriented decision-making in complex marketplace systems.
