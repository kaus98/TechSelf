---
title: "Computations that differentiate, debug, and document themselves"
article: "computations-that-differentiate-debug-and-document-themselves-ffff12da.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/computations-that-differentiate-debug-and-document-themselves/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:04:22+00:00"
---

# Summary: Computations that differentiate, debug, and document themselves

## Summary
The article introduces `Gradient_calculator`, a library designed to simplify the process of understanding and managing computational costs by providing automatic differentiation capabilities. This library allows users to define computations once and subsequently evaluate them, automatically calculate partial derivatives, debug intermediate values, and generate LaTeX documentation. Using a toy example and a real-world net market value calculation, the library demonstrates that it allows complex mathematical expressions to be expressed naturally while retaining derivative information, which is crucial for optimization tasks.

## Key points
- `Gradient_calculator` provides functionality to evaluate, differentiate, debug, and document computations.
- The core technique is automatic differentiation (AD), which is implemented using a forward-mode approach.
- The library is specifically tailored for computations modeled naturally, unlike some existing tools that abstract everything to tensors.
- The API allows construction via primitives like `constant`, `variable`, `sum`, and `square`.
- Internally, computations are represented as an expression tree, and evaluation triggers the forward pass of AD.
- The real-world example shows converting standard calculations (like net market value) to use the `Computation` API.
- The library supports specifying black-box calculations where derivatives are computed manually.
- The forward-mode AD cost is proportional to the cost of evaluating the function itself.

## Why it matters
Software engineers and data practitioners, especially those working with complex financial or scientific models, should care because this library allows them to seamlessly integrate derivative calculation into their code without needing to rewrite logic or rely on abstract tensor operations.
