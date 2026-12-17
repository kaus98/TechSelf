---
title: "Introducing Ruvy - Shopify"
article: "introducing-ruvy-shopify-01bc9ac2.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/introducing-ruvy"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:39:36+00:00"
---

# Summary: Introducing Ruvy - Shopify

## Summary
Ruvy is an open-sourced toolchain from Shopify that converts Ruby code into a WebAssembly (Wasm) module, building upon `ruby.wasm`. Ruvy offers performance benefits by pre-initializing the Ruby virtual machine and included files during the build process, and it simplifies execution by eliminating the need for runtime WASI arguments. Benchmarks show Ruvy reduces instantiation time by approximately 20% compared to `ruby.wasm` + `wasi-vfs`, and compilation time by about 70% when using Wasmtime.

## Key points
- Ruvy takes Ruby code as input and generates a Wasm module for execution.
- It is built on top of `ruby.wasm` and provides specific optimizations.
- Ruvy pre-initializes the Ruby VM and included files during the build, improving runtime performance.
- It simplifies execution by not requiring WASI arguments to be provided at runtime.
- `ruby.wasm` ports CRuby to Wasm for web browsers (via Emscripten) and non-web environments (via WASI).
- `wasi-vfs` is a tool used with `ruby.wasm` to pack directory contents into the Wasm module at build time.
- Benchmarks show Ruvy reduces instantiation time (e.g., "Hello world") from ~56.5ms to ~44.5ms.
- Ruvy modules require no WASI arguments, making them compatible with environments that cannot configure them.

## Why it matters
Software engineers and data practitioners working with Ruby in WebAssembly environments should care because Ruvy provides a significant performance boost and simplifies deployment by removing the dependency on runtime WASI arguments.
