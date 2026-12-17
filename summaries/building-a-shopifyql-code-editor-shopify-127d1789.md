---
title: "Building a ShopifyQL Code Editor - Shopify"
article: "building-a-shopifyql-code-editor-shopify-127d1789.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/building-a-shopifyql-code-editor"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:40:20+00:00"
---

# Summary: Building a ShopifyQL Code Editor - Shopify

## Summary
Shopify built a first-party code editor for ShopifyQL, leveraging CodeMirror to provide merchants with a guided code editing experience for analyzing shop data. The core challenge was integrating ShopifyQL, which is defined by an ANTLR grammar, with CodeMirror's Lezer engine, which does not natively support ShopifyQL or conform to the Language Server Protocol (LSP). The solution involved creating a custom adapter that translates the token stream from the ShopifyQL Language Server into a Lezer-compatible buffer, enabling features like syntax highlighting, completion, and linting.

## Key points
- ShopifyQL is a commerce-focused querying language defined by an ANTLR grammar, used on both client and server, generating code for Go and Typescript.
- The frontend features are encapsulated in a TypeScript language server conforming to the LSP.
- A custom adapter was built to bridge the gap between the LSP-compliant language server and CodeMirror's Lezer engine.
- The adapter transforms the token stream from the language server into a Lezer parse tree buffer.
- A significant hurdle was adapting ShopifyQL's ANTLR-style token offsets (relative to the previous token) to CodeMirror's document-relative offsets.
- A custom `TokenIterator` was implemented to manage this offset conversion by tracking line/character positions and line lengths.
- Beyond parsing, the adapter connects the language server's `doValidate`, `doComplete`, and `doHover` methods to CodeMirror's respective plugins.

## Why it matters
Software engineers and data practitioners working with ShopifyQL should care because this architecture provides a robust, interoperable pattern for integrating custom language features into existing code editors. It demonstrates how to bridge non-LSP-compliant systems using custom adapters while maintaining a shared grammar definition across client and server.
