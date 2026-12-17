---
title: "Front-End Web Deep Dive: Runtime Config"
article: "front-end-web-deep-dive-runtime-config-b21938de.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/front-end-web-deep-dive-runtime-config/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:13:29+00:00"
---

# Summary: Front-End Web Deep Dive: Runtime Config

## Summary
Heroku has evolved its approach to solving the front-end configuration challenge, moving beyond build-time injection to support runtime configuration securely and universally. This new method, integrated into the Front-End Web Cloud Native Buildpack (CNB), involves writing environment variables directly into the HTML document as `data-*` attributes. This allows for instant environment variable changes without requiring a full application rebuild, which is crucial for promoting apps between environments like staging and production.

## Key points
- Configuration is managed by writing environment variables directly into the HTML document as `data-*` attributes.
- Variables must be prefixed with `PUBLIC_WEB_` (e.g., `PUBLIC_WEB_API_URL`).
- The configuration is loaded when the static web server starts, supporting instant changes without rebuilding.
- Values are accessible in JavaScript via `document.head.dataset`.
- This technique is universally compatible, working across any framework or platform.
- It avoids conflicts with browser safeguards like Content-Security-Policy (CSP) and Subresource Integrity (SRI).
- This evolution improves upon the previous `create-react-app-buildpack` which injected variables into the JS bundle.

## Why it matters
Software engineers and data practitioners building modern, cloud-native front-end applications should care because this standard approach eliminates the need for constant, time-consuming rebuilds just to change settings like API endpoints when deploying across different environments.
