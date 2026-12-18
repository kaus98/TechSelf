---
title: "Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.03216"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:01:36+00:00"
tags: []
---

# Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model

_Original: https://arxiv.org/pdf/2612.03216_

**Yiqian Zhang**1,2,∗ **Xiangzhao Hao**1,3,∗ **Yi Song**1,∗ **Yichen Zhang**1,∗,† **Zhenyu Zhang**1,‡

**Shijie Wang**4 **Jiaxu Miao**5 **Shuohuan Wang**1 **Jun Yu**5 **Junchi Yan**3

1ERNIE Team, Baidu Inc. 2HDU 3SJTU 4CASIA 5HITSZ

∗Equal contribution. †Project lead. ‡Corresponding author.

 **Project Page** § **GitHub** **Beers-base** **Beers-CPT** **Beers-SFT**

## Abstract

Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extending these established foundations to image generation within Unified Multimodal Models (UMMs) remains challenging. Rather than relying on independent diffusion backbones or auxiliary VAE representations, we introduce Beers, an end-to-end UMM that directly preserves the native visual encoder and language backbone of a pretrained VLM, fully sharing multimodal computation across understanding, generation, and editing. To address the challenges of direct RGB prediction, we introduce a Dimension Bottleneck into the gated detail-residual pathway and append three Transformer blocks in the pixel prediction head. Furthermore, we construct a progressive training paradigm by incorporating Masked Image Reconstruction during pretraining and continuously co-training on instruction-based editing, which mitigates task conflicts, enables a smooth transfer from understanding to generation, and unlocks zero-shot generalization to multi-turn image editing. Extensive experiments demonstrate that Beers achieves state-of-the-art generation performance among UMMs of comparable scale while nearly fully preserving the VLM’s understanding capabilities.

***Figure 1.** Image generation examples from Beers. Beers keeps the vision encoder and language backbone of Qwen3-VL-4B-Instruct and adds a 0.5B pixel prediction head, predicting RGB patches directly with no VAE and no separate diffusion model. One model understands images, generates them from text, edits them following instructions, and accumulates several edits over successive turns.*

## 1. Introduction

Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in fine-grained visual perception, spatial reasoning, and cross-modal understanding \[1, 41\]. We argue that these intrinsic representations and multimodal computations provide a valuable foundation for image generation, offering a promising path toward Unified Multimodal Models (UMMs) that inherit pretrained visual knowledge while enabling deeper synergy between understanding and generation \[18\].

Toward this goal, existing UMMs integrate understanding and generation into a single framework, yet most rely on modifying how visual features are computed or encoded. Some use a pretrained VLM to condition a separate diffusion backbone \[5, 35, 45\], so the VLM provides semantic guidance while the added backbone performs denoising. Others partition parameters into task-specific experts \[8, 9\] or decouple visual encoders for the two tasks \[7, 32, 44\]. These designs accommodate the distinct demands of both tasks by separating part of their computation or visual representations. Meanwhile, encoderfree models \[29, 43\] pursue a shared representation directly in pixel space, thereby sacrificing the rich visual priors of pretrained vision encoders. Consequently, directly extending a pretrained VLM’s understanding capabilities to pixel-space image generation while keeping its native vision encoder and language backbone intact remains largely unexplored.

In this work, we bridge this gap by introducing Beers, a unified framework that integrates pixel-space denoising directly into a VLM’s native computation. At each denoising step, the intact vision encoder processes the noisy image, and a Pixel Prediction Head leverages the language backbone’s contextual features to predict RGB patches. However, directly adapting a pretrained VLM for pure pixel-space UMM introduces two critical challenges: resolving low-level and high-level feature conflicts during direct RGB prediction, and transferring pretrained understanding capabilities to generation without catastrophic forgetting.

To address the architectural challenge, we adopt the detail-residual design of Cheers \[56\] and employ a gating mechanism to dynamically balance low-level details and high-level semantics during generation. However, when training directly in pixel space \[21, 33, 42\], the rich high-frequency information in pixels causes the gating mechanism to over-rely on the residual pathway. This drastically suppresses the weight of semantic features from the backbone, creating an unexpected “generation shortcut”. We resolve this by introducing a Dimension Bottleneck into the detail-residual pathway to constrain residual capacity, thereby suppressing the shortcut effect and restoring denoising-stage-dependent gate modulation. To reduce blocking artifacts, three Transformer blocks jointly refine the RGB patches predicted by the High-Resolution Head before unpatchification assembles them into an image.

On the training side, we design a progressive strategy to bridge understanding and generation smoothly. Specifically, we first incorporate Masked Image Reconstruction \[14\] into the alignment pretraining stage, guiding the model to predict pixels conditioned on local visual context and text descriptions. Building upon this foundation, we further introduce Instruction-based Editing data \[2, 55\] to jointly train understanding, generation, and editing tasks during pretraining. This joint formulation not only mitigates the adverse impact of pure generative training on pretrained understanding capabilities, but also strengthens the model’s ability to leverage multimodal context for editing. Surprisingly, although only single-turn editing data is used during pretraining, the model spontaneously exhibits preliminary zero-shot multi-turn editing capabilities.

Our main contributions are summarized as follows:

- **VLM-Native Pixel-Space Architecture:** We propose Beers, which seamlessly integrates pixel-space image denoising into the native visual encoder and language backbone of a pretrained VLM without requiring auxiliary VAEs or independent generative models.

- **Architectural Refinements for Pixel Generation:** We introduce a Dimension Bottleneck to suppress residual shortcutting and restore denoising-stage-dependent gating, while incorporating three Transformer layers to eliminate spatial discontinuities and blocking artifacts.

- **Progressive Joint Training and Emergent Multi-Turn Editing:** By combining Masked Image Reconstruction with instruction-based editing joint training, the model progressively adapts to generation tasks and spontaneously exhibits zero-shot multi-turn editing capabilities.

## 2. Related work

### 2.1. Architectures in unified multimodal models

Much of the architectural work on unified multimodal models (UMMs) addresses how visual understanding and image generation can coexist despite their different demands on visual representations \[23\]. VLM-conditioned approaches use the VLM’s hidden states to condition a separate diffusion generator \[5, 35, 45\]. Within a single model, Janus and its successors use distinct visual encoding pathways for the two tasks \[7, 32, 44\], while BAGEL and SenseNova-U1 allocate task-specific parameters within the backbone \[8, 9\]. Transfusion and the Show-o family share a Transformer across text prediction and image denoising \[49, 50, 57\].

