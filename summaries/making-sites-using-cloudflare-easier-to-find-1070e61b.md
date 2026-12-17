---
title: "Making sites using Cloudflare easier to find"
article: "making-sites-using-cloudflare-easier-to-find-1070e61b.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/ai-discovery/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:48:39+00:00"
---

# Summary: Making sites using Cloudflare easier to find

## Summary
Cloudflare is extending a research pilot to share site and page insights with search and AI services across its entire network starting January 15, 2027. This allows AI agents to discover hundreds of millions of previously hard-to-find public pages, leading to better visibility and reduced wasted requests. The key feature is the **Share site and page insights** setting, which gives site owners control to opt-out while benefiting from increased discovery and efficiency.

## Key points
- Insights shared include: existence (public pages, load status, page type), changes (new/different content), and relevance (human/bot interest, country data, security flags).
- Cloudflare shares insights without sharing the actual content (text, images, files) of the pages.
- Insights are aggregate, meaning individual visitor data like IP addresses and cookies are not shared.
- Existing controls like WAF rules and bot management remain fully applicable regardless of insight sharing.
- The setting is managed via **Agent Readiness → Overview** in the dashboard.
- The pilot showed that insights from just 1% of the network helped OpenAI discover hundreds of millions of unseen pages.
- A future **Cloudflare verifier** will check if pages can be fetched and note changes, even for JavaScript-rendered content.
- New sites are included from signup starting December 8, with existing sites starting January 15, 2027.

## Why it matters
Software engineers and data practitioners should care because this change directly impacts how discoverable their assets are to AI agents, and it helps optimize infrastructure by reducing redundant crawling requests.
