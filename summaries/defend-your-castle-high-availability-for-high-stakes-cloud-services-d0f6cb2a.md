---
title: "Defend Your Castle: High Availability for High-Stakes Cloud Services"
article: "defend-your-castle-high-availability-for-high-stakes-cloud-services-d0f6cb2a.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2021/11/16/defend-your-castle-high-availability-for-high-stakes-cloud-services/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:54:28+00:00"
---

# Summary: Defend Your Castle: High Availability for High-Stakes Cloud Services

## Summary
Twitch increased the availability of its critical microservice, Sage, from 99.9% (3 9s) to 99.99% (4 9s) by implementing next-generation availability defenses. The design incorporates principles like defense-in-depth, leveraging the CDN, and moving to proportional provisioning based on load analysis. This comprehensive approach ensures resilience against various threats, allowing Twitch to maintain a high-quality first impression for its 30 million daily visitors.

## Key points
- Availability is measured by the error-free rate of Sage service load balancers, while deliverability measures the error-free rate from CDN to browser.
- Sage runs across over a dozen AWS data centers and is fronted by hundreds of CDN points-of-presence.
- Guiding principles include treating availability like security, practicing defense-in-depth, and using the CDN as a full partner.
- Sage Origin Backup allows the CDN to serve a stale `index.html` when Sage fails, preserving the initial user experience.
- The service moved from a fixed to a proportional provisioning model after analyzing regional load variance (busiest region saw 24x the traffic of the least busy).
- Proportional provisioning adjusted regional allocations based on measured load and an overprovisioning factor, while adding more European regions.
- The implementation resulted in adequate protection in each region while increasing monthly costs by only 1.5% despite adding new regions.

## Why it matters
Software engineers and data practitioners should care because this design provides a blueprint for moving beyond basic redundancy to achieve ultra-high availability in cloud services. It demonstrates how to strategically balance defense layers, traffic modeling, and cost optimization.
