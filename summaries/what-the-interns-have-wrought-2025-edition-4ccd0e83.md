---
title: "What the interns have wrought, 2025 edition"
article: "what-the-interns-have-wrought-2025-edition-4ccd0e83.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/wrought-2025/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:40:25+00:00"
---

# Summary: What the interns have wrought, 2025 edition

## Summary
This year's intern projects showcased significant advancements across various domains, including neural network optimization, build system enhancements, and data structure improvements. Key achievements include implementing index-optimized evaluation for JSQL, which yielded speedups up to ~700x over linear scans, and developing a deterministic memory management API for OCaml's PyTorch bindings. The outcome is a more performant, safer, and more usable internal software ecosystem, particularly for data processing and ML workflows.

## Key points
- **Annie Hu:** Investigated, implemented, and optimized neural net sequence models using various compilation techniques and toolchains.
- **Aster Oransoy:** Added build priorities to the shared action execution service to prevent low-priority builds from slowing down high-priority ones.
- **Allen Pei:** Created a quickcheck-like system for automated trading system testing using randomized market event sequences and shrinking heuristics.
- **Conor Kennedy:** Implemented predicate pushdown in the internal data warehouse and developed a mini query planner for filter expression analysis.
- **Leo Gagnon:** Developed an efficient evaluator for JSQL that leverages indexing (e.g., `Map.t`) to filter data efficiently, achieving up to a ~700x speedup on sample queries.
- **Aryan Khatri:** Built a new OCaml PyTorch bindings version utilizing OxCaml features to ensure safe and deterministic tensor memory cleanup.
- **Anthony Li:** Created a library for cross-process memory management in trading systems using ref-counting.

## Why it matters
Software engineers and data practitioners should care because these projects deliver tangible performance gains (e.g., 700x speedup in data queries) and introduce robust, deterministic memory management patterns for complex systems like ML workloads.
