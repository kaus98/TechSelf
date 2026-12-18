---
title: "Unified Continuous Diffusion for Multimodal Modeling"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.06732"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:16:38+00:00"
tags: []
---

# Unified Continuous Diffusion for Multimodal Modeling

_Original: https://arxiv.org/pdf/2612.06732_

Jiho Park1,5,∗, Sanghyun Lee1,∗, Junwan Kim2, Seonghu Jeon1, Seungyeon Back3,5, Jungbin Cho4, Deva Ramanan5,†, Seungryong Kim1,†

1KAIST, 2New York University, 3Hanyang University, 4University of Pennsylvania, 5Carnegie Mellon University ∗Equal contribution, †Equal advising

https://cvlab-kaist.github.io/Unified-Continuous-Diffusion

Recent unified multimodal models (UMMs) unify the modalities but not how they are generated: they model language with autoregressive next-token prediction and vision with continuous diffusion, two distinct objectives that can compete during joint training. Advances in continuous diffusion language models have recently made it practical to generate text much like images, by denoising continuous text latents in parallel. We study Unified Continuous Diffusion, a UMM that generates both text and images with continuous diffusion, examining whether it eases this competition and how its language modeling behaves on multimodal tasks. Comparing it with autoregressive and discrete diffusion language modeling under controlled pretraining from scratch, we find that (i) unifying the generative modeling eases joint optimization, aligning language and vision gradients, and the model also achieves better visual generation than both baselines (74.0 vs. 65.2 on DPG-Bench for autoregressive); (ii) continuous diffusion and autoregressive language modeling excel at different tasks: Unified Continuous Diffusion leads on VQA, especially on Vision-Centric benchmarks (+13.2 points), while autoregressive modeling leads on language generation, short captioning, and OCR; and (iii) Unified Continuous Diffusion fills longer captions with visual detail, whereas autoregressive captions plateau and become repetitive (CAPTURE +1.9 vs. −0.2 from 128 to 256 tokens; 4-gram repetition 0.4% vs. 47.0% at 256 tokens). We further analyze inference-time control and the choice of language latent space. We hope these findings motivate exploring diverse generative modeling methods for multimodal models.

Hybrid

Gradient cosine similarity  ↑

Easier Joint Optimization

Hybrid 0.011

gray cup EOS

Ours

Multimodal Transformer

A gray cup

Unified Continuous Diffusion

Image captioning

Multimodal Transformer

Length-aware, repetition-free

Inter-task affinity (avg.)  ↑

Hybrid 0.53

0.074

Ours

3.47

VQA attention map

VQA avg  ↑

Long cap  ↑

Short cap  ↑

Ours 55.9

24.7

Hybrid 82 Ours 24.6

24.5

Hybrid 51

61.8

24.3

Hybrid 21.9 Ours

22

Denoising steps Denoising steps

Denoising progress

Hybrid  ... situated on a concrete surface. The bench is positioned on a concrete surface, with a stone wall behind it. The bench is positioned on a concrete surface, with a stone wall behind it. The bench is positioned on a concrete surface, with a stone wall ...

Ours  ... a candle on a concrete stone wall. The noted rock candle stands against a large brick stone wall that adds a peaceful appeal to the scene. The exterior is made of warm and stable wood and is in ...

![Figure 1](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-01.png)

***Figure 1. Unified Continuous Diffusion** denoises both text and image latents with continuous diffusion, whereas **Hybrid**, a widely used design \[14, 26, 65, 101, 114\], generates text autoregressively instead. We provide a deeper analysis in the paper, including comparisons with masked discrete diffusion and different language latent spaces.*

1 Introduction

Unified multimodal models (UMMs) aim to generate both text and images within a single model. Most recent UMMs \[14, 26, 65, 101, 114\] generate text autoregressively, as in large language models \[7, 90, 104\], and images with continuous diffusion, as in recent text-to-image/video models \[21, 44, 45, 71, 76, 93\]. This hybrid design requires a single model to optimize two distinct objectives, discrete next-token prediction for language and continuous denoising for vision, which can *compete* with each other during joint optimization \[14\]. Some UMMs instead unify the generative modeling by quantizing images into discrete tokens and modeling both modalities with next-token prediction \[83, 95\] or masked token prediction \[102, 105\]. However, this gives up continuous diffusion for vision, which remains the dominant paradigm for visual generation given its proven performance and scalability. To unify the generative modeling while keeping continuous diffusion for vision, can language also be modeled with continuous diffusion?

Earlier unified models have explored this approach \[4, 103\], generating text in the same way as images, by denoising continuous text latents. However, continuous diffusion for language was still underexplored at the time \[18, 51, 82\], and its early methods still lagged behind autoregressive models \[30\]. Recently, as improved modeling recipes have narrowed this gap \[10, 31, 37, 41, 106, 107\], continuous diffusion language models have regained attention for their distinctive properties, such as few-step sampling \[10, 17, 106\] and global planning over the text sequence through parallel denoising \[51\]. These advances motivate extending these models to multimodal settings (e.g., image-to-text), but their behavior in such settings remains less understood.

In this work, we study **Unified Continuous Diffusion** (Fig. 1), which models both language and vision with continuous diffusion in a single UMM. For vision, images are denoised in the latent space of a representation autoencoder (RAE) \[112\] with a frozen SigLIP2 encoder \[91\]. For language, we adopt ELF \[37\], a recent flow matching-based language model operating in the embedding space of a frozen T5 Encoder \[75\]. Unlike block-wise diffusion language models \[1, 31, 106\], it jointly denoises the entire text sequence of a given length, which can facilitate global planning over the sequence \[51\].

We ask two questions: (i) does sharing the generative modeling ease the competition between the language and vision objectives? (ii) how does continuous diffusion language modeling behave on multimodal tasks such as captioning and visual question answering (VQA)? To answer them, we compare Unified Continuous Diffusion with two representative language modeling baselines: autoregressive, and masked discrete diffusion. We train all models from scratch with the same 1.3B-parameter transformer backbone, vision modeling, training data, and token budget (30B tokens), varying only the language modeling. Each model is trained and evaluated on language (text-to-text), visual understanding (image-to-text), and visual generation (text-to-image). We further analyze inference-time control over denoising steps, classifier-free guidance, and target length (Sec. 5.2).

Our main findings are as follows:

- **Unifying the generative modeling eases joint optimization** (Sec. 4). Compared with both baselines, Unified Continuous Diffusion yields more aligned gradients between the language and vision objectives and better visual generation.

- **Continuous diffusion and autoregressive language modeling excel at different tasks** (Sec. 5.1). Unified Continuous Diffusion achieves the highest average VQA score, most notably on Vision-Centric benchmarks, and outperforms both baselines on long captioning (Fig. 3). Autoregressive modeling, in contrast, remains stronger on language generation, short captioning, and OCR.

- **Unified Continuous Diffusion fills longer captions with visual detail, not repetition.** It outperforms both baselines on long captioning, and as the target length grows, its captions keep gaining detail, whereas autoregressive captions plateau and become repetitive (Figs. 5 and 6).

- **Ablation on language latent spaces** (Sec. 5.3). (1) With T5’s vocabulary embeddings instead of its encoder features, the model performs comparably on most tasks. (2) With a vision-aligned SigLIP2 latent, the model captions well despite weak language generation.

2 Unified Continuous Diffusion Setup

Unified Continuous Diffusion encodes both images and text into continuous latents and generates them with a single transformer under a flow matching objective. Following standard UMM settings, we consider three tasks (Fig. 2): (i) *language* (T2T), (ii) *visual understanding* (I2T), and (iii) *visual generation* (T2I). In each task, the model denoises the target latents while attending to clean condition latents (e.g., the input image for I2T and the prompt for T2I). See Appx. A for related work on unified multimodal models, representation autoencoders, and diffusion language models, and Appx. C for implementation details.

We train diffusion models with a flow matching objective \[56, 58\]. Let **Flow matching with** x**-prediction.** xt = t x1+(1−t) x0 denote the noised data at time t ∈\[0, 1\], where x1 is clean data and x0 ∼N(0, s2I) is noise with noise scale s. Since we use high-dimensional latent spaces for both vision and language (e.g., SigLIP2, T5), we adopt x-prediction, which is more effective than velocity or noise prediction in high-dimensional spaces \[50, 88\]. The model predicts ˆxθ(xt, t), and the loss is computed in velocity space, with the predicted velocity ˆvθ = (ˆxθ −xt)/(1−t) and target velocity v = (x1 −xt)/(1−t), where 1−t is clipped to a minimum of 0.05 for numerical stability \[50\]. The training objective is:

![Equation 1](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-01.png)

Timestep distributions and noise scales are set per modality (Appx. C.3).

RAE representations are effective for both visual generation and understanding, allowing **Vision modeling.** a single visual encoder to serve both tasks \[88\]. We therefore use a single RAE \[112\] with a frozen SigLIP2 \[91\] vision encoder to simplify visual modeling. Images are encoded by the SigLIP2 encoder, and a trained frozen decoder reconstructs images from these latents. For visual generation, these latents are generated with text conditioning. For visual understanding, the model generates text latents conditioned on these visual latents.

The language modeling component generates text for both *language* and *visual* **Language modeling.** *understanding* tasks; the latter additionally conditions on visual inputs. We adopt ELF \[37\], a flow matching based language model that has shown effective generation in high-dimensional latent spaces and supports denoising over long sequences. Following ELF, a frozen pretrained T5 Encoder \[75\] maps each text token to a continuous latent by default. A single shared-weight network serves as both denoiser and decoder: in a decoding mode, trained with a cross-entropy loss on noise-augmented latents, it maps the final latents to tokens. ELF further uses self-conditioning \[12, 84\], which feeds the previous clean-latent prediction back as an input. See Appx. B for details. Note that, unlike block-wise diffusion models \[1, 106\], our model denoises the entire target text tokens fully in parallel with bidirectional attention.

We train our model on variable-length targets, so it denoises all **Length-aware language generation.** target text tokens in parallel with bidirectional attention, without EOS or padding tokens. Since the exact target length is given before denoising, the model is aware of it, unlike causal autoregressive models, block-wise diffusion models \[1, 106\], or diffusion models that fill a fixed-length block with EOS tokens \[69\]. This allows the model to adapt its content to the given length (Figs. 5 and 7).

Vision and language latent tokens are packed into a single sequence of segments, each an image **Training.** or a text span (e.g., a question or an answer). Attention is bidirectional within each segment and causal across segments \[88, 114\]. That is, the denoising segment attends to all preceding segments regardless of modality. Both modalities are trained with the flow matching objective (Eq. 1). The overall loss combines per-modality losses: (2) L = λv Lvision + λl Llanguage.

We use λv = λl = 1.0 by default.

![Figure 2](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-02.png)

***Figure 2. Unified Continuous Diffusion for three multimodal tasks.** A shared multimodal transformer iteratively denoises noisy target latents given clean condition latents, using modality-specific encoders and decoders.*

3 Experiments

We compare Unified Continuous Diffusion against UMMs with autoregressive and discrete diffusion language modeling (see Appx. C). We fix vision modeling (Sec. 2) and vary only the language modeling method. We train all models from scratch with the same dense backbone, training data, and loss weights (λv = λl = 1).

3.1 Experimental Setup

We use a single transformer backbone for both language and visual generation, **Model Architecture.** training all models from scratch. Following BAGEL \[14\], we adopt the Qwen2.5-1.5B \[73\] architecture. To study the effect of unification, we keep the backbone fully dense and shared across modalities, without modality-specific (MoT \[54\]) or expert (MoE) parameters. Unified Continuous Diffusion has fewer total and trainable parameters than the baselines, as it replaces the large Qwen2.5 vocabulary embedding and LM head with a frozen T5 Encoder (Tab. 4). We also train Unified Continuous Diffusion without T5 Encoder, using frozen T5 Vocab Embedding instead (*w/o T5 Encoder* in Tab. 1).

We use AdamW \[61\] with β1 = 0.9, β2 = 0.95, and a weight decay of 0.1. We use constant **Optimization.** learning rate of 1 × 10−4after 1,000 steps of linear warmup. We apply exponential moving average (EMA) update with a decay of 0.9999. Notably, both the architecture and the optimization settings follow standard practice for autoregressive modeling.

We construct our training data from subsets of publicly available datasets covering all **Training Data.** three tasks, with each batch comprising 0.5M tokens equally sampled from the three data sources. All images are processed at a resolution of 224×224, yielding 256 tokens per image.

(i) *language*: DCLM \[47\] subset, 25.6M documents. Documents are chunked into 512-token sequences for training. Each text token sequence is split into a prefix condition and a denoising target, with the condition fraction sampled from U(0.1, 0.9).

