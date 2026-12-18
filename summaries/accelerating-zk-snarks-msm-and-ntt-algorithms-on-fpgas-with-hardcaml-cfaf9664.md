---
title: "Accelerating zk-SNARKs - MSM and NTT algorithms on FPGAs with Hardcaml"
article: "accelerating-zk-snarks-msm-and-ntt-algorithms-on-fpgas-with-hardcaml-cfaf9664.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/zero-knowledge-fpgas-hardcaml/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:57:32+00:00"
---

# Summary: Accelerating zk-SNARKs - MSM and NTT algorithms on FPGAs with Hardcaml

## Summary
A consortium submitted solutions for Multi-Scalar Multiplication (MSM) and Number Theoretic Transform (NTT) using Hardcaml on FPGAs, aiming to advance zero-knowledge cryptography. The MSM solution, implemented on the BLS12-377 curve, won first place in the ZPrize MSM track by achieving a 4-round latency of 20.331s for 226 inputs. The power-area-performance balanced NTT solution secured second place in the NTT track. These results demonstrate significant acceleration of core zk-SNARK components, making proof construction faster for large constraint sizes.

## Key points
- **MSM Solution:** Implemented a heavily optimized version of Pippenger’s algorithm on the BLS12-377 curve.
- **MSM Performance:** Achieved a 4-round latency of 20.331s for 226 inputs, resulting in a masked 1-round latency of 5.083s.
- **MSM Architecture:** Utilizes a fully pipelined elliptic curve point adder with over 200 pipeline stages, splitting computation between the FPGA and x86 host.
- **NTT Solution:** Implemented the 4-step algorithm over a 224 NTT using the Solinas prime.
- **NTT Architecture:** Decomposed the NTT into smaller, parallelizable transforms (size 212) implemented across multiple cores.
- **NTT Performance:** Achieved a 224 NTT latency of 0.0450s when using 64 cores.
- **Resource Utilization:** The MSM design averages 52 watts power usage, while the NTT design scales resource usage (LUTs, Registers, DSP, BRAM36, URAM) with core count.
- **Overall Goal:** To accelerate zk-SNARK proof construction, where NTT (30%) and MSM (70%) consume most of the time.

## Why it matters
Software engineers and data practitioners working with zk-SNARKs should care because these FPGA implementations provide state-of-the-art performance gains for the most time-consuming cryptographic primitives. This acceleration directly translates to faster proof generation times for complex zero-knowledge applications.
