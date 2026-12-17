---
title: "Velox at Uber: Rebuilding Presto's® Execution Engine for Speed and Scale"
article: "velox-at-uber-rebuilding-presto-s-execution-engine-for-speed-and-scale-4aa500fb.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/velox-at-uber/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:36:25+00:00"
---

# Summary: Velox at Uber: Rebuilding Presto's® Execution Engine for Speed and Scale

## Summary
Uber rebuilt its Presto execution engine using Velox, an open-source, vectorized C++ engine, resulting in the "Prestissimo" fleet which now handles roughly 90% of eligible traffic. Key outcomes include average execution time dropping by over half and CPU consumption per query falling by about two-thirds compared to the legacy Java engine. This transition was achieved after overcoming significant operational hurdles, such as tooling maturity and memory management, leading to substantial gains in speed and cost efficiency.

## Key points
- Velox is an open-source, vectorized C++ execution engine originally built by Meta®.
- The transition from Java JVM-based execution to Velox powers approximately 90% of eligible Presto traffic at Uber.
- Performance improvements include a 2.5x reduction in elapsed time and a 3.73x improvement in CPU time (in head-to-head comparisons).
- Early challenges involved immature C++ tooling, dependency management, and lack of native observability (e.g., heap dumps, GC logs).
- The rollout involved two phases: initial shadow-testing (0% to 30% migration) and a shift to a blocklist/opt-out model (30% to 90%).
- Parquet compatibility required fixing subtle bugs in null value handling for complex types and addressing backward-compatibility issues.
- Velox's writer initially lacked full support for end-to-end schema evolution and had suboptimal compression ratios compared to native Presto.
- The final validation used a Performance Improvement Factor (PIF) study by mirroring production traffic into identically sized Java and Velox clusters.

## Why it matters
Software engineers and data practitioners using Uber's Presto fleet should care because these changes mean their queries will run dramatically faster and cheaper. This efficiency directly translates to lower infrastructure costs and better query responsiveness for ad hoc investigations and production pipelines.
