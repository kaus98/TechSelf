---
title: "Shopify’s platform is the Web platform - Shopify"
article: "shopify-s-platform-is-the-web-platform-shopify-451d5a04.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/shopifys-platform-is-the-web-platform"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:14:33+00:00"
---

# Summary: Shopify’s platform is the Web platform - Shopify

## Summary
Remix is now the recommended framework for building Shopify Admin apps, offering a superior developer experience while maintaining high performance by embracing web standards. This shift is supported by a new, final version of App Bridge, which fixes limitations imposed by browser sandboxing within iframes. The outcome is that developers can leverage familiar web development patterns, like client-side routing and standard APIs, seamlessly within the Shopify Admin environment.

## Key points
- Remix is the recommended way to build Admin apps on Shopify, providing a best-in-class developer experience.
- Admin apps run inside an `<iframe>` within Shopify Admin, necessitating the `postMessage()` API to pierce the browser sandbox.
- App Bridge is a message-based protocol that enables deep integration and restores functionality lost in iframes.
- The new App Bridge version simplifies setup by allowing inclusion via a single `<script>` tag, ensuring immediate fixes reach all apps.
- App Bridge fixes issues like ensuring client-side router URL changes are reflected in the parent page's address bar.
- The new App Bridge uses Custom Elements to enable deeper integrations, such as adding menu items to the sidebar.
- Remix automatically handles data loading via server-side `loader` functions, making the API a by-product of frontend code.
- Remix detects whether a request is browser or client-side navigation, rendering appropriately for performance.

## Why it matters
Software engineers and data practitioners building for Shopify should care because this standardization allows them to use familiar web skills (especially with React/Remix) to build highly performant, deeply integrated Admin apps with less boilerplate.
