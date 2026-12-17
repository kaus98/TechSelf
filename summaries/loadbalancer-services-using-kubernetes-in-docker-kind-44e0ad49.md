---
title: "LoadBalancer Services using Kubernetes in Docker (kind)"
article: "loadbalancer-services-using-kubernetes-in-docker-kind-44e0ad49.md"
source: "Groupon Product and Engineering"
url: "https://medium.com/groupon-eng/loadbalancer-services-using-kubernetes-in-docker-kind-694b4207575d?source=rss----5c13a88f9872---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:46:51+00:00"
---

# Summary: LoadBalancer Services using Kubernetes in Docker (kind)

## Summary
Kubernetes is an open-source container orchestration system for deploying, scaling, and recovering software packaged in containers (like Docker). The article details using `kind` (Kubernetes in Docker) to create local clusters, moving from single-node to multi-node setups using configuration files. By implementing an NGINX Ingress controller, the setup allows external traffic on host ports (80/443) to be routed to specific services, successfully demonstrating load balancing functionality.

## Key points
- Kubernetes is a container orchestration system for deployment, scaling, and failure recovery.
- `kind` runs Kubernetes cluster nodes inside Docker containers, enabling multi-node clusters.
- Single-node clusters can be created via `kind create cluster`, while multi-node setups require a configuration file (e.g., `kind-config.yaml`).
- A three-node cluster example was configured with one control-plane and two worker nodes.
- Services (like `foo-service` and `bar-service`) were created using YAML manifests to target specific NGINX pods.
- Initially, services were not reachable via host IP address due to networking limitations (especially on Mac/Windows).
- An NGINX Ingress controller was deployed by patching `kind` and applying a deployment YAML.
- An Ingress resource was created to route traffic based on path (`/foo` to `foo-service`, `/bar` to `bar-service`).

## Why it matters
Software engineers and data practitioners should care because this provides a simple, local, and reproducible way to test complex Kubernetes deployments, including load balancing via Ingress, before moving to production clusters like EKS or GKE.