Recent work clarifies how much additional machinery generation requires. Cheers \[56\] shows that a shared backbone can support image generation with a lightweight prediction head. Tuna-2 \[29\] shows that both tasks can operate directly on pixel embeddings, even without a dedicated vision encoder. PixelUMM \[43\] also works directly with pixel patches, while retaining task-specific parameters. For a pretrained VLM, these findings suggest a lightweight route to unification: its existing visual encoder already provides representations aligned with language that could also support generation \[48\].

### 2.2. Connection between visual understanding and generation

Counting objects and reasoning about their spatial relations matter both when describing a scene and when generating it. Controlled studies show that these capabilities can transfer across tasks. Wu et al. \[46\] find that joint training can yield gains when the tasks depend on common knowledge. Kang et al. \[18\] demonstrate the transfer directly: training a UMM to recognize object counts and spatial relations improves its ability to follow corresponding instructions during generation. Transfer can also occur in the reverse direction \[39\]. Knowledge acquired through image generation can be retrieved through text queries \[22\], and experiments with matched image- and text-output tasks show that the gains depend on how supervision is combined \[11\]. These observations motivate our view of generation as an extension of visual understanding. We study how a pretrained VLM can learn to express the visual relationships it already recognizes in pixels, while retaining its ability to reason about them.

## 3. Method

### 3.1. Overview of Beers

Fig. 2 shows the overall architecture of Beers. Sec. 3.2 describes the shared visual and language backbone and the pixel pre-diction head. Sec. 3.3 presents the training objectives and the five-stage schedule for understanding, generation, and editing.

### 3.2. Model architecture

**Shared Visual and Language Backbone.** The VLM’s vision encoder patchifies each input image and merges neighboring patch features into visual tokens. The language backbone processes these tokens together with the text tokens. For under-standing, the input is a clean image; the language modeling head decodes the response autoregressively using the backbone’s original causal attention.

For generation and editing, the vision encoder processes the current noisy target at each denoising step. The input sequence includes a timestep embedding, the text condition, and any reference-image tokens. Attention is bidirectional within the target image, and the backbone passes its target-token hidden states to the pixel prediction head.

**Pixel Prediction Head.** For an H × W image with patch size p, let h = H/p and w = W/p. Spatial unshuffle by factor m leaves the backbone with an (h/m) × (w/m) grid.

The Low-Resolution Head processes this grid with four Transformer blocks and projects each token to m2× 1024 channels. Spatial rearrangement restores the h × w grid with 1024 channels per patch. After fusion with the detail residual, the High- Resolution Head applies six Transformer blocks and projects each patch to 3p2RGB values.

Complete the masked regions of the image to match the description: A glass mug of dark beer topped with a thick, creamy foam.

***Figure 2.** Overview of Beers, a unified model for visual understanding, image generation, and editing. For understanding, the pretrained vision encoder maps an image to visual tokens, which the language backbone processes alongside text tokens to generate a response. During generation and editing, the same encoder and backbone process the noisy target at each denoising step, conditioned on the instruction and any reference image. The pixel prediction head combines the resulting contextual features with bottlenecked, gated patch features from the vision encoder and predicts clean RGB patches to guide sampling from Gaussian noise to the final image.*

**AdaLN-Free Blocks and Time Conditioning.** Both heads use pre-normalization Transformer blocks with RMSNorm \[54\], query-key normalization \[15\], and SwiGLU \[37\] feed-forward layers. We omit AdaLN \[36\] throughout the pixel prediction head and condition the low- and high-resolution blocks on the time through attention.

Each head projects the timestep embedding to its own feature dimension and prepends it as a token to each image sequence. Attention in the pixel prediction head is restricted to tokens from the same image, including its time token where present. Time tokens receive no 2D rotary positional embedding \[38\] and are removed before each head outputs its patch features.

**Bottleneck-Gated Detail Residual.** We extract shallow patch embeddings from the noisy target before the vision encoder adds positional information. These embeddings supply the detail residual through a pathway we call the high branch. A dimension bottleneck limits the information carried by this branch. HiGate is the gated fusion module that combines the high-branch residual with features from the Low-Resolution Head and feeds the result to the High-Resolution Head. Fig. 4 shows how the high branch’s contribution varies over denoising steps.

Let li ∈R1024denote the rearranged low-resolution feature at patch i and ei the corresponding shallow embedding. We transform ei into a residual ai and use a scalar gate predicted from li to form the fused feature zi:

![Equation 1](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-01.png)

![Equation 2](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-02.png)

The projections Wdown and Wup reduce the channel dimension from 1024 to 64 and restore it to 1024, with SiLU activation ϕ between them. The gate g comprises two linear layers with an intervening SiLU. Its final layer is zero-initialized, making the detail residual initially zero.

**RGB-Patch Refinement.** The High-Resolution Head outputs one RGB patch per grid location. Before unpatchification, three Transformer blocks jointly refine these patches. Each patch can then use context from the full patch grid to refine its local RGB values and reduce blocking artifacts at patch boundaries. The refinement blocks operate without a time token. We zero-initialize each block’s attention output projection and feed-forward down projection so that refinement starts as an identity map. Unpatchification finally yields the clean-image prediction ˆx0.

![Figure 3](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/figure-01.png)

***Figure 3.** Data distribution for image understanding, generation, and editing over Stages 1–5. Percentages are sampling shares within each task, weighted by the number of packed sequences each stage assigns to that task. Inner rings show major categories and outer rings their finer-grained breakdown. Stage 5, text-only, and Mask I2I data are not shown.*

***Table 1.** Training recipe of Beers. Resolutions give the minimum and maximum image area. Data types are text-only (T), understanding (U), text-to-image (G), masked image reconstruction (M), and editing (E). Sampling ratios follow the listed order. Batch sizes and task ratios count packed sequences of 8192 tokens. N is the number of 16 × 16 patches in a generated image.*

**Stage 1** **Stage 2** **Stage 3** **Stage 4** **Stage 5** Warm-up Joint pretraining High-res. pretraining Capability expansion SFT

Trainable parameters New modules All All All All Peak learning rate

![Equation 3](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-03.png)

![Equation 4](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-04.png)

Minimum learning rate – –

ViT learning rate –

