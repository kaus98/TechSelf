---
title: "The Data Product Platform Navigator"
article: "the-data-product-platform-navigator-4d44cd91.md"
source: "Martin Fowler"
url: "https://martinfowler.com/articles/data-product-platform-nav.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:22:54+00:00"
---

# Summary: The Data Product Platform Navigator

## Summary
The article introduces a "Platform Navigator," based on the CNCF Platform Engineering Maturity Model, to guide organizations adopting data mesh and data products. It addresses the challenge of building or scaling a self-service platform necessary for decentralized data product ownership. The model defines four levels—Provisional, Operational, Scalable, and Optimizing—which allow practitioners to assess their current state and determine targeted investment strategies for improvement. The outcome is a structured roadmap to move from a chaotic, ad-hoc setup to a fully integrated, ecosystem-driven data product platform.

## Key points
- Data Mesh requires a self-service platform to empower domain teams to build, deploy, govern, and manage data products autonomously.
- The "Platform Gap" exists because single underlying technologies often lack the necessary abstractions for concepts like data contracts and data products.
- The CNCF Platform Engineering Maturity Model provides a framework assessed across five aspects: Investment, Adoption, Interfaces, Operations, and Measurement.
- Maturity Levels include: Level 1 (Provisional/No Platform), Level 2 (Operational/Fragmented), Level 3 (Scalable/Platform as a Product), and Level 4 (Optimizing/Platform as an Ecosystem).
- The process for using the model is: 1. Know your current state, 2. Focus on high friction aspects, and 3. Iterate.
- Level 1 (Provisional) is characterized by manual, ad-hoc requests across disparate technologies (e.g., separate requests for Git, CI pipelines, S3 buckets).
- Level 3 (Scalable) represents a platform that actively encourages adoption through self-service capabilities.

## Why it matters
Software engineers and data practitioners should care because this navigator provides a standardized, actionable framework to diagnose platform shortcomings and strategically prioritize investments to successfully implement and scale their data mesh initiatives.
