---
title: "Planetary prediction engine: Automating global models via Earth AI"
article: "planetary-prediction-engine-automating-global-models-via-earth-ai-c7aa58a9.md"
source: "Google Research Blog"
url: "https://research.google/blog/planetary-prediction-engine-automating-global-models-via-earth-ai/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:02:35+00:00"
---

# Summary: Planetary prediction engine: Automating global models via Earth AI

## Summary
The Planetary Prediction Engine (PPE) is an experimental capability within Google Earth AI that autonomously executes the entire geospatial modeling workflow, from data discovery to final report generation, directly from natural-language queries. PPE significantly reduces the time needed to build complex planetary prediction models from weeks to mere minutes by automating data curation, feature engineering, and model training. Key performance improvements include achieving a mean $R^2$ of 76.8% for US public health indicators (vs. 60.0% manual baseline) and a Recall@10 of 83.3% for DRC Ebola nowcasting. This outcome democratizes planetary-scale analytics by allowing rapid, high-fidelity insights across diverse global challenges.

## Key points
- PPE autonomously executes the full geospatial prediction workflow from natural-language queries.
- The workflow is decomposed into three modular stages orchestrated by an LLM: Intelligent data selection, Multimodal dataset curation, and Automated model building/prediction.
- Stage 1 involves grounded signal discovery, retrieving covariates from Data Commons and Google Earth Engine, and performing live open-web discovery.
- Stage 2 uses a "Feature Gate" to mitigate target leakage across four criteria (e.g., filtering mathematical sub-components).
- PPE fuses structured covariates with latent embeddings from Population Dynamics Foundation Models (PDFM) and AlphaEarth.
- Performance gains include a mean $R^2$ of 76.8% for US public health indicators (vs. 60.0% manual pipeline).
- In Nigeria, PPE doubles baseline accuracy in food security downscaling (R² 66.1% vs. 31.5%).
- In the DRC, PPE achieves a Recall@10 of 83.3% for Ebola outbreak nowcasting.

## Why it matters
Software engineers and data practitioners should care because PPE shifts the focus from manual data engineering to high-level hypothesis direction, enabling rapid deployment of complex geospatial models. This allows organizations to build planetary-scale predictive models without requiring specialized engineering teams.
