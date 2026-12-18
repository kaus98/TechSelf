---
title: "MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.38006"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:10:01+00:00"
tags: []
---

# MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?

_Original: https://arxiv.org/pdf/2611.38006_

Xiaogang Xu2,\*,*†* Jiaqi Tang1,\* Youyang Zhai3,\* Yaoyu Yang3,\* Jianmin Chen3,\* Botong Geng3,\*

Yingying Yan3,\* Lihao Liu3,\* Wei Wei3 Kelu Yao4 Xiaobin Hu5

Qifeng Chen1,*‡* Aimin Pan6 Jiafei Wu2 Zhe Liu2 Shuicheng Yan5

1The Hong Kong University of Science and Technology 2Zhejiang University 3Northwestern Polytechnical University 4Zhejiang Lab 5National University of Singapore 6VNET Group

*†*Project leader. *‡*Corresponding author. \*Equal contribution.

## Abstract

Multimodal agents increasingly do visual work, yet their vision is evaluated by answering questions about images or by computing results with operators and pretrained models, which credits a stated answer or the tools rather than the agent’s own perception. We introduce MarrBench, which poses classic vision tasks to generalist agents under one rule: the image reaches only the model’s vision encoder, and the result map must be drawn by a program the agent writes, re-executed without images and scored against hidden ground truth. The suite comprises 54 tasks in eight families: detecting edges and restoring strokes; grouping pixels into parts and instances; separating surfaces, reflectance, and illumination; inferring occluded structure; estimating motion and cross-frame correspondence; restoring warped or degraded images; parsing layouts and graphics; and extracting structures from scientific imagery. Each task is scored by two to five checkpoints with fixed task-specific weights that prioritize the defining pixel geometry of dense outputs. Across ten high-effort multimodal models, Gemini 4 Argon leads with 65.2/100, followed by Claude Opus 5.5 and GPT-6.1 Sol at 60.2. Every model earns 14.0–36.4 points more coarse- than pixel-level credit within the same tasks, so recognition remains substantially easier than pixel delineation.

## Harness:

`https://github.com/OceanMind-Lab/MarrBench` `https://huggingface.co/datasets/OceanMind-Lab/MarrBench`

## Benchmark:

**(A) MarrBench Task Families and Examples** **54 Tasks · 8 Families**

## EDG

## GRP

## SUR

## Edges and Strokes

## Grouping

## Surfaces and Light

*Which edges and* *strokes are true?*

*Which pixels* *belong together?*

*What is surface,* *what is light?*

## 6 Tasks

## 7 Tasks

## 6 Tasks

## INPUT

## HIDDEN GT

## INPUT

## HIDDEN GT

## INPUT

## HIDDEN GT

EDG06

GRP04

SUR05

## MOT

## REC

## LAY

## Motion and Change

## Restoration

## Layout and Graphics

*What moved or* *changed?*

*What did it look* *like before?*

*How is a page or* *chart organized?*

## 8 Tasks

## 7 Tasks

## 3 Tasks

## INPUT

## HIDDEN GT

## INPUT

## HIDDEN GT

## INPUT

## HIDDEN GT

MOT02

REC01

LAY02

## (B) Family Scores

## HID

Model EDG GRP SUR HID MOT REC LAY SCI Overall

75.7 80.5 58.4 46.5 62.5 60.5 94.7 62.1 Gemini 4 Argon 65.2

## Hidden Structure

*What lies behind* *or out of view?*

65.5 73.5 53.9 47.2 64.6 56.9 93.2 49.7 Claude Opus 5.5 60.2

## 7 Tasks

76.1 60.9 62.4 48.7 60.3 73.6 68.7 45.1 GPT-6.1 Sol 60.2

## INPUT

## HIDDEN GT

Qwen3.8-Max- 43.9 47.4 28.5 34.8 44.4 35.4 39.2 31.1 37.8

HID06

23.4 44.2 17.5 28.1 32.4 35.6 28.2 21.5 GLM-5.3-Flash 28.9

21.3 37.2 21.0 26.5 28.5 33.2 18.1 24.7 Kimi K3 27.1

## SCI

1.5 48.7 6.8 25.5 50.9 34.8 9.3 21.1 MiMo-V2.6-Pro 27.0

## Science and Industry

27.3 31.1 14.6 21.6 36.2 18.4 26.7 17.5 Grok 4.7 24.0

*What would an* *expert trace?*

Doubao Seed 23.9 14.3 8.1 11.1 13.7 18.1 7.3 5.4 12.6 2.1 Pro

## 10 Tasks

DeepSeek V4 12.4 15.1 8.5 18.9 11.6 13.5 8.0 7.9 12.1 Flash

## INPUT

## HIDDEN GT

SCI03

Family score

**MarrBench evaluates multimodal agents across eight classic-vision task families.** (A) One **Figure 1** input/ground-truth pair per family (54 tasks; real: SHIQ \[1\], ISBI-2012 \[2\]). (B) Family and overall scores.

## 1 Introduction

Multimodal agents increasingly do visual work: they operate graphical interfaces \[3, 4\], reason over images by writing code \[5, 6\], and reproduce rendered webpages and charts as programs \[7, 8\]. Whether such an agent can solve classic computer vision tasks itself, delineating the boundaries, instances, or changes in an unseen image as a careful annotator would, remains an open question. Answering it requires a score that can be attributed to what the agent perceived rather than to the tools it called.

Existing evaluations of an agent’s vision primarily follow two paradigms. *Answering* reduces perception to a choice or a short reply, from classic perception problems recast as multiple-choice questions \[9–12\] to multi-step visual questions solved with tools \[13, 14\]. *Computing* lets code crop, filter, and measure the pixels, or lets pretrained models produce the result \[15–19\]. While effective for their purposes, they suffer from two fundamental limitations: **(i) Answering is not producing:** a correct answer certifies recognition, not delineation; a model may name a change correctly, or simply guess it, without being able to mark the pixels that changed. **(ii) Confounded attribution:** once code reads pixels or calls a vision model, the result map can be computed on a *direct route* that bypasses the agent’s understanding, such as frame differencing for change detection \[20\], an edge detector \[21\] for boundaries, or SAM \[22\] for instance masks, so the score grades the tools rather than the agent (figure 2-A).

## Input Pair

## (A) Direct Computing

## winter

## 1. Read Pixels

**2a. Classical Op.**

Canny, Otsu **frame diff**

imread(t0,t1) **512×512 RGB**

**2b. Vision Model**

## spring

SAM, Depth **pretrained**

## raw pixels

## (B) See, then Draw (MarrBench)

## 1. See Views

## 2. Draw Program

**MOT01**

view\_input **crop & grid**

BOXES = \[

**5 changes**

("oval",(**100,405**)),

## winter

## spring

("rect",(464,359))\]

## Ignore:

im = Image.new("L")

snow, light

dr.ellipse(box,255)

& shadow

## context only

## Result

## Tool Map

## Direct

## pixels

**90% false**

## Agent Map

## Fresh

## no img

## code map

**Direct Computing versus See, then Draw.** (A) Direct computing reads raw pixels via classical **Figure 2** operators or specialist models (*e.g*., Canny \[21\], SAM \[22\]), crediting the tool. (B) MarrBench shows only rendered views and re-runs the agent’s program in an image-free container.

To overcome these limitations, we introduce MarrBench1, a benchmark that poses classic vision tasks to a generalist multimodal agent under a single rule: the only path from input pixels to the scored result runs through the agent’s own perception (figure 2-B). Input images stay on the host and reach the model only as rendered views; the agent writes a program that **draws the full result map**; and the program is re-executed in a fresh container without images, where only its output is scored against hidden ground truth. The direct route is thus removed by construction rather than by inspection, and the score reflects what the agent saw and could render.

Our benchmark is built around three core components (figure 3). **First**, a closed-book environment (section 3.2): a network-isolated sandbox with general-purpose scientific libraries but no vision model, labels, or tests, paired with a host-side view tool that renders crops, grids, channel and contrast adjustments, and overlays of the agent’s own output into the conversation context. **Second**, a comprehensive task suite (section 3.3): organized after Marr’s progression from edges to surfaces to objects \[23\], the suite comprises 54 tasks in eight families, from edges and grouping to hidden structure and scientific imagery (figure 1 and table 2). **Finally**, checkpoint scoring (section 3.4): each task is scored by two to five checkpoints that each measure one property, with fixed task-specific weights emphasizing the defining pixel geometry of dense outputs.

