---
title: "BYOC on Cockroach Continuum: The Agentic Database Cloud, Now in Your Account"
source: "Cockroach Labs Blog"
source_id: "cockroach-labs-blog"
category: "company"
url: "https://www.cockroachlabs.com/blog/byoc-cockroach-continuum/"
author: "Ethan Shmargad"
published: "2026-11-16"
fetched_at: "2026-12-15T06:14:42+00:00"
tags: []
---

# BYOC on Cockroach Continuum: The Agentic Database Cloud, Now in Your Account

_Original: https://www.cockroachlabs.com/blog/byoc-cockroach-continuum/_

With the proliferation of AI and the cost of building software for enterprises going down drastically, both data custody and TCO become critical metrics for how teams manage their data estates. This is why for these enterprises BYOC has been such a popular option. That being said, in the agentic era enterprises are now navigating and operating in, there is an additional need to consolidate the estate and the sprawl of data. Databases spread across lines of business, applications and workloads are now looking to consolidate on the same infrastructure while minimizing the movement and locality of data.

As enterprises are being required to take the next leap in the agentic era, we are excited to announce that Cockroach Cloud BYOC has taken the step as well with being available on **Cockroach Continuum with support for Cluster Virtualization in Public Preview**on AWS and Google Cloud. This means on a Continuum organization, a BYOC cluster is a Mission Critical cluster that runs in your own AWS, Azure or Google Cloud account and is operated by Cockroach Labs. BYOC clusters use Continuum pricing and packaging, include premium support, and carry the same SLAs as fully managed Mission Critical clusters.

## **What is supported today**![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

BYOC is now a deployment option for the Mission Critical edition on Continuum organizations.

- **Mission Critical SLAs and features*.** 99.99% uptime for single-region clusters and 99.999% for multi-region. Physical cluster replication, changefeeds, CMEK and managed backups work the same as on fully managed Mission Critical clusters.
- **Continuum pricing.** BYOC is $1,000 per vCPU per year, or $0.114156 per vCPU-hour, metered by the minute. The Cluster Virtualization add-on is $200 per vCPU per year, or $0.022831 per vCPU-hour, on host vCPUs. You manage your own infrastructure costs with your cloud provider in your account.
- **Premium support included.** Mission Critical includes a 30-minute P1 response, so there is no separate support contract to add. Invoice billing is required.
- **Standard creation paths.** BYOC clusters can be created from the Cloud Console, the Cloud API or Terraform, the same as other Mission Critical clusters.

******Excludes dedicated host clusters and virtual clusters (Cluster Virtualization), which are in Public Preview and not currently covered by availability SLAs.*

The BYOC architecture and security model are unchanged from general availability in September. The [GA post](https://www.cockroachlabs.com/blog/cockroachdb-byoc-available/) covers them in detail.

## **Cluster virtualization on BYOC**![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

With cluster virtualization on BYOC, a platform team runs one or more Dedicated Host Clusters in its own cloud account, and Cockroach Labs operates them. Lines of business and application teams each get Virtual Clusters on those hosts. The host centralizes provisioning, upgrades and monitoring, and the platform team sets guardrails, such as maximum burst ceilings, that each Virtual Cluster works within.

Take a bank that runs separate CockroachDB clusters in its AWS account for onboarding, lending workflows, and internal operations. Each cluster has its own capacity plan and is provisioned for its individual peak. With cluster virtualization on BYOC, the bank can run those workloads as Virtual Clusters on a shared Dedicated Host Cluster in the same account. Each line of business keeps its own connection string, users and resource ceiling. The platform team governs the shared host and the security posture centrally. The host is sized for the aggregate concurrent demand across these workloads, plus operating and failure headroom rather than for three independently provisioned peaks, each with its own headroom.

A Dedicated Host Cluster is private to your organization. On BYOC it also runs in your own account, so its compute is shared only across your own Virtual Clusters.

Cluster virtualization on BYOC is in public preview on AWS and Google Cloud for the Mission Critical edition. BYOC hosts are created through the Cloud API with your cloud account details, and Virtual Clusters are then created on the host. Virtual Clusters carry no separate charge beyond the Cluster Virtualization add-on on host vCPUs.

## **For existing BYOC customers**![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

If your BYOC clusters run on an organization created before BYOC support on Continuum, nothing changes for you today. Your clusters keep running and your pricing and support terms hold. Your account team will share the path to Continuum when it is available. Cluster virtualization requires a Continuum organization, so it becomes available to you as part of that move.

## **Getting started**![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

BYOC is available to invoice-billed Continuum organizations and is enabled per organization. Ask your account team to enable it, and prepare your cloud account with the following deployment guides:

- [AWS](https://docs.cockroachlabs.com/docs/continuum/byoc-aws-deployment)
- [GCP](https://docs.cockroachlabs.com/docs/continuum/byoc-gcp-deployment)
- [Azure](https://docs.cockroachlabs.com/docs/continuum/byoc-azure-deployment)

For AWS, Google Cloud, or Azure, you can create your first cluster from the Console, API, or Terraform provider. If you want to try virtual clusters on BYOC during the preview, tell your account team and they will walk you through creating a host.

*CockroachDB BYOC on Cockroach Continuum is available today. Cluster virtualization on BYOC is in public preview on AWS and Google Cloud. Talk to your account team or read the*[*BYOC Continuum Documentation*](https://docs.cockroachlabs.com/docs/continuum/byoc-overview)*and contact sales to get started.*

**You keep the data and the estate. We keep the pager.**

Happy building!
