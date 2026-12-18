---
title: "A look at OCaml 4.08"
article: "a-look-at-ocaml-4-08-0aaa6816.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/a-look-at-ocaml-4.08/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:55:24+00:00"
---

# Summary: A look at OCaml 4.08

## Summary
OCaml 4.08 introduced several significant features, including simple support for GADTs in `or`-patterns and shadowing items from `include`. Key updates also involve syntax improvements like private structure/signature items and the merging of the parser to Menhir. The outcome is a more expressive and robust language, though some planned features, like improved type propagation in `let` expressions, were deferred due to complexity.

## Key points
- **GADTs in or-patterns:** Simple support is merged upstream, allowing patterns like `| Int | Bool -> false` for GADTs.
- **Shadowing from include:** Allows cleaner syntax for `include Foo` when `Foo` contains a `Bar` module.
- **Private Items:** New syntax `type t := int list` and `module L := List` is implemented for private items in signatures and structures.
- **Parser Migration:** The parser was moved to Menhir (via PR#292), though advanced error handling is not yet fully utilized.
- **Unsigned Integers:** Unsigned integer operations were added to `Int32`, `Int64`, and `Nativeint` modules (PR#1458).
- **Monadic let operators:** Support for `let*` and `let%map` was added to the language itself (PR#1947).
- **Type Propagation:** The desired order change for type-checking `let` expressions (t $\to$ e $\to$ p) was deferred.
- **Transparent Ascription:** Internal changes supporting this feature were merged, including removing positions from paths (PR#1610).

## Why it matters
Software engineers and data practitioners using OCaml benefit from cleaner syntax and enhanced type-level expressiveness, while those working on compilers and type systems gain access to foundational improvements in the language's core mechanics.