We evaluate ten high-effort multimodal models across all 54 tasks through one shared agent interface (section 4.1). Gemini 4 Argon \[24\] leads with ̄*S* = 65*.*2, followed by Claude Opus 5.5 \[25\] and GPT-6.1 Sol \[26\] at 60.2 (table 3). Across every model, coarse checkpoint credit exceeds pixel-level credit within the same tasks by 14.0–36.4 points. Therefore, the central bottleneck is not merely recognizing the right

scene content, but rendering it at pixel-accurate geometry (figure 5 and equation (8)). Our contributions are summarized as follows:

- We introduce MarrBench, 54 classic vision tasks in eight families in which input images reach only the agent’s vision encoder and the result is drawn by a program re-executed without images, removing the direct pixel route by construction.

- We design a closed-book evaluation environment and a 242-checkpoint scoring protocol with fixed task-specific weights prioritizing pixel geometry.

- We evaluate ten frontier multimodal models across all 54 tasks, revealing that while the best reaches 65.2/100, all models remain far stronger at coarse recognition than at pixel-accurate delineation.

## 2 Related Work

**Comparison with representative benchmarks.** ✓/*△*/✗: yes/partially/no; –: not applicable (no **Table 1** code written). Traj. replay: intermediate states are re-scored against the hidden ground truth. In MarrBench, 45 of the 54 tasks evaluate dense per-pixel maps.

## Task and output Closed-book rule Measurement

## Category Benchmark

Classic Dense No aux. Code No task Pixel Traj. tasks output model blind training scoring replay

✓ ✗ ✓ ✓ ✗ ✗ BLINK \[9\] – ✓ ✗ ✓ ✓ ✗ ✗ Perception benchmarks MMVP \[10\], CV-Bench \[11\] – ✗ ✓ ✓ ✗ ✗ *△* O-Bench \[12\] –

✓ ✓ ✓ ✓ ✗ *△* PhysEditBench \[27\] – ✓ ✓ ✗ ✗ *△* *△* *△* Blueprint-Bench \[28\] ✓ ✗ ✗ *△* *△* *△* CV-Arena \[29\] – ✗ ✗ ✗ *△* *△* *△* *△* MLE-bench \[30\]

Classic vision tasks

✗ ✗ ✗ ✓ ✗ ✗ *△* Titan CV Agent \[31\] ✗ ✓ ✗ ✓ ✗ ✗ *△* VTC-Bench \[13\] ✗ ✓ ✗ ✗ ✗ *△* *△* CwI-Bench \[17\] ✗ ✓ ✗ *△* *△* *△* *△* AgenticVBench \[32\] ✗ ✓ ✓ ✓ ✗ ✗ *△* Design2Code \[7\], ChartMimic \[8\]

Visual coding

✓ ✓ ✓ ✓ ✓ ✓ ✓ **Ours** **MarrBench**

Table 1 contrasts MarrBench with representative benchmarks along the properties that define it.

**Perception Benchmarks for MLLMs.** BLINK \[9\], MMVP \[10\], and CV-Bench \[11\] recast classic perception problems, such as correspondence, relative depth, and counting, as multiple-choice questions, and O- Bench \[12\] poses such questions about occluded objects; strong models often fail them. Agentic perception benchmarks extend this question-answering paradigm to multi-step tool use \[13, 14, 31\] and interactive environments \[3, 4, 29, 32\]. However, these benchmarks grade a stated choice or a short reply rather than a delineated perceptual map. In contrast, MarrBench grades the rendered output, a dense map in 45 of the 54 tasks, against hidden ground truth: a model that picks or states the right relation may still be unable to draw where that relation holds in the image.

**Classic Vision Tasks.** To obtain dense predictions on classic vision tasks, several works train multimodal models to output masks \[33\], dense maps without task-specific decoders \[34, 35\], metric depth \[36\], or amodal masks of occluded objects \[37\] using human annotations or 3D data \[38–40\]. Other approaches couple a multimodal model with a segmentation foundation model through learned clicks \[41\] or trainingfree mask and box refinement \[18, 19\], or prompt image and video generators to produce depth, normals, albedo, edges, and segmentation zero-shot \[27, 42, 43\]. In all these settings a specialized or generative vision network computes the map directly from the input pixels. In contrast, MarrBench provides no auxiliary vision model and no task training: only the evaluated agent’s vision encoder sees the rendered views, and the map must be produced from what the agent itself perceived.

**Visual Coding.** Visual programming composes pretrained vision modules through generated code \[15, 16\], Visual Sketchpad lets models draw intermediate sketches \[44\], and “thinking with images” interleaves reasoning with image cropping and filtering through native tools \[45\] or code \[5, 6, 46–48\]. In code-based benchmarks, CwI-Bench \[17\] lets Python code process the image to output a number, Blueprint-Bench \[28\] scores floor plans by room-graph connectivity, Design2Code \[7\], ChartMimic \[8\], and VIGA \[49\] translate webpages, charts, or scenes into code, and coding or ML benchmarks verify agents with executable tests \[50, 51\], terminal media tools \[52\], or labeled training splits \[30\]. Whenever code can read the input

pixels or call a vision model, the score confounds perception with the tool’s pixel computation. In contrast, MarrBench asks the agent to write code that draws a classic vision output, often hidden structure such as a wall behind furniture, while keeping code completely blind to the input pixels and providing neither tests nor labels.

## 3 The MarrBench Benchmark

## PIXEL BOUNDARY

## Host side

## Sandbox

holds input images

**meta** {"width":600, "height":398}

call

render

## Multimodal

**code** generate.py by the agent

text only

## agent

X\_LF = 250.0 X\_FR = 418.0 lab\[ceiling\] = 1

tool loop step budget

input image

rendered views

out

crop, scale, grid, gamma, channel, overlay of own output, ...

no network, no pretrained weights

## direct pixel route blocked

## Fresh container

## Verifier

## no input images

run on metadata only

hidden ground truth

corners read off the views

re-run, no images

checkpoint scoring

information path:  input → views → agent context → program → scored output **(A) Closed-Book Environment and Its Information Path**

## 1. Linear ramp credit

**2. Task-specific checkpoints** (HID01)

credit between full and zero thresholds

tier weight credit

1

## coarse

**L1** faces present 0.15 1 **mid** **L4** junction lines 0.25 0.75 **pixel** **L2** pixel error 0.35 0.60 **pixel** **L3** boundary band 0.25 0.40

11.2% 0.60

2% full

25% zero

output

**Fixed per-task weights**: **pixel** **mid** **coarse**

HID01 L2: pixel error rate

**HID01 example score**:  **64.8** / 100  (weighted sum of credits)

## 3. Reference baselines

suite-wide verifier calibration

## Oracle

100.0 (40 gen.) **Operator**

16.6 (34 tasks) **Best lazy**

0.6 (max 6.2) **Empty**

0.0 (all 54)

242 checkpoints across 54 tasks **(B) Checkpoint Scoring and Reference Baselines against Hidden Ground Truth**

**Overview of MarrBench.** **(A)** Closed-book environment (LSUN Room Layout \[53\]): images **Figure 3** stay on the host as rendered views; only text enters the sandbox; the program is re-executed without images. **(B)** Checkpoint scoring: fixed pixel-dominant weighted ramps, calibrated against oracle, operator, lazy, and empty baselines (weights and credits of the HID01 example are illustrative).

### 3.1 Formulation and Attribution

A classic computer vision task *τ* defines a mapping *fτ* : *Xτ →Yτ* from an input visual domain *Xτ* (single images, stereo/temporal pairs, video sequences, or posed multi-view sets) to a 2D structured target space *Yτ*, comprising dense per-pixel maps in R*H×W ×C*(semantic/instance labels, binary masks, alpha mattes, optical flow, or intrinsic fields) or parametric geometric structures (wireframes, poses, homographies, unwarping grids, or frame orderings). In MarrBench, the suite *T* =S *F ∈FTF* (*|T |* = 54 tasks across *|F|* = 8 families) instantiates each task as a four-tuple:

*τ* = (*ι, X, m, Y* ) *∈T ,* *fτ* : *Xτ →Yτ,*

