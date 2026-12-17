---
title: "Measuring Product Impact Without A/B Testing: How Discord Used the Synthetic Control Method for Voice Messages"
article: "measuring-product-impact-without-a-b-testing-how-discord-used-the-synthetic-cont-594d3a1c.md"
source: "Discord Engineering"
url: "https://discord.com/blog/measuring-product-impact-without-a-b-testing-how-discord-used-the-synthetic-control-method-for-voice-messages"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:50:30+00:00"
---

# Summary: Measuring Product Impact Without A/B Testing: How Discord Used the Synthetic Control Method for Voice Messages

## Summary
Discord utilized the Synthetic Control Method to measure the causal impact of its new Voice Message feature, as a traditional A/B test was infeasible due to network effects. The method compares a treated unit (e.g., Brazil) against a weighted combination of all non-treated units (the "synthetic control"). This approach is superior to simple geo-testing because it controls for more observable and unobservable differences, providing a more robust counterfactual. The outcome is a more reliable estimate of how Voice Messages affect user engagement, even when perfect randomization is impossible.

## Key points
- The feature tested was Voice Messages, allowing users to post recorded audio in text channels, DMs, and Group DMs on the mobile app.
- Traditional A/B testing was difficult due to network effects, where user behavior in one group influences another, violating SUTVA.
- Synthetic controls compare one treated unit to a weighted combination of all other non-treated units (the synthetic control).
- This method addresses the limitations of geo-tests by mitigating omitted variable bias and improving external validity.
- The process requires outcome data for one treated unit and multiple control units across multiple time periods.
- The Mean Squared Prediction Error (MSPE) is used to evaluate how well the synthetic control matches the observed outcomes.
- Weaknesses include generalizability (the result is specific to the treated unit) and potential "drift" over time.
- Discord initially considered user-level A/B tests and server-level A/B tests before settling on a geo-test approach, which synthetic controls improved upon.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a powerful, scalable alternative to A/B testing when network effects prevent clean randomization. It provides a rigorous framework for measuring feature impact when traditional experimentation methods fail.
