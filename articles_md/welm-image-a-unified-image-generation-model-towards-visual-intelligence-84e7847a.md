---
title: "WeLM-Image: A Unified Image Generation Model towards Visual Intelligence"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.07392"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:34:57+00:00"
tags: []
---

# WeLM-Image: A Unified Image Generation Model towards Visual Intelligence

_Original: https://arxiv.org/pdf/2611.07392_

## TECHNICAL REPORT

## WeLM-Image: A Unified Image Generation

## Model towards Visual Intelligence

WeChat Vision, Tencent Inc.

## Abstract

We present **WeLM-Image**, a unified image foundation model that integrates multimodal understanding into text-to-image generation, instruction-guided editing, and multi-reference synthesis. Designed for single-GPU deployment in WeChat’s large-scale consumer applications, the model processes text, reference images, and target latents as one interleaved sequence. A Mixture-of-Transformers (MoT) backbone combines shared attention with independent understanding and generation parameters to limit optimization interference. Equipping each path with Mixture-of-Experts (MoE) modules provides sparse capacity, with 31.7B stored parameters and approximately 5.4B generation parameters activated per target latent token. A generation-oriented data engine combines a knowledge-grounded visual vocabulary with large-scale visual clustering to balance semantic coverage and editing tasks, while training-time evaluation guides iterative data refinement. Bilingual annotations and verified editing supervision support progressive training up to native 1.5K resolution. We optimize generation and editing separately with rubric- and checklist-based rewards, then consolidate the specialized policies through noise-aware on-policy distillation. In the reported overall comparisons, the 1536-resolution model ranks first among the evaluated open-source models on PRISM-Bench, Qwen-Image- Bench, and UnicBench. MeanFlow-based few-step distillation yields WeLM-Image-Turbo, which generates a 1024 × 1024 image in 4.98 s on a single NVIDIA H20 GPU using eight guidance-free steps.

***Figure 1:** Performance and efficiency overview of **WeLM-Image**. **Left:** Throughput (QPM/GPU) compared with representative baselines as the number of input images increases. **Middle:** Aggregate performance on a suite of image-generation benchmarks. **Right:** Aggregate performance on a suite of image-editing benchmarks.*

**Text-to-image generation.** Samples produced by WeLM-Image from text prompts alone, spanning photographic portraits and landscapes, illustration and paper-cut styles, and graphic-design layouts at several aspect ratios. Many of the examples set dense Chinese and English typography directly into posters, signage, and an annotated itinerary map.

Paper-cut illustration style **Style**

Minimal art poster design **Poster**

## →

## →

Add colorful hand-drawn art **Doodle**

Merge person with pet **Compose**

## →

Blend three shots into one **Collage**

## →

Extend to full-body pose **Portrait**

Adjust subject pose **Portrait**

## →

## →

Edit text in the scene **Text**

## →

## →

Remove unwanted passersby **Removal**

## →

**Instruction-guided image editing.** Each block shows the input on the left and the result of a single natural-language instruction on the right, with the edit category tagged in green. The cases cover global restyling, pose and viewpoint change, local insertion and removal, and in-scene text replacement. The Compose and Collage panels additionally draw on two and three reference images, respectively.

## Contents

## 1 Introduction

## 2 Model Architecture

2.1 Architecture Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.2 Unified Interleaved Task Representation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.3 Visual Encoding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.4 MoT–MoE Backbone . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.5 Text-Compatible Unified 3D RoPE . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.6 Output Heads and Joint Objectives . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 3 Data

3.1 Web-Scale Curation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.1.1 Infrastructure . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.1.2 Data Schema . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.1.3 Quality Filtering . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.1.4 Visual Annotation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.2 Coverage and Balance . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.2.1 Visual Vocabulary . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.2.2 Visual Clustering . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3 Task Data . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3.1 Text-to-Image . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3.2 Image Editing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3.3 Multi-Reference . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3.4 Understanding Data . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.4 Training Mixtures and Feedback . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.4.1 Stage-Wise Mixtures . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.4.2 Feedback Loop . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Training

4.1 Initialization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.2 Pretraining and SFT . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3 Post-training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3.1 Text-to-Image Reinforcement Learning . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3.2 Image Editing Reinforcement Learning . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3.3 On-policy Distillation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3.4 Few-step Distillation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.4 Training Infrastructure . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Efficiency

## 6 Evaluation

6.1 Quantitative Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

6.1.1 Text-to-Image & Text Rendering . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

6.1.2 Image Editing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

6.2 Qualitative Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Technical Report iii WeChat

## 7 Conclusion

## 8 Authors

Technical Report iv WeChat

## 1 Introduction

Image generation and editing are important steps toward visual intelligence, requiring models to translate language and visual context into coherent, controllable images. Advances in diffusion and flow-based transformers \[1,2\] have substantially improved image quality and prompt alignment. As the scope of these models expands, their success increasingly depends on fine-grained control: interpreting long Chinese and English prompts with simultaneous constraints on objects, relations, counts, layout, and style \[3\]; rendering long Chinese and English text with accurate content and layout \[4\]; executing complex edits while preserving subject identity \[5\]; and combining multiple references without confusing their attributes or roles \[6\]. These requirements motivate a common representation in which instructions, reference images, and target latents interact throughout synthesis, allowing multimodal understanding to support fine-grained visual control.

Recent image foundation models illustrate different ways to incorporate such understanding into generation. Qwen- Image \[4\] uses a multimodal language model to condition image synthesis and combines semantic and reconstructive image features for consistent editing. HunyuanImage 3.0 \[7\] brings language modeling and image generation into a shared multimodal backbone, while SenseNova-U1 \[8\] further explores joint learning directly from pixels and words. Autoregressive language modeling and continuous image generation impose different optimization and capacity requirements. A scalable unified model must accommodate these differences while maintaining effective interaction between instructions, reference images, and generated content.

For WeChat’s consumer-facing services, the design must also account for large request volumes and affordable serving costs. We therefore pursue resource efficiency as a primary design objective, treating single-GPU deployment and low per-request cost as constraints on model scale and inference design from the outset. Our goal is to maximize overall capability across generation, editing, multi-reference composition, and text rendering within a practical parameter and serving budget. This requires joint consideration of model capacity, the growing context of multiple references, and the number of inference steps.

To address these modeling and deployment requirements, we present WeLM-Image, a unified image foundation model that integrates multimodal understanding into text-to-image generation, instruction-guided editing, and multi-reference synthesis. All three tasks are expressed as interleaved text and image sequences within one backbone. We adopt a dual-path Mixture-of-Transformers (MoT) \[9,10\] design to give understanding and generation independent parameters, and equip each path with its own Mixture-of-Experts (MoE) modules \[11, 12\], forming a MoT–MoE backbone. In this design, MoT provides specialization across the two objectives to reduce optimization interference; MoE expands capacity within each path through sparse expert activation. Despite this parameter separation, shared attention connects both paths at every layer, allowing target latents to draw jointly on textual instructions, semantic image features, and detailed visual references. With greater active capacity assigned to generation, the model scales to 31.7B stored parameters while activating approximately 5.4B generation parameters per target latent token.

We complement the backbone with WeLM-Image-VAE, trained through reconstruction, semantic alignment, and text-oriented decoder fine-tuning to support visual fidelity and text rendering. Building on rotary position embeddings \[13\] and their multimodal extensions \[14\], our text-compatible unified three-dimensional rotary positional embedding (3D RoPE) preserves the pretrained language positional transformation while adding spatial structure to image latents. During sampling, conditioning tokens are computed once and cached, so each denoising step recomputes only the noisy target latents (Section 2).

To develop these capabilities through training, we organize data construction around semantic coverage, text accuracy, and edit controllability. Starting from a curated pool of approximately 0.6B images, a knowledge-grounded visual vocabulary makes named concepts retrievable, while large-scale visual clustering organizes coherent appearance patterns. Together, these structures guide semantic rebalancing and task-balanced editing construction. Bilingual captions enriched with OCR information describe visible text and layout; editing pairs are verified against the actual source–target changes, and multi-reference samples bind each input image to the attributes it contributes. Training-time evaluation feeds back into filtering, sampling, task assignment, and mixture ratios to address observed weaknesses. Progressive pretraining couples image-to-text and text-to-image learning in its early stages, then concentrates on generation, editing, and multi-reference tasks as resolution increases. High-resolution continuation and supervised fine-tuning extend the model to native 1.5K generation and complex visual instructions.

After supervised fine-tuning, we optimize generation and editing in separate reinforcement-learning branches to address their distinct quality criteria. Generation uses rubric-based prompt alignment \[15\] alongside aesthetic, textrendering, and visual-naturalness rewards. Editing uses instruction-specific checklists to assess the requested change, content preservation, and visual quality, with instruction following gating the reward. Noise-aware on-policy distillation \[16,17\] then consolidates the specialized policies into one model: prompt-enhanced teacher predictions guide global semantics and layout at high noise levels, while standard RL teacher predictions supervise local refinement

Technical Report 1 WeChat

![Figure 2](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-01.png)

***Figure 2:** Overview of the WeLM-Image architecture. Tokens on the understanding (UND) and generation (GEN) paths retain path-specific projections and experts while sharing masked self-attention over one packed multimodal sequence.*

at low noise levels. Finally, MeanFlow-based few-step distillation \[18\] yields WeLM-Image-Turbo, which supports guidance-free generation and editing with eight sampling steps.

Across these stages, token-budget packing \[19\], fully sharded data parallelism (FSDP) \[20\], and context parallelism \[21\] jointly support the 30B-class model and packed sequences of up to 64K tokens (Section 4.4).

To assess both model capability and deployment efficiency, we evaluate WeLM-Image across image generation, bilingual text rendering, image editing, multi-reference composition, and inference cost. In the reported overall comparisons, the 1536-resolution model leads the evaluated open-source models on PRISM-Bench \[22\] and Qwen- Image-Bench \[23\] (Table 5), as well as UnicBench \[24\] and WeGenEditBench (Table 14). These results demonstrate strong generation and editing capabilities within a single model. Complementing these quality results, WeLM-Image- Turbo generates a 1024 × 1024 image in 4.98 s on one NVIDIA H20 GPU, an 11.4× speedup over the 50-step base model with classifier-free guidance \[25\]. On the same GPU, Turbo completes editing with one to four input images in 6.78–13.17 s, producing a 1024×1024 output in each case (Table 4). Through this report, we document the model design and the complete data, training, and deployment methodology behind WeLM-Image, providing a practical basis for further advances in unified visual intelligence.

## 2 Model Architecture

### 2.1 Architecture Overview

WeLM-Image is a unified model for image creation, instruction-guided editing, and multi-reference generation. Its architecture combines an interleaved multimodal sequence representation with a dual-path Mixture-of-Transformers (MoT) backbone \[9, 10\] whose understanding (UND) and generation (GEN) paths each incorporate Mixture-of- Experts (MoE) feed-forward layers \[11,12\]. We refer to this architecture as MoT–MoE. Understanding tokens (text and image ViT) take the UND path, and generation tokens (clean and noisy image VAE) take the GEN path, while learned routers select experts within the chosen path. Shared attention couples the two paths, which otherwise keep independent projections, normalization, and experts. As illustrated in Figure 2, heterogeneous multimodal inputs are normalized into a common interleaved representation. Text and visual elements are independently encoded, projected into model-width token sequences, and serialized in their original semantic order as typed segments within a single sequence. Task structure is therefore expressed through token arrangement and attention masks rather than task-specific input pipelines, allowing the same backbone to process all examples through one uniform sequence

Technical Report 2 WeChat

![Figure 3](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-02.png)

***Figure 3:** Representative source-ordered sequences under the unified interleaved task representation. Blue and green denote the UND path and GEN path, respectively. Orange underlining marks supervised segments. The dashed ViT segment is optional.*

interface. The unified backbone connects to modality-specific output heads: a language-model head for discrete text prediction and a flow-matching head \[2\] for continuous image generation. This allows understanding and generation to share one representation space while retaining output mechanisms suited to each modality.

### 2.2 Unified Interleaved Task Representation

WeLM-Image is trained jointly on text question answering, visual understanding, text-to-image synthesis, instructionguided editing, and multi-reference generation. Because these tasks differ in schema, sequence length, and image count, task-specific input pipelines are difficult to maintain, and image-resolution bucketing does not yield balanced compute. We therefore adopt a unified interleaved task representation in which the model, the packer, and the training losses operate on one ordered multimodal sequence rather than on task-specific formats. This shared interface removes the need for task-specific input pipelines, while packing by total token count balances computation using the complete multimodal sequence rather than image resolution alone.

Formally, each sample is serialized as typed text and visual segments that preserve source order,

![Equation 1](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-01.png)

Sk ∈{text segment, image segment}.

Here, K is the number of segments, Sk is the k-th segment, and S is the resulting source-ordered sequence; semi-colons denote segment concatenation. In implementation, text is tokenized with the pretrained language-model tokenizer, while each visual segment is placed as continuous ViT or VAE embeddings. After embedding, all segments share the model hidden width and enter the same backbone.

Figure 3 illustrates how this shared interface instantiates two task families. In the generation template, each of the N reference images contributes an adjacent clean-VAE segment and ViT segment, which take the GEN path and UND path, respectively. The instruction subsequently takes the UND path, whereas the noisy target VAE takes the GEN path and receives flow-matching supervision. The number of reference images then determines the task instance. Setting N = 0 yields text-to-image generation, whereas N ≥1 extends the same template to editing and multi-reference generation. In the understanding template, an optional input-image ViT segment and the question precede the response. All included segments take the UND path, while next-token cross-entropy is applied only to the response. Consequently, omitting the optional ViT segment reduces the same template to pure-text question answering.

At training time, these per-sample templates are concatenated into one packed sequence while preserving their segment structure and resetting position indices independently for each sample. Because concatenation would otherwise permit information leakage between samples, the shared-attention mask imposes cross-sample isolation and task-dependent visibility, as described in Section 2.4.

### 2.3 Visual Encoding

To instantiate these interleaved templates, each image segment is represented through two complementary visual encoders. A Vision Transformer (ViT) encoder \[26,27\] captures high-level content such as objects, spatial relations, layout, and text, while WeLM-Image-VAE maps the image into compact continuous latents that retain the visual details needed for reconstruction and generation. Both representations are projected into backbone tokens and placed in the same interleaved sequence. Reference images therefore provide both content-level guidance and reconstructionlevel visual context, whereas target images are modeled as noisy VAE latents and recovered through flow matching.

Technical Report 3 WeChat

![Table 1](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-01.png)

***Table 1:** VAE reconstruction and generation. Best results are in bold and second-best are underlined. A dash indicates that generation was not evaluated.*

