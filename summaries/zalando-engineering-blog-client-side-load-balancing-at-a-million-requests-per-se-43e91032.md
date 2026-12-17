---
title: "Zalando Engineering Blog - Client-Side Load Balancing at a Million Requests Per Second"
article: "zalando-engineering-blog-client-side-load-balancing-at-a-million-requests-per-se-43e91032.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/06/client-side-load-balancing.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:46:24+00:00"
---

# Summary: Zalando Engineering Blog - Client-Side Load Balancing at a Million Requests Per Second

## Summary
Zalando implemented client-side load balancing (CSLB) to resolve ambiguity in latency spikes within its high-volume Product Read API (PRAPI), which serves millions of requests per second. The key change involved moving the routing decision from the shared edge ingress load balancer, Skipper, into the calling process itself, while maintaining hash parity with Skipper. This migration immediately resulted in reduced latency, flattening daily spikes, and successfully rerouting over a million requests per second off the shared infrastructure.

## Key points
- The PRAPI serves millions of requests per second with single-digit-millisecond latency, relying on consistent-hash routing via Skipper.
- The "fan-out problem" occurred because a batch request could trigger up to 100 parallel calls, making the batch latency dependent on the slowest hop through Skipper.
- CSLB was implemented by building an identical hash ring algorithm (using xxHash64 on a virtual-node ring) within the calling process.
- Kubernetes discovery shifted from polling the EndpointSlice API to using a watch-based informer with a 2-second debounce to manage ring updates efficiently.
- The rollout used three toggles (`CSLB_ENABLED`, `CSLB_PERCENTAGE`, and implicit Skipper fallback) for incremental deployment (1% $\rightarrow$ 10% $\rightarrow$ 50% $\rightarrow$ 100%).
- The migration immediately stabilized latency and reduced the load on Skipper from peaks approaching one million RPS.
- A side effect of the CSLB cutover was a significant cost reduction for Skipper's fleet, dropping daily costs from around \$450 to \$110.

## Why it matters
Software engineers and data practitioners working with high-throughput microservices should care because this pattern allows for isolating performance bottlenecks, improving observability, and achieving massive operational cost savings by taking routing decisions in-process.
