---
title: "What the interns have wrought, special jumbo 2026 edition"
article: "what-the-interns-have-wrought-special-jumbo-2026-edition-999d9e00.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/wrought-2026/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:40:35+00:00"
---

# Summary: What the interns have wrought, special jumbo 2026 edition

## Summary
Jane Street interns completed numerous projects across ML Research, Software Engineering, Linux Engineering/IT, Trading Desk Operations, and Strategy & Product. Key achievements include developing an activation checkpointing scheme that outperformed PyTorch's for memory efficiency, creating an event-level generative model for market data, and building a centralized configuration management system for Windows. These projects demonstrate interns' ability to tackle complex, high-impact problems, leading to tangible improvements in model training, data modeling, and system reliability.

## Key points
- **ML Engineering:** Arsh Koneru developed an activation checkpointing scheme by greedily picking nodes based on recompute cost per byte freed.
- **ML Research:** Kavish created an event-level generative model of market data using autoregressive diffusion to explore data continuity.
- **LLM Research:** Monte explored methods like divergence decoding and distillation to quantify and mitigate memorization in LLMs.
- **Software Engineering:** Theodor Totev built an indexing strategy for Aria's "tip recovery," resulting in 30% less CPU utilization.
- **Software Engineering:** Sai Konkimalla developed `lib/spmd`, an implicit single-program-multiple-data DSL in OxCaml targeting CPU SIMD.
- **Linux Engineering:** Jacob Root built a resilient kernel log reporter that falls back to `pstore` during disk/network failures.
- **Linux Engineering:** Kian Kasad developed an OCaml-native FUSE library for the in-house Depot storage, achieving 1.3 GiB/s read speeds.
- **IT/Windows:** Max Ohm created a centralized configuration management system using an OCaml orchestrator and F# agents.

## Why it matters
Software engineers and data practitioners should care because these projects showcase cutting-edge implementations in areas like memory-efficient deep learning, high-performance parallel programming, and robust system infrastructure. They provide concrete examples of how interns deliver measurable performance gains and novel architectural solutions.
