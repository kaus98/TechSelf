---
title: "Mapping global methane emissions from space with deep learning"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/mapping-global-methane-emissions-from-space-with-deep-learning/"
author: ""
published: "2026-09-01"
fetched_at: "2026-12-16T10:33:17+00:00"
tags: []
---

# Mapping global methane emissions from space with deep learning

_Original: https://research.google/blog/mapping-global-methane-emissions-from-space-with-deep-learning/_

![Mapping global methane emissions from space with deep learning](https://storage.googleapis.com/gweb-research2023-media/original_images/MAPL-EMIT-overview-hero.png)

September 1, 2026

Vishal Batchu, Research Engineer, and Michelangelo Conserva, Research Scientist, Google Research

The Methane Analysis and Plume Localization with EMIT model is a deep-learning framework that automates the detection, enhancement quantification, and source estimation of methane plumes globally, turning raw satellite data into scalable climate action.

## Quick links

- Paper
- Microsite
- Global plume database on EE
- Global methane enhancements on EE
- EE app to visualize plumes
- Trained model
- Synthetic plumes dataset
- Inference library

[Methane](https://en.wikipedia.org/wiki/Methane) is a potent greenhouse gas; over a 100-year timeframe, its warming potential is [30 times](https://www.ipcc.ch/assessment-report/ar6/) greater than that of carbon dioxide. In fact, it has driven approximately [25% of human-induced warming](https://www.ipcc.ch/assessment-report/ar6/) since the start of the industrial era. Because methane has a relatively short atmospheric lifespan, promptly reducing these emissions offers a critical "fast-action" pathway to mitigating global temperature rise.

This urgency is reflected in the [Global Methane Pledge](https://www.globalmethanepledge.org/), where over 125 countries have committed to a 30% emissions reduction by 2030. To hit these targets, we must empower stakeholders to track localized point sources (emissions occurring from a small spatial footprint on the order of a few tens of meters) across the waste, agriculture, and energy sectors. The most cost-effective strategies are to mitigate emissions from oil and gas infrastructure, agricultural facilities, and landfills.

To track these emissions on a global scale, scientists increasingly rely on space-based imaging. A prime example is NASA’s [Earth Surface Mineral Dust Source Investigation](https://earth.jpl.nasa.gov/emit/) (EMIT) instrument on the International Space Station. While originally designed to map mineral composition in arid regions, scientists at NASA’s [Jet Propulsion Laboratory](https://www.jpl.nasa.gov/) (JPL) and the broader scientific community have leveraged EMIT's advanced [hyperspectral](https://en.wikipedia.org/wiki/Hyperspectral_imaging) capabilities to detect methane emissions. By recording hundreds of distinct bands of light for every pixel, it allows researchers to "see" the unique chemical fingerprints of these otherwise invisible gases.

Building on these investments, in “[Global monitoring of methane point sources using deep learning on hyperspectral radiance measurements from EMIT](https://www.pnas.org/doi/10.1073/pnas.2612145123)”, published in [Proceedings of the National Academy of Sciences](https://www.pnas.org/) (PNAS), we describe a new approach that turns raw satellite data into scalable mitigation action. Methane Analysis and Plume Localization with EMIT (MAPL-EMIT) is a deep-learning framework that represents a significant step toward automating the detection, enhancement prediction, and source estimation of methane plumes globally. We demonstrate how MAPL-EMIT achieves a high recall of 84% on expert annotated plumes and has a high signal to noise ratio compared to existing matched-filter-based enhancement methods. To support the broader scientific community, we're releasing our [global plume database](https://developers.google.com/earth-engine/datasets/catalog/projects_nature-trace_assets_ghg_emit_mapl_emit_plumes_v1_0) on Earth Engine along with the [trained model](https://www.kaggle.com/models/vishalbatchu/emit-methane-plume-detection-and-quantification/) and [synthetic plumes](https://www.kaggle.com/datasets/vishalbatchu/synthetic-puff-based-overlapping-plumes) on Kaggle and an [inference library](https://github.com/google-research/mapl) on Github.

play silent looping video pause silent looping video

unmute video mute video

*A global view of methane detections from space. As we zoom in, the MAPL-EMIT model highlights specific methane plumes, revealing critical details such as source location.*

## The challenge of spotting methane from space

Measuring methane from space requires balancing three key factors: (1) field of view (spatial coverage/revisit), (2) spatial resolution, and (3) spectral resolution.

Global mappers like [TROPOMI](https://www.tropomi.eu/) were designed to detect small changes in background methane concentrations by integrating high coverage (approximately 2,600 km swath width), coarse spatial resolution (around 5.5 km x 3.5 km), and fine spectral sampling (0.1 nm).

In contrast, point source mappers like EMIT excel at measuring methane emissions at the facility scale. They achieve this by combining moderate coverage (an 80 km wide field of view) with very high spatial resolution (60 meters) and a moderate spectral resolution (7.4 nm spectral sampling), sufficient to capture the chemical signature of methane at a high signal to noise ratio.

However, fully unlocking the potential of this rich data at a global scale presents additional challenges. The Earth's varied landscapes provide a complex backdrop, and some surface materials can masquerade as methane, making the identification of smaller or more diffuse sources particularly challenging. To build on the EMIT team's foundational work and enable high-throughput global mapping, we collaborate with them to apply deep-learning models that can understand the broader visual context of the scene.

This work aligns with Google’s broader effort behind [Google Earth AI](https://ai.google/earth-ai/), our collection of geospatial models and datasets to turn planetary data into actionable intelligence. By applying deep learning to satellite imagery at scale, we aim to complement broader planetary AI initiatives with specialized tools for targeted environmental monitoring.

![Three-panel graphic showing a standard aerial view, a surface heatmap, and isolated gas emission plumes.](https://storage.googleapis.com/gweb-research2023-media/images/MAPL-EMIT-2.width-1250.png)

*Spotting the invisible. This comparison demonstrates the challenge of methane detection: standard visible imagery shows no gas,* [*NASA L2B enhancements*](https://www.earthdata.nasa.gov/data/catalog/lpcloud-emitl2bch4enh-002)*(from matched filter) reveal a noisy signal, but the MAPL-EMIT model clearly isolates the methane plume from the background landscape.*

## MAPL-EMIT: A vision transformer for the atmosphere

We built MAPL-EMIT using an end-to-end vision transformer architecture ([Swin-S transformer](https://arxiv.org/abs/2103.14030)). While many approaches analyze hyperspectral data on a pixel-by-pixel basis, MAPL-EMIT leverages modern computer vision techniques to process the complete spectrum of light alongside its surrounding spatial context. By analyzing how gas disperses across the landscape, the model is better equipped to distinguish a true, wind-blown methane plume (a trail of methane gas dispersing from a specific source) from a patch of ground that simply shares a similar spectral signature, which has historically caused false methane detections.

Crucially, this spatial awareness empowers the model to untangle highly complex scenes. In dense industrial regions, emissions from multiple neighboring facilities often merge into a single cloud. To make sense of these scenarios, MAPL-EMIT simultaneously solves three distinct tasks:

- Enhancement Quantification: Measuring the precise amount of methane present in every pixel per plume.
- Plume delineation: Segmenting the exact shape and boundaries of the plume, even when overlapping plumes blow downwind.
- Source localization: Tracing the dispersed gas backwards to pinpoint the exact location of the emission.

![Satellite map overlay showing two concentrated emission plumes radiating from sources marked with an 'X'.](https://storage.googleapis.com/gweb-research2023-media/images/MAPL-EMIT-3.width-1250.png)

*Disentangling complex emissions. By analyzing spatial context, MAPL-EMIT simultaneously delineates the exact shape of multiple, overlapping methane plumes and pinpoints their respective source origins (marked with an X), even in dense industrial regions.*

## Learning from millions of simulated plumes

Transformer-based models require massive amounts of data to learn, but a global, labeled dataset of millions of real-world methane emissions simply doesn't exist. To overcome this, we developed a physics-based simulation framework. We created 3.6 million synthetic methane plumes and injected them directly into real EMIT scenes. By using [Lagrangian puff models](https://www.nature.com/nature-index/topics/l4/lagrangian-particle-dispersion-modeling-in-atmospheric-studies), which simulate how particles move and disperse through the air, we were able to recreate the chaotic, turbulent reality of actual gas emissions. Training on these highly realistic simulations allowed MAPL-EMIT to learn to spot methane under a vast variety of atmospheric and geographic conditions. This synthetic training approach provided several key advantages:

- Varying emission rates: The model learned to identify massive leaks alongside smaller, intermittent emissions.
- Plume diversity: It was able to see plumes across large amounts of diverse terrains and atmospheres allowing better generalization.
- Plume source estimation and overlapping plumes: Because we synthetically generated the plumes, we could train the model to estimate source locations and delineate overlapping plumes.

play silent looping video pause silent looping video

unmute video mute video

*Training with synthetic reality. Because millions of labeled, real-world methane plumes do not exist, we trained the model by injecting physics-based simulated plumes, representing diverse emission rates and turbulent atmospheric conditions, directly into real EMIT hyperspectral scenes.*

## Unlocking unprecedented sensitivity in the real world

Deployed on real-world satellite data, MAPL-EMIT demonstrates strong potential for scalable emissions mapping. Upon benchmarking against NASA's gold-standard [L2B methane plumes dataset](https://www.earthdata.nasa.gov/data/catalog/lpcloud-emitl2bch4plm-002), the model captures 84% of expert-annotated plumes and identifies around 50% more plausible plumes across ~1100 EMIT granules, showcasing its ability to separate subtle signals from background noise. See the [paper](https://www.pnas.org/doi/10.1073/pnas.2612145123) for more details.

This increased sensitivity also allows MAPL-EMIT to reliably capture weaker emissions, improving on current detection limits. The model also proved robust in complex environments, successfully mapping plumes at 24 of the world's 25 top-emitting landfills.

As with many highly sensitive models, false positives remain an ongoing challenge, particularly in complex terrain. To help mitigate this, outputs are paired with [physics-based plume confidence (spectral fit) scores](https://www.sciencedirect.com/science/article/pii/S0034425725002640), assessed based on the number of detections over strided inference, and evaluated using multiple other properties, enabling users to filter and trade off between the ability to capture real plumes and the risk of false positives as they see fit. However this isn’t always straightforward, which is why we also tag each plume with a “lower” or “higher” confidence based on these properties, allowing users to directly use the data.

play silent looping video pause silent looping video

unmute video mute video

*Tracking persistent emissions over time. A time-series of MAPL-EMIT methane detections successfully capturing plumes originating from a major landfill in Amman, Jordan, demonstrating the model's high sensitivity and robustness in complex environments.*

## A robust foundation for mitigation of methane emissions

MAPL-EMIT showcases a powerful collaboration, bringing together Google's machine learning expertise with the domain knowledge of our collaborators at NASA JPL. Together, we are advancing the full potential of space-based methane observations at the facility scale, providing the global community with the tools necessary to enable meaningful action on reducing greenhouse gas emissions.

By expanding our ability to detect plumes across the full EMIT data catalog, MAPL-EMIT provides a powerful new tool for local stakeholders, researchers, policymakers, and industries to identify methane emissions faster than ever. As NASA prepares to launch the [next generation of imaging spectrometers](https://science.gsfc.nasa.gov/solarsystem/projects/621/) that will increase coverage by a [factor of 30–50 times](https://science.nasa.gov/earth-science/decadal-surveys/decadal-sbg/), robust and automated techniques are more important than ever. We invite the broader scientific community to explore our newly released [global plume database](https://developers.google.com/earth-engine/datasets/catalog/projects_nature-trace_assets_ghg_emit_mapl_emit_plumes_v1_0) on Earth Engine along with an [Earth Engine App](https://nature-trace.projects.earthengine.app/view/mapl-emit) for interactive visualization, download the [trained model](https://www.kaggle.com/models/vishalbatchu/emit-methane-plume-detection-and-quantification/) and [synthetic plumes](https://www.kaggle.com/datasets/vishalbatchu/synthetic-puff-based-overlapping-plumes) from Kaggle, and access our [inference library](https://github.com/google-research/mapl) on Github. We hope this data provides a robust foundation for facilitating targeted mitigation and brings us all one step closer to meeting our global climate goals.

## Acknowledgements

*We would like to thank individuals across Google and NASA JPL who carried out this work and made the launch possible, including (in alphabetical order): Alex Wilson, Anna M. Michalak , Varun Gulshan, Philip G. Brodrick, Andrew K. Thorpe, Christopher V. Arsdale, Burak Ekim, Carl Elkin, Tal Geller, Omry Gillon, Nita Goyal, Mansi Kansal, Roy Nadler, John Platt, Sergei Shames, Bijoy Shetty, Aaron Sonabend, Deepika Sukhija, Shahar Timnat, Maxim Neumann, Anton Raichuk, Frances Reuland, Adam R. Brandt, David R. Thompson, Robert O. Green, Jay Radzinski, Vishal V. Batchu, and Michelangelo Conserva.*

- Labels:
- Climate & Sustainability
- Earth AI
- Machine Intelligence

## Quick links

- Paper
- Microsite
- Global plume database on EE
- Global methane enhancements on EE
- EE app to visualize plumes
- Trained model
- Synthetic plumes dataset
- Inference library

×

❮

❯

Three-panel graphic showing a standard aerial view, a surface heatmap, and isolated gas emission plumes.

Satellite map overlay showing two concentrated emission plumes radiating from sources marked with an 'X'.
