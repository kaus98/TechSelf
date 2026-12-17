---
title: "Cart Assistant: Agentic Grocery Shopping on Uber Eats"
source: "Uber Engineering"
source_id: "uber-engineering"
category: "company"
url: "https://www.uber.com/blog/uber-cart-assistant/"
author: ""
published: "2026-06-16"
fetched_at: "2026-12-16T10:31:54+00:00"
tags: []
---

# Cart Assistant: Agentic Grocery Shopping on Uber Eats

_Original: https://www.uber.com/blog/uber-cart-assistant/_

June 16, 2026

AB

Anurag Biyani

Principal Engineer

DK

Deepak Kumar Sahoo

Staff Software Engineer

RB

Renato Beserra Sousa

Staff Software Engineer

![A conceptual digital image showing a glowing green neon stream of grocery icons flowing from a smartphone shopping list into a wireframe digital shopping cart on a dark background.](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8wMzFkYTAzNi01YjczLTQzYzQtYmQ2Ny0yOGZiZGMyNjhkYjQucG5n)

Share this article

Grocery shopping often begins outside a commerce app: a handwritten list on the fridge, a screenshot of a recipe, or a vague plan like “healthy breakfasts for the week.” Translating that raw intent into a useful grocery cart is more complex than a keyword search. The system has to understand the goal, map it to store inventory, choose relevant items and quantities, and respect constraints, all while leaving the shopper in control.

