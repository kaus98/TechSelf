---
title: "Goodbye innerHTML, Hello setHTML: Stronger XSS Protection in Firefox 148 – Mozilla Hacks - the Web developer blog"
article: "goodbye-innerhtml-hello-sethtml-stronger-xss-protection-in-firefox-148-mozilla-h-b58243c9.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2026/02/goodbye-innerhtml-hello-sethtml-stronger-xss-protection-in-firefox-148/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:15:47+00:00"
---

# Summary: Goodbye innerHTML, Hello setHTML: Stronger XSS Protection in Firefox 148 – Mozilla Hacks - the Web developer blog

## Summary
Cross-site scripting (XSS) remains a prevalent web vulnerability, and Firefox 148 is the first browser to ship the standardized Sanitizer API to combat it. This API allows developers to sanitize untrusted HTML before insertion into the DOM, offering a safer default over the traditional `innerHTML` method. By replacing `innerHTML` with `setHTML()`, developers can automatically neutralize malicious HTML, such as an `<img src="x" onclick="alert('XSS')">`, resulting in safe HTML like `<h1>Hello my name is</h1>`.

## Key points
- XSS is a top three web vulnerability (CWE-79) where attackers inject arbitrary HTML/JavaScript via user content.
- The standardized Sanitizer API provides a straightforward way to sanitize untrusted HTML before DOM insertion.
- Firefox 148 is the first browser to ship this security-enhancing API.
- The `setHTML()` method integrates sanitization directly into HTML insertion, providing safety by default.
- An example shows `setHTML()` stripping the malicious `onclick` attribute from an injected `<img>` tag.
- Developers can use a custom configuration with `setHTML()` to define which elements/attributes to keep or remove.
- The API can be combined with Trusted Types for even stronger protections and easier enforcement.
- Adopting these standards allows developers to prevent XSS with minimal code changes.

## Why it matters
Software engineers and data practitioners should care because adopting the Sanitizer API via `setHTML()` allows them to introduce stronger, safer defaults against XSS with minimal code changes, protecting users from attacks without needing a dedicated security team.
