---
title: "How we improved image download sizes on Medium with just four characters"
article: "how-we-improved-image-download-sizes-on-medium-with-just-four-characters-d67b7994.md"
source: "Medium Engineering"
url: "https://medium.engineering/how-we-improved-image-download-sizes-on-medium-with-just-four-characters-9621b0ebb291?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:33:09+00:00"
---

# Summary: How we improved image download sizes on Medium with just four characters

## Summary
Medium improved its image download sizes by leveraging a new feature in HTML for lazy-loaded images: adding the keyword "auto" to the `sizes` attribute. This allows the browser to automatically select the most optimized image variant based on context, connectivity, and dimensions, removing the need for extensive manual breakpoint definitions. This change resulted in a noticeable reduction in total asset download size, making the implementation highly performant and backwards compatible.

## Key points
- The majority of website transfer size is images, even in modern, JavaScript-heavy web development.
- HTML provides `<picture>` elements for prescriptive image control (e.g., based on color scheme or layout).
- `srcset` is a descriptive attribute where the browser chooses the image source from a provided set.
- The `sizes` attribute informs the browser of the expected dimensions of an image, helping it decide which `srcset` image to fetch.
- Manually defining `sizes` for many scenarios can lead to complex, unreadable syntax.
- Support for adding "auto" to `sizes` on lazy-loaded images was implemented in WebKit (and similar in Gecko) on March 24th, 2026.
- Adding `sizes="auto"` tells the browser to handle all optimization decisions for lazy-loaded images.
- This change is highly performant and backwards compatible, leading to significant download size improvements.

## Why it matters
Web developers should care because this provides an easy, low-risk way to drastically reduce image download sizes. Data practitioners and engineers can implement this change across large asset libraries to improve page load performance without complex tooling or extensive manual markup.
