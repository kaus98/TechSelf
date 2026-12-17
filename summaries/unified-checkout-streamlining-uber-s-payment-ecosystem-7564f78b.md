---
title: "Unified Checkout: Streamlining Uber’s Payment Ecosystem"
article: "unified-checkout-streamlining-uber-s-payment-ecosystem-7564f78b.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/unified-checkout/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:33:09+00:00"
---

# Summary: Unified Checkout: Streamlining Uber’s Payment Ecosystem

## Summary
Uber developed Unified Checkout to streamline its complex payment ecosystem, which previously suffered from fragmented implementation across various Lines of Business (LOBs). This new checkout layer centralizes payment business logic, allowing changes to be implemented once rather than repeatedly across services. The architecture supports modular and hosted versions, enabling consistent payment method support and risk evaluation across all 70+ transaction endpoints. This unification significantly improves velocity and feature parity by decoupling payment logic from individual LOB product layers.

## Key points
- **Goal:** To centralize payment business logic and orchestration across Uber's diverse LOBs (ridesharing, food/grocery, rentals, etc.).
- **Architecture:** Introduced a new checkout layer that acts as an orchestrator for payment operations.
- **Implementation:** Supports modular and hosted versions of the checkout solution.
- **Core Functions:** Handles payment profile preparation, risk system invocation, and generation of Checkout Actions.
- **Checkout Actions:** A stateless framework executing generic flows like 2FA, identity challenges, and payment authorizations.
- **Flow Types:** Supports Pre-checkout actions (client-side mandatory steps) and Post-checkout actions (post-interaction requirements/rejections).
- **Decoupling:** Treats each LOB as an external entity, keeping the platform agnostic of LOB inner workings.
- **Adoption:** New payment methods are fully supported only within Unified Checkout, driving company-wide adoption.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a standardized, reusable layer for handling complex payment logic, drastically reducing the maintenance burden and accelerating feature rollout across microservices.
