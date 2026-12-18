---
title: "BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization"
article: "basersi-recursive-self-improvement-of-a-base-vision-language-model-via-training--58a514f9.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.24578"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:52:57+00:00"
---

# Summary: BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization

## Summary
BaseRSI introduces a new paradigm of Recursive Harness Internalization where a base vision-language model improves its own harness and then writes the learned improvements directly into its weights via training-free edits. This process occurs in iterative rounds, using a mechanism called ReGap to supervise every transformer block with the high-dimensional activation difference caused by the harness. Experiments on ten visual reasoning benchmarks demonstrated that BaseRSI consistently improves the base model's performance in distribution and on held-out tests.

## Key points
- **BaseRSI Paradigm:** Base model improves its harness, then writes the harness's additions into its weights through training-free edits, round after round.
- **ReGap Mechanism:** Supervises every transformer block using the high-dimensional activation difference (teacher-student gap) caused by the harness.
- **Low-Dimensional Update:** ReGap updates the block's weights along the activation difference signal within a low-dimensional subspace.
- **ReKey Algorithm:** Measures which weights an edit should target (site) and then writes the gap signal via regression into a few key-value neurons of every block.
- **Composition:** Edits written at different sites compose in one checkpoint without requiring refitting.
- **Self-Sufficiency:** The base model fills every role in the recursion using only forward passes.
- **Evaluation:** Tested on ten visual reasoning benchmarks (perception, counting, charts, spatial reasoning, visual logic).
- **Results:** Outperforms prompting, visual zoom-in, harness evolution, and fine-tuning on all benchmarks.

## Why it matters
Software engineers and data practitioners working with large foundation models should care because BaseRSI offers a highly effective, training-free method to imbue models with learned capabilities, moving beyond external prompts or costly fine-tuning.
