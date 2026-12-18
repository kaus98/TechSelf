---
title: "Open Vision Banana: A Fully Open Recipe for Generative Visual Perception"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.15844"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:37:53+00:00"
tags: []
---

# Open Vision Banana: A Fully Open Recipe for Generative Visual Perception

_Original: https://arxiv.org/pdf/2611.15844_

Valentinos Pariza1∗ Arpit Jadon1,2\* Jona Ruthardt1

Ryousuke Yamada1,3 A. Sophia Koepke4,5 Andrei Bursuc6 Yuki M. Asano1

1Fundamental AI Lab, University of Technology Nuremberg 2DLR 3AIST 4University of Tübingen, Tübingen AI Center 5TUM, MCML 6valeo.ai

![Figure 1](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-01.png)

*Figure 1. **Overview of the Open Vision Banana (OVB) recipe and analysis framework.** Open image generators are adapted on public datasets to express perception outputs as RGB images. The research questions (RQs) are addressed in Sec. 4. *Bottom:* predictions of the zero-shot OVB 9B on in-the-wild photos, with a shortened prompt version below the output (full templates in Appendix F.1).*

## Abstract

*Recent work suggests that pretrained image generators* *encode real-world understanding beyond image synthesis.* *Vision Banana exploits this by framing vision tasks as con-* *ditional image editing. However, its data, weights, code,* *and implementation details are not public. We present Open* *Vision Banana (OVB), a fully open and reproducible recipe* *for converting pretrained generators into unified multi-* *task perception systems. Our analyses identify the design* *choices that matter most for generalization, including color* *encoding, prompt design, parameter adaptation, and task* *balancing. These choices interact, so individually helpful* *choices can hurt when combined with others.* *Starting from 4B and 9B parameter open-weight base* *models and using 2.1M–3.8M training pairs from pub-* *lic datasets, OVB surpasses Vision Banana’s reported* *Cityscapes zero-shot performance (73.9 vs. 69.9 mIoU) and* *state-of-the-art affine-invariant depth estimators. Its non-* *zero-shot variants come within five points of Vision Banana* *on referring and reasoning segmentation but remain fur-* *ther behind on instance segmentation. All models largely* *retain the base model’s image-editing abilities. With leg-*

*end ensembling, we introduce a test-time scaling method* *for generator-based perception. It segments an image under* *several class–color legends and fuses the results by majority* *vote, correcting unstable color–class bindings and improv-* *ing mIoU by up to* 8.7 *points on Cityscapes and* 15.0 *points* *on COCO-Object without retraining. We release the dataset* *processing and setup pipeline, the training and evaluation* *code* §*, and the final, intermediate, and ablation check-* *points*

*.* **Project website:** openvisionbanana.github.io

## 1. Introduction

Image generation models have become increasingly capable of producing realistic and coherent visual content \[43, 105\]. A growing line of work argues that this capability reflects general visual understanding that can be utilized for perception tasks \[34, 38, 39, 127\]. Vision Banana \[23\] demonstrates that a sufficiently capable image generator can become a generalist visual perception model by rendering predictions as RGB images. It rivals domain specialists on segmentation and geometry while largely keeping the generator’s editing abilities. How-

ever, its base model, data and code are proprietary, so it is unclear which components account for these results. Does the paradigm transfer to public image generators, and how do design choices not elaborated in the Vision Banana report affect the model? We introduce **Open Vision Banana (OVB)**

, a fully reproducible recipe and set of models for generative visual perception. To derive this recipe, we systematically study the design choices that turn an image generator into a perception model. As shown in Fig. 1, the analysis spans the type and composition of training data, target representations and prompt design, the choice of parameters to adapt, and inference-time readout (decoding generated RGB raw output to task-specific final format). Our experiments show that these choices have large effects and can depend on one another. A model may locate the right region yet score poorly because it paints the wrong color or breaks an output convention. In particular, low-level decisions such as the palette and prompt wording strongly affect accuracy. Finally, we introduce *legend ensembling*, which segments an image under several randomly drawn color legends and fuses the passes by majority vote. Without retraining, it improves the zero-shot 9B model by up to 8.7 mIoU on Cityscapes and 15.0 mIoU on COCO-Object, with gains mostly from fixing colors bound to wrong classes. Open Vision Banana makes four main contributions:

- **A fully open recipe** for adapting public image generators to four segmentation tasks, depth and surface normal estimation using only public data. We release the complete data pipeline, training code, and model checkpoints.

- **Controlled experiments** on performance-critical design choices, with an analysis of failure modes.

- **Legend ensembling**, a training-free test-time scaling method for generator-based segmentation.

- **Competitive open models** that surpass Vision Banana on Cityscapes, come close to it on referring and reasoning segmentation, perform well on depth and surface normals, and largely retain their editing abilities.

## 2. Open Vision Banana Recipe

OVB turns a pretrained image generator into a perception model without task-specific heads: given an input image x and an instruction p, it generates an RGB image y that a deterministic, task-specific readout converts into a prediction. We release the **base generators**, fine-tuned FLUX.2-Klein models at 4B and 9B scale \[43\]. All transformer parameters are trained, from the input and context embedders to the output layers. The VAE and text encoder stay frozen.

### 2.1. RGB Task Modeling

Each task has a deterministic encoder that renders an annotation as an RGB target and a decoder that reads a generated

image back into a prediction. Both use per-sample metadata such as the color legend, depth scaling and resizing.

#### 2.1.1. Color Mapping for Segmentation Tasks

Prompts specify colors as RGB triplets, hexadecimal codes (64 most-separated colors of a 200-color palette, research question S2), or as one of 37 common color names. Black is reserved for background. Prompt templates and color notation vary across samples. **Semantic segmentation.** The prompt lists the requested classes with their colors. Colors are assigned at random for each sample, using the same procedure during training and inference. Given the classes present in an image, training examples request a random subset in 70% of cases, all present classes in 15%, and a subset augmented with absent negative classes in the remaining 15% (Fig. 9). Negative classes teach the model not to hallucinate absent masks. The target paints each prompted class in its assigned color and leaves all other pixels black. At inference, each generated pixel is assigned to the nearest prompted color or to background. **Instance segmentation.** Each prompt names one category and lists 32 colors. We keep the 32 largest instances, sort them by their leftmost pixel and paint the i-th instance in the i-th color (Appendix E.2.3). The fixed order makes training targets unique for each image and prompt. Evaluation matches predicted and ground-truth instances by over-lap without penalizing alternative color assignments. The readout follows Vision Banana, adding color snapping, gap filling, and GrabCut refinement (Appendix B.2). **Referring segmentation.** Each prompt pairs the referring expression with a color sampled independently from the named palette. The model renders the referred region in that color, which is converted to a binary mask at readout.

#### 2.1.2. Color Mapping for Geometry Tasks

**Depth.** Following prior work \[5, 37\], depth is encoded as affine-invariant inverse depth: valid values are normalized per image to the RGB range and replicated across channels, so nearer points are brighter (figures use a spectral colormap). At inference, the prediction is mapped back to inverse depth and evaluated after per-image affine alignment. **Surface normals.** Normals are converted to a common camera-space convention and each vector component is mapped linearly to one normalized RGB channel. At inference, the RGB prediction is mapped back to cameraspace vectors and normalized to unit length. For both depth and surface-normal tasks, the prompts explicitly state the expected output representation. Further geometric encoding details are provided in Sec. B.1.

### 2.2. Public Data Mixture

Vision Banana fine-tunes a proprietary base model on proprietary vision data mixed with the base model’s original

training data. We only use public datasets. We mix *Percep-* *tion data* with replay data from public text-to-image, imageediting, and identity-reconstruction datasets. The resulting pools contain 2.1M training pairs for the zero-shot models and 3.8M for the non-zero-shot models (Appendix C.2). Appendix Tables 15 and 16 give the sampling weight for each task and the datasets and their shares within each task.

### 2.3. Training and Evaluation

Because all targets are RGB images, we train with the base generator’s rectified-flow objective \[54\]. The only taskdependent element is the validity mask described below. We encode the target as zy, sample Gaussian noise ϵ and a uni-formly distributed interpolation coefficient t ∈(0, 1\], and form zt = (1−t)zy +tϵ. Conditioned on clean image x and text prompt p, the transformer predicts ˆv = vθ(zt, t, p, x) with flow target ϵ −zy. Let mj indicate whether the latent position j is supervised and C be the number of latent channels. We use

![Equation 2](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-02.png)

Geometry annotations contain undefined regions encoded by placeholder colors that a model might learn to reproduce (Fig. 13). Such regions account for about 8% of target pixels in the non-zero-shot pool and are therefore excluded from the loss using a validity mask. Zero-shot models (2% invalid target regions) and non-geometry tasks use no mask and standard flow-matching. For masked training, the validity mask follows the image transforms and is area-resized to the latent grid; positions with at least 50% valid coverage contribute to the loss. We use no erosion in the final models, exclude samples with no valid latent positions, and normalize each eligible sample by its valid area.

We train full-scale models for 100K steps at a global batch size of 192 on aspect-ratio buckets of about 5122pixels (512×512, 576×448, 608×416, and their transposes). We use AdamW \[56\] (weight decay 10−4), FSDP, and bf16 autocast with fp32 parameters, using a constant learning rate after linear warmup: 5×10−6(500 warmup steps) for 4B and 2×10−6(1,000 steps) for 9B. Each epoch draws 1M samples with replacement, split across tasks following Appendix Table 15. Training thus spans about 19 epochs. Final models use weight-space averaging of a few late transformer checkpoints (Appendix C.1). The non-zero-shot runs took about 73 h on 16 NVIDIA GH200 GPUs (4B) and 79 h on 32 (9B).

The evaluation protocol adopts standard metrics for each task and is specified in Appendix C.3. All models sample with 28 steps and a guidance scale of 3.5. The datasets used for evaluation are listed in Appendix Table 16.

**Comparison of OVB with specialist and general-** Table 1. **ist models** on six perception benchmarks, zero-shot (ZS ✓) and non-zero-shot (✗): semantic segmentation (Cityscapes val, mIoU), referring segmentation (RefCOCOg val-UMD, cIoU), reasoning segmentation (ReasonSeg val, gIoU), instance segmentation (SA- Co/Gold, cgF1), depth (NYUv2, δ1 in %) and surface normals (NYUv2, mean angular error in degrees). Geometry protocols and per-dataset results are given in Sec. D.6.

## ZS SemSeg

## RefSeg

## ReaSeg

## InstSeg

## Depth

## Normal

## Model

![Equation 1](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-01.png)

mIoU↑

cIoU↑

gIoU

cgF1

err.↓

*Open generator-based generalists*

✓ 73.9⋄ OVB 9B

37.9⋄ 67.1⋆ 57.4 (65.6)

97.4 19.85

(36.4)

✗ 75.7⋄ OVB 9B

**40.1**⋄ 68.6⋆ 69.2

**99.0** 13.51 (38.7)

(69.7)

✓ 71.3⋄ OVB 4B

34.7⋄ 67.9⋆ 57.0 (65.1)

97.5 19.87 (33.7)

✗ **76.4**⋄ OVB 4B

36.6⋄ **74.6**⋆ 65.6 (69.2)

**13.21** 98.7 (35.4)

✓ ZS Vision Learners‡\[53\] 25.7† 20.5A n/a n/a n/a —

✓ RINO-Zero‡\[114\] 24.3† 20.2A 40.3 n/a — —

✓ DICEPTION \[127\] — — n/a — — 18.3 ✗ 30.0§ **80.3** SenseNova-Vision \[30\] 71.2 63.2 — 14.4

*Proprietary generator-based generalists* ✓ 79.3⋆ 47.5⋆ Vision Banana \[23\] 69.9 73.8 94.8 17.8

*Aggregated task specialists* ✗ Best specialist 84.2 83.8 65.0 61.2 — — ✓ 77.0⋆ Best specialist 65.2 73.4 24.6 98.0 16.2

Best and second-best are marked among open generator-based generalists only. n/a task not supported by the model — no comparable setup.⋄legend ensembling, perpass mean in small grey: 20 passes on Cityscapes and 11 on SA-Co/Gold. OVB SA- Co/Gold scores include an MLLM gate.⋆MLLM used to simplify the task.†imagelevel oracle of present classes.‡frozen Qwen-Image-Edit.§released checkpoint, evaluated as in Sec. 3.3.Aoutput axis calibrated before normal scoring. OVB depth uses per-image disparity-affine alignment, Vision Banana reports metric depth.

## 3. Evaluating Open Vision Banana

**Setup.** We evaluate four OVB models, obtained by fine-tuning FLUX.2 Klein 4B and 9B under two data regimes. Following the dense-prediction literature \[37, 39, 113, 131\],

*zero-shot* refers to datasets excluded from training, while the tasks themselves are seen during training: the zero-shot models are never trained on any evaluation benchmark. The

*non-zero-shot* models additionally train on the training splits of some evaluation datasets (Appendix Table 16) and compute the geometry loss only on valid pixels (Sec. 2.3). Unless noted, segmentation uses the random-draw protocol that re-samples class–color assignments for every image. **Legend ensembling and test-time scaling in brief.** For semantic and instance segmentation, scores marked⋄

use legend ensembling (Sec. 3.4), a majority vote over a fixed number of passes with different color legends (20 on Cityscapes, 90 on COCO-Object, 11 on SA-Co/Gold), with the mean single-pass score in parentheses.

### 3.1. Semantic Segmentation Performance

We evaluate on Cityscapes \[13\] and COCO-Object \[48\]. All 19 Cityscapes classes fit in one prompt. The 80 categories

∗COCO- Table 2. **Semantic segmentation on COCO-Object.** trained (w/o masks).⋄Legend ensembling (90 passes).

## Method

53.0⋄ **mIoU** ↑ 37.9 38.4 41.0 41.8 42.0 46.5 49.4

**59.3**⋄

(38.7)

(45.0)

exceed the 512-token text window that FLUX.2 Klein models are trained with, so each pass splits them into three disjoint groups of 26–27 classes, each prompted in its own sub-pass. Each pass redraws the class partition and the class– color assignments. Legend draws and the generation seed are fixed, so every fine-tuned model sees identical prompts and noise. We compute mIoU at the native evaluation resolution against the GT maps. **Cityscapes.** With test-time scaling, the zero-shot (ZS) 9B model reaches 73.9 mIoU (Tab. 1), ahead of the strongest zero-shot specialist (SAM 3, 65.2) and the generalists Vision Banana (69.9) and non-zero-shot SenseNova- Vision (71.2). With target-benchmark data, the non-zero-shot 4B model reaches 76.4 mIoU, the best OVB result. Cityscapes makes up only 0.13% of the non-zero-shot training samples, and the zero-shot models already reach 71.3 (4B) and 73.9 (9B) mIoU without Cityscapes data. The non-zero-shot recipe improves these results by 5.1 and 1.8 points, respectively, although these differences also reflect other changes to the training mixture. **COCO-Object.** Table 2 compares against recent task specialists that, like OVB, receive the class names and are evaluated on the 80 object classes plus background. With test-time scaling, the zero-shot 9B model surpasses all of them, including the CLIP+SAM pipelines CorrCLIP and OV-Stitcher and the LLaVA-based FSeg-LLaVA, while its mean single pass is on par with the diffusion-based Diff- Segmenter and iSeg. Test-time scaling helps far more here than on Cityscapes because, with 80 classes, most errors come from colors bound to the wrong class (Sec. 3.4). Appendix D.1 studies pruning the legend to the classes that an MLLM (Qwen3-VL-8B-Instruct or Gemma4 31B) judges present in the image. Figure 2 shows single-pass zero-shot Cityscapes and COCO-Object predictions.

### 3.2. Referring and Reasoning Segmentation

We report cIoU on RefCOCOg val (UMD) and gIoU on ReasonSeg val (Appendix C.3). RefCOCOg expressions are used unchanged, while Gemma4 31B rewrites Reason- Seg queries into explicit ones. **ReasonSeg.** The zero-shot 4B model reaches 67.9 gIoU (Tab. 3), outperforming SegZero and RSVP-GPT-4o, as well as the target-trained LISA and SenseNova-Vision. SAM 3 and Vision Banana score higher, but both use

*Figure 2. **Zero-shot OVB 9B predictions** (top: input, bottom: prediction): semantic segmentation (after readout) on Cityscapes and COCO-Object-80, and instance segmentation of “football helmet” on SA-Co/Gold. Prompts are listed in Appendix F.1.*

*Table 4. **Referring segmen-** **tation on RefCOCOg val** **(UMD).***

## Reasoning segmenta-

*Table 3. **tion on ReasonSeg val.** Gemini: Gemini 2.5 Pro.*

**ZS gIoU**↑ **Model** ✗ X-SAM-Phi-3-3.8B \[93\] 56.6 ✗ LISA-13B-LLaVA-1.5 \[44\] 65.0 ✗ SenseNova-Vision \[30\] 63.2 ✓ SegZero-Qwen2.5-VL-7B \[55\] 62.6 ✓ RSVP-GPT-4o \[57\] 64.7 ✓ SAM 3 \[11\] + Gemini 77.0 ✓ **79.3** Vision Banana \[23\] + Gemini ✓ OVB 4B + Gemma4 67.9 ✗ OVB 4B + Gemma4 74.6

**ZS cIoU**↑ **Model** ✗ HyperSeg-Phi2-2.7B \[102\] 79.4 ✗ **83.8** X-SAM-Phi3-3.8B \[93\] ✗ SenseNova-Vision \[30\] 80.3 ✓ HybridGL \[52\] 51.3 ✓ LocHeads-13B \[35\] 67.7 ✓ SAM 3 \[11\] + Gemini 73.4 ✓ Vision Banana \[23\] 73.8 ✓ OVB 9B 57.4 ✗ OVB 9B 69.2

Gemini 2.5 Pro as their reasoner and SAM 3 also uses it to refine its masks iteratively. Appendix Table 19 disentangles the contributions of the base model, fine-tuning, and query rewriting. Rewriting helps the fine-tuned model far more than the pretrained one (+26.7 vs. +5.6 gIoU), so explicit expressions pay off only once fine-tuning has taught the model to segment. The non-zero-shot recipe gains more on raw queries than with rewriting, suggesting that it partly learns to resolve implicit queries itself, having seen some reasoning data during training. Swapping the rewriter changes the scores little, whereas frozen Nano Banana Pro, the base of Vision Banana, already reaches 70.2 gIoU on raw queries \[17\]. The choice of reasoner therefore matters much less than the perception ability of the base generator. Even on raw ReasonSeg queries, OVB often segments the region that the query implies (Fig. 3).

**RefCOCOg.** The zero-shot 9B model reaches 57.4 cIoU (Tab. 4), ahead of zero-shot HybridGL but behind LocalizationHeads-LLaVA, SAM 3 with Gemini 2.5 Pro, and Vision Banana. OVB resolves long compositional expressions without a dedicated grounding module, whereas the stronger entries use an MLLM to interpret the expression or, in the case of Vision Banana, build on Nano Banana Pro, a proprietary generator of undisclosed but probably larger size. With the target training splits (non-zero-shot

**L:** *the place where piano players should sit* **R:** *After cooking, consuming food,* *and preparing for food, where can we throw away the rest of the food and scraps?*

*Figure 3. **Zero-shot reasoning segmentation on ReasonSeg with** **OVB 9B.** The predicted mask is overlaid on the input. Each expression is the **raw ReasonSeg query** without any rewriting and fills {expression} in the base prompt template of Sec. F.1.*

regime), the 9B model reaches 69.2 cIoU. On RefCOCOg, OVB follows object outlines more tightly than the ground truth (Fig. 18 in the appendix).

### 3.3. Instance Segmentation Performance

⋄is legend Table 5. **Instance segmentation on SA-Co/Gold.** ensembling score (Sec. 3.4), with the mean single-pass score over R=11 passes in parentheses.†evaluate the released checkpoint.

**cgF1** ↑ **MCC** ↑ **pmF1** ↑ **Model** **ZS**

✗ SenseNova-Vision†\[30\] 30.0 0.72 39.8 ✗ 0.82 66.1 SAM 3 \[11\] 54.1 ✗ **61.2** **0.86** **70.8** SAM 3 + Llama 3.2 (ft) ✓ gDINO-T \[51\] 3.3 0.15 16.2 ✓ LLMDet-L \[21\] 6.5 0.21 27.3 ✓ Gemini 2.5 \[26\] 13.0 0.29 46.1 ✓ APE-D \[84\] 16.4 0.40 36.9 ✓ DINO-X \[76\] 21.3 0.38 55.2 ✓ OWLv2 \[64\] 24.6 0.57 42.0 ✓ VB + Gemini 3.1 Flash-Lite 47.5 0.84 56.0 ✓ 37.4⋄(36.0) 46.1⋄(44.2) OVB 9B + Qwen3-VL-8B-Inst 0.81(0.81) ✗ 39.6⋄(38.1) 48.2⋄(46.5)

OVB 9B + Qwen3-VL-8B-Inst 0.81(0.82)

✓ 37.9⋄(36.4) 47.3⋄(45.5) OVB 9B + Qwen3-VL-30B-A3B 0.80(0.80) ✗ 40.1⋄(38.7) 49.6⋄(47.8) OVB 9B + Qwen3-VL-30B-A3B 0.80(0.80)

We use the instance interface of Sec. 2.1 and report cgF1, IL-MCC, and pmF1 on SA-Co/Gold (Appendix C.3). A Qwen3-VL-8B-Instruct presence gate checks for the queried category before OVB paints its instances. Readout details appear in Sec. B.2. SenseNova-Vision evaluation uses the same gate and a panoptic prompt naming only the query, dropping instances with other labels as in its benchmark parsing. The model is non-zero-shot, since it trains on SA-1B images used by one SA-Co/Gold subset. With legend ensembling over 11 passes, the zero-shot 9B model reaches 37.4 cgF1 (Tab. 5, mean single pass 36.0), ahead of OWLv2, DINO-X, and APE-D and almost 3 times the score of Gemini 2.5. The non-zero-shot SAM 3 and Vision Banana remain ahead (54.1 and 47.5). Ensembling raises the non-zero-shot 9B model from 38.1 to 39.6 cgF1, and the Qwen3-VL-30B-A3B gate lifts the two ensembled scores

to 37.9 and 40.1. Figure 2 shows zero-shot predictions on SA-Co/Gold, where instances of the same category receive distinct colors despite overlap or partial occlusion.

### 3.4. Test-time Scaling through Legend Ensembling

Legend ensembling varies the class–color legend in the prompt across R passes over the same image while keeping the generation seed fixed. Each pass is read out with its own legend, and the resulting class maps are fused by per-pixel majority vote (see Fig. 4). A black pixel is a vote for the background class on COCO-Object and no vote on Cityscapes, which has no background class. For instance segmentation, each pass permutes the 32 instance colors. Since these colors carry no class identity, the vote uses the binary instance masks of each pass and keeps the instances and pixels found in at least half the passes (Appendix B.2).

![Figure 4](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-02.png)

