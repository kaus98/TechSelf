---
title: "The Engineering Story Behind Flex Comp - Shopify"
article: "the-engineering-story-behind-flex-comp-shopify-0177e417.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/building-flex-comp"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:23:32+00:00"
---

# Summary: The Engineering Story Behind Flex Comp - Shopify

## Summary
Flex Comp is Shopify's new compensation approach that allows employees to choose how to allocate their total reward across base salary, RSUs, and Stock Options, featuring features like removing one-year cliffs and allowing multiple annual allocation changes. The engineering effort involved building this system with a strong product-thinking focus, overcoming challenges in API contracts, data privacy, and eventing. The outcome is a functional, customizable compensation system used globally by Shopifolk, built to be highly iterative and resilient.

## Key points
- Flex Comp allows employees to allocate total reward between base salary, RSUs, and Stock Options, with future support for Shop Cash.
- One-year cliffs on equity have been removed, and employees can change allocations several times a year during allocation windows.
- The development process prioritized establishing API contracts early (within the first week) to allow independent front-end building.
- For data protection, the team implemented event encryption on the Kafka platform, initially using asymmetric encryption (4096 bit RSA).
- To handle large payloads, a 6144 bit RSA key pair was introduced for specific events to optimize decryption performance.
- A better long-term approach identified was using a hybrid encryption model (symmetric encryption for payload, asymmetric for the key).
- A critical design choice was including a custom payload timestamp to ensure accurate domain-level event timing over the Kafka emission timestamp.
- Key development principles included optimizing for parallelization, maintaining a single source of truth for data/calculations, and optimizing for iteration.

## Why it matters
Software engineers and data practitioners should care because this project demonstrates robust patterns for building complex, evolving systems, particularly around data integrity, flexible UI/UX, and secure event handling.
