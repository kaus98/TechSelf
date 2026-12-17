---
title: "Why is WebAssembly a second-class language on the web? – Mozilla Hacks - the Web developer blog"
article: "why-is-webassembly-a-second-class-language-on-the-web-mozilla-hacks-the-web-deve-02491a15.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2026/02/making-webassembly-a-first-class-language-on-the-web/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:43:05+00:00"
---

# Summary: Why is WebAssembly a second-class language on the web? – Mozilla Hacks - the Web developer blog

## Summary
WebAssembly (Wasm) is considered a second-class language on the web because its integration with the web platform is not as tight as JavaScript's, leading to a poor developer experience. Key issues include cumbersome code loading (requiring manual JS API calls) and the necessity of complex JavaScript "glue code" to access Web APIs. This forces developers into a steep learning curve, making Wasm feel like a power-user feature rather than a seamless web standard.

## Key points
- Wasm has expanded capabilities significantly since 2017, adding features like shared memories, SIMD, exception handling, and GC support.
- Wasm can interact with the web platform only by utilizing special capabilities provided by JavaScript, which is the first-class language.
- Loading Wasm code is cumbersome, requiring manual use of the WebAssembly JS API, although proposals like `esm-integration` are improving this.
- Accessing Web APIs requires writing "bindings" or "glue code" in JavaScript to bridge Wasm data types (e.g., re-encoding strings).
- This glue code is tedious to write and often requires automatic generation using tools like `embind` or `wasm-bindgen`.
- The second-class status results in a steep developer experience curve compared to JavaScript, often requiring immediate complexity management.
- Compilers struggle to provide first-class web support, often requiring developers to use third-party toolchain distributions.

## Why it matters
Software engineers and data practitioners should care because the current second-class status means Wasm is often overkill for simple tasks, pushing adoption toward large companies that can justify the complexity. This limits Wasm's accessibility and widespread utility across the general web development community.
