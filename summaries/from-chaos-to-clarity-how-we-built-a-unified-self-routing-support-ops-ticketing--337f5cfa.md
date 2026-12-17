---
title: "From Chaos to Clarity: How We Built a Unified, Self-Routing Support Ops Ticketing System at Lyft"
article: "from-chaos-to-clarity-how-we-built-a-unified-self-routing-support-ops-ticketing--337f5cfa.md"
source: "Lyft Engineering"
url: "https://eng.lyft.com/from-chaos-to-clarity-2ab50856d0c8?source=rss----25cd379abb8---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:11:38+00:00"
---

# Summary: From Chaos to Clarity: How We Built a Unified, Self-Routing Support Ops Ticketing System at Lyft

## Summary
Lyft transformed its chaotic, fragmented ticketing system into a unified, self-routing platform over a five-year journey. The system now handles thousands of tickets annually, with one third being routed automatically, which saves the team hours of manual triage work each year. Key phases involved restructuring into a single dynamic form, automating routing and alerts, and consolidating multiple portals into one entry point. The outcome is faster support for operators, improved leadership visibility, and a shift in team focus from routing to analysis.

## Key points
- The initial system suffered from duplicate forms, unclear categories, and required 10–15 minutes of manual triage per ticket.
- Phase 1 involved using Jira's Proforma to create a single dynamic intake form with conditional branching logic.
- Phase 2 utilized Jira automations to auto-assign tickets, apply labels from a 30+ taxonomy, and trigger PagerDuty alerts for P0 incidents.
- Consolidation involved cloning tickets and auto-linking them across different downstream Jira projects to maintain workflow integrity.
- Jira Structures were used to build advanced dashboards, including operational overviews and cross-project rollups.
- A reporting layer was added by connecting ticket data to Mode via a Jira ETL pipeline for deeper analytics.
- A key lesson learned is to design intake forms for the submitter's speed, not the triage team's investigation needs.

## Why it matters
Software engineers and data practitioners building support operations should care because this blueprint demonstrates how to move beyond basic ticketing to create an intelligent, self-managing support ecosystem. It provides actionable patterns for data modeling (labels) and automation implementation in Jira.
