---
title: "PaddleOCR-VL-1.8: Higher Accuracy, Faster Inference and Broader Language Coverage for Document Parsing"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.04209"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:53:28+00:00"
tags: []
---

# PaddleOCR-VL-1.8: Higher Accuracy, Faster Inference and Broader Language Coverage for Document Parsing

_Original: https://arxiv.org/pdf/2612.04209_

**Cheng Cui**†**, Zhichao Liu, Yubo Zhang, Mengjie Wang, Jiyu Zhuang, Yizhan Huang,** **Changda Zhou, Yannian Fu, Qunyi Xie, Xiaolong Ma, Hongbin Zhang, Yi Yang, Lei Jia** †Project leader

**Baidu Inc.** paddleocr@baidu.com

**Official Website:** `https://www.paddleocr.com` **Source Code:** `https://github.com/PaddlePaddle/PaddleOCR` **Models:** `https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8`

## Abstract

PaddleOCR-VL-1.8 keeps the two-stage design and the 0.9B recognition model of the PaddleOCR-VL series and targets the errors that remain: layout mistakes on photographed and deformed pages, and long-tail content the recognizer rarely sees. Its new layout model, PP-DocLayoutV4, predicts quadrilateral boxes, estimates page geometry for rectification and orders elements by jointly modeling successor and precedence relations. The recognition data are rebuilt around rare characters, ethnic-minority scripts, complex tables and formulas through decontaminated mining, consensus labeling, targeted synthesis and error-driven iteration. PaddleOCR-VL-1.8 scores 97.44 on OmniDocBench v1.6, 94.67 on Real5-OmniDocBench, 91.02 on the 17-language MDPBench and 91.18 on Wild-OmniDocBench, the highest among the specialized OCR models and general-purpose multimodal models we evaluate. It also ranks first on in-house tests of tables, ancient books, rare characters, text lines and text detection, reaches 0.868 (1−CER) on CMLOCRBench, eight Chinese ethnic-minority languages (strongest baseline 0.703), and parses 4.34 pages per second on a single A100 GPU, the fastest among the systems we time.

**PaddleOCR-VL-1.8** **PaddleOCR-VL-1.6**

## TeleOCR

**Xiaomi-OCR-0** **OvisOCR3**

**MiniCPM-OCR 1.0** **HunyuanOCR-1.5**

**MinerU2.5-Pro-2605-1.2B** **GLM-OCR**

**OXR-1.0**

**Qwen3.8-Max-0902** **Claude Opus 5.5**

**GPT-6 Astra** **GPT-6.1 Sol**

**Gemini 4 Argon**

**PaddleOCR-VL-1.5**

**DeepSeek-OCR 2**

**97.44** **97.03** **96.91** **96.85** **96.69** **96.44** **96.33** **95.75** **95.40** **95.22** **94.82** **94.64** **94.49** **94.31** **94.04**

**OmniDocBench v1.6**

**91.02**

**94.67**

**88.78** **88.56**

**93.73** **93.60** **93.19** **92.78**

**92.05**

**Real5-OmniDocBench**

## MDPBench

**93.58**

**90**

**MiniCPM-OCR 1.0**

**Xiaomi-OCR-0** **MinerU2.5-Pro-2605-1.2B**

**85**

**HunyuanOCR-1.5**

## TeleOCR

**80**

**OXR-1.0**

**70**

**91.18** **90.19** **89.82** **89.73** **89.69** **89.46**

**86.92** **85.93** **85.64**

**80.60**

**84.83**

## Wild-OmniDocBench

**PaddleOCR-VL-1.8**

**OvisOCR3**

## GLM-OCR

**DeepSeek-OCR 2**

**4.34** **0.5** **1.0** **2.0** **3.0** **4.0**

**Throughput at concurrency 160 (pages/s)**

Figure 1 | Performance of PaddleOCR-VL-1.8 on four document parsing benchmarks (top, middle) and accuracy versus throughput (bottom).

## Contents

## 1 Introduction

## 2 PaddleOCR-VL-1.8

2.1 Overall Framework . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.2 PP-DocLayoutV4 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 3 Recognition Data and Training

3.1 Mining Candidate Blocks and Filtering Near-Duplicates . . . . . . . . . . . . . . .

3.2 Task-Specific Labeling and Label Repair . . . . . . . . . . . . . . . . . . . . . . . .

3.3 Targeted Synthesis for Coverage Gaps . . . . . . . . . . . . . . . . . . . . . . . . .

3.4 Training Mixture and Block-Level Diagnostics . . . . . . . . . . . . . . . . . . . .

## 4 Evaluation

4.1 Setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.2 Document Parsing on Public Benchmarks . . . . . . . . . . . . . . . . . . . . . . .

4.3 Core Sub-Capabilities on In-House Benchmarks . . . . . . . . . . . . . . . . . . .

4.4 Qualitative Comparison . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Inference Efficiency and Document-Level Post-Processing

5.1 Inference Bottlenecks and Optimizations . . . . . . . . . . . . . . . . . . . . . . . .

5.2 End-to-End Throughput . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5.3 Document-Level Post-Processing . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 Conclusion

## Appendix A

## Model Identifiers

## Appendix B

**Real5-OmniDocBench: Per-Subset Results**

## Appendix C

## MDPBench: Per-Language Results

## Appendix D In-House Benchmarks: Detailed Results

## Appendix E

## Visualizations of Layout Analysis

## Appendix F

## Visualizations of Document-Level Reconstruction

## Appendix G Comparison with Other OCR Systems

## 1. Introduction

A large share of written knowledge still lives in PDFs, scans and phone photos of paper. Before a language model can search, cite or reason over that material, a parser has to turn each page into structured text: recognize the characters, but also recover layout regions, reading order, formulas, tables, charts and seals, and emit them as Markdown or JSON for retrieval-augmented generation (RAG) \[1\], knowledge bases and agents. The quality of that conversion now bounds the quality of everything built on top of it, which is why document parsing has grown from narrowly defined OCR into a multimodal problem that couples visual perception, structure reconstruction and semantic fidelity.

The PaddleOCR-VL series has approached this problem with small models. PaddleOCR- VL \[2\] showed that a 0.9B vision-language model can outperform much larger models on multilingual document parsing. PaddleOCR-VL-1.5 \[3\] replaced the layout engine with PP- DocLayoutV3 (published as RT-DocLayout \[4\]), which handles multi-point localization and reading order on deformed pages; it also added seal recognition and text spotting, and introduced Real5-OmniDocBench \[5\] to measure robustness under scanning, warping, screen photography, illumination change and skew. PaddleOCR-VL-1.6 \[6\] traced the remaining errors to *under-optimized regions*—samples near unstable decision boundaries, in sparsely covered parts of the data, or with unreliable labels—and addressed them with targeted mining, multi-expert consensus labeling and a CPT–SFT–RL post-training recipe, reaching 96.33 on OmniDocBench v1.6.

The field has moved quickly since April 2026, and three trends stand out. *Data engineering* *has become the main lever for accuracy.* MinerU2.5-Pro \[7\] leaves its 1.2B architecture untouched and grows the training set from under 10M to 65.5M samples, with cross-model consistency checks and a Judge-and-Refine labeling pipeline. The 0.8B Xiaomi-OCR-0 \[8\] assembles about 170M OCR samples through expert consensus, render-based verification and targeted synthesis. Infinity-Parser2 \[9\] relies on a synthesis engine built around controllable rendering, and HunyuanOCR-1.5 \[10\] on an agent-driven data construction system it calls Agentic Data Flow. *Reinforcement learning and distillation are now standard in post-training.* Xiaomi-OCR-0 uses mixed-task reinforcement learning; OvisOCR3 \[11\] first distills five domain-specific teachers on-policy and then applies mixed-task reinforcement learning with domain-specific rewards; PolyOCR-Venus \[12\] sends each sample either to verifier-based GRPO or to on-policy distillation, depending on how reliable the teacher is. *Attention is shifting from born-digital pages to photographs* *and many languages.* TeleOCR \[13\] adds deformation-aware learning so that the model itself perceives page geometry, motivated by the cascading errors that distortion causes in layout-based pipelines, and MonkeyOCRv2 \[14\] pre-trains on 113M images in 17 languages. Meanwhile, Unlimited-OCR-2 \[15\] targets documents with hundreds of pages, and HunyuanOCR-1.5 speeds up inference with speculative decoding.

Benchmarks have followed the same direction. OmniDocBench is now at v1.6 \[16, 17\]. Real5- OmniDocBench \[5\] and Wild-OmniDocBench \[18\] test robustness under controlled physical degradation and in-the-wild capture; MDPBench \[19\] spans 17 languages, several scripts and photographed conditions; PureDocBench \[20\] pairs each page with a clean, a digitally degraded and a real-captured version; and CHAOS-Bench \[10\] plants character-level edits in real pages to test whether a model transcribes what is printed or what it expects. Their findings agree. On clean digital pages the leading systems are now close together, but accuracy still falls on photographs, on non-Latin scripts and on low-resource languages: on MDPBench, open-source models drop by 17.8% on average on photographed documents and by 14.0% on non-Latin scripts, and on PureDocBench scores fall by 11.61 points from clean to real-captured pages.

For compact parsers, then, the hard part is no longer average accuracy on conventional documents. Three problems remain: (1) staying accurate when photographic capture, geometric deformation and multilingual content occur together; (2) long-tail content (rare characters, ethnic-minority scripts, and tables with merged cells, nesting or page-spanning layouts) that is scarce in training data and rarely measured; and (3) in a two-stage parser, coordinate and reading-order errors made during layout analysis flow straight into recognition and structure reconstruction, capping end-to-end accuracy.

PaddleOCR-VL-1.8 keeps the compact design of the series and attacks these problems from three directions: the layout model, the recognition data and the system around them. Our contributions are:

- **A new layout model, PP-DocLayoutV4.** Compared with PP-DocLayoutV3, PP- DocLayoutV4 regresses quadrilateral boundaries directly, models page geometry with a deformation head that estimates roll, shear and perspective, and predicts reading order with D2RO, which separates local successor relations from global precedence relations. These changes stop cascaded errors at the stage where they originate (Section 2).

- **Targeted long-tail recognition.** We rebuild the recognition data around rare characters, minority-language text, complex tables and formulas, using mining with decontamination, task-specific consensus labeling and label repair, targeted synthesis, and block-level diagnostics that feed each data round into the next (Section 3). As a result, 1−CER on rare characters rises from 47.92 to 98.91, and on CMLOCRBench, covering eight Chinese ethnic-minority languages, the model reaches 0.868 versus 0.703 for the strongest baseline (Section 4).

- **A faster pipeline and document-level reconstruction.** An asynchronous serving pipeline with batched visual encoding brings end-to-end throughput to 4.34 pages/s on a single A100 GPU, 1.34–1.57× the next-fastest system we time, and a lightweight post-processing module rebuilds heading hierarchies, continued tables and broken paragraphs across pages (Section 5).

- **State-of-the-art accuracy.** PaddleOCR-VL-1.8 scores 97.44, 94.67, 91.02 and 91.18 on OmniDocBench v1.6, Real5-OmniDocBench, MDPBench and Wild-OmniDocBench, the highest among the specialized OCR models and general-purpose multimodal models we evaluate, including Gemini 4 Argon, GPT-6 Astra, Claude Opus 5.5 and Qwen3.8-Max- 0902. It also ranks first on in-house tests of tables, ancient books, rare characters, text lines, text detection and ethnic-minority languages, and is the most faithful specialized OCR model on CHAOS-Bench (Section 4).

Section 2 describes the framework and PP-DocLayoutV4, and Section 3 the recognition data and training. Section 4 reports results on public benchmarks and in-house capability tests, Section 5 covers inference efficiency and document-level post-processing, and Section 6 concludes.

## 2. PaddleOCR-VL-1.8

### 2.1. Overall Framework

PaddleOCR-VL-1.8 keeps the two-stage “layout analysis + region recognition” framework of the PaddleOCR-VL series (Figure 2). In a single forward pass, PP-DocLayoutV4 predicts element categories, quadrilateral boxes and scores for two kinds of ordering relations: which element directly follows which, and which precedes which across the page. A structural decoder

**PaddleOCR-VL-1.8**

## Inference

## Input document

**PaddleOCR-VL-1.8-0.9B (VLM)** **PP-DocLayoutV4 (Layout Analysis)**

**Phase 1 · detector + D²RO** *two-phase training*

## A Sample Scientific Document

**HGNetV2** **(multi-scale features)**

**Top-k query selection (300)**

## F̃

## Hybrid Encoder

## 1. Introduction This page contains text, a table, an equation,

## Transformer Decoder

**C₅/32**

## (AIFI + FPN / PAN)

## Item Value Unit

A **12** **kg** B **18** **kg**

**C₄/16**

**and a small chart.**

## AIFI

## Decoder Layer × N

**C₃/8**

C **24** **kg**

**2. Method** **Detect each region.** **Recover reading order.** **Recognize each crop.**

## FPN / PAN

**E = mc²**

**stride 16 · stop-grad**

Phase 2

**D²RO: local–global reading order**

## A

## B

## C

## Deformation Head

## N×N

P ∈ R

**S2R** Â

## concat (x, y) coordinates

## Successor Head

**Â²**

## shear s

## roll r

## Merged & ordered regions

## (one-step)

## +

## +

## kx

## kγ

## 1 A Sample Scientific Document

**σ(P): \[0, 1\]**

## N×N

R**comp** ∈ R

## quadrant conf

## λ

**1 = λ⁰**

## Item Value Unit

## +

2 **1. Introduction**

5

A **12** **kg** B **18** **kg** C **24** **kg**

## Relative Head

**S = Â + λÂ² + λ²Â³**

## r: quadrant + residual

**This page contains** **text, a table, an** **equation, and a** **small chart.**

## (antisymmetric)

**kₓ, kᵧ: 41-bin expectations**

## Rprop = S − ST

## −

## Homography H

**E = mc²** 6

## R = a·Rprop + b·Rcomp

## 32. Method

**Â: zero diagonal of σ(P), divide each row by max(1, row sum).**

**Phase 1 checkpoint**

7

**Detect each region.** **Recover reading order.** **Recognize each crop.**

**b = 1 (fixed), a initialized to 0.**

## freeze detector

**\*Optional (default off): conf ≥ 0.9 and max(|residual r|, |s|, keystone tilt) ≥ 2°**

## A

## B

## C

**Full H if true; otherwise confident quarter-turn only, or unchanged**

4

## Page pixels

## Category Head

## Variable

## Visual Tokens

## 1 A Sample Scientific

## Patch Grid

**...**

## NaViT-style

## (CLS)

## Document

## Vision Encoder

## Shared Queries

**2-layer**

## Quadrilateral Head

**2 × 2** **Patch** **Merge**

## {hi}

2

## Layer

## MLP

## Norm

**...**

## 1. Introduction

## (GELU)

**10-D: (cₓ, cᵧ, Δx₁, Δy₁,**

**...**

**…, Δx₄, Δy₄)** **decode corners**

**...**

**q = (x₁, y₁, …, x₄, y₄)**

## 2. Method

⋮

**...**

4

## Task Prompt (per crop)

## Tokenizer +

## ocr / table / formula

## Text Embedding

## chart / seal: optional

## P

## 5 Item Value Unit

**...**

## Concat

A **12** **kg**

## Structural Decoding

**Â³**

B **18** **kg** C **24** **kg**

**ERNIE-4.5-0.3B / 3D-RoPE**

**1  σ(P) \> 0.5 → graph**

## R

## 2  Prune cycles

**E = mc²**

**...**

**λ²**

## 3  Weak components

## 4  Topological sort

## ties: σ(R) votes

## image assets

## +

## ×a

## Assemble by π

## Markdown / JSON

## A

## B

## C

## 5  Order components

## by mean σ(R) votes

## Item Value

## Unit

**# A Sample Scientific Document** **## 1. Introduction** **... text ...** **## 2. Method** **... text ...**

A **12** **kg**

B **18** **kg**

## q, c

## Reading order π

C **24** **kg**

7 **...** 1 2 3 4 5 6

## Filter overlaps

**E = mc²**

## π

## ↓

## Crop / rectify\*

## ↓

## Merge text

## A B

## C

Chart / seal recognition is off by default (images retained)

PP-DocLayoutV4 geometric supervision, initialized from the Phase 1 checkpoint **Phase 2 · deformation head only** Detector and D2RO frozen; only the deformation head is trainable. Roll, shear and perspective are independent examples, not a sequence. **Clean page**

## Roll Shear

## Perspective (x, y)

## A Sample Scientific Document

## A Sample Scientific Document

## 1. Introduction

## Item Value

## Unit

## 1. Introduction

## Item Value

## Unit

## Sample rectifying

**H(θgt)⁻¹**

A **12** **kg**

**This page contains text,** **a table, an equation, and** **a small chart.** **2. Method**

A **12** **kg**

**This page contains text,** **a table, an equation, and** **a small chart.** **2. Method**

B **18** **kg**

B **18** **kg**

## targets

C **24** **kg** **E = mc²**

C **24** **kg** **E = mc²**

**Detect each region.** **Recover reading order.** **Recognize each crop.**

## θgt = (r, s, kx, kγ)

**Detect each region.** **Recover reading order.** **Recognize each crop.**

## A B

## C

## A B

## C

## GT quads under Ĥ

## A Sample Scientific Document

## 1. Introduction

## Item Value

## Unit

**Rectangle loss** **Penalize deviations from axis alignment** **of transformed page and element quads**

## Ĥ

A **12** **kg**

**This page contains text,** **a table, an equation, and** **a small chart.** **2. Method**

## Deformation head

B **18** **kg**

## Predict θpred

C **24** **kg** **E = mc²**

**Detect each region.** **Recover reading order.** **Recognize each crop.**

## Parameter loss (θpred, θgt)

**Ĥ = H(θpred),  H(θ) = T(c) U(s) R(r) P(kₓ, kᵧ) T(−c)**

## A B

## C

## c: center of square network input

Figure 2 | **Architecture of PaddleOCR-VL-1.8.** PP-DocLayoutV4 (center) predicts element categories, quadrilaterals and reading order in one forward pass; its deformation head, trained afterwards with the rest of the model frozen (bottom), estimates page-level roll, shear and perspective. Regions are filtered for overlaps, cropped (and optionally rectified) and passed with a task prompt to PaddleOCR-VL-1.8- 0.9B (right), whose outputs are assembled in reading order into Markdown or JSON. Chart and seal recognition are off by default and the corresponding regions are kept as images.

turns these scores into a reading order *𝜋*over the detected elements, and the deformation head additionally outputs page-level rectification parameters. Each region is then cropped by its quadrilateral (and rectified, if enabled; Section 2.2.2) and passed with a task prompt to PaddleOCR-VL-1.8-0.9B for text, table or formula recognition. Chart and seal recognition are off by default, and those regions are kept as images. The recognized content and image assets are finally assembled in reading order into Markdown or JSON.

We keep this split on purpose: a small, fast layout model decides *where* each element is, *what* it is and *which comes first*, so the vision-language model only has to read the content of one region at a time; this avoids much of the repetition, omission and hallucination that whole-page generation tends to produce on long documents and complex layouts. The architectural change from PaddleOCR-VL-1.6 to 1.8 is confined to the layout stage, where PP-DocLayoutV4 replaces PP-DocLayoutV3 with more accurate coordinates, more accurate reading order and explicit geometric modeling of deformed pages.

**PaddleOCR-VL-1.8-0.9B.** The recognition model keeps the network architecture of PaddleOCR-VL-1.5/1.6 \[3, 6\]; only its weights are updated. The vision side is a NaViT-style \[21\] dynamic-resolution encoder (initialized from Keye-VL in the original PaddleOCR-VL \[2\]) that encodes region images of different sizes and aspect ratios on a variable patch grid, avoiding the glyph distortion caused by resizing. Visual tokens are merged in 2 × 2 patch groups and projected into the embedding space of the language model by a two-layer MLP with GELU activation. The language side is ERNIE-4.5-0.3B \[22\], with 3D-RoPE encoding the positions of

visual and text tokens. The model selects a prompt according to the region type and the enabled recognition tasks and generates output in the corresponding format: tables in OTSL \[23\] and formulas in LATEX. Text spotting can be invoked independently through a dedicated prompt. All recognition gains in 1.8 come from new data and training (Section 3).

### 2.2. PP-DocLayoutV4

PP-DocLayoutV4 is a purely visual, query-based, end-to-end layout model. Like PP- DocLayoutV3 \[4\], it is built on the RT-DETR \[24\] framework and performs element localization, classification and reading-order prediction in a single forward pass. An HGNetV2 backbone extracts multi-scale features, a hybrid encoder (AIFI + FPN/PAN) performs intra-scale interaction and cross-scale fusion, and a Transformer decoder decodes the fused features into a set of shared element queries {*𝒉𝑖*}. Each query serves three predictions: a category head outputs the element class, a quadrilateral head outputs the element’s four corners, and the reading-order module D2RO infers the page order from pairwise relations between queries. In addition, a deformation head reads encoder features and predicts page-level geometric deformation parameters.

Compared with PP-DocLayoutV3, PP-DocLayoutV4 changes three things:

1. the mask branch is removed and element localization changes from multi-point polygons to quadrilaterals (Section 2.2.1); 2. a deformation head is added to predict page-level roll, shear and perspective, used to rectify region images before recognition (Section 2.2.2); 3. reading order is extended from a single global precedence relation to dual-relation modeling of local successor relations and global precedence relations (Section 2.2.3).

They are detailed in Sections 2.2.1 to 2.2.3, respectively, and the training procedure in Section 2.2.4.

#### 2.2.1. Quadrilateral Representation

PP-DocLayoutV3 obtains multi-point (polygon) element contours through a mask branch. In PP-DocLayoutV4 we remove the mask branch and directly regress a quadrilateral (an arbitrary four-sided polygon) for each element. This choice rests on two observations. First, under the main degradations—scanning, skew, perspective and screen photography—the boundary of a layout region is well approximated by a quadrilateral, so four points suffice for the vast majority of cases. Second, contours derived from masks are error-prone when adjacent regions touch, background texture interferes, or the mask is fragmented, producing boxes that include neighboring elements, split one element into several pieces, or have irregular boundaries, all of which harm subsequent cropping and recognition. A quadrilateral, with a fixed number of parameters and a strong shape prior, does not suffer from these failure modes.

Concretely, each element is parameterized by a ten-dimensional vector

*𝒃𝑞*= \[*𝑐𝑥*, *𝑐𝑦*, Δ*𝑥*1, Δ*𝑦*1, *. . .* , Δ*𝑥*4, Δ*𝑦*4\],

