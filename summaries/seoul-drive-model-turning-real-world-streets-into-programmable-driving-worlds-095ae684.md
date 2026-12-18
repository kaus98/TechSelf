---
title: "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds"
article: "seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11222"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:09:08+00:00"
---

# Summary: Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds

## Summary
Seoul Drive Model (SDM) is a programmable driving world model that grounds both the streets and the traffic of Seoul by coupling city-scale traffic simulation with video generation. An LLM server agent translates natural-language "what-if" requests into executable programs that drive surrounding vehicles, which react based on local observations. The model renders this simulated world from any vehicle at any time, and a Consensus Cache ensures visual consistency across independently generated views. This allows users to query how a real city would react to dynamic events, such as an ambulance approaching or a traffic accident occurring.

## Key points
- **Programmable Simulation:** An LLM server agent converts natural-language requests into executable programs for traffic simulation.
- **Real-World Grounding:** The simulation is built using lane-level road maps, C-ITS signal data, and traffic measurements from Seoul.
- **Client Agent Reaction:** Individual vehicles possess LLM client agents that independently decide actions (e.g., yield, change lane) based on local observations (e.g., siren wailing).
- **Video Generation:** A state-conditioned video generator renders the simulated world from any vehicle at any time, using simulated states as spatial controls and street-view images for appearance grounding.
- **Consensus Cache:** This mechanism maintains shared object and scene appearance references across rendering queries to ensure visual consistency across independently generated views.
- **What-If Capability:** SDM supports dynamic queries, such as simulating how traffic responds to an approaching ambulance or a specific road accident location.

## Why it matters
Software engineers and data practitioners working on autonomous driving, simulation, or generative AI should care because SDM transforms static visual world models into dynamic, queryable tools capable of simulating complex, real-world traffic interactions.
