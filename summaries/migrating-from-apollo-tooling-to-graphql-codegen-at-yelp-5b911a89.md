---
title: "Migrating from Apollo Tooling to GraphQL Codegen at Yelp"
article: "migrating-from-apollo-tooling-to-graphql-codegen-at-yelp-5b911a89.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/07/migrating-to-graphql-codegen.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:52:09+00:00"
---

# Summary: Migrating from Apollo Tooling to GraphQL Codegen at Yelp

## Summary
Yelp migrated its frontend tooling from the deprecated `apollo-tooling` to GraphQL Codegen to maintain compile-time type safety for GraphQL queries in its React monorepo. The migration was challenging due to differences in output structure, such as file naming and custom type syntax, but the team achieved a transparent swap without requiring developers to change their code. They initially used a "blackbox" post-processing approach, but ultimately forked and patched GraphQL Codegen plugins to perfectly match the old output while resolving concurrency issues inherent to large monorepos.

## Key points
- The goal was to replace `apollo-tooling` with GraphQL Codegen to provide compile-time type definitions for GraphQL operations.
- The migration avoided requiring developers to change any line of their existing code by aiming for a transparent interface swap.
- Key differences between the tools include file naming (e.g., `GetUser.ts` vs. `UserProfile.ts`), external vs. inline global types, and custom type syntax (e.g., `Maybe<T>` vs. `T | null`).
- The initial "blackbox" approach involved custom Node scripts to post-process generated files (splitting, inlining, stripping wrappers).
- A concurrency issue in large monorepos was identified where multiple processes could generate types for the same fragment simultaneously, causing artifacts.
- The team patched the `typescript-operations` and `near-operation-file` plugins to fix the concurrency issue and match the desired output structure.
- The final solution involved upstreaming these modifications to the official GraphQL Codegen project, collaborating with maintainer Eddy Nguyen.

## Why it matters
Software engineers and data practitioners working with large-scale GraphQL frontends should care because this demonstrates a robust, low-disruption path for upgrading critical tooling dependencies while ensuring type safety and stability.
