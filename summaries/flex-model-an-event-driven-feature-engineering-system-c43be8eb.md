---
title: "Flex Model: an event-driven feature engineering system"
article: "flex-model-an-event-driven-feature-engineering-system-c43be8eb.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/flex-model-an-event-driven-feature-engineering-system/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:08:25+00:00"
---

# Summary: Flex Model: an event-driven feature engineering system

## Summary
Flex Model is an event-driven feature engineering framework designed to convert raw market events into numerical feature vectors for use in neural networks. It addresses the limitations of monolithic systems by allowing features to be small, composable units defined in one place. The system achieves high performance by splitting computation into event handlers and evaluation functions, enabling it to handle various event types and historical dependencies efficiently. This design allows researchers to easily build complex features without modifying the core framework, leading to a more flexible and scalable system.

## Key points
- **Purpose:** Turns raw market events (e.g., order adds, cancels, trades) into numerical feature vectors.
- **Design Principle:** Splits feature computation into an **event handler** (updates state on event arrival) and an **eval function** (computes value from state/inputs).
- **Composability:** Features are small, single-definition units that can be easily combined, allowing researchers to build complex logic.
- **Event Handling:** Handlers process every event to maintain state, while eval functions only run when a value is needed.
- **Comparison to Incremental:** Unlike Incremental, which is built around current values, Flex Model keeps history within the graph structure, allowing for better handling of time-series dependencies.
- **Performance Optimization:** Avoids allocations on the hot path and benefits from the ability to handle state changes incrementally.
- **Evolution:** Replaced a monolithic system that was over 17k LOC, which previously made adding features painful (a single feature could touch 19 files).
- **Extensibility:** The early engine was limited to order book updates; Flex Model was designed to support other event sources like timers and messages.

## Why it matters
Software engineers and data practitioners building trading systems should care because Flex Model provides a robust, composable, and high-performance pattern for transforming raw data into usable features. It drastically simplifies the process of feature development and maintenance in complex, evolving environments.
