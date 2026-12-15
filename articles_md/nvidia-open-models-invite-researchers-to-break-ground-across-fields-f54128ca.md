---
title: "NVIDIA Open Models Invite Researchers to Break Ground Across Fields"
source: "NVIDIA Blog"
source_id: "nvidia-blog"
category: "company"
url: "https://blogs.nvidia.com/blog/neurips-open-models-research/"
author: "Ming-Yu Liu"
published: "2026-12-07"
fetched_at: "2026-12-15T06:07:06+00:00"
tags: []
---

# NVIDIA Open Models Invite Researchers to Break Ground Across Fields

_Original: https://blogs.nvidia.com/blog/neurips-open-models-research/_

Researchers are best equipped to solve the problems that have long stumped their fields.

At NeurIPS, one of the world’s top machine learning conferences, NVIDIA is equipping researchers with open models they can own and adapt to tackle those challenges. The conference takes place through Saturday, Dec. 12, in Sydney, with satellite events in Atlanta and Paris.

NVIDIA is hosting events showcasing new models and tools for agents. The first live demonstration of [NVIDIA Nemotron-Labs-Sigma](https://research.nvidia.com/labs/genair/sigma/) reveals a new approach to text generation that unlocks speed for agents, while a workshop on [NeMo User Sim](https://github.com/NVIDIA-NeMo/UserSim) features new ways to test them. And NVIDIA researchers won an award for [best paper](https://x.com/ctnzr/status/2129869569942810784?s=19) at NeurIPS for [Nemotron-Cascade](https://neurips.cc/virtual/2026/loc/sydney/poster/155022), a family of open reasoning models.

In [physical AI](https://www.nvidia.com/en-us/glossary/generative-physical-ai/), NVIDIA is presenting tools and datasets that tackle one of the field’s most stubborn problems: a shortage of real-world training data. At the same time, open models give researchers a foundation to advance navigation, manipulation and safety testing.

Researchers will also present [STRATA](https://research.nvidia.com/labs/climate/strata/), an open model that lets scientists simulate the planet’s atmosphere with unprecedented energy efficiency.

Beyond these highlights, NVIDIA researchers are presenting more than 150 papers, talks and workshops at the conference, featuring projects that span medical research, efficient reasoning, 3D vision and world models.

## **Faster, Safer Agents**

The award-winning Nemotron-Cascade paper demonstrates a new way of training models one domain at a time, rather than blending all domains together in a single run, which make tuning harder.

The research showed models rarely lost skills from earlier stages and could even improve on them using a cascading approach. The 14-billion-parameter model outperforms its teacher, DeepSeek-R1-0528, on coding benchmarks and reached silver-medal performance at the 2025 International Olympiad in Informatics.

The [models and training data](https://huggingface.co/collections/nvidia/nemotron-cascade) are openly available on Hugging Face.

Existing language models write one word at a time, and each word has to wait for the one before it. Nemotron-Labs-Sigma takes a different approach.

It writes a block of text at once, starting from noise and sharpening it into text, the way image generators make a picture. It’s the first model in the 8-billion-parameter range built on [Nemotron models](https://developer.nvidia.com/topics/ai/nemotron), [datasets](https://huggingface.co/nvidia/datasets) and [tools](https://github.com/NVIDIA-NeMo) and openly released on [Hugging Face](https://huggingface.co/collections/nvidia/nemotron-labs-sigma).

Writing in blocks translates into real speed. Sigma writes more than 16 tokens, or word pieces, per pass on math reasoning and coding. This pace changes the game for agentic assistants, which run long loops of thinking, coding and tool calls, with every step waiting on the model. Faster generation shortens every step, allowing agents to finish tasks sooner, explore more solutions to solve harder problems and serve more users or longer tasks on the same hardware.

Researchers have downloaded the model family more than 40,000 times in the two weeks since its release.

Agents, however fast, are only as good as their testing.[NVIDIA is also hosting a workshop at NeurIPS Paris on NeMo User Sim](https://github.com/NVIDIA-NeMo/UserSim), an open source framework built on the open [Nemotron-Personas collection](https://huggingface.co/collections/nvidia/nemotron-personas) that tests agents on simulated users to improve safety and efficiency by catching mistakes before real users do.

## **NVIDIA Models and Tools Bring Autonomy to the Real World**

A critical part of machine learning research is physical AI, and researchers at NeurIPS are probing the cutting edge of teaching robots, machines and vehicles to see, reason and act on their own. NVIDIA is meeting them there: At least 288 physical AI papers at the conference report using NVIDIA technologies, including GPUs.

But key hurdles remain. Advancing physical AI requires building systems that understand their surroundings, predict plausible outcomes and operate safely before real-world deployment, yet gathering enough real-world training data presents a challenge.

To help solve these problems, researchers are building on [NVIDIA Cosmos](https://www.nvidia.com/en-us/ai/cosmos/), a platform of open world foundation models that simulate the physical world, with [PhyProbe](https://arxiv.org/abs/2609.38377), which tests whether generated videos obey the laws of physics and scores each clip in close agreement with human judgment.

While Cosmos foundation models tackle physical AI data challenges with large-scale synthetic data generation, this research helps identify which generated videos depict physics worth learning from.

Long simulations pose another challenge for physical AI training: Video world models can forget what a place looked like after it’s been out of view, so the same room or street may look different when the camera returns. [WorldTrace](https://research.nvidia.com/labs/sil/projects/WorldTrace/), a training-free memory framework, helps video world models remember scenes they’ve already generated, so a place looks the same when the camera returns to it.

Posters on [Physical AI Smart Spaces](https://neurips.cc/virtual/2026/poster/139407), a benchmark for tracking objects in 3D across cameras in warehouses and hospitals, and[TAR and TAR-Bench](https://neurips.cc/virtual/2026/poster/139099), a dataset for training models to explain traffic incidents, highlight how Cosmos supports synthetic data augmentation and evaluation of physical-world reasoning.

NVIDIA also supports researchers with open world foundation models and tools for development and evaluation, alongside specialized models for navigation and manipulation:

- NVIDIA Alpamayo 2 Edge for robotics: A 2-billion-parameter vision language action model that brings reasoning-based navigation to industrial vehicles, humanoids, mobile robots and quadrupeds. It ranks first on INSIGHT-Bench for visual reasoning, VSI-Bench for visual spatial reasoning and VLNVerse for navigation using language instructions.
- NVIDIA GR00T 2: An open world action model that advances multistep humanoid manipulation and adapts across different robot bodies. It currently ranks first on RoboDojo for dexterity, RoboCasa365 for household task success and G1 Factory for factory work success.
- NVIDIA Halos SAFE autonomous vehicle safety evaluation tools: Halos Scenario Transfer recreates near misses, Halos Safety Reasoner explains unsafe maneuvers and Halos Data Science estimates driving risk.

Alpamayo, Halos SAFE and Cosmos are openly available on Hugging Face, with recipes and training tools on GitHub. GR00T 2 will join them soon.

## **STRATA Advances Storm Simulation Using Less Energy**

STRATA, presented at NeurIPS, is an open model built to imitate a supercomputer simulation of the entire planet’s atmosphere down to individual storms. The first of its kind, the model was developed in collaboration with Lawrence Berkeley National Laboratory and Pacific Northwest National Laboratory.

Storms shape extreme rainfall, tropical weather patterns and cloud behavior. How these elements change as the planet warms is one of the biggest open questions in climate science. Scientists have run individual global simulations that span decades using physics models to probe this question, but the cost of iteratively developing such models over multiple runs remains prohibitive.

STRATA produces stable 24-hour global simulations at about 5-kilometer resolution using about 50x less energy. It learns from small tiles of the planet and blends them into a global picture. STRATA is also a step toward efficient climate simulation at kilometer scale as it can generate large ensembles of climate runs that account for uncertainty in climate projections.

The [code](https://github.com/NVlabs/STRATA), [model weights](https://huggingface.co/nvidia/strata) and three training datasets — [sdecadal](https://huggingface.co/datasets/nvidia/STRATA-SCREAM-sdecadal), [sdy1](https://huggingface.co/datasets/nvidia/STRATA-SCREAM-sdy1) and [sdy2](https://huggingface.co/datasets/nvidia/STRATA-SCREAM-sdy2) — are publicly available.

*Learn more by joining*[*NVIDIA at NeurIPS*](https://www.nvidia.com/en-us/events/neurips/)*.*
