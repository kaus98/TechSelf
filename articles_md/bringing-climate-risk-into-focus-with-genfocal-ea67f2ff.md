---
title: "Bringing climate risk into focus with GenFocal"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/bringing-climate-risk-into-focus-with-genfocal/"
author: ""
published: "2026-11-30"
fetched_at: "2026-12-14T14:18:19+00:00"
tags: []
---

# Bringing climate risk into focus with GenFocal

_Original: https://research.google/blog/bringing-climate-risk-into-focus-with-genfocal/_

play silent looping video pause silent looping video

unmute video mute video

November 30, 2026

Leonardo Zepeda-Núñez and Ignacio Lopez-Gomez, Research Scientists, Google Research

Climate models project how the Earth will warm over coming decades, yet their coarse grids blur out the storms and heatwaves that local communities face. Published in *Nature Machine Intelligence*, GenFocal uses probabilistic machine learning to map coarse climate projections onto fine-scale weather data for regional risk assessment. To support reproducibility and broader adoption, we are also open-sourcing [GenFocal on GitHub](https://github.com/google-research/swirl-dynamics/tree/main/swirl_dynamics/projects/genfocal).

## Quick links

- Paper
- GenFocal GitHub

Roads, power grids, hospitals, and coastal flood walls are built to stand for decades. To design infrastructure resilient to a changing climate, planners need reliable probabilities of local extremes: how often hurricane-force winds will strike a coastline, whether neighboring cities will hit peak electricity demand on the same afternoon, or how frequently five straight days of oppressive humid heat will occur.

Physics-based simulations of the Earth’s atmosphere, oceans, and land provide our primary window into how climate will change over coming decades. Climate, however, is both global and chaotic. Planetary-scale circulation shapes weather thousands of kilometers away, while small fluctuations accumulate over time and make future weather uncertain. Capturing both requires a global model run across ensembles of hundreds of simulations, forcing models to operate at low spatial resolution (roughly 100-kilometer grids) that smooth out coastlines, mountain valleys, and localized hazards such as hurricanes.

In “[Regional climate risk assessment from climate models using probabilistic machine learning](https://www.nature.com/articles/s42256-026-01308-7)”, published in [*Nature Machine Intelligence*](https://www.nature.com/natmachintell/), we introduce GenFocal, an end-to-end probabilistic machine learning (ML) framework that maps coarse global climate simulations directly to sharp, local weather trajectories. Trained on climate simulations and historical weather reanalyses, GenFocal generates 2-hourly regional weather on an approximately 25-kilometer grid. It captures complex hazards, such as hurricanes and multi-day humid heat waves, without the computational expense of regional physics simulations.

## Zooming in without matching calendar dates

Translating coarse projections into local weather, known as [downscaling](https://en.wikipedia.org/wiki/Downscaling), has traditionally faced a steep trade-off. High-resolution regional climate models resolve local terrain and storms accurately, yet they are too computationally expensive to run across hundreds of multi-decade simulations. Statistical downscaling models run cheaper, yet their simplifying assumptions distort how temperature, humidity, and wind [covary](https://www.pnas.org/doi/10.1073/pnas.2420288122) across space and time.

ML faces an additional obstacle. Unlike sharpening a blurry photograph, where models train on millions of matched blurry-and-sharp pairs of the same scene, free-running climate simulations have no day-by-day correspondence with historical weather. This mismatch, caused by the chaotic “[butterfly effect](https://en.wikipedia.org/wiki/Butterfly_effect)”, means that a climate model generates its own internal weather timeline. Its storms never fall on the same calendar dates as historical observations. Because simulated and observed days cannot be paired directly during training, existing direct downscaling methods (such as [BCSD](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2001JD000659) or [STAR-ESDM](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2023EF004107)) typically rely on simplified statistical rules that break the physical links between temperature, humidity, and wind, and thus cannot capture complex environmental risks such as humid heatwaves.

![An image of Earth from space against a starry background. Many wavy lines, colored red, orange, and yellow, form a tangled cluster over the mid-Atlantic and Caribbean regions, showing the spaghetti model paths of hurricanes and tropical storms, with a spi](https://storage.googleapis.com/gweb-research2023-media/original_images/GenFocal1-HurricaneKatrinaComparison.gif)

*Surface wind speed from August 21 to 31, 2005, spanning eight days before to two days after* [*Hurricane Katrina's Gulf Coast landfall*](https://www.weather.gov/mob/katrina)*. Historical ERA5 reanalysis (****left****; circle tracking Katrina) resolves Katrina's Bahamas genesis, whereas a free-running* [*CESM2-LENS2*](https://www.cesm.ucar.edu/community-projects/lens2)*climate simulation (~150 km, daily mean,* ***right****) on the same calendar dates follows an independent, smoothed weather timeline with no Gulf hurricane.*

GenFocal overcomes this hurdle with three components:

- Aligning unpaired climate statistics: First, a generative rectified flow model maps the statistical distribution of coarse daily (~150 km) climate outputs onto coarsened historical weather from ERA5 (a global reconstruction combining satellite and station observations), removing model biases without needing matching dates while preserving physical links across variables.
- Zooming in across space and time: Second, trained on paired coarse and sharp historical ERA5 data, a conditional diffusion model adds fine-scale details shaped by local terrain and coastlines, sharpening daily fields into 2-hourly, ~25-kilometer weather maps and sampling multiple realizations to quantify uncertainty.
- Stitching continuous multi-day weather: Both stages model multi-day sequences rather than isolated snapshots and blend overlapping windows smoothly across seasons, capturing both daytime heating cycles and week-long storm tracks.

![Animated diagram of GenFocal's three-stage pipeline showing global rectified flow debiasing, conditional diffusion space-time super-resolution, and multi-day window stitching into 2-hourly regional wind speed maps.](https://storage.googleapis.com/gweb-research2023-media/original_images/GenFocal2-DownscalingPipeline.gif)

*GenFocal maps coarse daily climate simulations (Y, ~150 km) to 2-hourly regional weather sequences (X, ~25 km) by aligning unpaired coarse distributions with a rectified flow model and sampling fine-scale spatiotemporal details with a conditional diffusion model.*

## Finding hurricanes hidden in coarse projections

Coarse global climate models miss most hurricanes altogether, failing to generate hurricane-force wind fields and representing [at best](https://journals.ametsoc.org/view/journals/clim/26/24/jcli-d-12-00549.1.xml) a fraction of storms as weak, diffuse disturbances. Because they still resolve the warm seas, moisture, and large-scale wind patterns that spawn storms, GenFocal can reconstruct realistic tropical cyclone lifecycles directly from standard coarse climate variables, without specialized storm [emulators](https://doi.org/10.1175/BAMS-89-3-347) or hurricane-specific training rules.

![Side-by-side animated maps comparing a seven-day Category 2 North Atlantic hurricane track and wind field generated by GenFocal on the left against historical Hurricane Earl in ERA5 reanalysis on the right.](https://storage.googleapis.com/gweb-research2023-media/original_images/GenFocal3-HurricaneEvolutionComparison.gif)

*Seven-day evolution of a synthetic North Atlantic hurricane generated by GenFocal from a free-running 2010–2019 climate simulation (****left****) alongside a comparable historical storm in ERA5 reanalysis (Hurricane Earl,* ***right****). Because the chaotic climate simulation evolves on its own timeline, the two storms are distinct events on different dates; even so, from coarse daily inputs alone, GenFocal produces a Category 2 hurricane whose eye, eyewall wind field, track, and intensity closely resemble observed storms like Earl.*

Trained on 1980–1999 data and tested out of sample on 2010–2019 simulations from a 100-member global climate ensemble (CESM2-LENS2), GenFocal turns faint large-scale signals into realistic Atlantic storm seasons. Whereas a single 10-year raw [LENS2](https://www.cesm.ucar.edu/community-projects/lens2) simulation resolves only 17 distorted storms, GenFocal generates 80 tropical cyclones, closely matching the 78 observed in ERA5 across genesis zones, track lengths, wind speeds, and coastal landfalls.

![Three vertically stacked animated maps of 2010s North Atlantic tropical cyclone tracks showing 17 storms in coarse LENS2 at top, 80 downscaled storms in GenFocal in the middle, and 78 observed storms in ERA5 at bottom.](https://storage.googleapis.com/gweb-research2023-media/original_images/GenFocal4-TropicalCycloneTracks.gif)

*GenFocal increases the resolution of a large ensemble of climate projections (LENS2,* ***top****), revealing the evolution of tropical cyclones not resolved by the original coarse data (****middle****). The number and tracks of North Atlantic tropical cyclones simulated by GenFocal closely follow historical data over the period 2010–2019 (****bottom****).*

## Capturing compound heat waves across cities

Severe heat impacts rarely stem from temperature alone. Public health emergencies and grid blackouts depend on compounding factors: the [*heat index*](https://www.weather.gov/ama/heatindex) (what heat plus humidity feels like to the human body), *persistence* (multi-day streaks with little relief), and *spatial patterns* (how sea breezes cool coastal cities while inland valleys bake).

Benchmarked across the contiguous United States during summer (2010–2019) against two widely used statistical methods, [STAR-ESDM](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2023EF004107) and [BCSD](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2001JD000659), GenFocal cuts extreme (99th-percentile) heat index bias by over 35% and reduces errors in concurrent heat-and-humidity extremes by 44%. For five-day streaks above the [US National Weather Service](https://www.weather.gov/) “extreme caution” heat index threshold (~32 °C / 90 °F), GenFocal lowers average bias by 44% compared to BCSD and 57% compared to STAR-ESDM, while reproducing how sea breezes keep San Francisco cool during inland California heat spikes.

![Twelve-panel contiguous US maps comparing ERA5 summer observations against GenFocal, BCSD, and STAR-ESDM estimation errors for 99th-percentile heat index, temperature-humidity tail dependence, and five-day heat streaks.](https://storage.googleapis.com/gweb-research2023-media/images/GenFocal5A-CompoundHeatEvaluation.width-1250.png)

*Summer (2010–2019) contiguous US compound heat evaluation against ERA5 observations (a–c) across 99th-percentile heat index, concurrent temperature (T₂) and humidity (q₂) tail dependence, and annual five-day “extreme caution” heat streaks. Lower rows show estimation bias and mean absolute error (m.a.e.) for GenFocal (d–f), BCSD (g–i), and STAR-ESDM (j–l).*

![Eight-panel California map grid comparing afternoon heat index and 10-meter wind speed spatial correlations relative to San Francisco across ERA5 reanalysis, GenFocal, BCSD, and STAR-ESDM.](https://storage.googleapis.com/gweb-research2023-media/images/GenFocal5B-SanFranciscoSpatialCorrelations.width-1250.png)

*Summer (2010–2019) spatial correlations of afternoon heat index (a–d) and 10-meter wind speed (e–h) relative to San Francisco (star) across ERA5 reanalysis, GenFocal, BCSD, and STAR-ESDM, with insets reporting spatial correlation error (s.c.e.). GenFocal captures how coastal sea breezes and topography decouple San Francisco from inland California heat spikes, whereas statistical baselines smear correlations smoothly across the Coast Ranges.*

## Projecting future local climate risks

To test how well GenFocal preserves regional climate change signals over coming decades, we evaluated projections of Western US summer heat through 2080 and North Atlantic hurricanes in the 2050s.

For the hottest 10% of summer days between 2020 and 2080, statistical baselines (BCSD and STAR-ESDM) project nearly uniform warming of 2 to 3 °C across regions. GenFocal instead tracks high-resolution (9 km and 45 km) physics-based [Weather Research and Forecasting](https://www.mmm.ucar.edu/models/wrf) (WRF) simulations, projecting moderated coastal warming in San Diego alongside sharper inland warming across Sacramento, Phoenix, Albuquerque, and Portland. Across 8,000 downscaled August–October hurricane seasons comparing 2050–2059 against 2010–2019, GenFocal also projects more frequent tropical storm and hurricane landfalls along the US Gulf and East Coasts and stronger coastal winds shifting poleward toward the Carolinas and Mid-Atlantic.

![Box plot of projected 2020–2080 warming for the hottest 10% of summer days across five Western US cities, showing GenFocal matching physics-based WRF coastal moderation in San Diego and stronger inland warming.](https://storage.googleapis.com/gweb-research2023-media/images/GenFocal6-ProjectedSummerWarming.width-1250.png)

*Projected warming (2020–2080) of the hottest 10% of summer days across five Western US cities (1 K = 1 °C). GenFocal (green) matches coastal moderation in San Diego and sharp inland warming seen in physics-based WRF runs, unlike BCSD (blue) and STAR-ESDM (red).*

## Looking ahead

As climate science enters a new era with larger ensembles and ML-accelerated global simulators, such as [NeuralGCM](https://research.google/blog/fast-accurate-climate-modeling-with-neuralgcm/), turning planetary projections into actionable local information is more valuable than ever. By removing the need for date-matched training pairs and costly regional simulations, GenFocal brings local climate risk into sharper focus for communities, grid operators, and adaptation planners. To support further research, we have open-sourced the [GenFocal code](https://github.com/google-research/swirl-dynamics/tree/main/swirl_dynamics/projects/genfocal) on GitHub alongside [pretrained checkpoints](https://doi.org/10.5281/zenodo.21285802), [evaluation benchmarks](https://doi.org/10.5281/zenodo.21268077), and [downscaled climate ensembles](https://console.cloud.google.com/storage/browser/genfocal) on Google Cloud.

## Acknowledgements

*This research was conducted by Zhong Yi Wan, Ignacio Lopez-Gomez, Robert Carver, Tapio Schneider, John Anderson, Fei Sha, and Leonardo Zepeda-Núñez. We thank Lizao Li and Stephan Hoyer for productive discussions, Daniel Worrall and John Platt for helpful feedback on the manuscript, and Tyler Russell for managing data acquisition and operational processes.*

- Labels:
- Climate & Sustainability
- Generative AI

## Quick links

- Paper
- GenFocal GitHub

×

❮

❯

Animated globe comparison of August 2005 10-meter wind speeds showing Hurricane Katrina tracked in fine-scale ERA5 reanalysis on the left while a coarse CESM2-LENS2 simulation on the right shows smoothed winds with no hurricane.

Animated diagram of GenFocal's three-stage pipeline showing global rectified flow debiasing, conditional diffusion space-time super-resolution, and multi-day window stitching into 2-hourly regional wind speed maps.

Side-by-side animated maps comparing a seven-day Category 2 North Atlantic hurricane track and wind field generated by GenFocal on the left against historical Hurricane Earl in ERA5 reanalysis on the right.

Three vertically stacked animated maps of 2010s North Atlantic tropical cyclone tracks showing 17 storms in coarse LENS2 at top, 80 downscaled storms in GenFocal in the middle, and 78 observed storms in ERA5 at bottom.

Twelve-panel contiguous US maps comparing ERA5 summer observations against GenFocal, BCSD, and STAR-ESDM estimation errors for 99th-percentile heat index, temperature-humidity tail dependence, and five-day heat streaks.

Eight-panel California map grid comparing afternoon heat index and 10-meter wind speed spatial correlations relative to San Francisco across ERA5 reanalysis, GenFocal, BCSD, and STAR-ESDM.

Box plot of projected 2020–2080 warming for the hottest 10% of summer days across five Western US cities, showing GenFocal matching physics-based WRF coastal moderation in San Diego and stronger inland warming.
