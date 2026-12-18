---
title: "WeVisForensics: Self-Evolving Agent for Omni AI-Generated Video Detection"
article: "wevisforensics-self-evolving-agent-for-omni-ai-generated-video-detection-3c9a12c0.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.21373"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:24:35+00:00"
---

# Summary: WeVisForensics: Self-Evolving Agent for Omni AI-Generated Video Detection

## Summary
WeVisForensics introduces an agentic framework that coordinates a main investigator agent with a self-evolving library of forensic inspector sub-agents to detect AI-generated video artifacts. The system employs a Dual-Timescale Policy Optimization (DTPO) strategy, allowing the investigator to update rapidly per batch while inspectors refine slowly across steps, guided by annotated artifact intervals. Experiments demonstrate that WeVisForensics achieves an average detection accuracy of 95.2% across various benchmarks, surpassing the strongest prior detector by 9.0% while ensuring verdicts are grounded in localized evidence.

## Key points
- **Framework:** WeVisForensics, an agentic paradigm coordinating a main investigator agent with a Forensic Sub-agent Library (FSL) of inspectors.
- **Core Mechanism:** Dual-Timescale Policy Optimization (DTPO) trains the investigator fast (every batch) and the inspectors slow (every H steps).
- **FSL Roles:** Inspectors cover visual appearance, physical consistency, common sense, OCR consistency, and audio analysis.
- **Adaptive Analysis:** The investigator dynamically decides which inspector to call and over which temporal window.
- **Dataset:** Curated **ForenCue-30K**, which provides role-specific annotations and agentic interaction trajectories.
- **Benchmark:** Introduced **AgenticCue**, which evaluates both detection accuracy and the precision of sub-agent invocation.
- **Performance:** Achieved 95.2% average detection accuracy across in-domain, out-of-domain, and agentic benchmarks.

## Why it matters
Software engineers and data practitioners working in media forensics or generative AI detection should care because this framework provides a robust, self-improving architecture that moves beyond single-pass reasoning and static expert pipelines.
