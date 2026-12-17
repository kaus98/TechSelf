---
title: "Improving infrastructure efficiency for growing demand in the age of AI"
article: "improving-infrastructure-efficiency-for-growing-demand-in-the-age-of-ai-d8b7352e.md"
source: "Dropbox Tech Blog"
url: "https://dropbox.tech/infrastructure/improving-infrastructure-efficiency-for-growing-demand-in-the-age-of-ai"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:35:32+00:00"
---

# Summary: Improving infrastructure efficiency for growing demand in the age of AI

## Summary
As AI demand drives infrastructure growth, the focus is shifting from merely building more to maximizing efficiency and resource utilization within existing systems. Dropbox employs a system-level approach across capacity planning, fleet optimization, and hardware management to handle these tradeoffs. Through initiatives like Deep Sleep, workload balancing, and increasing storage density, Dropbox has improved infrastructure efficiency, resulting in a reduction of watts per petabyte by over 50% since 2020.

## Key points
- Dropbox utilizes a hybrid infrastructure model combining the core storage system with colocated data centers.
- Efficiency is achieved through a system-level approach, considering tradeoffs between storage density, compute power, energy, and cooling.
- **Deep Sleep** reduces power consumption by spinning down idle hardware (drives or entire servers) automatically.
- Workload balancing continuously monitors and shifts tasks across the fleet to utilize available headroom where needed.
- Increasing storage density (e.g., via shingled magnetic recording) reduces the hardware footprint required for the same storage capacity.
- Since 2020, watts per petabyte across Dropbox's storage infrastructure has improved by more than 50%.
- Hardware lifecycle decisions are informed by monitoring performance metrics like annual failure rate, prioritizing reliability over fixed replacement schedules.

## Why it matters
Software engineers and data practitioners should care because this holistic, system-level optimization strategy provides blueprints for designing resilient, cost-effective, and scalable systems capable of meeting unpredictable AI-driven demand.
