---
title: "Finding memory leaks with Memtrace"
article: "finding-memory-leaks-with-memtrace-2bd8e3c9.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/finding-memory-leaks-with-memtrace/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:12:09+00:00"
---

# Summary: Finding memory leaks with Memtrace

## Summary
The Memtrace library and viewer are new profiling tools designed to help software engineers identify memory leaks by analyzing allocation data and lifetimes. Memtrace records allocation events in a compact binary format using callbacks from the OCaml runtime, while the viewer provides graphical interfaces and filters to pinpoint suspicious allocations. By visualizing allocation patterns and filtering by live ranges or occurrence times, users can distinguish between expected and problematic memory usage, leading to clear identification of memory leaks.

## Key points
- Memtrace is built on statistical memory profiling support added to the OCaml 4.11 runtime.
- The library records allocation events in a compact binary format, which the viewer then analyzes.
- The viewer features an "icicle graph" (a variation of the flame graph) showing callers sized by allocation contribution.
- Users can filter views using "Only show allocations: Live somewhere between" and "Occurring between."
- Tracing requires linking the `memtrace` library and calling `Memtrace.trace_if_requested`.
- The viewer supports a "Table" tab for a summary view and allows switching to a traditional upward-exploring flame graph.
- Functionality includes "Zoom In" and "Zoom Out" features on both the flame graph and table view.
- Custom analysis is possible by slicing data based on various time ranges (e.g., viewing allocations live at $t=14$).

## Why it matters
Software engineers and data practitioners working with OCaml can use these tools to efficiently diagnose subtle space leaks that might otherwise be difficult to track down, especially in production systems.
