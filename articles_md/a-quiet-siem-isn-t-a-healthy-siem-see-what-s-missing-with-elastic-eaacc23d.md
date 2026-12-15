---
title: "A quiet SIEM isn't a healthy SIEM: See what’s missing with Elastic"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/observability-for-SIEM"
author: ["Sean Placchetti"]
published: "2026-12-14"
fetched_at: "2026-12-15T06:03:56+00:00"
tags: []
---

# A quiet SIEM isn't a healthy SIEM: See what’s missing with Elastic

_Original: https://www.elastic.co/blog/observability-for-SIEM_

By

[Sean Placchetti](https://www.elastic.co/blog/author/sean-placchetti)

December 14, 2026

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltd99abf6ba0103ba5/6b1c22be047e2e923737e187/Elastic---504511---Illustration-blog-image_V1.png)

When telemetry stops flowing to your security information and event management (SIEM), how long does it take before you know? A security operations center (SOC) lead once gave me an answer I haven't forgotten: "We found out the pipe was down a week later." No alert fired. The dashboards looked calm the whole time. That's how a security pipeline fails. It doesn't raise alerts; it keeps them from ever firing. From the SOC floor, a broken pipe and a quiet day look *exactly* the same.

This blog is about observability for the SIEM itself. The idea is to give the SOC eyes on its own pipeline with Service Level Objectives (SLOs), error budgets, and burn-rate alerts, so you know within minutes when the SIEM is going blind. It runs on the Elastic Agents you've already deployed for [Elastic Security](https://www.elastic.co/security/), including on air-gapped networks and at sites with unreliable connections.

