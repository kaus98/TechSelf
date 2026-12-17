---
title: "Measuring Commercial Impact at Scale at Canva - Canva Engineering Blog"
article: "measuring-commercial-impact-at-scale-at-canva-canva-engineering-blog-342b4ce8.md"
source: "Canva Developers Blog (Engineering)"
url: "https://www.canva.dev/blog/engineering/measuring-commerical-impact-at-scale/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:50:19+00:00"
---

# Summary: Measuring Commercial Impact at Scale at Canva - Canva Engineering Blog

## Summary
Canva developed the IMPACT app to provide a scalable, consistent, and trustworthy method for measuring the commercial impact of thousands of annual product experiments. This internal tool, built with Streamlit in Snowflake, enables users to quickly estimate the impact on metrics like Monthly Active Users (MAU) and Annual Recurring Revenue (ARR) using standardized finance logic. The key outcomes include reducing time-to-insight from hours to minutes and ensuring auditable impact sizing across the company.

## Key points
- The IMPACT app is an internal tool built using Snowflake, Streamlit, Snowpark, and Cortex.
- It supports both pre-experiment estimation and post-experiment analysis.
- It standardizes impact sizing across Canva, ensuring consistency with the central finance model.
- It reduces time-to-insight from hours to minutes.
- The architecture is modular, integrating user interaction (Streamlit), business logic, and data access within the Snowflake ecosystem.
- The Streamlit object is composed of Interface, Config, Functions, Modules, and Query Templates to separate concerns.
- The app handles scaling uplift by exposure, which is crucial when experiments target only a subset of the total user base.
- Commercial impact is used for plan prioritization, post-experiment tracking, and impact sizing.

## Why it matters
Software engineers and data practitioners at Canva (and similar large SaaS companies) should care because the IMPACT app transforms the messy, manual process of impact calculation into an automated, reliable, and accessible product, directly enabling data-driven strategic decision-making.
