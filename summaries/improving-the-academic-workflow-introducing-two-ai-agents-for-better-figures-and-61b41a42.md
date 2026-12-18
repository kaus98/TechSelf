---
title: "Improving the academic workflow: Introducing two AI agents for better figures and peer review"
article: "improving-the-academic-workflow-introducing-two-ai-agents-for-better-figures-and-61b41a42.md"
source: "Google Research Blog"
url: "https://research.google/blog/improving-the-academic-workflow-introducing-two-ai-agents-for-better-figures-and-peer-review/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:24:04+00:00"
---

# Summary: Improving the academic workflow: Introducing two AI agents for better figures and peer review

## Summary
Two novel AI agents, PaperVizAgent and ScholarPeer, were introduced to streamline the academic research workflow by addressing figure generation and peer review, respectively. PaperVizAgent achieves an overall score of 60.2, surpassing human baselines across four dimensions, while ScholarPeer demonstrates significant win-rates against state-of-the-art reviewers by actively verifying claims against web-scale literature. These agents empower scientists to focus on innovation by automating rigorous, high-quality contributions to the publication lifecycle.

## Key points
- **PaperVizAgent:** An autonomous visualizer agent that generates publication-ready figures from source context and communicative intent.
- **PaperVizAgent Workflow:** Utilizes five specialized agents (retriever, planner, stylist, visualizer, critic) in an iterative refinement loop.
- **PaperVizAgent Results:** Achieved an overall score of 60.2 on a 0-100 scale, exceeding baselines like GPT-Image-1.5 and Paper2Any.
- **ScholarPeer:** A context-aware, search-enabled multi-agent framework designed to emulate senior researcher peer review.
- **ScholarPeer Workflow:** Employs a dual-stream process involving a historian agent, an adversarial scout, and a multi-aspect Q&A engine.
- **ScholarPeer Results:** Achieved significant win-rates against state-of-the-art automated reviewers when tested on public datasets.
- **Overall Goal:** To reduce administrative overhead in academia by providing active, high-quality AI collaborators.

## Why it matters
Software engineers and data practitioners should care because these agents provide concrete, high-performing blueprints for building specialized, multi-agent systems that solve complex, real-world domain problems. They offer immediate inspiration for integrating active search and iterative refinement into generative AI workflows.