**VAE training.** We train the VAE with a principal-component compression strategy that encourages its compact latent space to preserve the dominant structure of the visual representation instead of allocating equal capacity to all pixel-level variation. This design is intended to retain semantically important content and fine visual detail under compression, providing latents that support both faithful reconstruction and generative modeling. Specifically, training proceeds in three stages: reconstruction pretraining, semantic alignment, and text-oriented decoder fine-tuning. Given an image x, the encoder E produces z = E(x) and the decoder D reconstructs ˆx = D(z). The reconstruction and combined objectives are

Lrec = ∥x −ˆx∥1 + LLPIPS, LVAE = 1.5 Lrec + 10 Lrep, (2)

where LLPIPS is the perceptual reconstruction loss \[28\] and Lrep is the representation-alignment objective defined below. Stage I jointly optimizes E and D with Lrec. Stage II adds Lrep and jointly trains the autoencoder and a representation predictor. Stage III freezes E and fine-tunes D on text-rich images with Lrec.

Stage II implements representation alignment by jointly training a lightweight diffusion transformer gϕ \[1\] to recover high-level semantic features from corrupted latents and thereby inject them into the latent space. We draw a scalar ϵt ∼N(0, 1) and set t = σ(ϵt), where σ is the logistic sigmoid. Independently, we sample latent-shaped noise ϵ ∼N(0, I), where I is the identity covariance, construct zt = (1 −t)z + tϵ, and predict rz = gϕ(zt, t). Here, ϕ denotes the predictor parameters, zt the corrupted latent, and rz the predicted semantic feature. We align rz with features r from a frozen DINOv2 encoder \[29\] by matching their normalized self-similarity matrices:

![Equation 2](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-02.png)

rep

For each image, r, rz ∈RM×dare feature matrices over M aligned visual positions and d feature channels. The bars denote row-wise ℓ2 normalization,⊤denotes transpose, and ∥·∥F is the Frobenius norm. This objective preserves the pairwise semantic geometry of DINOv2 features \[29\] while remaining invariant to global scaling and orthogonal transformations of the feature space.

**Reconstruction and generation results.** To validate this staged training, we evaluate reconstruction with PSNR and SSIM on COCO and a 5k-image ImageNet subset at 512 resolution, and on an in-house set of text-rich posters at 1024, as summarized in Table 1. WeLM-Image-VAE attains the highest PSNR on all three reconstruction sets and, under the same 8× spatial compression and 16 latent channels used by Qwen-VAE \[4\], FLUX-VAE \[30\], and NextStep-VAE \[31\], remains competitive in SSIM. Reconstruction alone does not decide whether a tokenizer is a good generator, so we freeze each VAE and train a class-conditional LightningDiT-XL/2 \[32\] on ImageNet-1K at 256×256. The diffusion head uses v-prediction \[33\] with a batch size of 256 and a learning rate of 10−4, without timestep shift. After 80 epochs we sample 50k images without classifier-free guidance \[25\] and report FID \[34\] and IS \[35\]. Hunyuan-3.0-VAE \[7\] is omitted from this comparison because the autoencoder is larger than LightningDiT- XL/2 itself, so encoding and decoding would dominate the training loop and make the 80-epoch protocol impractical. Under this protocol WeLM-Image-VAE attains the highest IS and the lowest FID among 16-channel tokenizers. A controlled ablation further shows that WeLM-Image-VAE accelerates pretraining convergence relative to the alternative VAE, providing end-to-end evidence for its use in the main model.

Technical Report 4 WeChat

![Table 2](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-02.png)

***Table 2:** Configuration and parameter scale of the WeLM-Image MoT–MoE backbone. The UND path and GEN path use independent weights. The full-model total includes the ViT encoder and excludes the VAE.*

### 2.4 MoT–MoE Backbone

MoT and MoE address two distinct requirements. MoT separates understanding and generation into independent parameter paths while retaining joint attention for cross-modal interaction. This separation reduces optimization interference between the two tasks, which differ substantially in their representations and training objectives \[9,10\]. However, scaling a dense MoT backbone requires widening its feed-forward layers, increasing the parameters and computation activated by every token. MoE offers a more efficient way to increase model capacity by adding experts while activating only a sparse subset for each token \[11,12\]. A single expert pool shared by understanding and generation would nevertheless weaken the task separation introduced by MoT and could reintroduce interference that hinders convergence. We therefore equip each MoT path with an independent MoE, preserving understanding–generation decoupling while enabling sparse parameter scaling. The resulting backbone retains standard ViT and VAE interfaces and does not rely on additional timestep-conditioned normalization modules such as AdaLN or AdaLN-Zero \[1\].

Operationally, the backbone contains 27 decoder layers with a hidden size of 2,048. The full multimodal model, including the ViT encoder, stores 31.7B parameters; the independent 83.7M-parameter VAE is excluded. Counts use B = 109and include frozen parameters in stored totals (Table 2). The backbone instantiates this dual-path MoT design in every decoder layer: each layer keeps separate parameters for the UND path and GEN path and couples them through joint attention. The first layer (Layer 0) uses a path-specific dense FFN with intermediate size 11,264, whereas Layers 1–26 replace each dense FFN with a path-specific MoE sublayer. MoT therefore supplies the two computation paths of the backbone, while MoE provides sparse conditional capacity inside the feed-forward sublayer of each path.

With top-6 expert routing on the UND path and top-20 expert routing on the GEN path, each token on the former activates approximately 2.2B decoder parameters, while each latent token on the latter activates approximately 5.4B parameters in the generation component. During sampling, conditioning tokens are computed once and cached, whereas noisy target latents are recomputed at every denoising step; the 5.4B activated-parameter figure therefore refers to the generation component repeatedly evaluated for each target latent.

**MoT paths and joint attention.** Each token is assigned to a fixed path according to its representation type: text and ViT tokens use the UND path, while clean reference and noisy target VAE tokens use the GEN path. At each decoder layer, hidden states are gathered by path and mapped to queries, keys, and values through path-specific pre-attention RMSNorm \[37\] and Multi-head Latent Attention (MLA) projections \[38\]. These tensors are then scattered back to their original sequence positions, and a single masked scaled-dot-product attention operation is applied across both paths. Parameter specialization therefore does not partition the attention context. A noisy target query on the GEN path, for example, can attend to text and ViT keys/values from the UND path as well as clean reference keys/values from the GEN path. Which cross-path connections are visible is determined by the attention mask.

Figure 4 illustrates the block-structured attention mask for a representative prompt–condition–CoT–target sequence. The mask first isolates packed samples, producing independent diagonal blocks in which tokens can attend only within the same sample. Inside each block, text follows causal order: a query can read permitted earlier segments and only current-or-earlier positions within its own text segment. ViT and clean reference VAE tokens instead use bidirectional attention within their respective image segments while retaining access to permitted earlier context. Noisy-target VAE tokens likewise attend bidirectionally within the target latent grid and read all preceding non-

Technical Report 5 WeChat

![Figure 4](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-03.png)

***Figure 4:** Block-structured attention mask for a generation sequence containing prompt text, a condition image, CoT text, and a noisy target. Rows denote queries and columns denote keys/values; gray cells are visible and white cells are masked. Text blocks use causal attention, whereas the condition image and noisy target use bidirectional attention within their respective blocks. Each block can attend to preceding conditions, while noisy-target keys/values remain hidden from earlier blocks. Purple marks CoT tokens receiving cross-entropy supervision, and the inset shows isolation between packed samples.*

target conditions, but their keys and values remain invisible to every other segment. This asymmetry prevents target leakage while preserving full spatial interaction during denoising.

After joint attention, the outputs are regrouped by path and passed through their respective output projections before the residual update. Each decoder layer therefore combines path-specific parameters with a shared attention context whose information flow is controlled by the mask.

**MoE feed-forward sublayers.** Following the shared-attention sublayer, MoE expands the feed-forward capacity of each MoT path without activating every parameter for every token. This allows the model to represent the heterogeneous concepts and appearance patterns present in multimodal data at tractable compute. Layers 1–26 use this sparse computation, while the first block retains path-specific dense FFNs.

A purely routed MoE is less suitable for computation required by most tokens. Recurring conditions, such as flowmatching timestep information and common language or visual concepts, benefit from a stable path, whereas load balancing deliberately distributes traffic across routed experts. Without shared experts, such common computation may be fragmented and redundantly learned throughout the routed pool. We therefore combine 64 routed experts with two always-active shared experts \[38\] in each path: the shared experts provide a common computational basis, while routing reserves most sparse capacity for specialized and long-tail patterns. For the hidden state hi of token i at a sparse decoder layer and path p ∈{und, gen}, the feed-forward output is

![Equation 3](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-03.png)

shared

![Equation 4](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-04.png)

routed

and Erouted Here, s and e index shared and routed experts, respectively; Eshared are their feed-forward mappings, Tp(i) is the selected subset of the 64 routed experts, and αp,e(hi) is the corresponding mixture weight. Each path owns its sigmoid-scored router and expert pool \[39\]. The shared experts are active for every token on that path. Here, “shared” means shared within a path, not shared between the UND path and GEN path. For token i on path p, routing uses

p,e p,s

![Equation 5](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-05.png)

Kund = 6, Kgen = 20,

where hi is the hidden state of token i, gp,e(hi) is the router logit for expert e, σ is the sigmoid function, ui,e is the resulting routing score, bp,e is a non-gradient correction bias, Kp is the number of selected experts, and Tp(i) is their index set. The mixture coefficients αp,e are obtained by normalizing the original sigmoid scores ui,e over the selected experts and applying a routed scaling factor of 2.446. The correction bias changes expert selection but

Technical Report 6 WeChat

![Figure 5](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-04.png)

***Figure 5:** Text-compatible unified 3D RoPE. (a) In token-coordinate space, text and ViT tokens remain on the diagonal (p, p, p), whereas VAE tokens retain t = p and occupy a centered local h–w grid (p, p + ∆h, p + ∆w). (b) The pretrained rotary channel pairs are assigned to t, h, and w in interleaved order, and the resulting three-axis RoPE is applied once to the rotary subspaces of queries and keys in each attention layer.*

not the mixture weights. The asymmetric top-k assigns more active feed-forward capacity to appearance synthesis, while the disjoint routers and expert parameters prevent the two token populations from competing for one expert pool.

Beyond asymmetric capacity allocation, stable expert utilization requires an explicit balancing mechanism. The MoE on each path therefore maintains its own load statistics and a non-gradient correction bias. If np,e is the assignment count accumulated for expert e on path p during the current balancing interval and ¯np is the mean over the 64 routed experts, the bias is updated by

![Equation 6](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-06.png)

Here, η \> 0 is the bias-update step size, and meanm averages over the 64 routed experts indexed by m. Overloaded experts become less likely to be selected and underloaded experts more likely to be selected. The subsequent zero-mean projection prevents the bias drift observed when this constraint is omitted. A sequence-level auxiliary loss \[39\] with coefficient 10−4adds a weak differentiable regularizer, but the bias update remains the primary assignment correction so that load balancing does not dominate the language or flow-matching objectives.

### 2.5 Text-Compatible Unified 3D RoPE

Text and visual tokens share one attention context but require different positional structures. The backbone inherits a pretrained one-dimensional RoPE \[13\]. Visual generation, however, requires intra-image spatial structure that a purely sequential index cannot express: patches in the same VAE latent grid often share one packed sequence position, so 1D RoPE does not distinguish height from width. Following multidimensional RoPE designs for multimodal inputs \[14\], we lift rotary embeddings to a single three-axis coordinate system (t, h, w), where t is the sequence-axis coordinate and h and w are the spatial row and column coordinates, and use one rotary operator in each attention layer rather than stacking a second spatial encoding on top of the language RoPE. Figure 5 presents the resulting construction from complementary token-coordinate and channel-allocation views.

**Interleaved axis allocation.** Panel (b) of Figure 5 shows the channel-wise mapping. The 64-dimensional rotary subspace of each query and key forms 32 channel pairs. We reuse their original inverse frequencies and assign 12 pairs to t and 10 pairs each to h and w. These assignments are interleaved across the frequency order rather than grouped into contiguous blocks. This interleaving keeps the range of rotary periods comparable across the three axes. By contrast, a grouped split would assign each axis a contiguous frequency band and therefore impose systematically different period ranges. This mismatch is particularly harmful when the temporal axis receives the higher-frequency pairs: its shorter periods wrap within long packed prompts, which in our experiments led to gradient-norm spikes and disrupted training. Distributing every axis across the full frequency spectrum avoids this imbalance while retaining axis-specific geometric coordinates.

**Compatibility with pretrained text RoPE.** Panel (a) shows why text compatibility is exact rather than approximate. Let k ∈{1, . . . , 32} index the rotary channel pairs and ωk denote the inverse frequency of pair k. The 3D construction reuses these frequencies and assigns each pair to one axis a(k) ∈{t, h, w} using the interleaved mapping defined above. For a text token, p is the same position index used by the pretrained language model, and its three coordinates

Technical Report 7 WeChat

are (t, h, w) = (p, p, p). The 3D phase and its reduction to the pretrained 1D phase can then be written together as

![Equation 7](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-07.png)

3D

3D

![Equation 8](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-08.png)

Because RoPE applies the same sine and cosine rotations whenever the phases match, text tokens receive exactly the same positional transformation as in the pretrained language model. The interleaved axis assignment changes the rotation only for tokens with spatially offset coordinates, namely VAE latent tokens. It therefore adds spatial structure to visual latents while preserving the pretrained positional encoding for text.

**Visual-token coordinates.** ViT and VAE tokens use different coordinate assignments within this scheme. All tokens in a ViT image segment retain the shared segment coordinate (p, p, p) because their patch-level geometry has already been encoded by the vision encoder. The VAE grid likewise shares one packed position, but it has no such encoder-side spatial RoPE and therefore needs explicit height–width structure in the backbone. Consequently, only VAE appearance tokens keep the temporal index fixed while adding a centered spatial offset,

![Equation 9](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-09.png)

For each latent token, ∆h and ∆w are its row and column offsets from the center of the VAE latent grid; all tokens in the same image segment share the anchor p. The local grid is centered so that images of different sizes share a common spatial origin and do not inherit a resolution-dependent top-left bias. Adding p as an anchor keeps the phase at text–image boundaries continuous, while intra-image relative geometry is carried by (∆h, ∆w). Attention therefore sees a single rotary system in which text remains on the original 1D manifold, ViT tokens occupy a shared segment index, and VAE latents occupy a local 2D neighborhood around that index.

### 2.6 Output Heads and Joint Objectives

**Modality-specific supervision.** After the unified sequence has passed through the backbone, the resulting hidden states are decoded by separate modality-specific heads. Text states on the UND path are read by the language-model head and trained with autoregressive next-token prediction. Noisy target states on the GEN path are projected into the VAE latent space, where they parameterize a flow-matching velocity. Condition tokens—instructions, ViT features, and clean reference latents—enter attention as context and do not receive generation-head supervision.

