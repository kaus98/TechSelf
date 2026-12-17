---
title: "Zalando Engineering Blog - Why We're Doubling Down on One Codebase: Zalando's Mobile Apps on React Native"
article: "zalando-engineering-blog-why-we-re-doubling-down-on-one-codebase-zalando-s-mobil-76b370d6.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/11/doubling-down-on-one-codebase.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:47:26+00:00"
---

# Summary: Zalando Engineering Blog - Why We're Doubling Down on One Codebase: Zalando's Mobile Apps on React Native

## Summary
Zalando is doubling down on a single codebase strategy for its mobile applications, migrating from three separate codebases (web, iOS, Android) to one shared implementation running on React Native. This strategy is reinforced despite the rise of AI coding agents, as it maximizes efficiency and consistency across platforms. Currently, over 90% of screens share one codebase, enabling rapid over-the-air updates and significant performance gains, leading Zalando to push toward a unified web/app codebase.

## Key points
- More than 90% of the roughly 100 screens per platform now run on React Native and the Rendering Engine, sharing one codebase for iOS and Android.
- Changes are shipped over the air (OTA) every 1-2 weeks without requiring a full App/Play Store release.
- Migrated screens achieve a crash-free session rate above 99.95%.
- On the new Product Detail Page (PDP), p90 Meaningful Render Time improved by about 10% (iOS) and 36% (Android).
- The architecture uses Renderers (self-contained UI blocks), Traits (shared state), and a Rendering Engine core.
- Platform-specific logic is isolated into Adapters (e.g., React Native adapter handles the native bridge).
- One codebase benefits AI agents by requiring only one implementation review per specification, reducing drift.
- The goal is to extend the single codebase to cover the web as well, using the Rendering Engine.

## Why it matters
Software engineers and data practitioners should care because this approach drastically reduces maintenance overhead, ensures behavioral consistency across channels, and allows for rapid iteration cycles via OTA updates.
