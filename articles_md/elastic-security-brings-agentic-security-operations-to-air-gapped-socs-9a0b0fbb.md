---
title: "Elastic Security brings agentic security operations to air-gapped SOCs"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/elastic-security-alertzero-nvidia-nemotron-3-ultra"
author: ["Rachael Wade", "James Spiteri", "Sumana Mannem"]
published: "2026-12-01"
fetched_at: "2026-12-15T11:04:41+00:00"
tags: []
---

# Elastic Security brings agentic security operations to air-gapped SOCs

_Original: https://www.elastic.co/blog/elastic-security-alertzero-nvidia-nemotron-3-ultra_

Elastic validated a reference architecture that runs AlertZero, Elastic Security’s agentic layer, on-premises, keeping security data and model inference in-house while analysts approve key actions.

By

[Rachael Wade](https://www.elastic.co/blog/author/rachael-wade)[James Spiteri](https://www.elastic.co/blog/author/james-spiteri)[Sumana Mannem](https://www.elastic.co/blog/author/sumana-mannem)

December 1, 2026

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltc5bef0cc4a779c8e/6b0e483560c81ca8023f92c8/Logo_Blog_Header_Template_720x420_(2)_(3).png)

Elastic, in collaboration with NVIDIA, is publishing a reference architecture for running [NVIDIA Nemotron 3 Ultra](https://research.nvidia.com/labs/nemotron/Nemotron-3-Ultra/) with [Elastic Security](https://www.elastic.co/security/) in private deployments, including air-gapped.

NVIDIA Nemotron 3 Ultra is an open model for long-running agents, delivering 5x faster inference and up to 30 percent lower cost than other models in its class.

The architecture brings Nemotron 3 Ultra served through [NVIDIA NIM](https://www.nvidia.com/en-us/ai-data-science/products/nim-microservices/) microservices together with Elastic Security’s data, investigation tools, and workflows within an isolated deployment.

The model powers [AlertZero](https://www.elastic.co/security-labs/blog/ai-soc-agents-alertzero-workers), the agentic layer of Elastic Security, now in technical preview, with no external model service in the path.

Security teams operating in air-gapped environments face the same investigation demands as other organizations, such as high alert volumes, fragmented evidence, and time-consuming detection maintenance. However, connecting security tools to an externally hosted model is not an option in an isolated environment. Teams need a model that can operate on-premises, together with a proven design that connects it to their security data and tools. Elastic Security works with the model each team chooses, including self-hosted models like Nemotron 3 Ultra. This reference architecture keeps security data and model inference inside their environment and in line with strict data sovereignty and privacy requirements.

Elastic validated the architecture across 69 scenarios spanning alert triage, attack discovery, detection engineering, threat hunting, and endpoint forensics on a single NVIDIA HGX B200 server with 8 NVIDIA Blackwell GPUs.

## Reference architecture connecting NVIDIA Nemotron 3 Ultra to Elastic Security

NVIDIA NIM serves Nemotron 3 Ultra on NVIDIA accelerated computing inside the team’s environment, and Elastic Security runs the workflows that call the model. As a workflow runs, Elastic supplies the security context and tools, then the model reasons over that context, requesting more tools when it needs them.

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt1f2bf0f8221f7e85/6b0e514c907b6ae2ad1363b9/image2.png)

On our side, Elastic Security brings AI-native SIEM, endpoint protection, native automation (Elastic Workflows), and agentic security operations together on one open platform. The agentic work is done by AlertZero, which organizes its agents into four Watches — one for each core SOC job: Detection Watch, Forensics Watch, Hunt Watch, and Triage Watch. Each Watch runs Workers that handle specific tasks, such as triaging an alert or tuning a rule. A Worker runs as a Workflow that calls Elastic Agent Builder agents and skills, and when a step needs reasoning, it sends a request to the model through an Elastic inference endpoint. What comes back is a Proposed Action with the evidence behind it.

Teams decide how much each Worker can do on its own. Consequential actions like changing a rule or isolating a host wait for analyst approval. And approved actions run as the person who approved them, so the audit trail shows who made each call.

On the model side, NVIDIA NIM exposes Nemotron 3 Ultra through an OpenAI-compatible API, so Elastic connects to it the same way it would to any other model endpoint. An authenticated gateway sits in front of the model. In the tested configuration, one HGX B200 server with eight Blackwell GPUs runs two copies of the model, each spread across four GPUs. Model calls are routed only to that server with no fallback to an outside service. In an air-gapped deployment, Elastic and the model server connect over the private network.

## How Elastic validated the architecture

Elastic tested the architecture across 69 scenarios covering 6 Workers in all 4 Watches. Each scenario used synthetic security data with the correct outcome defined in advance, so reviewers could check whether each Worker reached it. Reviewers examined the model’s responses, the tools it called, the findings it saved, and the steps an analyst approved. Of those 69, 28 scenarios were boundary and component checks, such as confirming the system stops when a setting is missing or a request targets the wrong space.

### The Triage Watch

The Triage Watch gives every alert a verdict, surfacing true positives for analysts and closing false positives with clear reasoning. Closing an alert is a Proposed Action an analyst approves, unless the team has allowed that Worker to close alerts on its own. In testing, the Alert Triage Worker correctly identified all 260 benign alerts in its test set as false positives across 13 common noise patterns and closed each one with its reasoning. The Attack Discovery Worker grouped related alerts and corroborated them into attack chains, so analysts started from a single attack narrative, rather than a wall of separate alerts.

### The Detection Watch

The Detection Watch works on the rules themselves, tuning noisy rules so that they stop generating false positives in the first place and flagging gaps in coverage. Its Rule Tuning Worker proposed exceptions for 13 noisy rules, and 12 of them reduced noise in preview. None were applied until an analyst approved them. The Rule Coverage Worker compared relevant threats with the rules teams had enabled and suggested next steps for the gaps it found.

### The Hunt Watch

The Hunt Watch searches the environment for evidence of threats even when no alert has fired. In testing, the Continuous Threat Hunt Worker was given a threat report and searched telemetry for its indicators, logging what it searched and what it found. When a report had no matches, the Worker closed it as benign and kept the search record.

### The Forensics Watch

The Forensics Watch examines endpoint activity to establish what happened on a host. The Endpoint Analysis Worker exercised three controlled endpoint cases and kept response actions behind analyst approval. Reviewers also identified evidence-fidelity issues to address in further validation. It didn’t isolate any host on its own; response actions, such as host isolation, went to an analyst as proposals.

In one scenario, the Rule Tuning Worker reviewed a Windows Subsystem for Linux detection rule that had produced 20 alerts in a week; all closed as false positives. It traced every alert to the same inventory command, run by one service account across 10 hosts, and noted that the command checks WSL status without enabling it. It then submitted an exception as a Proposed Action. The analyst narrowed that exception before applying it, and a replay confirmed the rule still caught real WSL enablement.

![The Rule Tuning Worker’s reasoning on a noisy rule. The exception is a Proposed Action an analyst reviews before it’s applied.](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blteea8a79185d9ac9c/6b0e550c7d4cd834428a6d7f/image1.jpg)The Rule Tuning Worker’s reasoning on a noisy rule. The exception is a Proposed Action an analyst reviews before it’s applied.

## Get started

Teams can start by sizing GPU infrastructure for the Workers they plan to run. The tested configuration of one HGX B200 server with eight NVIDIA Blackwell200 GPUs is the baseline.

Before going live, test the deployment against real security alerts in a sandbox. Confirm that each Worker pulls the right context, indicators and timestamps come through unchanged, and proposed changes follow the team’s existing review process. A pilot should start with analysts reviewing every proposal. Autonomy for routine tasks can go up once the results support it.

The reference architecture and evaluation results are available at [http://ela.st/nvidia-az](http://ela.st/nvidia-az). It documents the model-serving configuration for NVIDIA Nemotron 3 Ultra through NVIDIA NIM, connections to Elastic Security, access controls, and the operational checks needed to reproduce the setup. The evaluation results cover all 69 scenarios, showing what each Worker did and what to validate before production.

*The release and timing of any features or functionality described in this post remain at Elastic's sole discretion. Any features or functionality not currently available may not be delivered on time or at all.*

*In this blog post, we may have used or referred to third party generative AI tools, which are owned and operated by their respective owners. Elastic does not have any control over the third party tools and we have no responsibility or liability for their content, operation or use, nor for any loss or damage that may arise from your use of such tools. Please exercise caution when using AI tools with personal, sensitive or confidential information. Any data you submit may be used for AI training or other purposes. There is no guarantee that information you provide will be kept secure or confidential. You should familiarize yourself with the privacy practices and terms of use of any generative AI tools prior to use.*

*Elastic, Elasticsearch, and associated marks are trademarks, logos, or registered trademarks of elasticsearch B.V. in the United States and other countries. All other company and product names are trademarks, logos, or registered trademarks of their respective owners.*