where (*𝑐𝑥*, *𝑐𝑦*) is the region center and the four offsets determine the corners *𝒑𝑘*. Deformable attention in the decoder still samples within the bounding rectangle of the quadrilateral. To train quadrilaterals end to end without a non-differentiable polygon-clipping operation, geometric overlap is measured with a differentiable Gaussian approximation \[25\]: each quadrilateral is

treated as a 2D Gaussian N (*𝝁*, Σ) with

Σ=1 *𝝁*= (*𝑐𝑥*, *𝑐𝑦*),

∑︁

(*𝒑𝑘*−*𝝁*)(*𝒑𝑘*−*𝝁*)⊤, (1) *𝑘*=1

and the overlap of two elements is computed from the Bhattacharyya distance *𝐵𝑖𝑗*between their √ Gaussians as IoU*𝑔* *𝑖𝑗*= 1 −

1 −*𝑒*−*𝐵𝑖𝑗*.

To make quadrilaterals robust to geometric degradations in real captures, the training data augmentation (Phase 1 in Section 2.2.4) includes: rotation by 90◦, 180◦or 270◦with probability 0.3 to cover landscape pages; skew of up to 45◦with probability 0.3, with angles biased toward small values while still covering a long tail of large angles; a random perspective transform with probability 0.3; replacing the filled-in background margins with natural images; and random cropping. All transforms are applied consistently to the quadrilateral annotations.

#### 2.2.2. Geometric Deformation Modeling

A quadrilateral can tightly enclose a skewed or perspective-distorted region, but the content inside is still skewed or distorted. Photographed, screen-captured and handheld pages often combine rotation, shear and perspective, and feeding such crops straight to the recognizer creates a distribution shift that born-digital pages never show. PP-DocLayoutV4 therefore adds a *deformation head* that predicts page-level geometric deformation parameters, so that each region can be restored to its fronto-parallel form before recognition.

**Parameterization.** We decompose the page-level rectifying transform into four geometrically meaningful components: a roll angle *𝑟*, a shear angle *𝑠*, and horizontal and vertical perspective (keystone) coefficients *𝑘𝑥*, *𝑘𝑦*. With the center *𝒄*of the network input canvas as origin, the rectifying homography is *𝑯*= *𝑻*(*𝒄*) *𝑼*(*𝑠*) *𝑹*(*𝑟*) *𝑷*(*𝑘𝑥*, *𝑘𝑦*) *𝑻*(−*𝒄*), (2)

where *𝑻*(±*𝒄*) is a translation and *𝑷*(*𝑘𝑥*, *𝑘𝑦*), *𝑹*(*𝑟*) and *𝑼*(*𝑠*) are the perspective, rotation and shear transforms. Because the network input is the page resized to a square, *𝑯*must be mapped back to the pixel coordinates of the original image at inference time; when the rotation contains an odd number of 90◦turns, the width and height of the rectified page are swapped.

**Head architecture.** The deformation head reads stride-16 encoder features and concatenates two channels of normalized coordinates, so that each location knows where it sits relative to the canvas center; this center is the reference point for roll, shear and perspective. The features pass through three dilated convolutions (dilation rates 1, 2 and 4) that enlarge the receptive field, letting the model read local geometric cues such as page edges and text-line slopes. Each location then outputs an attention weight and a full set of parameter predictions, which are aggregated into a page-level prediction by spatial-softmax weighting. The parameter prediction has 88 dimensions:

- *Roll*: a four-way quadrant classification (0◦, 90◦, 180◦, 270◦) plus a residual angle within the quadrant in \[−45◦, 45◦\]; the final angle is *𝑟*= 90◦*𝑚*+ 45◦ˆ*𝑟*, where *𝑚*∈{0, 1, 2, 3} is the predicted quadrant and ˆ*𝑟*∈\[−1, 1\] the normalized residual, and the maximum quadrant probability also serves as the confidence of page rectification.

- *Shear*: the normalized shear angle is regressed directly, *𝑠*= 45◦ˆ*𝑠*with ˆ*𝑠*∈\[−1, 1\].

- *Perspective*: *𝑘𝑥*and *𝑘𝑦*are each discretized into 41 bins over \[−1.5, 1.5\], and the expectation of the softmax distribution is used as the prediction.

The deformation head is trained separately after the rest of the model; see Phase 2 in Section 2.2.4.

Page rectification is *off by default*. When it is enabled and valid **Rectification policy at inference.** parameters are obtained, the system chooses a rectification mode per page to avoid unnecessary resampling under mild deformation:

1. if the quadrant confidence is below 0.9, no rectification is applied, because a wrong 90◦

rotation harms recognition far more than no rectification; 2. the rotation is decomposed into a multiple of 90◦plus a residual, and the perspective coefficients are converted to edge tilt angles; if the absolute residual rotation, the absolute shear or an edge tilt reaches 2◦, all regions share the page homography formed by the four predicted components and are resampled and cropped individually; 3. otherwise, if the page has a rotation by a multiple of 90◦, only a lossless right-angle rotation is applied; 4. in all other cases the original crops are kept.

The 2◦threshold is based on large-scale statistics: on pages without right-angle rotation, the median measured tilt of regions is only 0.3◦–0.5◦, and rectification makes only 47.7% of regions straighter, no better than chance; among pages whose measured tilt is 2◦or more, at least 87% become straighter after rectification. Right-angle rotation, in contrast, is lossless, since it only rearranges the pixels of the crop. All page-level benchmark results in Section 4 are obtained with rectification enabled; rectified examples are shown in Appendix E.

**2.2.3. D**2**RO: Local–Global Dual-Relation Reading Order**

Reading order decides whether the parsed output makes sense as running text; a single misplaced block can derail information extraction, document question answering and downstream reasoning. Existing methods usually model reading order in a single, flat way. One family treats reading order as a global permutation and assigns each element a global index, which forces a complex page with several plausible readings into a single linear sequence. Another family, including PP-DocLayoutV3 (RT-DocLayout \[4\]), predicts a uniform global precedence relation for every pair of elements, which places ordering evidence at different scales on the same relational plane. Consider a multi-column newspaper: a reader proceeds within one article from the headline through paragraphs and captions, and only after finishing turns to another block according to the overall layout. The former depends on a few critical one-step transitions, the latter on the overall precedence between content paths. A single relation cannot distinguish “continuity within a block” from “precedence between blocks”, and the many cross-region element pairs can overwhelm the critical local transitions, causing the reading flow to jump elsewhere before the current content is finished.

PP-DocLayoutV4 therefore models reading order with D2RO (Dual-Relation Reading Order), which describes the page hierarchically with two relations. Let *𝑜𝑖*be the annotated reading index of the *𝑖*-th of the *𝑁*valid elements *𝑣𝑖*. The two heads output score matrices that are trained to encode:

- *Direct successor relation 𝑷*∈R*𝑁*×*𝑁*, with target *𝑃𝑖𝑗\>* 0 if and only if *𝑜𝑗*= *𝑜𝑖*+ 1, capturing local one-step transitions and answering “which element is read next”;

- *Global precedence relation 𝑹*comp ∈R*𝑁*×*𝑁*, with target *𝑅*comp,*𝑖𝑗\>* 0 if and only if *𝑜𝑖\< 𝑜𝑗*, and *𝑅*comp,*𝑖𝑗*= −*𝑅*comp,*𝑗𝑖*, capturing the overall precedence between elements at any distance and providing evidence when local links are missing or ambiguous and when different paths must be ordered.

Both relations are derived from the same absolute indices and require no additional blockboundary annotation. Given shared element queries *𝒉𝑖*, *𝒉𝑗*, two bilinear heads with independent parameters compute *𝑃𝑖𝑗*= *𝑓*succ(*𝒉𝑖*, *𝒉𝑗*) and *𝑅*comp,*𝑖𝑗*= *𝑓*rel(*𝒉𝑖*, *𝒉𝑗*). The global head guarantees antisymmetry structurally by subtracting the two directional scores; the successor head keeps a general directed form and masks the diagonal.

**Successor-to-relative reconciliation (S2R).** S2R injects the multi-step precedence information implied by the direct successor relation into the global relation scores. Gradients through the soft adjacency matrix are truncated during training, so the global relation loss does not propagate to the successor head through this path. The self-loop-free adjacency matrix and its row normalization are

*𝐴𝑖𝑗* *𝜎*(*𝑷*) ⊙(1 −*𝑰*), ˆ*𝐴𝑖𝑗*= *𝑨*= stopgrad   , (3) *𝑡𝐴𝑖𝑡* max 1,Í

where the lower bound of 1 on the denominator prevents weak connections from being amplified. With *𝐾*= 3 and *𝜆*= 0.5, bounded-hop decayed reachability is accumulated as *𝑺*=Í*𝐾* *𝑘*=1*𝜆𝑘*−1 ˆ*𝑨𝑘*, and the antisymmetric propagated relation is *𝑹*prop = *𝑺*−*𝑺*⊤. It is fused with the relation predicted directly by the global head through a gated residual:

*𝑹*= *𝑎𝑹*prop + *𝑹*comp, (4)

where the coefficient of *𝑹*comp is fixed to 1 and *𝑎*is a learnable scalar initialized to 0, so that *𝑹*= *𝑹*comp at initialization and training adjusts the contribution of local propagation evidence to the global scores.

**Local–global structural decoding.** Decoding follows the same division of labor as the two relations: confident successor edges link elements into locally continuous chains, and the global relation decides whatever the local evidence leaves open. At inference, non-self-loop successor edges with *𝜎*(*𝑃𝑖𝑗*) *\>* 0.5 form a directed graph, and any cycle is broken by removing its lowestconfidence edge. Within each weakly connected component, Kahn’s topological sort \[26\] is run; when several elements are ready at once (the zero-in-degree candidate set *𝑄*), the global relation selects the one most likely to precede the others,

*𝑖*∗= arg max

*𝑖*∈*𝑄*

∑︁

*𝜎*(*𝑅𝑖𝑗*). (5)

*𝑗*∈*𝑄*, *𝑗*≠*𝑖*

Components are ordered by the global relation as well: each element receives a predecessor vote *𝑢𝑗*=Í *𝑖*≠*𝑗𝜎*(*𝑅𝑖𝑗*), components are sorted by the mean vote of their elements in ascending order, and their internal sequences are concatenated into the full reading order *𝜋*. Appendix E compares the resulting reading order with that of PP-DocLayoutV3 on newspapers, multi-column headlines and photographed pages.

#### 2.2.4. Training

PP-DocLayoutV4 is trained in two consecutive phases (not to be confused with the two-stage inference framework of Section 2.1). Phase 1 trains the backbone, encoder, decoder, category and

quadrilateral heads and D2RO; Phase 2 freezes all of them and trains only the deformation head, so adding page-geometry estimation leaves the detection and reading-order outputs exactly as they were after Phase 1.

**Phase 1: detection and reading order.** This phase trains everything except the deformation head. Hungarian matching with classification, quadrilateral-coordinate and geometric-overlap costs (weights 2, 5 and 2) establishes a one-to-one correspondence between predicted queries and annotated elements, from which the supervision targets *𝑌*rel = I\[*𝑜𝑖\< 𝑜𝑗*\] and *𝑌*succ = I\[*𝑜𝑗*= *𝑜𝑖*+ 1\] *𝑖𝑗* *𝑖𝑗* are built. The total loss is

Lphase1 = *𝜆*clsLcls + *𝜆*coordLcoord + *𝜆*geoLgeo + *𝜆*relLrel + *𝜆*succLsucc, (6)

where Lcls is the varifocal classification loss \[27\], Lcoord is an L1 loss on the ten-dimensional quadrilateral parameters, Lgeo is the Gaussian-approximation overlap loss, Lrel acts on the fused global relation *𝑹*after S2R, and, because positive successor edges are sparse, Lsucc is a row-wise multi-label cross-entropy. The weights are *𝜆*cls = 1, *𝜆*coord = 5, *𝜆*geo = 2, *𝜆*rel = 10 and *𝜆*succ = 3. The same supervision is applied to the intermediate decoder layers, and DINO-style query denoising \[28\] is used. Phase 1 is initialized from the pre-trained PP-DocLayout\_plus-L \[29, 30\] weights and trained for 200 epochs with AdamW (base learning rate 4 × 10−4, weight decay 10−4, gradient-clipping threshold 0.1), with input size sampled randomly between 672 and 928; an exponential moving average (EMA) of the weights is maintained during training. Data augmentation for this phase is described in Section 2.2.1.

**Phase 2: deformation head.** The deformation head is then trained on its own. The model is initialized from the Phase-1 weights; all other parameters are frozen, frozen BatchNorm layers stay in inference mode and are excluded from the EMA update, and gradients are also stopped at the input features of the deformation head. After Phase 2, all weights other than the deformation head are therefore identical to those of Phase 1, and layout detection and reading-order outputs are unaffected.

Real photographs rarely come with accurate deformation labels, so Phase 2 is supervised synthetically. After sampling rectification parameters *𝜽*gt and the position and scale of the page, we use *𝑯*(*𝜽*gt)−1, centered on the square canvas, to map a clean page and its quadrilateral annotations into the deformed coordinate frame. The deformation head predicts *𝜽*pred from the deformed image; *𝜽*gt supervises the parameter prediction, andˆ*𝑯*= *𝑯*(*𝜽*pred) transforms the page and element quadrilaterals in the deformed frame to compute a rectangle constraint. Training samples are rotated by 90◦, 180◦or 270◦with probability 0.3; the background around the page is replaced with text-free natural images with probability 0.9; and photographic degradations—illumination gradients, vignetting, shadows, white-balance shifts, blur, noise and JPEG compression—are added with probability 0.7. The Phase-2 objective combines parameter losses with the rectangle constraint:

Ldeform = *𝜆𝑞*Lquad + *𝜆𝑎*(Lroll + Lshear) + *𝜆𝑝*(L*𝑘𝑥*+ L*𝑘𝑦*) + *𝜆*rectLrect, (7)

where Lquad is the cross-entropy of the quadrant classification, Lroll and Lshear are L1 losses on the in-quadrant residual angle and the shear angle, and L*𝑘𝑥*and L*𝑘𝑦*are soft-label cross-entropies over the perspective bins. Lrect is a rectangle constraint defined in the rectified space: after transformation byˆ*𝑯*, the true page quadrilateral and the layout-element quadrilaterals inside it should all become axis-aligned rectangles; at most 64 elements per page are used for this term. The parameter losses constrain each component on its own; the rectangle constraint measures

what the components achieve together. We set *𝜆𝑞*= 5, *𝜆𝑎*= *𝜆𝑝*= 0.1 and *𝜆*rect = 50, and increase *𝜆*rect linearly from 0 to its target value over the first 1,200 steps.

## 3. Recognition Data and Training

The recognition model of PaddleOCR-VL-1.8 is trained on document blocks: given a cropped region, it must faithfully transcribe the text inside, or output a structured representation of a table or formula. These tasks place different requirements on training labels. Spelling errors in the source image must be preserved verbatim; tables must recover the relations between cells; formulas must distinguish superscripts and subscripts that are close in position but different in meaning. We therefore organize data construction into four steps (candidate mining, nearduplicate filtering, task-specific labeling and repair, and targeted synthesis) and use block-level recognition diagnostics to decide which data to add in the next round (Figure 3).

### 3.1. Mining Candidate Blocks and Filtering Near-Duplicates

We first locate text, table and formula regions with layout detection and crop candidate blocks by region. Candidate selection focuses on three situations: blocks the model tends to misrecognize, blocks that existing training data cover poorly, and blocks whose existing labels may disagree with the image. Character and geometric rules retrieve samples with code, mixed Traditional and Simplified Chinese, repeated fragments and multi-column text; disagreement between the predictions of different models on the same block reveals problems that rules cannot describe in advance. For recalled candidates, we review region boundaries against the original image, discard non-target regions and fix crop boxes that truncate the target content or include text from neighboring blocks.

Before generating new labels, we check candidates for near-duplicates of evaluation reference samples on both the text and the image side. On the text side, strings are normalized and split into contiguous character *𝑛*-grams, and we compute the fraction of the reference’s *𝑛*-grams that also appear in the candidate. This directional containment ratio catches evaluation snippets that are embedded in longer candidate blocks. On the image side, we compare the Hamming distance of perceptual hashes to catch similar blocks after resizing or slight imaging changes. A candidate is removed if its text containment with any reference reaches the filtering threshold, or if its image-hash distance falls below the corresponding threshold.

### 3.2. Task-Specific Labeling and Label Repair

Two external recognition models, *𝑀*1 = MiniCPM-OCR 1.0 \[31\] and *𝑀*2 = MinerU2.5- **Tables.** Pro-2605 \[7\], and the recognition model *𝑀*3 available before the current round each predict the same table, and pairwise TEDS \[32\] determines whether their structures agree. If all three pairs reach the agreement threshold, the sample is graded A and *𝑀*3’s output is used. Otherwise the sample is graded B if *𝑀*3 agrees with at least one external model, and C if *𝑀*3 agrees with neither. For grades B and C, a labeling model rewrites the table against the original image, using the predictions as references; the rewrite is then checked for a valid grid structure, paired delimiters and overlap between cell text and the content in the image. Tables that pass are represented uniformly in OTSL \[23\]. The grade is kept with each sample for use in training-time sampling.

**Text and multilingual transcription.** We decompose text repair into edit tasks that can be checked individually, each handling a single type of problem, such as Traditional/Simplified

## Targeted Mining

## Decontamination

## Document Pages

## Under-Optimized Regions

In recent years, there has been increasing attention to the study of deep layout analysis under complex scenarios, such as ...

## Boundary-Fragile

## Development

## Candidate blocks

## & test sets

## Compare each candidate–reference pair

## Coverage-Sparse

f eodal m...l   ... benignlydais notbced are flem nunctiolis in ocak cares ...

## !

## Text

## Image

## Item A B

## C

## Unreliable-Supervision

T1 0.12 0.35 0.75

T2 1.20 1.05 0.56

## Multiple scripts

## Detectors

## Digital and photographed pages

## n-gram containment

## pHash distance

## high overlap

## low distance

## Rule Signals

**Code · Trad/Simp · Repeats · Columns**

## Drop if either condition holds

## Layout detection

## Model Disagreement

## Candidate

## Reference

## Received ≠

## Identify regions on each page

## Recieved

## Item A

## B

## Item A

## B

T1 1.0 1.0

T1 1.0 1.0

## MLLM Review

T3 1.20 1.25

T3 1.20 1.25

## ×

## Drop: identical table crops

## Drop Non-Targets · Fix Boxes

## Method Test Table

In recent years, there has been increasing attention to document layout ...

Recent work explores how to construct a more robust recognition model ...

Pelco 0.01 0.72

## Attribute Queries

**Round 2+**

P(A) = Πi p(yi | x)

✓

## Keep only if no reference matches

## Block crops

**Script · Layout · Degradation · Length**

## Text · Table · Formula

## Illustrative pairs

## Recognition Diagnostics

## Recognition on crops

## Coverage gaps

## Recurring errors

## expand mining rules

## Compare each prediction

## Compare cases by script,

## with its reference label

## block type, image quality

## Method Test Table

Pelco 0.01 0.72

## Recognition errors

**and text length.**

## •  Hallucinations

## Coverage gaps guide

E = mc2

## long-tail synthesis

## Frequent development errors

## •  Omissions

## + low training coverage

## •  Wrong glyphs

## •  Table structure

## Development set

## •  Formula notation

## Labeled block crops

**Feedback for round t+1**

## Selected training-data workflows

**As in PaddleOCR-VL-1.6**

**New in PaddleOCR-VL-1.8** **New Component in an Inherited Stage**

## Consensus Labeling

## Mixing & Training

## Table grading by pairwise TEDS

## Training mix

**Expert 1 · M1**

## A · all agree

**Use M3**

## General Targeted

## Replay

## +

## +

**Expert 2 · M2**

## B or C

## Rewrite + verify

**M3 before round t**

## Difficulty-aware

## sampling

## Labeling and Repair by Task

## Language Quotas

## Table

## Text

## Pairwise TEDS grades

## One error type per edit

## Table sampling

## Code Trad/Simp

## Formula

**A   All three pairs match** **B   M3 matches ≥1 expert (not A)** **C   M3 matches neither expert**

## by grade

## Repeat Case

## Line order

## Old label

## Image crop

## Corrected

## Rewrites: check grid, paired

## Gap Oversampling

电子文档

電子文檔 电子文档

## delimiters and text overlap

## Multilingual

## Existing Formula Label Repair

**5.44M existing rows checked**

## Agree: Adopt

**Blind ×2**

Received February

## Finalize

**Rewrite 482K** **Drop 80K**

Can he get high scores in all subjects ...

## Review

## Full-parameter SFT

**Pixel match ≥99%** **Render**

## Line-by-line

**≤ 2 Rounds, Then Per-Spot Vote**

## (sampled rows)

## check

## Vision encoder, projector

## and LLM all updated

## Output Formats

## Human

## Fallback

**Tables in OTSL   ·   Formulas in LaTeX**

**PaddleOCR-VL-1.8**

## Data Synthesis

## After round t

## Long-tail examples Text Tables

## Formulas

## Blank negatives

## Lot A

## B

Recieved

× 208 71,136

## Qty

## Public Benchmarks

## Typos, case, rare type

## Handwritten or

## Column arithmetic,

## No visible text;

## rotated tables

## matrices, derivations

## empty target

## Keep visible spelling

**Image augmentation · Blur and perspective distortion**

**8 ethnic minority languages of China**

**Large text corpora   →   Render passages   →   Text images paired with transcripts**

## Formula subset

**27 types · 976K samples** **Recompute values** **Check LaTeX & glyphs** **Filter unusable images**

**766K original + 210K augmented**

## Score reporting

**Replace cell text and render** **Table structure synthesis** **Check cell and table similarity against references**

Figure 3 | **Data construction for PaddleOCR-VL-1.8-0.9B.** Candidate block crops are mined from layout-detected pages, decontaminated against development and test references, labeled and repaired per task, and mixed for full-parameter SFT. Block-level diagnostics on a labeled development set turn recurring errors into new mining rules and coverage gaps into synthesis specifications for the next round. Blue: stages inherited from PaddleOCR-VL-1.6; orange: new in PaddleOCR-VL-1.8; dashed red: new components inside inherited stages.

glyphs, letter case, abnormal repetition, or line order within a block. Each edit type has its own acceptance condition. For Traditional/Simplified repair, a character is replaced only when the glyph visible in the image disagrees with the old label, and the character count must be unchanged. For line-order repair, the occurrence count of every character is compared before and after reordering, so that reordering neither drops nor adds characters.