(1) *X* = *{xi}nτ* *Y* = *{yi* = *fτ*(*xi*)*}nτ* *i*=1*⊂Xτ,* *i*=1*⊂Yτ,*

where *ι* is the task specification (problem statement, output schema, and evaluation criteria), *X* is the set of *nτ* test inputs, *m* = *{mi}nτ* *i*=1is the non-image metadata (image dimensions, frame IDs, camera parameters), and *Y* = *{yi}nτ* *i*=1is the hidden ground truth withheld on the host. *fτ* is the idealized task mapping: for occluded or procedurally generated targets, *yi* is defined by the generating scene (equation (5)) rather than recoverable from *xi* alone.

**Confounded Attribution.** In conventional tool- or code-augmented evaluations, an agent policy *πM* operates in an environment where generated code can directly read *X* or invoke external operators and pretrained vision models *g ∈G* (*e.g*., Canny \[21\], Otsu \[54\], an optical-flow solver \[55\], or SAM \[22\]) to produce ˆ*Y*dir= *g*(*X*; *a*1:*T* ):

*X*; ˆ*Y*dir*| ι, m*          *≤*I *X*; V*T | ι, m* *X*; *g*(*X*; *a*1:*T* ) *|* V*T , ι, m* *,* I + I (2)

where V*T* denotes the visual views inspected by *M*. Whenever the second term in equation (2) is positive, the score conflates the perception of *M* with the pixel computation of *g* (figure 2-A). This identifies the intervention: keep *X* on the host and expose it to the sandbox only through the agent’s visual state.

**Decoupled Formulation.** To eliminate tool leakage by construction, MarrBench decouples host-side visual observation from an image-free sandbox (figure 3-A). Starting from *h*0 = (*ι, m*), the agent *M* evolves state *ht* = (*ht−*1*, at, ot*) over *t* = 1*, . . . , T* steps (*T ≤T*max):

*at ∼πM*(*· | ht−*1)*,* *ht* = (*ht−*1*, at, ot*)*,*

