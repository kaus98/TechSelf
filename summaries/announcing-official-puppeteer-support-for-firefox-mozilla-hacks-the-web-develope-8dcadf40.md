---
title: "Announcing Official Puppeteer Support for Firefox – Mozilla Hacks - the Web developer blog"
article: "announcing-official-puppeteer-support-for-firefox-mozilla-hacks-the-web-develope-8dcadf40.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2024/08/puppeteer-support-for-firefox/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:27:00+00:00"
---

# Summary: Announcing Official Puppeteer Support for Firefox – Mozilla Hacks - the Web developer blog

## Summary
Puppeteer version 23 now offers first-class support for Firefox, allowing users to easily perform automation and end-to-end testing against both Chrome and Firefox. This support is built upon the cross-browser WebDriver BiDi protocol, which standardizes automation features previously limited to browser-specific APIs. This advancement provides familiar features like log capturing, device emulation, network interception, and preload scripts, significantly improving cross-browser testing capabilities.

## Key points
- Puppeteer version 23 introduces first-class support for Firefox.
- Support is implemented using WebDriver BiDi, a cross-browser protocol undergoing W3C standardization.
- Key features enabled include event-based log message capturing (e.g., `console.debug`).
- Device Emulation allows testing against known devices like "Pixel 5" with specific viewport/DPR settings.
- Network Interception allows tracking and aborting requests, demonstrated by blocking `.woff2` assets.
- Preload Scripts allow custom JavaScript to run before page load, enabling proactive event handling (e.g., using `MutationObserver`).
- WebDriver BiDi addresses tradeoffs between limited feature sets (classic WebDriver) and multiple protocols (browser-specific APIs).
- Experimental CDP support in Firefox is being phased out in favor of WebDriver BiDi, with removal scheduled for the end of 2024.

## Why it matters
Software engineers and data practitioners using Puppeteer for web testing should care because this standardization simplifies cross-browser automation, reducing complexity and enabling richer testing scenarios across different browsers.
