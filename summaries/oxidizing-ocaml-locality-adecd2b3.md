---
title: "Oxidizing OCaml: Locality"
article: "oxidizing-ocaml-locality-adecd2b3.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/oxidizing-ocaml-locality/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:33:03+00:00"
---

# Summary: Oxidizing OCaml: Locality

## Summary
Jane Street is extending OCaml with a system of *modes* to better support Rust-like features such as stack allocation and guaranteed data race freedom, without sacrificing OCaml's core flexibility. These modes track properties like locality, allowing the compiler to emit lower-allocation code and statically guarantee value lifespans. By default, variables are `global` (heap-allocated), but explicit or inferred `local` modes allow values to be stack-allocated within their enclosing region. This system enables users to opt into explicit memory management when performance is critical, while retaining the convenience of garbage collection otherwise.

## Key points
- **Modes:** A system attached to variables (in `let` bindings or function parameters) tracking properties like locality and uniqueness.
- **Global Mode:** The default mode; variables with this mode can escape any region and reference the heap.
- **Local Mode:** Variables with this mode cannot escape their enclosing region and may reference the stack.
- **Local Variables:** Variables whose lifetime does not exceed their enclosing stack frame (region).
- **Local Returns:** The `exclave` keyword allows a function to return a value allocated in the *enclosing* region, enabling stack-allocated data structures to be returned.
- **API Design:** Modes allow enforcing guarantees on APIs; for instance, declaring a parameter as `local` restricts the callee from stashing the value.
- **Mode vs. Type:** Modes encode properties independent of data layout, whereas types describe data structures; syntax like `type @ mode` allows specifying a mode on a type.
- **Locality vs. Lifetimes:** Unlike Rust's type-centric lifetimes, OCaml's modes preserve type inference, avoiding pervasive complexity.

## Why it matters
Software engineers and data practitioners using OCaml should care because this extension allows them to achieve high-performance, low-allocation code patterns common in Rust, while benefiting from OCaml's convenient garbage collection and type inference.
