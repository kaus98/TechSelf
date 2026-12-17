---
title: "Building an Open Service Directory registry for your platform’s support services"
article: "building-an-open-service-directory-registry-for-your-platform-s-support-services-c18f603c.md"
source: "Zendesk Engineering"
url: "https://zendesk.engineering/building-an-open-service-directory-registry-for-your-platforms-support-services-4074b0cffc3c?source=rss----a88376ea904a---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:40:52+00:00"
---

# Summary: Building an Open Service Directory registry for your platform’s support services

## Summary
This article details the four key decisions involved in building an Open Service Directory (OSD) registry for platform support services, using CoolFlow's appointment support as an example. The process involves ingesting published services, deciding which entries are searchable based on policies, matching incoming requests to suitable services, and finally returning complete, verifiable entries to the client. The outcome is a standardized, searchable service listing that allows AI assistants to confidently route customer requests to the correct support provider.

## Key points
- **Ingestion:** Services are brought into the registry via a published manifest at a standard location (e.g., `https://coolflow.example/.well-known/ard.json`), adhering to Agentic Resource Discovery (ARD) format.
- **Searchability Decisions:** Registries must check entries against the OSD 0.3.0 schema and may perform additional authorization/manifest checks before inclusion.
- **Maintenance:** Policies must define how updates and removals are handled, distinguishing between temporary retrieval failures and confirmed withdrawals.
- **Matching:** Requests are filtered by brand domain and service type (e.g., `application/mcp-server-card+json`), and entries are ranked based on relevance to the task description.
- **Response Format:** The registry returns complete, unchanged published entries, augmented with a relevance `score` (0-100) and the registry's `source` URL.
- **Client Clarity:** The response must clearly indicate if no candidates were found (successful empty result), if the request was invalid, or if more results are available (continuation token).

## Why it matters
Software engineers and data practitioners building service discovery layers should care because this framework provides a standardized contract for making support services discoverable, allowing AI assistants to reliably find and verify the correct service offering across a platform.
