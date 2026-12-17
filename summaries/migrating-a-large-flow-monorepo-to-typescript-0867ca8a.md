---
title: "Migrating a Large Flow Monorepo to TypeScript"
article: "migrating-a-large-flow-monorepo-to-typescript-0867ca8a.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/08/migrating-a-large-flow-monorepo-to-typescript.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:51:58+00:00"
---

# Summary: Migrating a Large Flow Monorepo to TypeScript

## Summary
Yelp migrated its large Flow monorepo to TypeScript to leverage its superior ecosystem, stability, and community adoption over Flow. The migration involved converting packages one by one, using tools like `flowts` and `flowgen` to automate the process while maintaining type integrity throughout. The outcome was a successful, gradual transition, leading to a highly polished TypeScript development experience and a significant increase in type coverage across the monorepo.

## Key points
- The migration was driven by TypeScript's advantages over Flow, including a larger DefinitelyTyped repository and better stability.
- The strategy was gradual, converting packages individually to avoid a massive, risky rewrite while maintaining type safety.
- The process utilized `flowts` for bulk Flow-to-TypeScript conversion, augmented by custom codemods.
- `flowgen` was used to convert generated `.d.ts` files back into Flow-compatible type headers.
- The monorepo structure allowed for ecosystem-wide tool updates via a single PR, simplifying the process.
- An extensive dogfooding period converted 90 foundational packages to polish the tooling before a wider release in May 2023.
- Post-launch, the migration accelerated from 100 converted packages to over 270 in six months out of 570 total.
- Tools were developed to analyze the dependency graph, assigning "importance scores" to guide team prioritization.

## Why it matters
Software engineers and data practitioners working with large JavaScript codebases should care because this demonstrates a robust, scalable pattern for adopting new type systems without sacrificing type safety or overwhelming development teams.
