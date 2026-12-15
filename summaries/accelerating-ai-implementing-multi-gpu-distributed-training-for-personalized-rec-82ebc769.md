---
title: "Accelerating AI: Implementing Multi-GPU Distributed Training for Personalized Recommendations | Stitch Fix Technology – Multithreaded"
article: "accelerating-ai-implementing-multi-gpu-distributed-training-for-personalized-rec-82ebc769.md"
source: "Stitch Fix Technology"
url: "https://multithreaded.stitchfix.com/blog/2023/06/08/distributed-model-training/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:02:36+00:00"
---

# Summary: Accelerating AI: Implementing Multi-GPU Distributed Training for Personalized Recommendations | Stitch Fix Technology – Multithreaded

Here's a thinking process to arrive at the desired summary:

1.  **Analyze the Request:**
    *   Summarize the provided technical article.
    *   Use *only* the article text (no external facts).
    *   Output must be in Markdown format.
    *   Must have exactly these sections: `## Summary`, `## Key points`, `## Why it matters`.
    *   Constraints:
        *   Summary: 3-5 sentences (main idea, key facts/numbers, outcome).
        *   Key points: 4-8 bullet points (most important specifics).
        *   Why it matters: 1-2 sentences (who should care and why).
        *   No title or text before `## Summary`.

2.  **Analyze the Article Content (Scanning for key information):**
    *   *Main Goal:* Stitch Fix needed to reduce the training time of their Client Time Series Model (CTSM) because performance improvements (new features/time windows) significantly increased training duration, slowing down iteration.
    *   *Method:* Implementing multi-GPU distributed model training by sharding data and training mini-batches in parallel.
    *   *Tools/Frameworks:* PyTorch, PyTorch Lightning (chosen for device-agnosticism/reduced boilerplate), Flotilla, EKS, EC2, TensorBoard.
    *   *Strategies Compared:* Data Parallel (DP) vs. Distributed Data Parallel (DDP).
    *   *DDP vs DP Details:* DP copies the model N times and synchronizes gradients; DDP copies the model once and averages gradients across GPUs. DDP is faster (uses multi-processing vs. multi-threading).
    *   *Results (Scalability):* Tested 1 to 8 GPUs on a g5.48xlarge instance. Training time per epoch decreased as expected. DDP performed very close to ideal scaling.
    *   *Results (Overhead):* Communication overhead increased from ~9% (2 GPUs) to nearly 23% (8 GPUs).
    *   *Outcome/Decision:* Decided to use 2 GPUs. This increased cost by ~2x but reduced training time to 0.55x compared to 1 GPU, allowing for faster iteration.

3.  **Drafting the Summary (3-5 sentences):**
    *   *Draft 1:* Stitch Fix implemented multi-GPU distributed training for its Client Time Series Model (CTSM) to combat increasing training times caused by model updates. They chose PyTorch Lightning and the DDP strategy over DP. Testing showed that training time per epoch decreased significantly as GPUs increased, reaching a 0.55x reduction when using 2 GPUs. Although communication overhead rose to 23% at 8 GPUs, the team decided that using 2 GPUs offered the best trade-off for faster iteration. (4 sentences - good).

4.  **Drafting Key Points (4-8 bullets):**
    *   CTSM is a sequence-based model built in PyTorch, initially trained on a single GPU.
    *   The team adopted PyTorch Lightning to ensure device-agnostic and scalable code.
    *   DDP was chosen over DP because it uses multi-processing instead of multi-threading, which is expected to be faster.
    *   Testing on a g5.48xlarge instance showed DDP closely matched ideal scaling factors when moving from 1 to 8 GPUs.
    *   Communication overhead increased from approximately 9% (2 GPUs) to nearly 23% (8 GPUs).
    *   The final decision was to use 2 GPUs, reducing training time to 0.55x the single-GPU time at a cost of ~2x.

5.  **Drafting Why it Matters (1-2 sentences):**
    *   Data practitioners and ML engineers should care because this demonstrates a practical path to accelerating model iteration cycles. This allows teams to quickly test new features and improve key business metrics.

6.  **Final Review and Formatting:** (Check against all constraints: Markdown, correct sections, sentence counts, content source). The draft looks solid. (Self-Correction: Ensure the