( *V*(*xi*; *θt*) *∈I*ctx*,* if *at ∈A*view*,* Sbx(*at*; *m*) *∈*Σ*∗,* if *at ∈A*sbx*,*

*ot* =

(3)

where view actions *at ∈A*view query the host renderer *V*(*xi*; *θt*) (section 3.2) to inject a rendered image solely into the visual context *I*ctx, while sandbox actions *at ∈A*sbx execute inside a container holding only *m* and return text in Σ*∗*.

**Image-Free Re-Execution.** At termination, only the final program *P ∈*Σ*≤B*is retained and re-executed from scratch in a fresh container mounted with *m* alone: ˆ*Y* = Exec(*P, m*) = *{*ˆ*yi}nτ* *P ∈*Σ*≤B,* *i*=1*,*

I(*X*; ˆ*Y | ι, m*) *≤*I(*X*; V*T | ι, m*)*,*

I(*X*; ˆ*Y | ι, m*) *≤*H(*P | ι, m*) *≤B* log2 *|*Σ*|.*

(4)

Because (*X | ι, m*) *→*V*T →hT →P →*ˆ*Y* forms a Markov chain, the data-processing inequality \[56\] makes equation (4) an attribution rather than accuracy bound: image-dependent information must pass through the visual context and *P*, but the bound ensures neither sufficient views nor correct interpretation. A static program check keeps *B* log2 *|*Σ*| ≪*H(*Y* ) by rejecting embedded images and dense pixel payloads; it does not certify a correct scene model, but requires detailed outputs to encode compact geometric decisions.

### 3.2 Closed-Book Execution Environment

Three rules implement equations (3) and (4) (figure 3-A): **(R1) Host-resident pixels**, purging all raster and array inputs from the sandbox workspace; **(R2) View-only perception**, returning rendered views solely to the conversation context with no test cases or labels in the workspace; and **(R3) Stateless** **image-free re-execution**, running *P* once in a clean, network-isolated container without images, where missing, malformed, or rule-violating outputs score zero. Failures never subtract points: a run that ends before submit has its last program re-executed, inputs left without output files score zero, and a static check scores every input zero when the program embeds images, encoded pixel dumps, or oversized literal data.

**Adaptive Viewing.** One agent interface, shared by all models, lets every model inspect host-rendered whole images or crops with optional grids, photometric adjustments, and overlays of its own output, while retaining the eight most recent views in context (older views are evicted in batches of four and can be regenerated by repeating the call). All models receive the same six tools (bash, write\_file, read\_file, view\_input, view\_image, submit); a step is one model reply, each bash call is capped at 120 s, and a run ends on submit, the step or time limit, or five consecutive replies without a tool call. The view operator composes overlay, crop, channel selection, photometry, resizing, grid, rotation, and flip; the long side is capped at 1536 px, so fine detail requires a crop, and grid lines are labeled in original-image coordinates, so a coordinate read off any zoomed view enters the program unchanged. Budgets are 60 steps/60 min (42 tasks), 100 steps/90 min (7 multi-frame/multi-view tasks), and 40 steps/60–90 min (SCI01–SCI05). The sandbox provides general-purpose scientific libraries but no input pixels, network, labels, tests, pretrained weights, or OCR. This asymmetry preserves adaptive visual search and closed-loop correction while preventing the executable program from recovering a direct computational path to the source pixels.

### 3.3 Task Taxonomy and Data Curation Pipeline

MarrBench organizes its 54 tasks into eight families along Marr’s hierarchy \[23\], from 2D primal-sketch primitives to 2*.*5D surfaces, 3D occluded geometry, temporal correspondence, inverse restoration, and domain-specific structural parsing (figure 1 and table 2). EDG separates structural contours and strokes from incidental gradients and texture; GRP binds pixels into regions, instances, parts, and materials under ambiguous local cues; SUR disentangles reflectance and planar geometry from shadows, highlights, and mixed light; HID infers occluded geometry, amodal extent, and allocentric layouts without local pixel support; MOT tracks dense or object-level correspondence across frames and modalities; REC inverts warps, permutations, degradations, and compositing; LAY parses the regions and reading order of documents, comics, and charts; and SCI tests whether generalist perception transfers to microscopy, remote sensing, and industrial inspection without task training.

**Dual-Track Curation.** To pair real visual complexity with exact ground truth for occluded and physical structure, MarrBench combines a real-image track (*T*real, 14 tasks) and a procedural track (*T*proc, 40 tasks) with *ϕi ∼pτ*(*ϕ | Cτ*):

*τ ∈T*real : *xi* = *ψτ*( ̃*xi*)*,* *yi* = *ητ*( ̃*yi*)*,*

(5) *yi* = Γ*τ*(*ϕi*) = Exec(*P⋆*    *τ ∈T*proc : *Rτ*(*ϕi*) *xi* = *νi* *,* *τ, mi*)*.*

The *real track* adapts nine vision benchmarks \[1, 53, 57–64\] and five scientific benchmarks \[2, 65–68\] via (*ψτ, ητ*) with anonymized filenames. The *procedural track* samples hidden scene parameters *ϕi* under

**Task families and representative tasks of MarrBench**, ordered along Marr’s progression \[23\]. **Table 2**

## Family Representative Tasks

## Tasks

**EDG** *Edges & strokes* object boundaries, ink binarization, icon vectorization, stroke order, wireframes, text restoration

**GRP** *Grouping* semantic rooms, instances, alpha matting, parts, camouflage, glass, mirrors **SUR** *Surfaces & light* intrinsic albedo, cast/relit shadows, coplanar facets, highlights, mixed illuminants

**HID** *Hidden structure* room layout, amodal completion, floor maps, novel views, occlusion graphs, inpainting

**MOT** *Motion & change* change detection, optical flow, motion prediction, frame order, tracking, SAR registration

**REC** *Restoration* compound restoration, puzzle reassembly, orientation, stitching, dewarping, splicing

**LAY** *Layout & graphics* document layout, comic panels & reading order, multi-series chart splitting **SCI** *Science & industry* cell nuclei, glands, EM membranes, vessels, lineages, aerial land cover, cracks, PCB defects

## Total

eight task families

acceptance constraints *Cτ* that enforce phenomenon visibility and reject scenes solvable by trivial priors or tuned operators, pairing each task with an image-free oracle program *P⋆* *τ*. Γ*τ*never reads the rendered input, so *yi* is exact and includes what *xi* hides (occluded extents, backgrounds behind objects, future frames). Acceptance requires the target phenomenon to be present and visible (*e.g*. at least four stroke crossings in EDG04, at least 12% of the free floor hidden in HID03); 13 generators additionally reject scenes on which a tuned classical operator or heuristic exceeds a cap of 0.12–0.45, and five cap content-free outputs at 0.10–0.12. Generator difficulty was tuned on development runs of Kimi K3 toward 25–65 points; real samples were selected before model evaluation without using any model score. In both tracks, file names become random hexadecimal identifiers and the metadata omit answer-bearing fields (*e.g*. SCI10’s defect type or MOT05’s background).

### 3.4 Multi-Granular Checkpoint Scoring

Each task *τ* is evaluated by *Kτ ∈{*2*, . . . ,* 5*}* checkpoints (242 in total; figure 3-B). Checkpoint *k* maps a predicted output ˆ*yi* and hidden target *yi* with error *eτ,k* = *ek*(ˆ*yi, yi*) to a normalized credit *cτ,k*(ˆ*yi, yi*) *∈*\[0*,* 1\] via a gated linear ramp kernel:

*τ,k, e*zero *eτ,k*; *e*full    *cτ,k*(ˆ*yi, yi*) = *gτ,k*(ˆ*yi, yi*) *· ρ* *,* *τ,k*

 *e*zero *−e* *ρ*(*e*; *e*full*, e*zero) = clip

(6)  *e*zero*−e*full *,* 0*,* 1 *,*

where *gτ,k ∈*\[0*,* 1\] is a multiplicative gate blocking one-sided strategies (*e.g*., gating recall by precision in EDG01). Checkpoints follow four design rules: orthogonal error attribution after optimal Hungarian matching \[69\], trivial-prior normalization, explicit false-alarm penalties, and multiplicative gating.

**Aggregation and Calibration.** Each task specifies a fixed weight vector w*τ ∈*∆*Kτ −*1(P *kwτ,k* = 1) that gives the largest share to strict pixel geometry on dense tasks (70% of task weight on average over the suite, against 5% for coarse checkpoints). The final vectors were fixed in a task-level audit after the main runs and are applied identically to the archived credits of every run; the as-run weights raise every model’s ̄*S* by 1.8–6.0 points and leave the ranking of all ten models unchanged (details in the supplement). The audit leaves every threshold unchanged, so all oracles still score 100, and raises the mean pixel-weight share from 49% to 70%; because agents saw the as-run weights, the final scores grade the same outputs under a stricter pixel standard rather than behavior optimized for it. With re-executed output ˆ*yi* = Exec(*Pi, mi*), the task score *Sτ*(*M*), family score  ̄*SF* (*M*), and suite score  ̄*S*(*M*) on the 0–100 scale are

*Kτ*

*Sτ*(*M*) = 100

X

X

*wτ,k cτ,k*(ˆ*yi, yi*)*,*

*nτ*

̄*SF* (*M*) = *|TF |*

̄*S*(*M*) = *Sτ*(*M*)*,* *|T |*

X

(7) *Sτ*(*M*)*.*

X

Partitioning all 242 checkpoints into coarse (crs, 21), mid-level (mid, 103), and pixel-level (pix, 118) tiers over shared task subsets *Tt,*pix = *Tt ∩T*pix yields the unweighted tier credit  ̄*cτ,t*(*M*) and within-task paired

contrast ∆*t,*pix(*M*):

̄*cτ,t*(*M*) = *nτ|Kτ,t|*

∆*t,*pix(*M*) = *|Tt,*pix*|*

*nτ* X

X

*cτ,k*(ˆ*yi, yi*)*,* *k∈Kτ,t*

*i*=1

(8)    ̄*cτ,t −* ̄*cτ,*pix *.*

X

*τ∈Tt,*pix

Suite-wide calibration across all 54 verifiers (figure 3-B) confirms: (P1 *anchoring*) all 40 oracle programs score 100*.*0 and empty outputs score 0*.*0; (P2 *lazy resistance*) content-free priors *Lτ* average 0*.*6*/*100 (at most 6*.*2) and classical pixel operators average 16*.*6*/*100 across 34 tasks; and (P3 *selectivity*) 66 controlled perturbations place 78*.*6% of lost points on their declared target checkpoints. These checks exposed 12 verifier, metadata, and instruction defects that were fixed before the main runs (*e.g*. MOT04’s metadata listed frames in a time-correlated order worth 28.9 points); after the fixes, no content-free output exceeds 15 points on any task, even when chosen with the ground truth.

## 4 Experiments

### 4.1 Experimental Setup

**Main results on MarrBench** (0–100; image-free re-execution across all 54 tasks). Overall weights all **Table 3** 54 tasks equally; the 95% CI is a percentile bootstrap over tasks \[70\]. C*−*P is the within-task coarse-minus-pixel checkpoint gap (equation (8)). Think is the requested reasoning effort: high for eight models, adaptive for Claude (capped at high), and on for MiMo, whose endpoint exposes only enabled/disabled. Best and second-best family and overall scores are shown in **red** and **blue**.

**Task Family (54 Tasks across 8 Families)** C*−*P **Model** **Think** **Overall** **95% CI** **EDG GRP** **SUR** **HID** **MOT REC** **LAY** **SCI** (6) (7) (6) (7) (8) (7) (3) (10)

**75.7** **80.5** **58.4** **62.5** **60.5** **94.7** **62.1** **65.2** \[56.3, 73.9\] +24*.*6 Gemini 4 Argon \[24\] high 46.5 **73.5** **47.2** **64.6** **93.2** **49.7** **60.2** \[51.3, 69.2\] +19*.*2 Claude Opus 5.5 \[25\] adaptive 65.5 53.9 56.9 **76.1** **62.4** **48.7** **73.6** **60.2** \[51.3, 69.2\] +14*.*0 GPT-6.1 Sol \[26\] high 60.9 60.3 68.7 45.1 \[30.7, 45.2\] +35*.*8 Qwen3.8-Max-0902 \[71\] high 43.9 47.4 28.5 34.8 44.4 35.4 39.2 31.1 37.8 \[22.2, 36.0\] +36*.*4 GLM-5.3-Flash \[72\] high 23.4 44.2 17.5 28.1 32.4 35.6 28.2 21.5 28.9 \[20.8, 33.8\] +25*.*5 Kimi K3 \[73\] high 21.3 37.2 21.0 26.5 28.5 33.2 18.1 24.7 27.1 \[18.8, 35.8\] +14*.*9 MiMo-V2.6-Pro \[74\] on 1.5 48.7 6.8 25.5 50.9 34.8 9.3 21.1 27.0 \[18.3, 29.9\] +35*.*7 Grok 4.7 \[75\] high 27.3 31.1 14.6 21.6 36.2 18.4 26.7 17.5 24.0 \[9.0, 16.9\] +26*.*6 Doubao Seed 2.1 Pro \[76\] high 23.9 14.3 8.1 11.1 13.7 18.1 7.3 5.4 12.6 \[8.0, 16.7\] +16*.*8 DeepSeek V4 Flash \[77\] high 12.4 15.1 8.5 18.9 11.6 13.5 8.0 7.9 12.1

**Models.** We evaluate ten multimodal models across all 54 tasks (table 3): Gemini 4 Argon \[24\], Claude Opus 5.5 \[25\], GPT-6.1 Sol \[26\], Qwen3.8-Max-0902 \[71\], GLM-5.3-Flash \[72\], Kimi K3 \[73\], MiMo-V2.6- Pro \[74\], Grok 4.7 \[75\], Doubao Seed 2.1 Pro \[76\], and DeepSeek V4 Flash \[77\]. All reported leaderboard runs use High reasoning or the provider-equivalent maximum: high for eight endpoints, Claude’s adaptive mode capped at high, and reasoning on for MiMo, whose endpoint exposes only on/off (table 3).

**Closed-Book Protocol.** Every model uses the same closed-book environment (section 3.2) with one English system prompt shared by all tasks, and no model receives demonstrations or fine-tuning (details in the supplement). A run that times out is retried once under the same budget.

**Scoring and Statistics.** Only the image-free re-execution of the final program is scored (equation (4)); in-session outputs never are. We report per-task scores *Sτ*, family means ̄*SF* , and the equal-weight suite mean ̄*S* (equation (7)), with 95% percentile-bootstrap confidence intervals over tasks \[70\] (*B* = 10*,*000 resamples, fixed seed); model differences are resampled on the same tasks, so shared task difficulty cancels. Each run is a long-horizon episode (26–63 mean steps per model); to keep the suite broad rather than deep, 49 tasks hold one test input (87 inputs in total; details in the supplement) and each model runs each task once, so the intervals reflect the sampling of tasks, not run-to-run variance.

### 4.2 Main Results

Table 3 and figure 1 report family and overall scores for all ten models; figures 4 and 5 show those numbers in the rendered maps and across checkpoint tiers.

**Frontier Cluster.** Gemini 4 Argon \[24\] leads at ̄*S* = 65*.*2 (95% CI 56.3–73.9), while Claude Opus 5.5 \[25\] and GPT-6.1 Sol \[26\] tie at 60.2 (both 51.3–69.2). These intervals overlap substantially, so task-bootstrap uncertainty does not resolve the ordering within the top three; the *frontier cluster* is descriptive rather than

**Input** **Ground Truth** **Gemini 4 Argon** **Claude Opus 5.5** **GPT-6.1 Sol** **Qwen3.8-Max**

**(A) SCI02** Gland Instances GlaS (775×522)

65.0 / 100

**(B) LAY01** Document Layout DocLayNet (1025×1025)

99.3 / 100

**(C) SCI10** PCB Defects VisA (1404×1070)

97.8 / 100

39.7 / 100

59.0 / 100

3.5 / 100

89.1 / 100

18.0 / 100

25.1 / 100

53.7 / 100

54.2 / 100

75.5 / 100

**Qualitative comparison of image-free re-executed outputs across frontier models** (native **Figure 4** aspect ratios; task scores out of 100). **(A)** SCI02/GlaS \[66\]: Gemini/GPT-6.1/Claude trace all 11 glands; Qwen3.8 draws straight strips. **(B)** LAY01/DocLayNet \[61\]: Gemini/Claude delineate 28 blocks; GPT-6.1/Qwen3.8 mislabel headers. **(C)** SCI10/VisA \[64\]: Gemini/Qwen3.8 find both defects; Claude/GPT-6.1 miss the thin trace.

a pairwise significance claim. The next observed gap is nevertheless 22.4 points: Qwen3.8-Max-0902 \[71\] scores 37.8, then GLM-5.3-Flash \[72\], Kimi K3 \[73\], MiMo-V2.6-Pro \[74\], and Grok 4.7 \[75\] sit between 24.0 and 28.9, while Seed 2.1 Pro \[76\] (12.6) and DeepSeek V4 Flash \[77\] (12.1) stay near the floor. Every model beats the best content-free lazy output (0.6/100) on 35–54 tasks, and the top three beat the direct classical operator (16.6/100) on 28–31 of its 34 applicable tasks; this is nontrivial but does not explain the gap to 100.

**No Universal Model.** Figure 1-B and table 3 show the family pattern. Grouping (GRP, mean 45.3) and motion (MOT, 40.5) are the easiest families on average, while surfaces and light (SUR, 28.0) and science and industry (SCI, 28.6) are the hardest. Strengths do not transfer: the mean pairwise Kendall rank correlation *τ*K \[78\] between model family rankings is only 0.30. Gemini 4 Argon leads GRP (80.5), LAY (94.7), and SCI (62.1); GPT-6.1 Sol leads EDG (76.1), SUR (62.4), HID (48.7), and REC (73.6); Claude Opus 5.5 leads MOT (64.6). Low rank agreement and three family leaders show that the overall mean aggregates specializations, not one common ordering. The same split appears inside one family. On LAY, Gemini and Claude exceed 93, while MiMo-V2.6-Pro and Seed 2.1 Pro \[76\] score below 10.

**Rendered Maps.** Figure 4 compares the four leading models on three real images at native aspect ratio. On gland instances (SCI02), Gemini (65.0), GPT-6.1 Sol (59.0), and Claude (39.7) trace all 11 glands (foreground IoU 0.81–0.83), whereas Qwen draws 12 straight strips (IoU 0.51) and scores 3.5. On document layout (LAY01), Gemini (99.3) and Claude (89.1) separate all 28 blocks, whereas GPT-6.1 Sol (18.0) and Qwen3.8-Max \[71\] (25.1) label headers as body text or cross the gutter. On the PCB (SCI10), Gemini (97.8) and Qwen (75.5) mark both the solder bridge and the thin trace; Claude (53.7) and GPT-6.1 Sol (54.2) mark only the bridge. The coexistence of correct elements and local errors separates content recognition from geometric completeness.

Gemini 4 Argon Claude Opus 5.5

GPT-6.1 Sol Qwen3.8-Max-0902

GLM-5.3-Flash

Kimi K3 MiMo-V2.6-Pro

Grok 4.7 Seed 2.1 Pro DeepSeek V4 Flash

Mean checkpoint credit (0–100)

**+24.6**

**+19.2**

**+14.0**

**+35.8**

**+36.4**

**+25.5**

**+14.9**

**+35.7**

Pixel (118) Mid (103) Coarse (21)

**+26.6**

**+16.8**

**Recognition versus pixel delineation across tiers.** Mean checkpoint credit on pixel (118), mid **Figure 5** (103), and coarse (21) tiers; orange labels show the within-task coarse-minus-pixel gap.

**Recognition before Geometry.** Figure 5 separates the 242 checkpoints into coarse (21), mid-level (103), and pixel (118) tiers. Within the same tasks, every model scores higher on coarse criteria than on pixel criteria: ∆crs*,*pix runs from +14*.*0 (GPT-6.1 Sol) to +36*.*4 (GLM-5.3-Flash), and ∆mid*,*pix from +3*.*8 to +16*.*9 (equation (8)). Within-task pairing rules out task mix, and the direct operator’s *−*2*.*1 shows that a positive gap is not automatic; the pattern is consistent with loss from recognized structure to rendering, but cannot locate it among perception, memory, and program synthesis. The top three still reach only 60.4–67.4% credit on pixel checkpoints, against 72.1–84.7% on coarse ones. Real photographs widen the same difficulty: all ten models score lower on the 14 real-image tasks than on the 40 procedural ones (Gemini 40.8 vs. 73.8; Claude 25.4 vs. 72.4), while classical operators score higher on real photographs (24.3 vs. 13.5). The reversal means source is not a universal difficulty order; because task composition also changes, it is descriptive rather than causal.

**Comparison with Task-Specific Vision Models.** With direct pixel access on the first released input per task, fixed classical pipelines cover 34 tasks (mean 16.2), while 34 task-specific methods comprise 7 exact, 12 proxy, and 15 heuristic adapters; their union gives all 54 tasks a fair direct-pixel comparator (details in the supplement). Alignment reverses rankings: a retinal U-Net reaches 97.5 versus the best agent’s 18.8, RightWayUp \[79\] 92.8 versus 84.7, and RAFT \[80\] 60.3 versus 57.4. LaMa \[81\] reaches 93.6 on masked background completion and Swin2SR \[82\] 85.3 on text restoration, whereas generic 2D-to-3D transfer scores only 0.03–7.1 on hidden floor plans, novel views, and plane instances. With a different method per task, the best-per-task mean of 24.6 is an oracle diagnostic, not one deployable system.

### 4.3 In-Depth Analysis

**(A) Score vs. Steps** **(B) Phase Split (540 Runs)** **+ Refine** **Ov.%** **Search**

median, IQR one run SUR05 1st code

30

LAY01

0

Seed 2.1 DeepSeek V4

## Late start

Share of step budget (%)

**40.5%**

Gemini 4

27.7%

Opus 5.5

21.8%

GPT-6.1

29.9%

Qwen3.8

21.7%

GLM-5.3

20.2%

Kimi K3

41.8%

MiMo 2.6

31.0%

Grok 4.7

**9.9%**

**4.9%**

Flash

Mean trajectory steps

**Long-horizon trajectory dynamics.** (A) 12-task pilot (DeepSeek V4 Flash, thinking off): image-free **Figure 6**

re-executed score *Sτ*(*t*) over step budget *t/T*max (blue: median/IQR; dots: first program; red: late starts at *≥*75% budget; black: SUR05, whose largest single edit loses 14.5 points). (B) Mean trajectory phase split across all 540 main runs: visual search before first code (0*→T*1st, blue) *vs*. closed-loop refinement (*T*1st*→T*, orange) and self-overlay view share (Ov.%).

**Trajectory Statistics.** Across 540 main runs (22,680 steps, 28,131 views; figure 6-B, table 4), the four leading models follow three stages: multi-scale search (crops in 68*.*4–87*.*8% and grids in 64*.*7–80*.*1% of views), first code at mean step 9*.*5–22*.*6, and 4*.*6–7*.*6 refinement iterations with 21*.*8–40*.*5% self-overlay views. MiMo never requests a grid, whereas DeepSeek writes first code at step 53*.*4 and submits only 25*.*9% of tasks. These associations are not causal; Rep. in table 4 measures byte-identical image-free re-execution.

**Compute Budget.** The budget diagnostic keeps the reasoning setting and the step limits fixed while doubling time/tokens for 13 timeout pairs, changing suite means by +0*.*3 to +1*.*0 (details in the supplement). The response is not monotone (Doubao SUR02 drops 16.0 points), so standard-budget scores remain primary.

**Trajectory Case Studies.** A 12-task DeepSeek pilot re-executes 78 snapshots without images (figure 6-A): 57*.*1% of steps precede first code, and step-20 snapshots reach 39*.*9% of final scores (AUC*τ/Sτ* = 0*.*56). Together with figure 4, three regimes emerge:

- **Closed-loop grounding (SCI10)**: Gemini uses 70 views and four overlays to reach 97.8; Claude uses 7 views and misses the thin trace (53.7).

**Long-horizon trajectory, visual tool-use, program synthesis, and outcome statistics across** **Table 4** **all 54 tasks (540 runs).** Steps/1st/Rev.: mean total steps, step of first program synthesis, and code write/run iterations; Views/Crop/Grid/Ov.: mean views per task, zoomed-crop share (%), coordinate-grid share (%), and closed-loop self-overlay share (%); Lits.: mean numeric literals per program; Sub./Rep.: explicit submission and stateless image-free reproduction rates (%).

## Trajectory Visual tool loop Code

## Outcome Model

Steps 1st Rev. Views Crop Grid Ov. Lits. Sub. Rep.

Gemini 4 Argon \[24\] 34.1 22.6 7.6 47.6 74.8 80.1 40.5 90.7 94.4 Claude Opus 5.5 \[25\] 29.0 12.4 4.6 25.6 77.3 73.6 27.7 100.0 98.1 GPT-6.1 Sol \[26\] 46.9 11.9 6.5 94.1 87.8 79.4 21.8 98.1 98.1 Qwen3.8-Max-0902 \[71\] 26.2 9.5 7.6 23.3 68.4 64.7 29.9 100.0 100.0 GLM-5.3-Flash \[72\] 49.1 15.5 9.4 52.9 81.7 60.0 21.7 79.6 96.3 Kimi K3 \[73\] 48.8 23.3 6.9 48.6 76.3 62.4 20.2 96.3 92.6 MiMo-V2.6-Pro \[74\] 39.1 18.1 5.1 27.2 71.6 0.0 41.8 64.8 64.8 Grok 4.7 \[75\] 53.2 22.7 9.0 86.6 86.5 71.8 31.0 87.0 96.3 Doubao Seed 2.1 Pro \[76\] 56.9 27.9 6.8 52.6 76.8 75.8 9.9 68.5 92.6 DeepSeek V4 Flash \[77\] 63.1 53.4 3.2 99.5 83.8 87.1 4.9 25.9 87.0

- **Non-monotonic editing (SUR05, MOT01)**: five pilot edits improve and four degrade; final scores fall from peaks by 14.5 and 3.3 points.

- **Contour and layout geometry (SCI02, LAY01)**: Qwen replaces gland contours with straight strips (3.5), and column alignment separates Gemini/Claude (99.3/89.1) from GPT/Qwen (18.0/25.1).

## 5 Conclusion

MarrBench evaluates generalist multimodal agents on classic vision tasks under one rule: input pixels reach only the agent’s vision, and the scored map is drawn by a program re-executed without images. *Even* *the strongest agents remain far from solving the suite, and every model earns more credit for recognizing* *scene content than for delineating it at pixel accuracy.* No model leads every family; successful runs rely on iterative search and closed-loop verification, although late edits can still hurt. *Limitations.* Most tasks hold one or two inputs and each model–task pair runs once, so intervals reflect task selection rather than run-to-run variance; prompts are English only, real-image tasks may overlap pretraining data, and fixed thresholds encode one annotator-defined standard. The closed-book protocol isolates perception, not tool-augmented deployment.

## References

\[1\] Gang Fu, Qing Zhang, Lei Zhu, Ping Li, and Chunxia Xiao. A multi-task network for joint specular highlight detection and removal. In *Proc. CVPR*, 2021. \[2\] Ignacio Arganda-Carreras, Srinivas C. Turaga, Daniel R. Berger, et al. Crowdsourcing the creation of image segmentation algorithms for connectomics. *Frontiers in Neuroanatomy*, 9:142, 2015. \[3\] Tianbao Xie, Danyang Zhang, Jixuan Chen, Xiaochuan Li, Siheng Zhao, Ruisheng Cao, et al. OSWorld: Benchmarking multimodal agents for open-ended tasks in real computer environments. In *Adv. Neural Inform.* *Process. Syst.*, 2024. \[4\] Xiao Liu, Tianjie Zhang, Yu Gu, Iat Long Iong, Yifan Xu, et al. VisualAgentBench: Towards large multimodal models as visual foundation agents. In *Int. Conf. Learn. Represent.*, 2025. \[5\] Shitian Zhao, Haoquan Zhang, Shaoheng Lin, Ming Li, Qilong Wu, et al. PyVision: Agentic vision with dynamic tooling. *arXiv preprint arXiv:2507.07998*, 2025. \[6\] Google. Introducing agentic vision in Gemini 3 Flash. `https://blog.google/innovation-and-ai/technolo` `gy/developers-tools/agentic-vision-gemini-3-flash/`, 2026. \[7\] Chenglei Si, Yanzhe Zhang, Ryan Li, Zhengyuan Yang, Ruibo Liu, and Diyi Yang. Design2Code: Benchmarking multimodal code generation for automated front-end engineering. In *Proc. Conf. North Am. Chapter Assoc.* *Comput. Linguist.*, 2025. \[8\] Cheng Yang, Chufan Shi, Yaxin Liu, et al. ChartMimic: Evaluating LMM’s cross-modal reasoning capability via chart-to-code generation. In *Int. Conf. Learn. Represent.*, 2025. \[9\] Xingyu Fu, Yushi Hu, Bangzheng Li, Yu Feng, Haoyu Wang, Xudong Lin, Dan Roth, Noah A. Smith, Wei-Chiu Ma, and Ranjay Krishna. BLINK: Multimodal large language models can see but not perceive. In *Eur. Conf. Comput. Vis.*, 2024.

\[10\] Shengbang Tong, Zhuang Liu, Yuexiang Zhai, Yi Ma, Yann LeCun, and Saining Xie. Eyes wide shut? Exploring the visual shortcomings of multimodal LLMs. In *IEEE Conf. Comput. Vis. Pattern Recog.*, 2024.

\[11\] Shengbang Tong, Ellis Brown, Penghao Wu, et al. Cambrian-1: A fully open, vision-centric exploration of multimodal LLMs. In *Adv. Neural Inform. Process. Syst.*, 2024.

\[12\] Zhaochen Liu, Kaiwen Gao, Shuyi Liang, Bin Xiao, Limeng Qiao, Lin Ma, and Tingting Jiang. Beyond the visible: Benchmarking occlusion perception in multimodal large language models. *arXiv preprint* *arXiv:2508.04059*, 2025.

\[13\] Xuanyu Zhu, Yuhao Dong, Rundong Wang, Yang Shi, Zhipeng Wu, Yinlun Peng, et al. VTC-Bench: Evaluating agentic multimodal models via compositional visual tool chaining. *arXiv preprint arXiv:2603.15030*, 2026.

\[14\] Zhaochen Su, Jincheng Gao, Hangyu Guo, Zhenhua Liu, Lueyang Zhang, Xinyu Geng, et al. AgentVista: Evaluating multimodal agents in ultra-challenging realistic visual scenarios. *arXiv preprint arXiv:2602.23166*, 2026.

\[15\] Tanmay Gupta and Aniruddha Kembhavi. Visual programming: Compositional visual reasoning without training. In *IEEE Conf. Comput. Vis. Pattern Recog.*, 2023.

\[16\] Dídac Surís, Sachit Menon, and Carl Vondrick. ViperGPT: Visual inference via Python execution for reasoning. In *Int. Conf. Comput. Vis.*, 2023.

\[17\] Tianze Yang, Liang Wu, Ruitong Sun, Yucheng Shi, Yanqiao Wang, Mayank Darbari, et al. Self-evolving code-with-image reasoning. *arXiv preprint arXiv:2608.11292*, 2026.

\[18\] Zilin Wang and Stella X. Yu. Vision harnessing agent for open ad-hoc segmentation. *arXiv preprint* *arXiv:2605.19410*, 2026.

\[19\] Chao Hao, Jun Xu, Ji Du, Shuo Ye, Ziyue Qiao, Xiaodong Cun, et al. Seg-Agent: Test-time multimodal reasoning for training-free language-guided segmentation. *arXiv preprint arXiv:2605.12953*, 2026.

\[20\] Richard J. Radke, Srinivas Andra, Omar Al-Kofahi, and Badrinath Roysam. Image change detection algorithms: A systematic survey. *IEEE Trans. Image Process.*, 14(3):294–307, 2005.

\[21\] John Canny. A computational approach to edge detection. *IEEE Trans. Pattern Anal. Mach. Intell.*, 8(6): 679–698, 1986.

\[22\] Alexander Kirillov, Eric Mintun, Nikhila Ravi, Hanzi Mao, Chloe Rolland, Laura Gustafson, Tete Xiao, *Int. Conf. Comput. Vis.*, 2023.

\[23\] David Marr. *Vision: A Computational Investigation into the Human Representation and Processing of Visual* *Information*. W. H. Freeman, 1982.

\[24\] Google DeepMind. Gemini 4 Argon model card. `https://deepmind.google/models/model-cards/gemin` i-4-argon/, 2026.

\[25\] Anthropic. Introducing Claude Opus 5.5. `https://www.anthropic.com/claude-opus-5-5`, 2026.

\[26\] OpenAI. GPT-6.1 Sol. `https://developers.openai.com/api/docs/models/gpt-6.1-sol`, 2026.

\[27\] Jiaxin Yang, Yu Hou, Muxin Liu, Weixuan Liu, Ze Yuan, Zeming Chen, Zhongrui Wang, and Xiaojuan Qi. PhysEditBench: A protocol-conditioned benchmark for dense physical-map prediction with image editors. *arXiv preprint arXiv:2605.13493*, 2026.

Spencer Whitehead, Alexander C. Berg, Wan-Yen Lo, Piotr Dollár, and Ross Girshick. Segment anything. In

\[28\] Lukas Petersson, Axel Backlund, Axel Wennström, Hanna Petersson, Callum Sharrock, and Arash Dabiri. Blueprint-Bench: Comparing spatial intelligence of LLMs, agents and image models. *arXiv preprint* *arXiv:2509.25229*, 2025.

\[29\] Fangzhou Lin, Peiran Li, Lingyu Xu, Wenjing Chen, Qianwen Ge, Shuo Xing, et al. CV-Arena: An open benchmark for instructional computer vision problem solving with human-AI collaborative preferences. *arXiv* *preprint arXiv:2606.00931*, 2026.

\[30\] Jun Shern Chan, Neil Chowdhury, Oliver Jaffe, James Aung, Dane Sherburn, Evan Mays, Giulio Starace, Kevin Liu, Leon Maksin, Tejal Patwardhan, Lilian Weng, and Aleksander Mądry. MLE-bench: Evaluating machine learning agents on machine learning engineering. In *Int. Conf. Learn. Represent.*, 2025.

\[31\] DataCanvas AI Lab. Titan CV agent benchmark. `https://huggingface.co/datasets/DataCanvasAILab/` Titan-CV-Agent-Benchmark, 2025.

\[32\] Zongheng Cao, Yi Zheng, Rui Song, and Xinyu Hu. AgenticVBench: Can AI agents complete real-world post-production tasks? *arXiv preprint arXiv:2605.27705*, 2026.

\[33\] Xin Lai, Zhuotao Tian, Yukang Chen, Yanwei Li, Yuhui Yuan, Shu Liu, and Jiaya Jia. LISA: Reasoning segmentation via large language model. In *IEEE Conf. Comput. Vis. Pattern Recog.*, 2024.

\[34\] Yi Li, Hongze Shen, Lexiang Tang, Xin Li, Xinpeng Ding, Yinsong Liu, et al. DenseMLLM: Standard multimodal LLMs for dense prediction. In *Int. Conf. Mach. Learn.*, 2026.

\[35\] Xiaoyang Han, Jianhua Li, Kewang Deng, Zukai Chen, Xuanke Shi, Sihan Wang, et al. Vision as unified multimodal generation. *arXiv preprint arXiv:2607.06560*, 2026.

\[36\] Zhipeng Cai, Ching-Feng Yeh, Hu Xu, Zhuang Liu, Gregory Meyer, et al. DepthLM: Metric depth from vision language models. In *Int. Conf. Learn. Represent.*, 2026.

\[37\] Zhixuan Li, Hyunse Yoon, Sanghoon Lee, and Weisi Lin. Unveiling the invisible: Reasoning complex occlusions amodally with AURA. In *Int. Conf. Comput. Vis.*, 2025.

\[38\] Yan Zhu, Yuandong Tian, Dimitris Metaxas, and Piotr Dollár. Semantic amodal segmentation. In *IEEE* *Conf. Comput. Vis. Pattern Recog.*, 2017.

\[39\] Lu Qi, Li Jiang, Shu Liu, Xiaoyong Shen, and Jiaya Jia. Amodal instance segmentation with KINS dataset. In *IEEE Conf. Comput. Vis. Pattern Recog.*, 2019.

\[40\] Guanqi Zhan, Chuanxia Zheng, Weidi Xie, and Andrew Zisserman. Amodal ground truth and completion in the wild. In *IEEE Conf. Comput. Vis. Pattern Recog.*, 2024.

\[41\] Muzhi Zhu, Yuzhuo Tian, Hao Chen, Chunluan Zhou, Qingpei Guo, et al. SegAgent: Exploring pixel understanding capabilities in MLLMs by imitating human annotator trajectories. In *IEEE Conf. Comput.* *Vis. Pattern Recog.*, 2025.

\[42\] Wei Liu, Jiaxin Lin, and Rui Chen. Open-source image editing models are zero-shot vision learners. *arXiv* *preprint arXiv:2605.04566*, 2026.

\[43\] Thaddäus Wiedemer, Yuxuan Li, Paul Vicol, Shixiang Shane Gu, Nick Matarese, Kevin Swersky, Been Kim, Priyank Jaini, and Robert Geirhos. Video models are zero-shot learners and reasoners. *arXiv preprint* *arXiv:2509.20328*, 2025.

\[44\] Yushi Hu, Weijia Shi, Xingyu Fu, Dan Roth, Mari Ostendorf, Luke Zettlemoyer, Noah A. Smith, and Ranjay Krishna. Visual sketchpad: Sketching as a visual chain of thought for multimodal language models. In *Adv.* *Neural Inform. Process. Syst.*, 2024.

\[45\] OpenAI. Thinking with images. `https://openai.com/index/thinking-with-images/`, 2025.

\[46\] Yi-Fan Zhang, Xingyu Lu, Shukang Yin, Chaoyou Fu, Wei Chen, et al. Thyme: Think beyond images. In *Int.* *Conf. Learn. Represent.*, 2026.

\[47\] Zirun Guo, Minjie Hong, Feng Zhang, Kai Jia, and Tao Jin. Thinking with programming vision: Towards a unified view for thinking with images. In *IEEE Conf. Comput. Vis. Pattern Recog.*, 2026.

\[48\] Xinhai Hou, Shaoyuan Xu, Manan Biyani, Moyan Li, Jia Liu, et al. CodeV: Code with images for faithful visual reasoning via tool-aware policy optimization. In *IEEE Conf. Comput. Vis. Pattern Recog.*, 2026.

\[49\] Shaofeng Yin, Jiaxin Ge, Zora Zhiruo Wang, Chenyang Wang, Xiuyu Li, Michael J. Black, et al. Vision-as-inverse-graphics agent via interleaved multimodal reasoning. *arXiv preprint arXiv:2601.11109*, 2026.

\[50\] Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. SWE-bench: Can language models resolve real-world GitHub issues? In *Int. Conf. Learn. Represent.*, 2024.

\[51\] Mike A. Merrill, Alexander G. Shaw, Nicholas Carlini, et al. Terminal-Bench: Benchmarking agents on hard, realistic tasks in command line interfaces. *arXiv preprint arXiv:2601.11868*, 2026.

\[52\] Chiyeong Heo, Jaechang Kim, Junhyuk Kwon, Hoyoung Kim, Dongmin Park, Jonghyun Lee, and Jungseul Ok. MMTB: Evaluating terminal agents on multimedia-file tasks. *arXiv preprint arXiv:2605.10966*, 2026.

\[53\] Fisher Yu, Ari Seff, Yinda Zhang, Shuran Song, Thomas Funkhouser, and Jianxiong Xiao. LSUN: Construction 2015.

\[54\] Nobuyuki Otsu. A threshold selection method from gray-level histograms. *IEEE Trans. Syst. Man Cybern.*, 9 (1):62–66, 1979.

of a large-scale image dataset using deep learning with humans in the loop. *arXiv preprint arXiv:1506.03365*,

\[55\] Gunnar Farnebäck. Two-frame motion estimation based on polynomial expansion. In *Proc. Scandinavian* *Conf. Image Analysis*, pages 363–370, 2003.

\[56\] Thomas M. Cover and Joy A. Thomas. *Elements of Information Theory*. Wiley, 2 edition, 2006.

\[57\] Kun Huang, Yifan Wang, Zihan Zhou, Tianjiao Ding, Shenghua Gao, and Yi Ma. Learning to parse wireframes in images of man-made environments. In *Proc. CVPR*, 2018.

\[58\] Yu Xiang, Tanner Schmidt, Venkatraman Narayanan, and Dieter Fox. Posecnn: A convolutional neural network for 6d object pose estimation in cluttered scenes. In *Proc. RSS*, 2018.

\[59\] Tomáš Hodaň, Frank Michel, Eric Brachmann, et al. BOP: Benchmark for 6D object pose estimation. In *Eur.* *Conf. Comput. Vis.*, 2018.

\[60\] Steve Cruz, Will Hutchcroft, Yuguang Li, Naji Khosravan, Ivaylo Boyadzhiev, and Sing Bing Kang. Zillow indoor dataset: Annotated floor plans with 360-degree panoramas and 3d room layouts. In *Proc. CVPR*, 2021.

\[61\] Birgit Pfitzmann, Christoph Auer, Michele Dolfi, Ahmed S. Nassar, and Peter Staar. DocLayNet: A large human-annotated dataset for document-layout segmentation. In *Proc. ACM SIGKDD Conf. Knowledge* *Discovery and Data Mining*, pages 3743–3751, 2022.

\[62\] Pablo F. Alcantarilla, Simon Stent, German Ros, Roberto Arroyo, and Riccardo Gherardi. Street-view change detection with deconvolutional networks. In *Proc. RSS*, 2016.

\[63\] Pierre-Marc Jodoin, Lucia Maddalena, Alfredo Petrosino, and Yi Wang. Extensive benchmark and survey of modeling methods for scene background initialization. *IEEE Trans. Image Process.*, 26(11):5244–5256, 2017.

\[64\] Yang Zou, Jongheon Jeong, Latha Pemula, Dongqing Zhang, and Onkar Dabeer. SPot-the-difference self-supervised pre-training for anomaly detection and segmentation. In *Proc. ECCV*, 2022.

\[65\] Vebjorn Ljosa, Katherine L. Sokolnicki, and Anne E. Carpenter. Annotated high-throughput microscopy image sets for validation. *Nature Methods*, 9(7):637, 2012.

\[66\] Korsuk Sirinukunwattana, Josien P. W. Pluim, et al. Gland segmentation in colon histology images: The glas challenge contest. *Medical Image Analysis*, 35:489–502, 2017.

\[67\] Joerd Staal, Michael D. Abràmoff, Meindert Niemeijer, Max A. Viergever, and Bram van Ginneken. Ridgebased vessel segmentation in color images of the retina. *IEEE Trans. Medical Imaging*, 23(4):501–509, 2004.

\[68\] Vladimír Ulman, Martin Maška, Klas E. G. Magnusson, Olaf Ronneberger, Carsten Haubold, Nathalie Harder, Pavel Matula, Petr Matula, David Svoboda, Miroslav Radojevic, Ihor Smal, Karl Rohr, Joakim Jaldén, Helen M. Blau, Oleh Dzyubachyk, Boudewijn Lelieveldt, Pengdong Xiao, Yuexiang Li, Siu-Yeung Cho, Alexandre C. Dufour, Jean-Christophe Olivo-Marin, Constantino C. Reyes-Aldasoro, José A. Solis-Lemus, Robert Bensch, Thomas Brox, Johannes Stegmaier, Ralf Mikut, Steffen Wolf, Fred A. Hamprecht, Tiago Esteves, Pedro Quelhas, Ömer Demirel, Lars Malmström, Florian Jug, Pavel Tomancak, Erik Meijering, Arrate Muñoz-Barrutia, Michal Kozubek, and Carlos Ortiz-de Solorzano. An objective comparison of cell-tracking algorithms. *Nature Methods*, 14(12):1141–1152, 2017.

\[69\] Harold W. Kuhn. The Hungarian method for the assignment problem. *Naval Research Logistics Quarterly*, 2 (1–2):83–97, 1955.

\[70\] Bradley Efron and Robert J. Tibshirani. *An Introduction to the Bootstrap*. Chapman and Hall/CRC, 1994.

\[71\] Qwen Team. Qwen3.8-Max-0902. `https://www.qwencloud.com/models/qwen3.8-max-0902`, 2026.

\[72\] Z.ai. GLM-5.3-Flash. `https://huggingface.co/zai-org/GLM-5.3-Flash`, 2026.

\[73\] Kimi Team. Kimi K3: Open frontier intelligence. *arXiv preprint arXiv:2607.24653*, 2026.

\[74\] Xiaomi MiMo Team. MiMo-V2.6-Pro-RL. `https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL`, 2026.

\[75\] xAI. Grok 4.7. `https://docs.x.ai/developers/grok-4-7`, 2026.

\[76\] ByteDance Seed. Doubao-Seed-2.1-pro. `https://seed.bytedance.com/en/seed2_1`, 2026.

\[77\] DeepSeek-AI. DeepSeek-V4: Towards highly efficient million-token context intelligence. *arXiv preprint* *arXiv:2606.19348*, 2026.

\[78\] Maurice G. Kendall. A new measure of rank correlation. *Biometrika*, 30(1/2):81–93, 1938.

\[79\] ORTUS AI. RightWayUp: Full-circle image roll estimation with calibrated abstention, 2026. URL https: //github.com/ortusaitech/rightwayup.

\[80\] Zachary Teed and Jia Deng. RAFT: Recurrent all-pairs field transforms for optical flow. In *European* *Conference on Computer Vision*, 2020.

\[81\] Roman Suvorov, Elizaveta Logacheva, Anton Mashikhin, Anastasia Remizova, Arsenii Ashukha, Aleksei Silvestrov, Naejin Kong, Haruka Goka, Kiwoong Park, and Victor Lempitsky. Resolution-robust large mask inpainting with fourier convolutions. In *IEEE Winter Conference on Applications of Computer Vision*, 2022.

\[82\] Marcos V. Conde, Ui-Jin Choi, Maxime Burchi, and Radu Timofte. Swin2SR: Swinv2 transformer for 2022.

compressed image super-resolution and restoration. In *European Conference on Computer Vision Workshops*,

## Footnotes

1Named in honor of David Marr (1945–1980) and his foundational contributions to computer vision.

*nτ*

*i*=1

*k*=1

*τ∈TF*

*τ∈T*
