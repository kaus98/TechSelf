---
title: "Research@ 2026: 10 ways we're amplifying human ingenuity"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/research-2026-10-ways-were-amplifying-human-ingenuity/"
author: ""
published: "2026-10-14"
fetched_at: "2026-12-15T11:06:02+00:00"
tags: []
---

# Research@ 2026: 10 ways we're amplifying human ingenuity

_Original: https://research.google/blog/research-2026-10-ways-were-amplifying-human-ingenuity/_

play silent looping video pause silent looping video

unmute video mute video

October 14, 2026

Yossi Matias, Vice President, Google & GM, Google Research

Update • oct 20, 2026

Since the initial release of this post, Synaptics launched the Synaptics Astra SR200 Series Edge AI chip, built using our co-designed open-source Coral NPU.

Today, at our flagship Research@ event, we're sharing research breakthroughs that amplify human ingenuity. From planetary intelligence to advanced medical workflows, we’re putting capabilities once out of reach in the hands of people worldwide. Here are 10 highlights.

## Quick links

- Earth AI for public health
- News from Google collection
- Earth AI technical report
- Deep Review blog

We are living through a golden age of research and scientific discovery. For the scientists and researchers at Google Research, the opportunity extends beyond pioneering breakthroughs. We’re also building and sharing robust tools that empower the global ecosystem. AI acts as an amplifier of human ingenuity, creating the conditions for curiosity and rigorous inquiry to flourish.

Today, at our Research@ event in Mountain View, we are demonstrating how we put never-before-possible insights and capabilities into the hands of doctors, scientists, developers, public health officials, and others.

Here are 10 highlights:

## 1. Google Earth AI enables planetary intelligence for organizations and society