(ii) *visual understanding*: DCVLM \[23\] subset, 56.2M samples, including both captioning and VQA data, which enables evaluation without additional fine-tuning.

(iii) *visual generation*: a mixture of 10 datasets, 10.0M images (5 real-image, 3 synthetic, and 2 text-rendering datasets), with captions provided by i1 \[110\]. Following standard diffusion practice, we set the unconditional generation probability to 0.1 for all tasks. See Appx. C.2 for details.

![Figure 3](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-03.png)

***Figure 3. Training dynamics of UMMs with different language modeling.** We compare three language modeling methods for UMMs: Continuous Diffusion (Ours), Discrete Diffusion, Autoregressive. All other components, including vision modeling, training data, and backbone architecture are identical (Sec. 3.1).*

Detailed settings are in Appx. C.4 and sampling settings for continuous diffusion are in Tab. 7. **Evaluation.**

(i) *language (text-to-text)*: Generative perplexity (PPL) of prefix-conditioned generation. Given a prefix from unseen DCLM documents, the model generates a continuation, which is scored by GPT-2 Large \[74\].

(ii) *visual understanding (image-to-text)*: **VQA** accuracy on 16 Cambrian benchmarks \[86\] in four categories (General, Knowledge, OCR & Chart, and Vision-Centric). **Short Captioning** on 5K COCO Karpathy test images \[42, 55\], and **Long Captioning** on 5K DOCCI test images \[70\] and 4.9K DetailCaps \[19\], with scores averaged over the two datasets. We note that long captioning benchmarks have reference captions far longer than most of our training captions (Appx. E.1). We use task-specific prompts for short and long captioning (Appx. C.4), adding a length instruction for AR on long captioning (Appx. E.2). Captioning metrics cover agreement with reference captions (CIDEr \[92\] and METEOR \[3\]); image–text alignment for short captions (CLIPScore \[35\]) and scene-graph matching against the references for long captions (CAPTURE \[19\]); and repetition (repeated 4-gram rate, rep-4). For **generation length**, AR decodes until EOS, with a maximum of 32 tokens for VQA and 512 for captioning. For both continuous and discrete diffusion, we set the generation length to one token for VQA (32 for OCRBench, matching the AR maximum) and to the median length of the reference captions in each dataset (Tab. 7).

(iii) *visual generation (text-to-image)*: DPG-Bench \[39\], Diffusion Loss (flow matching loss) on 1K CC12M \[9\] validation samples and FID \[36\] and CLIPScore \[35\] on 30K COCO-Recap \[52\] validation set, which are closer in length to our training captions (Appx. D.2).

3.2 Main Results

Tab. 1 summarizes multimodal performance at 30B training tokens, with similar trends observed from 10B tokens onward (Fig. 3). Unified Continuous Diffusion outperforms both baselines on visual generation, average VQA accuracy (particularly on Vision-Centric benchmarks), and long captioning, with substantially less repetition. These advantages persist even when replacing the T5 Encoder with frozen vocabulary embeddings (Tab. 1). However, autoregressive modeling remains superior on language generation, OCR & Chart, and short captioning. We examine these trade-offs in Secs. 4 and 5, and further show that the overall trends hold under approximately matched training FLOPs (Appx. F).

***Table 1. Multimodal evaluation at 30B training tokens.** Continuous diffusion leads on visual generation, VQA average, and long captioning, even without the T5 Encoder, while autoregressive modeling leads on language generation, OCR & Chart, and short captioning. All models use continuous diffusion for vision, with matched training data and backbones (Sec. 3.1). OCR and V-Ctr: OCR & Chart and Vision-Centric. w/o T5 Encoder: frozen T5 Vocab Embedding instead (Sec. 4).*

## Generative Modeling Language Visual Understanding (VQA)

## Visual Generation

Language Vision PPL ↓ Avg. ↑ Gen. ↑ Know. ↑ OCR ↑ V-Ctr ↑ DPG ↑ Diff. loss ↓ FID ↓ CLIPScore ↑

Autoregressive

21.92 23.58 15.92 20.84 65.16 0.7628 49.72 25.31 **14.68** **27.33** Discrete Diff. 30.63 23.67 22.97 13.01 29.34 59.19 0.7947 63.02 23.43 **29.37** Continuous Diff. 23.54 23.08 26.38 14.88 0.7035 **23.76** **27.47** **24.60** **34.05** **74.00** 23.50 23.99 26.42 15.81 29.83 73.17 24.51 27.08 **23.88** **0.6922** *w/o T5 Encoder*

Continuous Diff.

## Generative Modeling Visual Understanding (Short Caption)

## Visual Understanding (Long Caption)

Language Vision CIDEr ↑METEOR ↑CLIPScore ↑rep-4 (%) ↓CIDEr ↑METEOR ↑CAPTURE ↑rep-4 (%) ↓

Autoregressive

2.00 4.03 10.79 50.78 10.16 **82.05** **25.21** **26.30** Discrete Diff. 77.30 21.47 24.20 0.01 3.26 11.16 45.64 61.22 55.09 0.24 Continuous Diff. 60.35 20.81 25.20 6.10 **14.58** **0.00** 46.89 17.17 25.43 0.04 14.06 **6.36** **56.12** **0.11** *w/o T5 Encoder*

Continuous Diff.

4 Does Unified Continuous Diffusion Ease Joint Optimization?

Training a single model with modality-specific objectives can suffer from *modality competition*, where learning signals from different modalities interfere with one another \[14\]. By learning the same type of generation path \[56, 57\] from noise to clean latents across both modalities, Unified Continuous Diffusion may encourage more compatible learning signals on the shared parameters. We investigate whether this unification reduces modality competition and facilitates joint optimization.

We compare how the language **Unified Continuous Diffusion reduces modality competition (Tab.** 2**).** and vision objectives interact on the shared transformer parameters θs at 30B training tokens, using *gradient* *cosine similarity* Sinter = cos(∇θsLlanguage, ∇θsLvision), *gradient conflict* cg = −(Sinter −Sbase) \[34\], where Sbase is a reference similarity, and *inter-task affinity* Aa→b \[24\], which measures how much a gradient step on objective a reduces the loss of objective b (see Appx. D.1 for definitions and the measurement protocol). Unified Continuous Diffusion exhibits the least modality competition across all three metrics (Tab. 2), yielding more aligned gradients and lower gradient conflict than both baselines. Its inter-task affinities are also positive in both directions, i.e., a gradient step on either objective slightly reduces the loss of the other, and are about 6–7 times those of autoregressive modeling. These findings suggest that unifying the generative formulation leads to more compatible learning across modalities.

***Table 2. Gradient-based modality competition analysis.** Unified Continuous Diffusion shows the least modality*

competition across all metrics. Gradient cosine similarity and conflict cg are measured between the text and image objectives. Inter-task affinity Aa→b is the relative loss reduction on objective b after a single SGD update on objective a. See Appx. D.1 for evaluation details.

**Inter-task Affinity** (×10−4) **Generative Modeling** **Gradient Conflict**

Language Vision Cos. Sim. ↑ Grad. Conflict cg ↓ Image →Text ↑ Text →Image ↑

Autoregressive 0.011±0.001 0.838±0.006 0.579±0.231 0.490±0.141 Continuous Diff. Discrete Diff. 0.001±0.001 0.478±0.041 −0.183±0.279 −0.302±0.143 Continuous Diff. **0.074**±0.007 **0.305**±0.020 **3.448**±1.008 **3.483**±0.407

## AR

## DD

## CD

![Figure 4](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-04.png)

***Figure 4. Qualitative text-to-image generation results on DPG-Bench (left) and COCO-Recap (right).** We compare UMMs with continuous diffusion (CD), autoregressive (AR), and discrete diffusion (DD) language modeling, all trained on 30B tokens and sharing the same continuous diffusion formulation for visual generation. All images are sampled from the same initial noise with a 64-step Euler solver on a uniform time grid and CFG scale 3.*

**Unified Continuous Diffusion achieves the strongest visual generation (Figs.** 3 **and** 4**, Tab.** 1**).** Since all three UMMs share the same visual representation, objective, and sampling procedure, differences in visual generation reflect the language modeling trained alongside it. Unified Continuous Diffusion performs substantially better than both baselines, achieving lower visual diffusion loss throughout training and surpassing the 30B-token autoregressive baseline in DPG with only 20B training tokens. The three UMMs are ranked in the same order by visual diffusion loss, DPG, and FID as by gradient similarity and inter-task affinity (Tab. 2). Qualitative comparisons are shown in Fig. 4.

One might posit that the strong **Visual generation gains persist without T5 Encoder (Tab.** 1**).** performance of continuous diffusion is driven by the strong pretrained T5 language encoder, which the autoregressive and discrete diffusion baselines do not have access to. To test this hypothesis, we also train a continuous diffusion model with a simple linear T5 vocab embedding; Tab 1 show that this variant is nearly identical for visual generation and still outperforms baselines on every metric. Thus, the gains cannot be attributed solely to the strong T5 encoding.

Taken together, these results provide consistent evidence that unifying the generative modeling eases joint optimization. We acknowledge that establishing causality requires further controlled comparisons, such as loss-weight ablations, which we leave to future work (Sec. 6).

5 How Does Continuous Diffusion Language Modeling Behave in Multimodal Tasks?

Continuous diffusion language models are actively being studied \[17, 37, 107\], yet how they behave in multimodal settings remains largely unexplored. Since the three UMMs differ only in language modeling, we refer to each by its language modeling method in this section. We first examine how continuous diffusion performs across language and visual understanding tasks (Sec. 5.1), then analyze how iterative refinement and inference-time controls shape its generation behavior (Sec. 5.2), and finally investigate how the choice of language latent space affects its performance (Sec. 5.3).

5.1 Continuous Diffusion Language Modeling across Tasks

Autoregressive modeling **Language: Continuous diffusion benefits from iterative denoising (Fig.** 9**).** achieves better generative perplexity than continuous diffusion (Tab. 1), consistent with text-only findings under matched training compute \[30, 107\]. However, the PPL of continuous diffusion keeps decreasing with more denoising steps: increasing them from 64 to 128 lowers it from 23.54 to 15.7, close to the 14.68 of autoregressive modeling (Fig. 9).

On VQA, Unified **VQA: Continuous diffusion achieves higher average scores (Fig.** 3**, Tab.** 1**).** Continuous Diffusion achieves the highest average score among the three UMMs (24.60 vs. 21.92 for AR; Tab. 1), and it leads at every training budget (Fig. 3). It performs comparably to or better than AR in all categories except OCR & Chart, which we discuss below. The largest difference appears on Vision-Centric benchmarks, which cover spatial relations, counting, and depth (34.05 vs. 20.84 for AR).

AR

AR

32 tokens  A wooden bowl with a black handle is placed on a counter, with a glass of water nearby. The bowl is placed on a counter with a counter top visible

32 tokens  A wooden bench with a wooden seat and a candle on it is situated on a concrete surface. The bench is positioned on a concrete surface, with a stone wall

64 tokens  A wooden bowl with a black handle is placed on a counter, with a glass of water nearby. The bowl is placed on a counter with a counter top visible. The counter top is made of a gray concrete surface. The bowl is placed on a counter with a counter top visible. The counter top is made of a

64 tokens  A wooden bench with a wooden seat and a candle on it is situated on a concrete surface. The bench is positioned on a concrete surface, with a stone wall behind it. The bench is positioned on a concrete surface, with a stone wall behind it. The bench is positioned on a concrete surface, with a stone wall

Conti. Diff.

Conti. Diff.

32 tokens  The image depicts an old wood wooden bowl, filled with a bunch of oranges. The oranges are in a small group on the counter.

32 tokens  The image shows a wooden bench positioned above a brick wall. It is made of bright oak, with a surface covered by several gray stones.

64 tokens  The image features a vintage wooden bowl positioned on the side of the bar, adorned with yellow fruits. The bowl is made of old wood but crossing its edge, capturing a variety of flavored yellow lemons. Its

64 tokens  The image features a high antique oak bench and a candle on a concrete stone wall. The noted rock candle stands against a large brick stone wall that adds a peaceful appeal to the scene. The exterior is made of

AR

32 tokens  A white bicycle is parked on a wooden floor, with a wooden door and a wooden door frame. The bicycle is positioned on a wooden floor, with a wooden

64 tokens  A white bicycle is parked on a wooden floor, with a wooden door and a wooden door frame. The bicycle is positioned on a wooden floor, with a wooden door frame and a wooden door frame. The bicycle is positioned on a wooden floor, with a wooden door frame and a wooden door frame. The bicycle is parked

Conti. Diff.

32 tokens  The image features a white bike surrounded a wooden wall and hung on a wooden barn, representing an exciting view of the girls' culture.

