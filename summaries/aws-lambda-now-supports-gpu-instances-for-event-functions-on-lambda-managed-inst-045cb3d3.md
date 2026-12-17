---
title: "AWS Lambda now supports GPU instances for Event Functions on Lambda Managed Instances"
article: "aws-lambda-now-supports-gpu-instances-for-event-functions-on-lambda-managed-inst-045cb3d3.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-lambda-now-supports-gpu-instances-for-event-functions-on-lambda-managed-instances/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:30:27+00:00"
---

# Summary: AWS Lambda now supports GPU instances for Event Functions on Lambda Managed Instances

## Summary
AWS Lambda now supports GPU instances for Event Functions running on Lambda Managed Instances (LMI), enabling serverless execution of GPU-accelerated workloads like ML inference and media processing. This feature allows users to deploy OCI container images and run them on EC2 G-series GPU instances without managing drivers or clusters. The outcome is the ability to run GPU workloads with serverless simplicity, maximizing GPU utilization by consolidating functions onto instances and handling concurrent requests efficiently.

## Key points
- GPU support is available for EC2 G-series GPU instances within Lambda Managed Instances (LMI).
- GPU-accelerated functions are deployed as container (OCI) images, simplifying deployment by abstracting drivers, CUDA versions, and AMIs.
- The feature addresses the complexity of self-managed GPU infrastructure and the cost inefficiency of low GPU utilization.
- Workloads supported include custom model inference (e.g., computer vision, text-to-speech), agentic AI, media processing, 3D rendering, and scientific computing.
- Functions compose with the standard Lambda programming model, supporting Durable Functions and MicroVMs.
- Extended function timeouts up to 90 minutes are supported for asynchronous and event source mapping invocations.
- The practical example used a vLLM base image from Hugging Face (Qwen/Qwen2.5-1.5B-Instruct) deployed via a capacity provider.
- Configuration allows specifying `AcceleratorMemorySize` and `PerExecutionEnvironmentMaxConcurrency` to optimize GPU resource allocation.

## Why it matters
Software engineers and data practitioners should care because this feature allows them to run complex, GPU-intensive tasks with the ease of serverless functions, significantly reducing operational overhead and improving cost efficiency.
