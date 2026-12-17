---
title: "Four ways Google Research scientists have been using Empirical Research Assistance"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/four-ways-google-research-scientists-have-been-using-empirical-research-assistance/"
author: ""
published: "2026-04-29"
fetched_at: "2026-12-16T20:36:52+00:00"
tags: []
---

# Four ways Google Research scientists have been using Empirical Research Assistance

_Original: https://research.google/blog/four-ways-google-research-scientists-have-been-using-empirical-research-assistance/_

![Four ways Google Research scientists have been using Empirical Research Assistance](https://storage.googleapis.com/gweb-research2023-media/original_images/ERAapp_Hero.png)

April 29, 2026

The Google Research Science team

Since introducing Empirical Research Assistance in the fall, Google Research scientists have been using it to address real-world applications in epidemiology, cosmology, atmospheric monitoring, and neuroscience, providing a hint of AI’s transformational capabilities to accelerate scientific discoveries.

## Quick links

- ERA blog post
- ERA paper
- FluSight Forecast Hub
- Covid-19 Forecast Hub
- Cosmology paper
- CO2 presentation
- Neuroscience paper

AI’s capabilities to advance scientific discovery are growing every week, with outcomes that promise not just to enable breakthrough discoveries but to transform how science is done. In September, we released a preprint introducing [Empirical Research Assistance](https://research.google/blog/accelerating-scientific-discovery-with-ai-powered-empirical-software/) (ERA) to help scientists generate expert-level empirical software. That included novel solutions to six diverse and challenging benchmark problems in fields ranging from cell biology to neuroscience.

Since then, Google scientists and our academic collaborators have been developing and using ERA to test its capabilities and explore potential applications. These efforts go beyond proof-of-concept tests to real-world scenarios in epidemiology, geospatial analysis, and more, revealing how AI can democratize access to the power of computational modeling, find solutions to unsolved problems, unlock deeper insights from existing data collections, and go beyond black-box modeling to discover interpretable, mechanistically accurate solutions.

It’s been inspiring to see the excitement of Google research scientists, visiting faculty researchers and academic collaborators as they experiment with ERA. We are thrilled to see these capabilities expand as it nears more widespread availability to support AI-assisted scientific discovery for global benefit.

## Public health: Hospitalization forecasts for flu, COVID-19, and RSV

In the [preprint](https://arxiv.org/abs/2509.06503), authors used ERA to predict U.S. hospitalizations for COVID-19, showing that it was able to *retrospectively* match or outperform existing tools from the [Centers for Disease Control and Prevention](https://www.cdc.gov/index.html) (CDC) and leading research institutions. As a follow-on effort, the team has now expanded to generate forecasts not just for COVID, but also for [influenza](https://www.cdc.gov/flu/index.html) and [respiratory syncytial virus](https://www.cdc.gov/rsv/index.html) (RSV), and has been submitting *prospective* forecasts in real time every week.

When the [CDC’s long-running flu forecast challenge](https://www.cdc.gov/flu-forecasting/data-vis/current-week.html) opened in November for the 2025-26 season, Google began submitting weekly forecasts for every U.S. state and at all time horizons, up to four weeks in the future. Late last year Google also joined CDC’s year-round live forecasts for state-level [COVID-19 hospitalizations](https://www.cdc.gov/cfa-modeling-and-forecasting/covid19-data-vis/index.html?tab=1), as well as CDC’s recently launched hub for forecasting [RSV](https://www.cdc.gov/cfa-modeling-and-forecasting/rsv-data-vis/?tab=1). Public leaderboards for [flu](https://reichlab.io/flusight-dashboard/eval.html) and [COVID-19](https://reichlab.io/covidhub-dashboard/eval.html) run by [Nicholas Reich](https://www.umass.edu/public-health-sciences/about/directory/nicholas-reich), a biostatistics professor at the [University of Massachusetts Amherst](https://www.umass.edu/) and consultant on this project, show that Google has been performing at or near the top of both leaderboards during the time they have been submitting forecasts to each project (see figure). Although there is no public leaderboard for RSV, internal analyses show a similarly strong performance.

An AI-powered tool that can meet or exceed the forecasting accuracy of leading public health agency tools promises huge public health benefit for tracking newer conditions and in broader locations, democratizing access to computational modeling for epidemiology for a wider range of infections and geographies.

![ERAapp1_Forecasts](https://storage.googleapis.com/gweb-research2023-media/images/ERAapp1_Forecasts.width-1250.png)

***Left:*** *The graphs show Google’s forecasted hospitalizations across California for flu, COVID-19 and RSV starting in November 2025. The black line shows actual hospitalizations.* ***Right:****Forecasts are ranked based on their* [*Weighted Interval Score*](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1008618)*, a measure of forecast accuracy, computed on the log-transformed observed values. Google's forecasts are shown in pink. CDC-developed forecasts are shown as black bars, and other research groups are gray.*

## Cosmology: Cosmic strings and gravitational energy radiation

[Cosmic strings](https://www.ebsco.com/research-starters/physics/cosmic-strings) are theoretical defects in the fabric of spacetime, believed to have formed in the early universe and predicted to emit gravitational radiation. Calculating the spectrum of this emitted energy is an unsolved problem, largely because the governing equations contain singularities — mathematical points where values approach infinity and traditional models break down. Last fall, a [paper](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf) used OpenAI’s GPT-5 to find a [partial solution](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf#page=38) for the gravitational energy radiating from cosmic strings, but only for the simplest case of a square loop where the angle α = π/2, or 90 degrees. A unified exact solution — a single, complete mathematical formula that solved the integral perfectly — remained an open problem.

To address this, we combined ERA with [Gemini Deep Think](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/). By systematically exploring mathematical techniques capable of navigating these singularities, we successfully derived six general solutions and a concise formula for the asymptotic limit, which we [shared](https://arxiv.org/abs/2603.04735) in March. This illustrates the powerful potential of pairing ERA with advanced LLMs to unlock precise, novel solutions at the frontier of cosmology.

play silent looping video pause silent looping video

unmute video mute video

*A computer simulation of cosmic strings in an expanding universe. The number in the lower right corner (e.g., 0.3654) is the* [*Hubble radius*](https://en.wikipedia.org/wiki/Hubble_volume)*, the size of the observable universe. White strings are longer than the observable universe. Red and yellow loops, like one at the upper right, are features that can pinch off of strings, oscillate, merge, and collapse, releasing gravitational energy that should be observable. Credit:* [*Chris Ringeval*](https://commons.wikimedia.org/wiki/File:Cosmic_strings_evolution_during_the_expansion_of_the_Universe.webm#file)

## Climate and sustainability: Using weather satellites to monitor CO2

Regular observations of carbon dioxide (CO2) began at Hawaii’s [Mauna Loa Observatory](https://gml.noaa.gov/obop/mlo/) in the late 1950s, yielding the iconic [Keeling Curve](https://keelingcurve.ucsd.edu/) that documents rising global CO2 concentrations in Earth’s atmosphere. Mapping human greenhouse gas emissions and understanding how plants, trees, soils and oceans absorb those emissions requires us to track how CO2 varies across regions and over time. Current space-based CO2 sensors, like NASA’s [Orbiting Carbon Observatory-2](https://ocov2.jpl.nasa.gov/) (OCO-2) were designed to make high-precision observations, but they only map a tiny fraction of the Earth’s surface and return to each location just once every 16 days. Geostationary satellites, such as the [GOES East](https://en.wikipedia.org/wiki/Geostationary_Operational_Environmental_Satellite) satellite designed to support weather forecasting, orbit the Earth from a much higher altitude and can scan an entire hemisphere every 10 minutes. However, none of the existing geostationary satellites were designed to map CO2.

Google researchers used ERA to develop a single-pixel, physics-guided neural network to distill a column-averaged CO2 signal from the existing GOES East observations. To do so, the model combines data from [16 wavelength bands](https://www.goes-r.gov/spacesegment/abi.html) from GOES-East with lower-troposphere meteorology, solar angles, and day of the year. After training on the sparse observations from OCO-2 and [OCO-3](https://ocov3.jpl.nasa.gov/), the model was then able to derive estimates of column-averaged CO2 everywhere and every 10 minutes.

[Research](https://www.nies.go.jp/soc/doc/IWGGMS-21/oral/3.03_sonabend_public.pdf) shared at the [International Workshop on Greenhouse Gas Measurements from Space](https://www.nies.go.jp/soc/en/events/iwggms21/) shows that the AI-developed model is able to leverage the high spatial and temporal density of the GOES East observations to track column-averaged CO2 with unprecedented spatial and temporal resolution. Comparisons against independent data from additional years of OCO-2 observations, and from the ground-based [total column carbon observing network](https://www.tccon.caltech.edu/), confirm the model’s ability to capture real CO2 variability.

These results show how an AI algorithm can extract additional value from existing observational instruments, especially for resource-intensive satellite research missions. This project is among several questions related to climate and greenhouse gases that Google researchers are exploring using ERA.

![ERAapp3_CO2](https://storage.googleapis.com/gweb-research2023-media/images/ERAapp3_CO2.width-1250.png)

*Atmospheric CO**2**concentration over the Los Angeles area on October 18, 2024, as seen from GOES-East (****left****) and the Orbiting Carbon Observatory-2 (****right****). The AI-developed model on the left takes GOES-East weather satellite data and combines it with other information to estimate column-averaged CO**2**concentration every 10 minutes at all locations to reveal spatial patterns of urban CO**2**emissions. The panel on the right shows the limited OCO-2 observations available for that same day.*

## Neuroscience: Discovering mechanisms of neural circuits

Although we can now map tens of thousands of neurons in living brains, untangling the [functional circuits](https://en.wikipedia.org/wiki/Neural_circuit) is the next step. Google researchers used ERA to tackle this challenge in both real and simulated zebrafish, a popular model organism for studying how a vertebrate detects stimuli, processes information and responds. In natural settings, light passing through ripples on the water’s surface creates patterns of light and dark stripes on the seafloor or riverbed. Zebrafish have evolved to instinctively respond to changes in those stripes in order to stay in shallow water and avoid getting swept away.

In a [new study](https://arxiv.org/abs/2602.04492), we looked at the zebrafish neural circuit corresponding to this environmental stimulus. We provided ERA with the wiring diagram of [simZFish](https://www.science.org/doi/10.1126/scirobotics.adv4408), a simplified zebrafish body and brain simulator. Guided by this information — revealing what cellular connections exist, but omitting the mathematical rules that govern them — ERA was able to propose circuits that connect stimulus to neural activity to motor response. Testing these AI-hypothesized circuits against new visual stimuli showed that they were not just statistical shortcuts, but accurate neural mechanisms that generalize to other, similar situations.

![ERAapp4_Zebrafish](https://storage.googleapis.com/gweb-research2023-media/images/ERAapp4_Zebrafish.width-1250.png)

***a:****the experiment in which a simulated zebrafish responds to stripes.* ***b:****ERA iteratively builds and tests models to discover the underlying neural circuits.* ***c:****a comparison of effective connectivity matrices showing how neurons influence each other (blue = inhibitory, red = excitatory). The right panel compares the actual mechanisms of the simulation against AI models built with and without the structural information, demonstrating that the guided search successfully recovers the ground truth.*

This builds on results from the [preprint](https://research.google/blog/accelerating-scientific-discovery-with-ai-powered-empirical-software/), which showed that AI-developed models could outperform baseline methods at predicting the activity of over 70,000 neurons captured in the Zebrafish Activity Prediction Benchmark, [ZAPBench](https://research.google/blog/improving-brain-models-with-zapbench/), a dataset of neural activity from experiments that mimic typical environmental stimuli.

While ZAPBench proved ERA's ability to find state-of-the-art predictive solutions, the simulated environment reveals how it can go beyond black-box modeling. Equipped with structural information, ERA discovered interpretable, mechanistically accurate solutions, providing a powerful blueprint for addressing scientific grand challenges in living brains.

## Conclusion: AI-assisted science

These four projects are among a growing list of results that show how LLM-backed systems can advance science and accelerate the pace of discovery. These examples represent a range of fields and also types of problems, from theoretical math to data forecasting to analyzing data from observational instruments and simulation output. They also showcase the potential for AI-enabled science to solve open problems, democratize access to computational modeling, and maximize the utility of existing observational data. We’re excited about the progress being unlocked by ERA and other Google tools — including [co-scientist](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/) and [PAT](https://research.google/blog/gemini-provides-automated-feedback-for-theoretical-computer-scientists-at-stoc-2026/) — designed to accelerate scientific discovery.

## Acknowledgments

*We’d like to thank our collaborators on developing* [*ERA*](https://research.google/blog/accelerating-scientific-discovery-with-ai-powered-empirical-software/)*, and all the scientists who are among the early adopters. The epidemiological forecasting work is led by Zahra Shamsi, Sarah Martinson, Nicholas Reich, Martyna Plomecka, and Brian Williams. The cosmological paper is authored by Michael Brenner, Vincent Cohen-Addad, and David Woodruff. The research on carbon dioxide monitoring is led by Aarón Sonabend-W, Sean Campbell, Renee Johnston, Vishal Batchu, Carl Elkin, Christopher Van Arsdale, John Platt, and Anna Michalak. The paper on neural circuits was authored by Jan-Matthis Lückmann, Viren Jain, and Michał Januszewski. We also acknowledge leadership support from John Platt, Michael Brenner, Lizzie Dorfman, Vip Gupta, Alison Lentz, Erica Brand, Katherine Chou, Ronit Levavi Morad, Yossi Matias, and James Manyika.*

- Labels:
- Data Mining & Modeling
- General Science
- Generative AI
- Machine Intelligence

## Quick links

- ERA blog post
- ERA paper
- FluSight Forecast Hub
- Covid-19 Forecast Hub
- Cosmology paper
- CO2 presentation
- Neuroscience paper

×

❮

❯

![ERAapp1_Forecasts](https://storage.googleapis.com/gweb-research2023-media/original_images/ERAapp1_Forecasts.png)

![ERAapp3_CO2](https://storage.googleapis.com/gweb-research2023-media/original_images/ERAapp3_CO2.png)

![ERAapp4_Zebrafish](https://storage.googleapis.com/gweb-research2023-media/original_images/ERAapp4_Zebrafish.png)
