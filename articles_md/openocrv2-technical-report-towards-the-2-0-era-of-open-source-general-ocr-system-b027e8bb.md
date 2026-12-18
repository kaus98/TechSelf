---
title: "OpenOCRv2 Technical Report: Towards the 2.0 Era of Open-Source General OCR Systems"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.19433"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:15:59+00:00"
tags: []
---

# OpenOCRv2 Technical Report: Towards the 2.0 Era of Open-Source General OCR Systems

_Original: https://arxiv.org/pdf/2612.19433_

**Cong Xu**1**, Leyu Zhou**1**, Conghan Yue**1**, Zuxuan Wu**1**, Yu-Gang Jiang**1**, Zhineng Chen1,**†

1Institute of Trustworthy Embodied AI, Fudan University

## Abstract

Practical optical character recognition (OCR) should return both the text in an image and its location accurately and efficiently across scenes, documents, and languages. General vision-language models (VLMs), despite their versatility, can hallucinate text, struggle with text localization, and are difficult to deploy on edge devices. Alternatively, dedicated OCR systems, such as the first-generation OpenOCR system, can read text more efficiently, but still remain limited by their model capability. We argue that the next generation of general OCR should support multiple recognition paradigms, cover more languages, and maintain high accuracy and fast inference. Achieving these goals requires scalable data construction and efficient task-specific models to advance together. We develop OpenOCRv2. It combines our advances in text detection and recognition with a large-scale automated data engine based on heterogeneous model predictions. The data engine aligns the predictions of three heterogeneous annotators at the text-instance level, selects consensus transcriptions while retaining valid text regions, and turns 12M+ diverse images into 60M+ recognition crops and 8M+ detection images. Adding existing open-source data brings the totals to 9M+ detection images and 90M+ recognition crops. Architecturally, OpenOCRv2 combines our compact, low-rank-contour detector of 9M parameters with two recognizers that share a strong visual encoder: a 37M-parameter autoregressive (AR) model and a 22M-parameter connectionist temporal classification (CTC) model. We compare OpenOCRv2 with eight dedicated OCR systems and seven VLMs on a benchmark suite of 35 tasks covering end-to-end text spotting, multilingual text reading, short-text and full-page OCR, text grounding, and counting. The AR pipeline ranks among the top three on 29 tasks in the dedicated OCR comparison. With fewer than 50M parameters, OpenOCRv2 achieves state-of-the-art general OCR performance while maintaining inference speed comparable to leading systems.

**Correspondence:** zhinchen@fudan.edu.cn

**Project:** `github.com/Topdu/OpenOCR` & **Model:** `huggingface.co/Yesianrohn/OpenOCRv2`

## 1 Introduction

Optical character recognition (OCR) turns the text in an image into machine-readable strings together with their locations \[1–3\]. Search, document analysis, and downstream language applications rely on both outputs because the location ties a recognized string to a document field, a page region, or an object in a scene. Vision-language models (VLMs) perform well in end-to-end text recognition \[4–6\], document parsing \[7–12\],

∗Equal Contribution. †Corresponding author.

## Scene text

## Incidental text

## Receipt

## Data engine

## D

## A OpenOCR

**8.89M**

**67.26M** **Aa**

**12.32M**

## ICDAR Series

## CC-OCR

Hmean

**OpenOCRv2 AR** **OpenOCRv2 CTC** **+8.4**

**56.1** **55.5** 47.6 44.3 44.6 15.9

**78.1** **76.8** 71.6 55.7 67.7 62.5

OpenOCR-MLT OpenOCR PP-OCRv6 Medium Surya

## Screenshot

## Dense layout

## Model family

## M

**v2**

## Det

## Rec-AR

## Rec-CTC

**9.4M**

**36.7M**

**22.0M**

**OCRBench v2** task score

**Rank on 35 tasks**

Micro F1

**72.8** **71.2** 59.9 56.9 67.1 52.8

**+6.5**

**+5.7**

1st 2nd–3rd lower

**Figure 1 OpenOCRv2 at a glance.** The data engine on the middle-left and the model family on the middle-right together support the system. The top row shows the regions returned by the AR pipeline on test images of the ICDAR Series Benchmark. The bottom row gives the overall scores of OpenOCRv2 and the four dedicated OCR baselines, the margin of AR over the strongest baseline, and the ranks across both OpenOCRv2 pipelines and the eight dedicated OCR systems on the 35 tasks.

and task-conditioned understanding \[12–14\]. However, they can hallucinate text, struggle with precise text localization, and are difficult to deploy on edge devices. Dedicated OCR systems such as PP-OCR \[15, 16\], MMOCR \[17\] and OpenOCR \[18\] deliver this capability with a text detector followed by a text recognizer, where PP-OCRv5 \[19\] and PP-OCRv6 \[20\] show that data curation and model design continue to increase the accuracy of such compact systems. Their task-specific design, however, limits their flexibility beyond the OCR functions they support. Nevertheless, dedicated OCR systems remain a practical choice when an application needs explicit text regions, recognition of supplied crops, separate adaptation of detection and recognition to a new domain, or real-time inference on edge devices.

The training frameworks of such systems are mature, so their generalization now mainly depends on more advanced models and better training data. On the model side, text detection has progressed from box regression and segmentation to compact contour representations \[21–29\], and text recognition from recurrent models with connectionist temporal classification (CTC) to visual Transformers with strong CTC and attention decoders \[30–37\]. The OpenOCR team has developed leading algorithms for both text detection and recognition, but adapting these advances to a compact general OCR system that covers multiple recognition paradigms and more languages remains challenging. Detection must handle text of varied shapes without excessive computation, while recognition must cover multiple scripts and support different accuracy and speed requirements.

On the data side, real-world images cover scenes, documents, screenshots, and scripts that these models encounter in practice, but they carry no labels. Dedicated OCR systems and VLMs can annotate these images at scale and provide predictions for text locations and transcriptions. Their outputs often disagree. For example, two annotators may find the same text region but read it differently, or one may represent it with an oriented quadrilateral and the other with an axis-aligned box. Predictions that refer to the same text instance must therefore be aligned before their labels can be used. These disagreements affect detection and recognition differently. When annotators locate the same text but disagree on its transcription, the detected region can still supervise localization, whereas the disputed string would introduce noise into recognition training. This motivates constructing separate detection and recognition supervision from the aligned predictions.

Motivated by these observations, we present OpenOCRv2, a general OCR system that combines these detection and recognition advances with an automated data curation engine. The data engine runs two dedicated OCR systems and one VLM on every image, aligns their predictions at the text-instance level, and accepts a transcription only when at least two annotators agree. It then exports two training sets from the same images. The detection set retains detected text boxes and polygons as localization targets even when their transcriptions lack consensus, while the recognition set keeps only crops with consensus transcriptions. After removing images with invalid polygons or extensive disagreement, the engine exports 8.9M full-image detection samples from 12.3M unlabeled real-world images. The same image collection yields 67.3M recognition crops. We also collect publicly available datasets containing 486K detection images and 23.3M recognition crops. Together, these provide approximately 9.4M images for training the text detector and 90.6M crops for training the text recognizer.

Architecturally, OpenOCRv2 draws on Prism \[29\] and SVTRv2 \[35\], two leading methods for text detection and recognition, respectively, and adapts their designs for a general OCR pipeline. OpenOCRv2-Det combines a compact backbone and deformable feature adapters with low-rank contour prediction and complementary dense and sparse supervision, keeping its size below 10M parameters. OpenOCRv2-Rec adapts staged visual modeling with convolutional local blocks followed by global attention blocks and two-dimensional positional encoding for crops of different shapes. It comes as an autoregressive (AR) recognizer with 36.7M parameters and a CTC recognizer with 22.0M parameters. The two recognizers are trained independently and share one detector, forming two OCR pipelines. The AR pipeline offers higher accuracy but is slower because of token-by-token autoregressive decoding, while the CTC pipeline predicts in parallel and runs faster with slightly lower accuracy. Users can choose between the two pipelines according to their needs. Figure 2 shows how the data engine, the models, and the inference toolkit fit together.

We compare the two OpenOCRv2 pipelines with eight dedicated OCR systems and seven VLMs on a suite of 35 tasks covering scene text spotting, multilingual text reading, short-text, region, and full-page OCR, text grounding, and counting across the ICDAR Series Benchmark \[38–42\], CC-OCR \[43\], and OCRBench v2 \[44\]. In the comparison with the eight dedicated OCR systems, the two pipelines take the top two overall scores on every benchmark (Figure 1), and the AR pipeline exceeds the strongest baseline by 8.44, 6.52, and 5.71 points, respectively. Its accuracy is also consistent across tasks, with a top-three rank on 29 of the 35 tasks and no rank below fifth. This highlights OpenOCRv2’s broad applicability and consistently strong performance across diverse OCR tasks.

This report makes three main contributions.

- We develop a scalable data curation engine that aligns heterogeneous annotations by text instance, selects transcriptions by consensus, and exports separate detection and recognition supervision from one image collection. It yields new training resources of 8.89M detection images and 67.26M recognition crops.

- We combine advanced detection and recognition algorithms with targeted improvements for accuracy. The resulting compact general OCR system comprises a 9.4M-parameter detector and two recognizers with 36.7M and 22.0M parameters to offer different trade-offs between accuracy and speed.

- We report comprehensive results on 35 tasks for OpenOCRv2, eight dedicated OCR systems, and seven VLMs, demonstrating OpenOCRv2’s strong performance. In addition, we release our pretrained models, training configurations, modular inference and export tools for reuse by the OCR community.

## 2 Data Engine

The English, Chinese, and multilingual input subsets are drawn from filtered LAION-5B images \[45\]. The data engine labels unlabeled images in three steps (Figure 3). Three annotators label every image. Their predictions are grouped by text instance, and the transcriptions within each group are compared to decide what each task receives as supervision.

## Data engine Model family

**Inference** 3 2 1

**OpenOCRv2-Det** **9.4M**

## Detection

**12.32M**

**8.89M**images

**OpenOCRv2-Rec-AR** **36.7M**

## Recognition

## Aa

## Aa Aa

## Aa

**OpenOCRv2-Rec-CTC** **22.0M** **Supported tasks**

**67.26M**crops

## Aa Ao

## Ba

## Det

## AIRSHOW daily

## O C

## R

## Rec

## programme

## O C

## R

Full OCR Detection Recognition **Aa**

**Figure 2 Overview of OpenOCRv2.** The offline data engine aligns predictions from heterogeneous annotators on unlabeled images to build separate detection and recognition sets. The detection set retains detected text regions even when their transcriptions lack consensus, while the recognition set contains only crops with consensus transcriptions. Each pipeline combines the detector with one recognizer and returns polygons, transcriptions, and confidence scores.

## Web images Annotators Instance consensus

**Supervision** 3 2 4 1

## Matching

## OpenOCR

English **4.16M**

## Transcription consensus

**PP-OCRv6**

**4.00M** Chinese

**COFFEE COFFEE C0FFEE**

Multilingual **4.16M**

## HunyuanOCR

0.92 0.92 0.83

**SALE** **5ALE** **SAIE**

**12.32M**

0.75 0.63 0.63

## +

images

## Aa

support annotators

## Aa

## Detection set

one group

## Aa

## +

## Aa

**8.89M images**

Intersect

## Recognition set

## Aa

## + COFFEE

Except

**67.26M crops**

**Figure 3 Data engine.** Three annotators label every image. Their predictions are grouped by text instance, and the transcriptions of each group are compared. Detected text boxes and polygons supply detection targets even when their transcriptions lack consensus, while only groups with consensus transcriptions supply recognition crops. The outline color of a word marks its annotator. The two word groups are illustrative, with supports computed by Eq. (1).

### 2.1 Sources and Annotators

The image collection consists of English, Chinese, and Multilingual subsets that were gathered separately, and it covers scene photographs, documents, screenshots, and other images that contain text. Three annotators label every image, namely OpenOCR \[18\], PP-OCRv6 \[20\], and HunyuanOCR \[5\], and OpenOCR uses its multilingual model on the multilingual subset \[46\]. OpenOCR and PP-OCRv6 are dedicated OCR systems released by academia and industry, respectively. Each combines a text detector with a text recognizer. HunyuanOCR is a VLM. The three annotators therefore provide different localization and transcription hypotheses for the same text.

### 2.2 Geometry-Aware Instance Matching

The data engine first groups the predictions that refer to the same text instance. Polygon IoU is the main spatial cue, and enclosure and containment tests complement it, because one annotator may return an oriented quadrilateral and another an axis-aligned box around the same rotated or elongated text. Each group holds at most one prediction from each annotator. Duplicate predictions from one annotator add no support.

### 2.3 Transcription Consensus

The data engine then compares the transcriptions within each group. A normalization step first removes superficial differences in character width, case, spacing, and punctuation. Let *𝑎*(*𝑦𝑖, 𝑦𝑗*) be the normalized edit similarity between two candidate strings, where the edit distance is divided by the length of the longer string. For a group of *𝑚*candidates, the support of candidate *𝑖*is

∑︂

*𝑎*(*𝑦𝑖, 𝑦𝑗*)*,* *𝑚*≥2*.* (1) *𝑗*≠*𝑖*

*𝐶𝑖*= *𝑚*−1

A group yields a consensus transcription when at least two annotators contribute and the highest support is at least 0*.*8. The selected label is the original string of the candidate with the highest support, so it keeps that candidate’s capitalization and spacing. The data engine selects the geometry separately from the transcription. An oriented region can accompany the selected text when the two come from different annotators.

### 2.4 Task-Specific Supervision

Detection and recognition draw different supervision from the same groups. For detection, a detected text box or polygon can remain a localization target even when its transcription lacks consensus. After invalid polygons and images with extensive disagreement are removed, the detection set retains these regions as positive targets. Difficult text therefore stays in the training data instead of becoming background. For recognition, label consistency matters most, so the recognition set keeps only crops from groups with consensus transcriptions and pairs each crop with its selected transcription and its size, which later supports sampling by aspect ratio.

### 2.5 Corpus Statistics

The data engine annotates 12,324,498 images across the English, Chinese, and multilingual subsets and exports 8,886,741 full-image detection samples and 67,260,266 recognition crops (Table 1). The three subsets contribute similar numbers of images but very different numbers of crops (Figure 4). In Figure 4(a), the English, Chinese, and multilingual subsets yield 3.18M, 3.19M, and 2.51M detection images, accounting for 76%, 80%, and 60% of the annotated images in their respective subsets. The Chinese subset yields 8.8 recognition crops with consensus transcriptions per image and accounts for 52% of all crops, compared with 3.4 crops per image for the English subset. Image-based and crop-based sampling therefore produce different language and scene distributions. Diagnostics on 1,280 images sampled from each subset show a mean text agreement above 0*.*97 in every subset, with the multilingual subset having the lowest proportion of usable images.

In addition to the data-engine outputs, we reuse public OCR datasets previously collected from OpenOCR. For detection, this collection contains approximately 486K training images from 14 datasets (train split): ArT \[47\], COCO-Text \[48\], CTW \[49\], HierText \[50\], LSVT \[51\], MTWI \[52\], OpenVINO \[53\], RCTW-17 \[54\], ReCTS \[55\], SCUT-HCCDoc \[56\], ShopSign \[57\], TextOCR \[58\], UberText \[59\], and MLT2019 \[60\], covering natural scenes, street views, web images, and handwritten documents. For recognition, we reuse and extend the multilingual OCR training corpus assembled for our previous work, ScriptMoE \[46\]. It includes U14M-Filter \[61\], BCTR-Train \[62\], MLT2019-Train \[60\], TextMuSS-10M \[46\], and our in-house synthetic and real-world datasets, providing approximately 23.3M recognition crops. Together with the data-engine outputs, these collections provide approximately 9.4M detection images and 90.6M recognition crops for training OpenOCRv2.

**Table 1** Labeled corpus produced by the data engine and annotation diagnostics. Usable is the share of images retained after consensus-based filtering, agreement is the mean text agreement, and non-consensus area is the median fraction of image area covered by text regions whose transcriptions lack consensus.

Corpus Diagnostics

Subset Annotated images Detection images Recognition crops Usable Consensus Non-consensus area

English 4,163,327 3,183,547 14,166,375 91.9% 0.983 1.9% Chinese 3,997,381 3,190,376 35,033,121 79.0% 0.984 0.5% Multilingual 4,163,790 2,512,818 18,060,770 67.7% 0.978 2.4%

Total 12,324,498 8,886,741 67,260,266

## a

## b

## Detection images

## Recognition crops

**3.18**

76%

14.2  (21%)

English

**3.19**

80%

**35.0  (52%)**

Chinese

**2.51**

60%

18.1  (27%)

Multilingual

Images (M)

Crops (M)

## c

## d

## Crops per image

## Usable images

3.4

**91.9%**

8.8

**79.0%**

4.3

**67.7%**

Crops per annotated image

Sampled images (%)

**Figure 4 Label corpus by subset.** (a) Detection images, where the outline shows all annotated images and the percentage is the share exported. (b) Recognition crops and their share of the corpus. (c) Consensus crops per annotated image. (d) Share of usable images among sampled images per subset.

## 3 Models

