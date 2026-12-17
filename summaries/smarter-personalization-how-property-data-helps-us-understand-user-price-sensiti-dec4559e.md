---
title: "Smarter personalization: How property data helps us understand user price sensitivity"
article: "smarter-personalization-how-property-data-helps-us-understand-user-price-sensiti-dec4559e.md"
source: "Grab Engineering"
url: "https://engineering.grab.com/price-sensitivity-profiling-using-llm"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:16:08+00:00"
---

# Summary: Smarter personalization: How property data helps us understand user price sensitivity

## Summary
This invention proposes adding property data to user profiles to create affluence segments that account for regional property markets, addressing limitations in existing systems that rely only on spending or demographics. The core method involves a four-step process: data collection/enrichment, building-level price estimation, property tier classification, and user mapping. This conceptual approach demonstrates the potential to inform personalized offers, targeted marketing, and operational planning by incorporating regional property context.

## Key points
- The existing limitation is that profiles are often one-dimensional and fail to account for regional property market variations.
- The solution uses a four-step method: Data collection/enrichment, Building-level price estimation, Property tier classification, and User mapping to affluence tiers.
- Data collection involves gathering raw property records and using LLMs to standardize and extract attributes like postcode, transaction price, and price per square meter.
- Building-level price estimation uses a weighted average sale price from aggregated transaction records, adjusting for recency and volume.
- A hierarchical clustering model is used in Property tier classification to group buildings based on estimated resale values, accounting for regional differences.
- Users are mapped to affluence tiers using aggregated geographic signals associated with property markets.
- Potential applications include tailoring promotions, supporting relevant advertising connections, and informing operational capacity planning.

## Why it matters
Software engineers and data practitioners should care because this provides a concrete, structured methodology for enriching user profiles beyond simple transactional data, enabling significantly smarter personalization and segmentation.
