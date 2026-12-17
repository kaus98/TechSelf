---
title: "Metric Semantic Layer: How Lyft Governs and Scales Key Data Definitions"
article: "metric-semantic-layer-how-lyft-governs-and-scales-key-data-definitions-3c5b3076.md"
source: "Lyft Engineering"
url: "https://eng.lyft.com/metric-semantic-layer-how-lyft-governs-and-scales-key-data-definitions-56bee3643c29?source=rss----25cd379abb8---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:51:31+00:00"
---

# Summary: Metric Semantic Layer: How Lyft Governs and Scales Key Data Definitions

## Summary
Lyft built an internal Metric Semantic Layer (MSL) to serve as a single, authoritative source of truth for all metric definitions, resolving inconsistencies caused by decentralized definitions across the company. This solution is implemented as a Python package utilizing YAML configurations and Jinja templates to codify business logic and metadata. The outcome is consistent terminology, simplified change management, and enhanced transparency, allowing technical and non-technical users to access standardized metrics reliably.

## Key points
- MSL is a centralized repository providing plain-English descriptions and definitive SQL code for every metric.
- The implementation uses a Python package structure with YAML configurations and Jinja templates for flexible, DRY metric definitions.
- Governance relies on "Golden Metrics" (metrics with $\ge 2$ use cases) and a dual ownership model: Business Owner (metric health) and Operational Owner (data health).
- Changes require approval from both owners, ensuring informed and coordinated action and quality control.
- Access methods include direct Python APIs, integration with the Amundsen data catalog, and a self-service Metric UI.
- The structured YAML configuration serves as a knowledge base for AI Agents via an MCP (Model Context Protocol).
- The system supports tailoring SQL based on time granularity and dimensions using Jinja templating.

## Why it matters
Software engineers and data practitioners should care because the MSL eliminates ambiguity in metric definitions, ensuring that all data consumers are speaking the same language when making decisions. This standardization dramatically reduces integration friction and accelerates data-driven development.
