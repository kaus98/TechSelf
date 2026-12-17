---
title: "Building Virtuous PDF: How Gusto Replaced a Deprecated Library with a Modern PDF Microservice"
article: "building-virtuous-pdf-how-gusto-replaced-a-deprecated-library-with-a-modern-pdf--8be6c460.md"
source: "Gusto Engineering"
url: "https://engineering.gusto.com/building-virtuous-pdf-how-gusto-replaced-a-deprecated-library-with-a-modern-pdf-microservice-b37c481eaa03?source=rss----645edd256348---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:43:00+00:00"
---

# Summary: Building Virtuous PDF: How Gusto Replaced a Deprecated Library with a Modern PDF Microservice

## Summary
Gusto replaced its reliance on the deprecated *wkhtmltopdf* library with a modern, standalone PDF microservice named Virtuous PDF, which uses Chromium for rendering. This service allows for independent scaling and removes memory pressure from the monolith, successfully handling hundreds of thousands of PDFs on peak days. Key outcomes included achieving pixel-perfect PDFs by moving from "smart shrink" to fixed widths, and mitigating scaling risks through workload reservation for bursty loads like invoicing.

## Key points
- The old system relied on the deprecated *wkhtmltopdf* library, which lacked security patches and used an outdated WebKit engine.
- Virtuous PDF is built as a Rails application using Ferrum to drive a headless Chromium instance, avoiding a Node.js dependency.
- Migration started with the reporting backend, where parallel generation allowed for side-by-side comparison against the old output.
- To ensure consistency, the system moved from non-deterministic "smart shrink" to fixed-width rendering, requiring HTML refactoring.
- The first scaling challenge with invoicing (500,000 PDFs in a day) exposed a database connection limit (1,000) in SolidQueue.
- A workload reservation system was implemented, allowing the consumer (invoicing) to declare expected load 15 minutes in advance for proactive autoscaling.
- The migration is gated by content, as moving each report to a fixed width requires specific refactoring effort.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how to build resilient, modern microservices to replace legacy dependencies, while also highlights critical operational patterns like parallel migration testing and proactive workload declaration for scaling.