OpenOCRv2 consists of one detector and two recognizers (Table 2). A pipeline combines the detector with one recognizer, and the same components also run detection alone or recognize supplied crops. Given an image *𝐼*, a pipeline returns )}*𝑛* O(*𝐼*) = {(*𝑃𝑖,* ˆ*𝑦𝑖, 𝑠*det *, 𝑠*rec *𝑖*=1*,* (2) *𝑖* *𝑖*

where *𝑃𝑖*is a text polygon, ˆ*𝑦𝑖*is its recognized string, and *𝑠*det and *𝑠*rec are the detection and recognition confidences, respectively. *Full OCR* in Figure 2 refers to running detection and recognition on the entire input image. The paired polygons and transcriptions support end-to-end text spotting. The transcriptions can be assembled in reading order for full-page OCR and multilingual text reading, and the localized text instances also support text grounding and counting.

### 3.1 OpenOCRv2-Det

*𝑖* *𝑖*

OpenOCRv2-Det follows the low-rank contour representation and dual-assignment training of LRANet \[26\] and Prism \[29\]. Its backbone is HGNetV2-B4 \[63\] without the stride-32 stage, so the features end at stride 16 with 1,024 channels (Figure 5a). A deformable adapter follows the stride-8 stage and another follows the stride-16 stage. Each adapter is a residual bottleneck around one modulated deformable convolution \[64\], which lets the sampling positions follow the text geometry while keeping the pretrained backbone intact (Figure 5b). A projection then reduces the features to 256 channels, bilinear upsampling by a factor of four restores stride 4, and two shared convolutions with 32 channels feed a dense branch and a sparse branch.

Each branch predicts a score and 14 contour coefficients at every location of the *Low-rank contour prediction.* stride-4 map. Let *𝐵*∈R14×28be a fixed basis derived from the annotated text shapes of Total-Text \[65\], c the

**Table 2** OpenOCRv2 model family. Parameter counts are read from the released weights and rounded. The two recognizers have independently trained weights.

Model Parameters Main components Parameters by component

OpenOCRv2-Det 9.4M HGNetV2-B4 backbone, two deformable adapters, low-rank contour head

Backbone 6.9M, adapters 1.6M, projection 0.85M, head 0.09M

OpenOCRv2-Rec-AR 36.7M Staged visual encoder, two-layer Encoder 16.8M, decoder blocks 4.7M, autoregressive decoder vocabulary layers 15.1M OpenOCRv2-Rec-CTC 22.0M Staged visual encoder, height Encoder 16.8M, pooling projection pooling, CTC head 0.1M, classifier 5.1M

## Detector

## a

HGNetV2-B4, three stages 6.9M

## Stem

**Stage 3** **Projection** **DA** **DA** s16, 1024 s8, 512

**Stage 2**

**Stage 1**

s4, 48

s4, 128

0.85M DA 1.6M head 0.09M

## Deformable adapter (DA)

## Low-rank contour

## c

## b

## conv, BN, ReLU

**DCNv2** **, BN, ReLU**

2 groups

14 learned

14 vertices

## conv, BN

stride 4

## Dense branch

1 + 14 maps

## Convs

Up

, 32

, , 256

s4

## Sparse branch

1 + 14 maps

## Training and inference

## d

all locations BCE

## Dense

smooth-

## Sparse

Hungarian 1:1 focal

fixed

contours NMS, IoU 0.5

, : dense and sparse scores

**Figure 5 OpenOCRv2-Det.** (a) The detector with its output strides and channel widths, shown with a test image of ICDAR 2013 \[38\] and the regions returned for it. Each branch outputs one score map and 14 coefficient maps, and the tags give parameter counts. (b) The deformable adapter inserted after Stage 2 and Stage 3. (c) A contour is reconstructed from 14 coefficients of a fixed basis. (d) Supervision of the two branches during training and the decoding steps at inference.

coefficients predicted at location q, and *𝑠*= 4 the stride. The contour in image coordinates is

*𝐵*⊤c + 114 ⊗q \[︁ \]︁ ˆ︁p = *𝑠* *,* (3)

which gives 14 vertices (Figure 5c). The basis stays fixed and the network learns the coefficients of each candidate instance, so fourteen numbers describe straight and curved text in one output format and the detector obtains contour points directly without tracing a segmentation mask.

The two branches share features and differ in how training targets are assigned *Dense and sparse supervision.* (Figure 5d). The dense branch classifies every valid location with binary cross-entropy and hard-negative selection and regresses the contour at positive locations, which gives learning signals across each text region. The sparse branch assigns one location to each ground-truth instance by Hungarian matching, with a cost that combines classification and the distance of the reconstructed contour, and it applies focal weighting to the classification loss. The objective sums the classification and point terms of both branches,

∑︂ Ldet =

*𝑏*∈{dense*,*sparse}

(︂ )︂ + *𝜆*pts *𝑏*Lpts *𝜆*cls *𝑏*Lcls *.* (4)

*𝑏* *𝑏*

## Recognizers

## a

shared encoder design 16.8M

**Stage 3** 384 **Stage 2** 256 **Stage 1** 128

Resize by ratio

## Stem

2 convs, 128

## Rec-AR

2D memory

## AR decoder AIRSHOW

*𝐻* 8· *𝑊*

4tokens

2 layers, 12 heads

Height pooling

## CTC head AIRSHOW

*𝑊*

4positions

linear, classifier *𝐻* 4× *𝑊*

*𝐻* 4× *𝑊*

*𝐻* 4× *𝑊*

## Local block

## Global block

## Recognition heads

## c

## b

## d

**19.8M** **AR**

**DWConv** 7×7

## RMSNorm

## Token embedding

**Attention, 2D RoPE**

## LayerNorm

**Self-attn, 1D RoPE**

+

**Linear** ×4**, GELU**

## Cross-attention

## RMSNorm

## SwiGLU

## Linear

## SwiGLU

## Linear output

+

+

*𝐻* 8× *𝑊*

## Rec-CTC

## Input shapes

## e

**5.2M** **CTC**

64×64

Height mean

96×48

**Linear** 384→256

112×40

128×32

Hardswish

×2

160×32

## Classifier

32*𝑟*×32, *𝑟*≤20 · · ·

**Figure 6 OpenOCRv2-Rec.** (a) The staged visual encoder and the two recognition paths, shown with a crop of the same test image and the two transcriptions. Each stage is drawn as its six blocks, blue for local and orange for global. (b) Local block. (c) Global block. (d) The two heads and their parameter counts. (e) Input shapes of the first five aspect-ratio groups, drawn to scale.

Both point terms are smooth *ℓ*1 losses on the reconstructed contours, so the regression supervises the final shape and the basis takes part in training. Ignored regions and padding are excluded from the classification targets.

At inference, the score of a location is the product of the dense and sparse *Inference and region extraction.* classification probabilities. Locations scoring above 0*.*2 are kept, their contours are reconstructed from the sparse coefficients, and non-maximum suppression at an IoU of 0*.*5 on the enclosing boxes removes duplicates. The pipeline then converts each polygon to its minimum-area rectangle and extracts a rectified crop for the recognizer, rotating crops whose height is at least 1*.*5 times their width by 90 degrees so that vertical text is read horizontally. The returned result keeps the original polygon.

### 3.2 OpenOCRv2-Rec

OpenOCRv2-Rec builds on the visual modeling of SVTR \[33\] and SVTRv2 \[35\]. A stem of two stride-2 convolutions reduces both spatial dimensions by four, and three stages of six blocks each operate at 128, 256, and 384 channels (Figure 6a). Local blocks follow the ConvNeXt design with a 7 × 7 depthwise convolution and a pointwise feed-forward path \[66\], and global blocks use self-attention with RMS normalization \[67\] and SwiGLU feed-forward layers \[68\]. Stage 1 is entirely local, Stage 2 places two local blocks before four global blocks, and Stage 3 is entirely global, so the encoder models character appearance and nearby structure before it integrates evidence across the crop. The height is halved once more before Stage 3, while the width stays at one quarter of the input. Two-dimensional rotary position encoding supplies row and column coordinates to attention \[69\], and because it is computed for the current feature map, one encoder processes crops of different shapes.

The AR recognizer keeps the final feature map as a two-dimensional visual *Autoregressive recognition.* memory with 384 channels. A two-layer decoder with 12 attention heads applies causal self-attention over the generated tokens and cross-attention to this memory (Figure 6d), which gives the sequence probability

*𝐿*+1

∏︂

*𝑝*AR(*𝑦*| *𝐼*) =

*𝑝*(*𝑦𝑡*| *𝑦\<𝑡, 𝐸*AR(*𝐼*))*,* (5)

*𝑡*=1

where the last token marks the end of the sequence. Training uses teacher forcing and cross-entropy with label smoothing of 0*.*1. At inference, greedy decoding emits one token at a time and caches the attention keys and values, so every step reuses the visual memory.

The CTC recognizer averages the final feature map over its height, projects it from 384 to *CTC recognition.* 256 channels, and classifies every horizontal position in parallel. The probability of a transcription sums over its alignment paths,

∑︂ *𝑝*CTC(*𝑦*| *𝐼*) =

*𝜋*∈B−1(*𝑦*)

*𝑇* ∏︂

*𝑝*(*𝜋𝑡*| *𝐸*CTC(*𝐼*))*,* (6) *𝑡*=1

where the collapse operation Bmerges consecutive repeated labels and removes blanks \[70\]. Because the encoder has already integrated global context \[35\], inference takes the most probable label at each position and applies Bin a single forward pass.

Both recognizers use a multilingual dictionary with 19,683 entries \[46\] and the *Vocabulary and input shapes.* same 16.8M-parameter encoder design, with separately trained weights. Crops are grouped by aspect ratio and resized to the shape of their group (Figure 6e). The four lowest ratios use inputs of 64 × 64, 96 × 48, 112 × 40, and 128 × 32 in width and height, and wider crops use 32*𝑟*× 32 for ratio *𝑟*up to 20, so short words and long text lines both keep proportions close to the original.

### 3.3 Training

We train all three models on NVIDIA A800 GPUs with 80 GB of memory each. The detector training combines random region crops, which expose text at different scales, with single-instance crops, which place one complete word or line prominently in the image as an application does when it passes an already cropped region to the pipeline. Each cropped image is resized with its aspect ratio preserved and padded to a 1600 × 1600 canvas, with scale variation and horizontal flipping. Training lasts three epochs on eight GPUs, with 28 images per GPU. We use AdamW, a learning rate of 10−4that decays polynomially toward 10−7, mixed precision, and an exponential moving average of the weights (Table 3).

The maximum sequence length is set to 100 characters for both recognizers, and PARSeq-style image augmentation increases appearance variation \[34\]. Both recognizers train for ten epochs with AdamW and a one-cycle schedule with one epoch of warmup, and the final checkpoint is selected as the exported model.

**Table 3** Principal training settings. Recognition batches are base values before adjustment by crop aspect ratio. All three models use AdamW and mixed precision.

Model Epochs Batch/GPU Learning rate Weight decay Schedule

10−4 OpenOCRv2-Det 3 28 0.01 Polynomial decay 3*.*25 × 10−4 OpenOCRv2-Rec-AR 10 384 0.05 One cycle 3*.*25 × 10−4 OpenOCRv2-Rec-CTC 10 512 0.05 One cycle

## 4 Experiments

### 4.1 Experimental Setup

We evaluate on three public benchmarks that together contain 35 tasks and 9,143 samples *Benchmarks.* in total. The ICDAR Series Benchmark gathers 2,893 test images from five competition datasets, ICDAR 2013 \[38\], ICDAR 2015 \[39\], SROIE (ICDAR 2019) \[40\], HierText (ICDAR 2023) \[41\], and MapText (ICDAR 2025) \[42\], under one annotation format and one lexicon-free end-to-end protocol. CC-OCR \[43\] contributes its multi-scene and multilingual text reading tracks with 23 subsets and 4,250 images. The OCRBench v2 Subset \[44\] contains 2,000 samples of seven OCR tasks from the public test split. For OpenOCRv2 and

the dedicated OCR systems, the 800 short-text crops go directly to the recognizer, and the other tasks use detection and recognition.

Table 4 lists the settings for the two OpenOCRv2 pipelines and eight dedicated OCR *Evaluated systems.* systems. The pipelines share the detector, differ in the recognizer, and run the released weights with a 1600 × 1600 detection input. The baselines are OpenOCR-MLT \[46\], OpenOCR \[18\], PP-OCRv6 Medium \[20\], Surya \[71\], docTR \[72\], EasyOCR \[73\], CnOCR \[74\], and Tesseract \[75\], each with its released models and supported vocabulary. All systems receive the same prepared inputs and are scored by the same evaluators. The seven VLMs are Qwen4-35B-A3B \[76\], HunyuanOCR-1.5 \[13\], PaddleOCR-VL-1.8 \[77\], MiniCPM-OCR 1.0 \[78\], OvisOCR3 \[14\], Xiaomi-OCR-0 \[12\], and Qianfan-OCR \[79\]. Section 4.2 compares both OpenOCRv2 pipelines with the eight dedicated OCR systems (Table 5), and Section 4.8 compares OpenOCRv2 and PP-OCRv6 Medium with the VLMs (Table 10).

**Table 4** Settings of OpenOCRv2 and the eight dedicated OCR systems.

Model Configuration

OpenOCRv2-Det with the AR recognizer. Detection canvas 1600 × 1600, recognition batch OpenOCRv2 AR 32. OpenOCRv2 CTC The same OpenOCRv2 detector with the CTC recognizer and the same pipeline settings.

OpenOCR-MLT \[46\] Version 0.5.3. PP-OCRv6 Medium detector and ScriptMoE FP32 recognizer with default routing. OpenOCR \[18\] Version 0.1.5 of the Python package in server mode. RepViT detector and SVTRv2 recognizer for Chinese and English. Recognition batch 6. PP-OCRv6 Medium \[20\] Medium detection and recognition models. Detection maximum side 1280 and recognition batch 4. Orientation classification and document unwarping are disabled. Surya \[71\] Version 0.17.1 with its detection and recognition checkpoints. Engine-sorted lines and character-derived word boxes. Math mode is disabled. docTR \[72\] DBNet ResNet-50 detector and CRNN VGG16-BN recognizer. Latin vocabulary and native word boxes. EasyOCR \[73\] CRAFT detector and language-specific recognition packs with greedy decoding. CnOCR \[74\] CnSTD DB detector with ShuffleNetV2 and a DenseNet-GRU recognizer. Chinese and English vocabulary. Tesseract \[75\] Native LSTM OCR with page segmentation and language packs. Supplied recognition crops use raw-line mode.

We adopt a unified lexicon-free end-to-end protocol for the ICDAR datasets and use the official *Metrics.* task-level evaluators for CC-OCR and OCRBench v2. The benchmark-level aggregation rules are specified below. The ICDAR Series Benchmark counts a prediction as correct when its polygon IoU with a ground-truth region exceeds 0*.*5 and the two transcriptions match case-insensitively, pools the counts within each dataset into precision, recall, and Hmean, and averages the five dataset Hmeans. CC-OCR uses the official multiset evaluator and averages the 23 subset Micro F1 scores, and OCRBench v2 uses the official score of each task and averages the 2,000 sample scores. We also report normalized substring edit similarity (NSES), which measures how much of the ground-truth text a system recovers. Let *𝑝𝑖*be the normalized prediction for image *𝑖*and *𝑟𝑖𝑗*its *𝑗*th ground-truth string among *𝑚𝑖*. The string score and the reported score are

min*𝑢*∈Substr(*𝑝𝑖*) Lev(*𝑟𝑖𝑗, 𝑢*) *𝑠𝑖𝑗*= 1 −

NSES =100 *,* |*𝑟𝑖𝑗*|

*𝑚𝑖*

*𝑁*

∑︂

∑︂

*𝑠𝑖𝑗,* (7)

*𝑁*

*𝑚𝑖*

*𝑗*=1

*𝑖*=1

where Substr(*𝑝𝑖*) contains all contiguous substrings of the prediction and Lev is the character-level Levenshtein distance. NSES measures text coverage independently of geometry and reading order, so it complements the primary metrics. Appendix B gives the full protocol.

For OpenOCRv2 and the eight dedicated OCR systems, we measure GPU latency on an *Inference speed.* NVIDIA RTX 3090 and CPU latency on an Intel Xeon Gold 6326, with four physical CPU cores assigned to each process. CPU measurements run sequentially on the same four cores. Detection and recognition use ten images from each of the 34 applicable tasks, giving 340 images, and crop recognition uses 100 English text crops from the OCRBench v2 Subset. All systems and both devices use the same samples. Images are processed one at a time, and each system keeps its weights, preprocessing, and internal recognition batch size fixed across devices. Neural models use FP32 for these measurements, and Tesseract uses its native CPU implementation. For each inference mode, we perform ten warm-up calls and three timed passes. Images are decoded and question-specified regions are cropped before timing. Subsequent preprocessing, device transfers, OCR inference, and output conversion are included. CUDA is synchronized immediately before and after each GPU call, and we report mean latency per image or supplied crop.

**Table 5** Overall comparison on three public benchmarks. All scores range from 0 to 100. ICDAR averages five dataset Hmeans, CC-OCR averages 23 subset Micro F1 scores, and OCRBench v2 averages 2,000 sample scores. NSES averages eligible images. GPU latency measures detection and recognition on an NVIDIA RTX 3090. Lower latency is better and / denotes an unavailable GPU measurement.

Model ICDAR Series CC-OCR OCRBench v2 Subset Detection + recognition

GPU (ms/image) ↓ Hmean NSES Micro F1 NSES Task mean NSES

OpenOCRv2 AR 452.88 **56.07** **93.22** **78.11** **90.94** **72.80** **89.11** OpenOCRv2 CTC 55.51 92.86 76.75 90.09 71.16 88.62 256.39

OpenOCR-MLT 47.63 88.48 71.60 78.33 59.92 84.09 2262.02 OpenOCR 44.27 81.83 55.67 73.62 56.91 81.84 139.64 PP-OCRv6 Medium 44.60 89.26 67.67 75.19 67.09 86.75 902.26 Surya 15.93 81.20 62.47 67.10 52.82 77.27 1351.97 docTR 37.60 77.89 38.93 52.11 45.76 69.18 75.54 EasyOCR 24.51 70.89 38.69 56.99 40.26 67.66 329.09 CnOCR 29.90 66.83 37.13 55.58 36.73 64.78 201.46 Tesseract 12.68 59.09 24.67 42.91 33.15 57.73 /

### 4.2 Overall Comparison

In the dedicated OCR comparison, OpenOCRv2 obtains the highest overall score on all three sets of benchmarks (Table 5). The AR pipeline exceeds the strongest baseline by 8.44 points on ICDAR, 6.52 on CC-OCR, and 5.71 on OCRBench v2, and the CTC pipeline stays within 1.7 points of AR. OpenOCR-MLT is the strongest baseline on ICDAR and CC-OCR, and PP-OCRv6 Medium is the strongest baseline on OCRBench v2. Compared with OpenOCR, the earlier system of the same toolkit, the AR pipeline raises the three overall scores by 11.8 to 22.4 points. The two OpenOCRv2 pipelines also obtain the two highest NSES on every benchmark. This lead comes from consistent accuracy across tasks (Figure 7). AR obtains the best score on 13 of the 35 tasks, more than any other system, and AR and CTC each rank in the top three on 29 tasks. Each baseline, in contrast, is strong on part of the benchmarks but falls far behind elsewhere. PP-OCRv6 Medium drops on Arabic, Korean, and Russian, OpenOCR-MLT on English forms, handwriting, and full-page OCR, and OpenOCR on languages other than Chinese and English. As a result, AR trails the best system on each task by about 2.1 points on average, whereas every baseline trails by 11 points or more.

### 4.3 End-to-End Text Spotting on the ICDAR Series Benchmark

OpenOCRv2 leads four of the five ICDAR datasets in the dedicated OCR comparison, and its margin is largest on the dense text of HierText, where AR exceeds the strongest baseline by 9.8 points (Table 6). The gain comes from recall (Figure 8). AR finds more correct regions than any baseline on all five datasets, and its recall exceeds the best baseline by 3.6 to 11.9 points. Figure 8f shows that coverage alone does not guarantee a high localized score. A system can recover most of the ground-truth text and still score low when its regions and

OpenOCRv2 AR OpenOCRv2 CTC OpenOCR-MLT OpenOCR PP-OCRv6 Medium Other baselines

*margin*

## ICDAR Series  ·  end-to-end Hmean

**+1.6**

ICDAR 2013

-0.6

ICDAR 2015

**+0.7**

SROIE

**+9.8**

HierText

**+0.2**

MapText

**CC-OCR multi-scene  ·  Micro F1**

-1.9

CORD

-1.6

FUNSD

-9.7

IAM

0.0

zh\_doc

-1.8

zh\_handwriting

-0.1

Hieragent

Crop recognition (EN)

-4.6

IC15

Region recognition (EN)

**+13.9**

InverseText

**+0.8**

TotalText

-3.7

zh\_scene

**+3.7**

ugc\_laion

-4.6

zh\_dense

-5.4

zh\_vertical

0 20 40 60 80 100

Primary score

*margin*

**CC-OCR multilingual  ·  Micro F1**

**+1.8**

Arabic

-11.7

French

-1.6

German

-4.7

Italian

-1.9

Japanese

-5.5

Korean

**+4.8**

Portuguese

-5.3

Russian

**+0.4**

Spanish

-2.4

Vietnamese

**OCRBench v2 subset  ·  official task score**

**+2.6**

**+2.2**

-2.4

Full-page OCR (EN)

-4.0

Full-page OCR (CN)

**+13.6**

Text spotting (EN)

**+14.0**

Text grounding (EN)

**+7.0**

Text counting (EN)

Primary score

**Figure 7 Primary scores on all 35 tasks.** Each row shows the scores of both OpenOCRv2 pipelines and other dedicated OCR systems on one task. The number on the right is the margin of OpenOCRv2 AR over the strongest baseline on that task.

transcriptions must match the ground truth one by one, as Surya does with 81.20 NSES and 15.93 Hmean. OpenOCRv2 obtains both the highest NSES and the highest Hmean.

Figure 9 shows one test image from each dataset. OpenOCRv2 AR separates adjacent words on posters and signs, reads the small labels of a floor plan, and finds place names on a historical map on which the three baselines return no correct region. The baselines often locate a text line but merge its words into one region or misread a few characters, which the end-to-end protocol counts as errors.

### 4.4 Multi-Scene and Multilingual Reading on CC-OCR

In the dedicated OCR comparison, OpenOCRv2 is the only system that is strong on both CC-OCR tracks (Table 7). PP-OCRv6 Medium comes close on the multi-scene track and OpenOCR-MLT on the multilingual track, but each trails AR by more than 11 points on the other track. The gap widens under the metrics that weight every image equally, and on the multilingual track AR exceeds OpenOCR-MLT by 6.2 points in Macro F1 and 10.0 points in NSES. At the subset level, AR leads the curved and inverse scene text of TotalText and InverseText and the web images of ugc\_laion, and it obtains the highest NSES on 11 of the 13 multi-scene subsets and on all ten languages. Appendix C reports every subset.

**Table 6** ICDAR Series Benchmark under the unified lexicon-free end-to-end protocol. Parentheses give image counts. MapText denotes the TW25 test subset. NSES uses 496 eligible images for ICDAR 2015 and all images in the other datasets.

Model ICDAR 2013 (233) ICDAR 2015 (500) SROIE (360) HierText (1634) MapText (166)

Hmean NSES Hmean NSES Hmean NSES Hmean NSES Hmean NSES

OpenOCRv2 AR 77.88 61.08 **96.91** **94.58** **79.19** **98.99** **44.72** **94.90** **17.49** **54.96** OpenOCRv2 CTC 96.82 60.88 94.29 77.02 98.81 44.45 94.50 17.10 54.08 **78.10**

OpenOCR-MLT 70.86 90.61 90.80 63.77 96.51 30.80 91.46 11.08 31.81 **61.64** OpenOCR 76.32 93.32 49.65 86.05 60.90 96.85 32.20 83.03 2.28 8.72 PP-OCRv6 Medium 62.21 94.78 31.02 90.51 78.49 98.86 34.03 91.17 17.27 38.21 Surya 6.30 77.37 2.75 70.74 65.19 98.59 3.64 86.92 1.76 23.82 docTR 49.41 73.67 31.75 72.83 71.94 98.43 34.89 83.41 0.00 0.00 EasyOCR 50.76 85.07 26.12 71.45 26.87 83.63 16.72 71.06 2.06 20.12 CnOCR 58.65 85.81 25.72 59.20 37.09 88.81 27.64 68.01 0.41 3.62 Tesseract 11.90 55.35 2.52 40.97 20.45 88.13 28.55 64.03 0.00 6.92

OpenOCRv2 AR OpenOCRv2 CTC

OpenOCR-MLT OpenOCR

**ICDAR 2013** a

**ICDAR 2015** b

Recall

## HierText

**MapText  (axes to 30)** e

## d

20 40 60 80

5 10 15 20 25

20

50

10

25

Recall

PP-OCRv6 Medium Surya

docTR EasyOCR

CnOCR Tesseract

## SROIE

## c

Recall

Recall

## Coverage vs. localized accuracy

## f

60

**OpenOCRv2 AR, CTC**

OpenOCR-MLT

OpenOCR PP-OCRv6

docTR

CnOCR

EasyOCR

Surya

Tesseract

Recall

NSES, suite mean

**Figure 8 End-to-end precision and recall on the ICDAR Series Benchmark.** (a) to (e) Precision against recall on the five datasets, with grey curves of constant Hmean. (f) Benchmark-level Hmean against NSES.

### 4.5 Recognition and Localization Tasks on OCRBench v2

OpenOCRv2 leads five of the seven OCRBench v2 tasks in the dedicated OCR comparison (Table 8). The largest margins appear on text spotting, grounding, and counting, where both pipelines exceed every baseline by 7 to 14 points. These tasks depend on finding every word in the image, so they reflect the same recall

Correct location and transcription Correct location, wrong transcription No matching ground truth

**OpenOCRv2 AR**

## OpenOCR-MLT

**Hmean 1.00  ·  8/8 matched**

Hmean 0.88  ·  7/8 matched

**Hmean 1.00  ·  8/8 matched**

Hmean 0.57  ·  4/8 matched

**Hmean 0.92  ·  28/31 matched**

Hmean 0.47  ·  14/31 matched

**Hmean 0.96  ·  41/42 matched**

Hmean 0.38  ·  14/42 matched

**Hmean 0.35  ·  8/20 matched**

Hmean 0.00  ·  0/20 matched

**PP-OCRv6 Medium**

## OpenOCR

Hmean 0.62  ·  5/8 matched

Hmean 0.60  ·  6/8 matched

Hmean 0.74  ·  7/8 matched

Hmean 0.29  ·  2/8 matched

Hmean 0.71  ·  22/31 matched

Hmean 0.43  ·  13/31 matched

Hmean 0.28  ·  19/42 matched

Hmean 0.36  ·  12/42 matched

Hmean 0.00  ·  0/20 matched

Hmean 0.00  ·  0/20 matched

**Figure 9 Qualitative comparison on the ICDAR Series Benchmark.** Each row shows the same crop of one test image with the regions predicted by OpenOCRv2 AR and the three baselines with the highest Hmean on this benchmark. Colors follow the end-to-end matching rule. The text under each image gives the Hmean of the full image and the number of matched ground-truth regions.

**Table 7** CC-OCR text reading tracks. Micro F1 and Macro F1 are official subset scores averaged equally within each track. NSES averages eligible images. The multi-scene track has 13 subsets and the multilingual track has ten.

Model Multi-scene (2,750 images) Multilingual (1,500 images)

Micro F1 Macro F1 NSES Micro F1 Macro F1 NSES

OpenOCRv2 AR **77.45** **77.53** **91.12** **78.98** **74.66** **90.62** OpenOCRv2 CTC 76.43 76.30 90.30 77.16 73.62 89.71

OpenOCR-MLT 66.06 64.29 77.08 78.80 68.42 80.63 OpenOCR 66.04 64.43 80.91 42.20 40.45 60.24 PP-OCRv6 Medium 76.02 74.62 80.74 56.82 52.52 65.01 Surya 58.95 58.43 63.42 67.05 53.47 73.85 docTR 41.58 38.16 52.87 35.47 30.74 50.73 EasyOCR 33.10 30.41 49.31 45.95 48.21 71.06 CnOCR 43.67 41.04 58.57 28.62 26.73 50.10 Tesseract 26.44 23.40 37.67 22.37 21.42 52.52

advantage as the ICDAR results. AR also leads crop recognition, which isolates the recognizer, and region recognition.

**Table 8** Official task scores on the OCRBench v2 Subset. Parentheses give sample counts. Crop recognition uses supplied text crops without detection. Region recognition first extracts the region specified in the question. The mean averages the 2,000 sample scores.

Crop rec. Region rec. Page OCR Page OCR Spotting Grounding Counting Mean Model EN (800) EN (200) EN (200) CN (200) EN (200) EN (200) EN (200) (2,000)

OpenOCRv2 AR 79.11 66.52 87.17 **78.13** **65.54** **64.23** **52.96** **72.80** OpenOCRv2 CTC 74.25 65.48 79.60 65.75 62.89 52.80 71.16 **88.10**

OpenOCR-MLT 75.50 32.87 42.09 64.34 50.67 35.78 71.47 59.92 OpenOCR 62.50 46.32 70.21 70.20 41.38 31.37 59.58 56.91 PP-OCRv6 Medium 72.75 63.33 45.40 38.97 80.14 67.09 **81.50** **70.55** Surya 57.38 56.86 79.00 59.29 11.96 18.90 72.66 52.82 docTR 52.13 49.66 75.51 14.97 25.93 32.96 50.05 45.76 EasyOCR 31.00 46.48 61.84 47.27 24.89 21.47 76.62 40.26 CnOCR 32.00 31.88 61.07 59.96 23.24 18.11 45.05 36.73 Tesseract 31.13 50.40 65.88 22.28 3.76 4.01 60.69 33.15

### 4.6 Autoregressive and CTC Recognition

The two recognizers trade accuracy for size (Figure 10). AR scores higher on 24 of the 35 tasks, and its largest gains, 4 to 8 points, appear on handwriting, inverse scene text, and languages such as Russian and Arabic, where autoregressive decoding conditions each character on the characters already read. With 22.0M parameters, CTC differs from the 36.7M-parameter AR recognizer by less than one point on 21 tasks and decodes in a single forward pass. Figure 10b shows where the size difference comes from. Both recognizers spend 16.8M parameters on the visual encoder, and the token embedding and output projection of the AR decoder add 15.1M for the multilingual vocabulary. With the 9.4M detector, the CTC pipeline has 31.4M parameters, fewer than the 34.5M of PP-OCRv6 Medium \[20\], and it still exceeds PP-OCRv6 Medium on all three overall scores.

## a

**AR higher on 24 tasks**

8

2

-2

## b

**36.7M**

15.1

**22.0M**

5.1

4.7

**CTC higher on 11 tasks**

16.8

16.8

Rec-AR Rec-CTC

Vocabulary layers Decoder / pooling Visual encoder

**Figure 10 Autoregressive and CTC recognition.** (a) Difference between the primary scores of the AR and CTC pipelines on the 35 tasks. (b) Parameters of the two recognizers by component.

### 4.7 Inference Speed

Table 9 reports the latency of both OpenOCRv2 pipelines and the eight dedicated OCR systems. On the RTX 3090, the CTC pipeline takes 256.39 ms per image, compared with 452.88 ms for AR, reducing latency by 43.4%. This corresponds to 3.90 and 2.21 images per second, respectively, with detection, crop extraction, recognition, and output conversion included. In a separate FP32 measurement on the same 340 images, the shared OpenOCRv2 detector averages 153.16 ms per image on an RTX 3090. This interval includes image preprocessing, device transfers, detector inference, and polygon decoding.

**Table 9** Mean inference latency in milliseconds on an NVIDIA RTX 3090 GPU and an Intel Xeon Gold 6326 CPU. Params denotes the total detector and recognizer parameters in millions. Detection and recognition use 340 images, and crop recognition uses 100 text crops. Each latency averages three timed passes after warm-up. Bold marks the lowest latency in each column, and / denotes an unavailable value.

Detection + recognition Crop recognition

Model Params (M) GPU CPU GPU CPU

OpenOCRv2 AR 46.02 452.88 3464.19 22.87 45.86 OpenOCRv2 CTC 31.34 256.39 3117.65 10.31 33.83

OpenOCR-MLT 63.18 2262.02 14541.42 28.28 77.24 OpenOCR 24.09 139.64 3598.03 9.21 45.56 PP-OCRv6 Medium 34.60 902.26 1285.49 98.39 24.75 Surya 757.85 1351.97 18620.93 117.02 782.91 docTR 41.22 75.54 1056.47 2.34 11.28 EasyOCR / 329.09 3112.35 5.57 8.51 CnOCR 6.13 201.46 361.62 33.25 2.73 Tesseract / / 893.98 / 17.27

For supplied text crops, CTC takes 10.31 ms on GPU and 33.83 ms on CPU, compared with 22.87 and 45.86 ms for AR. CTC reduces recognition latency by 54.9% on GPU and 26.2% on CPU. CTC thus offers a smaller, faster recognizer, while AR achieves higher overall accuracy. Appendix D provides the latency for each benchmark and the detailed runtime settings.

### 4.8 Comparison with VLMs

We compare both OpenOCRv2 pipelines and the dedicated OCR baseline PP-OCRv6 Medium with seven VLMs on the same three benchmark splits. We use each model’s released weights and score its outputs with the evaluators in Section 4.1. The VLMs receive task-specific prompts for recognition and localization. We also measure single-image latency on an RTX 3090 using the same 340 images as in Table 9. Qwen4-35B-A3B was evaluated for accuracy using a separate hardware configuration, so its latency is unavailable under the common timing protocol on a single NVIDIA RTX 3090. Appendix E gives the prompts, task settings, and detailed results.

**Table 10** Accuracy and detection plus recognition latency on the three public benchmarks. All scores range from 0 to 100. Latency is the mean for 340 images on a single NVIDIA RTX 3090. Bold marks the best available value in each column. / denotes an unavailable value.

Model ICDAR Series CC-OCR OCRBench v2 Subset GPU latency

Hmean NSES Micro F1 NSES Task mean NSES (ms/image)

OpenOCRv2 AR 56.07 90.94 72.80 89.11 452.88 **93.22** **78.11** OpenOCRv2 CTC 55.51 92.86 76.75 90.09 71.16 88.62 **256.39** PP-OCRv6 Medium \[20\] 44.60 89.26 67.67 75.19 67.09 86.75 902.26

/ Qwen4-35B-A3B \[76\] 59.25 92.08 76.35 71.36 **92.30** **89.93**

HunyuanOCR-1.5 \[13\] 91.62 68.11 88.23 74.76 87.93 14047.74 **60.89** PaddleOCR-VL-1.8 \[77\] 44.52 84.67 68.34 85.21 71.52 87.41 13668.77 / / / / MiniCPM-OCR 1.0 \[78\] 76.16 85.77 28264.42 OvisOCR3 \[14\] 45.07 88.78 62.56 86.71 87.33 36539.23 **76.08** Xiaomi-OCR-0 \[12\] 2.84 61.53 77.66 85.66 55.29 88.13 44062.07 Qianfan-OCR \[79\] 6.31 63.92 51.73 89.08 57.29 84.39 26570.27

OpenOCRv2 AR achieves the highest CC-OCR Micro F1 at 78.11 and the highest ICDAR Series NSES at 93.22. The AR and CTC pipelines take 452.88 ms and 256.39 ms per image, respectively. Among VLMs, PaddleOCR-VL-1.8 has the lowest measured VLM latency at 13.67 s per image. AR and CTC process images at 30.2 and 53.3 times its rate, respectively. The two pipelines return text regions and transcriptions with 46.02M and 31.34M parameters. Their compact detector and recognizer suit applications with tight memory and latency budgets. The larger language decoders and sequential output generation of the VLMs make low-latency deployment more demanding on resource-constrained edge devices.

## 5 Open-Source Toolkit

OpenOCRv2 is released in the OpenOCR toolkit \[18\] at `https://github.com/Topdu/OpenOCR`, and the evaluated detector and recognizers are hosted at `https://huggingface.co/Yesianrohn/OpenOCRv2`. Each model bundle contains the architecture and preprocessing configurations, the character dictionary, and, for the detector, the contour basis, so the weights work as complete components.

The inference interface supports full-image OCR, text detection alone, and recognition of supplied crops. Each recognized region keeps its polygon and confidence alongside its transcription, so an application can use the text alone or keep the spatial information for document processing. AR and CTC share one recognition interface, so an application switches the recognizer without other changes, and batch processing groups crops of compatible shapes and returns the results in their original order.

The training configurations and dataset interfaces support adaptation to new domains. A user can fine-tune recognition on new crop and transcription pairs or detection on domain-specific polygons, and the two tasks adapt separately. The toolkit also provides Python inference and model export for local execution on CPU and CUDA, where CTC exports as a single forward graph and AR exports visual encoding and the decoding step separately.

## 6 Related Work

Detection methods have progressed from direct box prediction \[21, 80\] *Text detection and recognition.* to segmentation-based localization \[22, 81–84\]. Compact contour representations model irregular text geometry \[23, 26, 85\], and Transformer-based detectors formulate localization as instance prediction \[86, 87\]. Recognition has developed from recurrent visual models with CTC \[30, 33, 70\] to rectification, attention, and visual Transformers \[31, 34, 88–92\]. Character relationship modeling and contextual parallel decoding combine visual and linguistic evidence \[32, 36\], and SVTRv2 \[35\] shows that a strong visual encoder makes CTC competitive. Text spotters such as Mask TextSpotter \[93\], SPTSv2 \[94\], SwinTextSpotter v2 \[95\], TSDT \[28\], OmniParser V2 \[96\], LRANet++ \[97\] and SPaTS \[98\] connect localization and recognition in one model, whereas OpenOCRv2 keeps the two tasks as independently configurable components.

Synthetic datasets such as MJSynth \[99\] and SynthText enable large-scale training *Training data for OCR.* with controlled text content and appearance \[100\]. COCO-Text \[48\], TextOCR \[58\], and Union14M \[61\] broaden the coverage of text in real images, and Total-Text \[65\], CTW1500 \[101\], MLT2019 \[60\], LSVT \[51\], and ReCTS \[55\] add curved, multilingual, and Chinese scene text with different annotation units and polygon conventions. Recent work studies diffusion-based synthesis \[102, 103\], realistic rendering \[104, 105\], and self-evolving annotation \[106\]. Our data engine labels real unlabeled images with several annotators and builds the supervision of each task from their agreement.

## 7 Conclusion

Building on OpenOCR, OpenOCRv2 further advances the performance of general OCR through large-scale data construction, model integration and enhancement. Its data engine aligns heterogeneous annotations by text instance and builds separate supervision for localization and transcription. The detector adopts the low-rank contour design of Prism, while the AR and CTC recognizers build on the visual modeling of SVTR and SVTRv2. These models are further optimized to improve accuracy. The two pipelines outperform eight dedicated OCR systems on multiple public benchmarks, maintaining high accuracy across scene text, documents, and multilingual text. The released models and the modular toolkit offer a solid foundation for application development, domain adaptation, and future OCR research.

## References

\[1\] Qixiang Ye and David Doermann. Text detection and recognition in imagery: A survey. *IEEE Trans. Pattern Anal.* *Mach. Intell.*, 37(7):1480–1500, 2015.

\[2\] Shangbang Long, Xin He, and Cong Yao. Scene text detection and recognition: The deep learning era. *Int. J. Comput.* *Vis.*, 129(1):161–184, 2021.

\[3\] Zhiheng Li, Zongyang Ma, Jiaxian Chen, Cheng Cui, Yi Liu, Ziqi Zhang, Chunfeng Yuan, Bing Li, Xiang Bai, and Weiming Hu. OCR in the foundation model era: From specialist models to unified models. *arXiv preprint* *arXiv:2611.04874*, 2026.

\[4\] Shuai Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Sibo Song, Kai Dang, Peng Wang, Shijie Wang, Jun Tang, et al. Qwen2.5-VL technical report. *arXiv preprint arXiv:2502.13923*, 2025.

\[5\] Hunyuan Vision Team, Pengyuan Lyu, Xingyu Wan, Gengluo Li, Shangpin Peng, Weinong Wang, Liang Wu, Huawen Shen, Yu Zhou, Canhui Tang, et al. HunyuanOCR technical report. *arXiv preprint arXiv:2511.19575*, 2025.

\[6\] Qwen Team. Qwen3.5-omni technical report. *arXiv preprint arXiv:2604.15804*, 2026.

\[7\] Cheng Cui, Ting Sun, Suyin Liang, Tingquan Gao, Zelun Zhang, Jiaxuan Liu, Xueqing Wang, Changda Zhou, Hongen Liu, Manhui Lin, et al. PaddleOCR-VL: Boosting multilingual document parsing via a 0.9B ultra-compact vision-language model. *arXiv preprint arXiv:2510.14528*, 2025.

\[8\] Junbo Niu, Zheng Liu, Zhuangcheng Gu, Bin Wang, Linke Ouyang, Zhiyuan Zhao, Tao Chu, Tianyao He, Fan Wu, Qintong Zhang, et al. MinerU2.5: A decoupled vision-language model for efficient high-resolution document parsing. In *Annu. Meet. Assoc. Comput. Linguist., Industry Track*, pages 13–42, 2026.

\[9\] Yongkun Du, Zhineng Chen, Yazhen Xie, Weikang Bai, Hao Feng, Wei Shi, Yuchen Su, Can Huang, and Yu-Gang Jiang. UniRec-0.1B: Unified text and formula recognition with 0.1B parameters. In *Eur. Conf. Comput. Vis.*, pages 36–55, 2026.

\[10\] Hao Feng, Wei Shi, Ke Zhang, Xiang Fei, Lei Liao, Dingkang Yang, Yongkun Du, Xuecheng Wu, Jingqun Tang, Yang Liu, Hong Chen, and Can Huang. Dolphin-v2: Universal document parsing via scalable anchor prompting. *arXiv preprint arXiv:2602.05384*, 2026.

\[11\] Yuliang Liu, Zhang Li, Ziyang Zhang, Shuo Zhang, Qiang Liu, Jiajun Song, Zidun Guo, Xinhan Wang, Handong Zheng, Yang Liu, et al. MonkeyOCRv2: A Visual-Text Foundation Model for Document AI. *arXiv preprint* *arXiv:2607.11562*, 2026.

\[12\] Xin Chen, Anan Du, Feng Feng, Pei Fu, Jian Luan, Longwei Xu, Shaojie Zhang, Hang Li, Heng Qu, and Cheng Tan. Xiaomi-OCR-0 technical report. *arXiv preprint arXiv:2609.36136*, 2026.

\[13\] Gengluo Li, Xingyu Wan, Shangpin Peng, Weinong Wang, Hao Feng, Yongkun Du, Binghong Wu, Zheng Ruan, Zhiqiong Lu, Liang Wu, Pengyuan Lyu, Huawen Shen, Zibin Lin, Shijing Hu, Jieneng Yang, Hongbing Wen, Guanghua Yu, Hong Liu, Bochao Wang, Can Ma, Han Hu, Chengquan Zhang, and Yu Zhou. HunyuanOCR-1.5: Making lightweight OCR VLMs faster and better. *arXiv preprint arXiv:2607.04884*, 2026.

\[14\] Yu Xia, Yinglun Li, Yuhui Chen, Jinlong Huang, Yuyang Wanyan, Shengze Shi, Yifei Song, Yue Duan, Shubo Lin, Jianshan Zhao, et al. OvisOCR3 technical report. *arXiv preprint arXiv:2610.33066*, 2026.

\[15\] Yuning Du, Chenxia Li, Ruoyu Guo, Xiaoting Yin, Weiwei Liu, Jun Zhou, Yifan Bai, Zilin Yu, Yehua Yang, Qingqing Dang, and Haoshuang Wang. PP-OCR: A practical ultra lightweight OCR system. *arXiv preprint arXiv:2009.09941*, 2020.

\[16\] Chenxia Li, Weiwei Liu, Ruoyu Guo, Xiaoting Yin, Kaitao Jiang, Yongkun Du, Yuning Du, Lingfeng Zhu, Baohua Lai, Xiaoguang Hu, Dianhai Yu, and Yanjun Ma. PP-OCRv3: More attempts for the improvement of ultra lightweight OCR system. *arXiv preprint arXiv:2206.03001*, 2022.

\[17\] Zhanghui Kuang, Hongbin Sun, Zhizhong Li, Xiaoyu Yue, Tsui Hin Lin, Jianyong Chen, Huaqiang Wei, Yiqin Zhu, Tong Gao, Wenwei Zhang, Kai Chen, Wayne Zhang, and Dahua Lin. MMOCR: A comprehensive toolbox for text detection, recognition and understanding. In *ACM Int. Conf. Multimedia*, pages 3791–3794, 2021.

\[18\] OpenOCR Team. OpenOCR: An open-source toolkit for general-OCR research and applications. Open-source software, 2026. URL `https://github.com/Topdu/OpenOCR`.

\[19\] Cheng Cui, Yubo Zhang, Ting Sun, Xueqing Wang, Hongen Liu, Manhui Lin, Yue Zhang, Tingquan Gao, Changda Zhou, Jiaxuan Liu, Zelun Zhang, Jing Zhang, Jun Zhang, and Yi Liu. PP-OCRv5: A specialized 5M-parameter model rivaling billion-parameter vision-language models on OCR tasks. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 2467–2476, 2026.

\[20\] Yubo Zhang, Xueqing Wang, Manhui Lin, Yue Zhang, Penglongyi Deng, Ting Sun, Tingquan Gao, Zelun Zhang, Jiaxuan Liu, Changda Zhou, et al. PP-OCRv6: From 1.5M to 34.5M parameters, surpassing billion-scale VLMs on OCR tasks. *arXiv preprint arXiv:2606.13108*, 2026.

\[21\] Xinyu Zhou, Cong Yao, He Wen, Yuzhi Wang, Shuchang Zhou, Weiran He, and Jiajun Liang. EAST: An efficient and accurate scene text detector. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 5551–5560, 2017.

\[22\] Minghui Liao, Zhaoyi Wan, Cong Yao, Kai Chen, and Xiang Bai. Real-time scene text detection with differentiable binarization. In *AAAI*, volume 34, pages 11474–11481, 2020.

\[23\] Yuliang Liu, Hao Chen, Chunhua Shen, Tong He, Lianwen Jin, and Liangwei Wang. ABCNet: Real-time scene text spotting with adaptive Bezier-curve network. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 9809–9818, 2020.

\[24\] Zhiwen Shao, Yuchen Su, Yong Zhou, Fanrong Meng, Hancheng Zhu, Bing Liu, and Rui Yao. CT-Net: Arbitraryshaped text detection via contour transformer. *IEEE Trans. Circuits Syst. Video Technol.*, 34(3):1815–1826, 2024.

\[25\] Yuchen Su, Zhiwen Shao, Yong Zhou, Fanrong Meng, Hancheng Zhu, Bing Liu, and Rui Yao. TextDCT: Arbitraryshaped text detection via discrete cosine transform mask. *IEEE Trans. Multimedia*, 25:5030–5042, 2023.

\[26\] Yuchen Su, Zhineng Chen, Zhiwen Shao, Yuning Du, Zhilong Ji, Jinfeng Bai, Yong Zhou, and Yu-Gang Jiang. LRANet: Towards accurate and efficient scene text detection with low-rank approximation network. In *AAAI*, volume 38, pages 4979–4987, 2024.

\[27\] Zhaolong Pan, Yuchen Su, Lina Tan, Peng Gao, Wei Wang, and Zhineng Chen. TextDCTv2: Scene text detection with patch-based discrete cosine transform representation. *IEEE Trans. Multimedia*, 28:5849–5862, 2026.

\[28\] Yuchen Su, Zhineng Chen, Yongkun Du, Zuxuan Wu, and Yu-Gang Jiang. Scene text spotting with decoupled transformer. *IEEE Trans. Multimedia*, 28:7476–7487, 2026.

\[29\] Yuchen Su, Xuesheng Wang, Zhilong Ji, Jinfeng Bai, Shijian Lu, and Zhineng Chen. Prism: Hierarchical text detection with minimalist design. *arXiv preprint arXiv:2611.26254*, 2026.

\[30\] Baoguang Shi, Xiang Bai, and Cong Yao. An end-to-end trainable neural network for image-based sequence recognition and its application to scene text recognition. *IEEE Trans. Pattern Anal. Mach. Intell.*, 39(11):2298–2304, 2017.

\[31\] Fenfen Sheng, Zhineng Chen, and Bo Xu. NRTR: A no-recurrence sequence-to-sequence model for scene text recognition. In *ICDAR*, pages 781–786, 2019.

\[32\] Shancheng Fang, Hongtao Xie, Yuxin Wang, Zhendong Mao, and Yongdong Zhang. Read like humans: Autonomous, bidirectional and iterative language modeling for scene text recognition. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 7098–7107, 2021.

\[33\] Yongkun Du, Zhineng Chen, Caiyan Jia, Xiaoting Yin, Tianlun Zheng, Chenxia Li, Yuning Du, and Yu-Gang Jiang. SVTR: Scene text recognition with a single visual model. In *ĲCAI*, pages 884–890, 2022.

\[34\] Darwin Bautista and Rowel Atienza. Scene text recognition with permuted autoregressive sequence models. In *Eur.* *Conf. Comput. Vis.*, pages 178–196, 2022.

\[35\] Yongkun Du, Zhineng Chen, Hongtao Xie, Caiyan Jia, and Yu-Gang Jiang. SVTRv2: CTC beats encoder-decoder models in scene text recognition. In *Int. Conf. Comput. Vis.*, pages 20147–20156, 2025.

\[36\] Yongkun Du, Zhineng Chen, Caiyan Jia, Xiaoting Yin, Chenxia Li, Yuning Du, and Yu-Gang Jiang. Context perception parallel decoder for scene text recognition. *IEEE Trans. Pattern Anal. Mach. Intell.*, 47(6):4668–4683, 2025.

\[37\] Yongkun Du, Zhineng Chen, Yuchen Su, Caiyan Jia, and Yu-Gang Jiang. Instruction-guided scene text recognition. *IEEE Trans. Pattern Anal. Mach. Intell.*, 47(4):2723–2738, 2025.

\[38\] Dimosthenis Karatzas, Faisal Shafait, Seiichi Uchida, Masakazu Iwamura, Lluis Gomez i Bigorda, Sergi Robles Mestre, Joan Mas, David Fernandez Mota, Jon Almazan Almazan, and Lluis Pere de las Heras. ICDAR 2013 robust reading competition. In *ICDAR*, pages 1484–1493, 2013.

\[39\] Cong Yao, Jianan Wu, Xinyu Zhou, Chi Zhang, Shuchang Zhou, Zhimin Cao, and Qi Yin. Incidental scene text understanding: Recent progresses on ICDAR 2015 robust reading competition challenge 4. *arXiv preprint* *arXiv:1511.09207*, 2015.

\[40\] Zheng Huang, Kai Chen, Jianhua He, Xiang Bai, Dimosthenis Karatzas, Shijian Lu, and C. V. Jawahar. ICDAR2019 competition on scanned receipt OCR and information extraction. In *ICDAR*, pages 1516–1520, 2019.

\[41\] Shangbang Long, Siyang Qin, Dmitry Panteleev, Alessandro Bissacco, Yasuhisa Fujii, and Michalis Raptis. ICDAR 2023 competition on hierarchical text detection and recognition. In *ICDAR*, pages 483–497, 2023.

\[42\] ICDAR 2025 MapText Competition. ICDAR 2025 MapText competition: Task definitions, 2025. URL https: //rrc.cvc.uab.es/?ch=32&com=tasks.

\[43\] Zhibo Yang, Jun Tang, Zhaohai Li, Pengfei Wang, Jianqiang Wan, Humen Zhong, Xuejing Liu, Mingkun Yang, Peng Wang, Shuai Bai, Lianwen Jin, and Junyang Lin. CC-OCR: A comprehensive and challenging OCR benchmark for evaluating large multimodal models in literacy. In *Int. Conf. Comput. Vis.*, pages 21744–21754, 2025.

\[44\] Ling Fu, Zhebin Kuang, Jiajun Song, Mingxin Huang, Biao Yang, Yuzhe Li, Linghao Zhu, Qidi Luo, Xinyu Wang, Hao Lu, Zhang Li, Guozhi Tang, Bin Shan, Chunhui Lin, Qi Liu, Binghong Wu, Hao Feng, Hao Liu, Can Huang, Jingqun Tang, Wei Chen, Lianwen Jin, Yuliang Liu, and Xiang Bai. OCRBench v2: An improved benchmark for evaluating large multimodal models on visual text localization and reasoning. In *Adv. Neural Inform. Process. Syst.*, volume 38, pages 107930–107981, 2025.

\[45\] Christoph Schuhmann, Romain Beaumont, Richard Vencu, Cade Gordon, Ross Wightman, Mehdi Cherti, Theo Coombes, Aarush Katta, Clayton Mullis, Mitchell Wortsman, Patrick Schramowski, Srivatsa Kundurthy, Katherine Crowson, Ludwig Schmidt, Robert Kaczmarczyk, and Jenia Jitsev. LAION-5B: An open large-scale dataset for training next generation image-text models. In *Adv. Neural Inform. Process. Syst.*, volume 35, pages 25278–25294, 2022.

\[46\] Xingsong Ye, Yongkun Du, Jiaxin Zhang, Zhixian Li, Chong Sun, Chen Li, Jing Lyu, Lianwen Jin, and Zhineng Chen. All-in-one multilingual scene text recognition with script-aware mixture-of-experts. In *AAAI*, volume 41, 2027.

\[47\] Chee Kheng Chng, Yuliang Liu, Yipeng Sun, Chun Chet Ng, Canjie Luo, Zihan Ni, ChuanMing Fang, Shuaitao Zhang, Junyu Han, Errui Ding, Jingtuo Liu, Dimosthenis Karatzas, Chee Seng Chan, and Lianwen Jin. ICDAR2019

robust reading challenge on arbitrary-shaped text – RRC-ArT. In *ICDAR*, pages 1571–1576, 2019.

\[48\] Andreas Veit, Tomas Matera, Lukas Neumann, Jiri Matas, and Serge Belongie. COCO-Text: Dataset and benchmark for text detection and recognition in natural images. *arXiv preprint arXiv:1601.07140*, 2016.

\[49\] Tai-Ling Yuan, Zhe Zhu, Kun Xu, Cheng-Jun Li, Tai-Jiang Mu, and Shi-Min Hu. A large Chinese text dataset in the wild. *J. Comput. Sci. Technol.*, 34(3):509–521, 2019.

\[50\] Shangbang Long, Siyang Qin, Dmitry Panteleev, Alessandro Bissacco, Yasuhisa Fujii, and Michalis Raptis. Towards end-to-end unified scene text detection and layout analysis. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 1049–1059, 2022.

\[51\] Yipeng Sun, Zihan Ni, Chee-Kheng Chng, Yuliang Liu, Canjie Luo, Chun Chet Ng, Junyu Han, Errui Ding, Jingtuo Liu, Dimosthenis Karatzas, Chee Seng Chan, and Lianwen Jin. ICDAR 2019 competition on large-scale street view text with partial labeling – RRC-LSVT. In *ICDAR*, pages 1557–1562, 2019.

\[52\] Mengchao He, Yuliang Liu, Zhibo Yang, Sheng Zhang, Canjie Luo, Feiyu Gao, Qi Zheng, Yongpan Wang, Xin Zhang, and Lianwen Jin. ICPR2018 contest on robust reading for multi-type web images. In *Int. Conf. Pattern Recog.*, pages 7–12, 2018.

\[53\] Ilya Krylov, Sergei Nosov, and Vladislav Sovrasov. Open Images V5 text annotation and yet another mask text spotter. In *Asian Conf. Mach. Learn.*, pages 379–389, 2021.

\[54\] Baoguang Shi, Cong Yao, Minghui Liao, Mingkun Yang, Pei Xu, Linyan Cui, Serge Belongie, Shijian Lu, and Xiang Bai. ICDAR2017 competition on reading Chinese text in the wild (RCTW-17). In *ICDAR*, pages 1429–1434, 2017.

\[55\] Rui Zhang, Yongsheng Zhou, Qianyi Jiang, Qi Song, Nan Li, Kai Zhou, Lei Wang, Dong Wang, Minghui Liao, Mingkun Yang, Xiang Bai, Baoguang Shi, Dimosthenis Karatzas, Shijian Lu, and C. V. Jawahar. ICDAR 2019 robust reading challenge on reading Chinese text on signboard. In *ICDAR*, pages 1577–1581, 2019.

\[56\] Hesuo Zhang, Lingyu Liang, and Lianwen Jin. SCUT-HCCDoc: A new benchmark dataset of handwritten Chinese text in unconstrained camera-captured documents. *Pattern Recognition*, 108:107559, 2020.

\[57\] Chongsheng Zhang, Weiping Ding, Guowen Peng, Feifei Fu, and Wei Wang. Street view text recognition with deep learning for urban scene understanding in intelligent transportation systems. *IEEE Trans. Intell. Transp. Syst.*, 22(7): 4727–4743, 2021.

\[58\] Amanpreet Singh, Guan Pang, Mandy Toh, Jing Huang, Wojciech Galuba, and Tal Hassner. TextOCR: Towards large-scale end-to-end reasoning for arbitrary-shaped scene text. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 8802–8812, 2021.

\[59\] Ying Zhang, Lionel Gueguen, Ilya Zharkov, Peter Zhang, Keith Seifert, and Ben Kadlec. Uber-Text: A large-scale dataset for optical character recognition from street-level imagery. In *CVPR Scene Understanding Workshop (SUNw)*, 2017.

\[60\] Nibal Nayef, Yash Patel, Michal Busta, Pinaki Nath Chowdhury, Dimosthenis Karatzas, Wafa Khlif, Jiri Matas, Umapada Pal, Jean-Christophe Burie, Cheng-lin Liu, and Jean-Marc Ogier. ICDAR2019 robust reading challenge on multi-lingual scene text detection and recognition – RRC-MLT-2019. In *ICDAR*, pages 1582–1587, 2019.

\[61\] Qing Jiang, Jiapeng Wang, Dezhi Peng, Chongyu Liu, and Lianwen Jin. Revisiting scene text recognition: A data perspective. In *Int. Conf. Comput. Vis.*, pages 20543–20554, 2023.

\[62\] Haiyang Yu, Jingye Chen, Bin Li, Jianqi Ma, Mengnan Guan, Xixi Xu, Xiaocong Wang, Shaobo Qu, and Xiangyang Xue. Benchmarking Chinese text recognition: Datasets, baselines, and an empirical study. *arXiv preprint arXiv:2112.15093*, 2021.

\[63\] Yian Zhao, Wenyu Lv, Shangliang Xu, Jinman Wei, Guanzhong Wang, Qingqing Dang, Yi Liu, and Jie Chen. DETRs beat YOLOs on real-time object detection. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 16965–16974, 2024.

\[64\] Xizhou Zhu, Han Hu, Stephen Lin, and Jifeng Dai. Deformable ConvNets v2: More deformable, better results. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 9308–9316, 2019.

\[65\] Chee Kheng Ch’ng and Chee Seng Chan. Total-Text: A comprehensive dataset for scene text detection and recognition. In *ICDAR*, pages 935–942, 2017.

\[66\] Zhuang Liu, Hanzi Mao, Chao-Yuan Wu, Christoph Feichtenhofer, Trevor Darrell, and Saining Xie. A ConvNet for the 2020s. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 11976–11986, 2022.

\[67\] Biao Zhang and Rico Sennrich. Root mean square layer normalization. In *Adv. Neural Inform. Process. Syst.*, volume 32, pages 12381–12392, 2019.

\[68\] Noam Shazeer. GLU variants improve transformer. *arXiv preprint arXiv:2002.05202*, 2020.

\[69\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. RoFormer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024.

\[70\] Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In *Int. Conf. Mach. Learn.*, pages 369–376, 2006.

\[71\] Datalab. Surya OCR. Open-source software, 2026. URL `https://github.com/datalab-to/surya`.

\[72\] Mindee. docTR: Document text recognition. Open-source software, 2026. URL `https://github.com/mindee/` doctr.

\[73\] Jaided AI. EasyOCR. Open-source software, 2026. URL `https://github.com/JaidedAI/EasyOCR`.

\[74\] Breezedeus. CnOCR. Open-source software, 2026. URL `https://github.com/breezedeus/CnOCR`.

URL `https://github.com/`

\[75\] Tesseract OCR Contributors. Tesseract OCR. Open-source software, 2026. tesseract-ocr/tesseract.

\[76\] Qwen Team. Qwen4-35B-A3B, December 2026. URL `https://huggingface.co/Qwen/Qwen4-35B-A3B`.

\[77\] Cheng Cui, Zhichao Liu, Yubo Zhang, Mengjie Wang, Jiyu Zhuang, Yizhan Huang, Changda Zhou, Yannian Fu, Qunyi Xie, Xiaolong Ma, Hongbin Zhang, Yi Yang, and Lei Jia. PaddleOCR-VL-1.8: Higher accuracy, faster inference and broader language coverage for document parsing. *arXiv preprint arXiv:2612.04209*, 2026.

\[78\] OpenBMB. MiniCPM-OCR 1.0. Hugging Face model card, 2026. URL `https://huggingface.co/openbmb/` MiniCPM-OCR-1.0.

\[79\] Daxiang Dong, Mingming Zheng, Dong Xu, Chunhua Luo, Bairong Zhuang, Yuxuan Li, Ruoyun He, Haoran Wang, Wenyu Zhang, Wenbo Wang, Yicheng Wang, Xue Xiong, Ayong Zheng, Xiaoying Zuo, Ziwei Ou, Jingnan Gu, Quanhao Guo, Jianmin Wu, Dawei Yin, and Dou Shen. Qianfan-OCR: A unified end-to-end model for document intelligence. *arXiv preprint arXiv:2603.13398*, 2026.

\[80\] Minghui Liao, Baoguang Shi, Xiang Bai, Xinggang Wang, and Wenyu Liu. TextBoxes: A fast text detector with a single deep neural network. In *AAAI*, volume 31, pages 4161–4167, 2017.

\[81\] Shangbang Long, Jiaqiang Ruan, Wenjie Zhang, Xin He, Wenhao Wu, and Cong Yao. TextSnake: A flexible representation for detecting text of arbitrary shapes. In *Eur. Conf. Comput. Vis.*, pages 20–36, 2018.

\[82\] Wenhai Wang, Enze Xie, Xiang Li, Wenbo Hou, Tong Lu, Gang Yu, and Shuai Shao. Shape robust text detection with progressive scale expansion network. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 9336–9345, 2019.

\[83\] Wenhai Wang, Enze Xie, Xiaoge Song, Yuhang Zang, Wenjia Wang, Tong Lu, Gang Yu, and Chunhua Shen. Efficient and accurate arbitrary-shaped text detection with pixel aggregation network. In *Int. Conf. Comput. Vis.*, pages 8440–8449, 2019.

\[84\] Youngmin Baek, Bado Lee, Dongyoon Han, Sangdoo Yun, and Hwalsuk Lee. Character region awareness for text detection. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 9365–9374, 2019.

\[85\] Yiqin Zhu, Jianyong Chen, Lingyu Liang, Zhanghui Kuang, Lianwen Jin, and Wayne Zhang. Fourier contour embedding for arbitrary-shaped text detection. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 3123–3131, 2021.

\[86\] Xiang Zhang, Yongwen Su, Subarna Tripathi, and Zhuowen Tu. Text spotting transformers. In *IEEE Conf. Comput.* *Vis. Pattern Recog.*, pages 9519–9528, 2022.

\[87\] Maoyuan Ye, Jing Zhang, Shanshan Zhao, Juhua Liu, Bo Du, and Dacheng Tao. DPText-DETR: Towards better scene text detection with dynamic points in transformer. In *AAAI*, volume 37, pages 3241–3249, 2023.

\[88\] Baoguang Shi, Xinggang Wang, Pengyuan Lyu, Cong Yao, and Xiang Bai. Robust scene text recognition with automatic rectification. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 4168–4176, 2016.

\[89\] Minghao Li, Tengchao Lv, Jingye Chen, Lei Cui, Yijuan Lu, Dinei Florencio, Cha Zhang, Zhoujun Li, and Furu Wei. TrOCR: Transformer-based optical character recognition with pre-trained models. In *AAAI*, volume 37, pages 13094–13102, 2023.

\[90\] Zhi Qiao, Yu Zhou, Dongbao Yang, Yucan Zhou, and Weiping Wang. Seed: Semantics enhanced encoder-decoder framework for scene text recognition. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 13528–13537, 2020.

\[91\] Xiaomeng Yang, Zhi Qiao, and Yu Zhou. Ipad: iterative, parallel, and diffusion-based network for scene text recognition. *Int. J. Comput. Vis.*, 133(8):5589–5609, 2025.

\[92\] Tongkun Guan, Wei Shen, and Xiaokang Yang. Ccdplus: Towards accurate character to character distillation for text recognition. *IEEE Trans. Pattern Anal. Mach. Intell.*, 47(5):3546–3562, 2025.

\[93\] Pengyuan Lyu, Minghui Liao, Cong Yao, Wenhao Wu, and Xiang Bai. Mask TextSpotter: An end-to-end trainable neural network for spotting text with arbitrary shapes. In *Eur. Conf. Comput. Vis.*, pages 67–83, 2018.

\[94\] Yuliang Liu, Jiaxin Zhang, Dezhi Peng, Mingxin Huang, Xinyu Wang, Jingqun Tang, Can Huang, Dahua Lin, Chunhua Shen, Xiang Bai, and Lianwen Jin. SPTS v2: Single-point scene text spotting. *IEEE Trans. Pattern Anal.* *Mach. Intell.*, 45(12):15665–15679, 2023.

\[95\] Mingxin Huang, Dezhi Peng, Hongliang Li, Zhenghao Peng, Chongyu Liu, Dahua Lin, Yuliang Liu, Xiang Bai, and Lianwen Jin. SwinTextSpotter v2: Towards better synergy for scene text spotting. *Int. J. Comput. Vis.*, 133(8): 5281–5301, 2025.

\[96\] Wenwen Yu, Zhibo Yang, Jianqiang Wan, Sibo Song, Jun Tang, Wenqing Cheng, Yuliang Liu, and Xiang Bai. OmniParser V2: Structured-Points-of-Thought for unified visual text parsing and its generality to multimodal large language models. *IEEE Trans. Pattern Anal. Mach. Intell.*, 48(8):9210–9227, 2026.

\[97\] Yuchen Su, Zhineng Chen, Yongkun Du, Zuxuan Wu, Hongtao Xie, and Yu-Gang Jiang. LRANet++: Low-rank approximation network for accurate and efficient text spotting. *IEEE Trans. Pattern Anal. Mach. Intell.*, 48(5):5620–5638, 2026.

\[98\] Rui Tang, Wentao Yang, Peirong Zhang, Yongxin Shi, Shun Zhang, Huiguo He, and Lianwen Jin. One patch is enough: Reinforcement-optimized visual token grounding for MLLM-based scene text spotting. In *ACM Int. Conf.* *Multimedia*, pages 9490–9499, 2026.

\[99\] Max Jaderberg, Karen Simonyan, Andrea Vedaldi, and Andrew Zisserman. Synthetic data and artificial neural networks for natural scene text recognition. In *Adv. Neural Inform. Process. Syst. Worksh. on Deep Learning*, 2014.

\[100\] Ankush Gupta, Andrea Vedaldi, and Andrew Zisserman. Synthetic data for text localisation in natural images. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 2315–2324, 2016.

\[101\] Yuliang Liu, Lianwen Jin, Shuaitao Zhang, Canjie Luo, and Sheng Zhang. Curved scene text detection via transverse and longitudinal sequence connection. *Pattern Recognition*, 90:337–345, 2019.

\[102\] Xingsong Ye, Yongkun Du, Yunbo Tao, and Zhineng Chen. TextSSR: Diffusion-based data synthesis for scene text recognition. In *Int. Conf. Comput. Vis.*, pages 17464–17473, 2025.

\[103\] Xingsong Ye, Yongkun Du, Jiaxin Zhang, Chong Sun, and Zhineng Chen. Real in, real out: What if we only use real data for scene text editing? In *Adv. Neural Inform. Process. Syst.*, 2026.

\[104\] Zhixian Li, Xingsong Ye, Yongkun Du, Yunyan Xiao, Yanglin Huang, Pinxuan Chen, Jiyu Zhuang, Cong Xu, and Zhineng Chen. FlowTranslator: Training-free in-image machine translation with flow-based editing. In *AAAI*, volume 41, 2027.

\[105\] Yazhen Xie, Xingsong Ye, and Zhineng Chen. Decompose radicals, then reward: Fine-grained inspection for accurate Chinese text rendering. *arXiv preprint arXiv:2609.37569*, 2026.

\[106\] Xingsong Ye, Yongkun Du, JiaXin Zhang, Chen Li, Jing Lyu, and Zhineng Chen. What’s wrong with synthetic data for scene text recognition? a strong synthetic engine with diverse simulations and self-evolution. In *IEEE Conf.* *Comput. Vis. Pattern Recog.*, pages 16645–16654, 2026.

\[107\] Yongkun Du, Miaomiao Zhao, Songlin Fan, Zhineng Chen, Caiyan Jia, and Yu-Gang Jiang. MDiff4STR: Mask diffusion model for scene text recognition. In *AAAI*, volume 40, pages 3705–3713, 2026.

\[108\] Tianlun Zheng, Zhineng Chen, Shancheng Fang, Hongtao Xie, and Yu-Gang Jiang. CDistNet: Perceiving multi-domain character distance for robust text recognition. *Int. J. Comput. Vis.*, 132(2):300–318, 2024.

\[109\] Yongkun Du, Zhineng Chen, Caiyan Jia, Xieping Gao, and Yu-Gang Jiang. Out of length text recognition with sub-string matching. In *AAAI*, volume 39, pages 2798–2806, 2025.

\[110\] Shi-Xue Zhang, Xiaobin Zhu, Jie-Bo Hou, Chang Liu, Chun Yang, Hongfa Wang, and Xu-Cheng Yin. Deep relational reasoning graph network for arbitrary shape text detection. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 9699–9708, 2020.

\[111\] Shi-Xue Zhang, Xiaobin Zhu, Chun Yang, Hongfa Wang, and Xu-Cheng Yin. Adaptive boundary proposal network for arbitrary shape text detection. In *Int. Conf. Comput. Vis.*, pages 1305–1314, 2021.

\[112\] Jingqun Tang, Wenqing Zhang, Hongye Liu, MingKun Yang, Bo Jiang, Guanglong Hu, and Xiang Bai. Few could be better than all: feature sampling and grouping for scene text detection. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 4563–4572, 2022.

\[113\] Shi-Xue Zhang, Xiaobin Zhu, Lei Chen, Jie-Bo Hou, and Xu-Cheng Yin. Arbitrary shape text detection via segmentation with probability maps. *IEEE Trans. Pattern Anal. Mach. Intell.*, 45(3):2736–2750, 2023.

\[114\] Minghui Liao, Zhisheng Zou, Zhaoyi Wan, Cong Yao, and Xiang Bai. Real-time scene text detection with differentiable binarization and adaptive scale fusion. *IEEE Trans. Pattern Anal. Mach. Intell.*, 45(1):919–931, 2023.

\[115\] Shi-Xue Zhang, Chun Yang, Xiaobin Zhu, and Xu-Cheng Yin. Arbitrary shape text detection via boundary transformer. *IEEE Trans. Multimedia*, 26:1747–1760, 2024.

\[116\] Xi Zhao, Wei Feng, Zheng Zhang, Jingjing Lv, Xin Zhu, Zhangang Lin, Jinghe Hu, and Jingping Shao. CBNet: A plug-and-play network for segmentation-based scene text detection. *Int. J. Comput. Vis.*, 132(8):3119–3138, 2024.

\[117\] Xu Han, Junyu Gao, Chuang Yang, Yuan Yuan, and Qi Wang. Spotlight text detector: spotlight on candidate regions like a camera. *IEEE Trans. Multimedia*, 27:1937–1949, 2025.

\[118\] Shi-Xue Zhang, Chun Yang, Xiaobin Zhu, Hongyang Zhou, Hongfa Wang, and Xu-Cheng Yin. Inverse-like antagonistic scene text spotting via reading-order estimation and dynamic sampling. *IEEE Trans. Image Process.*, 33: 825–839, 2024.

\[119\] Fangfang Wang, Yifeng Chen, Fei Wu, and Xi Li. TextRay: Contour-based geometric modeling for arbitrary-shaped scene text detection. In *ACM Int. Conf. Multimedia*, pages 111–119, 2020.

\[120\] Yuliang Liu, Chunhua Shen, Lianwen Jin, Tong He, Peng Chen, Chongyu Liu, and Hao Chen. ABCNet v2: Adaptive bezier-curve network for real-time end-to-end text spotting. *IEEE Trans. Pattern Anal. Mach. Intell.*, 44(11):8048–8064, 2022.

\[121\] Wei Wang, Yu Zhou, Jiahao Lv, Dayan Wu, Guoqing Zhao, Ning Jiang, and Weiping Wang. TPSNet: Reverse thinking of thin plate splines for arbitrary shape scene text representation. In *ACM Int. Conf. Multimedia*, pages 5014–5025, 2022.

\[122\] Maoyuan Ye, Jing Zhang, Shanshan Zhao, Juhua Liu, Tongliang Liu, Bo Du, and Dacheng Tao. DeepSolo: Let transformer decoder with explicit points solo for text spotting. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 19348–19357, 2023.

\[123\] Jianqiang Wan, Sibo Song, Wenwen Yu, Yuliang Liu, Wenqing Cheng, Fei Huang, Xiang Bai, Cong Yao, and Zhibo Yang. OmniParser: A unified framework for text spotting, key information extraction and table recognition. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 15641–15653, 2024.

\[124\] Min Liang, Jia-Wei Ma, Xiaobin Zhu, Jingyan Qin, and Xu-Cheng Yin. LayoutFormer: Hierarchical text detection towards scene text understanding. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 15665–15674, 2024.

\[125\] Wei Feng, Wenhao He, Fei Yin, Xu-Yao Zhang, and Cheng-Lin Liu. TextDragon: An end-to-end framework for arbitrary shaped text spotting. In *Int. Conf. Comput. Vis.*, pages 9076–9085, 2019.

\[126\] Liang Qiao, Ying Chen, Zhanzhan Cheng, Yunlu Xu, Yi Niu, Shiliang Pu, and Fei Wu. MANGO: A mask attention guided one-stage scene text spotter. In *AAAI*, volume 35, pages 2467–2476, 2021.

\[127\] Mingxin Huang, Yuliang Liu, Zhenghao Peng, Chongyu Liu, Dahua Lin, Shenggao Zhu, Nicholas Yuan, Kai Ding, and Lianwen Jin. SwinTextSpotter: Scene text spotting via better synergy between text detection and text recognition. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 4593–4603, 2022.

\[128\] Dezhi Peng, Xinyu Wang, Yuliang Liu, Jiaxin Zhang, Mingxin Huang, Songxuan Lai, Shenggao Zhu, Jing Li, Dahua Lin, Chunhua Shen, Xiang Bai, and Lianwen Jin. SPTS: Single-point text spotting. In *ACM Int. Conf. Multimedia*, pages 4272–4281, 2022.

\[129\] Shancheng Fang, Zhendong Mao, Hongtao Xie, Yuxin Wang, Chenggang Yan, and Yongdong Zhang. ABINet++: Autonomous, bidirectional and iterative language modeling for scene text spotting. *IEEE Trans. Pattern Anal. Mach.* *Intell.*, 45(6):7123–7141, 2023.

\[130\] Taeho Kil, Seonghyeon Kim, Sukmin Seo, Yoonsik Kim, and Daehee Kim. Towards unified scene text spotting based on sequence generation. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 15223–15232, 2023.

\[131\] Mingxin Huang, Jiaxin Zhang, Dezhi Peng, Hao Lu, Can Huang, Yuliang Liu, Xiang Bai, and Lianwen Jin. ESTextSpotter: Towards better scene text spotting with explicit synergy in transformer. In *Int. Conf. Comput. Vis.*, pages 19495–19505, 2023.

\[132\] Alloy Das, Sanket Biswas, Umapada Pal, Josep Lladós, and Saumik Bhattacharya. FastTextSpotter: A high-efficiency transformer for multilingual scene text spotting. In *Int. Conf. Pattern Recog.*, pages 135–150, 2025.

\[133\] Jiahao Lyu, Wei Wang, Dongbao Yang, Jinwen Zhong, and Yu Zhou. Arbitrary reading order scene text spotter with local semantics guidance. In *AAAI*, volume 39, pages 5919–5927, 2025.

\[134\] Yair Kittenplon, Inbal Lavi, Sharon Fogel, Yarin Bar, R. Manmatha, and Pietro Perona. Towards weakly-supervised text spotting using a multi-task transformer. In *IEEE Conf. Comput. Vis. Pattern Recog.*, pages 4604–4613, 2022.

\[135\] Chen Duan, Qianyi Jiang, Pei Fu, Jiamin Chen, Shengxi Li, Zining Wang, Shan Guo, and Junfeng Luo. InstructOCR: Instruction boosting scene text spotting. In *AAAI*, volume 39, pages 2807–2815, 2025.

\[136\] Minghui Liao, Guan Pang, Jing Huang, Tal Hassner, and Xiang Bai. Mask TextSpotter v3: Segmentation proposal network for robust scene text spotting. In *Eur. Conf. Comput. Vis.*, pages 706–722, 2020.

## A Acknowledgments

We especially thank Pinxuan Chen, Jiyu Zhuang, Jinzheng Li, Yuanjie Chen, and Yanzhang Cheng for their

contributions to data and infrastructure. And we sincerely thank every member of the OpenOCR team for

their dedication, participation, and contributions. This work would not have been possible without their

collective efforts and support.

## B Evaluation Protocol

The ICDAR Series Benchmark uses a unified lexicon-free end-to-end protocol. A prediction

*Primary metrics.*

is correct when its polygon IoU with a ground-truth region is strictly greater than 0*.*5 and the transcriptions

match under the common case-insensitive rule with boundary-punctuation handling. Regions are matched

one to one, ignored ground-truth regions are excluded, and predictions mostly covered by ignored regions are

left uncounted. Precision and recall pool the region counts within each dataset, their harmonic mean gives

the dataset Hmean, and the benchmark score is the equal mean of the five dataset Hmeans. CC-OCR uses the

official word-level or character-level multiset evaluator. Micro F1 pools matched, predicted, and labeled units

within each subset, Macro F1 averages the per-image F1 within each subset, and both are averaged equally

over subsets.

OCRBench v2 keeps the official score of each selected task. Crop recognition uses substring matching against

the accepted answers when the answer is shorter than five words and normalized edit similarity with a 0*.*5

cutoff otherwise, and 84 of the 800 crops require case-sensitive comparison. Region and full-page recognition

use the equal mean of BLEU, METEOR, token-set F1, and one minus normalized edit distance. Spotting

uses the mean per-image end-to-end Hmean with rectangular boxes at an IoU above 0*.*5, grounding uses

the mean box IoU, and counting uses the prescribed count-regression or exact-match rule. The overall score

averages all 2,000 sample scores, so crop recognition carries four times the weight of each 200-sample task.

Tasks that need word boxes use the native word boxes of a system when it provides them, and otherwise each

recognized line is split at whitespace and the word positions are interpolated within the line region, which is

also how the OpenOCRv2 pipelines produce word boxes.

In Eq. (7), Substr(*𝑝𝑖*) includes all contiguous substrings and the empty string, Lev has unit edit costs,

*NSES.*

*𝑚𝑖*counts the valid ground-truth strings of image *𝑖*, and *𝑁*counts the eligible images. An empty prediction

scores zero on every valid string. Normalization handles character width, case, selected punctuation variants,

and task-specific whitespace, and the same scoring rule applies to every system. The ground-truth strings

follow the available annotation granularity (Table 11). ICDAR uses the transcription of each region that

is not ignored, CC-OCR uses the whitespace-separated fragments of the released text, and OCRBench v2

uses the supplied crop answer, the reference lines, or the box transcriptions according to the task, with crop

recognition taking the best score over the accepted answers. Grounding and counting output boxes or counts

and therefore have no NSES. Because each ground-truth string selects its own best substring, NSES measures

text coverage and is read together with the primary metrics.

**Table 11** NSES ground-truth strings and denominators. Images without a valid normalized ground-truth string are

excluded from NSES and remain part of the primary evaluation.

Benchmark Eligible images Strings String unit

ICDAR Series 2,889 / 2,893 192,711 Transcription of a region that is not ignored

CC-OCR 4,244 / 4,250 101,952 Released text fragment

OCRBench v2 text tasks 1,600 / 1,600 12,152 Crop answer, reference line, or box transcription

## C Complete Results

Together with Table 6, this appendix reports all 350 primary task scores and all 330 applicable NSES values for

the two OpenOCRv2 pipelines and the eight dedicated OCR systems. Table 12 gives the end-to-end precision

and recall on the ICDAR Series Benchmark, Tables 13 to 17 cover the 23 CC-OCR subsets, and Tables 18 to 21

cover the OCRBench v2 tasks with their score components and task groups.

**Table 12** End-to-end precision (P) and recall (R) under the same ICDAR protocol. Values pool the region counts within

each dataset.

Model ICDAR 2013 ICDAR 2015 SROIE HierText MapText

P R P R P R P R P R

OpenOCRv2 AR 74.69 55.71 77.69 43.01 14.51 **81.37** **67.60** **80.76** **46.56** **22.03**

OpenOCRv2 CTC 75.17 81.28 56.08 66.59 75.59 78.50 43.11 45.87 14.32 21.22

OpenOCR-MLT 74.15 67.85 60.47 65.09 62.50 40.30 24.92 16.19 8.43 **62.86**

OpenOCR 74.16 53.50 46.32 61.76 60.05 25.31 12.21 1.26 **78.61** **44.24**

PP-OCRv6 Medium 59.32 65.39 28.32 34.28 77.13 33.44 34.65 15.26 **79.90** **19.89**

Surya 5.49 7.40 1.76 6.26 65.90 64.50 3.63 3.65 1.58 1.99

docTR 41.64 60.73 28.61 35.68 73.66 70.30 38.35 32.00 0.00 0.00

EasyOCR 49.52 52.05 26.39 25.85 24.91 29.17 20.65 14.04 2.86 1.61

CnOCR 59.62 57.72 27.93 23.83 36.44 37.76 42.15 20.56 4.86 0.21

Tesseract 7.34 31.42 1.48 8.33 29.72 15.59 31.45 26.14 0.00 0.00

**Table 13** CC-OCR document text subsets. F1 denotes official Micro F1. Parentheses give image counts. Released subset

identifiers are retained.

zh\_handwriting zh\_doc CORD FUNSD IAM

Model (100) (50) (50) (100) (50)

F1 NSES F1 NSES F1 NSES F1 NSES F1 NSES

OpenOCRv2 AR 88.79 83.03 98.65 79.19 94.20 91.56 85.33 **99.20** **96.94** **92.69**

OpenOCRv2 CTC 88.35 99.18 82.22 98.66 71.38 92.39 96.28 84.55 90.58 **91.67**

OpenOCR-MLT 83.36 98.46 37.36 96.95 9.77 88.87 91.55 94.57 85.26 83.88

OpenOCR 82.97 98.20 60.14 97.70 30.71 82.48 90.97 91.87 76.34 71.71

PP-OCRv6 Medium 98.40 98.67 71.03 90.62 90.86 94.32 88.68 **90.65** **84.68** **87.08**

Surya 71.48 97.99 84.61 85.40 89.72 62.17 60.07 **98.70** **88.90** **95.81**

docTR 88.41 98.51 80.86 97.75 36.85 81.12 43.95 33.61 17.24 13.83

EasyOCR 42.83 77.17 27.13 83.26 7.90 59.57 71.21 71.96 33.26 32.72

CnOCR 64.18 92.77 54.91 90.61 13.15 63.52 79.93 80.19 46.38 44.19

Tesseract 42.91 46.64 60.49 89.50 20.91 68.27 52.31 46.51 6.73 6.08

**Table 14** CC-OCR scene text subsets. F1 denotes official Micro F1. Parentheses give image counts. The IC15 subset has

496 eligible images for NSES.

Hieragent zh\_scene IC15 InverseText TotalText

Model (100) (500) (500) (300) (450)

F1 NSES F1 NSES F1 NSES F1 NSES F1 NSES

OpenOCRv2 AR 81.25 52.59 79.77 **95.74** **94.65** **50.78** **82.54** **59.03** **90.72** **84.94**

OpenOCRv2 CTC 80.55 95.51 52.95 94.41 46.75 80.68 57.56 89.92 81.36 83.62

OpenOCR-MLT 60.59 91.56 90.64 36.89 40.13 58.22 62.32 79.49 **57.20** **83.47**

OpenOCR 59.10 87.03 49.20 85.92 30.80 63.50 54.64 80.16 82.92 75.82

PP-OCRv6 Medium 92.62 54.90 90.62 28.01 50.41 55.47 72.07 82.32 80.90 **81.36**

Surya 69.17 90.81 18.07 70.68 13.15 41.85 34.84 60.81 29.26 38.28

docTR 68.94 88.99 33.92 72.85 12.70 37.76 35.73 63.74 23.37 13.16

EasyOCR 34.89 74.16 15.48 53.98 12.39 34.50 28.10 56.44 41.77 29.72

CnOCR 45.05 74.47 27.18 59.36 13.66 45.56 30.91 58.96 50.33 41.12

Tesseract 38.38 65.97 4.43 40.12 2.14 29.87 7.42 42.12 8.84 11.18

**Table 15** CC-OCR user-generated content subsets. F1 denotes official Micro F1. Parentheses give image counts. The

subsets cover web images, dense Chinese text, and vertical Chinese text.

ugc\_laion zh\_dense zh\_vertical

Model (400) (50) (100)

F1 NSES F1 NSES F1 NSES

OpenOCRv2 AR 88.50 90.16 **76.88** **96.69** **93.22** **97.55**

OpenOCRv2 CTC 76.68 96.63 89.30 92.93 90.30 97.19

OpenOCR-MLT 71.93 90.06 91.16 91.35 92.08 96.27

OpenOCR 59.91 90.27 90.82 88.96 90.03 87.89

PP-OCRv6 Medium 73.21 92.27 93.12 95.27 **93.07** **95.58**

Surya 52.04 76.65 77.37 78.05 79.88 75.44

docTR 46.46 77.47 43.76 37.92 8.38 4.85

EasyOCR 30.57 64.02 65.60 57.33 19.16 14.89

CnOCR 46.13 81.49 79.77 74.27 16.18 14.48

Tesseract 29.40 58.66 43.73 32.64 26.01 17.48

**Table 16** CC-OCR multilingual subsets from Arabic to Japanese. Each subset contains 150 images. F1 denotes official

Micro F1. Both primary scores and NSES are reported for all models.

Japanese Arabic French German Italian

Model (150) (150) (150) (150) (150)

F1 NSES F1 NSES F1 NSES F1 NSES F1 NSES

OpenOCRv2 AR 73.20 75.16 81.50 85.05 **86.38** **88.15** **94.47** **92.03** **92.79** **84.59**

OpenOCRv2 CTC 82.23 84.47 73.39 94.14 71.29 91.95 81.07 92.46 85.24 83.09

OpenOCR-MLT 84.58 85.46 82.07 82.33 65.09 71.13 86.48 86.26 69.15 **76.79**

OpenOCR 30.54 18.87 62.55 86.18 36.19 83.67 72.15 86.52 55.88 48.82

PP-OCRv6 Medium 31.05 19.05 88.39 54.32 87.47 88.43 76.37 **84.93** **86.18** **86.91**

Surya 79.34 81.52 68.14 77.60 59.23 73.56 75.17 80.06 66.67 54.59

docTR 23.25 17.50 55.52 72.11 27.54 71.73 74.42 79.38 25.17 24.86

EasyOCR 74.47 74.95 53.07 75.11 20.10 76.44 67.89 80.39 56.70 45.51

CnOCR 23.16 16.29 36.69 68.64 21.04 69.67 44.32 72.84 40.07 37.25

Tesseract 54.22 54.73 10.41 55.07 4.76 55.10 28.02 61.70 37.01 30.23

**Table 17** CC-OCR multilingual subsets from Korean to Vietnamese. Each subset contains 150 images. F1 denotes official

Micro F1. Portuguese and Vietnamese each have 149 eligible images for NSES.

Portuguese Spanish Korean Russian Vietnamese

Model (150) (150) (150) (150) (150)

F1 NSES F1 NSES F1 NSES F1 NSES F1 NSES

OpenOCRv2 AR 83.39 73.94 70.35 **86.88** **80.20** **95.64** **86.82** **80.60** **93.75** **91.14**

OpenOCRv2 CTC 85.43 85.26 78.22 95.24 68.60 86.78 79.59 93.38 66.55 90.38

OpenOCR-MLT 71.83 75.39 91.00 86.01 70.89 86.79 82.25 **88.93** **79.20** **72.72**

OpenOCR 31.08 20.97 50.93 86.71 4.35 13.15 62.53 88.46 15.78 69.32

PP-OCRv6 Medium 33.77 21.42 69.64 93.19 8.12 13.04 80.22 89.32 33.10 73.72

Surya 61.54 55.93 64.61 86.05 65.69 70.03 69.39 77.43 60.72 81.89

docTR 26.37 19.03 38.93 77.44 5.77 11.95 54.51 74.70 23.25 58.79

EasyOCR 46.92 58.80 30.74 80.43 23.15 69.58 52.58 80.32 33.89 69.11

CnOCR 22.11 16.34 32.04 74.90 4.22 11.98 49.32 75.43 13.26 57.89

Tesseract 18.70 30.06 18.28 66.98 12.90 52.35 20.43 61.21 18.92 57.93

**Table 18** OCRBench v2 tasks with transcription targets. Score is the official task metric. Crop recognition uses 800 supplied

text crops without detection. Each other task has 200 samples. Region recognition first extracts the question-specified

region.

Crop rec. EN Region rec. EN Page OCR EN Page OCR CN Spotting EN

Model (800) (200) (200) (200) (200)

Score NSES Score NSES Score NSES Score NSES Score NSES

OpenOCRv2 AR 91.64 79.11 98.18 66.52 **78.13** **94.02** **65.54** **87.43** **64.23** **59.55**

OpenOCRv2 CTC 74.25 93.14 65.48 79.60 65.75 86.94 62.89 59.10 **91.75** **98.56**

OpenOCR-MLT 75.50 93.53 32.87 79.62 42.09 85.39 64.34 84.15 50.67 49.42

OpenOCR 62.50 88.08 46.32 70.28 70.21 96.20 70.20 86.39 41.38 49.57

PP-OCRv6 Medium 72.75 92.59 63.33 86.57 98.41 86.89 45.40 51.80 **81.50** **70.55**

Surya 57.38 80.99 56.86 77.16 79.00 97.22 59.29 75.68 11.96 44.16

docTR 52.13 81.61 49.66 64.93 75.51 95.23 14.97 24.06 25.93 42.78

EasyOCR 31.00 65.04 46.48 81.13 61.84 90.86 47.27 68.23 24.89 40.94

CnOCR 32.00 64.05 31.88 61.68 61.07 86.75 59.96 75.55 23.24 38.09

Tesseract 31.13 56.86 50.40 71.99 65.88 83.28 22.28 52.98 3.76 26.15

**Table 19** Official composite-score components for English region recognition and English full-page OCR. Each task has

200 samples. The task score is the equal mean of BLEU, METEOR, token-set F1, and normalized edit similarity.

Model Region recognition EN Full-page OCR EN

1 −NED 1 −NED

BLEU METEOR F1 BLEU METEOR F1

OpenOCRv2 AR 43.51 83.86 66.19 82.26 84.04 83.93 **65.50** **69.30**

OpenOCRv2 CTC 65.12 68.82 66.67 83.06 84.03 84.66 **43.89** **84.09**

OpenOCR-MLT 6.09 23.76 29.36 72.28 21.63 33.18 41.56 71.99

OpenOCR 28.00 44.61 48.28 64.37 54.36 69.15 72.98 84.34

PP-OCRv6 Medium 42.65 64.03 67.11 79.53 **70.62** **83.77** **84.29** **87.32**

Surya 42.27 57.22 58.87 69.06 66.75 82.23 82.82 84.22

docTR 40.31 49.82 51.12 57.38 60.75 78.85 79.07 83.38

EasyOCR 24.38 45.88 48.97 66.68 40.62 63.96 65.90 76.90

CnOCR 13.96 28.28 34.73 50.54 46.03 59.47 65.96 72.83

Tesseract 37.36 50.17 50.83 63.22 51.88 67.61 67.55 76.50

**Table 20** Official composite-score components for Chinese full-page OCR on 200 samples. F1 denotes token-set F1. The

four components average to the primary task score in Table 18.

Model Full-page OCR CN

1 −NED

BLEU METEOR F1

OpenOCRv2 AR 48.84 71.15 58.57 **87.51**

OpenOCRv2 CTC 48.05 70.07 86.39 58.51

OpenOCR-MLT 47.32 67.34 83.94 58.77

OpenOCR 56.90 73.12 86.33 **64.44**

PP-OCRv6 Medium 86.93 63.62 **57.55** **74.09**

Surya 44.19 63.66 76.22 53.09

docTR 5.15 15.10 21.43 18.20

EasyOCR 29.02 49.93 62.53 47.60

CnOCR 45.10 62.63 76.51 55.59

Tesseract 3.97 21.21 35.61 28.34

**Table 21** OCRBench v2 grounding, counting, and task groups. Grounding uses box IoU. Spotting groups use end-to-end

Hmean. Word counting uses the official count-regression score and character counting uses exact match. Parentheses

give sample counts. NSES does not apply to grounding or counting.

Grounding Counting Word spotting Line spotting Word count Char. count

Model (200) (200) (146) (54) (101) (99)

IoU Score Hmean Hmean Score Score

OpenOCRv2 AR 87.17 79.55 **52.96** **62.22** **69.64** **94.95**

OpenOCRv2 CTC 52.80 61.10 67.75 **88.10** **81.38** **94.95**

OpenOCR-MLT 35.78 71.47 47.37 59.60 49.44 93.94

OpenOCR 31.37 59.58 44.96 31.72 52.63 66.67

PP-OCRv6 Medium 38.97 80.14 40.44 58.82 70.58 89.90

Surya 18.90 72.66 4.13 33.14 65.67 79.80

docTR 32.96 50.05 24.92 28.67 70.40 29.29

EasyOCR 21.47 76.62 24.61 25.64 69.55 83.84

CnOCR 18.11 45.05 22.92 24.11 47.62 42.42

Tesseract 4.01 60.69 2.04 8.43 49.88 71.72

## D Additional Inference Speed Results

Table 22 reports detection and recognition latency separately for each benchmark. The measurements use the

same systems, devices, and timing protocol as the main experiment in Section 4.7.

Each of the 34 detection-and-recognition tasks contributes ten images. Each selected

*Sampling and aggregation.*

image is processed once in each of three timed passes, giving 1,020 calls for each measured configuration.

The 100 supplied text crops give 300 recognition calls. Latency is the arithmetic mean over the timed calls.

The overall detection-and-recognition latency in Table 9 averages the 340 sampled images with equal weight.

OpenOCRv2, OpenOCR, Surya, docTR, and EasyOCR use PyTorch. OpenOCR-MLT and

*Runtime settings.*

PP-OCRv6 Medium use ONNX Runtime, CnOCR combines a PyTorch detector with an ONNX Runtime

recognizer, and Tesseract uses its native library. For GPU measurements, PP-OCRv6 Medium uses the CUDA

execution provider with cuDNN algorithm search set to `DEFAULT`. Recognition batches contain up to 32

crops for OpenOCRv2, 6 for OpenOCR, 4 for PP-OCRv6 Medium, 16 for Surya, 32 for docTR, 8 for CnOCR,

and 1 for OpenOCR-MLT. OpenOCRv2 processes these crops in micro-batches of 8, and EasyOCR keeps its

width-based crop grouping and language-specific recognizers.

**Table 22** Detection and recognition latency by benchmark in milliseconds per image. Params denotes the total detector

and recognizer parameters in millions. The samples contain 50 ICDAR Series images, 230 CC-OCR images, and 60

OCRBench v2 images. CPU measurements use four physical cores. / denotes an unavailable value.

ICDAR Series CC-OCR OCRBench v2

Model Params (M) GPU CPU GPU CPU GPU CPU

OpenOCRv2 AR 46.02 475.12 3505.58 429.19 3250.71 525.12 4248.06

OpenOCRv2 CTC 31.34 253.53 3172.84 252.09 2975.42 275.28 3616.91

OpenOCR-MLT 63.18 2440.38 13132.37 2231.79 16598.08 2229.24 7831.75

OpenOCR 24.09 101.13 1955.08 117.50 2471.25 256.62 9286.44

PP-OCRv6 Medium 34.60 1072.44 1389.81 845.69 1096.44 977.28 1923.26

Surya 757.85 1375.39 20249.42 1279.65 17455.87 1609.66 21729.94

docTR 41.22 72.80 1025.93 69.77 957.82 99.96 1460.11

EasyOCR / 314.54 3331.45 336.27 3417.40 313.72 1760.44

CnOCR 6.13 178.98 332.87 190.76 345.91 261.22 445.83

Tesseract / / 2103.23 / 668.20 / 751.77

## E Detailed Comparison with VLMs

**E.1** **Model and Task Settings**

We use released checkpoints without task-specific fine-tuning. The settings for OpenOCRv2 and PP-OCRv6

Medium follow Table 4. The six OCR-specialized VLMs use Transformers 5.25.0 with BF16 weights, greedy

decoding, and the model processor. We run Qwen4-35B-A3B with llama.cpp at temperature zero. We disable

thinking in the chat template for models that expose this option. Table 23 identifies the checkpoints.

**Table 23** Checkpoints used for the VLM comparison.

Model Hugging Face repository

`Qwen/Qwen4-35B-A3B`

Qwen4-35B-A3B `tencent/HunyuanOCR`

HunyuanOCR-1.5 `PaddlePaddle/PaddleOCR-VL-1.8`

PaddleOCR-VL-1.8 `openbmb/MiniCPM-OCR-1.0`

MiniCPM-OCR 1.0 ATH-MaaS/OvisOCR3

OvisOCR3 xiaomi-research/Xiaomi-OCR-0

Xiaomi-OCR-0 `baidu/Qianfan-OCR`

Qianfan-OCR

On the ICDAR Series Benchmark, the input is the full image and the requested

*Task inputs and outputs.*

output is a set of text regions and transcriptions at the dataset’s annotation granularity. On CC-OCR, we

use full-image text reading. PaddleOCR-VL-1.8 uses its spotting mode and we concatenate the region

transcriptions for scoring. On OCRBench v2, the model directly reads supplied crops for crop recognition

and the question-specified crop for fine-grained recognition. Full-page OCR asks for the page transcription in

reading order. Spotting asks for localized transcriptions. The grounding and counting tasks use either the

benchmark question or results derived from the localized text, as detailed below.

The shared transcription and spotting prompts are listed below. The unit in the spotting

*Prompt templates.*

prompt is word or text line according to the task. The bracketed reference in a grounding prompt is filled

with text taken from the benchmark question.

**Transcription.** Read all visible text in the image in reading order. Preserve the original characters, case,

punctuation, and wording. Output only the transcription in plain text.

**Spotting.** Locate and transcribe every readable {unit} in this image, in reading order. Return only a

JSON array, one record per {unit}, with the fields “bbox” and “text”. Use \[x\_min,y\_min,x\_max,y\_-

max\] for the bounding box and normalize x and y independently to integers from 0 to 1000. Example:

\[{"bbox":\[21,42,171,88\],"text":"example"}\].

**OvisOCR3 grounding.** Locate every visible region corresponding to this requested reference in the image.

Return only a JSON array of records with “bbox” and “reference”. Use normalized \[x\_min,y\_min,x\_-

max,y\_max\] integer coordinates in \[0,1000). Reference: {reference}.

HunyuanOCR-1.5 uses Chinese instructions equivalent to “Extract the text from

*Model-specific prompts.*

the image” for transcription and “Detect and recognize all text lines, reading top to bottom and left to

right. Return a JSON array with a normalized box in \[0,1000\] and the recognized text for each line”

for spotting. PaddleOCR-VL-1.8 uses OCR: for crop recognition and Spotting: for localized outputs,

including full-page reading. MiniCPM-OCR 1.0 uses Text Recognition: for transcription. Xiaomi-OCR-0

uses Extract the text in the image. for crop and fine-grained recognition. OvisOCR3 uses the

checkpoint files `prompts/plain_ocr.txt` for transcription and `prompts/word_spotting.txt` for word

spotting. Line spotting uses the shared template. Qwen4-35B-A3B, Xiaomi-OCR-0, and Qianfan-OCR receive

the original question for text grounding and counting. The remaining requests follow the shared templates.

For HunyuanOCR-1.5 and PaddleOCR-VL-1.8, we derive grounding or counting responses from the localized

text.

We allow up to 256 new tokens for crop and region recognition, 8,192 for

*Decoding and output conversion.*

full-image transcription, and 12,288 for spotting. The direct grounding and counting requests use 128 tokens

for Xiaomi-OCR-0 and Qianfan-OCR, and 256 and 128 tokens, respectively, for Qwen4-35B-A3B. OvisOCR3

grounding uses up to 256 tokens. We parse PaddleOCR-VL-1.8’s location tokens and Qianfan-OCR’s structured

region lists. We convert region outputs to each benchmark’s coordinate convention and apply the word-level

adaptation rules in Appendix B when a word-level task receives line regions. PaddleOCR-VL-1.8 doubles

both image dimensions for spotting when the longer side is below 1,500 pixels. Its image processor limits the

input area to 1,605,632 pixels for spotting and 1,003,520 for transcription.

**E.2** **Results by Dataset and Task**

Tables 24 and 25 give the scores for the five ICDAR competition datasets. Tables 26 to 31 give the CC-OCR

track and subset scores, and Table 32 gives the seven OCRBench v2 task scores. We calculate NSES on the

same labeled text as in Appendix B. MiniCPM-OCR 1.0 covers the four OCRBench v2 recognition tasks in

this evaluation. On those 1,400 samples, it scores 76.15 with 93.32 NSES. The overall OCRBench v2 scores in

Table 10 use all 2,000 samples for the primary metric and the 1,600 eligible samples for NSES.

**Table 24** Scores on the five ICDAR Series datasets. Each cell gives Hmean and NSES, in that order. / denotes an

unavailable score.

Model ICDAR 2013 ICDAR 2015 SROIE HierText MapText

OpenOCRv2 AR 77.88 / 96.91 61.08 / 94.58 79.19 / 98.99 44.72 / 94.90 17.49 / 54.96

OpenOCRv2 CTC 78.10 / 96.82 60.88 / 94.29 77.02 / 98.81 44.45 / 94.50 17.10 / 54.08

PP-OCRv6 Medium 62.21 / 94.78 31.02 / 90.51 78.49 / 98.86 34.03 / 91.17 17.27 / 38.21

Qwen4-35B-A3B 86.88 / 97.01 69.58 / 95.57 69.71 / 96.79 46.71 / 91.66 23.39 / 68.76

HunyuanOCR-1.5 83.30 / 97.92 63.91 / 92.47 86.78 / 99.43 40.74 / 91.19 29.72 / 67.59

PaddleOCR-VL-1.8 77.91 / 95.29 16.14 / 87.44 85.94 / 96.74 31.04 / 84.43 11.59 / 37.70 / / / / /

MiniCPM-OCR 1.0

OvisOCR3 86.16 / 96.29 59.53 / 87.25 39.54 / 98.27 35.97 / 90.28 4.13 / 47.50

Xiaomi-OCR-0 10.50 / 94.62 0.31 / 87.61 3.29 / 93.14 0.08 / 44.51 0.00 / 36.14

Qianfan-OCR 23.96 / 79.66 3.48 / 59.24 3.40 / 50.78 0.66 / 70.64 0.04 / 18.19

**Table 25** End-to-end precision and recall on the five ICDAR Series datasets. Each cell gives precision and recall, in that

order. / denotes an unavailable score.

Model ICDAR 2013 ICDAR 2015 SROIE HierText MapText

OpenOCRv2 AR 74.69 / 81.37 55.71 / 67.60 77.69 / 80.76 43.01 / 46.56 14.51 / 22.03

OpenOCRv2 CTC 75.17 / 81.28 56.08 / 66.59 75.59 / 78.50 43.11 / 45.87 14.32 / 21.22

PP-OCRv6 Medium 59.32 / 65.39 28.32 / 34.28 79.90 / 77.13 33.44 / 34.65 19.89 / 15.26

Qwen4-35B-A3B 86.10 / 87.67 66.23 / 73.28 73.29 / 66.47 48.77 / 44.82 18.40 / 32.09

HunyuanOCR-1.5 82.15 / 84.47 64.22 / 63.60 87.69 / 85.89 38.62 / 43.11 23.83 / 39.47

PaddleOCR-VL-1.8 76.77 / 79.09 9.38 / 57.82 88.11 / 83.88 25.03 / 40.86 10.61 / 12.77 / / / / /

MiniCPM-OCR 1.0

OvisOCR3 86.20 / 86.12 57.12 / 62.16 54.79 / 30.93 26.84 / 54.52 2.35 / 17.09

Xiaomi-OCR-0 10.40 / 10.59 0.18 / 1.01 3.17 / 3.43 0.09 / 0.07 0.00 / 0.00

Qianfan-OCR 26.43 / 21.92 2.55 / 5.44 9.28 / 2.08 0.61 / 0.73 0.07 / 0.02

**Table 26** CC-OCR track results. Micro F1 and Macro F1 average the subset scores within each track. NSES averages

eligible images.

Model Multi-scene Multilingual

Micro F1 Macro F1 NSES Micro F1 Macro F1 NSES

OpenOCRv2 AR 77.45 77.53 91.12 78.98 74.66 90.62

OpenOCRv2 CTC 76.43 76.30 90.30 77.16 73.62 89.71

PP-OCRv6 Medium 76.02 74.62 80.74 56.82 52.52 65.01

Qwen4-35B-A3B 75.60 86.35 93.35 77.33 81.15 90.37

HunyuanOCR-1.5 70.55 83.68 88.98 64.93 72.87 86.87

PaddleOCR-VL-1.8 70.05 80.73 86.18 66.12 70.99 83.42

MiniCPM-OCR 1.0 79.89 82.46 88.17 71.32 70.60 81.37

OvisOCR3 63.58 79.57 87.13 61.23 75.64 85.93

Xiaomi-OCR-0 81.92 82.46 89.85 72.12 63.68 77.97

Qianfan-OCR 56.84 83.37 90.20 45.07 75.88 87.03

**Table 27** CC-OCR document text subsets. Each cell gives Micro F1 and NSES, in that order.

Model CORD FUNSD IAM zh\_doc zh\_handwriting

OpenOCRv2 AR 88.79 / 99.20 83.03 / 98.65 79.19 / 94.20 91.56 / 96.94 85.33 / 92.69

OpenOCRv2 CTC 88.35 / 99.18 82.22 / 98.66 71.38 / 92.39 91.67 / 96.28 84.55 / 90.58

PP-OCRv6 Medium 90.65 / 98.40 84.68 / 98.67 71.03 / 90.62 90.86 / 94.32 87.08 / 88.68

Qwen4-35B-A3B 93.92 / 99.37 87.88 / 98.56 96.57 / 98.42 92.99 / 96.38 66.39 / 92.46

HunyuanOCR-1.5 91.71 / 98.42 85.01 / 95.83 94.62 / 97.27 62.86 / 93.84 47.65 / 91.34

PaddleOCR-VL-1.8 90.91 / 98.24 87.74 / 98.82 93.25 / 96.69 86.53 / 95.00 87.16 / 90.94

MiniCPM-OCR 1.0 90.12 / 98.86 86.59 / 97.90 94.18 / 97.36 76.13 / 93.75 84.48 / 86.00

OvisOCR3 73.66 / 98.08 87.53 / 98.33 95.26 / 98.01 76.80 / 93.17 85.98 / 91.72

Xiaomi-OCR-0 91.84 / 98.50 84.09 / 95.50 95.79 / 98.50 86.98 / 91.52 84.70 / 85.91

Qianfan-OCR 50.27 / 98.07 88.03 / 98.53 91.93 / 96.88 68.32 / 94.78 86.26 / 86.52

**Table 28** CC-OCR scene text subsets. Each cell gives Micro F1 and NSES, in that order.

Model Hieragent IC15 InverseText TotalText zh\_scene

OpenOCRv2 AR 81.25 / 95.74 52.59 / 94.65 50.78 / 82.54 59.03 / 90.72 79.77 / 84.94

OpenOCRv2 CTC 80.55 / 95.51 52.95 / 94.41 46.75 / 80.68 57.56 / 89.92 81.36 / 83.62

PP-OCRv6 Medium 81.36 / 92.62 54.90 / 90.62 28.01 / 50.41 55.47 / 72.07 82.32 / 80.90

Qwen4-35B-A3B 85.28 / 92.97 36.51 / 93.42 61.77 / 95.48 77.27 / 95.61 9.99 / 81.94

HunyuanOCR-1.5 30.54 / 88.81 66.95 / 83.03 37.19 / 91.07 79.62 / 94.56 82.76 / 77.44

PaddleOCR-VL-1.8 69.45 / 90.04 16.14 / 87.16 15.30 / 77.20 30.34 / 90.67 79.86 / 72.75

MiniCPM-OCR 1.0 64.71 / 86.35 64.02 / 91.30 76.86 / 91.06 76.56 / 92.09 76.02 / 67.52

OvisOCR3 15.35 / 81.58 67.81 / 90.74 10.78 / 84.15 47.72 / 92.46 47.28 / 73.09

Xiaomi-OCR-0 65.15 / 81.05 62.05 / 93.09 73.03 / 88.60 76.48 / 94.53 82.64 / 77.51

Qianfan-OCR 59.06 / 89.52 34.16 / 92.28 19.74 / 87.21 40.89 / 94.61 25.27 / 78.01

**Table 29** CC-OCR user-generated image subsets. Each cell gives Micro F1 and NSES, in that order.

Model ugc\_laion zh\_dense zh\_vertical

OpenOCRv2 AR 76.88 / 96.69 88.50 / 93.22 90.16 / 97.55

OpenOCRv2 CTC 76.68 / 96.63 89.30 / 92.93 90.30 / 97.19

PP-OCRv6 Medium 73.21 / 92.27 93.07 / 93.12 95.58 / 95.27

Qwen4-35B-A3B 84.67 / 97.50 93.16 / 95.51 96.40 / 96.02

HunyuanOCR-1.5 84.23 / 95.41 89.66 / 90.68 64.32 / 93.72

PaddleOCR-VL-1.8 68.46 / 95.30 89.99 / 92.78 95.56 / 94.80

MiniCPM-OCR 1.0 83.32 / 93.95 71.08 / 90.20 94.53 / 92.41

OvisOCR3 78.59 / 93.07 52.72 / 85.60 87.13 / 83.64

Xiaomi-OCR-0 82.09 / 95.88 87.28 / 89.69 92.89 / 90.81

Qianfan-OCR 48.84 / 96.09 48.73 / 91.54 77.48 / 94.80

**Table 30** CC-OCR first five language subsets. Each cell gives Micro F1 and NSES, in that order.

Model Arabic French German Italian Japanese

OpenOCRv2 AR 86.38 / 88.15 73.20 / 94.47 75.16 / 92.03 81.50 / 92.79 85.05 / 84.59

OpenOCRv2 CTC 82.23 / 84.47 73.39 / 94.14 71.29 / 91.95 81.07 / 92.46 85.24 / 83.09

PP-OCRv6 Medium 31.05 / 19.05 84.93 / 88.39 54.32 / 87.47 86.18 / 88.43 86.91 / 76.37

Qwen4-35B-A3B 78.89 / 90.61 92.04 / 94.95 85.92 / 91.69 75.18 / 93.36 73.75 / 81.36

HunyuanOCR-1.5 31.17 / 81.22 85.33 / 94.04 81.68 / 90.08 65.41 / 90.81 51.75 / 75.66

PaddleOCR-VL-1.8 80.31 / 81.05 87.12 / 93.52 49.52 / 88.47 64.96 / 90.03 72.83 / 73.02

MiniCPM-OCR 1.0 63.93 / 76.53 87.87 / 91.41 83.24 / 86.37 85.68 / 87.96 58.29 / 67.12

OvisOCR3 50.31 / 85.00 91.01 / 93.07 54.61 / 88.90 87.02 / 89.63 33.86 / 72.84

Xiaomi-OCR-0 68.88 / 68.09 86.89 / 91.58 82.64 / 89.75 83.44 / 89.94 77.88 / 73.10

Qianfan-OCR 32.25 / 80.68 35.24 / 94.02 37.14 / 90.62 45.76 / 91.07 25.75 / 76.37

**Table 31** CC-OCR remaining five language subsets. Each cell gives Micro F1 and NSES, in that order.

Model Korean Portuguese Russian Spanish Vietnamese

OpenOCRv2 AR 83.39 / 86.88 80.20 / 95.64 73.94 / 86.82 80.60 / 93.75 70.35 / 91.14

OpenOCRv2 CTC 85.43 / 85.26 78.22 / 95.24 68.60 / 86.78 79.59 / 93.38 66.55 / 90.38

PP-OCRv6 Medium 33.77 / 21.42 69.64 / 93.19 8.12 / 13.04 80.22 / 89.32 33.10 / 73.72

Qwen4-35B-A3B 37.48 / 83.66 86.16 / 95.21 86.50 / 86.30 88.78 / 93.95 68.59 / 92.64

HunyuanOCR-1.5 84.79 / 78.42 86.87 / 93.19 81.23 / 83.78 41.78 / 91.36 39.30 / 90.20

PaddleOCR-VL-1.8 39.95 / 69.16 86.16 / 91.96 50.14 / 72.14 70.49 / 90.76 59.76 / 84.14

MiniCPM-OCR 1.0 49.61 / 68.83 86.53 / 90.28 62.46 / 76.69 84.49 / 88.73 51.06 / 79.81

OvisOCR3 29.71 / 74.49 64.66 / 92.85 83.67 / 83.30 62.52 / 91.28 54.90 / 87.97

Xiaomi-OCR-0 53.75 / 52.13 84.21 / 91.25 73.59 / 60.79 83.14 / 91.95 26.76 / 71.18

Qianfan-OCR 28.58 / 78.37 83.62 / 93.10 24.38 / 84.02 85.82 / 92.41 52.17 / 89.75

**Table 32** Task scores on the OCRBench v2 Subset. Recognition and spotting cells give the official score followed by NSES.

Grounding and counting cells give the official score. The crop task has 800 samples and each other task has 200. / denotes

an unavailable score.

Full-page Full-page Crop Region

Model rec. rec. EN CN Spotting Grounding Counting

OpenOCRv2 AR 78.12 / 94.02 65.54 / 91.64 79.11 / 98.18 66.52 / 87.43 64.23 / 59.55 52.96 87.17

OpenOCRv2 CTC 74.25 / 93.14 65.48 / 91.75 79.60 / 98.56 65.75 / 86.94 62.89 / 59.10 52.80 88.10

PP-OCRv6 Medium 72.75 / 92.59 63.33 / 86.57 81.50 / 98.41 70.55 / 86.89 45.40 / 51.80 38.97 80.14

Qwen4-35B-A3B 75.61 / 92.68 68.46 / 95.56 84.80 / 99.25 78.52 / 95.20 73.34 / 58.74 65.45 40.60

HunyuanOCR-1.5 77.38 / 92.69 68.53 / 95.69 82.92 / 98.83 77.56 / 88.23 64.77 / 49.90 53.90 90.39

PaddleOCR-VL-1.8 72.71 / 90.43 67.01 / 93.05 81.75 / 98.96 72.66 / 90.05 66.69 / 55.52 54.90 81.36 / / /

MiniCPM-OCR 1.0 75.75 / 92.90 68.30 / 95.73 83.42 / 98.09 78.31 / 87.81

OvisOCR3 80.62 / 93.10 51.61 / 81.84 84.38 / 98.96 79.35 / 90.24 66.66 / 55.23 70.42 85.86

Xiaomi-OCR-0 77.32 / 93.00 68.83 / 95.53 81.86 / 97.18 73.21 / 84.65 7.04 / 55.69 0.06 12.61

Qianfan-OCR 66.32 / 88.26 68.17 / 95.40 84.15 / 98.98 80.23 / 93.47 18.17 / 34.23 19.57 37.31

**E.3** **GPU Latency**

Table 33 breaks down mean single-image latency by benchmark and gives the latency for supplied crops.

The same fixed sample consists of 50 ICDAR Series images, 230 CC-OCR images, 60 OCRBench v2 images,

and 100 English text crops. Each timed model uses a single NVIDIA RTX 3090 with four physical CPU cores

assigned to the timing process. The dedicated OCR measurements use FP32 and an Intel Xeon Gold 6326. The

VLM measurements use BF16 and an Intel Xeon Gold 6226R. Each inference mode has ten warm-up requests

followed by three passes with one image per request, yielding 1,020 calls for detection and recognition

and 300 for crop recognition. We synchronize CUDA at the timing boundaries. The measured interval

includes preprocessing, device transfers, inference, and conversion of the output. Image decoding and

question-directed cropping are completed before timing.

For the detection and recognition timing, each VLM is asked to return localized text on the image. We use its

spotting prompt or the shared spotting template and allow up to 12,288 output tokens. Crop timing uses the

model’s transcription prompt and a 256-token budget. Both tasks include output decoding.

**Table 33** Mean GPU latency in milliseconds per image or crop, measured on one RTX 3090. / denotes an unavailable

measurement.

Model Detection + recognition Crop recognition

ICDAR Series CC-OCR OCRBench v2 Overall English crops

OpenOCRv2 AR 475.12 429.19 525.12 452.88 22.87

OpenOCRv2 CTC 253.53 252.09 275.28 256.39 10.31

PP-OCRv6 Medium 1072.44 845.69 977.28 902.26 98.39

/ / / / /

Qwen4-35B-A3B

HunyuanOCR-1.5 21902.25 12843.86 12117.17 14047.74 119.87

PaddleOCR-VL-1.8 21343.79 12740.50 10831.28 13668.77 84.83

MiniCPM-OCR 1.0 75945.83 21087.74 16040.50 28264.42 201.56

OvisOCR3 99017.13 25013.78 28655.20 36539.23 165.26

Xiaomi-OCR-0 85614.29 36779.02 37353.59 44062.07 153.79

Qianfan-OCR 29362.45 24939.25 30495.71 26570.27 497.42

F**Zero-Shot Comparison on Recognition, Detection, and Spotting Benchmarks**

To complement the general OCR benchmarks in the main paper, we evaluate OpenOCRv2 on standard

benchmarks for text recognition, text detection, and end-to-end text spotting. Recognition measures

transcription accuracy on text crops, detection measures text localization, and spotting evaluates localization

and transcription jointly. We compare published results for methods developed for each task with our

measurements of pretrained dedicated OCR systems. Our measurements use fixed pretrained weights

without additional benchmark-specific fine-tuning, while published results retain their reported settings.

**F.1** **Scene Text Recognition**

We evaluate standalone text recognition on TextMuSS-Bench \[46\], BCTR \[62\], and Union14M-Benchmark \[61\],

covering ten scripts, four Chinese subsets, and seven English subsets. The three benchmarks contain 10,899,

133,284, and 407,888 crops, respectively. We evaluate the two OpenOCRv2 pipelines and the eight dedicated

OCR systems on all 552,071 crops, with detection bypassed. Zero-shot evaluation uses pretrained recognizers

without additional benchmark-specific fine-tuning in these experiments. Each system retains its native

preprocessing and decoding, and language-specific recognizers are selected using the subset metadata. All

scripts are evaluated with the available recognizer, and no samples are excluded because of language coverage.

Tables 34 and 35 report our measurements alongside the scene text recognition (STR) results provided in

ScriptMoE \[46\]. We evaluate the end-to-end version of OpenOCR-MLT released by ScriptMoE. Its accuracy

may differ from that of the recognition-specific version reported in ScriptMoE. We use the same recognition

**Table 34** Recognition performance on TextMuSS-Bench. Each cell reports accuracy (%) / 1 −NED and a leading decimal

point denotes a value below one. Avg is the arithmetic mean over all ten scripts for each metric. Published STR results

are taken from ScriptMoE \[46\] and dedicated OCR systems are evaluated in this work. Best results are in **bold** and

second-best results are underlined, with ties at the displayed precision sharing the same formatting.

Method Arabic Bangla Chinese Hindi Japanese Korean Latin Russian Thai Tibetan Avg

*Published STR Methods*

CRNN \[30\] 42.77 / .72 55.47 / .82 64.00 / .80 63.87 / .86 44.28 / .66 70.10 / .82 82.38 / .90 30.93 / .44 53.13 / .72 48.60 / .85 55.55 / .76

ABINet \[32\] 61.06 / .84 69.47 / .90 82.15 / .94 79.90 / .94 58.08 / .83 81.74 / .90 88.84 / .95 50.76 / .46 53.20 / .82 73.88 / .92 69.91 / .85

SVTR \[33\] 64.68 / .83 75.83 / .92 83.38 / .94 81.42 / .93 60.44 / .81 83.95 / .91 90.06 / .95 52.75 / .46 58.80 / .82 78.65 / .93 73.00 / .85

CPPD \[36\] 67.02 / .81 78.12 / .87 78.77 / .85 79.39 / .87 57.24 / .73 81.74 / .88 88.36 / .92 40.13 / .67 52.53 / .72 73.60 / .85 69.69 / .82

SVTRv2 \[35\] 70.85 / .86 83.46 / .92 93.23 / .97 84.73 / .94 66.67 / .85 85.86 / .92 91.52 / .95 47.91 / .41 66.27 / .83 85.39 / .95 77.59 / .86

MDiff4STR \[107\] 72.13 / .84 83.46 / .90 88.31 / .92 83.21 / .90 66.50 / .79 85.13 / .90 91.03 / .94 42.31 / .68 57.33 / .75 75.84 / .86 74.53 / .85

NRTR \[31\] 67.66 / .84 79.64 / .89 81.23 / .91 83.21 / .92 60.44 / .80 81.15 / .89 89.97 / .94 58.53 / .45 59.39 / .82 71.07 / .91 73.23 / .84

SEED \[90\] 66.60 / .80 80.92 / .89 84.62 / .90 83.46 / .90 62.12 / .75 82.77 / .88 90.64 / .94 51.80 / .72 56.53 / .76 76.40 / .87 73.59 / .84

PARSeq \[34\] 67.87 / .87 78.12 / .92 87.08 / .97 83.21 / .95 65.15 / .85 84.98 / .92 90.81 / **.96** 61.01 / .47 62.67 / .82 84.55 / .95 76.55 / .87

MAERec \[61\] 76.17 / .85 80.15 / .87 92.92 / .95 86.01 / .90 68.35 / .78 86.16 / .90 92.13 / .94 52.66 / .71 63.73 / .77 86.80 / .91 78.51 / .86

CDistNet \[108\] 71.28 / .87 82.95 / .92 89.23 / .96 85.50 / .95 67.51 / .86 85.42 / .91 91.18 / .95 59.49 / .45 64.13 / .83 82.87 / .94 77.96 / .86

SMTR \[109\] 70.43 / .83 77.86 / .91 88.92 / .96 85.24 / .94 65.32 / .84 85.27 / .91 91.06 / .95 51.99 / .44 62.93 / .84 82.87 / .93 76.19 / .86

SVTRv2-AR \[106\] 75.11 / .91 87.79 / **.94** 94.15 / .97 **87.28** / .96 69.36 / **.87** 85.86 / **.93** 92.27 / .95 59.30 / .45 69.60 / .85 86.80 / .95 80.75 / .88

ScriptMoE \[46\] **78.09** / **.92** **88.30** / **.94** **95.38** / **.98** 86.77 / **.97** **71.21** / **.87** **87.19** / **.93** 91.67 / **.96** 61.20 / .72 **72.00** / **.86** **88.76** / **.96** **82.06** / **.91**

*Dedicated OCR Systems (zero-shot)*

PP-OCRv6 Medium 0.00 / .00 0.00 / .02 82.77 / .88 0.25 / .02 57.74 / .75 1.03 / .05 87.71 / .93 0.00 / .06 0.00 / .04 0.00 / .00 22.95 / .28

OpenOCR-MLT **78.09** / .90 **88.30** / **.94** 95.08 / **.98** 87.02 / .96 70.37 / .86 87.04 / .92 **92.74** / **.96** **68.60** / .73 66.53 / .84 83.71 / .95 81.75 / .90

OpenOCR 0.00 / .00 0.00 / .02 81.23 / .87 0.25 / .02 21.72 / .42 1.03 / .03 84.16 / .91 0.00 / .08 0.00 / .04 0.00 / .00 18.84 / .24

Surya 48.30 / .67 21.12 / .28 68.31 / .78 61.07 / .79 46.97 / .66 57.00 / .65 78.91 / .86 45.64 / .55 20.27 / .40 0.00 / .00 44.76 / .57

docTR 0.00 / .00 0.00 / .01 0.00 / .03 0.25 / .02 0.34 / .04 0.29 / .04 79.13 / .87 0.00 / .05 0.00 / .03 0.00 / .00 8.00 / .11

EasyOCR 33.62 / .69 44.78 / .68 41.54 / .57 63.10 / .82 29.46 / .51 54.49 / .68 65.81 / .74 44.97 / .67 31.60 / .69 0.28 / .00 40.97 / .61

CnOCR 0.00 / .00 0.00 / .02 61.85 / .76 0.25 / .02 16.84 / .38 1.03 / .04 68.21 / .81 0.00 / .08 0.00 / .04 0.00 / .00 14.82 / .21

Tesseract 37.87 / .66 27.74 / .39 29.23 / .28 31.81 / .59 23.06 / .32 55.38 / .67 67.58 / .77 53.23 / .71 10.27 / .53 29.78 / .68 36.59 / .56

OpenOCRv2 CTC 58.30 / .78 71.76 / .86 89.54 / .93 76.08 / .91 60.94 / .79 81.00 / .88 89.65 / .94 66.03 / .75 54.40 / .80 73.60 / .92 72.13 / .86

OpenOCRv2 AR 68.09 / .82 80.41 / .87 92.62 / .96 81.93 / .93 67.51 / .85 83.21 / .89 92.05 / **.96** 67.27 / **.76** 65.07 / .81 82.02 / .94 78.02 / .88

scoring script. Accuracy measures exact transcription matches after Unicode NFKC normalization, whitespace

and Unicode punctuation/symbol removal, and lowercasing. TextMuSS-Bench additionally reports 1 −NED,

where each edit distance is divided by the longer string length and averaged over samples before subtraction

from one. Following the reference script, this edit similarity is computed before the accuracy-specific filtering

and lowercasing. Each benchmark average gives equal weight to its subsets and the two TextMuSS-Bench

metrics are averaged separately.

Among the evaluated dedicated OCR systems, OpenOCRv2 AR achieves the highest BCTR average of

87.06%, including 99.59% on Document and 90.86% on Web. Its averages on TextMuSS-Bench and Union14M-

Benchmark are 78.02% and 87.99%. OpenOCRv2 AR exceeds its CTC counterpart on all 21 subsets, with

average gains of 5.89, 4.81, and 9.77 percentage points on TextMuSS-Bench, BCTR, and Union14M-Benchmark,

respectively. The largest subset gain is on Multi-Oriented text, where AR reaches 85.68% compared with

50.47% for CTC. On Multi-Words, AR obtains 91.31%, the highest accuracy among the methods listed in the

table. The above results demonstrate the outstanding generalization ability of the OpenOCRv2 recognition

model. The recognizer maintains leading performance on standard scene text recognition benchmarks after

training on a large collection of data from diverse scenarios.

**F.2** **Scene Text Detection**

We evaluate scene text detection (STD) on MSRA-TD500 (200 images), CTW1500 (500 images), ICDAR 2015

(500 images), and Total-Text (300 images). Table 36 reports recall, precision, and F-measure at IoU@0.5 using

the evaluation code released with LRANet++ \[97\]. The pretrained detectors remain fixed and retain their

native preprocessing. The AR and CTC pipelines share one detector, reported once as OpenOCRv2-Det.

Before scoring, we apply the same fixed postprocessing to all dedicated OCR systems to match the word-level

annotations of ICDAR 2015 and Total-Text. Predicted regions are rectified and split at visual gaps between

foreground components. The resulting word polygons are mapped back to the original image and inherit the

**Table 35** Recognition accuracy (%) on BCTR \[62\] (Chinese) and Union14M-Benchmark \[61\] (English). Avg is the arithmetic

mean over the four and seven subsets, respectively. Published STR results are taken from ScriptMoE \[46\] and dedicated

OCR systems are evaluated in this work. Best results are in **bold** and second-best results are underlined, with ties at the

displayed precision sharing the same formatting.

BCTR Union14M-Benchmark

Method Document Handwriting Scene Web Avg Curve Multi-Oriented Artistic Contextless Salient Multi-Words General Avg

*Published STR Methods*

SVTRv2 \[35\] 99.49 70.13 78.48 87.28 83.85 91.22 94.67 78.11 85.37 85.99 88.30 82.05 86.53

ABINet \[32\] 96.92 51.56 67.31 80.24 74.01 76.75 74.51 66.22 73.43 72.43 62.00 74.84 71.45

PARSeq \[34\] 98.58 65.70 78.08 86.77 82.28 81.53 89.55 71.44 82.03 80.38 84.20 81.40 81.51

MAERec \[61\] 98.98 70.78 81.72 88.71 85.05 90.48 93.64 80.22 87.42 88.71 89.51 84.43 87.77

CDistNet \[108\] 97.94 65.87 76.44 85.97 81.56 88.09 90.80 74.44 84.08 84.61 87.09 81.54 84.38

SMTR \[109\] 99.14 66.62 78.07 87.48 82.83 89.82 94.59 77.67 84.72 85.36 87.82 82.41 86.06

SVTRv2-AR \[106\] 99.35 73.12 81.99 89.25 85.93 93.12 96.49 80.22 88.06 88.68 90.35 83.78 88.67

ScriptMoE \[46\] 99.47 74.79 89.80 86.85 93.49 96.71 81.78 87.55 89.10 89.87 84.15 88.95 **83.35**

*Dedicated OCR Systems (zero-shot)*

PP-OCRv6 Medium 99.33 67.08 82.77 82.61 62.12 18.19 71.44 83.06 62.65 82.87 70.90 64.46 **81.29**

OpenOCR-MLT 99.42 74.98 81.61 88.72 86.18 89.75 **93.98** **97.08** **83.89** **88.58** **89.72** **84.64** **89.66**

OpenOCR 96.08 63.97 70.85 83.88 78.70 40.27 9.35 61.00 80.49 47.57 79.13 63.39 54.46

Surya 95.78 34.03 34.81 63.10 56.93 13.11 37.91 31.33 54.04 22.52 70.21 56.10 40.75

docTR 2.55 2.54 0.00 0.00 1.27 3.26 1.61 20.33 47.11 9.02 48.61 50.40 25.76

EasyOCR 60.22 9.96 14.44 36.15 30.19 1.48 0.22 11.89 32.86 5.30 43.79 20.46 16.57

CnOCR 91.73 9.59 45.06 61.77 52.04 0.37 0.29 7.78 36.46 1.20 43.67 37.69 18.21 52.52 1.31 6.72 10.99 17.88 0.12 0.22 7.89 26.96 2.59 39.08 27.75 14.94

Tesseract

OpenOCRv2 CTC 99.40 67.28 74.28 88.04 82.25 85.70 50.47 76.56 86.52 82.33 89.14 76.77 78.21

OpenOCRv2 AR 75.76 82.03 93.94 85.68 83.11 88.45 89.27 84.15 87.99 **99.59** **90.86** **87.06** **91.31**

parent detection confidence. This step uses only image content and predicted polygons. MSRA-TD500 and

CTW1500 have text-line annotations and are evaluated without this splitting step. Recall and precision are

taken at the confidence threshold that maximizes F-measure over the original evaluation grid. OpenOCRv2-

Det ranks first or second among the eight detectors evaluated in the dedicated OCR comparison on all four

datasets. It achieves an F-measure of 80.84% on CTW1500, exceeding the strongest baseline, PP-OCRv6

Medium, by 12.44 percentage points. Its F-measures on MSRA-TD500, ICDAR 2015, and Total-Text are 85.11%,

57.40%, and 51.65%, respectively, using the same pretrained detector across the four datasets.

**F.3** **Scene Text Spotting**

We evaluate scene text spotting (STS) on CTW1500, Total-Text, Inverse-Text, and VinText, comprising 500,

300, 500, and 500 images, respectively. Each system pairs its detector with the corresponding pretrained

recognizer through the same perspective crop extraction. Before scoring Total-Text, Inverse-Text, and VinText,

we align predictions from the dedicated OCR systems with the word-level annotations using the same fixed

postprocessing rules and parameters. Image gaps provide candidate word boundaries, and whitespace in the

existing predicted transcription guides the assignment of words to the resulting regions. All non-whitespace

characters and their order are preserved, and each word region inherits its parent detection confidence.

CTW1500 is evaluated without word segmentation. We use the released LRANet++ evaluators for the three

English datasets and the original VinText evaluator, following their transcription matching and ignore rules.

All measured systems use no lexicon correction. Table 37 compares their F-measures after postprocessing

with the published results collected in LRANet++ \[97\]. Published training-data variants retain separate rows,

and all dedicated OCR systems use fixed pretrained checkpoints without additional benchmark-specific

fine-tuning. OpenOCRv2 AR and OpenOCRv2 CTC rank first and second, respectively, among the nine

evaluated dedicated OCR systems on all four datasets. The AR pipeline achieves F-measures of 66.23%,

48.34%, 36.87%, and 53.78%, improving over the strongest of the seven baseline systems by 14.74, 9.12, 16.19,

and 11.46 percentage points, respectively. On CTW1500, both pipelines also exceed the reported results of

DeepSolo (64.20%) and ESTextSpotter (64.90%), with F-measures of 66.23% for AR and 65.85% for CTC.

**Table 36** Scene text detection results (%). R, P, and F denote recall, precision, and F-measure at IoU@0.5. Published

results and the external-data flag (Ext.) are taken from Table XII of LRANet++ \[97\]. The symbols ✓and × indicate the

use and absence of external training data.\*denotes training with recognition supervision. Dedicated OCR results use the

same fixed word segmentation on ICDAR 2015 and Total-Text before benchmark scoring. MSRA-TD500 and CTW1500 are

evaluated without word segmentation. R and P are reported at the threshold maximizing F on the original evaluation

grid. Best and second-best values among all listed methods are in **bold** and underlined. / denotes an unreported value.

MSRA-TD500 CTW1500 ICDAR 2015 Total-Text

Method Ext. R P F R P F R P F R P F

*Published STD Methods* ✓

DRRG \[110\] 82.30 88.10 85.10 83.00 86.00 84.50 84.70 88.50 86.60 84.90 86.60 85.80 ✓

TextBPN \[111\] 84.50 86.60 85.60 83.60 86.50 85.00 / / / 85.20 90.80 87.90 ✓

FSG \[112\] 84.80 91.60 88.10 82.40 88.10 85.20 87.30 90.90 89.10 85.70 90.70 88.10 ✓

TextPMs \[113\] 87.00 91.00 88.90 83.80 87.80 85.70 84.90 89.90 87.40 87.70 90.00 88.80 ✓

DB++ \[114\] 83.30 91.50 87.20 82.80 87.90 85.30 83.90 90.90 87.30 83.20 88.90 86.00 ✓ 86.80 93.70 90.10 84.70 88.30 86.50 / / / 87.90 92.40 90.10

TextBPN++ \[115\] ✓

CBNet \[116\] 84.80 91.10 87.80 81.90 89.00 85.30 / / / 82.50 90.10 86.10 ✓

STD \[117\] 86.90 92.80 89.80 84.90 88.50 86.70 85.20 88.90 87.00 83.90 90.70 87.20

IAST \[118\]\* × / / / 84.80 89.20 86.90 86.60 92.50 89.50 85.20 89.70 **94.70** ✓ / / / 80.40 82.80 81.60 / / / 77.90 83.50 80.60

TextRay \[119\] ×

FCENet \[85\] / / / 80.70 85.70 83.10 84.20 85.10 84.60 79.80 87.40 83.40 ✓

ABCNet v2 \[120\]\* 81.30 89.40 85.20 83.80 85.60 84.70 86.00 90.40 88.10 84.10 89.20 87.00 ×

TextDCT \[25\] / / / 81.50 84.70 83.10 83.70 86.90 85.30 80.50 85.80 83.00 ✓

TPSNet \[121\]\* / / / 86.30 88.70 87.50 87.80 90.50 89.10 86.80 90.20 88.50 × 80.40 89.80 84.80 82.70 87.90 85.20 85.60 88.10 86.80 83.60 89.20 86.30

CT-Net \[24\] ✓

DPText-DETR \[87\] / / / 86.20 91.70 88.80 / / / 86.40 91.80 89.00 ✓

DeepSolo \[122\]\* / / / 85.00 88.90 87.40 92.80 90.00 82.10 93.10 87.30 **93.20** ✓

OmniParser \[123\]\* / / / 87.60 87.90 87.80 90.30 90.70 88.60 88.40 88.50 **91.00** ✓ 88.30 92.00 90.10 84.30 88.20 86.20 / / / 85.00 89.30 87.10

LayoutFormer \[124\] ×

LRANet \[26\] 85.30 89.10 87.20 84.90 89.10 86.90 / / / 85.70 90.50 88.10 ×

LRANet++ \[97\] 86.30 88.50 87.40 85.30 89.10 87.20 86.70 89.60 88.10 85.20 91.10 88.10 ✓

LRANet++ \[97\] 87.00 92.80 89.80 87.30 90.10 88.90 87.30 91.80 89.50 87.50 91.80 89.60 ✓

LRANet++ \[97\]\* 92.80 88.00 92.60 **88.90** **94.20** **91.50** **88.10** **90.30** **93.90** **90.90** **89.10** **90.80**

*Dedicated OCR Systems (zero-shot)*

PP-OCRv6 Medium / 86.43 86.28 86.35 65.40 71.70 68.40 53.06 57.73 55.29 43.59 47.75 45.57

OpenOCR / 83.85 69.22 75.84 58.67 41.71 48.76 54.12 44.67 48.94 54.43 41.90 47.35

Surya / 32.82 55.04 41.12 42.19 62.62 50.41 18.05 23.57 20.45 28.36 42.72 34.09

docTR / 6.70 17.41 9.68 22.47 26.68 24.39 46.94 40.22 43.32 28.77 74.50 41.51

EasyOCR / 69.42 46.44 55.65 57.59 47.78 52.23 61.34 59.81 60.57 62.78 55.07 58.67

CnOCR / 77.32 86.21 81.52 66.48 68.52 67.48 39.53 50.40 44.31 50.45 51.17 50.81

Tesseract / 20.96 2.78 4.92 26.19 19.49 22.35 15.41 2.28 3.98 22.81 3.95 6.74

OpenOCRv2-Det / 83.51 86.79 85.11 80.13 81.56 80.84 59.17 55.74 57.40 50.90 52.42 51.65

**Table 37** Scene text spotting F-measure (%). Published scores are taken from LRANet++ \[97\], using the None lexicon

columns for the English datasets and the reported VinText results. Dictionary-guided (+D) variants are excluded. Target

FT records separate benchmark fine-tuning for CTW1500, Total-Text, and VinText, including partial model fine-tuning. ✓

indicates confirmed fine-tuning and × indicates no additional fine-tuning in the evaluation setup. For published methods,

FT is checked against the original papers or released training configurations. Dedicated OCR results use the same

fixed word segmentation based on image content and predicted transcriptions on Total-Text, Inverse-Text, and VinText.

CTW1500 is evaluated without word segmentation. All measured systems use frozen pretrained weights without lexicon

correction. Best and second-best scores are in **bold** and underlined. / denotes an unavailable result or detail.

Target FT F-measure (%)

Method

CTW1500 Total-Text VinText CTW1500 Total-Text Inverse-Text VinText

*Published STS Methods* ✓ ✓

TextDragon \[125\] / 39.70 48.80 / / ✓

MANGO \[126\] / / 58.90 72.90 / /

ABCNet v2 \[120\] / / / 57.50 70.40 34.50 /

TESTR \[86\] / / / 56.00 73.30 61.90 / ✓ ✓ ✓ 51.80 74.30 55.40 71.10

SwinTextSpotter \[127\]

TPSNet \[121\] / / / 59.70 76.10 / /

SPTS \[128\] / / / 63.60 74.20 38.30 / ✓ ✓

ABINet++ \[129\] / 60.20 77.60 / / ✓ ✓

DeepSolo \[122\] / 64.20 79.70 64.60 / ✓ ✓ / 66.40 78.70 / /

UNITS \[130\] ✓ ✓

SPTS v2 \[94\] / 63.60 75.50 63.40 / ✓ ✓

ESTextSpotter \[131\] / 64.90 80.80 / 73.60

IAST \[118\] / / / 62.40 71.90 68.80 / ✓ / / 56.00 / / 73.00

FastTextSpotter \[132\]

OmniParser \[123\] / / / 66.80 84.00 / / ✓ ✓

LSGSpotter \[133\] / 68.90 81.50 73.70 / ✓ ✓

LRANet++ \[97\] / / **70.70** **84.60** **75.30**

TTS \[134\] / / / / 78.20 / / ✓ / / / 82.50 68.80 /

DeepSolo \[122\] ✓

SwinTextSpotter v2 \[95\] / / / 78.60 64.80 73.10

InstructOCR \[135\] / / / / 77.10 / / ✓

ABCNet \[23\] / / / / / 54.20 ✓

Mask TextSpotter v3 \[136\] / / / / / 53.40 ✓

LRANet++ \[97\] / / / / / **75.60**

*Dedicated OCR Systems (zero-shot)* × × ×

PP-OCRv6 Medium 51.49 37.40 20.68 42.32 × × ×

OpenOCR 31.57 39.22 20.67 23.12 × × ×

Surya 26.11 22.86 9.03 33.14 × × ×

docTR 15.32 37.04 13.32 33.98 × × ×

EasyOCR 23.03 39.07 18.15 41.22 × × ×

CnOCR 31.63 33.43 13.05 17.72 × × ×

Tesseract 6.31 2.99 0.81 2.73 × × ×

OpenOCRv2 CTC 65.85 47.87 35.67 52.87 × × ×

OpenOCRv2 AR 66.23 48.34 36.87 53.78

## G Limitations

Reading order and duplicate detections remain sources of error in full-page OCR. On English full-page OCR,

the AR pipeline obtains an NSES of 98.18 and an official task score of 79.11 (Table 18). Inspection of the

saved predictions shows that lines from adjacent columns can be interleaved and that overlapping regions

can introduce repeated text. These errors affect the page transcription even when individual text regions

are recognized correctly. Better reading-order estimation and duplicate-region suppression could improve

full-page OCR.

Word boxes in the current pipeline are estimated from line-level predictions. For tasks requiring word boxes,

we split recognized lines at whitespace and interpolate word coordinates within each line region according to

character spans (Appendix B). This assumes approximately uniform character spacing and can give imprecise

boundaries when character widths or spacing vary. Character-level alignment or direct word localization

could improve the coordinates used for text spotting and grounding.
