---
title: "Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium"
article: "cloudflare-s-forced-withdrawal-of-1-1-1-1-from-belgium-8eb2d8d2.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/1111-withdrawal-from-belgium/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:47:45+00:00"
---

# Summary: Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium

## Summary
Cloudflare will cease offering its public DNS resolver, 1.1.1.1, in Belgium starting January 2, 2027, due to a court order from the French-speaking Commercial Court of Brussels. This order, requested by rightsholders DAZN and The 12th Player, mandates that Cloudflare, Google, and Cisco block access to allegedly infringing websites through their public resolvers, with a penalty of €100,000 per day of noncompliance. The outcome is that users in Belgium relying on 1.1.1.1 will experience service interruptions unless they change their DNS resolvers.

## Key points
- The withdrawal of 1.1.1.1 in Belgium begins on January 2, 2027.
- The action is a direct result of a court order from the French-speaking Commercial Court of Brussels.
- The order requires blocking access to allegedly infringing websites via public DNS resolvers.
- Noncompliance results in a penalty of €100,000 per day.
- Blocking through public resolvers is deemed by Cloudflare to be ineffective and disproportionate compared to other methods.
- Cloudflare has appealed the underlying court order and continues to fight these blocking efforts.
- The withdrawal requires fundamental, though not overly complex, changes to the service architecture.
- The service is used across Belgium by home users, government bodies, hospitals, universities, and major operators.

## Why it matters
Software engineers and data practitioners should care because this demonstrates the real-world impact of legal mandates on core internet infrastructure, requiring them to plan for potential DNS resolution failures. It highlights the necessity of robust DNS configuration and failover strategies in production systems.
