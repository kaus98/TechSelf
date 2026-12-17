---
title: "Jaeger Previews AI-Assisted Troubleshooting for OpenTelemetry Traces"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/jaeger-ai-troubleshooting-otel/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Matt Saunders"
published: "2026-12-16"
fetched_at: "2026-12-16T10:30:52+00:00"
tags: ["jaeger ai troubleshooting otel", "DevOps", "OpenTelemetry", "Distributed Tracing", "Artificial Intelligence"]
---

# Jaeger Previews AI-Assisted Troubleshooting for OpenTelemetry Traces

_Original: https://www.infoq.com/news/2026/12/jaeger-ai-troubleshooting-otel/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Jaeger Previews AI-Assisted Troubleshooting for OpenTelemetry Traces

[DevOps](https://www.infoq.com/Devops/)

[QCon AI Boston (July 8-9, 2027): The AI prototype worked. What happens in production?](https://boston.qcon.ai/?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qaiboston27 )

Dec 16, 2026 4 min read

by

- [Matt Saunders](https://www.infoq.com/profile/Matt-Saunders/)

#### Follow us on

Jaeger, the CNCF-graduated distributed tracing project, has previewed its first integrated AI-assisted troubleshooting and GenAI observability experience, according to an [announcement from the project's maintainers](https://www.cncf.io/blog/2026/11/10/jaeger-previews-ai-assisted-troubleshooting-and-genai-observability-for-opentelemetry-traces-at-kubecon/) at KubeCon + CloudNativeCon North America 2026. The experimental capabilities, available in Jaeger v2.22, combine an in-product natural-language assistant, native Model Context Protocol (MCP) tools, reusable diagnostic skills and specialised trace views for generative AI workloads.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/jaeger-ai-troubleshooting-otel/en/resources/1Screenshot_20261211_201031-1797020151900.png)

The problem the new functionality targets is aimed at administrators who have had to investigate a production incident. Traces from large systems contain hundreds or thousands of spans, and finding the cause of a failure means navigating them by hand. AI applications add another layer, with model calls, agent decisions, retrieval operations and tool execution on top of the existing complexity.

The first of the four headline features is "Ask Jaeger", an experimental natural-language assistant inside the product. Responses stream into the interface, and the tool calls behind them are visible, so engineers can check how the assistant reached a conclusion. The second is a native MCP integration, with the announcement describing it as an opt-in endpoint with nine focused tools for discovering services and traces, examining errors, mapping service topology, identifying critical paths and inspecting individual spans. This lets external AI agents work with Jaeger data over a standard protocol rather than a bespoke API.

The third feature is a set of reusable diagnostic skills. Jaeger ships built-in skills for error root-cause analysis and N+1 query detection, which the announcement describes as repeatable investigation workflows that AI agents can follow. The fourth is GenAI-aware trace visualization. These views build on [OpenTelemetry's GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) and let teams examine model interactions, agent activity, retrieval operations, token usage, system instructions and tool execution within the same traces as conventional services.

> Traces contain the evidence engineers need, but large traces can bury that evidence across hundreds or thousands of spans. Jaeger's AI capabilities give AI agents focused tools to search, map topology, find the critical path and inspect only the spans that matter.
>
> Yuri Shkuro, creator and maintainer of Jaeger

A design principle the maintainers call progressive disclosure runs through the whole preview. AI agents retrieve only the trace evidence needed for each investigative step, rather than sending an entire trace to a language model. The announcement also stresses that the architecture combines MCP, Agent Client Protocol (ACP) and AG-UI on top of OpenTelemetry, so no single model or agent framework is required. Jaeger works with any ACP-compatible agent, and agents that propagate trace context appear in Jaeger's own traces, which means the assistant's own behaviour can be observed inside the product.

Commercial observability vendors have moved in a similar direction. [Grafana Assistant](https://grafana.com/products/cloud/ai-assistant/), [New Relic AI](https://docs.newrelic.com/docs/agentic-ai/new-relic-ai/) and Datadog's Bits AI all offer natural-language investigation of telemetry, but they are tied to their vendors' platforms. InfoQ reported in August that [Cloudflare added agent tracing](https://www.infoq.com/news/2026/08/cloudflare-agent-tracing/) to its Workers platform, and in September that [session traces and cost controls are becoming standard practice](https://www.infoq.com/news/2026/09/observability-ai-agents/) for diagnosing AI agent failures. Jaeger's angle is that open-source tracing teams can add comparable capabilities without adopting a new platform.

> AI applications add model calls, token use, retrieval and tool execution to an already complex production stack. Jaeger makes those interactions visible alongside the rest of the distributed system, helping teams extend their existing observability practice instead of creating another isolated data silo.
>
> Jonah Kowall, Jaeger maintainer

InfoQ covered [Jaeger v2 in November 2024](https://www.infoq.com/news/2024/11/jaeger-v2-opentelemetry/), when the project rebuilt its architecture on top of the OpenTelemetry Collector framework, and [OpenTelemetry graduated to CNCF's highest maturity level](https://www.infoq.com/news/2026/07/opentelemetry-cncf-maturity/) this July. The new AI features build directly on that shared foundation.

Independent evaluation of the new tooling is already under way. Roshan Singh, an LFX mentee who has worked on the Jaeger AI assistant this term, [benchmarked the tiered MCP tools against a naive alternative](https://dev.to/lopster568/does-progressive-disclosure-actually-work-i-benchmarked-jaegers-mcp-server-against-the-naive-21fj) in 72 trials. He found that the shipped design solved 30 of 36 tasks correctly, against 14 of 36 for a single tool that returned whole traces. In an uncapped run, the naive design averaged 29 times the input tokens of the tiered one. His write-up also identified a fixable trap: the MCP error filter matches spans belonging only to the queried service, which can lead an agent to trust an empty result and report a confident wrong answer.

Singh [wrote on LinkedIn](https://www.linkedin.com/posts/roshan-singh568_kubecon-activity-7527000713042923520-bpgB) that he had watched progressive disclosure work "like a good on-call engineer", opening a big trace layer by layer and narrowing down until it finds what failed. He argued that teams shipping LLM features instrumented with OpenTelemetry should try the preview and report what breaks. Michael Kalish, who [wrote on LinkedIn](https://www.linkedin.com/posts/michael-fsg_jaeger-previews-ai-assisted-troubleshooting-activity-7527047829073072129--n54) that "this thinking is why I follow Yuri Shkuro", pointed to the bring-your-own-agent architecture as the part that avoids vendor lock-in.

The capabilities are an experimental preview, and the maintainers are inviting feedback through [Jaeger Discussions](https://github.com/jaegertracing/jaeger/discussions) and the [AI sidecar integration guide](https://github.com/jaegertracing/jaeger/blob/main/scripts/ai-sidecar/README.md). For organizations already running Jaeger and OpenTelemetry in production, the preview offers a way to evaluate AI-assisted investigation against telemetry they already collect, and to judge for themselves whether the evidence behind each answer is worth trusting.

## About the Author

#### **Matt Saunders**