LR scheduler Constant Constant Constant + cosine Constant Cosine decay Decay steps – – 120K – 8K Warm-up steps Global batch size

Training steps 10K 100K 150K 40K 10K AdamW (β1 = 0.9, β2 = 0.95, ϵ = 10−8), weight decay 0, gradient clipping 1.0 Optimizer Sequence length , noise scaled by Noise level

![Equation 5](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-05.png)

Text-condition dropout 0.1 (T2I, Mask I2I, and editing)

![Equation 6](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-06.png)

Generation resolution

Understanding resolution –

Data types G, M T, U, G, M T, U, G, E T, U, G, E T, U, G, E 1 : 1 1 : 4 : 7 : 4 1 : 4 : 7 : 4 1 : 4 : 7 : 4 1 : 2 : 3 : 2 Sampling ratio

### 3.3. Unified multimodal training

**Training Objectives.** For pixel-space flow matching \[24, 26\], we construct a noisy target by interpolating between a clean image x0 and Gaussian noise ϵ ∼N(0, I):

![Equation 7](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-07.png)

where σ denotes the noise level, sampled from a Shifted Logit-Normal distribution \[10\]. To accommodate different image

![Equation 8](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-08.png)

resolutions, the scaling factor

adjusts the magnitude of the Gaussian noise according to the original number of ViT patches N.

Given the noisy target xσ, noise level σ, and condition c (text and any reference images), the model predicts ˆx0 = fθ(xσ, c, σ). Beers employs a x-prediction and v-loss \[21\]. To prevent excessively large loss weights at low noise levels, a lower bound is imposed on the denominator:

![Equation 9](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-09.png)

During joint training, Beers uses an autoregressive cross-entropy loss for understanding. The loss of each task is normalized independently, and all task losses are summed with equal weights to form the optimization objective for the current training stage:

![Equation 10](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-10.png)

Additionally, to support Classifier-Free Guidance (CFG) \[16\], the text conditioning in image generation and editing is randomly dropped with a probability of 0.1.

**Progressive Multimodal Training.** The training stages and data composition are summarized in Tab. 1 and Fig. 3. Textto-image generation (T2I) conditions on text alone. Masked image reconstruction (Mask I2I) \[14\] conditions on text and a partially masked image, with the complete original image as the target. Instruction-based editing \[2\] conditions on a reference image and an instruction, with the edited image as the target.

In Stage 1, we freeze the pretrained VLM backbone and train all remaining parameters using T2I and Mask I2I tasks. Both tasks are constructed from low-resolution general-domain image–text pairs. T2I establishes the basic capability of generating images from textual descriptions, while Mask I2I trains the model to preserve visible image content and reconstruct masked regions using both textual and visual context. Together, these two tasks provide an initial warm-up for text-conditioned generation and visual-context-guided reconstruction, laying the groundwork for subsequent image editing.

In Stage 2, we perform end-to-end training of all model parameters, jointly optimizing image understanding and text-only tasks alongside T2I and Mask I2I. This stage strengthens the newly introduced generation capabilities, while the understanding data and text-only data maintain the VLM’s language and visual understanding abilities during full-model adaptation to generation. In particular, Mask I2I continues to connect visual-context understanding with pixel-level reconstruction.

Stage 3 replaces Mask I2I with single-turn instruction-based editing and retains T2I, image understanding, and text-only training. The editing data teach the model to translate visual semantics and language instructions into concrete image edits. We increase the generation resolution and decay the learning rate as specified in Tab. 1. Notably, despite using only singleturn editing supervision at this stage, the model already exhibits preliminary zero-shot multi-turn editing capabilities, as discussed in Sec. 4.5.

By the end of Stage 3, the model had acquired foundational image generation and editing capabilities. Building on this, Stage 4 scales up both task complexity and output resolution by incorporating high-resolution images, multi-turn and multi-reference editing samples, and high-quality synthetic data into the training mixture. Throughout this stage, the learning rate is kept fixed at its post-decay value. As training progresses, the model gradually adapts to these more demanding tasks and renders noticeably finer visual details, with the duration of this stage constrained only by our available compute budget.

Stage 5 uses supervised fine-tuning with a curated subset of generation data alongside the other tasks in Tab. 1. This final stage focuses on refining image quality, instruction adherence, and output consistency through carefully curated supervision, further consolidating the multimodal understanding, generation, and editing capabilities acquired during previous stages.

## 4. Experiments

### 4.1. Experimental setup

**Implement Details.** Beers is initialized from Qwen3-VL-4B-Instruct \[1\]. Notably, the Pixel Prediction Head introduces approximately 500M additional parameters. DeepStack \[34\] visual injections are disabled in our implementation. The training corpus comprises text-only modeling, image understanding, T2I generation, Mask I2I, and instruction-based editing. The data composition is summarized in Fig. 3. We follow the five-stage progressive multimodal training procedure described in Sec. 3.3, comprising 310K optimization steps in total. Further training configurations are provided in Tab. 1.

**Evaluation Setup.** We evaluate visual understanding on MathVista (testmini) \[31\], MMBench (English) \[27\], RealWorldQA \[47\], MMStar \[6\], HallusionBench \[13\], AI2D \[19\], and OCRBench \[28\]. For text-to-image generation, we use Qwen-Image- Bench \[20\], OneIG-Bench \[4\], and LongText-Bench \[12\]. For instruction-based image editing, we evaluate performance on ImgEdit-Bench \[52\] and GEdit-Bench \[25\].

### 4.2. Main results

**Image Understanding.** To assess visual understanding retention after joint training, we use the starting checkpoint, Qwen3- VL-4B-Instruct, as the reference in Tab. 2. The comparison covers visual reasoning and fine-grained perception, including text recognition on OCRBench.

***Table 2.** Comparison with representative models on image understanding. The asterisk⋆indicates official results. Model size is reported as understanding (backbone) parameters + generation specific parameters. These conventions also apply to the following tables. **Bold** and underline denote the best and second-best results among UMMs, respectively.*

## Models Size

**MathVista**Mini **MMBench**EN **RealWorldQA** **MMStar** **HallusionBench** **AI2D** **OCRBench**

*Understanding-only Models* Qwen3-VL⋆ INS\[1\] 4B 73.7 85.1 70.9 69.8 57.6 84.1 88.1 Qwen3-VL⋆ 79.5 84.6 73.2 73.2 64.1 84.9 80.8 THK\[1\] 4B

