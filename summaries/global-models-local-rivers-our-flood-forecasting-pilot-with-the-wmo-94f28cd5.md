---
title: "Global models, local rivers: our flood forecasting pilot with the WMO"
article: "global-models-local-rivers-our-flood-forecasting-pilot-with-the-wmo-94f28cd5.md"
source: "Google Research Blog"
url: "https://research.google/blog/global-models-local-rivers-our-flood-forecasting-pilot-with-the-wmo/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:15:27+00:00"
---

# Summary: Global models, local rivers: our flood forecasting pilot with the WMO

## Summary
Google partnered with the WMO and national agencies in Czechia, Nigeria, Uruguay, and Viet Nam to pilot global machine learning flood forecasts against operational national systems. The LSTM model, trained on ~15,000 global watersheds, showed significant improvements when local streamflow data was included, boosting median Kling-Gupta Efficiency (KGE) from 0.57 to 0.73. The outcome demonstrated that while local models excel at short-term forecasts (e.g., 0-1 days in Czechia), global ML models are crucial for expanding coverage and providing valuable independent views, especially in unmonitored basins.

## Key points
- The pilot evaluated global ML flood forecasts alongside operational national systems in Czechia, Nigeria, Uruguay, and Viet Nam.
- The global model is an LSTM neural network trained on approximately 15,000 public watersheds, incorporating global weather and geophysical data.
- Adding national historical streamflow records improved median forecast skill: KGE increased from 0.57 to 0.73, and NSE increased from 0.51 to 0.64.
- Withholding local data showed that information travels along connected river networks, recovering 72% (KGE) to 89% (NSE) of the skill gap.
- In Czechia, the local operational model outperformed the Google gauged model at lead times of 0–1 days.
- Practical operational requirements include data standardization (e.g., using WHOS/WMO Unified Data Policy) and strong local support/data science skills.

## Why it matters
Software engineers and data practitioners should care because this work validates the integration of large-scale global ML models into real-world, localized hydrological operations, providing blueprints for building robust, globally scalable flood forecasting systems.