Addressing global challenges requires accurate, real-world planetary intelligence. With [Google Earth AI](https://ai.google/earth-ai/), it becomes possible to forecast [public health threats](https://blog.google/innovation-and-ai/technology/health/google-earth-ai/), [accelerate](https://www.youtube.com/watch?v=SlIR1_DS54Y) clean energy investments, provide [businesses](https://www.wpp.com/en/news/2026/04/wpp-bridges-the-gap-between-digital-marketing-and-physical) with foresight, and more. Today, we’re expanding [early access](https://forms.gle/3kp1t9zq7BqvYxwNA) and inviting partners to explore three new ways to access Google Earth AI’s [new, experimental capabilities](https://research.google/blog/putting-earth-ai-to-work-geospatial-agents-for-our-planets-biggest-challenges/):

- Conducting deeper geospatial analysis as part of an early access experimental feature in Google Earth.
- Generating risk assessments and forecasting different scenarios via our planetary prediction engine.
- Integrating our Geospatial Reasoning agent skills directly into custom workflows via an experimental agent-to-agent API, provides developers with programmatic access to core features like satellite imagery parsing, routing and demographic embeddings.

We’re also announcing the integration of [Google Dataset Search](https://datasetsearch.research.google.com/) for querying from more than 100 million public datasets, and [TimesFM](https://research.google/blog/timesfm-3-a-zero-shot-foundation-model-for-multivariate-forecasting/) for planetary nowcasting and forecasting iterations. All these capabilities are powered by over 70 geospatial tools including planetary foundation models like [Remote Sensing Foundation Model](https://research.google/blog/geospatial-reasoning-unlocking-insights-with-generative-ai-and-multiple-foundation-models/) (RSFM) and [Population Dynamics Foundation Model](https://research.google/blog/insights-into-population-dynamics-a-foundation-model-for-geospatial-inference/) (PDFM). They are validated by empirical benchmarks detailed in today’s [Earth AI Technical Report](https://arxiv.org/abs/2610.15750). They enable developers, health leaders and enterprise teams to automate complex geospatial workflows.

To further support social impact efforts,[Google.org](http://google.org/) is providing $10 million in funding to organizations working on crisis resilience and public health. This includes $2 million to [The Milken Institute](https://milkeninstitute.org/) to unlock infrastructure bottlenecks for affordable housing, clean energy, broadband, safe water systems, and other essential infrastructure.

![Three aerial cityscape panels featuring public health dashboard cards: MMR coverage, Dengue cases forecast, and Cholera emergence zones.](https://storage.googleapis.com/gweb-research2023-media/images/PDFMPublicHealth1-hero.width-1250.jpg)

[*Google Earth AI*](https://ai.google/earth-ai/)*’s geospatial foundation models are being used to help predict disease outbreaks and enable public health teams to take proactive, preventive action.*

## 2. Multi-agent orchestration helps scientists build on existing knowledge

Existing literature offers a great source of knowledge for driving new scientific discoveries. We built a multi-agent orchestrator, enabling scientists to reproduce previous methods and analyses and then apply them in new settings to tackle important research challenges. As an example, this helped researchers apply a new methodology for solving inverse design problems in fluid mechanics to the design of urinary catheters. They discovered catheter designs that, in simulation, were better at preventing bacterial infections.

This complements our existing tools to accelerate scientific workflows. [Empirical Research Assistance](https://research.google/blog/empirical-research-assistance-era-from-nature-publication-to-catalyzing-computational-discovery/) enables scientists to generate and test thousands of code variations in parallel, and has helped researchers [produce results](https://research.google/blog/four-ways-google-research-scientists-have-been-using-empirical-research-assistance/) from biology to cosmology to economics. [Co-Scientist](https://deepmind.google/blog/co-scientist-a-multi-agent-ai-partner-to-accelerate-research/), built in collaboration with Google DeepMind, is a multi-agent tool that can generate novel hypotheses and has already helped partners, like researchers at Stanford University, [uncover](https://pubmed.ncbi.nlm.nih.gov/40946179/) repurposed medicines to fight liver fibrosis.

## 3. Deep Review helps authors improve the clarity and accuracy of technical documents

Thorough peer review is a core part of the scientific method. We created [Deep Review](https://research.google.com/deepreview/deepreview), an [agentic system](https://research.google/blog/analyzing-technical-documents-with-deep-review) that provides rigorous verification across complex documents. This is particularly important as AI is increasingly being used to help experts draft technical documents. Many Google researchers and external authors have already used an early version of this system to review over 16,000 research publications submitted to top-tier computer science conferences. It helps with the heavy cognitive lifting by checking logical consistency and grounding facts, while scientists maintain authority over creative direction. Today, we’re expanding access to Deep Review to the general public to help people verify a variety of technical documents from legal agreements to financial reports.

![DeepReviewOverview](https://storage.googleapis.com/gweb-research2023-media/images/DeepReviewOverview.width-1250.png)

*System architecture showing the four-stage pipeline.*

## 4. Next-gen Edge AI chip enables manufacturers to build the wearables of tomorrow

With the rise of wearable devices, hardware manufacturers need the tools to develop efficient edge applications to meet the high expectations of customers for all-day performance. Earlier this year, we launched the first [Coralboard from Synaptics](http://developers.google.com/coral/products), using Google’s [Coral NPU](https://research.google/blog/coral-npu-a-full-stack-platform-for-edge-ai/) accelerator core. It enables AI and ML engineers to rapidly prototype and build devices. On October 20th, Synaptics launched the [Synaptics Astra SR200 Series](http://www.synaptics.com/sr200), their next-gen, low power Edge AI chip, which includes our co-designed open source Coral NPU. The chip delivers greater efficiency and performance for design engineers building the next generation of smart glasses and watches, connected cameras, streamers, and industrial vision and voice systems.

![SynapticsSR](https://storage.googleapis.com/gweb-research2023-media/images/R2026_SynapticsSR.width-1250.png)

*The new low-power Edge AI chip from Synaptics, as displayed next to a coin for its relative size.*

## 5. TimesFM and TabFM transform how businesses work with numbers

While language models excel with text, business and operational decisions also rely on numbers. [TimesFM](https://research.google/blog/timesfm-3-a-zero-shot-foundation-model-for-multivariate-forecasting/) and [TabFM](https://research.google/blog/introducing-tabfm-a-zero-shot-foundation-model-for-tabular-data/) are foundational models engineered specifically to reason over raw numerical distributions — time-series streams (data that changes over time) and structured tabular data (like spreadsheets). Both models deliver accurate predictions out of the box with zero training. They rank at the top of leading public benchmarks in their fields and are available to all Cloud BigQuery users. Today, we are announcing our upcoming integration of these models into [Gemini for business](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026?e=48754805). Soon, business owners, analysts, operation leads or coordinators can forecast trends like product sales or hospital bed capacity, based on complex operational tables and millions of rows of data. Sensitive data stays safely within an organization’s perimeter, and people get the answers they need in seconds.

![Time series line chart displaying sales forecast with promotion covariate spikes highlighted across the prediction window.](https://storage.googleapis.com/gweb-research2023-media/images/TimesFM3_PromotionsGraph.width-1250.png)

*TimesFM-3's multivariate forecast helps to anticipate sales lift for a business on planned promotion days in the future.*

## 6. MedGemma enables innovators to build and deploy health AI applications

[MedGemma](https://research.google/blog/next-generation-medical-image-interpretation-with-medgemma-15-and-medical-speech-to-text-with-medasr/), [published](https://www.nature.com/articles/s41591-026-04626-w) last week in [*Nature Medicine*](https://www.nature.com/nm/), has been downloaded more than 10 million times by more than 65,000 unique innovators. It serves as an open foundation for developers building [specialized applications](https://blog.google/innovation-and-ai/technology/health/medgemma-global-healthcare/). Developers have adapted it to meet the needs of their local communities, from enabling faster triage in overcrowded clinics to screening for [eye disease](https://developers.google.com/health-ai-developer-foundations/showcase/visilant) and [cervical cancer](https://developers.google.com/health-ai-developer-foundations/showcase/dawamom).

As developers fine-tune MedGemma for more specialities and care settings, we’re pushing the frontier of open health AI. Our latest research advances MedGemma with tool use, so it can draw on available health records and other applications clinicians rely on. We’re exploring new modalities like mammography, ultrasound and electrocardiograms. Early signs point to substantial gains in capabilities, such as answering clinical questions and interpreting radiology scans, skin images and pathology slides. With these advances, we hope to expand what innovators can build, bringing effective healthcare to more communities around the world.

## Watch the film

[Link to Youtube Video](https://www.youtube.com/watch?v=sZ2n50YV5kI)

## 7. AMIE study advances the frontier of how conversational AI can support patients and clinicians

With our research on [AMIE](https://goo.gle/amie), we’re exploring the use of AI in clinical reasoning and conversations, to understand how it could empower clinicians and strengthen the patient-clinician relationship. Our research this year in [*Nature*](https://www.nature.com/articles/s41586-026-10764-5) advanced AMIE’s capabilities beyond initial diagnosis toward long-term disease management, and in [*Nature Medicine*](https://www.nature.com/nm/)*,* we [showed](https://www.nature.com/articles/s41591-026-04371-0) how it can reason across multimodal data like medical images and lab results.

Our [new study](https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(26)01535-7/abstract) in [*The Lancet*](https://www.thelancet.com/journals/lancet/home) offers a promising look into how its capabilities could come to life in real-world clinical settings. At [Beth Israel Deaconess Medical Center](https://bidmc.org/), 98 patients safely consulted AMIE ahead of urgent care visits, and clinicians reported that the AI summaries helped them prepare in 75% of cases. We’re also advancing AMIE’s multimodal capabilities towards [real-time video consultations](https://research.google/blog/advancing-amie-towards-expert-level-audio-visual-clinical-consultations/) and have embarked on a [nationwide randomized study](https://research.google/blog/collaborating-on-a-nationwide-randomized-study-of-ai-in-real-world-virtual-care/) of AI in real-world virtual care settings in partnership with [Included Health](https://includedhealth.com/).

AMIE is part of a rigorous research journey going back to our landmark [MedPalm](https://sites.research.google/gr/med-palm/) paper, and it’s still early days.

## Watch the film

[Link to Youtube Video](https://www.youtube.com/watch?v=f3jK_SsHcAw)

## 8. Groundsource makes it possible for researchers to predict natural disasters

AI can help us [predict disasters](https://sustainability.google/files/crisis-resilience-white-paper/) with greater accuracy and lead time, giving communities a better chance to prepare and save lives. We’ve been making progress towards our crisis resilience [north star](https://blog.google/innovation-and-ai/technology/research/helping-communities-prepare-for-natural-disasters/): a world where no one is surprised by a natural disaster.

Take [flood forecasting](https://sites.research.google/gr/floodforecasting/). Our [global hydrologic model](https://www.nature.com/articles/s41586-024-07145-1), published in [*Nature*](https://www.nature.com/), allows us to provide reliable river forecasts up to 7 days in advance covering more than 2 billion people in over 150 countries for the most significant and impactful riverine floods. Yet just one year ago, predicting flash floods still seemed out of reach. [Groundsource](https://blog.google/innovation-and-ai/technology/research/gemini-help-communities-predict-crisis/) is our recent [AI-powered methodology](https://research.google/blog/introducing-groundsource-turning-news-reports-into-data-with-gemini/) that turns publicly available information about crises into high-quality historical datasets, allowing researchers to build more accurate predictive models.

We first applied Groundsource with Gemini to analyze flood-related news reports and created a structured dataset with over 2.6 million flood events. This dataset helped us overcome a lack of ground-truth data for [flash floods](https://research.google/blog/protecting-cities-with-ai-driven-flash-flood-forecasting/) and train a new model that can predict the likelihood of flash flooding in urban areas up to 24 hours in advance. The dataset is now part of the Google Earth AI collection and we've made it [openly available](https://doi.org/10.5281/zenodo.18647053) to help scientists conduct further analysis and research.

![Groundsource2_Map](https://storage.googleapis.com/gweb-research2023-media/images/Groundsource2_Map.width-1250.png)

*A global map showing the density of flood events in Groundsource. Red dots indicate floods from GDACS.*

## 9. Learning interactives give teachers the ability to create custom, guided simulations

With generative UI, we can go beyond static outputs to dynamically generate functional, interactive software. Our[research experiment](https://research.google/blog/the-future-of-practice-enabling-teachers-to-create-learning-interactives-with-generative-ui/) explores this in the domain of education. We fine-tune [generative UI](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/) with pedagogical guardrails to enable teachers to create custom, guided STEM simulations tailored to their curriculum. The [sample library](http://research.google.com/p/learning-interactives) features over 30 AI-generated learning interactives, all vetted by teachers, for middle and high school physics, chemistry, biology, and math. Schools can sign up to the [Google for Education Pilot Program](https://edu.google.com/pilot/) to share feedback. This will help us improve the simulations and develop more for public use, making practice far more interactive and engaging.

play silent looping video pause silent looping video

unmute video mute video

## 10. Play with Putty facilitates collaborative, real-time prototyping for teams

[Play with Putty](https://labs.google/playwithputty) allows teams to build and prototype together in a shared environment without breaking their creative flow. It demonstrates what’s possible as AI models become more efficient and capable of generating entire interfaces from natural language prompts. People can interact directly with any part of the interface, while multi-player editing supports seamless, real-time collaboration. We first designed Play with Putty to empower our researchers and teams across Google to prototype together — for example, exploring new solutions and visualizations with Google Earth AI. We’ve since opened up the waitlist on Google Labs to bring the joy of human collaboration to teams using AI everywhere.

![R@2026-PlaywithPutty](https://storage.googleapis.com/gweb-research2023-media/original_images/R2026-PlaywithPutty.gif)

These 10 updates highlight recent progress from our extensive research portfolio across [many domains](https://research.google/blog/google-research-2025-bolder-breakthroughs-bigger-impact/). Technology succeeds when we amplify human ingenuity. In this golden age of research and scientific discovery, the opportunity is greater than ever — to pioneer breakthroughs and share tools that empower others, in collaboration with many. We’re excited about the journey ahead.

- Labels:
- General Science
- Generative AI
- Health & Bioscience

## Quick links

- Earth AI for public health
- News from Google collection
- Earth AI technical report
- Deep Review blog

×

❮

❯

Three aerial cityscape panels featuring public health dashboard cards: MMR coverage, Dengue cases forecast, and Cholera emergence zones.

![DeepReviewOverview](https://storage.googleapis.com/gweb-research2023-media/original_images/DeepReviewOverview.png)

SynapticsSR

Time series line chart displaying sales forecast with promotion covariate spikes highlighted across the prediction window.

![Groundsource2_Map](https://storage.googleapis.com/gweb-research2023-media/original_images/Groundsource2_Map.png)

![R@2026-PlaywithPutty](https://storage.googleapis.com/gweb-research2023-media/original_images/R2026-PlaywithPutty.gif)
