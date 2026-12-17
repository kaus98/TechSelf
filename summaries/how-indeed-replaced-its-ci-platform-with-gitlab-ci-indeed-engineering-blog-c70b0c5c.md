---
title: "How Indeed Replaced Its CI Platform with Gitlab CI - Indeed Engineering Blog"
article: "how-indeed-replaced-its-ci-platform-with-gitlab-ci-indeed-engineering-blog-c70b0c5c.md"
source: "Indeed Engineering"
url: "https://engineering.indeedblog.com/blog/2024/08/indeed-gitlab-ci-migration/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:24:41+00:00"
---

# Summary: How Indeed Replaced Its CI Platform with Gitlab CI - Indeed Engineering Blog

## Summary
Indeed migrated its Continuous Integration (CI) platform from Jenkins to Gitlab CI to address architectural limitations and technical debt. The key drivers included Jenkins' single point of failure (controller node) and the complexity of managing hundreds of divergent, copy-pasted pipeline versions. The outcome was a successful migration, achieving full adoption ahead of schedule to avoid a Cloudbees license fee expiration.

## Key points
- The legacy platform was built on Jenkins, evolving from Hudson, and utilized dynamic cloud worker nodes on AWS EC2 and Kubernetes.
- Jenkins' architecture suffered from a single point of failure (controller node) and manual scaling challenges.
- The existing pipeline structure used a shared code library model rather than a template model, leading to hundreds of divergent, hard-to-update pipelines.
- The migration adopted the Golden Path pattern to provide users flexibility while standardizing the default build process.
- Gitlab CI was chosen because it is a complete offering, designed for scalability/cloud, and supports template extension compatible with the Golden Path strategy.
- The migration leveraged an InnerSource model, encouraging external contributions to the golden path templates.
- The team achieved full migration ahead of schedule, with 80% of builds on Jenkins at the time of the aggressive target.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a successful, strategic platform migration from a legacy system to a modern, cloud-native solution, emphasizing architectural resilience and standardization.