64 tokens  The image shows a white bicycle sitting on a vintage wooden barn. The bike stands against a wooden wall, with a nice wooden background, which suggests with the backdrop of the scene. The bike appears to be

![Figure 5](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-05.png)

***Figure 5.** **Qualitative comparison of length-controlled captioning on DOCCI.** With a longer length, autoregressive modeling (AR) repeats earlier phrases, while continuous diffusion changes its sentence structure to fit without sampling EOS until the target length. Each repeated phrase is highlighted in its own color.*

![Figure 6](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-06.png)

***Figure 6. Long-caption generation across output lengths.** As captions get longer, continuous diffusion keeps DetailCaps at 30B training tokens; rep-4 on a log scale. Dashed lines: AR with EOS stopping, about 116 tokens on average (Appx. E.2).*

**Long Captioning: Continuous diffusion adds details instead of repetition (Figs.** 5 **and** 6**, Tab.** 1**).** Continuous diffusion outperforms both baselines on all long captioning metrics with almost no repetition (Tab. 1). In this comparison, however, AR stops at EOS, whereas the diffusion models are given the target length. We therefore also compare all models at matched caption lengths, where AR generates until the target length without sampling EOS (Fig. 6). As caption length increases, AR exhibits substantially more repetition without corresponding improvements in caption quality. In contrast, continuous diffusion continues to improve in both CAPTURE and METEOR while maintaining negligible repetition. Qualitative examples further illustrate that continuous diffusion adapts the overall sentence structure to accommodate additional details, whereas AR tends to repeat earlier phrases (Fig. 5).

This advantage *cannot be explained by length awareness alone*, as discrete diffusion also receives the target length but exhibits even greater repetition. AR and discrete diffusion generate text token by token, and a generated token is not updated, whereas continuous diffusion jointly denoises all tokens. This suggests that joint denoising facilitates global planning, allowing continuous diffusion to use additional generation length for richer visual descriptions rather than repetition.

Autoregressive **Short Captioning & OCR: Continuous diffusion falls behind (Fig.** 3**, Tab.** 1**).** modeling outperforms continuous diffusion by a large margin on short captioning and OCR & Chart (Tab. 1). A similar gap appears in language generation, in line with prior findings that continuous diffusion language models require more training compute than autoregressive models to reach comparable likelihoods \[30, 107\]. One possible explanation is that autoregressive modeling, trained with teacher forcing, learns language priors more efficiently under the same training budget, and such priors may be especially important for tasks that require precise text outputs. The gap on short captioning, however, narrows as training proceeds, from 39.2 CIDEr points at 10B training tokens to 21.7 at 30B (Fig. 3).

5.2 Inference-Time Refinement and Control

Unlike autoregressive modeling, continuous diffusion iteratively refines the entire target sequence and offers explicit control over the generation process. As in visual diffusion, this iterative process may enable progressive improvements in generation quality and flexible control over the generated content. We examine how this refinement evolves during denoising and how generation behavior varies with the number of denoising steps, target length, and guidance scale.

An umbrella Autoregressive EOS

"What is the woman in the image holding?"

Continuous Diffusion (Ours)

An woman holding an umbrella 6 tokens

The woman in the image is holding a brown umbrella, indicating 24 tokens that she is holding an umbrella in her hand.

"What is the overall setting of the image?"

Football field Autoregressive EOS

Continuous Diffusion (Ours)

Football field 2 tokens

Set on a football field 6 tokens

The image captures a football training scene with a group of 24 tokens players sitting and talking around a football field

***Figure 7. Length-controlled generation in VQA.** Continuous diffusion adapts its answer to a specified length (2,*

6, and 24 tokens), whereas autoregressive modeling generates until EOS without direct control over output length.

***Figure 8. Attention map over denoising steps on VQA.** As denoising progresses, attention from the denoising text token to image tokens, concentrates on regions relevant to answering the question.*

![Figure 9](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-07.png)

***Figure 9. Effect of denoising steps on language and visual understanding.** Language generation and visual understanding as a function of the number of denoising steps. More steps substantially improve generative PPL and captioning, while VQA gains are small and largely saturate within a few steps.*

Since the target length is specified before denoising, continuous **Length-controlled generation (Fig.** 7**).** diffusion can explicitly control the length of its generated text. As illustrated in Fig. 7, the model flexibly adapts its responses to different target lengths, ranging from concise answers to more detailed descriptions. Rather than simply repeating an existing response, the model can reorganize the entire response to accommodate the specified length. Together with our findings on captioning (Sec. 5.1), these results highlight the flexibility of jointly generating all target tokens with explicit length awareness.

Continuous diffusion progressively refines **Progressive refinement through denoising (Figs.** 8 **and** 9**).** not only the target text latents but also their interactions with the visual condition. As illustrated in Fig. 8, attention from the denoising text tokens to image tokens gradually shifts from broadly distributed regions toward those relevant to answering the question. For questions involving spatial relations, the model increasingly attends to the entities whose relationships determine the answer. This iterative refinement is also reflected in generation quality, although its benefits vary across tasks (Fig. 9). Language generation benefits substantially from additional denoising steps, with generative perplexity consistently decreasing as the number of steps increases.

![Figure 10](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-08.png)

***Figure 10. Effect of classifier-free guidance scale on language and visual understanding.** Performance of Unified Continuous Diffusion as a function of the CFG scale on language generation (DCLM, Gen PPL) and visual understanding (VQA accuracy, COCO CIDEr, DetailCaps CAPTURE).*

We further examine how the guidance scale affects generation quality **Classifier-free guidance (Fig. 10).** across tasks (Fig. 10). Both language generation and visual understanding generally benefit from moderate guidance scales (3–5), whereas excessive guidance degrades performance. Although the optimal scale varies across tasks, these results demonstrate the importance of balancing guidance strength and generation quality.

5.3 Ablation on Language Latent Spaces

We compare language latent spaces from existing text encoders for continuous diffusion language modeling. We exclude visual generation to focus on language generation and image-to-text tasks; the effect of the language latent on visual generation is examined in Sec. 4.

All variants are trained for 15B tokens (see Appx. C.5 for the experimental setup). **Experimental Setup.** We compare four representations: T5 Vocab Embedding \[75\], Cola VAE latents \[31\], T5 Encoder features, and a vision-aligned SigLIP2 Latent \[91\]. We find that reconstructing text from SigLIP2’s text encoder features is difficult: given clean latents, the decoder head reaches approximately 90% token-level accuracy, compared to 99% for the other latents. Inspired by RAEv2 \[81\], we define the SigLIP2 Latent as the average of its separately normalized vocabulary embeddings and last-layer hidden states (before the final LayerNorm), which raises this accuracy to 99%. Results are reported in Tab. 3.

***Table 3. Language latent space ablation.** T5 Vocab Embedding performs comparably to T5 Encoder, and vision-aligned SigLIP2 captions well despite weak language generation. We compare T5 Encoder \[75\] (default), T5 Vocab Embedding, SigLIP2 \[91\], and Cola VAE \[31\] latents, each trained for 15B tokens without visual generation (Sec. 5.3; Appx. C.5). SigLIP2 Latent†averages the separately normalized vocabulary embeddings and last-layer hidden states of the SigLIP2 text encoder.*

## Language Visual Understanding (VQA)

## Language Latent

PPL ↓ Avg. ↑ Gen. ↑ Know. ↑ OCR ↑ V-Ctr ↑

T5 Encoder 13.43 31.12 **21.63** **23.72** **23.58** **26.75** T5 Vocab Embedding 25.51 22.98 23.47 26.01 28.18 **14.26** SigLIP2 Latent† 55.73 20.45 19.65 25.84 4.27 **32.03** Cola VAE 49.83 16.71 19.89 23.88 3.79 19.27

**Visual Understanding (Short Caption)** **Visual Understanding (Long Caption)** **Language Latent**

CIDEr ↑ METEOR ↑ CLIPScore ↑ rep-4 (%) ↓ CIDEr ↑ METEOR ↑CAPTURE ↑ rep-4 (%) ↓

T5 Encoder 44.32 16.85 24.14 0.01 5.50 14.09 53.16 0.37 T5 Vocab Embedding 49.07 0.01 13.67 0.46 **17.99** **25.12** **5.74** **55.06** SigLIP2 Latent† 17.88 23.07 5.69 54.69 **50.80** **0.00** **14.24** **0.18** Cola VAE 4.46 6.20 14.59 1.27 10.09 40.31 0.24 **0.00**

As in the UMM comparison **T5 Vocab Embedding remains competitive with T5 Encoder (Tab.** 3**).** (Tab. 1), the two T5-based latents perform similarly on average (Tab. 3). T5 Encoder is better on PPL and VQA average, while T5 Vocab Embedding scores higher on most captioning metrics.

**Vision-aligned SigLIP2 Latent is robust on captioning even with a weak language prior (Tab.** 3**).** SigLIP2 achieves the highest short-caption CIDEr and Vision-Centric VQA scores, while remaining competitive on long captioning. However, it exhibits the highest generative PPL and substantially lower OCR & Chart accuracy than the T5-based latents. These results suggest that vision-aligned language latents can benefit perception-oriented tasks at the expense of language generation quality.

OCR & Chart accuracy follows PPL both **OCR follows language generation quality (Tabs.** 3 **and** 1**).** across language latents and across language modeling methods. Cola VAE and SigLIP2, the two latents with the highest PPL, score below 5, whereas the T5-based latents score above 13 (Tab. 3); likewise, autoregressive modeling has the lowest PPL and by far the highest score (27.33 vs. at most 15.81; Tab. 1). Since OCR & Chart requires precise text outputs, we hypothesize that it is particularly sensitive to language capability.

6 Limitations

All experiments use a single model scale (a 1.3B-parameter backbone **Limited training and data scale.** trained on 30B tokens) and a fixed data mixture. Whether the observed trends hold for larger models, longer training, or different data compositions remains an open question for future work.

To keep the comparison controlled, we fix several design choices. Each language **Limited ablation scope.** modeling paradigm is represented by one method: next-token prediction for autoregressive modeling, masked diffusion \[77\] for discrete diffusion, and ELF \[37\] for continuous diffusion. Other methods within each paradigm, such as block diffusion \[1\] or other continuous diffusion language models \[18, 51\], may lead to different trade-offs. In addition, all models share equal loss weights (λv = λl = 1), but since the language objectives differ in form and scale across paradigms, the same weights may balance the two modalities differently in each UMM. Per-paradigm weight tuning would help isolate the contribution of reduced modality competition to the visual generation gains (Sec. 4). Finally, all models use a fully dense backbone without modality-specific or expert parameters, such as MoT \[54\] or MoE. We leave broader ablations over these choices to future work.

Since we train without EOS or padding tokens, our **Dependence on a given output token length.** model does not decide on its own when to stop: the output length must be given before denoising. This enables length-aware generation (Fig. 7), but it also makes performance depend on how well the length is chosen. Given a suitable length, the model makes better use of additional denoising steps: when each VQA answer is set to its ground-truth length (Appx. E.3), the average VQA score rises from about 24.4 to 26.1 as the number of steps grows from 1 to 64 (Fig. 12). Since ground-truth lengths are not available at test time, the model needs a way to choose the length itself, such as predicting it from the input or learning to fill unused positions with EOS tokens \[31, 69\]. We leave this to future work.

7 Conclusion

In this work, we studied Unified Continuous Diffusion, which models both language and vision through continuous diffusion. Through controlled pretraining comparisons with autoregressive and discrete diffusion language modeling, we found that unifying the generative formulation improves gradient alignment across modalities, facilitates joint optimization, and yields better visual generation. We further identified taskdependent trade-offs in continuous diffusion language modeling, which excels in vision-centric understanding and long captioning but remains less effective in language generation, short captioning, and OCR under the same training budget. In particular, jointly denoising the entire text sequence enables explicit length control and allows the model to incorporate richer visual details as the target length increases, with minimal repetition. These findings highlight that the choice of language modeling paradigm has implications beyond language generation, shaping both multimodal optimization and visual capabilities.

References

\[1\] Marianne Arriola, Aaron Gokaslan, Justin Chiu, Zhihan Yang, Zhixuan Qi, Jiaqi Han, Subham Sahoo, and Volodymyr Kuleshov. Block diffusion: Interpolating between autoregressive and diffusion language models. In *International Conference on Learning Representations*, volume 2025, pages 50726–50753, 2025.

\[2\] Jacob Austin, Daniel D Johnson, Jonathan Ho, Daniel Tarlow, and Rianne Van Den Berg. Structured denoising diffusion models in discrete state-spaces. *Advances in neural information processing systems*, 34:17981–17993, 2021.

