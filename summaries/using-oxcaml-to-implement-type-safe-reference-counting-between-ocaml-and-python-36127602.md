---
title: "Using OxCaml to implement type-safe reference counting between OCaml and Python"
article: "using-oxcaml-to-implement-type-safe-reference-counting-between-ocaml-and-python-36127602.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/oxcaml-typesafe-reference-counting-python/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:35:24+00:00"
---

# Summary: Using OxCaml to implement type-safe reference counting between OCaml and Python

## Summary
The article details the challenge of delayed object deallocation when bridging OCaml and Python, where standard reference counting can lag behind the OCaml garbage collector's cleanup cycle, especially with large data structures. By leveraging OxCaml's features, specifically the `@local` and `@unique` annotations, developers can statically guarantee prompt deallocation. This allows for the implementation of typesafe reference counting between the two languages, making memory management errors impossible by construction.

## Key points
- PyOCaml bridges OCaml and Python, but memory management issues arise when Python objects are represented as OCaml values (`Py.Object.t`).
- Python uses reference counting, while OCaml uses a scanning and moving garbage collector.
- When wrapping a Python object, the OCaml value's finalizer delays the decrement of the Python reference count.
- The `@local` annotation in OxCaml signifies a value won't escape a function call, allowing the skipping of a reference count increment.
- The `@unique` annotation signifies the handle is the sole owner, allowing a direct return to Python without an increment.
- By applying these modes, developers can safely construct `Py.Object.t` values without increasing the reference count when borrowing arguments.

## Why it matters
Software engineers and data practitioners working with large-scale systems integrating OCaml and Python should care because these features eliminate the risk of memory leaks and delayed deallocation bugs, ensuring prompt resource cleanup.
