---
title: "PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization"
article: "previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.02018"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:12:42+00:00"
---

# Summary: PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization

## Summary
PrevisWorld is a new benchmark designed to systematically evaluate agentic video creation by utilizing multi-level 3D previsualization. It covers 205 tasks across text, image, and video inputs, structured across three proxy levels: L1 (spatial blockouts), L2 (articulated actions), and L3 (detailed geometry). The evaluation protocol tracks requirements from upstream proxy correctness through downstream conditioning fidelity and perceptual realism. Experiments involving eight code agents and six video models reveal how upstream 3D construction and cross-modal prompting interact across these detail levels, providing clear design principles for controllable video generation.

## Key points
- PrevisWorld benchmarks agentic video creation using multi-level 3D previsualization.
- The benchmark is organized around three proxy levels: L1 (Spatial Blockouts), L2 (Articulated Actions), and L3 (Detailed Part Geometry).
- It covers 205 tasks with fixed creative goals, varying only the proxy detail level.
- Evaluation uses an evidence-grounded protocol, tracing requirements from proxy correctness to downstream fidelity.
- The system evaluates the interaction between code agents (upstream) and omni-reference video models (downstream).
- The hierarchy moves from coarse spatial layout (L1) to fine-grained geometric specification (L3).
- The evaluation framework uses stage-specific rubrics to verify upstream construction and downstream synthesis.
- Experiments tested eight frontier code agents and six state-of-the-art omni-reference video models.

## Why it matters
Software engineers and data practitioners working on controllable video generation pipelines should care because PrevisWorld offers a systematic way to diagnose which component—the code agent, the proxy level, or the video model—is failing to meet the creative intent.
