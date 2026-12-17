---
title: "BYOC on Cockroach Continuum: The Agentic Database Cloud, Now in Your Account"
article: "byoc-on-cockroach-continuum-the-agentic-database-cloud-now-in-your-account-f0fbe1f6.md"
source: "Cockroach Labs Blog"
url: "https://www.cockroachlabs.com/blog/byoc-cockroach-continuum/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:43:09+00:00"
---

# Summary: BYOC on Cockroach Continuum: The Agentic Database Cloud, Now in Your Account

## Summary
Cockroach Cloud BYOC (Bring Your Own Cloud) is now available on Cockroach Continuum with support for Cluster Virtualization in Public Preview on AWS and Google Cloud. This allows Mission Critical clusters to run in the customer's own cloud account while being operated by Cockroach Labs, utilizing Continuum pricing and SLAs. The key outcome is the ability for enterprises to consolidate data estates while maintaining data custody, with BYOC clusters costing \$1,000 per vCPU per year, and the virtualization add-on costing \$200 per vCPU per year.

## Key points
- BYOC is a deployment option for the Mission Critical edition on Continuum organizations.
- Mission Critical features include 99.99% uptime (single-region) and 99.999% (multi-region), along with physical cluster replication and CMEK.
- Pricing is \$1,000 per vCPU per year for BYOC, plus a \$200 per vCPU per year add-on for Cluster Virtualization.
- Cluster virtualization allows a platform team to run Dedicated Host Clusters, from which multiple Virtual Clusters can be provisioned for different teams.
- BYOC clusters can be created via the Cloud Console, Cloud API, or Terraform.
- Cluster virtualization is in Public Preview on AWS and Google Cloud; Azure support is implied but not explicitly detailed for the preview status.
- The BYOC architecture and security model remain unchanged from general availability in September.

## Why it matters
Software engineers and data practitioners managing large data estates should care because this feature allows them to consolidate database sprawl onto a single infrastructure while retaining complete data custody in their own cloud account.
