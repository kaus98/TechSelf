---
title: "Focus on the Feature, Not the Fixture: GenAI powered GraphQL mocks"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/focus-on-the-feature-not-the-fixture-genai-powered-graphql-mocks-ea069670af02?source=rss----38998a53046f---4"
author: "Samuel Vazquez"
published: "2026-07-31"
fetched_at: "2026-12-15T06:10:03+00:00"
tags: []
---

# Focus on the Feature, Not the Fixture: GenAI powered GraphQL mocks

_Original: https://medium.com/expedia-group-tech/focus-on-the-feature-not-the-fixture-genai-powered-graphql-mocks-ea069670af02?source=rss----38998a53046f---4_

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--ea069670af02------------------------------------------)

[GraphQL](https://medium.com/tag/graphql?source=post_page---header_tags--ea069670af02------------------------------------------)

[Rust](https://medium.com/tag/rust?source=post_page---header_tags--ea069670af02------------------------------------------)

[Artificial Intelligence](https://medium.com/tag/artificial-intelligence?source=post_page---header_tags--ea069670af02------------------------------------------)

[LLM](https://medium.com/tag/llm?source=post_page---header_tags--ea069670af02------------------------------------------)

## [Expedia Group Technology — Engineering](https://medium.com/expedia-group-tech/subpage/engineering)

## Combine a GraphQL schema, hints and a LLM to generate contextual GraphQL mock responses

[Samuel Vazquez](https://medium.com/@samvazquez_53391?source=post_page---byline--ea069670af02------------------------------------------)

4 min read

·

Jul 31, 2026

--

Press enter or click to view image in full size

Photo by Samuel Vazquez somewhere in New Zealand

A product developer on our navigation header team spent an afternoon hand-typing a 200-line GraphQL JSON mock response so they could keep building the UI while a resolver was pending to be implemented. The schema changed the next morning. We threw the mock away. That is the boring tax on every GraphQL prototype: mocks that drift, fixtures that rot, frontends blocked on backends, and demos slipping because nobody wanted to update the same mock data again. Mock data is just data. It should not be the most expensive part of trying an idea.

### GenAI + GraphQL: a match made in heaven

Most tools that promise “AI generates an API” share the same flaw: the model invents a shape from scratch, and you spend the afternoon reshaping its output to match your actual types.

GraphQL flips that. The selection set is the spec. The schema is the type system. Hand an LLM a query and it already knows the exact JSON it must return, field by field, type by type. That’s the unlock: LLMs are bad at inventing shapes and great at filling them in, and GraphQL hands them a bounded shape for free.

[mockql-rs](https://github.com/ExpediaGroup/mockql-rs) is what happens when you take that pairing seriously: mark what you want mocked directly in the query with a “@mock” directive:

```
query LoyaltyRewards @mock {  loyaltyRewards {    heading @mock(hint: "Platinum member") {       text     }    subtitles @mock(hint: "At least 4 items") {       text       theme     }  }}
```

Annotate the field, add a hint, keep building. **mockql-rs** parses the operation, validates it against the schema, and prompts an LLM to fill in **only** the fields you annotated with “@mock”.

```
{  "data": {    "loyaltyRewards": {      "heading": { "text": "Welcome back, Platinum Member" },      "subtitles": [        { "text": "2,450 points until your next reward", "theme": "HIGHLIGHT" },        { "text": "3 nights earned this quarter", "theme": "STANDARD" },        { "text": "Breakfast included on your next stay", "theme": "POSITIVE" },        { "text": "Suite upgrade available at checkout", "theme": "POSITIVE" }      ]    }  }}
```

No handwritten fixtures. The mock lives in the query and the response matches the schema, always. GraphQL stays the contract. The LLM never invents an API, it fills in the shape that the schema has already drawn.

### Contextual mocking

The real power of **mockql-rs** shows up when you need **most** of a response from your actual backend but one field isn’t ready, or even available yet.

```
query TripDetails($id: ID!) {  trip(id: $id) {    property {      name      address    }    recommendations @mock(hint: "5 most popular nearby restaurants") {      title      description      distance    }  }}
```

```
{  "data": {    "trip": {      "property": { // <- Real upstream data        "name": "Hotel Palazzo Pischedda",        "address": "Via Roma, 09089 Bosa OR, Italy"      },      "recommendations": [ // <- Context-aware GenAI mock data        {          "title": "Ristorante Sa Pischedda",          "description": "Located directly at the hotel, famous for its authentic Sardinian seafood dishes, fresh handmade pasta, and excellent local Vermentino wine.",          "distance": "0.0 miles"        },        {          "title": "Locanda di Corte",          "description": "Charming restaurant nestled in the historic medieval center, serving traditional Bosa cuisine with a modern twist in an intimate courtyard.",          "distance": "0.3 miles"        },        {          "title": "Ristorante Borgo Sant'Ignazio",          "description": "Cozy, rustic eatery offering hearty Sardinian meats, local cheeses, and traditional dishes inside a beautifully restored stone building.",          "distance": "0.2 miles"        },        {          "title": "Aldualis Ristorante",          "description": "Slightly elevated restaurant outside the historic center offering a refined contemporary take on regional recipes with stunning views over Bosa.",          "distance": "0.6 miles"        },        {          "title": "Ristorante Ponte Vecchio",          "description": "Lovely riverside venue near the old bridge, specializing in fresh catch-of-the-day fish and traditional Sardinian lobster dishes.",          "distance": "0.1 miles"        }      ]    }  }}
```

The real backend resolves the trip property, the LLM resolves real recommendations for that particular property. Your frontend gets a completely cohesive, realistic data without a single hardcoded fixture or configuration.

### How it works ?

**mockql-rs** sits between your GraphQL client and your GraphQL server, as a thin layer, a standalone CLI.

### Why a CLI ?

a CLI is the smallest integration surface. Any client can use it because every language, test runner, CI job, Makefile, npm script, or demo environment **can execute a process**. You do not need an SDK, Apollo Client link, Relay or any backend framework. You hand to a process an operation, a schema, an upstream GraphQL URL, and a provider, and it returns a GraphQL response.

### Execution flow

Press enter or click to view image in full size

The four-stage mockql-rs pipeline: parse and validate against the schema, split real fields from [@mock](http://twitter.com/mock)-annotated ones, prompt the LLM with schema constraints and upstream context, then merge everything into a single GraphQL response.

When **mockql**executes a GraphQL request it will:

1. Parse: the operation is parsed and validated against your schema using the apollo-compiler.
2. Split: fields annotated with “@mock” are separated from real fields. Real fields are forwarded to the upstream server as normal. For those familiar with GraphQL Federation, this process is very familiar to query planning.
3. Prompt: the operation, mocked fields, hints, and the subset schema are assembled into a structured prompt. The operation and the schema constrain the LLM’s output shape; it can’t hallucinate fields that don’t exist or return a string where the schema expects an enum.
4. Merge: real upstream data and LLM-generated mock data are stitched back into a single response.

### Why now ?

GraphQL response mocking is finally practical. LLMs are exceptionally good following schemas and **rust + apollo-compiler** makes parsing and validation blazingly fast.

**Try it**

```
mockql oneshot \  --operation ./my-query.graphql \  --graphql-url https://your-graphql-server/graphql \  cli --provider claude
```

Pick one handwritten fixture blocking your prototype. Replace it with “@mock”. Ship the demo on Friday.

- Repository
- @Mock Spec
- Getting Started

[Learn about life at Expedia Group](https://careers.expediagroup.com/life/)™
