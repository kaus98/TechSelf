---
title: "SAMTok-v2: A Flexible-Prompt Object Tokenizer with Dense Grounded Data at Scale"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.14240"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:17:49+00:00"
tags: []
---

# SAMTok-v2: A Flexible-Prompt Object Tokenizer with Dense Grounded Data at Scale

_Original: https://arxiv.org/pdf/2612.14240_

Pixel-level abilities let a multimodal large language model (MLLM) perceive and refer to image regions. SAMTok shows that two discrete tokens can represent an object, enabling an unchanged MLLM to learn region understanding and mask generation through next-token prediction. However, its tokenizer requires mask inputs, its training data provide limited dense grounded descriptions, and balancing region understanding with mask generation remains challenging. We present SAMTok-v2 with four significant improvements: (1) A flexible-prompt object tokenizer maps point, box, and mask prompts to a shared two-token representation. (2) DenseWorld-v2 annotates 11.2M SA-1B images with object masks and dense captions linked through phrase-to-object associations. We use these interleaved text and object tokens for mid-training with general VQA replay. (3) Post-training constructs experts for segmentation, region captioning, dense grounded captioning, and VQA. Cold-start SFT on expert-generated responses and multi-teacher on-policy distillation (MOPD) integrate their capabilities, with balanced loss contributions across expert routes. (4) Re-Refer repairs referring expressions for segmentation evaluation, giving the Re-RES benchmark, while a DGC benchmark separately measures caption content and phrase-to-mask grounding. SAMTok-v2 4B achieves 79.5 gIoU on GRES, 65.5 grounded recall on DGC, and 68.6 on REGC. Its average across six VQA benchmarks is 79.1, 0.5 points below its backbone. We also provide various model sizes from 0.8B to 27B.

**Date:** December 2026

**Project Page:** https://samtok-v2.harboryuan.workers.dev

## (a) Flexible prompts

one encoder for point / box / mask, same two tokens

**SAM2 encoder** mask prompt only

## RVQ

c1 c2 2 × 256

## SAMTok

mask

## point

## Region transformer

## RVQ

## Prompt encoder

c1 c2 **2 × 2048**

**SAMTok-v2**

## box

shared by P / B / M

2 learnable queries

→ MLP

2 tokens / object

mask

## (b) Scaling

grounded data and model size

## Grounded training data

GRES gIoU vs. model size

**SAMTok**   ~5M mixed-task SFT examples

78

**SAMTok-v2** DenseWorld-v2 dense grounded captions

**11.2M images · 11.2M captions**

**SAMTok-v2**

74

**Model sizes**  Qwen3-VL →  Qwen3.5 (dense + MoE)

## SAMTok

70

0.8B 2B 4B 8B 9B 27B

## (c) Training pipeline

## SAMTok

SFT (~5M mixed-task) RL for mask generation

Stage 2b **Cold-start SFT**

Stage 1 **Mid-training** DenseWorld-v2

Stage 2a **Task experts**

Stage 2b

## MOPD

**SAMTok-v2**

RES · REGC DGC · VQA  + RL

+ VQA replay

**(d) DenseWorld-v2** long captions; colored phrases link to masks

## One-to-many phrase Whole objects and parts

## Dense scene

... Joseon Dynasty soldiers \[1,...,5\] ... on sandy ground \[6\] ... **92 words  ·  46 masks**

... sandals \[6,...,10\], each with a thick block heel \[11,...,14\] ... **115 words  ·  47 masks**

A group of soldiers \[1,...,8\] ... in matching uniforms \[9,...,18\] ... **85 words  ·  50 masks**

**Interleaved:**  Two tall buildings **\[mt\]\[mt\] \[mt\]\[mt\]** stand behind a red car **\[mt\]\[mt\]**

## (e) Benchmarks

## Re-RES

## DGC-Bench

“man”  →  **“woman on the right”** **grounding** and **caption** scored separately

**(f) Performance at 4B** DGC 28.4 → 65.5, VQA within 0.5 of Qwen3.5-4B

Sa2VA-4B SAMTok-4B SAMTok-v2-4B

**85.0** **81.7** **79.5** **78.4** 76.6

85.8 80.2

85.4

**79.1**

80.6

78.7

75.5

71.3

**68.6** **65.5**

63.6

62.3

46.7

39.4

28.8

28.4

RES Re-RES GRES MRRS DGC REGC VQA

**Figure 1** **Overview of SAMTok-v2.** (a) Compared to SAMTok, SAMTok-v2 supports flexible visual prompts (point, box, and mask) using a unified encoder and discrete tokenizer. (b) SAMTok-v2 scales up in both grounded data and model size, yielding significant improvements on understanding-heavy tasks. (c) SAMTok-v2 integrates RL and Multi-Teacher On-Policy Distillation (MOPD) into a unified final model. (d) DenseWorld-v2 provides large-scale, dense annotations covering one-to-many phrases and part-whole hierarchies. (e) Re-RES and DGC-Bench for reliable and decoupled evaluation. (f) Our 4B model achieves strong performance across tasks.

## Contents

1 **Introduction** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2 **Flexible-Prompt Object Tokenizer** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.1 Unified Region Interface . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.2 Prompt-Agnostic Encoding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.3 Residual Quantization and Token Budget . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.4 Tokenizer Training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3 **DenseWorld-v2 Data Engine** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4 **Model Training and Evaluation** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.1 Stage 1: Mid-Training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Stage 2a: Task Experts . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3 Stage 2b: Multi-Teacher On-Policy Distillation . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 Benchmarks: Re-RES and DGC-Bench . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5 **Experiments** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.1 Evaluation Protocol . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Main Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Ablation Study . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.4 Benchmark Validation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.5 Qualitative Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6 **Conclusion** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **References** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **A Implementation Details** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.1 Object Tokenizer and Sequence Format . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.2 Stage 1: Mid-training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.3 Stage 2: Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.4 Stage 2a: Task Experts . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.5 Stage 2b: Multi-Teacher On-Policy Distillation . . . . . . . . . . . . . . . . . . . . . . . . . . **B Auxiliary Models and Selection Rationale** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . B.1 DenseWorld-v2 Caption Generation and Quality Audit . . . . . . . . . . . . . . . . . . . . . . B.2 Data Engine and Re-Refer Prompts . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **C Evaluation Details** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.1 Object Tokenizer . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.2 RES, GRES, and MRRS . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.3 Region Captioning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.4 Dense Grounded Captioning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.5 General Visual Question Answering . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.6 Compared Methods . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **D Additional Experimental Results** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . D.1 Object Tokenizer . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . D.2 Mid-training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . D.3 Post-training Across Model Sizes . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . D.4 Benchmark Validation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . E **Related Work** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . F**Visualization Results** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **G Limitations** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 1 Introduction

Multimodal large language models (MLLMs) need to describe user-specified regions and segment objects referred to in language. LISA \[34\], GLaMM \[67\], and Sa2VA \[96\] connect MLLMs to segmentation decoders, while Qwen3-VL-Seg \[93\] uses a box-guided decoder. These methods learn mask prediction with segmentation supervision.

SAMTok \[112\] represents each region with two discrete tokens and reconstructs its mask through a separate tokenizer. The MLLM reads and generates these tokens using its existing architecture. Three gaps remain. Its tokenizer requires masks, limiting point- and box-based interaction. Its training data largely repurposes detection and segmentation annotations, with limited coverage of detailed grounded descriptions. Its variants trade off segmentation and region understanding (Tab. 2).

We present SAMTok-v2, which retains the two-token representation and extends the spatial interface, training data, and post-training procedure (Fig. 1). One model reads user-specified regions and generates grounded descriptions and masks through this interface.

The flexible-prompt tokenizer maps points, boxes, masks, and their combinations to a shared code vocabulary. A common encoder and residual quantizer let these inputs use the same two-token budget, while prompt dropout trains the tokenizer to handle missing prompt types. It achieves reconstruction IoU of 62.6 from a point and 67.7 from a box. With matched box-and-mask inputs, it reaches 71.8, compared with 71.2 for SAMTok \[112\]. Thus, the tokenizer accepts sparse spatial prompts while preserving reconstruction quality under matched inputs.

DenseWorld-v2 extends the DenseWorld-1M \[38\] data engine to 11.2M SA-1B \[33\] images, pairing them with 11.2M dense grounded captions along with region descriptions and phrase-to-object associations. These associations support phrases referring to multiple objects and distinguish whole objects from their parts. We interleave each phrase with the token pairs of its associated objects and mid-train the MLLM through next-token prediction. We replay general VQA examples to retain visual understanding.

Post-training addresses the difficulty of combining region understanding and mask generation. We construct four experts for segmentation, region captioning, dense grounded captioning, and VQA. Segmentation reinforcement learning \[48\] improves localization and no-target rejection, while cycle-consistency rewards \[106\] train region descriptions. Expert-generated responses provide Cold-start SFT, followed by MOPD \[50\]. We average losses over tokens within each route, then weight routes equally to balance supervision across response lengths.

We also address expression errors and incomplete references in segmentation and grounded caption evaluation. Re-Refer uses images and target masks to repair incorrect or ambiguous expressions, with two verification models approving each edit. We report results under both the official protocol and Re-RES, the repaired benchmark that pairs these expressions with COCONut \[19\] masks. Our DGC benchmark separately measures caption content and phrase-to-mask grounding and retains a full object pool to evaluate valid predictions beyond the reference caption. We also test multi-round segmentation \[82\] and VQA. We develop a family of SAMTok-v2 models from 0.8B to 27B, with the 4B model reaching 79.5 gIoU on GRES, 65.5 grounded recall on DGC, and 68.6 on REGC. Its VQA average of 79.1 is 0.5 points below its backbone (Tab. 2). Our codebase, model checkpoints (0.8B–27B), DenseWorld-v2 dataset, and Re-RES and DGC-Bench benchmarks are publicly available on the project page. Our contributions are:

- **Flexible-prompt tokenizer.** A shared encoder and quantizer map point, box, and mask prompts to two tokens per object while preserving mask reconstruction quality.

- **A new DenseWorld-v2 dataset.** We build 11.2M image–caption pairs on SA-1B with dense phraseto-mask links, providing interleaved text and region tokens for mid-training.

- **Expert post-training with MOPD.** Cold-start SFT and task-routed MOPD integrate four experts, with equal weights for the token-normalized expert losses.

- **New evaluation benchmarks.** Re-Refer repairs referring expressions and adopts refined masks, giving the Re-RES benchmark. Our DGC benchmark separately evaluates caption content and phraseto-mask grounding.

## 2 Flexible-Prompt Object Tokenizer

### 2.1 Unified Region Interface

The object tokenizer gives the MLLM a shared representation for reading user-specified regions and generating response masks. Given an image I and a spatial prompt P, the encoder produces a region embedding z = fenc(I, P). The quantizer maps it to D codebook indices c1:D = Q(z). The image-conditioned decoder ˆ reconstructs the mask as M = fdec(I, c1:D). We register the codebook indices as tokens in the MLLM vocabulary. One encoder handles points, boxes, masks, and their combinations. All prompt types share a single quantizer and a code vocabulary.

### 2.2 Prompt-Agnostic Encoding

Following SAMTok \[112\], we build the region encoder from the SAM2 \[68\] image encoder, prompt encoder, and two-way transformer. Given image features F, the prompt encoder downsamples a mask prompt into a dense embedding m and adds it spatially to F. Points and box corners instead become sparse tokens s with learned type embeddings that distinguish their roles. Learned placeholders handle absent prompt types. We concatenate T learnable region queries q1:T with the sparse prompt tokens and pass them, together with F + m, through the two-way transformer. The region queries aggregate image information conditioned on the supplied prompts. Their output features r1:T are concatenated and projected by an MLP into one region embedding, z = g(\[r1; . . . ; rT \]), which is passed to the shared quantizer. All prompt combinations for the same target are supervised by the same mask.

### 2.3 Residual Quantization and Token Budget

We use residual vector quantization (RVQ) \[36, 101\] with D codebooks of K entries each. Starting from u0 = z, level d selects the entry e(d) cdnearest to ud−1and updates the residual as ud= ud−1−e(d) cd. The d=1e(d) decoder sums the entries as ˆz =∑︁D cdand uses this embedding with the image features to predict the mask. The DK vocabulary entries allow KDcode sequences.

We denote a configuration by tTdDkK, where T is the number of region queries, D is the number of code tokens per object, and K is the number of entries per codebook. Our default, t2d2k2048, uses two code tokens per object and 4,096 object code entries. With matched box-and-mask inputs, its IoU is comparable to SAMTok \[112\] (Tab. 1).

### 2.4 Tokenizer Training

We train the tokenizer on SA-1B \[33\], which contains about 11M images. Each object provides a target mask M, an annotated box, and a point at the mask centroid. We enable all prompt types in the first epoch. In subsequent epochs, we drop each prompt type independently with probability 0.3 while retaining at least one. Every prompt combination for an object uses the same target mask. We jointly optimize mask reconstruction and RVQ commitment: (1) Ltok = λbceLbce + λdiceLdice + λrqLcommit.

ˆ Binary cross-entropy and Dice losses compare M with M at importance-sampled points \[12\]. Commitment matches z to each RVQ level’s cumulative quantization.

We freeze the image and prompt encoders and optimize the region transformer, projection MLP, and mask decoder. We update the RVQ codebooks with exponential moving averages. After training, we freeze the tokenizer and precompute the object codes for MLLM training.

## 3 DenseWorld-v2 Data Engine

Learning to read and generate discrete region tokens requires large-scale supervision that **Motivation.** densely links language to pixel-accurate masks. Extending DenseWorld-1M \[38\], we build DenseWorld-v2, an automated five-stage data engine (Fig. 2) that pairs 11.2M SA-1B \[33\] images with 11.2M image-level dense grounded captions (DGCs), local object descriptions, and linked object masks. Unlike datasets that provide

**Tagging** (What)

**Grounding & Segmentation** (Where)

## +

**SAM3**

## RAM++

**Qwen3-VL**

## Candidate tags

**After Qwen3-VL**

## Input Image

## (RAM++)

## filtering

police car **police car**

**0 pedestrian**

officer **officer**

**10 cyclist** **2 officer** **1 police car**

cyclist **cyclist**

**29 bicycle**

bicycle **bicycle**

pedestrian **pedestrian**

standing standing

walking walking

white white

yellow yellow

outdoor outdoor

... ...

## police car

## officer

## cyclist

## bicycle

## Object Captioning

## Dense Grounded Captioning

**GAR-1B**

**Qwen3-VL-4B**

image + {id, mask, GAR caption}

## Input

**id 1 police car** A white Hyundai hatchback with a rear spoiler and a blue light bar  ...

## Dense Caption

A white Hyundai police car with a blue light bar is parked on the left side of an asphalt road. To the right, a police officer in a high-visibility yellow vest and a black cap stands beside it. Next to him, a cyclist in a light blue shirt sits on his bicycle with his arms crossed. A man in a dark blue jacket with a red lanyard walks along the sidewalk.

**id 2 police officer** A police officer wearing a high-visibility yellow and black jacket ...

**id 10 cyclist** The bicyclist is wearing a light blue short-sleeved shirt with a  ...

relation from global view

**id 29 bicycle** The bicycle features a black frame with a front suspension fork and ...

**Grounding:** phrase → object id

“A white Hyundai police car” →**id 1** “a police officer” →**id 2**

**id 0 pedestrian** The officer is wearing a dark blue jacket with a red lanyard around the ...

“a cyclist” →**id 10** “his bicycle” →**id 29** “A man” →**id 0**

## pedestrian

**Figure 2 Overview of the DenseWorld-v2 data engine.** The pipeline progresses from open-vocabulary tagging (RAM++ \[29\] and Qwen3-VL \[4\]) and instance segmentation (SAM3 \[8\]) to region-level object captioning (GAR- 1B \[76\]) and dense grounded captioning (Qwen3-VL-4B \[4\] distilled from Gemini 3.1 Pro \[26\]).

only isolated region expressions or sparse image captions, DenseWorld-v2 synthesizes fine-grained local object attributes into coherent scene descriptions with dense phrase-to-mask grounding.

**Stage 1: Category Tagging.** To identify candidate categories in each image, we first run RAM++ \[29\] on the full image. Because global taggers often miss small or peripheral instances in cluttered scenes, we complement RAM++ \[29\] with Qwen3-VL \[4\], which captions five views (the full image and four 1.5×- upscaled corner crops) and extracts up to 20 foreground object nouns per view. Qwen3-VL \[4\] then filters the RAM++ \[29\] candidates to discard abstract concepts, attributes, and actions (e.g., *standing*, *white*, *outdoor*), merging the remaining tags with the caption-extracted nouns into a unified category list.

**Stage 2: Grounding and Segmentation.** We prompt SAM3 \[8\] with each merged tag independently to localize matching instances with bounding boxes, binary masks, and confidence scores. Because openvocabulary tags often include near-synonyms or overlapping concepts (e.g., *cyclist* and *person*), we retain detections with confidence at least 0.5 and apply box-based NMS at IoU \> 0.8, merging tags from suppressed boxes into the retained instance so multi-tag evidence is consolidated under one object ID.

**Stage 3: Object Captioning.** Category labels alone lack the fine-grained attributes needed for grounded captioning. We feed the image together with each instance’s binary mask into GAR-1B \[76\] to generate a mask-conditioned local description. Combining global context with RoI-aligned region features, GAR-1B produces a structured record with category, appearance, material, and state per instance.

**Stage 4: Phrase-to-Object Association.** Given the image and object records, we prompt Gemini 3.1 Pro \[26\] to jointly write a scene-level caption and map each referring noun phrase (an exact substring) to one or more object IDs, supporting both single-instance and group grounding. From 176K teacher outputs, we retain 169K samples after filtering for caption length (between 200 and 2,000 characters), object count (≥5), and associations (≥3).

**Stage 5: Full-Corpus Grounded Recaptioning.** To scale annotation to 11.2M images, we fine-tune Qwen3-VL-4B-Instruct with rank-16 LoRA for 12 epochs on 168K filtered teacher samples (reserving 1K disjoint images for evaluation). Running this distilled recaptioner across SA-1B \[33\] yields nonempty grounded captions for 99.94% of images.

**Dataset Statistics and Quality.** DenseWorld-v2 comprises 11.2M SA-1B \[33\] images paired with 11.2M dense grounded captions (99.94% nonempty), complemented by 106K COCO \[40\] grounded captions. Each caption averages 111.3 words and 12.5 grounded phrases, with 24.8% referring to multiple objects (6.2 instances on average). Figure 3 illustrates representative annotations covering one-to-many phrases and partwhole hierarchies. On the 1K held-out set with identical object lists, the 4B recaptioner matches the Gemini 3.1 Pro \[26\] teacher in object coverage (62.6% vs. 62.7%) and phrase density (12.3 vs. 12.7). A blinded Claude Opus 5.5 \[2\] audit on 199 stratified images reports 93.9% grounding precision for the recaptioner (vs. 93.5% for the teacher) and a 2.4% phrase hallucination rate (vs. 1.1%). See Appendix B.1 for details.

**(a) SA­1B** **143 objs · 17 phrases**

**(b) SA­1B** **89 objs · 14 phrases**

**Four children ×4** in **school uniforms ×4** are gathered around **a rustic wooden table** in a **classroom setting**, focused on a science experiment. The children are wearing **white** **shirts ×3** and **plaid vests ×4** , with **one child** **on the right** wearing **a delicate necklace**. They are all pointing **their hands ×3** into a **transparent plastic bottle filled with water**, which sits in the center of the table. In the foreground, **two empty glass bottles ×2** are also visible on the table. The background features **a light­colored wall** with **a large blue** **bulletin board** decorated with colorful paper cutouts. **A tall window with a grid pattern** is visible on the right side of the room.

This is an ornate and symmetrical view of a Buddhist shrine, centered around **a large,** **golden Buddha statue** wearing **a golden** **crown** and holding a staff. The statue sits on a **wooden altar**, which is flanked by **two smaller** **deity statues ×2** and **a dark, intricately** **carved stone statue**. In front of the altar, a **smaller bronze Buddha statue** rests on a pedestal, with offerings of **fruit ×3** on **wooden** **trays ×3** placed before it. **A foreground altar** covered with **a white tablecloth** holds **several** **books ×4** and other small items. The entire scene is framed by **dark wooden panels ×6** and **two vertical red banners ×2** . On either side of the main altar are **potted plants ×3** with **vibrant purple orchids ×3** , and the altar is flanked by **two large, intricately carved** **wooden sculptures** resting on **dark, glossy** **stools ×2** .

**(c) SA­1B** **155 objs · 9 phrases**

**A grand, classical stone building** with a curved facade stands under a dramatic, overcast sky. The building's exterior is adorned with **numerous tall, cylindrical columns ×25** that support the upper levels. Atop the central section, **a prominent group of green** **patinated bronze statues ×6** , including a **winged figure**, are visible. The lower level of the facade features **a series of arched** **windows ×6** , many of which are covered by **dark wrought­iron grilles ×8** . **Several white** **stone statues ×7** are set into niches along the lower portion of the wall. **An orange** **rectangular banner** is displayed above a large arched entrance, and **a vertical white banner** hangs on the wall to the right.

**Figure 3 DenseWorld-v2 annotations.** Each phrase and its objects share one color; inline badges (×N) denote phrases linked to multiple objects.

## 4 Model Training and Evaluation

**Overview.** Our goal is a single deployable model that supports RES, GRES, MRRS, region captioning, dense grounded captioning, and general VQA through a shared object-token interface. We train the model in two stages (Fig. 4), using the frozen tokenizer described in Section 2. Stage 1 mid-trains the MLLM on DenseWorld-v2 with general VQA replay, establishing dense grounded generation and providing checkpoints for subsequent adaptation. Stage 2 begins with Joint SFT, a single run on the full task mixture from the Stage 1 checkpoint; it is the initialization of Stage 2b and the baseline in Table 5. Stage 2a constructs four task experts. Expert-SFT, a separate task-focused run used only as the reinforcement learning initialization, followed by segmentation RL produces the RES Expert for RES, GRES, and MRRS, while CycleGRPO \[106\] trains the REGC Expert. The DGC Expert provides dense, grounded generation supervision, and the VQA Expert provides general multimodal question-answering supervision. Stage 2b integrates these experts into one student. We call the supervised distillation of expert-generated responses that initializes the student Coldstart SFT, and then apply multi-teacher on-policy distillation (MOPD) with balanced expert contributions. We apply the full training framework to the 0.8B–27B dense models, and additionally mid-train a 35B-A3B mixture-of-experts (MoE) model with about 3B active parameters.

### 4.1 Stage 1: Mid-Training

Stage 1 teaches the MLLM to read and write object tokens at scale: it learns how object tokens relate to language, and how to organize many objects and their correspondences within one description. The resulting model initializes the grounded experts in Stage 2.

We extend the vocabulary with the D · K object tokens and two delimiters, \<|mt\_start|\> and \<|mt\_end|\>, adding 4,098 vocabulary entries. We initialize the new input embedding and output rows to match the norm of the original rows. In the input embedding and output matrices of dense models, we update the newly added vocabulary rows and freeze the original rows. Each grounded phrase is wrapped as \<p\> phrase \</p\>

## (a) Mid-training & initialization

## (b) Expert construction & cold-start

**Expert-SFT** ·  one run on a four-task mixture

## Base MLLM

**DenseWorld-v2** + general VQA replay

## π RES Expert

Dr.GRPO **RES / GRES / MRRS** **Expr:** “the fully visible zebra” **Out:** mask tokens → mask

## Mid-training

## Shared object-token

## Joint SFT

## interface

prompts accepted point box mask

Stage-1 mid-training checkpoint **Base model, same size** · aligned vocabulary

## Cold-start SFT

**SAM2 Encoder** · frozen

## π DGC Expert

Full FT **Dense Grounded Caption** “The Eiffel Tower **\[1\]** stands beside the river **\[2\]**, with boats **\[3\]** moored along the bank.”

## MOPD

RVQ ×2 · 2048 codes

## Final model

\<start\> a b \<end\> **SAM2 Decoder → mask**

SAMTok-v2

## (c) Expert-balanced MOPD

selected expert scores the same response cold-start student is the rollout policy

## Task label d

## RES / GRES / MRRS

## π REGC Expert

CycleGRPO **Region Caption** **In:** image + outlined region **Out:** “A white sports car with its headlights on.”

## REGC DGC

## VQA

## Expert

## Selector

## Cold-start SFT

expert generates response

## π VQA Expert

no fine-tuning **General VQA** **Q:** What gate range does the yellow sign show? **A:** X1-5

