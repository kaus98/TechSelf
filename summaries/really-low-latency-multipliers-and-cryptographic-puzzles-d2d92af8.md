---
title: "Really low latency multipliers and cryptographic puzzles"
article: "really-low-latency-multipliers-and-cryptographic-puzzles-d2d92af8.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/really-low-latency-multipliers-and-cryptographic-puzzles/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:35:46+00:00"
---

# Summary: Really low latency multipliers and cryptographic puzzles

## Summary
This article details the use of FPGAs to achieve extremely low latency in solving cryptographic puzzles, specifically a scaled-down version of Ron Rivest's 1999 puzzle. The key achievement was the development of a Predictive Montgomery multiplier, which allowed the VDF iteration to be performed in just 25.2ns at an operating frequency of 158.6MHz. This demonstrates how specialized hardware design can drastically outperform general-purpose computation for these types of problems.

## Key points
- FPGAs offer the speed of an ASIC without design commitment and are now cost-effective (e.g., $5,000 card on AWS for < $3/hour).
- The puzzle involves calculating $2^{2^t} \pmod{n}$, where $t \approx 233$ and $n$ is a 1024-bit semiprime.
- **Ozturk multiplier** utilized Redundant Bit Representation (RBR) and modulo reduction via lookup tables, achieving 25.2ns per iteration.
- The **Predictive Montgomery multiplier** was the final round winner, incorporating Montgomery's algorithm with RBR.
- Key features of the Predictive Montgomery multiplier include using a Log-3 compressor circuit with fast-carry and implementing predictive branching to fit the design within a single FPGA SLR using 2272 DSPs.
- The predictive branching allows the multiplier to calculate only necessary partial products (full square, lower, or upper) before branching to a full 2048-bit calculation if needed.

## Why it matters
Software engineers and data practitioners working with blockchain, decentralized systems, or high-frequency trading should care because this showcases how specialized hardware (FPGAs) can provide orders of magnitude lower latency for critical cryptographic operations compared to standard CPU/GPU implementations.