Accordingly, generation supervision is implemented through conditional flow matching \[2\]. For a clean latent z, Gaussian noise ϵ ∼N(0, I), and a sampled timestep t ∈\[0, 1\], we define the interpolant zt and target velocity v⋆as

![Equation 10](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-10.png)

The generation head predicts ˆvθ(zt, c, t), where c is the conditioning context and θ denotes the model parameters, and is trained by

![Equation 11](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-11.png)

FM

The expectation is taken over training latents, Gaussian noise, and sampled timesteps, and ˆvθ has the same shape as v⋆.

**Joint objective and loss normalization.** Supervised response and CoT positions use standard autoregressive cross entropy LCE. Together with the router regularizer, these two task losses form the joint objective

L = λCE LCE + λFM LFM + λaux Lrouter. (11)

Here, Lrouter is the expert-load regularizer, and λCE, λFM, and λaux weight the text, flow-matching, and router terms, respectively. In the current configuration, these weights are 0.25, 1, and 10−4.

Packed multi-resolution training uses different reduction units for the two primary objectives. The cross-entropy loss is averaged over supervised text tokens, whereas the flow-matching loss is first averaged over all VAE tokens within each target image and then aggregated at the image level. Consequently, a 1024 × 1024 target and a 1536 × 1536 target contribute equally to the flow-matching objective despite containing different numbers of latent tokens. This image-level normalization prevents larger images from receiving greater weight solely because of their resolution and ensures balanced optimization across image areas. The timestep schedule and remaining optimization details are given in Section 4.

Technical Report 8 WeChat

![Figure 6](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-05.png)

## 1 Web-Scale

## Data Collection

## Sources

Internal Data

Internet Data

Public Datasets

Licensed Datasets

...

**~5B**

Raw Image-Text Pairs

## 6 Final Training

## Data Mixtures

Text-to-Image Data

Image Editing Data

Text-only Data

Vision-Language Data

***Figure 6:** Overview of the data refinement, annotation, and training-mixture construction pipeline.*

## 3 Data

Data plays a central role in WeLM-Image. The natural frequency of web-scale image-text pairs is not a usable recipe for controllable generation: head concepts dominate the pool, long-tail visual semantics remain under-exposed, and free-form editing construction collapses onto a few common operations. Prior work on billion-scale image-text datasets likewise shows that filtering and curation materially determine the value of a raw web pool \[40, 41\]. As shown in Figure 6, we therefore build a generation-oriented data engine that reorganizes this pool around what the model must learn to generate, edit, and compose, rather than around becoming a general vision–language assistant.

Specifically, the pipeline first refines noisy web data for quality, retaining a curated image pool with aesthetic, resolution, OCR, and safety signals. It then indexes the pool along two complementary structures: a knowledge-grounded vocabulary that makes named visual concepts addressable, and large-scale visual clustering that groups images by unnamed but coherent appearance. These two structures supply coverage and balance. On this organized pool we construct text-to-image data, instruction-guided editing and multi-reference generation data, and text-only together with vision-language instruction data, including VQA, that support the prompt interpretation on which generation depends. Finally, training-time evaluation feeds back into filtering, sampling, and mixture ratios, so that data composition remains an active optimization variable rather than a fixed recipe.

### 3.1 Web-Scale Curation

#### 3.1.1 Infrastructure

**Storage and Resource Scheduling.** The raw data is stored as individual objects in cloud object storage (COS), using a bucketed layout that supports cross-region and cross-cluster access without packaging images into large archives. Ray services \[42\] dynamically schedule heterogeneous GPU and CPU workers, while Pulsar queues decouple storage I/O from data ingestion, cleaning, annotation and quality-control jobs. This compute- and message-driven design supports parallel processing and asynchronous result feedback at web scale.

**Data Indexing.** As shown in Figure 7, the processed results are synchronized to three complementary systems. Structured and semi-structured outputs are persistently stored in COS. Textual, vector, attribute, and metadata fields are indexed in Elasticsearch (ES) for sample-level inspection, retrieval, online queries, combined filtering, statistical analysis, and export. Dense annotation features are stored in a high-performance feature key–value store. A datamanagement system built on these services supports dynamic dataset assembly for different training and validation requirements. Targeted subsets with specific quality levels, sources, styles, or vertical domains can typically be selected and exported within half a day. The full pipeline sustains more than 15,000 QPS, with selected modules exceeding 100,000 QPS, and has remained stable over multi-month production runs. This shared infrastructure provides the foundation for consistently normalizing and processing heterogeneous data sources.

Technical Report 9 WeChat

![Figure 7](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-06.png)

***Figure 7:** Scalable data infrastructure based on distributed COS storage, Ray services, Pulsar queues, ES retrieval, feature KV storage, and dynamic dataset assembly.*

#### 3.1.2 Data Schema

On top of this infrastructure, each raw image-text sample is normalized into a unified schema that preserves image identity, source metadata, resolution, aspect ratio, raw text, and storage information. The shared representation gives filtering, annotation, retrieval, and task-construction stages access to the same sample identity and metadata fields, so the same quality-control and attribute-extraction operators can be applied consistently across otherwise heterogeneous sources.

#### 3.1.3 Quality Filtering

**Pool Refinement.** Using this unified representation, we refine a raw pool of approximately 5 billion images collected from internal data, Internet data, public datasets, and licensed datasets. The pool is progressively refined through successive quality-control stages. After this process, approximately 0.6 billion images are retained as the curated image pool. Both the resolution and aesthetic statistics in Figure 8 are computed over this filtered 0.6B-image pool. Notably, 59.74% of the retained images fall into the 1024-or-higher resolution groups, providing a substantial highresolution foundation for subsequent training-data construction.

**Quality and Safety.** The raw pool is processed by scalable operators for resolution thresholding, blur and clarity assessment, deduplication, and safety filtering, following quality-control dimensions established in large-scale image–text curation \[40, 41\]. Low-resolution, blurry, duplicated, unsafe, and otherwise low-quality samples are removed, and pornographic or other sexually explicit NSFW content is excluded before downstream annotation and training.

**Aesthetic Scoring.** For aesthetic quality assessment, we train an internal model inspired by Elo-style pairwise preference modeling, a formulation also used to learn preferences among text-to-image outputs \[43\]. Pairwise human or model judgments are aggregated into relative rankings and distilled into a scoring model that captures our internal criteria for visually appealing and trainable images. Figure 8 jointly summarizes the resolution and internal aesthetic distributions of the filtered pool. Most samples are concentrated in the middle aesthetic score ranges, while the continuous score provides a flexible signal for constructing mixtures with different quality and coverage requirements.

To make the aesthetic score qualitatively interpretable, we organize representative images into four broad score ranges. Figure 9 reserves four examples for each interval, allowing the visual characteristics captured by the aesthetic model to be inspected directly.

The filtering operators also act as attribute extractors rather than only as binary gates. Their fine-grained quality, resolution, safety, and content signals are retained for downstream sampling, routing, mixture construction, and distribution diagnosis.

Technical Report 10 WeChat

![Figure 8](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-07.png)

**8.46%**

512p

***Figure 8:** Resolution and internal aesthetic score distributions of the filtered 0.6B-image pool.*

**0–25** **25–50** **50–75** **75–100**

***Figure 9:** Representative samples from four AES score ranges. Images are center-cropped to a common aspect ratio for comparison. Each column contains four examples from the corresponding interval.*

#### 3.1.4 Visual Annotation

**VLM Annotation.** With visual quality controlled, a large VLM produces structured annotations that describe the content of each retained image. These annotations provide a reusable semantic layer for retrieval, clustering analysis, knowledge-graph alignment, and later task-specific data construction.

**OCR and Watermarks.** OCR and watermark operators identify text-heavy content, including screenshots, posters, advertisements, documents, UI layouts, and other special cases. The extracted signals preserve textual and layout information that can later be incorporated into task-specific captions instead of being lost during quality filtering.

**Semantic Tags.** Tags capture entities, attributes, styles, scenes, and other compact visual semantics. Together with

Technical Report 11 WeChat

