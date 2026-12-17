---
title: "ShopifyQL Notebooks: Simplifying Querying with Commerce Data Models - Shopify"
article: "shopifyql-notebooks-simplifying-querying-with-commerce-data-models-shopify-b2f494e2.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/building-commerce-data-models-with-shopifyql"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:14:42+00:00"
---

# Summary: ShopifyQL Notebooks: Simplifying Querying with Commerce Data Models - Shopify

## Summary
ShopifyQL Notebooks is a self-serve tool powered by ShopifyQL and commerce data models, allowing merchants to explore and share insights into their business metrics without needing SQL expertise. The process involves building purpose-driven, explorable, and extensible data models by addressing key business questions, which was challenging due to reconciling varying data granularities. The outcome is a simplified querying experience, exemplified by models like `products` and `orders`, that enables users to easily answer complex commerce questions.

## Key points
- ShopifyQL Notebooks enables merchants to explore business metric changes and share findings as data stories.
- Commerce data models encapsulate key metrics across different business processes (e.g., products, orders, customers).
- The development process involves starting with business questions, creating mock data, finding upstream data, and assessing quality/freshness/performance.
- Data models must be purpose-driven (opinionated on goals), explorable (right granularity, useful dimensions), and extensible (allowing custom metrics).
- Metrics can be fully additive (e.g., Gross Sales), semi-additive (e.g., Customers who placed an order), or non-additive (e.g., Discount %).
- A key performance optimization was changing the data pipeline from full-drop to incremental models, significantly improving build time.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a robust framework for building intuitive, high-performance data layers that abstract away complex SQL for end-users.
