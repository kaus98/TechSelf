---
title: "Cart Assistant: Agentic Grocery Shopping on Uber Eats"
article: "cart-assistant-agentic-grocery-shopping-on-uber-eats-270f5a93.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/uber-cart-assistant/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:45:22+00:00"
---

# Summary: Cart Assistant: Agentic Grocery Shopping on Uber Eats

## Summary
Cart Assistant transforms grocery shopping from a manual, search-first process to a streamlined, cart-first experience by interpreting raw user intent (text or image) into a draft cart. The system utilizes a multi-prompt state graph, where focused LLM calls and deterministic logic handle planning, relevance judging, constraint enforcement, and quantity selection. This architecture allows shoppers to review and edit a pre-populated cart, significantly simplifying the path to checkout.

## Key points
- **Flow Shift:** Moves from *intent $\rightarrow$ search $\rightarrow$ cart* to *intent $\rightarrow$ draft cart $\rightarrow$ user review $\rightarrow$ checkout*.
- **Architecture:** Employs a multi-prompt state graph where each step has a narrow, focused responsibility.
- **Stages:** Key stages include Cart Plan Generation, Candidate Retrieval/Enrichment, Semantic Relevance Judging, Price/Deal Constraint Enforcement, Quantity Selection, and Guardrails.
- **Planning Detail:** The planner separates retrieval language from reasoning context, capturing constraints at both item-level (e.g., "protein powder under $20") and cart-level (e.g., "total under $30").
- **Quantity Resolution:** Combines LLM reasoning with deterministic arithmetic to resolve colloquial quantities (e.g., "2 cups of flour") into purchasable units, respecting provenance.
- **Guardrails:** Uses both deterministic checks (schema validation, eligibility) and LLM-based checks (in-domain intent, instruction resistance) for safe execution at every stage.
- **Performance:** Achieves low latency by processing items concurrently via dynamic asynchronous execution paths.
- **Evaluation:** Uses an eval-driven framework with strict deterministic verification and corpus-based testing against production edge cases.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, modular pattern for building complex LLM applications, specifically how to manage the inherent stochasticity of LLMs within a predictable, verifiable workflow.
