---
title: "Product option standardization: Making product choices clear to AI (2026) - Shopify"
article: "product-option-standardization-making-product-choices-clear-to-ai-2026-shopify-a76e0233.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/option-standardization"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:04:39+00:00"
---

# Summary: Product option standardization: Making product choices clear to AI (2026) - Shopify

## Summary
Shopify's system standardizes product options across billions of listings by building a shared vocabulary from merchant-provided option names and values. This process involves a "Build" pipeline that resolves attributes and values using evidence, while ensuring equivalent concepts are merged without losing necessary detail. The outcome is a shared taxonomy and corresponding mappings that allow AI agents to see consistent product choices, which is crucial for accurate product discovery.

## Key points
- The system operates on data from Shopify Catalog, which aggregates product data from various stores.
- The core problem addressed is that different merchants use different names/values for the same product property (e.g., *Color* vs. *Couleur*).
- The "Build" pipeline resolves attributes first, then values, using category context to narrow interpretation.
- Equivalence is established by comparing proposals using text embeddings, which limits expensive comparisons.
- The process includes two passes: an early pass to prevent concept multiplication and a later reconciliation pass using richer evidence.
- Four LLM judges review proposals based on precision and uniqueness rules, matching the quality of expert taxonomists.
- The final output includes the shared taxonomy and mappings connecting merchant terms to shared concepts.

## Why it matters
Software engineers and data practitioners should care because this system provides a robust, scalable method for transforming messy, disparate product data into a standardized, machine-readable vocabulary, which is essential for AI agents.
