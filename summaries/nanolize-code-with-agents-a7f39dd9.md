---
title: "Nanolize Code with Agents"
article: "nanolize-code-with-agents-a7f39dd9.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.10354"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:06:26+00:00"
---

# Summary: Nanolize Code with Agents

## Summary
Nanolize is a system that rewrites bloated open-source software repositories into compact "nano" versions by rebuilding them from scratch based on a behavioral specification. This process separates code rewriting from verification, using roles like the Author, Test Designer, and Verifier to ensure functional consistency. Across nine full-repository rewrites, nanolize achieved an average code size reduction of 45.3% while passing all 715 behavior checks. Furthermore, agents using the rewritten Detectron2 code required 36.5% fewer tokens for downstream understanding tasks.

## Key points
- **Goal:** Rewrite bloated repositories into compact implementations while preserving behavior.
- **Methodology:** Rebuilds the repository from scratch using a behavioral specification, rather than modifying in place.
- **Roles:** Utilizes four core roles: Controller (scheduler), Author (writer/repairer), Test Designer (test creator), and Verifier (deterministic checker).
- **Anti-Hacking Firewall:** Ensures functional consistency by isolating the Author (never sees tests) and Test Designer (never sees new code).
- **Evaluation (Full Repositories):** Average code size reduction of 45.3% across nine repositories, passing all 715 checks.
- **Evaluation (Multi-Language):** Average code size reduction of 58.8% across 14 repositories (in C, C++, Rust, Go, etc.).
- **Downstream Benefit:** Agents using the rewrite required 36.5% fewer tokens for Detectron2 understanding tasks.
- **Oversight:** Features a three-page web interface (Review, Run, Report) for user control over target features.

## Why it matters
Software engineers and data practitioners working with large codebases should care because nanolize directly reduces the cognitive load and token costs associated with understanding, modifying, and running complex code.