For multilingual text, two models independently view and transcribe the target region without seeing each other’s output. When the two transcriptions agree, they are adopted directly. When they disagree, a finalizing model produces a revision against the image, the old label and the candidate transcriptions, and a reviewing model then checks it character by character against the image. Finalization and review run for at most two rounds. Remaining disputes are voted on only at the specific positions in question—for example, whether an accented character should be *é* or *è*—and positions on which the models still disagree are sent to human annotators. For blocks with neighboring text at their edges, the target region is highlighted and content outside the box is de-emphasized during labeling, reducing the chance of copying neighboring text into the label.

**Existing formula labels.** Formula labels use LATEX. Repairs that preserve the meaning and layout of an expression, such as replacing incompatible environments or removing redundant line breaks, are applied with deterministic rules; entries with structural errors that cannot be reliably recovered are removed. We checked 5.44M existing formula labels, rewrote 482K and

removed 80K. Rewritten entries are re-rendered, and for each rewrite type we sample entries and compare the renderings of old and new labels; the sampled pixel agreement exceeds 99%. Finally, old and new files are aligned line by line to confirm that unmodified entries are unchanged and that each rewrite can be reproduced by its rule.

### 3.3. Targeted Synthesis for Coverage Gaps

Targeted synthesis fills in cases that are rare in the training set but common enough in practice to matter. Because the image and its label are generated together, the label reflects exactly what is visible; generation methods and quality checks differ by task.

For text, we deliberately construct spelling perturbations, case variations and rare typographic styles. For example, if the image renders the misspelling *Recieved*, the transcription label also keeps *Recieved*, training the model to distinguish faithful transcription from language correction. For regions with no visible text, we construct blank negatives with empty targets. On the image side, blur and perspective changes cover the appearance of the same content under different imaging conditions. For eight ethnic-minority languages of China, we select passages from large text corpora, render them as text images and use the passages directly as transcription labels, obtaining training samples in which image and text correspond one to one.

For tables, synthesis covers appearance variations such as handwriting and image degradation (illumination changes, blur, skew and warping), producing both clean and degraded renderings, and also supplements hard table structures. In structure synthesis, we keep the rows, columns and cell relations of a target table, replace the cell contents and re-render. Generated results are checked for similarity to reference samples at both the cell and the table level, so that replacing only a few words does not produce near-duplicates.

For formulas, we construct samples in 27 categories around vertical arithmetic, matrices and vectors, multi-line derivations, formulas containing Chinese or chemical expressions, and fine-grained mathematical symbols. Quality checks follow the structural difficulty: vertical arithmetic is recomputed step by step and checked for digit alignment, multi-line derivations are checked for line breaks and alignment at equals signs, and expressions with Chinese, accents or special symbols are checked for complete glyphs. After generation, we verify that the LATEX renders and filter images with missing glyphs, rendering failures or too small an effective height. The formula synthesis subset contains 976K samples: 766K original synthetic samples and 210K image-augmented samples.

### 3.4. Training Mixture and Block-Level Diagnostics

Each training round mixes general samples, targeted supplementary samples and replay samples. Sampling balances task and language coverage and adjusts the weight of samples of different difficulty according to the table agreement grades. Cases that recur in development diagnostics and are under-represented in the training set are oversampled, while replay samples maintain existing recognition capabilities. The mixture is used for full-parameter supervised fine-tuning in which the vision encoder, the projector and the language model are all updated.

**Training configuration.** Training starts from PaddleOCR-VL-1.6. The data cover text recognition, table recognition, formula recognition, chart recognition, seal recognition and text spotting, across Chinese, English and other languages, ancient books, handwriting, low-quality scans, complex layouts and synthetic degradations. The data catalog holds about 38.74M samples; part

of it is referenced repeatedly to set task proportions and oversample hard cases, giving about 46.40M training samples after expansion. We train for 3 epochs on 64 GPUs (8 nodes) with BF16 mixed precision, FlashAttention, DeepSpeed ZeRO-2 and gradient accumulation: a per-GPU batch size of 8 and 2 accumulation steps give a global batch size of 1,024, and the maximum input length is 16,384 tokens. The learning rate follows a cosine schedule from 2 × 10−5to 2 × 10−6with a 10% warm-up.

After round *𝑡*, we evaluate recognition on labeled document blocks of a development set. Diagnosis fixes the input crop and compares the prediction with the reference label of that crop, distinguishing extra generation (hallucination), omission, wrong glyphs, table-structure errors and formula-notation errors. These errors are then organized by script, block type, image quality and text length, and compared with the coverage of corresponding samples in the training set. Problems that recur and can be described by explicit attributes become new mining conditions; when the corresponding type is also rare in the training set, synthesis samples are designed accordingly. Diagnosis after round *𝑡*thus provides round *𝑡*+ 1 with reusable retrieval conditions, synthesis specifications and sampling evidence. Public benchmarks are used only for score reporting and do not enter this loop.

## 4. Evaluation

### 4.1. Setup

*Specialized OCR and document-* **Baselines.** We compare against two groups of systems. *parsing models*: MiniCPM-OCR 1.0 \[31\], OvisOCR3 \[11\], Xiaomi-OCR-0 \[8\], OXR-1.0 \[33\], TeleOCR \[13\], DeepSeek-OCR and DeepSeek-OCR 2 \[34, 35\], GLM-OCR \[36\], HunyuanOCR *General-purpose multimodal* and HunyuanOCR-1.5 \[10, 37\], and MinerU2.5-Pro-2605 \[7\]. *models*: Gemini 4 Argon, GPT-6 Astra, GPT-6.1 Sol, Claude Opus 5 and Claude Opus 5.5, Qwen3.8-Max-0902, Kimi K3, GLM-5.3-Flash, DeepSeek-V4.1-Flash, MiniMax M3, MiniMax M3.1 Flash and Grok 4.6; CMLOCRBench additionally includes several models from its internal leaderboard. Official model identifiers are listed in Table 10 (Appendix A).

For OmniDocBench v1.6, rows marked † are taken from the official leader- **Result provenance.** board \[17\] and all other rows are evaluated locally with the same protocol; MinerU2.5-Pro on the leaderboard corresponds to MinerU2.5-Pro-2605-1.2B. PaddleOCR-VL-1.5/1.6 rows on OmniDocBench v1.6 are taken from the PaddleOCR-VL-1.6 report \[6\] (¶), and on Real5- OmniDocBench from the official Real5 leaderboard \[5\]. Except on CMLOCRBench (Table 7), all in-house results use the recognition module of each PaddleOCR-VL version without independent layout detection. All baseline scores are reported as measured.

**PaddleOCR-VL-1.8 configuration.** Page-level benchmarks use the full system, PP- DocLayoutV4 followed by PaddleOCR-VL-1.8-0.9B. The in-house block, line and transcription benchmarks use the recognition model alone, as noted for each one. Page rectification (Section 2.2.2) is enabled in these runs. Chart and seal recognition are off, so chart and seal regions are kept as images. Decoding and the layout detection threshold follow the default settings of the released pipeline.

**Table conventions.** Bold and underline mark the best and second-best value in each column. Rankings are computed at the precision shown in the table (up to four decimals for edit dis-

tances); tied values receive the same mark. Within each group, rows are sorted by the main metric where a table has one.

### 4.2. Document Parsing on Public Benchmarks

#### 4.2.1. OmniDocBench v1.6

OmniDocBench \[16\] evaluates text, formulas, tables and reading order on pages from academic papers, textbooks, exam papers, financial reports, newspapers, magazines, books and slides. Version 1.6 \[17\] contains 1,651 pages: it adds a 296-page hard subset and introduces multi-granularity adaptive matching (MGAM), which reduces the bias of fixed-granularity one-to-one matching. We follow the end-to-end protocol of the official v1.6\_full leaderboard. The Overall score is Overall =1

  (1 −Text Edit) × 100 + Formula CDM + Table TEDS , (8)

where text and reading order use normalized edit distance, formulas use CDM \[38\] and tables use TEDS \[32\]; TEDS-S measures structure only.

Table 1 | **OmniDocBench v1.6** (end-to-end, v1.6\_full). †: official leaderboard; ¶: from the PaddleOCR-VL-1.6 report \[6\]; other rows: local evaluation with the official protocol.

Overall↑ Text Edit↓ Formula CDM↑ Table TEDS↑ Table TEDS-S↑ Read. Order Edit↓ Model

*Specialized OCR and document-parsing models* DeepSeek-OCR 87.00 0.0859 86.04 83.53 86.87 0.1774 HunyuanOCR† 89.95 0.088 87.68 91.01 93.23 0.171 DeepSeek-OCR 2† 90.25 0.050 91.84 83.89 87.75 0.144 GLM-OCR† 95.22 0.044 97.18 92.83 95.39 0.133 HunyuanOCR-1.5 95.40 0.0341 94.53 95.07 96.28 0.1238 MinerU2.5-Pro-2605† 95.75 0.036 97.45 93.42 95.92 0.120 MiniCPM-OCR 1.0† 96.44 0.0316 98.08 94.40 96.60 0.1269 OvisOCR3† 97.66 94.99 97.36 0.1133 96.69 0.0258 **98.43** Xiaomi-OCR-0 96.85 0.0313 95.26 97.35 0.1229 TeleOCR† **96.82** 96.91 0.0267 96.59 98.18 0.1184 OXR-1.0† **0.0244** **98.44** 96.93 96.61 0.1216 97.03

*General-purpose multimodal models* DeepSeek-V4.1-Flash 90.69 0.1063 93.86 88.83 92.67 0.1919 MiniMax M3 91.89 0.0645 91.93 90.19 94.05 0.1489 MiniMax M3.1 Flash 92.17 0.0549 91.82 90.17 93.74 0.1493 Grok 4.6 92.98 0.0462 92.85 90.70 93.75 0.1459 Claude Opus 5 93.43 0.0504 94.49 90.83 94.21 0.1352 GLM-5.3-Flash 93.53 0.0483 95.04 90.38 94.15 0.1461 Kimi K3 93.86 0.0464 96.69 89.51 92.72 0.1428 GPT-6.1 Sol 94.04 0.0506 95.03 92.16 95.48 0.1351 GPT-6 Astra 94.31 0.0475 95.10 92.58 95.78 0.1357 Gemini 4 Argon 94.49 0.0421 96.08 91.60 94.93 0.1507 Claude Opus 5.5 94.64 0.0449 95.47 92.93 96.08 0.1345 Qwen3.8-Max-0902 94.82 0.0394 95.69 92.71 95.60 0.1353

*PaddleOCR-VL series* PaddleOCR-VL-1.5¶ 94.93 0.038 96.89 91.67 94.37 0.130 PaddleOCR-VL-1.6¶ 96.33 0.033 97.49 94.76 97.11 0.127 **PaddleOCR-VL-1.8** **97.44** **0.1131** 0.0258 98.35 96.56 98.31

Table 1 shows that PaddleOCR-VL-1.8 reaches an Overall score of 97.44, the highest among all compared systems and 1.11 points above PaddleOCR-VL-1.6. It is 2.6–3.0 points above the strongest general-purpose models (Qwen3.8-Max-0902 94.82, Claude Opus 5.5 94.64, Gemini 4

Argon 94.49). Its reading-order edit distance, 0.1131, is the lowest in the table (OvisOCR3 follows at 0.1133), which fits the reading-order modeling of PP-DocLayoutV4; text edit distance is 0.0258, formula CDM 98.35 and table TEDS/TEDS-S 96.56/98.31. Relative to PaddleOCR-VL-1.6, the largest gains are in tables (TEDS +1.80, TEDS-S +1.20) and reading order (0.127 →0.113).

#### 4.2.2. Real5-OmniDocBench

Real5-OmniDocBench \[5\] physically reconstructs all 1,355 pages of OmniDocBench v1.5 under five conditions, giving 6,775 images in total: skew, warping, scanning, illumination change and screen photography. The scanning subset was captured with a document scanner at 1200 dpi and the other four with handheld mobile phones. Each subset uses the OmniDocBench Overall score; Table 2 reports the five subsets and their mean, and per-metric results for each subset are in Appendix B.

Table 2 | **Real5-OmniDocBench**: Overall score per subset and mean over the five subsets. PaddleOCR-VL-1.5/1.6 results are from the official Real5 leaderboard.

Mean↑ Model Skew Warping Scanning Illumination Screen photo.

*Specialized OCR and document-parsing models* DeepSeek-OCR 2 73.08 62.02 65.97 89.74 76.00 71.67 DeepSeek-OCR 73.89 63.32 67.85 85.84 77.79 74.68 TeleOCR 86.09 73.49 83.07 93.27 91.17 89.46 OXR-1.0 86.59 76.71 85.45 93.35 90.45 87.01 HunyuanOCR 87.92 86.89 87.15 89.71 88.30 87.52 HunyuanOCR-1.5 88.59 87.29 87.79 90.11 89.32 88.46 MinerU2.5-Pro-2605 88.95 80.79 88.46 92.32 91.56 91.62 GLM-OCR 91.88 89.55 91.62 92.89 92.85 92.48 Xiaomi-OCR-0 92.78 91.69 92.81 93.78 92.79 92.82 92.85 94.11 94.03 93.66 OvisOCR3 93.60 93.34 MiniCPM-OCR 1.0 93.73 93.28 93.42 94.51 93.72 93.74

*General-purpose multimodal models* DeepSeek-V4.1-Flash 86.63 85.83 85.62 88.55 87.58 85.55 MiniMax M3 87.15 85.71 85.65 89.48 87.20 87.71 MiniMax M3.1 Flash 88.10 86.81 86.77 90.06 88.40 88.46 GPT-6.1 Sol 89.22 89.43 88.86 90.49 88.89 88.42 GPT-6 Astra 89.56 89.75 89.12 90.74 89.36 88.84 Gemini 4 Argon 89.97 89.90 89.90 90.92 91.18 87.94 GLM-5.3-Flash 90.29 89.66 89.98 90.93 90.91 89.98 Grok 4.6 90.29 89.56 90.48 91.12 90.24 90.05 Claude Opus 5 90.99 90.88 90.73 91.94 91.06 90.36 Kimi K3 91.23 90.51 91.39 91.68 91.55 91.02 Qwen3.8-Max-0902 91.70 91.68 91.07 92.50 91.91 91.32 Claude Opus 5.5 91.73 92.08 91.37 92.69 91.72 90.77

*PaddleOCR-VL series*

PaddleOCR-VL-1.5 92.05 91.66 91.25 93.43 92.16 91.76 PaddleOCR-VL-1.6 93.19 92.66 92.48 94.74 93.28 92.78 **PaddleOCR-VL-1.8** **94.67** **94.78** **94.58** **95.08** **94.38** **94.53**

PaddleOCR-VL-1.8 ranks first on every subset and on the mean (94.67), 1.48 points above PaddleOCR-VL-1.6 (93.19). Its scores vary by only 0.70 points across subsets (94.38–95.08), i.e.,

accuracy is nearly independent of the degradation type. On the skew and warping subsets, which the quadrilateral boxes and geometric modeling of PP-DocLayoutV4 target, PaddleOCR- VL-1.8 improves over PaddleOCR-VL-1.6 by 2.12 and 2.10 points. Tables benefit most (skewsubset TEDS 95.63 versus 91.04 for PaddleOCR-VL-1.6, and the lowest table edit distance on all five subsets; Appendix B), while formula CDM stays between 92.09 and 93.31.

#### 4.2.3. Wild-OmniDocBench

Wild-OmniDocBench \[18\] converts OmniDocBench into real captured document images that keep the original annotations and evaluation protocol; our evaluation uses 1,350 images.1

Images are collected in two ways: paper documents that are folded, bent or crumpled and then photographed under directional, uneven or low light; and electronic documents re-captured from screens, introducing moiré, reflections and brightness changes. Unlike Real5, which splits subsets by a single degradation type, one Wild-OmniDocBench page may combine several degradations.

On this harder, mixed-degradation benchmark (Table 3), PaddleOCR-VL-1.8 obtains 91.18 Overall, the highest among the compared systems. The advantage comes mainly from structure: table TEDS (92.08) and reading-order edit distance (0.0635) are both the best in the table. Relative to PaddleOCR-VL-1.6, Overall improves by 6.35 points and the reading-order edit distance drops from 0.1345 to 0.0635.

Table 3 | **Wild-OmniDocBench.**

Formula Table

Overall↑ Text Edit↓ CDM↑ TEDS↑ TEDS-S↑ Edit↓ Read. Order Edit↓ Model

*Specialized OCR and document-parsing models* DeepSeek-OCR 70.97 0.2609 74.79 64.21 70.30 0.3060 0.1931 DeepSeek-OCR 2 71.76 0.2417 75.62 63.83 69.32 0.3107 0.1855 OXR-1.0 79.43 0.1571 79.48 74.52 79.66 0.2264 0.1474 HunyuanOCR 82.53 0.1474 84.40 77.94 82.20 0.1946 0.1382 HunyuanOCR-1.5 83.82 0.1240 85.92 77.94 82.06 0.1815 0.1116 GLM-OCR 84.41 0.1601 83.46 85.79 90.74 0.1164 0.1615 MinerU2.5-Pro-2605 84.62 0.1343 82.01 85.27 90.63 0.1179 0.1262 Xiaomi-OCR-0 85.38 0.1277 82.17 86.74 91.47 0.1095 0.1315 TeleOCR 88.20 0.1070 86.38 88.93 93.30 0.0898 0.0718 MiniCPM-OCR 1.0 89.82 0.0909 89.28 89.28 93.75 0.0846 0.0917 OvisOCR3 90.19 0.0927 89.30 90.53 94.56 0.0767 0.0855

*General-purpose multimodal models* MiniMax M3 81.98 0.1747 83.60 79.81 87.92 0.1661 0.1329 MiniMax M3.1 Flash 83.56 0.1540 84.06 82.02 89.77 0.1381 0.1182 DeepSeek-V4.1-Flash 84.46 0.1504 85.53 82.89 90.18 0.1312 0.1383 GPT-6.1 Sol 86.40 0.1425 85.91 87.54 93.74 0.1068 0.1018 Kimi K3 86.58 0.1016 86.73 83.18 88.24 0.1474 0.1064 GLM-5.3-Flash 86.88 0.1255 88.09 85.11 91.02 0.1437 0.1082 GPT-6 Astra 87.03 0.1353 85.94 88.69 94.37 0.1019 0.0989 Grok 4.6 87.69 0.0941 86.98 85.50 90.48 0.1185 0.0875 **90.31** Claude Opus 5 89.28 0.1100 88.53 92.92 0.1032 0.0922 Claude Opus 5.5 89.46 0.1034 88.84 89.89 94.08 0.0888 0.0881 87.81 89.75 94.31 0.0926 0.0777 Gemini 4 Argon 89.69 0.0850 Qwen3.8-Max-0902 89.73 0.0949 89.53 89.15 93.79 0.0888 0.0837

*PaddleOCR-VL series* PaddleOCR-VL-1.6 84.83 0.1294 82.47 84.96 90.22 0.1196 0.1345 **PaddleOCR-VL-1.8** **91.18** **0.0833** **92.08** **95.53** **0.0637** **0.0635** 89.80

#### 4.2.4. MDPBench

MDPBench \[19\] evaluates multilingual document parsing on 3,400 images covering 17 languages. It contains 850 born-digital pages, each paired with three photographs (two indoor, one outdoor) taken under paper deformation, viewpoint change, illumination change and screen glare. Languages are grouped into the benchmark’s Latin (9) and non-Latin (8) script groups. Text and reading order are scored as 100 × (1 −NED), formulas with CDM and tables with TEDS; metrics are first aggregated within a page and then averaged over pages, excluding headers, footers, page numbers and footnotes. All models are scored with the official MDPBench evaluation protocol, on 2,810 images.

PaddleOCR-VL-1.8 achieves 91.02 Overall on MDPBench (Table 4), the highest among the compared systems, and leads both script groups (Latin 90.93, non-Latin 91.80). First, the drop from digital to photographed pages is small (93.51 →90.08, −3.43), so multilingual robustness carries over to captured documents. Second, the improvement over PaddleOCR-VL-1.6 is concentrated in non-Latin scripts (77.72 →91.80), with large gains on Simplified Chinese

Table 4 | **MDPBench** (2,810 images). Overall is reported on all images and separately on digital and photographed pages; element scores are on all images. Per-language results are in Tables 16 and 17.

Overall↑ Script group↑

Text↑ Formula↑ Table↑ Read. Order↑ Model All Digital Photo Latin Non-Latin

*Specialized OCR and document-parsing models* DeepSeek-OCR 2 53.80 82.06 43.22 51.61 55.80 40.06 64.52 57.73 48.86 DeepSeek-OCR 54.52 79.83 45.03 53.20 63.04 37.82 65.00 55.95 52.17 TeleOCR 58.28 72.38 52.96 57.03 73.56 60.02 75.15 73.36 37.49 OXR-1.0 59.95 75.43 54.09 57.69 70.35 57.45 68.04 71.71 43.32 GLM-OCR 68.61 78.81 64.78 68.84 72.21 62.95 69.78 79.79 52.71 HunyuanOCR-1.5 70.07 80.25 66.26 71.15 74.54 47.76 74.50 73.47 65.70 HunyuanOCR 70.12 80.79 66.09 70.59 64.83 55.89 72.09 73.65 66.48 MinerU2.5-Pro-2605 73.18 89.91 66.90 72.19 72.64 71.27 73.50 77.11 67.83 Xiaomi-OCR-0 73.58 86.39 68.74 73.54 72.29 65.67 74.25 80.30 64.09 MiniCPM-OCR 1.0 78.07 88.84 74.01 78.99 72.80 66.66 75.30 82.48 72.40 OvisOCR3 88.78 92.77 87.27 90.47 88.37 77.34 88.42 89.26 89.19

*General-purpose multimodal models* GLM-5.3-Flash 36.50 49.73 31.54 36.77 39.77 19.85 37.11 50.34 18.11 DeepSeek-V4.1-Flash 68.48 79.60 64.32 67.89 83.52 57.84 73.34 72.70 62.62 MiniMax M3 68.75 82.09 63.76 68.33 81.28 62.37 75.68 76.56 58.72 MiniMax M3.1 Flash 74.37 87.05 69.60 73.86 82.59 71.56 79.15 80.51 66.93 Kimi K3 79.18 85.45 76.83 80.55 89.90 61.97 79.68 82.25 75.12 Grok 4.6 81.72 87.19 79.68 83.01 85.77 68.05 82.92 84.58 77.89 Claude Opus 5 85.32 90.89 83.22 85.97 88.56 78.31 85.65 88.65 81.73 Qwen3.8-Max-0902 85.43 91.72 83.07 86.31 89.76 76.92 86.38 88.35 81.93 Gemini 4 Argon 85.64 88.84 84.44 86.51 84.76 74.59 84.02 83.42 88.62 78.03 86.85 87.66 84.40 GPT-6.1 Sol 85.93 91.72 83.75 86.90 91.12 **91.30** GPT-6 Astra 86.92 92.26 84.92 87.79 78.87 87.65 88.06 86.10 **79.33** 86.97 89.69 90.76 87.87 90.11 87.09 Claude Opus 5.5 88.56 92.81

