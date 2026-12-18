---
title: "Grounded Skill Synthesis from Code at Scale for Agentic Intelligence"
article: "grounded-skill-synthesis-from-code-at-scale-for-agentic-intelligence-2ae8f13d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2609.05571"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:03:08+00:00"
---

# Summary: Grounded Skill Synthesis from Code at Scale for Agentic Intelligence

## Summary
Code2Skill is a fully automated pipeline designed to synthesize reusable, grounded skills from source code, addressing limitations in trajectory-based (environment-coupled) and document-based (unverified) skill synthesis. Applying this pipeline to 19,769 GitHub repositories created CodeSkillBank, which contains 1,006,822 accepted, evidence-backed skill records. Models augmented with these skills achieved an average performance gain of 11.7% across 72 protocol-matched evaluations, outperforming baselines in 57 cases. This demonstrates that repository-derived skills provide effective procedural knowledge even before agents accumulate sufficient experience through self-interaction.

## Key points
- Code2Skill transforms code units into atomic-operation, composite-workflow, and recurring-pattern skill records.
- Skills are verified using source-body-blind reconstruction followed by source-aware comparison.
- CodeSkillBank was generated from 19,769 popular GitHub repositories, resulting in 1,006,822 accepted records.
- Performance gains averaged 11.7% across 72 protocol-matched evaluations over matched baselines.
- Code2Skill outperforms compared trajectory-derived skill banks on all seven shared benchmarks under a unified interface.
- Skills synthesized from tested AI-generated code achieved a 93.50% pass rate, compared to 93.00% for human-written code.
- The pipeline captures applicability, execution steps, invariants, failure cases, and supporting evidence for each skill.
- Code2Skill outperforms Trace2Skill (49.5 vs 31.0), ExpeL (49.5 vs 27.9), and SkillRL-Bank (49.5 vs 32.8) on average.

## Why it matters
Software engineers and data practitioners building agentic systems should care because Code2Skill provides a scalable, verifiable method to inject massive amounts of existing procedural knowledge into agents, significantly boosting performance before extensive training or interaction is required.
