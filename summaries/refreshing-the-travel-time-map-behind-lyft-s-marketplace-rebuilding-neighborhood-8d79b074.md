---
title: "Refreshing the Travel-Time Map Behind Lyft’s Marketplace: Rebuilding Neighborhood Reachability…"
article: "refreshing-the-travel-time-map-behind-lyft-s-marketplace-rebuilding-neighborhood-8d79b074.md"
source: "Lyft Engineering"
url: "https://eng.lyft.com/refreshing-the-travel-time-map-behind-lyfts-marketplace-rebuilding-neighborhood-reachability-5be3efbc82ea?source=rss----25cd379abb8---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:07:08+00:00"
---

# Summary: Refreshing the Travel-Time Map Behind Lyft’s Marketplace: Rebuilding Neighborhood Reachability…

## Summary
Lyft rebuilt its static Neighborhood Reachability Signal dataset, which provides estimated travel times between geohash-6 cells for millions of location pairs across regions. The legacy dataset, last substantially refreshed in 2018–2019, suffered from under-estimation and missing matchable pairs, forcing downstream systems to maintain complex patches. The redesign introduced drivable geohashes as a source of truth and implemented a gentler pruning strategy, leading to more accurate and complete ETAs that Pricing adopted.

## Key points
- The Neighborhood Reachability Signal consists of a Matrix (travel times) and a Centers file (geohash vocabulary) per region.
- The dataset is generated offline via an Airflow DAG and is used by Dynamic Pricing, Supply Heatmaps, and Neighborhood Feature engineering.
- Legacy issues included systematically under-estimated ETAs and missing pairs, forcing consumers to maintain custom denylists and allowlists.
- The redesign incorporates **drivable geohashes** derived from the road network to ensure only navigable cells are included.
- A gentler pruning strategy was implemented: established regions retain all geohashes with one year of history, while new regions start from the full drivable set.
- The pipeline estimates travel times using historical trip data or falls back to the Routing Simulation System (RSS) for sparse pairs.
- The refresh was adopted by the Pricing system after validation showed significant improvements over the legacy data.

## Why it matters
Software engineers and data practitioners relying on Lyft's marketplace infrastructure should care because this dataset underpins core functions like real-time pricing and supply routing. The improvements allow systems to operate on a more accurate and complete understanding of neighborhood connectivity.