Earlier this year, we [launched](https://www.uber.com/us/en/newsroom/the-shortcut-your-grocery-lists-been-waiting-for/) Cart Assistant in beta on Uber Eats to make the shopping process easier. The product was also [featured](https://www.youtube.com/live/2Na4YLEu4LM?t=1253&si=ynpf-gTQeCzvW22F) at GO-GET, Uber’s annual product showcase. With Cart Assistant, shoppers can enter a prompt or upload an image, and the system creates a draft grocery cart they can review and edit before placing an order.

This blog describes the system behind it: a multi-prompt state graph for planning, relevance judging, quantity selection, constraint enforcement, guardrails, and evaluation.

Figure 1: Example Cart Assistant flow

### **From Search-First to Cart-First Shopping**

The traditional flow in grocery apps is search-first. Shoppers break their intent into individual queries, compare products, decide quantities, and build the cart item by item:

*intent -> ([manual search -> manual product selection] x N) -> cart -> checkout.*

Cart Assistant shifts the flow to:

*intent -> draft cart -> user review -> checkout.*

The important change is that shoppers no longer have to manually translate every intent into individual search queries and product choices.

### **Architecture: A Multi-Prompt State Graph**

Cart Assistant uses a multi-prompt state graph: a workflow in which each step owns a focused piece of reasoning, data fetching, or validation. Each LLM call has a narrow responsibility and structured output, with deterministic APIs, validation layers, and state transitions connecting the calls. LLMs handle ambiguity; deterministic systems handle retrieval, pricing, eligibility, schema validation, aggregation, and cart construction.

Figure 2: Simplified architecture

| **Stage** | **Responsibility** | **Mechanism** |
|---|---|---|
| Cart Plan Generation | Interpret text or image input, classify intent, and produce planned items with search terms, item context, quantity context, and constraints | LLM structured output |
| Candidate Retrieval and Enrichment | Query store inventory and enrich candidates with catalog metadata, availability, price, deals, promotions, and sellable-unit information | Backend search and catalog APIs |
| Semantic Relevance Judging | Determine which candidates best satisfy each planned item in context | LLM rubric with structured output |
| Price and Deal Constraint Enforcement | Apply item-level price limits, sale or deal preferences, eligibility filters, and cart-level price limits | Deterministic constraint optimization |
| Quantity Selection | Convert human quantities into purchasable units or pick a reasonable default | LLM reasoning and deterministic arithmetic/validation |
| Guardrails | Validate schemas, supported intents, prompt-safety boundaries, product constraints, and generated content | Deterministic and LLM-based checks |
| Cart Assembly | Aggregate per-item results and construct the cart to be returned | Deterministic aggregator |
| Content Refinement | Generate concise shopper-facing text, recipe instructions, or meal-plan guidance when needed | LLM structured output |

#### Cart Plan Generation

Figure 3: A simplified pseudo-schema of the Cart Plan output

Each planned item becomes an independent unit of work that can be searched, re-ranked, filtered, and quantity-resolved in parallel.

Shopper requests can be complex. A single prompt may contain a recipe and a shopping list with additional constraints. For example: *“I want to cook pasta for two. Also add paper towels and vegan protein powder; keep the protein powder under $20.”* The planner needs to capture and preserve all the information in structured fields for subsequent steps.  
  
The planner also separates retrieval language from reasoning context. For example, the query: *“I want to make gluten-free lasagna”* leads to one of the planned items being: *{..., “search_terms”: ["gluten-free pasta"], “item_context”: “for lasagna; gluten-free is a strict user constraint”, …}*. This separation lets the retrieval system receive a concise query, while later LLM steps receive the reason the item is needed.

Price constraints are captured at the right level of the plan. If the shopper says “milk under $5,” the planner attaches that limit to the milk item. If the shopper says “eggs, bread, and milk under $30 total,” the planner records a cart-level limit that later stages enforce using actual store prices, availability, deals, and promotions. Similarly, requests like “snacks on sale,” “deals on cereal,” or “cheapest bacon” become structured signals that backend ranking and filtering can apply.

#### Semantic Relevance and Constraints

After the planner creates items, Cart Assistant retrieves candidate products from store inventory. The next question is: which product best satisfies this planned item in context?

We use a dedicated semantic relevance step with a constrained rubric. The rubric helps the model distinguish direct matches, reasonable variants, acceptable substitutes, adjacent products, and poor matches, without turning the decision into free-form text.

Context matters. If the shopper asks for “tomatoes for stew,” canned diced tomatoes may be a strong candidate. If they ask for “tomatoes for salad,” fresh tomatoes are more likely to be appropriate. If they say “no dairy,” the system should pick vegan cheese over conventional cheese.

We also separate semantic relevance from price and quantity. A product can be relevant but too expensive, not aligned with a sale or deal request, or available only in an impractical package size. Splitting these concerns makes the system easier to debug and evaluate.

#### Quantity Selection

Automatically selecting the right number of units for each item is one of the most deceptively complex parts of the system. Shoppers frequently express quantities in colloquial terms: “12 eggs,” “3 tomatoes,” “2 cups of flour,” “snacks for a party,” or “a weekly breakfast plan for two kids.” Stores sell products in catalog terms: cartons, bunches, pounds, multipacks, fluid ounces, and so on.

Cart Assistant combines deterministic calculations with a dedicated LLM reasoning step. The model reasons over quantity context and packaging details; deterministic arithmetic and validation then ensure the answer maps to purchasable units.

Several examples illustrate why this deserves its own stage:

- “12 eggs” should resolve to one 12-count carton, not 12 cartons.
- “8 water bottles” may resolve to an 8-pack, a 12-pack, two 6-packs, or individual bottles, depending on available products and package-size tolerance.
- “2 cups of flour” or “1 cup of basil” require different volume-to-weight assumptions because product form and density matter.

The quantity step uses a data trust hierarchy: Product titles and descriptions often contain human-readable packaging clues, while structured fields provide confirmation or fallback. Common grocery knowledge helps resolve remaining ambiguity, and deterministic checks ensure the result is sellable.

The planner also preserves quantity provenance. There’s a meaningful difference between explicit quantities and system-estimated quantities. “12 eggs” should be respected closely; eggs inferred for a pancake recipe can be rounded to practical package sizes.

#### Guardrails and Safe Execution

Cart Assistant accepts open-ended natural language and image inputs, but the system itself operates within a bounded shopping workflow. Guardrails enforce that boundary across shopper input, intermediate cart state, and shopper-facing generated content. They help the assistant distinguish grocery-shopping requests from unsupported intents, resist prompt-injection and instruction-hijacking attempts, and keep both cart decisions and generated text grounded in catalog data, cart state, and supported product capabilities.

We split guardrails into deterministic and LLM-based checks. Deterministic checks validate structured outputs, required fields, enum values, price constraints, quantity calculations, product eligibility, availability, and whether selected items can actually be assembled into a valid cart. LLM-based checks handle fuzzier decisions, such as whether a request is in-domain, whether an instruction is attempting to override system behavior, or whether recipe, meal-plan, substitution, or cart-summary text is appropriate and faithful to the selected products.

This gives the system multiple opportunities to fail safely. A malformed plan can be rejected before retrieval. An unsupported request can be routed to a safe response instead of being forced into a cart. A relevant product can still be filtered if it violates price, deal, preference, or eligibility constraints. Generated content can also be revised or suppressed if it isn’t grounded in the cart or the shopper’s request. By treating guardrails as part of the state graph, rather than a final moderation pass, we make each stage easier to inspect, debug, and evaluate.

#### Parallelism and Latency

A grocery request can contain many planned items. Processing them sequentially would make latency scale directly with the number of items.

By processing items concurrently via dynamic asynchronous execution paths, we shifted the latency bottleneck from sequential per-item latency to bounded parallel batches. Performance is now primarily dominated by the slowest item path and our concurrency limits, rather than the raw number of items. When dependencies allow, guardrails and content refinement run asynchronously from the main per-item loop rather than blocking every item-resolution path.

We also use a mix of model sizes, reasoning settings, and prompt tuning to keep LLM latency under control.

### Evaluation-Driven Development

LLMs are powerful, but they’re also highly sensitive stochastic systems. Small changes can produce surprisingly large shifts in behavior. In traditional systems, a small code change usually has a relatively predictable blast radius that can be reasoned about from first principles. With LLMs, that isn’t always the case. A prompt update that improves recipe requests may hurt simple shopping lists. A tiny change in phrasing, punctuation, or formatting can sometimes produce results that feel disproportionate to the change and are difficult to explain from first principles.

In systems like these, you can’t confidently improve what you can’t reliably measure. This makes evaluations a core part of the development loop, not an afterthought.

For Uber’s Cart Assistant, we built an eval-driven development framework that evaluates changes against a broad corpus of curated synthetic requests and anonymized production-derived edge cases. The framework uses two complementary layers:

- Strict deterministic verification: Rule-based checks for objective correctness, such as item identification, expected item inclusion, schema validity, quantity handling, constraint propagation, and expected failure behavior.
- LLM-as-a-judge: A multimodal LLM judge calibrated with human input assesses semantic and experiential quality across dimensions including overall experience, search-term quality, constraint adherence, and text response quality.

This creates a practical workflow for both engineers and AI agents working on the system: change the system, run evals against the baseline and candidate versions, inspect regressions with step-level traces, and decide whether to fix the behavior or explicitly accept the trade-off. The resolution may involve changing the product logic, or in some cases, refining the judge rubric when traces show that the evaluator, rather than the product behavior, is incorrectly scoring a case.

We also apply the same evaluation system to production-query analysis, helping us monitor how effectively the assistant handles real user needs.

Building Cart Assistant challenged us to rethink how people interact with digital storefronts. Grocery shopping is inherently personal, messy, and bound by real-world constraints.

By decomposing the problem into a state-graph architecture, we replaced the unpredictability of a monolithic LLM prompt with a more controllable and inspectable pipeline: focused model calls surrounded by deterministic retrieval, validation, and constraint enforcement. The result is a system that can turn messy grocery intent into a useful draft cart while preserving the shopper’s ability to review, edit, and decide.

### Acknowledgments

The authors would like to thank our core engineering team members across the backend and presentation domains: Yunjia Dai, Ritish Rana, Devin Garg, Jhonatan Gomes Cavalcanti, Hugo Deiro, Luiz Felipe Baby Miranda, Daniel Hara, Diego Fidalgo, João Mousinho, Renan Ferrari, Guilherme Artem dos Santos, Ankur Sharma, and Sri Vinod Palacharla.

Additionally, a huge thank you to our PM, UX, QA, Michelangelo, and Python Platform teams for their invaluable partnership and support.

Cover Image Attribution: Generated by AI using ChatGPT.

Stay up to date with the latest from Uber Engineering—follow us on [LinkedIn](https://p.uber.com/eng-linkedin) for our newest blog posts and insights.

Written by

AB

Anurag Biyani

Principal Engineer

Anurag is a Principal Engineer at Uber, leading technical direction across Applied AI. His work spans GenAI, distributed systems, cost/perf optimization and AI security (prompt injection). Previously, he led foundational platforms & the company-wide customer data model rearchitecture and migration.

DK

Deepak Kumar Sahoo

Staff Software Engineer

Deepak is a Staff Software Engineer on the Uber Applied AI. He has previously led key AI initiatives in the Customer Obsession team and is currently focused on building Cart Assistant.

RB

Renato Beserra Sousa

Staff Software Engineer

Renato is a Staff Software Engineer on the Feed Experience team, where he drives discovery and personalization efforts.

Related Articles

767 articles

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85MGY2MDgwNi0yYTA3LTQ3NWUtOWZkNy0yN2UyZWE5MGU2NWQucG5n)

Backend

Engineering

Security

[Scaling Workload Authentication at Uber](https://www.uber.com/in/en/blog/scaling-workload-authentication/)

December 15, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9jZTcxMDI5NS0yM2M5LTQwNTUtOTk1ZC03ODQxYmNhNzViNWMucG5n)

Data

Engineering

[How Uber Migrated 1.5 Million cores and 750 Petabytes of Datalake to the Cloud](https://www.uber.com/in/en/blog/uber-data-lake/)

December 14, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy80NTM5ODcxNy01MTFiLTRlOTYtOThmOC0wNTcyZmVkZGU0MjEucG5n)

AI / ML

Engineering

[From Prompt to Solution: The Platform Behind 30,000 AI-Built Apps at Uber](https://www.uber.com/in/en/blog/ai-vibe-coding/)

December 10, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82NjZjNTE5NC02MjQ0LTQ4OWMtYjBjYy05MjViYzM1ZGEzZjUucG5n)

Backend

Engineering

[How Uber Validates Failover Resilience In Production](https://www.uber.com/in/en/blog/validating-production-failovers/)

December 3, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8wMGVjOGRjNi1kYmQ5LTQ1MDYtOTBmMC04NzY5ZDJjNmI0NjAucG5n)

Backend

Data

Engineering

[Ready for Take-Off: Streamlining the Airport Experience](https://www.uber.com/in/en/blog/streamlining-the-airport-experience/)

December 1, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9iMjliZWVmYi04OTExLTQ1M2MtOWJhOC00OGEzNWU2MzUyNDEucG5n)

AI / ML

Engineering

[How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/in/en/blog/optimizing-ubers-agent-skills/)

November 23, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9kMTgwODAyNi1lOWM3LTRmZjktOWI0MS1iM2YxZmRiNWUxMzIucG5n)