*Unified Multimodal Models* Cheers⋆\[56\] 1.5B 50.5 70.4 60.9 50.9 – – 58.4 **83.9**⋆ InternVL-U \[40\] 2B + 1.7B 53.9 71.7 56.9 53.5 32.4 76.8

79.2⋆ Janus-Pro \[7\] 7B 44.7 58.0 48.3 36.4 71.3 59.0 79.3⋆ 64.7⋆ 78.6⋆ Show-o2 \[50\] 7B 51.8 56.6 36.2 32.4 TUNA⋆\[30\] – – 66.1 61.2 – 79.3 74.3 7B TUNA-2⋆\[29\] 7B + 5B – – 67.7 – – 79.6 79.7 73.1⋆ 85.0⋆ **74.4** Bagel \[8\] 7B + 7B 80.8 67.6 51.8 89.2 **84.2**⋆ **90.3**⋆ 73.6⋆ **78.3**⋆ **67.8**⋆ **91.7**⋆ 82.1⋆ SenseNova-U1 \[9\] 8B + 8B

Beers 4B + 0.5B 74.6 82.0 66.8 70.5 58.8 83.7 82.7

**Image Generation.** Tab. 3 compares Beers with generation-only and unified models on English and Chinese prompts. Qwen- Image-Bench and OneIG measure overall generation performance, while LongText-Bench isolates the ability to render long passages legibly.

***Table 3.** Comparison with representative models on image generation. **Bold** denotes the best result among UMMs, while underline denotes the second-best result.*

**Qwen-Image-Bench**ZH **Qwen-Image-Bench**EN **OneIG** **LongText**

## Models Size

Qual. Aesth. Align. Real. Creat. Overall Qual. Aesth. Align. Real. Creat. Overall ZH EN ZH EN

*Generation-only Models* 0.511⋆ 0.528⋆ 0.979⋆ 0.952⋆ GLM-Image \[53\] 9B + 7B 49.26 50.64 47.90 44.69 45.23 48.19 49.86 49.98 47.49 44.25 44.67 47.86

Qwen-Image⋆\[45\] 20B 48.44 52.25 50.72 43.16 47.30 49.23 48.45 51.18 50.04 43.45 45.37 48.48 0.548 0.539 0.946 0.943 0.978⋆ 0.979⋆ HiDream-O1 \[3\] 8B 48.61 49.75 49.53 43.97 40.96 47.58 48.84 49.69 49.53 43.80 41.05 47.59 0.518 0.521

*Unified Multimodal Models* 0.500⋆ 0.500⋆ 0.860⋆ 0.738⋆ InternVL-U \[40\] 2B + 1.7B 42.34 43.38 40.30 38.13 34.36 40.54 43.92 43.03 41.09 38.87 32.35 40.82

Bagel \[8\] 7B + 7B 46.11 45.88 40.27 39.74 32.69 42.15 45.90 47.20 43.48 40.30 34.83 43.45 0.370 0.361 0.310 0.373 SenseNova-U1⋆\[9\] **0.535** **0.979** 8B + 8B 45.79 47.07 47.78 42.53 43.88 45.99 47.30 50.30 50.58 43.13 46.15 48.28 0.549 0.962 0.533⋆ **0.561**⋆ UniSpace \[51\] 8B + 8B 47.22 45.02 48.54 46.19 40.49 46.05 47.44 46.54 48.94 47.54 43.84 47.05 – –

**48.97** **48.58** **0.535** **0.976** Beers 4B + 0.5B 47.99 51.76 51.56 42.92 46.05 47.85 51.27 50.64 42.67 46.51 0.545 0.963

**Image Editing.** Tab. 4 compares instruction-based editing across individual operations on ImgEdit, including object replacement, background changes, and edits that combine multiple operations. GEdit complements this breakdown by scoring instruction following and perceptual quality separately for Chinese and English instructions.

***Table 4.** Comparison with representative image-editing models on ImgEdit-Bench and GEdit-Bench. Baseline results are taken from published model papers, official project pages, or the identified third-party evaluations, and therefore may use different judges and inference settings. For overall scores, **bold** and underline indicate the best and second-best reported results among UMMs.*

**ImgEdit-Bench** ↑ **GEdit**CN ↑ **GEdit**EN ↑

## Models Size

Add Adjust Extract Replace Remove BG Style Hybrid Action Overall

![Equation 11](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/eq-11.png)

*Editing-only Models* Qwen-Image-Edit-2511† 4.54 4.57 4.13 4.70 4.46 4.36 4.89 4.16 4.81 4.51 8.25 8.13 7.82 8.30 8.20 7.88 20B LongCat-Image-Edit‡ 6B 4.44 4.53 3.83 4.80 4.60 4.33 4.92 3.75 4.82 4.45 8.08 7.99 7.60 8.18 8.00 7.64

*Unified Multimodal Models* InternVL-U 2B + 1.7B 4.13 3.40 2.27 4.13 3.39 3.84 4.77 3.03 4.05 3.67 – – – – – 6.66 TUNA-2 \[29\] 7B + 5B 4.34 4.13 2.22 4.53 4.42 4.36 4.58 3.91 4.28 4.09 – – – – – – BAGEL§ 3.56 3.31 1.70 3.30 2.62 3.24 4.49 2.38 4.17 3.20 – – – 7.36 6.83 6.52 7B + 7B **7.42** **7.47** SenseNova-U1 8B + 8B – – – – – – – – – 3.90 – – – – **4.28** UniSpace 8B + 8B 4.53 4.38 3.61 4.67 4.42 4.23 4.55 2.70 4.47 8.27 7.00 7.38 8.29 7.06 7.41

Beers 4B + 0.5B 3.99 3.36 2.88 4.10 3.76 3.83 4.58 3.07 3.36 3.66 8.38 6.56 7.18 8.25 6.45 7.07

† The Qwen-Image-Edit-2511 values are reported by FireRed rather than the Qwen authors. ‡ LongCat ImgEdit scores are reported by FireRed; GEdit scores are from LongCat’s own release. § BAGEL ImgEdit scores are quoted from the InternVL-U paper; BAGEL GEdit EN scores are from the BAGEL authors.

### 4.3. Ablation study

