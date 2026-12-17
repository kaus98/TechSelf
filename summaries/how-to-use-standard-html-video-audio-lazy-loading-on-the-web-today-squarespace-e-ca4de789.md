---
title: "How To Use Standard HTML Video & Audio Lazy-Loading on the Web Today — Squarespace Engineering Blog"
article: "how-to-use-standard-html-video-audio-lazy-loading-on-the-web-today-squarespace-e-ca4de789.md"
source: "Squarespace Engineering"
url: "https://engineering.squarespace.com/blog/2026/how-to-use-standard-html-video-and-audio-lazy-loading-on-the-web-today"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:30:57+00:00"
---

# Summary: How To Use Standard HTML Video & Audio Lazy-Loading on the Web Today — Squarespace Engineering Blog

## Summary
HTML video and audio lazy loading is a web standard allowing resources to defer downloading until needed, utilizing the `loading="lazy"` attribute on `<video>` and `<audio>` elements. Key features include deferring the download of the source media, poster images, and enabling reliable autoplay behavior when the element is not immediately visible. This feature is now supported by major browsers, making it a crucial tool for improving initial page load performance, particularly on searchable web pages.

## Key points
- Lazy loading is achieved by adding the `loading="lazy"` attribute to `<video>` and `<audio>` tags.
- For `<video>`, it works with `poster` (deferring poster image download) and ensures `autoplay` waits until the element is visible.
- For `<audio>`, including the `controls` attribute is a best practice, as it makes the element visible to trigger lazy loading.
- The `preload` attribute (`auto`, `metadata`, or `none`) still functions, but its execution is deferred until the element is visible.
- Lazy loading is ideal for low-priority media, but should be avoided for front-and-center elements to prevent worsening Largest Contentful Paint (LCP).
- Browser support is strong, with Google Chrome 148 making it a default feature across all platforms.
- A JavaScript check, `'loading' in HTMLMediaElement.prototype;`, can verify support.

## Why it matters
Software engineers and data practitioners should care because implementing this standard allows them to significantly reduce the initial performance burden of media assets, leading to better user experience metrics, especially on content-heavy, searchable web applications.
