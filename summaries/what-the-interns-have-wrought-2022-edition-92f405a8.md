---
title: "What the interns have wrought, 2022 edition"
article: "what-the-interns-have-wrought-2022-edition-92f405a8.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/what-the-interns-have-wrought-2022/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:51:54+00:00"
---

# Summary: What the interns have wrought, 2022 edition

## Summary
The 2022 internship season featured 122 global developers from 42 schools and 13 countries, with highlights across several key projects. Aaron Lamoreaux extended `magic-trace` to include a sampling mode for AMD support and longer trace windows, while Matthew Sirman integrated `Datafetcher` with `Incremental` to enable batched, testable, and incremental execution of asynchronous programs. David Vulakh enhanced `Quickcheck` by introducing a contract syntax to simplify property-based testing and added support for bisimulation-style tests.

## Key points
- **magic-trace:** An open-source tool leveraging Intel Processor Trace (Intel PT) for detailed program tracing, integrated with Perfetto.
- **Aaron Lamoreaux's work:** Added sampling mode to `magic-trace` (supporting 20s/20min windows and AMD hardware), multi-process tracing, and CPU-frequency transition reporting.
- **Datafetcher & Incremental:** Matthew Sirman combined `Datafetcher` (for batched, testable data loading) with `Incremental` (for cheap input refreshment) to achieve incremental execution of asynchronous programs.
- **Quickcheck:** David Vulakh enhanced the property-based testing library by adding a contract syntax to specify explicit properties for API calls.
- **Bisimulation Testing:** David also implemented support for bisimulation-style tests in Quickcheck, useful for comparing two implementations of the same API.
- **Performance Gains:** Optimizations to `magic-trace`'s trace decoding step achieved 10%-50% speedups using a `dlfilter` back-end.

## Why it matters
Software engineers and data practitioners should care because these projects deliver significant improvements to performance analysis (`magic-trace`), data processing paradigms (`Datafetcher`/`Incremental`), and testing rigor (`Quickcheck`), enabling faster development and more reliable systems.
