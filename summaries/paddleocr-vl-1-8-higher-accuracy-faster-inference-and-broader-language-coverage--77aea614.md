---
title: "PaddleOCR-VL-1.8: Higher Accuracy, Faster Inference and Broader Language Coverage for Document Parsing"
article: "paddleocr-vl-1-8-higher-accuracy-faster-inference-and-broader-language-coverage--77aea614.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.04209"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:07:51+00:00"
---

# Summary: PaddleOCR-VL-1.8: Higher Accuracy, Faster Inference and Broader Language Coverage for Document Parsing

## Summary
PaddleOCR-VL-1.8 maintains the two-stage design and 0.9B recognition model of its predecessors while addressing layout errors on deformed pages and long-tail content. It introduces PP-DocLayoutV4, which predicts quadrilateral boxes and estimates page geometry, and rebuilds recognition data around rare content through targeted synthesis and consensus labeling. The model achieves state-of-the-art results, scoring 97.44 on OmniDocBench v1.6 and parsing 4.34 pages per second on a single A100 GPU.

## Key points
- **New Layout Model (PP-DocLayoutV4):** Predicts quadrilateral boxes, estimates page geometry (roll, shear, perspective), and predicts reading order using D2RO (separating local successor and global precedence relations).
- **Targeted Recognition Data:** Data is rebuilt using decontamination mining, consensus labeling, targeted synthesis, and block-level diagnostics to cover rare characters, ethnic-minority scripts, complex tables, and formulas.
- **Performance on Benchmarks:** Achieves 97.44 on OmniDocBench v1.6, 94.67 on Real5-OmniDocBench, 91.02 on MDPBench, and 91.18 on Wild-OmniDocBench.
- **In-House Strengths:** Ranks first on tests for tables, ancient books, rare characters, text lines, and text detection.
- **Language Coverage:** Reaches 0.868 (1−CER) on CMLOCRBench covering eight Chinese ethnic-minority languages (strongest baseline 0.703).
- **Inference Speed:** Parses 4.34 pages per second on a single A100 GPU, which is the fastest among systems timed.
- **Framework:** Maintains the two-stage "layout analysis + region recognition" design.

## Why it matters
Software engineers and data practitioners working with document understanding should care because this model offers superior accuracy across diverse document types and significantly faster inference speeds compared to other evaluated systems.
