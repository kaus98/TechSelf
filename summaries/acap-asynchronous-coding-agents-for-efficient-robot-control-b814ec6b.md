---
title: "ACAP: Asynchronous Coding Agents for Efficient Robot Control"
article: "acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.31205"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:50:30+00:00"
---

# Summary: ACAP: Asynchronous Coding Agents for Efficient Robot Control

## Summary
Asynchronous Coding Agents as Policy (ACAP) introduces an asynchronous framework that organizes a single robot as a team of persistent coding agents, allowing parallel reasoning and execution across different robot components. ACAP utilizes a hyper-agent to coordinate these agents, dynamically allocating control between a lead agent and member agents to manage physical dependencies. Across 72 real-world rollouts, ACAP reduced the task-balanced time cost by 28.2% compared to a single-agent Direct Policy, showing improvements across Fully Parallel, Parallel-Sequential, and Collaborative tasks.

## Key points
- ACAP organizes one robot as a team of persistent coding agents, with each agent assigned to a configurable control group (e.g., arm with gripper, torso/chassis).
- A hyper-agent orchestrates the member agents by assigning tasks, coordinating dependencies, and dynamically allocating control.
- This dynamic allocation allows for independent work to progress concurrently while supporting tightly coupled manipulation when needed.
- In 72 real-world rollouts across 25 task/platform settings, ACAP achieved a 28.2% reduction in task-balanced time cost vs. Direct Policy.
- ACAP outperformed Fixed Delegation in all eight Collaborative settings tested.
- An additional 90-rollout study showed lower mean 30-minute-capped time cost than Direct on all six tasks.
- The framework supports mobile manipulation using the same member interface for chassis and torso control.
- A real-world rollout dataset containing observations, generated programs, actions, and feedback is provided.

## Why it matters
Software engineers and data practitioners working on embodied AI and robotics should care because ACAP provides a highly efficient, scalable framework for organizing complex robot behaviors using coding agents. It offers a proven method to overcome the latency bottleneck of single-agent reasoning in physical tasks.
