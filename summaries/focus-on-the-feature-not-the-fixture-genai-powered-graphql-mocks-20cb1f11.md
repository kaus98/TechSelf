---
title: "Focus on the Feature, Not the Fixture: GenAI powered GraphQL mocks"
article: "focus-on-the-feature-not-the-fixture-genai-powered-graphql-mocks-20cb1f11.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/focus-on-the-feature-not-the-fixture-genai-powered-graphql-mocks-ea069670af02?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:08:44+00:00"
---

# Summary: Focus on the Feature, Not the Fixture: GenAI powered GraphQL mocks

## Summary
The article introduces `mockql-rs`, a tool that leverages Generative AI (GenAI) and GraphQL to automatically generate contextual mock responses, eliminating the need for manually maintained, drifting fixtures. By annotating fields in a query with `@mock` and providing hints, the tool instructs an LLM to fill in only the specified fields while respecting the schema. This process allows developers to build UIs against realistic, context-aware data immediately, even when backend resolvers are pending.

## Key points
- `mockql-rs` combines a GraphQL schema, query hints, and an LLM to generate mock responses.
- The `@mock` directive is used in the query to specify which fields should be mocked.
- The tool parses the operation and validates it against the schema before prompting the LLM.
- It supports contextual mocking, where some fields are resolved by the real backend and others are mocked by the LLM based on upstream data.
- The execution flow involves four stages: Parse, Split, Prompt, and Merge.
- `mockql-rs` is provided as a CLI, allowing integration across any language, test runner, or CI environment without requiring an SDK.
- The combination of LLMs' ability to fill shapes and GraphQL's strict typing makes mocking practical.

## Why it matters
Software engineers and data practitioners working with GraphQL prototypes should care because this tool drastically reduces the "tax" of mock data, allowing them to iterate faster and ship demos sooner by keeping mocks synchronized with the evolving schema.