**Mask I2I.** Table 5 compares visual understanding after 10k training steps. Joint training on understanding and text-to-image generation (U+G) yields a lower score than understanding-only training on all six benchmarks, with the mean falling from 0.604 to 0.529. Adding Mask I2I (U+G+M) improves all six scores relative to U+G, with the largest gain on HallusionBench (0.213 to 0.393). The resulting mean of 0.615 slightly exceeds the understanding-only baseline, with MMBench-EN the only benchmark that remains below it.

**RGB-Patch Refinement.** We ablate the three refinement blocks in generation-only training, holding the data and training hyperparameters fixed. At 30k steps, adding the blocks yields the largest gain in OneIG-Bench text rendering in both English (0.095 to 0.275) and Chinese (0.455 to 0.616). The five-category mean increases in both languages at all three checkpoints.

### 4.4. Analysis

**High-Branch Contribution to HiGate.** Without the bottleneck, the high branch’s share of the HiGate output peaks early, when its input is still heavily corrupted, and then drops sharply (Fig. 4). With the bottleneck, the share is low at the start of sampling and generally rises during denoising.

***Table 5.** Understanding benchmarks after 10k training steps. U denotes understanding, G denotes T2I, and M denotes Mask I2I. The final row is the unweighted mean across benchmarks.*

## Benchmark U only U + G

## U + G + M

**0.693** MMBench-EN v1.1 0.612 0.674 **0.531** MMStar 0.507 0.491 **0.726** AI2D 0.720 0.656 **0.655** RealWorldQA 0.624 0.565 **0.393** HallusionBench 0.390 0.213 **0.713** OCRBench 0.692 0.635

**0.615** Six-benchmark mean 0.604 0.529

![Figure 4](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/figure-02.png)

***Figure 4.** Min-max normalized share of the high branch in the HiGate output as sampling proceeds from noise to image.*

### 4.5. Additional findings

**Latent vs. Pixel Training.** We test whether the latent-to-pixel training strategy studied by Jiang et al. \[17\] also benefits pixel-

![Table 6](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/table-01.png)

Table 6 reports OneIG scores at the end of training. In both languages, training entirely in latent space gives the highest prompt alignment, while training entirely in pixel space gives the best text rendering. Switching from latents to pixels yields intermediate scores on both metrics. For example, on English prompts, switching to pixels gives better text rendering than latent-only training (0.707 vs. 0.566) with slightly lower alignment (0.767 vs. 0.783). Direct pixel training shows no clear overall disadvantage on OneIG, with the highest mean in both languages.

***Table 6.** OneIG scores after 100k training steps. Mean (5) is the five-category average.*

## Training route Align. Text

**Reason.** **Mean (5)**

*English* **0.783** Latent, 100k 0.566 0.195 0.415 Latent 50k + pixel 50k 0.767 0.707 0.240 0.452 **0.778** **0.252** **0.470** Pixel, 100k 0.762

*Chinese* **0.713** Latent, 100k 0.768 0.236 0.446 **0.241** Latent 50k + pixel 50k 0.701 0.816 0.461 **0.851** **0.466** Pixel, 100k 0.694 0.234

**Zero-Shot Multi-Turn Editing.** By the end of Stage 3, all editing examples seen during training are single-turn. We therefore use Stage 3 checkpoints to examine whether the model can use earlier turns when carrying out a new edit. Figure 5 illustrates two cases in which the current instruction leaves part of the edit implicit. In the first, the user specifies that all subsequent edits should be yellow, then asks to change the car body color without naming a color. In the second, the user asks to add a decoration based on the original image after requesting the removal of a tomato. The first case requires carrying a textual constraint forward, while the second requires referring back to an earlier image. With the interaction history available, Beers shows both behaviors in selected examples, before multi-turn editing supervision begins in Stage 4.

![Figure 5](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/figure-03.png)

***Figure 5.** Zero-shot multi-turn editing. In the multi-turn setting, the model edits the current image using the current instruction and the image and text context from earlier turns. In the single-turn setting, the model receives only the current image and instruction.*

## 5. Conclusion

Beers extends a pretrained VLM to joint visual understanding and pixel-space generation through a Two-Level Pixel Pre-diction Head with a Bottleneck-Gated Detail Residual. During pretraining, masked image reconstruction and single-turn instruction-based editing teach the model to generate images conditioned on visual and textual context. This ability to generate from context gives rise to zero-shot multi-turn editing. The model retains visual understanding and generates images from English and Chinese prompts. These findings suggest a path for building UMMs: a lightweight prediction head lets the VLM synthesize pixels, while image-conditioned training develops generation as an extension of understanding.

## References

