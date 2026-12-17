---
title: "Intent to Ship: JPEG XL – Mozilla Hacks - the Web developer blog"
article: "intent-to-ship-jpeg-xl-mozilla-hacks-the-web-developer-blog-2f17d08c.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2026/08/intent-to-ship-jpeg-xl/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:37:39+00:00"
---

# Summary: Intent to Ship: JPEG XL – Mozilla Hacks - the Web developer blog

## Summary
Mozilla has announced its intent to ship JPEG XL, complementing the already shipped AVIF format, ensuring broad browser support before the end of the year alongside Chrome's plans and existing Safari support. To ensure safety, the core decoder in Firefox was built by Google Research in Rust, addressing concerns about the attack surface of the 100,000+ line C++ implementation. Key features like progressive rendering are integrated, allowing images to display as they download, and comparisons show JPEG XL excels in lossless compression and progressive rendering, while AVIF often wins on file size at web-quality.

## Key points
- JPEG XL and AVIF are the two major new image formats stepping up from WebP.
- Mozilla is intending to ship JPEG XL, with Chrome also planning to ship it, and Safari having partial implementation.
- The core JPEG XL decoder in Firefox is `jxl-rs`, built by Google Research in Rust for safety.
- Progressive rendering is a key feature pushed for in the Rust implementation, allowing partial image display during download.
- JPEG XL excels at lossless imagery and progressive rendering.
- AVIF excels at web-quality photographic images and images with mixed sharp edges/flat surfaces.
- Comparison examples show JPEG XL being smaller than AVIF at lossless (1.45 MB vs 1.76 MB) and sometimes at web-quality (134 kB vs 135 kB).
- High-quality integration tests are being developed as part of the Interop 2026 investigation area.

## Why it matters
Software engineers and data practitioners should care because they now have two powerful, modern image formats to choose from, allowing them to optimize image delivery based on their specific use-case needs.
