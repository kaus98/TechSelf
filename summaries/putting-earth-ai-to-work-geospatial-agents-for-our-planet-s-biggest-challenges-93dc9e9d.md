---
title: "Putting Earth AI to work: Geospatial agents for our planet's biggest challenges"
article: "putting-earth-ai-to-work-geospatial-agents-for-our-planet-s-biggest-challenges-93dc9e9d.md"
source: "Google Research Blog"
url: "https://research.google/blog/putting-earth-ai-to-work-geospatial-agents-for-our-planets-biggest-challenges/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:05:54+00:00"
---

# Summary: Putting Earth AI to work: Geospatial agents for our planet's biggest challenges

## Summary
A Geospatial Reasoning agent, powered by domain-specific foundation models and upfront planning, enables complex spatial analysis and planetary prediction beyond what standalone LLMs can achieve. Evaluations across four benchmarks show that combining Earth AI's specialized tools and planning significantly boosts performance over out-of-the-box LLMs. The system is expanding early access via Ask Google Earth and an Agent-to-Agent (A2A) service, demonstrating capabilities in real-world use cases like disease outbreak investigations.

## Key points
- The agent connects Gemini to Earth AI foundation models, including WeatherNext, Flood Forecasting, PDFM, and AlphaEarth Foundations.
- It utilizes data from Google Maps Platform, Google Earth Engine, Data Commons, and Google Dataset Search.
- Key capabilities include modular skills, upfront step-by-step planning, and processing data in a dedicated spatial workspace.
- Users can input their own data via the API as CSV, GeoJSON, or cloud tables.
- The agent powers a Planetary Prediction Engine, which trains ML models using local outcomes, population signals, and satellite data.
- In public health research, combining population and satellite signals improved health outcome predictions by 12% and enabled 8X finer spatial resolution mapping.
- Evaluations were conducted across four benchmarks: GeoKTools, GeoExpertQueries, CBGB, and UnivEARTH.
- The full agent configuration significantly outperforms basic LLMs, especially in open-ended tasks requiring planning.

## Why it matters
Software engineers and data practitioners should care because this agent provides a robust framework for building complex, planet-scale geospatial workflows. It offers a path to move beyond simple queries to autonomous, multi-step analysis and predictive modeling.
