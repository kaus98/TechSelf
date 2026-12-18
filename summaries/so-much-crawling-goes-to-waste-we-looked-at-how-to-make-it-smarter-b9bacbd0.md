---
title: "So much crawling goes to waste. We looked at how to make it smarter."
article: "so-much-crawling-goes-to-waste-we-looked-at-how-to-make-it-smarter-b9bacbd0.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/crawler-waste-freshness/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:40:00+00:00"
---

# Summary: So much crawling goes to waste. We looked at how to make it smarter.

## Summary
One in three requests from named crawlers across Cloudflare's network are redundant, with 32% of requests being redundant in the second half of November 2026. This redundancy stems from four main causes: loops, unchanged content, requests for gone/blocked/moved resources, and frequent reading of `robots.txt`. The outcome is that while Cloudflare handles most of these repeats, 79% of redundant requests for web pages still reach the origin server, indicating a significant opportunity for smarter crawling.

## Key points
- One in three requests from named crawlers is redundant, with 32% of requests being redundant in November 2026.
- Search crawlers are about twice as likely as training crawlers to make a redundant request (33% vs. 17% of requests).
- Only 29% of all redundant requests reach the site's server; web pages are the exception, with 79% reaching the server.
- Redundancy is categorized into four types: Loops, Unchanged content, Gone/blocked/moved, and Rules read too often.
- The top 100 crawler/site pairings account for 51% of all looping requests in the sample.
- Content fingerprints are used to determine if a page has changed, showing that across all intervals, three in ten return visits found the page unchanged.
- Cloudflare measured this across its entire network using request logs from November 16-29, 2026, and October 12-25.

## Why it matters
Software engineers and data practitioners should care because these findings highlight specific inefficiencies in crawling patterns (like loops and stale content) that can be targeted for optimization. Implementing smarter logic based on these metrics can drastically reduce unnecessary server load and improve data freshness for AI and search services.