*Figure 4. **Test-time scaling via legend ensembling.** Each pass’s RGB output ˆyr is read out with its own class–color legend into a class map ˆar, and the R class maps are fused by per-pixel majority*

vote into ˆa. Here, the readout maps are shown in the standard Cityscapes palette.

**Scaling behavior.** The vote consensus improves with the number of passes (Fig. 5, dashed lines show single passes). On Cityscapes, the 9B model climbs quickly from 65.4 mIoU at pass 1 (65.6 on average over single passes) and saturates at about 74 mIoU after 10–15 passes, whereas COCO-Object, with 80 classes, keeps improving over many more passes. On SA-Co/Gold, each prompt names one category, so there are fewer binding errors to correct and the gain is smaller. Ensembling still improves the 9B model to 37.5 cgF1, reached after 8 passes. Figure 7 shows how the predictions evolve as passes grow. **Color binding and region segmentation errors.** As a diagnostic, we relabel each predicted connected region with its majority ground-truth class (*oracle* in Tab. 6). The oracle score is high from early in training while the standard score keeps rising, so OVB learns to delineate regions well

![Figure 5](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-03.png)

*Figure 5. **Test-time scaling across segmentation benchmarks.** Legend-ensembling improves zero-shot OVB 4B and 9B predictions as passes R increase. Per pass, semantic legends are redrawn and instance colors are permuted. Stars mark peak consensus, which gives the “up to” gains quoted in the paper relative to pass 1. SA-Co/Gold curves use the Qwen3-VL-8B-Instruct gate.*

*Table 6. **Color binding vs. region segmentation quality** of zero-shot OVB 9B on Cityscapes. *Standard readout* decodes predictions based on the prompted class–color legend. *Oracle relabeling* assigns the majority ground-truth class to predicted connected regions, removing color-binding errors and isolating region errors.*

IoU ↑ **(a) Training progression (**R=1)

## (b) Final Model

![Equation 3](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-03.png)

12.5K 22.5K 56.3K 74.3K 93K

**73.9** 65.4 **85.9** 85.6

Standard readout 51.1 56.7 61.2 65.5 68.1 Oracle relabeling 83.6 84.7 85.9 85.2 85.9

before it reliably paints them in the prompted colors. For the final 9B model, the oracle score far exceeds the singlepass score on Cityscapes (85.9 vs. 65.4 mIoU). Ensembling raises the standard score to 73.9 while the oracle score stays at 85.6, suggesting that much of the gain comes from correcting class–color bindings and the regions themselves barely change. Single-pass errors are commonly of three kinds: whole regions bound to a wrong class, unassigned pixels left black, and small speckles along object contours, where blended colors are read out as a wrong class. Legend ensembling reduces all three (see Fig. 7). **Class-wise gains and uncertainty.** Figure 6 shows that the benefit is largest for infrequent and thin classes, which have the least stable color assignments in a single pass (e.g., “train” gains +34.4 IoU), while large, frequent classes improve little. Moreover, the agreement across passes provides empirical *per-pixel confidence estimates*. The 6% of Cityscapes pixels with agreement below 0.9 account for 58% of all errors and are concentrated near object boundaries (Appendix D.5, Fig. 10). **Cost of test-time scaling.** With the standard 28-step sampler, legend ensembling multiplies the inference cost by R. Table 7 removes most of this cost at inference time with five components (a–e), without retraining or an external model (Appendix D.3). **(a)** Segmentation maps consist of large uniform regions and need far fewer denoising steps than natural images, so 4 steps replace 28. **(b)** On COCO-

*Table 7. **Cost of legend ensembling** for zero-shot OVB 9B. Ensemble rows use the standard 28 steps with guidance. Indented rows change the sampler cumulatively, with **(a) 4 instead of 28** **steps**, **(b) class shortlist**, **(c) first-step guidance**, **(d) input-token** **cache**, and **(e) fewer passes**. Cost is the total generation time relative to one standard pass and for (b-e) includes the three passes*

![Figure 6](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-04.png)

*Figure 6. **Per-class test-time scaling on Cityscapes.** Per-class IoU of the zero-shot OVB 9B on the Cityscapes validation set for legend ensembles of size R. Color encodes the gain over the R=1 baseline, from no change (white) to the largest gain, +34.4 points on Train (dark red).*

Object, three 2-step passes identify the classes in an image, and later passes use one legend with only these classes instead of three legends. This cuts the cost per pass to a third and raises the vote by 3.0 mIoU, because segmentation accuracy decreases as more classes are requested (Sec. E.2.2). **(c)** Classifier-free guidance doubles the number of transformer evaluations but matters mainly at the start of the trajectory, so it is applied in the first step only. **(d)** The attention keys and values of the input-image tokens are computed once per image and reused. **(e)** With these changes, 10 passes on Cityscapes cost as much as one standard pass while increasing mIoU by +7.3, and 20 passes match the standard 20-pass ensemble score at about a tenth of its cost. On COCO-Object, 5 passes at 0.4× beat one standard pass by +14.7 and come close to the standard 90-pass ensemble (53.0 at 90×). The few-step sampler does not transfer to instance segmentation. On SA-Co/Gold, which gains the least with legend-ensembling, its ensemble stays about 4 cgF1 below the 28-step ensemble (Tab. 23). Appendix D.4 reports the steps and guidance ablation for each task.

![Figure 7](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-05.png)

*Figure 7. **Legend ensembling corrects missing and mislabeled** **regions.** OVB 9B on two Cityscapes images with per-image mIoU. Dotted boxes mark the recovered road (top) and the recovered sidewalk and corrected bus (middle). *Bottom:* zoom into the solid box. Single-pass speckles from blended colors at object outlines vanish with more passes.*

*Table 8. **Depth and surface-normal estimation.** OVB depth uses per-image disparity-affine alignment. Full results, and further baselines are in Appendix Tables 25 and 26 (Appendix D.6).*

Normals mean error ↓(◦) Depth δ1 ↑(%) Method NYU ETH3D ScanNet DIODE NYU ScanNet iBims-1 Sintel

Marigold V2† **99.2** **97.9** **97.1** 98.0 16.6 14.1 15.9 28.7 Lotus-2† 97.6 98.6 97.2 95.5 16.9 14.2 15.4 30.3 FE2E† **13.8** **15.1** 97.6 98.7 97.1 96.4 16.2 31.2 DSINE† – – – – 16.4 16.2 17.1 34.9 Vision Banana 94.8‡ 93.5‡ – – 17.8 15.1 – – OVB 9B 97.4 98.2 93.4 95.4 19.85 19.07 16.66 29.88 OVB 9B∗ **99.0** **28.63** 98.3 97.8 94.1 13.51 19.86 17.18 OVB 4B 97.5 98.2 95.8 94.1 19.87 18.81 16.37 34.18 OVB 4B∗ **13.21** 98.7 98.4 97.5 93.6 20.26 17.45 29.42

∗non-zero-shot models on the evaluation benchmarks. †Published scores from \[70\]. ‡Vision Banana \[23\] predicts metric depth, whereas OVB depth is aligned per image.

*Figure 8. **Geometry predictions of the 9B zero-shot model on** **NYUv2.** Left to right: input, ground truth and prediction for depth (first pair) surface-normal (second). Depth uses a shared spectral scale (red near, blue far). Normals use camera-facing RGB. White and gray regions mark invalid depth and normal ground truth, respectively. Paired ZS/NZS examples are shown in Fig. 11.*

### 3.5. Performance on Geometry Tasks

Table 8 compares the same four selected models on full depth and normal benchmarks, fitting a scale and shift to the ground-truth disparity for each image. Marigold V2 aligns in log-depth. Normals use the fixed camera-facing RGB convention, without test-image axis fitting. Published specialist scores retain their original training data and preprocessing, and are reference values; Vision Banana’s metricdepth scores are not directly comparable with our aligned relative-depth scores. **Depth estimation.** The non-zero-shot models improve

*Table 9. **Editing and generation retention** (means over three seeds, VQAScore in %). Base: F2KB Base, in parentheses with the editing prefix. ZS/NZS: OVB perception-training mixtures.*

4B 9B Base ZS NZS Base ZS NZS ImgEdit Basic ↑ **3.82** **3.89** 3.66 (3.65) 3.78 3.89 (3.89) 3.86 ImgEdit UGE ↑ **3.79** **4.03** (3.99) 3.69 (3.67) 3.75 3.95 3.68 GenAI VQAScore ↑ **79.1** **81.2** 74.1 74.2 78.2 78.6

depth on NYUv2 and ScanNet for both model sizes, and on ScanNet come close to the published specialist scores. DIODE shows a mixed result: non-zero-shot training lowers 4B AbsRel but reduces its threshold accuracy, while the 9B model loses on both metrics (Appendix Table 25). The 9B zero-shot example in Fig. 8 recovers the scene layout, although fine boundaries remain softer than the ground truth. **Surface normals.** The non-zero-shot models lower mean angular error on NYUv2 and Sintel, but increase it on ScanNet and iBims-1 (Tab. 8). For 9B, mean error falls from 19.85◦to 13.51◦on NYUv2 and from 20.53◦to 11.43◦on DIODE indoor (Appendix Table 26).

### 3.6. Retention of Generation Abilities

No training mixture contains data from the generation benchmarks, so all four models are zero-shot on them. Table 9 reports image editing on ImgEdit-Bench \[117\] and text-to-image generation on GenAI-Bench \[46\] (protocol in Appendix C.3). OVB prefixes editing prompts with \[TASK: IMAGE\_EDITING\]. Adding the same prefix to the base models barely changes their scores, supporting the attribution of score differences to fine-tuning. Perception fine-tuning improves the 4B Basic editing average over its base model, mainly through the *remove* edit type (Appendix Table 27), and retains the 9B Basic average. Retention is less consistent on the 50-prompt UGE suite, where the 9B non-zero-shot model drops below its base model despite matching its Basic score. For text-to-image generation, perception fine-tuning lowers VQAScore for all four models. The drop is smaller for 9B than for 4B and slightly smaller with the non-zero-shot mixture. The examples in the Appendix show instruction-following edits that preserve unrelated image regions (Fig. 14) and successful text rendering and object counts (Fig. 14).

### 3.7. Feature Quality

We also observe that generative perception tuning improves the backbone’s frozen features for downstream vision tasks. We probe the features of single-stream block 6 (4B) and 3 (9B), extracted with an empty prompt at noise level 0.7, and, as in DINOv3 \[86\], keep the better of the pre- and post-normalization features. Fine-tuning improves on all tasks for both model sizes (Tab. 10), and OVB 9B even surpasses

*Table 10. **Quality of frozen features** (empty prompt, noise level 0.7) with zero-shot OVB models. Object discovery: TokenCut CorLoc on COCO20k, best over keep fractions 0.1–0.8 for every model. Correspondence: geometric (ScanNet R@5) and semantic (SPair-71k R@0.1).†Image size 1024; our runs use 800.*

**DINOv3 7B/16** **4B** **9B** publ. ours Base OVB Base OVB **56.3** COCO20k 55.1 54.8 39.3 47.6 52.5 **40.7** **40.7** ScanNet – 27.6 25.6 30.5 58.7† **61.9** SPair 56.1 57.8 59.4 59.3

DINOv3 7B in object discovery (+1.5) and semantic correspondence (+5.8). More in Appendix C.5.

## 4. Analysis of Reproduction Design Choices

This section states the research questions behind the recipe (Fig. 1) together with their takeaways in abridged form. We provide details on the setup, results, and further analyses in the Appendix E.

**RQ-S1.** *Which class–color mappings let the model gen-* *eralize and follow the prompt?* **Takeaway (S1).** A model trained on fixed legends memorizes them and falls from 53.9 to 7.1 mIoU on Cityscapes when the colors change at inference. Randomizing both the colors and the listed classes (subset, full-set and negativeclass prompts with absent classes) lets it generalize to the class–color mapping given in the prompt (Appendix E.2.1).

**RQ-S2.** *What color palette best supports unambiguous* *color generation for semantic segmentation?* **Takeaway (S2).** Well-separated colors outperform the full 200-color palette, with 64 colors providing the best over-all trade-off (54.5 mIoU on average over six settings, Appendix E.2.1).

*How does segmentation accuracy change with* **RQ-S3.** *the number of requested foreground classes?* **Takeaway (S3).** It decreases as the prompt requests more classes. Cityscapes mIoU falls from 82.9 with one requested class to 71.0 with 16, which motivates pruning the legend to the classes present in an image (Appendix E.2.2). The class shortlist of Sec. 3.4 and the legend pruning of Appendix D.1 both build on this.

**RQ-D1.** *How much generation and editing data should* *accompany the perception data?* **Takeaway (D1).** Replay data is needed to retain editing. Without editing and identity-reconstruction examples the ImgEdit score falls from 4.0 to 2.3 (Appendix Table 35), and reducing the replay share from 40% to 1% lowers it from 3.7 to 2.7 (Appendix Table 33). Beyond that, no share is best for all tasks.

**RQ-A1.** *Which model components should be tuned?*

**Takeaway (A1).** Updating more Transformer parameters significantly improves segmentation and normal estimation. Depth accuracy is highest when only the embeddings remain frozen. Low-rank adapters match full fine-tuning on editing, depth and normals but trail it on segmentation tasks, most on semantic segmentation (Appendices E.4 and E.5).

**RQ-T1.** *Should invalid geometry pixels be excluded from* *the training loss?* **Takeaway (T1).** Excluding invalid target pixels from the loss lowers the depth AbsRel from 0.072 to 0.065 and the mean normal error from 27.3◦to 23.1◦. Eroding the mask gives no further gain (Appendix E.3.2).

**RQ-I1.** *How many denoising steps and how much guid-* *ance does each task need at inference?* **Takeaway (I1).** The best sampler differs between tasks. Depth and surface normals need only one or two unguided steps, which match or slightly exceed the standard 28-step sampler. Referring and semantic segmentation need guidance but only 8 steps, and instance segmentation needs 16 to 20 (Appendix D.4). Unless noted, all main results use the standard sampler so that every task shares one setting.

## 5. Related Work

Pretrained image generators are increasingly used for visual perception, either by extracting their semantic and geometric features \[111, 128\] or by framing vision tasks directly as image prediction \[3, 27, 98, 99\]. Specialized models further exploit generative priors for dense geometric prediction \[18, 31, 32, 37, 70, 96\], but do not aim at preserving the general-purpose generation abilities. More closely related are generalist models that unify generation and perception. DICEPTION \[127\], Jodi \[112\], OneDiffusion \[45\], and PixWizard \[49\] adapt diffusionbased generators to multiple vision tasks, while SenseNova- Vision \[30\] and MODUS \[116\] build on unified multimodal architectures. Vision Banana \[23\] demonstrates strong multi-task perception through instruction-tuning a proprietary image generator while retaining its generative capabilities. Other studies find that frozen generators can already solve some perception tasks out-of-the-box \[53, 114\]. OVB differs from these works in that every component is public and in its controlled analysis of critical design choices. Existing test-time scaling in generative models varies the sampling noise, through search \[58, 87\] or by aggregating samples \[37, 97\], whereas legend ensembling varies the prompted colors. An extended discussion on related work is provided in Appendix A.

## 6. Conclusion

Open Vision Banana is a fully open recipe for turning pretrained image generators into unified segmentation and geometry models while largely preserving their editing

abilities. Controlled experiments favor randomized, well-separated color palettes, relative inverse depth, full transformer adaptation, and highlight a trade-off between perception accuracy and retained generation quality. The resulting models are competitive across tasks, improve with training-free legend ensembling, and yield stronger frozen features for object discovery and correspondence. Their main limitation is the weaker perception of open base models relative to proprietary generators such as Nano Banana Pro. The best sampler is also task-dependent. Geometry needs only 1-2 unguided steps, whereas segmentation profits from guidance and legend ensembling. We release data pipelines, code, and weights to promote further research.

## Acknowledgements

The authors thank Imanol G. Estepa for help with experimental evaluation. The authors also gratefully acknowledge the HPC resources provided by the Erlangen National High Performance Computing Center (NHR@FAU) of the Friedrich-Alexander Universität Erlangen-Nürnberg (FAU) under the BayernKI project v115be. BayernKI funding is provided by Bavarian state authorities. This work was in part supported by the BMFTR (FKZ: 16IS24060), the DFG (SFB 1233, project number: 276693517), and the BMWE (nxtAIM project grant no. 19A23014G). This work was in part supported by the European Union’s Horizon Europe research and innovation programme under grant agreement No 101214398 (ELLIOT). The authors also gratefully acknowledge the Gauss Centre for Supercomputing e.V. (GCS) for providing computing time on the Supercomputer JUPITER at the Jülich Supercomputing Centre. JUPITER is supported by the EuroHPC JU and GCS through funding by the European Commission, the German Federal Ministry of Research, Technology and Space, and the Ministry of Culture and Science of the State of North Rhine-Westphalia. The authors gratefully acknowledge the computational and data resources provided by the Leibniz Supercomputing Centre (www.lrz.de). Authors further acknowledge support from the Helmholtz Association Initiative and Networking Fund (HAICORE@HZDR).

## LLM Usage Statement

We used LLMs from Anthropic and OpenAI through Claude Code and Codex. These models assisted us in writing and debugging code, running and analyzing experiments, drafting and editing text, and creating figures.

## References

\[1\] Irem Zeynep Alagöz, Nils Morbitzer, Andrea Ramazzina, Nassir Navab, Federico Tombari, and Stefano Gasperini. Prompting diffusion models for zero-shot instance segmentation, 2026. 15, 16

\[2\] Gwangbin Bae and Andrew J Davison. Rethinking inductive biases for surface normal estimation. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 9535–9545, 2024. 21, 26 \[3\] Amir Bar, Yossi Gandelsman, Trevor Darrell, Amir Globerson, and Alexei A. Efros. Visual prompting via image inpainting. In *Advances in Neural Information Processing* *Systems*, 2022. 8, 15 \[4\] Luca Barsellotti, Lorenzo Bianchi, Nicola Messina, Fabio Carrara, Marcella Cornia, Lorenzo Baraldi, Fabrizio Falchi, and Rita Cucchiara. Talking to dino: Bridging self-supervised vision backbones with language for openvocabulary segmentation. In *2025 IEEE/CVF International* *Conference on Computer Vision (ICCV)*, pages 22025– 22035. IEEE, 2025. 4 \[5\] Reiner Birkl, Diana Wofk, and Matthias Müller. MiDaS v3.1—a model zoo for robust monocular relative depth estimation. *arXiv preprint arXiv:2307.14460*, 2023. 2 \[6\] Tim Brödermann, David Bruggemann, Christos Sakaridis, Kevin Ta, Odysseas Liagouris, Jason Corkill, and Luc Van Gool. Muses: The multi-sensor semantic perception dataset for driving under uncertainty. In *European Confer-* *ence on Computer Vision (ECCV)*, 2024. 20 \[7\] Tim Brooks, Aleksander Holynski, and Alexei A. Efros. Instructpix2pix: Learning to follow image editing instructions, 2023. 15 \[8\] Yohann Cabon, Naila Murray, and Martin Humenberger. Virtual KITTI 2. *arXiv preprint arXiv:2001.10773*, 2020. 20, 21 \[9\] Holger Caesar, Jasper Uijlings, and Vittorio Ferrari. COCO-Stuff: Thing and stuff classes in context. In *Pro-* *ceedings of the IEEE Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 1209–1218, 2018. 20

\[10\] Holger Caesar, Varun Bankiti, Alex H. Lang, Sourabh Vora, Venice Erin Liong, Qiang Xu, Anush Krishnan, Yu Pan, Giancarlo Baldan, and Oscar Beijbom. nuScenes: A mul-

timodal dataset for autonomous driving. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 11621–11631, 2020. 20

