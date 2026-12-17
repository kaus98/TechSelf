---
title: "Writing a DSL for high performance parallel programming in OxCaml"
article: "writing-a-dsl-for-high-performance-parallel-programming-in-oxcaml-36ea49a5.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/writing-a-dsl-for-high-performance-parallel-programming-in-oxcaml/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:44:14+00:00"
---

# Summary: Writing a DSL for high performance parallel programming in OxCaml

## Summary
A compiler for a Domain Specific Language (DSL) was built to make Single Program, Multiple Data (SPMD) programming more ergonomic for high-performance SIMD code in OxCaml. The DSL allows users to write kernels once, which the compiler then translates for multiple architectures, overcoming the limitations of architecture-specific C loops. Key features include supporting SPMD abstraction over SIMD intrinsics and utilizing runtime metaprogramming for Just-In-Time (JIT) compilation. This results in code that is easier to write, maintain, and highly optimized, even adapting to runtime data.

## Key points
- The DSL utilizes the SPMD model, which is a higher-level abstraction than SIMD intrinsics, allowing the compiler to make optimal hardware utilization decisions.
- The compiler translates kernel definitions into a Directed Acyclic Graph (DAG) modeled by a GADT.
- The DSL supports three forms of parallel control flow: `select` (varying condition, both branches evaluated), `if_` (uniform condition, untaken branch skipped), and `if_var` (varying condition, untaken branch may or may not be executed).
- Runtime metaprogramming is used to implement JIT compilation, enabling code generation while the program is running.
- The compiler can use runtime data (e.g., the value of a `metric`) to compile away branches, producing specialized, efficient code paths.
- The front end supports numeric types (e.g., `F32`, `I64`) and implements graph construction via `Spmd.open_ graph`.
- The kernel is defined by writing a function that computes a single output entry, which the compiler then loops over.

## Why it matters
Software engineers and data practitioners working with performance-critical, highly parallel code in OxCaml should care because this DSL drastically simplifies the development and maintenance of SIMD kernels while providing superior optimization capabilities through runtime compilation.