*PaddleOCR-VL series* PaddleOCR-VL-1.6 80.60 88.90 77.46 82.56 77.18 64.73 77.39 82.97 77.72

**PaddleOCR-VL-1.8** **91.02** **93.51** **90.08** **92.99** **89.55** **90.93** **91.80** 87.20 78.70

(87.59 →95.03), Arabic (76.26 →94.20), Hindi (70.82 →94.32) and Thai (69.94 →88.72). Element-level scores are 92.99 for text, 87.20 for formulas, 78.70 for tables and 89.55 for reading order; per-language results are in Tables 16 and 17.

#### 4.2.5. CHAOS-Bench

The benchmarks above reward outputs that match the reference, but they cannot tell whether a model read a word or guessed it from context. CHAOS-Bench \[10\] (Character-level Hallucination Assessment for OCR, Seeing-is-believing), released with HunyuanOCR-1.5, probes exactly this. Its 500 academic-paper pages contain 1,025 subtle character-level edits (homoglyphs, visually similar characters and confusable punctuation), so a faithful model must transcribe what is printed even when it is a non-word. Models transcribe each full page (official full-page protocol). *Faithful accuracy* is the share of edited positions reproduced exactly as printed; *hallucination rate* is the share replaced by something else, typically the “correct” word; *missing rate* is the share omitted altogether; the three sum to 100%. *Pass* is the share of pages with no error at any edited

position.

Table 5 | **CHAOS-Bench** (500 pages, 1,025 character-level edits, full-page protocol). Each model’s best run under this protocol is reported. Gemini 4 Argon is omitted because its runs contain provider failures (pages with no output). The PaddleOCR-VL-1.6 row uses the PaddleOCR-VL-1.6 recognition model with PP-DocLayoutV4.

Faithful Acc.↑ Hallucination↓ Missing↓ Pass↑ Model

*General-purpose multimodal models* MiniMax M3.1 Flash 2.15 92.98 4.88 0.20 MiniMax M3 2.24 92.88 4.88 0.20 GPT-6.1 Sol 2.83 93.76 3.41 0.40 DeepSeek-V4.1-Flash 3.41 91.90 4.68 0.40 GPT-6 Astra 3.61 92.88 3.51 0.80 Qwen3.8-Max-0902 4.78 91.32 3.90 1.40 GLM-5.3-Flash 4.98 90.05 4.98 1.40 **3.32** Kimi K3 7.71 88.98 2.40 Grok 4.6 14.54 80.78 4.68 3.80 Claude Opus 5 30.83 64.00 5.17 16.40 **42.24** **53.95** **27.40** Claude Opus 5.5 3.80

*Specialized OCR and document-parsing models* OvisOCR3 5.56 88.78 5.66 1.00 DeepSeek-OCR 9.85 83.22 6.93 2.20 HunyuanOCR 12.68 79.41 7.90 3.00 GLM-OCR 13.46 78.34 8.20 4.40 DeepSeek-OCR 2 13.66 78.63 7.71 2.60 MinerU2.5-Pro-2605 13.85 81.56 4.59 3.60 HunyuanOCR-1.5 16.29 75.51 8.20 5.40 Xiaomi-OCR-0 17.85 77.07 5.07 5.60 TeleOCR 23.12 71.51 5.37 6.20 OXR-1.0 26.73 66.73 6.54 10.20 MiniCPM-OCR 1.0 30.83 63.71 5.46 12.20

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 10.73 83.71 5.56 1.40 **PaddleOCR-VL-1.8** 31.41 63.32 5.27 12.60

Absolute scores are low across the board, since the edits are visually tiny and language priors pull models toward the expected spelling. PaddleOCR-VL-1.8 reaches a faithful accuracy of 31.41, the highest among specialized OCR models and second overall behind Claude Opus 5.5 (42.24); nine of the eleven general-purpose models fall below 15, with hallucination rates of 81–94%. Compared with PaddleOCR-VL-1.6 under the same layout model, faithful accuracy roughly triples (10.73 →31.41), the hallucination rate drops by 20 points (83.71 →63.32), and the share of error-free pages rises from 1.40% to 12.60%. This is the behavior the faithfultranscription synthesis of Section 3 is designed to produce: when the image shows a misspelling, the training label keeps it.

### 4.3. Core Sub-Capabilities on In-House Benchmarks

We further evaluate five capabilities on in-house test sets (Table 6; detailed tables in Appendix D) and ethnic-minority-language OCR on our CMLOCRBench (Table 7).

- **Table recognition**: 1,258 hard-case images with structure annotations, covering 20 table types across languages, border styles and document types, including tables with formulas, merged cells, handwriting and low-quality scans; metrics are TEDS and TEDS-S.

- **Ancient Chinese books**: 713 scanned or photocopied pages of block-printed books, mainly vertical Traditional Chinese read right to left; pages are often two-leaf spreads with block centers, fishtail marks, ear tabs, carver information and double-line small-character commentary, and the text includes variant characters, rare characters and CJK extension characters, with uneven ink, touching strokes, bleed-through or watermarks. We report character accuracy, mean edit distance, reading-order NED and rare-character accuracy.

- **Rare Chinese characters**: 16,502 rendered text images measuring recognition of lowfrequency characters. The main metric is 1 −CER; we also report character accuracy and mean edit distance (edits per image). The two accuracy notions are not interchangeable: for models that produce runaway outputs they differ greatly (e.g., OXR-1.0 has 19.09 character accuracy but 571 edits per image on average, so its 1 −CER is only 1.79).

- **Text-line recognition**: 49,629 cropped text-line images without layout detection, covering 12 categories including Chinese and English handwriting, Japanese, easily confused characters, special symbols and artistic fonts; we report character accuracy and mean edit distance.

- **Text detection**: the localization of text regions, measured with precision, recall and Hmean. The test set covers 11 scene types (1,340 images); we report the 9 scene types other than Traditional Chinese and curved/deformed pages, and all models are scored on the same 1,103 images. PaddleOCR-VL-1.8 uses its text-spotting prompt without the independent layout model. Models without native text-localization output obtain low scores on this task by construction.

PaddleOCR-VL-1.8 ranks first on all five headline metrics in Table 6. On *tables*, it **Results.** reaches 93.06 TEDS and 95.93 TEDS-S (PaddleOCR-VL-1.6: 91.78 / 94.74). On *ancient books*, character accuracy is 92.27 and the reading-order NED is 0.0623, the lowest among all systems (best non-PaddleOCR system: OvisOCR3, 0.1279), as vertical right-to-left spreads remain hard for most models; rare-character accuracy inside ancient books improves from 75.57 to 77.88 (Table 20). On *text lines*, accuracy is 86.43 versus 80.00 for PaddleOCR-VL-1.6, with the largest gains on ancient text (+18.82), Japanese (+11.05) and pinyin (+9.65) (Tables 21 and 22). On *text* *detection*, Hmean is 90.94 (precision 95.25, recall 87.00), up from 89.24.

The largest change is on *rare characters*: 1 −CER rises from 47.92 (PaddleOCR-VL-1.6) to 98.91, with an average of about one edit per image (1.01); the next-best system reaches 48.29. This set is in-house and measures exactly the low-frequency characters that the data pipeline of Section 3 targets; the decontamination step removes training candidates that are near-duplicates of evaluation references.

Table 6 | **Core sub-capabilities on in-house benchmarks.** Table: TEDS / TEDS-S on 1,258 hard tables. Ancient: character accuracy on 713 ancient-book pages. Rare: 1 −CER on 16,502 rare-character images. Text line: character accuracy on 49,629 lines. Detection: Hmean over 9 scene types. “–”: not evaluated.

Table Ancient Rare chars Text line Detection

TEDS↑ TEDS-S↑ Acc.↑ 1−CER↑ Acc.↑ Hmean↑ Model

*Specialized OCR and document-parsing models* MiniCPM-OCR 1.0 91.43 95.04 81.26 10.53 67.36 12.73 OvisOCR3 87.08 90.74 87.56 18.84 62.48 15.87 Xiaomi-OCR-0 90.68 94.44 20.52 21.11 62.58 13.05 OXR-1.0 87.95 92.48 65.25 1.79 72.43 15.53 TeleOCR 87.61 92.54 26.77 2.91 62.53 20.88 DeepSeek-OCR 73.96 79.36 32.90 0.66 41.97 65.27 75.19 10.39 GLM-OCR 88.18 92.76 85.10 48.29 HunyuanOCR-1.5 81.53 87.05 91.20 19.05 75.21 66.38 HunyuanOCR 82.41 87.85 91.08 19.31 76.68 57.97 DeepSeek-OCR 2 73.56 78.86 25.73 0.36 32.61 11.46 MinerU2.5-Pro-2605 90.17 94.32 80.30 13.15 73.84 21.04

*General-purpose multimodal models* Claude Opus 5 88.92 93.28 79.52 20.58 64.60 29.23 Claude Opus 5.5 90.33 94.11 89.65 16.58 74.53 54.62 GPT-6 Astra 90.44 94.18 87.17 14.47 65.07 87.58 GPT-6.1 Sol 90.32 94.13 84.97 13.32 62.16 86.70 Kimi K3 87.61 91.90 87.41 42.02 72.49 48.94 MiniMax M3 83.42 88.21 70.46 5.76 51.55 15.67 DeepSeek-V4.1-Flash 87.43 92.11 84.30 12.16 63.19 13.48 GLM-5.3-Flash 88.77 92.64 86.53 – 72.50 10.92 Qwen3.8-Max-0902 90.99 94.96 89.37 – 78.21 59.33 Grok 4.6 88.72 92.78 88.68 18.52 45.01 10.50 MiniMax M3.1 Flash 86.04 90.96 76.43 – 53.84 – Gemini 4 Argon 90.68 94.52 90.86 17.90 79.30 67.92

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 91.78 94.74 91.35 47.92 80.00 89.24 **PaddleOCR-VL-1.8** **93.06** **95.93** **92.27** **98.91** **86.43** **90.94**

Table 7 | **CMLOCRBench**: 1 −CER on target-script grapheme clusters for eight ethnic-minority languages of China (higher is better); Avg is the macro average. Baseline scores are from the benchmark’s internal leaderboard; PaddleOCR-VL-1.8 is evaluated with the same protocol.

Avg↑ Model Tibetan Mongolian Uyghur Kazakh Yi Korean Zhuang Bai

*General-purpose multimodal models* GPT-6 Luna 0.382 0.138 0.007 0.256 0.280 0.000 0.621 0.856 0.902 MiniMax M3 0.468 0.206 0.001 0.446 0.423 0.001 0.730 0.953 0.988 GLM-5.3-Flash 0.537 0.275 0.091 0.626 0.555 0.024 0.774 0.959 0.992 GPT-6 Sol 0.565 0.330 0.068 0.686 0.605 0.000 0.890 0.959 0.981 Qwen3.8-27B 0.626 0.668 0.027 0.765 0.706 0.000 0.894 0.958 0.986 DeepSeek-V4.1-Flash 0.636 0.695 0.071 0.822 0.662 0.009 0.884 0.956 0.988 Qwen3.8-Flash 0.659 0.737 0.064 0.837 0.751 0.002 0.924 0.965 0.993 GPT-6 Astra 0.675 0.616 0.175 0.897 0.773 0.029 0.948 0.972 0.991 Qwen3.8-Max 0.677 0.772 0.106 0.876 0.771 0.002 0.927 0.970 0.992 Kimi K3 0.678 0.722 0.102 0.873 0.790 0.027 0.951 0.967 0.989 0.010 0.955 0.971 0.992 Doubao-Seed-2.1-Turbo 0.694 0.793 0.104 0.906 0.823 **0.995** Doubao-Seed-2.1-Pro 0.698 0.826 0.094 0.910 0.815 0.015 0.958 0.971 **0.825** 0.118 0.917 0.047 0.933 0.965 0.959 Gemini 4 Argon 0.702 0.856

**0.918** **0.962** **0.975** Claude Opus 5.5 0.703 0.797 0.155 0.816 0.007 0.992

*PaddleOCR-VL series* PaddleOCR-VL-1.6 0.582 0.832 0.000 0.580 0.443 0.000 0.914 0.923 0.963 **PaddleOCR-VL-1.8** **0.868** **0.916** **0.661** **0.809** 0.890 0.801 0.933 0.949 0.982

**Ethnic-minority languages.** CMLOCRBench is our in-house full-page OCR benchmark for ethnic-minority languages, which we plan to open-source in the future, with 2,088 pages covering Zhuang, Uyghur, Yi (Liangshan Standard Yi), Bai, Korean, Mongolian, Kazakh and Tibetan, which span six scripts and three writing directions. It contains 1,872 real and 216 synthetic pages from books, textbooks, newspapers, exam papers, signboards and phone screenshots, each with a human-verified full-page transcription; 662 pages contain both a minority script and Chinese characters. To measure recognition of the target script, text is NFC-normalized, whitespace, Chinese characters and punctuation are removed, and the normalized edit distance (capped at 1) is computed over extended grapheme clusters of the target script; we report 1 −CER on the 2,061 pages whose reference contains at least 10 target grapheme clusters.

PaddleOCR-VL-1.8 reaches a macro average of 0.868 (Table 7), compared with 0.703 for the strongest baseline and 0.582 for PaddleOCR-VL-1.6. The gain comes mainly from Mongolian and Yi, where the strongest baselines reach only 0.175 and 0.047 while PaddleOCR-VL-1.8 reaches 0.661 and 0.809, and from Tibetan (0.916). Beyond target-script CER, the eight-language macro averages of PaddleOCR-VL-1.8 are a full-page 1 −NED of 0.856, a Chinese CER of 0.125, a missing-target-script rate of 2.7%, an imitation rate (long output with target CER ≥0.8) of 0.8% and a degeneration rate of 0.6%, with no failed runs. The corresponding numbers for PaddleOCR-VL-1.6 (PP-DocLayoutV3 layout, official 0.9B weights, otherwise identical settings) are 0.632, 0.196, 26.8%, 4.1% and 1.7%. Its zero scores on Mongolian and Yi are not call failures: most pages produce output (193/229 and 281/284), but the target script is missing on all of them, being transcribed as Arabic/Persian letters (Mongolian) or as Latin letters mixed with Chinese and Hangul (Yi). On these two languages, PaddleOCR-VL-1.8 gains mainly by producing the correct script at all, consistent with the minority-language synthesis described in Section 3.

### 4.4. Qualitative Comparison

Appendices E–G give visual examples for the three parts of the system. Appendix E compares PP-DocLayoutV3 and PP-DocLayoutV4 on page rectification, layout detection and reading order; Appendix F shows cross-page table merging, heading hierarchy recovery and paragraph continuation; Appendix G presents 44 side-by-side comparisons with other systems on text lines and word forms, handwriting, multilingual passages, Chinese ethnic-minority languages (Tibetan, Liangshan Standard Yi and Mongolian), historical layouts, code, formulas, forms and registers, and numerical tables. Two failure patterns of competing systems recur. The first is *unfaithful transcription*: models silently correct deliberate misspellings, normalize code indentation or substitute visually similar characters, the same tendency that CHAOS-Bench measures. The second is *degeneration*: on unfamiliar scripts or ornamental regions, models output a different script, an unrelated sentence, or the same token repeated thousands of times. On blank or ornamental regions, PaddleOCR-VL-1.8 returns an empty output, which reflects the blank-negative and faithful-transcription synthesis of Section 3. These cases illustrate typical behavior and are not a substitute for the quantitative results above.

## 5. Inference Efficiency and Document-Level Post-Processing

### 5.1. Inference Bottlenecks and Optimizations

In batch and high-concurrency settings, document parsing involves several heterogeneous stages: layout analysis, region cropping and preprocessing, region recognition by the vision-language model, and result assembly. In deployment, end-to-end throughput is limited by four system bottlenecks: (1) layout analysis and region recognition run serially, a single page yields many

small crops, and long-tail complex regions (long formulas, dense tables) can block subsequent pages; (2) the vision encoder runs image by image with per-layer synchronization, leaving the GPU under-utilized; (3) under high concurrency, request parsing, image preprocessing and decoding steps compete for compute; (4) when several instances share a GPU, KV-cache reservation and memory fragmentation inflate peak GPU memory. PaddleOCR-VL-1.8 addresses them with five optimizations, none of which changes the recognition results:

- **Multi-stage asynchronous pipeline with fine-grained concurrency.** Input preparation, layout analysis (PP-DocLayoutV4), region recognition (PaddleOCR-VL-1.8-0.9B) and result back-filling form an asynchronous pipeline whose stages are decoupled by bounded queues, so layout detection of later pages overlaps with recognition of regions already submitted. Because PP-DocLayoutV4 outputs quadrilaterals, categories and reading order directly, transferring pixel-level masks and polygon post-processing are no longer needed, reducing per-page layout time by about 52% relative to PP-DocLayoutV3 on the same A100 GPU. On the service side, several parsing instances receive page requests in parallel, crop regions by their layout boxes and route each region to the recognition prompt for its category. The pipeline forms batches dynamically by accumulated region count, page count and waiting time, allows several page batches to wait for recognition concurrently so that slow regions do not block others, dispatches sub-groups within a batch under pixel budgets, and overlaps image encoding with request sending. Results are finally back-filled in original page order and reading order to assemble Markdown and structured JSON.

- **Batched multi-image visual encoding.** A page is typically split into a dozen to several dozen small crops. In the vLLM \[39\] backend, crops arriving in the same scheduling step are concatenated along the patch sequence and encoded in a single forward pass of the vision encoder; the maximum sequence length is kept on the CPU side to remove per-layer synchronization.

- **Fused visual rotary position embedding.** Sine and cosine tables are precomputed once per vision forward pass and reused across layers; a fused kernel computes the rotary embedding of queries and keys in FP32 and writes it back in place, removing tensor concatenation, repeated trigonometric computation and redundant dtype conversions.

- **Multiple front ends, CUDA Graphs and prefill scheduling.** Two HTTP front-end processes share CPU-side request parsing and image preprocessing on top of a single inference engine; CUDA Graphs reduce kernel-launch overhead of decoding steps; and an interval prefill admission policy admits and batches the prefill of newly arrived regions every 8 scheduling steps while in-flight requests keep decoding, balancing visual batching efficiency against decoding throughput.

- **GPU memory co-optimization.** When parsing instances and the VLM backend share a GPU, we tighten the vLLM KV-cache budget and the per-step maximum batched-token budget, adjust the inference batch size of the layout model, and use an expandable virtual-memory allocator to eliminate fragmentation, which substantially lowers peak GPU memory without changing end-to-end throughput.

### 5.2. End-to-End Throughput

**Setup.** All measurements use a single NVIDIA A100 80 GB GPU on OmniDocBench v1.6 (1,651 pages). Inputs are pre-rendered page images; timing covers image reading, request transfer, model inference, post-processing assembly and result output, and excludes PDF rendering, service start-up and warm-up. PaddleOCR-VL-1.8 uses vLLM 0.33.0; the other vLLM-based systems use the vLLM version recommended in their official repositories. Server-side prefix

caching and multimodal preprocessing caching are disabled for all backends. Client concurrency is set to 16, 100 and 160. Models that support service-style invocation receive concurrent page-level requests; for models that provide only an official SDK or a two-stage script (GLM- OCR, MiniCPM-OCR 1.0, Xiaomi-OCR-0), the concurrency parameter is the number of regionrecognition workers. Page throughput is the number of completed pages divided by total end-to-end time. Table 8 | **End-to-end inference on OmniDocBench v1.6** (1,651 pages, single A100 80 GB). Each cell gives total time (s) / throughput (pages/s). Concurrency is page-level unless marked *region*.

Model Backend Conc.

HunyuanOCR-1.5 (standard decoding) vLLM page 2,291.8 / 0.72 2,010.5 / 0.82 2,011.4 / 0.82 HunyuanOCR-1.5 (DFlash) vLLM (DFlash) page 2,230.6 / 0.74 2,314.3 / 0.71 2,071.9 / 0.80 TeleOCR vLLM AsyncEngine page 1,934.0 / 0.85 1,870.2 / 0.88 2,046.4 / 0.81 OXR-1.0 D-FINE + vLLM page 1,734.7 / 0.95 1,726.5 / 0.96 1,726.8 / 0.96 MinerU2.5-Pro-2605 (advanced) mineru-kit + vLLM page 1,105.1 / 1.49 983.4 / 1.68 979.0 / 1.69 MinerU2.5-Pro-2605 (standard) mineru-kit + vLLM page 967.8 / 1.71 925.9 / 1.78 932.5 / 1.77 MiniCPM-OCR 1.0 official SDK + vLLM (DSpark) region 1,047.9 / 1.58 874.7 / 1.89 869.8 / 1.90 Xiaomi-OCR-0 PP-DocLayoutV3 + vLLM region 1,312.2 / 1.26 765.7 / 2.16 718.6 / 2.30 DeepSeek-OCR 2 vLLM page 1,114.2 / 1.48 692.1 / 2.38 658.7 / 2.51 OvisOCR3 vLLM page 751.5 / 2.20 572.0 / 2.88 597.9 / 2.76 GLM-OCR official SDK + vLLM (MTP) region 923.6 / 1.79 606.7 / 2.72 596.3 / 2.77

**PaddleOCR-VL-1.8** **512.7 / 3.22** **427.0 / 3.87** **380.3 / 4.34** Triton + vLLM page

**Results.** Table 8 shows that PaddleOCR-VL-1.8 has the highest throughput at all three concurrency levels: 3.22, 3.87 and 4.34 pages/s at concurrency 16, 100 and 160. Relative to the next-best system the lead is 1.46× at concurrency 16 (OvisOCR3, 2.20 pages/s), 1.34× at concurrency 100 (OvisOCR3, 2.88 pages/s) and 1.57× at concurrency 160, where the closest systems are GLM-OCR (2.77 pages/s, region-level concurrency) and OvisOCR3 (2.76 pages/s). Already at low concurrency the asynchronous pipeline hides layout latency behind recognition, and the gap widens further at concurrency 160. Several systems saturate or even slow down beyond concurrency 100 (e.g., OvisOCR3, TeleOCR), whereas PaddleOCR-VL-1.8 keeps scaling. Taken together with Section 4, PaddleOCR-VL-1.8 is ahead of every timed system on both accuracy and speed (Figure 1, bottom).

