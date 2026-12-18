---
title: "Oxidizing OCaml: Data Race Freedom"
article: "oxidizing-ocaml-data-race-freedom-cdddcbcb.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/oxidizing-ocaml-parallelism/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:32:45+00:00"
---

# Summary: Oxidizing OCaml: Data Race Freedom

## Summary
This article details how OCaml, leveraging modes, can achieve statically data-race-free APIs in multicore environments, extending its capabilities beyond simple ownership. By using `sync` and `unsync` modes, the system ensures that shared mutable data is handled safely, preventing undefined behavior caused by concurrent writes. The outcome is a system where data races are unrepresentable, allowing for parallel code that is robust, even when using shared mutable structures like mutexes.

## Key points
- OCaml 5 introduces shared-memory parallelism via *domains* corresponding to OS threads, utilizing `async-await` semantics.
- Naive parallelism with mutable state leads to data races, which OCaml's memory model handles by preserving type safety, but bugs persist.
- The `sync` mode guarantees a value is sharable between domains, while `unsync` values restrict sharing.
- `sync` parameters require the caller to provide sharable values, whereas `unsync` parameters do not encode this promise.
- The `parallel` function signature was extended to require `sync` closures and return a `sync` result, preventing races.
- Exclusive mutability alone forces explicit movement of values between domains, which is restrictive for shared structures.
- Mutexes are introduced as a solution to allow safe sharing of mutable state, implemented via `Mutex.create` and `Mutex.with_lock`.
- Mutexes are created from `unique sync` values, ensuring the mutex holds the only pointer to its contents and is visible to other domains.

## Why it matters
Software engineers and data practitioners working with concurrent OCaml code should care because this mechanism allows them to write parallel code without fear of data races, while retaining the convenience of the garbage collector over strict ownership tracking.
