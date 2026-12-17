---
title: "Single-tenant Titus: VM-level isolation on a multi-tenant container platform"
article: "single-tenant-titus-vm-level-isolation-on-a-multi-tenant-container-platform-f04dfee9.md"
source: "Netflix TechBlog"
url: "https://netflixtechblog.com/single-tenant-titus-vm-level-isolation-on-a-multi-tenant-container-platform-6d8b1909d163?source=rss----2615bd06b42e---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:15:22+00:00"
---

# Summary: Single-tenant Titus: VM-level isolation on a multi-tenant container platform

## Summary
Single-tenant Titus introduces a mode for Netflix's multi-tenant container platform that grants specific workloads their own dedicated Virtual Machine (VM) while retaining Titus's managed API and deployment experience. While shared-kernel isolation provides high density, it suffers from hardware-level interference, particularly in network bandwidth and cache contention, which causes tail latency spikes for demanding, stateful streaming jobs. By implementing single-tenant mode, Netflix offers the strongest isolation option without forcing application teams to take back operational burden, resulting in predictable performance for critical workloads.

## Key points
- Titus is a Kubernetes-based container hosting platform that manages both the control and data planes for millions of containers.
- Shared-kernel isolation relies on kernel mechanisms (cgroups, namespaces, seccomp, etc.) but cannot fully partition shared hardware resources like the last-level cache and memory bandwidth.
- Interference axes include CPU performance indeterminacy, network bandwidth/packet rate, storage IOPS, and long tail events (e.g., TLB-shootdown interrupts).
- The four weighed options were: improving shared-kernel isolation, microVMs (Firecracker/Kata), gVisor, and moving to raw EC2.
- Single-tenant Titus was chosen over microVMs because it avoids the operational load of managing the virtualization layer while providing dedicated VM isolation.
- Single-tenant Titus was preferred over gVisor due to performance overhead on IO-heavy paths and concerns over the open-source project's maintenance status.
- The single-tenant mode is built upon the Titus federation layer and autoscaling capabilities.

## Why it matters
Software engineers and data practitioners running latency-sensitive, stateful streaming jobs should care because this mode guarantees performance predictability by isolating them from "noisy neighbors" on the shared host. It allows them to benefit from Titus's managed experience without sacrificing the strong isolation previously only available on dedicated EC2 instances.