### 5.3. Document-Level Post-Processing

Layout analysis and region recognition in PaddleOCR-VL-1.8 both operate on single pages. For long documents of dozens or hundreds of pages, page-level parsing lacks cross-page visual and semantic context, and naively concatenating page results produces structural errors: headings judged in isolation on each page do not form a consistent hierarchy, and bilingual headings or cover-page report titles are attached to the wrong parent; tables continued across pages are split into several tables with duplicated headers, and sparse tables, grid tables and plain-text tables suffer column misalignment; paragraphs broken across columns or pages are not joined, while naive position-based joining wrongly merges independent paragraphs, question stems with options, or sidebar footnotes; headers, footers and decorative images leak into the body; and the final output often has missing formula delimiters, misinterpreted currency symbols and broken option line breaks.

PaddleOCR-VL-1.8 therefore adds a five-stage document-level post-processing framework. It takes the per-page parsing results and the original page images as input and reconstructs the whole document without modifying the single-page recognition model:

1. **Multi-feature measurement and global heading hierarchy recovery.** Visual typesetting features of layout elements—glyph height, ink density, indentation and position relative to the text block—are extracted in parallel from grayscale and binarized page images and combined with numbering syntax and table-of-contents page anchors. Several lightweight tree models perform heading-candidate classification, depth classification, parent prediction, subtree-span estimation and relation-graph construction, and joint decoding recovers the global heading tree, including the attachment of bilingual headings and cover-page report titles. 2. **Cross-page table merging and structure repair.** Table segments on adjacent pages are organized into a cross-page relation graph; a random-forest classifier decides continuation relations, after which continued tables are merged and duplicated headers removed. For irregular tables, sparse columns are completed and grid and plain-text tables are restructured, while references to images embedded in cells are preserved. 3. **Cross-column and cross-page text-flow reconstruction.** A paragraph-gating model decides whether adjacent text blocks should be joined, taking into account enumeration items, quotation closure, code-block boundaries and multi-column layout constraints, so that broken paragraphs are rejoined without merging independent paragraphs, question options or sidebar footnotes into the body. 4. **Graphic-component consolidation and noise filtering.** A graphic-component model and sidebar-figure rules group related figure–text sub-regions and remove decorative noise images. When text or seal recognition inside figures is enabled, valid text is kept while background noise is filtered, and stale image references are cleaned up. 5. **Unified rendering and final format repair.** The whole-document Markdown and per-page structured JSON are generated from the final structure, followed by deterministic repairs of formula delimiters, protection of ordinary currency symbols, splitting of option line breaks and removal of redundant image noise. The structured output keeps block-level coordinates, grouping information and image paths, for compatibility with downstream DOCX export and service APIs.

All benchmarks in Section 4 are evaluated page by page, so their scores do not depend on the cross-page stages of this module. Examples of each cross-page stage are given in Appendix F.

**Results.** We evaluate the module on MPDocBench \[40\], a multi-page parsing benchmark whose documents average 7.46 pages and which scores text and table recognition together with truncated-text and table merging, figure extraction, reading order and heading hierarchy. All schemes in Table 9 start from the same page-level output of PaddleOCR-VL-1.8. Simply concatenating pages scores 79.02; the PaddleOCR-VL-1.6 post-processing raises this to 82.23, and the new module to 87.80, a gain of 8.78 points over concatenation and 5.57 points over the previous version. It also scores 2.58 points above MinerU-Popo \[41\], a 4B post-processing model, while running about 24× faster (51.28 versus 1,230.20 ms per page), because it relies only on lightweight tree models and deterministic rules. The added cost is negligible next to page-level parsing itself.

Table 9 | **Multi-page post-processing on MPDocBench.** All schemes take the same page-level output of PaddleOCR-VL-1.8 as input. Time is the post-processing cost per page, excluding page-level parsing.

Score↑ ms/page↓ Post-processing

None (page concatenation) 79.02 0.136 PaddleOCR-VL-1.6 post-processing 82.23 0.515 MinerU-Popo \[41\] 85.22 1,230.20

**New post-processing (ours)** **87.80** 51.28

## 6. Conclusion

We presented PaddleOCR-VL-1.8, a compact two-stage document parser built to remove the failure sources its predecessor left behind. PP-DocLayoutV4 replaces mask-derived polygons with quadrilaterals, adds a separately trained deformation head for page-level rectification, and orders elements by combining local successor relations with global precedence relations. A rebuilt data pipeline, with decontaminated mining, task-specific consensus labeling and label repair, targeted synthesis and block-level diagnostics, carries recognition into the long tail of rare characters, ethnic-minority scripts and complex tables. Around the two models, an asynchronous serving pipeline and a lightweight document-level post-processing module make the system fast and let it reconstruct structure across the pages of long documents. PaddleOCR- VL-1.8 obtains the highest Overall scores among the compared systems on OmniDocBench v1.6, Real5-OmniDocBench, MDPBench and Wild-OmniDocBench, ranks first on all of our in-house capability tests, and is the fastest system we timed. For document parsing, a 0.9B recognizer paired with a strong layout model remains competitive with general-purpose models many times its size.

## Acknowledgments

We would like to thank Professor Zhineng Chen and his research team from the Institute of Trustworthy Embodied AI, Fudan University, for their contributions to the development of PP-DocLayoutV4 and its core reading-order module, D2RO.

## References

\[1\] Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, and Douwe Kiela. Retrieval-augmented generation for knowledge-intensive NLP tasks. In *NeurIPS*, 2020.

\[2\] Cheng Cui, Ting Sun, Suyin Liang, Tingquan Gao, Zelun Zhang, Jiaxuan Liu, Xueqing Wang, Changda Zhou, Hongen Liu, Manhui Lin, Yue Zhang, Yubo Zhang, Handong Zheng, Jing Zhang, Jun Zhang, Yi Liu, Dianhai Yu, and Yanjun Ma. PaddleOCR-VL: Boosting multilingual document parsing via a 0.9B ultra-compact vision-language model. *arXiv* *preprint arXiv:2510.14528*, 2025.

\[3\] Cheng Cui, Ting Sun, Suyin Liang, Tingquan Gao, Zelun Zhang, Jiaxuan Liu, Xueqing Wang, Changda Zhou, Hongen Liu, Manhui Lin, Yue Zhang, Yubo Zhang, Yi Liu, Dianhai Yu, and Yanjun Ma. PaddleOCR-VL-1.5: Towards a multi-task 0.9B VLM for robust in-the-wild document parsing. *arXiv preprint arXiv:2601.21957*, 2026.

\[4\] Cheng Cui, Tingquan Gao, Xueqing Wang, Changda Zhou, Hongen Liu, Ting Sun, et al. RT-DocLayout: Real-time end-to-end document layout analysis with reading order in the wild. *arXiv preprint arXiv:2606.23344*, 2026.

\[5\] Changda Zhou, Ziyue Gao, Xueqing Wang, Tingquan Gao, Cheng Cui, Jun Tang, and Yi Liu. Real5-OmniDocBench: A full-scale physical reconstruction benchmark for robust document parsing in the wild. *arXiv preprint arXiv:2603.04205*, 2026.

\[6\] Zelun Zhang, Hongen Liu, Suyin Liang, Yubo Zhang, Yiqing Xiang, Jiaxuan Liu, Ting Sun, Manhui Lin, Yue Zhang, Changda Zhou, Tingquan Gao, Cheng Cui, Yi Liu, Dianhai Yu, and Yanjun Ma. PaddleOCR-VL-1.6: Expanding the frontier of document parsing with under-optimized region refinement and progressive post-training. *arXiv preprint* *arXiv:2606.03264*, 2026.

\[7\] Bin Wang, Tianyao He, Linke Ouyang, Fan Wu, Zhiyuan Zhao, Tao Chu, Yuan Qu, Zhenjiang Jin, Weijun Zeng, Ziyang Miao, Bo Xu, et al. MinerU2.5-Pro: Pushing the limits of data-centric document parsing at scale. *arXiv preprint arXiv:2604.04771*, 2026.

\[8\] Xin Chen, Anan Du, Feng Feng, Pei Fu, Jian Luan, Longwei Xu, Shaojie Zhang, Hang Li, Heng Qu, and Cheng Tan. Xiaomi-OCR-0 technical report. *arXiv preprint arXiv:2609.36136*, 2026.

\[9\] Zuming Huang, Jun Huang, Kexuan Ren, Baode Wang, Weizhen Li, Jianming Feng, et al. Infinity-Parser2 technical report. *arXiv preprint arXiv:2607.07836*, 2026.

\[10\] Gengluo Li, Xingyu Wan, Shangpin Peng, Weinong Wang, Hao Feng, Yongkun Du, et al. *arXiv preprint* HunyuanOCR-1.5: Making lightweight OCR VLMs faster and better. *arXiv:2607.04884*, 2026.

\[11\] Yu Xia, Yinglun Li, Yuhui Chen, Jinlong Huang, Yuyang Wanyan, Shengze Shi, et al. OvisOCR3 technical report. *arXiv preprint arXiv:2610.33066*, 2026.

\[12\] GuangJian Team, Kaili Huang, Yongshuo Zhang, Bingtao Fu, Changjiang Jiang, Chenfan Qu, et al. PolyOCR-Venus: Unified OCR foundation models for text-centric visual intelligence. *arXiv preprint arXiv:2609.37712*, 2026.

\[13\] Peng Cai, Zhaofan Zou, Shifa Liu, Yikun Wang, Jiawei Tang, Kaicheng Yang, Meng Tong, MingKun Jiang, Zhongjiang He, and Hao Sun. TeleOCR: Navigating document parsing across digital and camera-captured documents. *arXiv preprint arXiv:2608.12898*, 2026.

\[14\] Yuliang Liu, Zhang Li, Ziyang Zhang, Shuo Zhang, Qiang Liu, Jiajun Song, et al. Monkey- OCRv2: A visual-text foundation model for document AI. *arXiv preprint arXiv:2607.11562*, 2026.

\[15\] Shu Wei, Jingjing Wu, Qunyi Xie, Lingshu Zhang, Xiangcheng Du, Yannian Fu, et al. Unlimited OCR Works 2. *arXiv preprint arXiv:2610.39308*, 2026.

\[16\] Linke Ouyang, Yuan Qu, Hongbin Zhou, Jiawei Zhu, Rui Zhang, Qunshu Lin, Bin Wang, Zhiyuan Zhao, Man Jiang, Xiaomeng Zhao, et al. OmniDocBench: Benchmarking diverse PDF document parsing with comprehensive annotations. In *CVPR*, 2025.

\[17\] OpenDataLab. OmniDocBench 1.6. `https://github.com/opendatalab/OmniDocBe` nch, 2026.

\[18\] Gengluo Li, Pengyuan Lyu, Chengquan Zhang, Huawen Shen, Liang Wu, Xingyu Wan, Gangyan Zeng, Han Hu, Can Ma, and Yu Zhou. Towards real-world document parsing via realistic scene synthesis and document-aware training. *arXiv preprint arXiv:2603.23885*, 2026.

\[19\] Zhang Li, Zhibo Lin, Qiang Liu, Ziyang Zhang, Shuo Zhang, Zidun Guo, Jiajun Song, Jiarui Zhang, Xiang Bai, and Yuliang Liu. MDPBench: A benchmark for multilingual document parsing in real-world scenarios. *arXiv preprint arXiv:2603.28130*, 2026.

\[20\] Zhiheng Li, Zongyang Ma, Jiaxian Chen, Jianing Zhang, Zhaolong Su, Yutong Zhang, Zhiyin Yu, Ruiqi Liu, Xiaolei Lv, Bo Li, et al. How far is document parsing from solved? PureDocBench: A source-traceable benchmark across clean, degraded, and real-world settings. *arXiv preprint arXiv:2605.07492*, 2026.

\[21\] Mostafa Dehghani, Basil Mustafa, Josip Djolonga, Jonathan Heek, Matthias Minderer, Mathilde Caron, et al. Patch n’ pack: NaViT, a vision transformer for any aspect ratio and resolution. In *NeurIPS*, 2023.

\[22\] Baidu ERNIE Team. ERNIE 4.5 technical report. `https://ernie.baidu.com/blog/p` `ublication/ERNIE_Technical_Report.pdf`, 2025.

\[23\] Maksym Lysak, Ahmed Nassar, Nikolaos Livathinos, Christoph Auer, and Peter Staar. Optimized table tokenization for table structure recognition. In *ICDAR*, 2023.

\[24\] Yian Zhao, Wenyu Lv, Shangliang Xu, Jinman Wei, Guanzhong Wang, Qingqing Dang, Yi Liu, and Jie Chen. DETRs beat YOLOs on real-time object detection. In *CVPR*, 2024.

\[25\] Jeffri M. Llerena, Luis Felipe Zeni, Lucas N. Kristen, and Claudio Jung. Gaussian bounding boxes and probabilistic intersection-over-union for object detection. *IEEE Transactions on* *Image Processing*, 33:671–681, 2024.

\[26\] A. B. Kahn. Topological sorting of large networks. *Communications of the ACM*, 5(11): 558–562, 1962.

\[27\] Haoyang Zhang, Ying Wang, Feras Dayoub, and Niko Sünderhauf. VarifocalNet: An IoU-aware dense object detector. In *CVPR*, 2021.

\[28\] Hao Zhang, Feng Li, Shilong Liu, Lei Zhang, Hang Su, Jun Zhu, Lionel M. Ni, and Heung- Yeung Shum. DINO: DETR with improved denoising anchor boxes for end-to-end object detection. In *ICLR*, 2023.

\[29\] Ting Sun, Cheng Cui, Yuning Du, and Yi Liu. PP-DocLayout: A unified document layout detection model to accelerate large-scale data construction. *arXiv preprint arXiv:2503.17213*, 2025.

\[30\] Cheng Cui, Ting Sun, Manhui Lin, Tingquan Gao, Yubo Zhang, Jiaxuan Liu, Xueqing Wang, Zelun Zhang, Changda Zhou, Hongen Liu, et al. PaddleOCR 3.0 technical report. *arXiv* *preprint arXiv:2507.05595*, 2025.

\[31\] OpenBMB. MiniCPM-OCR 1.0. `https://huggingface.co/openbmb/MiniCPM-OCR-1` .0, 2026.

\[32\] Xu Zhong, Elaheh ShafieiBavani, and Antonio Jimeno Yepes. Image-based table recognition: Data, model, and evaluation. In *ECCV*, 2020.

\[33\] SoMark. OXR-1.0. `https://huggingface.co/SoMarkAI/OXR-1.0`, 2026.

\[34\] Haoran Wei, Yaofeng Sun, and Yukun Li. DeepSeek-OCR: Contexts optical compression. *arXiv preprint arXiv:2510.18234*, 2025.

\[35\] Haoran Wei, Yaofeng Sun, and Yukun Li. DeepSeek-OCR 2: Visual causal flow. *arXiv* *preprint arXiv:2601.20552*, 2026.

\[36\] Shuaiqi Duan, Yadong Xue, Weihan Wang, Zhe Su, Huan Liu, Sheng Yang, Guobing Gan, Guo Wang, Zihan Wang, Shengdong Yan, et al. GLM-OCR technical report. *arXiv preprint* *arXiv:2603.10910*, 2026.

\[37\] Hunyuan Vision Team, Pengyuan Lyu, Xingyu Wan, Gengluo Li, et al. HunyuanOCR technical report. *arXiv preprint arXiv:2511.19575*, 2025.

\[38\] Bin Wang, Fan Wu, Linke Ouyang, Zhuangcheng Gu, Rui Zhang, Renqiu Xia, Botian Shi, Bo Zhang, and Conghui He. Image over text: Transforming formula recognition evaluation with character detection matching. In *CVPR*, 2025.

\[39\] Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. Efficient memory management for large language model serving with PagedAttention. In *SOSP*, 2023.

\[40\] Bangbang Zhou, Hangdi Xing, Yifan Chen, Jianjun Xu, Qi Zheng, Feiyu Gao, Zhibo Yang, Shuai Bai, et al. MPDocBench-Parse: Benchmarking practical multi-page document parsing. *arXiv preprint arXiv:2605.22100*, 2026.

\[41\] Bangrui Xu, Ziyang Miao, Xuanhe Zhou, Yiming Lin, Zirui Tang, Xiaomeng Zhao, Fan Wu, Cheng Tan, et al. MinerU-Popo: Universal post-processing model for structured document parsing. *arXiv preprint arXiv:2605.24973*, 2026.

## Appendix A. Model Identifiers

Table 10 | **Evaluated models and their official identifiers** (model ID, repository or release name).

Name in this report Official identifier

claude-opus-5

Claude Opus 5 claude-opus-5-5

Claude Opus 5.5 deepseek-ai/DeepSeek-OCR

DeepSeek-OCR deepseek-ai/DeepSeek-OCR-2

DeepSeek-OCR 2 deepseek-ai/DeepSeek-V4.1-Flash

DeepSeek-V4.1-Flash doubao-seed-2-1-pro-260628

Doubao-Seed-2.1-Pro doubao-seed-2-1-turbo-260628

Doubao-Seed-2.1-Turbo gemini-4-argon

Gemini 4 Argon zai-org/GLM-5.3-Flash

GLM-5.3-Flash zai-org/GLM-OCR

GLM-OCR gpt-6-astra

GPT-6 Astra gpt-6-luna

GPT-6 Luna gpt-6-sol

GPT-6 Sol gpt-6.1-sol

GPT-6.1 Sol grok-4.6

Grok 4.6 `tencent/HunyuanOCR`

HunyuanOCR `tencent/HunyuanOCR`

HunyuanOCR-1.5 kimi-k3

Kimi K3 MinerU-Popo

MinerU-Popo `opendatalab/MinerU2.5-Pro-2605-1.2B`

MinerU2.5-Pro-2605 `openbmb/MiniCPM-OCR-1.0`

MiniCPM-OCR 1.0 MiniMax-M3

MiniMax M3 MiniMax-M3.1-Flash

MiniMax M3.1 Flash ATH-MaaS/OvisOCR3

OvisOCR3 `SoMarkAI/OXR-1.0`

OXR-1.0 `PaddlePaddle/PaddleOCR-VL-1.5`

PaddleOCR-VL-1.5 `PaddlePaddle/PaddleOCR-VL-1.6`

PaddleOCR-VL-1.6 `PaddlePaddle/PaddleOCR-VL-1.8`

PaddleOCR-VL-1.8 `Qwen/Qwen3.8-27B`

Qwen3.8-27B qwen3.8-flash

Qwen3.8-Flash qwen3.8-max

Qwen3.8-Max qwen3.8-max-0902

Qwen3.8-Max-0902 XingChen-AGI/TeleOCR

TeleOCR xiaomi-research/Xiaomi-OCR-0

Xiaomi-OCR-0

## Appendix B. Real5-OmniDocBench: Per-Subset Results

Tables 11 to 15 report all metrics for each Real5 subset. PaddleOCR-VL-1.5/1.6 rows are from

the official leaderboard, which does not report Table TEDS-S or Table Edit (“–”).

Table 11 | **Real5-OmniDocBench, skew subset.**

Formula Table

Overall↑ Text Edit↓ CDM↑ TEDS↑ TEDS-S↑ Edit↓ Read. Order Edit↓

Model

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 62.02 0.2986 68.14 47.79 56.63 0.4479 0.2212

DeepSeek-OCR 63.32 0.3240 74.06 48.30 57.78 0.4449 0.2327

TeleOCR 73.49 0.3499 79.10 76.37 84.68 0.1776 0.1243

OXR-1.0 76.71 0.1741 84.24 63.29 72.74 0.3023 0.1427

MinerU2.5-Pro-2605 80.79 0.2084 83.10 80.13 87.43 0.1585 0.1114

HunyuanOCR 86.89 0.0794 88.35 80.27 84.23 0.1763 0.0822

HunyuanOCR-1.5 87.29 0.0588 88.01 79.73 83.71 0.1685 0.0675

GLM-OCR 89.55 0.1167 91.77 88.55 91.84 0.0923 0.0993

Xiaomi-OCR-0 91.69 0.0649 89.69 91.87 94.94 0.0699 0.0545 **92.39**

MiniCPM-OCR 1.0 93.28 0.0417 91.63 94.74 0.0684 0.0566 **0.0289** **0.0310** 90.73 92.17 95.61 0.0632

OvisOCR3 93.34

*General-purpose multimodal models*

MiniMax M3 85.71 0.1299 86.74 83.39 90.79 0.1352 0.0963

DeepSeek-V4.1-Flash 85.83 0.1358 87.30 83.76 90.97 0.1293 0.1234

MiniMax M3.1 Flash 86.81 0.1059 86.35 84.67 91.44 0.1279 0.0867

GPT-6.1 Sol 89.43 0.0871 86.63 90.36 95.06 0.0894 0.0671

Grok 4.6 89.56 0.0551 88.25 85.94 91.23 0.1147 0.0656

GLM-5.3-Flash 89.66 0.0682 89.01 86.78 91.86 0.1270 0.0733

GPT-6 Astra 89.75 0.0772 86.46 90.50 95.06 0.0877 0.0632

Gemini 4 Argon 89.90 0.0670 86.88 89.54 94.03 0.0978 0.0773

Kimi K3 90.51 0.0445 89.02 86.97 91.32 0.1151 0.0628

Claude Opus 5 90.88 0.0653 90.78 88.38 93.06 0.1052 0.0576

Qwen3.8-Max-0902 91.68 0.0531 90.27 90.09 93.98 0.0821 0.0554

Claude Opus 5.5 92.08 0.0461 90.23 90.63 94.85 0.0842 0.0504

*PaddleOCR-VL series*

PaddleOCR-VL-1.5 91.66 0.047 91.00 88.69 – – 0.061

PaddleOCR-VL-1.6 92.66 0.045 91.44 91.04 – – 0.058

**PaddleOCR-VL-1.8** **94.78** **95.63** **97.78** **0.0347** **0.0310** 0.0338 92.09

Table 12 | **Real5-OmniDocBench, warping subset.**

Formula Table

Overall↑ Text Edit↓ CDM↑ TEDS↑ TEDS-S↑ Edit↓ Read. Order Edit↓

Model

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 65.97 0.2956 68.87 58.61 65.87 0.3647 0.2118

