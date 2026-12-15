---
title: "Kinference Adds Policy-Driven Inference Control to Kubernetes"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/kinference-kubernetes/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Matt Saunders"
published: "2026-12-14"
fetched_at: "2026-12-14T14:17:17+00:00"
tags: ["kinference kubernetes", "DevOps", "Kubernetes", "Model Inference"]
---

# Kinference Adds Policy-Driven Inference Control to Kubernetes

_Original: https://www.infoq.com/news/2026/12/kinference-kubernetes/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Kinference Adds Policy-Driven Inference Control to Kubernetes

[DevOps](https://www.infoq.com/Devops/)

[QCon AI Engineering Certification (online, Jan 21): Move important AI decisions forward.](https://certification.qconferences.com/ai-engineering?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-ai27 )

Dec 14, 2026 4 min read

by

- [Matt Saunders](https://www.infoq.com/profile/Matt-Saunders/)

#### Follow us on

[Buoyant](https://buoyant.io/newsroom/buoyant-announces-kinference-an-open-source-inference-serving-platform-for-kubernetes/), the company behind the Linkerd service mesh, has announced the general availability of Kinference, an open source inference control plane for Kubernetes. The project, pronounced "kay-inference", sits on top of the [vLLM](https://github.com/vllm-project/vllm) inference engine and adds routing, load balancing and policy-driven control to self-hosted inference.

Kinference is a reaction to seeing more organisations moving their inference in-house by running open weight models on GPUs they control, to cut token spend and deal with regulatory and sovereignty concerns. Looking to the method of hosting, [Buoyant cites a 2026 CNCF survey finding](https://buoyant.io/newsroom/buoyant-announces-kinference-an-open-source-inference-serving-platform-for-kubernetes/) that 66% of organisations hosting generative AI models use Kubernetes for some or all of their inference.

![Policy-driven inference with Kinference](https://res.infoq.com/news/2026/12/kinference-kubernetes/en/resources/1kinference-graphic-update-1797018284796.webp)

In the [launch blog](https://www.buoyant.io/blog/introducing-kinference), Buoyant CEO and founder William Morgan writes that the company created Kinference after watching customers struggle to run open weight models in their environments. While plenty of projects focus on serving individual models or optimising performance across a bank of GPUs, he writes, "there was nothing focused on building an inference platform". Morgan describes a platform as a layer that mediates access to a shared, precious resource between distinct and sometimes competing consumers, while ensuring fairness, availability and security.

> "Enterprises need a plug-and-play solution to private AI that allows them to handle the wide variety of use cases and tenants within their organization in a unified way. We're excited to launch Kinference as a reliable, high performance, secure option that platform engineers can easily adopt, no matter what the model or compute environment."
>
> William Morgan, Buoyant

Morgan suggests that Kinference's role in building inference infrastructure is that vLLM is the data plane and Kinference is the control plane. Clients point at a single OpenAI- and Anthropic-compatible endpoint, and Kinference maps traffic to a fleet of vLLM instances across local GPUs and external providers. Four capabilities stand out: load balancing that is aware of each worker's KV cache, a declarative policy language for routing rules, semantic classification of prompts, and the option to burst excess requests to cloud providers when the local pool saturates.

The load balancing allows Buoyant to make some bold performance claims. Kinference scores each candidate worker on GPU queue depth, historical performance and a model of what is in the worker's KV cache, then sends the request to the worker predicted to do the least work. The [company's benchmarks](https://www.buoyant.io/blog/distributed-inference-benchmarks-kinference-vs-plain-kubernetes) compared Kinference against standard Kubernetes load balancing, where kube-proxy picks a pod at random for each connection. Median time to first token fell by 95% and median end-to-end latency by 45% on a shared-prefix workload; on a multiturn workload the reductions were 65% and 32%.

Buoyant do caution that the raw numbers are specific to its test setup of the Qwen-3.8-27B-FP8 model on L40S GPUs, and that the latency objectives suit offline agentic workloads rather than chat. [MarkTechPost](https://www.marktechpost.com/2026/11/07/buoyant-kinference-open-source-inference-control-plane-kubernetes-vllm/), in its coverage of the launch, noted that the figures are self-reported and that the baseline is random routing rather than another cache-aware router such as llm-d or NVIDIA Dynamo.

> "The problem: standard Kubernetes load balancing treats inference replicas as interchangeable. They are not. Each vLLM worker holds a different prefix cache, so a request with a long shared prompt prefix is cheap on the replica that already has it and expensive on one that does not. Round-robin through kube-proxy throws that away."
>
> Karthika Raghavan, LinkedIn

[Raghavan](https://www.linkedin.com/posts/karthikaraghavan_introducing-kinference-an-open-source-inference-activity-7524681800066088960-DTMW), a platform engineer, wrote that the policy layer is a key part of the design, because the rules are InferencePolicy resources in YAML that can be reviewed, linted, committed to git and rolled back independently. She also advised reading the benchmark figures as advisory: "These are vendor numbers on a vendor-chosen setup, so read them as directional for your own cluster."

The Kubernetes inference space already contains several related projects. [InfoQ's coverage of Microsoft's three-layer routing architecture](https://www.infoq.com/news/2026/07/microsoft-agents-aks-routing/) for AI agents on Azure Kubernetes Service describes a similar division of labour between semantic routing with RouteLLM, policy enforcement through agentgateway, and GPU-aware endpoint selection with the Gateway API Inference Extension, which checks vLLM's KV-cache occupancy and queue depth. [NVIDIA's Dynamo, covered by InfoQ in December](https://www.infoq.com/news/2025/12/nvidia-dynamo-kubernetes/), disaggregates prefill and decode phases and tracks KV cache location across GPU clusters. A [KubeCon session reported by InfoQ in November](https://www.infoq.com/news/2025/11/tools-genai/) outlined how KServe and Envoy AI Gateway address comparable platform concerns.

In her LinkedIn post, Raghavan also flagged a caveat; the announcement describes features that the [project's GitHub README](https://github.com/Kinference-AI/kinference) lists as still in development, including token rate limiting, semantic classification and admission control, and the README states that Kinference is alpha software that has not seen sustained production exposure. Commenting on her post, [Amar Cutura](https://www.linkedin.com/posts/karthikaraghavan_introducing-kinference-an-open-source-inference-activity-7524681800066088960-DTMW) asked whether Kinference receives cache events from vLLM or estimates cache state itself, and what happens after evictions under memory pressure. [Javier Leandro Arancibia](https://www.linkedin.com/posts/karthikaraghavan_introducing-kinference-an-open-source-inference-activity-7524681800066088960-DTMW) agreed that the core insight is that "once each worker holds different KV state, it's a scheduling problem, not a load-balancing one".

The [project documentation](https://kinference.buoyant.io/docs/getting-started/) lists support for SGLang and TensorRT-LLM as future work, and the latest release is v0.1.0-alpha.8. It is released under the Apache 2.0 licence and is available now.

## About the Author

#### **Matt Saunders**
