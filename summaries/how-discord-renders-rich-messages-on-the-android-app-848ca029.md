---
title: "How Discord Renders Rich Messages on the Android App"
article: "how-discord-renders-rich-messages-on-the-android-app-848ca029.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-renders-rich-messages-on-the-android-app"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:18:57+00:00"
---

# Summary: How Discord Renders Rich Messages on the Android App

## Summary
Discord developed a homegrown solution, SimpleAST, to handle rich message rendering on the Android app to maintain parity with Desktop and iOS clients. This system parses raw text into an Abstract Syntax Tree (AST) using defined rules, which is then rendered into a displayable format. Key improvements included solving recursive parsing stack overflows and achieving up to a 2.4x speedup by reusing `Matcher` instances. The outcome is a robust, extensible, and high-performing message rendering pipeline for Android.

## Key points
*   **Goal:** Maintain parity for rich message rendering (markdown and entity mentions) on the native Android client.
*   **Core Mechanism:** Uses SimpleAST, which transforms raw text into an Abstract Syntax Tree (AST) based on defined rules.
*   **Entity Mentions:** Instead of raw text like `@AndyG`, messages send user IDs like `<@123456789>`, requiring client-side detection and transformation.
*   **Requirements:** The system needed Extensibility (supporting various rules), Structure (providing an AST), and Performance.
*   **Parsing Improvement:** Solved recursive parsing stack overflows by having rules return a `Node` along with a "deferred parse" (`ParseSpec`).
*   **Performance Optimization:** Identified that creating a new `Pattern.matcher()` instance for every rule was costly, leading to a 2.4x speedup by reusing and resetting `Matcher` instances.
*   **Rendering:** The AST is rendered into an Android `SpannableStringBuilder` by nodes implementing a `render()` method.

## Why it matters
Software engineers and data practitioners working on mobile clients or message processing systems should care because this demonstrates a robust, pattern-based approach to parsing complex, unstructured data while optimizing for critical performance metrics like memory allocation and CPU time.
