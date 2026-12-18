---
title: "Object Anchor:Scaling Instance-Centric Generative Video Rendering"
article: "object-anchor-scaling-instance-centric-generative-video-rendering-668d8064.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.14777"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:10:26+00:00"
---

# Summary: Object Anchor:Scaling Instance-Centric Generative Video Rendering

## Summary
Object Anchor introduces an instance-centric framework for generative video rendering to solve the problem of inconsistent object appearances across views and time. The core innovation, InstRoPE, extends rotary position embeddings by incorporating instance identity and a 6-DoF camera-to-anchor transform, allowing attention to reason about observations in consistent object-centric coordinates. This method was validated using the newly constructed HyperScene dataset, and Object Anchor achieved state-of-the-art object consistency and camera following among open-source models on PROWBench.

## Key points
- **Object Anchor:** An instance-centric framework for generative rendering that establishes persistent spatial anchors for each object.
- **InstRoPE:** A new positional encoding technique that injects instance identity and the 6-DoF camera-to-anchor transform into transformer self-attention blocks.
- **Fixed Anchor:** Each object is assigned a fixed anchor in world coordinates, serving as a shared reference across frames, even when the object moves or rotates.
- **HyperScene Dataset:** A new dataset comprising 22,126 real artist-modeled indoor scenes and 3.8 million object instances with complete meshes and annotations.
- **Video Synthesis in HyperScene:** Includes 40,000 static (5s) and 40,000 dynamic (15s) clips, plus 7,000 long (1–2 min) fly-through videos.
- **Performance:** Achieves state-of-the-art object consistency, camera following, and memory among open-source models on PROWBench.
- **Mechanism:** Tokens use their object's identity and the 6-DoF camera-to-anchor transform for positional encoding, enabling consistent object-centric referencing.

## Why it matters
Software engineers and data practitioners working on generative video models or 3D scene understanding should care because Object Anchor provides a robust, scalable method to ensure objects maintain consistent identities and appearances across complex video sequences.
