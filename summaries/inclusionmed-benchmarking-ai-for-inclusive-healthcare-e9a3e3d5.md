---
title: "InclusionMed: Benchmarking AI for Inclusive Healthcare"
article: "inclusionmed-benchmarking-ai-for-inclusive-healthcare-e9a3e3d5.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.21218"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:02:59+00:00"
---

# Summary: InclusionMed: Benchmarking AI for Inclusive Healthcare

## Summary
InclusionMed is an open initiative introducing the InclusionMed Atlas, which organizes medical AI benchmarks across three healthcare roles (Patients/Public, Professionals, Administration) and three AI capabilities (Knowledge, Reasoning, Agency). For its first release, the Atlas includes four public benchmarks and the private InclusionMed-DxFiles, covering three of the nine role-capability cells. Evaluation of 22 models resulted in the InclusionMed Index, with overall scores ranging from 17.5 to 49.1 out of 100, demonstrating that model rankings vary by role or capability.

## Key points
- The InclusionMed Atlas organizes benchmarks across three healthcare roles and three AI capabilities.
- The three healthcare roles are Patients and the public, Healthcare professionals, and Healthcare administration professionals.
- The three AI capabilities are Knowledge, Reasoning, and Agency.
- The first release includes four public benchmarks: HealthBench Professional, PhysicianBench, ALE-CLI v1.0 (Health and Medicine subset), and CHI-Bench.
- A private benchmark, InclusionMed-DxFiles, was developed to assess diagnostic reasoning.
- Overall InclusionMed Index scores ranged from 17.5 to 49.1 (out of 100).
- Analysis showed the ten highest-ranked models scored higher on patient communication than on clinical decision-making on HealthBench Professional.
- Models with similar Index scores can differ substantially in estimated inference cost (up to 24-fold difference in mean cost per task run).

## Why it matters
Software engineers and data practitioners should care because InclusionMed provides a standardized, multi-faceted framework for benchmarking medical AI, allowing for context-specific model selection beyond a single overall score.
