---
title: "SmolDocling: An ultra-compact vision-language model for end-to-end multi-modal document conversion"
article: "smoldocling-an-ultra-compact-vision-language-model-for-end-to-end-multi-modal-do-44f24788.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2503.11576"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:09:42+00:00"
---

# Summary: SmolDocling: An ultra-compact vision-language model for end-to-end multi-modal document conversion

## Summary
SmolDocling is an ultra-compact vision-language model designed for end-to-end document conversion, generating a universal markup format called DocTags that captures content, structure, and spatial location. This model achieves robust performance across diverse document types—including business documents, patents, and forms—by competing with much larger VLMs (up to 27 times larger) while significantly reducing computational needs. The model is currently available, and novel, publicly sourced datasets for charts, tables, equations, and code recognition are being contributed.

## Key points
- SmolDocling is an ultra-compact VLM based on Hugging Face’s SmolVLM-256M.
- It produces DocTags, a universal markup format capturing content, structure, and spatial location.
- It handles diverse document types beyond scientific papers, including business documents, patents, and forms.
- It competes with other VLMs up to 27 times larger in size.
- It reduces computational requirements substantially compared to larger models.
- The architecture uses a vision encoder, projection, and LLM to autoregressively predict DocTags.
- Novel publicly sourced datasets are provided for charts, tables, equations, and code recognition.
- It augments existing datasets with feature annotations and creates full-page ground truth data.

## Why it matters
Software engineers and data practitioners should care because SmolDocling offers a highly efficient, end-to-end solution for complex document parsing, reducing the need for complex, handcrafted ensemble pipelines.
