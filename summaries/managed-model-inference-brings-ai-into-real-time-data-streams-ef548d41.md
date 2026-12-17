---
title: "Managed Model Inference Brings AI into Real-Time Data Streams"
article: "managed-model-inference-brings-ai-into-real-time-data-streams-ef548d41.md"
source: "Confluent Blog"
url: "https://www.confluent.io/blog/managed-model-inference/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:49:00+00:00"
---

# Summary: Managed Model Inference Brings AI into Real-Time Data Streams

## Summary
Managed Model Inference brings AI model execution directly into real-time data streams within Confluent Cloud, eliminating the delays and configuration complexity associated with external inference pipelines. This feature allows users to run models via a single SQL call against supported models, with LLMs and embedding models generally available, and forecasting, anomaly detection, and text analysis in early access. The outcome is the ability to drive mission-critical, real-time decisions—such as fraud detection—as data flows through the stream.

## Key points
- Managed Model Inference integrates AI model execution directly into Flink SQL within Confluent Cloud.
- Inference can be run by calling a model by name (e.g., `AI_COMPLETE(...)`) with zero configuration.
- **LLMs and Embeddings** are generally available, supporting models from Claude, Amazon Bedrock (Nova/Titan), Azure OpenAI (GPT-5.4), and Google Vertex AI (Gemini).
- **Forecasting and Anomaly Detection** (Early Access) use time-series models like IBM Granite (TTM, FlowState, PatchTST-FM, TSPulse) and Google TimesFM, offering zero-shot inference.
- **Text Analysis** (Early Access) includes functions for PII detection (Piiranha) and sentiment analysis (DeBERTa).
- Managed Inference differs from External Inference by handling all connection, credential, and endpoint management internally, billing usage directly on the Confluent bill.
- A fraud detection demo showcases the workflow: `AI_DETECT_ANOMALIES` (Granite TTM) $\rightarrow$ `AI_COMPLETE` (Claude Haiku) $\rightarrow$ `AI_RUN_AGENT` (Claude Sonnet 4.6).

## Why it matters
Software engineers and data practitioners should care because it drastically simplifies the deployment of AI into streaming applications, allowing them to move from batch processing to real-time decision-making with minimal setup overhead.
