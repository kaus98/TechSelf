---
title: "Varnish to Redis Migration"
article: "varnish-to-redis-migration-2b36540d.md"
source: "Groupon Product and Engineering"
url: "https://medium.com/groupon-eng/varnish-to-redis-migration-887ad6d805d2?source=rss----5c13a88f9872---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:36:14+00:00"
---

# Summary: Varnish to Redis Migration

## Summary
Groupon is migrating its workloads to AWS EKS and re-architecting services, focusing on improving Varnish caching for a high-traffic "place read service" that sees over a billion daily calls. The existing Varnish setup suffers from a 95% hit rate, negatively impacted by TTL-based invalidation, and is less container-friendly than desired. After evaluating alternatives, the team concluded that migrating to Redis, especially utilizing Redis 6's client-side caching, provides performance comparable to Varnish while offering superior cloud-friendliness and scalability.

## Key points
- Varnish is a high-performance reverse caching proxy heavily using pthreads (thousands) for serving requests.
- The place read service handles peak traffic of ~2 million requests per minute and currently runs on 4 Varnish servers with 40GB RAM each.
- The current TTL-based cache invalidation causes a ~5% hit rate reduction due to simultaneous key expirations.
- The team considered migrating Varnish to Kubernetes, noting pros like performance and request coalescing, but cons like data duplication and large container size.
- The Guava in-memory caching approach required managing dual-writes, which they addressed using the transactional outbox pattern (a scheduled job running every 30 minutes).
- The Redis approach offers centralized, decoupled, and linearly scalable caching without data duplication.
- Redis 6's client-side caching is a key feature, allowing high-performance services by storing data directly on application servers.
- The final decision favored Redis because it matched Varnish latency-wise and was cloud-friendly, leveraging AWS ElastiCache.

## Why it matters
Software engineers and data practitioners should care because this migration demonstrates a practical, high-scale pattern for optimizing caching layers in a cloud-native environment, specifically comparing in-memory proxies (Varnish) against dedicated distributed caches (Redis).