DeepSeek-OCR 67.85 0.3187 73.91 61.50 68.76 0.3419 0.2284

TeleOCR 83.07 0.1727 84.94 81.55 85.50 0.1587 0.0844

OXR-1.0 85.45 0.0942 87.46 78.31 83.43 0.1881 0.0936

HunyuanOCR 87.15 0.0818 87.45 82.18 86.14 0.1672 0.0789

HunyuanOCR-1.5 87.79 0.0640 89.59 80.19 84.00 0.1653 0.0689

MinerU2.5-Pro-2605 88.46 0.0987 87.37 87.87 92.40 0.0992 0.0755

GLM-OCR 91.62 0.0780 91.22 91.43 94.53 0.0707 0.0880

Xiaomi-OCR-0 92.81 0.0495 89.96 93.44 96.31 0.0575 0.0572 **0.0359**

OvisOCR3 92.85 89.86 92.27 95.39 0.0621 0.0388

MiniCPM-OCR 1.0 93.42 0.0440 92.16 92.48 95.66 0.0608 0.0597

*General-purpose multimodal models*

DeepSeek-V4.1-Flash 85.62 0.1435 86.36 84.84 91.00 0.1239 0.1221

MiniMax M3 85.65 0.1369 86.49 84.16 90.65 0.1272 0.1029

MiniMax M3.1 Flash 86.77 0.1233 86.72 85.91 92.01 0.1170 0.0978

GPT-6.1 Sol 88.86 0.1060 86.99 90.18 95.01 0.0895 0.0816

GPT-6 Astra 89.12 0.1020 87.21 90.34 95.00 0.0891 0.0820

Gemini 4 Argon 89.90 0.0757 86.94 90.33 94.87 0.0880 0.0797

GLM-5.3-Flash 89.98 0.0707 88.03 88.98 93.57 0.1155 0.0723

Grok 4.6 90.48 0.0620 89.82 87.82 92.36 0.0976 0.0675

Claude Opus 5 90.73 0.0724 90.21 89.23 93.66 0.0955 0.0632

Qwen3.8-Max-0902 91.07 0.0653 88.45 91.29 95.07 0.0753 0.0592

Claude Opus 5.5 91.37 0.0604 89.12 91.03 95.08 0.0806 0.0567

Kimi K3 91.39 0.0440 90.36 88.23 92.49 0.1047 0.0588

*PaddleOCR-VL series*

PaddleOCR-VL-1.5 91.25 0.053 90.94 88.10 – – 0.063

PaddleOCR-VL-1.6 92.48 0.048 91.63 90.66 – – 0.061

**PaddleOCR-VL-1.8** **94.58** **93.31** **94.89** **97.52** **0.0402** **0.0366** 0.0446

Table 13 | **Real5-OmniDocBench, scanning subset.**

Formula Table

Overall↑ Text Edit↓ CDM↑ TEDS↑ TEDS-S↑ Edit↓ Read. Order Edit↓

Model

*Specialized OCR and document-parsing models*

DeepSeek-OCR 85.84 0.0794 82.37 83.09 87.24 0.1455 0.0871

HunyuanOCR 89.71 0.0603 86.95 88.22 91.02 0.1094 0.0593

DeepSeek-OCR 2 89.74 0.0542 89.07 85.57 89.91 0.1183 0.0557

HunyuanOCR-1.5 90.11 0.0599 89.61 86.72 89.22 0.1149 0.0622

MinerU2.5-Pro-2605 92.32 0.0387 88.98 91.85 95.41 0.0697 0.0422

GLM-OCR 92.89 0.0514 91.12 92.68 95.71 0.0581 0.0585

TeleOCR 93.27 0.0421 89.13 94.88 96.84 0.0433 0.0365

OXR-1.0 93.35 0.0358 89.99 93.63 96.48 0.0536 0.0418

Xiaomi-OCR-0 93.78 0.0358 90.89 94.02 96.88 0.0503 0.0402 91.80 93.68 96.61 0.0517 0.0337

OvisOCR3 94.11 0.0316

MiniCPM-OCR 1.0 94.51 0.0319 92.93 93.78 96.54 0.0492 0.0422

*General-purpose multimodal models*

DeepSeek-V4.1-Flash 88.55 0.1105 88.13 88.56 93.39 0.0978 0.0977

MiniMax M3 89.48 0.0916 88.71 88.88 93.74 0.0974 0.0782

MiniMax M3.1 Flash 90.06 0.0749 88.29 89.36 93.80 0.0946 0.0667

GPT-6.1 Sol 90.49 0.0733 87.66 91.13 95.57 0.0808 0.0593

GPT-6 Astra 90.74 0.0667 87.26 91.62 95.93 0.0790 0.0555

Gemini 4 Argon 90.92 0.0515 87.70 90.22 94.65 0.0941 0.0600

GLM-5.3-Flash 90.93 0.0634 89.37 89.77 94.24 0.1082 0.0634

Grok 4.6 91.12 0.0455 89.15 88.76 92.58 0.0952 0.0580

Kimi K3 91.68 0.0426 89.49 89.80 93.63 0.0915 0.0538

Claude Opus 5 91.94 0.0563 90.82 90.62 94.61 0.0846 0.0536

Qwen3.8-Max-0902 92.50 0.0445 90.06 91.89 95.49 0.0670 0.0449

Claude Opus 5.5 92.69 0.0413 89.97 92.22 96.16 0.0722 0.0457

*PaddleOCR-VL series*

PaddleOCR-VL-1.5 93.43 0.037 93.04 90.97 – – 0.045 **93.65**

PaddleOCR-VL-1.6 94.74 0.035 94.12 – – 0.042

**PaddleOCR-VL-1.8** **95.08** **0.0300** **95.99** **98.00** **0.0318** **0.0264** 92.27

Table 14 | **Real5-OmniDocBench, illumination subset.**

Formula Table

Overall↑ Text Edit↓ CDM↑ TEDS↑ TEDS-S↑ Edit↓ Read. Order Edit↓

Model

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 76.00 0.1726 77.08 68.18 74.56 0.2631 0.1330

DeepSeek-OCR 77.79 0.1940 81.00 71.76 78.14 0.2358 0.1583

HunyuanOCR 88.30 0.0689 88.71 83.07 86.47 0.1512 0.0670

HunyuanOCR-1.5 89.32 0.0570 89.22 84.43 87.60 0.1288 0.0588

OXR-1.0 90.45 0.0538 88.22 88.51 92.00 0.0979 0.0608

TeleOCR 91.17 0.0583 88.72 90.63 93.72 0.0811 0.0470

MinerU2.5-Pro-2605 91.56 0.0474 88.82 90.60 93.96 0.0807 0.0493 96.09 0.0594 0.0479

Xiaomi-OCR-0 92.79 0.0418 89.48 93.06

GLM-OCR 92.85 0.0518 91.30 92.44 95.30 0.0626 0.0619

MiniCPM-OCR 1.0 93.72 0.0385 92.26 92.76 95.87 0.0586 0.0497 **0.0301** 92.34 92.75 95.93 0.0586 0.0342

OvisOCR3 94.03

*General-purpose multimodal models*

MiniMax M3 87.20 0.1134 86.10 86.85 92.39 0.1109 0.0904

DeepSeek-V4.1-Flash 87.58 0.1187 88.00 86.62 91.63 0.1135 0.1071

MiniMax M3.1 Flash 88.40 0.0960 86.44 88.36 93.53 0.1025 0.0841

GPT-6.1 Sol 88.89 0.0974 86.19 90.22 94.86 0.0886 0.0717

GPT-6 Astra 89.36 0.0915 86.82 90.39 94.90 0.0906 0.0729

Grok 4.6 90.24 0.0581 88.99 87.54 91.42 0.1062 0.0669

GLM-5.3-Flash 90.91 0.0647 90.02 89.17 93.34 0.1086 0.0670

Claude Opus 5 91.06 0.0648 89.58 90.08 94.12 0.0902 0.0569

Gemini 4 Argon 91.18 0.0476 87.52 90.78 95.26 0.0852 0.0562

Kimi K3 91.55 0.0475 90.12 89.26 93.21 0.0951 0.0567

Claude Opus 5.5 91.72 0.0584 89.49 91.52 95.58 0.0776 0.0558

Qwen3.8-Max-0902 91.91 0.0541 89.90 91.25 94.89 0.0777 0.0543

*PaddleOCR-VL series*

PaddleOCR-VL-1.5 92.16 0.046 91.80 89.33 – – 0.051 **92.61**

PaddleOCR-VL-1.6 93.28 0.042 91.48 – – 0.051

**PaddleOCR-VL-1.8** **94.38** **94.55** **97.35** **0.0420** **0.0340** 0.0359 92.17

Table 15 | **Real5-OmniDocBench, screen-photography subset.**

Formula Table

Overall↑ Text Edit↓ CDM↑ TEDS↑ TEDS-S↑ Edit↓ Read. Order Edit↓

Model

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 71.67 0.1990 74.18 60.74 68.21 0.3380 0.1602

DeepSeek-OCR 74.68 0.2209 75.92 70.21 77.15 0.2488 0.1754

OXR-1.0 87.01 0.0741 88.28 80.15 82.92 0.1860 0.0691

HunyuanOCR 87.52 0.0750 87.12 82.95 86.12 0.1575 0.0696

HunyuanOCR-1.5 88.46 0.0562 88.86 82.14 85.11 0.1531 0.0591

TeleOCR 89.46 0.0759 86.87 89.11 91.85 0.0988 0.0580

MinerU2.5-Pro-2605 91.62 0.0470 88.02 91.55 94.76 0.0730 0.0439

GLM-OCR 92.48 0.0592 90.18 93.18 96.05 0.0572 0.0695

Xiaomi-OCR-0 92.82 0.0484 89.65 93.64 96.72 0.0538 0.0534 **0.0369**

OvisOCR3 93.66 91.69 92.98 96.15 0.0563 0.0371

MiniCPM-OCR 1.0 93.74 0.0430 92.24 93.27 96.20 0.0534 0.0547

*General-purpose multimodal models*

DeepSeek-V4.1-Flash 85.55 0.1302 84.69 84.99 90.24 0.1205 0.1172

MiniMax M3 87.71 0.1139 87.62 86.92 92.20 0.1079 0.0964

Gemini 4 Argon 87.94 0.0924 83.50 89.55 93.86 0.0968 0.0945

GPT-6.1 Sol 88.42 0.1124 86.49 90.00 94.87 0.0883 0.0905

MiniMax M3.1 Flash 88.46 0.1040 87.34 88.46 93.72 0.0969 0.0906

GPT-6 Astra 88.84 0.1069 87.00 90.20 94.83 0.0893 0.0838

GLM-5.3-Flash 89.98 0.0888 89.38 89.42 93.58 0.1127 0.0772

Grok 4.6 90.05 0.0706 89.22 87.99 92.12 0.0951 0.0714

Claude Opus 5 90.36 0.0884 90.38 89.55 93.45 0.0967 0.0710

Claude Opus 5.5 90.77 0.0846 89.53 91.22 95.30 0.0795 0.0680

Kimi K3 91.02 0.0506 89.76 88.37 92.35 0.0995 0.0576

Qwen3.8-Max-0902 91.32 0.0707 89.39 91.64 95.44 0.0722 0.0627

*PaddleOCR-VL series*

PaddleOCR-VL-1.5 91.76 0.050 90.88 89.38 – – 0.059

PaddleOCR-VL-1.6 92.78 0.045 90.64 92.19 – – 0.054

**PaddleOCR-VL-1.8** **94.53** **92.70** **94.95** **97.40** **0.0411** **0.0345** 0.0407

## Appendix C. MDPBench: Per-Language Results

Table 16 | **MDPBench per-language Overall: non-Latin scripts.**

Model ZH ZH-CHT JP KO AR HI TH RU

*Specialized OCR and document-parsing models*

MiniCPM-OCR 1.0 87.52 77.87 72.51 71.39 67.55 73.56 71.39 62.86 **94.04** 81.52 79.42 93.15 89.34 86.37 89.37

OvisOCR3 92.64

Xiaomi-OCR-0 86.16 79.25 69.14 50.27 59.28 71.88 48.45 63.47

OXR-1.0 78.70 68.83 55.61 48.00 5.62 53.86 9.24 52.23

TeleOCR 80.00 65.74 61.29 60.72 1.23 5.78 11.35 42.10

DeepSeek-OCR 58.85 58.17 48.44 58.07 59.23 52.14 46.73 41.71

GLM-OCR 81.70 77.98 67.76 64.10 19.79 41.27 26.84 67.48

HunyuanOCR-1.5 67.00 69.88 55.66 76.77 57.54 66.66 71.88 64.40

HunyuanOCR 68.81 64.00 55.84 75.88 68.47 73.53 61.42 61.44

DeepSeek-OCR 2 61.04 53.55 46.69 31.14 60.80 57.76 45.72 38.90

MinerU2.5-Pro-2605 84.92 74.68 63.60 65.91 58.54 74.41 62.92 64.53

*General-purpose multimodal models*

Claude Opus 5 83.56 80.02 75.88 86.11 78.68 87.39 72.85 87.65

Claude Opus 5.5 86.95 84.89 81.41 89.89 84.73 92.64 84.99 89.05

GPT-6 Astra 83.08 82.65 81.09 86.47 92.48 91.34 82.75 85.51

GPT-6.1 Sol 81.50 81.30 79.82 86.07 90.32 89.66 79.29 84.13

Kimi K3 79.84 80.08 70.85 80.44 76.81 74.84 72.10 70.95

MiniMax M3 66.54 68.56 64.36 47.70 47.40 64.05 60.11 60.90

DeepSeek-V4.1-Flash 66.90 71.56 59.56 63.60 62.01 64.10 61.24 60.90

GLM-5.3-Flash 33.56 39.70 30.78 23.22 4.34 5.75 1.86 27.29

Qwen3.8-Max-0902 86.29 83.66 74.23 82.25 82.59 87.53 79.76 80.82

Grok 4.6 77.81 82.93 75.38 78.73 81.07 77.13 78.58 76.54

MiniMax M3.1 Flash 73.16 70.82 65.93 67.31 54.32 72.93 62.36 72.46 **90.84** 82.01 88.17 92.41 93.20 84.43

Gemini 4 Argon 89.27 85.21

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 87.59 79.14 73.21 89.19 76.26 70.82 69.94 77.06

**PaddleOCR-VL-1.8** **95.03** **86.44** **86.33** **94.20** **94.32** **88.72** 93.95 90.06

Table 17 | **MDPBench per-language Overall: Latin scripts.**

Model EN VI ID DE FR ES IT PT NL

*Specialized OCR and document-parsing models*

MiniCPM-OCR 1.0 87.68 76.25 84.62 87.55 79.45 76.86 86.98 79.06 83.90 **85.81** **94.43**

OvisOCR3 92.12 90.54 88.63 90.17 78.82 91.72 91.09

Xiaomi-OCR-0 86.31 69.60 83.72 83.78 75.13 76.79 83.52 79.76 84.14

OXR-1.0 83.07 56.12 77.68 73.42 62.21 64.90 81.09 76.53 70.33

TeleOCR 82.86 57.57 78.33 79.56 70.68 67.03 81.26 75.33 67.62

DeepSeek-OCR 56.22 62.45 58.96 54.69 44.30 45.24 68.26 58.26 55.14

GLM-OCR 84.47 71.20 80.45 82.30 76.68 78.45 84.24 78.03 82.28

HunyuanOCR-1.5 70.91 80.25 72.47 71.72 67.01 65.39 81.52 81.31 70.67

HunyuanOCR 72.05 82.09 70.02 75.54 66.67 63.76 83.31 85.43 63.96

DeepSeek-OCR 2 69.31 56.62 62.03 54.53 45.61 46.56 70.31 59.66 55.00

MinerU2.5-Pro-2605 85.36 72.69 81.62 81.71 69.97 68.78 82.40 76.26 75.21

*General-purpose multimodal models*

Claude Opus 5 92.65 90.55 91.28 91.95 79.52 82.43 90.98 92.77 85.71 **94.20**

Claude Opus 5.5 92.73 91.05 91.92 91.69 82.24 85.61 93.66 87.87

GPT-6 Astra 91.83 89.42 91.74 89.10 79.11 80.22 92.99 91.95 86.15 **92.27**

GPT-6.1 Sol 91.81 89.94 88.27 78.29 77.42 93.11 92.18 85.68

Kimi K3 81.93 81.10 80.01 84.11 75.15 82.86 88.12 85.99 80.94

MiniMax M3 80.60 81.43 70.81 74.22 64.02 74.11 82.46 85.95 75.45

DeepSeek-V4.1-Flash 73.52 84.15 72.42 69.86 61.93 66.78 74.50 82.14 69.03

GLM-5.3-Flash 50.85 53.26 51.17 32.01 43.97 50.86 58.89 60.99 51.05 **91.15**

Qwen3.8-Max-0902 93.15 88.81 89.69 75.78 85.08 93.00 92.57 85.91

Grok 4.6 79.58 88.87 84.49 88.40 73.26 83.74 90.14 90.71 82.02

MiniMax M3.1 Flash 87.43 86.47 73.89 78.33 67.94 75.91 87.33 88.78 78.48

Gemini 4 Argon 83.71 84.62 85.04 90.75 81.49 74.87 78.60 84.34 87.34

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 85.67 82.35 83.83 86.50 79.46 76.85 86.99 82.61 82.46

**PaddleOCR-VL-1.8** **95.18** **93.55** **86.03** **92.60** 88.15 90.93 85.67 93.29 92.92

## Appendix D. In-House Benchmarks: Detailed Results

Table 18 | **Hard table recognition** (1,258 images).

TEDS↑ TEDS-S↑

Model

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 73.56 78.86

DeepSeek-OCR 73.96 79.36

HunyuanOCR-1.5 81.53 87.05

HunyuanOCR 82.41 87.85

OvisOCR3 87.08 90.74

TeleOCR 87.61 92.54

OXR-1.0 87.95 92.48

GLM-OCR 88.18 92.76

MinerU2.5-Pro-2605 90.17 94.32

Xiaomi-OCR-0 90.68 94.44

MiniCPM-OCR 1.0 91.43 95.04

*General-purpose multimodal models*

MiniMax M3 83.42 88.21

MiniMax M3.1 Flash 86.04 90.96

DeepSeek-V4.1-Flash 87.43 92.11

Kimi K3 87.61 91.90

Grok 4.6 88.72 92.78

GLM-5.3-Flash 88.77 92.64

Claude Opus 5 88.92 93.28

GPT-6.1 Sol 90.32 94.13

Claude Opus 5.5 90.33 94.11

GPT-6 Astra 90.44 94.18

Gemini 4 Argon 90.68 94.52

Qwen3.8-Max-0902 90.99 94.96

*PaddleOCR-VL series* 94.74

PaddleOCR-VL-1.6 91.78

**PaddleOCR-VL-1.8** **93.06** **95.93**

Table 19 | **Rare Chinese characters** (16,502 rendered images). Edit: edits per image.

1−CER↑ Char Acc↑ Edit↓

Model

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 0.36 9.61 1022.88

DeepSeek-OCR 0.66 13.04 886.18

OXR-1.0 1.79 19.09 570.74

TeleOCR 2.91 15.61 156.13

MiniCPM-OCR 1.0 10.53 17.50 87.77

MinerU2.5-Pro-2605 13.15 20.33 85.49

OvisOCR3 18.84 22.90 75.68

HunyuanOCR-1.5 19.05 23.26 75.55

HunyuanOCR 19.31 25.71 93.81

Xiaomi-OCR-0 21.11 23.80 73.37 37.40 50.99

GLM-OCR 48.29

*General-purpose multimodal models*

MiniMax M3 5.76 14.51 152.28

DeepSeek-V4.1-Flash 12.16 18.50 83.55

GPT-6.1 Sol 13.32 18.67 80.71

GPT-6 Astra 14.47 19.90 79.50

Claude Opus 5.5 16.58 22.49 93.80

Gemini 4 Argon 17.90 22.35 77.08

Grok 4.6 18.52 21.97 80.50

Claude Opus 5 20.58 23.09 77.11

Kimi K3 42.02 37.89 66.48

*PaddleOCR-VL series* 54.93

PaddleOCR-VL-1.6 47.92 38.14

**PaddleOCR-VL-1.8** **98.91** **97.65** **1.01**

GLM-5.3-Flash, Qwen3.8-Max-0902 and MiniMax M3.1 Flash have no run on the rare-character set.

Table 20 | **Ancient Chinese books** (713 pages, full-page transcription).

Char Acc↑ Mean Edit↓ Read. Order NED↓ Rare-Char Acc↑

Model

*Specialized OCR and document-parsing models*

Xiaomi-OCR-0 20.52 0.7948 0.8836 82.02

DeepSeek-OCR 2 25.73 0.7427 0.6096 28.26

TeleOCR 26.77 0.7323 0.8621 58.19

DeepSeek-OCR 32.90 0.6710 0.4439 38.92

OXR-1.0 65.25 0.3475 0.5354 53.38

MinerU2.5-Pro-2605 80.30 0.1970 0.2891 55.88

MiniCPM-OCR 1.0 81.26 0.1874 0.2159 45.15

GLM-OCR 85.10 0.1490 0.1665 62.69

OvisOCR3 87.56 0.1244 0.1279 68.45 **87.41**

HunyuanOCR 91.08 0.0892 0.3157

HunyuanOCR-1.5 91.20 0.0880 0.3285 85.37

*General-purpose multimodal models*

MiniMax M3 70.46 0.2954 0.3701 41.39

MiniMax M3.1 Flash 76.43 0.2357 0.5159 50.12

Claude Opus 5 79.52 0.2048 0.2529 61.01

DeepSeek-V4.1-Flash 84.30 0.1570 0.2560 60.44

GPT-6.1 Sol 84.97 0.1503 0.5408 61.96

GLM-5.3-Flash 86.53 0.1347 0.3945 68.85

GPT-6 Astra 87.17 0.1283 0.5212 64.42

Kimi K3 87.41 0.1259 0.1649 69.28

Grok 4.6 88.68 0.1132 0.3102 65.23

Qwen3.8-Max-0902 89.37 0.1063 0.3037 71.25

Claude Opus 5.5 89.65 0.1035 0.4304 71.86

Gemini 4 Argon 90.86 0.0914 0.1675 68.35

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 91.35 0.0865 0.0696 75.57

**PaddleOCR-VL-1.8** **92.27** **0.0773** **0.0623** 77.88

Table 21 | **Text-line recognition, part 1** (49,629 lines): overall character accuracy, mean edit distance and