{

"word": "canonical visual concept name used as the primary node key",

![Figure 10](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-08.png)

***Figure 10:** Structured representation of a final visual concept node.*

the structured VLM, OCR, and watermark outputs, they convert the curated image pool into quality-aware and semantically annotated assets from which downstream datasets can be retrieved, balanced, and constructed.

### 3.2 Coverage and Balance

After refinement and reusable annotation, we organize the curated pool along two complementary axes. The knowledgegrounded vocabulary makes named visual concepts explicitly addressable, while visual clustering captures coherent appearance patterns that may not yet have a stable semantic name. The two structures are maintained as a loop rather than as independent indexes: unnamed visual groups expose coverage gaps that can expand the vocabulary, and named concepts supply the semantic targets against which the clustered pool is retrieved and rebalanced.

#### 3.2.1 Visual Vocabulary

**Concept Selection.** To improve semantic coverage beyond the natural frequency of web data, we construct a knowledge-grounded visual vocabulary from both open and internal sources. We start from open lexical resources such as Cilin \[44\] and filter them together with an internal WeChat Knowledge Graph (KG), retaining concepts that are visually meaningful for image generation. The resulting vocabulary contains both entities and attributes, covering objects, people, scenes, styles, materials, actions, relations, and other visually grounded concepts.

**Concept Cleaning.** During vocabulary construction, we preserve the entity / attribute distinction while applying extensive cleaning to improve concept purity. LLM-based checks remove abstract, ambiguous, non-visual, or noisy items. We further use a Qwen3-embedding \[45\] plus reranking pipeline to retrieve and verify near-synonyms, aliases, and visually similar expressions, allowing fragmented surface forms to be merged into cleaner concept nodes. This process turns a flat word list into a structured topology of concepts, synonym relations, and parent-child relations rather than a collection of isolated terms.

**Concept Hierarchy.** To reduce the singularity of individual words, we build a complete hierarchical structure for the vocabulary. Each concept is placed in a broader semantic context, with upper-level categories supporting distribution analysis and lower-level nodes preserving fine-grained visual distinctions.

**Query Expansion.** To quickly supplement data for any concept, we expand retrieval queries with aliases, descriptive phrases, visual keywords, and search-oriented expressions. The resulting vocabulary makes long-tail concepts addressable, retrievable, sampleable, and evaluable. As shown in Figure 10, each final node connects ontology, retrieval, and synonym knowledge in one structured representation.

Technical Report 12 WeChat

#### 3.2.2 Visual Clustering

**Image Embeddings.** In parallel with the knowledge vocabulary, we build a large-scale visual embedding space over the image pool. Images are encoded with Qwen3-VL-Embedding \[45\], and masks derived from filtering signals such as aesthetic scores select high-quality subsets for downstream clustering and analysis.

**Hierarchical Clustering.** We apply a balanced hierarchical variant of spherical k-means \[46\] to cluster hundreds of millions of images into a large number of visually coherent groups. The resulting hierarchy provides a structured coverage map over the image distribution.

**Joint Coverage.** Clustering is not used merely for indexing or compression. Together with the knowledge vocabulary, it organizes the same pool along complementary axes. The vocabulary makes named concepts addressable, retrievable, and quota-sampleable, so text-to-image construction can ground images in explicit semantic targets rather than in raw web frequency, as detailed in Section 3.3.1. Clusters provide the visual counterpart: they map unnamed but coherent appearance, make coverage gaps inspectable, and serve as routing units for downstream generation and editing. Representative images from each cluster can be classified by a VLM to estimate task suitability, which reduces the instability of per-image free-form construction and lets sampling and assignment operate on visually coherent groups rather than isolated samples.

Patterns that the vocabulary does not yet name become candidates for concept expansion, query refinement, and targeted supplementation, feeding newly discovered visual regularities back into the semantic scaffold. Coverage therefore comes from making both named semantics and unnamed appearance addressable, while balance comes from reweighting long-tail concepts through the vocabulary and routing visually coherent groups through clusters instead of sampling by natural frequency.

### 3.3 Task Data

The semantic vocabulary and visual clusters turn the curated pool into an organized source from which task-specific supervision can be constructed. We use this common foundation to build text-to-image, instruction-guided editing, multi-reference generation, and understanding-oriented datasets with task-appropriate sampling and verification.

#### 3.3.1 Text-to-Image

**Semantic Sampling and Rebalancing.** Building on the complementary semantic and visual organization introduced in Section 3.2, we use the KG vocabulary from Section 3.2.1 to define explicit semantic targets for text-to-image pretraining. Each KG node is encoded into a retrieval representation, and concept-to-image retrieval is used to recall candidate images from the large-scale image pool. To improve semantic precision, we further apply image-to-concept reverse verification: candidate images are matched back against the target concept vocabulary, and images with bidirectional semantic agreement are prioritized.

To convert this semantic coverage into a balanced training set, we assign per-concept quotas and select globally unique images for each KG word instead of sampling purely according to raw web frequency. This reduces repeated exposure to frequent concepts and gives long-tail entities and attributes greater training visibility. The resulting KG matching statistics, together with the cluster-side coverage map from Section 3.2.2, reveal which named concepts or coherent visual regions remain missing or under-covered. For these gaps, we use the expanded queries associated with each vocabulary node to retrieve and supplement additional data, prioritizing preferred sources when available and using fallback sources to maintain scale. This stage outputs sampled training rows, per-word statistics, unsatisfied concepts, and summary files, making it possible to distinguish well-covered concepts from those still limited by the underlying pool. Text-to-image data is therefore organized around semantic coverage and balance rather than raw frequency.

**Caption Construction.** The sampled images are paired with captions designed along multiple axes, including language, length, semantic granularity, and style awareness. Randomized bilingual templates diversify their surface form across neutral descriptions, concise user-like expressions, and generation-style prompts while preserving the same underlying visual semantics. This design follows evidence that recaptioning noisy web pairs with richer synthetic descriptions can substantially improve prompt following \[47\].

For text-heavy images, posters, documents, UI screenshots, and other special layouts, a later rewrite stage incorporates the reusable OCR and watermark signals from Section 3.1.4. Captions are produced at different levels of detail so that visible text, layout, and ordinary visual content can be described faithfully without forcing every sample into a maximal description.

Technical Report 13 WeChat

## General · Scene

## General · Style

## Design

## Person

## Task-aware

## Edit Tags

***Figure 11:** Illustration of task-aware edit tags used to guide editing-instruction construction.*

#### 3.3.2 Image Editing

**Task-Balanced Assignment.** Image editing data is constructed around a structured editing ontology. We define editing tasks using a hierarchy of coarse- and fine-grained categories, including object addition, object removal, background replacement, local attribute modification, portrait editing, product editing, restoration, and reasoningoriented edits.

Recent general-purpose editing datasets and systems similarly organize supervision by operation type \[5, 24, 48\]. A key challenge is that free-form editing instruction generation naturally produces a long-tailed task distribution. Common operations such as removal, addition, background replacement, and global stylization tend to dominate, while more specific editing categories receive far fewer samples. To address this, we control task balance earlier, at the cluster assignment and sample selection stage, rather than relying on the prompt generator to choose tasks opportunistically.

We first classify visual clusters with a VLM, which predicts strong and possible editing-task affinities from representative images. These affinities form a candidate pool for a balanced cluster-to-task assignment algorithm that jointly considers task balance and visual suitability. Images sampled from the assigned clusters carry a fixed *edit tag*, as shown in Figure 11, which acts as a hard prior so that instruction generation follows the assigned task rather than selecting an operation opportunistically.

**Pair Construction.** After clusters are assigned to editing tasks, we construct editing pairs from two complementary sources. First, within a visually coherent cluster, we mine real-image pairs that share common transformation patterns, such as portrait changes, object changes, or viewpoint changes. Inspired by the graphical representation used in Z- Image \[49\], we treat an image and its related variants as a small graph. Pairwise combinations can expand the number of training pairs, create mixed-editing supervision, and produce useful inverse pairs. This turns cluster-level visual regularities into reusable editing supervision instead of relying only on independent free-form generation.

Second, we decompose editing tasks into vertical categories and use different expert models for object-level, backgroundlevel, portrait-level, product-level, restoration, and reasoning-oriented edits. For many tasks, we construct pairs in a reverse direction: the target image is kept as a real image from the data pool, and the corresponding source image and instruction are derived around it. This reduces synthetic target artifacts and keeps the final target distribution grounded in real images.

**Verification and Prompt Diversification.** All constructed pairs pass through a VLM-based quality gate. The checker verifies whether the source-target difference is valid, detects no-change cases, and fixes instructions that miss or misdescribe edit points.

Technical Report 14 WeChat

Finally, we use the verified differences and refined instruction as the factual basis for prompt diversification. The same verified edit is rewritten into multiple semantically equivalent user prompts, covering concise commands, tag-like prompts, long narrative descriptions, spoken-style instructions, and noisy user-like phrasing. In this way, task-aware cluster assignment controls task balance, expert construction provides diverse pair sources, VLM checking guarantees correctness, and difference-grounded rewriting exposes the model to realistic user expressions while reducing semantic drift.

#### 3.3.3 Multi-Reference

**Construction Paths.** Single-image editing pairs cannot capture requests that require *cross-image consistency*, such as preserving identity while transferring a garment, product, scene, or style from another image. Prior unified generators have likewise shown that mixed image–text conditioning can express subject-driven and visual-conditional generation tasks \[6\]. We therefore construct samples containing two to four source or reference images, an instruction grounded in their content, and one target image through two complementary paths. The reverse path retains a real target from the curated pool and derives suitable references and an instruction around it, reducing synthetic-target artifacts. The forward path instead assembles real source images and synthesizes the target with a multi-reference image editor.

**Role-Aware Assembly.** Each source is assigned a role, such as identity, garment, object, scene, style, or layout reference. Combinations of these roles define 18 tasks, including co-shoot, virtual try-on, product placement, and reference-guided relighting, together with constraints on source diversity and compatibility. For the forward path, a VLM annotates cluster representatives to form an entity pool of approximately 750,000 images, and a quota-based assembler selects compatible but visually diverse source combinations from the embedding space. Hard constraints remove invalid combinations before a VLM writes an instruction that explicitly binds each Image k to the attributes to preserve or change, after which the editor synthesizes the target.

**Verification and Prompt Diversification.** A VLM checker verifies reference roles, removes irrelevant inputs, renumbers image indices, and corrects inconsistent instructions. We retain facial and subject similarity, CLIP alignment \[50\], OCR, and aesthetic scores for diagnosis, but a controlled corruption study showed that thresholding these metrics rejects many valid samples, whereas a VLM judge detects nearly all introduced failures with a low falserejection rate. Production filtering therefore enforces resolution and deduplication requirements, rejects source-target copies, and requires a positive VLM usability verdict; the remaining metrics are advisory. The verified differences and roles then support semantically equivalent prompt rewrites with varied lengths and styles while preserving the contribution of each reference. The resulting dataset contains several hundred thousand examples across the 18 tasks.

#### 3.3.4 Understanding Data

WeLM-Image is designed around a unified model architecture. The current version still focuses primarily on image generation and image editing, but we believe the unified formulation has greater long-term potential. Adding understanding-oriented data can directly improve the model’s ability to interpret prompts, reason over visual semantics, and produce better images.

**Text Data.** We incorporate a proportion of text-only data to preserve the model’s general language capabilities and its ability to interpret complex textual instructions.

**VLM Instructions.** The current version primarily relies on open-source vision-language datasets, such as LLaVA- OneVision-1.5-Instruct \[51\], FineVision \[52\], and Honey-15M \[53\], together with proprietary captioning data. After dataset-level deduplication, cleaning, quality filtering, and training-recipe optimization, these sources are assembled into the vision-language instruction dataset.

**Task Taxonomy.** We establish a unified labeling taxonomy covering General VQA, Caption & Knowledge, Chart, OCR, Document, Grounding, Code, Math, Table, Science, Counting, GUI, Medical, Spatial, and Egocentric tasks. The filtering pipeline removes repetitive text, low-quality images, and images with extreme aspect ratios while mitigating language mixing and other sources of noise. Together, these procedures improve the quality, consistency, and diversity of understanding-oriented supervision.

**Reverse Alignment.** In addition to curated text-only and vision-language data, a large amount of text-to-image data can naturally become vision-language alignment data after reverse construction. By treating generated or retrieved images as visual inputs and deriving corresponding descriptions, judgments, or instructions, the same data pool can support both generation training and image-text understanding, consistent with recent unified multimodal pretraining studies \[10, 54\]. In the next version, we plan to further explore improvements to the model’s visual understanding capability while keeping generation and editing as the main application targets.

Technical Report 15 WeChat

![Figure 12](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/figure-09.png)

***Figure 12:** Training pipeline of WeLM-Image. Pretraining uses T2T, I2T, T2I, and I2I. SFT retains T2I and I2I. Task-separated RL then specializes the two generation tasks before OPD and Meanflow distill the policies for deployment.*

### 3.4 Training Mixtures and Feedback

After construction and task-specific verification within each data pipeline, the retained data is assembled into stagedependent training mixtures and continually updated using feedback from model evaluation.

#### 3.4.1 Stage-Wise Mixtures

The verified and rebalanced data is assembled according to the capability contributed by each source. High-quality text-to-image samples provide broad visual coverage, KG-guided samples improve long-tail semantic exposure, editing and multi-reference data strengthen controllable and compositional generation, and text-only and vision-language supervision improve prompt understanding and visual semantic parsing.

Mixture ratios are scheduled by training stage rather than held fixed throughout the pipeline. Early pretraining retains understanding-oriented data to establish the shared multimodal interface, whereas high-resolution continuation and SFT concentrate the budget on text-to-image, editing, and multi-reference generation, as detailed in Table 3.

#### 3.4.2 Feedback Loop

Data construction is treated as a training-time feedback loop rather than a one-shot filtering pipeline. Evaluations run throughout training to reveal data issues, capability regressions, semantic coverage gaps, and task-distribution biases. The resulting diagnostics are returned to the data engine to adjust filtering thresholds, retrieval queries, sampling quotas, task assignments, and mixture ratios, connecting observed model weaknesses to the stage of data construction that can address them. As new weaknesses emerge, the verified mixture is updated for the next training iteration, so data composition remains an active optimization variable rather than a fixed recipe. Overall, filtering, knowledgeand cluster-based rebalancing, task-specific construction, and training-time feedback are successive stages of the same generation-oriented objective: turning web-scale data into a mixture from which controllable generation can actually be learned.

## 4 Training

WeLM-Image is trained as one pipeline from progressive pretraining through instruction SFT, task-separated reinforcement learning, and two distillation stages, as shown in Figure 12. Pretraining and SFT install the dual-path backbone and raise resolution. T2I RL and I2I RL then align generation and editing separately. On-policy distillation (OPD) consolidates the resulting policies, and Meanflow-based distillation shortens the sampling trajectory for deployment. Table 3 records the pretraining and SFT recipe.

### 4.1 Initialization

Both paths of the dual-path backbone are initialized from the same pretrained Kimi-VL \[27\] language–vision checkpoint. Token embeddings and the language-model head are loaded once and shared across the two paths. For every transformer layer, the understanding-path MLA projections, LayerNorms, and feed-forward weights—including the dense first layer and the full MoE of routed experts, shared experts, and the router—are taken from Kimi-VL, then replicated onto the generation path so that both paths start from the same pretrained snapshot. The final RMSNorm is copied in the same way. The ViT and its multimodal projector are loaded from the same checkpoint. Only the generation-specific VAE bridges and the timestep embedder start from random initialization.

### 4.2 Pretraining and SFT

Table 3 collects the four-stage recipe, including optimization, resolution, parallelism, and the task mixture.

Technical Report 16 WeChat

![Table 3](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-03.png)

***Table 3:** Training recipe of WeLM-Image. Generation pixels denotes the native-image area budget, and generation long edge gives the additional side cap. The product of FSDP shard and context-parallel size is held at 32 so that the parameter-shard width is unchanged when long-context training is enabled. Mixture percentages are normalized over understanding, text-to-image, editing, and multi-reference data.*

The schedule progressively increases synthesis resolution and context length while shifting the data mixture toward generation. The 512 and 1024 stages retain a modest amount of understanding data, including reverse image-to-text examples formed from the same image–caption pairs used for generation: the image becomes the input and its caption the prediction target. This reuse provides complementary visual–semantic supervision without requiring a separate data source. At 1536 resolution and during SFT, the mixture is restricted to text-to-image, editing, and multi-reference generation.

**Stage 1: 512 pretraining.** The first stage jointly trains understanding, text-to-image generation, and editing at moderate resolution and context length. It establishes the shared visual–semantic representation before higher-resolution continuation.

**Stage 2: 1024 continual pretraining.** The second stage increases both synthesis resolution and context length, adjusts the flow-matching timestep shift, and introduces multi-reference data. Understanding supervision is retained to preserve cross-modal alignment during this transition.

**Stage 3: 1536 continual pretraining.** The third stage moves to the final pretraining resolution and a 64K-token context. Understanding data is removed, and training focuses on text-to-image, editing, and multi-reference examples. Context parallelism is enabled to support the longer packed sequences.

**Stage 4: supervised fine-tuning.** SFT retains the resolution and context settings of Stage 3 while lowering the learning rate and using a curated instruction mixture of the same three generation tasks. Caption lengths follow a long/medium/short ratio of 4:3:3 to expose the model to varied prompt styles. The resulting checkpoint initializes the reinforcement-learning and distillation stages in Figure 12.

Technical Report 17 WeChat

### 4.3 Post-training

After SFT, we optimize text-to-image generation (T2I) and image-to-image editing (I2I) as two separate reinforcementlearning branches initialized from the same checkpoint, with independent training data, rewards, rollouts, and LoRA adapters \[56\]. In both branches, the pretrained backbone stays frozen and training updates only generation-side LoRA modules. In generation attention, LoRA is applied to the query, key–value, and output projections. In the dense and shared-expert feed-forward networks, it is applied to the gate, up, and down projections. The routed generation experts receive LoRA on the fused gate–up and down projections. Our ablations on the adapter scope show that jointly applying LoRA to the MoE layers consistently improves performance for both T2I generation and image editing. The understanding pathway, embeddings, normalization layers, and MoE router remain frozen. Each branch is optimized with DiffusionNFT \[57\], which converts reward-scored rollouts from an EMA policy into optimality supervision for a forward-process objective over implicit positive and negative velocity fields. After the two RL branches converge, on-policy distillation (OPD) consolidates their capabilities into a single student checkpoint, eliminating the need to switch between separate T2I and I2I adapters at inference and preparing the merged policy for subsequent deployment distillation.

#### 4.3.1 Text-to-Image Reinforcement Learning

For text-to-image generation, four independently trained VLM rewards measure image-text alignment, aesthetics, text rendering, and visual naturalness. We use GDPO \[58\] to normalize the heterogeneous reward dimensions separately within each rollout group before aggregation.

**Image-text alignment reward.** Rather than regressing a single opaque alignment score, we adopt a rubric-based reward in the spirit of RubricRL \[15\]. Before rollout, each training prompt is decomposed into a structured rubric, that is, a set of atomic and visually verifiable criteria, and the reward is obtained by judging the candidate image against these criteria and aggregating the item-level outcomes. Rubric construction is deliberately image-blind, and the resulting rubric is reused for every rollout of the prompt, so that all candidates within a group are scored under an identical standard.

Rubric generation is anchored on a curated criterion pool rather than produced free-form. The pool is organized around the dimensions of image–text consistency that matter in practice, including object presence and count, rendered text, attributes, spatial relations, actions, negation, and style or layout constraints. Given a prompt, the generator identifies the most relevant dimensions, instantiates criteria accordingly, applies prompt-adaptive weighting that emphasizes the salient dimensions, and caps the total number of criteria per prompt. Each prompt and each criterion carries a dimension tag. Because the entire construction pipeline runs offline, these tags enable category-aware sampling and allow us to systematically resample the offline training corpus toward failure modes observed in the current model. Since pass rates are tracked separately per dimension, gains in frequent categories cannot mask persistent failures in long-tail ones.

During RL training, we present all rollouts of the same prompt to the judge as a group rather than scoring each candidate independently. Group-wise scoring provides a shared comparison context, reduces cross-call calibration variance, and makes fine-grained differences in rubric satisfaction easier to distinguish. The judge returns an itemlevel decision with supporting evidence for every criterion and rollout, and we aggregate these decisions according to item assessability and importance. This itemized formulation yields both a scalar training signal and a fine-grained failure diagnosis.

**Aesthetic reward.** We first train a pairwise VLM to compare two same-prompt images in terms of composition, lighting, color harmony, texture, and overall visual appeal. Unlike scalar preference models such as PickScore, which learn a single score from pairwise choices \[43\], our pairwise model learns from structured comparison supervision comprising the preference verdict, visual evidence, per-image dimension scores, and dimension-importance weights. We then apply this teacher to multiple same-prompt opponents and aggregate its pairwise outputs into a stable absolute target for each image. Distilling these multi-opponent targets into a pointwise reward model preserves the reliability and interpretability of comparative reasoning while allowing each rollout image to be scored independently with a single forward pass during RL.

As a dedicated component of the aesthetic reward, we additionally train a visual-deformation detector. Generalpurpose VLMs remain relatively weak at recognizing malformed structures directly. We find, however, that conditioning a VLM on the candidate image together with a coarse deformation category elicits high-confidence chain-of-thought rationales that localize and explain the corresponding defect. These category-conditioned rationales provide dense supervision beyond the original coarse labels, allowing us to train an accurate deformation reward model with only a modest amount of annotated data.

**Text-rendering reward.** All prompts are pre-annotated according to whether rendered text may reasonably appear

Technical Report 18 WeChat

in the image. Under an elastic text constraint, rendered text is optional: if text appears, the evaluator checks whether it is semantically incorrect, structurally anomalous, illegible, or composed of pseudo-characters, while correct and legible text incurs no penalty. If a prompt is labeled as incompatible with rendered text, any visible text is penalized. Because open-source VLMs remain relatively weak at perceiving fine-grained glyph-level structural anomalies, particularly in rendered Chinese characters, we train a dedicated structural-anomaly perception model. It robustly detects glyph deformation, missing or redundant strokes, blurriness, and misalignment in both Chinese and English across challenging settings, including dense text, small text, rare Chinese characters, and artistic typography. The resulting structured judgments are aggregated into the text-rendering reward.

**Visual-naturalness reward.** The fourth VLM directly evaluates visual naturalness, focusing on recognizable syntheticimage cues such as plastic or over-smoothed textures, repeated micro-patterns, incoherent local details, and implausibly uniform lighting. This reward encourages natural textures, coherent local details, and physically plausible illumination.

**Prompt curation and category-aware reward routing.** We construct the T2I RL prompt pool with balanced sampling across semantic categories and short-, medium-, and long-form prompts. Before online training, we perform offline rollouts with the base policy and estimate the mean and variance of the composite reward for each prompt. We retain prompts whose mean reward lies within a target range and whose reward variance exceeds a predefined threshold. This removes prompts that are either already solved or consistently fail across rollouts, concentrating RL updates on learnable cases that provide informative within-group contrasts. We further assign each prompt one or more category labels and use them to determine its reward-weight vector offline. For example, typography prompts place greater emphasis on text rendering, whereas portrait prompts assign more weight to aesthetic and deformationrelated signals. This offline routing aligns the optimization objective with the quality requirements of each category while avoiding a single reward dimension dominating the heterogeneous training mixture.

**Mixed original/PE rollout groups.** Prompt enhancement (PE) is applied inside the rollout group rather than as a separate training stream. For every canonical prompt, part of the group is generated from the original prompt and the remainder from its semantically constrained enhanced form. Mixing the two prompt forms in one relative group broadens visual coverage, increases within-group reward variance, and provides more informative positive and negative samples than repeatedly sampling only one formulation.

#### 4.3.2 Image Editing Reinforcement Learning

**Training data and action balancing.** We categorize image editing instructions into 27 editing action types and use this taxonomy to filter the training data. First, we use multiple open-source reward models to evaluate and rank the difficulty of the instructions offline. During instruction sampling, we set the target ratio of easy, medium, and hard samples to 3:5:2. Within each editing action category, we further exclude samples at the extremes of the difficulty spectrum, including those with near-zero success rates (excessively difficult) and those with near-saturated success rates (overly easy). This filtering retains more informative samples that provide stronger learning signals for policy optimization.

**Checklist-based editing reward.** We propose a category-aware, hierarchical checklist-based reward for evaluating image editing. Before training, an offline checklist generator built on a VLM constructs an instruction-specific evaluation checklist. The generator conditions on the corresponding action label as task-level context, enabling it to define evaluation dimensions and criteria tailored to the specific editing category. During training, each instruction consistently reuses its precomputed checklist, ensuring consistent reward evaluation. Each checklist covers three dimensions: prompt following, consistency, and visual quality. The VLM-based evaluator assigns each criterion i a status oi ∈{pass, fail, not-assessable} for each candidate edited image. Failed criteria additionally receive a mild, medium, or severe failure level. Within each dimension, failed criteria incur penalties determined jointly by criterion importance and failure severity. We subtract the accumulated penalties from a fixed score budget and normalize the result to obtain rP , rC, rQ ∈\[0, 1\] for prompt following, consistency, and visual quality, respectively. Pass and not-assessable outcomes incur no penalty. We use prompt following as a multiplicative gate:

![Equation 12](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-12.png)

This prevents high consistency or visual quality from compensating for failure to perform the editing instruction.

**Editing-specific training strategies.** We use moderate classifier-free guidance (CFG) \[25\] to rollout samples while excluding the unconditional branch from the training objective, thereby improving the reliability of rewards and training stability. To accelerate sampling, we use half the standard number of inference steps during rollout, while retaining the complete trajectories for training. In contrast to RL for T2I task, we find that training on complete trajectories yields improved performance for image editing tasks.

Technical Report 19 WeChat

#### 4.3.3 On-policy Distillation

Applying RL independently to T2I task and image editing task yields strong task-specific experts (Teacher), while training on mixed-task data provides balanced generalization but may not reach the performance ceiling of each domain. We therefore employ On-policy Distillation (OPD) \[16, 17\] to integrate the specialized capabilities of the two experts into a unified model.

We initialize the student model from an SFT checkpoint. During rollout, we employ CFG sampling to generate and record the student’s denoising trajectories. During training, the intermediate states along each trajectory are routed to the corresponding T2I or image-editing RL teacher according to the task category of each sample. Our supervision objective aligns both the student’s positive predictions and its conditional guidance directions with those produced by the corresponding teacher.

To further enhance the model’s semantic and structural planning capabilities, we introduce a PE teacher in addition to the RL teacher and propose a noise-aware OPD. This mechanism selects the supervision target according to the learning requirements at different stages of the denoising process. At high noise levels, the objective derived from the PE teacher guides the student in learning global semantics and content layout. At low noise levels, we retain the standard RL teacher to refine local attributes and visual quality. Let q ∈{T2I, Edit} denote the task and vTq(xt, t, c) the conditional velocity predicted by the corresponding teacher. The noise-aware target is

![Equation 13](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-13.png)

where ht = 1 at high noise levels and ht = 0 at low noise levels, and c and cPE denote the original condition and its semantically constrained prompt-enhanced version, respectively.

#### 4.3.4 Few-step Distillation

To improve inference efficiency, we introduce a scalable few-step distillation framework based on the average-velocity formulation of MeanFlow \[18\] in the final training stage. It compresses a full-step model with CFG into a guidancefree 8/4 step model. By transferring the teacher’s long-trajectory generative capability to a fixed few-step schedule and optimizing the student’s global transport behavior under large sampling steps, our framework preserves prompt adherence, global composition, and visual fidelity while substantially accelerating inference.

Our framework combines average-velocity MeanFlow consistency distillation with DMD-style online trajectory alignment \[59\]. Given a clean latent predicted by the student, an auxiliary predictor and the teacher independently estimate the mean flow over the same noise interval. Their discrepancy quantifies the transport gap between the teacher and student trajectories and serves as the optimization signal for the student.

To align training with the 8/4-step sampler, we introduce local trajectory anchoring. For each interval sampled from the inference schedule, fine-grained teacher integration provides a target mean flow that directly supervises the student’s initial velocity. Complementing random-interval alignment, this objective reduces Euler discretization errors and mitigates structural drift, texture loss, and detail degradation. Together, these objectives enable efficient few-step generation while preserving text rendering, semantic understanding, composition, and visual fidelity.

### 4.4 Training Infrastructure

The unified interface of WeLM-Image also simplifies its training infrastructure. Understanding, text-to-image generation, editing, and multi-reference synthesis are all represented as interleaved sequences of text tokens, semantic image tokens, and image latent tokens. Position IDs, attention masks, and loss masks describe the structure and supervision of each example. Although text and image targets use different objectives, the tasks share one Transformer training loop. Multi-task training therefore becomes a sequence-training problem that can reuse mature LLM infrastructure.

We apply several established LLM training techniques to this shared interface. Token packing \[19\] combines variablelength examples within a common token budget, reducing padding while keeping examples separate through attention masks. Fully sharded data parallelism (FSDP) \[20\] distributes parameters, gradients, and optimizer states across accelerators to reduce memory use per device. For high-resolution and multi-reference training, Ulysses context parallelism (CP) \[21\] splits a long sequence across devices while preserving attention within each example, supporting packed contexts of up to 64K tokens. BF16 mixed precision and activation checkpointing further reduce memory requirements.

The MoE backbone also offers a natural path to expert parallelism (EP), which distributes experts across devices and sends tokens to their selected experts. The reported training recipe uses FSDP and CP, with EP size set to 1 (Table 3). These choices can be made at the training system level while retaining the same multi-task input interface.

Technical Report 20 WeChat

![Table 4](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-04.png)

***Table 4:** End-to-end inference latency (seconds, lower is better) on NVIDIA H20 GPUs. Each entry is the mean wall-clock time over three timed runs following one warm-up run, and excludes model loading. Steps denotes the number of sampling steps. Editing cases are indexed by the number of input images, so one input image corresponds to instruction-guided single-image editing and two to four input images to multi-reference composition. All cases produce a 1024 × 1024 output. Lightning denotes the 4-step distillation LoRA of the respective base model. The Lightning configurations and WeLM-Image-Turbo are sampled guidance-free with true\_cfg\_scale= 1, so they perform one forward pass per step rather than the two required under classifierfree guidance.†Every configuration is served on a single GPU except HunyuanImage-3.0-Instruct-Distil, which **requires a 4-way** **tensor-parallel instance spanning four GPUs**. Its per-instance latency therefore corresponds to four times the accelerator cost of the other entries. It is run with bot\_task=image and without external chain-of-thought prompt rewriting.*

## 5 Efficiency

Inference cost determines whether a unified generation-and-editing model can be deployed at scale. Editing is the critical case because the visual context grows with the number of input images, and attention over the concatenated token sequence can make latency grow super-linearly. We therefore measure end-to-end latency on text-to-image generation and on instruction-guided editing with one to four input images, treating single-image editing and multi-reference composition as one family parameterized by the number of inputs. Table 4 compares the end-to-end inference latency of WeLM-Image against popular models.

**Protocol.** All measurements use NVIDIA H20 GPUs, a fixed random seed, and an identical software stack (PyTorch 2.9.1, Diffusers 0.39.0, Transformers 5.2.0). Each configuration is served on a single GPU, except HunyuanImage- 3.0-Instruct-Distil, which requires a 4-way tensor-parallel instance spanning four GPUs. For every model–case pair we execute one warm-up pass followed by three timed passes, and report the mean wall-clock time from the prompt and reference images to the decoded output, excluding model loading. Run-to-run variation is negligible, staying below 0.5% of the mean throughout.

We evaluate WeLM-Image at 50 sampling steps and its distilled variant WeLM-Image-Turbo at 8 steps. The baselines include Qwen-Image-2512 and Qwen-Image-Edit-2511, each in its released standard setting and with its official 4- step Lightning LoRA. We also include Z-Image, SenseNova-U1-8B-MoT, and HunyuanImage-3.0-Instruct-Distil. The latter, like our models and SenseNova-U1-8B-MoT, serves both generation and editing from one checkpoint. One sampling detail is important when reading the table. The Lightning configurations and WeLM-Image-Turbo are guidance-free (true\_cfg\_scale= 1) and evaluate the network once per step, whereas the standard configurations use classifier-free guidance and evaluate it twice. Step counts alone therefore understate the compute gap between the two regimes by a factor of two. Because the systems also differ in size, sampling schedule, and model parallelism, these results characterize the released inference settings rather than isolating architectural efficiency. Our models run through PyTorch scaled dot-product attention without kernel-level acceleration, quantization, step caching, or graph compilation, so their figures are an unoptimized upper bound.

**Text-to-image latency.** At a matched 50-step budget, WeLM-Image is consistently faster than Qwen-Image-2512, and its margin widens with resolution, from 8% at 1024 × 576 to 15% at 1024 × 1024. The difference reflects their scaling behaviour. Over this range, the pixel count grows by 1.78× while the latency of WeLM-Image grows by only 1.73×, against 1.87× for Qwen-Image-2512 and 1.85× for Z-Image. Cost is thus close to linear in the number of generated tokens, indicating that quadratic attention has not yet become the dominant term at megapixel resolution. It also depends on the token count rather than the spatial layout. Transposed portrait resolutions differ from their landscape counterparts by at most 0.3%, and we omit them from the table. Z-Image remains faster in absolute terms, as expected from its smaller backbone, while the few-step configurations belong to a separate regime discussed below.

Technical Report 21 WeChat

**Editing latency and input scaling.** The advantage is largest on editing, where the input images dominate the sequence length. With one input image WeLM-Image is 1.96× faster than Qwen-Image-Edit-2511 despite using more sampling steps (50 versus 40), and the gap widens to 5.10× with four inputs. The marginal cost of an additional input stays near 10.8 s for WeLM-Image but rises from 100 s to 150 s for Qwen-Image-Edit-2511. Going from one to four inputs therefore costs 1.48× for our model against 3.84× for theirs. This near-linear growth in the visual context is what makes multi-reference composition practical at serving time, as reflected in the multi-image editing latencies reported in Table 4. SenseNova-U1-8B-MoT is faster in absolute terms with an even flatter marginal cost, consistent with its much smaller 8B backbone.

WeLM-Image-Turbo moves our model into the distilled operating point. It generates a 1024 × **Few-step regime.** 1024 image in 4.98 s, an 11.4× reduction over WeLM-Image, and is 7.6 to 10.0× faster on the editing cases. The gain exceeds the 6.25× reduction in sampling steps because guidance-free sampling also cuts network evaluations per image from 100 to 8. Against HunyuanImage-3.0-Instruct-Distil, the matched 8-step unified baseline, WeLM-Image- Turbo is roughly 2.5× faster on both generation and editing while running on one GPU instead of four, a tenfold reduction in accelerator time. It likewise beats Qwen-Image-Edit-2511-Lightning at every input count despite twice the step budget, with the margin growing from 1.11× to 2.08× as inputs are added, and it inherits the flat marginal cost of the base model at roughly 2.1 s per additional input. Qwen-Image-2512-Lightning is faster in absolute terms on text-to-image generation, as expected at half the step count, though WeLM-Image-Turbo is the cheaper of the two per sampling step (0.62 s versus 0.80 s).

## 6 Evaluation

### 6.1 Quantitative Results

#### 6.1.1 Text-to-Image & Text Rendering

To evaluate the foundational generation quality and the specific capability of rendering complex visual text, we benchmark WeLM-Image against a suite of leading open-source and proprietary text-to-image models, including Qwen- Image \[4\], Qwen-Image-2512 \[4\], Z-Image-Turbo \[49\], HunyuanImage-3.0 \[7\], ERNIE-Image-Turbo \[60\], GLM- Image \[61\], HiDream-O1-Image \[62\], SenseNova-U1-8B-MoT \[8\], Boogu-Image-0.1 \[54\] and FLUX.2-dev \[63\]. We report results on multiple widely-used benchmarks: GenEval \[64\], PRISM-Bench \[22\], OneIG-Bench \[65\], TIIF-Bench \[3\], DPG-Bench \[66\], Qwen-Image-Bench \[23\], WeGenBench \[67\], LongText-Bench \[68\], and CVTG- 2K \[69\], which together cover compositional generation, long/complex text rendering, general image quality, and instruction-following ability. Table 5 summarizes the overall quantitative results. We can see that WeLM-Image ranks among the top-tier open-source models on both mainstream and emerging evaluation benchmarks.

## GenEval

GenEval \[64\] is designed to rigorously evaluate object-centric generation capabilities. Unlike benchmarks that rely on holistic image-text alignment scores, GenEval isolates specific compositional skills. It tests whether a model can accurately render single or multiple distinct objects, correctly bind attributes (e.g., colors) to specific entities, adhere to precise object counts, and understand complex spatial relations (e.g., “left of”, “below”). This fine-grained evaluation is crucial for determining if a model truly understands object composition rather than merely memorizing co-occurrences. Table 6 shows that the **WeLM-Image** family performs strongly on GenEval: WeLM-Image-Turbo-8step achieves a perfect score (tied for first) on single-object generation, while WeLM-Image attains the second-highest score on single-object generation and ranks third on attribute binding among open-source models, reflecting reliable compositional understanding and competitive object-level fidelity.

## PRISM-Bench

PRISM-Bench \[22\] is a comprehensive VLM-powered benchmark that goes beyond simple textimage matching. It evaluates models across diverse axes including Imagination (creative interpretation of abstract concepts), Entity (accurate rendering of specific subjects), Style (adherence to requested artistic mediums), and Composition (overall visual layout). By leveraging advanced Vision-Language Models as evaluators, PRISM-Bench offers a holistic assessment that jointly considers the logical reasoning behind the prompt and the aesthetic quality of the generated image. As shown in Table 7, **WeLM-Image** ranks first among open-source models in Overall score as well as across Imagination, Style, and Composition, while placing third in Entity (with WeLM-Image-Turbo- 8step also ranking second in Style and third in Overall), demonstrating strong and well-rounded performance across PRISM-Bench’s fine-grained dimensions.

Technical Report 22 WeChat

![Table 5](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-05.png)

***Table 5:** Quantitative evaluation results on Text-to-Image generation and Text Rendering benchmarks. Closed-source models including GPT-Image-2, Nano-Banana-Pro, Qwen-Image-3.0, and Seedream-5.0-Pro are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

![Table 6](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-06.png)

***Table 6:** Detailed evaluation results on GenEval across different object-centric compositional skills. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

## OneIG-Bench

OneIG-Bench \[65\] provides a comprehensive evaluation of fine-grained text-to-image alignment. It assesses models across multiple dimensions, including semantic alignment, text rendering accuracy, reasoning capabilities, stylistic consistency, and generation diversity. This benchmark is particularly effective at identifying whether a model can precisely follow complex, multi-faceted instructions without hallucinating or omitting details. As reported in Table 8, WeLM-Image secures the second-best Alignment score and ranks third overall on OneIG- Bench among open-source models, balancing prompt fidelity with varied visual generation behavior, as reflected in its competitive Text and Diversity scores.

Technical Report 23 WeChat

![Table 7](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-07.png)

***Table 7:** Detailed evaluation results on PRISM-Bench across reasoning and aesthetic dimensions. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the*

![Table 8](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-08.png)

***Table 8:** Detailed evaluation results on OneIG-Bench across fine-grained alignment dimensions. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

## TIIF-Bench

TIIF-Bench \[3\] systematically evaluates T2I models’ ability to interpret and follow intricate textual instructions, comprising 5,000 prompts across three difficulty levels, each provided in short and long versions with identical core semantics to test robustness to prompt length. It further introduces text rendering and style control as dedicated evaluation dimensions, along with 100 designer-level prompts covering diverse real-world scenarios, and proposes the Global Normalized Edit Distance (GNED) metric for robust typographic accuracy assessment, providing a fine-grained testbed for instruction-following evaluation in text-to-image generation. Table 9 shows that WeLM- Image reaches the top three on Basic short prompts while maintaining solid Designer and Overall performance, indicating reliable instruction following under varied prompt lengths. Its balanced short- and long-prompt scores suggest that WeLM-Image generalizes well across both simple and complex TIIF-Bench settings.

Technical Report 24 WeChat

![Table 9](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-09.png)

***Table 9:** Detailed evaluation results on TIIF-Bench. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

![Table 10](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-10.png)

***Table 10:** Detailed evaluation results on DPG-Bench. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

## DPG-Bench

DPG-Bench (Dense Prompt Graph Benchmark) \[66\] is introduced for evaluating text-to-image models’ ability to follow dense, complex prompts, consisting of 1,000 dense prompts covering multiple objects, detailed attributes, complex relationships, and long-text alignment. Compared to prompts used in earlier text-to-image benchmarks, DPG-Bench prompts are notably longer and more information-rich, making it particularly effective at evaluating multiple object compositions involving diverse attributes and relationships, and serving as a widely-adopted testbed for assessing dense prompt-following capability in modern text-to-image generation models. Table 10 shows that WeLM-Image achieves a top-three Attribute score among open-source models, reflecting strong fine-grained attribute understanding. Its consistently high Global, Relation, and Overall scores further demonstrate that WeLM- Image maintains competitive dense-prompt alignment across DPG-Bench.

Technical Report 25 WeChat

![Table 11](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-11.png)

***Table 11:** Detailed evaluation results on Qwen-Image-Bench. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

![Table 12](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-12.png)

***Table 12:** Detailed evaluation results on WeGenBench. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

## Qwen-Image-Bench

Qwen-Image-Bench \[23\] is designed to evaluate comprehensive text-to-image generation capabilities, with a strong emphasis on bilingual (English and Chinese) prompt understanding and culturally relevant rendering. It tests the model’s ability to handle diverse scenarios, ranging from everyday objects to complex abstract concepts and culturally specific elements. Table 11 reveals that the best-performing WeLM-Image variant, WeLM-Image-Turbo-8step, achieves the top open-source Overall score on Qwen-Image-Bench, leading across Quality, Aesthetics, and Alignment while remaining highly competitive in Creative Generation.

## WeGenBench

WeGenBench \[67\] is a multidimensional diagnostic benchmark for fine-grained, multi-perspective evaluation of text-to-image generation. It comprises 4,000 prompts balanced between Chinese and English across two primary categories, each annotated with multi-dimensional, language-specific tags for sub-category evaluation.

Technical Report 26 WeChat

![Table 13](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-13.png)

***Table 13:** Detailed evaluation results on LongText-Bench and CVTG-2K. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

Combined with novel Vision-Language-Model-based metrics, this cross-dimensional mechanism enables precise diagnosis of model shortcomings, guiding text-to-image model optimization. Table 12 shows the WeLM-Image family leading in both QA score and sentence-level text accuracy, demonstrating strong performance on both alignmentoriented evaluation and visual text rendering.

## LongText-Bench

LongText-Bench \[68\] is a benchmark from the X-Omni project for evaluating long-text rendering in text-to-image generation, covering both English and Chinese. It comprises 320 prompts spanning eight content categories (e.g., road signs, posters, slides, dialogues) and two length tiers—short (10–30 English words / 20–40 Chinese characters) and long (30–50 English words / 60+ Chinese characters)—penalizing spelling errors, missing characters, and layout collapse in extended text sequences. Table 13 shows that WeLM-Image maintains balanced performance across English and Chinese long-text generation. Although the benchmark is highly competitive, its stable scores indicate reliable text rendering ability across languages.

**CVTG-2K** CVTG-2K \[69\] is a benchmark for Complex Visual Text Generation (CVTG), evaluating models’ ability to render multiple text regions within a single image. It contains 2,000 diverse prompts (e.g., posters, book covers, logos) with substantially longer text than prior benchmarks (avg. 8.10 words, 39.47 characters), and is the first to vary text region count (2–5 per image) while randomly assigning size, color, and font attributes to half the samples. Table 13 further demonstrates the strength of WeLM-Image on CVTG-2K, where it ranks among the top models in NED and Word Accuracy. These results suggest that WeLM-Image can generate visually grounded text with strong character-level correctness and semantic consistency.

#### 6.1.2 Image Editing

Image editing requires a model to faithfully execute user instructions while preserving subjects, structures, and visual details that are not intended to change. To evaluate the image editing capability of WeLM-Image, we benchmark it against leading proprietary models, including GPT-Image-2, Nano-Banana-Pro, Qwen-Image-3.0, and Seedream- 5.0-Pro, as well as a broad set of recent open-source editing models, such as HunyuanImage-3.0-Instruct-Distil \[7\], FireRed-Image-Edit-1.1 \[70\], Qwen-Image-Edit-2511 \[4\], JoyAI-Image-Edit \[71\], Boogu-Image-0.1-Edit \[54\], LongCat- Image-Edit \[72\], SenseNova-U1-8B-MoT \[8\], HiDream-O1-Image \[62\], and FLUX.2-dev \[63\].

Technical Report 27 WeChat

## Single-image Editing

We report results on four complementary benchmarks, including GEdit \[5\], ImgEdit \[48\], UnicBench \[24\], and our internally developed WeGenEditBench, which together assess general editing quality, instruction following, and in-domain editing robustness. As summarized in Table 14, WeLM-Image achieves the best performance among open-source models on both UnicBench and WeGenEditBench, while ranking among the top three on GEdit and ImgEdit, demonstrating consistently strong and balanced editing capability.

![Table 14](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-14.png)

***Table 14:** Quantitative comparison across single-image editing benchmarks. GEdit reports the average of the English and Chinese overall scores. ImgEdit and UnicBench report benchmark-level overall scores. WeGenEditBench reports the average of the textediting and single-image editing subset scores. Closed-source models are excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

![Table 15](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-15.png)

***Table 15:** Quantitative comparison across three multi-image editing benchmarks: MICo, OmniContext, and WeGenEditBench- Multi. Closed-source models are included for reference only and excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively. “–” denotes unavailable results due to input image limits.*

## Multi-image Editing

To provide a comprehensive assessment, we evaluate the models on MICo, OmniContext, and the multi-image subset of our WeGenEditBench (WeGenEditBench-Multi), covering multi-image reasoning, contextual consistency, reference grounding, and instruction-following quality. From Table 15, the WeLM-Image family ranks first among open-source models on all MICo metrics, with WeLM-Image also achieving the best EG, PR, and Overall scores on WeGenEditBench-Multi. When the strongest variant is considered for each metric, WeLM- Image-Turbo-8step further obtains the top VQ score on WeGenEditBench-Multi, highlighting robust multi-image editing quality across complementary settings.

## GEdit

GEdit \[5\] is a real-world instruction-based image editing benchmark that addresses the limitations of prior benchmarks relying on synthetic instructions. It contains 606 test samples (1,212 total across English and Chinese

Technical Report 28 WeChat

![Table 16](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-16.png)

***Table 16:** Quantitative comparison on GEdit. Closed-source models are included for reference only and excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best*

![Table 17](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-17.png)

***Table 17:** Quantitative comparison on ImgEdit. The nine subtask scores are reported with two decimal places, while Overall is reported with three decimal places. Closed-source models are included for reference only and excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

subsets) collected from genuine user editing requests, spanning 11 editing task categories, enabling authentic and comprehensive evaluation of image editing models. Table 16 shows that WeLM-Image consistently ranks among the top open-source models across both English and Chinese evaluations, even leading on the Chinese subset, highlighting its strong and balanced bilingual editing capability.

Technical Report 29 WeChat

![Table 18](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-18.png)

***Table 18:** Quantitative comparison on UnicBench. Closed-source models are included for reference only and excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

## ImgEdit

ImgEdit \[48\] is a comprehensive benchmark comprising 811 test cases across 14 sub-tasks, organized into three suites of increasing difficulty: a Basic-Edit Suite (734 cases) covering nine common editing operations (e.g., addition, removal, replacement, style transfer, background change) across six object categories; a 47-case Understanding-Grounding-Editing Suite targeting complex spatial reasoning and multi-object edits; and a Multi- Turn Suite assessing content memory, content understanding, and version backtracking over three-turn dialogues. Together, these suites enable fine-grained evaluation of instruction adherence, editing quality, and detail preservation. Table 17 shows that the WeLM-Image family achieves top-three open-source performance on six ImgEdit subtasks and ranks third on the overall score. Notably, WeLM-Image-Turbo-8step leads Background, Replace, and Style, while WeLM-Image attains the best Add and Compose scores, demonstrating strong coverage across diverse editing operations.

## UnicBench

UnicBench \[24\] is a comprehensive image-editing benchmark covering 1,100 manually reviewed test cases across 22 sub-tasks spanning four major categories: Object, Attribute, Scene, and Reasoning Editing. Beyond conventional evaluation, it introduces Non-edit Consistency and Reasoning Accuracy metrics to enable fine-grained diagnosis of both basic and complex, reasoning-driven editing capabilities. Table 18 highlights that WeLM-Image ranks first among open-source models across all UnicBench metrics. Together with WeLM-Image-Turbo-8step placing second on NC and third on both VQ and Overall, the WeLM-Image family shows strong instruction alignment and visual quality.

## WeGenEditBench

Although public benchmarks provide broad comparisons, they remain limited in their coverage of long instructions, compositional editing goals, fine-grained text modification, and multi-reference image composition. Their VLM-based evaluators also commonly assess an edited image holistically without explicit sample-specific verification criteria, allowing a salient successful edit or high overall visual quality to obscure omitted operations, unintended modifications, or incorrect reference binding.

To address these limitations, we construct WeGenEditBench, comprising 2,740 manually collected and curated samples. It contains 1,008 single-image editing samples covering local manipulation, portrait and aesthetic editing, and reasoning-intensive editing. The benchmark further includes 1,000 text editing samples covering textual-content modification, text-style adjustment, and complex visual layouts, together with 732 multi-image editing samples designed to evaluate identity and product references, style transfer, and multi-reference composition.

For each sample, we generate and freeze a fine-grained checklist before evaluating model outputs. Complex instructions are decomposed into independently verifiable requirements specifying the editing target, operation, attribute, location, and expected change. These requirements are organized into four dimensions: Edit Goal (**EG**), Preservation (**PR**), Visual Quality (**VQ**), and Domain-specific Capability (**DS**). A fixed VLM judge provides an explicit rationale and deduction for every checklist item before assigning the dimensional scores. All models are evaluated using identical pre-generated checklists, ensuring consistent and traceable evaluation criteria.

Technical Report 30 WeChat

![Table 19](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-19.png)

***Table 19:** Quantitative comparison on WeGenEditBench-single. EG, PR, VQ, and DS denote Edit Goal, Preservation, Visual Quality, and Domain-specific Capability, respectively. Closed-source models are included for reference only and excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

For single-image editing, the final score is defined as

![Equation 14](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/eq-14.png)

single clip

For text editing, text-side and image-side scores are evaluated separately. When image-side requirements are present, the final score is

(15) Stext-edit = 0.75Stext + 0.25Simage.

For multi-image editing, the final score is

(16) Smulti = 0.4SEG + 0.4SPR + 0.2SVQ.

On the single-image subset (WeGenEditBench-single), WeLM-Image demonstrates strong and balanced complex editing capabilities. Table 19 shows that WeLM-Image leads EG and Overall, while the Turbo variant contributes the strongest PR, VQ, and DS results, indicating robust single-image editing quality. For the text-editing subset of WeGenEditBench, Table 20 jointly evaluates textual correctness and natural visual presentation. The WeLM-Image family secures the top two open-source Overall scores on WeGenEditBench-Text, with WeLM-Image delivering the strongest overall result—leading in text-side EG and DS as well as image-side DS—while WeLM-Image-Turbo-8step ranks second overall and tops both text-side and image-side PR and VQ, together demonstrating strong text-aware editing performance.

### 6.2 Qualitative Results

To provide a qualitative assessment of WeLM-Image, we present representative results on both text-to-image generation and instruction-guided image editing. These examples cover diverse visual domains, artistic styles, and task complexities, offering insights into the model’s ability to translate natural-language instructions into visual outputs. In addition to generating images with rich details and coherent compositions, WeLM-Image supports precise content manipulation and the coordinated execution of multiple editing instructions. The following results illustrate these capabilities across a variety of generation and editing scenarios.

Figure 13 presents qualitative results of WeLM-Image on text-to-image generation across a diverse range of prompts and visual domains. The model demonstrates strong versatility in synthesizing images with distinct artistic styles, ranging from photorealistic portraits and cinematic fashion photography to traditional Chinese ink paintings, fantasy illustrations, 3D clay artwork, and graphic posters. Beyond stylistic diversity, WeLM-Image captures fine-grained visual attributes, including subject appearance, clothing details, scene composition, lighting, and background elements. It also handles text-rich image generation, producing posters and character illustrations that integrate textual content

Technical Report 31 WeChat

![Table 20](assets/welm-image-a-unified-image-generation-model-towards-visual-intelligence-84e7847a/table-20.png)

***Table 20:** Quantitative comparison on WeGenEditBench-text. Closed-source models are included for reference only and excluded from rank highlighting. Darker cell colors indicate better performance, with the three highlighted shades denoting the 1st, 2nd, and 3rd best results, respectively.*

with visual elements in a coherent layout. These results illustrate the model’s ability to translate diverse naturallanguage descriptions into visually rich images while maintaining consistency with the specified content, style, and composition.

Figure 14 presents qualitative results of WeLM-Image on image editing, covering diverse editing operations and instruction complexities. The examples demonstrate the model’s ability to perform a wide range of edits, including attribute transfer, object insertion, multi-image composition, background transformation, and text modification. Beyond individual editing operations, several cases highlight its ability to follow multiple instructions simultaneously, requiring coordinated changes to different image elements while respecting their respective constraints. For example, the model can integrate specified visual elements from multiple reference images, modify designated content, and preserve other aspects of the original image within a single editing process. Such tasks require not only accurate instruction interpretation but also effective coordination among multiple editing objectives. The results illustrate WeLM-Image’s ability to handle compositional editing instructions, incorporate reference-image information, and generate coherent outputs that reflect the requested changes while maintaining consistency with the intended content and structure.

Technical Report 32 WeChat

彝族少女和小羊转身回眸,仰 拍,留白,画面通透干净

高端中国时尚杂志封面,朱红长 裙,主题“风从东方来”

gorgeous girl, long silver-white hair, luminous translucent peacock feather dress

中国水墨风格,古老松树下一对仙鹤 起舞,竖式“松鹤延年”,大师之作

clay craft artwork, boy and white puppy, snow-dustedcabins, a large brownowlonroof, withtrees, postbox, streetlamp, moonandstars

***Figure 13:** Qualitative results of WeLM-Image on text-to-image generation.*

hotelinteriordesign, double-heightliving room, modernOrientalZenminimaliststyle

草莓电商海报设计,主题 “莓烦恼”

一组以西游记人物为主题的头像图标,简洁卡通风格。

Technical Report 33 WeChat

Dressthegirlfromimage 1 withclothesfromimage 2

用提供的4张人物图片生成一张竖版,可爱粉色系青春综艺 海报,添加文字“元气少女社”

女生加透明精灵翅膀,头发换淡紫色,背景改奇幻云海浮岛。

Warmlightfilter, cinematiceye-levelperspective, backgroundchanged toanostalgicoldmarket.

把标题从“高小花减脂餐建议”修改为“每日健 康饮食计划”。

***Figure 14:** Qualitative results of WeLM-Image on image editing.*

把图1中的鳄鱼公仔放到图2的沙发上,竖版出图

Technical Report 34 WeChat

## 7 Conclusion

We have presented WeLM-Image, a unified image foundation model that brings multimodal understanding into textto-image generation, instruction-guided editing, and multi-reference synthesis. Its MoT–MoE backbone combines specialized understanding and generation parameters with shared attention, allowing textual instructions and visual references to guide synthesis throughout the model. Sparse expert activation, a dedicated VAE, and text-compatible spatial encoding provide the capacity and visual representation needed for detailed, controllable image creation.

The data and training pipeline develops these capabilities together. A knowledge-grounded visual vocabulary and large-scale clustering guide semantic coverage, while bilingual captions, verified editing pairs, and training-time feedback improve the relevance and quality of supervision. Progressive pretraining and supervised fine-tuning extend the model to native 1.5K resolution. Task-specific reinforcement learning then refines generation and editing, and noise-aware on-policy distillation brings their specialized capabilities back into one checkpoint. This combines joint learning across tasks with targeted optimization of their distinct quality requirements.

The reported evaluations demonstrate strong performance in bilingual generation, text rendering, image editing, and multi-reference composition, including leading overall results among the evaluated open-source baselines on PRISM- Bench, Qwen-Image-Bench, and UnicBench. Few-step distillation extends this model family to efficient deployment: WeLM-Image-Turbo supports generation and editing with eight guidance-free steps and generates a 1024 × 1024 image in 4.98 s on a single NVIDIA H20 GPU.

Together with these results, the model, data pipeline, and training methodology provide a practical foundation for high-quality image creation in WeChat’s consumer services. Further work will focus on stronger visual reasoning, more reliable control under complex instructions, and continued improvements in efficiency.

## 8 Authors

The list is organized by contribution role, with individuals listed alphabetically by their first name within each category. Authors marked with an asterisk (\*) denote individuals who are no longer affiliated with our team.

## Core Contributors:

Canmiao Fu, Chen Li, Guohui Zhang, Hao Lu, Hongyang Wei, Huadong Wu, Huaisong Zhang, Hubery Yin\*, Liyuan Cui, Qixin Yan, Tong Shao, Xiaoqiang Zhou, Xinhang Leng, Ying Zhang, Zhenhai Liu, Zhipeng Huang.

## Contributors:

Can Ouyang, Chao Dai, Feng Wang, Fengbin Guan, Hao Liu, Hongrui Li, Jialian Li\*, Jikang Cheng\*, Jingyang Lin, Jinming Liu, Jun He, Junyu Wu, Lihao Ni, Pujing Yang, Qian Liang\*, Qian Wang\*, Shaobin Zhuang, Siyu Liu\*, Sujie Hu, Tianyi Zhang\*, Wei Liu, Wenhao Su, Xiaomin Li, Xiaotao Liu, Yazhen Xie, Zhigeng Xu, Zhonglei Chen.

## Acknowledgements:

We would like to specially thank Hao Zhou, Sifan Liu, Leteng Weng and Jing Lyu for sponsoring this project. We would also like to thank Chong Sun, Fangyuan Li, Feng Lin, Guohui Lin, Guomin Chen, Huayang Sun, Jiaxin Zhang, Jing Nie, Jingjing Li, Junyi Pan, Ken Deng\*, Lei Qian\*, Pang Yue, Piexuan Chen, Shaomian Yao, Tiantian Cao, Wenjing Wang, William Ming\*, Wujie Zheng, Xiaodan Zeng, Yinan Li\*, Yuanyuan Zhao, Yunhao Bai\*, Zaizhou Gong, Zhendong Yang\*and Ziyang Ma for their valuable support, helpful discussions and contributions to this project.

Technical Report 35 WeChat

## References

\[1\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *Proceedings of the IEEE/CVF* *International Conference on Computer Vision (ICCV)*, pages 4195–4205, 2023.

\[2\] Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. In *International Conference on Learning Representations*, 2023.

\[3\] Xinyu Wei, Jinrui Zhang, Zeqing Wang, Hongyang Wei, Zhen Guo, Bairui Li, and Lei Zhang. TIIF-Bench: How does your T2I model follow your instructions? *arXiv preprint arXiv:2506.02161*, 2025.

\[4\] Chenfei Wu et al. Qwen-Image technical report. *arXiv preprint arXiv:2508.02324*, 2025.

\[5\] Shiyu Liu, Yucheng Han, Peng Xing, Fukun Yin, Rui Wang, Wei Cheng, Jiaqi Liao, Yingming Wang, Honghao Fu, Chunrui Han, et al. Step1X-Edit: A practical framework for general image editing. *arXiv preprint* *arXiv:2504.17761*, 2025.

\[6\] Shitao Xiao, Yueze Wang, Junjie Zhou, Huaying Yuan, Xingrun Xing, Ruiran Yan, Chaofan Li, Shuting Wang, Tiejun Huang, and Zheng Liu. OmniGen: Unified image generation. In *Proceedings of the IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition (CVPR)*, pages 13294–13304, 2025.

*arXiv preprint*

\[7\] Tencent Hunyuan Foundation Model Team. HunyuanImage 3.0 technical report. *arXiv:2509.23951*, 2025.

\[8\] Haiwen Diao, Penghao Wu, Hanming Deng, Jiahao Wang, Shihao Bai, Silei Wu, Weichen Fan, Wenjie Ye, Wenwen Tong, Xiangyu Fan, et al. SenseNova-U1: Unifying multimodal understanding and generation with NEO-unify architecture. *arXiv preprint arXiv:2605.12500*, 2026.

\[9\] Weixin Liang, Lili Yu, Liang Luo, Srinivasan Iyer, Ning Dong, Chunting Zhou, Gargi Ghosh, Mike Lewis, Wentau Yih, Luke Zettlemoyer, and Xi Victoria Lin. Mixture-of-Transformers: A sparse and scalable architecture for multi-modal foundation models. *Transactions on Machine Learning Research*, 2025.

\[10\] Chaorui Deng et al. Emerging properties in unified multimodal pretraining. *arXiv preprint arXiv:2505.14683*, 2025.

\[11\] Noam Shazeer, Azalia Mirhoseini, Krzysztof Maziarz, Andy Davis, Quoc Le, Geoffrey Hinton, and Jeff Dean. Outrageously large neural networks: The sparsely-gated mixture-of-experts layer. In *International Conference* *on Learning Representations*, 2017.

\[12\] William Fedus, Barret Zoph, and Noam Shazeer. Switch transformers: Scaling to trillion parameter models with simple and efficient sparsity. *Journal of Machine Learning Research*, 23(120):1–39, 2022.

\[13\] Jianlin Su, Murtadha H. M. Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. RoFormer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024.

\[14\] Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Yang Fan, Kai Dang, Mengfei Du, Xuancheng Ren, Rui Men, Dayiheng Liu, Chang Zhou, Jingren Zhou, and Junyang Lin. Qwen2-VL: Enhancing vision-language model’s perception of the world at any resolution. *arXiv preprint arXiv:2409.12191*, 2024.

\[15\] Xuelu Feng, Yunsheng Li, Ziyu Wan, Zixuan Gao, Junsong Yuan, Dongdong Chen, and Chunming Qiao. RubricRL: Simple generalizable rewards for text-to-image generation. *arXiv preprint arXiv:2511.20651*, 2025.

\[16\] Wei Zhou, Xiongwei Zhu, Zelin Xu, Bo Dong, Lixue Gong, Yongyuan Liang, Meng Chu, Leigang Qu, Lingdong Kong, Wei Liu, et al. Danceopd: On-policy generative field distillation. *arXiv preprint arXiv:2606.27377*, 2026.

\[17\] Bingnan Li, Haozhe Wang, Haozhong Xiong, Fangtai Wu, Jinpeng Yu, Yang Shi, Jiaming Liu, and Ruihua Huang. Rethinking classifier-free guidance in on-policy diffusion distillation. *arXiv preprint arXiv:2607.24731*, 2026.

\[18\] Zhengyang Geng, Mingyang Deng, Xingjian Bai, J. Zico Kolter, and Kaiming He. Mean flows for one-step generative modeling. In *Advances in Neural Information Processing Systems*, volume 38, 2025.

Technical Report 36 WeChat

\[19\] Mario Michael Krell, Matej Kosec, Sergio P. Perez, and Andrew Fitzgibbon. Efficient sequence packing without cross-contamination: Accelerating large language models without impacting performance. *arXiv preprint* *arXiv:2107.02027*, 2021.

\[21\] Sam Ade Jacobs, Masahiro Tanaka, Chengming Zhang, Minjia Zhang, Shuaiwen Leon Song, Samyam Rajbhandari, and Yuxiong He. DeepSpeed Ulysses: System optimizations for enabling training of extreme long sequence transformer models. In *Proceedings of the 53rd International Conference on Parallel Processing*, pages 184–194, 2024.

\[22\] Rongyao Fang, Aldrich Yu, Chengqi Duan, Linjiang Huang, Shuai Bai, Yuxuan Cai, Kun Wang, Si Liu, Xihui Liu, and Hongsheng Li. FLUX-Reason-6M & PRISM-Bench: A million-scale text-to-image reasoning dataset and comprehensive benchmark. In *International Conference on Learning Representations*, 2026.

\[23\] Niantong Li, Guangzheng Hu, Weixu Qiao, Ying Ba, Qichen Hong, Shijun Shen, Jinlin Wang, Fan Zhou, Jianye Kang, Xin Shang, et al. Qwen-Image-Bench: From generation to creation in text-to-image evaluation. *arXiv* *preprint arXiv:2605.28091*, 2026.

\[24\] Keming Ye, Zhipeng Huang, Canmiao Fu, Qingyang Liu, Jiani Cai, Zheqi Lv, Chen Li, Jing Lyu, Zhou Zhao, and Shengyu Zhang. UnicEdit-10M: A dataset and benchmark breaking the scale-quality barrier via unified verification for reasoning-enriched edits. In *Proceedings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, pages 37279–37289, 2026.

\[25\] Jonathan Ho and Tim Salimans. Classifier-free diffusion guidance. *arXiv preprint arXiv:2207.12598*, 2022.

\[26\] Alexey Dosovitskiy, Lucas Beyer, Alexander Kolesnikov, Dirk Weissenborn, Xiaohua Zhai, Thomas Unterthiner, Mostafa Dehghani, Matthias Minderer, Georg Heigold, Sylvain Gelly, Jakob Uszkoreit, and Neil Houlsby. An image is worth 16x16 words: Transformers for image recognition at scale. In *International* *Conference on Learning Representations*, 2021.

\[27\] Kimi Team. Kimi-VL technical report. *arXiv preprint arXiv:2504.07491*, 2025.

\[28\] Richard Zhang, Phillip Isola, Alexei A. Efros, Eli Shechtman, and Oliver Wang. The unreasonable effectiveness of deep features as a perceptual metric. In *Proceedings of the IEEE Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 586–595, 2018.

\[29\] Maxime Oquab, Timothée Darcet, Théo Moutakanni, Huy V. Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, Mahmoud Assran, Nicolas Ballas, Wojciech Galuba, Russell Howes, Po-Yao Huang, Shang-Wen Li, Ishan Misra, Michael Rabbat, Vasu Sharma, Gabriel Synnaeve, Hu Xu, Hervé Jégou, Julien Mairal, Patrick Labatut, Armand Joulin, and Piotr Bojanowski. DINOv2: Learning robust visual features without supervision. *Transactions on Machine Learning Research*, 2024.

\[30\] Black Forest Labs. FLUX. `https://github.com/black-forest-labs/flux`, 2024.

\[31\] NextStep Team. NextStep-1: Toward autoregressive image generation with continuous tokens at scale. *arXiv* *preprint arXiv:2508.10711*, 2025.

\[32\] Jingfeng Yao, Bin Yang, and Xinggang Wang. Reconstruction vs. generation: Taming optimization dilemma in latent diffusion models. *arXiv preprint arXiv:2501.01423*, 2025.

\[33\] Tim Salimans and Jonathan Ho. Progressive distillation for fast sampling of diffusion models. In *International* *Conference on Learning Representations*, 2022.

\[34\] Martin Heusel, Hubert Ramsauer, Thomas Unterthiner, Bernhard Nessler, and Sepp Hochreiter. GANs trained by a two time-scale update rule converge to a local nash equilibrium. In *Advances in Neural Information* *Processing Systems*, volume 30, 2017.

\[35\] Tim Salimans, Ian Goodfellow, Wojciech Zaremba, Vicki Cheung, Alec Radford, and Xi Chen. Improved techniques for training GANs. In *Advances in Neural Information Processing Systems*, volume 29, 2016.

\[36\] Black Forest Labs. FLUX.2: Frontier visual intelligence. `https://bfl.ai/blog/flux-2`, 2025.

Technical Report 37 WeChat

\[37\] Biao Zhang and Rico Sennrich. Root mean square layer normalization. In *Advances in Neural Information* *Processing Systems*, volume 32, pages 12381–12392, 2019.

\[38\] DeepSeek-AI. DeepSeek-V2: A strong, economical, and efficient mixture-of-experts language model. *arXiv* *preprint arXiv:2405.04434*, 2024.

\[39\] DeepSeek-AI. DeepSeek-V3 technical report. *arXiv preprint arXiv:2412.19437*, 2024.

\[40\] Christoph Schuhmann, Romain Beaumont, Richard Vencu, Cade Gordon, Ross Wightman, Mehdi Cherti, Theo Coombes, Aarush Katta, Clayton Mullis, Mitchell Wortsman, Patrick Schramowski, Srivatsa Kundurthy, Katherine Crowson, Ludwig Schmidt, Robert Kaczmarczyk, and Jenia Jitsev. LAION-5B: An open large-scale dataset for training next generation image-text models. In *Advances in Neural Information Processing Systems*, volume 35, 2022.

\[41\] Samir Yitzhak Gadre, Gabriel Ilharco, Alex Fang, Jonathan Hayase, Georgios Smyrnis, Thao Nguyen, Ryan Marten, Mitchell Wortsman, Dhruba Ghosh, Eyal Orgad, et al. DataComp: In search of the next generation of multimodal datasets. In *Advances in Neural Information Processing Systems*, volume 36, 2023.

\[42\] Philipp Moritz, Robert Nishihara, Stephanie Wang, Alexey Tumanov, Richard Liaw, Eric Liang, Melih Elibol, Zongheng Yang, William Paul, Michael I. Jordan, and Ion Stoica. Ray: A distributed framework for emerging AI applications. In *13th USENIX Symposium on Operating Systems Design and Implementation*, pages 561–577. USENIX Association, 2018.

\[43\] Yuval Kirstain, Adam Polyak, Uriel Singer, Shahbuland Matiana, Joe Penna, and Omer Levy. Pick-a-Pic: An open dataset of user preferences for text-to-image generation. In *Advances in Neural Information Processing* *Systems*, volume 36, pages 36652–36663, 2023.

\[44\] Jiaju Mei, Yiming Zhu, Yunqi Gao, and Hongxiang Yin. *Tongyici Cilin (Dictionary of Synonymous Words)*. Shanghai Cishu Publishing House, 1983.

\[45\] Mingxin Li, Yanzhao Zhang, Dingkun Long, Keqin Chen, Sibo Song, Shuai Bai, Zhibo Yang, Pengjun Xie, An Yang, Dayiheng Liu, Jingren Zhou, and Junyang Lin. Qwen3-VL-Embedding and Qwen3-VL-Reranker: A unified framework for state-of-the-art multimodal retrieval and ranking. *arXiv preprint arXiv:2601.04720*, 2026.

\[46\] Inderjit S. Dhillon and Dharmendra S. Modha. Concept decompositions for large sparse text data using clustering. *Machine Learning*, 42:143–175, 2001.

\[47\] James Betker, Gabriel Goh, Li Jing, Tim Brooks, Jianfeng Wang, Linjie Li, Long Ouyang, Juntang Zhuang, Joyce Lee, Yufei Guo, Wesam Manassra, Prafulla Dhariwal, Casey Chu, Yunxin Jiao, and Aditya Ramesh. Improving image generation with better captions. Technical report, OpenAI, 2023.

\[48\] Yang Ye, Xianyi He, Zongjian Li, Bin Lin, Shenghai Yuan, Zhiyuan Yan, Bohan Hou, and Li Yuan. ImgEdit: A unified image editing dataset and benchmark. In *Advances in Neural Information Processing Systems*, volume 38, 2025.

\[49\] Z-Image Team, Huanqia Cai, Sihan Cao, Ruoyi Du, Peng Gao, Aiming Hao, Steven Hoi, Zhaohui Hou, Shijie Huang, Dengyang Jiang, Yuming Jiang, et al. Z-Image: An efficient image generation foundation model with single-stream diffusion transformer. *arXiv preprint arXiv:2511.22699*, 2025.

\[50\] Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. Learning transferable visual models from natural language supervision. In *Proceedings of the 38th International Conference on Ma-* *chine Learning*, volume 139 of *Proceedings of Machine Learning Research*, pages 8748–8763. PMLR, 2021.

\[51\] Xiang An, Yin Xie, Kaicheng Yang, Wenkang Zhang, Xiuwei Zhao, Zheng Cheng, Yirui Wang, Songcen Xu, Changrui Chen, Chunsheng Wu, Huajie Tan, Chunyuan Li, Jing Yang, Jie Yu, Xiyao Wang, Bin Qin, Yumeng Wang, Zizhen Yan, Ziyong Feng, Ziwei Liu, Bo Li, and Jiankang Deng. Llava-onevision-1.5: Fully open framework for democratized multimodal training, 2025.

\[52\] Luis Wiedmann, Orr Zohar, Amir Mahla, Xiaohan Wang, Rui Li, Thibaud Frere, Leandro von Werra, Aritra Roy Gosthipaty, and Andrés Marafioti. Finevision: Open data is all you need, 2025.

Technical Report 38 WeChat

\[53\] Yi Zhang, Bolin Ni, Xin-Sheng Chen, Heng-Rui Zhang, Yongming Rao, Houwen Peng, Qinglin Lu, Han Hu, Meng-Hao Guo, and Shi-Min Hu. Bee: A high-quality corpus and full-stack suite to unlock advanced fully open mllms, 2025.

\[54\] Guoxuan Chen, Chufeng Xiao, Haoran Yang, Siyue Xie, Binxiao Huang, Ming Zhang, Cheuk Him Chau, Xinyu Fu, Yingzhao Lian, Tom S. Y. Li, Jintao Lin, Bowen Dong, Zian Qian, Yuhao Liu, Yuxuan Hu, Weikang Shi, Bin Zou, Bowen Zheng, Haoxuan Che, Chang Chen, Yuyang He, Heyang Sun, Tianyu Huang, Chong Hou Choi, Cheng Gong, Han Shi, Haoli Bai, Xihui Liu, Hongsheng Li, Qifeng Chen, Chao Huang, Rui Liu, and Chenyang Lei. Boogu-Image-0.1: Boosting open agentic multimodal generation via understanding under a minimal budget. *arXiv preprint arXiv:2607.13125*, 2026.

\[55\] Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. In *International Conference on* *Learning Representations*, 2019.

\[56\] Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. LoRA: Low-rank adaptation of large language models. In *International Conference on Learning Repre-* *sentations*, 2022.

\[57\] Kaiwen Zheng, Huayu Chen, Haotian Ye, Haoxiang Wang, Qinsheng Zhang, Kai Jiang, Hang Su, Stefano Ermon, Jun Zhu, and Ming-Yu Liu. DiffusionNFT: Online diffusion reinforcement with forward process. In *International Conference on Learning Representations*, 2026.

\[58\] Shih-Yang Liu, Xin Dong, Ximing Lu, Shizhe Diao, Peter Belcak, Mingjie Liu, Min-Hung Chen, Hongxu Yin, Yu-Chiang Frank Wang, Kwang-Ting Cheng, Yejin Choi, Jan Kautz, and Pavlo Molchanov. GDPO: Group reward-decoupled normalization policy optimization for multi-reward RL optimization. *arXiv preprint* *arXiv:2601.05242*, 2026.

\[59\] Tianwei Yin, Michaël Gharbi, Richard Zhang, Eli Shechtman, Frédo Durand, William T. Freeman, and Taesung Park. One-step diffusion with distribution matching distillation. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, 2024.

\[60\] Jiaxiang Liu, Zhida Feng, Pengyu Zou, Zhenyu Qian, Tianrui Zhu, Jun Xia, Yuehu Dong, Yanzheng Lin, Honglin Xiong, Anqi Chen, et al. ERNIE-Image technical report. *arXiv preprint arXiv:2605.25347*, 2026.

\[61\] Zhipu AI Team. GLM-Image: Auto-regressive for dense-knowledge and high-fidelity image generation. https: //z.ai/blog/glm-image, 2026.

\[62\] Qi Cai, Jingwen Chen, Chengmin Gao, Zijian Gong, Yehao Li, Yingwei Pan, Yi Peng, Zhaofan Qiu, Kai Yu, Yiheng Zhang, Hao Ai, Siying Bai, Yang Chen, Zhihui Chen, Fengbin Gao, Ying Guo, Dong Li, Zhen Shen, Leilei Shi, Jing Wang, Siyu Wang, Yimeng Wang, Rui Zheng, Ting Yao, and Tao Mei. HiDream-O1-Image: *arXiv preprint* A natively unified image generative foundation model with pixel-level unified transformer. *arXiv:2605.11061*, 2026.

\[63\] Black Forest Labs. FLUX.2: Frontier Visual Intelligence. `https://bfl.ai/blog/flux-2`, 2025.

\[64\] Dhruba Ghosh, Hannaneh Hajishirzi, and Ludwig Schmidt. GenEval: An object-focused framework for evaluating text-to-image alignment. In *Advances in Neural Information Processing Systems*, volume 36, pages 52132–52152, 2023.

\[65\] Jingjing Chang, Yixiao Fang, Peng Xing, Shuhan Wu, Wei Cheng, Rui Wang, Xianfang Zeng, Gang Yu, and Hai-Bao Chen. OneIG-Bench: Omni-dimensional nuanced evaluation for image generation. In *Advances in* *Neural Information Processing Systems*, volume 38, 2025.

\[66\] Xiwei Hu, Rui Wang, Yixiao Fang, Bin Fu, Pei Cheng, and Gang Yu. ELLA: Equip diffusion models with LLM for enhanced semantic alignment. *arXiv preprint arXiv:2403.05135*, 2024.

\[67\] Qian Liang, Xiaomin Li, Ying Zhang, Jia Xu, Lihao Ni, Hongrui Li, Jingjing Li, Jing Lyu, and Chen Li. WeGenBench: A multidimensional diagnostic benchmark towards text-to-image model optimization. *arXiv* *preprint arXiv:2606.20100*, 2026.

\[68\] Zigang Geng, Yibing Wang, Yeyao Ma, Chen Li, Yongming Rao, Shuyang Gu, Zhao Zhong, Qinglin Lu, Han Hu, Xiaosong Zhang, et al. X-Omni: Reinforcement learning makes discrete autoregressive image generative models great again. *arXiv preprint arXiv:2507.22058*, 2025.

Technical Report 39 WeChat

\[69\] Nikai Du, Zhennan Chen, Zhizhou Chen, Shan Gao, Xi Chen, Zhengkai Jiang, Jian Yang, and Ying Tai. TextCrafter: Accurately rendering multiple texts in complex visual scenes. *arXiv preprint arXiv:2503.23461*, 2025.

\[70\] Super Intelligence Team. FireRed-Image-Edit-1.0 technical report. *arXiv preprint arXiv:2602.13344*, 2026.

\[71\] Lin Song, Wenbo Li, Guoqing Ma, Wei Tang, Bo Wang, Yuan Zhang, Yijun Yang, Yicheng Xiao, Jianhui Liu, Yanbing Zhang, et al. JoyAI-Image: Awaking spatial intelligence in unified multimodal understanding and generation. *arXiv preprint arXiv:2605.04128*, 2026.

\[72\] Meituan LongCat Team, Hanghang Ma, Haoxian Tan, Jiale Huang, Junqiang Wu, Jun-Yan He, Lishuai Gao, Songlin Xiao, Xiaoming Wei, Xiaoqi Ma, Xunliang Cai, Yayong Guan, and Jie Hu. LongCat-Image technical report. *arXiv preprint arXiv:2512.07584*, 2025.

Technical Report 40 WeChat
