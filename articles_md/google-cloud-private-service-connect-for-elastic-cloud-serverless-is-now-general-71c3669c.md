---
title: "Google Cloud Private Service Connect for Elastic Cloud Serverless is now generally available"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/google-cloud-private-service-connect-elastic-cloud-serverless"
author: ["Lucy Wang", "Alex Chalkias"]
published: "2026-12-10"
fetched_at: "2026-12-15T06:05:19+00:00"
tags: []
---

# Google Cloud Private Service Connect for Elastic Cloud Serverless is now generally available

_Original: https://www.elastic.co/blog/google-cloud-private-service-connect-elastic-cloud-serverless_

By

[Lucy Wang](https://www.elastic.co/blog/author/lucy-wang)[Alex Chalkias](https://www.elastic.co/blog/author/alex-chalkias)

December 10, 2026

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltab5503dfd9f0f4a2/6b16f9119f21550ab5e8b91d/image1.jpg)

Elastic Cloud Serverless now supports Google Cloud Private Service Connect (PSC), generally available as of December 10, 2026. You can connect your Google Cloud VPCs directly to your Serverless projects over Private Service Connect, so sensitive traffic never crosses the public internet. With this, Elastic now offers private connectivity to all three cloud providers: [AWS PrivateLink (February 2026)](https://www.elastic.co/docs/deploy-manage/security/private-connectivity), [Azure Private Link (August 2026)](https://www.elastic.co/blog/azure-private-link-elastic-cloud-serverless), and Google Cloud. For teams in financial services, healthcare, and other regulated industries, this means you can run critical or sensitive workloads on Elastic Cloud Serverless while keeping data inside your GCP private network perimeter.

## What Private Service Connect does

Keeping sensitive data off the public internet is a critical requirement in compliance programs such as HIPAA and SOC 2, with many corporate security policies mandating it, too.

When you associate a private connection policy with a Serverless project, traffic between your Google Cloud VPC and Elastic travels entirely within Google’s network fabric. The public Elastic endpoints remain resolvable, but once a policy is attached, any request that does not arrive through a matching private endpoint or IP filter is rejected with 403 Forbidden. There is no separate "private endpoint only" toggle; the policy attachment itself enforces the access boundary.

The connection runs through a PSC endpoint in your Google Cloud project. Elastic publishes a service attachment on our side, and you point your endpoint at it. Elastic auto-approves the connection request, so there is no manual approval step to wait on. Once the endpoint and its DNS record exist, private connectivity is established, and all ingestion, search, and Kibana traffic travels over that path.

A private connection policy is optional on Google Cloud, as it is on AWS. You create one when you want to filter traffic to specific projects by PSC connection ID, or to record regional private connectivity in Elastic Cloud, after applying the policy on Elastic side.

Private Service Connect is regional. Your endpoint has to be created in the same Google Cloud region as your Serverless project. Clients sitting in other regions can still reach it, but only once you enable Global Access on the endpoint.

## Why Private Service Connect matters

- **Meet compliance mandates and network policy requirements:** Keep sensitive data inside a private network perimeter, as HIPAA, SOC 2, financial services regulations, and corporate policies expect. Every configuration change, including create, update, delete, associate, and disassociate, is recorded in the [Elastic Cloud audit trail](https://www.elastic.co/docs/deploy-manage/monitor/cloud-audit-trail), for compliance.
- **Reduce your attack surface:** Traffic from your VPCs reaches Serverless projects over Private Service Connect, and the private connection policy blocks everything else. That reduces the attack surface and the risk of data interception.
- **Performance at petabyte scale:** Run your Google Cloud workloads with the network controls enterprises require, while keeping the zero-ops simplicity and automatic scaling that Serverless provides.

## Set up in a few easy steps

The full configuration steps are in the [GCP private connectivity documentation](https://www.elastic.co/docs/deploy-manage/security/private-connectivity-gcp). At a high level:

- In Google Cloud, create a Private Service Connect endpoint in your VPC, targeting the Elastic service attachment URI for your region. Reserve a static internal IP address for it and note the PSC connection ID.
- Create a private DNS zone in your VPC and add a wildcard A record pointing at the endpoint IP, so Elastic hostnames resolve to the private address.
- Optional: In the Elastic Cloud Console, create a private connection policy with the PSC connection ID and associate it with your Serverless projects.

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt1117dcc6967792d4/6b16f9206f3420362c609dcb/image2.png)

A single policy can be shared across multiple projects in the same region. Policies are bound to one region, so to cover projects in several regions, create the policy in each of them.

## Packaging and availability

Private connectivity for Serverless is included in the following tiers at no additional charge and is effective August 4, 2026:

- **Observability Serverless projects** require **Observability Complete**.
- **Security Serverless projects** require **Security Analytics Complete**.
- For other project types, such as **Elasticsearch Serverless projects**, the feature is available with no tier requirement.

**Projects created before August 4, 2026**, are grandfathered regardless of tier. Any Serverless project created before that date can use traffic filtering, both private connections and IP filters, without restriction for the project's lifetime. This applies even if the project is not currently using traffic filtering; projects created before the cutoff date can configure it at any time.

If you upgrade an observability or security project to the Complete tier after August 4, the platform automatically applies your default network security policies to the newly eligible project, with no manual reconfiguration needed.

Gating is enforced in both the Elastic Cloud Console UI and the API. Projects that do not meet the tier requirement and were created on or after August 4 will not have the option to associate a private connection or IP filter policy.

## Private connectivity across cloud providers

With this, Elastic now offers private connectivity to all three hyperscalers: AWS, Azure, and Google Cloud. For the current list of supported providers and regions, see the [private connectivity documentation](https://www.elastic.co/docs/deploy-manage/security/private-connectivity).

## Try it today

Run your sensitive Google Cloud workloads on Elastic Cloud Serverless. [Start a free trial](https://cloud.elastic.co/registration) or log in to the Elastic Cloud console to set up your first private connection.

## FAQ

### Does Google Cloud Private Service Connect also work for Elastic Cloud Hosted deployments?

Yes. GCP Private Service Connect for Hosted deployments has been available via a separate API. This release adds support for Elastic Cloud Serverless projects.

### Can I use both an IP filter and a Private connection policy on the same project?

Yes. Each request must match at least one attached policy. A private endpoint connection matches the private connection policy and traffic from a listed IP range matches the IP filter. Traffic matching neither is rejected.

### Is a policy required on Google Cloud to secure a private connection?

No, it is optional on Google Cloud, as on AWS. Elastic auto-approves the connection request, so private connectivity is established once your endpoint and DNS record exist. Create a policy only if you want to block public access to your projects.

### Do I need a separate endpoint per project or per solution type?

No. One private connection policy referring to your Google Cloud private endpoint can be attached to multiple projects. Each Serverless project has its own private hostname that uses a private connection. See the [documentation](https://www.elastic.co/docs/deploy-manage/security/private-connectivity-azure) for the per-endpoint configuration details.

*The release and timing of any feature or functionality described in this post remain at Elastic's sole discretion. Any feature or functionality not currently available may not be delivered on time or at all.*