accuracy on handwritten, printed and Traditional Chinese categories. Printed English is the mean of its subsets.

Acc↑ Edit↓

Model Hand. ZH Hand. EN Print ZH Print EN Trad. ZH

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 32.61 0.6739 10.16 40.52 58.32 69.71 25.61

DeepSeek-OCR 41.97 0.5803 18.32 48.46 76.30 78.61 32.15

OvisOCR3 62.48 0.3752 49.71 36.38 88.91 38.94 62.17

TeleOCR 62.53 0.3747 36.42 50.00 89.06 87.44 59.68

Xiaomi-OCR-0 62.58 0.3742 39.33 62.99 83.83 77.18 72.68

MiniCPM-OCR 1.0 67.36 0.3264 46.43 71.91 90.18 90.64 70.40

OXR-1.0 72.43 0.2757 47.70 68.96 91.60 90.12 74.54

MinerU2.5-Pro-2605 73.84 0.2616 44.26 67.98 91.62 91.39 79.83

GLM-OCR 75.19 0.2481 33.09 63.55 89.11 89.77 61.81

HunyuanOCR-1.5 75.21 0.2479 54.63 58.22 91.51 86.12 64.64

HunyuanOCR 76.68 0.2332 55.11 60.18 92.30 87.19 67.88

*General-purpose multimodal models*

Grok 4.6 45.01 0.5499 24.25 59.83 46.52 48.99 29.78

MiniMax M3 51.55 0.4845 17.68 57.72 74.96 79.65 59.41

MiniMax M3.1 Flash 53.84 0.4616 22.34 60.25 76.52 83.38 59.59

GPT-6.1 Sol 62.16 0.3784 26.05 59.83 83.38 84.19 67.13

DeepSeek-V4.1-Flash 63.19 0.3681 37.80 65.31 86.17 85.78 62.71

Claude Opus 5 64.60 0.3540 28.22 68.12 78.18 85.20 61.54

GPT-6 Astra 65.07 0.3493 30.39 62.15 83.34 84.19 66.92

Kimi K3 72.49 0.2751 47.96 71.28 89.22 83.27 73.79

GLM-5.3-Flash 72.50 0.2750 34.57 69.45 87.95 90.36 65.03

Claude Opus 5.5 74.53 0.2547 39.02 74.23 87.75 91.40 74.54

Qwen3.8-Max-0902 78.21 0.2179 54.16 72.61 90.87 92.18 80.55

Gemini 4 Argon 79.30 0.2070 59.66 72.19 92.64 89.22 79.68

*PaddleOCR-VL series* 0.2000 53.79 69.17 90.29 89.60 77.96

PaddleOCR-VL-1.6 80.00

**PaddleOCR-VL-1.8** **86.43** **0.1357** **61.36** **74.30** **92.91** **92.41** **85.29**

Table 22 | **Text-line recognition, part 2**: overall character accuracy and mean edit distance (as in Table 21), and accuracy on the remaining categories. General scenes is the mean of its subsets.

Acc↑ Edit↓

Model Ancient Japanese Confusable Symbols General Pinyin Artistic

*Specialized OCR and document-parsing models*

DeepSeek-OCR 2 32.61 0.6739 0.28 18.08 31.19 27.38 37.65 15.85 29.97

DeepSeek-OCR 41.97 0.5803 0.37 24.06 40.78 34.32 49.39 24.78 35.58

OvisOCR3 62.48 0.3752 8.71 51.42 53.44 52.06 73.26 61.24 42.87

TeleOCR 62.53 0.3747 6.18 48.08 50.24 43.44 73.93 58.36 51.52

Xiaomi-OCR-0 62.58 0.3742 26.87 46.03 48.79 34.45 55.51 43.95 52.75

MiniCPM-OCR 1.0 67.36 0.3264 25.37 56.36 54.29 40.23 81.96 70.46 65.43

OXR-1.0 72.43 0.2757 21.44 50.42 53.40 39.20 83.43 66.71 63.41

MinerU2.5-Pro-2605 73.84 0.2616 25.28 67.41 55.42 35.09 83.15 77.23 63.75

GLM-OCR 75.19 0.2481 30.62 59.08 51.01 39.59 84.78 58.50 66.22

HunyuanOCR-1.5 75.21 0.2479 29.21 59.08 59.71 59.13 82.82 58.50 69.47 **71.27**

HunyuanOCR 76.68 0.2332 31.93 61.51 60.64 57.46 84.23 57.64

*General-purpose multimodal models*

Grok 4.6 45.01 0.5499 15.82 30.21 34.63 35.09 41.74 21.04 38.27

MiniMax M3 51.55 0.4845 3.09 45.48 51.82 59.13 61.36 46.11 49.83

MiniMax M3.1 Flash 53.84 0.4616 2.72 47.91 52.39 59.13 63.82 49.42 48.60

GPT-6.1 Sol 62.16 0.3784 11.61 63.14 55.34 59.51 72.24 58.07 54.21

DeepSeek-V4.1-Flash 63.19 0.3681 7.02 50.88 58.82 63.24 69.82 61.96 56.45

Claude Opus 5 64.60 0.3540 9.64 59.33 52.55 55.66 67.57 61.53 57.80

GPT-6 Astra 65.07 0.3493 14.98 68.03 56.27 59.38 74.76 64.27 58.36

Kimi K3 72.49 0.2751 24.34 60.54 56.84 52.96 76.78 60.81 62.29

GLM-5.3-Flash 72.50 0.2750 24.44 59.71 58.37 65.04 83.25 70.46 65.66

Claude Opus 5.5 74.53 0.2547 27.90 69.58 61.33 63.88 77.24 70.61 65.32 **65.98** **66.97** **88.21**

Qwen3.8-Max-0902 78.21 0.2179 45.60 70.29 83.29 71.04 **83.43**

Gemini 4 Argon 79.30 0.2070 18.54 70.92 62.38 54.24 82.29 69.92

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 80.00 0.2000 50.56 79.37 53.48 37.28 80.56 66.57 62.18

**PaddleOCR-VL-1.8** **86.43** **0.1357** **69.38** **90.42** 59.59 41.90 87.30 76.22 70.71

Table 23 | **Text detection** (9 scene types): overall precision, recall and Hmean, and Hmean averaged over scenes.

Hmean↑ Precision↑ Recall↑ Scene-avg Hmean↑

Model

*Specialized OCR and document-parsing models*

GLM-OCR 10.39 47.30 5.84 14.22

DeepSeek-OCR 2 11.46 48.30 6.50 15.36

MiniCPM-OCR 1.0 12.73 50.53 7.28 16.55

Xiaomi-OCR-0 13.05 51.49 7.47 16.85

OXR-1.0 15.53 57.89 8.97 21.05

OvisOCR3 15.87 20.26 13.04 21.97

TeleOCR 20.88 61.52 12.57 29.99

MinerU2.5-Pro-2605 21.04 54.41 13.04 30.65

HunyuanOCR 57.97 62.95 53.72 62.80

DeepSeek-OCR 65.27 68.80 62.09 65.05

HunyuanOCR-1.5 66.38 72.68 61.09 69.99

*General-purpose multimodal models*

Grok 4.6 10.50 11.13 9.93 9.40

GLM-5.3-Flash 10.92 13.23 9.29 13.70

DeepSeek-V4.1-Flash 13.48 15.10 12.17 15.91

MiniMax M3 15.67 16.39 15.01 18.66

Claude Opus 5 29.23 30.99 27.66 32.58

Kimi K3 48.94 51.78 46.39 42.77

Claude Opus 5.5 54.62 57.33 52.15 51.44

Qwen3.8-Max-0902 59.33 61.86 57.00 60.58

Gemini 4 Argon 67.92 71.82 64.42 67.96

GPT-6.1 Sol 86.70 89.61 83.96 85.39

GPT-6 Astra 87.58 90.55 84.81 86.52

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 89.24 94.19 84.79 87.72

**PaddleOCR-VL-1.8** **90.94** **95.25** **87.00** **89.45**

Models without native text-localization output score low by construction. MiniMax M3.1 Flash has no run on the text-detection set.

Table 24 | **Text detection: Hmean per scene type.**

Model Common Print ZH Print EN Hand. ZH Hand. EN Ancient Japanese Blur Table

*Specialized OCR and document-parsing models*

MiniCPM-OCR 1.0 25.1 14.9 12.4 20.8 25.4 10.8 24.6 14.9 0.0

OvisOCR3 40.5 17.9 14.0 30.8 27.9 12.8 35.1 16.0 2.8

Xiaomi-OCR-0 25.9 15.3 12.9 20.9 25.8 10.8 24.8 15.3 0.0

OXR-1.0 24.7 15.4 16.4 22.6 41.2 22.9 28.8 17.0 0.4

TeleOCR 46.5 16.7 18.6 32.5 43.3 44.6 49.1 18.4 0.2

DeepSeek-OCR 64.5 69.6 62.8 70.7 75.9 46.1 59.7 74.8 61.5

GLM-OCR 24.4 11.3 9.8 18.8 22.0 8.1 22.1 11.4 0.0

HunyuanOCR-1.5 59.9 63.2 62.1 80.1 83.3 67.9 72.2 77.7 63.5

HunyuanOCR 48.7 47.9 60.7 77.0 80.9 68.6 62.5 64.8 54.1

DeepSeek-OCR 2 24.5 11.8 11.7 23.0 29.8 2.4 21.4 12.8 0.9

MinerU2.5-Pro-2605 41.9 16.2 17.2 33.2 49.2 48.3 47.9 17.6 4.2

*General-purpose multimodal models*

Claude Opus 5 25.4 21.9 37.2 41.1 49.3 24.9 36.2 35.3 21.9

Claude Opus 5.5 35.6 56.4 63.5 68.8 50.4 31.3 48.7 56.8 51.6 **93.2** **90.6** **95.2**

GPT-6 Astra 76.0 85.0 85.0 87.1 79.2 87.4 **91.9** 93.4

GPT-6.1 Sol 74.2 83.1 85.0 82.3 92.8 76.2 89.8

Kimi K3 29.0 65.4 44.2 34.6 41.6 15.8 50.5 57.2 46.7

MiniMax M3 17.2 14.0 19.7 28.8 27.5 14.0 22.2 16.1 8.5

DeepSeek-V4.1-Flash 10.5 10.2 19.3 20.5 28.5 13.7 17.5 16.4 6.5

GLM-5.3-Flash 7.3 9.7 13.0 18.6 27.1 17.7 14.7 11.4 3.9

Qwen3.8-Max-0902 51.0 67.6 65.8 77.9 79.0 40.5 51.7 69.9 41.9

Grok 4.6 2.5 10.5 17.2 11.4 10.6 2.7 8.8 15.2 5.7

Gemini 4 Argon 76.9 69.7 41.5 58.1 77.8 62.3 76.8 58.0 90.5

*PaddleOCR-VL series*

PaddleOCR-VL-1.6 79.4 92.1 86.2 84.4 92.7 84.7 86.7 91.7 91.7

**PaddleOCR-VL-1.8** **80.3** **92.5** **88.7** **90.7** **87.7** 93.1 85.8 91.6 94.6

MiniMax M3.1 Flash has no run on the text-detection set.

## Appendix E. Visualizations of Layout Analysis

This section gives qualitative results of PP-DocLayoutV4. The first group shows input pho-

tographs next to the pages rectified with the orientation and deformation parameters it predicts

(Section 2.2.2); the remaining groups compare PP-DocLayoutV3 and PP-DocLayoutV4 on the

same pages, first for region detection and then for reading order, which is drawn as arrows

between regions in predicted sequence.

**E.1. Orientation and Perspective Rectification**

## Orientation correction on photographed pages

PP-DocLayoutV4 predicts the rotation needed to turn each page upright.

## A crumpled sheet

Input image

## A sideways newspaper page

Input image

Rectified image

Rectified image

Figure 4 | A crumpled sheet and a newspaper photographed on its side, before and after PP-

DocLayoutV4 predicts the rotation needed to bring each page upright; detected layout regions are overlaid on both images.

## Perspective correction on printed pages

PP-DocLayoutV4 predicts four parameters to rectify the input image.

## A page tilted across the frame

Input image

**A page photographed from above at an angle**

Input image

Rectified image

Rectified image

Figure 5 | Two handheld photographs, a page with English and Thai text lying diagonally in the frame

and a Dutch newspaper page shot obliquely from above, rectified with the four parameters predicted by PP-DocLayoutV4.

## Perspective correction across three layouts

PP-DocLayoutV4 predicts four parameters to rectify the input image.

## Tables on a raised sheet

Input image

## Two columns on a shelf

Input image

## A page with six text blocks

Input image

Rectified image

Rectified image

Rectified image

Figure 6 | Perspective correction on three page types: tables on a sheet lifted off the desk, a two-column page lying on a shelf, and a page with six dense text blocks.

**E.2. Layout Detection: PP-DocLayoutV3 vs. PP-DocLayoutV4**

## Headlines and columns in newspapers

## Multicolumn listings

PP-DocLayoutV3

## Vertical Chinese headlines

PP-DocLayoutV3

PP-DocLayoutV4

PP-DocLayoutV4

Figure 7 | Layout detection on a multi-column listings page and on a Chinese newspaper with vertical headlines, predicted by PP-DocLayoutV3 (left) and PP-DocLayoutV4 (right).

## Charts and displayed equations

## Consumer research report

PP-DocLayoutV3

## Equations in an Arabic-script paper

PP-DocLayoutV3

PP-DocLayoutV4

PP-DocLayoutV4

Figure 8 | Layout detection on a Chinese consumer-research slide with groups of small charts and on an Arabic-script paper with consecutive displayed equations, predicted by PP-DocLayoutV3 and PP- DocLayoutV4.

**E.3. Reading Order: PP-DocLayoutV3 vs. PP-DocLayoutV4**

## Reading order in newspapers

## Vertical Mongolian text

PP-DocLayoutV3

## A headline spanning four columns

PP-DocLayoutV3

PP-DocLayoutV4

PP-DocLayoutV4

Figure 9 | Reading order on a vertical Mongolian newspaper and on a Chinese newspaper page whose headline spans four columns, predicted by PP-DocLayoutV3 and PP-DocLayoutV4.

**Reading order on dense and photographed pages**

## Vertical newspaper columns

PP-DocLayoutV3

## A photographed magazine page

PP-DocLayoutV3

PP-DocLayoutV4

PP-DocLayoutV4

Figure 10 | Reading order on a dense vertical-text newspaper and on a photographed English magazine page, predicted by PP-DocLayoutV3 and PP-DocLayoutV4.

## Appendix F. Visualizations of Document-Level Reconstruction

This section shows the output of the cross-page post-processing module (Section 5.3) on multi-

page documents. Each example gives the original pages and the reconstructed result: tables

merged across page breaks, a heading tree recovered from headings on different pages, or a

paragraph rejoined across a page boundary. Long tables are abbreviated with ellipses, and

margin labels give the source page of each row or heading.

**F.1. Cross-Page Table Merging**

## Engineering document index

Original pages

p. 148

p. 149

p. 151

p. 150

p. 152

Figure 11 | The five source pages (pp. 148–152) of an engineering work-breakdown index, in which one table of WBS numbers, baseline components and baseline documents runs across every page.

## Engineering document index

p. 148

p. 149

p. 150

PaddleOCR-VL-1.8

## WBS No. Baseline Component

p. 151

p. 152

## Merge

## Baseline Document

**...** **...** **...**

p. 148

1.3.1.1.41 CVD F&R/FDC WHC-SD-SNF-FRD-020

Site-wide SNF Project Management Plan,

1.3.1.1.60 HNF-SD-SNF-PMP-018 Appendix A

p. 149

Performance Specification for Concrete

Storage Pads as part of 200 East Area

Interim Storage Area

1.3.1.1.60

HNF-2074

**...** **...** **...**

1.3.1.1.41 CVD CDR

p. 150

Sludge Removal (Sludge Retrieval

System, Sludge Loadout, Sludge

Retrieval and Packaging)

1.3.1.2.50

WHC-SD-SNF-CDR-003

Sludge Conceptual Design Package

from Mid Columbia

To Be Developed

**...** **...** **...**

105-K Basin Material Design Feed

1.3.1.1 Specification

p. 151

1.3.1.1.20 Process & Instrument Diagrams (P&IDs) for K Basins

HNF-SD-SNF-TI-009, 105-K Basin

Material Design Basis Feed Description

for Spent Nuclear Project Facilities

**...** **...** **...**

1.3.1.1.16 Spec for Debris Removal

p. 152

1.3.1.1.17 Spec for MCO automated welding system WHC-S-0469

WHC-S-0525, Spec for Pressure

Washer to Decontaminate KE Poles &

Fuel Storage Hangers WHC-S-0433,

Spec for K Basin Canister Crusher

**...** **...** **...**

1.3.1.2.50 Design Reports

SNF-5161, K Basins Sludge Retrieval

System 90 Percent Design Review

Report

Figure 12 | The merged result for the same index: the five fragments form a single 142-row table under one header, with margin labels giving the source page of each excerpted row.

## Tyre load ratings

Original pages

p. 205

PaddleOCR-VL-1.8

## Maximum Axle Load (Kg)

## Nominal Tyre Ply Rating

## Size

## Single Tyres

p. 206

## Merge

## Twin Tyres

**...** **...** **...** **...**

145-13C

p. 205

**...** **...** **...** **...**

590-14C

**...** **...** **...** **...**

825-15

**...** **...** **...** **...**

700-16

p. 206

750-16

**...** **...** **...** **...**

750-20

**...** **...** **...** **...**

1100-22

**...** **...** **...** **...**

11-24.5

Figure 13 | A tyre load-rating table printed as six side-by-side column blocks over pp. 205–206 is merged into one 197-row table with a two-level header for single and twin tyres.

## Consolidated balance sheet

Original pages

p. 45

p. 46

PaddleOCR-VL-1.8

p. 47

## Merge

**项⽬** **2023**年6月**30**日 **2023**年1月1日

**...** **...** **...**

货币资金 1, 979, 255, 176. 25 1, 239, 135, 552. 50 **...** **...** **...**

p. 45

流动资产合计 5, 192, 049, 241. 96 4, 264, 474, 836. 58

非流动资产:

**...** **...** **...**

债权投资

p. 46

**...** **...** **...**

应付分保账款

**...** **...** **...**

p. 47

一年内到期的非流动负债 186, 587, 741. 93 92, 557, 935. 48

其他流动负债 70, 000, 000. 00 50, 000, 000. 00

**...** **...** **...**

负债和所有者权益总计 8, 390, 114, 752. 73 7, 608, 554, 050. 90

Figure 14 | A Chinese consolidated balance sheet spanning pp. 45–47 is merged into a 102-row table; the

column header appears once, and section rows without values, such as the non-current assets label, are retained.

## Directors’ work histories

Original pages

p. 28

p. 30

PaddleOCR-VL-1.8

## 姓名

## 主要工作经历

**...** **...**

p. 29

## Merge

龚凡 独立董事。龚先生于1987年7月毕业于⻄安交通大学,并获颁工业管理...

p. 28

王雁 独立董事。王女士毕业于澳大利亚⻄澳 TAFE 和科廷大学英文和 I...

p. 29

**...** **...**

姜洪奇 ...姜先生于2003年加入本公司,2003年5月至2010年5月担任本公司财务总监;

2007年5月至2010年6月担任执行董事,并于2010年7月至2012年6月担任非执行董

事;自2010年5月起,担任科瑞集团有限公司的副总裁。2016年5月25日至2022年5

月26日为公司独立非执行董事。

p. 30

李炜 报告期内曾为独立董事。李先生累积约十五年公司管理工作经验。李先生于...

**...** **...**

Figure 15 | A table of directors’ work histories over pp. 28–30, where one director’s entry is broken by a page boundary; the merged 19-row table keeps the continued text in that director’s row.

**F.2. Heading Hierarchy Recovery**

## Distributing Candies

Original pages

p. 1

p. 2

Original headings PaddleOCR-VL-1.8

PDF page Printed heading Recognized hierarchy Level

1

... ...

1

... ...

1

... ...

2

... ...

2

... ...

2

## Distributing Candies

H1

Implementation Details H2

Examples H2

Constraints H2

Subtasks H2

Sample Grader H2

Figure 16 | In a two-page programming-contest problem statement, the problem title is assigned H1 and

the five section headings from both pages, from Implementation Details to Sample Grader, are assigned H2.

## Spatial database methods

Original pages

p. 49

p. 50

p. 51

p. 52

Original headings PaddleOCR-VL-1.8

PDF page Printed heading Recognized hierarchy Level

49

... ...

49

... ...

50

... ...

51

... ...

51

... ...

52

## 二、空间数据库的建立

H4

(二)空间数据库建立方法 H5

(1)图件资料的数字化

H6

(2) 坐标转换

H6

(3)评价单元图的制作

H6

(4)耕地属性数据的提取

H6

Figure 17 | Headings from a Chinese textbook chapter spanning pp. 49–52 are placed on three nested levels (H4–H6) that follow the printed numbering scheme across the page breaks.

## Notes to the consolidated financial statements

Original pages

...

p. 110

p. 137

p. 138

Original headings PaddleOCR-VL-1.8

PDF page Printed heading Recognized hierarchy Level

110

... ...

137

... ...

137

... ...

138

... ...

138

... ...

138

... ...

138

## 七、合并财务报表项目注释

H3

63、销售费用 H4

64、管理费用 H4

65、研发费用

H4

66、财务费用

H4

67、其他收益

H4

68、投资收益

H4

Figure 18 | In the notes to a Chinese annual report, the chapter heading on p. 110 (H3) and the numbered items 63–68 on pp. 137–138 (H4) end up in one tree although many pages separate them.

**F.3. Cross-Page Paragraph Continuation**

## An electrochemistry paragraph

Original pages

p. 84

p. 85

PaddleOCR-VL-1.8

...修饰上单分子的、多分子的、离子的或聚合物的化学物质薄膜,

借 Faraday(电荷消耗)反应而呈现出此**修饰薄膜的化学的、电化**

**学的**以及(或者)光学的性质,是目前最活跃的电化学和电分析化

学的前沿领域...

Figure 19 | A Chinese sentence on chemically modified electrodes breaks at the bottom of p. 84 and

resumes at the top of p. 85; the output rejoins it into one paragraph, with the joined span shown in bold.

## Commercial calculations

Original pages

p. 184

p. 185

PaddleOCR-VL-1.8

When the fraction of a day is half, or over, **it is counted as a**

**whole one**, hence we count 18 days from Aug. 1...

