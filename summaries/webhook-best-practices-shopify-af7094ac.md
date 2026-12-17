---
title: "Webhook Best Practices - Shopify"
article: "webhook-best-practices-shopify-af7094ac.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/17488672-webhook-best-practices"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:37:38+00:00"
---

# Summary: Webhook Best Practices - Shopify

## Summary
Webhooks are ideal for applications needing real-time updates from a third party, such as when an order is placed or a product price changes, effectively replacing inefficient data polling. Shopify implements a 10-second timeout and retries webhooks for up to 48 hours if no response is received. To handle failures, apps must defer processing until after responding to the webhook, and a recovery harness should be built to import missed data after extended downtime.

## Key points
- Webhooks should be used when acting on specific events, rather than polling for data.
- They are beneficial for accessing secondary or implied data not easily searchable via API filters (e.g., searching by SKU).
- A recommended process involves initially fetching and persisting the entire catalog, then registering webhooks for updates.
- Developers must respond quickly to incoming webhook requests to avoid timeouts and potential webhook cancellation.
- It is recommended to defer heavy processing (e.g., using Delayed Jobs in Rails) until *after* the response is sent.
- In case of extended downtime, apps should re-register subscriptions by checking existing ones before registering new ones.
- Missing data recovery requires building a harness to fetch data from the downtime period and feeding it into the processing code one object at a time.

## Why it matters
Software engineers and data practitioners should care because following these best practices ensures reliable, real-time data synchronization with external services like Shopify, preventing data loss and application timeouts.
