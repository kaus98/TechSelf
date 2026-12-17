---
title: "Secure Workload Identity with SPIRE and OIDC: A Guide for Kubernetes and Istio Users - Indeed Engineering Blog"
article: "secure-workload-identity-with-spire-and-oidc-a-guide-for-kubernetes-and-istio-us-fc0ff05d.md"
source: "Indeed Engineering"
url: "https://engineering.indeedblog.com/blog/2024/07/workload-identity-with-spire-oidc-for-k8s-istio/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:11:59+00:00"
---

# Summary: Secure Workload Identity with SPIRE and OIDC: A Guide for Kubernetes and Istio Users - Indeed Engineering Blog

## Summary
This article details Indeed's implementation of a workload identity platform using SPIRE, leveraging open standards like SPIFFE, OAuth 2.0, and OIDC to secure workloads across heterogeneous environments. The company identified significant risks from compromised credentials, noting that half of their AWS IAM keys access restricted data and they have roughly eight times as many stored secrets as unique keys. The solution involves provisioning temporary, verifiable, attestable, unique, and cryptographically secure workload credentials, which are used for mTLS in Istio and federated access with Confluent and AWS.

## Key points
- The platform is built on SPIRE, embracing SPIFFE, OAuth 2.0, and OIDC to manage identities via x509 PKI Certificates or JSON Web Tokens (JWTs).
- Indeed uses a single trust domain in a nested SPIRE topology, with multiple redundant SPIRE Servers per Kubernetes cluster and a root CA in a dedicated infrastructure cluster.
- Istio imposes specific requirements on the SPIFFE ID format, favoring `spiffe://<trust.domain>/ns/<namespace>/sa/<service-account>`.
- A key Istio opinion requires SPIRE Agent APIs to be available on the `*/var/run/secrets/workload-spiffe-uds/socket*` Unix domain socket.
- Recommended Kubernetes tuning includes setting high `priorityClassName` for SPIRE components to prevent eviction and setting explicit `ephemeral-storage` requests/limits for the Agent.
- Vertical Pod Autoscaling (VPA) is recommended for all SPIRE components, with `updateMode: Initial` chosen for SPIRE Agents to minimize disruption.
- For Agent DaemonSets, a `RollingUpdate` strategy with `maxUnavailable: 5` is suggested to ensure broad coverage during rollouts.

## Why it matters
Engineers, architects, and leaders using Kubernetes and Istio should care because this guide provides concrete, production-tested design choices and implementation details to accelerate the adoption and hardening of Zero Trust workload identity.
