---
title: "Polymorphic, Recursive Interfaces Using Go Generics | Stitch Fix Technology – Multithreaded"
article: "polymorphic-recursive-interfaces-using-go-generics-stitch-fix-technology-multith-c89643a6.md"
source: "Stitch Fix Technology"
url: "https://multithreaded.stitchfix.com/blog/2023/02/01/go-polymorphic-interfaces/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:02:44+00:00"
---

# Summary: Polymorphic, Recursive Interfaces Using Go Generics | Stitch Fix Technology – Multithreaded

## Summary
The article demonstrates how Go generics enable the creation of polymorphic interfaces, specifically one where the return type of the `WithFields` method matches the receiver's type. Before generics, this was impossible for structs like `StdoutLogger` and `NoopLogger` due to differing return types. With generics, a `Logger[T]` interface can abstract these types, but the weak type inference in Go often necessitates explicit type parameterization, as seen when using configuration functions like `WithUsername` with a slice of options.

## Key points
- A polymorphic interface `Logger[T any]` was defined to abstract over types like `StdoutLogger` and `NoopLogger`.
- The `WithFields` method in the generic interface returns `T`, matching the receiver type.
- Before generics, the interface could not satisfy types with differing return types for `WithFields` (e.g., `*StdoutLogger` vs. `*NoopLogger`).
- The generic `Config[T Logger[T]]` struct holds a logger of type `T`, constrained by the `Logger[T]` interface.
- Go's type inference is weak, often requiring explicit type specification for generic functions.
- Example functions like `WithUsername` and `WithPassword` require explicit type arguments (e.g., `WithUsername[*NoopLogger]`) when used in a slice of options.

## Why it matters
Software engineers and data practitioners should care because generics solve complex abstraction problems, but they must be aware of Go's weak type inference, which requires explicit parameterization in certain scenarios to avoid compilation errors.
