---
title: "Science One Framework: A verifiable autonomous research framework via Chain-of-Evidence"
article: "science-one-framework-a-verifiable-autonomous-research-framework-via-chain-of-ev-ea10becd.md"
source: "Google Research Blog"
url: "https://research.google/blog/science-one-framework-a-verifiable-autonomous-research-framework-via-chain-of-evidence/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:38:25+00:00"
---

# Summary: Science One Framework: A verifiable autonomous research framework via Chain-of-Evidence

## Summary
The Science One Framework introduces a verifiable autonomous research prototype that combats AI hallucinations by natively building Chain-of-Evidence (CoE) chains, evaluated by the CoE Audit protocol. Baseline systems exhibit issues like up to 21% hallucinated references and code/text misalignments, while Science One achieves zero phantom references and fully verifiable scores. This framework successfully matches or exceeds human expert performance on five ADRS tasks and achieves state-of-the-art results on MLE-Bench and Parameter-Golf.

## Key points
- **Chain-of-Evidence (CoE):** A framework ensuring every research claim has a recorded evidence chain (completeness) and that chain genuinely supports the claim (correctness).
- **Science One Framework:** An autonomous prototype that builds CoE by construction through three modules: Problem Investigator, Discovery Engine, and Paper Writer/Claim Verifier.
- **Problem Investigator:** Grounds literature by building a citation graph via Semantic Scholar API, eliminating reliance on model memory for references.
- **Discovery Engine:** Systematically explores and exploits ideas across parallel branches, compiling raw evaluator outputs into a read-only record.
- **CoE Audit:** An automated protocol with four integrity checks: Score verification, Specification violation, Reference verification, and Method-code alignment.
- **Results:** Science One led on all four CoE Audit integrity checks across five ADRS tasks, achieving zero phantom references compared to baseline rates up to 21%.
- **Performance:** The framework matched or exceeded human expert performance on all five ADRS tasks and achieved state-of-the-art results on Parameter-Golf.

## Why it matters
Software engineers and data practitioners working with LLM agents should care because this framework provides a rigorous, verifiable standard for trusting AI-generated scientific outputs. It demonstrates that high performance can be achieved without sacrificing the critical ability to audit and trust the underlying evidence.
