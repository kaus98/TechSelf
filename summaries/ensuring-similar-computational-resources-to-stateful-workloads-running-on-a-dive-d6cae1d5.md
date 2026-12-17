---
title: "Ensuring Similar Computational Resources to Stateful Workloads Running on a Diverse Server Fleet"
article: "ensuring-similar-computational-resources-to-stateful-workloads-running-on-a-dive-d6cae1d5.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/diverse-server-fleet/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:05:09+00:00"
---

# Summary: Ensuring Similar Computational Resources to Stateful Workloads Running on a Diverse Server Fleet

## Summary
Uber's stateful orchestration platform, Odin, runs workloads across a diverse fleet of servers (on-premises and public cloud) with varying hardware (ARM and x86), leading to uneven CPU utilization and potential reliability issues. To address this, they introduced Normalized Compute Units (NCUs) to model and quantify server performance differences. This approach allows for rightsizing workloads globally, resulting in more even CPU utilization and reduced resource allocations, such as an 8% reduction in total cores allocated for Kafka workloads.

## Key points
- Odin runs workloads across a heterogeneous fleet comprising on-premises and public cloud servers, featuring both ARM and x86 hardware.
- Single-core performance can vary by up to a factor of almost 2 (or 100%), causing workload CPU usage to depend on the specific host.
- The solution formalizes performance differences into Normalized Compute Units (NCUs) using host performance factors (e.g., fastest x86 factor is 196).
- Instead of basing targets on raw cores, Odin now uses normalized units to calculate a cluster allocation target.
- The normalized target is then converted to physical cores for the specific host, leading to varied core allocations that equalize utilization.
- The rollout significantly improved Kafka utilization, reducing the span from 8 percentage points to 3 percentage points.
- Performance factors are determined during server qualification and continuously updated based on production CPU usage data.
- The system shifts the focus from allocating based on "cores" to allocating based on "compute power" or performance.

## Why it matters
Software engineers and data practitioners using large-scale, stateful workloads on heterogeneous infrastructure should care because this system ensures their workloads receive consistent compute power, leading to better resource efficiency and improved reliability regardless of which server they land on.
