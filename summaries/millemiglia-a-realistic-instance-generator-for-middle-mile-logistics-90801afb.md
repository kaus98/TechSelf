---
title: "MilleMiglia: A realistic instance generator for middle-mile logistics"
article: "millemiglia-a-realistic-instance-generator-for-middle-mile-logistics-90801afb.md"
source: "Google Research Blog"
url: "https://research.google/blog/millemiglia-a-realistic-instance-generator-for-middle-mile-logistics/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:52:27+00:00"
---

# Summary: MilleMiglia: A realistic instance generator for middle-mile logistics

## Summary
MilleMiglia is an open-source, C++ instance generator designed to create realistic benchmarks for middle-mile logistics problems, bridging the gap between academic theory and industrial application. It captures unique middle-mile constraints, such as fixed schedules and synchronization requirements, by generating data based on statistical distributions for spatial placement and demand. The outcome is a foundational tool providing researchers with a range of instances, from small "toy" problems to large, continent-wide challenges, enabling the optimization of global supply chains.

## Key points
- MilleMiglia is a C++ instance generator for middle-mile delivery problems.
- It models the middle mile as a multi-commodity flow problem on a space-time graph.
- Key constraints captured include fixed schedules, distribution center throughput limits, and synchronization prerequisites.
- Data generation uses gravity models/spatial clustering for distribution center placement and realistic volume/weight distributions for demand.
- The generated instances are compact and serialized using Protocol Buffers.
- The tool supports generating small (toy), industrial (large-scale), and medium-sized instances for various hardness levels.
- It is positioned as the first standardized benchmarking suite for middle-mile logistics, similar to CVRPLIB for VRP.

## Why it matters
Software engineers and data practitioners working on logistics optimization should care because MilleMiglia provides standardized, realistic data to test and train algorithms for the often-understudied middle-mile segment of supply chains.
