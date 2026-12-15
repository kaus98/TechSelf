---
title: "From M-21-31 to M-26-14: What US government agencies need to know now"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/m-26-14-memorandum"
author: ["Chris Townsend"]
published: "2026-06-11"
fetched_at: "2026-12-15T06:10:01+00:00"
tags: []
---

# From M-21-31 to M-26-14: What US government agencies need to know now

_Original: https://www.elastic.co/blog/m-26-14-memorandum_

By

[Chris Townsend](https://www.elastic.co/blog/author/chris-townsend)

June 11, 2026

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltc823e893b74b74ef/6a2ac57cda7c0d54a2e20233/M-26-14_blog_(1).png)

###### Executive summary

M-26-14 sets a new compliance baseline for cybersecurity logging across US federal agencies, shifting to a risk-based, outcome-driven approach. Agencies that already operate with unified, flexible, and AI-powered platforms like Elastic are better positioned to meet the memo's requirements. With CISA guidance still forthcoming, now is the time for agency leaders to assess current capabilities, identify gaps, and build a prioritized action plan.

On Friday May 22, 2026, the Office of Management and Budget (OMB) released [OMB Memorandum M-26-14](https://www.whitehouse.gov/wp-content/uploads/2026/05/M-26-14-Ensuring-Effective-and-Efficient-Agency-Logging-and-Network-Visibility-to-Defend-Against-Evolving-Cyber-Threats.pdf). This is not a routine policy refresh; it rescinds its predecessor M-21-31 entirely and reorients how federal agencies think about cybersecurity logging. M-26-14 moves the federal government from a compliance-driven tiering model toward an outcome-focused framework built for today’s fast-paced, AI threat environment. If your agency hasn't started assessing the implications, the clock is already running.

Logging isn't a back-office technical compliance function for the public sector; it's the foundation for mission resilience. Complete, searchable, well-retained logs are what enable your team to answer the questions that matter most in an active security incident: What happened? What's happening right now? What do we do next? When sensitive government data is on the line, slow or incomplete answers to those questions carry mission consequences.

The threat landscape has also changed faster than existing policy could track. AI-enabled attacks, cloud-native infrastructure, and increasingly complex IT environments have outpaced the model M-21-31 established five years ago. M-26-14 is a direct response to that gap and to feedback from agencies that found M-21-31's structure difficult to implement without incurring unsustainable costs and tool sprawl.

The memo also establishes an accelerated timeline. Within 90 days of publication, [CISA must release a logging reference architecture (LRA)](https://www.elastic.co/blog/cisa-logging-omb-m-26-14). Once the LRA is published, agencies have 90 days to develop their own initial logging plans.

## M-21-31 vs. M-26-14: What changed?

M-21-31 gave agencies a useful foundation. The tiering model established a common language around log management and storage, and the push toward centralized retention and security information and event management (SIEM) adoption moved many organizations meaningfully forward.

But agencies also ran into real problems: high storage costs for growing log volumes, siloed tools that made cross-system analysis difficult, inconsistent log formats that created friction during investigations, and legacy systems that didn't fit neatly into the tiering model.

M-26-14 addresses those issues directly:

**Retention requirements have been reduced and reframed.** Logs must now be "actively searchable" for at least six months and retrievable for at least one year, down from M-21-31's 30-month total (12 active and 18 cold). The emphasis on *searchability* is significant; it's not enough to have logs in storage. They need to be readily findable and accessible when an investigation demands it.

**Decentralized storage is now permitted.** Agencies can now utilize federated models to connect decentralized data, instead of forcibly moving data into a central repository. This reflects how agencies actually operate across cloud services, on-premises systems, regional environments, and mission-specific networks. Though logs are required to remain accessible to the top-level SOC, they do not need to all live in one place.

**Log sharing with federal partners is required when authorized.** Agencies must make logs available to CISA and the FBI upon authorized request. This reflects the reality that sophisticated threats don't respect agency boundaries, and that coordinated federal response depends on interoperability and shared situational awareness.

**The maturity model has been rebuilt from the ground up.**M-21-31's EL0–EL3 tiering is replaced by a new five-level model (“Ineffective” through “Optimal”), measured across five elements: inventory visibility, collection coverage, collection operations, data retention, and log management. This is a more operationally grounded framework that lets agencies assess and report progress at a component level as well as across the enterprise as a whole.

**Compliance timelines are tighter and tied to the LRA.** Under M-21-31, agencies had one year to reach EL1, 18 months for EL2, and two years for EL3, with timing measured from the memo's issuance date. M-26-14 resets that clock to the LRA publication date and compresses the window significantly: Level 1 within 120 days, Level 2 within 180 days, Level 3 within 320 days. Agencies also have 90 days from LRA publication to submit a formal Agency Logging Plan to both OMB and CISA.

**IoT and operational technology are explicitly in scope.** M-26-14 extends and unifies Continuous Event Monitoring (CEM) and Threat Hunting, Investigation, Response, and Forensics (THIRF) requirements to also include IoT devices and OT systems, including those without native logging capability. The LRA will include specific guidance for this. M-21-31 addressed mobile device management and some OT considerations but not with this level of explicit mandate.

**Zero Trust alignment is now structural.** The LRA must explicitly align with CISA's Zero Trust Maturity Model, specifically the Visibility and Analytics cross-cutting capability. M-21-31 mentioned Zero Trust principles only in the context of encrypted data handling. M-26-14 makes Zero Trust alignment a design requirement for the reference architecture itself.

**The compliance cycle doesn't end at rollout.** The LRA will be re-evaluated at least annually. Each update triggers new obligations: agencies have 30 days to update their logging plans and must reachieve maturity levels within 60 to 120 days. This turns M-26-14 compliance into an ongoing operational discipline rather than a one-time certification effort — one that enforces continuous monitoring and evaluation.

**Requirements shift from prescriptive to outcome-based.**M-21-31's Appendix C catalogued dozens of specific log types, formats, criticality levels, and retention periods for individual systems, platforms, and cloud environments. M-26-14 replaces that with 11 outcome-oriented activities agencies must be able to support. In other words, the *what*of M-26-14 is simpler; the *how* is defined by the LRA and implemented by each agency's logging plan.

## M-26-14’s operational priorities: CEM and THIRF

M-26-14 organizes federal logging around two priorities: CEM and THIRF. CEM and THIRF are worth understanding as operational disciplines, not just policy categories.

- **Continuous Event Monitoring (CEM)** encompasses ongoing collection, normalization, indexing, analysis, and review of security event data across your agency's systems. In practice, it's about maintaining consistent visibility. Security teams need to see what's happening across complex environments as conditions change and identify unusual activity early enough to contain it. CEM is a 24/7 discipline, not a periodic audit.
- **Threat Hunting, Investigation, Response, and Forensics (THIRF)** covers the proactive and reactive work your team does when something looks wrong or has gone wrong. Proactive hunting means searching for indicators of compromise before they surface as confirmed incidents. Investigation means reconstructing what happened across systems and sources. Response means acting with context. Forensics means preserving a defensible record that can support oversight, legal review, and cross-agency coordination after the fact.

These two priorities are interdependent: CEM ensures the visibility that makes early detection possible. THIRF depends on that visibility being complete, searchable, and retained long enough to be useful. Neither works well without the other, and both require a unified data foundation that many agencies are still building.

## A unified logging and security platform for M-26-14

Elastic is uniquely well-positioned to help agencies align with M-26-14’s modern approach to cybersecurity logging. Built on open standards and a distributed architecture, Elastic offers a secure, FedRAMP (Moderate and High) logging and security platform designed for the speed of AI. Though the memo doesn’t prescribe specific platforms or technology, the outcomes-based approach it highlights aligns not only to Elastic’s technical capabilities, but also to Elastic’s far-reaching partnerships across the US government, including CISA.

### Searchable data at scale

At the technical level, Elastic addresses the core tension M-26-14 creates: large volumes of log data that need to be both retained affordably and searched quickly. Elastic’s policy-based data tiering and lifecycle management capabilities let agencies keep active data in the active/”hot” storage for investigation, while automatically moving older data to lower-cost tiers without sacrificing retrievability. According to an [ESG study](https://www.elastic.co/resources/security/report/analyze-economic-benefits-elastic-security), organizations migrating from legacy security products to Elastic Security reported a 42%–56% reduction in total cost.

### Distributed data mesh architecture

Elastic’s [data mesh architecture](https://www.elastic.co/industries/public-sector/data-mesh) also aligns directly with M-26-14's decentralized storage model. Agencies can retain logs where they reside, across cloud providers, on-premises environments, and mission systems, while giving authorized SOC analysts centralized search access. This isn't a new concept; Elastic has been running a similar model for CISA's CDM Dashboard for years, spanning almost 100 federal agencies and their data. For agency leaders, this approach means less forced data migration and more flexibility to adapt as policy and technology evolve.

### Unified, AI-powered CEM and THIRF

For CEM and THIRF specifically, having a single search and analytics layer across monitoring, detection, investigation, and forensic review reduces operational friction that costs time during high-pressure incidents. Elastic operationalizes AI, not just as a bolted-on feature, but also integrated across the full SOC lifecycle as composable capabilities that work together. Out-of-the-box AI skills cover triage, hunting, detection, entity analytics, and investigation, and they can invoke each other or hand off to external AI agents as workflows require.

Detection engineering is faster, too: Analysts can describe a threat in plain language and get back a rule with query logic, severity rating, and MITRE ATT&CK mapping already populated ready to review, adjust, and deploy. Rather than handing analysts a flood of individual alerts, Elastic consolidates noisy signals into clear, prioritized attack narratives. And when it's time to act, response combines scripted automation and workflows (including “human-in-the-loop”) with AI reasoning so that teams can move quickly without sacrificing accountability.

### Open standards

OpenTelemetry (OTel) support also matters for government environments, which rarely have the luxury of uniform infrastructure. Native OTel integration means agencies can collect logs, metrics, and traces from diverse sources, including legacy systems, IoT devices, and operational technology without creating another proprietary dependency that complicates future architecture decisions. This standardization also facilitates interoperability and secure data sharing, especially when agencies need to share their logs with CISA or their top-level SOC.

### Integration with CISA’s SIEM as a Service

Elastic Security powers [CISA's own SIEM-as-a-Service offering](https://www.elastic.co/blog/siem-as-a-service), which enables federal executive branch agencies (FCEBs) to benefit from Elastic’s AI-powered logging and security solutions in the cloud at *no cost* to each agency. Elastic brings agentic AI directly into the SOC by triaging threats, enriching alerts, leveraging retrieval augmented generation (RAG) for investigations, powering natural-language threat hunting, and automating integrations and workflows.

## What agencies should be doing now

Before the official LRA drops, agency leaders can ask the questions that will shape whatever comes next:

- What logs are we actually collecting today, and where are the gaps?
- How quickly can analysts search across our most critical systems?
- How long can we retain useful history without the cost becoming unsustainable?
- Who can access what, under what authority, and can we demonstrate that during an audit?
- How easily can we share data with CISA or the FBI when authorized?
- Are we positioned to use AI to detect AI-enabled threats?

That last question isn't just theoretical. The threat actors using AI to move faster and evade detection are not going to slow down while agencies sort out architecture decisions. M-26-14's emphasis on CEM and THIRF is in part a recognition that the operational tempo of modern threats has changed what "good enough" logging looks like.

## The path to M-26-14 compliance starts now

M-26-14 gives agencies a clear direction for cybersecurity and log management. The work now is building toward it: assessing gaps, planning for the LRA, developing logging governance, and making architecture decisions that will hold up under the next generation of threats.

A data platform alone can’t do it all; it also takes governance, trained analysts, disciplined processes, and clear authorities as prerequisites. But a modern, unified logging foundation makes all of those investments more effective and efficient.

Agencies that treat M-26-14 as a compliance checkbox will find themselves behind when the real operational demands arrive. Those that treat it as an *opportunity* to build something genuinely durable will be better positioned for the threat environment ahead.

[Reach out to our team today](https://www.elastic.co/contact/public-sector) to see how Elastic can help you best align with M-26-14 to strengthen your security posture and address today's modern threats.

*The release and timing of any features or functionality described in this post remain at Elastic's sole discretion. Any features or functionality not currently available may not be delivered on time or at all.*

*In this blog post, we may have used or referred to third party generative AI tools, which are owned and operated by their respective owners. Elastic does not have any control over the third party tools and we have no responsibility or liability for their content, operation or use, nor for any loss or damage that may arise from your use of such tools. Please exercise caution when using AI tools with personal, sensitive or confidential information. Any data you submit may be used for AI training or other purposes. There is no guarantee that information you provide will be kept secure or confidential. You should familiarize yourself with the privacy practices and terms of use of any generative AI tools prior to use.*

*Elastic, Elasticsearch, and associated marks are trademarks, logos or registered trademarks of elasticsearch B.V. in the United States and other countries. All other company and product names are trademarks, logos or registered trademarks of their respective owners.*
