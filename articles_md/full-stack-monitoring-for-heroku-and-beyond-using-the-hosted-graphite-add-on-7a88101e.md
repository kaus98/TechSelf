---
title: "Full-Stack Monitoring for Heroku and Beyond Using the Hosted Graphite Add-On"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/full-stack-monitoring-using-the-hosted-graphite-add-on/"
author: "Benjamin Pitts"
published: "2026-12-10"
fetched_at: "2026-12-15T05:13:18+00:00"
tags: []
---

# Full-Stack Monitoring for Heroku and Beyond Using the Hosted Graphite Add-On

_Original: https://www.heroku.com/blog/full-stack-monitoring-using-the-hosted-graphite-add-on/_

[![Benjamin Pitts](https://secure.gravatar.com/avatar/84958d16fa6d23cebbd883a7e883103adc3927f6ddc579e332a3f21603c8a7dc?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/benjamin-pitts/)

Posted By [Benjamin Pitts](https://www.heroku.com/blog/author/benjamin-pitts/)

- Last Updated: December 10, 2026

Heroku Partner Guest Post from [**Hosted Graphite**](https://elements.heroku.com/addons/hostedgraphite)

Heroku provides developers with a quick way to get their code into production, and once an application is live, teams can build on that foundation with deeper system-wide observability.

A production application could make use of dynos, routers, Heroku Postgres, Heroku Key-Value Store, Apache Kafka on Heroku, Heroku Connect, background workers, custom application services, and infrastructure running outside Heroku. Each one produces signals that can answer a different question:

> What caused response time to increase? Is a dyno running out of memory? Are requests failing? Is Postgres becoming slower? Has a background queue started backing up? Or is a service outside Heroku contributing to the problem?

The **Hosted Graphite Heroku add-on by MetricFire turns Heroku performance data into structured metrics that can be monitored in Hosted Grafana**. Developers can also send their own application metrics, build custom dashboards, and create alerts around the signals that actually matter to their application.

As your infrastructure grows, Hosted Graphite can act as a central home for metrics from Heroku and the other systems your application depends on. It begins at **$19 a month** on the [Heroku Marketplace](https://elements.heroku.com/addons/hostedgraphite).

## Turn your Heroku performance data into metrics

Heroku produces useful performance data across the different parts of an application.

Hosted Graphite connects to your Heroku application through a log drain and converts performance data into time-series metrics that engineers can query, visualize, and alert on. The level of visibility you get depends on the services running in your Heroku environment.

### Dynos and processes

Heroku’s [log-runtime metrics](https://devcenter.heroku.com/articles/log-runtime-metrics) provide insight into resource usage across your dynos and individual process types. In addition to web processes, an application might run workers, scheduled jobs, one-off run processes, release processes, clock processes, or Advanced Scheduler tasks, each with its own resource profile.

Monitoring CPU load, memory usage, and swap by process type can help identify where resource pressure is actually occurring. A web dyno consuming more memory after a deployment might indicate an application regression, while increasing memory or load on a worker could point to a growing background workload or queue. Tracking these signals separately makes it easier to distinguish application-wide resource pressure from an issue isolated to a particular process or workload.

[![Dashboard showing three line graphs for load averages over time and four scatter plots tracking memory usage for schedulers, release, run, and workers.](https://www.heroku.com/wp-content/uploads/2026/12/HG1-WebDynos.png)](https://www.heroku.com/wp-content/uploads/2026/12/HG1-WebDynos.png)

### Heroku routers

Router metrics help connect infrastructure performance to what users are actually experiencing. Engineers can monitor signals such as request volume, HTTP status codes, and service times to identify changes in application behavior. Instead of first hearing about a problem from a customer, you can see a sudden increase in response time or `5xx` responses as it happens.

[![Dashboard showing six line and area charts for HTTP router metrics, including success counts, error counts, request counts, response times, and data transfer over a one-week period.](https://www.heroku.com/wp-content/uploads/2026/12/HG2-Router.png)](https://www.heroku.com/wp-content/uploads/2026/12/HG2-Router.png)

### Heroku Postgres, Heroku Key-Value Store, Apache Kafka on Heroku, and Heroku Connect

Applications rarely rely on dynos alone. Hosted Graphite automatically pulls metrics from other Heroku services such as **[Heroku Postgres](https://www.heroku.com/postgres/), [Heroku Key-Value Store](https://www.heroku.com/key-value-store/), [Apache Kafka on Heroku](https://www.heroku.com/kafka/), and [Heroku Connect](https://www.heroku.com/connect/)**.

That context becomes particularly useful during an incident because the component showing the symptom may not be the component causing the problem. For example, higher application latency might coincide with a database performance issue. A queue might start backing up, or an integration might stop processing data at its normal rate.

Putting those signals together makes it much easier to understand what is happening across the application.

## Add the metrics only your application knows

Heroku metrics can tell you whether the infrastructure is healthy, but **custom application metrics tell you whether your application is actually doing its job**.

Hosted Graphite lets developers send custom metrics alongside the signals automatically collected from Heroku, so teams can monitor behavior specific to their application. For example, an application might track performance and resources:

- api.latency.p50
- api.latency.p95
- api.latency.p99
- api.requests.rate
- api.errors.rate
- api.cpu.used_percent
- api.memory.used_percent
- cache.hit_rate.percent

These metrics show how quickly the application responds, how much traffic it handles, and whether requests succeed. The same application might also track DB and background processing:

- database.connections.active
- database.connections.waiting
- database.query_latency.p95
- jobs.processing.rate
- jobs.failures.rate
- jobs.queue.depth

These can expose problems that aren’t obvious from request latency alone, such as database contention or a growing backlog of asynchronous work. The real value comes from viewing those application metrics alongside related Heroku metrics. A Grafana dashboard could compare:

[![Dashboard showing application and Heroku performance metrics, including API latency, error rates, CPU usage, and traffic trends displayed in line and bar charts.](https://www.heroku.com/wp-content/uploads/2026/12/HG3-Application.png)](https://www.heroku.com/wp-content/uploads/2026/12/HG3-Application.png)

That gives engineers two perspectives on the same system because if API latency rises while Heroku Router service time rises with it, you immediately have more context than either metric provides on its own. If application errors increase while Router `5xx` responses climb, that’s another useful correlation. And if database queries slow down while Postgres waiting connections increase, you already have a useful place to start your investigation.

So instead of treating application and platform monitoring as separate concerns, Hosted Graphite lets you put those signals side by side and follow the relationships between them.

### Bring the rest of your infrastructure metrics into the picture

A Heroku application doesn’t necessarily live entirely inside Heroku. It might communicate with services running in AWS, Azure, GCP, DigitalOcean, or another cloud provider. Your team might operate external servers, Kubernetes clusters, VM’s, APIs, network infrastructure, or internal services alongside it. And those systems produce metrics too!

Hosted Graphite can act as a central monitoring platform for those signals rather than forcing teams to treat Heroku and the rest of their infrastructure as separate environments.

### Managed Grafana without a one-size-fits-all setup

Every Hosted Graphite Heroku account includes **Hosted Grafana**. MetricFire manages the Grafana infrastructure and underlying monitoring stack, while teams retain the flexibility to build dashboards around the way their systems actually work. Preconfigured dashboards are available for supported Heroku services such as Dynos, Postgres, Key-Value Store, and Kafka, providing a useful starting point as metrics begin arriving.  
 From there, teams can customize dashboards around individual services, applications, infrastructure layers, or workflows, and combine Heroku metrics with custom application and external infrastructure metrics.

## Alert at a service-level, not on each individual spike

Seeing related metrics side by side also changes the way teams can approach alerting. One metric crossing a threshold doesn’t necessarily mean there is a production incident. High latency could be temporary, increased memory usage might be expected, and a short rise in errors might settle down on its own.

[Composite Alerting](https://docs.hostedgraphite.com/alerting-guide/alerting-overview#composite-alerts) in Hosted Graphite allows engineers to combine multiple conditions using **AND/OR** logic. For example, a composite alert could monitor:

- API p95 latency > 300 ms
- Database waiting connections > 3
- Cache hit rate < 90%
- Background job queue depth > 100

These conditions can then be combined into an expression such as:

(High API latency **AND** database pressure) **OR** (low cache hit rate **AND** job backlog)

This approach requires multiple related signals to indicate a problem before triggering a notification, reducing noise from isolated metric spikes while providing additional context when an alert fires. Hosted Graphite is compatible with notification channels such as Email, Slack, PagerDuty, MSTeams, custom webhooks, and more!

## Conclusion

One of Heroku’s biggest advantages is that developers can build and deploy applications without operating every piece of underlying infrastructure themselves. Your monitoring can follow the same philosophy.

The [**Hosted Graphite Heroku add-on starts at only $19 per month**](https://elements.heroku.com/addons/hostedgraphite), providing a straightforward entry point for Heroku metrics, Grafana dashboards, and alerting. As your monitoring requirements grow, you can add:

- Custom application metrics
- Composite alerts
- External cloud and infrastructure metrics
- Metrics from servers and containers
- Unlimited Grafana dashboards

Start with the metrics your Heroku application is already producing, then bring in additional application and infrastructure signals as your monitoring needs grow. When serious about your application, you need to be serious about your monitoring too. [**Add Hosted Graphite from the Heroku Elements Marketplace**](https://elements.heroku.com/addons/hostedgraphite) and start your monitoring journey with a single click.

- Originally Published:  December 10, 2026
- [Add-ons](https://www.heroku.com/blog/tag/add-ons/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/84958d16fa6d23cebbd883a7e883103adc3927f6ddc579e332a3f21603c8a7dc?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/benjamin-pitts/)

[Benjamin Pitts](https://www.heroku.com/blog/author/benjamin-pitts/)

Sales Engineer at MetricFire

Guest Author

Browse the archives for [Ecosystem](https://www.heroku.com/blog/category/ecosystem/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [Ecosystem](https://www.heroku.com/blog/category/ecosystem/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
