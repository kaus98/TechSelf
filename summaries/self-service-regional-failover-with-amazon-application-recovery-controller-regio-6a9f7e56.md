---
title: "Self-service regional failover with Amazon Application Recovery Controller Region Switch and centralized ingress controls"
article: "self-service-regional-failover-with-amazon-application-recovery-controller-regio-6a9f7e56.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/self-service-regional-failover-with-amazon-application-recovery-controller-region-switch-and-centralized-ingress-controls/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:13:11+00:00"
---

# Summary: Self-service regional failover with Amazon Application Recovery Controller Region Switch and centralized ingress controls

## Summary
This article details how application teams in regulated enterprises can achieve self-service regional failover despite centralized ingress controls. The solution leverages Amazon Application Recovery Controller (ARC) Region Switch, combined with AWS Transit Gateway peering and Route 53 Private Hosted Zones. This pattern allows application teams to execute automated, deterministic failover plans independently, while a central parent plan can orchestrate coordinated recovery across the entire enterprise portfolio.

## Key points
- **ARC Region Switch:** A fully managed orchestrator that addresses configuration drift, slow detection/decision-making, and regional logic drift in DR.
- **Plan Evaluation:** ARC automatically evaluates plans' configuration, IAM permissions, and resource readiness multiple times per hour.
- **Automatic Triggering:** Plans can be initiated from CloudWatch alarms, reducing time to detect and decide during an incident.
- **Foundation:** The architecture relies on centrally managed AWS Transit Gateways and application-team-owned Amazon Route 53 Private Hosted Zones (PHZ).
- **Control Separation:** The infrastructure team manages the secure networking (Transit Gateway), while the application team controls the traffic routing (DNS records in the PHZ).
- **Coordination:** A central parent plan, shared via AWS Resource Access Manager (AWS RAM), enables coordinated portfolio-level failover.
- **VPC Lattice Enhancement:** VPC Lattice service network endpoints allow for fine-grained failover control, giving each service its own independent DNS name mapped to a Route 53 failover record set.

## Why it matters
Software engineers and data practitioners in regulated industries should care because this pattern removes the dependency on centralized infrastructure teams during DR events, enabling true "you build it, you run it" autonomy for application teams.
