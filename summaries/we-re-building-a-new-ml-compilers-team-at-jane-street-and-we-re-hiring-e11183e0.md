---
title: "We’re building a new ML compilers team at Jane Street, and we’re hiring!"
article: "we-re-building-a-new-ml-compilers-team-at-jane-street-and-we-re-hiring-e11183e0.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/ml-compilers-at-js/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:37:22+00:00"
---

# Summary: We’re building a new ML compilers team at Jane Street, and we’re hiring!

## Summary
Jane Street is building its own Machine Learning (ML) compiler because existing open-source tools, primarily designed for LLMs, exhibit brittle optimization heuristics and unpredictable performance on their custom trading architectures. The goal is to create a compiler offering high out-of-the-box performance while providing fine-grained, source-level control over optimization decisions. This effort aims to integrate agentic hillclimbing and explore agent-driven formal verification to redefine ML compilation in the age of AI.

## Key points
- Current ML compilers are often buggy and have unpredictable performance on Jane Street's custom architectures.
- The existing optimization heuristics are brittle, and fusion optimizations can drastically affect performance based on model structure.
- The team seeks a compiler that provides good performance while allowing source-level hooks into optimization decisions.
- Plans include integrating agentic hillclimbing directly into the compiler's heuristic decision-making process.
- There is exploration into compilers where agents perform all code generation and then prove their own correctness via formal methods.
- The team benefits from close collaboration with researchers and GPU performance engineers.
- Jane Street possesses an internal reservoir of compiler expertise, including OxCaml, Hardcaml, and various DSLs.

## Why it matters
Software engineers and data practitioners working with complex, custom neural network models should care because this internal development signals a move toward highly controllable, performance-guaranteed ML compilation. It suggests that the next generation of ML tooling will heavily leverage AI agents for optimization and verification.
