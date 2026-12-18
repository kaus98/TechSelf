---
title: "Scaling Mathematical Proof Supervision from Structured Textbooks"
article: "scaling-mathematical-proof-supervision-from-structured-textbooks-3c6c0878.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2610.40394"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:16:40+00:00"
---

# Summary: Scaling Mathematical Proof Supervision from Structured Textbooks

## Summary
TOME-Math introduces a large-scale corpus that converts 2,118 university-level mathematics textbooks into approximately 380K structured proof-supervision records, preserving chapter order, proposition–proof links, and dependency references. This structured approach allows for controlled curriculum learning across multiple mathematical subjects. Fine-tuning a base model on TOME-Math yields a 16.7 percentage point increase in the unweighted mean score across held-out evaluations, surpassing all three public instruction-data baselines in aggregate.

## Key points
- TOME-Math is constructed from 2,118 mathematics textbooks, resulting in 380,292 structured QA pairs.
- The corpus preserves three levels of structure: hierarchical (chapter order), dependency (proof obligations), and curriculum (textbook order).
- It generates two types of supervision: Proof QA (from explicit proposition–proof units) and Gap QA (from missing proof obligations).
- Full-corpus fine-tuning improves the unweighted six-benchmark mean from 29.17% to 45.83% over the base model.
- Structure-guided retrieval improved proof-generation pass@1 from 13.25% to 17.38% under a matched context budget.
- Forward textbook curricula consistently outperformed shuffled and reverse schedules across six subjects and three data scales.
- The pipeline uses DeepSeek-OCR and a gpt-oss-120b pass to parse PDFs and reconstruct hierarchical tables of contents.

## Why it matters
Software engineers and data practitioners working on LLMs for mathematical reasoning should care because TOME-Math provides a scalable, structurally rich alternative to isolated QA pairs, offering a superior framework for training and evaluation.
