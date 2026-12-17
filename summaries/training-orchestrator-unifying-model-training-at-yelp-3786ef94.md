---
title: "Training Orchestrator: Unifying Model Training at Yelp"
article: "training-orchestrator-unifying-model-training-at-yelp-3786ef94.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/07/training-orchestrator-unifying-model-training-at-yelp.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:29:47+00:00"
---

# Summary: Training Orchestrator: Unifying Model Training at Yelp

## Summary
Training Orchestrator unifies model training at Yelp by providing a standardized, declarative framework to manage complex ML workflows, moving away from monolithic, tightly coupled scripts. The system allows developers to define entire training pipelines in configuration files, which the orchestrator then translates into a Directed Acyclic Graph (DAG) for execution. This results in significant benefits, including enabling local runs, improving testability, and ensuring reproducibility across environments.

## Key points
- **Declarative Workflow:** Training workflows are described in configuration files, allowing developers to focus on logic rather than orchestration boilerplate.
- **Architecture:** The system is layered: Configuration (Pydantic validation), Global Context (Spark/MLflow), and the DAG Execution Layer.
- **DAG Construction:** The orchestrator automatically builds a DAG based on declared step dependencies, ensuring correct execution order.
- **Step Execution:** Steps run in topological order, passing outputs as inputs to downstream steps while logging progress to MLflow.
- **Type Safety:** Pydantic models validate configurations upfront, and runtime validation ensures step input/output schemas match.
- **Flexibility:** Steps are defined by their input/output schema, allowing easy swapping of user-defined code (logic) while maintaining the same step type.
- **Decoupling:** The framework supports running the same configuration locally, in Jupyter, or in production.

## Why it matters
Software engineers and data practitioners should care because it drastically reduces maintenance burden and development friction by standardizing how ML models are trained, making pipelines easier to debug, test, and reproduce.
