---
title: "Protecting cities with AI-driven flash flood forecasting"
article: "protecting-cities-with-ai-driven-flash-flood-forecasting-ec25455d.md"
source: "Google Research Blog"
url: "https://research.google/blog/protecting-cities-with-ai-driven-flash-flood-forecasting/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:34:44+00:00"
---

# Summary: Protecting cities with AI-driven flash flood forecasting

## Summary
Google Research is expanding global flood forecasting coverage by rolling out AI-driven flash flood predictions for urban areas, providing up to 24 hours advance notice for these rapid-onset events. This advancement addresses a critical "warning gap," as flash floods account for approximately 85% of flood-related fatalities worldwide, causing over 5,000 deaths annually. The new model, trained using the Groundsource dataset derived from news reports, demonstrates performance in the Global South equivalent to that seen in richer nations. This rollout is a major step toward enhancing global climate resilience and keeping communities safe.

## Key points
- Provides up to 24 hours advance notice for urban flash flood events.
- Utilizes a novel AI training method based on news data via the Groundsource dataset.
- The model employs a Recurrent Neural Network (RNN) architecture with a Long Short-Term Memory (LSTM) unit.
- Predictions are currently focused on urban areas with population densities greater than 100 people per square kilometer.
- The system relies on global weather products like NASA IMERG and NOAA CPC, operating at a 20x20 kilometer spatial resolution.
- Evaluation shows that precision and recall in the Global South match performance in well-instrumented countries.
- The model's performance is validated against the Groundsource dataset and the Global Disaster Awareness and Coordination System (GDACS).
- The initiative builds upon existing riverine flood forecasts covering over 2 billion people in 150 countries.

## Why it matters
Software engineers and data practitioners should care because this work demonstrates a scalable, data-driven solution to a complex, data-scarce forecasting problem (flash floods). It provides a blueprint for deploying high-accuracy, global-scale predictive models using unstructured data sources.