\[1\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, et al. Qwen3-vl technical report. *arXiv preprint arXiv:2511.21631*, 2025.

\[2\] Tim Brooks, Aleksander Holynski, and Alexei A Efros. Instructpix2pix: Learning to follow image editing instructions. In *2023* *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 18392–18402. IEEE, 2023.

\[3\] Qi Cai, Jingwen Chen, Chengmin Gao, Zijian Gong, Yehao Li, Yingwei Pan, Yi Peng, Zhaofan Qiu, Kai Yu, Yiheng Zhang, Hao Ai, Siying Bai, Yang Chen, Zhihui Chen, Fengbin Gao, Ying Guo, Dong Li, Zhen Shen, Leilei Shi, Jing Wang, Siyu Wang, Yimeng Wang, Rui Zheng, Ting Yao, and Tao Mei. HiDream-O1-Image: A Natively Unified Image Generative Foundation Model with Pixel-level Unified Transformer. *arXiv preprint arXiv:2605.11061*, 2026.

\[4\] Jingjing Chang, Yixiao Fang, Peng Xing, Shuhan Wu, Wei Cheng, Rui Wang, Xianfang Zeng, Gang Yu, and Hai-Bao Chen. OneIG- Bench: Omni-dimensional Nuanced Evaluation for Image Generation. In *Advances in Neural Information Processing Systems*, 2025.

\[5\] Jiuhai Chen, Zhiyang Xu, Xichen Pan, Yushi Hu, Can Qin, Tom Goldstein, Lifu Huang, Tianyi Zhou, Saining Xie, Silvio Savarese, et al. Blip3-o: A family of fully open unified multimodal models-architecture, training and dataset. *arXiv preprint arXiv:2505.09568*, 2025.

\[6\] Lin Chen, Jinsong Li, Xiaoyi Dong, Pan Zhang, Yuhang Zang, Zehui Chen, Haodong Duan, Jiaqi Wang, Yu Qiao, Dahua Lin, and Feng Zhao. Are We on the Right Way for Evaluating Large Vision-Language Models? In *Advances in Neural Information Processing* *Systems*, 2024.

\[7\] Xiaokang Chen, Zhiyu Wu, Xingchao Liu, Zizheng Pan, Wen Liu, Zhenda Xie, Xingkai Yu, and Chong Ruan. Janus-pro: Unified multimodal understanding and generation with data and model scaling. *arXiv preprint arXiv:2501.17811*, 2025.

\[8\] Chaorui Deng, Deyao Zhu, Kunchang Li, Chenhui Gou, Feng Li, Zeyu Wang, Shu Zhong, Weihao Yu, Xiaonan Nie, Ziang Song, et al. Emerging properties in unified multimodal pretraining, 2025. *URL https://arxiv. org/abs/2505.14683*, 8, 2025.

\[9\] Haiwen Diao, Penghao Wu, Hanming Deng, Jiahao Wang, Shihao Bai, Silei Wu, Weichen Fan, Wenjie Ye, Wenwen Tong, Xiangyu Fan, et al. Sensenova-u1: Unifying multimodal understanding and generation with neo-unify architecture. *arXiv preprint*

*arXiv:2605.12500*, 2026.

\[10\] Patrick Esser, Sumith Kulal, Andreas Blattmann, Rahim Entezari, Jonas M ̈uller, Harry Saini, Yam Levi, Dominik Lorenz, Axel Sauer, Frederic Boesel, Dustin Podell, Tim Dockhorn, Zion English, Kyle Lacey, Alex Goodwin, Yannik Marek, and Robin Rombach. Scaling rectified flow transformers for high-resolution image synthesis. In *Forty-first international conference on machine learning*, 2024.

\[11\] Jiaxin Ge, Yiming Qin, Ji Xie, Haozhe Jiang, Xiaochuang Han, Junyi Zhang, Andrew Dai, Yinfei Yang, Jitendra Malik, Ranjay Krishna, Sewon Min, Haiwen Feng, Le Xue, Baifeng Shi, Trevor Darrell, and XuDong Wang. OmniTaskonomy: When does visual generation improve visual understanding? *arXiv preprint arXiv:2609.38079*, 2026.

\[12\] Zigang Geng, Yibing Wang, Yeyao Ma, Chen Li, Yongming Rao, Shuyang Gu, Zhao Zhong, Qinglin Lu, Han Hu, Xiaosong Zhang, Linus, Di Wang, and Jie Jiang. X-Omni: Reinforcement Learning Makes Discrete Autoregressive Image Generative Models Great Again. *arXiv preprint arXiv:2507.22058*, 2025.

\[13\] Tianrui Guan, Fuxiao Liu, Xiyang Wu, Ruiqi Xian, Zongxia Li, Xiaoyu Liu, Xijun Wang, Lichang Chen, Furong Huang, Yaser Yacoob, Dinesh Manocha, and Tianyi Zhou. HallusionBench: An Advanced Diagnostic Suite for Entangled Language Hallucination and Visual Illusion in Large Vision-Language Models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, 2024.

\[14\] Kaiming He, Xinlei Chen, Saining Xie, Yanghao Li, Piotr Doll ́ar, and Ross Girshick. Masked autoencoders are scalable vision learners. In *2022 IEEE/CVF conference on computer vision and pattern recognition (CVPR)*, pages 15979–15988. IEEE, 2022.

\[15\] Alex Henry, Prudhvi Raj Dachapally, Shubham Shantaram Pawar, and Yuxuan Chen. Query-key normalization for transformers. In *Findings of the Association for Computational Linguistics: EMNLP 2020*, pages 4246–4253, 2020.

\[16\] Jonathan Ho and Tim Salimans. Classifier-free diffusion guidance. *arXiv preprint arXiv:2207.12598*, 2022.

\[17\] Dengyang Jiang, Ruoyi Du, Zhennan Chen, Dongyang Liu, Zanyi Wang, Mingzhe Zheng, Xiangpeng Yang, Huanqia Cai, Aiming Hao, Yuming Jiang, Peng Gao, Harry Yang, and Steven Hoi. An empirical study of training pixel-space text-to-image diffusion models. *arXiv preprint arXiv:2608.16887*, 2026.

\[18\] Jiwon Kang, Heeji Yoon, Jaewoo Jung, Jaewon Min, Minkyeong Jeon, Biyeon Hwang, Sangwon Jung, and Seungryong Kim. Transferability between understanding and generation in unified multimodal models. In *European Conference on Computer Vision*, pages 626–647. Springer, 2026.

\[19\] Aniruddha Kembhavi, Mike Salvato, Eric Kolve, Minjoon Seo, Hannaneh Hajishirzi, and Ali Farhadi. A Diagram Is Worth A Dozen Images. In *European Conference on Computer Vision*, 2016.

\[20\] Niantong Li, Guangzheng Hu, Weixu Qiao, Ying Ba, Qichen Hong, Shijun Shen, Jinlin Wang, Fan Zhou, Jianye Kang, Xin Shang, Ziyi He, Wei Wang, Dalin Li, Jiahao Li, Jie Zhang, Kaiyuan Gao, Kun Yan, Lihan Jiang, Ningyuan Tang, Shengming Yin, Tianhe Wu, Xiao Xu, Xiaoyue Chen, Yuxiang Chen, Yan Shu, Yanran Zhang, Yilei Chen, Yixian Xu, Zekai Zhang, Zhendong Wang, Zihao Liu, Zikai Zhou, Hongzhu Shi, Yi Wang, Bing Zhao, Hu Wei, Lin Qu, and Chenfei Wu. Qwen-Image-Bench: From Generation to Creation in Text-to-Image Evaluation. *arXiv preprint arXiv:2605.28091*, 2026.

\[21\] Tianhong Li and Kaiming He. Back to basics: Let denoising generative models denoise. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition*, pages 36115–36125, 2026.

\[22\] Wenkai Li, Wenyi Hong, Zhuoyi Yang, and Jie Tang. Can visual generation expand what unified multimodal models know? *arXiv* *preprint arXiv:2610.21459*, 2026.

\[23\] Yanghao Li, Rui Qian, Bowen Pan, Haotian Zhang, Haoshuo Huang, Bowen Zhang, Jialing Tong, Haoxuan You, Xianzhi Du, Zhe Gan, Hyunjik Kim, Chao Jia, Zhenbang Wang, Yinfei Yang, Mingfei Gao, Zi-Yi Dou, Wenze Hu, Chang Gao, Dongxu Li, Philipp Dufter, Zirui Wang, Guoli Yin, Zhengdong Zhang, Chen Chen, Yang Zhao, Ruoming Pang, and Zhifeng Chen. MANZANO: A simple and scalable unified multimodal model with a hybrid vision tokenizer. In *International Conference on Learning Representations*, 2026.

\[24\] Yaron Lipman, Ricky TQ Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. In *International Conference on Learning Representations*, 2023.

\[25\] Shiyu Liu, Yucheng Han, Peng Xing, Fukun Yin, Rui Wang, Wei Cheng, Jiaqi Liao, Yingming Wang, Honghao Fu, Chunrui Han, Guopeng Li, Yuang Peng, Quan Sun, Jingwei Wu, Yan Cai, Zheng Ge, Ranchen Ming, Lei Xia, Xianfang Zeng, Yibo Zhu, Binxing Jiao, Xiangyu Zhang, Gang Yu, and Daxin Jiang. Step1X-Edit: A Practical Framework for General Image Editing. *arXiv preprint* *arXiv:2504.17761*, 2025.

\[26\] Xingchao Liu, Chengyue Gong, and Qiang Liu. Flow straight and fast: Learning to generate and transfer data with rectified flow. In *International Conference on Learning Representations*, 2023.

\[27\] Yuan Liu, Haodong Duan, Yuanhan Zhang, Bo Li, Songyang Zhang, Wangbo Zhao, Yike Yuan, Jiaqi Wang, Conghui He, Ziwei Liu, Kai Chen, and Dahua Lin. MMBench: Is Your Multi-modal Model an All-around Player? In *European Conference on Computer* *Vision*, 2024.

\[28\] Yuliang Liu, Zhang Li, Mingxin Huang, Biao Yang, Wenwen Yu, Chunyuan Li, Xu-Cheng Yin, Cheng-Lin Liu, Lianwen Jin, and Xiang Bai. OCRBench: On the Hidden Mystery of OCR in Large Multimodal Models. *Science China Information Sciences*, 67: 220102, 2024.

\[29\] Zhiheng Liu, Weiming Ren, Xiaoke Huang, Shoufa Chen, Tianhong Li, Mengzhao Chen, Yatai Ji, Sen He, Jonas Schult, Belinda Zeng, et al. Tuna-2: Pixel embeddings beat vision encoders for multimodal understanding and generation. *arXiv preprint* *arXiv:2604.24763*, 2026.

\[30\] Zhiheng Liu, Weiming Ren, Haozhe Liu, Zijian Zhou, Shoufa Chen, Haonan Qiu, Xiaoke Huang, Zhaochong An, Fanny Yang, Aditya Patel, et al. Tuna: Taming unified visual representations for native unified multimodal models. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition*, pages 15740–15751, 2026.

\[31\] Pan Lu, Hritik Bansal, Tony Xia, Jiacheng Liu, Chunyuan Li, Hannaneh Hajishirzi, Hao Cheng, Kai-Wei Chang, Michel Galley, and Jianfeng Gao. MathVista: Evaluating Mathematical Reasoning of Foundation Models in Visual Contexts. In *International Conference* *on Learning Representations*, 2024.

\[32\] Yiyang Ma, Xingchao Liu, Xiaokang Chen, Wen Liu, Chengyue Wu, Zhiyu Wu, Zizheng Pan, Zhenda Xie, Haowei Zhang, Xingkai Yu, et al. Janusflow: Harmonizing autoregression and rectified flow for unified multimodal understanding and generation. In *2025* *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 7739–7751. IEEE, 2025.

\[33\] Zehong Ma, Longhui Wei, Shuai Wang, Shiliang Zhang, and Qi Tian. Deco: Frequency-decoupled pixel diffusion for end-to-end image generation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 43600–43610, 2026.

\[34\] Lingchen Meng, Jianwei Yang, Rui Tian, Xiyang Dai, Zuxuan Wu, Jianfeng Gao, and Yu-Gang Jiang. Deepstack: Deeply stacking visual tokens is surprisingly simple and effective for lmms. *Advances in Neural Information Processing Systems*, 37:23464–23487, 2024.

\[35\] Xichen Pan, Satya Narayan Shukla, Aashu Singh, Zhuokai Zhao, Shlok Kumar Mishra, Jialiang Wang, Zhiyang Xu, Jiuhai Chen, Kunpeng Li, Felix Juefei-Xu, et al. Transfer between modalities with metaqueries. *arXiv preprint arXiv:2504.06256*, 2025.

\[36\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *2023 IEEE/CVF International Conference on* *Computer Vision (ICCV)*, pages 4172–4182. IEEE, 2023.

\[37\] Noam Shazeer. Glu variants improve transformer. *arXiv preprint arXiv:2002.05202*, 2020.

\[38\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. RoFormer: Enhanced transformer with Rotary Position Embedding. *Neurocomputing*, 568:127063, 2024.

\[39\] Zihan Su, Hongyang Wei, Kangrui Cen, Yong Wang, Guanhua Chen, Chun Yuan, and Xiangxiang Chu. Generation enhances understanding in unified multimodal models via multi-representation generation. In *Proceedings of the 43rd International Conference* *on Machine Learning*, pages 116131–116146, 2026.

\[40\] Changyao Tian, Danni Yang, Guanzhou Chen, Erfei Cui, Zhaokai Wang, Yuchen Duan, Penghao Yin, Sitao Chen, Ganlin Yang, Mingxin Liu, Zirun Zhu, Ziqian Fan, Leyao Gu, Haomin Wang, Qi Wei, Jinhui Yin, Xue Yang, Zhihang Zhong, Qi Qin, Yi Xin, Bin Fu, Yihao Liu, Jiaye Ge, Qipeng Guo, Gen Luo, Hongsheng Li, Yu Qiao, Kai Chen, and Hongjie Zhang. InternVL-U: Democratizing Unified Multimodal Models for Understanding, Reasoning, Generation and Editing. *arXiv preprint arXiv:2603.09877*, 2026.

\[41\] Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, et al. Qwen2-vl: Enhancing vision-language model’s perception of the world at any resolution. *arXiv preprint arXiv:2409.12191*, 2024.

\[42\] Xianbang Wang, Hanhong Zhao, Yiyang Lu, Kangyang Zhou, Linrui Ma, and Kaiming He. Minit2i: A minimalist baseline for text-to-image generation, 2026.

\[43\] Cong Wei, Xuanchi Ren, Bryan Chu, Weiming Ren, Huan Ling, Jiahui Huang, Laura Leal-Taix ́e, Sanja Fidler, Wenhu Chen, Zian Wang, et al. Pixelumm: Encoder-free unified image and video understanding and generation. *arXiv preprint arXiv:2609.38597*, 2026.

\[44\] Chengyue Wu, Xiaokang Chen, Zhiyu Wu, Yiyang Ma, Xingchao Liu, Zizheng Pan, Wen Liu, Zhenda Xie, Xingkai Yu, Chong Ruan, et al. Janus: Decoupling visual encoding for unified multimodal understanding and generation. In *2025 IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 12966–12977. IEEE, 2025.

\[45\] Chenfei Wu, Jiahao Li, Jingren Zhou, Junyang Lin, Kaiyuan Gao, Kun Yan, Sheng-ming Yin, Shuai Bai, Xiao Xu, Yilei Chen, et al. Qwen-image technical report. *arXiv preprint arXiv:2508.02324*, 2025.

\[46\] Penghao Wu, Haiwen Diao, Weichen Fan, Lewei Lu, Dahua Lin, and Ziwei Liu. Uncovering understanding-generation synergy in native unified multimodal models: From representation, task to system. *arXiv preprint arXiv:2609.01607*, 2026.

\[47\] xAI. RealWorldQA. `https://x.ai/news/grok-1.5v`, 2024.

\[48\] Ji Xie, Trevor Darrell, Luke Zettlemoyer, and XuDong Wang. Reconstruction alignment improves unified multimodal models, 2025a. *URL https://arxiv. org/abs/2509.07295*, 1:3, 2025.

\[49\] Jinheng Xie, Weijia Mao, Zechen Bai, David Junhao Zhang, Weihao Wang, Kevin Qinghong Lin, Yuchao Gu, Zhijie Chen, Zhenheng Yang, and Mike Zheng Shou. Show-o: One single transformer to unify multimodal understanding and generation. In *International* *Conference on Learning Representations*, pages 28240–28264, 2025.

\[50\] Jinheng Xie, Zhenheng Yang, and Mike Zheng Shou. Show-o2: Improved native unified multimodal models. *Advances in Neural* *Information Processing Systems*, 38:47490–47518, 2026.

\[51\] Jinbo Yan, Limeng Qiao, Jie Qin, Junyan He, Feize Wu, and Guanglu Wan. Unispace: Unified visual representation and scalable multimodal modeling. *arXiv preprint arXiv:2608.08676*, 2026.

\[52\] Yang Ye, Xianyi He, Zongjian Li, Bin Lin, Shenghai Yuan, Zhiyuan Yan, Bohan Hou, and Li Yuan. ImgEdit: A Unified Image Editing Dataset and Benchmark. In *Advances in Neural Information Processing Systems*, 2025.

\[53\] Z.ai. GLM-Image: Auto-regressive for Dense-knowledge and High-fidelity Image Generation. `https://z.ai/blog/glm-` image, 2026.

\[54\] Biao Zhang and Rico Sennrich. Root mean square layer normalization. *Advances in neural information processing systems*, 32, 2019.

\[55\] Kai Zhang, Lingbo Mo, Wenhu Chen, Huan Sun, and Yu Su. Magicbrush: A manually annotated dataset for instruction-guided image editing. *Advances in neural information processing systems*, 36:31428–31449, 2023.

\[56\] Yichen Zhang, Da Peng, Zonghao Guo, Zijian Zhang, Xuesong Yang, Tong Sun, Shichu Sun, Yidan Zhang, Yanghao Li, Haiyan Zhao, et al. Cheers: Decoupling patch details from semantic representations enables unified multimodal comprehension and generation. *arXiv preprint arXiv:2603.12793*, 2026.

\[57\] Chunting Zhou, Lili Yu, Arun Babu, Kushal Tirumala, Michihiro Yasunaga, Leonid Shamis, Jacob Kahn, Xuezhe Ma, Luke Zettlemoyer, and Omer Levy. Transfusion: Predict the next token and diffuse images with one multi-modal model. In *International* *Conference on Learning Representations*, pages 6446–6469, 2025.

## Appendix

## A. Detailed OneIG training trajectories

We report OneIG scores at each evaluated training checkpoint in Tab. 7. The 100k-step comparison in the main paper uses

the final three rows. Earlier checkpoints show when the routes diverge on text rendering and alignment.

**Table 7.** OneIG scores by training route and total training steps (thousands). L50+Pn denotes 50k latent steps followed by nk pixel steps.

Mean (5) reports the five-category average. The table also shows alignment, text rendering, and reasoning individually.

![Table 8](assets/beers-unlocking-pixel-space-generation-in-pretrained-vision-language-model-e8f5cf75/table-02.png)

**Table 8.** OneIG-Bench scores with and without RGB-Patch Refinement. Each cell reports the three-block model first and the zero-block

model second. Both runs use generation-only training with identical data and training hyperparameters. Evaluation uses 512 × 512

resolution, classifier-free guidance scale 2, timestep shift 1, and 25 sampling steps. Mean (5) averages the five benchmark categories.

## Steps Language Alignment

**Text rendering** **Reasoning** **Style** **Diversity** **Mean (5)**

10k English .531 / .467 .058 / .025 .147 / .127 .237 / .218 .387 / .425 .272 / .252

20k English .587 / .524 .218 / .092 .153 / .150 .249 / .234 .384 / .411 .318 / .282

30k English .631 / .568 .275 / .095 .162 / .152 .225 / .222 .367 / .405 .332 / .288

10k Chinese .438 / .387 .413 / .248 .184 / .185 .231 / .217 .376 / .413 .328 / .290

20k Chinese .496 / .437 .591 / .407 .195 / .188 .245 / .230 .380 / .406 .382 / .334

30k Chinese .542 / .465 .616 / .455 .206 / .182 .234 / .226 .360 / .399 .392 / .345