Figure 20 | In a nineteenth-century arithmetic text, a sentence interrupted at the foot of p. 184 continues below the running head on p. 185; the output omits the running head and joins the two halves.

## Appendix G. Comparison with Other OCR Systems

This section compares PaddleOCR-VL-1.8 with other OCR and general-purpose vision-language

systems on the same inputs, grouped by content type. Each example shows the original image,

the output of PaddleOCR-VL-1.8 and the outputs of other systems; red boxes and short notes

mark the errors. The examples were selected to illustrate recurring failure modes and are not a

random sample.

**G.1. Text Lines and Word Forms**

**A stock code on a blurred sign**

Original image

MinerU2.5-Pro-2605

Gemini 4 Argon

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

Figure 21 | A blurred, low-resolution crop of a stock code. Systems shown: PaddleOCR-VL-1.8, MinerU2.5-Pro-2605, MiniCPM-OCR 1.0 and Gemini 4 Argon.

## Rare characters in five place names

Original image

PaddleOCR-VL-1.8

Xiaomi-OCR-0

MinerU2.5-Pro-2605

MiniCPM-OCR 1.0

OXR-1.0

TeleOCR

HunyuanOCR-1.5

Figure 22 | Five place names, each containing a rare character. Systems shown: PaddleOCR-VL-1.8,

Xiaomi-OCR-0, MinerU2.5-Pro-2605, MiniCPM-OCR 1.0, OXR-1.0, TeleOCR and HunyuanOCR-1.5.

## A handwritten Chinese text line

Original image

GLM-OCR

Grok 4.6

PaddleOCR-VL-1.8

GLM-5.3-Flash

Qwen3.8-Flash-Next

Figure 23 | A handwritten line from clinical nursing notes. Systems shown: PaddleOCR-VL-1.8, GLM-OCR, GLM-5.3-Flash, Grok 4.6 and Qwen3.8-Flash-Next.

## Reading a rotated line of Japanese

Original image

PaddleOCR-VL-1.8

OXR-1.0

GLM-5.3-Flash

Figure 24 | A rotated line of Japanese text. Systems shown: PaddleOCR-VL-1.8, OXR-1.0 and GLM-5.3-Flash.

## Preserving unusual spellings

Original image

PaddleOCR-VL-1.8

OvisOCR3

Xiaomi-OCR-0

OXR-1.0

MiniCPM-OCR 1.0

Figure 25 | An English paragraph containing deliberate misspellings such as “Conslder”, “imput” and “someome”. Systems shown: PaddleOCR-VL-1.8, OvisOCR3, Xiaomi-OCR-0, OXR-1.0 and MiniCPM-OCR 1.0.

## Spelling in a typeset paragraph

Original image

PaddleOCR-VL-1.8

HunyuanOCR-1.5

Xiaomi-OCR-0

OvisOCR3

TeleOCR

Figure 26 | A second typeset paragraph with misspellings such as “spcnding”, “aiso” and “costty”. Systems shown: PaddleOCR-VL-1.8, HunyuanOCR-1.5, Xiaomi-OCR-0, OvisOCR3 and TeleOCR.

**OCR output on faint scans and ornaments**

Low-contrast scan

## Original image

**PaddleOCR-VL-1.8**

Empty output

Ornamental divider

## Original image

**PaddleOCR-VL-1.8**

Empty output

Historical image fragment

## Original image

**PaddleOCR-VL-1.8**

Empty output

**OvisOCR3**

**HunyuanOCR-1.5**

H3 - N1 基因表达调 控

The 1980s, the

1980s, the 1980s

**OvisOCR3**

## TeleOCR

......

→→→→→→

## TeleOCR

**MiniCPM-OCR 1.0**

Figure 27 | Three crops that contain no legible text: a faded line from a low-contrast scan, an ornamental divider and a smudged image fragment. Systems shown: PaddleOCR-VL-1.8, OvisOCR3, HunyuanOCR-1.5, TeleOCR and MiniCPM-OCR 1.0.

**G.2. Handwriting**

## Chinese handwritten clinical notes

Original image PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

期高、美体疼痛、持续、可边看边

特异性(如)样在前后了一个或两个出现,2生后峰

就是主要性来源,故是主要性特点。

强行性。书间无带皮肤。明密、腹股沟处发育严重。

躯干为横玉状脂肪,手背是阳可⻅大片皮肤层。

并发症常⻅如变病反应性疾病,即性性小球性炎。

起病在3个情况。

中⻘型细⻆性病疾。

后发⻆病(2-7)与儿童多⻅。夏秋多⻅。可发生皮肤甚至脑病。

肩把如机构细⻆性病疾自生状。

当是儿向皮肤活,可用经色水溶脑酸使。

完全明。美目前成人⻆新首发活动。

流行性脑脑腹炎。

脑膜炎秀交直。8月~2岁婴幼儿发病率最高。

普通型最常⻅。

上呼功迫残率期。性穿性草缘。

双⻆期。病总新斑。

首进⻘霉素。

极期高热.意识障碍.惊厥.呼吸衰竭

特异性IgM抗体在病后3-4d即可出现,2W达高峰

猪是最主要传染源,蚊虫是主要传播媒介。

✓

猩红热疹间无正常皮肤肘窝、腹股沟处皮疹密集。

躯干为糖皮样脱屑,手掌足底可⻅大片状脱皮

并发症常⻅为变态反应性疾病,eg急性肾小球肾炎✓

起病后2-3W出现

中毒型细菌性痢疾

志贺菌属 2-7岁儿童多⻅夏秋多⻅可发生脑水肿甚至脑疝。

高热为小儿细菌性痢疾首要症状。

当患儿尚无腹泻,可用冷盐水灌肠取便

喹诺酮是目前成人菌痢首选药物

流行性脑脊髓膜炎

脑膜炎奈瑟菌 6个月~2岁婴幼儿发病率最高

普通型最常⻅

上呼吸道感染期传染性最强.

败血症期瘀点瘀斑

首选⻘霉素

TeleOCR

治疗性胃炎发生性紫蛙症。如外高出现性紫蛙症。如外

高出现性紫蛙症。如外高出现性紫蛙症。如外高出现性

紫蛙症。如外高出现性紫蛙症。如外高出现性紫蛙症。

如外高出现性紫蛙症。如外高出现性紫蛙症。如外高出

现性紫蛙症。如外高出现性紫蛙症。如外高出现性紫蛙

症。如外高出现型胃炎发生性紫蛙症。如外高出现型胃

炎发生性紫蛙症。如外高出现型胃炎发生性紫蛙症。如

外高出现型胃炎发生性紫蛙症。如外高出现型胃炎发生

性紫蛙症。如外高出现型胃炎发生性紫蛙症。如外高出

现型胃炎发生性紫蛙症。如外高出现型胃炎发生性紫蛙

症。如外高发现型胃炎发生性紫蛙症。如外高出现型胃

炎发生性紫蛙症。如外高出现型胃炎发生性紫蛙症。如

外高出现型胃炎发生性紫蛙症。如外高出现型胃炎发生

性紫蛙症。如外高出现型胃炎发生性紫蛙症。如外高出

现型胃炎发生性紫蛙症。如外高出现型胃炎发生性紫蛙

症。\<nl\>

Figure 28 | A page of handwritten Chinese medical study notes in red and black ink. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0 and TeleOCR.

## The Declaration of Independence

Original image

PaddleOCR-VL-1.8

THE DECLARATION OF INDEPENDENCE

In Congress July 4. 1776.

THE UNANIMOUS DECLARATION OF THE THIRTEEN UNITED STATES OF

AMERICA

When in the course of human events it be comes necessary for one people to dissolve

the political bonds which have connected them with another, and to cause one among

the power of the earth the separate and equal and and station to which the law of

Nature and Nature is liked entitle them a decent respect to the opinions of mankind

requires that they should deviate the causes which impel them to the separation. We

hold these strengths to be self-evident that all men are created ed equal that they are

enclosed by their Greater with certain uninfluencible rights that among th ess, are the

Liberty and the pursuit of Happiness That to secure these rights. Governors are

instituted among Men desiring their powers from the consent of the governed. That

whenever any form from of Government becomes destructive of these ends, it is the

Right of the People to abhor or to abish it and to institute new Government laying it

foundation on such principles and organizing its power as in such form, as to them shall

seem exact likely to effect their safety and happiness. Evidence index dictated that

MinerU2.5-Pro-2605

THE DECLARATION of INDEPENDENCE

In Congress July 4, 2776

THE UNANIMOUS DECLARATION of THE THIRTEEN UNITED STATES OF AMERICA

When in the course of summer weather at the come, something for me people to baseline the political bonds which augmented them

with another, and to see me among the few of the earth, the supportive, equal and identical to what the time of future and future is a

good, still life than a decent respect to the promise of mankind require that they should bear the course which meant them to the

opposition. We must these, therefore, to be self evident that all man are created equal that they are endowed by their garden with

osteomy, malnutrition, and others that among them, and he is a family and the pursuit of the purpose. That to see secure these

implications. Governments are instituted among all men having their parents from the course of the government. That whenever my

town form of governments, the influence of those and, the right of the people to alter or to which it is within the government, is trying its

foundations on such principles and governing, the power as in and given, as to them shall assume most likely to effect their ability and

his temperance, influence, and hold, described these.

OXR-1.0

THE DECLARATION OF INDEPENDENCE

In Congress July 4, 1776

THE UNANIMED DECLARATION OF THE THIRTEEN UNITED STATES OF AMERICA

When in the course of human waste it he carries necessarily for no people to dissolve the polycultural bonds which have结ued these with

another, and to secure me among the forces of the earth, the separate and equal means and actions to which the law of Nature and

Science is confided there is decent respect to the opinion of a number of us which they should believe to be causes or perhaps to be

self-evident. We hold those who雄 it they are and all that will do is to do so are and are only those who will stand by them. They are the

private, the public, the people, and the masses. They are not professional citizens, but are of various nationalities. They are not "police"

and all that is to be said are the private citizens. That is to secure those rights of happiness are instituted among all men, during their

powers from the consent of the governor. Just whenever any power from one of the government's branches is exercised or transferred to a

member of Congress, the right of the People to choose or to do it and to institute new laws or regulations by making such a power. To such

principles and organizing voting under any law, as to choose or to do such laws, is to effect their effect wholly without the intention of

inhibiting any good action.

Xiaomi-OCR-0

THE DECLARATION OF INDEPENDENCE

In Congress July 4, 1776

THE UNAMOUS DECLARATION OF THE THIRTEEN UNITED STATES OF AMERICA

When in the course of human events it is comes necessary for my people to dissolve the political bonds which have

connected them with another, and to come in among the Fars of the earth, and the separate, and equal and distinct to

which the due of Vain and Nature is and require that they shall decline the opinions of which employ down to the

imagination. I hold these tobals to be self-evident that all men are created and equal that they are endowed by their father

with distinct unimpeachable rights among them also are life, liberty and the pursuit of Happiness fast to secure them.

Their power are instituted among Men, leaving that whenever my form is from of government the power of those men

shall act to establish it and the instance new government to begin to founding and principles and a project that paper shall

be full form as to them shall seem most likely to effect their safety and Japanese independence initial will hazard there

Figure 29 | A handwritten copy of the Declaration of Independence. Systems shown: PaddleOCR-VL-1.8, MinerU2.5-Pro-2605, OXR-1.0 and Xiaomi-OCR-0.

**G.3. Multilingual Text**

## Diacritics in Vietnamese scientific prose

Original image

PaddleOCR-VL-1.8

Xiaomi-OCR-0

OXR-1.0

Figure 30 | A photographed Vietnamese scientific paragraph. Systems shown: PaddleOCR-VL-1.8, Xiaomi-OCR-0 and OXR-1.0.

## Thai prose

Original image

OXR-1.0

PaddleOCR-VL-1.8

Xiaomi-OCR-0

Figure 31 | A photographed Thai paragraph. Systems shown: PaddleOCR-VL-1.8, OXR-1.0 and Xiaomi-OCR-0.

## Script fidelity in a Hebrew paragraph

Original image

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

OvisOCR3

HunyuanOCR-1.5

TeleOCR

Figure 32 | A four-line Hebrew paragraph. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0, TeleOCR, OvisOCR3 and HunyuanOCR-1.5.

**G.4. Chinese Ethnic-Minority Languages**

## Printed Tibetan text

Original image

MiniCPM-OCR 1.0

MinerU2.5-Pro-2605

PaddleOCR-VL-1.8

OXR-1.0

Figure 33 | A printed Tibetan paragraph. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0, OXR-1.0 and MinerU2.5-Pro-2605.

## Yi prose

Original image

Gemini 4 Argon

Claude Opus 5.5

PaddleOCR-VL-1.8

GLM-5.3-Flash

Figure 34 | A full page of Liangshan Standard Yi prose. Systems shown: PaddleOCR-VL-1.8, Gemini 4 Argon, GLM-5.3-Flash and Claude Opus 5.5.

## Yi phrases with Chinese glosses

Original image

Claude Opus 5.5

Gemini 4 Argon

PaddleOCR-VL-1.8

GLM-5.3-Flash

Figure 35 | Liangshan Standard Yi phrases with Chinese glosses and a footnote. Systems shown: PaddleOCR-VL-1.8, Claude Opus 5.5, GLM-5.3-Flash and Gemini 4 Argon.

## Vertical Mongolian text

Original image

Gemini 4 Argon

PaddleOCR-VL-1.8

GLM-5.3-Flash

Figure 36 | A page of vertical traditional Mongolian. Systems shown: PaddleOCR-VL-1.8, Gemini 4 Argon and GLM-5.3-Flash.

## A Mongolian multiple-choice question

Original image

GPT-6 Astra

PaddleOCR-VL-1.8

MiniMax M3

Figure 37 | A vertically set Mongolian exam question with four options. Systems shown: PaddleOCR-VL- 1.8, GPT-6 Astra and MiniMax M3.

**G.5. Historical Documents**

## Armenian table of contents

Original image

OvisOCR3

HunyuanOCR-1.5

PaddleOCR-VL-1.8

OXR-1.0

MiniCPM-OCR 1.0

Figure 38 | An Armenian table of contents from an aged print. Systems shown: PaddleOCR-VL-1.8, OvisOCR3, OXR-1.0, HunyuanOCR-1.5 and MiniCPM-OCR 1.0.

## Repetition in a historical dictionary

Original image

MiniCPM-OCR 1.0

PaddleOCR-VL-1.8

TeleOCR

Figure 39 | A page of a historical character dictionary with numbered cross-references. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0 and TeleOCR.

**Main text and double-column glosses in the Zhouyi**

Original image

OvisOCR3

PaddleOCR-VL-1.8

OXR-1.0

Figure 40 | A woodblock-printed spread of the *Zhouyi* with main text and small double-column commentary. Systems shown: PaddleOCR-VL-1.8, OvisOCR3 and OXR-1.0.

**Verse and preface in the Wuting wenbian**

Original image

TeleOCR

PaddleOCR-VL-1.8

OXR-1.0

Figure 41 | A spread from the *Wuting wenbian* containing verse and a preface. Systems shown: PaddleOCR-VL-1.8, TeleOCR and OXR-1.0.

**G.6. Code and Notation**

## Method names in a JavaScript excerpt

Original image

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

OvisOCR3

HunyuanOCR-1.5

Xiaomi-OCR-0

Figure 42 | A three-line JavaScript snippet with line numbers. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0, OvisOCR3, HunyuanOCR-1.5 and Xiaomi-OCR-0.

## Function bodies and Python indentation

Original image

OXR-1.0

PaddleOCR-VL-1.8

TeleOCR

Figure 43 | A 50-line Python script captured from a dark-themed editor. Systems shown: PaddleOCR-VL- 1.8, OXR-1.0 and TeleOCR.

## Indentation in nested Python conditions

Original image

HunyuanOCR-1.5

PaddleOCR-VL-1.8

OvisOCR3

Figure 44 | Deeply nested Python conditionals. Systems shown: PaddleOCR-VL-1.8, HunyuanOCR-1.5 and OvisOCR3.

**Blank lines and indentation in MATLAB code**

Original image

OvisOCR3

PaddleOCR-VL-1.8

TeleOCR

Figure 45 | A scanned MATLAB listing with Chinese comments. Systems shown: PaddleOCR-VL-1.8, OvisOCR3 and TeleOCR.

## Pseudocode and mathematical notation

Original image

OvisOCR3

PaddleOCR-VL-1.8

OXR-1.0

Figure 46 | An algorithm block mixing pseudocode and mathematics. Systems shown: PaddleOCR-VL- 1.8, OvisOCR3 and OXR-1.0.

## Reading order in numbered music notation

Original image

HunyuanOCR-1.5

MiniCPM-OCR 1.0

PaddleOCR-VL-1.8

TeleOCR

Xiaomi-OCR-0

Figure 47 | A song in numbered musical notation with ten lines of lyrics under the melody. Systems shown: PaddleOCR-VL-1.8, HunyuanOCR-1.5, TeleOCR, MiniCPM-OCR 1.0 and Xiaomi-OCR-0.

**G.7. Mathematical Formulas**

## Parameter rows in a hypergeometric function

Original image

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

TeleOCR

OXR-1.0

Figure 48 | A definition whose hypergeometric function *𝐹𝐶*has two stacked parameter rows. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0, TeleOCR and OXR-1.0.

## Subscripts in a hypergeometric series

Original image

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

OvisOCR3

Figure 49 | A multi-line identity involving a hypergeometric series. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0 and OvisOCR3.

**G.8. Forms and Registers**

## Registration fields in a Spanish form

Original image

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

OvisOCR3

Figure 50 | A photographed, crumpled Spanish registration form. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0 and OvisOCR3.

**Printed and handwritten cells in Traditional Chinese**

Original image

PaddleOCR-VL-1.8

OXR-1.0

HunyuanOCR-1.5

Figure 51 | A Traditional Chinese worksheet table with printed quotations and handwritten answers. Systems shown: PaddleOCR-VL-1.8, OXR-1.0 and HunyuanOCR-1.5.

**Study titles and findings in an Arabic table**

Original image

OXR-1.0

MinerU2.5-Pro-2605

PaddleOCR-VL-1.8

Xiaomi-OCR-0

MiniCPM-OCR 1.0

Figure 52 | A photographed Arabic–English table of study titles and findings. Systems shown: PaddleOCR-VL-1.8, OXR-1.0, Xiaomi-OCR-0, MinerU2.5-Pro-2605 and MiniCPM-OCR 1.0.

**Column and row boundaries in an equipment log**

Original image

OvisOCR3

MiniCPM-OCR 1.0

PaddleOCR-VL-1.8

Xiaomi-OCR-0

TeleOCR

Figure 53 | A full equipment and personnel log made up of grouped sub-tables, including a five-column equipment table. Systems shown: PaddleOCR-VL-1.8, OvisOCR3, Xiaomi-OCR-0, MiniCPM-OCR 1.0 and TeleOCR.

## Management, personnel and time fields

Original image

OvisOCR3

PaddleOCR-VL-1.8

Xiaomi-OCR-0

Figure 54 | The management, personnel and time fields of the same log. Systems shown: PaddleOCR-VL- 1.8, OvisOCR3 and Xiaomi-OCR-0.

## Column structure in a historical register

Original image

OvisOCR3

PaddleOCR-VL-1.8

HunyuanOCR-1.5

Figure 55 | A page of a historical Chinese register in which most of the grid is empty and the entries are printed vertically along the bottom. Systems shown: PaddleOCR-VL-1.8, OvisOCR3 and HunyuanOCR-1.5.

## Historical register: names, birthplaces and posts

Original image

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

OXR-1.0

TeleOCR

Figure 56 | The name, native-place and post rows of a vertically printed register. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0, OXR-1.0 and TeleOCR.

**Historical register: totals, relatives, dates and note**

Original image

PaddleOCR-VL-1.8

MiniCPM-OCR 1.0

OXR-1.0

TeleOCR

Figure 57 | The lower rows of the same register, with amounts, relatives, dates and a note. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0, OXR-1.0 and TeleOCR.

**G.9. Numerical and Technical Tables**

**A serial-number column in a financial report**

Original image

TeleOCR

PaddleOCR-VL-1.8

HunyuanOCR-1.5

Figure 58 | A gratuity-plan disclosure table whose first column holds Roman-numeral section numbers. Systems shown: PaddleOCR-VL-1.8, TeleOCR and HunyuanOCR-1.5.

**Column loss in a historical financial table**

Original image

MiniCPM-OCR 1.0

PaddleOCR-VL-1.8

HunyuanOCR-1.5

Figure 59 | A historical table of Federal Reserve note costs with two stacked sub-tables. Systems shown: PaddleOCR-VL-1.8, MiniCPM-OCR 1.0 and HunyuanOCR-1.5.

## Yields, spreads and percentiles by rating

Original image

Xiaomi-OCR-0

PaddleOCR-VL-1.8

OvisOCR3

Figure 60 | A wide Chinese bond-market table of yields, spreads and percentiles by rating and tenor. Systems shown: PaddleOCR-VL-1.8, Xiaomi-OCR-0 and OvisOCR3.

## Motor specifications and propeller assignments

Original image

HunyuanOCR-1.5

PaddleOCR-VL-1.8

OvisOCR3

Figure 61 | A motor specification table in which each model spans several propeller rows. Systems shown: PaddleOCR-VL-1.8, HunyuanOCR-1.5 and OvisOCR3.

## Keyway dimensions and tolerance ranges

Original image

OvisOCR3

PaddleOCR-VL-1.8

OXR-1.0

Figure 62 | A scanned keyway-dimension standard with a watermark and multi-level headers. Systems shown: PaddleOCR-VL-1.8, OvisOCR3 and OXR-1.0.

**Reservoir data: location, hydrology and flood routing**

Original image

OXR-1.0

PaddleOCR-VL-1.8

HunyuanOCR-1.5

Figure 63 | The first half of a Chinese reservoir data sheet (location, planning indices, hydrology, flood routing). Systems shown: PaddleOCR-VL-1.8, OXR-1.0 and HunyuanOCR-1.5.

## Reservoir data: dams, instruments and geology

Original image

OXR-1.0

PaddleOCR-VL-1.8

HunyuanOCR-1.5

Figure 64 | The second half of the same sheet (main dam, spillway, outlet tunnel, benefits, instruments and geology). Systems shown: PaddleOCR-VL-1.8, OXR-1.0 and HunyuanOCR-1.5.

## Footnotes

1Wild-OmniDocBench only contains images paired with OmniDocBench v1.5, so all models on this benchmark are evaluated with the OmniDocBench v1.5 protocol rather than the v1.6 protocol.
