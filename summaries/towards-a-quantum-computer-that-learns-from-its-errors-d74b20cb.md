---
title: "Towards a quantum computer that learns from its errors"
article: "towards-a-quantum-computer-that-learns-from-its-errors-d74b20cb.md"
source: "Google Research Blog"
url: "https://research.google/blog/towards-a-quantum-computer-that-learns-from-its-errors/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:43:49+00:00"
---

# Summary: Towards a quantum computer that learns from its errors

## Summary
By integrating reinforcement learning (RL) with quantum error correction (QEC), the researchers demonstrated a method for a quantum computer to continuously adapt to drift and maintain stability during long computations. The key finding is that RL agents can autonomously steer thousands of control parameters using error detection events as a learning signal, leading to significant improvements in logical stability. This outcome enables a quantum computer to operate continuously without needing to fully terminate the computation for recalibration.

## Key points
- RL framework is used to autonomously steer thousands of control parameters based on quantum error detections.
- QEC creates "logical qubits" from physical qubits using parity checks to digitize analog noise into binary error events.
- The RL agent uses QEC detection events not just for decoding, but as an active learning signal to counteract drift.
- On the Willow superconducting processor, RL steering improved logical stability 3.5-fold compared to standard tuning.
- RL fine-tuning suppressed the logical error rate by an additional 20% even after exhaustive expert calibration.
- Record low logical errors were achieved: fewer than one per thousand cycles for the surface code and one per hundred for the color code.
- Simulations with hundreds of qubits showed that the required RL training epochs are independent of system size.

## Why it matters
Software engineers and data practitioners should care because this work establishes a new paradigm where quantum computers can learn from their own errors, allowing for continuous, stable computation. This addresses a fundamental bottleneck for running useful, long-duration quantum algorithms.
