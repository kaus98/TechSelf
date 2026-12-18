---
title: "Agentic Geometric Perception"
article: "agentic-geometric-perception-2b13903d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.06322"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:51:18+00:00"
---

# Summary: Agentic Geometric Perception

## Summary
Agentic Geometric Perception introduces a paradigm where an AI agent searches over the inference procedure itself at test time, rather than following a fixed pipeline. By using off-the-shelf coding agents with existing methods as tools, the agent writes and executes tailored programs for each input. Across 12 tasks, this minimal instantiation outperforms the strongest existing method in 15 of 16 benchmark settings, achieving accuracy improvements up to $5.8\times$.

## Key points
- The formulation allows the agent to search over inference procedures, contrasting with fixed feed-forward or test-time optimization methods.
- The agent receives an input sample, a natural language task description, and existing methods as tools.
- The agent constructs a program tailored to the specific sample, enabling dynamic strategy adaptation.
- Performance improvements were shown across 12 tasks, including Optical Flow, Stereo Matching, and View Synthesis.
- In Stereo Matching, the agent achieved a $4.9\times$ improvement over the best existing method (S2M2) with an EPE of $0.87$.
- For 6D Object Pose, the agent achieved a $2.1\times$ improvement over the best existing method (PicoPose + MegaPose) with an EPE of $70.8$.
- The agent's programs reveal useful combinations of information and geometric reasoning specific to each task.
- The agent surpassed both a per-sample oracle and a fixed program written by the agent in 13 of 15 settings.

## Why it matters
Software engineers and data practitioners working in computer vision, robotics, and AR/VR should care because this method demonstrates a significant leap in robustness and adaptability for geometric perception tasks. It suggests that future systems can dynamically select the best reasoning path for any given real-world input.