\[11\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoubhik Debnath, Ronghang Hu, Didac Suris Coll-Vinent, Chaitanya Ryali, Kalyan Vasudev Alwala, Haitham Khedr, Andrew Huang, et al. Sam 3: Segment anything with concepts. In *International conference on learning representa-* *tions*, pages 138846–138923, 2026. 4, 5, 20

\[12\] Angel Chang, Angela Dai, Thomas Funkhouser, Maciej Halber, Matthias Niessner, Manolis Savva, Shuran Song, Andy Zeng, and Yinda Zhang. Matterport3d: Learning from rgb-d data in indoor environments. In *International* *Conference on 3D Vision*, 2017. 20

\[13\] Marius Cordts, Mohamed Omran, Sebastian Ramos, Timo Rehfeld, Markus Enzweiler, Rodrigo Benenson, Uwe Franke, Stefan Roth, and Bernt Schiele. The cityscapes dataset for semantic urban scene understanding. In *Pro-* *ceedings of the IEEE Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 3213–3223, 2016. 3,

\[14\] Angela Dai, Angel X. Chang, Manolis Savva, Maciej Halber, Thomas Funkhouser, and Matthias Nießner. ScanNet: Richly-annotated 3D reconstructions of indoor scenes. In *Proceedings of the IEEE Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pages 5828–5839, 2017. 20, 21

\[15\] Chaorui Deng, Deyao Zhu, Kunchang Li, Chenhui Gou, Feng Li, Zeyu Wang, Shu Zhong, Weihao Yu, Xiaonan Nie, Ziang Song, Guang Shi, and Haoqi Fan. Emerging properties in unified multimodal pretraining, 2025. 16

\[16\] Xueqing Deng, Qihang Yu, Peng Wang, Xiaohui Shen, and Liang-Chieh Chen. COCONut: Modernizing COCO segmentation. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, 2024. 20

\[17\] Shangzhe Di, Zhaokai Wang, and Weidi Xie. Are image generators zero-shot perceivers? a rigorous evaluation. *arXiv preprint arXiv:2609.07884*, 2026. 4, 16

\[18\] Bardienus Pieter Duisterhof, Deva Ramanan, Jeffrey Ichnowski, Justin Johnson, and Keunhong Park. Modality forcing for scalable spatial generation, 2026. 8

\[19\] Mohamed El Banani, Amit Raj, Kevis-Kokitsi Maninis, Abhishek Kar, Yuanzhen Li, Michael Rubinstein, Deqing Sun, Leonidas Guibas, Justin Johnson, and Varun Jampani. Probing the 3D Awareness of Visual Foundation Models. In *CVPR*, 2024. 21

\[20\] Mark Everingham, Luc Van Gool, Christopher K. I. Williams, John Winn, and Andrew Zisserman. The pas- *International* cal visual object classes (VOC) challenge. *Journal of Computer Vision*, 88(2):303–338, 2010. 20

\[21\] Shenghao Fu, Qize Yang, Qijie Mo, Junkai Yan, Xihan Wei, Jingke Meng, Xiaohua Xie, and Wei-Shi Zheng. Llmdet: Learning strong open-vocabulary object detectors under the supervision of large language models. In *Proceedings of* *the Computer Vision and Pattern Recognition Conference*, pages 14987–14997, 2025. 5

\[22\] Xiao Fu, Wei Yin, Mu Hu, Kaixuan Wang, Yuexin Ma, Ping

Tan, Shaojie Shen, Dahua Lin, and Xiaoxiao Long. GeoWizard: Unleashing the diffusion priors for 3d geometry estimation from a single image, 2024. 15, 25, 26

\[23\] Valentin Gabeur, Shangbang Long, Songyou Peng, Paul Voigtlaender, Shuyang Sun, Yanan Bao, Karen Truong, Zhicheng Wang, Wenlei Zhou, Jonathan T Barron, et al. Image generators are generalist vision learners. *arXiv preprint* *arXiv:2604.20329*, 2026. 1, 3, 4, 7, 8, 15, 16, 17, 19, 25, 26, 41

\[24\] Yulu Gan, Sungwoo Park, Alexander Schubert, Anthony Philippakis, and Ahmed M. Alaa. InstructCV: Instructiontuned text-to-image diffusion models as vision generalists, 2024. 15, 16

\[25\] Andreas Geiger, Philip Lenz, and Raquel Urtasun. Are we ready for autonomous driving? the KITTI vision bench- In *Proceedings of the IEEE Conference on* mark suite. *Computer Vision and Pattern Recognition (CVPR)*, pages 3354–3361, 2012. 20, 21

\[26\] Gemini Team. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. *arXiv preprint*, 2025. 5

\[27\] Zigang Geng, Binxin Yang, Tiankai Hang, Chen Li, Shuyang Gu, Ting Zhang, Jianmin Bao, Zheng Zhang, Han Hu, Dong Chen, and Baining Guo. InstructDiffusion: A generalist modeling interface for vision tasks, 2023. 8, 15,

\[28\] Ming Gui, Johannes Schusterbauer, Ulrich Prestel, Pingchuan Ma, Dmytro Kotovenko, Olga Grebenkova, Stefan Andreas Baumann, Vincent Tao Hu, and Björn Ommer. Depthfm: Fast generative monocular depth estimation with flow matching. In *Proceedings of the AAAI Conference on* *Artificial Intelligence*, pages 3203–3211, 2025. 15, 25

\[29\] Agrim Gupta, Piotr Dollar, and Ross Girshick. Lvis: A dataset for large vocabulary instance segmentation. In *2019* *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 5351–5359. IEEE, 2019. 20

\[30\] Xiaoyang Han, Jianhua Li, Kewang Deng, Zukai Chen, Xuanke Shi, Sihan Wang, Boxuan Li, Linyan Wang, Siyi Xie, Xin You, et al. Vision as unified multimodal generation. *arXiv preprint arXiv:2607.06560*, 2026. 3, 4, 5, 8, 16, 41

\[31\] Jing He, Haodong Li, Wei Yin, Yixun Liang, Leheng Li, Kaiqiang Zhou, Hongbo Zhang, Bingbing Liu, and Ying- Cong Chen. Lotus: Diffusion-based visual foundation model for high-quality dense prediction, 2025. 8, 15, 16

\[32\] Jing He, Haodong Li, Mingzhi Sheng, and Ying-Cong Chen. Lotus-2: Advancing geometric dense prediction with powerful image generative model, 2026. 8, 15, 16, 25, 26

\[33\] Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen- Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. Lora: Low-rank adaptation of large language models. In *In-* *ternational Conference on Learning Representations*, 2022.

\[34\] Arpit Jadon, Joshua Niemeijer, and Yuki M. Asano. Testtime modification: Inverse domain transformation for robust perception. *arXiv*, 2026. 1

\[35\] Seil Kang, Jinyeong Kim, Junhyeok Kim, and Seong Jae Hwang. Your large vision-language model only needs a few attention heads for visual grounding. In *Proceedings of*

*the Computer Vision and Pattern Recognition Conference*, pages 9339–9350, 2025. 4

\[36\] Sahar Kazemzadeh, Vicente Ordonez, Mark Matten, and Tamara Berg. Referitgame: Referring to objects in photographs of natural scenes. In *Proceedings of the 2014 con-* *ference on empirical methods in natural language process-* *ing (EMNLP)*, pages 787–798, 2014. 20

\[37\] Bingxin Ke, Anton Obukhov, Shengyu Huang, Nando Metzger, Rodrigo Caye Daudt, and Konrad Schindler. Repurposing diffusion-based image generators for monocular depth estimation, 2024. 2, 3, 8, 15, 16, 20, 25

\[38\] Bingxin Ke, Kevin Qu, Tianfu Wang, Nando Metzger, Shengyu Huang, Bo Li, Anton Obukhov, and Konrad Schindler. Marigold: Affordable adaptation of diffusionbased image generators for image analysis, 2025. 1, 15,

\[39\] Om Khangaonkar and Hamed Pirsiavash. gen2seg: Generative models enable generalizable instance segmentation, 2026. 1, 3, 15, 16

\[40\] Tobias Koch, Lukas Liebel, Marco Körner, and Friedrich Fraundorfer. Comparison of monocular depth estimation

methods using geometrically relevant metrics on the IBims- 1 dataset. *Computer Vision and Image Understanding*, 191: 102877, 2020. 20, 21

\[41\] Neehar Kondapaneni, Markus Marks, Manuel Knott, Rogerio Guimaraes, and Pietro Perona. Text-image alignment for diffusion-based perception, 2024. 15

\[42\] Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson, Kenji Hata, Joshua Kravitz, Stephanie Chen, Yannis Kalantidis, Li-Jia Li, David A. Shamma, Michael S. Bernstein, and Li Fei-Fei. Visual genome: Connecting language and vision using crowdsourced dense image annotations. *Inter-* *national Journal of Computer Vision*, 123(1):32–73, 2017.

\[43\] Black Forest Labs. FLUX.2: Frontier Visual Intelligence.

`https://bfl.ai/blog/flux-2`, 2025. Accessed: 2026-06-26. 1, 2

\[44\] Xin Lai, Zhuotao Tian, Yukang Chen, Yanwei Li, Yuhui Yuan, Shu Liu, and Jiaya Jia. LISA: Reasoning segmen- In *Proceedings of the* tation via large language model. *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2024. 4, 19, 20

\[45\] Duong H. Le, Tuan Pham, Sangho Lee, Christopher Clark, Aniruddha Kembhavi, Stephan Mandt, Ranjay Krishna, and Jiasen Lu. One diffusion to generate them all, 2025. 8, 15, 16

\[46\] Baiqi Li, Zhiqiu Lin, Deepak Pathak, Jiayao Li, Yixin Fei, Kewen Wu, Tiffany Ling, Xide Xia, Pengchuan Zhang, Graham Neubig, and Deva Ramanan. Genai-bench: Evaluating and improving compositional text-to-visual generation. *arXiv preprint arXiv:2406.13743*, 2024. 7, 19, 20

\[47\] Jiahao Li, Yang Lu, Yachao Zhang, Yong Xie, Fangyong Wang, Yuan Xie, and Yanyun Qu. Target refocusing via attention redistribution for open-vocabulary semantic segmentation: An explainability perspective. In *Proceedings of* *the AAAI Conference on Artificial Intelligence*, pages 6181– 6189, 2026. 4

\[48\] Tsung-Yi Lin, Michael Maire, Serge Belongie, James Hays, Pietro Perona, Deva Ramanan, Piotr Dollár, and C. Lawrence Zitnick. Microsoft COCO: Common objects in context. In *European Conference on Computer Vision* *(ECCV)*, pages 740–755, 2014. 3, 20

\[49\] Weifeng Lin, Xinyu Wei, Renrui Zhang, Le Zhuo, Shitian Zhao, Siyuan Huang, Huan Teng, Junlin Xie, Yu Qiao, Peng Gao, and Hongsheng Li. PixWizard: Versatile imageto-image visual assistant with open-language instructions, 2025. 8, 15, 16

\[50\] Chang Liu, Henghui Ding, and Xudong Jiang. Gres: In *2023* Generalized referring expression segmentation. *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 23592–23601. IEEE, 2023. 20

\[51\] Shilong Liu, Zhaoyang Zeng, Tianhe Ren, Feng Li, Hao Zhang, Jie Yang, Qing Jiang, Chunyuan Li, Jianwei Yang, Hang Su, Jun Zhu, and Lei Zhang. Grounding DINO: marrying DINO with grounded pre-training for open-set object detection. In *ECCV (47)*, pages 38–55. Springer, 2024. 5

\[52\] Ting Liu and Siyuan Li. Hybrid global-local representation with augmented spatial guidance for zero-shot referring im-

age segmentation. In *Proceedings of the IEEE/CVF Con-* *ference on Computer Vision and Pattern Recognition*, pages 29634–29643, 2025. 4

\[53\] Wei Liu, Jiaxin Lin, and Rui Chen. Open-source image editing models are zero-shot vision learners, 2026. 3, 8, 16

\[54\] Xingchao Liu, Chengyue Gong, and Qiang Liu. Flow straight and fast: Learning to generate and transfer data with rectified flow, 2022. 3

\[55\] Yuqi Liu, Bohao Peng, Zhisheng Zhong, Zihao Yue, Fanbin Lu, Bei Yu, and Jiaya Jia. Seg-zero: Reasoning-chain *arXiv* guided segmentation via cognitive reinforcement. *preprint arXiv:2503.06520*, 2025. 4

\[56\] Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. In *International Conference on Learn-* *ing Representations*, 2017. 3

\[57\] Yi Lu, Jiawang Cao, Yongliang Wu, Bozheng Li, Licheng Tang, Yangguang Ji, Chong Wu, Jay Wu, and Wenbo Zhu. Rsvp: Reasoning segmentation via visual prompting and multi-modal chain-of-thought. In *Proceedings of the 63rd* *Annual Meeting of the Association for Computational Lin-* *guistics (Volume 1: Long Papers)*, pages 14699–14716, 2025. 4

\[58\] Nanye Ma, Shangyuan Tong, Haolin Jia, Hexiang Hu, Yu- Chuan Su, Mingda Zhang, Xuan Yang, Yandong Li, Tommi Jaakkola, Xuhui Jia, and Saining Xie. Scaling inference time compute for diffusion models. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 2523–2534, 2025. 8

\[59\] Junhua Mao, Jonathan Huang, Alexander Toshev, Oana Camburu, Alan L. Yuille, and Kevin Murphy. Generation and comprehension of unambiguous object descriptions. In *Proceedings of the IEEE Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pages 11–20, 2016. 20

\[60\] Jieru Mei, Alex Zihao Zhu, Xinchen Yan, Hang Yan, Siyuan Qiao, Yukun Zhu, Liang-Chieh Chen, and Henrik Kretzschmar. Waymo open dataset: Panoramic video panoptic segmentation. In *Computer Vision – ECCV 2022*,

pages 53–72, 2022. 20

\[61\] Jordan Meyer, Nick Padgett, Cullen Miller, and Laura Exline. Public domain 12m: A highly aesthetic image-text dataset with novel governance mechanisms. *arXiv preprint* *arXiv:2410.23144*, 2024. 20

\[62\] Jiaxu Miao, Xiaohan Wang, Yu Wu, Wei Li, Xu Zhang, Yunchao Wei, and Yi Yang. Large-scale video panoptic segmentation in the wild: A benchmark. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 21033–21043, 2022. 20

\[63\] Juhong Min, Jongmin Lee, Jean Ponce, and Minsu Cho. Spair-71k: A large-scale benchmark for semantic correspondence. *arXiv preprint arXiv:1908.10543*, 2019. 21

\[64\] Matthias Minderer, Alexey Gritsenko, and Neil Houlsby. *Advances in* Scaling open-vocabulary object detection. *Neural Information Processing Systems*, 36:72983–73007, 2023. 5

\[65\] Seungjae Moon, Seunghyun Oh, and Youngmin Ro. Ovstitcher: A global context-aware framework for trainingfree open vocabulary semantic segmentation. In *Proceed-* *ings of the IEEE/CVF Conference on Computer Vision and*

*Pattern Recognition (CVPR) Findings*, pages 7357–7367, 2026. 4, 22

\[66\] Peter Mortimer, Raphael Hagmanns, Miguel Granero, Thorsten Luettel, Janko Petereit, and Hans-Joachim Wuensche. The goose dataset for perception in unstructured environments. In *ICRA*, 2024. 20

\[67\] Roozbeh Mottaghi, Xianjie Chen, Xiaobai Liu, Nam-Gyu Cho, Seong-Whan Lee, Sanja Fidler, Raquel Urtasun, and Alan Yuille. The role of context for object detection and semantic segmentation in the wild. In *IEEE Conference on* *Computer Vision and Pattern Recognition (CVPR)*, 2014. 20

\[68\] Varun K. Nagaraja, Vlad I. Morariu, and Larry S. Davis. Modeling context between objects for referring expression understanding. In *European Conference on Computer Vi-* *sion (ECCV)*, pages 792–807, 2016. 20

\[69\] Gerhard Neuhold, Tobias Ollmann, Samuel Rota Bulò, and Peter Kontschieder. The mapillary vistas dataset for semantic understanding of street scenes. In *Proceedings of* *the IEEE International Conference on Computer Vision* *(ICCV)*, pages 4990–4999, 2017. 20

\[70\] Igor Pavlovic, Thiemo Wandel, Anton Obukhov, Luca Bartolomei, Andrey Davydov, Fabio Tosi, Matteo Poggi, Sabine Süsstrunk, and Dengxin Dai. Marigold V2: Revisiting diffusion transformers for monocular depth estimation. *ACM Transactions on Graphics*, 2026. 7, 8, 16, 21, 25, 26

\[71\] William Peebles and Saining Xie. Scalable diffusion models with transformers, 2023. 15

\[72\] Jiyang Qi, Yan Gao, Yao Hu, Xinggang Wang, Xiaoyu Liu, Xiang Bai, Serge Belongie, Alan Yuille, Philip Torr, and Song Bai. Occluded video instance segmentation: A benchmark. *International Journal of Computer Vision*, 2022. 20

\[73\] Yusu Qian, Eli Bocek-Rivele, Liangchen Song, Jialing Tong, Yinfei Yang, Jiasen Lu, Wenze Hu, and Zhe Gan. Pico-banana-400k: A large-scale dataset for text-guided image editing. *arXiv preprint arXiv:2510.19808*, 2025. 20

https://

\[74\] Qwen Team (Alibaba). Qwen-Image-2.1. qwen.ai/blog?id=qwen-image-2.1, 2026. Accessed: 2026-11-23. 41

\[75\] Vignesh Ramanathan, Anmol Kalia, Vladan Petrovic, Yi Wen, Baixue Zheng, Baishan Guo, Rui Wang, Aaron Marquez, Rama Kovvuri, Abhishek Kadian, et al. Paco: Parts In *2023 IEEE/CVF* and attributes of common objects. *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 7141–7151. IEEE, 2023. 20

\[76\] Tianhe Ren, Yihao Chen, Qing Jiang, Zhaoyang Zeng, Yuda Xiong, Wenlong Liu, Zhengyu Ma, Junyi Shen, Yuan Gao, Xiaoke Jiang, et al. Dino-x: A unified vision model for open-world object detection and understanding. *arXiv* *preprint arXiv:2411.14347*, 2024. 5

\[77\] Mike Roberts, Jason Ramapuram, Anurag Ranjan, Atulit Kumar, Miguel Angel Bautista, Nathan Paczan, Russ Webb, and Joshua M. Susskind. Hypersim: A photorealistic synthetic dataset for holistic indoor scene understanding. In *Proceedings of the IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pages 10912–10922, 2021. 20

\[78\] Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. High-resolution image synthesis with latent diffusion models, 2022. 15

\[79\] Carsten Rother, Vladimir Kolmogorov, and Andrew Blake. " grabcut" interactive foreground extraction using iterated graph cuts. *ACM transactions on graphics (TOG)*, 23(3): 309–314, 2004. 17

\[80\] Jona Ruthardt, Manu Gaur, Deva Ramanan, Makarand Tapaswi, and Yuki M. Asano. Steerable visual representations. *arXiv preprint arXiv:2604.02327*, 2026. 20

\[81\] Christos Sakaridis, Dengxin Dai, and Luc Van Gool. ACDC: The adverse conditions dataset with correspondences for semantic driving scene understanding. In *Pro-* *ceedings of the IEEE/CVF International Conference on* *Computer Vision (ICCV)*, pages 10765–10775, 2021. 20

\[82\] Thomas Schöps, Johannes L. Schönberger, Silvano Galliani, Torsten Sattler, Konrad Schindler, Marc Pollefeys, and Andreas Geiger. A multi-view stereo benchmark with high-resolution images and multi-camera videos. In *Pro-* *ceedings of the IEEE Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 3260–3269, 2017. 20,

\[83\] Shuai Shao, Zeming Li, Tianyuan Zhang, Chao Peng, Gang Yu, Xiangyu Zhang, Jing Li, and Jian Sun. Objects365: A large-scale, high-quality dataset for object detection. In *sion (ICCV)*, pages 8429–8438. IEEE, 2019. 20

\[84\] Yunhang Shen, Chaoyou Fu, Peixian Chen, Mengdan Zhang, Ke Li, Xing Sun, Yunsheng Wu, Shaohui Lin, and Rongrong Ji. Aligning and prompting everything all at In *Proceedings of* once for universal visual perception. *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 13193–13203, 2024. 5

\[85\] Nathan Silberman, Derek Hoiem, Pushmeet Kohli, and Rob Fergus. Indoor segmentation and support inference from RGBD images. In *European Conference on Computer Vi-*

## 2019 IEEE/CVF International Conference on Computer Vi-

*sion (ECCV)*, pages 746–760, 2012. 20, 21

\[86\] Oriane Siméoni, Huy V. Vo, Maximilian Seitzer, Federico Baldassarre, Maxime Oquab, Cijo Jose, Vasil Khalidov, Marc Szafraniec, Seung Eun Yi, Michael Ramamonjisoa, Francisco Massa, Daniel HAZIZA, Luca Wehrstedt, Jianyuan Wang, Timothée Darcet, Théo Moutakanni, Leonel Sentana, Claire Roberts, Andrea Vedaldi, Jamie Tolan, John Brandt, Camille Couprie, Julien Mairal, Herve Jegou, Patrick Labatut, and Piotr Bojanowski. DINOv3. *Transactions on Machine Learning Research*, 2026. Featured Certification. 7

\[87\] Raghav Singhal, Zachary Horvitz, Ryan Teehan, Mengye Ren, Zhou Yu, Kathleen McKeown, and Rajesh Ranganath. A general framework for inference-time scaling and steering of diffusion models. *arXiv preprint arXiv:2501.06848*, 2025. 8

\[88\] Julian Straub, Thomas Whelan, Lingni Ma, Yufan Chen, Erik Wijmans, Simon Green, Jakob J. Engel, Raul Mur- Artal, Carl Yuheng Ren, Shobhit Verma, et al. The replica dataset: A digital replica of indoor spaces. *arXiv preprint* *arXiv:1906.05797*, 2019. 20

\[89\] Lin Sun, Jiale Cao, Jin Xie, Fahad Shahbaz Khan, and Yanwei Pang. iseg: An iterative refinement-based framework for training-free segmentation. *IEEE Transactions on Pat-* *tern Analysis and Machine Intelligence*, 2026. 4

\[90\] Girish Varma, Anbumani Subramanian, Anoop Namboodiri, Manmohan Chandraker, and CV Jawahar. Idd: A dataset for exploring problems of autonomous navigation in unconstrained environments. In *2019 IEEE winter conference on* *applications of computer vision (WACV)*, pages 1743–1751. IEEE, 2019. 20

\[91\] Igor Vasiljevic, Nick Kolkin, Shanyi Zhang, Ruotian Luo, Haochen Wang, Falcon Z. Dai, Andrea F. Daniele, Mohammadreza Mostajabi, Steven Basart, Matthew R. Walter, and Gregory Shakhnarovich. DIODE: A dense indoor and outdoor DEpth dataset. *arXiv preprint arXiv:1908.00463*, 2019. 20, 21

\[92\] Huy V Vo, Patrick Pérez, and Jean Ponce. Toward unsupervised, multi-object discovery in large-scale image collections. In *European Conference on Computer Vision*, pages 779–795. Springer, 2020. 21

\[93\] Hao Wang, Limeng Qiao, Zequn Jie, Zhijian Huang, Chengjian Feng, Qingfang Zheng, Lin Ma, Xiangyuan Lan, and Xiaodan Liang. X-sam: From segment anything to any segmentation. In *Proceedings of the AAAI Conference on* *Artificial Intelligence*, pages 26187–26196, 2026. 4

\[94\] Haoxiao Wang, Antao Xiang, Haiyang Sun, Peilin Sun, Changhao Pan, Yifu Chen, Minjie Hong, Weijie Wang, Shuang Chen, Yue Chen, and Zhou Zhao. Diffusion model as a generalist segmentation learner, 2026. 15, 16

\[95\] Jinglong Wang, Xiawei Li, Jing Zhang, Qingyuan Xu, Qin Zhou, Qian Yu, Lu Sheng, and Dong Xu. Diffusion model is secretly a training-free open vocabulary semantic segmenter. *IEEE Transactions on Image Processing*, 34:1895– 1907, 2025. 4

\[96\] Jiyuan Wang, Chunyu Lin, Lei Sun, Rongying Liu, Lang Nie, Mingxing Li, Kang Liao, and Xiangxiang Chu. FE2E: From editor to dense geometry estimator. In *Proceedings of*

*the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 19844–19853, 2026. 8, 15, 16, 25, 26 \[97\] Xuezhi Wang, Jason Wei, Dale Schuurmans, Quoc Le, Ed Chi, Sharan Narang, Aakanksha Chowdhery, and Denny Zhou. Self-consistency improves chain of thought reasoning in language models. *arXiv preprint arXiv:2203.11171*, 2022. 8 \[98\] Xinlong Wang, Wen Wang, Yue Cao, Chunhua Shen, and Tiejun Huang. Images speak in images: A generalist In *Proceedings of* painter for in-context visual learning. *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 6830–6839, 2023. 8, 15 \[99\] Xinlong Wang, Xiaosong Zhang, Yue Cao, Wen Wang, Chunhua Shen, and Tiejun Huang. SegGPT: Segmenting everything in context, 2023. 8, 15

\[100\] Yangtao Wang, Xi Shen, Shell Xu Hu, Yuan Yuan, James L Crowley, and Dominique Vaufreydaz. Self-supervised transformers for unsupervised object discovery using normalized cut. In *2022 IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 14523– 14533. IEEE, 2022. 21

\[101\] Zhendong Wang, Yifan Jiang, Yadong Lu, Yelong Shen, Pengcheng He, Weizhu Chen, Zhangyang Wang, and Mingyuan Zhou. In-context learning unlocked for diffusion models, 2023. 15, 16

\[102\] Cong Wei, Yujie Zhong, Haoxian Tan, Yong Liu, Zheng Zhao, Jie Hu, and Yujiu Yang. Hyperseg: Towards universal visual segmentation with large language model. *arXiv* *preprint arXiv:2411.17606*, 2024. 4

\[103\] Magnus Wrenninge and Jonas Unger. Synscapes: A photorealistic synthetic dataset for street scene parsing. *arXiv* *preprint arXiv:1810.08705*, 2018. 20

\[104\] Chenyun Wu, Zhe Lin, Scott Cohen, Trung Bui, and Subhransu Maji. Phrasecut: Language-based image segmentation in the wild. In *2020 IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 10213–10222. IEEE, 2020. 20

\[105\] Chenfei Wu, Jiahao Li, Jingren Zhou, Junyang Lin, Kaiyuan Gao, Kun Yan, Sheng ming Yin, Shuai Bai, Xiao Xu, Yilei Chen, Yuxiang Chen, Zecheng Tang, Zekai Zhang, Zhengyi Wang, An Yang, Bowen Yu, Chen Cheng, Dayiheng Liu, Deqing Li, Hang Zhang, Hao Meng, Hu Wei, Jingyuan Ni, Kai Chen, Kuan Cao, Liang Peng, Lin Qu, Minggang Wu, Peng Wang, Shuting Yu, Tingkun Wen, Wensen Feng, Xiaoxiao Xu, Yi Wang, Yichang Zhang, Yongqiang Zhu, Yujia Wu, Yuxuan Cai, and Zenan Liu. Qwen-image technical report, 2025. 1

\[106\] Xiongwei Wu, Xin Fu, Ying Liu, Ee-Peng Lim, Steven C. H. Hoi, and Qianru Sun. A large-scale benchmark for food image segmentation, 2021. 20

\[107\] Shitao Xiao, Yueze Wang, Junjie Zhou, Huaying Yuan, Xingrun Xing, Ruiran Yan, Chaofan Li, Shuting Wang, Tiejun Huang, and Zheng Liu. OmniGen: Unified image generation, 2024. 15

\[108\] Enze Xie, Wenjia Wang, Wenhai Wang, Peize Sun, Hang Xu, Ding Liang, and Ping Luo. Segmenting transparent objects in the wild with transformer. In *Proceedings of the*

*Thirtieth International Joint Conference on Artificial In-* *telligence, IJCAI-21*, pages 1194–1200. International Joint Conferences on Artificial Intelligence Organization, 2021. Main Track. 20

\[109\] Guangkai Xu, Yongtao Ge, Mingyu Liu, Chengxiang Fan, Kangyang Xie, Zhiyue Zhao, Hao Chen, and Chunhua Shen. What matters when repurposing diffusion models for general dense perception tasks?, 2024. 15

\[110\] Gangwei Xu, Haotong Lin, Hongcheng Luo, Xianqi Wang, Jingfeng Yao, Lianghui Zhu, Yuechuan Pu, Cheng Chi, Haiyang Sun, Bing Wang, Guang Chen, Hangjun Ye, Sida Peng, and Xin Yang. Pixel-perfect depth with semanticsprompted diffusion transformers. In *Advances in Neural* *Information Processing Systems*, 2025. 25

\[111\] Jiarui Xu, Sifei Liu, Arash Vahdat, Wonmin Byeon, Xiaolong Wang, and Shalini De Mello. Open-vocabulary panoptic segmentation with text-to-image diffusion models, 2023. 8, 15

\[112\] Yifeng Xu, Zhenliang He, Meina Kan, Shiguang Shan, and Xilin Chen. Jodi: Unification of visual generation and understanding via joint modeling, 2025. 8, 15, 16

\[113\] Lihe Yang, Bingyi Kang, Zilong Huang, Zhen Zhao, Xiaogang Xu, Jiashi Feng, and Hengshuang Zhao. Depth anything v2. *arXiv preprint arXiv:2406.09414*, 2024. 3, 25

\[114\] Timing Yang, Jinrui Yang, Xinlong Li, Yuhan Wang, Haoran Li, Yanqing Liu, Guoyizhe Wei, Jixuan Ying, Chen Wei, Rama Chellappa, Yuyin Zhou, Cihang Xie, Alan Yuille, and Feng Wang. Let rgb be the language of vision, 2026. 3, 8,

\[115\] Chongjie Ye, Lingteng Qiu, Xiaodong Gu, Qi Zuo, Yushuang Wu, Zilong Dong, Liefeng Bo, Yuliang Xiu, and Xiaoguang Han. StableNormal: Reducing diffusion variance for stable and sharp normal, 2024. 15

\[116\] Mingqiao Ye, Zhaochong An, Zhitong Gao, Xian Liu, François Fleuret, Chuan Li, Amir Zadeh, Serge Belongie, Afshin Dehghan, Jesse Allardice, David Mizrahi, O ̆guzhan Fatih Kar, Roman Bachmann, and Amir Zamir. MODUS: Decoder-only any-to-any modeling of diverse modalities. In *Proceedings of the 43rd International Con-* *ference on Machine Learning*, 2026. 8, 16

\[117\] Yang Ye, Xianyi He, Zongjian Li, Bin Lin, Shenghai Yuan, Zhiyuan Yan, Bohan Hou, and Li Yuan. Imgedit: A uni-fied image editing dataset and benchmark. In *Advances in* *Neural Information Processing Systems*, 2025. 7, 19, 20

\[118\] Fisher Yu, Haofeng Chen, Xin Wang, Wenqi Xian, Yingying Chen, Fangchen Liu, Vashisht Madhavan, and Trevor Darrell. BDD100K: A diverse driving dataset for heterogeneous multitask learning. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 2636–2645, 2020. 20

\[119\] Licheng Yu, Patrick Poirson, Shan Yang, Alexander C Berg, and Tamara L Berg. Modeling context in referring expressions. In *European conference on computer vision*, pages 69–85. Springer, 2016. 20

\[120\] Qian Yu, Peng-Tao Jiang, Hao Zhang, Jinwei Chen, Bo Li, Lihe Zhang, and Huchuan Lu. High-precision dichotomous image segmentation via probing diffusion capacity, 2025. 15, 16

\[121\] Amir R. Zamir, Alexander Sax, William B. Shen, Leonidas J. Guibas, Jitendra Malik, and Silvio Savarese. Taskonomy: Disentangling task transfer learning. In *Pro-* *ceedings of the IEEE Conference on Computer Vision and* *Pattern Recognition (CVPR)*, 2018. 20

\[122\] Oliver Zendel, Markus Murschitz, Marcel Zeilinger, Daniel Steininger, Sara Abbasi, and Csaba Beleznai. Railsem19: A dataset for semantic rail scene understanding. In *tern Recognition Workshops (CVPRW)*, pages 1221–1229. IEEE, 2019. 20

\[123\] Oliver Zendel, Matthias Schörghuber, Bernhard Rainer, Markus Murschitz, and Csaba Beleznai. Unifying panoptic segmentation for autonomous driving. In *2022 IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 21319–21328. IEEE, 2022. 20

\[124\] Bingfeng Zhang, Siyue Yu, Hui Li, Jiahua Lin, Wenwu Wang, and Jimin Xiao. The power of prior: Training-free open-vocabulary semantic segmentation with llava. In *Pro-* *ceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition*, pages 6336–6345, 2026. 4, 22

## 2019 IEEE/CVF Conference on Computer Vision and Pat-

\[125\] Dengke Zhang, Fagui Liu, and Quan Tang. Corrclip: Reconstructing patch correlations in clip for open-vocabulary semantic segmentation. In *2025 IEEE/CVF International* *Conference on Computer Vision (ICCV)*, pages 24677– 24687. IEEE, 2025. 4, 22

\[126\] Lvmin Zhang, Anyi Rao, and Maneesh Agrawala. Adding conditional control to text-to-image diffusion models, 2023.

\[127\] Canyu Zhao, Yanlong Sun, Mingyu Liu, Huanyi Zheng, Muzhi Zhu, Zhiyue Zhao, Hao Chen, Tong He, and Chunhua Shen. DICEPTION: A generalist diffusion model for visual perceptual tasks, 2025. 1, 3, 8, 15, 16

\[128\] Wenliang Zhao, Yongming Rao, Zuyan Liu, Benlin Liu, Jie Zhou, and Jiwen Lu. Unleashing text-to-image diffusion models for visual perception, 2023. 8, 15

\[129\] Zuyan Zhao, Zhenliang He, Meina Kan, Shiguang Shan, and Xilin Chen. UniPercept: A unified diffusion model for generalizable visual perception. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 43175–43186, 2026. 15

\[130\] Bolei Zhou, Hang Zhao, Xavier Puig, Sanja Fidler, Adela Barriuso, and Antonio Torralba. Scene parsing through In *Proceedings of the IEEE Confer-* ADE20K dataset. *ence on Computer Vision and Pattern Recognition (CVPR)*, 2017. 20

\[131\] Xueyan Zou, Zi-Yi Dou, Jianwei Yang, Zhe Gan, Linjie Li, Chunyuan Li, Xiyang Dai, Harkirat Behl, Jianfeng Wang, Lu Yuan, et al. Generalized decoding for pixel, image, and language. In *2023 IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition (CVPR)*, pages 15116–15127. IEEE, 2023. 3

## Open Vision Banana

**: A Fully Open Recipe for Generative Visual Perception**

Supplementary Material

## Supplementary overview

This supplement provides the implementation details, ex-

perimental protocols, and further analyses needed to repro-

duce and interpret OVB, together with the exact prompts

and additional quantitative and qualitative results.

## Appendix contents

## Appendix A

## Extended Related Work

## Appendix B RGB Task Encoding and Readout Details B.1

Semantic-Seg, Depth, and Normal Encoding

**B.2** Instance-segmentation inference and readout

## Appendix C Implementation Details C.1

Training configurations

**C.2** Training data

**C.3** Evaluation details and metrics

**C.4** Evaluation sets

**C.5** Frozen-feature evaluation

## Appendix D Additional Results D.1

Legend pruning on COCO-Object

**D.2** Query rewriting on ReasonSeg

**D.3** Efficient legend ensembling

**D.4** Denoising steps and guidance across tasks

**D.5** Confidence estimates from vote agreement

**D.6** Full final-model geometry results

**D.7** Extended image editing results

## Appendix E Extended Analysis of Design Choices E.1

Analysis setup

**E.2** Segmentation **E.2.1** Class–color mapping and palette

**E.2.2** Number of requested classes **E.2.3** Instance colors and prompts

**E.3** Geometry **E.3.1** Prompt and representation **E.3.2** Supervision and task mixture **E.3.3** Training duration **E.3.4** Combined choices and seed variation **E.3.5** Generation and editing data **E.3.6** Replay and perception-data diversity

**E.4** Adaptation scope

**E.5** Parameter-efficient fine-tuning

## Appendix F Prompt Definitions F.1

Prompts for 2D tasks

**F.2** Exact geometry prompts

## Appendix G

## Additional Qualitative Results

## Appendix H Sensitivity to Random Seeds H.1

Generation seed across benchmarks

**H.2** Legend and generation seeds in ensembling

## Appendix I

## A Different Base Model

## Appendix J

## Inference Latency and Training Compute

## A. Extended Related Work

**Generative image models as visual priors.** Image gen-

erators have evolved from text-to-image synthesis systems

into flexible image-to-image engines through latent dif-

fusion, transformer-based diffusion backbones, instruction

tuning, and controllable conditioning \[7, 71, 78, 107, 126\].

This has motivated a growing line of work that reuses gen-

erative priors to solve perception tasks instead of training

separate discriminative models. Early diffusion-perception

methods such as VPD \[128\], ODISE \[111\], and TADP \[41\]

showed that pretrained diffusion features and denoising

pipelines contain spatially aligned semantic and geometric

information useful for segmentation, depth, and dense pre-

diction. These methods typically train perception heads on

the extracted features or modify the architecture, so the pre-

diction is not produced by the generator itself.

**Vision tasks as image generation.** A second line of work

frames vision tasks directly as image generation. Early

methods show that masks, depth maps, and other perception

outputs can be represented as RGB images \[24, 27, 99, 101\].

More recent contributions exploit strong visual priors ac-

quired by generative foundation models during large-scale

pretraining for dense prediction, mostly depth and surface

normals \[22, 28, 31, 32, 37, 38, 96, 109, 115\]. Several con-

current works study segmentation-specific uses of genera-

tive models \[1, 39, 94, 120\]. These models usually address

one or a few tasks and do not try to preserve or evaluate

general image generation.

**Unified generation and understanding.** The idea of uni-

fying heterogeneous vision tasks through a shared image-

space prediction interface predates the recent wave of gen-

erative foundation models. Early works such as Visual

Prompting via Image Inpainting \[3\] and Painter \[98\] for-

mulated diverse computer-vision tasks as image prediction.

More recently, this idea has been revisited in the context

of pretrained generative models that unify generation and

understanding. DICEPTION \[127\] is one of the closest

open baselines, using color-encoded perception targets in

a diffusion model. Vision Banana \[23\] demonstrates that

instruction-tuning Nano Banana Pro on vision-task data can

turn a generator into a strong generalist perception model

without sacrificing its original generation abilities. Gener-

ally, unified multimodal systems differ mainly in the gener-

ative backbone they adapt. Jodi \[112\], OneDiffusion \[45\],

PixWizard \[49\], and UniPercept \[129\] build on diffusion- or

flow-based image generators and model perception outputs

as images, labels, or task-specific visual representations.

Table 11. **Task adaptation/evaluation coverage and openness of generator-based perception models.** ✓indicates task-specific adap-

tation, ❄quantitative evaluation without parameter updates, ∼partial/indirect/qualitative evidence, and ✗that the task is not addressed.

“Gen./edit kept” marks methods that aim to preserve generation and editing.  denotes public, ∼partial, and  proprietary access. “Ref.

seg.” denotes referring-expression and “Prompt seg.” point/box/visual-prompt segmentation. Release status checked October 2026.

## Model

## Base Model / Paradigm

## Task adaptation / evaluation

## Reproducibility

✓ ✓ ✓ ✗ ✓ ✓ ✓ ✗ ✓     

Open Vision Banana open I2I diffusion / flow model

## Generalist / multi-task generative perception models

✓ ✓

Vision Banana \[23\] Nano Banana Pro ❄ ✗

Z.S. Vision Learners \[53\] frozen open image editors ❄ ❄

RINO-Zero \[114\] frozen open image editors / RGB interface ✓

DICEPTION \[127\] text-to-image diffusion ✓ ✓

SenseNova-Vision \[30\] unified multimodal generation ✓ ✗

Jodi \[112\] joint diffusion over image/label domains ✓ ✗

OneDiffusion \[45\] bidirectional diffusion model ✓ ✓

PixWizard \[49\] open-language I2I assistant ✓ ✗

Prompt Diffusion \[101\] diffusion with visual-language prompts ✓ ✓

InstructDiffusion \[27\] instruction-tuned diffusion editor ✓ ✗

InstructCV \[24\] instruction-tuned T2I diffusion

![Equation 4](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-04.png)

## Task-specialized generative perception models

✗ ✗

Marigold (v2) \[37, 38, 70\] Stable Diffusion dense-prediction adapter ✗ ✗

Lotus \[31, 32\] diffusion-based dense-prediction VFM ✗ ✗

FE2E \[96\] pretrained image editor ✓

DiGSeg \[94\] diffusion segmentation learner ✗ ✗

Prompt2Seg \[1\] promptable diffusion segmentation ✗ ✗

gen2seg \[39\] generative instance segmentation ✗

DiffDIS \[120\] diffusion-based dichotomous segmentation

![Equation 5](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-05.png)

![Equation 6](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-06.png)

SenseNova-Vision \[30\] and MODUS \[116\] instead adapt

BAGEL-style \[15\] unified multimodal decoders, combining

autoregressive text generation with a shared flow-matching

visual generation pathway for producing dense RGB out-

puts through VAE latents. Relatedly, RINO \[114\] and other

recent works \[17, 53\] show that off-the-shelf image gener-

ation or editing models already possess substantial dense-

prediction capabilities without perception-specific adapta-

tion or retraining, though they typically underperform tuned

approaches and rely on adjusted evaluation protocols to be-

come competitive. OVB adapts pretrained flow-matching

generators using only public data, releases its training code

and weights, and ablates the design choices that proprietary

systems leave unspecified. An overview of related works is

provided in Tab. 11.

**B. RGB Task Encoding and Readout Details**

**B.1. Semantic-Seg, Depth, and Normal Encoding**

**Semantic segmentation.** Figure 9 shows one train-

ing image under the three class–color mappings com-

pared in research question S1. The released recipe

uses randomized colors and mixes subset, full-set (all

classes present in the image), and negative-class prompts

(Sec. 2.1.1).

![Figure 9](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-06.png)

Figure 9. **Training targets under the three class–color map-**

**pings of Tab. 28**. The same BDD100K image with its target and

an excerpt of its class–color legend for each variant. #1 and #2

always list all 19 Cityscapes classes; #3 lists a random subset of

the classes present in the image.

We first convert each source to camera-z depth

**Depth.**

zi in meters. The default target is inverse depth , normalized using the minimum and max-

imum valid inverse depths in each image:

![Equation 7](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-07.png)

![Equation 8](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-08.png)

We replicate pi over

RGB, so nearer points are brighter. Constant-depth im-

ages receive This encoding discards met-

ric scale and evaluation uses disparity-affine alignment

(Sec. C.3). The metric-RGB ablation instead maps camera-z depth

in meters to t(z) = 1 −(1 + z/10)−2and then to the

fixed RGB-cube path of Vision Banana \[23\]. The decoder

projects each generated color onto the nearest path segment

and inverts t.

**Surface normals.** We convert every source to unit

camera-space vectors with +x image-right, +y image-up,

and +z toward the camera. The canonical RGB encoding is

![Equation 9](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-09.png)

![Equation 10](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-10.png)

Before training, we resolve each dataset’s stored axes and

signs, interpolate the vector components and re-normalize

before RGB encoding. Because the encoding is affine, bi-

linearly interpolating RGB before decoding and normal-

ization gives the same vectors as interpolating and re-

normalizing the vector components, apart from RGB quan-

tization. The evaluation procedure is given in Sec. C.3. Hor-

izontal augmentation flips the image and negates the physi-

cal x component before re-encoding, preserving the image-

right convention.

**B.2. Instance-segmentation inference and readout**

**Training targets.** When the queried category is present in

a training example, we keep the 32 largest instance masks

of that category (the cap applies only to training targets),

rank them left-to-right by their first foreground pixel with

ties broken top-to-bottom, and paint the i-th mask in the

i-th prompt color on a black background. Prompt and tar-

get therefore always agree on which instance gets which

color. Negative examples without the queried category use

the same 32-color prompt with an all-black target.

**RGB-to-instance decoder.** If the presence gate judges

the queried category absent, no prediction is emitted. Other-

wise, we first snap the generated image to the palette: at the

generation resolution, every pixel takes the nearest of the

33 allowed colors (black and the 32 palette colors) in Eu-

clidean RGB distance. Legend ensembling only permutes

the order of the 32 colors across passes, so every pass snaps

to the same 33 colors. The snapped image is then resized

to the ground-truth resolution with nearest-neighbor inter-

polation, which introduces no blended colors, and decoded.

Let ˆy(u) ∈\[0, 255\]3be the snapped RGB value at pixel u,

and let cbg = (0, 0, 0). We first define the foreground as

![Equation 12](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-12.png)

We use τ = 58; the same τ also sets the color-bin width and

the merge threshold below. Pixels outside F are treated as

background. Each foreground RGB channel is quantized as

qj(u) = ⌊ˆyj(u)/τ⌋, and 8-connected components are ex-

tracted separately within each resulting three-dimensional

color bin. After snapping, τ thus mainly decides which

nearby palette colors are grouped, so fragments of one in-

stance painted in neighboring palette colors can still be

joined. Each candidate component S then passes two filtering

stages. First, we discard it when |S| \< θsizeHW, where

θsize = 8×10−4and H, W are the image height and width.

Second, using a 3 × 3 binary erosion E(S), we discard thin

boundary artifacts when |E(S)|/|S| \< θerosion = 0.1. We

subsequently connect two surviving components when their

mean RGB values are sufficiently similar and their joint

bounding box is sufficiently compact:

![Equation 11](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-11.png)

Here, B(·) denotes an axis-aligned bounding box, A(·)

its area, and γ = 1. The final instance masks are the con-

nected components of this merge graph, and component

colors and bounding boxes are not updated while merging.

This procedure repairs nearby fragments of a painted in-

stance, while the bounding-box constraint discourages di-

rect merging of spatially distant same-colored fragments. Let ˜y be the raw

**Gap filling and boundary refinement.**

generated image, nearest-neighbor resized to the ground-

truth resolution. A pixel u outside every decoded mask with

∥˜y(u) −cbg∥2 ≥τ joins the nearest decoded instance if

it lies within 3 pixels of it. Each mask M is then refined

with GrabCut \[79\], run on the input image bilinearly resized

to the ground-truth resolution and cropped to the bounding

box of M enlarged by 15 pixels on each side. Let M−

and M+be M eroded and dilated by 3 pixels with a 3 × 3

kernel. GrabCut is initialized with M−as sure foreground,

M\\M−as probable foreground, M+\\M as probable back-

ground, and the rest of the crop as sure background. After

two iterations, the result replaces M only if it keeps at least

90% of |M|; M is also kept when its eroded core is empty.

OpenCV runs single-threaded with its random seed fixed

per query and pass. Every pass is refined independently be-

fore the vote of Sec. 3.4. The instance-prompt ablation of

Sec. E.2.3 uses the same decoder. The resulting instance masks are scored with the SA-

Co/Gold protocol described in Sec. C.3.

## C. Implementation Details

This section details the training configurations, training

data, and evaluation of all models. Unless stated otherwise,

each ablation changes only the variable it studies.

**C.1. Training configurations**

Table 12 gives the training configuration of the full-scale

models, and Table 13 those of the segmentation and geom-

etry ablations.

Table 12. Training configuration of the full-scale OVB models.

Gray rows are shared by both model sizes; blue rows differ. Task

sampling weights are given in Tab. 15.

**Setting** **OVB 4B** **OVB 9B**

AdamW, β1 = 0.9, β2 = 0.999, ϵ = 10−8, weight

Optimizer decay 10−4, gradient-norm clipping at 1.0

Schedule constant learning rate after linear warm-up

100K optimizer steps (≈19 epochs)

Training length

Sample plan 1M rows per epoch, drawn with replacement, seed 42

Batch global batch 192

FLUX guidance

embedding

3.5 during training and inference

Parallelism FSDP, BF16 mixed precision

512 base; 5122, 576×448, 448×576, 608×416,

Resolution

![Equation 13](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-13.png)

Loss flow matching; invalid geometry targets masked for the non-zero-shot models (Sec. 2.3)

Base model FLUX.2-Klein-Base 4B FLUX.2-Klein-Base 9B

![Equation 14](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-14.png)

Learning rate

Warm-up 500 steps 1,000 steps

**Model averaging.** Each final model averages the trans-

former weights of two to five checkpoints from the last 20K

steps of training, selected by their overall performance on

the evaluation benchmarks. The exact steps and weights are

listed with the released models. Table 14 compares the av-

eraged zero-shot 9B model with its final 100K checkpoint

under matched settings: gains are modest, within one point

on every task.

**C.2. Training data**

Table 16 lists the full-scale training pool and the evaluation

datasets, and Table 15 gives the per-task sampling weights

of the full-scale (OVB) and ablation mixtures.

**Full-scale training data.** The zero-shot OVB models use

the non-underlined sources in Table 16, excluding target-

benchmark training splits and evaluation images. The five

geometry sources (Synscapes, Replica, Matterport3D, Hy-

persim and Taskonomy) cover rendered street scenes and

synthetic, reconstructed and scanned interiors. We convert

all sources to the conventions of Sec. B.1. Non-zero-shot models also use the underlined sources

and their training splits, which grows the pool from 2.1M to

3.8M training pairs. For VKITTI2, training uses non-clone

renderings of the five scenes used for normal evaluation.

Training and test images therefore show the same scenes

under different rendering conditions.

Table 13. Default controlled F2K9B Base training configurations

of the segmentation and geometry ablations. Gray rows are shared

by both ablation types; blue rows differ. These values are held

fixed unless a study explicitly varies one of them; the class–color

mapping study (research question S1) uses its own shorter sched-

![Table 14](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-01.png)

Table 14. **Checkpoint averaging vs. the final checkpoint** for

zero-shot OVB 9B model. Matched single-pass settings: SA-

Co/Gold uses the 14K-query subset. ReasonSeg results reported

with Qwen3-VL-32B-Thinking rewrites. Depth and normals aver-

age NYUv2, KITTI, ETH3D, ScanNet and DIODE, and NYUv2,

ScanNet, iBims-1, Sintel and DIODE indoor, respectively. ∆is

averaged minus 100K.

∆

Benchmark Metric Averaged 100K

mIoU↑

Cityscapes 65.4 64.4 cIoU↑

RefCOCOg 57.4 56.8 gIoU↑

ReasonSeg 66.9 66.3 cgF1↑

SA-Co/Gold 36.2 35.6 score↑

ImgEdit Basic 3.86 3.88 score↑

ImgEdit UGE 3.95 3.89 AbsRel (%)↓

Depth 6.52 6.51 δ1 (%)↑ 0.0

Depth 95.9 95.9 Mean ()

Normals 21.20 21.17

Normals 40.8 40.4

![Equation 15](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-15.png)

![Equation 16](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-16.png)

![Equation 17](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-17.png)

![Equation 18](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-18.png)

![Equation 19](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-19.png)

![Equation 20](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-20.png)

![Equation 21](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-21.png)

![Equation 22](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-22.png)

For geometry sources added to the non-zero-shot pool,

we identify contiguous border rows and columns with at

least half their pixels invalid. We crop these from the image,

target and mask, unless the crop would remove more than

Table 15. **Per-task sampling weights** of the segmentation- and

geometry-ablations and the full-scale OVB training mixtures.

**Task type** **Segm.** **Geom.** **OVB**

Semantic segmentation 24.8% 14% 14.3%

Referring segmentation 18.8% 8% 13.2% 14.3%

Instance segmentation 24.8% 8%

Depth estimation 0% 20% 10.0%

Surface normals 0% 10% 20.0%

Image editing 11.9% 15% 11.3%

Text-to-image 11.9% 15% 11.3%

Identity reconstruction 7.9% 10% 5.5%

Columns may not sum to 100% due to rounding.

25% at any edge or retain less than 60% of the image area.

After this step, we discard examples with more than 25%

invalid area. Remaining invalid regions inside the image

are excluded from the loss by the validity mask. The non-zero-shot Replica pool contains 3,341 upright

views rendered with mesh vertex colors; the zero-shot mod-

els use the earlier pool. For the added ScanNet source, we

fit local planes to depth to obtain normals and orient them

toward the camera. Released manifests record source ver-

sions, counts, image IDs and crop coordinates.

**Ablation training data.** The ablations draw from smaller

subsets of the zero-shot pool and follow the same exclu-

sions.

• *Segmentation ablations* use no geometry data. They use the non-underlined 2D sources but leave out Hypersim (semantic and instance segmentation) as well as RailSem19 and Trans10K-v2 (semantic segmentation). Referring segmentation uses 150K samples from Visual Genome (without COCO images) and Mapillary Vistas.

• *Geometry ablations* restrict the 2D tasks to ACDC, BDD100K, ADE20K, and PASCAL VOC for semantic segmentation and to ADE20K, Mapillary Vistas, and PASCAL VOC for instance segmentation. The depth and normal weights are each split equally among the five non-underlined geometry sources. The depth- and normalprompt variants of the prompt study assign the full 30% geometry share to a single geometry task. Editing replay uses the first 50K valid Pico-Banana pairs after shuffling, identity replay uses 10K of their source images as both input and target, and text-to-image replay uses 500K PD12M examples. All three selections use seed 42. Each geometry-ablation epoch draws 160K examples across all tasks according to the task weights.

**C.3. Evaluation details and metrics**

Our evaluation protocol follows Vision Banana \[23\] where

applicable and extends it to a broader benchmark suite. The

exact datasets used for evaluation are listed in Table 16.

**Generation.** We compare each final model with its base

generator using matched inference and judging settings,

with 28 steps and guidance 3.5. GenAI-Bench \[46\] uses

VQAScore with the CLIP–FlanT5 \[XXL\] judge, for the

final models and the geometry ablations alike (IG-C, Ta-

ble 34); ImgEdit-Bench \[117\] uses ImgEdit-Judge. Both re-

sults are averaged over three generation seeds. Editing uses

a fixed assignment to 16 logical shards because the noise

generator advances between examples within each shard. *Mean intersection-over-union*

**Semantic segmentation.**

(mIoU), computed as the arithmetic mean of the per-class

IoUs is used for evaluation. We consider three evaluation

protocols. *Fixed* uses the complete dataset taxonomy with

its canonical class–color mapping. *Random-draw* (*rd*) re-

tains the complete taxonomy but samples a new class–color

mapping for each image, thereby measuring generalization

across colors. *Set* requests a random subset of the classes

present in each image and assigns them random colors. Its

size is drawn uniformly between 1 and one fewer than the

number of present classes, or is 1 if only one class is present.

Only the requested classes are scored and pixels of other

classes are ignored, so this protocol measures how accu-

rately the model paints the requested classes, without pe-

nalizing painting in unrequested regions. Unless otherwise

stated, we use random-draw evaluation throughout the pa-

per.

**Referring segmentation.** Following LISA \[44\], we re-

port cumulative IoU (cIoU), the summed foreground in-

tersection divided by the summed foreground union over

all queries, and gIoU, the mean per-query foreground IoU.

cIoU weights queries by their union area, whereas gIoU

gives every query equal weight.

**Instance segmentation.** We use the official SA-Co/Gold

evaluator of SAM 3, as Vision Banana does. It retains only

queries that are instance-exhaustive in all three oracle anno-

tations. Each decoded instance (Sec. B.2) is exported as a

binary COCO RLE mask with confidence 1.0, so the eval-

uator’s 0.5 score threshold discards nothing. Queries that

the VLM presence gate judges absent receive no prediction.

Vision Banana filters queries the same way with Gemini 3.1

Flash-Lite. For each query, we score the same predictions

against all three annotations and keep the result with the

highest local F1, averaged over the IoU thresholds from

0.50 to 0.95 in steps of 0.05. An empty prediction for an

empty target counts as perfect. Evaluation uses all ground-

truth instances, without the training cap of 32. Positive

micro-F1 (pmF1) measures instance matching and mask lo-

calization on positive queries. Image-level Matthews cor-

relation coefficient (IL-MCC) measures category-presence

accuracy. Within each subset, cgF1 = pmF1 × IL-MCC,

so hallucinated predictions on negative queries are penal-

ized. We average each metric over the seven subsets, so

mean cgF1 need not equal mean pmF1 times mean IL-

Table 16. **Per-task training and evaluation sources.** Underlined sources are used only by the non-zero-shot models. For those that

are also evaluation benchmarks (Cityscapes, RefCOCOg, ReasonSeg, NYUv2, DIODE, ScanNet v2), only the training split is used. For

Virtual KITTI 2, we train on non-clone renderings of the evaluated scenes. Training and evaluation images are therefore always disjoint.

Each training source is followed by its share of the task’s samples (%, rounded) for the zero-shot and non-zero-shot models (Sec. C.2).

Evaluation split and subset sizes are given in Table 17 and Sec. C.4.

## Task type Training sources Evaluation sources

**Semantic**

**segmentation**

14.3% of samples

ACDC \[81\] 1.0 0.6, ADE20K \[130\] 11.0 6.9,

BDD100K \[118\] 4.0 2.5, FoodSeg 103 \[106\] 3.5 2.2,

GOOSE \[66\] 4.4 2.7, Hypersim \[77\] 7.3 4.6, Mapillary

Vistas \[69\] 9.9 6.2, MUSES \[6\] 0.9 0.5, PASCAL VOC \[20\] 1.4 0.9,

PASCAL-Context \[67\] 5.0 3.1, RailSem19 \[122\] 4.2 2.6,

Trans10K-v2 \[108\] 3.0 1.9, VIPSeg \[62\] 37.3 23.3, Waymo

PVPS \[60\] 7.0 4.4, Cityscapes \[13\] 0.9, COCONut-XL (COCO

images) \[16, 48\] 15.0, COCONut-XL (Objects365

images) \[16, 83\] 5.0, IDD \[90\] 2.5, nuImages \[10\] 5.1,

Synscapes \[103\] 7.8, WildDash2 \[123\] 1.3

## Referring segmentation

Visual Genome \[42\] (w/o COCO-derived samples) 87.6 20.5 and

Mapillary Vistas \[69\] 12.4 9.5 (annotations from \[80\]),

RefCOCO \[36\] 8.6, RefCOCO+ \[119\] 8.6, RefCOCOg \[59\] 5.6,

gRefCOCO \[50\] 11.7, PhraseCut \[104\] 11.5, LVIS \[29\]

(annotations \[80\]) 23.1, ReasonSeg \[44\] 1.0

13.2% of samples

## Instance segmentation

ACDC \[81\] 1.3 0.5, ADE20K \[130\] 12.4 5.1, GOOSE \[66\] 5.6 2.3,

Hypersim \[77\] 8.7 3.6, Mapillary Vistas \[69\] 13.1 5.4,

MUSES \[6\] 1.1 0.4, OVIS \[72\] 5.6 2.3, PASCAL VOC \[20\] 1.9 0.8,

VIPSeg \[62\] 42.8 17.6, Waymo PVPS \[60\] 7.5 3.1, COCONut-XL

(COCO images) \[16, 48\] 24.0, COCONut-XL (Objects365

images) \[16, 83\] 6.0, IDD \[90\] 2.1, nuImages \[10\] 4.1,

PACO-LVIS \[75\] 14.7, Synscapes \[103\] 6.7, WildDash2 \[123\] 1.1

14.3% of samples

## Depth estimation

Synscapes \[103\] 20.0 11.1, Hypersim \[77\] 20.0 11.1,

Taskonomy \[121\] 20.0 11.1, Matterport3D \[12\] 20.0 11.1,

Replica \[88\] 20.0 11.1, NYUv2 \[85\] 11.1, DIODE \[91\] 11.1,

ScanNet v2 \[14\] 11.1, Virtual KITTI 2 \[8\] 11.1

Cityscapes \[13\],

COCO thing/stuff \[9, 48\] (w/ 12/15 super-categories

and 500 image subsets for ablations),

COCO-Object (80 Categories) \[48\]

RefCOCOg UMD \[59, 68\], ReasonSeg \[44\]

SA-Co/Gold \[11\] (Qwen3-VL presence gate)

Ablations – 14K-query seed-0 subset (7 subsets × 2K

queries)

Main result comparisons – all 168K queries

Final benchmarks: NYUv2 \[85\], DIODE \[91\], KITTI Eigen \[25\], ETH3D \[82\], ScanNet v2 \[14\]. Development diagnostics (Sec. C.4): iBims-1 \[40\], nuScenes \[10\], Virtual KITTI 2 \[8\]

**Surface normals**

20.0% of samples

10.0% of samples

Synscapes \[103\] 20.0 11.1, Hypersim \[77\] 20.0 11.1,

Taskonomy \[121\] 20.0 11.1, Matterport3D \[12\] 20.0 11.1,

Replica \[88\] 20.0 11.1, NYUv2 \[85\] 11.1, DIODE \[91\] 11.1,

ScanNet v2 \[14\] 11.1, Virtual KITTI 2 \[8\] 11.1

Final benchmarks: NYUv2 \[85\], DIODE \[91\] (official normals), iBims-1 \[40\] and Sintel (reference normal targets), Virtual KITTI 2 \[8\], ScanNet v2 \[14\]. Development diagnostics: depth-derived normals for ETH3D \[82\], KITTI \[25\], nuScenes \[10\], iBims-1, Virtual KITTI 2 and ScanNet v2

**Image editing**

11.3% of samples

Pico-Banana-400K \[73\] 100 100 ImgEdit-Bench \[117\]

## Text-to-image

PD12M \[61\] 100 100 GenAI-Bench \[46\]

11.3% of samples

## Identity reconstruction

Pico-Banana-400K \[73\] 100 100 –

5.5% of samples

MCC.

**Geometry.** Table 17 lists the final evaluation splits. Un-

less a caption specifies a smaller set, depth ablations

use all five depth benchmarks and normal ablations all

normal benchmarks except Sintel. Depth benchmarks

use the image lists and reference depths distributed with

Table 17. NYUv2 uses the standard crop, rows 45–470

and columns 41–600. KITTI applies a bottom-centered

1216 × 352 crop to the input and ground-truth depth,

![Table 17](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-02.png)

then scores rows 117–320 and columns 43–1171 within

that cropped grid. All row and column ranges are zero-

indexed and inclusive. ETH3D is scored at 2048×1360,

with nearest-neighbor resizing of depth, masks and pre-

dictions. DIODE combines its official mask with an

edge filter: the summed absolute horizontal and vertical

Sobel responses on metric depth must be at most 0.3.

The same mask is used for alignment and scoring. Af-

ter disparity-affine alignment, inverse-gray predictions are

clipped to the dataset depth bounds; ETH3D uses the

largest valid ground-truth depth in each image as its upper

bound. Normal evaluation uses the benchmark targets and

Table 17. Final geometry evaluation splits. Counts are images;

dashes indicate tasks not evaluated on that dataset. Depth ranges

are in meters and apply to valid ground-truth pixels. DIODE depth

includes indoor and outdoor scenes; its normal split is indoor only.

Masks and crops are specified in Sec. C.3.

Dataset Depth Normals Depth range

NYUv2 \[85\] 654 654

KITTI Eigen \[25\] 652 –

ETH3D \[82\] –

ScanNet \[14\] 800 300

DIODE \[91\] 771 325

iBims-1 \[40\] – –

Sintel – 627 –

Virtual KITTI 2 \[8\] – 1,000 –

![Equation 23](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-23.png)

masks. ScanNet and iBims-1 use float normal maps dis-

tributed with Marigold; the iBims-1 maps are DSINE

plane fits to laser-scanner depth \[2\]. Target vectors

must be finite and nonzero. The axis convention is

fixed before evaluation and never fitted on test im-

ages.

**Depth metrics and alignment.** For ground-truth camera-

z depth zi and predicted depth ˆzi on the valid set Ω, with

N = |Ω|, we report

![Equation 24](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-24.png)

![Equation 25](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-25.png)

1

Tables report δ1 in percent. AbsRel is a fraction in

the ablations and a percentage in Table 25. We ob-

tain inverse-gray predictions pi by converting generated

RGB to 8-bit grayscale (Pillow mode L) and dividing

by 255. We fit a scale and shift by least squares, 1/zi, on each image’s valid pixels. We

clamp the fitted disparity below at 10−6, invert it and

clip the resulting depth before scoring on the same pix-

els. The metric-RGB ablation instead decodes RGB to

depth and fits scale and shift in log-depth with RANSAC,

following Marigold V2 \[70\]. It clips aligned depth to Both protocols measure relative

depth after ground-truth-assisted alignment, not recovery of

absolute distance.

**Surface normals.** We bilinearly resize generated RGB to

the ground-truth grid, decode it using Eq. 2, and normal-

ize prediction and target vectors. For each valid pixel, the

angular error in degrees is

![Equation 26](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-26.png)

![Equation 27](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-27.png)

![Equation 28](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-28.png)

Final-model tables report mean angular error and the per-

centage below 11.25◦. Ablation tables report mean and me-

dian error. Predictions with a non-finite decoded norm or a

norm below 0.01 receive a 90◦error and remain included in

all reported metrics.

**Aggregation and ranking.** We average per-image met-

rics within each dataset. Thus, the reported nor-

mal median is the mean of the per-image medians,

not a median over pooled pixels. Geometry aver-

ages weight datasets equally and use the same dataset

intersection for all variants in a comparison. Bold

and underline mark the best and second-best values,

ranked before rounding unless a caption specifies other-

wise.

**C.4. Evaluation sets**

Final models are evaluated on the complete evaluation sets

listed in Table 16. Because the design-choice analyses

only compare variants with each other, they use cheaper

subsets of COCO-Stuff, COCO-Things and SA-Co/Gold.

COCO-Stuff and COCO-Things use the first 500 valida-

tion images in order of image ID, scored on their 15 and

12 super-categories. For SA-Co/Gold, we sample 2,000

instance-exhaustive queries from each of its seven subsets

(seed 0), giving 14K queries, and reuse the same presence-

gate decisions in all comparisons. Geometry studies use

the splits of Appendix E.3. Studies that deviate from these

defaults state their evaluation sets in their setup or cap-

tion.

**Development examples.** The validity-mask examples in

Figure 13 come from an earlier development suite with dif-

ferent depth bounds and splits. That suite used ETH3D

two-view training scenes, already-cropped KITTI depth-

selection frames, nuScenes CAM\_FRONT validation images

with projected-LiDAR validity, and Virtual KITTI 2 clone

views from camera 0. Its settings do not apply to the final

evaluations in Table 17. Figure 22 instead uses the final

zero-shot 9B model and benchmark targets.

**C.5. Frozen-feature evaluation**

We evaluate unsupervised object discovery with Token-

Cut \[100\] on COCO20k \[92\], following the standard Cor-

rect Localization (CorLoc) protocol, and geometric and se-

mantic correspondence on ScanNet and SPair-71k \[63\] with

Probe3D \[19\]. Figure 15 shows that the fine-tuned features

localize objects that the pretrained features miss or only

partly cover, and their similarity maps are less noisy and

better follow the object outline.

## D. Additional Results

This section shows extended evaluations with the final OVB

models.

**D.1. Legend pruning on COCO-Object**

Because accuracy drops as more classes are requested

(Sec. E.2.2), legend pruning first asks an MLLM which

of the 80 categories appear in the image and prompts

OVB only with those. Pruning raises the mean single-

pass mIoU of the zero-shot 9B model from 38.7 to 62.2

with Qwen3-VL-8B-Instruct and to 63.5 with Gemma4

31B, and that of the non-zero-shot model from 45.0 to

65.2 and 66.1 (Tabs. 2 and 18). Both zero-shot and non-

zero-shot OVB 9B models score above the listed special-

ists.

Table 18. **COCO-Object with legend pruning.**⋄20-pass major-

ity vote; mean single-pass mIoU in parentheses.

**mIoU** ↑

**Method**

*Task-specialist models*

CorrCLIP \[125\] 49.4

OV-Stitcher \[65\] 46.5

FSeg-LLaVA \[124\] 42.0

*Ours with legend pruning (Qwen3-VL-8B-Instruct)* 63.6⋄(62.2)

OVB 9B (zero-shot) 66.4⋄(65.2)

OVB 9B (non-zero-shot)

*Ours with legend pruning (Gemma4 31B)* 64.5⋄(63.5)

OVB 9B (zero-shot) **67.1**⋄(66.1)

OVB 9B (non-zero-shot)

**D.2. Query rewriting on ReasonSeg**

Table 19 gives the ReasonSeg results discussed in Sec. 3.2.

**D.3. Efficient legend ensembling**

Legend ensembling with the standard sampler costs R full

generations per image. This section reduces that cost at

inference time, without retraining and without an external

model. We proceed in four steps. Each step targets one

source of cost and is first evaluated on its own. We then

combine them, compare the final setting with the alterna-

tives and test whether it transfers to instance segmentation.

All runs use the zero-shot OVB 9B. Cost is the genera-

tion time on GH200 GPUs, excluding model loading, rel-

ative to one standard pass with 28 steps and guidance scale

3.5. Such a pass takes 24.2 s per image on Cityscapes and

18.2 s on COCO-Object, where it comprises three genera-

tions with 26 to 27 classes each.

**Step 1: fewer denoising steps.** A segmentation map con-

sists of large regions of uniform color and may need far

fewer steps than a natural image. Table 20 varies the num-

ber of steps with and without guidance. Without guidance,

a single 2-step pass is within 6 mIoU of the standard pass

on Cityscapes and on par with it on COCO-Object, and its

ensemble reaches the standard ensemble at less than a tenth

of the cost per pass. With guidance, single few-step passes

are poor, presumably because the overshoot caused by guid-

ance can no longer be corrected in later steps. Their errors

appear to be less correlated across legends, however, so the

guided 4-step ensemble gives the highest scores at 60 passes

(74.7 on Cityscapes and 54.5 on COCO-Object). One step

is not sufficient with or without guidance. We continue with

Table 19. **Fine-tuning vs. query rewriting on ReasonSeg val**

**(gIoU).** Raw: original query; Qwen, Gemma4, and Gemini: ex-

plicit expressions from Qwen3-VL-32B-Thinking, Gemma4 31B,

and Gemini 3.1 Pro, respectively.

## Model ZS Raw

**Qwen** **Gemma4** **Gemini** ✓

F2K4B Base (pretrained) 18.5 24.2 24.1 23.6 ✓

OVB 4B 41.2 68.0 67.9 69.3 ✗ **51.2** **71.9** **74.6** **74.6**

OVB 4B

4 steps, which keep the ensemble at least as accurate as the

standard one at about a fifth of the cost per pass.

**Step 2: guidance in the first steps only.** Classifier-free

guidance doubles the number of transformer evaluations per

step. Table 21a applies it in a subset of the steps. Guidance

matters at the start of the trajectory. At 28 steps, guiding

the first 7 steps matches full guidance with 35 instead of 56

evaluations, whereas guiding only the last 14 steps loses 1.6

mIoU. At 4 steps, guiding only the first step improves over

both full guidance and no guidance and needs 5 evaluations

per pass instead of 8.

**Step 3: input-token cache.** About half of the tokens in

every forward pass belong to the clean input image, which

does not change during denoising. We record the attention

keys and values of these tokens in a regular forward pass

and reuse them afterwards, so that later forward passes pro-

cess only the text and noisy tokens. The recorded tokens

attend to all tokens as in the uncached model. Reusing them

every fourth step or once per pass leaves the vote within 0.6

mIoU of the exact result at 0.58 to 0.70 of the transformer

time (Tab. 21b). At 2 steps the saving is smaller, since text

encoding and decoding then take a larger share of the time.

**Step 4: class shortlist from the model itself.** On COCO-

Object, the 80 classes are split over three legends per

pass, which triples the cost, and accuracy decreases as

more classes are requested (Sec. E.2.2). Legend pruning

(Sec. D.1) selects the classes with an MLLM. Here, the

shortlist comes from the model itself. We run three unfil-

tered 2-step passes, which together cost 0.21×, and keep

every class that is painted in at least one of them, at most

27 classes ordered by painted area. All later passes then

use a single legend. With 2 steps and 10 passes, the short-

list raises the vote from 51.6 to 53.2 mIoU and lowers the

cost from 0.70× to 0.46×, including the shortlist passes

(Tab. 22). The 19 Cityscapes classes fit into one legend,

so this step applies to COCO-Object only.

**Final setting.** The final setting combines 4 steps, guid-

ance in the first step only, the input-token cache recorded

once per image and, on COCO-Object, the shortlist. Ta-

ble 22 compares it with the alternatives. Two steps without

guidance are cheaper per pass, but their single passes are

weaker (41.6 against 45.9 mIoU on COCO-Object with the

shortlist), so the vote needs more passes for the same ac-

Table 20. **Fewer denoising steps under legend ensembling** (zero-shot OVB 9B). mIoU of the majority vote over the first R passes. Cost

![Table 21](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-03.png)

**Guidance interval and input-token cache** on 25

Table 21.

Cityscapes images (vote over R passes). Forwards are transformer

evaluations per pass. Time is the transformer time relative to the

uncached run.

**(a) Guidance interval** (R=5)

mIoU ↑ Steps Guided steps Forwards 28 all 66.6 **66.9** 28 first 14 28 first 7 66.7 28 last 14 65.0 42 28 none 64.3 4 all 63.7 8 **66.3** 4 first 4 last 2 56.4 6 4 none 65.5 4

**(b) Input-token cache**

mIoU ↑ Steps Cache recorded Time

28 (R=5) **66.6** never (exact) 1.00 28 every 2nd step 66.3 0.79 **66.6** 28 every 4th step 0.70

28 once per pass 66.0 0.58

2 (R=10) **65.5** never (exact) 1.00 2 once per image 65.1 0.63

curacy. On Cityscapes, 2-step passes need 60 passes and

5.2× the cost to reach 74.1 mIoU, whereas the final setting

reaches 74.2 with 20 passes at 2.1×. On COCO-Object the

two are close, with 53.7 mIoU for 20 two-step passes at

0.70× and 53.6 for 10 passes of the final setting at 0.57×.

Guiding all 4 steps gives similar or lower scores at 1.7 to

1.8 times the cost. Keeping 28 steps and adding only the

guidance interval and the cache halves the cost per pass, but

5 such passes on COCO-Object still cost 2.7 times as much

as 5 passes of the final setting and score lower (52.1 against

52.8). The number of steps is therefore the main source of

the savings. At 2 steps the cache is not worthwhile, as it

saves 12 to 14% of the cost and loses 0.3 to 0.7 mIoU. At 4

steps, the uncached vote is 0.6 mIoU higher on Cityscapes

with 20 passes and 0.1 higher on COCO-Object with 10

passes, at about 30 and 12% more cost. At equal cost, the

cached vote is as accurate up to about 2×, but on Cityscapes

it saturates lower (74.4 against 75.0 mIoU at 30 passes).

**Number of passes.** Guidance in the first step raises the

quality of single passes and lowers their diversity, so most

of the gain of the vote is reached within 5 to 10 passes. On

Cityscapes, 10 passes cost as much as one standard pass

and reach 72.7 mIoU, 7.3 above that pass. Twenty passes

reach 74.2 at 2.1×, above the standard 20-pass ensemble

(73.9 at 20×). On COCO-Object, 5 passes reach 52.8 mIoU

at 0.39×, close to the standard 90-pass ensemble (53.0 at

90×). Twenty passes reach 54.0 at 0.92×, above the best

standard ensemble.

**Other variants.** Two further variants need no additional

generation. A soft vote that accumulates per-class scores

from the color distances instead of hard labels adds up to

1.5 mIoU at 10 passes on COCO-Object and nothing on

Cityscapes. Stopping the passes for an image once its vote

no longer changes saves about 44% of the passes of the stan-

dard COCO-Object ensemble at equal mIoU. Selecting a

few passes with a cheap run and completing only those at

28 steps did not improve over the cheap vote itself.

**Instance segmentation.** The few-step sampler does not

transfer to SA-Co/Gold (Tab. 23). With the same random

palettes, a 28-step guided pass scores 34.1 cgF1 and its en-

semble 35.8. A 4-step pass with guidance in the first step

scores 30.1, and ensembling raises it only to 31.7. Neither

28 steps without guidance nor 4 steps with guidance in all

steps closes the gap (31.3 and 32.0 with ensembling), and

fewer than 4 steps lose further accuracy. Instance masks

therefore appear to need both many steps and guidance.

One possible reason is that the instance vote matches whole

masks across passes, so a pass that splits or merges objects

contributes no usable vote, whereas the per-pixel class vote

can still use the correct parts of an imperfect pass. The

input-token cache costs at most 0.2 cgF1 in this setting. The

mask matching also runs on the CPU, and its cost grows

with the number of masks per pass, so generation accounts

Table 22. **Final setting and alternatives** (zero-shot OVB 9B). Cost is the total generation time relative to one standard pass. Shortlisted

costs include the three 2-step passes that build the shortlist (0.21×). C: input-token cache recorded once per image. C4: recorded once per

pass and every fourth step. The final setting is the row with 4 steps, first-step guidance and C.

![Table 23](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-04.png)

Table 23. **Few-step ensembling on SA-Co/Gold** (14K-query sub-

set, zero-shot OVB 9B, cgF1). Single is the mean over single

passes with random palettes. The standard pass with the fixed

palette scores 36.2. C: input-token cache recorded once per query.

The two runs with first-step guidance have 12 passes.

![Equation 29](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-29.png)

Steps and guidance Single **34.1** **35.8**

28, all steps 35.6 35.7

28, none 29.7 31.3 31.4 31.3

4, all steps 27.3 32.0 31.8 31.6

4, none 29.2 31.2 31.4 31.4

4, first step 30.1 31.7 31.6 –

4, first step, C 30.2 31.7 31.5 –

2, all steps 20.7 27.8 29.3 29.6

2, none 24.6 27.9 28.8 28.5

1, none 19.0 23.2 24.9 24.7

for less than half of the evaluation time of the 4-step runs.

**D.4. Denoising steps and guidance across tasks**

**RQ-I1**. *How many denoising steps and how much guid-*

*ance does each task need at inference?*

All results in the main paper use the standard sampler

with 28 steps and guidance scale 3.5. Table 24 evaluates

single passes of the zero-shot OVB 9B with 1 to 28 steps,

with and without guidance, on all tasks. The tasks fall into

three groups.

**Geometry.** Depth and surface normals need only a few

unguided steps. A single unguided step raises the NYU δ1

from 97.4 to 98.2 and lowers the ScanNet normal error from

19.07 to 15.88 degrees, with 1 instead of 56 transformer

evaluations. The iBims-1 error also falls, from 16.72 to

15.97,and DIODE is unchanged at 95.5. Guidance increases

mIoU ↑ Cost ↓ R 20 / 30× 20 / 30 73.9 / 74.1 5.2× 74.1 2.2 / 4.4× 30 / 60 73.1 / 73.6 5.6× 74.4 1.4 / 2.7 / 4.1× 72.8 / 74.8 / **75.0**

10 / 20 / 30 1.0 / 2.1 / 3.1×

10 / 20 / 30 72.7 / 74.2 / 74.4 20 / 60× 20 / 60 50.6 / 52.7 0.70× 51.6 0.46 / 0.70× 10 / 20 53.2 / 53.7 0.43 / 0.64× 10 / 20 52.6 / 53.4 0.82 / 1.42× 10 / 20 52.8 / 53.7 0.43 / 0.64 / 1.07× 52.8 / 53.7 / **54.1** 5 / 10 / 20 0.39 / 0.57 / 0.92× 5 / 10 / 20 52.8 / 53.6 / 54.0 1.93× 52.2 1.04 / 1.88× 5 / 10 52.1 / 52.6

the normal error at every number of steps and strongly low-

ers depth accuracy at 1 and 2 steps. A depth or normal map

follows the input image closely, so a single step presum-

ably suffices, while guidance pushes the prediction away

from the conditional estimate. On these four benchmarks, a

cheaper sampler would therefore match or slightly improve

the geometry results of the main paper.

**Referring segmentation.** Guidance is needed, but few

steps suffice. With 4 to 8 guided steps, RefCOCOg and Rea-

sonSeg match or exceed the standard sampler (57.7 against

57.4 cIoU and 67.5 against 67.1 gIoU at 8 steps). Unguided

passes lose 1 to 9 points.

**Semantic and instance segmentation.** A single seman-

tic pass with 2 unguided steps matches the standard pass on

COCO-Object (38.2 against 38.1 mIoU) and is 5.9 below it

on Cityscapes. Legend ensembling closes this gap at a frac-

tion of the cost (Sec. D.3). With guidance, 8 steps match or

exceed the standard pass on both benchmarks (65.3 against

65.4 and 39.3 against 38.1 mIoU). Instance segmentation

on SA-Co/Gold needs guidance and more steps. Unguided

passes stay at or below 30.5 cgF1 for any number of steps,

and guided passes reach the standard sampler at 16 to 20

steps (34.3 and 34.4 against 34.4). No single setting is best for all tasks. The standard sam-

pler is a safe default for segmentation, but it is neither the

cheapest nor the most accurate choice for geometry.

**D.5. Confidence estimates from vote agreement**

We define the vote agreement of a pixel as the fraction

of passes that vote for the majority class, counted over

the passes that assign the pixel a class. It requires no

additional computation and serves as a per-pixel confi-

dence estimate. We evaluate it for the zero-shot OVB

Table 24. **Denoising steps and guidance across tasks** for zero-shot OVB 9B, one pass with seed 0. Guided passes use guidance scale

![Table 25](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-05.png)

![Fig. 7](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-07.png)

Fig. 7.

**D.6. Full final-model geometry results**

Tables 25 and 26 extend Tab. 8 with more benchmarks and

published specialists. We evaluate the same four averaged

models as in Tab. 1 (Sec. C.1). We evaluate geometry with the training prompts (pixel-

explicit inverse depth and concise normals; Sec. F.2) and

generation seed 0. Depth generation uses the preprocessed

input dimensions instead of the 512-pixel training buck-

ets: 1008 × 672 for ETH3D and the input crop size for

KITTI. Normal predictions are resized to the reference grid

before decoding. Masks, alignment and scoring follow

Sec. C.3.

**Paired geometry examples.** Figure 11 compares the se-

lected 9B models using the same prompts and inference

settings as above. The NYUv2 depth and ScanNet normal

examples were selected by visual inspection; the latter in-

cludes an artifact case. The KITTI depth and NYUv2 nor-

Table 25. Full depth comparison. Each cell gives AbsRel ↓/ δ1 ↑,

both in percent. Bold and underline mark the best and second-best

reported OVB values; displayed ties share a rank. Published refer-

ences are unranked. OVB inverse-gray predictions use disparity-

affine alignment; published log-depth and metric-depth references

retain their own protocols.

Method NYU KITTI ETH3D ScanNet DIODE

Marigold V2 \[70\]† 3.6 / 98.0 5.4 / 97.4 2.8 / 99.2 3.7 / 97.9 5.2 / 97.1

Marigold V1 \[37\]† 5.5 / 96.4 9.9 / 91.6 6.5 / 96.0 6.4 / 95.1 10.0 / 90.7

Lotus-2 \[32\]† 3.7 / 97.6 6.7 / 94.1 4.1 / 98.6 4.0 / 97.2 6.5 / 95.5

FE2E \[96\]† 3.8 / 97.6 6.5 / 96.0 3.8 / 98.7 4.3 / 97.1 5.6 / 96.4

PPD (1024) \[110\]† 4.1 / 97.7 7.0 / 95.5 4.3 / 98.0 4.6 / 97.2 6.8 / 95.9

PPD (512) \[110\]† 4.3 / 97.4 8.0 / 93.1 4.5 / 97.7 4.5 / 97.3 7.0 / 95.5

DAV2 (54K) \[113\]† 5.4 / 97.2 8.6 / 92.8 12.3 / 88.4 – 8.8 / 93.7

DepthFM \[28\]† 5.5 / 96.3 8.9 / 91.3 5.8 / 96.2 6.3 / 95.4 –

GeoWizard \[22\]† 5.2 / 96.6 9.7 / 92.1 6.4 / 96.1 6.1 / 95.3 12.0 / 89.8

Vision Banana \[23\]‡ 8.1 / 94.8 10.7 / 91.5 10.3 / 93.5 – – **6.56** / **95.3** **4.38** / 98.2 **6.96** / **95.4**

OVB 9B ZS 5.82 / 97.4 8.87 / 93.4 **3.23** / **99.0** **4.49** / **97.8**

OVB 9B NZS 14.80 / 83.2 4.63 / 98.3 8.89 / 94.1

OVB 4B ZS 5.12 / 97.5 7.70 / 92.5 4.62 / 98.2 6.39 / 95.8 8.38 / 94.1 4.39 / **98.4**

OVB 4B NZS 3.56 / 98.7 13.72 / 85.9 4.72 / 97.5 7.75 / 93.6

†Published scores from \[70\]. ‡Vision Banana \[23\] scores report metric depth whereas

OVB predicts aligned depth per image. VB’s KITTI split is not matched to Eigen,

and its indoor-only DIODE score is omitted here. ZS/NZS: zero-shot/non-zero-shot,

PPD: Pixel-Perfect Depth, and DAV2: Depth Anything V2.

mal examples have the median zero-shot error within fixed

sets of 20 candidate images, not within the full benchmarks.

**D.7. Extended image editing results**

Tab. 27 gives the per-edit-type breakdown of the ImgEdit-

Bench summary reported in Tab. 9.

![Figure 10](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-08.png)

Figure 10. **Vote agreement as a confidence estimate.** OVB 9B with R=30 passes on the two Cityscapes images of Fig. 7. *Errors*: pixels

where the majority vote differs from the ground truth or is unassigned. *Confidence estimate*: vote agreement (Sec. D.5). Black: no ground

truth. Errors and low agreement appear in the same places, mainly along object outlines and on small objects.

Table 26. Full surface-normal comparison. Each cell gives mean

angular error ↓(degrees) / percentage below 11.25◦↑. Bold and

underline mark the best and second-best reported OVB values; dis-

played ties share a rank. Published references are unranked. The

non-zero-shot OVB models improve NYUv2 mean error but re-

main slightly worse on ScanNet.

Method NYU ScanNet iBims-1 Sintel

Marigold V2 \[70\]† 16.6 / 61.2 14.1 / 67.4 15.9 / 70.9 28.7 / 27.6

DSINE \[2\]† 16.4 / 59.6 16.2 / 61.0 17.1 / 67.4 34.9 / 21.5

Lotus-2 \[32\]† 16.9 / 59.0 14.2 / 66.8 15.4 / 70.4 30.3 / 27.6

FE2E \[96\]† 16.2 / 59.6 13.8 / 67.2 15.1 / 70.6 31.2 / 22.3

GeoWizard \[22\]† 18.9 / 50.7 17.4 / 53.8 19.3 / 63.0 40.3 / 12.3

Vision Banana \[23\] 17.78 / – 15.05 / – – –

OVB 9B ZS 19.85 / 44.3 19.07 / 45.5 16.66 / 67.0 29.88 / 28.5 **28.63** / **30.6**

OVB 9B NZS 13.51 / 67.0 19.86 / 40.7 17.18 / 65.4 **18.81** / **48.7** **16.37** / **67.4**

OVB 4B ZS 19.87 / 45.1 34.18 / 22.0 **13.21** / **67.8**

OVB 4B NZS 20.26 / 39.5 17.45 / 62.6 29.42 / 25.8

†Published values from \[70\]. OVB uses a fixed camera-facing convention without

test-image calibration.

## Additional benchmarks

Model DIODE indoor (325) VKITTI2 (1000)

Vision Banana \[23\] 13.82 / – 29.06 / –

9B zero-shot 20.53 / 18.5 34.54 / 48.7 **11.43** / **76.4** **30.48** / **53.4**

9B non-zero-shot

4B zero-shot 20.79 / 25.6 35.93 / 46.3

4B non-zero-shot 12.37 / 72.1 32.15 / 51.7

## E. Extended Analysis of Design Choices

This appendix extends the design-choice analysis in Sec. 4.

Its studies use ablation checkpoints rather than the selected

models of Appendix D, so scores are compared only within

each study.

**E.1. Analysis setup**

The analyses of Sec. 4 and of this appendix use two reduced

setups, one for segmentation and one for geometry.

**Training.** Each analysis varies one factor. Unless noted,

each variant fine-tunes F2K9B Base with the full-scale 9B

setup (Sec. 2.3) for 37.5K steps, at a global batch size of 64

(segmentation) or 8 (geometry). A segmentation run takes

about 370 GPU-hours on GH200 GPUs (23 h on 16 GPUs),

and a geometry run about 80 GPU-hours on H200 GPUs

(20 h on 4 GPUs).

**Data.** Training examples follow the segmentation and ge-

ometry mixtures in Table 15. Each epoch draws about 250K

(segmentation) or 160K (geometry) samples, so the 2.4M

and 300K samples seen during training amount to 9.6 and

1.9 epochs. Segmentation sampling is without replacement;

geometry sampling follows source quotas and uses replace-

ment when a source is too small (Appendix C.2).

**Evaluation.** Segmentation variants are evaluated on the

segmentation benchmarks in Table 16. For the geometry

ablations, we additionally report five evaluations of other

tasks to check whether a gain in depth or normals comes at

the cost of the model’s other capabilities: Cityscapes mIoU

(CS), COCO-Stuff mIoU (CO), RefCOCOg cIoU (RS), SA-

Co/Gold-14K cgF1 (IS), and the ImgEdit UGE score (IE).

Cityscapes and RefCOCOg use the full validation splits,

and COCO-Stuff and SA-Co/Gold use fixed subsets (Ap-

pendix C.4). Appendix C.3 gives full evaluation protocol.

**E.2. Segmentation**

These studies examine how class–color mappings, the re-

quested categories and instance-color conventions affect

segmentation.

**E.2.1. Class–color mapping and palette**

**RQ-S1**. *Which class–color mappings let the model gen-* *eralize and follow the prompt?*

**Setup.** To test whether a model memorizes a fixed class–

color mapping (*e.g.*, ‘car’→blue) or learns to follow the col-

ors given in the prompt, we vary the mapping at training and

evaluation time, using the 19 Cityscapes classes shared by

all datasets in this experiment. *Fixed colors* (#1) always lists

all 19 classes with fixed color–class correspondences, *ran-*

*dom colors* (#2) lists all 19 classes with new colors for every

Input

Ground truth

9B zero-shot

9B non-zero-shot

![Figure 11](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-09.png)

Figure 11. **Paired zero-shot and non-zero-shot predictions.** The 9B non-zero-shot model improves both NYUv2 examples, with less

texture in the normal map. KITTI depth does not improve, and the ScanNet wall remains textured. Depth uses disparity-affine alignment

and a shared color scale within each row (red near, blue far). White depth and gray normal regions mark invalid ground truth; predictions

are shown without a validity overlay. Scores below predictions are per-image errors.

Table 27. **ImgEdit-Bench results, per edit type.** Mean over three generation seeds, extending Tab. 9 with the Basic-suite breakdown.

*Zero-shot mix* and *non-zero-shot mix* refer to the perception training mixture (Sec. C.2), neither includes ImgEdit-Bench data, and all rows

are zero-shot on this benchmark.

**adjust style backgr. extract remove replace add compose action Basic avg.** ↑**UGE avg.** ↑

**Model**

*FLUX.2 Klein 4B backbone* **2.97** **4.13** **3.98**

FLUX.2 Klein 4B Base 3.43 4.00 2.97 3.29 4.64 3.38 3.66 3.69 **3.82** **4.05** **3.51** OVB 4B (zero-shot mix) 2.93 4.05 3.81 3.19 4.60 3.91 3.78 3.75 **4.16** **3.37** **4.67** **3.82** **3.79** OVB 4B (non-zero-shot mix) 3.81 2.70 4.06 4.01 3.49 3.90

*FLUX.2 Klein 9B backbone* **4.06** **4.22** **4.03** **3.45** **4.75** **4.00** **3.89** **4.03**

FLUX.2 Klein 9B Base 3.02 3.71 3.49 **3.14** **4.19** **4.75** OVB 9B (zero-shot mix) 3.84 3.99 3.89 3.31 3.52 3.94 3.86 3.95 **3.14** **4.03** **3.58** **4.00** **3.89** OVB 9B (non-zero-shot mix) 3.80 4.12 4.11 3.35 4.74 3.68

sample, and *random subset* (#3) lists only a random subset

of present classes, leaving unlisted regions black (Fig. 9).

Random colors are drawn from the 100 most-separated col-

ors of our palette with a minimum pairwise color difference

of ∆E = 25 (Euclidean distance in CIELAB, CIE76), re-

laxed when too few colors satisfy it, or from the 37-color

named palette when a prompt uses color names (research

question S2). Each variant fine-tunes F2K9B Base for 6K

steps at batch size 64 on a 40K-sample pool of 25% se-

mantic segmentation (BDD100K and ACDC), 25% identity

reconstruction and 50% image editing. As shown in Tab. 28, training with *fixed col-*

**Analysis.**

*ors* performs well under the same evaluation protocol (53.9

mIoU), but collapses when the colors are varied at infer-

ence (7.1), indicating rigid memorization of the mapping.

Training with random colors (#2) avoids this collapse and

reaches 51.0 mIoU with unseen color assignments. In the

*set* protocol, the prompt lists only a subset of the classes

and unrequested regions are not scored (Appendix C.3), so

it tests whether the model follows the legend. *Random sub-*

*set* performs best here (66.5 mIoU) but loses 15.0 mIoU

under the random-draw (*rd*) protocol, where all Cityscapes

classes are requested.

Table 28 (S1). **Effects of class–color mapping** during training

(rows) and evaluation (columns). All values are mIoU and gray

indicates the default setup used across experiments.

**COCO-** **COCO-**

**Considered classes & class–color mapping** **Cityscapes** **Stuff** **Things** **fixed** **rd** **set** **rd** **rd**

(#1) all classes & canonical colors (**fixed**) **53.9** 7.1 21.2 4.4 3.5

(#2) all classes & random colors (**rd**) 31.5 **51.0** 53.6 **19.8** **13.0**

(#3) random subset & random colors (**set**) 24.1 36.0 **66.5** 14.7 10.5

**RQ-S2**. *What color palette best supports unambiguous* *color generation for semantic segmentation?*

**Setup.** We construct a 200-color palette from Matplotlib’s

XKCD colors using farthest-point sampling in CIELAB

space and order colors from most to least separated. We

compare the full palette with its first 100, 64 and 32 col-

ors and a *per-image* variant that uses the N most-separated

colors, where N is the number of classes present in the im-

age, or the number of listed classes if the prompt adds ab-

sent ones. For each training and evaluation sample, colors

are drawn from the corresponding palette and randomly as-

signed to the requested classes. Smaller palettes offer fewer

colors but larger distances between them.

**Analysis.** Restricting the palette to more widely sepa-

rated colors generally improves segmentation over using all

200 colors, particularly on COCO-Stuff and COCO-Things

(Tab. 29). Shrinking the palette further does not always

help: *Top 32* improves Cityscapes but lowers both COCO

benchmarks. *Top 64* achieves the highest mean over the six

settings (54.5 mIoU) and becomes the default.

Table 29 (S2). **Role of semantic segmentation palette.** Rows

change the palette from which colors are sampled and assigned to

classes for every image. Palette and sampling rule are shared for

training and evaluation (mIoU under set and random-draw (rd)).

![Figure 12](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-10.png)

Figure 12. mIoU versus the number of requested classes K.

**E.2.2. Number of requested classes**

**RQ-S3**. *How does segmentation accuracy change with*

*the number of requested foreground classes?*

For each requested class count K, we evaluate the Top-

64 palette model of research question S2 (Tab. 29) and re-

quest min(K, pi) classes per image, drawn uniformly at

random from the pi foreground classes present in image i.

The class draw is seeded per image, so the legends are fixed

for a given K. The generation seed is fixed as well. Unlike the *set* evaluation protocol, which requests ran-

dom strict-subset, large K can request all present classes.

As in the protocol, only pixels of requested classes are

scored, so predictions in unrequested regions are not penal-

ized. Cityscapes uses 500 images, COCO-Stuff and COCO-

Things use 493 and 496 after excluding images with no

foreground classes. The largest present foreground class

counts are 16, 9 and 6, respectively. Larger requests repeat

the full-set condition (requesting all classes present in each

image), so the curves plateau beyond these counts. Fig. 12

plots mIoU against K for the three benchmarks. Cityscapes falls from 82.9 mIoU at K=1 to 71.0 at Both COCO datasets also score lower at their

largest requests than at K=1. Requesting fewer classes

therefore helps, which motivates the legend pruning of

Sec. D.1.

![Equation 30](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-30.png)

**E.2.3. Instance colors and prompts**

**RQ-S4.** *How should instance colors, ordering and*

*prompts be chosen?*

All variants use the same 32 separated named colors and

matched training and evaluation conventions. We vary fixed

versus random assignments, spatial ordering, and whether

the prompt lists assignments, states only an ordering rule,

or leaves both unstated.

**Instance-segmentation on SA-Co/Gold.** *Ran-*

Table 30 (S4).

*dom*/*Fixed* denotes per-sample permutation/fixed instance→color

mapping. Scans use the indicated primary direction, with the other

direction for tie-breaking. *Stated* enumerates all assignments in

the prompt; *Unstated* specifies neither assignments nor scan or-

der; and *Implicit* states the scan and the i-th instance →i-th color

rule without listing the colors.

## Map Scan List

**cgF1** **MCC** **pmF1**

Top→Bottom

Random Stated 30.82 0.80 38.18

Random Unordered Unstated 33.94 0.81 41.59 Top→Bottom **0.82** Fixed Stated 32.43 39.27 Left→Right Fixed Stated 34.32 0.81 41.74 Top→Bottom **34.72** **42.54** Fixed Implicit 0.81

As can be seen in Tab. 30, with stated top-to-bottom

assignments, fixed colors beat random ones by 1.61 cgF1

(32.43 vs. 30.82), while random, unordered, unstated as-

signments reach 33.94. Changing the fixed scan to left-to-

right raises cgF1 from 32.43 to 34.32. Fixed top-to-bottom

assignments with only the ordering rule stated score high-

est, 34.72. MCC stays between 0.80 and 0.82. We never-

theless adopt fixed left-to-right assignments, stated in full,

as the default: the gap to the implicit variant is 0.40 cgF1,

that variant also changes the scan direction, and a stated

legend fixes the instance-to-color mapping explicitly rather

than relying on the model to apply the rule. Scan direction

and prompt wording thus matter at least as much as color

randomization.

**E.3. Geometry**

These studies use the reduced geometry training setup of

Sec. E.1. Evaluation follows Sec. C.3. Other-task scores

measure retention in the same checkpoints.

**E.3.1. Prompt and representation**

**RQ-S5.** *How do prompts and output representations af-*

*fect geometry accuracy?*

For each task, we train a separate 37.5K-step model for

each prompt: concise, pixel-explicit and scene-preserving.

Each run assigns the full 30% geometry share to that task.

All three depth prompts use inverse-gray targets; a fourth

depth run pairs the scene-preserving prompt with metric-

RGB targets. All normal runs use canonical RGB targets.

Table 31. Prompt–representation configurations after matched

37.5K fine-tunes. Depth and normals each use the five complete

splits defined in Sec. E.3, entries average dataset scores equally.

Depth and normal scores come from separate task-isolated check-

points, each evaluated with its training prompt.

Depth Normal AbsRel↓δ1 (%)↑Mean↓Med.↓

Configuration

Concise inverse / normal 0.060 96.2 23.95 14.75 **0.059** **96.4** **23.64** **14.34**

Pixel-explicit inverse / normal **96.4**

Scene-preserving inverse / normal 0.061 23.98 14.91

Scene-preserving metric RGB depth 0.062 96.0 – –

Each checkpoint is evaluated with its training prompt. Exact

instructions appear in Sec. F.2. Pixel-explicit wording gives the lowest depth AbsRel

and normal errors, although normal means differ by less

than 0.4◦. Pixel-explicit and scene-preserving depth δ1 both

round to 96.4%. Metric RGB improves neither depth metric

under its corresponding alignment. The full-scale models

use the concise normal prompt selected in an earlier 20K-

step study; its mean error here is 0.3◦higher than pixel-

explicit.

**E.3.2. Supervision and task mixture**

**RQ-T1**. *Should invalid geometry pixels be excluded from*

*the training loss?*

Table 32(a) varies one training choice at a time from

a 37.5K-step reference run with validity masks. Training

masks follow Sec. 2.3; evaluation masks remain fixed. Ero-

sion removes valid pixels within eight pixels of an invalid

region before projection to the latent grid. Validity mask-

ing improves both geometry tasks; eight-pixel erosion gives

no additional gain at this budget. Source-removal runs redistribute the omitted source’s

probability equally among the remaining sources within

each geometry task, keeping total geometry sampling prob-

ability at 30%. Source removal often trades depth against

normal accuracy; no exclusion improves both depth metrics

and normal mean error. The allocation study changes only the division of the

30% geometry budget. The 10/20 depth/normal allocation

improves normals relative to 20/10 but worsens depth and

several retention scores. Full-scale training uses 10/20 (Ta-

ble 15), fixed before this reduced-budget comparison fa-

vored 20/10. These results do not establish the best allo-

cation at full scale.

**E.3.3. Training duration**

**RQ-T2.** *How does performance change with training du-*

*ration?*

We compare 10K, 37.5K and 50K checkpoints under the

same data, prompts, masks and optimization settings (Ta-

ble 32(b)). Depth improves through 50K, whereas normal

error is lowest at 37.5K. The 50K checkpoint leads all re-

tention metrics except instance segmentation, which favors

Table 32. Geometry training studies. Geometry scores average the five complete splits per task in Sec. E.3; CS, CO, RS, IS and IE are

the higher-is-better retention metrics in Sec. E.1. (a) Supervision and data mixture at 37.5K, with a masked all-source reference run.

![Table 34](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-06.png)

Table 33 (D3). **Effect of replay and perception-data diversity.**

The 40% replay reference uses the geometry-ablation mixture, not

the full-scale OVB mixture. Depth scores average the full NYUv2

and KITTI Eigen splits with disparity-affine alignment; normal

scores average NYUv2 and DIODE indoor. Each dataset has equal

weight within its task. Other-task evaluations follow Sec. E.1.

Depth Normals Retention

Training data AbsRel↓δ1 ↑(%) Mean↓Med.↓CS↑CO↑RS↑ IS↑IE↑

*(a) Replay fraction* **96.01** 21.91 16.62 **28.77** 11.71 41.58 16.32 2.74

1% 0.0670 **0.0643** 19.52 14.47 23.56 17.54 40.50 17.26 **3.84**

5% 95.79 **18.96** 13.58 28.69 **18.79 43.36** 16.54 3.36

10% 0.0650 95.71 19.30 **13.41** 21.64 12.80 41.14 **18.33** 3.66

40% reference 0.0676 95.31

*(b) Unique perception examples* **95.34** 21.06 15.94 **22.71 17.51** 41.09 **21.42 3.76**

10% 0.0704

30% 0.0709 95.24 21.12 15.97 22.06 12.40 30.43 16.47 3.32 **0.0676** **19.30 13.41** 21.64 12.80 **41.14** 18.33 3.66

100% default 95.31

37.5K.

**E.3.4. Combined choices and seed variation**

Table 32(c) starts from a separately trained 50K-step refer-

ence using the duration-study recipe: 20/10 allocation, all

five sources, uneroded validity masks, pixel-explicit depth

Table 34. Generation retention for the geometry ablations. IG-C is

the GenAI-Bench CLIP–FlanT5 score, higher is better. Panels (a)–

(c) use 37.5K checkpoints; (d) uses the 50K generation/editing-

data runs from Table 35. Compare rows within each panel, using

its study’s reference run.

Setting IG-C

*(a) Adaptation scope*

Last 2 0.8118

Last 4 0.8095

Last 8 0.8078

Last 12 0.8036

All 24 0.7997

Full except embeddings 0.7962

Full transformer 0.7893

*(b) Replay fraction*

1% 0.7954

5% 0.7787

10% 0.7919

40% 0.7962

Setting IG-C

*(c) Unique perception examples*

10% 0.7919

30% 0.7747

100% 0.7962

*(d) Generation/editing allocation*

Generation 0% 0.8074

Generation 7.5% 0.7639

Generation 15% 0.7871

Generation 30% 0.7840

Editing/identity 0% 0.7635

Editing/identity 12.5% 0.7673

Editing/identity 25% 0.7871

Editing/identity 50% 0.7731

and concise normals. We add the listed changes cumula-

tively. Neither switching to 10/20 nor then adding ero-

sion improves geometry. The full combination also removes

Replica depth and Synscapes normals; all three seeds lower

normal error but raise depth error. Only this combination

was repeated, so the normal gain cannot be separated from

Table 35 (D2). **Effect of image generation and editing data.** We

vary generation or the editing/identity group at fixed 50K compute.

Geometry averages five complete splits per task (Sec. E.3); other-

task evaluations follow Sec. E.1. Table 34 adds the generation-

retention scores.

Training Depth Normals Guardrails/Retention

fraction AbsRel↓δ1 ↑(%) Mean↓Med.↓CS↑CO↑RS↑IS↑IE↑

*(a) Image generation* **22.2** **12.9** 25.9 15.1 40.1 17.6 **4.1**

0% 0.064 96.2 30.6 19.5 43.9 **19.0** 3.8

7.5% 0.074 93.5 26.0 17.0 **0.061** 27.4 **21.2 45.8** 17.5 4.0

15% 96.5 24.9 16.5 **96.6** **30.8** 14.6 45.7 15.0 3.7

30% 0.063 26.7 18.2

*(b) Editing and identity reconstruction*

0% 0.062 96.3 31.5 23.9 30.8 21.2 40.3 16.6 2.3 **24.1** **15.1** **33.8** 15.6 45.3 **17.6** 3.9

12.5% 0.064 96.0 **0.061** **96.5** 27.4 **21.2 45.8** 17.5 **4.0**

25% 24.9 16.5

50% 0.063 96.3 25.0 16.0 28.6 17.2 39.7 15.2 3.6

variation between reference runs.

**E.3.5. Generation and editing data**

**RQ-D1**. *How much generation and editing data should*

*accompany the perception data?*

We study this question in two parts, RQ-D2 below and

RQ-D3 in Sec. E.3.6.

*How do image-generation and image-editing* **RQ-D2.** *data affect geometry and retained capabilities?*

**Setup.** We vary the share of image-generation examples

and, separately, editing and identity-reconstruction exam-

ples. Each share is set to zero, half its default, its default, or

twice its default, with the remaining sampling probability

redistributed across the other tasks. The defaults are 15%

and 25%, respectively. All variants train for 50K steps.

**Analysis.** No setting is best for all tasks, and trends are

not monotonic (Tab. 35). Removing generation data gives

the lowest normal error but worsens depth. Doubling it to

30% raises depth AbsRel from 0.061 to 0.063, slightly in-

creases δ1 from 96.5% to 96.6%, and worsens both nor-

mal errors. Removing editing/identity data worsens both

geometry tasks and sharply reduces editing retention. The

variant without generation examples also gives the high-

est GenAI-Bench CLIP–FlanT5 score in this sweep (0.8074

versus 0.7871 at the 15% default; Table 34(d)). Editing and

identity-reconstruction examples remain in its training mix-

ture. Increasing the generation share to 30% provides no

consistent improvement over the 15% default. The 15%

generation / 25% editing/identity control ranks first or sec-

ond on seven of nine metrics in each panel.

**Takeaway (D2).** We retain 15% generation data and 25%

editing and identity-reconstruction data to balance depth,

segmentation, and editing performance.

**Effect of adaptation scope.**

Table 36 (A1). Depth averages

NYUv2 and KITTI Eigen; normals average NYUv2 and DIODE

indoor. “Last k” and “All 24” include output layers. Shading † marks the geometry-ablation

marks the the final-model scope.

reference. Evaluations follow Sec. E.1.

Depth Normals Other tasks

Updated scope AbsRel↓δ1 ↑(%) Mean (◦)↓Med. (◦)↓CS↑CO↑RS↑IS↑IE↑

Last 4 0.120 85.3 35.2 30.6 4.5 3.5 12.5 3.2 3.60 6.4 4.1 25.611.5 **3.96**

Last 12 0.090 91.8 22.8 17.9

All 24 0.069 95.1 20.2 14.7 12.2 5.0 32.0 16.7 3.56

Full except **0.068** **95.3** 21.6 12.8 41.1**18.3** 3.66 19.3 13.4

embeddings†

**18.9** **13.0** **26.0 15.1 44.4**17.53.74

Full transformer 0.068 95.1

**E.3.6. Replay and perception-data diversity**

**RQ-D3.** *How much replay and perception-data diversity*

*are required?*

Table 33 compares two 37.5K-step studies. The first

varies the replay fraction from a 40% reference, keeping

generation, editing and identity at a 3:3:2 ratio and allo-

cating the remaining probability to perception tasks. The

second varies the perception pool size through determinis-

tic nested subsets at fixed task probabilities. Lower replay

improves depth relative to 40%, but editing declines at 1%

and the preferred fraction varies by metric. The full percep-

tion pool gives the lowest depth AbsRel and normal mean

error, while some retention metrics favor smaller pools.

**E.4. Adaptation Scope**

**RQ-A1**. *Which model components should be tuned?*

**Setup.** We progressively increase the fraction of the

F2K9B Base transformer updated during fine-tuning, from

only the last few single-stream blocks to all transformer pa-

rameters. *Full except embeddings* updates all transformer

parameters except the input and context embeddings, while

*full transformer* additionally adapts those embeddings.

**Analysis.** Tuning only the last few blocks falls behind on

every task except editing (Tab. 36). Freezing only the em-

beddings gives the lowest depth error and the best instance

score, whereas full-transformer adaptation gives the lowest

normal error. The final models update the full transformer,

which is best or second best on every task. Sec. E.5 studies low-rank adaptation of the 4B model as

a low-compute alternative: adapters of rank 64–128 match

full fine-tuning on editing, depth and normals, but trail it by

about 12 mIoU on semantic segmentation.

**E.5. Parameter-Efficient Fine-Tuning**

Full fine-tuning of the 4B model needs 16 GH200 GPUs

for about three days (Sec. 2.3). To test whether the

recipe transfers to a parameter-efficient setting, we train

LoRA adapters \[33\] on F2K4B Base with the zero-

shot mixture and evaluate them with the protocol of

Sec. C.3.

**Setup.** All adapters are trained on the full zero-shot pool

(Tab. 16). Each run attaches a LoRA adapter to every lin-

ear layer of the transformer, with scale α/r = 1. The base

weights stay frozen in bf16 and the adapters are trained in

fp32. Optimizer, schedule, resolution buckets and the 1M-

sample epochs follow Tab. 12, with 500 warm-up steps.

Because the base weights are frozen, we use plain data

parallelism instead of FSDP, with 4 samples per GPU on

16 GPUs (global batch 64) and a peak memory of 66 GiB

per GPU. A 37.5K-step run takes about 9 h on 16 GH200

GPUs, and the same recipe should also fit, more slowly,

on a single 4-GPU node with 4-step gradient accumulation.

Each result is a single evaluation run with the fixed seeds

of the evaluation protocol. A rank-256 learning-rate sweep

found 3–5×10−5usable; 10−4and above degrade or di-

verge, while 10−5learns too slowly. All runs below use

**Rank and training length.** Table 37 compares ranks 64

to 1024 at 37.5K steps and continues ranks 64, 128 and

256 to 100K. At 37.5K, ranks 64 and 128 are the best

adapters on all tasks except Cityscapes, and ranks 512

and 1024 are worse on nearly every task. With 102M–

203M trainable parameters, ranks 64 and 128 match or

exceed full fine-tuning at the same step count on im-

age editing, depth and surface normals, trail it by 2–7

points on referring, reasoning and instance segmentation,

and trail most on semantic segmentation. Longer train-

ing improves semantic segmentation for ranks 64 and 128,

and beyond 50K it hurts rank 256 on most tasks. Be-

cause full fine-tuning uses a three times larger batch, we

also compare the 100K-step adapters with the 37.5K-step

full fine-tuning checkpoint, which has seen a similar num-

ber of samples. The best 100K adapters still trail it by

5 mIoU on both Cityscapes and COCO-Object, but they

are close on image editing and better on depth. Overall,

LoRA recovers most of the editing and geometry ability

of OVB with a fraction of the trainable parameters, while

dense semantic segmentation benefits most from updating

all weights.

![Equation 31](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/eq-31.png)

## F. Prompt Definitions

This section records the model-facing prompt families used

across tasks.

**F.1. Prompts for 2D tasks**

**Semantic** **segmentation.** Each prompt begins with

\[TASK: SEMANTIC\_SEGMENTATION\], followed by

one of ten templates sampled with equal probability. The

complete prompt therefore reads

\[TASK: SEMANTIC\_SEGMENTATION\] ⟨*sampled*

*template*⟩

Six dictionary-style templates embed the class–color

mapping as a legend {legend} of the form {"road":

"sky blue", "car": "red", ...}:

## 1. Generate a semantic segmentation visualization of the in-

*put image, using this color mapping:* {legend} *Color*

*each pixel of a listed class with its color and leave every-*

*thing else black. Output only the segmentation visualiza-*

*tion image.*

*ors:* {legend} *All other pixels must be black. Output*

*only the segmentation image.*

*classes with the given colors:* {legend} *Everything not*

*listed must be black. Output just the mask image.*

*its color and leave the rest black:* {legend} *Output only*

*the segmentation visualization image.*

*ing this color mapping:* {legend}*.*

*using this color mapping:* {legend}*.*

## 2. Segment only the following classes, using exactly these col-

## 3. Produce a segmentation mask that highlights only these

## 4. Using the color legend below, paint each named class in

## 5. Generate a semantic segmentation visualization image, us-

## 6. Generate a visualization image of semantic segmentation,

Four sentence-style templates consist of a lead-in fol-

lowed by one clause per requested class:

## 1. This image is a per-pixel class labeling of the input. The

{class} *are represented by* {color}*. . . .* *put. The* {class} *is* {color}*. . . .*

*3. Produce a per-pixel semantic segmentation of the image.* *The* {class} *should be colored* {color}*. . . .* {class} {color}*. . . .*

## 2. Generate a semantic segmentation visualization of the in-

## 4. Color the input image by semantic class. Paint the

Each prompt writes all of its colors in one notation: an ev-

eryday color name (e.g., sky blue), an RGB list (e.g.,

\[220,30,30\]), or a hexadecimal code (e.g., #DC1E1E).

In dictionary legends, names are quoted, whereas RGB and

hexadecimal values are not. The notation is sampled uni-

formly per prompt; names are unavailable when the legend

exceeds the 37-color named palette. Only the first four dic-

tionary templates state that unlisted pixels are black, but the

target renders them black for every template. The released

per-example manifest stores the fully rendered prompt.

**Referring** **segmentation.** Each prompt begins with

\[TASK: REFERRING\_SEGMENTATION\], followed by

one of three templates sampled uniformly. So, the complete

prompt structure is

\[TASK: REFERRING\_SEGMENTATION\] ⟨*sampled*

*template*⟩

Here, {expression} is the referring expression,

{color} a color name sampled from the 37-color named

palette, and {rgb} its RGB value (e.g., \[220,30,30\]):

*1. Given the referring expression “*{expression}*”, pro-* *duce only the mask image:* *paint the target region* {color} *(*{rgb}*), and leave everything else black*

Table 37. **LoRA rank and training length on F2K4B Base.** Shaded rows are the unmerged 37.5K and 100K full fine-tuning checkpoints.

100K LoRA steps correspond to 6.4M samples, and 37.5K full fine-tuning steps to 7.2M. SA-Co/Gold uses the 14K-query subset (Sec. C.4),

and ReasonSeg uses the Gemma4 31B query rewrites of the main paper. GenAI-Bench uses the CLIP–FlanT5 judge, averaged over three

generation seeds. Bold and underline rank the LoRA rows only.

Semantic seg. (mIoU↑) ImgEdit (score↑) Ref. seg. Reas. seg. Inst. seg. T2I Depth Normals GenAI-Bench VQAScore↑NYUv2 δ1 ↑(%) NYUv2 Mean (◦)↓ Trainable Cityscapes COCO-Object RefCOCOg cIoU↑ReasonSeg gIoU↑SA-Co/Gold cgF1↑Basic

Adaptation Steps UGE

Full fine-tuning 37.5K 3.9B 63.0 24.6 53.0 66.4 30.2 3.75 3.59 0.746 95.1 19.76

Full fine-tuning 100K 3.9B 65.8 30.6 55.9 69.2 26.8 3.80 3.51 0.738 97.2 19.34

**3.79** **3.88** **0.755** 42.7 11.2 46.3 63.3 28.5 93.6 19.96

37.5K 50.3 11.4 46.3 63.6 27.5 3.78 3.63 0.715 95.9 18.95

50K 53.5 12.2 42.2 62.2 28.8 3.75 3.74 0.694 96.1 19.56 **20.5** **50.6** **65.7**

75K 56.8 27.9 3.65 3.51 0.694 97.0 19.00 **57.7** **29.4**

100K 19.0 47.0 60.6 3.70 3.56 0.714 97.1 19.83

25K

LoRA r=64

102M

25K

49.7 13.9 44.2 61.4 28.4 3.71 3.19 0.713 96.8 19.16

37.5K 50.8 14.6 48.8 64.4 27.6 3.71 3.61 0.705 96.1 19.66

50K 51.2 11.0 41.1 60.6 19.1 3.74 3.70 0.706 97.1 19.22

75K 52.3 16.3 46.1 59.7 27.4 3.60 3.60 0.638 96.4 19.11

100K 55.7 19.3 45.9 61.6 25.9 3.67 3.21 0.701 96.2 19.48

LoRA r=128

203M

25K

46.5 10.7 41.3 59.5 26.3 3.57 3.13 0.693 96.4 19.59 37.5K 52.1 14.0 44.6 63.8 24.3 3.69 3.21 0.644 94.8 20.69 **18.80** 50K 52.4 11.5 44.6 61.8 27.5 3.56 3.23 0.639 96.4 **97.6** 75K 52.3 13.4 44.3 60.4 27.4 3.42 3.48 0.613 19.51 100K 55.1 12.8 42.4 53.1 23.6 3.50 3.21 0.590 96.6 19.01

LoRA r=512 37.5K 812M 47.6 10.3 37.1 58.1 26.6 3.41 3.21 0.621 95.4 20.18

LoRA r=1024 37.5K 1.63B 48.6 7.0 34.0 47.3 23.9 3.11 2.77 0.485 95.1 19.32

LoRA r=256

406M

*(\[0,0,0\]).*

*2. Segment the region referred to by: “*{expression}*”* *Output only a binary segmentation mask with the referred* *region in* {color} *RGB* {rgb} *and all background pix-* *els black RGB \[0,0,0\].*

*3. Create a binary mask for “*{expression}*” Use* {color} *for the referred object or region and black for* *the background. Output only the mask image.*

All three templates specify a black background; the third

names the foreground color without its RGB value.

**Instance** **segmentation.** Each prompt begins with

\[TASK: INSTANCE\_SEGMENTATION\], followed by

one of four base templates (sampled uniformly) and the

instance mapping ⟨*instance mapping*⟩. The complete

prompt is

\[TASK: INSTANCE\_SEGMENTATION\] ⟨*sampled* *base*

*template*⟩⟨*instance mapping*⟩

. The base templates are:

*1. This image shows segmentation masks for* {category} *from the input image. The background is set to black color* *\[0, 0, 0\]. Each* {category} *instance is represented by a* *solid mask, and a different color is used for each mask.*

*2. This image shows segmentation masks for* {category} *from the input image. The background is set to black color* *\[0, 0, 0\]. Each* {category} *is represented by a different* *color.* *Each “*{category}*” is colored differently.* *image.* *Leave everything else black \[0, 0, 0\].*

*4. This image is a segmentation task derived from the input.* *The “*{category}*” instances are each represented by a* *unique, solid color on a black \[0, 0, 0\] background.*

## 3. Generate an instance segmentation visualization of this

⟨*instance mapping*⟩:

*Instances are numbered by where their mask first appears in*

*a left-to-right scan of the image (ties broken top to bottom).*

*The 1st* {category} *is blue, the 2nd is lime, the 3rd is red,*

*the 4th is sky blue, the 5th is dark green, the 6th is pink, the*

*7th is apricot, the 8th is mint, the 9th is wine, the 10th is ma-*

*genta, the 11th is navy, the 12th is green, the 13th is yellow,*

*the 14th is brown, the 15th is white, the 16th is olive, the 17th*

*is lavender, the 18th is teal, the 19th is orange, the 20th is hot*

*pink, the 21st is plum, the 22nd is gray, the 23rd is purple, the*

*24th is beige, the 25th is steel blue, the 26th is cyan, the 27th*

*is royal blue, the 28th is sea green, the 29th is rust, the 30th is*

*mustard, the 31st is mauve, the 32nd is maroon.*

The order of the 32 colors is the same for every training

example and single-pass evaluation, and legend ensembling

permutes it across passes.

**Image editing, text-to-image generation, and identity.**

Image-editing prompts preserve each Pico-Banana instruc-

tion and prepend the task tag when it is absent:

\[TASK: IMAGE\_EDITING\] ⟨*Pico-Banana instruction*⟩

Text-to-image examples use the normalized PD12M cap-

tion without a task tag or fixed wrapper. Identity reconstruc-

tion uses a fixed instruction:

\[TASK: IDENTITY\] *Reproduce this image exactly without*

*making any changes.*

**Evaluation prompts.** COCO-Object evaluation sam-

ples the semantic-segmentation templates above in RGB

notation, SA-Co/Gold evaluation uses the instance-

segmentation templates above, and depth and normal eval-

uation use the training prompts of Sec. F.2. Cityscapes

and the two referring benchmarks use dedicated prompts.

Cityscapes lists all 19 classes in a fixed order, with a new

random color draw ({rgb}, e.g., \[220,30,30\]) per im-

age:

\[TASK: SEMANTIC\_SEGMENTATION\] *Generate a se-*

*mantic segmentation visualization of the input image, using*

*exactly these 19 Cityscapes classes and this color mapping: {*

*’road’:* {rgb}*, ’sidewalk’:* {rgb}*, ..., ’bicycle’:* {rgb} *}.*

*Each pixel must be colored as exactly one of these semantic*

*classes. Output only the segmentation visualization image.*

RefCOCOg and ReasonSeg use the following prompt,

where {color} is a sampled color name followed by its

RGB value (e.g., red \[220, 30, 30\]) and, for Rea-

sonSeg, {expression} is the original or rewritten query:

\[TASK: REFERRING\_SEGMENTATION\] *Segment the re-*

*gion that best matches this description: “*{expression}*”.*

*Paint the matching region* {color} *and leave everything*

*else black \[0, 0, 0\]. Output only the segmentation mask image.*

**F.2. Exact geometry prompts**

Full-scale models use pixel-explicit inverse depth and con-

cise normals for both training and evaluation.

**Depth: concise inverse.**

*Create a dense relative inverse-depth map of the input as neu-*

*tral grayscale (R=G=B): closer points are brighter and far-*

*ther points are darker. Use one global mapping across the full*

*image, preserve thin structures and sharp occlusion bound-*

*aries, keep smooth surfaces coherent, and return only the reg-*

*istered depth map.*

**Depth: pixel-explicit inverse.**

*Estimate a dense relative inverse-depth map for the input im-*

*age. Produce exactly one output value for every input pixel at*

*the same pixel location, with closer points brighter and far-*

*ther points darker. Encode the result as neutral grayscale*

*(R=G=B) using one consistent mapping over the complete*

*image. Preserve object silhouettes, thin structures, occlusion*

*boundaries, smooth surfaces, and small depth changes. Do*

*not alter the scene or add texture, shading, color, text, labels,*

*legends, borders, or objects; return only the registered depth*

*map.*

**Depth: scene-preserving inverse.**

*Generate the dense depth representation corresponding to the*

*input image. Return a pixel-aligned neutral grayscale inverse-*

*depth map (R=G=B), with nearer geometry brighter and far-*

*ther geometry darker under one image-wide mapping. Pre-*

*serve the input composition and fine boundaries, and output*

*only the depth map without text, labels, legends, or additional*

*objects.*

**Depth: scene-preserving metric RGB.**

*Generate a dense metric projective camera-depth visualiza-*

*tion corresponding to the input image.* *Encode camera-z*

*depth in meters with the declared bounded RGB depth trans-*

*form, maintaining exact pixel-to-pixel registration and crisp*

*depth boundaries. Return only the RGB depth visualization*

*without text, labels, legends, or additional objects.*

**Normals: concise.**

*Create a dense camera-space unit surface-normal map regis-*

*tered to the input. Use +x image-right, +y image-up, +z to-*

*ward the camera and encode (x,y,z) as R=(1-x)/2, G=(1+y)/2,*

*B=(1+z)/2. Preserve planes, curved surfaces, thin structures,*

*and sharp orientation boundaries; return only the RGB nor-*

*mal map.*

**Normals: pixel-explicit.**

*Estimate a dense camera-space unit surface normal for every*

*input pixel at the same pixel location. Use +x image-right,*

*+y image-up, and +z toward the camera. Encode physical*

*(x,y,z) as R=(1-x)/2, G=(1+y)/2, B=(1+z)/2. Preserve planar*

*and curved geometry, thin structures, and sharp orientation*

*discontinuities. Do not copy image texture, change the scene,*

*or add text, labels, legends, borders, or objects; return only*

*the registered RGB normal map.*

**Normals: scene-preserving.**

*Generate the dense camera-space surface-normal representa-*

*tion corresponding to the input image. Use +x image-right,*

*+y image-up, +z toward the camera and encode the unit*

*vector as R=(1-x)/2, G=(1+y)/2, B=(1+z)/2. Maintain pixel*

*alignment and surface boundaries, and return only the RGB*

*normal map without text, labels, legends, or additional ob-*

*jects.*

## G. Additional Qualitative Results

This appendix collects further qualitative examples for the

selected models and the geometry studies of Appendix E.3.

Input Target No validity mask Valid pixels only Eroded by 8 px

Figure 13. Validity-mask supervision on NYUv2 and iBims-1 depth (top two rows) and Virtual KITTI 2 and KITTI normals

(bottom two rows). Prediction columns differ only in whether training supervises all pixels, valid pixels, or valid pixels after

removing an eight-pixel boundary band. These are qualitative development examples. KITTI normals are derived from depth, not

part of the final normal benchmark suite.

**Add:** Add a group of deer grazing in the **Background:** Change the beach to a mountain **Style:** Transfer the image into a clean graphite

![Figure 14](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-11.png)

Figure 14. **Image editing and text-to-image generation after perception tuning.** Above the line, image editing

on ImgEdit-Bench: each pair shows the input image (left) transformed into the OVB edit (right). ImgEdit-Bench

has no reference edit; it evaluates instruction compliance and visual quality with a VLM judge. Below the line,

GenAI-Bench samples from OVB 9B (zero-shot mix) requiring rendered text, counting and differentiation.

Figure 15. **Frozen features before and after perception tuning**

(F2K4B Base). Left: TokenCut object discovery on COCO20k

(green: ground truth; yellow box and red mask: discovered ob-

ject). Right: cosine sim. of the query patch (star) to all patches.

![Figure 16](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-12.png)

Figure 16. Depth prompt and representation variants on four KITTI Eigen evaluation examples after task-isolated Klein fine-tuning. The

three inverse-gray columns share a target encoding and differ in instruction style. Metric-RGB colors encode depth along a fixed RGB path

and cannot be compared directly with grayscale intensity. Quantitative results use the encoding-specific alignment in Sec. C.3.

## Input

## Prediction

**Expression:** *Woman in dark blue jacket with red and black scarf.*

## Input

## Prediction

**Expression:** *A boy in a blue shirt about to blow out his candles.*

Figure 17. **Additional general referring-segmentation results**

**on RefCOCOg with zero-shot OVB 9B.** Each example shows

only the input image and the raw OVB prediction; the referring

expression appears immediately below the pair.

## Input Original label

## Prediction

**Expression:** *A black ancient Greek vase with figures.*

**Expression:** *A man in a red shirt performing a kick flip.*

**Expression:** *woman body surfing.*

**Expression:** *a man falling off his surfboard*

**Expression:** *a baseball player with number 3 on his uniform.*

**Expression:** *Chair with the white cushion on the left.*

## Segmentation boundary refinement beyond the

Figure 18.

**original RefCOCOg label with OVB 9B.** Above the line, the

zero-shot model and below it, the non-zero-shot model. The pre-

dicted mask follows the visible referred region beyond the coarse

binary annotation.

**Query:** *What musical instrument*

*in the picture is usually played*

*with both hands on a keyboard?*

**Query:** *If you want to play table*

*tennis indoors, what furniture in*

*the picture should be used as the*

*playing surface?*

**Query:** *something that the dog’s*

*food should be put into*

**Original:** *the ball that can only be*

*hit into the hole at last*

**Transformed:** *the black billiard*

*ball*

**Original:** *the food that makes*

*people feel spicy or hot*

**Transformed:** *the green pepper*

**Original:** *If we were to take a*

*flight in the sky, what part of the*

![Figure 19](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/figure-13.png)

## Reasoning segmentation on ReasonSeg with the

Figure 19.

**zero-shot OVB 9B model.** Above the line, the raw query is used;

below it, Gemma4 31B rewrites each query (**Original**) into an ex-

plicit expression (**Transformed**). Predicted masks are overlaid on

the input. Expressions fill the prompt template of Sec. F.1.

\[TASK: INSTANCE\_SEGMENTATION\] This image is a segmentation task derived

from the input. The “people” instances are each represented by a unique, solid color

on a black \[0, 0, 0\] background. ⟨*instance mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] Generate an instance segmentation

visualization of this image. Each “dark blue shirt” is colored differently. Leave

everything else black \[0, 0, 0\]. ⟨*instance mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] This image is a segmentation

task derived from the input. The “photograph” instances are each

represented by a unique, solid color on a black \[0, 0, 0\] background.

⟨*instance mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] This image shows segmentation masks for a canned

good from the input image. The background is set to black color \[0, 0, 0\]. Each a canned good

instance is represented by a solid mask, and a different color is used for each mask. ⟨*instance*

*mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] This image shows

segmentation masks for greenery from the input image. The background

is set to black color \[0, 0, 0\]. Each greenery instance is represented by a

solid mask, and a different color is used for each mask. ⟨*instance*

*mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] Generate an instance segmentation visualization of

this image. Each “Shui jiao” is colored differently. Leave everything else black \[0, 0, 0\]. ⟨*instance*

*mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] This image shows segmentation masks

for the person from the input image. The background is set to black color \[0, 0, 0\].

Each the person instance is represented by a solid mask, and a different color is used

for each mask. ⟨*instance mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] This image shows segmentation masks for

petit four from the input image. The background is set to black color \[0, 0, 0\]. Each

petit four is represented by a different color. ⟨*instance mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] This image shows segmentation masks

for bumper car from the input image. The background is set to black color \[0, 0, 0\].

Each bumper car instance is represented by a solid mask, and a different color is

used for each mask. ⟨*instance mapping*⟩

\[TASK: INSTANCE\_SEGMENTATION\] This image shows segmentation masks

for a red hat from the input image. The background is set to black color \[0, 0, 0\].

Each a red hat is represented by a different color. ⟨*instance mapping*⟩

Figure 20. **Additional instance segmentation results on SA-Co/Gold** with the zero-shot OVB 9B model. Each pair shows the input and

its raw generated prediction from a single generation (no multi-pass consensus). As in Fig. 2, the instruction template is drawn per image

from a fixed pool of four paraphrases, and every prompt ends with the instance–color mapping, abbreviated as ⟨*instance mapping*⟩.

## Input Prediction Input

## Prediction

**Expression:** *The front most cow to the right of other cows.* **Expression:** *A zebra that is on the left and is not completely visible.*

## Input Prediction Input

## Prediction

**Expression:** *Little girl sitting with toy in her hand.* **Expression:** *the woman in the middle sitting on the couch.*

Figure 21. **General referring-segmentation results on RefCOCOg with the non-zero-shot OVB 9B model.** Each example shows the

input image and raw predicted mask, with its referring expression below.

## (a) Relative depth

Input Depth target Baseline OVB (final ZS)

## (b) Surface normals

Input Normal target Baseline OVB (final ZS)

Figure 22. Selected examples of (a) relative depth and (b) surface normals from the baseline (pretrained Klein 9B) and final zero-shot OVB

9B. Both use the same inputs, task prompts, 28 sampling steps, guidance 3.5 and seed 0. Depth rows show three NYUv2 and two DIODE

examples; normal rows show iBims-1, NYUv2, ScanNet, then two more iBims-1 examples. Depth predictions use per-image disparity-

affine alignment and share a Spectral color scale with the target in each row (red near, blue far), as in Figure 8. White marks ground-truth

pixels excluded by the evaluation mask; predictions have no validity overlay or artifact removal. The standard NYUv2 depth crop is applied

to every column. Normals retain the declared camera-space RGB encoding. Examples were selected to show clear geometric structure and

are not a random sample.

Table 38. **Variation over six generation seeds** for zero-shot OVB 9B model, one pass per seed with the standard sampler. Reported

values are mean ± sample standard deviation. Legends, prompts and evaluation subsets are identical for all seeds. SA-Co/Gold uses the

14K-query subset. Depth: δ1 (%) after per-image disparity-affine alignment. Normals: mean angular error (degrees).

![Table 39](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-07.png)

Table 39. **Legend and generation seed in ensembling** (zero-shot OVB 9B, standard sampler). mIoU of the majority vote over the first R

passes. A check mark indicates which seed changes between passes (legend, generation, or both). The first row is legend ensembling as

used in the main paper. All rows share the first pass.

![Table 40](assets/open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a/table-08.png)

Table 40. **The recipe applied to Qwen-Image-2.1.**⋄legend ensembling (20 passes on Cityscapes, 11 on SA-Co/Gold), with the mean

single-pass score in parentheses. ImgEdit-Bench and GenAI-Bench scores are the mean of three seeds. All other scores are single passes

with a fixed generation seed. SA-Co/Gold is scored on the 14K-query subset. OVB 9B is the zero-shot model of the main paper, shown as

a baseline. Depth: δ1 (%) after per-image disparity-affine alignment. Normals: mean angular error (degrees).

Semantic seg. mIoU ↑Instance seg. cgF1 ↑ Referring seg. ↑ ImgEdit-Bench ↑ Generation ↑

Model Cityscapes SA-Co/Gold RefCOCOg ReasonSeg Basic UGE GenAI-Bench 65.9⋄(57.4) **36.0**⋄(34.8) **59.2** **68.3** **3.94**

Qwen-Image-2.1 3.79 0.766 **73.9**⋄(65.6) 35.7⋄(34.2) **3.95** **0.782**

OVB 9B 57.4 67.1 3.86

Depth δ1 ↑ Normals error ↓

Model NYU KITTI ETH3D ScanNet DIODE NYU ScanNet iBims-1 Sintel

**97.7** **97.5** **17.3** **28.9**

Qwen-Image-2.1 93.3 97.9 94.8 20.6 17.6 **95.3** **98.2** **95.4** **19.9** **16.7**

OVB 9B 97.4 93.4 19.1 29.9

## H. Sensitivity to Random Seeds

**H.1. Generation seed across benchmarks**

Except for ImgEdit-Bench and GenAI-Bench, which aver-

age three seeds, the main paper uses one fixed generation

seed. Table 38 reports the zero-shot OVB 9B over six gener-

ation seeds, with everything else unchanged. The standard

deviation is at most 0.7 points on the segmentation bench-

marks and at most 0.2 points of δ1 on depth. The two largest

standard deviations, on the 50-sample ImgEdit UGE suite

and on Sintel normals, each come from a single outlying

seed (3.40 on UGE and 32.25° on Sintel). Without it, they

fall to 0.05 and 0.21.

**H.2. Legend and generation seeds in ensembling**

Legend ensembling changes the legend seed between passes

and keeps the generation seed fixed. Table 39 compares it

with votes over passes that change only the generation seed,

or both. The mean single-pass score is about the same in the

three settings (65.6, 65.7 and 65.1 mIoU on Cityscapes),

so the differences below come from the ensembling. On

Cityscapes, changing only the generation seed recovers sig-

nificant gain. Changing the legend beats changing the gen-

eration seed at every number of passes. Changing both is

ahead of legend ensembling for up to 10 passes, by 2.3

mIoU at 10 passes, and level with it at 20 and 30 passes.

On COCO-Object, changing only the generation seed gains

little, and changing both is best. As expected, prompting

the model with more classes makes the class-to-color bind-

ing more error-prone, which leaves more room for legend

ensembling to recover performance.

Table 41. **Inference latency and training compute.** Depth and surface-normal latencies are median seconds per image on NYUv2.

Approximate training Denoising steps Depth Surface normals

Method GPU-hours Depth Normals H100 H200 H100 H200

OVB 4B ZS 1,134 GH200 4.18 3.72 4.22 3.72

OVB 9B ZS 1,800 B200 7.93 7.13 7.88 7.24

DICEPTION 2,304 H800 2.43 2.20 2.42 2.20

RINO-Zero Frozen editor 31.16 29.92 56.89 50.92

Z.S. Vision Learners Frozen editor 47.95 42.08 48.31 41.54

SenseNova-Vision NR 9.48 8.36 9.27 8.32

Jodi 4,280 RTX A6000 – – – – – –

Vision Banana NR – – – – – –

NR means unreported. Dashes indicate unavailable matched measurements. RINO-Zero uses CPU offloading. Generated outputs are 640 × 480 for OVB,

768 × 768 for DICEPTION, 1184 × 896 for both frozen editors, and 688 × 512 for SenseNova-Vision.

## I. A Different Base Model

To test whether the recipe applies to a model family other

than FLUX, we fine-tune Qwen-Image-2.1 \[74\] with the

same task formats and prompts on the zero-shot training

pool. We fine-tune all transformer weights for 10 epochs of

1M samples each at a batch size of 128 (78k steps), and re-

port the checkpoint at step 74k (9.5 epochs), which is about

half the samples seen by the FLUX models. The learning

rate warms up over 500 steps to 7 × 10−6and follows a co-

sine decay to 7×10−7. Inputs are capped at 0.26 megapixels

(5122pixels). The evaluation uses the prompts, seeds, leg-

ends, readout, and metrics of the main paper. The sampler

settings are the Qwen-Image defaults (40 steps, guidance

scale 4.0). Table 40 shows that the fine-tuned model han-

dles all task families and that legend ensembling also raises

its segmentation scores. Most single-pass scores are close to

those of OVB 9B. The main exception is Cityscapes, where

the Qwen-Image model is about 8 mIoU lower.

## J. Inference Latency and Training Compute

We time monocular depth and surface normal estimation

for all methods on a shared set of 20 NYUv2 test images,

one image at a time on a single GPU. Table 41 reports the

median latency from an RGB image in memory to a de-

coded prediction, including preprocessing and readout. We

excluded model loading and three warm-up images. At 28 steps, OVB 4B and 9B take about 4 s and 8 s

per image, respectively, on an H100. This is slower than

DICEPTION (2.4 s) but several times faster than the two

frozen editors (31–57 s). SenseNova-Vision also writes a text legend token by to-

ken before it generates the mask, so its inference time grows

with the number of objects. On SA-Co/Gold, queries with

more than 50 listed instances take about eight times longer

than queries with one, while the cost of an OVB pass is

fixed. Its own benchmark parsing also discards 70% of the

instances it paints because their text label does not match

the query.

The methods also differ in the amount of perception

training data. The OVB training pool contains at most

3.8M pairs (Appendix C.2), while SenseNova-Vision \[30\]

is trained on 50M pairs. Vision Banana does not report the

size of its training set \[23\].
