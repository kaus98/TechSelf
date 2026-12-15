---
title: "Streamhouse Security: Engineered for Trust"
source: "Confluent Blog"
source_id: "confluent-blog"
category: "company"
url: "https://www.confluent.io/blog/streamhouse-built-for-real-time-engineered-for-trust/"
author: "@ConfluentInc"
published: "2026-12-02"
fetched_at: "2026-12-15T06:03:52+00:00"
tags: []
---

# Streamhouse Security: Engineered for Trust

_Original: https://www.confluent.io/blog/streamhouse-built-for-real-time-engineered-for-trust/_

[Streamhouse](https://www.confluent.io/press-release/confluent-introduces-its-streamhouse-architecture-to-power-ai-with-real-time-business-context/) is a new category of data architecture, much like the lakehouse before it. It keeps one current, trusted picture of your business that every consumer reads from, whether that consumer is a person, an application, or an AI agent.

At [Current](https://current.confluent.io/san-francisco), our flagship data streaming conference, we showed what this looks like on Confluent Cloud: every change is captured the moment it happens, enriched in flight, and governed at the source before any agent acts on it. A fraud model flags a payment before the money moves. A care team is alerted the moment a patient’s readings change. A retention offer reaches a customer while they’re still on the website.

When the business runs on live data, the security questions get sharper. Who and what can reach the data? Where does it live? Can an AI agent’s decision be explained after the fact? We answer them with three commitments that underpin everything we build - your data belongs to you, security is engineered in from the start, and every claim we make is one you can verify.

## **What Changes With Streamhouse, and What Doesn’t**

[Streamhouse](https://developer.confluent.io/learn/streamhouse/) on Confluent Cloud isn’t a new product. It’s built from [capabilities](https://docs.confluent.io/cloud/current/streamhouse/overview.html) you already use like connectors, stream processing, governance, and queries. Because the foundation stays the same, so does the protection around it. The[security controls](https://confluent.safebase.us?product=default&itemUid=cc00237c-1b4b-4d84-b9c0-218b3d4488e1),[shared responsibility model](https://confluent.safebase.us/?itemUid=de3b7f64-7f11-4ddf-aa79-e5e740f6ef0f&source=title), and[Trust Principles](https://www.confluent.io/trust-and-security/#principles) that protect Confluent Cloud today extend to every Streamhouse built on it.

Streamhouse doesn’t feed stale data; it runs the business in real time, so we engineer it to the same production service levels as the systems it powers.

Streamhouse has five stages (capture, transport, transform, govern, and serve), and robust governance is integrated and runs through all of them. Schemas, data contracts, quality rules, lineage, and access control are applied once, close to the source, and every downstream consumer inherits them, every AI agent included.

## **Who and What Can Access This Data?**

On Confluent Cloud, every person, application, and AI agent has its own identity and only the access its task requires, every access is on the record, including ours.

Agents authenticate the same way your other workloads do: through service accounts,[OAuth identity pools](https://docs.confluent.io/cloud/current/security/authenticate/workload-identities/identity-providers/oauth/overview.html) that issue short-lived tokens from your enterprise identity provider, or mTLS with your own certificate authority. From there,[role-based access control](https://docs.confluent.io/cloud/current/security/access-control/rbac/overview.html) and ACLs decide what each identity can reach, topic by topic. Schema Registry adds sensitive-field tags and its own[access controls](https://docs.confluent.io/cloud/current/sr/schemas-governance-security.html) for data contracts, and the same model carries through to[Tableflow](https://docs.confluent.io/cloud/current/topics/tableflow/operate/tableflow-rbac.html) tables and the[Real-Time Context Engine](https://docs.confluent.io/cloud/current/ai/real-time-context-engine/access-control.html) that serves context to agents.

For the most sensitive fields, access control isn’t the last line of defense.[Client-Side Field Level Encryption](https://docs.confluent.io/cloud/current/security/encrypt/csfle/overview.html) (CSFLE) and[Client-Side Payload Encryption](https://docs.confluent.io/cloud/current/security/encrypt/cspe.html) (CSPE) encrypt data before it ever reaches Confluent, with keys held in your KMS. With deterministic CSFLE, Flink can still filter, join, and aggregate those fields without decrypting them, so protecting the data doesn’t cost you the analytics.

Traffic stays off the public internet through [AWS PrivateLink](https://docs.confluent.io/cloud/current/networking/aws-privatelink-overview.html), [Azure Private Link](https://docs.confluent.io/cloud/current/networking/azure-privatelink-overview.html), [Google Cloud Private Service Connect](https://docs.confluent.io/cloud/current/networking/gcp-psc-overview.html), and [IP filtering](https://docs.confluent.io/cloud/current/security/access-control/ip-filtering/overview.html). And every action leaves a trail.[Audit logs](https://docs.confluent.io/cloud/current/monitoring/audit-logging/cloud-audit-log-concepts.html) record who did what, where, and when, and export to your SIEM.[Access Transparency](https://docs.confluent.io/cloud/current/monitoring/audit-logging/access-transparency-overview.html) does the same for us, recording when and why a Confluent engineer accesses your environment. That access is granted just in time, not as standing access.

**Our commitment:**We hold our own people to the same least-privilege standard the platform enforces, and we make their access visible to you.

**Learn more:**[Building Trust with Confluent Cloud](https://confluent.safebase.us/?itemUid=cc00237c-1b4b-4d84-b9c0-218b3d4488e1&source=title) and the[Shared Responsibility Model](https://confluent.safebase.us/?itemUid=de3b7f64-7f11-4ddf-aa79-e5e740f6ef0f&source=title) papers.

## **Where Does the Data Live, and Who Holds the Keys?**

Sovereignty is engineered into every layer of the technology stack. It is not a product feature or a contractual clause. It is an architectural outcome.

Your data stays in the region you choose, you can hold the keys that protect it, and because Confluent Cloud runs on open Apache Kafka and Apache Flink, you can take it wherever your business or your regulators require.

- **Data stays in its region:** Core data at rest stays in the[region](https://docs.confluent.io/cloud/current/clusters/regions.html) where you deploy a cluster and is replicated across that region’s availability zones.
- **You hold the keys:** With[Bring Your Own Key](https://docs.confluent.io/cloud/current/security/encrypt/byok/overview.html) (BYOK) on Dedicated and Enterprise clusters, master keys live in your KMS, and revoking them makes the data inaccessible to Confluent. BYOK extends to[Tableflow](https://docs.confluent.io/cloud/current/security/encrypt/byok/tableflow-byok.html) as well. With CSFLE and CSPE, Confluent never holds the key encryption keys
- **Open source foundation:** There are no proprietary protocols or data formats locking you in, and our [exit assistance terms](https://assets.confluent.io/m/3957b6304d0f1759/original/20220426-LEGAL-CC_Services_Agreement_Exit_Assistance.pdf) help a smooth transition whenever you need it.
- **Resilient by design:** Multi-AZ clusters carry a 99.99% uptime SLA. Writes are synchronous across zones, so losing a single zone loses no data, and[Cluster Linking](https://docs.confluent.io/cloud/current/multi-cloud/cluster-linking/dr-failover.html) supports cross-region disaster recovery.

**Our commitment:**Your data is yours to place, protect, and take with you. We build on open standards so that staying with us is always your choice.

**Learn more:**[Confluent Cloud Data Residency and Resilience](https://confluent.safebase.us/?itemUid=d51a74e5-4626-4204-9511-547cb053f6cc&source=title) and[Streaming Sovereignty](https://confluent.safebase.us/?itemUid=0777c865-8ff3-4c3d-8599-cccf129c1633&source=title).

## **Can You Trace an AI Agent’s Decision Back to the Data?**

Yes. A streaming log records every event in order and doesn’t overwrite it, so the exact inputs behind an agent’s decision can be traced and replayed long after the decision was made. That matters the moment an auditor, regulator, or customer asks an AI system to explain itself.

The evidence comes from the system that runs the business. Streamhouse can demonstrate [data control](https://docs.confluent.io/cloud/current/streamhouse/capture.html#streamhouse-data-control) without a parallel system: the schemas, lineage, and access controls running in production show which fields hold PII, where they flow, and who can read them.[Stream Lineage](https://docs.confluent.io/cloud/current/stream-governance/stream-lineage.html) extends that view to AI, mapping which streams feed which models and agents and what’s affected downstream when a source changes.

Historical context is what makes the record useful. A warehouse overwrites yesterday’s state; the log keeps it, so you can investigate an error, answer a bias claim, or retrain a model on exactly what the agent saw. Agent decisions can be written to an immutable decision log, and requests to the Real-Time Context Engine are captured in an audit log.

Two further controls keep that record clean at both ends.[Data contracts](https://docs.confluent.io/cloud/current/sr/fundamentals/data-contracts.html) in Schema Registry reject malformed data before it reaches a model. And when each person’s data is encrypted with their own CSFLE key, deleting that key makes their records unreadable everywhere they traveled, AI pipelines included.

**Our commitment:**Compliance should be verified, not asserted. Independent auditors check our controls, and the platform itself produces the evidence trail that AI accountability requires.

**Learn more:** [Building Secure and Compliant AI Applications with Confluent Cloud](https://confluent.safebase.us?product=default&itemUid=96e4eb13-4f56-4c50-91bc-0860f661206c), in the[Trust Center](https://confluent.safebase.us/), and[Streaming Sovereignty](https://confluent.safebase.us/?itemUid=0777c865-8ff3-4c3d-8599-cccf129c1633&source=title).

## **Keeping Trust Current**

Trust isn’t a one-time approval, especially as frontier AI speeds up vulnerability discovery for attackers and defenders alike. We've built our security program to keep pace.

We start with ourselves. Through efforts such as Project Trailblazer, we point frontier Anthropic models, including Mythos, at our highest-consequence code: the control plane, the data plane, and tenant isolation. Every finding triggers variant analysis, so one issue leads to a broader fix, and the same remediation SLAs apply however an issue is found.

Traditional testing continues underneath: Static Application Security Testing (SAST) and Dynamic Application Security Testing (DAST) at least quarterly, independent penetration tests run at least annually, plus a bug bounty program, SBOMs, and short-lived CI credentials, all of which add further layers of protection.

We also tell you when things change, including when something goes wrong. Here’s where to look: The[Confluent Cloud Status Page](https://status.confluent.cloud/) covers incidents and maintenance,[Security Advisories](https://support.confluent.io/hc/en-us/sections/360008413952-Security-Advisories-and-Security-Release-Notes) cover vulnerabilities and fixes, and[subprocessor updates](https://www.confluent.io/subscribe-to-sub-processor-updates/) announce supply chain changes. The[Trust Center](https://confluent.safebase.us/) brings it all together with audit reports, test summaries, and zero-day statements, along with our white papers on[Confluent Vulnerability Management](https://confluent.safebase.us/?itemUid=ec32301f-c8d0-4226-bdc2-57e6bc3e8b6a&source=title),[Protecting Our Products in the Age of AI](https://confluent.safebase.us?product=default&itemUid=60b00580-7b10-4447-93f3-557049e6379f), and[Continuous Monitoring of Confluent](https://confluent.safebase.us?product=default&itemUid=47350cd1-1656-43f0-8d18-4c1377459b16).

Streamhouse lets AI agents act on your business as it is right now, and that shouldn’t cost you control. Agents see only what they should, data stays where you put it, and every decision can be traced back to its inputs.

*We’d rather earn your trust with evidence than ask for it on faith. Every position here maps to*[*our six Trust Principles*](https://www.confluent.io/trust-and-security/#principles)*and is backed by controls and independent audits you can review in the*[*Confluent Trust Center*](https://confluent.safebase.us/)*.*

- Tushar Mehra is a Senior Program Manager for Trust & Assurance in Confluent’s Office of the CISO, where he leads trust and security initiatives that help customers understand Confluent’s security practices and posture. His work spans research and development of multifaceted technical assets and turning complex controls into clear evidence for security and legal teams globally. Drawing on 11 years across core cybersecurity domains, Tushar helps organizations adopt Confluent with confidence.
- Saurabh Ghelani, Global Trust Officer at Confluent, leads the Office of the CISO to oversee security, regulatory compliance, and trust initiatives. His team champions Confluent’s security and privacy posture to accelerate customer adoption and support global market growth. By leading vital regulatory programs, Saurabh drives a proactive security strategy and fosters a culture of compliance to ensure delivery of secure, trusted solutions to customers worldwide.

#### Get started with Confluent Cloud

[Get started](https://www.confluent.io/get-started/)

![](data:image/svg+xml;charset=utf-8,%3Csvg height='1037' width='1975' xmlns='http://www.w3.org/2000/svg' version='1.1'%3E%3C/svg%3E)

![Managed Model Inference Brings AI into Real-Time Data Streams](https://images.ctfassets.net/8vofjvai1hpv/37NKdMuR5KkwkVA0lmTnoU/fe1285a650ed88690dadf790cd32f5a1/managed-model-inference-highlight.png?w=1975&h=1037&q=90&fm=png&bg=transparent)

### Managed Model Inference Brings AI into Real-Time Data Streams

Nov 18, 2026

Managed Model Inference for LLMs and embedding models is now Generally Available in Confluent Cloud. Forecasting, anomaly detection, and text analysis models are in Early Access.

- [Bilge Zeren Aksu](https://www.confluent.io/blog/author/bilge-zeren-aksu/)

---

![](data:image/svg+xml;charset=utf-8,%3Csvg height='1124' width='2890' xmlns='http://www.w3.org/2000/svg' version='1.1'%3E%3C/svg%3E)

![What’s New in Q4’26 Confluent Data Streaming Platform: The Most Complete, Performant, and Open Foundation for Streamhouse](https://images.ctfassets.net/8vofjvai1hpv/3cuiym1H6TGTBAjrvWizSa/840cd310e5c4e711e29d401eeffec691/2026-q4-launch-featured.png?w=2890&h=1124&q=90&fm=png&bg=transparent)

### What’s New in Q4’26 Confluent Data Streaming Platform: The Most Complete, Performant, and Open Foundation for Streamhouse

Nov 4, 2026

Six innovations lead this release, fulfilling DSP’s promise as the complete, performant, and open foundation a Streamhouse needs: Lightning Tables, Managed Model Inference, Schema Registry Updates, Multi-tenancy for Confluent Private Cloud (CPC), Confluent Gateway, and Tableflow updates.

- [Yashwanth Dasari](https://www.confluent.io/blog/author/yashwanth-dasari/)
- [Premika Srinivasan](https://www.confluent.io/blog/author/premika-srinivasan/)
- [Shruthi Panicker](https://www.confluent.io/blog/author/shruthi-panicker/)
- [Jason Lauritzen](https://www.confluent.io/blog/author/jason-lauritzen/)

---
