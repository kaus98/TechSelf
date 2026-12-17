---
title: "A New Era of Discovery: Google Research at I/O 2026"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/a-new-era-of-innovation-google-research-at-io-2026/"
author: ""
published: "2026-05-28"
fetched_at: "2026-12-16T20:36:20+00:00"
tags: []
---

# A New Era of Discovery: Google Research at I/O 2026

_Original: https://research.google/blog/a-new-era-of-innovation-google-research-at-io-2026/_

![A New Era of Discovery: Google Research at I/O 2026](https://storage.googleapis.com/gweb-research2023-media/original_images/GR_at_IO_hero.png)

May 28, 2026

Yossi Matias, Vice President, Google & GM, Google Research

At Google I/O 2026 last week, Google teams showcased our most advanced technologies for users, developers and researchers. Here are some highlights from Google Research this year, often tapping into years-long efforts to realize the magic cycle of research.

## Quick links

This year’s breakthroughs at [Google I/O](https://www.youtube.com/watch?v=wYSncx9zLIU) reflect a new bold agentic era. With models that are more powerful than ever and an agentic coding platform, we’re making Google products substantially more helpful for everyone while transforming how researchers tackle the most pressing scientific and societal challenges. As research translates into tangible, real-world impact, we’re turning AI and technology into an amplifier of human ingenuity.

Here are a few key highlights from Google Research, done in close collaboration with many teams across Google and global partners.

## Towards a new era of scientific discovery

AI is enabling a new era of scientific discovery. Google is building advanced AI-based tools designed to accelerate progress for the global scientific community. Our foundational technology is empowering researchers worldwide to drive breakthroughs across domains using the scientific method from hypothesis generation to computational experimentation. At I/O, we announced [Gemini for Science](https://blog.google/innovation-and-ai/technology/research/gemini-for-science-io-2026) which is built with our foundational research, including Empirical Research Assistance (ERA) and Co-Scientist — both published in *Nature* last week.

[Empirical Research Assistance](https://research.google/blog/accelerating-scientific-discovery-with-ai-powered-empirical-software/) (ERA) is a research coding system developed to help scientists write expert-level empirical software. Last week’s ERA [publication](https://www.nature.com/articles/s41586-026-10658-6) in *Nature* followed months of [collaboration](https://research.google/blog/empirical-research-assistance-era-from-nature-publication-to-catalyzing-computational-discovery/) with academic partners to explore the system’s real-world applications. ERA has helped [accelerate discoveries](https://research.google/blog/four-ways-google-research-scientists-have-been-using-empirical-research-assistance/) from neuroscience to cosmology. Our latest results include predicting [hospital admissions for respiratory illnesses](https://arxiv.org/abs/2605.16238) and forecasting [seasonal runoff](https://arxiv.org/abs/2605.16178) across California's river basins. These are available in our new [GitHub directory](https://github.com/google-research/era/tree/main/era_applications). They signal the power of AI to unlock deeper insights with compute and accelerate discovery.

![Flowchart showing how a prompt guides an LLM to generate a tree of candidate code solutions for improvement.](https://storage.googleapis.com/gweb-research2023-media/images/ERAapp_Hero.width-1250.png)

*Given a well-defined problem and a scoring system, Empirical Research Assistance (ERA) acts as a code-optimizing research engine. ERA proposes new concepts, writes code and evaluates the results. It then searches and iterates through thousands of code variants, using tree search to optimize performance.*

[Co-Scientist](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/) is a multi-agent system based on Gemini which works as a collaborative AI partner. Our foundational research on Co-Scientist was [published](https://www.nature.com/articles/s41586-026-10644-y) last week in *Nature* along with a [blog](https://deepmind.google/blog/co-scientist-a-multi-agent-ai-partner-to-accelerate-research/) highlighting testimonials from researchers. Our previous research and [validation](https://www.cell.com/cell/fulltext/S0092-8674(25)00973-0) [papers](https://arxiv.org/abs/2502.18864) demonstrate how researchers are using Co-Scientist to tackle some of the most pressing scientific challenges, from [antimicrobial resistance](https://www.cell.com/cell/fulltext/S0092-8674(25)00973-0) to [plant immunity](https://www.biorxiv.org/content/10.64898/2026.05.03.722499v1) and [liver fibrosis](https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/advs.202508751).

play silent looping video pause silent looping video

unmute video mute video

*An overview of the Co-scientist. It uses a coalition of specialized agents who iteratively generate, evaluate, and refine hypotheses.*

[Gemini for Science](https://blog.google/innovation-and-ai/technology/research/gemini-for-science-io-2026) is a suite of [experimental tools](http://labs.google/science) designed to expand the scale and precision of scientific exploration — developed in close collaboration with teams from Google Cloud, Google DeepMind and Google Labs. One of the new tools in Gemini for Science, [Computational Discovery](https://labs.google/science/), is an agentic research engine built with ERA and [AlphaEvolve](https://deepmind.google/blog/alphaevolve-impact/?utm_source=keyword&utm_medium=referral&utm_campaign=geminiforscience&utm_content=scienceblog). The Computational Discovery prototype generates and scores thousands of code variations in parallel, enabling scientists to rapidly test multiple hypotheses and novel modeling approaches that would take months to explore manually.

With millions of papers published annually, synthesizing all the scientific literature has become a monumental challenge. Another new tool, [Hypothesis Generation](https://labs.google/science/), was built using Co-Scientist. It aims to bridge this gap by collaborating with scientists to define a research challenge and running a multi-agent “idea tournament” to generate, debate and evaluate hypotheses. To ensure scientific rigor, claims are supported by clickable citations.

Gemini for Science also features [Literature Insights](https://labs.google/science/), built with [NotebookLM](https://notebooklm.google.com/), which helps synthesize findings across scientific literature and structure the results. Plus, anyone engaged in agentic coding on platforms like [Google Antigravity](https://www.antigravity.google/) could benefit from the [Science Skills](https://github.com/google-deepmind/science-skills), a collection of agent skills that automatically allow researchers to perform complex workflows like structural bioinformatics and genomic analyses in minutes rather than hours.

We are gradually opening access to these tools and partnering with the global scientific community to responsibly advance science. To register your interest, visit [labs.google/science](http://labs.google/science).

As part of our broader efforts to work with the ecosystem and foster access to our latest experiments, we’re also piloting tools for agentic peer review and scientific validation. Leading scientific conferences like ICML, STOC and NeurIPS are exploring our [Paper Assistant Tool](https://research.google/blog/gemini-provides-automated-feedback-for-theoretical-computer-scientists-at-stoc-2026/?utm_source=keyword&utm_medium=referral&utm_campaign=geminiforscience&utm_content=scienceblog) (PAT). Across these venues, PAT reviewed over 10,000 papers in an experimental capacity — helping many authors identify critical theoretical gaps or run entirely new experiments based on the AI tool's feedback.

We’re also [accelerating mathematical and scientific discovery with Gemini Deep Think](https://deepmind.google/blog/accelerating-mathematical-and-scientific-discovery-with-gemini-deep-think/) with advanced agentic reasoning. In collaboration with mathematicians, physicists, and computer scientists, we [recently solved](https://arxiv.org/abs/2602.03837) expert-level open research problems, including previously unsolved deadlocks in networks puzzles, settling a decade-old optimization conjecture, explaining machine learning optimization anomalies, upgrading economic theory for auctions, and resolving physics singularities in cosmic strings.

In the hands of scientists and researchers, these new types of AI based technologies could change how research is done and catalyze a new era of discoveries.

## Advancing Health with AI

AI can be instrumental in helping people live longer, healthier lives. For years, we’ve been advancing AI research to address healthcare challenges, working closely with healthcare providers, scientists, public officials and academics to bring [our clinical research to real-world care settings](https://research.google/blog/google-research-at-the-check-up-from-healthcare-innovation-to-real-world-care-settings/) and ensure that our innovations are safe and helpful.

One area we’ve been researching is how AI can best support people throughout their health and wellness journeys, from learning about symptoms and preparing for a doctor’s visit, to making sense of their medical records — a journey that starts before people ever see a doctor and extends long after. Our foundational research is enabling the new [Google Health app](https://blog.google/products-and-platforms/products/google-health/google-health-app/) and the [Google Health Coach](https://blog.google/products-and-platforms/products/google-health/google-health-coach/). Last week, we began the rollout of Google Health app to all existing Fitbit users, enabling eligible users to have personalized, holistic, adaptive coaching.

This builds on our multi-year research effort, including research on how a [personal health LLM](https://www.nature.com/articles/s41591-025-03888-0) could help with [sleep and fitness](https://research.google/blog/advancing-personal-health-and-wellness-insights-with-ai/). Our latest research includes [Symptom AI](https://arxiv.org/abs/2605.04012), an investigational tool designed to study how AI can help reason about conversational data salient to a user’s symptoms. In a randomized consented research study via the Fitbit app, 13,917 participants interacted with experimental AI agents, capturing real world diverse communication styles and a realistic distribution of illnesses. In a blind comparison on a cohort of study participants, independent clinicians reviewed the same conversations and preferred Symptom AI’s differential diagnoses about twice as often as those from other clinicians. In our [Plan for Care](https://sail.health/wp-content/uploads/2026/05/Tan-LLM-powered-agents-help-patients-prepare-for-their-health-care-visits-poster.pdf) pilot research study, we examined how 1,779 participants used our system to prepare for their doctor's visit. When compared with baseline models, 15% more users felt better prepared and 13% more users felt confident that they could make the most of their visit. In our [Personal Health Record](https://arxiv.org/abs/2605.18937) (PHR) research, we evaluated the impact of PHR data in model context on answer quality and found that both auto-raters and clinicians judged the AI responses to be significantly more helpful.

![Forest plot comparing mean helpfulness rating scores for three PHR context levels between Autorater and Clinician raters.](https://storage.googleapis.com/gweb-research2023-media/images/GR_at_IO_PHR_final.width-1250.png)

*Results from AI and clinician raters for helpfulness of AI responses when provided PHR context. Note that the raters (both AI and clinicians) are ‘oracles’ with access to the simulated user’s PHR context; in other words these oracles know the simulated user’s historical health context and can use that information to assess the AI response.*

Another significant research effort is around the potential of AI in clinical settings. In two previous *Nature* publications, we showed how [AMIE](https://goo.gle/amie) — a research multi-agent system developed by Google Research and Google DeepMind — can [interpret](https://www.nature.com/articles/s41586-025-08869-4) and [reason](https://www.nature.com/articles/s41586-025-08866-7) about complex cases and medical conversational data. In new research [published](https://www.nature.com/articles/s41591-026-04371-0) last week in *Nature Medicine*, we showcase its capabilities across multimodal data, including medical histories, lab results, and complex medical images. To evaluate the utility of the system in realistic settings, we’re [collaborating](https://research.google/blog/exploring-the-feasibility-of-conversational-diagnostic-ai-in-a-real-world-clinical-study/?_gl=1*1rozyvb*_ga*MTczMjU4MzQwLjE3NjYwNzc5MzY.*_ga_555M0HD8FP*czE3Nzk4NDgzMjMkbzkkZzEkdDE3Nzk4NDk4MDckajQ0JGwwJGgw) with [Beth Israel Deaconess Medical Center](https://www.bidmc.org/) to test how the system can help reduce the burden of real-time history-taking before a patient’s visit. We’ve also partnered with [Included Health](https://includedhealth.com/) to launch a [first-of-its-kind](https://research.google/blog/collaborating-on-a-nationwide-randomized-study-of-ai-in-real-world-virtual-care/), national-scale study to evaluate AI-driven telehealth care.

Advancing healthcare is a global effort. We’re empowering the global healthcare developer ecosystem with [MedGemma](https://research.google/blog/next-generation-medical-image-interpretation-with-medgemma-15-and-medical-speech-to-text-with-medasr/), part of our [Health AI Developer Foundations](https://developers.google.com/health-ai-developer-foundations) suite of open-weight foundation models for developers to build upon. MedGemma is specialized for multimodal medical text, clinical reasoning and imaging comprehension. Alongside it, [MedASR](https://research.google/blog/next-generation-medical-image-interpretation-with-medgemma-15-and-medical-speech-to-text-with-medasr/) provides specialized medical audio capabilities. These models are powering applications with a wide range of use cases, helping to democratize access to quality care. MedGemma now has more than 5M downloads to date.

## Coralboard for energy-efficient edge applications

We’re developing platforms and tools to help the hardware manufacturer ecosystem develop efficient edge applications. [Coral NPU](https://developers.google.com/coral/guides/intro) is an ML accelerator core that we developed for energy-efficient AI for edge applications like wearables and sensors. Based on open hardware, in partnership with deep silicon providers, this validated, open-source IP is available for commercial silicon integration, helping to create a standard architecture that accelerates the edge AI ecosystem.

At I/O last week, we launched the first [Coralboard from Synaptics](http://developers.google.com/coral/products), designed for AI and ML engineers as well as equipment manufacturers to rapidly prototype and build devices. The board features the [Gemma 3 270M](https://developers.googleblog.com/en/introducing-gemma-3-270m) open model and offers a rich set of hardware interfaces, including camera and display support, microphone inputs, and optional Wi-Fi / Bluetooth connectivity. Synaptics has invested in taking these solutions to market, bringing together the balance of power and performance from Coral with their Devboard intelligence.

The power of this industry-first implementation was illustrated in a unique pre-show experience: Coralboard was deployed to the Monterey Bay Aquarium for live on-device image detection of jellyfish and the movements were used to orchestrate the big screen experience. The [Synaptics](https://www.synaptics.com/company/news/google-research-and-synaptics-partner-to-showcase-immersive-edge-ai-experiences-powered-by-the-coralboard-at-google-io-2026) Coralboard will be generally available later this summer.

![Jellyfish swim across a blue digital interface divided into quadrants labeled Drums, Bass, Chords, and Melody.](https://storage.googleapis.com/gweb-research2023-media/images/GR_at_IO_Jellectronica.width-1250.png)

*Jellectronica is a generative music experiment that translates the movement of sea jellies into sound. This was used for the I/O pre-show last week, with a livestream from the Monterey Bay Aquarium. The jellies are tracked by an object detection model running on the edge, on Google’s tiny, low powered Coral NPU.*

## Predicting extreme weather

Natural disasters like tropical cyclones and floods can devastate communities and endanger lives. As part of our long-standing [crisis resilience](https://crisisresponse.google/) efforts, we’re generating accurate, AI-powered forecasts to help communities and organizations around the world stay safe and better prepare for crises.

Last year we [announced](https://deepmind.google/blog/how-were-supporting-better-tropical-cyclone-prediction-with-ai/) our partnership with the National Hurricane Center to support their forecasts with cyclone predictions from our [WeatherNext](https://deepmind.google/science/weathernext/) model, developed by teams from Google Research and Google DeepMind. At I/O, we showcased the impact of WeatherNext during the latest hurricane season. As Hurricane Melissa approached in October 2025, WeatherNext [predicted the rapid intensification](https://deepmind.google/blog/how-weathernext-helped-the-national-hurricane-center-better-predict-hurricane-melissas-historic-landfall-in-jamaica) and Jamaican landfall with high confidence five days in advance. The Met Service in Jamaica was able to notify the public in advance, helping to save lives and livelihoods.

Another recent milestone was in [urban flash flood prediction](https://research.google/blog/protecting-cities-with-ai-driven-flash-flood-forecasting/). To address a previously unsolved challenge in effective prediction due to data scarcity, we introduced [Groundsource](https://research.google/blog/introducing-groundsource-turning-news-reports-into-data-with-gemini/), a scalable novel methodology that leverages Gemini to turn 20 years of unstructured, public news reports into a high quality dataset of 2.6M records. This data enabled us to train advanced forecasting models for flash floods in urban areas. The forecasts are available on [Flood Hub](https://sites.research.google/floods/) along with our riverine flood forecasts, which now cover 2B people in 150 countries for the most significant flood events.

WeatherNext and flood forecasting models are part of [Google Earth AI](https://ai.google/earth-ai/), a collection of geospatial models and datasets, designed to transform planetary information into actionable intelligence. It is already helping enterprises, cities and nonprofits with challenges from environmental monitoring and disaster response to [supporting public health](https://blog.google/innovation-and-ai/technology/health/google-earth-ai-global-public-health/). Recent updates on Earth AI include new insights on [Roads Management](https://mapsplatform.google.com/resources/blog/roads-management-insights-expands-with-new-capabilities-for-the-public-and-private-sectors/), [Population Dynamics](https://mapsplatform.google.com/resources/blog/from-static-maps-to-geospatial-ai-announcing-population-dynamics-insights/) and [Aerial and Satellite Insights](https://cloud.google.com/blog/products/data-analytics/google-earth-ai-models-and-datasets-in-bigquery?e=48754805).

## Watch the film

[Link to Youtube Video](https://www.youtube.com/watch?v=wd5ZZV8if54)

## Improving core capabilities in Gemini

We keep advancing foundational research for generative AI. In collaboration with Google DeepMind, our work in areas spanning factuality, multilinguality and efficiency helps to advance Gemini model quality and performance, and expand global access to our products, to better meet the needs of users.

Our research on LLM factuality goes back to pioneering research on [evaluating factual consistency](https://research.google/pubs/q2-evaluating-factual-consistency-in-knowledge-grounded-dialogues-via-question-generation-and-question-answering/) in 2021 and an early [benchmark](https://arxiv.org/abs/2204.04991) in 2022. We continue to push Gemini and AI Mode forward, and publish cutting edge research to help the entire community provide factual information. We’ve published [FACTS](https://deepmind.google/blog/facts-grounding-a-new-benchmark-for-evaluating-the-factuality-of-large-language-models/) and [extended it](https://deepmind.google/blog/facts-benchmark-suite-systematically-evaluating-the-factuality-of-large-language-models/) to allow robust benchmarking of factuality in LLMs, and techniques to improve factuality, including [text-to-image,](https://arxiv.org/abs/2504.17502) [video generation,](https://arxiv.org/abs/2503.06800) [long-context](https://arxiv.org/abs/2406.13632) and [expressions of uncertainty](https://arxiv.org/abs/2505.24858).

At I/O, we saw that information journeys are becoming increasingly complex, where people engage in longer conversations to obtain what they need. This creates several challenges for LLMs, including being able to reason and analyze more relevant information in the context window, adhering to constraints that appeared early in the conversation, and using longer reinforcement learning trajectories. Google Research has pioneered work on all these challenges, and these advances fuel our Gemini models.

The new [Ask Maps](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/) feature also allows people to ask complex, longer questions in Google Maps. We partnered with Ask Maps to upgrade its evaluation framework and redefine how map helpfulness is measured. By pinpointing complex edge cases involving model reasoning and tool execution, this collaboration established a vital feedback loop — critical for continuous improvement of Ask Maps' performance. We also drove research to improve the quality of [Ask YouTube](https://blog.youtube/news-and-events/youtube-news-google-io-2026/), a new feature which helps users find videos and information easily.

Generative AI is making tools and products far more accessible, and allowing technologies to finally meet users where they are. We’ve advanced multilinguality and localization capabilities for Gemini, including the publication of a [benchmark](https://research.google/blog/eclektic-a-novel-benchmark-for-evaluating-cross-lingual-knowledge-transfer-in-llms/) which shows how LLMs operate in different languages, and in [different locations,](https://arxiv.org/abs/2604.19292) and [open sourcing data in African languages](https://blog.google/intl/en-africa/company-news/outreach-and-initiatives/introducing-waxal-a-new-open-dataset-for-african-speech-technology/), developed with the community. Our efforts helped enable the expansion of Gemini to more than 70 languages across more than 230 countries. This makes Gemini the most widely available AI assistant in the world.

Google builds its infrastructure to achieve low latency and high throughput, so that we can serve the needs of users, developers and enterprises around the world. Our research teams developed new techniques building on [speculative decoding](https://research.google/blog/looking-back-at-speculative-decoding/) — including [block verification](https://arxiv.org/abs/2403.10444) and tree-structured drafting, which intelligently explores multiple candidate continuations at once and accepts more tokens per step. Our implementation is highly optimized for Google's TPU architecture, maximizing hardware utilization to deliver substantially faster responses with no loss in quality. This work enabled the current speed of [Gemini 3.5 Flash](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/), with the same models also powering Antigravity and AI Studio.

## Creating more engaging generative experiences

Our [research](https://generativeui.github.io/) into [generative UI](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/) laid the foundations for newly announced immersive experiences in Search and in Gemini app. In Search, [new generative UI features](https://blog.google/products-and-platforms/products/search/search-io-2026/#agentic-coding) will be available for everyone this Summer. Search can build the ideal response, in the right format for the question, giving users custom experiences including simulations, graphs, trackers and dashboards. And on Gemini, users will see interactive images, timelines and embedded videos. This is now rolling out globally, with the resulting experience feeling more fluid and natural.

play silent looping video pause silent looping video

unmute video mute video

As AI opens the door to new creative possibilities, users are looking for compelling, high-quality generated videos and images. Our research teams collaborated closely with Google DeepMind to help improve [Gemini Omni](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/), Google’s new model for creating anything from any input, starting with video. We helped improve the quality of the storytelling component of generated video clips, to make them more interesting and engaging, with a particular focus on improving the quality of human expressions in generated clips.

## New era in developer productivity

[Google Antigravity 2.0](https://www.antigravity.google/), our improved agentic development platform, was launched at I/O last week. It allows users to manage multiple local agents in parallel and automate tasks. Our research teams collaborated with teams across Google to introduce /teamwork-preview [agents](https://antigravity.google/blog/google-antigravity-built-an-os) in Antigravity, showing how agents on top of the new Flash model can perform complex long-horizon software and ML engineering tasks. This heralds a new era in developer productivity and collapses multi-day engineering efforts into hours. The /teamwork-preview command workflow invokes an agent that refines the user prompt, and then, following user approval, an orchestrator takes over spawning dozens of specialized sub-agents to write, test, and debug code autonomously over extended, long-running sessions. At I/O, we demonstrated how this multi-agent system can build a [functional Operating System from scratch](https://antigravity.google/blog/google-antigravity-built-an-os), with an autonomous team of agents writing every line of code from the scheduler to the memory management to the file system. Other demos include implementing AlphaZero paper and building a competitive Go player via self-play.

play silent looping video pause silent looping video

unmute video mute video

[Open-source](https://research.google/blog/catalyzing-scientific-impact-through-global-partnerships-and-open-resources/) software and open access datasets are drivers of modern science. They are key for powering the next generation of pioneering research and products. With open models like MedGemma and open datasets like Groundsource, mentioned above, along with our tools for genomics, neuroscience and more, we ensure that innovation is a catalyst for worldwide progress. In April, Google open-sourced [Gemma V4](https://deepmind.google/models/gemma/gemma-4/) — our most advanced open model yet, purpose-built for reasoning, coding, and agentic workflows. At I/O, it was [announced](https://www.youtube.com/watch?t=42&v=aqmpZocmR8o) that Gemma V4 surpassed 100 million downloads in just one month. Our research teams launched architecture changes and training strategies, delivering higher model quality while maintaining the same efficient footprint. This means developers can run more sophisticated, autonomous agentic loops without requiring heavier compute resources.

## Innovating new privacy and data protection technologies

In a world where agents can shop and make payments on your behalf and smart glasses can see and guide you everywhere you go, earning and maintaining user trust is paramount. As AI becomes more capable, privacy and data protection are a top priority. Over the years, we’ve developed privacy-preserving technology (PPT) to keep user data safe. PPT can help drive insights from aggregate, anonymized data to improve applications, while providing strong guarantees that individual privacy is protected. For example, we partnered with Google Search to produce privacy-preserving [insights](https://blog.google/products-and-platforms/products/search/ai-mode-us-insights/) on AI Mode one-year usage, shared last week. Recent privacy innovations include privacy-preserving aggregate insight into how people use [chatbots](https://research.google/blog/a-differentially-private-framework-for-gaining-insights-into-ai-chatbot-use/) and [on-device AI](https://research.google/blog/toward-provably-private-insights-into-ai-use/), as well as improved fundamentals of [differential privacy for machine learning,](https://research.google/blog/differentially-private-machine-learning-at-scale-with-jax-privacy/) [LLMs](https://research.google/blog/vaultgemma-the-worlds-most-capable-differentially-private-llm/), [partition selection](https://research.google/blog/securing-private-data-at-scale-with-differentially-private-partition-selection/), and [synthetic data](https://research.google/blog/synthetic-and-federated-privacy-preserving-domain-adaptation-with-llms-for-mobile-applications/) [generation](https://research.google/blog/a-pictures-worth-a-thousand-private-words-hierarchical-generation-of-coherent-synthetic-photo-albums/).

Alongside these data protections, we are leveraging our innovations in advanced risk management reasoning, bringing them to Gemini models to help secure the AI ecosystem, hardening our AI systems and making them more resilient to emergent risks and vulnerabilities.

## Leading the charge on quantum computing

We continue making progress on our [quantum computing roadmap](https://quantumai.google/roadmap), bringing us closer to real-world applications of quantum computing.

We have pioneered the development of superconducting quantum bits (qubits), achieving milestones like [error correction](https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/) and [verifiable quantum advantage](https://research.google/blog/a-verifiable-quantum-advantage/). As [published](https://www.nature.com/articles/s41586-025-09526-6) in *Nature*, with our Willow chip, we demonstrated the first-ever algorithm in history to achieve verifiable quantum advantage, running the [out-of-order time correlator](http://www.scholarpedia.org/article/Out-of-time-order_correlations_and_quantum_chaos) (OTOC) algorithm, which we call [Quantum Echoes](https://blog.google/innovation-and-ai/technology/research/quantum-echoes-willow-verifiable-quantum-advantage/). It runs 13,000 times faster on Willow than the best classical algorithm on one of the world’s fastest supercomputers. Earlier this year, we expanded our world-leading quantum computing research to include [neutral atom quantum computing](https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/), which uses individual atoms as qubits, alongside superconducting qubits. By investing in both, we can cross-pollinate research and engineering breakthroughs.

On stage at I/O, James Manyika and Hartmut Neven [spoke](https://www.youtube.com/watch?v=yQPnb4gxKRc&t=2s) about the intersection between quantum computing and AI. These are highly complementary technologies. AI is already accelerating progress in quantum computing on multiple fronts, from chip design to better [error correction](https://research.google/blog/dynamic-surface-codes-open-new-avenues-for-quantum-error-correction/). They also discussed the significant potential for quantum computing to make AI more effective in the real world, as it can probe the quantum mechanics of how nature operates at a fundamental level more closely and accurately than classical computation can.

Last week, we launched the [Research Program at the Intersection of Life Sciences & Quantum AI](https://blog.google/innovation-and-ai/models-and-research/quantum-computing/repliqa-quantum-computing-life-sciences/) (REPLIQA), an initiative committing $10 million to five universities to apply advanced quantum science and AI to the life sciences, to improve human outcomes.

![GR_at_IO_quantum](https://storage.googleapis.com/gweb-research2023-media/images/GR_at_IO_quantum.width-1250.png)

## Conclusion

The breakthroughs shared at I/O reflect a bold new agentic era of innovation. Many of these advancements demonstrate the power of the magic cycle from [research to reality](https://research.google/), driving to make the impossible, possible. With AI advancements the magic cycle is accelerating, enabling research on bigger questions, with faster and greater impact on products, science and society.

With thanks to the many teams and collaborators who have contributed to this blog and to the work represented here.

- Labels:
- General Science
- Generative AI
- Global
- Quantum

## Quick links

×

❮

❯

![ERAapp_Hero](https://storage.googleapis.com/gweb-research2023-media/original_images/ERAapp_Hero.png)

![GR_at_IO_PHR_final](https://storage.googleapis.com/gweb-research2023-media/original_images/GR_at_IO_PHR_final.png)

![GR_at_IO_Jellectronica](https://storage.googleapis.com/gweb-research2023-media/original_images/GR_at_IO_Jellectronica.png)

![GR_at_IO_quantum](https://storage.googleapis.com/gweb-research2023-media/original_images/GR_at_IO_quantum.png)
