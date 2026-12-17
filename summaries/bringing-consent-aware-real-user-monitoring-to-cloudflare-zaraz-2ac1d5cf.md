---
title: "Bringing consent-aware real user monitoring to Cloudflare Zaraz"
article: "bringing-consent-aware-real-user-monitoring-to-cloudflare-zaraz-2ac1d5cf.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/consent-aware-rum-zaraz/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:38:09+00:00"
---

# Summary: Bringing consent-aware real user monitoring to Cloudflare Zaraz

## Summary
Cloudflare is bringing consent-aware Real User Monitoring (RUM) to Zaraz, allowing performance measurements to be collected only from visitors who grant consent, particularly in regions excluded by default. This feature enables users to track crucial metrics like Core Web Vitals (LCP, INP, CLS) from actual user visits, even in markets previously missed. By integrating RUM into Zaraz's Consent Management Platform (CMP), users can easily manage when and where the RUM beacon runs, making performance monitoring comprehensive and privacy-compliant.

## Key points
- Cloudflare RUM is privacy-first and sets no cookies, but requires consent in certain jurisdictions.
- By default, the Free plan excludes visitors in the EEA, UK, and Switzerland, which accounts for over one in five HTTP requests observed by Cloudflare Radar.
- RUM collects Core Web Vitals: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS).
- The new integration replaces custom beacon code with a managed component within Zaraz, simplifying setup.
- Users can assign RUM to a consent purpose in Zaraz CMP and use the Consent API for location-based consent scoping.
- The feature is free to start, and every Cloudflare account receives one million Zaraz events monthly.
- Existing RUM users can leverage Zaraz for added features without changing their core measurements.
- Setup involves adding RUM from the Zaraz tool catalog and configuring consent-aware loading.

## Why it matters
Software engineers and data practitioners should care because this allows them to move beyond test environments and accurately measure real-world performance variations across different markets. It ensures that critical performance issues, like layout shifts in specific regions, are not missed due to regional exclusion or lack of consent.
