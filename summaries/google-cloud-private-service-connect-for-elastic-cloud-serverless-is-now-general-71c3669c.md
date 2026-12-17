---
title: "Google Cloud Private Service Connect for Elastic Cloud Serverless is now generally available"
article: "google-cloud-private-service-connect-for-elastic-cloud-serverless-is-now-general-71c3669c.md"
source: "Elastic Blog"
url: "https://www.elastic.co/blog/google-cloud-private-service-connect-elastic-cloud-serverless"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:15:56+00:00"
---

# Summary: Google Cloud Private Service Connect for Elastic Cloud Serverless is now generally available

## Summary
Elastic Cloud Serverless now supports Google Cloud Private Service Connect (PSC), generally available as of December 10, 2026, allowing sensitive traffic to remain within the Google Cloud VPC. This feature extends Elastic's private connectivity offerings to include AWS PrivateLink and Azure Private Link, providing private access to all three major cloud providers. This enables regulated industries to run critical workloads on Elastic Cloud Serverless while maintaining data within their private GCP network perimeter.

## Key points
- PSC allows direct connection of Google Cloud VPCs to Elastic Serverless projects, keeping traffic off the public internet.
- The connection is established via a PSC endpoint in the GCP project, with Elastic automatically approving the request.
- A private connection policy enforces the access boundary, rejecting traffic not matching the private endpoint or IP filter.
- PSC is regional, meaning the endpoint must be in the same region as the Serverless project (Global Access can be enabled).
- Private connectivity is included at no charge in specific tiers: Observability Complete (for Observability Serverless) and Security Analytics Complete (for Security Serverless).
- Projects created before August 4, 2026, are grandfathered and can use traffic filtering regardless of tier.
- A single private connection policy can be shared across multiple projects within the same region.

## Why it matters
Software engineers and data practitioners in regulated fields (like finance and healthcare) should care because it allows them to meet strict compliance mandates (HIPAA, SOC 2) by keeping sensitive data within their private network perimeter while leveraging Serverless scalability.
