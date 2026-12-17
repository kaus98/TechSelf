---
title: "Zalando Engineering Blog - Upgrading MLflow Pipelines Across a Python Version Boundary"
article: "zalando-engineering-blog-upgrading-mlflow-pipelines-across-a-python-version-boun-9f2dbf41.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/10/upgrading-mlflow-pipelines.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:47:17+00:00"
---

# Summary: Zalando Engineering Blog - Upgrading MLflow Pipelines Across a Python Version Boundary

## Summary
The article details how a team at Zalando overcame a `TypeError: code() argument 13 must be str, not int` error encountered during a Databricks upgrade from DBR 14.3 (Python 3.10) to DBR 17.3 (Python 3.12) when running MLflow pipelines. The root cause was the incompatibility of `cloudpickle` serialization between the Python versions, leading to parsing failures in existing model artifacts. The team resolved this using a "Load and Repack" strategy, which involved loading old models and relogging them within a refined, pure Python wrapper to ensure forward compatibility.

## Key points
- The upgrade path involved moving from DBR 14.3 (Python 3.10) to DBR 17.3 (Python 3.12).
- The failure stemmed from `cloudpickle` embedding Python version metadata/bytecode into serialized MLflow artifacts.
- The "Load and Repack" strategy consisted of two stages: loading artifacts in the old environment and repackaging them into a new, streamlined wrapper.
- The system manages complex pipelines across Dev, Staging, and Prod Databricks workspaces using Declarative Automation Bundles (DAB).
- The product classification system utilizes five model types: CatBoost, TF-IDF Regression, Neural Network (PyTorch Lightning), Image Model, and a Voting Ensemble.
- Architectural improvements included standardizing model wrappers in `model_wrappers.py` and ensuring self-contained artifacts by pinning dependencies and using `uv`.
- Future-proofing efforts aim to eliminate pickle entirely by using native serialization formats (e.g., `.cbm`, `pt2`) and adopting "Models from Code."

## Why it matters
Software engineers and data practitioners running large-scale ML pipelines should care because this demonstrates a critical pattern for surviving major runtime upgrades without incurring massive retraining costs. It provides a blueprint for ensuring MLflow artifacts remain operational across Python version boundaries.
