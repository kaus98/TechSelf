---
title: "Leveraging the Plain Old Python Function | Stitch Fix Technology – Multithreaded"
article: "leveraging-the-plain-old-python-function-stitch-fix-technology-multithreaded-de2ddd72.md"
source: "Stitch Fix Technology"
url: "https://multithreaded.stitchfix.com/blog/2022/12/14/plain-old-python-functions/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:45:06+00:00"
---

# Summary: Leveraging the Plain Old Python Function | Stitch Fix Technology – Multithreaded

## Summary
Stitch Fix leverages a function-first approach, allowing data scientists to represent their needs using plain old Python functions rather than building complex, custom infrastructure from scratch. This methodology allows data scientists to declare their intent—including business logic, input/output shapes, and required operations—and lets the platform handle the underlying architectural complexity. This approach enables data practitioners to operate at a higher level, scaling their impact by plugging into the business without being bogged down by infrastructure minutiae.

## Key points
- Data scientists at Stitch Fix function as generalists who must think at a higher level due to complex, evolving business needs.
- The core philosophy is that data scientists should only focus on business logic, with infrastructure handled by the platform team.
- Functions provide inherent metadata (name, type annotations, decorators, parameters, docstrings) that defines the required system structure.
- **Productionizing Models:** By saving a function via an API, Stitch Fix enables capabilities like running models on Spark or deploying them as managed online services.
- **Writing Services:** Using a toolkit built on FastAPI + Uvicorn, a data scientist can define a full-scale web application by writing simple functions decorated with endpoint information.
- **Transforming Data:** The open-sourced framework *hamilton* allows complex data pipelines to be expressed as a series of functions, encoding dependencies and data types.
- The function's metadata allows the platform to understand its role, enabling automatic generation of documentation and infrastructure provisioning.

## Why it matters
Software engineers and data practitioners should care because this function-first API approach simplifies development, allowing them to focus on business value rather than infrastructure boilerplate. It represents a scalable, modern paradigm that is being adopted by other industry frameworks like Dagster and Pytest.
