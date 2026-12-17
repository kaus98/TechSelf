---
title: "Beyond Prediction: Solving the Multiple Knapsack Problem at Scale: How Uber Optimizes Incentives"
article: "beyond-prediction-solving-the-multiple-knapsack-problem-at-scale-how-uber-optimi-85c71984.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/solving-multiple-knapsack/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:34:26+00:00"
---

# Summary: Beyond Prediction: Solving the Multiple Knapsack Problem at Scale: How Uber Optimizes Incentives

## Summary
Uber's Tarot platform solves the Multiple Knapsack Problem (MKP) at scale to optimize customer incentive allocation across various business units. The system treats incentives as items, team budgets as knapsacks, and predicted incremental impact as value, aiming to maximize total ROI within strict quarterly financial constraints. By integrating a multi-lever optimizer, budget pacing, and a two-layer ROI calculation, Tarot moves beyond simple heuristics to achieve high-stakes, production-grade optimization.

## Key points
- **Problem:** Maximizing overall marketplace efficiency by allocating incentives (items) within finite team budgets (knapsacks) at Uber's scale.
- **Pre-Tarot State:** Relied on naive FIFO strategies and manual heuristics, leading to inefficient capital allocation.
- **Architecture:** Modular system orchestrated by a central Golang Orchestrator, interacting with platforms like Segmentation, ML Gateway, and Budgeting.
- **Optimization Engine:** Utilizes the Google OR-Tools CP-SAT solver within the Multi-Lever Optimizer.
- **ROI Calculation:** Uses a two-layer approach: a prediction layer forecasting a state vector of metrics ($\mathbf{x}$), and a valuation layer applying dynamic strategic weights ($\mathbf{w}$).
- **Budget Pacer:** A control-loop component that continuously reconciles configured budget, observed spend, and predicted liability to manage spend velocity.
- **Execution Flow:** Involves opportunity generation (Cartesian product), prediction, budget pacing, MKP optimization, and final assignment to Domain Services.

## Why it matters
Software engineers and data practitioners should care because Tarot demonstrates how to architect a robust, distributed system capable of solving NP-hard optimization problems in real-time. It provides a blueprint for moving beyond simple heuristics to achieve mathematically optimal resource allocation under complex, competing constraints.
