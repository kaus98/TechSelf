---
title: "ATLAS: Practical scaling laws for multilingual models"
article: "atlas-practical-scaling-laws-for-multilingual-models-69dc99be.md"
source: "Google Research Blog"
url: "https://research.google/blog/atlas-practical-scaling-laws-for-multilingual-models/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:00:11+00:00"
---

# Summary: ATLAS: Practical scaling laws for multilingual models

## Summary
ATLAS introduces new, practical scaling laws for massively multilingual language models, addressing the current gap in public research that overwhelmingly focuses on English. This study, based on 774 training runs across 10M–8B parameter models spanning 400+ languages, provides guidance on efficiently balancing language mixtures, model size, and data volume. The outcome is a set of adaptive scaling laws that allow practitioners to optimize performance for target languages by leveraging data from similar and other languages, effectively managing the "curse of multilinguality."

## Key points
- ATLAS provides a single, practical scaling law that adapts to complex multilingual environments, unlike traditional monolingual laws.
- The study utilized the MADLAD-400 corpus across 774 runs in 400+ languages, evaluating performance across 48 languages.
- ATLAS incorporates a cross-lingual transfer matrix to quantify synergies (help) and interference (hurt) between language pairs.
- The scaling law models three data sources: the target language, similar transfer languages, and all other languages.
- Observations show that while multilingual training incurs a compute-efficiency tax, positive transfer is high, allowing for efficient scaling.
- The framework provides rules for determining the optimal scaling trajectory for model size ($N$) and data size ($D$).
- A concrete rule of thumb is provided for deciding between pre-training from scratch versus fine-tuning from a multilingual checkpoint based on budget.

## Why it matters
Software engineers and data practitioners building global AI systems should care because ATLAS offers data-driven guidance to efficiently design, train, and scale models for non-English and multilingual use cases, moving beyond English-centric assumptions.
