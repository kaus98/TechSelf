---
title: "uReview: Scalable, Trustworthy GenAI for Code Review at Uber"
article: "ureview-scalable-trustworthy-genai-for-code-review-at-uber-c0f350a6.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/ureview/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:34:08+00:00"
---

# Summary: uReview: Scalable, Trustworthy GenAI for Code Review at Uber

## Summary
uReview is an AI code review platform developed at Uber to augment the code review process by acting as a second AI reviewer, primarily through its modular, multi-stage GenAI system called Commenter. The system analyzes over 90% of the weekly $\sim$65,000 diffs, achieving a sustained usefulness rate above 75% and seeing over 65% of its comments addressed. This results in significant time savings for engineers, equating to approximately 1,500 hours saved weekly, making it a highly trustworthy and effective tool.

## Key points
- uReview uses a modular, multi-stage GenAI system (Commenter) to identify functional bugs, error handling issues, security vulnerabilities, and coding standard adherence.
- The pipeline includes Ingestion/Preprocessing, Comment Generation via specialized assistants (Standard, Best Practices, AppSec), and Post-Processing/Quality Filtering.
- Quality filtering involves a secondary prompt for confidence scoring, a semantic similarity filter, and a category classifier to suppress low-value comments.
- Performance metrics show uReview maintains $>75\%$ usefulness and $65\%$ address rate, surpassing human reviewers' $51\%$ address rate.
- The optimal model configuration found was Anthropic® Claude-4-Sonnet (generator) paired with OpenAI® o4-mini-high (grader), achieving the highest F1 score.
- uReview is deployed across all six Uber monorepos and processes commits within a median of 4 minutes.
- The system collects data via Apache Kafka® to Apache Hive™, enabling continuous improvement and tracking.
- Building in-house is preferred over third-party tools due to architectural constraints (Phabricator™), observed issues (false positives, low-value positives), and cost efficiency.

## Why it matters
Software engineers and data practitioners should care because uReview demonstrates a proven, high-quality solution for mitigating code review fatigue and improving code reliability at massive scale. It provides actionable insights into building trustworthy GenAI systems where precision is prioritized over sheer volume.
