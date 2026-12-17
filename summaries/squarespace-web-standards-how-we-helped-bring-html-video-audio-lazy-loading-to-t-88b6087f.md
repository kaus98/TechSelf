---
title: "Squarespace & Web Standards: How We Helped Bring HTML Video & Audio Lazy Loading to Today’s Browsers — Squarespace Engineering Blog"
article: "squarespace-web-standards-how-we-helped-bring-html-video-audio-lazy-loading-to-t-88b6087f.md"
source: "Squarespace Engineering"
url: "https://engineering.squarespace.com/blog/2026/squarespace-and-web-standards-how-we-helped-bring-html-video-and-audio-lazy-loading-to-todays-browsers"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:18:49+00:00"
---

# Summary: Squarespace & Web Standards: How We Helped Bring HTML Video & Audio Lazy Loading to Today’s Browsers — Squarespace Engineering Blog

## Summary
Squarespace engineers successfully contributed to bringing HTML Video and Audio Lazy Loading to modern browsers by proposing and implementing a new feature in the HTML Standard. Their work resulted in the adoption of this feature in the HTML Standard, alongside spec-compliant browser implementations for Firefox and WebKit, and contributions to Chromium for Google Chrome. This effort demonstrates that web standards can be improved by individuals, even those not specializing in browser development, leading to significant benefits for web performance.

## Key points
- The goal was to add lazy loading support to HTML `<video>` and `<audio>` elements, mirroring existing image/iframe functionality (`loading="lazy"`).
- Lazy loading delays resource downloading until the media is needed, which is crucial as video formats are among the heaviest assets on the web.
- The team created working prototype patches for Firefox and WebKit, and drafted Web Platform Tests.
- They worked closely with Chromium developers to ensure implementation in Google Chrome.
- The process involved proposing changes to the HTML Standard via a pull request to the WHATWG's HTML repository.
- Necessary contributions included filing tracker issues, creating Web Platform Tests, and seeking vendor approval.
- The feature addresses the issue where autoplaying videos start immediately, even if not visible in the viewport.

## Why it matters
Software engineers and data practitioners should care because this showcases a tangible, successful contribution to web infrastructure, proving that deep involvement in web standards can directly improve performance and user experience.
