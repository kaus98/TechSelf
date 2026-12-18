---
title: "Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem"
article: "sage-med-harness-scaling-medical-agents-with-a-co-evolving-component-ecosystem-d9de2534.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.02356"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:15:38+00:00"
---

# Summary: Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem

## Summary
Sage-Med-Harness is an open framework that builds medical AI agents on demand by combining a unified component ecosystem with a co-evolving harness composer. This ecosystem standardizes over 10,000 medical components, which are audited for safety and linked in a relation graph. In five case studies, assembled agents achieved notable performance, such as 85.8% Macro-F1 on ViroBench for viral genomics and 0.930 ICC for PD-L1 scoring in digital pathology. This framework transforms community biomedical advances into an open, continually evolving foundation for generalist medical AI.

## Key points
- The framework pairs a unified component ecosystem with a co-evolving harness composer to build task-specific medical agents.
- The ecosystem contains 10,857 audited components, including 10,425 domain resources and 432 runtime controls.
- Components are linked in a relation graph with 75,182 nodes and 139,016 edges.
- The composer queries this graph to assemble candidate agents, which are then reviewed by an independent evaluator for iterative refinement.
- In viral genomics, assembled agents achieved 85.8% five-rank mean Macro-F1, surpassing the per-rank best of 74 nucleotide foundation models (76.03%).
- In digital pathology, an assembled agent reproduced AI-based PD-L1 scoring with 0.930 intraclass correlation against pathologist scores.
- The ecosystem audits components, finding potential risks in 35.1% of components.
- Components include Skills, MCP tools, CLIs, and Harness Plugins, covering 14 clinical and biomedical domains.

## Why it matters
Software engineers and data practitioners working in biomedical AI should care because Sage-Med-Harness provides a standardized, tested, and continuously evolving infrastructure to rapidly deploy and scale complex, task-specific medical agents.