\[3\] Satanjeev Banerjee and Alon Lavie. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Jade Goldstein, Alon Lavie, Chin-Yew Lin, and Clare Voss, editors, *IEEvaluation@ACL*, pages 65–72, Ann Arbor, Michigan, June 2005. Association for Computational Linguistics. URL https://aclanthology.org/W05-0909/.

\[4\] Fan Bao, Shen Nie, Kaiwen Xue, Chongxuan Li, Shi Pu, Yaole Wang, Gang Yue, Yue Cao, Hang Su, and Jun Zhu. One transformer fits all distributions in multi-modal diffusion at scale. In *International Conference on* *Machine Learning*, pages 1692–1717. PMLR, 2023.

\[5\] Tiwei Bie, Maosong Cao, Kun Chen, Lun Du, Mingliang Gong, Zhuochen Gong, Yanmei Gu, Jiaqi Hu, Zenan Huang, Zhenzhong Lan, et al. Llada2. 0: Scaling up diffusion language models to 100b. *arXiv preprint* *arXiv:2512.15745*, 2025.

\[6\] Mustapha Bounoua, Giulio Franzese, and Pietro Michiardi. Multi-modal latent diffusion. *Entropy*, 26(4):320, 2024.

\[7\] Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. Language models are few-shot learners. *Advances in neural information processing systems*, 33:1877–1901, 2020.

\[8\] Andrew Campbell, Joe Benton, Valentin De Bortoli, Thomas Rainforth, George Deligiannidis, and Arnaud Doucet. A continuous time framework for discrete denoising models. *Advances in Neural Information Processing* *Systems*, 35:28266–28279, 2022.

\[9\] Soravit Changpinyo, Piyush Sharma, Nan Ding, and Radu Soricut. Conceptual 12m: Pushing web-scale imagetext pre-training to recognize long-tail visual concepts. In *2021 IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 3557–3567. IEEE, 2021.

\[10\] Arnav Chavan, Chanhyuk Lee, Udbhav Bamba, Jaehoon Yoo, Seunghoon Hong, Aditi Raghunathan, and Jinwoo Kim. Large flow language models. *arXiv preprint arXiv:2610.28559*, 2026.

\[11\] Jiuhai Chen, Zhiyang Xu, Xichen Pan, Yushi Hu, Can Qin, Tom Goldstein, Lifu Huang, Tianyi Zhou, Saining Xie, Silvio Savarese, et al. Blip3-o: A family of fully open unified multimodal models-architecture, training and dataset. *arXiv preprint arXiv:2505.09568*, 2025.

\[12\] Ting Chen, Ruixiang Zhang, and Geoffrey Hinton. Analog bits: Generating discrete data using diffusion models with self-conditioning. *arXiv preprint arXiv:2208.04202*, 2022.

\[13\] Yufeng Cui, Honghao Chen, Haoge Deng, Xu Huang, Xinghang Li, Jirong Liu, Yang Liu, Zhuoyan Luo, Jinsheng Wang, Wenxuan Wang, et al. Emu3. 5: Native multimodal models are world learners. *arXiv preprint* *arXiv:2510.26583*, 2025.

\[14\] Chaorui Deng, Deyao Zhu, Kunchang Li, Chenhui Gou, Feng Li, Zeyu Wang, Shu Zhong, Weihao Yu, Xiaonan 2025.

Nie, Ziang Song, et al. Emerging properties in unified multimodal pretraining. *arXiv preprint arXiv:2505.14683*,

\[15\] Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li, and Li Fei-Fei. Imagenet: A large-scale hierarchical

\[16\] Karan Desai, Gaurav Kaul, Zubin Aysola, and Justin Johnson. Redcaps: Web-curated image-text data created by the people, for the people. *arXiv preprint arXiv:2111.11431*, 2021.

URL https://sander.ai/2026/08/24/ \[17\] Sander Dieleman. Continuous diffusion language models, 2026. continuous-dlms.html.

\[18\] Sander Dieleman, Laurent Sartran, Arman Roshannai, Nikolay Savinov, Yaroslav Ganin, Pierre H Richemond, Arnaud Doucet, Robin Strudel, Chris Dyer, Conor Durkan, et al. Continuous diffusion for categorical data. *arXiv preprint arXiv:2211.15089*, 2022.

\[19\] Hongyuan Dong, Jiawen Li, Bohong Wu, Jiacong Wang, Yuan Zhang, and Haoyuan Guo. Benchmarking and improving detail image caption. arXiv preprint arXiv:2405.19092, 2024. URL https://arxiv.org/abs/2405. 19092.

\[20\] Haodong Duan, Junming Yang, Yuxuan Qiao, Xinyu Fang, Lin Chen, Yuan Liu, Xiaoyi Dong, Yuhang Zang, Pan Zhang, Jiaqi Wang, et al. Vlmevalkit: An open-source toolkit for evaluating large multi-modality models. In *Proceedings of the 32nd ACM international conference on multimedia*, pages 11198–11201, 2024.

\[21\] Patrick Esser, Sumith Kulal, Andreas Blattmann, Rahim Entezari, Jonas Müller, Harry Saini, Yam Levi, Dominik Lorenz, Axel Sauer, Frederic Boesel, et al. Scaling rectified flow transformers for high-resolution image synthesis. In *Forty-first international conference on machine learning*, 2024.

\[22\] Rongyao Fang, Aldrich Yu, Chengqi Duan, Linjiang Huang, Shuai Bai, Yuxuan Cai, Kun Wang, Si Liu, Xihui Liu, and Hongsheng Li. Flux-reason-6m & prism-bench: A million-scale text-to-image reasoning dataset and comprehensive benchmark. In *International Conference on Learning Representations*, volume 2026, pages 63157–63186, 2026.

\[23\] Matteo Farina, Vishaal Udandarao, Thao Nguyen, Selim Kuzucu, Maximilian Böther, Andreas Hochlehnert, Adhiraj Ghosh, Marianna Nezhurina, Karsten Roth, Joschka Struber, et al. Datacomp-vlm: Improved open datasets for vision-language models. *arXiv preprint arXiv:2606.28551*, 2026.

\[24\] Chris Fifty, Ehsan Amid, Zhe Zhao, Tianhe Yu, Rohan Anil, and Chelsea Finn. Efficiently identifying task groupings for multi-task learning. In *Advances in Neural Information Processing Systems* *(NeurIPS)*, pages 27503–27516, 2021. URL https://proceedings.neurips.cc/paper\_files/paper/2021/hash/ e77910ebb93b511588557806310f78f1-Abstract.html.

\[25\] Chaoyou Fu, Peixian Chen, Yunhang Shen, Yulei Qin, Mengdan Zhang, Xu Lin, Jinrui Yang, Xiawu Zheng, Ke Li, Xing Sun, et al. Mme: A comprehensive evaluation benchmark for multimodal large language models. *Advances in Neural Information Processing Systems*, 38, 2026.

\[26\] Fengyi Fu, Mengqi Huang, Shaojin Wu, Yunsheng Jiang, Yufei Huo, Hao Li, Yinghang Song, Fei Ding, Jianzhu Guo, Qian He, et al. Lance: Unified multimodal modeling by multi-task synergy. *arXiv preprint arXiv:2605.18678*, 2026.

\[27\] Yuying Ge, Sijie Zhao, Jinguo Zhu, Yixiao Ge, Kun Yi, Lin Song, Chen Li, Xiaohan Ding, and Ying Shan. Seed-x: Multimodal models with unified multi-granularity comprehension and generation. *arXiv preprint* *arXiv:2404.14396*, 2024.

https://huggingface.co/datasets/animetimm/ \[28\] Naomi Rue Golding. Pexels tagger v0 webdataset (full). pexels-tagger-v0-w640-ws-full, 2024.

\[29\] Shansan Gong, Mukai Li, Jiangtao Feng, Zhiyong Wu, and LingPeng Kong. Diffuseq: Sequence to sequence text generation with diffusion models. *arXiv preprint arXiv:2210.08933*, 2022.

\[31\] Hongcan Guo, Qinyu Zhao, Yian Zhao, Shen Nie, Rui Zhu, Qiushan Guo, Feng Wang, Tao Yang, Hengshuang Zhao, Guoqiang Wei, et al. Continuous latent diffusion language model. *arXiv preprint arXiv:2605.06548*, 2026.

\[32\] Junlin Han, Shengbang Tong, David Fan, Minghao Chen, Philip Torr, Filippos Kokkinos, and Mike Lewis. Towards physics of multimodal pretraining: Knowledge flow, modality synergy, early unification, and recipes. *arXiv preprint arXiv:2608.05000*, 2026.

\[33\] Xiaochuang Han, Sachin Kumar, and Yulia Tsvetkov. Ssd-lm: Semi-autoregressive simplex-based diffusion language model for text generation and modular control. In *Proceedings of the 61st Annual Meeting of the* *Association for Computational Linguistics (Volume 1: Long Papers)*, pages 11575–11596, 2023.

\[34\] Jitai Hao, Hao Liu, Xinyan Xiao, Qiang Huang, and Jun Yu. Uni-x: Mitigating modality conflict with a two-end-separated architecture for unified multimodal models. In *International Conference on Learning Representations*

*(ICLR)*, pages 123737–123758, 2026. URL https://proceedings.iclr.cc/paper\_files/paper/2026/file/ c8c7ae251c1d2241d0f1186ea90bf7c9-Paper-Conference.pdf.

\[35\] Jack Hessel, Ari Holtzman, Maxwell Forbes, Ronan Le Bras, and Yejin Choi. Clipscore: A reference-free evaluation metric for image captioning. In *Proceedings of the 2021 conference on empirical methods in natural* *language processing*, pages 7514–7528, 2021.

\[36\] Martin Heusel, Hubert Ramsauer, Thomas Unterthiner, Bernhard Nessler, and Sepp Hochreiter. Gans trained by a two time-scale update rule converge to a local nash equilibrium. *Advances in neural information processing* *systems*, 30, 2017.

\[37\] Keya Hu, Linlu Qiu, Yiyang Lu, Hanhong Zhao, Tianhong Li, Yoon Kim, Jacob Andreas, and Kaiming He. Elf: Embedded language flows. *arXiv preprint arXiv:2605.10938*, 2026.

\[38\] Minghui Hu, Chuanxia Zheng, Heliang Zheng, Tat-Jen Cham, Chaoyue Wang, Zuopeng Yang, Dacheng Tao, and Ponnuthurai N Suganthan. Unified discrete diffusion for simultaneous vision-language generation. *arXiv preprint* *arXiv:2211.14842*, 2022.

\[39\] Xiwei Hu, Rui Wang, Yixiao Fang, Bin Fu, Pei Cheng, and Gang Yu. Ella: Equip diffusion models with llm for enhanced semantic alignment. *arXiv preprint arXiv:2403.05135*, 2024.

\[40\] Drew A Hudson and Christopher D Manning. Gqa: A new dataset for real-world visual reasoning and compositional question answering. In *2019 IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 6693–6702. IEEE, 2019.

\[41\] Jiaxiu Jiang, Jingjing Ren, Wenbo Li, Bo Wang, Haoze Sun, Yijun Yang, Jianhui Liu, Yanbing Zhang, Shenghe Zheng, Yuan Zhang, et al. Textldm: Language modeling with continuous latent diffusion. *arXiv preprint* *arXiv:2605.07748*, 2026.

\[43\] Aniruddha Kembhavi, Mike Salvato, Eric Kolve, Minjoon Seo, Hannaneh Hajishirzi, and Ali Farhadi. A diagram is worth a dozen images. In *European conference on computer vision*, pages 235–251. Springer, 2016.

\[44\] Weijie Kong, Qi Tian, Zijian Zhang, Rox Min, Zuozhuo Dai, Jin Zhou, Jiangfeng Xiong, Xin Li, Bo Wu, Jianwei Zhang, Kathrina Wu, Qin Lin, Junkun Yuan, Yanxin Long, Aladdin Wang, Andong Wang, Changlin Li, Duojun Huang, Fang Yang, Hao Tan, Hongmei Wang, Jacob Song, Jiawang Bai, Jianbing Wu, Jinbao Xue, Joey Wang, Kai Wang, Mengyang Liu, Pengyu Li, Shuai Li, Weiyan Wang, Wenqing Yu, Xinchi Deng, Yang Li, Yi Chen, Yutao Cui, Yuanbo Peng, Zhentao Yu, Zhiyu He, Zhiyong Xu, Zixiang Zhou, Zunnan Xu, Yangyu Tao, Qinglin Lu, Songtao Liu, Dax Zhou, Hongfa Wang, Yong Yang, Di Wang, Yuhong Liu, Jie Jiang, and Caesar Zhong. HunyuanVideo: A systematic framework for large video generative models. arXiv preprint arXiv:2412.03603, 2024. URL https://arxiv.org/abs/2412.03603.

