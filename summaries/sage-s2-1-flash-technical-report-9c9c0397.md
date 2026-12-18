---
title: "Sage S2.1 Flash Technical Report"
article: "sage-s2-1-flash-technical-report-9c9c0397.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.21072"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:16:03+00:00"
---

# Summary: Sage S2.1 Flash Technical Report

## Summary
Sage S2.1 Flash is a 320-billion-parameter general-purpose Mixture-of-Experts (MoE) model designed to reason over scientific evidence and operate in interactive environments. It utilizes Sage Sci-Perception, which employs dedicated encoders for molecular graphs, biological sequences, and ordered spectral patches, mapping them into a shared backbone input space alongside text and images. The model was evaluated across 33 benchmarks, achieving first place on OfficeQA Pro (72.2), MLE-bench Lite (90.3 HumanRank), Harvey LAB, and SpreadsheetBench 2. These results demonstrate strong capabilities in using documentary evidence, producing verifiable workbooks, and executing machine learning tasks.

## Key points
- It is a 320-billion-parameter general-purpose Mixture-of-Experts (MoE) model.
- Sage Sci-Perception uses dedicated encoders for molecular graphs (e.g., MoleculeSTM), biological sequences (e.g., ESM-2, DNABERT-2, RNA-FM), and spectra (ordered patches).
- Modality-specific projectors map scientific representations ($H_m$) into the backbone's input embedding space ($S_m$).
- The backbone processes text, images, and projected scientific representations within a shared multimodal context.
- Agent capabilities are developed using verifiable environments for tool use, search, coding, and ML experiments.
- It ranks first on OfficeQA Pro (72.2), MLE-bench Lite (90.3 HumanRank), Harvey LAB, and SpreadsheetBench 2.
- It ranks second on OSWorld-Verified (85.2) and WebArena-Verified (67.6).
- The architecture integrates scientific perception with general-purpose reasoning and agentic execution.

## Why it matters
Software engineers and data practitioners should care because this model showcases state-of-the-art performance in complex, multi-modal scientific reasoning and agentic workflows, making it highly capable for scientific computing tasks.
