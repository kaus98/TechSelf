---
title: "Inside Shopify’s BFCM war room (2026) - Shopify"
source: "Shopify Engineering"
source_id: "shopify-engineering"
category: "company"
url: "https://shopify.engineering/bfcm-war-room"
author: ""
published: "2026-12-04"
fetched_at: "2026-12-14T11:51:18+00:00"
tags: []
---

# Inside Shopify’s BFCM war room (2026) - Shopify

_Original: https://shopify.engineering/bfcm-war-room_

We’ve published tons of nerd stats showing what Black Friday Cyber Monday (BFCM) looked like this year for us and our merchants.

To know what it *felt*like, you need to step inside the Shopify BFCM War Room. High stress, tangible energy, immaculate vibes.

This year, we put a camera in there.

## The weekend in numbers

In nerd stats, this is what Black Friday Cyber Monday (BFCM) looked like:

- Peak traffic at the edge reached 13.1 million requests per second. This year, for the first time, that traffic was served across two CDNs: Cloudflare and Google.
- Edge throughput reached 3.42 terabits per second on Black Friday.
- Shopify Search, our new search engine, had an average of 19.2K queries per second across billions of products.
- Shopify Functions ran 252K times per second at peak—custom discounts and rules from merchants.
- Our MySQL fleet peaked at 71.2M queries per second, Memcached served 315M commands per second, and Spanner handled 8.2M requests per second.
- 3.6 trillion edge requests, 117 PB of data served, 20.8 trillion database queries, and 3.5 trillion database writes.
- 698K jobs executed per second at peak, and 183B total jobs over the weekend (turning orders into receipts, fulfillment, and analytics)
- 969K GraphQL API requests per second at peak, plus 711K webhooks per second notifying merchants’ apps of changes.
- ~305 GB worth of logs, traces, and exceptions ingested every single second to watch all of this live.
- 4.3M CPU cores, 22 PB of memory to host it all

All of this comes back to our merchants. Here’s what the weekend looked like for them, with data pulled throughout the weekend by our data team:

- $18.1 billion in merchant sales, up 24% year over year, with more than 94 million shoppers.
- Merchant sales peaked at $6.8 million per minute at 12:01 p.m. EST on Black Friday.
- More than 25,500 entrepreneurs made their first sale.
- Shop Pay was used for 46% of online orders; sales through Shop Pay grew 44% year over year.
- AI-referred traffic grew 5.8×, and orders from AI channels grew 6.6× year over year.

Our team is always on board to solve hard problems, and the give-a-shit quotient is sky high during the BFCM mayhem.

Sound fun? [We’re hiring.](https://www.shopify.com/careers)

*Explore the [BFCM Globe](https://bfcm.shopify.com) and [skate game](https://bfcm.shopify.com/skate), and [read about how it was built](https://shopify.engineering/bfcm-skate-game). Or take a nostalgic trip back to our 2025 globe that we put [in a pinball machine](https://shopify.engineering/2025-bfcm-live-globe).*
