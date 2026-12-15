---
title: "AI Context Engineering: Why More Context Is not Better"
article: "ai-context-engineering-why-more-context-is-not-better-27667c81.md"
source: "Salesforce Engineering Blog"
url: "https://engineering.salesforce.com/5-lessons-in-ai-context-engineering-why-more-context-is-not-better/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:08:32+00:00"
---

# Summary: AI Context Engineering: Why More Context Is not Better

## Summary
The core challenge of AI context engineering is delivering exact, authorized customer context quickly from complex, fragmented enterprise systems, proving that simply providing more data is not the solution. Salesforce managed a workload spanning over half a billion signal-level records across nearly two million tenants, aiming to keep production context lookups below 200 milliseconds at the median. The solution involved building Data 360 data graphs that prejoin relationships and move complex data preparation out of the conversational critical path, resulting in faster, more consistent, and governable context retrieval.

## Key points
*   Traditional data retrieval methods suffer from network hops/repeated identity matching
