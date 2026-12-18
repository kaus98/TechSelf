---
title: "Code as Pixels: Language Model Programs for Better Image Diffusion"
article: "code-as-pixels-language-model-programs-for-better-image-diffusion-650652f8.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.17346"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:02:06+00:00"
---

# Summary: Code as Pixels: Language Model Programs for Better Image Diffusion

## Summary
Code as Pixels (CaP) is a training-free framework that guides image diffusion by using language model programs to edit pixels directly in pixel space. The framework involves a vision-language agent editing pixels in Python, creating a mask, and then using a frozen diffusion model to denoise only the modified region. This approach achieves state-of-the-art results on six of seven benchmarks in single-round text-to-image generation and enables drift-free multi-turn editing without fine-tuning.

## Key points
- **Framework:** Code as Pixels (CaP) pairs pixel-space Python edits with frozen diffusion denoising.
- **Mechanism:** A vision-language agent edits pixels in Python, and the modified region is re-encoded and denoised using a frozen model.
- **Generation:** In single-round text-to-image generation, CaP sets open-source state-of-the-art on six of seven benchmarks, surpassing Qwen-Image and Nano-Banana-Pro overall.
- **Editing:** Within three refinement rounds, CaP enables frozen text-to-image models to perform single-turn and drift-free multi-turn editing, outperforming Nano-Banana-2 and GPT-Image-2.
- **Control:** Deterministic code enforces exact structure (e.g., glyphs, counts, coordinates), while stochastic denoising synthesizes realistic texture and lighting.
- **Unified Loop:** The framework unifies generation and editing using a single pixel-editing and local denoising loop with visual refinement.
- **Masking:** An edit mask is derived by thresholding and dilating the absolute RGB difference between the edited and original pixels.
- **Velocity:** A unified editing velocity $\lambda$ transitions smoothly from SDEdit ($\lambda=0$) to FlowEdit ($\lambda=1$) to balance edit strength and source preservation.

## Why it matters
Software engineers and data practitioners working with generative AI should care because CaP provides a robust, training-free method to achieve precise, controllable image generation and editing by moving control from entangled latent space to explicit pixel space.
