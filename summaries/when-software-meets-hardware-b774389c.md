---
title: "When Software Meets Hardware"
article: "when-software-meets-hardware-b774389c.md"
source: "Martin Fowler"
url: "https://martinfowler.com/articles/software-meets-hardware.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:41:52+00:00"
---

# Summary: When Software Meets Hardware

## Summary
Modernizing a large IoT fleet of 800,000 battery-powered sensors revealed that while software engineering principles remain constant, the sensible defaults must change when hardware constraints are involved. The team addressed issues like intermittent connectivity and energy limitations by building an experimentation environment and treating physical constraints as software concerns. The outcome was a more robust system design achieved by integrating physical testing with virtual simulation, leading to more resilient defaults.

## Key points
- The project involved modernizing a large IoT fleet of approximately 800,000 battery-powered sensors across 3000 stores.
- Key practices adapted included treating energy and disconnection as software concerns and designing deployment alongside recovery.
- An IoT lab and "sensor farm" were built to integrate the physical world into the development lifecycle for fast feedback.
- Every device was designed to "explain itself" by incorporating firmware diagnostics, health checks, and APIs.
- Virtual device emulators and virtual stores were created to simulate large-scale network behavior and infrastructure limits.
- Design shifted from assuming constant connection to actively designing for intermittent connectivity, acknowledging that connection attempts are heavy operations.
- Energy consumption was elevated to a software design concern, requiring power measurement and profiling during development.

## Why it matters
Software engineers and data practitioners working with embedded systems or large-scale IoT deployments should care because these principles guide how to move beyond standard cloud/application assumptions to build resilient, observable, and energy-efficient systems.
