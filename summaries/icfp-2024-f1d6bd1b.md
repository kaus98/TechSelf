---
title: "ICFP 2024"
article: "icfp-2024-f1d6bd1b.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/icfp-2024-index/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:22:57+00:00"
---

# Summary: ICFP 2024

## Summary
Jane Street is presenting extensive work at ICFP 2024, focusing heavily on extending the OCaml type system to enhance performance control for users. Key developments include supporting *modal types* (like `local` and `unique`) and a *kind system* to specify unboxed memory layouts, which enables features like "Mixed Blocks." The outcome is a more expressive OCaml, demonstrated through a new Bonsai API that uses `local` witnesses to enforce phase correctness.

## Key points
- Work is focused on OCaml type-system features, code generation, and register allocation.
- The type system supports *modal types* (`local`, `unique`) and a *kind system* for memory layout specification.
- New features allow for defining structures with mixed memory layouts, known as "Mixed Blocks."
- The Bonsai API leverages the `local` mode witness to enforce correct phase transitions during graph building.
- A "bleeding-edge" opam repository is available to allow users to test these features with compatible libraries.
- The team is addressing polymorphism limitations at the kind and mode levels, partially mitigated by `ppx_template`.
- Other features include Labeled Tuples and a zero-overhead option type (`or_null`) prevented from nesting via the kind system.

## Why it matters
Software engineers and data practitioners using OCaml should care because these extensions provide fine-grained control over memory management and parallelism, allowing for safer, higher-performance code.