student trains on it

## Initialized student

πθ

**01 · On-Policy Rollout** **02 · Expert Feedback** **03 · Token Signal** **04 · Expert Balancing** **05 · Policy Update**

## Tokens yt

y1 y2 ... a b ...

## Token-level log-ratio

## Input x

## Student

## Student st

s1 s2 ... sa sb ...

## Expert et

e1 e2 ... ea eb ... st = log πθ(yt | x, y\<t), et = log πE,d(yt | x, y\<t) same response · expert frozen

per-token **Expert signal · no extra task**

y ∼πθ(·|x) on-policy sample

updated student → next rollout

Per-route token normalization

## Update student θ

## signal

policy-gradient step

## Equal-weight aggregation

objective DKL(πθ ǁ πE,d)

rt = et − st

L = (1/4) Σd Ld each Ld normalized by that route's

**SAMTok-v2**

effective response-token count

final model

## reward

**Figure 4** **Training pipeline of SAMTok-v2.** (a) Representation and SFT: discrete region tokens connect the MLLM to masks, and the MLLM proceeds from Stage 1 mid-training on dense grounded captions with VQA replay to Stage 2. (b) Expert policies to one student: Stage 2a builds four task experts, and a task label selects one expert per prompt, whose responses initialize the unified student by Cold-start SFT. (c) Multi-teacher on-policy distillation updates the student using token-level reverse-KL signals from task-selected experts.

and followed by one token group per referred object, \<|mt\_start|\> c1 c2 \<|mt\_end|\>. We freeze the tokenizer and precompute all object codes offline, so MLLM training never needs to run the tokenizer.

The grounded corpus comprises approximately 11.2M SA-1B DGCs from DenseWorld-v2 and 106K DGCs produced by the same engine on COCO \[40\], in the interleaved format above. We further mix in approximately 969K general VQA samples from Honey-Data-1M \[107\], about 8% of the 12.3M samples, so that mid-training does not erode general multimodal ability. We exclude all images used by our evaluation benchmarks, including the RefCOCO/+/g validation and test images, from the training data.

For dense models, we fine-tune the language backbone for one epoch with the vision encoder and projector frozen, packing samples into sequences of 5,120 tokens. The MoE variant uses ESFT \[84\] to update selected experts and shared language model components. All model sizes share this data mixture and object-token interface.

### 4.2 Stage 2a: Task Experts

Expert-SFT on segmentation, region captioning, DGC, and general VQA initializes the segmentation and region captioning policies. All four experts use the same frozen tokenizer and object-token vocabulary.

**RES Expert.** Following Dr. GRPO \[48\], we jointly optimize RES, GRES, and MRRS. Rewards use decodedmask IoU for examples with targets and correct rejection for no-target GRES.

**REGC Expert.** We train the region captioning policy with CycleGRPO \[106\] on full images and region crops. The model localizes its generated description in the same image and receives a reward based on the recovered mask’s overlap with the target.

**DGC Expert.** The expert generates dense captions with object tokens for each region linked to a phrase.

We use the corresponding same-size base model \[65, 66\] with an aligned vocabulary to **VQA Expert.** supervise general visual question answering.

### 4.3 Stage 2b: Multi-Teacher On-Policy Distillation

We use multi-teacher on-policy distillation (MOPD) \[50\] to integrate the four task experts into a single student. Each expert supervises the student’s generated responses for its corresponding tasks, transferring segmentation, region captioning, dense grounded captioning, and general VQA capabilities into one model.

**Cold-start SFT.** Starting from the Joint SFT model, we first perform supervised distillation using responses generated by the four experts. We sample approximately 20K prompts per expert, covering RES, GRES, MRRS, region captioning, DGC, and general VQA, and ask the corresponding expert to generate each response. The resulting approximately 80K examples provide the Cold-start SFT initialization for subsequent MOPD. Training uses the expert-generated responses as targets, with loss applied only to the final response and its end token. Earlier conversation turns and reference regions remain part of the input context.

MOPD uses approximately 100K prompts: 15K RES, 24K **Training prompts and expert routing.** GRES, 30K MRRS, 16K region captioning, 6K general VQA, and 9K DGC prompts. Region captioning prompts include both full-image and crop-based inputs, while DGC prompts cover both COCO and SA-1B images. Each prompt carries a task label that selects the corresponding teacher. The RES Expert supervises RES, GRES, and MRRS; the REGC Expert supervises region captioning; the DGC Expert supervises dense grounded captioning; and the VQA Expert supervises general visual question answering. Task labels select teachers during training only.

**On-policy expert supervision.** For an input x, the student policy πθ samples a response y. The selected expert πEd evaluates the same response continuation and provides token-level feedback on the states the student visits. All expert parameters remain frozen. For each sampled token yt, the distillation signal is the difference rt = log πEd(yt | x, y\<t) −log πθ(yt | x, y\<t) between the expert’s and student’s log probabilities. We use this signal in a policy gradient update targeting the reverse KL divergence from the student to the selected expert. We use no additional task-specific reward during distillation, so textual answers and object token outputs follow the same training procedure.

**Expert-balanced optimization.** Response lengths vary substantially across tasks: segmentation often produces short object token sequences, whereas region captioning, DGC, and VQA generate longer textual responses. A global token average would therefore assign greater weight to expert routes with more response tokens. We group the distillation loss by the four expert routes, with RES, GRES, and MRRS sharing the segmentation route. We normalize each route-specific loss by the corresponding number of supervised response tokens and combine the four normalized losses with equal weights. This balances expert contributions regardless of prompt count or response length.

### 4.4 Benchmarks: Re-RES and DGC-Bench

**Re-RES.** Referring segmentation evaluates whether a predicted mask matches the object specified by an expression. Incorrect or ambiguous expressions and imprecise reference masks can therefore confound model evaluation. We construct Re-RES by revising both annotations on the validation splits of RefCOCO \[95\], RefCOCO+ \[95\], and RefCOCOg \[51\]. Our Re-Refer pipeline checks expressions against the image and target mask, flagging *13.5%* as incorrect or ambiguous. It retains valid expressions and minimally rewrites flagged ones, accepting a rewrite only when both the expression judge and a separate verifier assess it as correct. We replace the original reference masks with the corresponding COCONut \[19\] masks and remove samples without a match. The resulting benchmark contains 21.7K expressions, including 1.4K accepted rewrites. All models are evaluated on the same retained samples. See Appendix C.2 for construction details.

**DGC-Bench.** Sparse grounded caption references may omit visible objects, causing correct predictions to receive no credit or be counted as false positives. Following GCG \[67\], we evaluate on the same 300 SA-1B \[33\] and 300 COCO \[40\] images. Our data engine provides dense captions, object masks, category labels, and phrase-to-object links. We retain the full annotated object pool, including objects absent from the reference caption. Grounding evaluation requires semantically compatible phrases and mask IoU ≥0.5, using union masks for phrases referring to multiple objects. Grounded recall (GR) measures the fraction of distinct reference object sets recovered. We use GR as the primary metric because it measures how completely a model grounds the reference objects with compatible descriptions. Grounding precision (P) checks the validity of predicted groundings, including additional objects verified against the full object pool, while mean matched-mask IoU (mIoU) measures localization accuracy. Independently of mask accuracy, caption coverage (Cov) measures the reference content mentioned in the prediction, and caption correctness (Corr) measures the fraction of generated claims supported by the annotations. These complementary metrics assess errors that GR alone does not capture. See Appendix C.4 for metric definitions and evaluation details.

SA-1B COCO SAMTok-v2 Qwen backbone

Grounded recall (%)

Mean VQA (%)

Grounded recall (%)

Mean VQA (%)

![Equation 1](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-01.png)

Data fraction at 4B (%)

Data fraction at 4B (%)

Model size (B)

Model size (B)

**Figure 5** **Mid-training scaling.** Runs use one epoch with fixed mixture proportions. Dashed lines show the corresponding Qwen backbones. The 35B point denotes 35B-A3B, trained with ESFT \[84\] at 5×10−5.

## 5 Experiments

### 5.1 Evaluation Protocol

**Referring segmentation.** We report mean gIoU over eight official splits of RefCOCO \[95\], RefCOCO+ \[95\], and RefCOCOg \[51\]. Re-RES uses three validation splits with repaired expressions and COCONut \[19\] masks, comprising 21,702 expressions after filtering.

**Dense grounded captioning.** We evaluate on 300 images each from SA-1B \[33\] and COCO \[40\], and report mean grounded recall across the two subsets, counting each distinct reference object set once. Inputs are capped at 2,048 visual tokens, and masks are resized to a common grid with a longest side of 384 pixels.

**Other tasks.** GRES averages gIoU over three gRefCOCO \[42\] splits. MRRS averages gIoU over three SegLLM \[82\] datasets and one to five turns of reference mask history. REGC averages positive and negative question scores on DLC-Bench \[39\], with the full image and a region crop as input. VQA averages DocVQA \[52\], MMBench \[45\], MME \[22\], MMMU \[99\], RealWorldQA \[87\], and SEED-Bench \[37\].

### 5.2 Main Results

**Tokenizer reconstruction.** We evaluate reconstruction on 5,000 masks from five datasets using mask centroids as points and tight bounding boxes (Tab. 1). At the same two-token budget, SAMTok-v2 substantially improves reconstruction from sparse prompts, increasing point-prompt IoU from 5.6 to 62.6. Box and mask inputs also improve, while reconstruction with combined box-and-mask inputs remains comparable to SAMTok \[112\].

**Table 1** **Tokenizer reconstruction.** Mask IoU (%) with

Tokenizer P B M P+B P+M B+M

SAMTok \[112\] 5.6 12.3 22.7 14.8 40.6 71.2 SAMTok-v2 62.6 67.7 70.9 69.6 71.9 71.8

**Mid-training scaling.** Increasing the training data improves grounded recall by 11.0 points on SA-1B \[33\] and 7.5 points on COCO \[40\], while mean VQA remains stable (Fig. 5). The gains mainly come from higher coverage and grounding precision, with little change in matched-mask IoU. Scaling the model beyond 4B yields limited further gains in grounded recall, while general VQA improves up to 9B and is flat beyond it.

**Comparison with existing methods.** SAMTok-v2 achieves the highest GRES, MRRS, DGC, and REGC scores among the methods in Tab. 2. The largest gain is on DGC-Bench, where SAMTok-v2 4B reaches 65.5 grounded recall, compared with 28.4 for the original SAMTok \[112\] 4B checkpoint. At the same model size, it also improves GRES by 8.2 points and REGC by 6.3 points, while maintaining comparable performance on official RES and Re-RES. These gains are achieved within a single checkpoint that retains general multimodal ability, with mean VQA scores within 0.5 points of the corresponding Qwen3.5 \[65\] backbones at both 4B and 9B.

**Table 2 Comparison with existing methods.** Each task reports the arithmetic mean across its datasets, splits, or settings (0–100).

## Average scores

Method Scale RES Re-RES GRES MRRS DGC REGC VQA gIoU gIoU gIoU gIoU GR Score Score **# datasets**

SAMTok \[112\]o 4B 78.7 85.4 71.3 80.6 28.4 62.3 76.6 SAMTok \[112\]u 4B 0.0 0.0 38.3 34.6 0.0 64.7 33.8 SAMTok \[112\]u+g 4B 81.5 86.9 74.1 81.8 29.3 16.4 32.4 SAMTok \[112\]o 8B 79.5 86.1 72.0 81.3 31.7 63.2 76.6 Sa2VA \[96\] 4B 80.2 85.8 39.4 75.5 28.8 46.7 63.6 Sa2VA \[96\] 8B 80.9 86.6 39.0 76.5 26.5 42.6 71.9 HiMTok \[80\] 8B 76.5 80.2 58.9 11.7 – 35.3 36.4 STAMP \[43\] 2B 80.3 87.5 36.3 11.8 – 38.9 64.5 Qwen3.5 \[65\] 4B – – – – – 53.4 79.6 Qwen3.5 \[65\] 9B – – – – – 52.5 80.8

SAMTok-v2 0.8B 75.2 82.2 74.4 78.2 59.7 59.2 63.9 2B 77.1 83.9 79.3 80.4 62.2 60.8 73.0 4B 78.4 85.0 79.5 81.7 65.5 68.6 79.1 9B 79.2 85.8 80.5 82.3 64.8 64.9 80.7 27B 79.7 86.2 81.6 83.1 65.6 68.3 80.4

o: original; u: understanding; u+g: understanding + generation.

**Table 3 Tokenizer design ablations with mask inputs.** Bold indicates the default configuration.

**(a) Codebook size** K (T=2, D=2)

IoU ↑ Boundary-F ↑ Varied parameter Value

IoU ↑ Boundary-F ↑

![Equation 2](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-02.png)

![Equation 3](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-03.png)

256 69.1 85.0 69.8 85.6 70.5 86.4 **2048** **70.9** **86.7** 71.0 86.8

![Equation 4](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-04.png)

### 5.3 Ablation Study

**(b) Region queries** T **and depth** D

69.8 85.6 69.5 85.2 69.8 85.8

**70.9** **86.7** 73.1 89.5

**Tokenizer design.** We vary the number of region queries T, quantization depth D, and codebook size K with mask inputs (Tab. 3). Increasing the codebook size yields diminishing returns, while adding region queries provides no improvement. Increasing the representation from two to four code tokens improves reconstruction IoU by 2.2 points, at the cost of doubling the sequence length per object. We use two queries, two code tokens, and 2,048 entries per codebook to balance reconstruction quality and sequence length.

**Expert training.** Joint reinforcement learning (RL) with Dr. GRPO \[48\] consistently improves all segmentation tasks across model scales, with the most pronounced gain on GRES (Tab. 4). Rather than altering single-target mask quality, RL primarily teaches the policy when to abstain: validation no-target accuracy rises by 18.8 points at 4B while target-present accuracy remains at 99.6%, and multi-round localization (MRRS) improves in tandem. For the REGC Expert, optimization with CycleGRPO \[106\] improves DLC-Bench \[39\] scores across all scales under both full-image and zoom-in settings. Requiring generated descriptions to re-localize the target region simultaneously rewards distinctive object attributes on positive questions and penalizes unsupported claims on negative questions.

**Expert distillation.** Disentangling the two post-training stages at 4B reveals their complementary roles (Tab. 5). Offline initialization on expert responses (Cold-start SFT) suffices to transfer short, discrete masktoken predictions, capturing nearly all of the 5.7-point GRES gain, but leaves open-ended region captioning unchanged and slightly degrades DGC grounded recall. Subsequent multi-teacher on-policy distillation (MOPD) \[50\] with token-normalized gradient balancing resolves this trade-off: supervising the student on its own rollouts improves REGC by 3.8 points and restores DGC while preserving segmentation and VQA

**Table 4** **Task experts before and after RL across model scales.** RES, Re-RES, GRES, and MRRS report mean gIoU; N-acc is no-target accuracy on GRES val; Full and Zoom are DLC-Bench \[39\] full-image and zoom-in average scores. Bold marks the better stage at each scale.

RES Expert (Dr. GRPO) REGC Expert

Scale Stage RES Re-RES GRES N-acc MRRS Full Zoom

0.8B Expert-SFT 75.3 82.2 70.1 62.3 78.3 55.3 56.4 **75.7** **82.6** **78.1** **86.5** **78.7** **56.3** **62.3** RL 2B Expert-SFT 77.1 84.1 73.2 69.3 79.7 63.8 64.4 **77.5** **84.3** **80.5** **93.8** **79.9** **65.4** **67.3** RL 4B Expert-SFT 78.6 85.6 74.5 71.5 80.3 62.3 70.4 **79.1** **85.8** **81.3** **90.3** **81.4** **67.0** **72.6** RL 9B Expert-SFT 79.2 86.0 73.8 69.0 81.6 61.2 67.6 **79.6** **86.3** **80.7** **88.2** **81.9** **63.0** **71.5** RL 27B Expert-SFT 79.7 86.4 72.1 63.1 83.2 62.6 70.7 **80.1** **86.6** **82.8** **92.3** **83.4** **65.7** **72.8** RL

**Table 5** **Expert distillation across model scales.** We compare Joint SFT with the unified student after Coldstart SFT and MOPD \[50\]. Bold marks the best stage at each scale.

Scale Stage Re-RES GRES MRRS REGC DGC VQA

**78.3** **65.3** 0.8B Joint SFT 81.9 72.0 56.2 59.5 **82.2** **74.4** **59.2** **59.7** + MOPD 78.2 63.9 **83.9** **62.8** 2B Joint SFT 70.2 80.1 59.7 72.8 **83.9** **79.3** **80.4** **60.8** **73.0** + MOPD 62.2 4B Joint SFT 85.2 73.8 80.8 64.8 65.2 77.9 **85.6** **81.9** + Cold-start 79.4 64.8 62.5 78.8 **79.5** **68.6** **65.5** **79.1** + MOPD 85.0 81.7 **66.1** 9B Joint SFT 85.7 74.5 81.8 64.5 80.4 **85.8** **80.5** **82.3** **64.9** **80.7** + MOPD 64.8 **66.8** 27B Joint SFT 86.1 77.1 83.0 61.6 79.8 **86.2** **81.6** **83.1** **68.3** **80.4** + MOPD 65.6

performance. Across all five scales, MOPD consistently consolidates the experts’ GRES and REGC gains into a single checkpoint without eroding Re-RES or MRRS, while maintaining general VQA from 2B upward; only the 0.8B student shows a slight VQA drop, reflecting the backbone capacity needed to absorb multiple specialists without interference. We further ablate the MOPD prompt data mixture in Appendix D.3.

### 5.4 Benchmark Validation

In a blinded human audit of 300 samples, **Re-Refer.** rewriting reduces the error rate of flagged expressions from 71.6% to 15.2% (p \< 10−8), and rejected expressions are erroneous more often than retained ones (41.3% vs. 13.8%). A blinded review by Claude Opus 5.5 \[2\] on the same samples reaches the same conclusions (52.4% to 2.2% after rewriting; 37.2% vs. 0.0% for rejected and retained expressions). Holding masks fixed, repaired expressions raise gIoU by 9.8–13.8 points for every evaluated model on the rewritten examples (Tab. 6). Original and COCONut \[19\] masks both identify the target, and COCONut masks follow object boundaries more closely (see Appendix D.4).

**Table 6** **Effect of expression repair on the same** **1,426 rewritten examples.** Scores are gIoU. Each pair holds the mask source fixed.

Original masks COCONut \[19\]

Model Orig. Rep. Orig. Rep.

SAMTok \[112\] 4B 71.7 82.8 73.8 85.0 Sa2VA \[96\] 8B 74.1 84.3 75.8 85.9 HiMTok \[80\] 8B 66.6 80.5 66.3 79.9 STAMP \[43\] 2B 74.4 83.9 77.4 87.2 4B RES Expert 70.1 83.9 72.3 86.1

**DGC metric sensitivity.** We apply controlled perturbations to 4B Joint SFT outputs to test whether the metrics detect grounding and caption errors (Tab. 7). Shuffling masks reduces grounded recall by 47.3 points, while GCG AP50 \[67\] remains unchanged. Appending false statements lowers caption correctness while leaving grounded recall unchanged, supporting the use of both metrics to assess grounded captions.

**Table 7** **DGC metric evaluation.** (a) Score changes in percentage points under controlled perturbations. (b) Spearman correlation (ρ) and mean within-image Kendall correlation (τ) with blinded model reviews. A dash indicates that correctness was not rescored.

## (a) DGC versus GCG

## (b) Agreement with blinded reviews

DGC GCG Agreement Perturbation Metric Review

GR P Corr AP50 gRec

![Equation 5](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-05.png)

−18.0 −2.2 −7.3 Delete groundings 0.0 – GR Overall 0.66 0.89 −47.3 −43.9 −9.5 Shuffle masks – 0.0 Cov Coverage 0.76 0.93 −3.0 Add valid objects +7.6 +5.8 – +1.0 P Grounding 0.29 0.42 −18.5 Add false statements 0.0 0.0 0.0 0.0 Corr Correctness 0.41 0.40

**(a) SAMTok­v2 4B** **20 phrases**

**(b) SAMTok 4B** **4 phrases**

**(a) SAMTok­v2 4B** 20 grounded phrases (full caption)

**A vintage two­tone Volkswagen van** is **parked on a lush green lawn** **under an overcast sky**. The van features a creamcolored lower body and a brown upper section, with **a large, beige Volkswagen logo** centered on the front. **It has two large round headlights** and **two smaller yellow fog** **lights mounted on the front bumper**. **A black license plate** reading "M 7889" is attached to the bumper, which **also has two amber lights**. **The** **split windshield is equipped with two wipers**, **and two round side­view** **mirrors** extend from the sides. In the background, **a woman in a black top** and **white shorts** stands **on the grass, while a man in a green shirt** is visible to the left. Further back, a **large building with a striped facade** and **another building** with **a sign for "Setia City"** can be seen.

**(c) Sa2VA 4B** **5 phrases**

**(b) SAMTok 4B** 4 grounded phrases

**a man in a green shirt and black shorts** is standing on **a green field in front of a building**. a **woman in a white skirt is standing in front of a** **building**. **a brown and white van is parked on the** **grass**.

**(c) Sa2VA 4B** 5 grounded phrases

**A vintage Volkswagen bus** is parked on **a grassy** **field**, surrounded by **people**, **buildings**, and a **cloudy sky**.

**Figure 6** **Dense grounded captioning comparison on SA-1B (DGC-Bench).** Top: predicted masks of SAMTok-v2 4B, SAMTok \[112\] 4B, and Sa2VA \[96\] 4B on the same image. Bottom: full generated captions, where each phrase shares the color of its predicted mask.

In a blinded model review of 160 outputs on 40 images, grounded recall correlates with overall annotation quality (Spearman ρ = 0.66) (see Appendix D.4).

### 5.5 Qualitative Results

Figure 6 illustrates a dense grounded captioning comparison against SAMTok \[112\] 4B and Sa2VA \[96\] 4B on DGC-Bench. SAMTok-v2 grounds fine-grained object parts and surrounding elements (such as headlights, fog lights, wipers, mirrors, license plate, background people, and buildings), averaging 12.7 grounded phrases per image across the 300 SA-1B test images versus 4.6 for SAMTok and 5.6 for Sa2VA. Further dense grounded captioning examples, region captioning, MRRS, no-target GRES, Re-Refer repairs, tokenizer reconstructions, and failure cases are provided in Appendix F.

## 6 Conclusion

The SAMTok-v2 object tokenizer encodes regions specified by points, boxes, or masks as two object tokens, and the MLLM decodes generated tokens into masks. Mid-training on DenseWorld-v2 expands grounded coverage. Expert distillation improves generalized segmentation and region captioning within one 4B checkpoint while retaining an average VQA score within 0.5 points of the backbone. Re-Refer evaluates referring segmentation with repaired expressions, and our DGC benchmark scores phrase-to-mask grounding and caption correctness separately. The codebase, model weights (0.8B–27B), DenseWorld-v2 dataset, and Re-RES and DGC-Bench benchmarks are available on our project page.

## Contributors

**Model and Infra:** Haobo Yuan, Yueyi Sun, Yujing Wang, Ceyuan Yang, Haodong Duan, Xin Zhang, Ming Zeng, Cheng Chen, Guangcan Mai, Lu Qi, Yunhai Tong, Zhuochen Wang, Bingyue Peng, Ming-Hsuan Yang, Xiangtai Li.

**Data and Benchmark:** Tao Zhang, Yikang Zhou, Yuhao Wang, Haochen Wang, Jiacong Wang, Qingyu Shi, Dengxian Gong, Zhengdong Hu, Yuanzheng Wu.

## References

\[1\] Huan ang Gao, Haohan Chi, Yong Yan, Shiyuan Feng, Hanlin Wu, Zheng Jiang, Bingxiang He, Wei-Ying Ma, Ya-Qin Zhang, and Hao Zhou. Open-MOPD: Diagnosing and Fixing Capability Imbalance in Multi-Teacher On-Policy Distillation. arXiv preprint arXiv:2608.19098, 2026.

\[2\] Anthropic. Claude Opus 5.5. https://platform.claude.com/docs/en/models/opus-5-5/overview, 2026.

\[3\] Jinze Bai, Shuai Bai, Shusheng Yang, Shijie Wang, Sinan Tan, Peng Wang, Junyang Lin, Chang Zhou, and Jingren Zhou. Qwen-VL: A versatile vision-language model for understanding, localization, text reading, and beyond. arXiv preprint arXiv:2308.12966, 2023.

