---
title: "Depth Pro 2: Sharp and Temporally Consistent Metric Monocular Depth"
article: "depth-pro-2-sharp-and-temporally-consistent-metric-monocular-depth-e15c523d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.26603"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:56:54+00:00"
---

# Summary: Depth Pro 2: Sharp and Temporally Consistent Metric Monocular Depth

## Summary
Depth Pro 2 is a scalable network designed to estimate dense metric depth for images and video by jointly processing a flexible number of input frames at native resolution. It overcomes the traditional trade-off between temporal consistency and boundary sharpness, producing depth maps that are simultaneously accurate, sharp, and stable over time. The model family defines a new Pareto frontier across metric accuracy, sharpness, temporal consistency, and runtime, with the largest model (Depth Pro 2-H+) achieving superior performance on both images and video.

## Key points
- Processes a flexible number of frames jointly at native resolution to stabilize depth temporally while preserving sharp boundaries.
- Trained on clips of 1 to 32 frames, mixing image, video, and multi-view datasets.
- Predicts inverse depth normalized by the focal length, utilizing a lightweight, accurate focal length estimator.
- The lightweight focal length estimator runs at 118 fps at 1080p on a B200.
- Released a family of models ranging from 24M to 872M parameters to support various application needs.
- The smallest model (Depth Pro 2-S) achieves 53 fps at 1080p on a B200 for streaming applications.
- Outperforms prior work in boundary sharpness and temporal consistency, as shown in Figure 2.
- The architecture is a multi-view transformer that decodes inverse depth maps per input image/frame.

## Why it matters
Software engineers and data practitioners working on computer vision pipelines, especially those requiring high-quality depth maps for rendering or scene understanding, should care because Depth Pro 2 offers a single, high-performing solution that balances the often-conflicting demands of sharpness and temporal stability.
