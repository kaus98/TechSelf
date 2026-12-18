---
title: "Oxidizing OCaml: Rust-Style Ownership"
article: "oxidizing-ocaml-rust-style-ownership-d98cbd35.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/oxidizing-ocaml-ownership/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:33:20+00:00"
---

# Summary: Oxidizing OCaml: Rust-Style Ownership

## Summary
OCaml's ownership system extends beyond locality to introduce modes for representing ownership, mirroring concepts from Rust. The key modes discussed are `unique` (the sole reference), `shared` (default, potentially aliased), and `exclusive` (the only active reference). These modes enable optimizations like in-place updates and allow for precise API contracts, such as ensuring a resource is used only once before being closed. The outcome is a more expressive and safer system for managing data lifecycle in OCaml, allowing for fine-grained control over mutability and aliasing.

## Key points
- **Modes:** OCaml supports `unique`, `shared` (default), and `exclusive` modes for variables.
- **Uniqueness:** A `unique` variable is the only reference to a value, mirroring Rust's default behavior (transferring ownership upon passing by value).
- **Sub-Moding:** `unique` is a sub-mode of `shared`, meaning a unique variable can be treated as shared, but not vice versa.
- **Strong Updates:** Using `overwrite` on a `unique` record allows for in-place updates, even changing the value's type safely.
- **Borrowing:** The `&` syntax weakens a mode to `local shared` (or `local exclusive`), allowing the value to be used multiple times without consuming the unique reference.
- **Exclusivity:** The `exclusive` mode allows mutation while guaranteeing that the reference is the only active one, but unlike `unique`, it permits other references to exist.
- **Exclusively Mutable Fields:** Fields can be marked `exclusively mutable`, allowing in-place mutation via an exclusive reference while appearing immutable to shared references.

## Why it matters
Software engineers and data practitioners should care because these modes allow them to write code with Rust-like guarantees in OCaml, enabling better performance through in-place updates and preventing data races/use-after-free errors through explicit ownership tracking.
