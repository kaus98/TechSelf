---
title: "AWS Launches Elastic Load Balancing for Envoy with Managed Patching and Nitro Isolation"
article: "aws-launches-elastic-load-balancing-for-envoy-with-managed-patching-and-nitro-is-0283c9a7.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/elb-envoy-generally-available/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:30:37+00:00"
---

# Summary: AWS Launches Elastic Load Balancing for Envoy with Managed Patching and Nitro Isolation

## Summary
AWS has launched Elastic Load Balancing for Envoy, a new load balancer type that runs open-source Envoy proxies on dedicated, Nitro-isolated EC2 instances within a customer's VPC. This managed service allows teams to bring their own Envoy configurations and extensions while AWS handles scaling, patching, and qualifying new releases across 14 regions. The service is priced at \$0.0275 per hour plus \$0.01 per LCU-hour in US East (Ohio). This offering significantly reduces operational overhead for teams already using Envoy, providing a fully managed, high-availability solution.

## Key points
- Runs open-source Envoy proxies on dedicated, Nitro-isolated EC2 instances inside a customer's VPC.
- Customers supply their Envoy configuration, extensions, and control planes, while AWS manages scaling, patching, and release qualification.
- Supports configuration via a bootstrap YAML file, and can receive configuration from an existing control plane over xDS.
- Key responsibilities are split: Customers own configuration correctness and tuning; AWS handles load measurement, scaling, and OS patching.
- Offers integration with AWS Certificate Manager, WAF, and CloudWatch for logging/metrics.
- Kubernetes users benefit from an Envoy Gateway remote infrastructure provider for a smooth migration path.
- Pricing is based on \$0.0275/hour + \$0.01/LCU-hour (US East Ohio).
- Limitations include no exposed admin interface and fixed connection draining at 60 seconds.

## Why it matters
Software engineers and data practitioners running complex microservices architectures with Envoy should care because this service removes the significant operational burden of managing Envoy upgrades and capacity planning. It allows teams to focus on application logic and configuration rather than infrastructure maintenance.
