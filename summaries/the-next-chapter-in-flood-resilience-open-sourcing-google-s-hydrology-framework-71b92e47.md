---
title: "The next chapter in flood resilience: Open sourcing Google’s hydrology framework"
article: "the-next-chapter-in-flood-resilience-open-sourcing-google-s-hydrology-framework-71b92e47.md"
source: "Google Research Blog"
url: "https://research.google/blog/the-next-chapter-in-flood-resilience-open-sourcing-googles-hydrology-framework/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:42:29+00:00"
---

# Summary: The next chapter in flood resilience: Open sourcing Google’s hydrology framework

## Summary
Google Research has open-sourced its state-of-the-art hydrology modeling framework to enable National Meteorological and Hydrological Services (NMHSs) to integrate advanced AI-based flood forecasting into their workflows. This framework allows researchers and operational forecasters to build upon Google's existing models, which power the Flood Hub, using the same architecture and training data. The release represents a fundamental shift in global flood preparedness, allowing local experts to retain control of their data while refining models, with the upgraded model extending the reliable predictive horizon by six days in gauged basins.

## Key points
- The open-sourced framework is a Python package utilizing PyTorch for river forecast modeling.
- Input data includes geographical features (climate, soils, topography, land cover) and meteorological forecasts (rainfall, temperature).
- The model architecture is based on Long Short Term Memory (LSTM) Networks.
- Training utilizes historical data from the open-source Caravan dataset.
- The upgraded model uses an ME-LSTM architecture, processing diverse weather data into a unified prediction system.
- The new model extends the reliable predictive horizon by six days in gauged basins and one day in ungauged basins compared to the previous version.
- The framework was validated with partners like the Czech Hydrometeorological Institute (CHMI) and integrated into the Delft-FEWS platform.
- The code repository is available on GitHub under an Apache 2.0 license, accompanied by tutorials.

## Why it matters
Software engineers and data practitioners should care because this provides a ready-to-use, high-caliber, open-source foundation for building and deploying advanced, AI-driven flood forecasting solutions. This democratizes access to state-of-the-art climate resilience technology for global use.
