---
title: "TWMI-Bench: Benchmarking Active Visual Agents across Multiple Images"
article: "twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13699"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:21:00+00:00"
---

# Summary: TWMI-Bench: Benchmarking Active Visual Agents across Multiple Images

## Summary
TWMI-Bench is a new benchmark designed to evaluate Think-with-Multiple-Images (TWMI), addressing gaps in existing evaluations by focusing on coordinated visual operations across multiple images. The benchmark contains 1,349 human-verified tasks across eight capability categories, stratified by three difficulty levels and inter-image dependency types. Evaluations across ten MLLMs under four protocols showed a significant capability gap, with the strongest model achieving only 62.86% accuracy, indicating that effective TWMI relies on coordinated operations rather than just tool access.

## Key points
- Contains 1,349 human-verified tasks across eight capability categories and three difficulty levels.
- Tasks are stratified by strong versus weak inter-image dependencies.
- Four evaluation protocols are used: Direct, Tool, Tool Search, and Code.
- 61 single- and multi-image visual tools are available for tool-based protocols.
- Evaluation measures include final-answer accuracy, Intent Score (IS), Step Correctness Score (SCS), and Step Efficiency Score (SES).
- The strongest model reached only 62.86% accuracy, while specialized TWI models scored below 29%.
- Tool access benefits the strongest model (11.16 percentage points) but harms Thyme (-4.92 points).
- The benchmark construction uses a hybrid pipeline: curated collection, controlled perturbation, and rule-based generation.

## Why it matters
Software engineers and data practitioners working on active visual agents should care because TWMI-Bench provides a rigorous, multi-faceted evaluation framework to diagnose *how* well a model coordinates visual reasoning across images, moving beyond simple final-answer accuracy.
