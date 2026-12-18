---
title: "VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender"
article: "vibeprevisbench-evaluating-agentic-coding-for-4d-scene-generation-in-blender-2b5ae979.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.15789"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:22:13+00:00"
---

# Summary: VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender

## Summary
VibePrevisBench is a new benchmark designed to evaluate agentic coding for 4D scene generation, where an agent converts a brief into an executable 4D scene and renders a proxy video. The benchmark features 242 tasks across four input types (scripts, photos, continuations, and reference videos) and scores results using two dimensions: Rule-based Scene Check (checking the 4D scene against hidden facts) and VLM-based Screen Check (assessing recognizability in the proxy video). Analysis of 11 frontier agents revealed that multimodal understanding separates them, they generally master basic tasks but fail on complex requests, and they often fail to self-correct their errors.

## Key points
- VibePrevisBench evaluates 4D scene generation by having an agent turn a brief into an executable scene and rendering a proxy video.
- Tasks are categorized by four input kinds: scripts, photos, continuations, and reference videos.
- Evaluation uses two dimensions: Rule-based Scene Check (checks 4D scene against hidden GT facts in nine dimensions) and VLM-based Screen Check (VLM judges recognizability in the proxy video).
- The benchmark tests staged and filmed scenes, often involving multiple people in long, multi-shot sequences.
- Key observations include that multimodal understanding separates agents, and all agents struggle with challenging requests.
- A significant finding is that agents inspect their own renders but frequently fail to correct errors.

## Why it matters
Software engineers and data practitioners working on generative AI agents should care because VibePrevisBench provides a rigorous, multi-faceted evaluation standard for assessing the capabilities of agents in complex 4D scene creation.
