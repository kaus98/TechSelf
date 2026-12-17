---
title: "Whats New in Heroku AI: New Models and a Flexible Standard Plan"
article: "whats-new-in-heroku-ai-new-models-and-a-flexible-standard-plan-2a20343f.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/new-models-and-flexible-standard-plan/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:41:24+00:00"
---

# Summary: Whats New in Heroku AI: New Models and a Flexible Standard Plan

## Summary
Heroku is enhancing its Managed Inference and Agents by introducing a new standard plan that unifies access to its entire model catalog under a single add-on and API key. This reduces operational overhead by eliminating the need to reprovision resources when switching models. The updates include new frontier models like Claude 4.6 (Opus and Sonnet) and five new open-weight options, alongside an improved Cohere Embed V4 model. These changes streamline workflows, making it easier for developers to build and scale AI applications on Heroku.

## Key points
- A new standard plan for Heroku Managed Inference and Agents allows access to the entire model catalog via a single add-on and API key.
- Developers can switch models simply by updating the model name in their code, rather than reprovisioning resources.
- New frontier models include Claude Opus 4.6 (for complex workloads) and Claude Sonnet 4.6 (for daily driving/financial analysis).
- Five new open-weight models are added: DeepSeek v3.2, Kimi K2.5, MiniMax M2.1, ZAI GLM 4.7, and ZAI GLM 4.7 Flash.
- The catalog is enhanced with Cohere Embed V4, designed for understanding conceptual relationships.
- Older models, including Claude 3.5, Claude 3.7, and Claude 4, are being deprecated.
- The standard plan can be provisioned using the CLI command: `$ heroku addons:create heroku-inference:standard -a $APPNAME`.

## Why it matters
Software engineers and data practitioners should care because these updates significantly reduce the friction in deploying and experimenting with AI models on Heroku. This allows for more robust, flexible, and cost-effective AI application architectures.
