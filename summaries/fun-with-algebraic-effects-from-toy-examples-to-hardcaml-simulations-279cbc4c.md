---
title: "Fun with Algebraic Effects - from Toy Examples to Hardcaml Simulations"
article: "fun-with-algebraic-effects-from-toy-examples-to-hardcaml-simulations-279cbc4c.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/fun-with-algebraic-effects-hardcaml/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:13:48+00:00"
---

# Summary: Fun with Algebraic Effects - from Toy Examples to Hardcaml Simulations

## Summary
This article introduces and advocates for using algebraic effects in OCaml 5 as a more elegant alternative to traditional monads for modeling computation, demonstrated through porting a Hardcaml simulation library. Key benefits include cleaner code by avoiding the "infection" of monads and enabling the use of unboxed types and local mode features. The outcome is a more natural and composable way to write concurrent and effectful code, exemplified by a simple increment/decrement computation.

## Key points
- Algebraic effects are a new OCaml 5 feature designed for general-purpose concurrent execution.
- They offer a more elegant alternative to monads, allowing most monadic patterns to be implemented cleanly.
- Monads can "infect" code, leading to noisy syntax (e.g., `let%bind`) and requiring special library functions.
- Effects allow code to return a normal value while still performing suspended operations (like `E.perform`).
- Effects solve issues with unboxed types and local mode by shifting environment management to the runtime.
- The `Handled_effect` library is used to implement and interact with these effects.
- Computations are defined with a type signature like `E.Handler.t @ local -> 'a`.
- The core interaction involves calling `E.perform` within the computation, which jumps to the operations handler.

## Why it matters
Software engineers and data practitioners working with OCaml should care because algebraic effects provide a cleaner, more idiomatic way to structure complex, effectful code compared to traditional monadic patterns. This leads to easier reading, better composability, and better integration with modern language features.
