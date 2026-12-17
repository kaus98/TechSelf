---
title: "Block DNS threats with Infoblox rules in Amazon Route 53 Resolver DNS Firewall"
article: "block-dns-threats-with-infoblox-rules-in-amazon-route-53-resolver-dns-firewall-f98cd692.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/block-dns-threats-with-infoblox-rules-in-amazon-route-53-resolver-dns-firewall/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:36:11+00:00"
---

# Summary: Block DNS threats with Infoblox rules in Amazon Route 53 Resolver DNS Firewall

## Summary
Infoblox Threat Defense is now available in preview within Amazon Route 53 Resolver DNS Firewall, allowing users to leverage partner-managed DNS threat intelligence directly in their rule groups. This solution integrates Infoblox's automatically updated threat data into DNS Firewall, which inspects outbound DNS queries from Amazon VPC resources. The process involves subscribing via AWS Marketplace, adding the managed rule to a rule group, testing it in alert mode, and then moving to blocking. The outcome is the interruption of malware delivery, command-and-control channels, and data exfiltration at the DNS lookup stage.

## Key points
- Infoblox Threat Defense is available in preview within Amazon Route 53 Resolver DNS Firewall.
- The solution integrates Infoblox-managed threat intelligence directly into DNS Firewall rule groups.
- Users subscribe to the service via AWS Marketplace, which handles metering and billing.
- The architecture involves VPC workloads sending queries to Route 53 Resolver, which passes them to DNS Firewall for inspection against the Infoblox rule group.
- The solution can be tested in alert mode before being switched to blocking mode.
- Key components include the VPC, Route 53 Resolver, DNS Firewall, Infoblox threat intelligence, AWS Marketplace, and CloudWatch Logs for monitoring.
- By default, the firewall configuration fails closed, meaning a failure interrupts name resolution unless `FirewallFailOpen` is enabled.

## Why it matters
Software engineers and data practitioners should care because this allows them to proactively block DNS threats without the ongoing effort of maintaining domain lists. This provides a robust, managed layer of security directly within their AWS networking infrastructure.
