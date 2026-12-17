---
title: "Exporting Node Modules in 2022"
article: "exporting-node-modules-in-2022-e99212a1.md"
source: "Groupon Product and Engineering"
url: "https://medium.com/groupon-eng/exporting-node-modules-in-2022-e8fd97f0f5a9?source=rss----5c13a88f9872---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:07:10+00:00"
---

# Summary: Exporting Node Modules in 2022

## Summary
This article discusses best practices for exporting modules in NPM packages to maximize compatibility across different JavaScript environments, focusing on CommonJS (CJS) and Native ES Modules (ESM). The key advice is to favor named exports over default or bare exports, and to publish packages compiled to CommonJS, even if the source is ESM or TypeScript. Following these guidelines helps ensure a consistent developer experience across various tooling and runtime setups.

## Key points
- **CommonJS (CJS):** Exports are synchronously available via `module.exports`, supporting dynamic construction and allowing imports into both CJS and ESM files.
- **Native ES Modules (ESM):** Supports named exports (`export const`), default exports (`export default`), and asynchronous imports (`import()`), which is necessary when importing ESM into CJS.
- **Babel/TypeScript Compilation:** Code compiled from ESM often results in an object containing a `default` property in CJS, which differs from a bare function export.
- **Recommendation 1 (New Code):** Avoid default or bare exports in public interfaces; use named exports for consistency.
- **Recommendation 2 (CJS Style):** When writing new CJS, use a style resembling named exports (e.g., `exports.someFn = someFn;`).
- **Recommendation 3 (Publishing):** Currently, publish as CommonJS, even if the source is ESM or TypeScript, and avoid setting `type: "module"` in `package.json` for the published artifact.
- **Recommendation 4 (Typing):** Include `.d.ts` files even when writing JavaScript to aid tooling and refactoring.

## Why it matters
Software engineers and data practitioners building reusable NPM packages must adopt these conventions to prevent compatibility headaches when users import their code into different projects running various JavaScript runtimes or using different tooling.
