---
title: "What the interns have wrought, 2024 edition"
article: "what-the-interns-have-wrought-2024-edition-96e07441.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/what-the-interns-have-wrought-2024-edition-index/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:52:32+00:00"
---

# Summary: What the interns have wrought, 2024 edition

## Summary
The internship season saw significant contributions across various projects, including the creation of Camels, a Polars-like dataframe library for OCaml, and a faster variant of the Binprot serialization protocol. Camels separates computation syntax from semantics, while Arvin Ding's work on Binprot focused on improving write speed by abandoning variable-length integer encoding. These efforts have resulted in tangible performance gains, with the new Binprot protocol showing up to 15x speed improvements for large messages and contributing to 30-65% tail latency improvements in production systems.

## Key points
- **Camels:** A first-version Polars-like dataframe library written in OCaml, designed to be easy to use and expressive.
- **Syntax/Semantics Separation:** Camels separates the underlying computation structure (syntax) from what the computation does (semantics), allowing for pre-execution compilation.
- **Explicit Broadcasting:** Camels mandates explicit broadcasting, using a simple type-system to catch improper broadcasts and type mismatches at compile-time.
- **Binprot Variant:** Arvin Ding designed a variant of the Binprot binary-serialization protocol optimized for writing speed over compactness.
- **Design Change:** The core change in the new protocol was giving up on Binprot’s variable-length integer encoding to enable efficient bulk copying via `memcpy`.
- **Implementation Details:** The new serializer works off a `typerep` (type representation) rather than directly at the syntactic level, requiring low-level C-bindings and understanding of OCaml's memory layout.
- **Performance Results:** Benchmarks showed the new protocol is 10-20% better for small messages and up to 15 times better for large messages.
- **Production Impact:** The new protocol has been deployed for over a month, yielding 30-65% improvements in tail latencies in real systems.

## Why it matters
Software engineers and data practitioners should care because these projects demonstrate advanced techniques in high-performance data handling, including expressive language design (Camels) and low-level serialization optimization (Binprot). These methods are crucial for building latency-sensitive systems that require maximum throughput and minimal overhead.
