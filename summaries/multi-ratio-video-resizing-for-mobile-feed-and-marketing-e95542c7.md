---
title: "Multi‑Ratio Video Resizing for Mobile Feed and Marketing"
article: "multi-ratio-video-resizing-for-mobile-feed-and-marketing-e95542c7.md"
source: "Netflix TechBlog"
url: "https://netflixtechblog.com/multi-ratio-video-resizing-for-mobile-feed-and-marketing-2e6b42810f49?source=rss----2615bd06b42e---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:53:56+00:00"
---

# Summary: Multi‑Ratio Video Resizing for Mobile Feed and Marketing

## Summary
Netflix developed an automated multi-ratio video cropping system to efficiently generate high-quality vertical and other aspect-ratio variants from horizontal footage for its mobile feed and marketing campaigns. The system processes assets in three stages—shot detection, focus region discovery, and temporal reframing—to intelligently follow key action. This approach significantly reduces manual effort, allowing content teams to scale content creation while maintaining creative intent.

## Key points
- The system is designed to produce 9:16, 4:5, and 1:1 crops in a single pass.
- Shot segmentation uses a neural-network-based shot boundary detector, enhanced by Active Speaker Detection.
- Focus region discovery combines face detections and visual saliency maps, ranking faces based on activity and size.
- Temporal reframing uses heuristics to either lock a static crop or compute a smooth, dynamic tracking window.
- The algorithm is integrated into Netflix's internal Clips tool for seamless workflow access.
- Users can review algorithmic crops and make targeted adjustments within the in-app module.
- Resizing parameters can be exported as XML for use in external editors like Adobe Premiere.
- Internal testing showed the resizing algorithm outperforms Premiere's Auto Reframe on a curated evaluation set.

## Why it matters
Software engineers and data practitioners working on media pipelines should care because this demonstrates a robust, multi-stage computer vision approach to solving complex video reframing problems at scale. It provides a blueprint for integrating automated, high-quality content adaptation into production workflows.