\[45\] Black Forest Labs, Stephen Batifol, Andreas Blattmann, Frederic Boesel, Saksham Consul, Cyril Diagne, Tim generation and editing in latent space. *arXiv preprint arXiv:2506.15742*, 2025.

Dockhorn, Jack English, Zion English, Patrick Esser, et al. Flux. 1 kontext: Flow matching for in-context image

\[46\] Bohao Li, Rui Wang, Guangzhi Wang, Yuying Ge, Yixiao Ge, and Ying Shan. Seed-bench: Benchmarking multimodal llms with generative comprehension. *arXiv preprint arXiv:2307.16125*, 2023.

\[47\] Jeffrey Li, Alex Fang, Georgios Smyrnis, Maor Ivgi, Matt Jordan, Samir Gadre, Hritik Bansal, Etash Guha, Sedrick Keh, Kushal Arora, et al. Datacomp-lm: In search of the next generation of training sets for language models. *Advances in Neural Information Processing Systems*, 37:14200–14282, 2024.

\[48\] Lijiang Li, Zuwei Long, Yunhang Shen, Heting Gao, Haoyu Cao, Xing Sun, Caifeng Shan, Ran He, and Chaoyou Fu. Omni-diffusion: Unified multimodal understanding and generation with masked discrete diffusion. *arXiv* *preprint arXiv:2603.06577*, 2026.

\[49\] Shufan Li, Konstantinos Kallidromitis, Akash Gokul, Zichun Liao, Yusuke Kato, Kazuki Kozuka, and Aditya Grover. Omniflow: Any-to-any generation with multi-modal rectified flows. In *2025 IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 13178–13188. IEEE, 2025.

\[50\] Tianhong Li and Kaiming He. Back to basics: Let denoising generative models denoise. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 36115–36125, 2026.

\[51\] Xiang Li, John Thickstun, Ishaan Gulrajani, Percy S Liang, and Tatsunori B Hashimoto. Diffusion-lm improves controllable text generation. *Advances in neural information processing systems*, 35:4328–4343, 2022.

\[52\] Xianhang Li, Haoqin Tu, Mude Hui, Zeyu Wang, Bingchen Zhao, Junfei Xiao, Sucheng Ren, Jieru Mei, Qing Liu, Huangjie Zheng, Yuyin Zhou, and Cihang Xie. What if we recaption billions of web images with LLaMA-3? arXiv preprint arXiv:2406.08478, 2024. URL https://arxiv.org/abs/2406.08478.

\[53\] Zijie Li, Henry Li, Yichun Shi, Amir Barati Farimani, Yuval Kluger, Linjie Yang, and Peng Wang. Dual diffusion for unified image generation and understanding. In *2025 IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 2779–2790. IEEE, 2025.

\[54\] Weixin Liang, Lili Yu, Liang Luo, Srinivasan Iyer, Ning Dong, Chunting Zhou, Gargi Ghosh, Mike Lewis, Wen-tau Yih, Luke Zettlemoyer, et al. Mixture-of-transformers: A sparse and scalable architecture for multi-modal foundation models. *arXiv preprint arXiv:2411.04996*, 2024.

\[55\] Tsung-Yi Lin, Michael Maire, Serge Belongie, James Hays, Pietro Perona, Deva Ramanan, Piotr Dollár, and C Lawrence Zitnick. Microsoft coco: Common objects in context. In *European conference on computer vision*, pages 740–755. Springer, 2014.

\[56\] Yaron Lipman, Ricky TQ Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. *arXiv preprint arXiv:2210.02747*, 2022.

\[57\] Yaron Lipman, Marton Havasi, Peter Holderrieth, Neta Shaul, Matt Le, Brian Karrer, Ricky TQ Chen, David Lopez-Paz, Heli Ben-Hamu, and Itai Gat. Flow matching guide and code. *arXiv preprint arXiv:2412.06264*, 2024.

\[58\] Xingchao Liu, Chengyue Gong, and Qiang Liu. Flow straight and fast: Learning to generate and transfer data with rectified flow. *arXiv preprint arXiv:2209.03003*, 2022.

\[59\] Yuan Liu, Haodong Duan, Yuanhan Zhang, Bo Li, Songyang Zhang, Wangbo Zhao, Yike Yuan, Jiaqi Wang, Conghui He, Ziwei Liu, et al. Mmbench: Is your multi-modal model an all-around player? In *European conference* *on computer vision*, pages 216–233. Springer, 2024.

\[60\] Yuliang Liu, Zhang Li, Mingxin Huang, Biao Yang, Wenwen Yu, Chunyuan Li, Xu-Cheng Yin, Cheng-Lin Liu, Lianwen Jin, and Xiang Bai. Ocrbench: on the hidden mystery of ocr in large multimodal models. *Science China* *Information Sciences*, 67(12):220102, 2024.

\[61\] Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. *arXiv preprint arXiv:1711.05101*, 2017.

\[62\] Justin Lovelace, Varsha Kishore, Chao Wan, Eliot Shekhtman, and Kilian Q Weinberger. Latent diffusion for language generation. *Advances in Neural Information Processing Systems*, 36:56998–57025, 2023.

\[64\] Pan Lu, Hritik Bansal, Tony Xia, Jiacheng Liu, Chunyuan Li, Hannaneh Hajishirzi, Hao Cheng, Kai-Wei Chang, contexts. In *International Conference on Learning Representations*, volume 2024, pages 23439–23554, 2024.

Michel Galley, and Jianfeng Gao. Mathvista: Evaluating mathematical reasoning of foundation models in visual

\[65\] Yiyang Ma, Xingchao Liu, Xiaokang Chen, Wen Liu, Chengyue Wu, Zhiyu Wu, Zizheng Pan, Zhenda Xie, Haowei Zhang, Xingkai Yu, et al. Janusflow: Harmonizing autoregression and rectified flow for unified multimodal understanding and generation. In *2025 IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 7739–7751. IEEE, 2025.

\[66\] Rabeeh Karimi Mahabadi, Hamish Ivison, Jaesung Tae, James Henderson, Iz Beltagy, Matthew E Peters, and *European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers)*, pages 2347–2361, 2024.

Arman Cohan. Tess: Text-to-text self-conditioned simplex diffusion. In *Proceedings of the 18th Conference of the*

\[67\] Ahmed Masry, Jia Qing Tan, Shafiq Joty, Enamul Hoque, et al. Chartqa: A benchmark for question answering *2022*, pages 2263–2279, 2022.

\[68\] Minesh Mathew, Dimosthenis Karatzas, and CV Jawahar. Docvqa: A dataset for vqa on document images. In *2021 IEEE Winter Conference on Applications of Computer Vision (WACV)*, pages 2199–2208. IEEE, 2021.

\[69\] Shen Nie, Fengqi Zhu, Zebin You, Xiaolu Zhang, Jingyang Ou, Jun Hu, Jun Zhou, Yankai Lin, Ji-Rong Wen, and Chongxuan Li. Large language diffusion models. *Advances in Neural Information Processing Systems*, 38: 50608–50646, 2026.

