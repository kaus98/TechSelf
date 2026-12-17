---
title: "Inference in Netflix’s Model Serving: From Classical ML to LLMs"
article: "inference-in-netflix-s-model-serving-from-classical-ml-to-llms-3517f505.md"
source: "Netflix TechBlog"
url: "https://netflixtechblog.com/inference-in-netflixs-model-serving-from-classical-ml-to-llms-28ba6b9b08f1?source=rss----2615bd06b42e---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:36:04+00:00"
---

# Summary: Inference in Netflix’s Model Serving: From Classical ML to LLMs

## Summary
Netflix evolved its model inference from a simple in-process function call to a unified, scalable service architecture. Initially, inference ran within the main JVM process, but limitations like resource contention and scaling bottlenecks led to a shift. The current system uses a Model Scoring Service (MSS) that externalizes inference, supporting classical ML, deep learning, and LLMs through a standardized inference contract. This evolution allows Netflix to scale inference independently and support diverse model types efficiently.

## Key points
- **Model Definition:** A "model" is a self-contained workflow that handles data fetching, feature computation, inference, and post-processing.
- **Inference Contracts:** Three contracts define the inference step: Feature vector $\rightarrow$ numerical score (for classical learners), Tensor $\rightarrow$ tensor (for DNNs), and OpenAI API (for LLMs).
- **Initial State (JVM Inference):** Inference ran as a Java function call, using JNI bindings for non-Java runtimes (like LibTorch/TensorFlow).
- **JVM Benefits:** Provided a cohesive programming model, single artifact deployment, and minimal data-transfer overhead.
- **JVM Challenges:** Limited to JVM-reachable runtimes, shared resource contention, complex heap/native memory management, and single scaling knob.
- **Evolution to Service:** The Model Scoring Service (MSS) externalizes inference via gRPC calls, keeping the model workflow structure intact.
- **MSS Components:** Each MSS container pairs a Java frontend with a pluggable inference engine (e.g., NVIDIA Triton, Python backend, vLLM).
- **Scale/Performance:** The platform supports hundreds of model types and versions and handles about 1 million requests per second as of 2026.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a standardized, highly scalable pattern for deploying any model type, allowing them to iterate rapidly without redesigning the entire serving pipeline.