Backend

Engineering

[Introducing Shard Manager](https://www.uber.com/in/en/blog/introducing-shard-manager/)

November 11, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy81MmQ4ZjhlMy1iOTYxLTQ5NmYtYmFiMS04Y2E0OWYwZjk4NjEucG5n)

Data

Engineering

[Velox at Uber: Rebuilding Presto's® Execution Engine for Speed and Scale](https://www.uber.com/in/en/blog/velox-at-uber/)

November 10, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83OGYwMGI5MS0wOTdlLTQwOTQtOTYxYy0wNGUwMzIyNTEzMmMucG5n)

AI / ML

Engineering

Security

[Securing AI Agents: Lessons From Real-World Deployment](https://www.uber.com/in/en/blog/securing-ai-agents/)

November 6, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83ODZlOWExNy05ZTk1LTQ4YWMtOWRhNC1iYjg2YWE4NGE2MzMuanBlZw==)

Backend

Data

Engineering

[Making Every Core Count: In Pursuit Of Faster Apache Spark Jobs at Uber](https://www.uber.com/in/en/blog/uber-benchmarking-quanton/)

November 5, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9jOTQ3ZGU2Zi1iZGQxLTQxZjEtOTA5OC02MWQwZjAyY2U5ZWEucG5n)

Backend

Engineering

[Designing a Generalized Ads Marketplace Platform](https://www.uber.com/in/en/blog/designing-ads-marketplace/)

October 29, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82OTQzNGJlZC1iMDVhLTQ3Y2ItYjJiNS04ODg5MGQyOWVlZGIucG5n)

Backend

Engineering

[Freight Search: Composing a Shared Search Index from Independently Owned Fragments](https://www.uber.com/in/en/blog/high-performance-search-platform/)

October 27, 2026

Prev

1

of 64

Next