\[71\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *2023 IEEE/CVF International* *Conference on Computer Vision (ICCV)*, pages 4172–4182. IEEE, 2023.

\[72\] Photoroom. Midjourney-v6 dataset. https://huggingface.co/datasets/Photoroom/midjourney-v6-recap, 2024.

\[73\] A Yang Qwen, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengpeng Li, Dayiheng Liu, Fei Huang, Haoran Wei, et al. Qwen2. 5 technical report. *arXiv preprint arXiv:2412.15115*, pages 2412–15115, 2025.

\[74\] Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. Language models are unsupervised multitask learners. *OpenAI blog*, 1(8):9, 2019.

\[75\] Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. *Journal of* *machine learning research*, 21(140):1–67, 2020.

\[76\] Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. High-resolution image synthesis with latent diffusion models. In *2022 IEEE/CVF conference on computer vision and pattern recognition* *(CVPR)*, pages 10674–10685. ieee, 2022.

\[77\] Subham S Sahoo, Marianne Arriola, Yair Schiff, Aaron Gokaslan, Edgar Marroquin, Justin T Chiu, Alexander Rush, and Volodymyr Kuleshov. Simple and effective masked diffusion language models. *Advances in Neural* *Information Processing Systems*, 37:130136–130184, 2024.

\[78\] Jiaxin Shi, Kehang Han, Zhe Wang, Arnaud Doucet, and Michalis Titsias. Simplified and generalized masked diffusion for discrete data. *Advances in neural information processing systems*, 37:103131–103167, 2024.

\[79\] Qingyu Shi, Jinbin Bai, Zhuoran Zhao, Wenhao Chai, Kaidong Yu, Jianzong Wu, Yunhai Tong, Xiangtai Li, Xuelong Li, and Shuicheng Yan. Muddit: Liberating generation beyond text-to-image with a unified discrete diffusion model. *arXiv preprint arXiv:2505.23606*, 2025.

\[80\] Amanpreet Singh, Vivek Natarajan, Meet Shah, Yu Jiang, Xinlei Chen, Dhruv Batra, Devi Parikh, and Marcus *Recognition (CVPR)*, pages 8309–8318. IEEE, 2019.

Rohrbach. Towards vqa models that can read. In *2019 IEEE/CVF Conference on Computer Vision and Pattern*

\[81\] Jaskirat Singh, Boyang Zheng, Zongze Wu, Richard Zhang, Eli Shechtman, and Saining Xie. Improved baselines with representation autoencoders. *arXiv preprint arXiv:2605.18324*, 2026.

\[82\] Robin Strudel, Corentin Tallec, Florent Altché, Yilun Du, Yaroslav Ganin, Arthur Mensch, Will Grathwohl, Nikolay Savinov, Sander Dieleman, Laurent Sifre, and Rémi Leblond. Self-conditioned embedding diffusion for text generation, 2022. URL https://arxiv.org/abs/2211.04236.

\[83\] Chameleon Team. Chameleon: Mixed-modal early-fusion foundation models. *arXiv preprint arXiv:2405.09818*, 2024.

\[84\] DiffusionGemma Team, Adrien Ali Taïga, James Assiene, Daniele Calandriello, Rahma Chaabouni, João Gante, Tamara von Glehn, Nate Keating, Chris Knutsen, Martin Kukla, et al. Diffusiongemma technical report. *arXiv* *preprint arXiv:2608.00146*, 2026.

\[85\] Bart Thomee, David A Shamma, Gerald Friedland, Benjamin Elizalde, Karl Ni, Douglas Poland, Damian Borth,

\[86\] Shengbang Tong, Ellis Brown, Penghao Wu, Sanghyun Woo, Manoj Middepogu, Sai C Akula, Jihan Yang, Shusheng Yang, Adithya Iyer, Xichen Pan, et al. Cambrian-1: A fully open, vision-centric exploration of multimodal llms. *Advances in Neural Information Processing Systems*, 37:87310–87356, 2024.

\[87\] Shengbang Tong, Zhuang Liu, Yuexiang Zhai, Yi Ma, Yann LeCun, and Saining Xie. Eyes wide shut? exploring the visual shortcomings of multimodal llms. In *2024 IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 9568–9578. IEEE, 2024.

\[88\] Shengbang Tong, David Fan, John Nguyen, Ellis Brown, Gaoyue Zhou, Shengyi Qian, Boyang Zheng, Théophane Vallaeys, Junlin Han, Rob Fergus, et al. Beyond language modeling: An exploration of multimodal pretraining. *arXiv preprint arXiv:2603.03276*, 2026.

\[89\] Shengbang Tong, Boyang Zheng, Ziteng Wang, Bingda Tang, Nanye Ma, Ellis Brown, Jihan Yang, Rob Fergus, Yann LeCun, and Saining Xie. Scaling text-to-image diffusion transformers with representation autoencoders. *arXiv preprint arXiv:2601.16208*, 2026.

\[90\] Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. LLaMA: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971, 2023. URL https://arxiv.org/abs/2302.13971.

\[91\] Michael Tschannen, Alexey Gritsenko, Xiao Wang, Muhammad Ferjad Naeem, Ibrahim Alabdulmohsin, Nikhil Parthasarathy, Talfan Evans, Lucas Beyer, Ye Xia, Basil Mustafa, et al. Siglip 2: Multilingual vision-language encoders with improved semantic understanding, localization, and dense features. *arXiv preprint arXiv:2502.14786*, 2025.

\[92\] Ramakrishna Vedantam, C Lawrence Zitnick, and Devi Parikh. Cider: Consensus-based image description evaluation. In *Proceedings of the IEEE conference on computer vision and pattern recognition*, pages 4566–4575, 2015.

\[93\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang, Zhen Han, Zhi-Fan Wu, and Ziyu Liu. Wan: Open and advanced large-scale video generative models. arXiv preprint arXiv:2503.20314, 2025. URL https://arxiv.org/abs/2503.20314.

\[94\] Alex Jinpeng Wang, Dongxing Mao, Jiawei Zhang, Weiming Han, Zhuobai Dong, Linjie Li, Yiqi Lin, Zhengyuan Yang, Libo Qin, Fuwei Zhang, et al. Textatlas5m: A large-scale dataset for dense text image generation. *arXiv* *preprint arXiv:2502.07870*, 2025.

\[95\] Xinlong Wang, Xiaosong Zhang, Zhengxiong Luo, Quan Sun, Yufeng Cui, Jinsheng Wang, Fan Zhang, Yueze 2024.

Wang, Zhen Li, Qiying Yu, et al. Emu3: Next-token prediction is all you need. *arXiv preprint arXiv:2409.18869*,

\[96\] Yuhan Wang, Siwei Yang, Bingchen Zhao, Letian Zhang, Qing Liu, Yuyin Zhou, and Cihang Xie. Gpt-image-edit-1.5 m: A million-scale, gpt-generated image dataset. *arXiv preprint arXiv:2507.21033*, 2025.

\[97\] Chris Wendler. Renderedtext dataset. https://huggingface.co/datasets/wendlerc/RenderedText, 2024.

\[98\] Chengyue Wu, Xiaokang Chen, Zhiyu Wu, Yiyang Ma, Xingchao Liu, Zizheng Pan, Wen Liu, Zhenda Xie, Xingkai Yu, Chong Ruan, et al. Janus: Decoupling visual encoding for unified multimodal understanding and generation. In *2025 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 12966–12977. IEEE, 2025.

\[99\] Chenyuan Wu, Pengfei Zheng, Ruiran Yan, Shitao Xiao, Xin Luo, Yueze Wang, Wanli Li, Xiyan Jiang, Yexin Liu, Junjie Zhou, et al. Omnigen2: Exploration to advanced multimodal generation. *arXiv e-prints*, pages arXiv–2506, 2025.

\[100\] Jinheng Xie, Weijia Mao, Zechen Bai, David Junhao Zhang, Weihao Wang, Kevin Qinghong Lin, Yuchao Gu, Zhijie Chen, Zhenheng Yang, and Mike Zheng Shou. Show-o: One single transformer to unify multimodal understanding and generation. In *International Conference on Learning Representations*, volume 2025, pages 28240–28264, 2025.

\[101\] Jinheng Xie, Zhenheng Yang, and Mike Zheng Shou. Show-o2: Improved native unified multimodal models. *Advances in Neural Information Processing Systems*, 38:47490–47518, 2026.

\[102\] Yi Xin, Qi Qin, Siqi Luo, Kaiwen Zhu, Juncheng Yan, Yan Tai, Jiayi Lei, Yuewen Cao, Keqi Wang, Yibin Wang, et al. Lumina-dimoo: An omni diffusion large language model for multi-modal generation and understanding. *arXiv preprint arXiv:2510.06308*, 2025.

\[103\] Xingqian Xu, Zhangyang Wang, Gong Zhang, Kai Wang, and Humphrey Shi. Versatile diffusion: Text, images and variations all in one diffusion model. In *Proceedings of the IEEE/CVF international conference on computer* *vision*, pages 7754–7765, 2023.

\[104\] An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, et al. Qwen3 technical report. *arXiv preprint arXiv:2505.09388*, 2025.

\[105\] Ling Yang, Ye Tian, Bowen Li, Xinchen Zhang, Ke Shen, Yunhai Tong, and Mengdi Wang. Mmada: Multimodal large diffusion language models. *Advances in Neural Information Processing Systems*, 38:138867–138907, 2026.

\[106\] Zhihan Yang, Wei Guo, Jean-Marie Lemercier, Simon Welker, Yonggan Fu, Mohammad Mahdi Kamani, Sajad Norouzi, Julius Berner, Tomas Geffner, Karsten Kreis, et al. Large language continuous diffusion models. *arXiv* *preprint arXiv:2610.02665*, 2026.

\[107\] Zhihan Yang, Wei Guo, Shuibai Zhang, Subham Sekhar Sahoo, Yongxin Chen, Arash Vahdat, Morteza Mardani, and John Thickstun. Continuous diffusion scales competitively with discrete diffusion for language. *arXiv* *preprint arXiv:2605.18530*, 2026.

\[108\] Jiacheng Ye, Zhihui Xie, Lin Zheng, Jiahui Gao, Zirui Wu, Xin Jiang, Zhenguo Li, and Lingpeng Kong. Dream 7B: Diffusion large language models. arXiv preprint arXiv:2508.15487, 2025. URL https://arxiv.org/abs/ 2508.15487.

\[109\] Xiang Yue, Yuansheng Ni, Kai Zhang, Tianyu Zheng, Ruoqi Liu, Ge Zhang, Samuel Stevens, Dongfu Jiang, Weiming Ren, Yuxuan Sun, et al. Mmmu: A massive multi-discipline multimodal understanding and reasoning benchmark for expert agi. In *Proceedings of the IEEE/CVF conference on computer vision and pattern recognition*, pages 9556–9567, 2024.

\[110\] Boya Zeng, Tianze Luo, Shu Pu, Jucheng Shen, Taiming Lu, Gabriel Sarch, and Zhuang Liu. i1: A simple and fully open recipe for strong text-to-image models. *arXiv preprint arXiv:2606.11289*, 2026.

\[112\] Boyang Zheng, Nanye Ma, Shengbang Tong, and Saining Xie. Diffusion transformers with representation autoencoders. In *International Conference on Learning Representations*, volume 2026, pages 35791–35820, 2026.

\[113\] Bolei Zhou, Agata Lapedriza, Aditya Khosla, Aude Oliva, and Antonio Torralba. Places: A 10 million image database for scene recognition. 2017.

\[114\] Chunting Zhou, Lili Yu, Arun Babu, Kushal Tirumala, Michihiro Yasunaga, Leonid Shamis, Jacob Kahn, Xuezhe Ma, Luke Zettlemoyer, and Omer Levy. Transfusion: Predict the next token and diffuse images with one multi-modal model. In *International Conference on Learning Representations*, volume 2025, pages 6446–6469, 2025.

Appendix

A Related Work

Early unified models, including Chameleon \[83\], **Unified models with autoregressive language generation.** Emu3 \[95\], and Janus \[98\], autoregressively generate text and discrete image tokens. Subsequent approaches retain autoregressive language generation while adopting different visual generation objectives. Show-o \[100\] and Emu3.5 \[13\] use discrete image diffusion, whereas Transfusion \[114\], JanusFlow \[65\], Show-o2 \[101\], and BAGEL \[14\] employ continuous visual diffusion or flow matching. Other systems, such as SEED-X \[27\], BLIP3-o \[11\], and OmniGen2 \[99\], connect autoregressive language backbones to separate diffusion-based visual generators. Despite differences in visual representations and architectures, these methods retain autoregressive language generation.

UniD3 \[38\], MMaDA \[105\], Muddit \[79\], **Unified models with diffusion-based language generation.** and Omni-Diffusion \[48\] unify language and image generation through discrete diffusion. Dual Diffusion \[53\] instead combines discrete language diffusion with continuous image flow matching, retaining distinct state spaces across modalities. Continuous multimodal approaches, including UniDiffuser \[4\], MLD \[6\], Omni- Flow \[49\], and Cola \[31\], model continuous representations of both language and images. However, these approaches differ in their latent representations, text decoding mechanisms, and evaluation scope; some retain autoregressive text decoders, while visual understanding evaluations are often limited to captioning or qualitative demonstrations. Our work investigates Unified Continuous Diffusion for language and vision, with evaluation spanning both generation and broad visual understanding tasks.

Representation autoencoders (RAEs) \[112\] replace **Representation autoencoders for diffusion models.** the VAE of latent diffusion with a frozen pretrained representation encoder (e.g., DINO, SigLIP, or MAE) paired with a trained decoder, so that diffusion operates in a high-dimensional, semantically rich latent space. With adaptations for high-dimensional latents, such as a dimension-dependent noise schedule shift, RAEs converge faster and generate higher-quality images than VAE-based diffusion models. RAEv2 \[81\] further improves reconstruction by aggregating multiple encoder layers, and Tong et al. \[89\] show that these advantages persist in large-scale text-to-image generation. Since the same latent space also supports visual understanding, a single RAE encoder can serve both tasks in a unified model \[88, 89\]; we adopt this design for vision (Sec. 2).

D3PM \[2\] and subsequent continuous-time formulations \[8\] establish **Discrete diffusion language models.** categorical diffusion for discrete sequences. MDLM \[77\] and Shi et al. \[78\] simplify masked diffusion into weighted token prediction, enabling any-order and parallel generation through iterative unmasking. Recent models scale this paradigm through from-scratch pretraining in LLaDA \[69\], autoregressive adaptation in Dream \[108\], and larger-scale training in LLaDA 2.0 \[5\]. DiffusionGemma \[84\] further explores efficient blockwise generation. These methods operate over categorical token states, unlike continuous diffusion in embedding or latent spaces.

Early approaches denoise token embeddings, including Diffusion- **Continuous diffusion language models.** LM \[51\], DiffuSeq \[29\], and CDCD \[18\], while SSD-LM \[33\] and TESS \[66\] employ vocabulary-aligned simplex representations. Latent-space approaches instead model learned continuous representations: LD4LG \[62\] uses pretrained encoder–decoder latents, while PLANNER \[111\] and Cola \[31\] combine latent diffusion or flow matching with autoregressive or conditional text decoding. ELF \[37\] applies flow matching to contextual embeddings, jointly refining all target positions before token decoding. These approaches highlight how representation design and decoding mechanisms shape continuous language generation, particularly the distinction between latent-space refinement and final token decoding.

B Language modeling: Embedded Language Flows

Training hyperparameters are listed in Appx. C.3.

B.1 ELF Framework

Given a token sequence s and its encoder latents x = E(s), the **Shared-weight denoising and decoding.** forward process constructs noisy latents via linear interpolation: zt = t x + (1 −t) ϵ, where ϵ ∼N(0, s2I) with a noise scale s and t ∈\[0, 1\]. Following ELF, text latents are divided by a constant before noising, and t is drawn from a logit-normal distribution. The denoiser is trained with the x-prediction objective Lflow (Eq. 1).

Concretely, the decoder reuses the denoising Transformer backbone, augmented with a vocabulary projection head that produces token logits ℓdec . To ensure robustness to imperfect latents at generation time, the decoder θ is trained on token-wise corrupted latents ˜z:

![Equation 2](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-02.png)

## z s

Following ELF, each token is corrupted with its own level τ, ˜z = τ x + (1 −τ) ϵ, where τ is drawn from a logit-normal distribution and ϵ uses a separate noise scale. During decoding, the model operates at t=1 without self-conditioning.

Each training sample is used for decoding with a fixed probability (the decoding-mode **Training objective.** probability) and for denoising otherwise. Decoding samples are trained with LCE (Eq. 3) on all their target spans, and denoising samples with Lflow using the target in Eq. 4. The language loss is Llanguage = Lflow +LCE, where each term is averaged over the target tokens of each sample and then over samples.

The model is conditioned on the diffusion timestep t, the self-conditioning **Control signals and sampling.** CFG scale ωsc, and a binary mode flag m ∈{denoise, decode}. Whereas ELF \[37\] encodes these as three control tokens prepended to the input sequence, for simplicity our implementation does not prepend any tokens; instead, the embedded control signals are injected through residual conditioning, i.e., added to the hidden representations of the latent tokens. Only the final denoised latent is passed to the decoder, which produces the output token sequence via position-wise argmax.

B.2 Self-Conditioning and Classifier-Free Guidance

Self-conditioning \[12\] concatenates a clean- **Self-conditioning and training-time self-condition CFG.** latent estimate h with the noisy latent zt along the feature dimension, followed by a learned linear projection. During training, h is stochastically set to either sg(ˆx0 θ), a preliminary prediction without self-conditioning, or 0, where sg denotes stop-gradient. Let ˆxsc θdenote the subsequent self-conditioned prediction. For a sampled guidance scale ωsc \> 0, ELF replaces the clean target in the denoising objective with

![Equation 3](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-03.png)

## x

Setting ωsc=1 recovers standard self-conditioned training. Since guidance is learned during training, inference requires only a single denoiser evaluation per Euler step, where h is initialized to zero and reuses the previous step’s prediction thereafter.

External condition provides a complementary guidance signal. Let ˆxcond and **External-condition CFG.** ˆxdrop denote predictions with full and selectively dropped conditions, respectively. External-condition CFG computes   ˆxcfg = ˆxdrop −ˆxdrop ˆxcond (5) + ωcfg

and substitutes this into the velocity computation, requiring two forward passes per step. In our multimodal setting, the condition c=(cv, cl) comprises visual and language components. Dropping one component while retaining the other enables modality-specific guidance.

C Experimental Details

All models are trained on NVIDIA H100 GPUs, and all evaluations are run on NVIDIA RTX A6000 GPUs.

C.1 Architecture Details

All models use the Qwen2.5-1.5B architecture \[73\]: 28 layers, hidden width H = 1536, **Shared backbone.** FFN width 8960 with SiLU, and GQA with 12 query and 2 key–value heads. The backbone is trained from scratch with N(0, 0.022) weight initialization, zero biases, and untied input/output embeddings.

Both paths use a frozen SigLIP 2 So400m encoder \[91\] at 224 × 224 (27 blocks and the **Vision modeling.** final LayerNorm, without attention pooling), producing 256 tokens of dimension 1152. For generation, the features serve as RAE latents without additional normalization or rescaling. Both paths add fixed 2D sin–cos embeddings after input projection; each image occupies a single RoPE position shared by its 256 tokens.

AR and discrete diffusion use the Qwen2.5 tokenizer and token embeddings. AR minimizes **Text modeling.** next-token cross-entropy, whereas discrete diffusion applies absorbing-state masking, leaving condition text unmasked. Discrete diffusion receives no timestep input and uses the SUBS parameterization \[77\]. Unified Continuous Diffusion uses the T5-base tokenizer (32k vocabulary) and independently encodes each span with a frozen T5-base encoder into 768-dimensional latents. The self-conditioning concatenation \[zt, h\] (Appx. B.2) is projected through three linear layers. The denoising head comprises RMSNorm and a zero-initialized linear layer (H →768). Each text latent slot additionally receives Linear3H→H(\[et, eω, em\]), without adding sequence positions: et is the mean of four learned vectors plus a timestep embedding, eω encodes the self-conditioning CFG scale ωsc, and em identifies conditions.

Unified Continuous Diffusion has fewer total and trainable parameters than the **Parameter counts.** autoregressive and discrete diffusion baselines (Tab. 4).

***Table 4. Parameter counts of each model.** All models use the same shared backbone and vision modules, with differences arising from their language modeling components.*

## Trainable Modules Frozen Modules Language Modeling

**Total** **Trainable** Qwen Vocab Emb. Shared Additional T5 Vision Enc. Backbone & LM Head Modules Encoder & Dec.

Autoregressive 1,321.6M 465.9M 0.0M – 1,240.5M 3.03B 1.79B Discrete Diff. 1,321.6M 465.9M 0.0M – 1,240.5M 3.03B 1.79B Continuous Diff. 1,321.6M – 41.1M 109.6M 1,240.5M 2.71B 1.36B

In our experiments, AR and discrete diffusion use the Qwen2.5 **Tokenizer and raw-text coverage.** tokenizer, whereas Unified Continuous Diffusion uses the T5-base tokenizer of its T5 Encoder. Since T5 needs more tokens than Qwen2.5 to encode the same text, the matched training-token budget of our experiments covers about 7–14% less raw text for Unified Continuous Diffusion than for the AR and discrete diffusion baselines, depending on the data source (Tab. 5).

***Table 5. Raw-text coverage of the T5 tokenizer relative to Qwen2.5.** Raw text covered by the same number diffusion). This equals the number of Qwen2.5 tokens divided by the number of T5 tokens on identical text, computed on 100K, 160K, and 62.5K randomly sampled examples from DCLM, DCVLM, and i1, respectively. T: text-only, I2T:*

of tokens with the T5 tokenizer (Unified Continuous Diffusion), relative to the Qwen2.5 tokenizer (AR and discrete image-to-text, T2I: text-to-image.

DCLM (T) DCVLM (I2T) i1 (T2I)

Raw text per token budget (T5 / Qwen2.5) 92.7% 93.5% 86.1%

C.2 Training Data

We use DCLM-Baseline \[47\], a quality-filtered English web-text corpus derived from **Language: DCLM.** Common Crawl. Our training set consists of 25 of the 100 shards in our DCLM-baseline-100BT snapshot, comprising approximately 25.6M documents. The corresponding corpus size is approximately 25B tokens, estimated from text bytes rather than an exact token count under each model’s tokenizer.

We use a training snapshot of the balanced DCVLM collection \[23\], **Visual understanding: DCVLM.** containing 5,656 shards and approximately 56.2M samples, with a nominal size of 100B multimodal tokens. DCVLM aggregates 160 source datasets spanning image-caption pairs, multimodal documents, text-only data, and multimodal instruction data. The upstream balanced mixture assigns 40% of training samples to image captioning, 40% to visual instruction, 15% to text-only instruction, and 5% to interleaved multimodal documents.

We construct a 10M-image training set using the image sources and synthetic **Visual generation: i1.** captions released by i1 \[110\]. Specifically, we select 1M images from each of ten sources: five real-image datasets (ImageNet-22K \[15\], YFCC100M \[85\], RedCaps \[16\], Places365-Challenge 2016 \[113\], and Pexels \[28\]), three synthetic-image datasets (FLUX-Reason-6M \[22\], GPT-Image-Edit-1.5M \[96\], and Midjourney v6 \[72\]), and two text-rendering datasets (RenderedText \[97\] and TextAtlas \[94\]).

C.3 Training Hyperparameters

We use the timestep shift of SD3 \[21\], written for t=0 noise and t=1 data: **Timestep sampling.**

![Equation 4](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-04.png)

which moves t toward noise for α \> 1. During training, t = Sα(u) with logit u ∼N(0, σ2) (σ and α in Tab. 6), drawn once per image and once per target text span; condition latents stay clean (t=1). For language, this is identical to ELF’s logit t ∼N(−1.5, 0.82).

***Table 6. Training hyperparameters of Unified Continuous Diffusion.** Diffusion settings of the language (ELF) and vision components; optimization settings are given in Sec. 3.1. The vision time shift follows the dimensiondependent rule of RAE \[112\].*

## Hyperparameter

Latent scaling (divisor) 0.2 Noise scale s (denoising) Base std σ of logit u 0.8 Time shift α (Eq. 6) Decoding-mode probability (per sample) 0.15 Decoder corruption level τ Noise scale s (decoding) Self-conditioning probability 0.5 Self-conditioning CFG scale ωsc \[0.5, 5\] Loss weights Lflow : LCE 1 : 1

Language

Base std σ of logit u Vision Time shift α (Eq. 6)

C.4 Evaluation

## Value

![Equation 5](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-05.png)

![Equation 6](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-06.png)

![Equation 7](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-07.png)

We evaluate language generation with prefix-conditioned generative perplexity on 100 held-out **Language.** DCLM documents. They are drawn from a shard of DCLM-100BT \[47\] that is not part of the 25B-token training subset, keeping the first 100 documents (in file order) that contain at least 512 tokens under both the

Qwen2.5 and T5 tokenizers. Each document contributes one 512-token chunk taken from its start, tokenized with the model’s own tokenizer (Qwen2.5 for AR and discrete diffusion, T5 for Unified Continuous Diffusion), matching the training chunk length and document-chunk packing. A condition fraction f ∼U(0.1, 0.9), matching its training range, is drawn once per document and shared by all models. AR and discrete diffusion sample with temperature 1 and top-k = 50. Unified Continuous Diffusion uses the settings in Tab. 7. Generations are scored by GPT-2 Large \[74\].

We evaluate pretrained checkpoints without instruction tuning on 16 benchmark **Visual understanding.** configurations using VLMEvalKit \[20\] (v0.2rc1). Following Han et al. \[32\], we group the benchmarks into four categories: *General* (GQA \[40\], MME \[25\], MMBench \[59\], SEED-Bench \[46\]), *Knowledge* (ScienceQA \[63\], MMMU \[109\], AI2D \[43\], MathVista \[64\]), *OCR & Chart* (TextVQA \[80\], ChartQA \[67\], DocVQA \[68\], OCRBench \[60\]), and *Vision-Centric* (RealWorldQA, MMVP \[87\], CV-Bench 2D/3D \[86\]). We report each category score and their mean (Avg.).

All images are resized bicubically to a 224-pixel long side while preserving aspect ratio, then centered on a black 224 × 224 canvas, consistent with training. Interleaved images retain their original order. We use VLMEvalKit’s prompt templates without modification, system prompts, or role tags. Multiple-choice prompts include answer options and request the correct choice; open-ended VQA prompts append “Answer the question using a single word or phrase.”; and yes/no prompts remain unchanged. Evaluation uses VLMEvalKit’s local, rule-based scorers without an LLM judge.

Each model follows its respective decoding procedure. Autoregressive (AR) models use greedy decoding with a 32-token budget. Discrete diffusion initializes an answer slot with L mask tokens and unmasks the most confident position at each step, requiring L steps without re-masking. Unified Continuous Diffusion uses the settings in Tab. 7. All models use the same prompts: “Describe this image in one sentence.” for short captioning and “Write a detailed description of the given image.” for long captioning, except that AR additionally receives a length instruction for long captioning in the main comparison (Appx. E.2).

All models generate 224 × 224 images from Gaussian noise using a 32-step Euler solver **Visual generation.** on a uniform time grid, without an inference-time timestep shift. We apply classifier-free guidance (CFG) with scale 3.0, using only image latents as the unconditional input, consistent with caption-dropped training samples. We use a global random seed of 42 to ensure identical initial noise across models.

We evaluate compositional prompt following on DPG-Bench \[39\] using the i1 evaluation *DPG-Bench.* suite \[110\]. The benchmark contains 1,065 dense prompts decomposed into 14,392 questions. We generate four images per prompt and evaluate each question using mPLUG-large VQA, assigning zero scores to questions whose parent question is answered incorrectly. The final score is averaged over questions, images, and prompts.

*Diffusion Loss.* We measure the flow-matching training objective without guidance on 1,000 image–text pairs randomly sampled from CC12M \[9\] with seed 42. Images are center-cropped and resized to 224×224, matching the training preprocessing. Each pair is evaluated at 10 uniformly spaced timesteps, uk = (k + 0.5)/10 for k = 0, . . . , 9, transformed using the training timestep shift. We use fixed noise for each image–text pair and timestep, shared across all models.

*FID and CLIPScore.* We evaluate image quality and image–text alignment on COCO-30K \[55\], using the first 30,000 sorted image IDs from COCO 2014 validation. For each image, we select the caption with the lowest annotation ID and generate one image. FID is computed using torch-fidelity (Inception-v3 pool features) against the corresponding real images, which are center-cropped to square and resized to 224 × 224 using Lanczos interpolation. CLIPScore is computed using OpenCLIP ViT-L/14.

***Table 7. Inference settings of Unified Continuous Diffusion.** Sampling configurations used for each task in our evaluation (Appx. C.4). Time shift α as in Eq. 6. SC-CFG denotes the self-conditioning CFG scale ωsc (Appx. B.2), which is applied only to language evaluation.*

**Time shift** α **Denoising** **Guidance scale** **Target text length** **Task** **Sampler** **steps**

Train Eval CFG SC-CFG Benchmark Tokens

SDE 4.48 4.48 1.0 3.0 512 −prefix length **Language**

## Visual

VQA VQA (OCRBench) Short caption (COCO) Long caption (DOCCI) Long caption (DetailCaps)

ODE 32 4.48 4.48 3.0 1.0 **Understanding**

## Visual

ODE 8.49 1.00 3.0 – – **Generation**

C.5 Language Latent Ablation

These models are trained without visual generation data. DCVLM **Training and evaluation setup.** (a 50B-token subset) and DCLM are sampled 1:1, with each batch comprising 0.25M tokens. Images are aspect-preserving padded to 256 × 256 and encoded by SigLIP2 So400m/16 (256 tokens per image). DCLM documents are chunked into at most 1,024 tokens, and the condition fraction is drawn from U(0.1, 0.5) with at least 64 condition and target tokens. All models are trained for 15B tokens (≈59.7k steps); the backbone and optimizer follow Sec. 3.1. The decoding-mode probability is 0.2. The decoder head predicts over each encoder’s own tokenizer vocabulary. The Gemma and Cola tokenizers encode the same text with about 10–15% fewer tokens than the T5 tokenizer, so the same token budget covers more raw text for SigLIP2 and Cola VAE. Evaluation follows the main setting (Appx. C.4).

2\[LN(ew) + LN(h12)\], where ew is the token embedding without positions, h12 is

- **SigLIP2 Latent:** the last-layer hidden state before the final LayerNorm, and LN has no affine parameters. SigLIP2-B text encoder, Gemma tokenizer (256k). Texts are encoded in independent 64-token windows (SigLIP2’s position limit). d=768.

- **Cola VAE:** posterior mean of the released Cola DLM text-VAE encoder (4 layers, causal attention), followed by its non-affine LayerNorm. Cola tokenizer (100k). d=16.

D Joint Optimization and Visual Generation

D.1 Gradient-based Modality Competition Analysis

We analyze text–image modality competition using Gradient Conflict and Inter-task Affinity in Tab. 2.

All models are evaluated at their 30B-token EMA checkpoints. Both metrics are computed on **Setup.** the same 32 batches. Each batch contains 256 text-only (DCLM), 256 image-to-text (DCVLM), and 256 text-to-image (i1) samples. For each metric, we report the mean over the 32 batches with its 95% bootstrap confidence interval.

Following Uni-X \[34\], we measure gradient conflict between two objectives on the **Gradient Conflict.** shared Transformer parameters θs: Ltext (text-only and image-to-text losses) and Limage (text-to-image loss). We compute the cosine similarity between their gradients, Sinter, and compare it against a reference similarity, Sbase, obtained from two joint-objective gradients computed on disjoint half-batches (128 samples per source in each half). The conflict score is defined as

![Equation 8](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-08.png)

Lower cg indicates less inter-task gradient conflict relative to the reference. All similarities use flattened, concatenated, unclipped gradients of the shared Transformer parameters, averaged over 32 batches.

Following TAG \[24\], we measure how a gradient update for one objective affects the **Inter-task Affinity.** loss of the other. For each objective a ∈{text, image}, we perform a single virtual SGD step with learning rate η = 0.05. Gradients are computed over all trainable parameters, globally clipped to norm 1, and applied only to the shared Transformer parameters, keeping all other parameters fixed. Let θ denote all trainable parameters and θ(a)the parameters after this update. The affinity from objective a to the other objective b is

![Equation 9](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-09.png)

Positive affinity indicates that the update reduces the receiver’s loss, while negative affinity indicates interference. Each virtual update starts independently from the 30B-token EMA checkpoint.

D.2 Prompt Length Generalization in Visual Generation

Our visual generation training data (i1) contains substantially longer and more detailed captions than the original COCO prompts commonly used for FID and CLIPScore. To examine how this length mismatch affects evaluation, we compare FID and CLIPScore on the original COCO captions and on COCO-Recap \[52\], whose captions are closer in length to our training captions.

The original COCO prompts are an order of magnitude shorter than the **Caption length distributions.** i1 training captions and lie far below even the 10th percentile of the training length distribution, whereas COCO-Recap captions are much closer to it (Tab. 8).

***Table 8. Prompting caption length distributions measured with the T5 tokenizer.** Values are median*

![Figure 11](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/figure-09.png)

***Figure 11. Visual generation with COCO-Recap and original short COCO prompts.** FID and CLIPScore across training token budgets. The top row uses COCO-Recap prompts (median 73 T5 tokens), the default setting of the main experiments. The bottom row (ShortCap) uses the original COCO captions (median 13 tokens). Training captions have a median length of 210 tokens (Tab. 8).*

Both diffusion-based **Evaluation prompts should match the training caption length. (Fig. 11**) UMMs lose much of their text–image alignment on the original COCO prompts. At 30B training tokens, the CLIPScore of continuous and discrete diffusion drops by 12.1 and 6.2 points from COCO-Recap to COCO, respectively. Moreover, the COCO CLIPScore of continuous diffusion barely changes from 15B to 30B training tokens, while its COCO-Recap CLIPScore keeps improving. Evaluation with prompts far shorter than the training captions thus mainly measures generalization to unseen prompt lengths, rather than the text-to-image capability acquired during training. We therefore report FID and CLIPScore on COCO-Recap in the main experiments. Continuous diffusion still achieves the lowest FID on the original COCO prompts (46.61 vs. 56.83 for AR), suggesting that short prompts mainly impair prompt following rather than image quality.

We attribute this to **Autoregressive modeling is robust to extremely short prompts (Fig. 11).** causal attention. Under causal attention, the k-th prompt token attends only to the first k tokens, so a single N-token training caption covers every context length from 1 to N. A 13-token COCO prompt is thus within the condition lengths seen during training. Under bidirectional attention, which both diffusion-based UMMs use within each text segment, every prompt token attends to the entire prompt, so a 13-token prompt is processed in a way never encountered during training, where captions are far longer (Tab. 8).

E Continuous Diffusion Language on Visual Understanding

E.1 Target Caption Length Distribution

Tab. 9 compares the caption lengths of our visual understanding training data (DCVLM) with the reference captions of the long captioning benchmarks. Training captions are short, and the median reference lengths of both benchmarks exceed even the 99th percentile of the training caption lengths. Fewer than 0.3% of training captions are as long as these medians, so long captioning (Sec. 5.1) evaluates caption generation in the far tail of the training length distribution.

***Table 9. Target caption length in T5 tokens.** Training statistics are from a stratified random sample of 16 DCVLM shards (63,763 captioning records); benchmark statistics use all ground-truth captions of the DOCCI test split and DetailCaps-4870. The last column gives the fraction of training caption targets at least as long as the benchmark median.*

Train ≥test median Median p90 p99

DCVLM (train) – DOCCI 0.28% DetailCaps 0.06%

E.2 Long Captioning: Length Instruction for Autoregressive Language

Unlike the diffusion models, AR is not given the target caption length before generation, but the length can be stated in the prompt. To do so, we add a length instruction to the default long captioning prompt, changing “Write a detailed description of the given image.” to “Write a detailed description of the given image **in approximately** a–b **words**.” We evaluate long captioning in two settings (Sec. 5.1): the main comparison, where AR stops at EOS (Tab. 1), and the length sweep, which compares all models at matched caption lengths by not sampling EOS for AR (Fig. 6). For each setting, we evaluate AR on DOCCI with and without the length instruction and use the prompt that works better for AR (Tab. 10).

We set the instructed length to the median reference **Main comparison: with length instruction.** length of each benchmark, as for the diffusion models (Sec. 3.1): 111–117 and 153–161 words for DOCCI and DetailCaps (130 and 189 Qwen2.5 tokens). The instruction improves all four metrics, raising CAPTURE from 51.3 to 53.1 (Tab. 10). We therefore use the length instruction for AR in the main comparison.

Since the caption length is already fixed, the instruction **Length sweep: without length instruction.** can only change what AR writes within that length. Here, the instruction asks for 53–57, 107–113, 160–169,

and 214–225 words for 64, 128, 192, and 256 tokens, and lowers CAPTURE, CIDEr, and METEOR at every length (Tab. 10). It reduces repetition, but AR’s rep-4 still rises steeply with caption length and stays far above that of continuous diffusion (Fig. 6). We therefore use the default prompt for AR in the length sweep. Together, these results suggest that the instruction helps AR decide when to stop, rather than what to write.

***Table 10. Length instruction for AR on long captioning.** Scores are on DOCCI at 30B training tokens. w/o and w/: without and with the length instruction. *EOS*: AR stops at EOS, with at most 256 tokens. *Fixed*: EOS is not sampled, so captions have exactly the given number of tokens, as in Fig. 6. Generated token length is the median \[P10–P90\] in Qwen2.5 tokens.*

CAPTURE ↑ CIDEr ↑ METEOR ↑ rep-4 (%) ↓ **Decoding** **Generated token length** w/o length instr. w/ length instr. w/o w/ w/o w/ w/o w/ w/o w/ ∆ **length**

EOS ≤256 108 \[19–218\] 113 \[87–144\] 51.3 3.8 10.2 12.3 **53.1** **5.7** **10.6** **9.7**

51.7 1.5 8.2 7.8 **52.7** **1.9** **8.9** **4.6** 53.8 6.5 11.8 18.0 **54.7** **7.4** **12.6** **10.2** 53.1 2.0 13.3 29.9 **54.5** **2.2** **13.9** **22.2** 52.9 0.4 13.4 44.7 **54.4** **0.5** **13.8** **37.9**

Fixed

![Equation 10](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-10.png)

![Equation 11](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-11.png)

![Equation 12](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-12.png)

![Equation 13](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-13.png)

![Equation 14](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/eq-14.png)

E.3 VQA Evaluation with Ground-Truth Answer Lengths

In the main VQA evaluation, Unified Continuous Diffusion generates answers of a fixed length: one token for all benchmarks except OCRBench, which uses 32 tokens (Sec. 3.1). To examine how the number of denoising steps affects VQA when answers can span multiple tokens, we instead set the generation length of each sample to the token length of its ground-truth answer. Since this setting uses ground-truth information that is unavailable at test time, its scores are not directly comparable to the main results. We vary the number of denoising steps from 1 to 64; all other settings follow Appx. C.4.

***Figure 12. Effect of denoising steps on VQA with ground-truth token lengths.** VQA performance of Unified*

Continuous Diffusion as a function of the number of denoising steps, with the generation length of each sample set to the token length of its ground-truth answer.

The average score improves with more denoising steps (Fig. 12), with most of the gain obtained **Results.** within four steps. General and OCR & Chart improve steadily as the number of steps increases, and Vision- Centric peaks at intermediate steps, whereas Knowledge shows no consistent trend. Compared with the one-token setting, where VQA gains little beyond a single denoising step (Fig. 9), additional denoising steps yield larger gains when the generation length matches the ground-truth answer.

F Training FLOPs-Matched Comparison

Our main experiments (Sec. 3.2) compare the three language modeling approaches under matched trainingtoken budgets. However, the computational cost per token differs across modeling approaches. To account for this difference, we additionally compare their performance under approximately matched training FLOPs.

Continuous diffusion requires more FLOPs per training token than AR and discrete **Training FLOPs.** diffusion (Tab. 11), so its 25B-token checkpoint uses roughly the same training FLOPs as AR and discrete diffusion at 30B tokens. We therefore use these checkpoints for the compute-matched comparison.

![Table 12](assets/unified-continuous-diffusion-for-multimodal-modeling-5e00ed95/table-01.png)

***Table 12.** **Multimodal performance under approximately matched training FLOPs.** AR and discrete diffusion are evaluated at 30B tokens, and continuous diffusion at 25B tokens. Evaluation settings follow Sec. 3.1, and Fig. 3 shows the full training curves.*

Category Metric AR (30B) Discrete Diff. (30B) Continuous Diff. (25B)

PPL ↓ **14.68** Language 30.63 24.50

General ↑ **24.07** Visual Understanding 23.58 22.97 Knowledge ↑ **29.37** 15.92 26.86 OCR & Chart ↑ **27.33** 13.01 14.13 Vision-Centric ↑ **32.53** 20.84 29.34

Short cap. CIDEr ↑ **82.05** 77.30 55.45 Short cap. METEOR ↑ **25.21** 21.47 19.96 Short cap. CLIPScore ↑ **26.30** 24.20 24.90 Short cap. rep-4 (%) ↓ **0.00** 2.00 0.01

Long cap. CIDEr ↑ **5.66** 4.03 3.26 Long cap. METEOR ↑ **14.61** 10.79 11.16 Long cap. CAPTURE ↑ **54.85** 50.78 45.64 Long cap. rep-4 (%) ↓ **0.31** 10.16 61.22

DPG ↑ **72.97** Visual Generation 65.16 59.19 Diff. Loss ↓ **0.7218** 0.7628 0.7947 FID ↓ **27.39** 49.72 63.02 CLIPScore ↑ **27.09** 25.31 23.43

Continuous diffusion maintains the overall trends observed in the main experiments (Tab. 12), **Results.** achieving the highest Vision-Centric score (32.53 vs. 20.84 for AR) and the best results on all four visual generation metrics, including DPG (72.97 vs. 65.16 for AR). It also performs best on long-caption generation across all four metrics. Meanwhile, AR retains its advantages in language modeling, OCR & Chart under-standing, and short-caption generation, while discrete diffusion achieves the highest Knowledge score. These results confirm that the visual generation and understanding advantages of Unified Continuous Diffusion persist under comparable training compute, with remaining trade-offs across tasks.

## Footnotes

60 Iterative Refinement

vs.

structure is horizontal, adding a peaceful element to the

warm and stable wood and is in agreement with its

located on a wooden floor, making it ideal for

the length and adds details, with less repetition. Each image is captioned with 32 and 64 tokens; AR decodes greedily

improving in CAPTURE and METEOR with negligible repetition, while AR plateaus and repeats more. DOCCI and

umbrella 2 tokens

image database. In *2009 IEEE conference on computer vision and pattern recognition*, pages 248–255. Ieee, 2009.

about charts with visual and logical reasoning. In *Findings of the association for computational linguistics: ACL*

and Li-Jia Li. Yfcc100m: The new data in multimedia research. *Communications of the ACM*, 59(2):64–73, 2016.

θ θ θ θ θ θ
