---
title: "Grounding AI agents in biological reality: Building blocks for autonomous wet labs"
article: "grounding-ai-agents-in-biological-reality-building-blocks-for-autonomous-wet-lab-83945f3b.md"
source: "Google Research Blog"
url: "https://research.google/blog/grounding-ai-agents-in-biological-reality-building-blocks-for-autonomous-wet-labs/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:17:30+00:00"
---

# Summary: Grounding AI agents in biological reality: Building blocks for autonomous wet labs

## Summary
AI agents are being deployed in Google Research's wet labs to autonomously navigate complex biological search spaces, enabling fast, closed-loop molecular design cycles. Key advancements include the VERID framework, which provides a semantic digital twin of the lab, and successful demonstrations in aptamer and de novo protein design. These efforts have resulted in the discovery of single-digit nanomolar protein binders for cancer targets, proving that agents can learn from physical experiments to self-improve.

## Key points
- **VERID Framework:** A semantic digital twin of the lab workcell that tracks state (robot geometry, well volumes, reagent identity) for safe, resource-efficient experimentation.
- **VERID Capabilities:** Includes live 3D state tracking, fast virtual dry runs, hardware safety checks, and synchronized video/action logs.
- **Aptamer Discovery:** Agents iterated over 3 cycles on myoglobin and $\alpha$-thrombin, achieving confirmed hit rates up to 42.1% by autonomously revising design rules based on wet-lab readouts.
- **Protein Design (FAP):** Using agent-guided epitope excision, the pipeline accelerated structure prediction 8.6x, leading to single-digit nanomolar binders for FAP in just a few runs.
- **Agentic Learning:** Agents demonstrated the ability to recover from failures (e.g., mid-run plate reader failure) and refine strategies (e.g., adjusting G-quadruplex motif rules).
- **Hybrid Pipeline:** Human-agent collaboration nearly doubled the in-silico hit rate compared to a scientist working alone during FAP design.
- **Scalability:** The protein workflow was operationalized with yeast surface display and FACS for parallel screening.

## Why it matters
Software engineers and data practitioners should care because these systems provide blueprints for building robust, real-world AI agents capable of moving beyond simulation into physical validation. This capability is crucial for accelerating drug discovery and complex scientific problem-solving.
