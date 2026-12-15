---
title: "NVIDIA Nemotron is now available in Elastic Inference Service (EIS)"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/nvidia-nemotron-elastic-inference-service"
author: ["Rachael Wade", "Kapil Jadhav"]
published: "2026-12-01"
fetched_at: "2026-12-15T06:10:42+00:00"
tags: []
---

# NVIDIA Nemotron is now available in Elastic Inference Service (EIS)

_Original: https://www.elastic.co/blog/nvidia-nemotron-elastic-inference-service_

Instantly access pre-integrated NVIDIA Nemotron models in Elastic Inference Service to build, customize, and scale AI agents and assistants without the infrastructure hassle.

By

[Rachael Wade](https://www.elastic.co/blog/author/rachael-wade)[Kapil Jadhav](https://www.elastic.co/blog/author/kapil-jadhav)

December 1, 2026

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt68fe54ad749fd44c/6b0ecc114d6fcecbabbfd28e/NVIDIA-white-logo_(1)_(1).png)

We are excited to announce [NVIDIA Nemotron](https://developer.nvidia.com/blog/inside-nvidia-nemotron-3-techniques-tools-and-data-that-make-it-efficient-and-accurate/) open models, including Nemotron 3 Ultra, Nemotron 3 Nano, 3.5 Lightning, and 3.5 Super VL, are now generally available across all Elastic cloud regions in Elastic Inference Service (EIS). Organizations can instantly access these pre-integrated models to power AI agents and assistants without additional infrastructure or operational overhead.

Use Nemotron to power conversations with Elastic AI Agent in Elastic Agent Builder or with our AI Assistant. EIS handles models serving, so your team can focus on asking questions, exploring data, and building useful agents without deploying or managing model infrastructure.

With Agent Builder, your model choice connects to the data and tools your agents use to complete their work.

## Use Nemotron without managing model infrastructure

Putting a model to work involves more than choosing which one you want to use. Teams also need a way to serve it, connect it to applications, and manage the infrastructure behind it.

EIS provides managed access to Nemotron within Elastic. For Elastic Cloud users, preconfigured models and integrated model selection reduce the setup typically required to begin. Now, you can choose your preferred Nemotron model for agent conversations without managing a separate model-serving deployment or additional API keys.

## Bring Nemotron Ultra to agents working with your context

Integrating Nemotron 3 Ultra via EIS allows you to harness advanced reasoning for your automated agents. By pairing this model with Agent Builder, your teams can query, explore, and analyze enterprise context directly to resolve system issues, trace threat activity, and answer critical questions through interactive workflows.

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltf81b3c614779054b/6b0e44f0e56da3c8a309329d/image1.png)

## Selecting the model for your needs

Explore the available options within the Nemotron family [supported by EIS](https://www.elastic.co/docs/explore-analyze/elastic-inference/eis):

- [**Nemotron 3 Ultra**](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16)**:** Tailored for complex reasoning, multistep agent workflows, and deep processing across large context windows
- [**Nemotron 3 Nano**](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16)**:** A streamlined, low-latency option engineered for core reasoning and everyday language processing
- [**Nemotron 3.5 Lightning**](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4)**:**Purpose-built for rapid execution across high-throughput, low-latency execution tasks in long-running AI agents
- [**Nemotron 3.5 Super VL**](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4)**:**Merges text-based logic with vision capabilities to drive intelligent assistants handling complex imagery, video, and integrated tooling simultaneously

Certain queries start with visual information, such as system logs, architectural diagrams, or capture images. By accepting both text and imagery via EIS, Nemotron 3.5 Super VL delivers key capabilities for workflows requiring deep visual comprehension and textual output.

## Start using Nemotron in Elastic

Get started today with Elastic Agent Builder to build custom agents, automate intricate workflows, and drive deep investigations across all your enterprise data using NVIDIA Nemotron models in Elastic Inference Service.

- [Get started with Elastic Agent Builder](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/get-started)
- [Explore models supported models in Elastic Inference Service](https://www.elastic.co/docs/explore-analyze/elastic-inference/eis-supported-models)

*The release and timing of any features or functionality described in this post remain at Elastic's sole discretion. Any features or functionality not currently available may not be delivered on time or at all.*
