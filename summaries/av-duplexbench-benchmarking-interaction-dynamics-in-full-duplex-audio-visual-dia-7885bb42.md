---
title: "AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue"
article: "av-duplexbench-benchmarking-interaction-dynamics-in-full-duplex-audio-visual-dia-7885bb42.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11004"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:52:36+00:00"
---

# Summary: AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue

## Summary
AV-DuplexBench is a unified benchmark designed to evaluate full-duplex audio-visual interaction by organizing dynamics across three orthogonal dimensions: assistant state, cue modality, and expected behavior, forming a $2 \times 2 \times 2$ taxonomy. This framework instantiates nine interaction tasks across 845 curated audio-video clips, using task-specific metrics and harmonic means to yield an overall interaction score. Comprehensive evaluations of 13 current systems reveal significant performance gaps, showing models struggle to ground decisions in continuous visual streams while speaking and often fail to balance timely behavior change with robust preservation.

## Key points
- The benchmark organizes interactions using a $2 \times 2 \times 2$ taxonomy based on: Assistant State (speaking vs. silent), Cue Modality (audio vs. visual), and Expected Behavior (change vs. preserve).
- It comprises nine interaction tasks instantiated across 845 curated audio-video clips.
- Evaluation metrics are task-specific, including Interruption Success Rate (ISR), New-Query Change Response Rate (NQRR), False Interruption Rate (FIR), Spurious Response Rate (SRR), Turn-Taking Rate (TTR), Barge-In Rate (BIR), Proactive Response Rate (PRR), and Spurious Proactive Response Rate (SPRR).
- The performance of paired change-and-preservation capabilities is aggregated using harmonic means into group and overall scores.
- Existing systems show performance gaps, particularly in grounding decisions in continuous visual streams while speaking.
- The benchmark addresses limitations of prior work by jointly evaluating change and preservation across all state/modality combinations.

## Why it matters
Software engineers and data practitioners working on real-time audio-visual assistants should care because AV-DuplexBench provides a unified, comprehensive standard to rigorously test and compare the true capabilities of their models in natural, dynamic human-AI interaction.