Everything shown here comes from a lab built for one of our public sector webinars, [*Is Your SIEM Meeting Its Mission? Measure It.*](https://events.elastic.co/isyoursiemmeetingitsmission) The lab uses Elastic Security as the SIEM and [Elastic Observability](https://www.elastic.co/observability) to measure it. Every host, user, and event in it is synthetic.

![Figure 1. Each stop between a source host and a detection rule can fail without raising an alert.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blta9b760ae45d16888/6b1ffe84f0331c99b6432c75/image1.png)Figure 1. Each stop between a source host and a detection rule can fail without raising an alert.

## Where the pipe breaks

Every security event makes the same trip from a host to a detection rule, and each stop along the way has its own way to fail:

1. **Source host:** The agent goes offline, or gets removed during a rebuild.
2. **Elastic Agent:** Outputs start failing when an API key is rotated or revoked.
3. **Transport (e.g., Fleet Server, Logstash, and Kafka):** Queues back up and consumer lag climbs.
4. **Ingest pipeline:** Parsing breaks when a vendor changes a log format.
5. **Elasticsearch:** Disks fill up and writes get rejected.
6. **Detection rules:** Rules skip runs or leave gaps when the cluster is under pressure.

None of these shows up as a security alert. Detections are only as good as the data behind them, so watching the pipeline is part of your security posture, not an IT nicety.

## You already own these requirements

If you work in the public sector, you already have requirements that assume you'll know when logging breaks. Which ones apply depends on where you sit:

| **Audience** | **What applies** |
|---|---|
| DoD | Zero Trust Target Level by the end of FY2027, including Visibility and Analytics capabilities 7.1 (log all traffic) and 7.2 (SIEM); DoDI 8530.01 CSSP alignment; RMF continuous monitoring under NIST SP 800-137; and NIST SP 800-53 AU-5 and DISA STIGs, which require alerts when audit logging fails |
| Federal civilian | OMB M-26-14 (May 2026), which rescinded M-21-31, and CISA's Logging Reference Architecture (August 2026); Both measure coverage, timeliness, and retention. |
| Defense industrial base | NIST SP 800-171 requirement 3.3.4, alert on an audit logging process failure, assessed under CMMC Level 2 |

CISA's [Logging Reference Architecture](https://www.cisa.gov/sites/default/files/2026-11/logging-reference-architecture-508c.pdf) puts it plainly: "A logging capability that lacks validation of operational functions cannot be considered reliable." Its 10 readiness measures all come back to one question: whether logging actually works and if they're meant to be measured continuously.

SLOs map to 6 of those 10: coverage, timeliness, fidelity, data quality, operational usability, and validation maturity. The other four (integrity, searchability and retrievability, forensic readiness, and cost) still come down to hashing, retrieval drills, preservation procedures, and tiering decisions. SLOs don't replace that work; they turn the operational six into something you can watch every day.

## An observability glossary for the security practitioner

If observability is new to you, there are four terms to know:

- **Service Level Indicator (SLI):** What counts as "good" for one event or one slice of time. For example, an SLI for ingestion latency could be set as for the event to be searchable within five minutes of when it happened for alerting.
- **Service Level Objective (SLO):** How often an SLI has to be good and over what window. For example, 99% of events over 30 days must meet the SLI.
- **Error budget:** How much failure you can absorb. For a 99% SLO over 30 days, your error budget is 1% of your events. If the SLO is measured in time slices instead, it's 720 hours × 1% = 7.2 hours.
- **Burn rate:** How fast you're spending the budget right now. A burn rate of *one* means the budget will run out exactly at the end of the window. Anything higher than that, means you’ll run out of your error budget sooner.

Elastic Observability can build an SLO from a custom Kibana query, a custom metric, a histogram, a timeslice metric, APM latency or availability, or Synthetics availability. Burn-rate rules check more than one window at a time — the multiwindow approach from Google's site reliability engineering practice. With a 30-day window, a typical setup looks like this:

| **Burn rate** | **Window** | **Budget spent** | **Action** |
|---|---|---|---|
| 14.4x | 1 hour | 2% | Page the SOC |
| 6x | 6 hours | 5% | Page or open a ticket |
| 1x | 3 days | 10% | Open a ticket |

For denied, disrupted, intermittent, and limited bandwidth (DDIL) sites, use longer windows, so a normal burst of delayed data doesn't page someone at 0200. Machine learning can identify missing log streams based on unsupervised modeling watching for low counts of logs.

This is where SLOs pay off with your ISSM. **The burn-rate alert is your AU-5 alert, and the monthly SLO report is your continuous monitoring evidence.**

## 11 SLOs for the SIEM

Each signal plays a different role. Metrics warn you before something fails, logs confirm it happened, traces show where it broke, and synthetics check the SIEM from the outside. The catalog uses all four.

| **SLO** | **Signal** | **Good event (SLI)** | **Example target** | **Evidence for** |
|---|---|---|---|---|
| Freshness | Logs | Event searchable within 5 minutes of creation | 99% / 30 days | AU-5(2), ZT 7.1 |
| Completeness | Logs | Every expected agent and source reports every 5 minutes | 99% of windows | AU-2, AU-12, ZT 7.1 |
| Fidelity | Logs | Events parse cleanly, with no failed or degraded documents | 99.5% / 30 days | AU-3 |
| Detection execution | Logs | Rule runs succeed on schedule, with no unfilled gaps | 99.5% / 30 days | AU-6, SI-4, ZT 7.2 |
| Fleet health | Metrics | At least 98% of active agents healthy | 99% of windows | AU-5, DISA STIGs |
| Storage headroom | Metrics | Elasticsearch disk use stays below 85% | 99.9% of windows | AU-4, AU-5(1) |
| Pipeline backpressure | Metrics | Kafka lag or Logstash queue under threshold | 99% of windows | AU-5 (early warning) |
| Agent footprint | Metrics | Agent CPU and memory stay under a ceiling | 99% of windows | System-owner assurance |
| Analyst search | Traces | Kibana searches return within 10 seconds | 99% of searches | AU-6, AU-7 |
| Mission app health | Traces | App requests succeed within the latency target | 99.5% / 30 days | Incident vs. outage |
| SIEM availability | Synthetics | Kibana, Elasticsearch, and Fleet Server reachable from every enclave | 99.9% / month | AU-5, CA-7 |

Control IDs are from NIST SP 800-53 Rev. 5, and "ZT" is a DoD Zero Trust capability. The targets are starting points; set yours from local policy.

You don't need all 11 on the first day. I'd start with freshness, completeness, fidelity, fleet health, and availability.

## Walkthrough (Part 1): The pipe breaks

The lab has two enclaves.

- The **garrison enclave** sends straight to Elasticsearch.
- The **forward enclave** goes through Kafka and Logstash over a link that behaves like a DDIL connection.

To kick things off, we stopped the agents on two garrison hosts and backed up the forward site's link.

![Figure 2. The SIEM Health Command View a few minutes into the fault. The garrison enclave's error budget is dropping, and two of its hosts are missing from coverage.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt1ca5e20ac3cf76ad/6b1ffea69aa3c1dad9c60082/image3.png)Figure 2. The SIEM Health Command View a few minutes into the fault. The garrison enclave's error budget is dropping, and two of its hosts are missing from coverage.

Completeness compares the hosts that *should* be reporting from the asset inventory with the hosts that *are*. In the lab, coverage dropped about 74 seconds after the agents stopped.

![Figure 3. The Completeness SLO for the garrison enclave with the controls it's tagged with and its result against the 99% objective.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt474571c0dcfbd3e9/6b1ffebe24b18e125f5c5af9/image2.png)Figure 3. The Completeness SLO for the garrison enclave with the controls it's tagged with and its result against the 99% objective.

No one had to notice a quiet dashboard. The burn-rate alert fired and opened a case a little over five minutes after the agents stopped. Fleet showed them offline at about seven minutes since it waits five minutes without a check-in before marking an agent offline.

![Figure 4a. Elastic Agent alerts and SLO burn-rate alerts in the same Observability alert view.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt4d12ce67f47a7f03/6b1ffecef55e0db777c070bb/image5.png)Figure 4a. Elastic Agent alerts and SLO burn-rate alerts in the same Observability alert view.

![Figure 4b. The cases the burn-rate rules opened on their own.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt945672ca81e5446e/6b1ffee38f499e26f2f77248/image4.png)Figure 4b. The cases the burn-rate rules opened on their own.

Over at the forward site, the metrics show up first. Kafka consumer lag climbs and the Pipeline backpressure SLO starts burning while DDIL freshness is still within its objective. That's the head start metrics give you before the logs confirm the problem.

![Figure 5. Kafka consumer lag for the forward site, climbing as its link backs up.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt480e6e4079a22178/6b1fff01fd9e17fce1c40f7b/image7.png)Figure 5. Kafka consumer lag for the forward site, climbing as its link backs up.

## Walkthrough (Part 2): Prove it

Detection rules can't run while the SIEM is down. Before the session, we stopped Kibana for 15 minutes to create that gap on purpose.

![Figure 6. Rule gaps from the 15-minute Kibana outage, both marked by the detection engine's gap autofill.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltec986fc0aedd08c7/6b1fff126a006e37900e9e61/image6.png)Figure 6. Rule gaps from the 15-minute Kibana outage, both marked by the detection engine's gap autofill.

The detection engine found the gaps and backfilled them on its own in about two and a half minutes after Kibana came back. The Detection execution SLO records the whole episode, so it becomes evidence instead of a log line nobody reads.

Every SLO in the lab is tagged with the controls it supports and the readiness measure it answers. Filter on control:AU-5, and you have your evidence list.

![Figure 7a. The SLO list filtered to control:AU-5 and the SLOs that back the audit-failure alerting requirement](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt592b45fceadd1894/6b1fff417e35bb5eb1834edf/image9.png)Figure 7a. The SLO list filtered to control:AU-5 and the SLOs that back the audit-failure alerting requirement

![Figure 7b. The Fidelity SLO's 30-day history with the dip from a synthetic vendor log-format change and the recovery after it](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltea216d0143e05de1/6b1fff5085a1d754f2c052f9/image8.png)Figure 7b. The Fidelity SLO's 30-day history with the dip from a synthetic vendor log-format change and the recovery after it

That Fidelity dip is one of the incidents built into the lab's synthetic history. A vendor log format change left 30% of a radar host's events failed or degraded for six hours. A dashboard would have looked fine. The SLO caught it.

![Figure 8. The ConMon Monthly Report with each SLO's result, error budget remaining, and the controls it supports](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blte6fb014ee15e59c7/6b1fff62f55e0dcfc1c070c3/image12.png)Figure 8. The ConMon Monthly Report with each SLO's result, error budget remaining, and the controls it supports

That report is what the ISSM gets each month. It's built from live SLO data, not pulled together the week before an inspection.

## Walkthrough (Part 3): Incident or outage?

Now, a security alert fires with about 30 failed logons in five minutes on a mission application host. Before anyone escalates to the CSSP, the analyst checks what the host is actually doing.

![Figure 9. Security alerts filtered to the failed-logon spike rule. Both alerts are on mission-portal-01.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt282a312a7dda5cd6/6b1fff6f242847299a2c1eaf/image10.png)Figure 9. Security alerts filtered to the failed-logon spike rule. Both alerts are on mission-portal-01.

![Figure 10. The Investigation dashboard for mission-portal-01. Failed logons are spiking, CPU is pegged, the uptime check is failing, and latency and errors are climbing.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt1e90e793060e5129/6b1fff7ef31439004e84145b/image11.png)Figure 10. The Investigation dashboard for mission-portal-01. Failed logons are spiking, CPU is pegged, the uptime check is failing, and latency and errors are climbing.

The host is pegged, the uptime check is failing, and the traces show the app slowing down and throwing errors, so users are retrying their logins. One ES|QL query answers the last question — whether the host was in an approved change window:

```
FROM logs-siemlab.mission_portal-*
| WHERE event.category == "authentication" AND event.outcome == "failure"
    AND @timestamp > NOW() - 30 minutes
| STATS failures = COUNT(*) BY host.name
| LOOKUP JOIN maintenance_windows ON host.name
| EVAL in_window = NOW() >= window.start AND NOW() <= window.end
| KEEP host.name, failures, change.id, change.description, in_window
```

![Figure 11. The query result: The failures fall inside change CHG-2026-0412, "Monthly patching."](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt40b17bfd268382d5/6b1fff9085a1d7ef27c052fd/image13.png)Figure 11. The query result: The failures fall inside change CHG-2026-0412, "Monthly patching."

It was. This is an outage during approved patching, not an intrusion, so the analyst hands it to the system owner. The owner is already looking at it in their own Kibana space fed by the same agent.

![Figure 12. The Portal Team's own Kibana space with their app's health SLO, the latency and CPU spike, and the approved change on their calendar](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt8207b900bc6e3985/6b1fff9af314396b7884145f/image14.png)Figure 12. The Portal Team's own Kibana space with their app's health SLO, the latency and CPU spike, and the approved change on their calendar

Run the same checks on a brute-force alert from a single external address, against a healthy host outside any change window, and you get the opposite answer. That one goes to the CSSP.

## Late looks like lost

At DDIL sites, data shows up late more frequently than it disappears. Tactical and afloat sites buffer and forward in bursts, and enclave hops and cross-domain transfers add minutes or hours. From the SIEM's side, a delayed site and a dead one look the same until you measure lag.

There are three things that help:

1. **Measure lag at ingest.** An ingest pipeline records how long each event took to arrive (event.ingested minus @timestamp).
2. **Count late events when they land.** The freshness SLOs rely on event.ingested as their timestamp field, so a burst of late data counts in the window where it actually arrived.
3. **Give DDIL sites their own objective.** The garrison target is 99% of events within 5 minutes. The forward site's is 95% within 60 minutes.

Detection rules have the same blind spot. A rule that runs every five minutes looks at events stamped in the last five minutes, so an event stamped 9:58 that arrives at 10:45 never lands in any of those windows. For DDIL sources, set the rule's timestamp override to event.ingested so it looks at events by when they arrived.

To see lag by data source:

```
FROM logs-*
| WHERE @timestamp > NOW() - 15 minutes AND event.ingested IS NOT NULL
| EVAL lag_s = DATE_DIFF("seconds", @timestamp, event.ingested)
| STATS p95_lag_s = PERCENTILE(lag_s, 95), events = COUNT(*) BY data_stream.dataset
| SORT p95_lag_s DESC
```

![Figure 13. Ingest lag by dataset and enclave after the forward link comes back. The forward enclave's band turns red as the late events land.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt54d8977b4d0327f9/6b1fffa3192724c08744bafe/image15.png)Figure 13. Ingest lag by dataset and enclave after the forward link comes back. The forward enclave's band turns red as the late events land.

## Beyond the catalog

The same approach works well past the audit family. The lab measures seven more:

| **SLO** | **Controls** | **What it proves** |
|---|---|---|
| Retention compliance | AU-11 | Audit records are kept, and still retrievable, for the required period |
| Inventory accuracy | CM-8, CM-8(3) | Every host sending security events is a known, inventoried asset |
| Certificate expiry headroom | SC-17, SC-12 | No probed TLS endpoint is within 30 days of expiry |
| Change control | CM-3; NIST SP 800-171 03.04.03 | Detection rules and agent policies change only by approved actors or in an approved window |
| Credential hygiene | IA-5, AC-2(3); NIST SP 800-171 03.05.12 | No unmanaged API key lacks an expiry or is older than 30 days |
| Configuration currency | CM-2, CM-6, SI-2 | Online agents run their policy's current revision and the approved version |
| Detection canary | SI-6, SI-6(3), SI-4 | A synthetic canary in each enclave is detected end to end within 15 minutes |

If you can only add one of these, make it the detection canary. Detection execution tells you that the rules ran. A canary proves a known bad event actually turns into an alert through both enclaves' ingest paths. In the lab, canaries were usually detected end to end within 20—360 seconds.

Check the baselines before adding any of these to a ConMon plan. SI-6, for example, is only in the *high* baseline in NIST SP 800-53B.

![Figure 14. The extended SLOs with their status, error budget, and NIST baselines and the controls they support](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt8bf661ec8eba4ba5/6b1fffb31b3c4e8176251344/image16.png)Figure 14. The extended SLOs with their status, error budget, and NIST baselines and the controls they support

## Runs where the mission runs

Everything in this post runs self-managed inside an accredited enclave, including classified networks, air-gapped networks, and sites with unreliable connections. [Fleet runs fully air-gapped](https://www.elastic.co/docs/reference/fleet/air-gapped) with self-hosted package and artifact registries, so integrations and agent upgrades never leave the boundary. Iron Bank hardened images and Elastic Cloud on Kubernetes cover DevSecOps platforms. Where a FedRAMP-authorized cloud fits, [Elastic Cloud Hosted holds FedRAMP High on AWS GovCloud (US)](https://www.elastic.co/blog/elastic-cloud-hosted-fedramp-high-authorization). Impact level suitability is up to your accredited environment and your authorizing official.

**One licensing note:**SLO burn-rate alerting requires a Platinum or Enterprise subscription.

## Your first 90 days

You don't need a new rollout. If Elastic Agent is already deployed for security, most of this is configuration on the cluster you already run:

1. **Days 1–30: Observe the security stack:** Turn on agent self-monitoring and Fleet's built-in alert rules, add an ingest-lag field, and stand up the freshness, completeness, fleet health, and availability SLOs. Route burn-rate alerts into the SOC's existing workflow.
2. **Days 31–60: Enrich the investigation:** Add the fidelity, storage, backpressure, and detection execution SLOs. Turn on host metrics, application traces, and synthetics, and walk analysts through the incident-or-outage pivot.
3. **Days 61–90: Extend the rollout:** Give two system owners their own dashboards and SLOs, publish a single SIEM health view for the AO, and deliver your first monthly continuous monitoring report to the ISSM.

By day 90, you have a measured answer for *“is the SIEM working?”* that you can hand to an assessor.

## Start measuring

Watch the full session, including the live demo: [*Is Your SIEM Meeting Its Mission? Measure It.*](https://events.elastic.co/isyoursiemmeetingitsmission)

If you want to do this in your own environment, ask us about a two-hour SIEM SLO workshop. Go to [elastic.co/contact/public-sector](https://www.elastic.co/contact/public-sector) and comment "SIEM SLO Workshop.” We'll baseline your pipeline, draft your first SLOs against your controls, and leave you with the dashboards and burn-rate alerts.

To go deeper in the docs:

- [Service-level objectives (SLOs)](https://www.elastic.co/docs/solutions/observability/incident-management/service-level-objectives-slos)
- [Create an SLO burn rate rule](https://www.elastic.co/docs/solutions/observability/incident-management/create-an-slo-burn-rate-rule)
- [Monitor Elastic Agents](https://www.elastic.co/docs/reference/fleet/monitor-elastic-agent)
- [Detection rule monitoring dashboard](https://www.elastic.co/docs/solutions/security/dashboards/detection-rule-monitoring-dashboard)
- [Run Elastic Agents in an air-gapped environment](https://www.elastic.co/docs/reference/fleet/air-gapped)

*All data shown is synthetic. Reference to US Government documents does not imply endorsement by the Department of Defense or any federal agency. Example SLO targets are illustrative; set yours from your own policy.*

*The release and timing of any features or functionality described in this post remain at Elastic's sole discretion. Any features or functionality not currently available may not be delivered on time or at all.*

*In this blog post, we may have used or referred to third party generative AI tools, which are owned and operated by their respective owners. Elastic does not have any control over the third party tools and we have no responsibility or liability for their content, operation or use, nor for any loss or damage that may arise from your use of such tools. Please exercise caution when using AI tools with personal, sensitive or confidential information. Any data you submit may be used for AI training or other purposes. There is no guarantee that information you provide will be kept secure or confidential. You should familiarize yourself with the privacy practices and terms of use of any generative AI tools prior to use.*

*Elastic, Elasticsearch, and associated marks are trademarks, logos or registered trademarks of elasticsearch B.V. in the United States and other countries. All other company and product names are trademarks, logos or registered trademarks of their respective owners.*
