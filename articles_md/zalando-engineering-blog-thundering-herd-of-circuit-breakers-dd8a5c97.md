---
title: "Zalando Engineering Blog - Thundering herd of circuit breakers"
source: "Zalando Engineering"
source_id: "zalando-engineering"
category: "company"
url: "https://engineering.zalando.com/posts/2026/10/thundering-herd-of-circuit-breakers.html"
author: "Valeria Ponyaeva"
published: "2026-10-08"
fetched_at: "2026-12-14T14:18:02+00:00"
tags: []
---

# Zalando Engineering Blog - Thundering herd of circuit breakers

_Original: https://engineering.zalando.com/posts/2026/10/thundering-herd-of-circuit-breakers.html_

## The Case Opens¶

Our service has several clients. One of them has the shape of a pipeline operating on a schedule that produces very high load in the mornings and almost none otherwise. Another one produces a more organic traffic pattern, driven by customer traffic. Our service has a known problem of struggling to cope with the combined morning traffic. While this is not ideal, it is also not a big problem as the clients are robust enough to deal with it.

Let's focus on the client serving organic customer traffic (from now on *the client*) that's calling our service (from now on *the service*). During the morning period, it deals with some timeouts, potentially opening and closing a circuit breaker, and recovers without major issues.

![Service latency and request rate on a normal morning](https://img01.ztat.net/engineering-blog/posts/2026/10/images/01-normal-morning.png?imwidth=1320)

A normal morning. Latency spikes around 05:00–06:00 as the batch pipeline hits, then settles. Request rate climbs steadily through the day.

That's expected behavior. But then comes the morning of *The Anomaly*. The service recovers from the increased traffic and elevated latency, but this time it appears as if the client sporadically stops sending requests. The circuit breaker in the client stays open for hours, blocking roughly 95% of requests.

![Service latency and request rate during the anomaly: high latency, erratic traffic](https://img01.ztat.net/engineering-blog/posts/2026/10/images/02-anomaly-morning.png?imwidth=1320)

The anomaly morning. Latency stays elevated all day; request rate is erratic and drops to near-zero for long stretches (the circuit breaker holding traffic back).

The request rate is quite low (~5 RPS / pod). The dashboards available to us do not reveal the recovery cycle, and low traffic makes aggregate percentiles difficult to interpret.

Some requests seem to be fast, but others are evidently slow enough to keep the circuit breaker open, despite the service handling barely any traffic. That makes no sense. At low request rates the service should have plenty of headroom. There is no visible reason the requests shouldn't be fast.

We force-close the circuit breaker, making the traffic flood back in. Pods rapidly scale out to handle the load, there is a brief error spike during that scale-out, and then everything stabilizes.

Fast forward a few weeks and the same thing happens again. This time, before force-closing the circuit breaker, we pre-scale the service first to avoid the error spike. When we go to close the circuit breaker, we notice something unexpected: it is already closed.

Two approaches, both working, but for reasons that aren't obvious. The service looks healthy in both cases with no errors and no restarts. Why can't the circuit breaker close on its own in the first place? And why does scaling the service out help it close?

## Following the Evidence¶

The natural starting point is the service itself. Maybe there is something wrong that standard metrics aren't capturing: a slow query, a connection pool issue, something that makes the service behave differently under low traffic. We dig through dashboards without finding a convincing answer.

![p50, p99 and pmax latency comparison between client and service: client latency much higher than service latency](https://img01.ztat.net/engineering-blog/posts/2026/10/images/03-diverging-latency.png?imwidth=1320)

Client vs. service latency at p50, p99, and pmax with a large gap between them.

What the dashboards can't show is *how* individual requests are handled at scale. Aggregate percentiles and request-rate graphs smooth over the details of what is happening. Standard trace tooling gives you one trace at a time, in a waterfall view. Useful for debugging individual requests, but not the right format for understanding what's happening across hundreds of concurrent requests over a 10-minute window. AI agents are usually limited to the same tooling, either looking at individual traces or coarse metrics, so they only accelerate the hopeless grasping at straws and burn tokens as a bonus!

The data is right there, but at the same time it feels so far away. We need to look at more traces in detail, simultaneously, in a way that lets us see the circuit breaker behavior. The tooling is just not there for this case though, so at this point we give up and blame cold caches or Kubernetes or the phase of the moon. Just kidding! We export raw OpenTelemetry trace data as CSV and build a purpose-made trace visualizer.

## A New Magnifying Glass¶

The trace visualizer is a bespoke vibe-coded single-page HTML webapp that loads Dash0 CSV exports and uses [uPlot](https://github.com/leeoniya/uPlot) to visualize a large number of traces all at once.

We present spans in an XY plot with time on the X axis and sequential traces on the Y axis, ordered by the first client span. Since both axes represent time in their own way, the spans always flow from the top left to the bottom right. Due to the nature of the plot, the steeper the slope, the more traces (requests) there are in a specific time period. Client spans that time out are marked in red, while the opacity of each span represents its duration.

We load traces from the 10-minute window around the circuit breaker finally closing for good, and the failure mode appears immediately: the circuit breaker failing to close properly.

![Full trace timeline view from 11:14 to 11:20 CEST](https://img01.ztat.net/engineering-blog/posts/2026/10/images/04-full-overview.png?imwidth=1320#center)

Full view of the 10-minute window with three failed circuit breaker close attempts and a final successful one.

Zooming into one of the failed attempts shows the full cycle: sparse probes, then the avalanche of timed-out requests when the circuit breaker closes.

![One failed circuit breaker close attempt: sparse probes then timeout avalanche](https://img01.ztat.net/engineering-blog/posts/2026/10/images/05-failed-attempt.png?imwidth=1320#center)

One failed circuit breaker close attempt with sparse probe requests at the top left.

Zooming into one of the bursts shows what the half-open probing phase of the circuit breaker looks like from the inside.

![Half-open probe phase zoomed: sparse, fast, successful requests](https://img01.ztat.net/engineering-blog/posts/2026/10/images/06-half-open-probes.png?imwidth=1320#center)

One half-open probe phase. A handful of fast requests (faint blue meaning low latency).

The probes meet the circuit breaker's success criteria.

![Tooltip showing client span at 15ms](https://img01.ztat.net/engineering-blog/posts/2026/10/images/07-tooltip-client.png?imwidth=1320#center)![Tooltip showing reverse-proxy span at 10ms](https://img01.ztat.net/engineering-blog/posts/2026/10/images/08-tooltip-reverse-proxy.png?imwidth=1320#center)![Tooltip showing service span at 2ms](https://img01.ztat.net/engineering-blog/posts/2026/10/images/09-tooltip-service.png?imwidth=1320#center)

Individual span latencies during the half-open probe phase: 15 ms at the client, 10 ms at the reverse-proxy, 2 ms on the service. All healthy.

Then the circuit breaker closes, triggering a stark increase in requests.

![Tipping point: circuit breaker closes, avalanche begins](https://img01.ztat.net/engineering-blog/posts/2026/10/images/10-tipping-point.png?imwidth=1320#center)

The last probes are still fast, then the first avalanche requests arrive and latencies start climbing as they queue.

All the traffic withheld while the circuit breaker was open arrives at once. The service goes from receiving a handful of probes to being trampled by the thundering herd of heavy traffic released by the closed circuit breaker. Zooming in on the first seconds of the avalanche, we can observe the queuing behavior trace by trace.

![Zoomed avalanche onset showing per-trace delays building up](https://img01.ztat.net/engineering-blog/posts/2026/10/images/11-avalanche-queue-building.png?imwidth=1320#center)

Service processing latency remains 3 ms, but the requests queue for over 100ms before they can be processed.

With barely 5 requests per second coming in, the Horizontal Pod Autoscaler (HPA) has scaled the service to a minimum of only three pods. As each pod now tries to cope with 10x the traffic, the incoming requests start queuing much faster than the pods can process them.

![Full avalanche: timeout storm with dense red diagonal](https://img01.ztat.net/engineering-blog/posts/2026/10/images/12-timeout-storm.png?imwidth=1320#center)

The full avalanche shows almost all client spans timing out (marked in red). Each pod is visible as an individual green line of queued requests. The circuit breaker re-opens.

Nearly all requests time out. The circuit breaker opens back up. The entire sequence of probes succeeding, the circuit breaker closing, avalanche, and re-opening is visible as a single dense burst in the trace view. It lasts about three seconds. If you average the CPU over the course of a minute, this might register as just a small blip. The CPU-based autoscaler does not detect sustained overload, so the service stays at three pods and the cycle repeats.

Zooming back out to the full view, we now focus on what happens once the service is manually scaled out (see the right side of the trace view).

![Full view annotated: successful circuit breaker close after scale-out](https://img01.ztat.net/engineering-blog/posts/2026/10/images/13-full-overview-annotated.png?imwidth=1320#center)

Full view again with a dashed line at the last successful close attempt.

![Zoomed into the successful close: sparse probes then absorbed avalanche](https://img01.ztat.net/engineering-blog/posts/2026/10/images/14-successful-close.png?imwidth=1320#center)

The successful circuit breaker close after scale-out. The service has enough pods to handle the sudden increase in load.

The same probing phase appears, the circuit breaker closes, and we observe the avalanche. But with many more pods waiting, the service is able to absorb the load. Some initial timeouts remain (red) and latency is slightly higher (darker blue) as cold caches warm, but it quickly transitions to a stable state as the system settles (light blue).

![Final steady state: clean blue diagonal, system stable](https://img01.ztat.net/engineering-blog/posts/2026/10/images/15-steady-state.png?imwidth=1320#center)

Transition into a steady state of almost no timeouts (red) and low latency (light blue).

## How the Trap Was Set¶

The interaction between the circuit breaker and the service is now obvious.

The circuit breaker enters the half-open state and only allows a trickle of probe traffic. Because the open circuit breaker has reduced traffic, the HPA has scaled the service down to its minimum replica count. The probes arrive on a cold, under-provisioned service but there are so few of them that the service handles them fine with fast responses. The circuit breaker's success threshold is met and it closes.

But the service the circuit breaker measures is not the same as the service under a full load. The moment the circuit breaker closes, the client starts sending its full request load to the service. The service, still at its minimum replica count, can't absorb the burst. Queues fill up, latencies spike, requests time out, the circuit breaker opens back up, and we fall into the trap again.

This also explains why both mitigations work:

- **Force-closing the circuit breaker** restores real traffic volume. The HPA sees sustained load and scales the service out. Once enough pods are running and warm, the service handles its actual load and the circuit breaker stays closed.
- **Pre-scaling before the natural close** means the service is already sized for full traffic when the circuit breaker closes on its next probe cycle. The avalanche arrives, but there's capacity to absorb it, so the circuit breaker doesn't re-open.

## Closing the Case¶

The failure we observe looks like a variant of what Google's SRE book calls the [low-traffic services problem](https://sre.google/workbook/alerting-on-slos/#low-traffic-services-and-error-budget-alerting): at low request volumes, individual request variance dominates and metrics stop being representative of the system under high load.

The investigation surfaces a few lessons:

1. Circuit breaker probes can't detect auto-scaling capacity. The circuit breaker validates the service as it is while probing, not as it will be when the circuit breaker closes and full traffic arrives.
2. HPA can't react to three-second bursts. Averaging CPU usage over a window of minutes does not capture short load bursts that only last seconds at a time.
3. The service processes requests after they've been cancelled. When the client times out and drops a request, the service keeps working on it, making queue growth worse during the avalanche.
4. Bespoke visualizers lead to useful insights. Looking at aggregated metrics or individual traces isn't always helpful. Agents that use the same tools as humans can only reduce toil, but using them for guided bespoke tool development is a force multiplier. In OTel, we often have lots of data, but we're still figuring out the best ways to understand it and high-fidelity data visualization remains one of the best ways to find insights. You can try out the trace visualizer example we built for this investigation and play around with it yourself.

There are a few places in the system design that can help break this cycle. Autoscaling on queue depth or concurrency rather than CPU would react to the burst in seconds rather than minutes. Longer or heavier half-open probe windows give the service a chance to warm up before the circuit breaker decides it is ready, and pre-scaling before the circuit breaker closes and normal traffic resumes achieves the same thing more deliberately. Backpressure or load-shedding at the service boundary keeps queues from running away when a sudden burst arrives. Propagating cancellations so the service stops working on a request the client has already timed out reduces the amount of wasted work that makes the avalanche worse.

## Conclusion¶

A circuit breaker is a valuable safety mechanism as it prevents a struggling downstream service from being overwhelmed while it recovers. But it is not a self-contained solution. It makes assumptions about the environment it operates in: that probe traffic is representative of full traffic, that the protected service stays ready to receive load, that recovery is gradual rather than instantaneous. When those assumptions don't hold, the circuit breaker can become the problem rather than the solution. Knowing where those assumptions break is as important as knowing how to configure the circuit breaker itself.

---

*We're hiring! Do you like working in an ever evolving organization such as Zalando? Consider joining our teams as a [Backend Engineer](https://jobs.zalando.com/en/jobs?category=Software+Engineering+-+Backend&utm_source=eng_blog&utm_content=thundering-herd-of-circuit-breakers)!*

---

## **Related posts**

How to set a reasonable timeout for your microservices to achieve maximum performance and resilience. [Read more...](https://engineering.zalando.com/posts/2023/07/all-you-need-to-know-about-timeouts.html)

Anton Ilinchik

Senior Software Engineer

Vishal Varshney

Engineering Manager

Jul 26

2023

How we built an in-process client-side load balancer for a million requests per second of internal fan-out traffic,... [Read more...](https://engineering.zalando.com/posts/2026/06/client-side-load-balancing.html)

Conor Gallagher

Senior Principal Engineer

Jun 23

2026

Automate telemetry query migration from Lightstep UQL to PromQL with this open-source Go SDK and Web UI. [Read more...](https://engineering.zalando.com/posts/2026/06/introducing-lightstep-uql-to-promql-translator.html)

Maksim Pershin

Software Engineer

Jun 08

2026
