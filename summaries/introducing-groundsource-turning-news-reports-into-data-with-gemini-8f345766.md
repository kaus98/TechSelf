---
title: "Introducing Groundsource: Turning news reports into data with Gemini"
article: "introducing-groundsource-turning-news-reports-into-data-with-gemini-8f345766.md"
source: "Google Research Blog"
url: "https://research.google/blog/introducing-groundsource-turning-news-reports-into-data-with-gemini/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:24:34+00:00"
---

# Summary: Introducing Groundsource: Turning news reports into data with Gemini

## Summary
Groundsource is a scalable methodology utilizing Gemini to convert unstructured global news reports into structured, actionable historical data, exemplified by an open-access dataset for urban flash floods. This dataset comprises 2.6 million records spanning over 150 countries, providing a critical historical baseline for disaster research. The outcome is the ability to generate near-global urban flash flood forecasts up to 24 hours in advance, significantly enhancing crisis resilience.

## Key points
- Groundsource transforms unstructured global news into structured, historical data using Gemini.
- The initial open-access dataset covers 2.6 million historical flash flood events across more than 150 countries.
- The methodology analyzes news reports, isolating primary text from 80 languages using the Google Read Aloud user-agent.
- Gemini performs critical extraction steps: Classification, Temporal reasoning, and Spatial precision mapping.
- Manual reviews confirmed 60% of extracted events were accurate in both location and timing.
- Groundsource captured 85% to 100% of severe flood events recorded by GDACS between 2020 and 2026.
- The data enables near-global urban flash flood forecasts up to 24 hours prior to the event, integrated into Google's Flood Hub.

## Why it matters
Software engineers and data practitioners in climate science, AI, and geospatial fields should care because Groundsource provides a robust, scalable method to overcome global data scarcity for natural hazards. This allows for the creation of reliable scientific baselines necessary for advanced modeling and prediction across various disaster types.
