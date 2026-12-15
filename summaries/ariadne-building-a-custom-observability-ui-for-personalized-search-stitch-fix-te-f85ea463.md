---
title: "Ariadne: building a custom observability UI for personalized search | Stitch Fix Technology – Multithreaded"
article: "ariadne-building-a-custom-observability-ui-for-personalized-search-stitch-fix-te-f85ea463.md"
source: "Stitch Fix Technology"
url: "https://multithreaded.stitchfix.com/blog/2023/06/13/ariadne-observability-ui-for-search/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:31:50+00:00"
---

# Summary: Ariadne: building a custom observability UI for personalized search | Stitch Fix Technology – Multithreaded

## Summary
Stitch Fix developed Ariadne, a custom interactive UI, to provide introspection into its complex, modular personalized search pipeline, which is fulfilled by services like Querious, Elastic, and Tailor-sift. Ariadne allows users to gain a holistic view of the search flow from initial query to final results, enabling quick diagnosis of anomalous results. Key features include Sankey diagrams, beeswarm plots, and "what if" analysis capabilities, allowing users to pinpoint the responsible pipeline component. This tool significantly reduces toil and enhances the ability of the Search team to iterate and experiment on the system.

## Key points
*   Ariadne is a custom interactive UI built using React, D3.js, and visx, powered by production and experimental search APIs.
*   The core search pipeline consists of three services: Querious (query parsing