\[4\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, et al. Qwen3-VL technical report. arXiv preprint arXiv:2511.21631, 2025.

\[5\] Shuai Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Sibo Song, Kai Dang, Peng Wang, Shijie Wang, Jun Tang, et al. Qwen2.5-VL technical report. arXiv preprint arXiv:2502.13923, 2025.

\[6\] Dexian Cai, Xiaocui Yang, Yongkang Liu, Daling Wang, Shi Feng, Yifei Zhang, and Soujanya Poria. Pixel-level

reasoning segmentation via multi-turn conversations. In ACL, 2025.

\[7\] Mu Cai, Haotian Liu, Dennis Park, Siva Karthik Mustikovela, Gregory P. Meyer, Yuning Chai, and Yong Jae Lee. ViP-LLaVA: Making large multimodal models understand arbitrary visual prompts. In CVPR, 2024.

\[8\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoubhik Debnath, Ronghang Hu, Didac Suris, Chaitanya Ryali, Kalyan Vasudev Alwala, et al. SAM 3: Segment anything with concepts. In ICLR, 2026.

\[9\] Jun Chen, Deyao Zhu, Xiaoqian Shen, Xiang Li, Zechun Liu, Pengchuan Zhang, Raghuraman Krishnamoorthi, Vikas Chandra, Yunyang Xiong, and Mohamed Elhoseiny. MiniGPT-v2: Large language model as a unified interface for vision-language multi-task learning. arXiv preprint arXiv:2310.09478, 2023.

\[10\] Keqin Chen, Zhao Zhang, Weili Zeng, Richong Zhang, Feng Zhu, and Rui Zhao. Shikra: Unleashing Multimodal LLM’s Referential Dialogue Magic. arXiv preprint arXiv:2306.15195, 2023.

\[11\] Ting Chen, Saurabh Saxena, Lala Li, David J. Fleet, and Geoffrey Hinton. Pix2Seq: A language modeling framework for object detection. In ICLR, 2022.

\[12\] Bowen Cheng, Ishan Misra, Alexander G. Schwing, Alexander Kirillov, and Rohit Girdhar. Masked-attention Mask Transformer for Universal Image Segmentation. In CVPR, 2022.

\[13\] Long Cheng, Jiafei Duan, Yi Ru Wang, Haoquan Fang, Boyang Li, Yushan Huang, Elvis Wang, Ainaz Eftekhar, Jason Lee, Wentao Yuan, Rose Hendrix, Noah A. Smith, Fei Xia, Dieter Fox, and Ranjay Krishna. PointArena: Probing multimodal grounding through language-guided pointing. arXiv preprint arXiv:2505.09990, 2025.

\[14\] Marius Cordts, Mohamed Omran, Sebastian Ramos, Timo Rehfeld, Markus Enzweiler, Rodrigo Benenson, Uwe Franke, Stefan Roth, and Bernt Schiele. The cityscapes dataset for semantic urban scene understanding. In CVPR, 2016.

\[15\] Ming Dai, Wenxuan Cheng, Jiang-Jiang Liu, Sen Yang, Wenxiao Cai, Yanpeng Sun, and Wankou Yang. DeRIS: Decoupling perception and cognition for enhanced referring image segmentation through loopback synergy. In ICCV, 2025.

\[16\] Alaa Dalaq and Muzammil Behzad. Deformable attentive visual enhancement for referring segmentation using vision-language model. arXiv preprint arXiv:2505.19242, 2025.

\[17\] Mostafa Dehghani, Basil Mustafa, Josip Djolonga, Jonathan Heek, Matthias Minderer, Mathilde Caron, Andreas Steiner, Joan Puigcerver, Robert Geirhos, Ibrahim Alabdulmohsin, Avital Oliver, Piotr Padlewski, Alexey Gritsenko, Mario Lučić, and Neil Houlsby. Patch n’ pack: NaViT, a vision transformer for any aspect ratio and resolution. In NeurIPS, 2023.

\[18\] Matt Deitke, Christopher Clark, Sangho Lee, Rohun Tripathi, Yue Yang, Jae Sung Park, Mohammadreza Salehi, Niklas Muennighoff, et al. Molmo and PixMo: Open weights and open data for state-of-the-art vision-language models. In CVPR, 2025.

\[19\] Xueqing Deng, Qihang Yu, Peng Wang, Xiaohui Shen, and Liang-Chieh Chen. COCONut: Modernizing COCO segmentation. In CVPR, 2024.

\[20\] Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In NAACL-HLT, 2019.

\[21\] Haodong Duan, Junming Yang, Yuxuan Qiao, Xinyu Fang, Lin Chen, Yuan Liu, Xiaoyi Dong, Yuhang Zang, Pan Zhang, Jiaqi Wang, Dahua Lin, and Kai Chen. VLMEvalKit: An Open-Source Toolkit for Evaluating Large Multi-Modality Models. In ACM MM, 2024.

\[22\] Chaoyou Fu, Peixian Chen, Yunhang Shen, Yulei Qin, Mengdan Zhang, Xu Lin, Jinrui Yang, Xiawu Zheng, Ke Li, Xing Sun, Yunsheng Wu, Rongrong Ji, Caifeng Shan, and Ran He. MME: A Comprehensive Evaluation Benchmark for Multimodal Large Language Models. In NeurIPS, 2025.

\[23\] Google. Gemini 3.5: Frontier intelligence with action. https://blog.google/innovation-and-ai/ models-and-research/gemini-models/gemini-3-5/, 2026.

\[24\] Google. Gemini Developer API pricing. https://ai.google.dev/gemini-api/docs/pricing, 2026.

\[25\] Google. Image understanding: Object detection. https://ai.google.dev/gemini-api/docs/ image-understanding, 2026.

\[26\] Google DeepMind. Gemini 3.1 Pro model card. https://deepmind.google/models/model-cards/

gemini-3-1-pro/, 2026.

\[27\] Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. The Llama 3 herd of models. arXiv preprint arXiv:2407.21783, 2024.

\[28\] Agrim Gupta, Piotr Dollár, and Ross Girshick. LVIS: A dataset for large vocabulary instance segmentation. In

CVPR, 2019.

\[29\] Xinyu Huang, Yi-Jie Huang, Youcai Zhang, Weiwei Tian, Rui Feng, Yuejie Zhang, Yanchun Xie, Yaqian Li, and Lei Zhang. Open-set image tagging with multi-grained text supervision. In ACM MM, 2025.

\[30\] Liu Kaiyuan, Zhuang Ziyuan, Ma Haoxuan, Gu Yannian, Song Mingfei, Weng Rongxiang, and Ye Jieping. A Fisher-Geometric View of Multi-Teacher On-Policy Distillation. arXiv preprint arXiv:2610.26525, 2026.

\[31\] Aishwarya Kamath, Mannat Singh, Yann LeCun, Gabriel Synnaeve, Ishan Misra, and Nicolas Carion. MDETR: Modulated detection for end-to-end multi-modal understanding. In ICCV, 2021.

\[32\] Sahar Kazemzadeh, Vicente Ordonez, Mark Matten, and Tamara L. Berg. ReferItGame: Referring to objects in photographs of natural scenes. In EMNLP, 2014.

\[33\] Alexander Kirillov, Eric Mintun, Nikhila Ravi, Hanzi Mao, Chloe Rolland, Laura Gustafson, Tete Xiao, Spencer Whitehead, Alexander C Berg, Wan-Yen Lo, Piotr Dollár, and Ross Girshick. Segment anything. In ICCV, 2023.

\[34\] Xin Lai, Zhuotao Tian, Yukang Chen, Yanwei Li, Yuhui Yuan, Shu Liu, and Jiaya Jia. LISA: Reasoning segmentation via large language model. In CVPR, 2024.

\[35\] Mengcheng Lan, Chaofeng Chen, Yue Zhou, Jiaxing Xu, Yiping Ke, Xinjiang Wang, Litong Feng, and Wayne Zhang. Text4Seg: Reimagining image segmentation as text generation. In ICLR, 2025.

\[36\] Doyup Lee, Chiheon Kim, Saehoon Kim, Minsu Cho, and Wook-Shin Han. Autoregressive Image Generation using Residual Quantization. In CVPR, 2022.

\[37\] Bohao Li, Yuying Ge, Yixiao Ge, Guangzhi Wang, Rui Wang, Ruimao Zhang, and Ying Shan. SEED-Bench: Benchmarking Multimodal Large Language Models. In CVPR, 2024.

\[38\] Xiangtai Li, Tao Zhang, Yanwei Li, Haobo Yuan, Shihao Chen, Yikang Zhou, Jiahao Meng, Yueyi Sun, Shilin Xu, Lu Qi, Tianheng Cheng, Yi Lin, Zilong Huang, Wenhao Huang, Jiashi Feng, and Guang Shi. DenseWorld-1M: Towards Detailed Dense Grounded Caption in the Real World. arXiv preprint arXiv:2506.24102, 2025.

\[39\] Long Lian, Yifan Ding, Yunhao Ge, Sifei Liu, Hanzi Mao, Boyi Li, Marco Pavone, Ming-Yu Liu, Trevor Darrell, Adam Yala, and Yin Cui. Describe anything: Detailed localized image and video captioning. In ICCV, 2025.

\[40\] Tsung-Yi Lin, Michael Maire, Serge Belongie, James Hays, Pietro Perona, Deva Ramanan, Piotr Dollár, and C. Lawrence Zitnick. Microsoft COCO: Common objects in context. In ECCV, 2014.

\[41\] Weifeng Lin, Xinyu Wei, Ruichuan An, Tianhe Ren, Tingwei Chen, Renrui Zhang, Ziyu Guo, Wentao Zhang, Lei Zhang, and Hongsheng Li. Perceive Anything: Recognize, explain, caption, and segment anything in images and videos. In NeurIPS, 2025.

\[42\] Chang Liu, Henghui Ding, and Xudong Jiang. GRES: Generalized referring expression segmentation. In CVPR, 2023.

\[43\] Jiazhen Liu, Mingkuan Feng, and Long Chen. Better, stronger, faster: Tackling the trilemma in MLLM-based segmentation with simultaneous textual mask prediction. In CVPR, 2026.

\[44\] Jiazhen Liu, Mingkuan Feng, and Long Chen. Better, stronger, faster, and broader: Structured all-mask prediction for MLLM-based segmentation. arXiv preprint arXiv:2608.02791, 2026.

\[45\] Yuan Liu, Haodong Duan, Yuanhan Zhang, Bo Li, Songyang Zhang, Wangbo Zhao, Yike Yuan, Jiaqi Wang, Conghui He, Ziwei Liu, Kai Chen, and Dahua Lin. MMBench: Is Your Multi-modal Model an All-around Player? In ECCV, 2024.

\[46\] Yuqi Liu, Bohao Peng, Zhisheng Zhong, Zihao Yue, Fanbin Lu, Bei Yu, and Jiaya Jia. Seg-Zero: Reasoning-chain guided segmentation via cognitive reinforcement. In ICLR, 2026.

\[47\] Yuqi Liu, Tianyuan Qu, Zhisheng Zhong, Bohao Peng, Shu Liu, Bei Yu, and Jiaya Jia. VisionReasoner: Unified

reasoning-integrated visual perception via reinforcement learning. In ICLR, 2026.

\[48\] Zichen Liu, Changyu Chen, Wenjun Li, Penghui Qi, Tianyu Pang, Chao Du, Wee Sun Lee, and Min Lin. Understanding R1-Zero-like training: A critical perspective. In COLM, 2025.

\[49\] Timo Lüddecke and Alexander S Ecker. Image segmentation using text and image prompts. In CVPR, 2022.

\[50\] Wenhan Ma, Jianyu Wei, Liang Zhao, Hailin Zhang, Bangjun Xiao, Lei Li, Qibin Yang, Bofei Gao, Yudong Wang, Rang Li, Jinhao Dong, Zhifang Sui, and Fuli Luo. MOPD: Multi-teacher on-policy distillation for capability integration in LLM post-training. arXiv preprint arXiv:2606.30406, 2026.

\[51\] Junhua Mao, Jonathan Huang, Alexander Toshev, Oana Camburu, Alan Yuille, and Kevin Murphy. Generation and comprehension of unambiguous object descriptions. In CVPR, 2016.

\[52\] Minesh Mathew, Dimosthenis Karatzas, and C. V. Jawahar. DocVQA: A Dataset for VQA on Document Images. In WACV, 2021.

\[53\] Mistral AI. Mistral Medium 3.5. https://docs.mistral.ai/models/mistral-medium-3-5-26-04, 2026.

\[54\] E-Ro Nguyen, Hieu Le, Dimitris Samaras, and Michael S Ryoo. Phrase-instance alignment for generalized referring segmentation. In CVPR Workshops, 2026.

\[55\] OpenAI. GPT-4o mini: Advancing cost-efficient intelligence. https://openai.com/index/ gpt-4o-mini-advancing-cost-efficient-intelligence/, 2024.

\[56\] OpenAI. Introducing GPT-5.2. https://openai.com/index/introducing-gpt-5-2/, 2025.

\[57\] Arjun Panickssery, Samuel R. Bowman, and Shi Feng. LLM evaluators recognize and favor their own generations. In NeurIPS, 2024.

\[58\] Zhiliang Peng, Wenhui Wang, Li Dong, Yaru Hao, Shaohan Huang, Shuming Ma, and Furu Wei. Kosmos-2: Grounding multimodal large language models to the world. In ICLR, 2024.

\[59\] Sara Pieri, Evangelos Kazakos, Shizhe Chen, Josef Sivic, and Cordelia Schmid. PANORAMA: Panoptic grounded captioning via mask proposal selection. arXiv preprint arXiv:2609.19143, 2026.

\[60\] Bryan A. Plummer, Liwei Wang, Chris M. Cervantes, Juan C. Caicedo, Julia Hockenmaier, and Svetlana Lazebnik. Flickr30k Entities: Collecting Region-to-Phrase Correspondences for Richer Image-to-Sentence Models. In ICCV, 2015.

\[61\] Shraman Pramanick, Guangxing Han, Rui Hou, Sayan Nag, Ser-Nam Lim, Nicolas Ballas, Qifan Wang, Rama Chellappa, and Amjad Almahairi. Jack of all tasks, master of many: Designing general-purpose coarse-to-fine vision-language model. In CVPR, 2024.

\[62\] Lu Qi, Jason Kuen, Tiancheng Shen, Jiuxiang Gu, Wenbo Li, Weidong Guo, Jiaya Jia, Zhe Lin, and Ming-Hsuan Yang. High quality entity segmentation. In ICCV, 2023.

\[63\] Rui Qian, Chuanhang Deng, Qiang Huang, Jian Xiong, Mingxuan Li, Yingbo Zhou, Wei Zhai, Jintao Chen, and Dejing Dou. AnchorSeg: Language grounded query banks for reasoning segmentation. In ACL, 2026.

\[64\] Zishen Qu, Xuesong Li, Hongwei Kang, Haijian Gu, Quan Meng, Tianrui Niu, Xin Yang, and Ruidong Pan. From diffusion to rectified flow: Rethinking text-based segmentation. In ICMR, 2026.

\[65\] Qwen Team. Qwen3.5: Towards native multimodal agents. https://qwen.ai/blog?id=qwen3.5, 2026.

\[66\] Qwen Team. Qwen3.8-Max: A new bar for coding and cowork. https://qwen.ai/blog?id=qwen3.8, 2026.

\[67\] Hanoona Rasheed, Muhammad Maaz, Sahal Shaji, Abdelrahman Shaker, Salman Khan, Hisham Cholakkal, Rao M Anwer, Eric Xing, Ming-Hsuan Yang, and Fahad S Khan. GLaMM: Pixel grounding large multimodal model. In CVPR, 2024.

\[68\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr, Roman Rädle, Chloe Rolland, Laura Gustafson, Eric Mintun, Junting Pan, Kalyan Vasudev Alwala, Nicolas Carion, Chao-Yuan Wu, Ross Girshick, Piotr Dollár, and Christoph Feichtenhofer. SAM 2: Segment anything in images and videos. In ICLR, 2025.

\[69\] Zhongwei Ren, Zhicheng Huang, Yunchao Wei, Yao Zhao, Dongmei Fu, Jiashi Feng, and Xiaojie Jin. PixelLM: Pixel reasoning with large multimodal model. In CVPR, 2024.

\[70\] John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. Proximal Policy Optimization

Algorithms. arXiv preprint arXiv:1707.06347, 2017.

\[71\] Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo. DeepSeekMath: Pushing the limits of mathematical reasoning in open language models. arXiv preprint arXiv:2402.03300, 2024.

\[72\] Haoxiang Sun, Tao Wang, Chenwei Tang, Li Yuan, and Jiancheng Lv. Dr. Seg: Revisiting GRPO training for visual large language models through perception-oriented design. In CVPR, 2026.

\[73\] Jie Sun, Mao Zheng, Mingyang Song, Zeyuan Liu, Gengsheng Li, Houcheng Jiang, Yilin Cheng, Bichuan Feng, Yuchen Cai, Junfeng Fang, and Xiang Wang. Distill What You Trust: Reliability-Aware Multi-Teacher On- Policy Distillation. arXiv preprint arXiv:2609.23697, 2026.

\[74\] Aaron van den Oord, Oriol Vinyals, and Koray Kavukcuoglu. Neural Discrete Representation Learning. In

NeurIPS, 2017.

\[75\] Haochen Wang, Xiangtai Li, Zilong Huang, Anran Wang, Jiacong Wang, Tao Zhang, Jiani Zheng, Sule Bai, Zijian Kang, Jiashi Feng, Zhuochen Wang, and Zhaoxiang Zhang. Traceable evidence enhanced visual grounded reasoning: Evaluation and method. In ICLR, 2026.

\[76\] Haochen Wang, Yuhao Wang, Tao Zhang, Yikang Zhou, Yanwei Li, Jiacong Wang, Jiani Zheng, Ye Tian, et al. Grasp any region: Towards precise, contextual pixel understanding for multimodal LLMs. In ICLR, 2026.

\[77\] Jiacong Wang, Zijian Kang, Haochen Wang, Xiao Liang, Ya Wang, Jiawen Li, Bohong Wu, Jiao Ran, Haiyong Jiang, Chao Feng, et al. VGR: Visual grounded reasoning. In ICLR, 2026.

\[78\] Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Yang Fan, Kai Dang, Mengfei Du, Xuancheng Ren, Rui Men, Dayiheng Liu, Chang Zhou, Jingren Zhou, and Junyang Lin. Qwen2-VL: Enhancing vision-language model’s perception of the world at any resolution. arXiv preprint arXiv:2409.12191, 2024.

\[79\] Song Wang, Gongfan Fang, Lingdong Kong, Xiangtai Li, Jianyun Xu, Sheng Yang, Qiang Li, Jianke Zhu, and Xinchao Wang. Don’t overthink with pixels: Efficient reasoning for segmentation. In ICML, 2026.

\[80\] Tao Wang, Changxu Cheng, Lingfeng Wang, Senda Chen, and Wuyue Zhao. HiMTok: Learning hierarchical mask tokens for image segmentation with large multimodal model. In ICCV, 2025.

\[81\] Weihan Wang, Qingsong Lv, Wenmeng Yu, Wenyi Hong, Ji Qi, Yan Wang, Junhui Ji, Zhuoyi Yang, Lei Zhao, Xixuan Song, Jiazheng Xu, Keqin Chen, Bin Xu, Juanzi Li, Yuxiao Dong, Ming Ding, and Jie Tang. CogVLM: Visual expert for pretrained language models. In NeurIPS, 2024.

\[82\] Xudong Wang, Shaolun Zhang, Shufan Li, Kehan Li, Konstantinos Kallidromitis, Yusuke Kato, Kazuki Kozuka, and Trevor Darrell. SegLLM: Multi-round reasoning segmentation with large language models. In ICLR, 2025.

\[83\] Yuan Wang, Hualiang Wang, Yixin Chen, Songtao Jiang, Shujian Gao, Jiaming Lin, Siming Fu, Jian Wu, and Zuozhu Liu. MedUP: Awakening unified understanding and perception in medical vision-language models. arXiv preprint arXiv:2608.10635, 2026.

\[84\] Zihan Wang, Deli Chen, Damai Dai, Runxin Xu, Zhuoshu Li, and Yu Wu. Let the Expert Stick to His Last: Expert-Specialized Fine-Tuning for Sparse Architectural Large Language Models. In EMNLP, 2024.

\[85\] Koki Wataoka, Tsubasa Takahashi, and Ryokan Ri. Self-preference bias in LLM-as-a-judge. In NeurIPS Workshops, 2024.

\[86\] Chenyun Wu, Zhe Lin, Scott Cohen, Trung Bui, and Subhransu Maji. PhraseCut: Language-based image segmentation in the wild. In CVPR, 2020.

\[87\] xAI. Grok-1.5 Vision Preview. https://x.ai/news/grok-1.5v, 2024.

\[88\] Zhuofan Xia, Dongchen Han, Yizeng Han, Xuran Pan, Shiji Song, and Gao Huang. GSVA: Generalized segmentation via multimodal large language models. In CVPR, 2024.

\[89\] Yicheng Xiao, Haoxuan Ma, Caorui Li, Yucheng Wu, Weijie Wang, Haoxiao Wang, Shuang Chen, Fan Yang, Haiyun Guo, and Jinqiao Wang. PixVL: Self-supervised training of pixel-level MLLMs via a unified mask–text consistency cycle. arXiv preprint arXiv:2608.01354, 2026.

\[90\] Jinjin Xu, Liwu Xu, Yuzhe Yang, Xiang Li, Fanyi Wang, Yanchun Xie, Yi-Jie Huang, and Yaqian Li. u-LLaVA: Unifying multi-modal tasks via large language model. In ECAI, 2024.

\[91\] Wenda Xu, Guanglei Zhu, Xuandong Zhao, Liangming Pan, Lei Li, and William Yang Wang. Pride and prejudice: LLM amplifies self-bias in self-refinement. In ACL, 2024.

\[92\] Senqiao Yang, Tianyuan Qu, Xin Lai, Zhuotao Tian, Bohao Peng, Shu Liu, and Jiaya Jia. LISA++: An improved baseline for reasoning segmentation with large language model. arXiv preprint arXiv:2312.17240, 2023.

\[93\] Yuan Yao, Qiushi Yang, Humen Zhong, Jiangning Wei, Yifang Men, Shuai Bai, Miaomiao Cui, and Zhibo Yang. Qwen3-VL-Seg: Unlocking open-world referring segmentation with vision-language grounding. arXiv preprint arXiv:2605.07141, 2026.

\[94\] Haoxuan You, Haotian Zhang, Zhe Gan, Xianzhi Du, Bowen Zhang, Zirui Wang, Liangliang Cao, Shih-Fu Chang, and Yinfei Yang. Ferret: Refer and Ground Anything Anywhere at Any Granularity. In ICLR, 2024.

\[95\] Licheng Yu, Patrick Poirson, Shan Yang, Alexander C Berg, and Tamara L Berg. Modeling context in referring expressions. In ECCV, 2016.

\[96\] Haobo Yuan, Xiangtai Li, Tao Zhang, Yueyi Sun, Zilong Huang, Shilin Xu, Shunping Ji, Yunhai Tong, Lu Qi, Jiashi Feng, and Ming-Hsuan Yang. Sa2VA: Marrying SAM2 with MLLM for dense grounded understanding of images and videos. IEEE TPAMI, 2026.

\[97\] Qianhao Yuan, Jie Lou, Xing Yu, Hongyu Lin, Le Sun, Xianpei Han, and Yaojie Lu. Vision-OPD: Learning to see fine details for multimodal LLMs via on-policy self-distillation. In NeurIPS, 2026.

\[98\] Yuqian Yuan, Wentong Li, Jian Liu, Dongqi Tang, Xinjie Luo, Chi Qin, Lei Zhang, and Jianke Zhu. Osprey: Pixel understanding with visual instruction tuning. In CVPR, 2024.

\[99\] Xiang Yue, Yuansheng Ni, Kai Zhang, Tianyu Zheng, Ruoqi Liu, Ge Zhang, Samuel Stevens, Dongfu Jiang, Weiming Ren, Yuxuan Sun, Cong Wei, Botao Yu, Ruibin Yuan, Renliang Sun, Ming Yin, Boyuan Zheng, Zhenzhu Yang, Yibo Liu, Wenhao Huang, Huan Sun, Yu Su, and Wenhu Chen. MMMU: A Massive Multi-discipline Multimodal Understanding and Reasoning Benchmark for Expert AGI. In CVPR, 2024.

\[100\] Xiang Yue, Tianyu Zheng, Yuansheng Ni, Yubo Wang, Kai Zhang, Shengbang Tong, Yuxuan Sun, Botao Yu, Ge Zhang, Huan Sun, Yu Su, Wenhu Chen, and Graham Neubig. MMMU-Pro: A more robust multi-discipline multimodal understanding benchmark. In ACL, 2025.

\[101\] Neil Zeghidour, Alejandro Luebs, Ahmed Omran, Jan Skoglund, and Marco Tagliasacchi. SoundStream: An End-to-End Neural Audio Codec. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 2022.

\[102\] Haotian Zhang, Haoxuan You, Philipp Dufter, Bowen Zhang, Chen Chen, Hong-You Chen, Tsu-Jui Fu, William Yang Wang, Shih-Fu Chang, Zhe Gan, and Yinfei Yang. Ferret-v2: An improved baseline for referring and grounding with large language models. arXiv preprint arXiv:2404.07973, 2024.

\[103\] Shilong Zhang, Peize Sun, Shoufa Chen, Min Xiao, Wenqi Shao, Wenwei Zhang, Yu Liu, Kai Chen, and Ping Luo. GPT4RoI: Instruction tuning large language model on region-of-interest. In ECCV Workshops, 2024.

\[104\] Tao Zhang, Xiangtai Li, Hao Fei, Haobo Yuan, Shengqiong Wu, Shunping Ji, Chen Change Loy, and Shuicheng Yan. OMG-LLaVA: Bridging image-level, object-level, pixel-level reasoning and understanding. In NeurIPS, 2024.

\[105\] Xin Zhang, Haochen Wang, Beibei Lin, Zhaoxiang Zhang, Robby T Tan, Jason Li, and Dacheng Tao. Generalized CycleGRPO for fine-grained multimodal understanding and grounding. arXiv preprint arXiv:2610.29552, 2026.

\[106\] Xin Zhang, Haochen Wang, Yikang Zhou, Zhuochen Wang, Xiangtai Li, and Robby T. Tan. Actor as Its Own Critic: Unifying Region Understanding and Localization via CycleGRPO. In ECCV, 2026.

\[107\] Yi Zhang, Bolin Ni, Xin-Sheng Chen, Heng-Rui Zhang, Yongming Rao, Houwen Peng, Qinglin Lu, Han Hu, Meng-Hao Guo, and Shi-Min Hu. Bee: A high-quality corpus and full-stack suite to unlock advanced fully open MLLMs. In ICLR, 2026.

\[108\] Yichi Zhang, Ziqiao Ma, Xiaofeng Gao, Suhaila Shakiah, Qiaozi Gao, and Joyce Chai. GROUNDHOG: Grounding large language models to holistic segmentation. In CVPR, 2024.

\[109\] Zheng Zhang, Yeyao Ma, Enming Zhang, and Xiang Bai. PSALM: Pixelwise segmentation with large multi-modal model. In ECCV, 2024.

\[110\] Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. Judging LLM-as-a-judge with MT-Bench and chatbot arena. In NeurIPS Datasets and Benchmarks Track, 2023.

\[111\] Bolei Zhou, Hang Zhao, Xavier Puig, Sanja Fidler, Adela Barriuso, and Antonio Torralba. Scene parsing through ADE20K dataset. In CVPR, 2017.

\[112\] Yikang Zhou, Tao Zhang, Dengxian Gong, Yuanzheng Wu, Ye Tian, Haochen Wang, Haobo Yuan, Jiacong Wang, Lu Qi, Hao Fei, Shunping Ji, Anran Wang, Zhuochen Wang, Yujing Wang, Cheng Chen, and Xiangtai Li. SAMTok: Representing any mask with two words. In CVPR, 2026.

\[113\] Muzhi Zhu, Yuzhuo Tian, Hao Chen, Chunluan Zhou, Qingpei Guo, Yang Liu, Ming Yang, and Chunhua Shen. SegAgent: Exploring pixel understanding capabilities in MLLMs by imitating human annotator trajectories. In CVPR, 2025.

\[114\] Taojie Zhu, Jing Jin, Yuan Xia, Chenyang Ding, Qunshan He, Wanke Xia, Tao Sun, Yan Chen, Jian Wang, Jinjie Gu, and Tao Feng. UP-MOPD: Update Projection in Multi-Teacher On-Policy Distillation. arXiv preprint arXiv:2610.08398, 2026.

## Appendix

**Overview.** This appendix is organized as follows:

• **Section** A: Implementation Details.

– **Section A.1**: Object tokenizer training, vocabulary extension, and the interleaved phrase–mask sequence format. – **Section A.2**: Backbones, the Stage 1 mid-training mixture, dense and MoE (ESFT) adaptation, and ablation configurations. – **Section A.3**: Stage 2 overview: the Joint SFT recipe, Expert-SFT, and the sources of the four task experts (Figure 7). – **Section A.4**: Stage 2a task experts: the Expert-SFT mixture, the DGC and VQA Experts, and RL training of the RES and REGC Experts. – **Section A.5**: Stage 2b MOPD: Cold-start SFT, prompt routing and mixture, rollout, and the routenormalized objective.

• **Section** B: Auxiliary Models and Selection Rationale: roles, release dates, and access modes of all auxiliary models (Table 8).

– **Section B.1**: DenseWorld-v2 teacher prompting, filtering, recaptioner distillation, and blinded quality audit (Table 9). – **Section B.2**: Prompts of the data engine stages and of Re-Refer.

• **Section** C: Evaluation Details.

– **Section C.1**: Tokenizer reconstruction data, spatial prompts, and metrics (Table 10). – **Section C.2**: RES, Re-RES, GRES, and MRRS protocols and metrics (Table 11). – **Section C.3**: Region captioning on DLC-Bench, question-based scoring, and the setting of the reported REGC scores. – **Section C.4**: DGC-Bench parsing, reference deduplication, matching, judge prompts, and comparison with GCG. – **Section C.5**: The six general VQA benchmarks and the VQA average (Table 13). – **Section C.6**: Released checkpoints of the compared methods.

• **Section** D: Additional Experimental Results.

– **Section D.1**: Reconstruction by prompt type, dataset, object size, and configuration, and comparison with SAMTok (Tables 14–16).

– **Section D.2**: Mid-training data and model scale, evaluation resolution, training trajectories, configurations, and seed stability (Tables 17–22).

– **Section D.3**: Post-training across five model sizes and the MOPD prompt mixture ablation (Tables 23

and 25). – **Section D.4**: Re-Refer human audit, reference mask audit, DGC metric perturbations, and agreement with blinded review (Table 26).

• **Section** E: Related Work and distinction from SAMTok.

• **Section** F: Visualization Results: dense grounded captioning compared with SAMTok and Sa2VA, Re- Refer repairs, region captioning, MRRS, and GRES examples, tokenizer reconstructions, and failure cases (Figures 8–13).

• **Section** G: Limitations.

## A Implementation Details

**A.1** **Object Tokenizer and Sequence Format**

**Object tokenizer.** We initialize the object tokenizer from SAM2 \[68\] and freeze its image and prompt

encoders. We optimize the region transformer, projection MLP, and mask decoder using the objective in

Eq. (1). The default configuration, t2d2k2048, uses two internal region queries and two residual codebooks

with 2,048 entries each. The query outputs are concatenated and projected into a single latent vector, which

is quantized into two discrete codes. The commitment loss averages, over the D quantization levels, the

mean squared error between the latent vector z and the stop-gradient of its cumulative quantization up to

that level,

![Equation 6](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-06.png)

, where sg(·) denotes stop-gradient. Gradients reach the encoder

through the straight-through estimator. The codebooks receive no gradients. Each codebook is updated with

exponential moving averages (decay 0.99) of its assignment counts and of the sums of its assigned residuals,

aggregated across GPUs and smoothed with ϵ = 10−5. Entries whose moving-average count falls below one

are reset to residuals ud−1 randomly selected from the current batch. We train for six epochs with a learning

rate of 8 × 10−5and a global batch size of 1,024 images, sampling up to eight objects per image. All prompt

types are enabled during the first epoch; afterward, each type is independently dropped with probability 0.3

while retaining at least one. When every type is dropped, one type is re-enabled at random, so the realized

drop rate of each type is slightly below 0.3. The reconstruction target remains unchanged across prompt

combinations. Following Mask2Former \[12\], we compute the binary cross-entropy and Dice losses on 12,544

points per mask, selected by importance sampling with an oversampling ratio of 3 and an importance sample

ratio of 0.75. The binary cross-entropy, Dice, and RVQ commitment losses have weights of 2.0, 0.5, and 0.25,

respectively. After training, the tokenizer is frozen, and object codes are precomputed offline for MLLM

training.

**Vocabulary and sequence format.** We extend the MLLM vocabulary with 4,096 object tokens and two

delimiters, \<|mt\_start|\> and \<|mt\_end|\>. Each residual quantization level has its own group of 2,048

tokens. We initialize the newly added input embedding and output rows to match the norm of the original

rows. Their parameter update settings follow the training configurations described below. Each grounded

phrase is wrapped in \<p\> and \</p\> and followed by one \<|mt\_start|\> c1 c2 \<|mt\_end|\> group per associated

object. A phrase referring to multiple objects is followed by multiple consecutive groups. The two-token

representation counts the object codes only; each serialized object group additionally includes two delimiters.

**A.2** **Stage 1: Mid-training**

**Backbones.** The 0.8B, 2B, 4B, and 9B models are built on Qwen3.5 \[65\], and the 27B model is built on

Qwen3.8 \[66\]. The 35B-A3B model is built on the Qwen3.5 \[65\] mixture-of-experts model, which has about

3B active parameters. For each model size, we use the most recent model of that size available at the time

of our experiments. The 9B, 27B, and 35B-A3B backbones share a 27-layer vision encoder with hidden

dimension 1,152. The 0.8B, 2B, and 4B backbones use vision encoders with 12, 24, and 24 layers and hidden

dimensions of 768, 1,024, and 1,024, respectively. All sizes use the same frozen object tokenizer, vocabulary

extension, and sequence format (Appendix A.1), and the same-size backbone serves as the VQA Expert

(Appendix A.4).

**Training mixture.** The default training mixture contains approximately 11.2M SA-1B DGCs, 106K COCO

DGCs, and 969K general VQA samples from Honey-Data-1M \[107\]. Each source is used once without

oversampling. SA-1B captions are rendered in the interleaved grounded format. For general VQA data,

reasoning blocks are removed while the final textual answers are retained. To reduce padding and improve

training throughput, we pack samples into sequences of 5,120 tokens.

**Dense model adaptation.** Dense models fine-tune the language backbone while freezing the vision encoder

and multimodal projector. The object tokenizer remains frozen, and annotated regions are encoded offline.

All dense configurations update only the newly added input embedding and output rows while freezing the

original vocabulary rows. We use AdamW with a cosine learning rate schedule and 500 warmup steps. Dense

models use a global batch size of 256 packed sequences and train for approximately 23K steps, corresponding

to one pass over the mixture and approximately 30B packed token positions. The default learning rate is

1 × 10−5; the learning rate comparison additionally evaluates 5 × 10−5.

**Table 8 Auxiliary models, release dates, and usage.** Top and bottom groups list open-weight and proprietary

models, respectively. The release date for the distilled recaptioner refers to its Qwen3-VL-4B-Instruct base checkpoint.

Component Model Role Release date Access / use

DenseWorld-v2 (Stage 1) RAM++ \[29\] Candidate category 2023-10-30 Open weights tagging

DenseWorld-v2 (Stage 1) Qwen3-VL \[4\] Multi-view noun extraction and tag filtering

2025-10-15 Open weights

DenseWorld-v2 (Stage 2) SAM3 \[8\] Open-vocabulary in- 2025-11-19 Open weights stance segmentation

DenseWorld-v2 (Stage 3) GAR-1B \[76\] Mask-conditioned 2025-10-21 Open weights object captioning

DenseWorld-v2 (Stage 5) Qwen3-VL-4B-Instruct \[4\] Distilled full-corpus 2025-10-15 Fine-tuned weights recaptioner

Re-Refer analysis SAM2.1 Hiera-Large \[68\] Prompt-based alternative mask generation

2024-09-29 Open weights

DGC-Bench evaluation Mistral Medium 3.5 \[53\] Phrase matching, coverage, and correctness

2026-04-29 Hosted API

REGC evaluation Llama-3.1-8B-Instruct \[27\] Question-based re- 2024-07-23 Hosted API gion caption scoring

DenseWorld-v2 (Stage 4) Gemini 3.1 Pro \[26\] Grounded caption 2026-02-19 Gateway API teacher

2026-09-22 Gateway API

DenseWorld-v2 and benchmark audits Claude Opus 5.5 \[2\] Blinded annotation and benchmark audits

Re-Refer construction Gemini 3.5 Flash \[23\] Expression screen- 2026-05-19 Gateway API ing and verification

Re-Refer construction GPT-5.2 \[56\] Minimal expression 2025-12-11 Gateway API rewriting

Re-Refer construction Gemini 3.1 Pro \[26\] Cross-model repair 2026-02-19 Gateway API verification

VQA evaluation GPT-4o-mini \[55\] Multiple-choice an- 2024-07-18 Hosted API swer matching

**MoE adaptation.** The 35B-A3B model uses expert-specialized fine-tuning (ESFT) \[84\]. We update selected

routed experts, shared experts, attention and gated-delta modules, and newly added vocabulary rows. The

routers and unselected routed experts remain frozen. This configuration uses a learning rate of 5 × 10−5

and a global batch size of 512 packed sequences for approximately 11K steps, with a packed token budget

comparable to that of the dense runs.

**Ablation configurations.** For the data scale comparison, we subsample all sources proportionally to pre-

serve the training mixture. The 5%, 20%, and 40% configurations use approximately 1.1K, 4.6K, and 9.1K

optimization steps, with 50, 100, and 200 warmup steps, respectively. Each configuration runs one pass over

its subset with its own cosine schedule, without early stopping. For the increased VQA configuration, we

double the VQA sampling count to approximately 1.9M while retaining the DGC sources. This raises the

VQA proportion from approximately 8% to 15%. We increase the training budget to approximately 25K

steps to maintain one pass over the expanded mixture.

**A.3** **Stage 2: Overview**

Figure 7 summarizes Stage 2 and points to the section that details each step. Joint SFT trains a single

model on the full task mixture from the Stage 1 checkpoint at each of the five dense model sizes. It trains for

one epoch on approximately 3.4M examples drawn from the same task sources as the Expert-SFT mixture,

with the same dense training configuration (Appendix A.4). Its segmentation results follow the Joint SFT

protocol in Table 12. It initializes the student and is the Joint SFT baseline in Section 5. Expert-SFT is a

separate task-focused run from the same Stage 1 checkpoint that initializes the reinforcement learning of the

RES Expert (Appendix A.4). The Stage 1 checkpoint serves directly as the DGC Expert, and the same-size

Joint SFT

Cold-start SFT

80K expert responses

App. A.3

Stage 1 checkpoint

App. A.2

RES Expert Dr. GRPO

Expert-SFT

App. A.4

REGC Expert CycleGRPO

DGC Expert

Stage 1 checkpoint

VQA Expert same-size base model

Stage 2a: task experts (App. A.4)

Stage 2b: App. A.5

MOPD **SAMTok-v2**

100K prompts

responses

token-level scores

**Figure 7 Stage 2 training pipeline.** Gray labels give the appendix section that details each step.

base model serves as the VQA Expert. Stage 2b integrates the four experts into the student. Cold-start SFT

fine-tunes the Joint SFT checkpoint on approximately 80K expert-generated responses, and MOPD then

distills all four experts on the student’s own rollouts over approximately 100K prompts (Appendix A.5). The

object tokenizer and the object token vocabulary remain fixed throughout Stage 2.

**A.4** **Stage 2a: Task Experts**

We construct four task experts: the RES Expert for RES, GRES, and MRRS; the REGC Expert for region

captioning; the DGC Expert for dense grounded captioning; and the VQA Expert for general visual question

answering. Their construction follows Section 4.2. The DGC Expert is the Stage 1 checkpoint without further

training. The VQA Expert is the same-size base model of the backbone, Qwen3.5 \[65\] or Qwen3.8 \[66\], with

an aligned vocabulary. The RES and REGC Experts are trained as described below. All experts use the

shared frozen object tokenizer and token vocabulary.

**Expert-SFT.** The Expert-SFT mixture contains approximately 262K RES examples sampled twice, 207K

GRES examples sampled four times, 1M MRRS examples, 150K region captioning examples, 411K crop-based

region captioning examples, 200K general VQA examples, 106K COCO DGCs, and 200K SA-1B DGCs. The

resulting mixture contains approximately 3.4M training examples after sampling. We set the sampling count

of each source by weighing the scale of each task against the size of each dataset. We repeat data only for the

smaller RES and GRES sources and otherwise avoid repetition, which preserves data diversity while keeping

the tasks balanced. Dense configurations use LoRA with rank 256 and alpha 512 on the language model’s

linear layers, together with updates to the newly added vocabulary rows. The vision encoder, multimodal

projector, original vocabulary rows, and object tokenizer remain frozen. We train in BF16 with a learning

rate of 2 × 10−5, a warmup ratio of 0.05, a global batch size of 64, and samples packed into sequences of

approximately 8K tokens. The 35B-A3B configuration applies LoRA to attention, gated-delta, and shared-

expert modules while freezing routed experts and routers. We do not apply reinforcement learning or MOPD

to the 35B-A3B model because we have not found an efficient MoE training recipe for these stages.

**Evaluation image exclusion.** All training mixtures exclude the images of our evaluation benchmarks

(Section 4.1). The referring-expression and MRRS data drop the 6,549 validation and test images of Ref-

COCO \[95\], RefCOCO+ \[95\], and RefCOCOg \[51\]; this filter also removes every MRRS evaluation image,

which the released SegLLM \[82\] training conversations otherwise contain, so models trained on those conver-

sations as released see the MRRS evaluation images during training. The SA-1B and COCO DGC corpora

drop the GranD-f \[67\] validation and test images, from which DGC-Bench draws its images.

**RES Expert.** Each batch contains 32 prompts: eight RES prompts, six positive-target GRES prompts,

six no-target GRES prompts, and twelve MRRS prompts. We sample eight responses per prompt with

temperature 1.0, using prompt and response limits of approximately 1K and 256 tokens, respectively. We

initialize the RES Expert from the Expert-SFT checkpoint. Let u denote the IoU between the decoded mask

and the reference mask. For RES prompts the task reward is 0.5 · ⊮\[u ≥0.5\] + 0.5 u, which adds a threshold

term to the IoU. For positive-target GRES prompts, u is computed between the union of all predicted masks

and the union of all reference masks. For MRRS prompts, the RES reward is applied to the final round’s

mask. Responses that do not decode to exactly one object token group receive a penalty of 0.2, subtracted

from the task reward. For no-target GRES prompts, the reward is 1 when the response is the expected

rejection sentence and decodes to no mask, and 0 otherwise. This branch admits no partial credit and no

format penalty. Following Dr. GRPO \[48\], we compute group-relative advantages without dividing by the

within-group reward standard deviation. We update the language model while freezing the vision encoder,

multimodal projector, and object tokenizer. The learning rate is 1 × 10−6, weight decay is zero, the gradient

clipping threshold is 1.0, and the KL coefficient is 0.005. We use lower and upper clipping parameters of 0.2

and 0.28, respectively, with one policy optimization epoch per rollout batch. We train for 96 rollout steps.

**REGC Expert.** We optimize the REGC Expert with CycleGRPO \[106\] using region examples from the

COCO-DGC and DAM crop training data. We retain the full-image and crop-specific object codes provided

by each example and use the corresponding full-image and zoom-in inputs. For all dense models, we use

six outer caption samples and eight inner localization samples per caption, a global batch size of 128, and a

learning rate of 1 × 10−6. The object tokenizer remains frozen throughout training.

**A.5** **Stage 2b: Multi-Teacher On-Policy Distillation**

**Cold-start SFT.** Cold-start SFT fine-tunes the Joint SFT checkpoint on approximately 80K expert-generated

responses, approximately 20K from each expert. Cold-start SFT uses LoRA with rank 128 and alpha 256,

a learning rate of 1 × 10−5, a cosine schedule with a warmup ratio of 0.05, a global batch size of 64, and a

maximum sequence length of approximately 12K tokens. Training lasts one epoch without sequence packing.

Only the final assistant response and its end-of-sequence token contribute to the loss. We merge the LoRA

updates into the model before MOPD.

**Training prompts and expert routing.** MOPD \[50\] uses approximately 100K prompts: 15K RES, 24K

GRES, 30K MRRS, 16K region captioning, 6K general VQA, and 9K DGC prompts. RES, GRES, and

MRRS share the RES Expert, while the other tasks use their corresponding experts. Because each expert

route is normalized by its own token count (see below), the DGC and VQA routes keep full weight with few

prompts. We therefore assign more prompts to MRRS and region captioning. At 4B, this region-focused

mixture improves REGC by 2.9 points over a mixture with roughly equal prompt counts per task while

maintaining VQA and DGC (Table 25).

**Rollout and optimization.** We train for one epoch with a global batch size of 128 and sample one stu-

dent response per prompt at temperature 1.0 and top-p 1.0. Prompt and response lengths are limited to

approximately 4K and 1K tokens, respectively. The learning rate is 1 × 10−6, weight decay is 0.01, and

the gradient clipping threshold is 1.0. The vision encoder and multimodal projector remain frozen, and all

teacher parameters are fixed.

**Expert-balanced objective.** For a prompt x routed to expert Ed, the student πθ samples a response y, and (︁

the selected expert scores every token of this continuation. The token-level advantage is At = sg log πEd(yt | )︁ , the stop-gradient of the single-sample estimate of the reverse KL divergence at

x, y\<t) −log πθ(yt | x, y\<t)

step t, taken with the opposite sign. We use no additional task reward, so object tokens and text tokens

follow the same update. We optimize At with the clipped policy gradient surrogate of PPO \[70\]. With the

importance ratio ρt = πθ(yt | x, y\<t)/πθold(yt | x, y\<t) and a clipping range of 0.2, the per-token objective (︁ )︁

is min . This descends the reverse KL divergence from the student to the ρtAt, clip(ρt, 1 −0.2, 1 + 0.2)At

selected expert along the student’s own trajectories. Let Bd denote the sampled responses routed to expert

Ed in a batch, and let Nd denote their total number of supervised response tokens. The loss is

![Equation 7](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-07.png)

A single token average over the batch would weight each route by its number of response tokens. Segmentation

responses consist of a few object token groups, whereas region captions, DGCs, and VQA answers are much

longer textual responses, so the RES Expert route would receive a small share of the gradient. Normalizing

within each route and averaging the four routes gives each expert the same weight regardless of its prompt

count or response length. For the same reason, the prompt mixture can assign few prompts to the DGC and

VQA routes without weakening their supervision.

## B Auxiliary Models and Selection Rationale

Table 8 summarizes the open-weight and proprietary auxiliary models used across the DenseWorld-v2 data

engine, the construction and validation of Re-Refer, and evaluation, together with their roles, release dates,

and access modes. The table covers only models that produce annotations, verify them, or score predictions.

Components of SAMTok-v2 itself are excluded: the Qwen3.5 \[65\] and Qwen3.8 \[66\] backbones, whose same-

size base models also serve as VQA Experts (Section 4.2), and SAM2 \[68\], from which the object tokenizer

is initialized (Appendix A.1).

**Selection principles.** Our goal is to let both the data engine and benchmark construction scale with

automated models rather than with manual annotation, reserving human effort for small-scale audits. Three

principles guide the choice of auxiliary models. First, every stage applied to the full 11.2M-image corpus

uses open-weight models that can be run at scale on our own GPUs, and proprietary models are confined

to bounded subsets: approximately 176K teacher images in Stage 4 (about 1.6% of SA-1B \[33\]), the 26,488

validation expressions screened by Re-Refer, and audits of at most a few hundred samples. Second, a model

that generates content is not used to accept or score it. LLM evaluators tend to favor their own generations \[57,

110\] and, more generally, text that is familiar to them \[85\], and iterative self-refinement can amplify this

bias \[91\]. We therefore separate generation from verification: Claude Opus 5.5 \[2\] audits the outputs of the

Gemini teacher and the Qwen recaptioner, Gemini verifiers accept or reject rewrites produced by GPT-5.2 \[56\],

and DGC-Bench is judged by Mistral Medium 3.5 \[53\], which belongs to none of the model families used in

data generation or as SAMTok-v2 backbones. Third, for established benchmarks we retain the evaluators

prescribed by their official protocols, so that our scores remain comparable with published results.

**Data engine: open-weight stages.** DenseWorld-v2 assigns category discovery (what is in the image),

spatial localization (where each object is), and region description (what each object looks like) to separate

specialized open-weight models, each applied to the full corpus (Section 3). We use the street scene in

Figure 2 as a running example. Stage 1 produces a list of object categories for each image. RAM++ \[29\]

first proposes image-level tags from the full image. In the example, its candidates include object categories

(*police car*, *officer*, *cyclist*, *bicycle*, and *pedestrian*) together with actions (*standing*, *walking*), attributes (*white*,

*yellow*), and scene descriptors (*outdoor*). A global tagger also tends to miss small or peripheral instances in

cluttered scenes. Qwen3-VL \[4\] addresses both issues. It captions five views (the full image and four 1.5×-

upscaled corner crops) and extracts up to 20 foreground object nouns per view, recovering objects that appear

small in the full image. It also filters the RAM++ \[29\] candidates, discarding abstract concepts, attributes,

and actions; in the example, only the five object categories remain. The filtered tags and the extracted nouns

are merged into one category list, which serves as the set of text prompts for Stage 2. Stage 2 localizes every

instance of each category, with the goal of obtaining dense masks. SAM3 \[8\] is prompted with each merged

tag independently and returns all matching instances with bounding boxes, binary masks, and confidence

scores, so a single tag such as *pedestrian* can yield many instances. Combining Stage 1 with Stage 2 keeps this

density meaningful: prompting with filtered object categories, rather than generating class-agnostic masks

for every region, ties each mask to a named object and avoids the many semantically uninformative masks

(e.g., fragments of background or texture) that category-free segmentation produces. We retain detections

with confidence of at least 0.5 and apply box-based NMS at IoU \> 0.8, merging the tags of suppressed boxes

into the retained instance; for example, a person detected under both *cyclist* and *person* receives one object

ID carrying both tags. In the example, this stage yields instances including the police car (ID 1), the officer

(ID 2), the cyclist (ID 10), the bicycle (ID 29), and a pedestrian (ID 0). Stage 3 attaches a description to

each instance. We use GAR-1B \[76\], a region-level MLLM with strong localized captioning performance: it

outperforms the larger DAM-3B \[39\] by 4.5 points on DLC-Bench \[39\]. Given the image and an instance

mask, it combines global image context with RoI-aligned region features and produces a structured record of

category, appearance, material, and state. In the example, the record for the police car (ID 1) begins with “A

white Hyundai hatchback with a rear spoiler and a blue light bar.” Each object is thus represented entirely

as text: an object ID, its merged category tags, a bounding box, and a local caption. This representation

allows a language model without mask-input capability to identify the object that each ID refers to, which

Stage 4 relies on.

**Data engine: teacher and recaptioner.** Stage 4 writes one coherent scene caption over many objects

while linking each referring phrase to one or more object IDs, distinguishing individual instances from groups

and whole objects from their parts. Because this joint task requires reasoning over the image and up to 50

object records at once, we use a frontier proprietary model, Gemini 3.1 Pro \[26\],1as the teacher on a bounded

supervision subset. Its model card reports 80.5% on the multimodal reasoning benchmark MMMU-Pro \[100\],

and the Gemini API natively represents bounding boxes as \[ymin, xmin, ymax, xmax\] coordinates normalized to

0–1000 \[25\], the format we use for the boxes in each object record. For each image, the teacher receives the

image (resized so that its longest side is 1,280 pixels) and up to 50 object records, each specifying an object

ID, merged category tags, a bounding box, and the GAR-1B \[76\] local caption. The system prompt is:

**Stage 4 teacher system prompt (Gemini 3.1 Pro)**

You are an expert image annotator. You will be given an image and a list of detected objects (each with an object\_id,

category, bounding box, and a region-level caption). Your task:

1. Write a natural, detailed whole-image caption of 5-7 sentences that describes the scene thoroughly. Name as many of the

detected objects as possible by referring to them explicitly in the text, with their spatial relationships, materials,

colors, and functional roles. Do not summarize at a high level - prefer enumerating concrete objects over abstract

description.

2. For each noun phrase in your caption that refers to one or more detected objects, produce an association entry mapping

the phrase to the corresponding object\_id(s).

Return strict JSON only, with this schema:

‘‘‘json

{

"caption": "Your whole-image caption here.",

"associations": \[

{"phrase": "the red car on the left", "obj\_ids": \[3\]}, {"phrase": "two tall buildings", "obj\_ids": \[0, 7\]}, {"phrase": "a wooden house", "obj\_ids": \[1\]}, {"phrase": "a slanted tiled roof", "obj\_ids": \[43\]}, {"phrase": "exposed rafters", "obj\_ids": \[19\]} \]

}

‘‘‘

Rules:

- Only reference objects that are visible in the image.

- Each association phrase must be a substring of the caption.

- obj\_ids must come from the provided object list.

- Phrases not matching any detected object (e.g. sky, background) should NOT appear in associations.

- Each association phrase must refer to objects at a single granularity - one whole object, or several peer objects of the

same kind, but never a whole object bundled together with its parts. A compound phrase that names a container together with

its parts (e.g. "a house with a slanted roof and exposed rafters") must be split into separate shorter association entries

- one for the container, one for each distinct part - each using its own substring of the caption.

- Return JSON only, no markdown fences.

The prompt targets three goals. For image-supported descriptions, the teacher may reference only objects

visible in the image and link phrases only to IDs from the provided list, and phrases without a matching

object (e.g., sky or background) are excluded from the associations. For broad coverage of the listed objects,

the caption must name as many detected objects as possible and enumerate concrete objects rather than

summarize the scene at a high level. For separate associations for whole objects and their parts, each phrase

must refer to a single granularity, so a compound phrase such as “a house with a slanted roof and exposed

rafters” is split into one association for the house and one for each part. Requiring every phrase to be a

verbatim substring of the caption makes each association directly convertible into an interleaved phrase–

mask sequence. In the example of Figure 2, the teacher links “A white Hyundai police car” to ID 1, “a

cyclist” to ID 10, and “his bicycle” to ID 29. Of approximately 176K teacher outputs, we retain 169K after

discarding empty responses and requiring a caption length of 200–2,000 characters, at least five objects, and

at least three grounded associations. Stage 5 distills the teacher into Qwen3-VL-4B-Instruct \[4\], fine-tuned

with rank-16 LoRA for 12 epochs on 168K samples. The remaining 1K images are held out for evaluation

and are disjoint from the 300 SA-1B images of DGC-Bench. The distilled recaptioner annotates all 11.2M

images and produces nonempty grounded captions for 99.94% of them, so no proprietary model is queried at

corpus scale. Its release date in Table 8 refers to the base checkpoint. Distillation keeps the proprietary cost

bounded. Each teacher request contains roughly 5K input tokens (the image, the system prompt, and up to

1All Gemini 3.1 Pro requests in this work are served by the gateway deployment gemini-3-pro-preview-new.

50 object records) and roughly 1K output tokens, including about 0.5K thinking tokens. At the public list

prices of USD 2 and USD 12 per million input and output tokens \[24\], the 176K teacher requests cost roughly

USD 4K, whereas annotating all 11.2M images with the teacher would cost roughly USD 0.24M, about 64

times more.

**Blinded audits.** We use Claude Opus 5.5 \[2\] as the auditor for two reasons. First, it is fully independent

of data construction: it comes from a different developer than every model that generates or verifies our

annotations (the Gemini teacher and verifiers, the GPT rewriter, and the Qwen recaptioner), so it has no

self-preference toward any of their outputs. Second, it is recent: released in September 2026, it is among the

latest frontier multimodal models and postdates every model used in data construction. Its role is restricted

to validation. It does not generate training data, construct benchmarks, or produce any reported benchmark

score. With model identities hidden, it reviews 199 held-out images stratified by object count and rates the

grounding precision of single-object and multi-object phrases together with the phrase-level hallucination

rate, comparing the teacher and the recaptioner on identical inputs (Table 9 and Appendix B.1). The same

model provides a second blinded review for both benchmarks. For Re-Refer, it labels the 300 samples of the

human audit and reproduces the human findings that rewriting reduces errors among flagged expressions and

that rejected expressions are erroneous more often than retained ones (Table 26). For DGC-Bench, it reviews

160 outputs from four models on 40 images, and these reviews serve only to test whether the DGC metrics

agree with judged annotation quality (Table 7(b) and Appendix D.4). The human audits in Appendix D.4,

namely the 300-sample Re-Refer audit and the 150-mask reference mask review, are conducted by a fully

independent human annotator who did not take part in constructing either benchmark.

**Re-Refer construction.** Re-Refer screens all 26,488 expressions in the validation splits of RefCOCO \[95\],

RefCOCO+ \[95\], and RefCOCOg \[51\] with Gemini 3.5 Flash \[23\] (gemini-3.5-flash). For each expres-

sion, the screener receives the original image and a rendering with the target mask highlighted. It checks

whether the expression identifies the masked object, whether it also fits another object, and whether the

mask covers the referred extent, while accepting attributes that describe the whole instance and visible-only

masks for occluded targets. It flags 13.5% of the expressions (3,564) as incorrect or ambiguous. GPT-5.2 \[56\]

(gpt-5.2-2025-12-11) minimally rewrites each flagged expression, changing as few words as possible. A

rewrite is accepted only when both Gemini 3.5 Flash \[23\] and a second verifier, Gemini 3.1 Pro \[26\], judge

it correct; otherwise the expression is rejected. Because the rewriter comes from a different model family

than both verifiers, no model approves its own edits. This step accepts 1,689 rewrites and rejects 1,875

expressions (Table 11). Re-RES then replaces the original reference masks with COCONut \[19\] masks and

excludes 2,911 retained expressions without a matching mask, leaving 21,702 expressions that include 1,426

accepted rewrites. SAM2.1 Hiera-Large \[68\] is used only in the reference mask audit and does not affect the

benchmark. It generates alternative masks from interior points and tight bounding boxes derived from the

original masks, without access to the referring expression. These masks provide a third source for comparison

with the original and COCONut \[19\] masks and identify samples whose original boundaries are uncertain

(IoU \< 0.8 with the alternative mask; Appendix D.4).

**DGC-Bench evaluation.** DGC-Bench references come from our data engine, which relies on Gemini and

Qwen models, and SAMTok-v2 builds on Qwen backbones. To avoid favoring outputs that resemble either

family, DGC-Bench uses Mistral Medium 3.5 \[53\] as an independent text judge (Section 4.4). The judge sees

text only. Mask IoUs are computed directly from predicted and reference masks, and the judge decides only

textual questions in three places. For phrase matching, it handles phrase pairs that fail a lexical check and

decides whether the two phrases can refer to the same object, accepting synonyms and hypernym–hyponym

pairs while rejecting sibling categories and part–whole pairs; decisions are cached by phrase pair and shared

across models. For caption coverage, it receives the generated caption and the indexed reference phrases

and returns the phrases whose content the caption mentions. For caption correctness, it decomposes the

generated caption into atomic claims and counts those supported by the reference caption and the image’s

object categories (Appendix C.4).

**Established benchmark evaluators.** For region captioning, we use the default evaluation configuration

of DLC-Bench \[39\]. The evaluator, Llama-3.1-8B-Instruct \[27\], receives only the generated description, a

benchmark question, and its answer choices, and selects one answer at temperature zero. Each selected

choice receives the weight defined by DLC-Bench \[39\], and positive and negative questions are averaged

separately (Appendix C.3). For the six VQA benchmarks, we use the default answer-matching configuration

**Table 9** **Teacher and recaptioner quality on held-out SA-1B images.** Phrases per caption and object

coverage (Cov.) are evaluated on 1K held-out images; grounding precision (Single-object, Multi-object, and Overall)

and phrase-level hallucination (Halluc.) are audited by Claude Opus 5.5 on 199 stratified images.

Grounding precision

Model Phrases Cov. Halluc. Single Multi Overall

Teacher \[26\] 12.7 62.7 94.4 91.0 93.5 1.1

Recaptioner (4B) 12.3 62.6 95.2 90.2 93.9 2.4

of VLMEvalKit \[21\]. Multiple-choice and yes/no answers are first extracted by exact matching of option

letters, option text, or yes/no responses, and GPT-4o-mini \[55\], the toolkit’s default judge for these question

types, is called only for answers that this deterministic step cannot resolve. Free-form answers retain each

benchmark’s native scoring, such as ANLS for DocVQA \[52\] (Appendix C.5).

**B.1** **DenseWorld-v2 Caption Generation and Quality Audit**

In Stage 4, Gemini 3.1 Pro \[26\] receives the image and up to 50 object records (each specifying an object ID,

merged category tags, a bounding box, and a GAR-1B \[76\] local caption) and generates a dense scene caption

together with verbatim phrase-to-object associations. The prompt requires image-supported descriptions,

broad coverage of the listed objects, and separate associations for whole objects and their parts. From

approximately 176K teacher outputs, we retain 169K after discarding empty responses and requiring a caption

length of 200–2,000 characters, at least five objects, and at least three grounded associations. We hold out 1K

images (disjoint from both training and the 300-image SA-1B subset of DGC-Bench) and fine-tune Qwen3-

VL-4B-Instruct \[4\] on the remaining 168K samples with rank-16 LoRA for 12 epochs before annotating all

11.2M SA-1B \[33\] images.

Across the full corpus, Stage 5 produces nonempty grounded captions for 99.94% of images; a structural check

on 20 sampled shards finds that only 0.80% of images contain a phrase not appearing verbatim in the caption

and 0.009% contain an invalid object ID. Table 9 compares the 4B recaptioner with the Gemini 3.1 Pro \[26\]

teacher given identical images and object lists (at most 50 objects per image). On the 1K held-out set,

the recaptioner closely matches the teacher in object coverage and phrase density; on the 199-image subset

stratified by object count and audited blindly by Claude Opus 5.5 \[2\], it matches overall grounding precision

with a slightly higher hallucination rate. Both models exhibit lower precision on multi-object phrases than on

single-object phrases, and across three strata of increasing scene object count, coverage declines from 69.6%

to 61.3% and 57.3% for the teacher and from 68.9% to 60.7% and 58.4% for the recaptioner, reflecting the

difficulty of exhaustive group grounding in cluttered scenes.

**B.2** **Data Engine and Re-Refer Prompts**

This subsection lists the prompts of the remaining data engine stages and of Re-Refer. The Stage 4 teacher

system prompt appears in Appendix B.

In Stage 1, Qwen3-VL \[4\] captions each of the five views with the first prompt below and extracts object

nouns from each view caption with the second.

**Stage 1 view captioning prompt (Qwen3-VL)**

Generate a comprehensive and dense caption for this image. Describe every visible object, their colors, textures, positions

, and the background environment in extreme detail.

**Stage 1 noun extraction prompt (Qwen3-VL)**

Below is a detailed description of an image:

"{VIEW\_CAPTION}"

Task: Based on the description above, extract the main foreground physical object category mentioned, no more than 20.

Output the result as a simple comma-separated list. Please ignore nouns with ambiguous meanings and only output nouns with

clear object-level meanings. Ignore nouns that cannot be located to specific objects and part-level nouns, such as light,

golden, warm, thing, ear, leg, etc.

The RAM++ \[29\] candidates are filtered with the following prompt, and the filtered tags are merged with

the extracted nouns into the category list of Stage 2.

**Stage 1 tag filtering prompt (Qwen3-VL)**

You are a helpful assistant for organizing object categories.

I have a list of candidate categories:

{CANDIDATE\_TAGS}

Task: Filter this list based on the following rules:

1. Keep only distinct, physical foreground objects.

2. Remove nouns with ambiguous meanings or abstract concepts (e.g., light, golden, warm, atmosphere, blur).

3. Remove adjectives used as nouns if they don’t represent a physical object.

Output: Provide ONLY the filtered list as a simple comma-separated string. Do not include any explanation.

In Stage 3, GAR-1B \[76\] receives the image, the instance mask as a visual prompt, and the fixed instruction

“Describe this masked region in detail.”

The recaptioner is trained with five paraphrases of one instruction, sampled uniformly per example, and

annotates the corpus with the first paraphrase, shown below; each line of the object list gives the object ID,

its merged category tags, its box normalized to 0–1000, and the GAR-1B \[76\] local caption.

**Stage 5 recaptioner prompt (Qwen3-VL-4B-Instruct, fine-tuned)**

Detected objects (bbox\_2d=\[xmin, ymin, xmax, ymax\] normalized to 0-1000):

obj\_id=1, category="police car", bbox\_2d=\[x\_min, y\_min, x\_max, y\_max\], caption="A white Hyundai hatchback with a rear

spoiler and a blue light bar."

...

Write a detailed whole-image caption (3-5 sentences). Then, for each noun phrase in the caption that refers to one or more

detected objects, emit an association entry mapping the phrase (must be a substring of the caption) to the list of obj\_ids

it refers to. Return strict JSON: {"caption": "...", "associations": \[{"phrase": "...", "obj\_ids": \[...\]}, ...\]}.

Re-Refer screening and verification share one rubric, sent as the system prompt with two images: the origi-

nal, and a rendering in which the target is outlined in green and keeps its true colors while everything out-

side is darkened. The user message is Referring expression: "{EXPRESSION}". Image 1 = ORIGINAL.

Image 2 = MASK (green outline = the annotated region).

**Re-Refer screening and verification rubric (Gemini 3.5 Flash; verification also Gemini 3.1 Pro)**

You are a strict QA reviewer for referring-expression MASK annotations (RefCOCO/+/g). You receive TWO images of the SAME

scene:

Image 1 = ORIGINAL (unmodified). Image 2 = MASK: the same scene with ONE region outlined in bright GREEN; everything outside is darkened; the highlighted

region keeps its true colors.

A referring ‘expr‘ should point to the highlighted region. Goal: find BAD masks, so both IDENTITY and EXTENT matter. Assign

:

- "correct": right object/part, correct extent, and the expression unambiguously singles it out.

- "wrong": ANY of - (a) wrong object/category/attribute/color/relation, or nonsense; (b) INCOMPLETE: the mask misses part

of the referred object that is VISIBLE in the image; (c) OVER-EXTENDED: the expr names a specific PART (e.g. ’left arm’, ’

the lid’) but the mask covers the whole instance, OR the mask spills onto extra objects/background beyond the referent; (d)

FRAGMENTED across unrelated regions.

- "ambiguous": the expression could equally refer to other object(s).

IMPORTANT EXEMPTIONS (these are NOT errors -\> still "correct"):

1. ATTRIBUTE = WHOLE INSTANCE. Color/material/clothing/position phrases (’the pink one’, ’yellow shirt’, ’woman in black’,

’man on left’) refer by RefCOCO convention to the WHOLE instance (the whole person/object), NOT just the colored sub-part.

A mask covering the whole instance is CORRECT - do NOT call it over-extended.

2. OCCLUSION / TRUNCATION. If the referred object is partly occluded by other objects or cut off by the image border, a

mask covering only its VISIBLE parts is CORRECT - do NOT call it incomplete. Use the ORIGINAL image to judge what is

actually visible. In particular: if a person is mostly hidden and ONLY THE HEAD (or only a hand, or only a small patch) is

visible, a mask on just that visible part STILL correctly refers to that person -\> "correct". Never penalize a mask for not

covering parts that are hidden or out of frame.

**Table 10 Datasets for tokenizer evaluation.** We sample masks from the original validation annotations.

Dataset Validation data Mask type Masks

COCO \[40\] val2017 Instance 1,000

LVIS \[28\] v1 val, COCO val2017 images Instance 1,000

ADE20K \[111\] SceneParse150 val Semantic region 1,000

EntitySeg \[62\] Low-resolution val Entity 1,000

Cityscapes \[14\] Fine-annotation val Instance 1,000

Return STRICT JSON only: {"verdict": "correct|wrong|ambiguous", "confidence": 0.0-1.0, "reason": "\<=20 words"}

GPT-5.2 \[56\] rewrites each flagged expression with the prompt below; the user message carries the current

expression, the screener’s reason, and the two images. A rewrite the editor marks unfixable is rejected directly;

otherwise it is accepted only when both verifiers judge it correct under the rubric above.

**Re-Refer minimal rewriting prompt (GPT-5.2)**

You repair referring-expression annotations. TWO images: Image 1 = ORIGINAL, Image 2 = MASK (the annotated region outlined

in bright GREEN, background darkened). The current expression has been judged INCORRECT for the green region. Produce the

MINIMAL edit so the expression correctly and UNIQUELY refers to the GREEN-masked region.

Rules:

- Change as few words as possible; preserve the original wording/style.

- Describe the object that is ACTUALLY masked in green. Do NOT switch to a different object category just to make it fit.

- Do NOT introduce a part-name (e.g. ’mast’,’nose’,’arm’) that was not in the original. If the original named a part but

the mask covers the whole instance, RELAX to the whole instance rather than narrowing.

- Add the smallest disambiguator (position/color) only if needed for uniqueness. RefCOCO convention: attribute/clothing

phrases = the WHOLE instance.

- If NO text edit can make it correct (mask is fragmented/partial/on extra regions beyond any clean object), set fixable=

false and keep edited\_expr equal to the original.

Return STRICT JSON only: {"edited\_expr": "...", "edit\_summary": "\<=12 words", "num\_words\_changed": \<int\>, "fixable": true|

false}

## C Evaluation Details

**C.1** **Object Tokenizer**

**Evaluation data.** Table 10 lists the five datasets used for mask reconstruction. We sample 1,000 masks per

dataset, yielding 5,000 evaluation masks. For the first four datasets, we select one mask per sampled image.

For Cityscapes \[14\], we sample multiple instances per image. For ADE20K \[111\], each mask contains the

pixels of one sampled semantic category. We exclude crowd annotations from COCO \[40\] and EntitySeg \[62\],

together with EntitySeg annotations marked for removal. We fix the sampling seeds and reuse the same

masks across tokenizer configurations and prompt settings.

**Spatial prompts and reconstruction.** We derive each spatial prompt from its reference mask. The box

is the tight bounding box of the foreground pixels, and the point is their centroid. Mask input uses the

reference binary mask. We evaluate SAMTok-v2 with point, box, mask, point–box, point–mask, and box–

mask inputs, keeping the tokenizer checkpoint fixed across all six settings. We resize input images directly to

1024 × 1024 pixels and normalize point and box coordinates by the original image dimensions. We threshold

decoder logits at zero and resize the resulting binary masks to the reference resolution using nearest-neighbor

interpolation. SAMTok \[112\] encodes a region from its mask, optionally together with the tight bounding

box of that mask; since the box is derived from the mask, its input is in effect a mask. SAMTok-v2 instead

accepts points, boxes, masks, and their combinations, so a region can also be tokenized when only a click or

a box is available. The matched comparison with SAMTok \[112\] uses box–mask inputs for both tokenizers.

**Metrics and aggregation.** We compute mask IoU and Boundary-F at the reference resolution. Boundary-F √

is the harmonic mean of boundary precision and recall, using a matching tolerance of max(1, 0.008

H2+ W2)

pixels for an image of height H and width W. We average scores over masks and report both overall and per-

dataset results. For size-based analysis, we rank masks by foreground area separately within each dataset,

**Table 11 Re-RES evaluation samples.** The Re-Refer pipeline filters expressions before excluding samples without

COCONut masks.

Dataset Original Unchanged Rewritten Rejected No mask Final

RefCOCO \[95\] 10,834 9,621 1,153 9,037

RefCOCO+ \[95\] 10,758 9,127 1,063 8,904

RefCOCOg \[51\] 4,896 4,176 3,761

Total 26,488 22,924 1,689 1,875 2,911 21,702

**Table 12 Segmentation evaluation protocols.** \<obj\> denotes an object token group.

Setting Joint SFT Expert-SFT, RES Expert, and MOPD

RES Please segment {expression} in Segment one COCO instance: {expression} this image.

GRES Please segment: {expression} Segment all matching COCO instances, or say none: {expression}

MRRS first question Original question Original question followed by Always output a mask.

MRRS earlier answers Templated SegLLM answer with each mask replaced by \<obj\> (*e.g.*, Sure, \<obj\>.)

\<obj\>.

because the datasets differ in image resolution and object scale. COCO \[40\] and LVIS \[28\] share COCO

images of at most 640 pixels on the longer side, and LVIS adds many small long-tail instances. Cityscapes \[14\]

contains 2048 × 1024 street scenes with many small, distant instances, ADE20K \[111\] semantic regions often

cover large parts of the scene, and EntitySeg \[62\] masks include both things and stuff. Ranking within each

dataset draws every size group from all five datasets. The smallest 25% form the small group, the next 25%

form the medium group, and the largest 50% form the large group.

**C.2** **RES, GRES, and MRRS**

**Official and repaired RES.** We evaluate official RES on the val, testA, and testB splits of RefCOCO \[95\]

and RefCOCO+ \[95\], and the val and test splits of RefCOCOg \[51\]. Each example contains an image, a

referring expression, and a target mask. Official evaluation uses the original expressions and masks. Re-RES

uses the three validation splits with expression filtering and COCONut \[19\] masks. Table 11 gives the sample

counts. Unchanged and Rewritten denote expressions retained directly or accepted after rewriting; Rejected

denotes expressions excluded during text filtering. No mask counts retained expressions without an available

COCONut \[19\] mask. The final evaluation contains 21,702 expressions, and all models use the same retained

samples. Of the 1,689 rewritten expressions, 263 have no COCONut mask, so the final set contains 1,426

accepted rewrites.

**Input prompts and decoding.** Table 12 compares the two segmentation evaluation protocols. Joint SFT

uses short segmentation instructions for RES and GRES and retains the original SegLLM \[82\] conversations

for MRRS, in which each earlier assistant answer is a short templated reply (*e.g.*, Sure, \<obj\>.) whose

reference mask is replaced by an object token group. Expert-SFT, the RES Expert, and the MOPD students

at all five scales use instance-specific instructions. For MRRS, this protocol appends Always output a mask.

to the first question and reduces each earlier assistant answer to its object token groups followed by a period.

We parse object tokens from the final answer and decode them with the frozen object tokenizer. Decoder

logits are resized to the original image resolution with bilinear interpolation and thresholded at zero. Outputs

without a decodable object token group produce an empty mask.

**Segmentation metrics.** Within each evaluated split, letˆ︂ Mi and Mi denote the predicted and reference

masks for example i. We compute

![Equation 8](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-08.png)

We compute IoU at the original annotation resolution. An empty prediction on an example with a target has

an IoU of zero and adds the full target area to the cumulative union. Each expression contributes once to

gIoU, while cIoU accumulates intersections and unions over the split. Scores are reported on a 0–100 scale.

**Generalized referring segmentation.** We follow the GRES \[42\] evaluation protocol on the val, testA,

and testB splits of gRefCOCO. We merge all predicted instance masks into a single union mask and compare

it with the union of the reference targets. A no-target example receives an IoU of one when the prediction is

empty and zero otherwise. A false-positive mask on a no-target example adds to the cumulative union but

not to the intersection, so it lowers cIoU. N-acc and T-acc measure whether the model correctly decides if

the expression refers to any object in the image. N-acc is the fraction of no-target examples with an empty

prediction. T-acc is the fraction of target-present examples with a nonempty prediction. Both use mask

emptiness rather than an IoU threshold.

**Multi-round reasoning segmentation.** Following SegLLM \[82\], we use MR-RefCOCO, MR-RefCOCO+,

and MR-RefCOCOg and evaluate target turns with one to five preceding interaction rounds. Each input

contains the image, the preceding questions and answers, and the current query. Earlier assistant answers

contain reference masks, which we encode with the evaluated model’s own frozen object tokenizer. The

model must therefore use the masks from earlier rounds to resolve the current query, which tests reasoning

over interleaved text and masks. Table 12 gives the conversation format for each protocol. We evaluate

each target turn independently using its reference history and score the predicted target mask. Each history

length includes the conversations containing that target turn.

**Score aggregation.** We first compute metrics within each split or dataset–history combination. The official

RES summary averages gIoU over eight splits, Re-RES averages over three validation splits, and GRES

averages over val, testA, and testB. MRRS averages over the fifteen combinations of three datasets and five

history lengths. All component scores receive equal weight. The RES Expert table reports GRES N-acc on

the validation split.

**C.3** **Region Captioning**

**Benchmark and region inputs.** We evaluate region captioning on the 100 annotated objects in DLC-

Bench \[39\]. Each example provides an image, a target mask, and positive and negative questions about the

target. We generate one detailed description per object. For SAMTok-v2, full-image evaluation supplies the

image and the target mask encoded as object tokens. Zoom-in evaluation additionally supplies a crop of the

target region and its mask encoded in crop coordinates. Zoom-in evaluation crops every target object. The

REGC scores in Tables 2 and 5 and in Tables 23 and 25 use the zoom-in setting, and Table 4 reports the

full-image and zoom-in settings separately.

**Crop construction and generation.** For zoom-in evaluation, we expand the tight target bounding box

by a factor of 1.5 about its center. We pad the shorter side to cap the aspect ratio at 4:1 and enforce a

minimum side length of 112 pixels before clamping the crop to the image bounds. Crops with a longest

side exceeding 1024 pixels are resized to that length, using Lanczos interpolation for the image and nearest-

neighbor interpolation for the mask. Caption instructions request a detailed description of the encoded region.

We select the instruction deterministically from the corresponding full-image or zoom-in template pool using

the object identifier. The zoom-in instruction additionally identifies the crop and its region tokens. We use

greedy decoding with thinking disabled and a maximum of 512 generated tokens. Before scoring, we remove

object token groups and end-of-sequence tokens from the generated description.

**Question-based scoring.** We follow the default DLC-Bench \[39\] evaluation, whose evaluator is Llama-3.1-

8B-Instruct \[27\], run at temperature zero with a maximum of four output tokens. The same evaluator scores

all models. For each benchmark question, the evaluator receives the generated description, the question, and

its answer choices. It selects an answer using the description alone. Each answer choice has a weight supplied

by DLC-Bench \[39\]. We assign the selected choice’s weight to the question, average over positive and negative

questions separately, and multiply each mean by 100. The reported Ave. is the unweighted mean of Pos and

Neg.

The evaluator uses the following prompt, where the fields in braces are replaced by the description, question,

and answer choices:

**DLC-Bench scoring prompt (Llama-3.1-8B-Instruct)**

You will be given a generated description of an image region, and a multiple-choice question about what that description

mentions. Pick the single most applicable choice based ONLY on the description text.

Description: {DESCRIPTION}

Question: {QUESTION}

A. {CHOICE\_A}

B. {CHOICE\_B}

...

Answer with just the letter (A-{LAST\_LETTER}).

**C.4** **Dense Grounded Captioning**

**Evaluation data and generation.** For DGC-Bench, we evaluate on 300 SA-1B \[33\] images and 300

COCO \[40\] images. Each image has a dense reference caption, phrase-to-object associations, and an an-

notated object pool containing masks and category labels. The backbone encodes images at native resolution

in the manner of NaViT \[17\], so the number of visual tokens grows with image area; after 2×2 token merging,

each visual token covers a 32×32 pixel patch. We cap each image at 2,048 visual tokens, the training budget,

which corresponds to at most about 2.1M pixels. SA-1B images, which produce about 3,300 visual tokens at

native resolution, are therefore downscaled with their aspect ratio preserved, whereas COCO images, at about

270 visual tokens, fall within the budget and keep their original size (Table 19). We use greedy decoding

with thinking disabled. The generation instruction is:

## DGC generation instruction

Describe this image in detail. For each object you mention, output its segmentation mask inline, right after the phrase

that refers to it.

**Baselines.** SAMTok \[112\] and Sa2VA \[96\] are scored with the same scorer, reference deduplication, and

judge as SAMTok-v2, using greedy decoding. Each baseline uses its official grounded-captioning prompt,

“Could you please give me a brief description of the image? Please respond with interleaved segmentation

masks for the corresponding parts of the answer.”, and its native output format: SAMTok pairs each marked

phrase with the mask tokens that follow it, and Sa2VA assigns each \[SEG\] token to the preceding \<p\>. . . \</p\>

phrase. Using each baseline’s native prompt and output format keeps its evaluation consistent with how it

was trained.

**Prediction parsing and mask alignment.** We split the generated caption at grounded-phrase boundaries

and pair each phrase with the object token groups that immediately follow it. A phrase associated with several

objects produces several masks, which we merge into one union mask; reference associations are merged over

their object IDs in the same way. Predicted groundings without any decodable mask and reference associations

with an empty union are discarded, and images without reference objects are skipped. We resize predicted

and reference masks to a common grid whose longest side is 384 pixels, preserving the reference aspect ratio

and using nearest-neighbor interpolation.

**Reference deduplication.** Several reference phrases can link to the same set of objects. We collapse

associations with identical object-ID sets into a single reference item whose phrase alternatives include all

collapsed phrases, reducing the number of reference items from 2,930 to 2,549 on COCO and from 3,906

to 3,701 on SA-1B. A prediction is phrase-compatible with an item when it is compatible with any of its

alternatives.

**Spatial and semantic matching.** We match predictions greedily in their generated order. For each predic-

tion, we rank the unmatched reference items by mask IoU, consider only candidates with IoU of at least 0.5,

and assign the prediction to the first candidate that passes the phrase compatibility check. Each prediction

and reference item participates in at most one match. A prediction whose mask reaches IoU 0.9 with an

already matched prediction cannot be matched, so a repeated mask is credited only once. For phrase compat-

ibility, we lowercase both phrases, replace non-alphanumeric characters with spaces, remove stopwords and

single-character tokens, and strip a trailing “s” from tokens longer than three characters. A pair is compatible

when the last remaining tokens agree or one token set contains the other; all other pairs are judged by Mistral

Medium 3.5 \[53\] with the phrase-matching prompt below. Judge decisions are cached by phrase pair and

shared across models. Within each image, GR is the number of matched reference items divided by the

number of reference items, and mIoU is the mean IoU over matched pairs, set to zero when no pair matches.

P is the fraction of predictions with a decodable mask that are validated, either by a match or by reaching

IoU 0.5 with an object in the full annotated pool whose category is phrase-compatible under the same check.

**Caption assessment.** Phrase matching, coverage, and correctness are judged by Mistral Medium 3.5 \[53\]

at temperature zero, with output limits of 3, 120, and 60 tokens, respectively. Failed requests are retried for

up to four attempts in total. The exact prompts are listed below.

For phrase pairs that fail the lexical check, the evaluator decides whether two phrases can refer to the same

object, accepting synonyms and hypernym–hyponym pairs while rejecting sibling categories and part–whole

pairs.

**Phrase-matching prompt (Mistral Medium 3.5)**

Could these two phrases refer to the SAME object in an image? Answer YES if they name the same thing, OR if one is a more

general or more specific term for the other (hypernym/hyponym, e.g. "skyscraper"/"building", "fire truck"/"vehicle", "rose

bush"/"plant", "boy"/"person"). Answer NO only if they are clearly different objects, sibling categories (e.g. "car"/"truck

"), or one is just a part of the other. Reply only YES or NO.

A: "{PHRASE\_A}"

B: "{PHRASE\_B}"

Cov is the fraction of reference phrases (one per reference association, before deduplication) whose content

the generated caption mentions. The evaluator receives the caption and the indexed reference phrases in a

single request per image and returns the indices of mentioned phrases; a response that cannot be parsed as

a list of indices counts as covering no phrases.

**Coverage prompt (Mistral Medium 3.5)**

Caption:

"{GENERATED\_CAPTION}"

For each numbered phrase below, is that thing mentioned/described in the caption? Reply with a JSON list of the indices

that ARE mentioned, e.g. \[0,2,5\].

0: {REFERENCE\_PHRASE\_0}

1: {REFERENCE\_PHRASE\_1}

...

Corr is the fraction of atomic claims in the generated caption supported by the reference caption and the

image’s object categories, provided as sorted unique names truncated to 1,500 characters. The judge sees

text only. Responses without valid JSON or with zero claims define no fraction and are excluded from the

average.

**Correctness prompt (Mistral Medium 3.5)**

You verify a CANDIDATE image caption against REFERENCE ground-truth info about the same image. Decompose the candidate into

atomic factual claims. Count how many are SUPPORTED vs CONTRADICTED/UNSUPPORTED by the reference. Reply ONLY as JSON {"

supported":N,"total":M}.

REFERENCE caption: "{REFERENCE\_CAPTION}"

REFERENCE objects present: {OBJECT\_CATEGORIES}

CANDIDATE: "{GENERATED\_CAPTION}"

**Comparison with GCG.** For the controlled comparison, we score the same perturbed predictions against

the corresponding sparse GCG references from GranD-f \[67\] using the GLaMM \[67\] evaluation implementation.

**Table 13 General VQA evaluation.** Question counts refer to the evaluated sets.

Benchmark Evaluation split Questions Metric

DocVQA \[52\] Validation 5,349 ANLS

MMBench \[45\] English development (v1.0) 1,164 CircularEval accuracy

MME \[22\] Perception and cognition 2,374 Category scores

MMMU \[99\] Validation 900 Accuracy

RealWorldQA \[87\] Test 765 Accuracy

SEED-Bench \[37\] Image subset 14,232 Accuracy

We merge masks associated with each phrase and align them to the reference resolution. Table 7(a) reports

the two protocols in separate columns for the same perturbations. AP50 uses class-agnostic mask matching at

IoU 0.5, with confidence 1.0 for every predicted phrase mask. Grounding recall in this protocol, denoted gRec

to distinguish it from our GR, uses greedy one-to-one matching with both mask IoU and phrase similarity

thresholds of 0.5. Phrase similarity is the cosine similarity between mean-pooled final-layer embeddings from

BERT \[20\], using the bert-base-uncased checkpoint. These metrics are less reliable for current MLLMs,

which produce long captions that mention far more objects than the few phrases annotated in a sparse GCG

reference. Correct groundings of unannotated objects then count as false positives: adding valid objects

lowers AP50 by 3.0 points in Table 7(a). Because every mask receives the same confidence and matching is

class-agnostic, AP50 also ignores which phrase a mask is attached to, so shuffling masks among phrases leaves

it unchanged. The BERT similarity threshold compares sentence embeddings rather than referents, so it can

reject synonyms and hypernyms and accept different objects described in similar words.

**Aggregation.** We compute GR, P, mIoU, Cov, and Corr within each image and take their unweighted mean

over the images of each subset. P is zero for an image without decodable predictions, and Corr excludes

responses that define no fraction. The summary DGC score is the unweighted mean of SA-1B and COCO

GR. Perturbation results report score changes within each subset and then average the two changes equally.

**C.5** **General Visual Question Answering**

**Evaluation data and generation.** The six benchmarks cover complementary abilities. DocVQA \[52\] tests

reading and reasoning over text in document images. MMBench \[45\] and SEED-Bench \[37\] test a broad range

of perception and reasoning skills through multiple-choice questions. MME \[22\] tests perception and cognition

with paired yes/no questions. MMMU \[99\] tests college-level subject knowledge over charts, diagrams, and

other expert images. RealWorldQA \[87\] tests spatial understanding of real-world scenes, including images

captured from vehicles. Table 13 summarizes the six evaluation sets. DocVQA \[52\] contains 5,349 validation

questions over 1,286 document images, with multiple questions associated with each document. MMBench \[45\]

contains 1,164 original questions in our English development set; rotating their answer choices produces 4,329

evaluation entries, which are grouped by original question for CircularEval. MME \[22\] contains 2,374 yes/no

questions organized into 1,187 pairs, with two questions about each image. These cover ten perception

and four cognition categories. MMMU \[99\] evaluation uses all 900 validation questions across 30 subjects

in six disciplines, including both single-image and multi-image questions. RealWorldQA \[87\] contains 765

image–question examples. Our SEED-Bench \[37\] evaluation contains 14,232 image-based multiple-choice

questions covering nine evaluation dimensions. We use the dataset-specific prompts and scoring procedures

in VLMEvalKit \[21\]. For SAMTok-v2 and its corresponding backbones, we use greedy decoding with thinking

disabled and a maximum of 2,048 generated tokens per question.

**Answer extraction.** We first extract multiple-choice and yes/no answers with VLMEvalKit \[21\], matching

option letters, option text, or yes/no responses. Unresolved answers use GPT-4o-mini \[55\] for model-assisted

matching. We retain each benchmark’s native scoring procedure for free-form answers.

**Dataset-specific scoring.** DocVQA \[52\] uses average normalized Levenshtein similarity (ANLS), taking

the best match among the accepted reference answers for each question. MMBench \[45\] uses CircularEval: a

question counts as correct when the model answers all evaluated permutations of its answer choices correctly.

MMMU \[99\], RealWorldQA \[87\], and the image subset of SEED-Bench \[37\] use their dataset-specific accuracy

evaluators. For MME \[22\], each category combines question accuracy and paired-question accuracy, where

the latter requires both questions about an image to be answered correctly. We sum the category scores into

perception and cognition totals, with maxima of 2,000 and 800, respectively.

**Six-benchmark average.** We express the five non-MME benchmark scores on a 0–100 scale and rescale

the MME perception-plus-cognition total SMME, whose maximum is 2,800, to the same scale. The reported

VQA average gives each benchmark equal weight:

![Equation 9](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-09.png)

![Equation 10](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-10.png)

**C.6** **Compared Methods**

We evaluate the released checkpoints of the compared methods: Sa2VA-4B and Sa2VA-8B for Sa2VA \[96\],

InternVL2\_5-HiMTok-8B for HiMTok \[80\], STAMP-2B-uni for STAMP \[43\], and Qwen3.5-4B and Qwen3.5-9B

for Qwen3.5 \[65\]. Each method runs with its released inference code and prompt templates, and its outputs are

scored with the protocols in Appendices C.2–C.5. SAMTok \[112\] releases three 4B variants that differ in train-

ing data. The original model (o, Qwen3-VL-4B-SAMTok) is trained on mask generation, mask understanding,

and general VQA data. The understanding variant (u, Qwen3-VL-4B-SAMTok-dam) is trained only on mask

understanding data, and the understanding and generation variant (u+g, Qwen3-VL-4B-SAMTok-co) is trained

on mask generation and mask understanding data without general VQA. The 8B model (Qwen3-VL-8B-SAMTok)

uses the same data as the original 4B model. HiMTok \[80\] and STAMP \[43\] do not produce masks within

captions, and Qwen3.5 \[65\] has no mask output, so the corresponding entries in Table 2 are left blank.

## D Additional Experimental Results

**D.1** **Object Tokenizer**

**Prompt types.** Table 14 reports all six prompt settings across datasets and object sizes. Sparse prompts

vary most across region types. On COCO \[40\], replacing the mask with a point reduces IoU from 77.5 to 70.9.

On the semantic regions of ADE20K \[111\], the same change reduces IoU from 69.0 to 50.9, whereas a box

reaches 60.7. On Cityscapes \[14\], point and mask inputs obtain 56.2 and 57.1, respectively. A point alone

specifies the target region only coarsely, which explains these gaps; it is also the cheapest prompt a user can

provide, and SAMTok-v2 still reaches 62.6 overall IoU from points alone. Spatial cues contribute most on

small objects. Adding a box to a mask raises small-object IoU from 45.5 to 49.5 and Boundary-F from 79.8

to 94.8, while large-object IoU changes from 84.1 to 84.2. Mask inputs alone therefore provide most of the

information for large regions, but combined prompts improve the reconstruction of small regions.

**Comparison with SAMTok.** SAMTok \[112\] takes a mask together with its bounding box as its default

input, so it is effectively a mask-input tokenizer. In our evaluation it preserves fidelity only under this box–

mask setting: its overall IoU falls to 22.7 with mask inputs alone, to 5.6 with point inputs, and to 14.8 with

point–box inputs. SAMTok-v2 instead accepts every prompt type and retains at least 50.9 IoU on every

dataset under every setting. Table 15 separates the matched box–mask comparison. SAMTok-v2 improves

IoU on small objects from 45.1 to 49.5 and Boundary-F from 83.0 to 94.8. The tokenizer is trained only on

SA-1B \[33\], and the largest gain appears on the zero-shot street scenes of Cityscapes \[14\], where small-object

IoU increases from 18.1 to 31.9. On medium and large objects, the two tokenizers remain within one IoU

point overall. The exception is ADE20K \[111\], where SAMTok \[112\] leads at every size and its overall IoU

of 73.3 exceeds our 68.9. Accepting every prompt type through a single two-token representation therefore

involves a trade-off on large semantic regions.

**Configuration effects.** Table 16 extends the configuration ablation. Increasing K from 256 to 2048 raises

IoU by 2.4 points on small objects and 1.1 points on large objects. A further increase to 4096 changes each size

group by at most 0.4 points. Increasing D from 2 to 4 improves all size groups, by 1.9–2.6 points. Its effect is

uneven across datasets: ADE20K \[111\] gains 5.7 points, whereas the other four datasets gain 1.0–1.6 points.

Increasing T from 2 to 8 at K = 512 changes each size group by at most 0.6 points. The reconstruction gain

of D = 4 does not transfer to the MLLM. We train two otherwise identical 4B models through mid-training

**Table 14** **Mask reconstruction by prompt, dataset, and object size.** P, B, and M denote point, box, and

mask inputs. Scores are percentages. Each row group uses the same 5,000 evaluation masks, and each checkpoint is

fixed across prompt settings.

IoU Boundary-F

Method Group P B M P+B P+M B+M P B M P+B P+M B+M

COCO 70.9 74.3 77.5 75.6 77.9 78.2 81.3 86.5 88.6 87.4 89.6 89.9

LVIS 67.8 71.1 73.0 72.6 74.1 74.0 87.0 92.9 91.3 94.0 95.4 95.9

ADE20K 50.9 60.7 69.0 64.0 68.8 68.9 57.1 69.2 76.2 71.5 76.0 76.3

EntitySeg 67.1 74.4 77.7 76.2 78.4 78.5 79.4 88.6 89.2 90.2 92.3 93.0

Cityscapes 56.2 57.9 57.1 59.4 60.0 59.6 95.0 97.5 88.3 98.1 97.6 98.1

SAMTok-v2

Small 44.4 47.9 45.5 48.5 49.2 49.5 86.7 93.7 79.8 94.0 93.6 94.8

Medium 62.3 65.8 69.7 67.7 69.7 69.5 83.6 89.1 91.1 90.2 91.1 91.6

Large 71.8 78.5 84.1 81.0 84.2 84.2 74.7 82.5 88.0 84.4 88.0 88.1

Overall 62.6 67.7 70.9 69.6 71.9 71.8 79.9 86.9 86.7 88.2 90.2 90.6

COCO 7.2 14.4 28.2 18.1 50.1 77.7 11.9 20.1 33.9 23.7 57.5 89.0

LVIS 6.5 13.0 25.0 16.3 49.0 72.6 10.3 17.5 32.0 20.8 60.1 91.6

ADE20K 6.2 15.3 24.4 17.7 42.5 73.3 11.8 22.8 27.8 25.9 46.5 79.3

EntitySeg 5.7 15.5 26.2 18.0 41.4 78.0 10.5 23.9 29.6 25.9 48.4 90.4

Cityscapes 2.2 3.3 9.6 4.0 20.0 54.3 5.3 6.3 22.4 7.6 35.9 87.5

SAMTok \[112\]

Small 0.9 1.3 10.1 2.2 22.5 45.1 3.5 5.3 19.1 7.8 38.7 83.0

Medium 3.9 6.1 21.1 8.4 46.4 69.8 8.6 13.3 32.7 16.4 61.2 90.7

Large 8.8 20.9 29.8 24.3 46.8 85.0 13.9 26.9 32.4 29.5 49.4 88.3

Overall 5.6 12.3 22.7 14.8 40.6 71.2 10.0 18.1 29.1 20.8 49.7 87.6

and multi-task fine-tuning, differing only in the tokenizer depth. The D = 4 model improves no downstream

task: dense grounded captioning recall drops by about two points on both evaluation subsets, matched-mask

IoU and the VQA average are unchanged, and segmentation results stay within about one point on average.

Each object also costs six tokens instead of four, and under the 512-token generation limit, 93–94% of dense

caption responses no longer terminate within the budget, compared with 2–4% for D = 2. We therefore

retain D = 2.

**D.2** **Mid-training**

Tables 17 and 18 report the numerical results for Figure 5, together with comparisons of learning rates and

VQA data shares.

**Data and model scale.** Across the data-scale rows, grounded recall rises together with coverage and

grounding precision, while matched-mask IoU and caption correctness stay nearly constant, so additional data

mainly adds correctly grounded objects rather than better masks or text. Across model scales, grounding

precision on SA-1B rises monotonically with dense model size (77.8 to 83.8), while grounded recall is nearly

flat beyond 4B. The VQA average stays within 0.9 points across data scales (Table 18).

**Evaluation resolution.** Training caps each image at 2,048 visual tokens, whereas SA-1B images at native

resolution produce about 3,300. Table 19 evaluates the same checkpoints at both input sizes. Object recall

counts a reference object as recalled when any predicted mask reaches IoU 0.5, without phrase matching;

the IoU is computed on the common 384-pixel grid used only for scoring (Appendix C.4), and objects are

grouped by their pixel area in the original image into small (\<322), medium (322–962), and large (\>962). At

native resolution, the 9B, 27B, and 35B-A3B models lose 19.7, 30.3, and 12.4 points of grounded recall, the

9B and 27B models predict far more masks (35.5 and 45.3 per image, compared with 30.2 at 4B), and their

recall falls most for small and medium objects. These three models share the larger 27-layer vision encoder

with hidden dimension 1,152. The 0.8B, 2B, and 4B models use smaller encoders with 12, 24, and 24 layers

and show no such degradation: the 4B model changes by at most 0.6 points, and the 0.8B and 2B models

score slightly higher at native resolution. At the training budget, the recall of the 9B and 27B models is

**Table 15** **Matched box and mask comparison by dataset and object size.** Both tokenizers use the same

masks. The better score in each pair is shown in bold. Scores are percentages.

IoU Boundary-F

Dataset Method Small Medium Large Small Medium Large

**78.5** **87.6** **84.5** SAMTok \[112\] 57.0 93.3 93.6

COCO **60.0** **98.4** **94.2** SAMTok-v2 78.4 87.2 83.5

SAMTok \[112\] 41.1 72.6 88.5 84.2 96.1 93.0

LVIS **45.8** **73.3** **98.0** **97.6** **94.0** SAMTok-v2 88.5

**59.2** **69.9** **82.1** **84.4** **78.8** **77.1** SAMTok \[112\]

ADE20K SAMTok-v2 56.6 63.8 77.6 82.9 74.7 73.8

**79.1** **91.5** SAMTok \[112\] 49.9 89.1 91.5 90.5

EntitySeg **53.0** **96.4** **93.3** **91.1** SAMTok-v2 78.7 91.1

SAMTok \[112\] 18.1 48.7 75.1 63.9 93.7 96.2

Cityscapes **31.9** **53.4** **76.5** **98.3** **98.2** **97.9** SAMTok-v2

**69.8** **85.0** **88.3** SAMTok \[112\] 45.1 83.0 90.7

Overall **49.5** **94.8** **91.6** SAMTok-v2 69.5 84.2 88.1

**Table 16 Tokenizer configurations by object size and dataset.** All results use mask inputs and report IoU in

percent. The default configuration is shown in bold.

Configuration Object size Dataset

T D K Small Medium Large COCO LVIS ADE20K EntitySeg Cityscapes Overall

43.1 67.4 83.0 75.9 71.9 66.4 76.3 55.1 69.1

44.3 68.0 83.4 76.5 72.0 67.7 76.8 56.0 69.8

45.4 69.0 83.9 77.4 72.9 68.3 77.4 56.8 70.5

45.5 69.7 84.1 77.5 73.0 69.0 77.7 57.1 70.9

45.6 69.4 84.5 77.9 73.1 69.4 77.7 57.0 71.0

43.7 67.8 83.3 76.6 72.0 67.1 76.8 55.3 69.5

44.3 68.1 83.5 76.7 72.1 67.3 77.1 56.0 69.8

47.9 72.3 86.0 79.1 74.0 74.7 79.2 58.3 73.1

within 1.2 points of the 4B model in every size group. COCO images, at about 270 visual tokens, fall within

the budget and are unaffected. We therefore evaluate all models at the training budget.

**Training trajectories.** Table 20 shows that grounded recall is largely established early. After 7.9B tokens,

about one quarter of the roughly 30B-token training budget, SA-1B GR reaches 61.4, 60.0, 61.8, and 63.2 at

4B, 9B, 27B, and 35B-A3B, compared with final values of 64.0, 64.2, 64.9, and 65.3. The final checkpoints

exceed the 7.9B checkpoints at every scale, while precision stays within 80.5–83.8. On COCO, GR increases

from 63.1 to 66.6 at 4B, 61.0 to 65.4 at 9B, 64.5 to 67.1 at 27B, and 66.5 to 67.6 at 35B-A3B.

**Training configurations.** Table 21 compares training configurations at 4B and 35B-A3B. Increasing the

LoRA rank from 256 to 1024 raises SA-1B GR from 61.3 to 63.0, and full fine-tuning performs best, reaching

64.0 on SA-1B and 66.6 on COCO. At rank 256, Qwen3.5 \[65\] exceeds Qwen3-VL \[4\] by 6.2 points on SA-1B

and 5.6 points on COCO. At 35B-A3B, ESFT \[84\] exceeds LoRA by at least 5.5 points of GR on SA-1B,

and the two expert selections stay within 0.6 points of each other on both domains. The default selects

the 468 routed experts (of 10,240) whose routing concentrates on grounded captioning, carrying 12.7% of

the DGC routing but 5.3% of the VQA routing; it updates far fewer experts than the 1,179-expert selection

and shortens training by about 12%. Their six-benchmark VQA averages are 80.6 for LoRA, 80.2 for 1,179

experts, and 79.9 for 468 experts.

**Learning rate and VQA share.** A learning rate of 5×10−5improves grounded recall over the default

1×10−5at every dense scale (Tables 17 and 18), but it erodes general ability: from 2B upward the six-

**Table 17 Dense grounded captioning after mid-training.** Metrics follow Appendix C.4, and SA-1B is evaluated

at the 2,048-token training budget.

SA-1B COCO

GR ↑ GR ↑

Setting Scale P mIoU Cov Corr P mIoU Cov Corr

*Data scale*

5% data 4B 53.0 77.5 84.4 57.8 76.9 59.1 62.5 85.2 61.7 70.0

20% data 4B 59.7 80.5 84.9 63.5 77.0 63.0 64.8 86.6 63.3 68.9

40% data 4B 63.5 80.9 85.0 66.4 76.3 64.7 65.5 87.1 64.8 68.4

100% data 4B 64.0 81.7 85.2 66.1 77.3 66.6 67.2 87.0 66.1 69.6

*Model scale*

0.8B 56.1 77.8 84.4 60.2 74.4 56.8 59.5 85.1 59.6 65.2 2B 62.1 79.7 84.6 64.1 75.9 59.2 63.5 85.9 63.4 68.7 4B 64.0 81.7 85.2 66.1 77.3 66.6 67.2 87.0 66.1 69.6 9B 64.2 82.9 85.1 66.0 77.5 65.4 68.1 87.5 64.7 69.4 27B 64.9 83.8 85.7 66.2 77.2 67.1 67.5 87.1 66.2 68.5

35B-A3B† 65.3 83.2 85.6 66.9 77.6 67.6 67.9 86.8 66.3 70.4

SAMTok-v2

*Learning rate* 5×10−5

0.8B 62.5 81.2 85.5 63.9 75.2 61.2 63.9 86.0 63.3 66.2 2B 64.0 82.3 85.2 66.3 77.6 62.9 65.4 86.3 66.1 69.2 4B 65.4 83.2 85.7 66.5 77.3 67.9 68.0 87.0 66.3 69.9 9B 66.1 84.0 85.4 67.8 77.9 67.7 68.9 87.7 65.5 70.1

SAMTok-v2

†ESFT with a learning rate of 5×10−5.

benchmark VQA average falls by 2.4–3.7 points, with MMMU \[99\] losing up to 13.5 points. Only the 0.8B

model improves on both sides. Fine-tuning the backbone on grounded data therefore requires a learning

rate chosen for the balance between grounding and general ability, and we keep 1×10−5for the main runs.

Raising the VQA share of the mixture from approximately 8% to 15% recovers 0.5–1.4 points of the VQA

average at 4B and above while keeping the DGC sources unchanged.

**Stability.** Table 22 repeats the 4B configuration with a different seed. GR changes by 0.5 points on SA-1B

and 0.4 points on COCO, and the VQA average by 0.1 points. Individual VQA benchmarks vary more:

MMMU \[99\] is 60.2 and 58.4 under the two seeds, and MME \[22\] is 2245 and 2357. Repeating every

configuration is beyond our training budget, so this repeat serves as the estimate of run-to-run variation for

the mid-training experiments.

**D.3** **Post-training Across Model Sizes**

Table 23 compares Joint SFT and the final MOPD checkpoint at all five dense model sizes. GRES improves

by 2.4–9.1 points, with the largest gain at 2B (70.2 to 79.3). REGC gains range from 0.4 to 6.7 points. RES

improves by 0.2–0.5 points, Re-RES changes by at most 0.3 points, and DGC grounded recall changes by

−1.3 to +0.3 points.

The six-benchmark VQA average improves by 0.2–1.2 points from 2B upward and falls by 1.4 points at

0.8B. Within the average, MOPD lowers MMMU \[99\] and raises RealWorldQA \[87\] at every scale (Table 24).

Compared with their Qwen3.5 \[65\] backbones, the final 4B and 9B checkpoints score 0.5 and 0.1 points lower

on the VQA average and 2.3 and 1.6 points lower on RealWorldQA, respectively.

**Target accuracy of the RES Expert.** Expert-SFT reaches a T-acc of at least 99.9% at every scale. After

RL, T-acc is 99.6% at 4B and at least 98.2% across the five scales.

**MOPD prompt mixture.** Because MOPD normalizes each expert route by its supervised response-token

count and combines the four routes with equal weights, long-response tasks (DGC and VQA) receive full route

weight without requiring a large share of rollout prompts. Starting from the same Cold-start SFT checkpoint,

Table 25 compares a uniform-task mixture that assigns roughly equal prompt counts across tasks (15K RES,

20K GRES, 15K MRRS, 15K REGC, 15K DGC, and 20K VQA) against our default region-focused mixture

(15K RES, 24K GRES, 30K MRRS, 16K REGC, 9K DGC, and 6K VQA). Reducing VQA prompts from 20K

**Table 18 General VQA after mid-training.** Ave. is the 6-benchmark mean, with MME (max 2800) rescaled to

100.

Setting Scale DocVQA MMBench MME MMMU RWQA SEED Ave.

Qwen3.5 \[65\] 0.8B 89.1 63.4 36.3 62.0 70.8 64.6

Qwen3.5 \[65\] 2B 93.2 80.3 49.6 72.0 75.8 74.2

Qwen3.5 \[65\] 4B 95.1 85.1 64.0 77.6 77.2 79.6

Qwen3.5 \[65\] 9B 94.9 87.5 65.7 77.0 77.5 80.8

Qwen3.8 \[66\] 27B 87.1 87.5 70.7 79.3 78.2 80.6

Qwen3.5 \[65\] 35B-A3B 95.6 86.5 69.6 78.7 78.6 82.6

*Data scale*

5% data 4B 94.0 81.8 61.4 66.3 75.3 76.8

20% data 4B 93.7 82.5 61.8 69.2 75.7 77.5

40% data 4B 93.4 82.7 59.1 68.0 75.8 76.6

100% data 4B 94.0 82.6 60.2 68.4 75.3 76.8

*Model scale*

0.8B 88.0 63.4 35.6 57.9 70.7 62.9 2B 92.6 76.2 46.6 65.0 74.6 72.8 4B 94.0 82.6 60.2 68.4 75.3 76.8 9B 95.4 83.9 64.3 70.7 75.7 79.3 27B 94.6 83.4 66.9 70.7 76.0 79.0

35B-A3B† 95.4 84.4 68.7 69.8 76.0 79.9

SAMTok-v2

*Learning rate* 5×10−5

0.8B 87.3 63.3 30.7 60.4 70.4 63.3 2B 91.5 74.2 39.6 66.4 73.7 70.4 4B 91.5 77.4 46.7 68.0 74.4 73.1 9B 94.6 81.4 52.3 69.2 75.1 76.0

SAMTok-v2

*15% VQA data*

4B 93.9 83.2 62.0 71.5 75.7 78.2

SAMTok-v2 9B 94.2 85.1 66.2 70.8 76.2 79.8 27B 92.9 83.6 69.8 72.7 75.8 79.8

†ESFT with a learning rate of 5×10−5.

to 6K and DGC prompts from 15K to 9K in the region-focused mixture does not degrade either task: the

VQA average holds at 79.1 (vs. 79.0) and DGC grounded recall increases from 64.6 to 65.5, consistent with

route-level token normalization preventing low-share routes from being starved. The freed prompts go mainly

to multi-round segmentation and GRES. REGC nonetheless improves by 2.9 points at a nearly unchanged

REGC prompt count (68.6 vs. 65.7, with positive question accuracy rising from 48.7 to 51.3 and negative

question accuracy from 82.6 to 86.0 on DLC-Bench \[39\]), MRRS edges up (81.7 vs. 81.5), and GRES (79.5

vs. 80.9) and Re-RES (85.0 vs. 85.4) trade off slightly.

**D.4** **Benchmark Validation**

**Re-Refer human audit.** One annotator reviews 300 samples drawn by stratified sampling from the three

validation splits. Each sample shows the image, the expression, and the mask highlighted on the image. The

sample is labeled correct, expression error (the expression does not identify the masked object or matches

several objects), or mask error (the mask misses or includes a substantial region). Samples appear in random

order, and the annotator does not see the construction decisions or the evaluation protocol. Samples are

drawn under two protocols: the original expression with the original mask, and the Re-RES expression with

the COCONut \[19\] mask. Table 26 lists the error rates by subset. Rewriting reduces the error rate of flagged

expressions from 71.6% to 15.2%, rejected expressions are erroneous more often than retained ones (41.3% vs.

13.8%), and the Opus 5.5 \[2\] review reproduces both contrasts at lower absolute rates. The p-value reported

in Section 5.4 for the error reduction among flagged expressions comes from a two-sided Fisher’s exact test

on the human labels (48 of 67 versus 7 of 46 erroneous, p = 3.1 × 10−9). Retained expressions are identical

**Table 19 SA-1B DGC at native resolution and at the training budget.** Native denotes the original SA-1B

resolution (about 3,300 visual tokens per image); 2048 denotes images resized to the 2,048-token training budget. GR

is grounded recall, Objs is the number of predicted masks per image, and scores are percentages.

Scale Input GR Objs Small Medium Large

Native 57.4 36.7 4.9 15.3 41.8

0.8B 56.1 37.3 4.1 14.8 41.4

Native 63.4 31.0 5.5 19.0 44.5

2B 62.1 31.9 5.6 18.5 44.7

Native 64.6 30.2 6.6 20.7 46.5

4B 64.0 30.5 7.2 20.9 46.7

Native 44.5 35.5 1.2 4.7 35.0

9B 64.2 29.7 6.5 19.7 46.6

Native 34.6 45.3 1.1 3.1 26.5

27B 64.9 29.6 6.5 20.8 47.2

Native 52.9 34.8 2.1 8.6 41.8

35B-A3B 65.3 29.0 6.2 20.9 47.6

Object recall

under both protocols, and their error rates do not differ significantly (13.8% and 15.8%; Fisher’s exact test,

![Equation 11](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-11.png)

**Reference mask audit.** In the human audit, mask errors occur in 2.8% of samples with original masks and

2.5% with COCONut \[19\] masks, so both mask sources identify the target object. Mask quality differs at the

boundary. The same annotator conducts a blinded review of 150 masks in two strata: 75 random samples

and 75 samples where the SAM2.1 \[68\] alternative mask and the original mask disagree (IoU\<0.8). Among

the 66 random samples with all three mask sources available, 77.3% of COCONut masks, 59.1% of original

masks, and 65.2% of SAM2.1 masks receive a good rating. Among the 48 disagreement samples with all

three sources available, 75% of COCONut masks and 33% of original masks receive a good rating. No rated

COCONut mask has a major error in either stratum.

**DGC perturbations.** We perturb fixed outputs from the 4B Joint SFT checkpoint and average the score

changes across the two 300-image subsets. Table 7(a) compares DGC-Bench with the GCG metrics from

GLaMM \[67\]. Deleting groundings costs 18.0 points of DGC grounded recall but only 2.2 points of GCG

AP50. Shuffling masks reduces DGC grounded recall by 47.3 points and GCG grounding recall by 9.5 points,

while GCG AP50 stays unchanged. Adding valid objects raises DGC grounded recall by 7.6 points but lowers

GCG AP50 by 3.0 points: the sparse GCG references leave many real objects unannotated, and since every

predicted mask carries score 1.0 under this protocol, correct but unannotated additions count as unmatched

false positives. Appending false statements reduces caption correctness by 18.5 points while leaving grounded

recall unchanged.

**Agreement with blinded review.** Claude Opus 5.5 \[2\] reviews four outputs on each of 40 images, with

equal numbers of images from SA-1B and COCO and model identities hidden. The outputs come from

SAMTok-v2 at 4B and 27B, SAMTok \[112\] at 4B, and Sa2VA \[96\] at 4B. Each output is rendered as the

original image beside the predicted masks drawn as colored contours with numeric tags, together with the

caption and its phrase-to-tag mapping. The four outputs of an image appear consecutively in shuffled order,

and the reviewer applies one consistent standard within each group, following the rubric below. Table 7(b)

reports Spearman correlations over all 160 outputs and mean Kendall correlations computed within each

image. Grounded recall, the primary metric, correlates with overall annotation quality at 0.66 and 0.89.

The review guards against inflating grounded recall through indiscriminate enumeration: outputs that add

objects without regard to quality would raise recall but lower judged quality, which these correlations would

expose.

**Table 20 DGC during mid-training.** Tokens denotes the number of processed tokens in billions, which accounts

for the doubled batch size of the 35B-A3B model. GR, P, and Cov denote grounded recall, grounding precision, and

phrase coverage. SA-1B is evaluated at the 2,048-token training budget. Scores are percentages.

SA-1B COCO

Scale Tokens GR P Cov GR P Cov

7.9 61.4 80.5 63.2 63.1 66.4 63.0

15.7 63.6 80.8 65.2 64.5 66.4 65.5

23.6 65.2 81.9 66.5 65.8 66.7 65.8

28.9 64.0 81.7 66.1 66.6 67.2 66.1

4B

7.9 60.0 81.5 62.6 61.0 67.5 61.7

9B 15.7 62.9 81.3 65.9 66.1 68.0 64.6 28.9 64.2 82.9 66.0 65.4 68.1 64.7

7.9 61.8 81.8 63.8 64.5 66.8 62.9

27B 15.7 64.9 82.5 66.1 66.1 67.1 64.5 30.0 64.9 83.8 66.2 67.1 67.5 66.2

7.9 63.2 81.3 65.0 66.5 67.5 64.3

15.7 62.3 82.7 65.9 65.8 68.2 65.5

23.6 65.5 82.5 67.5 67.6 67.5 65.5

30.0 65.3 83.2 66.9 67.6 67.9 66.3

35B-A3B

**Table 21** **Mid-training configurations.** SA-1B is evaluated at the 2,048-token training budget. Scores are

percentages. The default configuration of each group is shown in bold.

SA-1B COCO

Base Training LR GR P GR P

LoRA, rank 256 61.3 82.5 63.3 66.7

LoRA, rank 512 61.0 81.2 62.6 66.1

LoRA, rank 1024 63.0 81.9 64.8 65.6

**Fine-tuning** 64.0 81.7 66.6 67.2

Qwen3.5-4B

![Equation 12](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-12.png)

![Equation 13](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-13.png)

Qwen3-VL-4B LoRA, rank 256 55.1 80.3 57.7 63.2

![Equation 14](assets/samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222/eq-14.png)

LoRA, rank 256 59.8 80.8 63.7 67.3

Qwen3.5-35B-A3B ESFT, 1,179 experts 65.9 82.9 67.1 68.4 **ESFT, 468 experts** 65.3 83.2 67.6 67.9

**Blinded DGC review rubric (Claude Opus 5.5)**

You are an expert evaluator of dense grounded image captions (a detailed caption whose noun phrases are each linked to

segmentation masks).

Each item: a PNG with the original image (left) and the predicted masks (right; each grounding drawn as a coloured contour

with its numeric tag near the object), plus caption\_with\_tags where each grounded phrase is followed by \[k\], and groundings

(tag, phrase, colour, drawn=false means the mask was empty/not drawable). Items come in groups of 4: four different

systems describing the SAME image, in random order. Judge each item on its own merits against the image, but use one

consistent standard across the group.

For each item, evaluate:

1. Each grounding tag k: "correct" (phrase describes what is visible and the mask covers that thing reasonably well), "

bad\_mask" (right thing but mask clearly misses much of it or spills a lot onto other things), "wrong\_target" (mask is on a

different object/region than the phrase names), or "unsupported" (the phrase names something not actually in the image, or

the mask is empty).

2. caption\_claims: your estimate of the number of distinct factual claims in the caption (objects, attributes, counts,

relations, actions), and caption\_false: how many of them are false or not supported by the image.

3. missed\_salient: list (short names) of clearly visible, salient objects/regions in the image that the caption does not

mention at all (things a careful annotator describing the image densely would include). Be consistent across the 4 items of

a group.

**Table 22 Stability of mid-training.** All runs use a learning rate of 1×10−5. SA-1B is evaluated at the 2,048-token

training budget. VQA is the six-benchmark average. Scores are percentages.

Setting Scale GR P GR P VQA

Default seed 4B 64.0 81.7 66.6 67.2 76.8

Alternative seed 4B 63.5 82.0 66.2 67.3 76.9

SA-1B COCO

**Table 23** **Post-training results across dense model sizes.** Scores follow the protocol in Appendix C.2–C.5.

Table 24 breaks down the VQA average.

RES Re-RES GRES MRRS REGC DGC VQA

Scale Stage gIoU gIoU gIoU gIoU Ave. GR Ave.

Joint SFT 74.8 81.9 72.0 78.3 56.2 59.5 65.3

0.8B + MOPD 75.2 82.2 74.4 78.2 59.2 59.7 63.9

Joint SFT 76.8 83.9 70.2 80.1 59.7 62.8 72.8

2B + MOPD 77.1 83.9 79.3 80.4 60.8 62.2 73.0

Joint SFT 78.2 85.2 73.8 80.8 64.8 65.2 77.9

4B + Cold-start SFT 78.7 85.6 79.4 81.9 64.8 62.5 78.8 + MOPD 78.4 85.0 79.5 81.7 68.6 65.5 79.1

Joint SFT 78.7 85.7 74.5 81.8 64.5 66.1 80.4

9B + MOPD 79.2 85.8 80.5 82.3 64.9 64.8 80.7

Joint SFT 79.3 86.1 77.1 83.0 61.6 66.8 79.8

27B + MOPD 79.7 86.2 81.6 83.1 68.3 65.6 80.4

4. Scores (integers): coverage 1-5 (how completely the caption+groundings cover the image’s salient content), correctness 1

-5 (factual accuracy of the caption), grounding 1-5 (quality of phrase-to-mask links overall), overall 1-10 (how useful

this dense grounded caption is as an annotation of the image).

Output one JSON line per item:

{"item\_id": "...", "tags": {"1": "correct", "2": "bad\_mask", ...}, "caption\_claims": int, "caption\_false": int, "

missed\_salient": \["..."\], "coverage": int, "correctness": int, "grounding": int, "overall": int, "note": "\<=25 words"}

Include every tag listed in the item’s groundings.

**Table 24** **VQA benchmarks before and after post-training.** Ave. is the six-benchmark mean defined in

Appendix C.5.

Scale Stage DocVQA MMBench MME MMMU RWQA SEED Ave.

Joint SFT 88.8 67.3 37.0 61.3 71.9 65.3

0.8B + MOPD 88.4 67.4 30.9 64.4 70.9 63.9

Joint SFT 92.7 76.9 47.1 67.3 74.4 72.8

2B + MOPD 92.9 79.3 44.6 73.2 75.9 73.0

Joint SFT 93.8 83.4 60.2 70.1 75.8 77.9

4B + Cold-start SFT 94.1 84.2 60.7 72.8 77.3 78.8 + MOPD 94.4 85.1 57.0 75.3 77.6 79.1

Joint SFT 95.6 84.5 65.3 72.8 76.8 80.4

9B + MOPD 95.6 86.8 61.3 75.4 78.3 80.7

Joint SFT 94.5 84.5 67.2 71.4 76.9 79.8

27B + MOPD 96.1 86.7 63.0 76.0 78.5 80.4

**Table 25 MOPD prompt mixture ablation at 4B.** Both mixtures train for one epoch on 100K prompts from

the same Cold-start SFT checkpoint.

Mixture RES Re-RES GRES MRRS REGC DGC VQA

**78.7** **85.6** **81.9**

Cold-start 79.4 64.8 62.5 78.8 **80.9**

Uniform-task 78.5 85.4 81.5 65.7 64.6 79.0

**Region-focused** **68.6** **65.5** **79.1** 78.4 85.0 79.5 81.7

**Table 26 Blinded audit of Re-Refer.** Error rates (%); human and Opus 5.5 rate the same 300 samples. Original:

original expression and mask. Re-RES: Re-RES expression and COCONut \[19\] mask. Human rates include Wilson

95% intervals. Opus 5.5 rates exclude the 8 samples Opus rated unsure.

n

Subset Protocol Human Opus 5.5

Rewritten Original 71.6 (59.9–81.0) 52.4

Rewritten Re-RES 15.2 (7.6–28.2) 2.2

Rejected Original 41.3 (28.3–55.7) 37.2

Retained Original 13.8 (7.5–24.3) 0.0

Retained Re-RES 15.8 (9.3–25.6) 1.3

## E Related Work

**Region understanding and spatial prompts.** Early sequence models such as Pix2Seq \[11\] formulated

bounding boxes as discrete coordinate tokens, and many region-aware MLLMs adopt this interface in natural

language. Shikra \[10\], MiniGPT-v2 \[9\], and CogVLM \[81\] read and write box coordinates as text, and

Kosmos-2 \[58\] links text spans to discrete location tokens. Qwen-VL \[3\], Qwen2-VL \[78\], Qwen2.5-VL \[5\],

and Qwen3-VL \[4\] represent boxes, and in newer versions also points, as textual coordinates. Ferret \[94\]

combines discrete coordinates with continuous features sampled from a free-form region, and Ferret-v2 \[102\]

extends this design to any-resolution multi-granularity grounding. Molmo \[18\] answers with points written

as coordinates, and PointArena \[13\] evaluates such language-guided pointing. Coordinates work in both

directions, but a point or a box does not specify which pixels belong to an object. A second family feeds

the region to the language model as visual features. GPT4RoI \[103\] interleaves RoI features of user-drawn

boxes with the instruction, and Osprey \[98\] extracts mask-aware visual features for pixel-level understanding.

Describe Anything \[39\] combines focal prompting with a localized visual backbone to keep both region

details and scene context. GAR \[76\] adds mask prompts to the patch embeddings of the whole image and

replays RoI-aligned features from the global feature map, which supports questions over several regions at

once. VGR \[77\] feeds the features of regions selected during reasoning back into the reasoning chain. ViP-

LLaVA \[7\] instead draws arbitrary visual prompts, such as boxes, arrows, and scribbles, directly onto the

image. Perceive Anything \[41\] turns SAM2 features into language model tokens and returns region-level text

together with the mask of a visual prompt. In these models the language model consumes region features but

does not produce them, so the region a model reads and the mask it generates use different representations.

SAMTok \[112\] provides one representation for both directions through two discrete tokens per mask, but its

encoder requires a mask prompt. Building on the promptable encoders of SAM \[33\] and SAM2 \[68\], SAMTok-

v2 maps points, boxes, masks, and their combinations through one encoder and one residual quantizer into

the same two-code vocabulary (Section 2.2). A click, a box, and a mask therefore enter the MLLM in the

same format, and the same codes decode to a mask when the MLLM generates them.

**Mask generation with segmentation decoders.** LISA \[34\] decodes the hidden state of a special segmen-

tation token into a mask, and LISA++ \[92\] extends this design to instance segmentation and segmentation

within dialogue. GSVA \[88\] uses several segmentation tokens for several targets and a rejection token for

absent ones. GLaMM \[67\] interleaves generated text with masks for grounded conversation generation. Pix-

elLM \[69\] replaces the SAM decoder with a learnable segmentation codebook and a lightweight pixel decoder,

and u-LLaVA \[90\] trains task-specific projectors and decoders through joint instruction tuning. Other designs

share more of the perception stack with the mask head. OMG-LLaVA \[104\] uses a frozen OMG-Seg model as

both its visual encoder and its mask decoder. PSALM \[109\] pairs the language model with a Mask2Former-

style decoder that proposes and classifies masks, and GROUNDHOG \[108\] grounds phrases to class-agnostic

entity mask proposals. Sa2VA \[96\] connects an MLLM to SAM2 for dense grounded understanding of images

and videos. Recent work refines this coupling. AnchorSeg \[63\] replaces the single segmentation token with

ordered query banks of reasoning tokens and a location anchor, and Qwen3-VL-Seg \[93\] converts the MLLM’s

predicted box into a mask with a lightweight box-guided decoder. These methods extend text-conditioned

segmenters built without an MLLM. MDETR \[31\] modulates an end-to-end detector with text, CLIPSeg \[49\]

segments from text or image prompts on top of CLIP, and PhraseCut \[86\] introduced phrase-based segmenta-

tion in the wild. Recent examples include InstAlign \[54\], which aligns expression-conditioned instance queries

with phrases for generalized referring segmentation; DeRIS \[15\], which decouples perception from cognition;

SegVLM \[16\], which enhances visual features with deformable convolutions and squeeze-and-excitation blocks;

and RLFSeg \[64\], which maps image latents to mask latents with rectified flow. In the MLLM-based methods

above, masks come from a decoder or proposal selector that reads the language model’s hidden states and is

trained with segmentation supervision.

**Discrete mask representations.** Discrete autoencoders such as VQ-VAE \[74\] represent continuous signals

with short code sequences, and residual quantization in SoundStream \[101\] and RQ-VAE \[36\] shortens these

sequences further for autoregressive modeling. Several MLLMs write masks as symbols. VistaLLM \[61\]

samples contour points with gradient-aware adaptive sampling and quantizes them into coordinate tokens.

Text4Seg \[35\] assigns a text label to each patch of a 16 × 16 grid and compresses each row with run-length

encoding. HiMTok \[80\] learns up to 32 hierarchical mask tokens that a lightweight de-tokenizer decodes

without the image. STAMP \[43\] predicts a binary label for every image patch in one non-autoregressive pass

after a segmentation token, and STAMPlus \[44\] extends this design to structured target lists and a shared

multi-class mask space. SAMTok \[112\] compresses a mask into two residual codes that an image-conditioned

decoder built on SAM2 reconstructs. Following SAMTok \[112\], MedUP \[83\] applies a two-code residual

mask tokenizer to medical images, using it both for region-grounded understanding and for text-guided

segmentation. SAMTok-v2 keeps this two-code budget and aims to scale up this two-code paradigm across

prompt types, dense supervision, and model sizes, because representing regions as discrete vocabulary tokens

is native to autoregressive LLMs. Mask reconstruction is learned when training the tokenizer, which is then

frozen, so MLLM training predicts text and object codes by next-token prediction without a segmentation

loss. The image-conditioned tokenizer decoder recovers output masks at inference.

**Dense grounded data.** Region-language supervision began with manual annotation. Flickr30k Entities \[60\]

links caption phrases to boxes, and PhraseCut \[86\] pairs phrases with region masks. ReferItGame \[32\], Re-

fCOCO and RefCOCO+ \[95\], and RefCOCOg \[51\] provide expressions that each refer to one object, and

gRefCOCO \[42\] adds expressions with several targets or none. Each sample in these datasets links language to

one or a few regions. GranD \[67\] automates large-scale annotation for grounded conversation generation, and

DenseWorld-1M \[38\] combines open-world perception, detailed object captioning, and dense caption merging.

PANORAMA \[59\] addresses panoptic grounded captioning by selecting masks from a phrase-conditioned

proposal pool and introduces the human-annotated PanoCaps benchmark. DenseWorld-v2 extends the

DenseWorld-1M pipeline to all 11.2M SA-1B \[33\] images, using SAM3 \[8\] for instance segmentation and

GAR-1B \[76\] for object descriptions. A recaptioner distilled from a proprietary teacher writes each dense

caption together with its phrase-to-object associations, supports phrases that refer to several instances, and

distinguishes whole objects from their parts (Section 3). We convert these associations into interleaved text

and object token sequences for mid-training, with general VQA replay. PANORAMA grounds phrases by

selecting masks, whereas our data trains the MLLM to generate masks through the same token interface it

reads.

**Evaluation of grounded understanding and generation.** Referring segmentation is commonly evalu-

ated on RefCOCO \[95\], RefCOCO+ \[95\], RefCOCOg \[51\], and gRefCOCO \[42\], whose expressions and masks

are taken as ground truth. COCONut \[19\] relabels COCO images with higher-quality masks. Re-Refer checks

each expression against the image and target mask, minimally rewrites incorrect or ambiguous ones when two

verification models approve the edit, and pairs the result with COCONut masks to form Re-RES (Section 4.4).

We report Re-RES alongside the official protocol. GLaMM \[67\] evaluates grounded conversation generation

with caption metrics together with mask AP50, mIoU, and recall, and PANORAMA \[59\] jointly assesses

captioning and panoptic grounding. DGC-Bench measures phrase-to-mask grounding separately from cap-

tion coverage and factual correctness, and it retains the full annotated object pool so that valid predictions

beyond the reference caption can receive grounding credit (Section 4.4 and Appendix C.4). Under controlled

perturbations, shuffling masks leaves GCG AP50 unchanged while grounded recall drops by 47.3 points (Sec-

tion 5.4). SegLLM \[82\] feeds earlier masks back into the conversation for multi-round reasoning segmentation,

and MIRAS \[6\] studies segmentation when user intent changes across turns. We adopt the SegLLM setting

for MRRS, evaluate region captioning on DLC-Bench \[39\], and report general VQA to measure how much of

the backbone’s ability is retained.

**Reinforcement learning for perception.** GRPO \[71\] estimates advantages from groups of sampled re-

sponses without a value model, and Dr. GRPO \[48\] removes the length and standard-deviation normalization

terms that bias its updates. Seg-Zero \[46\] trains a reasoning model with GRPO, without chain-of-thought

annotations, to output a box and points for a frozen SAM2. VisionReasoner \[47\] uses unified rewards with

Hungarian matching for detection, segmentation, and counting. PixelThink \[79\] scales the reasoning length

to task difficulty and model uncertainty, and Dr. Seg \[72\] adapts GRPO to perception with a look-to-confirm

step and a distribution-ranked reward. TreeVGR \[75\] supervises the intermediate boxes in a reasoning chain

with an IoU reward. SegAgent \[113\] takes a different route and imitates annotator click trajectories with

an interactive segmenter. SAMTok \[112\] applies GRPO to mask generation with textual answer-matching

rewards on the object codes. CycleGRPO \[106\] lets one MLLM describe a region and then localize its own

description, rewarding the overlap between the recovered and target regions without reference captions. Gen-

eralized CycleGRPO \[105\] extends this principle to temporal and spatio-temporal regions. PixVL \[89\] adds

confuser-aware semantic verification and cross-view checks to a mask-text cycle, since re-segmentation IoU

alone does not reflect whether a description identifies the target. Our RES Expert optimizes RES, GRES,

and MRRS with Dr. GRPO, using decoded-mask IoU for examples with targets and correct rejection for

no-target GRES, and our REGC Expert uses CycleGRPO on full images and region crops (Section 4.2).

Both rewards are computed on masks decoded from the generated object codes.

**Capability integration through on-policy distillation.** MOPD \[50\] trains domain experts with rein-

forcement learning from a shared checkpoint and distills them into one student on the student’s own rollouts.

Each prompt is routed to the teacher of its domain, and the per-token difference between teacher and student

log probabilities serves as a reverse-KL policy-gradient signal. Open-MOPD \[1\] attributes the remaining

capability gap to the token-level optimization budget being misallocated across domains with different re-

sponse lengths, and balances token shares across domains. TrustMOPD \[73\] replaces example-level routing

with token-level teacher weights derived from how far each teacher moved during its reinforcement learning.

UP-MOPD \[114\] projects each update so that it does not increase any domain’s loss to first order, and

a Fisher-geometric analysis \[30\] shows that, for specialists sharing one initialization, the MOPD objective

matches Fisher merging to second order. These studies use text domains such as mathematics, code, and

instruction following. Vision-OPD \[97\] applies on-policy self-distillation within one MLLM, transferring the

perception of a crop-conditioned teacher to the full-image policy. Following MOPD \[50\], SAMTok-v2 applies

multi-teacher on-policy distillation to four routes whose outputs differ in form: object code sequences for

segmentation, region descriptions, dense captions with interleaved object codes, and free-form VQA answers.

Cold-start SFT on approximately 80K expert-generated responses initializes the student. Following the token-

share balancing approach of Open-MOPD \[1\], we normalize each route’s loss by its number of supervised

response tokens and weight the four routes equally, so that short segmentation outputs and long textual

responses contribute equally (Section 4.3).

**Distinction from the first version.** SAMTok \[112\] established compact mask tokenization with approx-

imately 5M mixed-task MLLM examples for supervised fine-tuning, followed by reinforcement learning for

mask generation. Its evaluation already covered region understanding, mask generation, and multi-round in-

teraction. SAMTok-v2 preserves its two-code representation length while extending four parts of the pipeline:

*the interface* accepts point, box, and mask prompts; *the data and training stages* add full-corpus dense

grounded annotation and dedicated mid-training; *post-training* develops task experts and integrates their ca-

pabilities through supervised initialization and on-policy distillation; and *evaluation* adds repaired referring

expressions and broader dense grounding coverage alongside existing tasks. Together, these extensions target

flexible region interaction, dense supervision at scale, and balanced capability integration.

## F Visualization Results

**Dense grounded captioning.** Extending Figure 6, Figures 8 and 9 compare the 4B models on six additional

SA-1B images from DGC-Bench. All three models use the same 2,048-token input images, every predicted

mask is rendered on each image, and each displayed phrase is drawn in the color of its mask. Over the

300 SA-1B images, SAMTok-v2 produces 12.7 grounded phrases per image on average, compared with 4.6

for SAMTok \[112\] and 5.6 for Sa2VA \[96\]. The examples show where the additional phrases come from:

SAMTok-v2 grounds people together with their clothing and accessories and names smaller objects such as

fog lights, taillights, and sneakers, while the baselines mostly ground whole people and large background

regions.

**Re-Refer repairs.** Figure 10 shows one accepted repair for each type of expression error. The mask is the

COCONut \[19\] target. The original expressions name a different object, the wrong one of two similar objects,

an object that appears twice, or the wrong category; each repair changes as few words as possible.

**Region captioning, multi-round segmentation, and no-target queries.** Figure 11 shows region cap-

tions on DLC-Bench \[39\], two MRRS conversations, and four GRES queries whose referent is absent from

the image. In the MRRS examples, the final query refers back to the object from an earlier turn, and the

model segments the new target relative to it. These examples come from the 4B model before MOPD.

**Tokenizer reconstruction.** Figure 12 shows reconstructions of one object from each dataset of the tokenizer

benchmark (Table 10). Each object is encoded into two object tokens and decoded back to a mask, and the

IoU against the ground-truth mask is given under each panel. SAMTok-v2 gives masks of similar quality

from mask, box, and point input. SAMTok mostly fails from mask input alone and recovers the object when

the box is given together with the mask, as in Table 1.

**Failure cases.** Figure 13 shows typical errors. On some crowded scenes, the DGC output collapses to one

or a few phrases, so most reference objects are left unmatched and grounded recall drops to 0.06. In GRES,

the model can segment a similar person when the query does not match anyone, and it can answer that there

is no target when the expression fits the person only loosely, as for “the batter holding a baseball.” In region

captioning, the model sometimes adds parts that are not visible in the region, such as the eyes and nose of

a dog or the leg locks of a tripod. The DGC and REGC examples come from the final 4B model, and the

GRES examples come from the 4B model before MOPD.

**SAMTok­v2 4B** **17 phrases**

**SAMTok 4B** **5 phrases**

**A woman in a vibrant green skirt** and **a beige**

**top** poses for a photo, **holding a large, sheer red**

**fabric** above her head. She is **positioned**

**between two large stone pillars** in a covered

**area with a plain, light­colored wall**. To the right,

**a man in a blue patterned shirt** and **dark blue**

**denim jeans stands holding a camera**. **Behind**

**him, another man in a blue long­sleeved shirt**

**crouches down to take a picture**. **A third man**,

**wearing a green shirt** and **a patterned scarf**,

stands observing the scene. \[...\]

**A woman in a green and pink dress** is posing for

**a photo** in front of **a white wall** with **columns**. A

**man in a blue shirt** is taking the picture.

**SAMTok­v2 4B** **17 phrases**

**SAMTok 4B** **4 phrases**

**In a lush green field**, **several people** are

harvesting crops under an overcast sky. **A woman**

**in the foreground**, **wearing a teal blue shirt**,

**light pink pants**, and **a conical hat**, **holds a**

**large bundle of straw over a wooden structure**.

**To her left, another woman wearing a**

**patterned shirt** and **a red headscarf** is bent over,

gathering more straw. **A third person in a pink**

**shirt** and **conical hat** is visible further in the

background. The ground is covered with **a large**

**blue plastic tarp** where harvested grain is spread

out to dry. \[...\]

**A woman in a blue shirt** is standing in a field,

surrounded by **other women** and **a pile of hay**. A

**blue tarp** is on the ground.

**SAMTok­v2 4B** **17 phrases**

**SAMTok 4B** **4 phrases**

**Under a clear blue sky**, **two workers** are

harvesting salt in a flooded salt pan. **The worker**

**on the right**, **wearing a dark jacket**, **blue jeans**,

and **a wide­brimmed hat**, **uses a long pole** to

**gather salt into a conical mound**. **Further back,**

**another worker in a dark shirt** and **hat** also **uses**

**a long pole** to form a pile. **Numerous white,**

**conical salt mounds** are arranged in rows across

the **shallow, reflective water of the pan**. The

calm water creates **clear reflections of the salt**

**mounds** and **the workers**. \[...\]

**A man** is standing in **a field of salt**, holding a

**stick**. **Piles of salt** are visible in the background.

**Sa2VA 4B** **6 phrases**

**A woman in a green and pink dress** stands in

front of **a white wall**, surrounded by **a group of**

**people**, including **a photographer** and **a man in a**

**blue shirt**, taking pictures of her. **A pillar** can be

seen in the background.

**Sa2VA 4B** **7 phrases**

**A group of women** in a field harvesting **crops**,

including **a woman in a blue shirt**, is working

hard to fill **a sack** with **a large pile of grass**. A

**blue tarp** is spread on the ground, and **trees** can

be seen in the background.

**Sa2VA 4B** **5 phrases**

**A group of people** is working in a field, harvesting

**salt** from **the water**. **A blue sky** and **trees** are

visible in the background.

**Figure 8 Dense grounded captioning on SA-1B images from DGC-Bench.** Columns show SAMTok-v2 4B,

SAMTok 4B, and Sa2VA 4B; header badges report the total number of grounded phrases predicted for each image.

All predicted masks are rendered on each image, and each displayed phrase shares the color of its mask. Long captions

are truncated at a sentence boundary with \[. . . \].

**SAMTok­v2 4B** **14 phrases**

**SAMTok 4B** **5 phrases**

**A silver Hyundai Creta SUV** is stopped in **traffic**

**on a multi­lane asphalt road** under an overcast

sky. The **vehicle features a dark gray bumper**, a

**rear windshield wiper**, **and two prominent red**

**taillights**. To the right, a line of **other vehicles**

**includes a dirty SUV** and **a white truck**. On the

left, **a group of pedestrians stands behind a**

**decorative metal railing on a concrete curb**. A

**blue pedestrian crossing sign is mounted on a**

**pole** nearby, and in the background, **a modern**

**glass building** and **a white apartment building**

are visible.

**A white car** is driving down **a busy street**,

surrounded by **other cars** and **people**. **A blue**

**sign** is visible in the background.

**SAMTok­v2 4B** **15 phrases**

**SAMTok 4B** **3 phrases**

**A young boy** with **curly dark hair** kneels on **a set**

**of weathered concrete steps**, **reaching for a**

**yellow soccer ball**. He is **dressed in a**

**cream­colored turtleneck sweater** with **a brown**

**and white patterned design** on the **back, along**

**with blue denim jeans**. **His right hand** is

extended towards the ball, which **rests on a lower**

**step**. The boy **wears a pair of white sneakers** on

his feet. To the left, **a rough, light­colored stone**

**wall** shows signs of age. \[...\]

**A young boy** is playing with **a yellow and black**

**ball** on **a set of concrete stairs**.

**SAMTok­v2 4B** **16 phrases**

**SAMTok 4B** **2 phrases**

**A tall, white lighthouse** stands **prominently on a**

**lush green hillside under a bright blue sky**. **The**

**cylindrical lighthouse features a**

**glass­enclosed lantern room** at its peak, which

**is topped by a small finial**. Adjacent to the

**lighthouse is a smaller white building** with a

**distinctive red roof** and **a balcony** with **a white**

**railing**. **A white staircase** provides access

between the two structures. To the left, **a large,**

**dark green tree** with a wide canopy **stands near**

**a neatly trimmed hedge**. \[...\]

**a white lighthouse with a red roof** stands tall on

a grassy hill, surrounded by **a large tree with a**

**wide canopy**.

**Sa2VA 4B** **7 phrases**

**A white car** is driving down **a busy street**,

surrounded by **other vehicles** and **pedestrians**.

In the background, **a building**, **a traffic light**, and

**a blue sign** are visible.

**Sa2VA 4B** **5 phrases**

**A young boy** is playing with **a yellow ball** on **the**

**steps**, surrounded by **a stone wall** and **other**

**children**. The scene takes place in an outdoor

urban environment.

**Sa2VA 4B** **5 phrases**

**A white lighthouse** stands tall on **a grassy hill**,

surrounded by **a metal fence**, **a large tree**, and a

**blue sky**, creating a picturesque and serene

scene.

**Figure 9 Dense grounded captioning on further SA-1B images from DGC-Bench.**

**Figure 10** **Re-Refer repairs.** Each panel shows the original RefCOCO expression, the repaired expression, and

the COCONut target mask.

**Figure 11** **Region captioning, MRRS, and GRES no-target examples.** Top: two region captions (region

outlined in teal) and two MRRS conversations, where blue masks answer earlier turns and the red mask answers the

final turn. Bottom: GRES queries whose referent is absent; the model answers that there is no target.

**Figure 12** **Tokenizer reconstruction.** One object from each dataset of the tokenizer benchmark. Left: the

ground-truth mask (green) with its tight box and centroid point (yellow). Other columns: the mask decoded from

two object tokens (red) for each tokenizer and input, with its IoU against the ground truth. Panels are cropped

around the object.

**Figure 13 Failure cases.** Top: two DGC outputs that collapse to a few phrases, each next to its reference, where

red marks reference phrases without a prediction at IoU ≥0.5. Bottom: a GRES false positive, a GRES missed target,

and two region captions with parts that the DLC-Bench judge marks as hallucinated.

## G Limitations

This section summarizes the limitations that our experiments expose.

**Large semantic regions.** The flexible-prompt tokenizer trails SAMTok \[112\] on large semantic regions.

Under the matched box–mask setting, SAMTok \[112\] reaches 73.3 IoU on ADE20K \[111\], compared with our

68.9, and it leads at every object size on that dataset (Table 15). Mapping every prompt type through one

encoder and one two-code quantizer therefore costs reconstruction accuracy on large stuff-like regions.

**Native-resolution inputs.** Dense grounded captioning degrades at native resolution for the models that

share the larger 27-layer vision encoder. Evaluated on SA-1B \[33\] images at native resolution instead of the

2,048-token training budget, the 9B, 27B, and 35B-A3B models lose 19.7, 30.3, and 12.4 points of grounded

recall, with the largest losses on small and medium objects (Table 19). All reported DGC scores therefore

downscale inputs to the training budget.

**Capability integration.** Integration has a capacity floor and an uneven cost. The 0.8B student loses 1.4

points of the six-benchmark VQA average after MOPD, while every larger student gains (Table 23). Within

the average, MOPD lowers MMMU \[99\] by 2.5–6.1 points at every scale while raising RealWorldQA \[87\]

(Table 24), so the integrated model trades college-level subject knowledge for region capabilities.

**MoE post-training.** Post-training beyond supervised fine-tuning does not cover the 35B-A3B model: we

have not found an efficient MoE training recipe for reinforcement learning or MOPD (Appendix A.4), so the

post-trained family in Table 2 spans the dense models only.

## Footnotes

4B 8B **0.8B** **2B** **4B** **9B** **27B** **35B-A3B**

from one SFT stage to experts distilled into one model

on expert responses

multi-teacher on-policy distill.

cleaner references, separate grounding and caption scores

repaired expressions + COCONut masks

dense grounded captions full object pool / image

two object tokens. P, B, and M denote point, box, and mask prompts.
