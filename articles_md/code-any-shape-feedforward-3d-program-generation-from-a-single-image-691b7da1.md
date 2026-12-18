---
title: "Code Any Shape: Feedforward 3D Program Generation from a Single Image"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.11712"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:09:38+00:00"
tags: []
---

# Code Any Shape: Feedforward 3D Program Generation from a Single Image

_Original: https://arxiv.org/pdf/2612.11712_

Zehan Zheng1\* Wei Cao2\* Chenlong Wang1\* Xingrui Wang1 Esther Xu Fei1

Jianwen Xie3 Yaoyao Liu2† Jieneng Chen4† Alan Yuille1†

1Johns Hopkins University 2University of Illinois Urbana-Champaign 3Lambda 4Stanford University

\*Equal contribution †Equal advising

https://dyfcalid.github.io/code-any-shape/

## One Language, Any Shape

## ARCH

architecture & furniture

## ORGA

organic & natural forms

**Feedforward 3D Program Generation**

j **Code-Any-Shape**

vision–language model

W single pass

## INPUT IMAGE

Ð **GeoFunc program** excerpt, 10 of 183 lines

def wheel(r, w, spokes, strakes): rim = gf.cut( gf.cylinder(r, w, rotation=ALONG\_X), \[gf.cylinder(r −0.014, w + 0.02, rotation=ALONG\_X)\] ) parts = \[rim, hub, gf.polar(spoke, spokes, axis=’X’)\]

![Equation 1](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/eq-01.png)

![Figure 1](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-01.png)

*Figure 1. **One language, any shape.** *Left:* shapes from CAS-600K across five domains (mechanical parts, architecture & furniture, household & personal items, equipment & vehicles, and organic & natural forms), all written in one unified general-purpose geometry language, GeoFunc. *Right:* from a single image, Code-Any-Shape writes a GeoFunc program in one pass. Executing the program builds*

the 3D shape, shown from the input view and a novel view.

## Abstract

*Most 3D shapes are represented as meshes or other dense* *formats, which are unstructured and difficult to edit. Code* *offers a compelling alternative: programs express shapes* *as structured, editable compositions of parametric oper-* *ations and can be generated autoregressively by lever-* *aging the priors of large language models.* *However,* *existing image-to-program methods are either restricted* *to mechanical CAD models or rely on iterative render-* *and-compare agents that incur high inference costs.* *To* *bridge this gap, we present* **Code-Any-Shape***, a vision-* *language model that generates image-aligned 3D pro-* *grams in a single forward pass.* *Specifically, we intro-* *duce GeoFunc, a unified general-purpose geometry lan-* *guage, and construct CAS-600K, a large-scale corpus of* *617K image-3D-code triplets spanning 19.8K categories*

*across five domains, alongside the CAS-Bench evaluation* *benchmark. Trained on this data via supervised fine-tuning* *and reinforcement learning with hierarchical execution-* *grounded rewards, Code-Any-Shape demonstrates strong* *visual-geometric alignment.* *Extensive experiments show* *that it surpasses frontier proprietary models in geometric* *accuracy, matches agent-based methods at roughly 200*× *lower cost, and achieves state-of-the-art performance on* *CAS-Bench and three external benchmarks.*

## 1. Introduction

3D content creation has made remarkable strides in recent years. From Large Reconstruction Models (LRMs) \[22\] to generative frameworks like TRELLIS \[6, 72\], it is now possible to synthesize detailed 3D assets from a single image. However, these methods typically output meshes or other

dense formats that lack explicit structural hierarchy, making the resulting geometry difficult to edit or reuse. Meanwhile, code representations have gained growing traction, as much 3D content is authored as programmatic assets, such as CAD programs \[71\], Blender scripts \[4\], or procedural generators \[56\]. These 3D programs express shapes as structured compositions of parametric operations, which are compact and interpretable, enabling intuitive editing via named parameters. Moreover, because programs are inherently text-based, they can be generated autoregressively by leveraging the priors of large language models (LLMs) pretrained on massive code corpora. However, generating such programs directly from images remains challenging. Prior models are confined to narrow domains such as CAD \[10, 31\] or specific procedural object classes \[79\] and materials \[34\]. For general-purpose geometry, existing methods rely on vision-language model (VLM) agents to iteratively render candidate programs, compare them with the target image, and revise the code across multiple rounds \[21, 44, 74\]. Because underlying VLMs lack inherent visual-geometric alignment: a mapping between image depictions, program parameters and operations, and the 3D shape they construct. The agent must re-establish this correspondence from scratch for every object, incurring substantial latency and inference cost \[18, 37\]. Our core insight is to learn this alignment rather than test-time search, shifting the render-and-compare loop from inference into training. Realizing this paradigm requires three key ingredients. First, a unified language: existing geometry code is fragmented across disparate dialects \[5, 30, 46\] while raw Blender scripts are verbose and heavily stateful. Second, diverse program data: current datasets are either restricted to CAD parts \[3, 13, 53, 71\], or rely on limited procedural skeletons and generators \[7, 17, 39\]. Third, verifiable training signals: a deterministic execution environment with geometric feedback for scalable alignment. To address these challenges, we introduce GeoFunc, a lightweight functional geometry language built on Blender, featuring a compact vocabulary and deterministic execution for cross-source standardization. Leveraging this uni-fied representation, we construct CAS-600K and the accompanying evaluation set CAS-Bench by translating public datasets from more than twenty sources and synthesizing data using agents through three different routes. Trained on these large-scale image-3D-code triplets via supervised fine-tuning followed by reinforcement learning with hierarchical execution-grounded rewards, Code-Any-Shape generates aligned programs in a single forward pass. Under single-pass inference, Code-Any-Shape accurately recovers 80.7% shapes within a Chamfer Distance of 0.02, far surpassing the best proprietary model (47.5%) and even outperforming multi-view CAD-specific base-

lines \[13, 31\]. It matches iterative render-and-compare agents at less than 1/200th of the cost and achieves stateof-the-art geometric accuracy on CAS-Bench and three external benchmarks \[11, 17, 77\]. In summary, our contributions are:

- **GeoFunc**. A unified functional geometry language with one vocabulary of 86 words in 11 families spans CAD, mesh and procedural modeling. Functionality, determinism, and canonicalization lead to more consistent training objectives with token efficiency.

- **CAS-600K and CAS-Bench.** 617K image-3D-code triplets verified by execution, translated from 24 public datasets or written by agents. CAS-600K has 386K distinct program skeletons over 19.8K categories in five domains, while CAS-Bench offers a more comprehensive evaluation of diverse 3D program generation.

- **Code-Any-Shape.** A vision-language model maps an image to a GeoFunc program in a single pass. It learns the alignment from paired data and hierarchical rewards, achieving higher geometric accuracy at a lower cost.

## 2. Related Work

**Image-to-3D and Inverse Graphics.** Modern feedforward reconstruction and generative models \[6, 22, 72, 73\] achieve high geometric fidelity across diverse objects—recovering dense meshes, 3D Gaussians, or neural fields. Yet, these outputs remain static and non-parametric, hiding the underlying modeling operations required for editing. Inverse graphics addresses this limitation by inferring explicit structures and parameters via analysis-by-synthesis. But they struggle to scale: optimization-based methods incur heavy per-image computation \[32\], while amortized predictors remain confined to narrow domain-specific languages (DSLs) \[27, 59, 63, 67\], fixed procedural node graphs \[28, 51, 81\], or a few object categories \[79\]. Our approach bridges both lines of work, combining the geometric fidelity of modern 3D generators with the editability and interpretability of programmatic representations.

**Learned 3D Code Generation.** Representing geometry as executable code has gained significant traction in CAD, where recent models synthesize command sequences or scripts from text \[29\], images \[10, 13, 31, 69\], point clouds \[61\], or meshes \[41\]. However, these approaches remain tightly coupled to parametric CAD kernels, limiting their generalization to broader 3D assets. Beyond CAD, research explores procedural representations, such as material graphs from images \[34\] and Blender code for shapes from text \[12, 38\] or point clouds \[7\]. Our method further overcomes domain and modality bottlenecks, directly synthesizing open-domain 3D programs from a single image.

**Geometry Languages and Program Corpora.** Program-

matic 3D representations remain fragmented across CAD dialects \[5, 30, 46\], Blender Python \[4\], and procedural generators such as Infinigen \[56\]. While recent efforts introduce LLM-friendly abstractions — such as Proc- Func \[57\], Scene Language \[80\], Proc3D \[58\], aDSL \[68\], and Sand3D \[42\] — these designs still target specific task paradigms or cover a limited range of general geometric modeling. Concurrently, emerging program corpora \[18, 39, 83\] are scattered across heterogeneous formats, lacking the canonical representation for scalable visual-geometric alignment. The unified GeoFunc and CAS-600K that we propose are designed precisely to bridge this gap.

**Agent and Execution Feedback.** Program execution naturally provides verifiable feedback on syntactic validity and rendered geometry. Recent LLM and VLM agents exploit this signal via inference-time render-and-compare loops for object \[21, 44, 68, 74\] and scene synthesis \[23, 24, 36\]. However, iterative visual refinement incurs substantial latency and API costs, often requiring minutes and dollars per asset \[18, 37\]. Alternatively, execution feedback can serve as verifiable rewards for reinforcement learning \[33, 62, 75, 82\], as explored in 2D vector graphics \[60\], CAD domains \[31\], and non-programmatic 3D generation \[64\]. Building on this paradigm, we design a hierarchical execution-grounded reward mechanism for opendomain 3D programs, effectively shifting the render-and-compare loop from expensive test-time search into training to enable single-pass generation.

## 3. GeoFunc: A Unified Geometry Language

**Program Design.** GeoFunc is a functional geometry language embedded in Python and executed in Blender \[4\]. The program is built from one vocabulary of 86 **words**, each corresponding to a callable function. These words are grouped into 11 **families**, covering operations from CAD features, mesh modification, and procedural modeling (Fig. 2). A typical program consists of three parts: **(a)** named constants that hold the parameters, **(b)** helper functions for steps that are reused, and **(c)** a geometry() entry point that calls them and returns the final shape.

**Functionality.** In GeoFunc, every word is a pure function, and words are composed by explicitly passing returned values to subsequent calls. For example, cut takes a base mesh and a collection of cutting meshes and returns their Boolean difference. Each word returns a new value without modifying its inputs, and its behavior is specified by explicit arguments instead of Blender’s current selection or editing mode. Geometries can be selected based on tags and geometric properties, ensuring effective local editing.

**Canonicalization.** To make these programs consistent as prediction targets, GeoFunc further normalizes every pro-

![Figure 2](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-02.png)

*Figure 2. **GeoFunc at a glance.** *Top*: the vocabulary of 86 words in 11 families, with frequent words over shapes they build. *Bot-* *tom*: The same objects written in other languages, relative to GeoFunc: tokens (dot) and operations (ring), as medians over up to 2,000 objects per source dataset. Marks: native CAD features, organic modeling and stateless operations; ✔yes, G # partly, ✗no.*

gram into a canonical text. Each construct has exactly one spelling, keeping argument order, keyword usage, and number formatting consistent. It helps the model focus on learning the mapping from programs to images and geometry, rather than differences in syntax or stylistic variations. Each word is a fixed composition of Blender operations with every input pinned, which makes execution deterministic.

**Translation.** To incorporate existing program corpora into this execution framework, we translate heterogeneous programs into GeoFunc while preserving named parameters, helper functions, loops, and construction dependencies. We retain only translations that execute successfully and reproduce the source geometry within the prescribed tolerance; programs containing unsupported source operations or failing these checks are excluded.

**Comparison with Other Languages.** Fig. 2 compares GeoFunc with six other languages on the same objects. Under the token-counting protocol of Sand3D \[42\], Geo- Func substantially reduces program length relative to several general-purpose languages and has the lowest median number of operation calls. GeoFunc not only supports CAD features but also provides advanced operations for organic modeling, while maintaining consistent stateless operations to further facilitate model learning.

## 4. CAS-600K and CAS-Bench

**Data sources.** CAS-600K contains 617K image–3D–code triplets, obtained in two ways (Fig. 3, top). *Public data*

![Figure 3](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-03.png)

*Figure 3. **CAS-600K: construction and composition.** *Top:* public programs in 12 source formats are translated into GeoFunc, and agents synthesize new ones along three routes: one program per text prompt, a generator per object family that is then sampled, or one program per image. *Middle:* every program is canonicalized, executed, verified against its source geometry, rendered, screened for duplicates and test-set leakage, and labeled. *Bottom:* the taxonomy (one bar per subdomain, its length growing with the square root of the subdomain’s objects, on a ring of the five domains), the categories of ARCH, ITEM, EQPT and ORGA, each sized by its number of objects, and the distributions of program length and of mesh faces (a 1-in-40 sample).*

![Table 1](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-01.png)

*Table 1. **3D program datasets under one counting protocol.** Skeletons / Generators: distinct program structures among each dataset’s released programs. Categories: the object types each labels or names; part categories are not counted.†One per generator;‡Parentheses represents its curated subset, which is one of our sources.§Object programs only. Bold: largest; underlined: second; /: none.*

*translation* contributes 521K objects: programs from 24 public datasets in 12 formats (listed in Tab. 6), including DeepCAD \[71\], Fusion 360 Gallery \[70\], CADFS \[53\], Zero-to-CAD \[3\], CADEvolve \[13\], BlendNet \[12\], Mesh- Coder \[7\], Articraft \[83\], Infinigen \[56\], RFW-A \[39\] and Sand3D \[42\], are translated into GeoFunc (Sec. 3). *Agentic* *data synthesis* contributes 96K objects along three routes: an agent writes one program per text prompt, one program per image, or a parametric generator per object family that is then sampled. Agent-written programs introduce 11.9K of the 19.8K categories, extending coverage well beyond public code.

**Construction pipeline.** Every program is transformed into the canonical GeoFunc format, which includes normalized dimensions, numeric literals with fixed precision, and a standardized syntax. The program is then executed and verified; it is kept only if its mesh lies within a Chamfer distance of 0.02 of the source geometry. The mesh is rendered from a canonical viewpoint, screened for duplicates and test leakage, and labeled into a 3-level taxonomy (Fig. 3, middle). We hold out 5k items for the validation set and 10k items for the test set (with a fixed 2,000-item subset serving as CAS-Bench), covering various subdomains, categories, and levels of program complexity. We have removed from the training set those training objects whose geometric shapes

![Figure 4](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-04.png)

## Stage II

## RL with hierarchical rewards

j K **programs** Ð **Model**

Tier 0 Ð Ð p ✓ **Validity**

## Pass

Tier 1  Ð **Execution**

## Pass

Tier 2 **Geometry**

## Generated

## Target mesh

Ó **GSPO update**

*Stage I* fine-tunes **Learning the alignment.** Figure 4. Code-Any-Shape on image–program pairs of CAS-600K with a token-level cross-entropy loss. *Stage II* refines it using RL with three gated reward tiers and updates the policy with GSPO.

were nearly identical to those in the test set, and strictly excluded the official test sets from all data sources.

**Taxonomy and statistics.** Each object carries a three-level label of domain, subdomain and category (Fig. 3, bottom). The five domains are mechanical parts (PART), architecture and furniture (ARCH), household and personal items (ITEM), equipment and vehicles (EQPT), and organic and natural forms (ORGA). PART, 60% of the objects, is sub-divided by the Opitz classification \[49\] into rotational, flat, long and cubic parts. The other four domains are subdivided by use into 18 subdomains and 19.8K categories. We characterize complexity through program token length and mesh face count, with medians of 511 tokens and 1.5K faces, respectively. Our CAS-600K also has 386K program skeletons (Tab. 1), significantly higher than the existing comprehensive datasets 3DCodeVerse \[18\] and Sand3D \[42\], demonstrating data diversity across various domains.

## 5. Code-Any-Shape: Learning the Alignment

**Problem formulation.** Given an image I of a shape M⋆, we seek a policy πθ whose program P ∼πθ(· | I) rebuilds the shape when run by the executor E, E(P) ≈M⋆; we call this property visual–geometric alignment. Agents pursue it at test time by rendering E(Pt), comparing it with I    and revising, Pt+1 = A I, Pt, E(Pt) , at a cost that grows with the number of rounds. We instead learn the alignment in two stages (Fig. 4), supervised fine-tuning and RL on the expected reward (Eq. (2)) over the training set D,

J(θ) = E(I,M ⋆)∼D EP ∼πθ(·|I)   R(P) (1) ,

and generate in a single pass.

![Figure 5](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-05.png)

*Figure 5. **Accuracy versus cost** on 20 test items of CAS-Bench (four per domain): F@0.02 against marginal inference cost per object. Shapes give the method, brackets the reasoning effort, and unmarked runs use default settings. The blue line is the Pareto frontier of prior methods, the dashed line Code-Any-Shape’s level. Costs: official API list prices or $1.09 per GPU-hour.*

**Stage I: supervised alignment.** Code-Any-Shape builds on Qwen3.5-4B \[54\], a vision–language model with a vision encoder, a projector and a language model. We fine-tune all of its parameters on the image–program pairs (I, P⋆) of CAS-600K with the token-level cross-entropy LSFT = −P

tlog πθ(p⋆ t| p⋆ \<t, I).

**Stage II: RL with hierarchical rewards.** Supervision scores a prediction by its tokens rather than by the shape it builds, so Stage II maximizes Eq. (1). For each training image, the policy samples K programs, each rewarded through three gated tiers, validity, execution and geometry (Fig. 4):

![Equation 2](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/eq-02.png)

if P is invalid, if E(P) fails, otherwise, where P is invalid if truncated or unparsable, E(P) fails if it errs, times out or is empty, d is the Chamfer distance of E(P) to M⋆, and re = 0.06 \< rg = 0.1, so building nothing earns less than any scored shape. = The geometry score is log-linear in d, through u log(dmax/d)/ log(dmax/dmin), 0 at dmax = 0.3 and 1 at dmin = 0.0025, with a bonus β = 0.1 below the success threshold τ = 0.02:

g(d) = (1 −β) h clip(u, 0, 1) + β 1\[d \< τ\], (3)

where h = 0.5 if the 95th-percentile distance from M⋆to E(P) exceeds 0.25, a missing part, and 1 otherwise. Where

![Table 2](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-02.png)

*Table 2. **Main results on CAS-Bench** (2,000 items; failures count as 0). Exec: programs that execute. Succ.: items within a Chamfer distance of 0.02. F@0.02: F-score at τ = 0.02. IoU-s.: volumetric IoU on a 643grid. The last five columns give the success rate per domain (Sec. 4).∗Rendered in CAD-Coder’s style.†Reads 4 or 8 rendered images (including depth maps for CADEvolve); not ranked (gray). Bold: best; underline: second best.*

a ground-truth program P⋆exists, the length penalty

![Equation 3](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/eq-03.png)

charges only tokens beyond ρ = 1.5 times its length, with λ = 0.1; otherwise ℓ= 0, so the tiers need only a target mesh. We optimize with GSPO \[82\], a sequence-level variant of GRPO \[62\]: a sample’s advantage is its reward minus its group’s mean, and its length-normalized likelihood ratio is clipped per sequence. The execute-and-compare feedback that agents collect for every object at test time is thus spent once, during training.

**Implementation.** Both stages run on 8 NVIDIA A100 GPUs: Stage I for 3 epochs on the 602K training triplets (batch size 32, learning rate 10−5), and Stage II for 200 iterations (batches of 256 images with K = 8 samples, learning rate 10−6). More details are in Sec. C.

## 6. Experiments

We conduct comprehensive experiments to evaluate the performance and potential of our model, Code-Any-Shape. We first illustrate the experiment setup in Sec. 6.1. Sec. 6.2 shows the model performance, while Sec. 6.3 highlights the

![Figure 6](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-06.png)

*Figure 6. **External benchmarks.** Code-Any-Shape against the three strongest prior entries of each benchmark on its headline geometric metric, computed with the benchmark’s own code. Prior entries read each benchmark’s own input; Code-Any-Shape reads one untextured render.‡From the BenchCAD paper.*

efficiency, followed by an ablation study (Sec. 6.4) and application discussion (Sec. 6.5).

### 6.1. Setup

**Benchmarks and metrics.** We evaluate on the 2,000-item subset of CAS-Bench and on three external benchmarks: 3DCodeBench \[17\], CADBench \[11\] and BenchCAD \[77\]. Each predicted program is executed, and its mesh is compared with the ground truth without alignment: both meshes are centered and scaled to a unit longest edge. The primary metric is the success rate (Succ.), the share of items with a Chamfer distance below 0.02. We also report the execution rate (Exec), the F-score \[65\] at 0.02 (F@0.02) and the volumetric IoU on a 643grid (IoU-s.); failures score 0.

**Baselines.** Tab. 2 compares four groups. (1) *Proprietary* *models* (GPT-6 Astra \[48\], GPT-5.6 Sol \[47\], Claude Opus 5.5 \[2\], Claude Fable 5.1 \[1\] and Gemini 4 Argon \[20\]) write Blender Python, their strongest language, in a single turn without tools. (2) *Open-sourced VLMs* (Gemma 4 31B \[19\], Muse Glimmer 30B \[40\], Qwen3.8-27B \[55\] and our base model Qwen3.5-4B \[54\]) do the same with thinking enabled. (3) *Domain code models* (CAD-Coder \[10\], cadrille \[31\] and CADEvolve \[13\]) run their released code; cadrille and CADEvolve, built for multi-view input, solve fewer than 4% of the items from one image, so they receive (4) *3D generators* four and eight ground-truth renders. (TRELLIS \[72\], TRELLIS.2 \[73\] and SAM 3D Objects \[6\]) output only a mesh. Sec. 6.3 adds render-and-compare *agents*: the proprietary models in their vendors’ coding agents, the 3DCodeVerse harness \[18\] and VIGA \[74\].

### 6.2. Main Results

On CAS-Bench (Tab. 2), Code-Any-Shape recovers 80.7% of the shapes from a single image within a Chamfer distance of 0.02 and leads all single-image methods in every domain.

**General-purpose models.** The strongest proprietary model, GPT-6 Astra, succeeds on 47.5% of the items, 33.2 points below Code-Any-Shape (95% CI \[30.9, 35.4\]), although 98.9% of its programs execute: such models write valid code but miss the geometry. Open-sourced VLMs stay below 14%, and Qwen3.5-4B, the model we start from, solves none of the items, so the ability of Code-Any-Shape comes from training on CAS-600K.

**CAD models.** CAD-Coder, the only domain model that works from a single image, reaches 17.6%, and at most 12.3% outside mechanical parts. Given four and eight ground-truth renders, cadrille and CADEvolve still trail Code-Any-Shape by 8.0 and 10.3 points (paired 95% CIs \[5.8, 10.0\] and \[8.1, 12.5\]); they lead only on mechanical parts, their training domain (88.1% and 89.1% vs. 84.9%), and trail by 10 to 32 points elsewhere.

**3D generators.** The best 3D generator, TRELLIS.2, succeeds on 48.6% of the items. Much of this gap is orientation, since generated meshes come in their own frame:

![Table 3](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-03.png)

*Table 3. **Ablations** on CAS-Bench (metrics of Tab. 2). Data: share of the training data used for SFT. BoN: best of 8 samples per item, picked with the ground truth (an oracle; gray, not ranked).*

when every prediction is rotated to the best of 24 axisaligned orientations, an oracle that uses the ground truth, TRELLIS.2 reaches 78.7% and Code-Any-Shape 81.2% (Tab. 9). Code-Any-Shape thus matches the best mesh generator while producing a program (Sec. 6.5).

### 6.3. Cost and External Benchmarks

**Accuracy versus cost.** Fig. 5 compares single passes and agents on 20 subset test items. Rendering and revising helps every proprietary model: GPT-6 Astra improves from 50.8 F@0.02 in a single pass to 73.4 as a coding agent ($0.52 per object) and to 78.5 in Ultra mode ($4.58). Code-Any-Shape scores 80.5 at $0.0027: it is on par with the two GPT-6 Astra agents (7.0 points higher, 95% CI \[−0.3, 15.4\], and 1.9 points higher, \[−4.5, 8.5\]) at 1/197 and 1/1,721 of their cost. Every other run scores 13 to 47 points lower at 9 to 4,367 times the cost. Code-Any-Shape answers in 9 s, the coding agents in 2 to 22 minutes.

**External benchmarks.** On three external leaderboards (Fig. 6; all entries are in Sec. H), Code-Any-Shape reads one untextured render and decodes greedily. On 3DCodeBench, its Chamfer distance is 0.014, against 0.052 for the best entry, which reads four textured views; it does not lead on the three metrics that also score appearance. On the image-to-CAD track of CADBench, its IoU of 0.752 exceeds the best entry’s 0.412 and stays at 0.751 without the 951 items whose design also occurs in our training data. On BenchCAD, whose part families do not overlap our data, its IoU-score of 0.758 exceeds every reported score (at most 0.747), even of models trained on it (0.744).

### 6.4. Ablations and Analysis

**Data scale.** We fine-tune the same model on nested subsets of the training data (Tab. 3). Success rises steadily, from 48.6% with a tenth of the data to 75.1% with all of it. The last doubling still adds 6.8 points, mostly on unseen pro-

![Figure 7](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-07.png)

*Figure 7. **Qualitative comparison** on one test item per domain, against the strongest single-image method of each group of Tab. 2. Each*

![Figure 8](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-08.png)

Code-Any-Shape succeeds on 76.7%, against 91.0% on the others. Fig. 7 shows the qualitative comparison results on the test set, where Code-Any-Shape recovers the precise geometric shapes while other methods struggle or fail.

### 6.5. Applications

A program exposes the parts and parameters that define a *Part structure.* shape (Fig. 8). Parts are read from the program rather than segmented from a mesh: they are the members of its assemblies, named after the variables and functions that build them, such as the drawers, knobs and carcass of the chest. *Editing.* An edit changes a few lines and re-executes the program: a changed dimension propa-

*Figure 8. **Structure and editing.** *Structure:* build steps or parts are read from the program and named after the variables or functions that build them. *Parameter* and *Operation:* an edit changes a value, or rewrites or adds a call; red outlines mark the change.*

gates to everything derived from it (the drawers widen with the chest), and a rewritten or added call changes the design (round holes become slots, the drawers two doors).

## 7. Conclusion

We presented Code-Any-Shape, a vision–language model that generates a 3D program from a single image in one

forward pass, together with GeoFunc, a unified geometry language, and CAS-600K, 617K execution-verified image– 3D–code triplets. Code-Any-Shape surpasses frontier proprietary models and specialized CAD models in geometric accuracy and matches render-and-compare agents at a fraction of their cost: the alignment between images and programs can be learned rather than searched for at test time.

**Limitations.** Code-Any-Shape is trained and evaluated on rendered, untextured images of single objects, and its programs describe geometry only. Long programs and organic shapes remain challenging; photographs, random camera poses, multi-view input, and scenes are left for future work.

## References

\[1\] Anthropic. System card: Claude Fable 5.1 & Claude Mythos `https://www.anthropic.com/claude-` 5.1. fable-5-1-mythos-5-1-system-card, 2026. 7 https:

\[2\] Anthropic. System card: Claude Opus 5.5. //anthropic.com/claude-opus-5-5-system-card, 2026. 7

\[3\] Mohammadmehdi Ataei, Farzaneh Askari, Kamal Rahimi Malekshan, and Pradeep Kumar Jayaraman. Zero-to-cad: Agentic synthesis of interpretable cad programs at millionscale without real data. *arXiv preprint arXiv:2604.24479*, 2026. 2, 4, 15

\[4\] Blender Foundation. Blender: The free and open source 3D creation software. `https://www.blender.org`, 2026. Version 5.0. 2, 3 https :

\[5\] CadQuery contributors. CadQuery. / / github . com / CadQuery / cadquery, 2026. doi:10.5281/zenodo.3955118. 2, 3

\[6\] Xingyu Chen, Fu-Jen Chu, Pierre Gleize, Kevin J Liang, Alexander Sax, Hao Tang, Weiyao Wang, Michelle Guo, Thibaut Hardin, Xiang Li, et al. Sam 3d: 3dfy anything

In *Proceedings of the IEEE/CVF Conference* in images. *on Computer Vision and Pattern Recognition*, pages 7220– 7232, 2026. 1, 2, 7 \[7\] Bingquan Dai, Luo Li, Qihong Tang, Jie Wang, Xinyu Lian, Hao Xu, Minghan Qin, Xudong Xu, Bo Dai, Haoqian Wang, et al. Meshcoder: Llm-powered structured mesh code generation from point clouds. *Advances in Neural Information* *Processing Systems*, 38:8917–8954, 2026. 2, 4, 15 \[8\] Matt Deitke, Ruoshi Liu, Matthew Wallingford, Huong Ngo, Oscar Michel, Aditya Kusupati, Alan Fan, Christian Laforte, Vikram Voleti, Samir Yitzhak Gadre, et al. Objaverse-xl: A universe of 10m+ 3d objects. *Advances in Neural Informa-* *tion Processing Systems*, 36:35799–35813, 2023. 15 \[9\] Matt Deitke, Dustin Schwenk, Jordi Salvador, Luca Weihs, Oscar Michel, Eli VanderBilt, Ludwig Schmidt, Kiana Ehsani, Aniruddha Kembhavi, and Ali Farhadi. Objaverse: In *Proceedings of* A universe of annotated 3d objects. *the IEEE/CVF conference on computer vision and pattern* *recognition*, pages 13142–13153, 2023. 15

\[10\] Anna C Doris, Ferdous Alam, Amin Heyrani Nobari, and Faez Ahmed. Cad-coder: An open-source vision-language

model for computer-aided design code generation. *Journal* *of Mechanical Design*, 148(7):071702, 2026. 2, 7

\[11\] Anna C Doris, Jacob Thomas Sony, Ghadi Nehme, Era Syla, Amin Heyrani Nobari, and Faez Ahmed. Cadbench: A multimodal benchmark for ai-assisted cad program generation. *arXiv preprint arXiv:2605.10873*, 2026. 2, 7, 21

\[12\] Yuhao Du, Shunian Chen, Wenbo Zan, Peizhao Li, Mingxuan Wang, Dingjie Song, Bo Li, Yan Hu, and Benyou Wang. Blenderllm: Training large language models *arXiv* for computer-aided design with self-improvement. *preprint arXiv:2412.14203*, 2024. 2, 4, 15

\[13\] Maksim Elistratov, Marina Barannikov, Gregory Ivanov, Valentin Khrulkov, Anton Konushin, Andrey Kuznetsov, and Dmitrii Zhemchuzhnikov. Cadevolve: Creating realistic cad *arXiv preprint arXiv:2602.16317*, via program evolution. 2026. 2, 4, 7, 15

\[14\] Rubin Fan, Fazhi He, Yuxin Liu, Yupeng Song, Linkun Fan, and Xiaohu Yan. A parametric and feature-based cad dataset to support human-computer interaction for advanced 3d shape learning. *Integrated Computer-Aided Engineering*, 32(1):75–96, 2025. 15

\[15\] FreeCAD community. FreeCAD-library: A library of parts `https://github.com/FreeCAD/` for FreeCAD. FreeCAD-library, 2026. 15

\[16\] David Fresacher and Klaus Diepold. Codecad: A parametric cad dataset for programmatic 3d model generation. In *Pro-* *ceedings of the 32nd ACM SIGKDD Conference on Knowl-* *edge Discovery and Data Mining V. 2*, pages 8847–8857, 2026. 15

\[17\] Yipeng Gao, Lei Shu, Genzhi Ye, Xi Xiong, Ameesh Makadia, Meiqi Guo, Laurent Itti, and Jindong Chen. 3dcodebench: Benchmarking agentic procedural 3d modeling via code. *arXiv preprint arXiv:2606.01057*, 2026. 2, 4, 7, 21

\[18\] Yipeng Gao, Ziyao Zeng, Jinfa Huang, Yijiang Li, Haolin Xiong, Wang Qin, Xinlei Yu, Youheng Yao, Jie Zhang, Kun- Yu Lin, et al. 3dcodeverse: Exploring 3d worlds as code.

*arXiv preprint arXiv:2610.22341*, 2026. 2, 3, 4, 5, 7, 19

\[19\] Gemma Team. Gemma 4 technical report. *arXiv preprint* *arXiv:2607.02770*, 2026. 7

\[20\] Google DeepMind. Gemini 4 Argon model card. https: / / deepmind . google / models / model - cards / gemini-4-argon/, 2026. 7

\[21\] Guangzhao He, Rundong Luo, Wei-Chiu Ma, and Hadar Averbuch-Elor. Thinking in blender: Staged executable inverse graphics with vision-language models. *arXiv preprint* *arXiv:2606.02580*, 2026. 2, 3

\[22\] Yicong Hong, Kai Zhang, Jiuxiang Gu, Sai Bi, Yang Zhou, Difan Liu, Feng Liu, Kalyan Sunkavalli, Trung Bui, and Hao Tan. Lrm: Large reconstruction model for single image to 3d. In *International Conference on Learning Representa-* *tions*, pages 50678–50702, 2024. 1, 2

\[23\] Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A Ross, Cordelia Schmid, and Alireza Fathi. Scenecraft: An llm agent for synthesizing 3d scenes as blender code. In *ICML*, pages 19252–19282, 2024. 3

\[24\] Ian Huang, Guandao Yang, and Leonidas Guibas. Blenderalchemy: Editing 3d graphics with vision-language models.

In *European Conference on Computer Vision*, pages 297– 314. Springer, 2024. 3

\[25\] Jacob Jennings. CadQuarry. `https://huggingface.` `co/datasets/jacobjennings/cadquarry`, 2026.

\[26\] Benjamin Jones, Dalton Hildreth, Duowen Chen, Ilya Baran, Vladimir G Kim, and Adriana Schulz. Automate: A dataset and learning approach for automatic mating of cad assemblies. *ACM Transactions on Graphics (TOG)*, 40(6):1–18, 2021. 15

\[27\] R Kenny Jones, Theresa Barton, Xianghao Xu, Kai Wang, Ellen Jiang, Paul Guerrero, Niloy J Mitra, and Daniel Ritchie. Shapeassembly: Learning to generate programs for 3d shape structure synthesis. *ACM Transactions on Graphics* *(TOG)*, 39(6):1–20, 2020. 2

\[28\] R Kenny Jones, Paul Guerrero, Niloy J Mitra, and Daniel Ritchie. Shapecoder: Discovering abstractions for visual programs from unstructured primitives. *ACM Transactions* *on Graphics (TOG)*, 42(4):1–17, 2023. 2

\[29\] Mohammad S Khan, Sankalp Sinha, Talha U Sheikh, Didier Stricker, Sk A Ali, and Muhammad Z Afzal. Text2cad: Generating sequential cad designs from beginner-to-expert level text prompts. *Advances in Neural Information Processing* *Systems*, 37:7552–7579, 2024. 2

\[30\] Marius Kintel. OpenSCAD: The programmers solid 3D CAD modeller. `https://openscad.org`, 2026. 2, 3

\[31\] Maksim Kolodiazhnyi, Denis Tarasov, Dmitrii Zhemchuzhnikov, Alexander Nikulin, Ilya Zisman, Anna Vorontsova, Anton Konushin, Vladislav Kurenkov, and Danila Rukhovich. cadrille: Multi-modal cad recon*arXiv preprint* struction with reinforcement learning. *arXiv:2505.22914*, 2025. 2, 3, 7

\[32\] Tejas D Kulkarni, Pushmeet Kohli, Joshua B Tenenbaum, and Vikash Mansinghka. Picture: A probabilistic programming language for scene perception. In *2015 IEEE Confer-*

*ence on Computer Vision and Pattern Recognition (CVPR)*, pages 4390–4399, 2015. 2

\[33\] Hung Le, Yue Wang, Akhilesh Deepak Gotmare, Silvio Savarese, and Steven Chu Hong Hoi. Coderl: Mastering code generation through pretrained models and deep reinforcement learning. *Advances in Neural Information Pro-* *cessing Systems*, 35:21314–21328, 2022. 3

\[34\] Beichen Li, Rundi Wu, Armando Solar-Lezama, Changxi Zheng, Liang Shi, Bernd Bickel, and Wojciech Matusik. Vlmaterial: Procedural material generation with large visionlanguage models. In *International Conference on Learning* *Representations*, pages 33790–33810, 2025. 2

\[35\] Jiahao Li, Qingwang Zhang, Qiuyu Chen, Guozhan Qiu, Yunzhong Lou, and Xiangdong Zhou. Towards highfidelity cad generation via llm-driven program generation *arXiv preprint* and text-based b-rep primitive grounding. *arXiv:2603.11831*, 2026. 15

\[36\] Xirui Li, Peng Shi, Mingwen Dong, Sheng Zhang, Zhuoyan Xu, Dongkyu Lee, Shuaichen Chang, Yi Xiang, Lin Pan, and Jiarong Jiang. Lego-anything: Coding agents for 3d scene reconstruction. *arXiv preprint arXiv:2609.36380*, 2026. 3

\[37\] Ling Liu, Bingchen Gong, Amal Dev Parakkat, and Maks Ovsjanikov. 3dharnessbench: Probing agentic 3d-to-code capabilities of frontier vision-language models. *arXiv preprint* *arXiv:2609.06535*, 2026. 2, 3

\[38\] Rachel K Luu and Markus J Buehler. Bioinspired123d: generative 3d modeling system for bioinspired structures. *AI for* *Science*, 2(2):025004, 2026. 2, 15

\[39\] Yuanbo Lyu, Changjian Pan, Saining Zhang, Yi Yang, Peishuo Li, Zhiheng Li, Jialu Liu, Junhao Chen, Jiawei Weng, Yupeng Gao, et al. Rfw-a: Agentic procedural generation of 400k articulated assets over 500 categories. *arXiv* *preprint arXiv:2610.40333*, 2026. 2, 3, 4, 15

\[40\] Muse Glimmer team. Muse Glimmer 30B: An on-device agentic model. *arXiv preprint arXiv:2610.24628*, 2026. 7

\[41\] Ghadi Nehme, Eamon Whalen, and Faez Ahmed. Cadfit: Precise mesh-to-cad program generation with hybrid optimization. *arXiv preprint arXiv:2605.01171*, 2026. 2

\[42\] Thibault Neveu and Andr ́ea Loy. sand3d, 2026. Version 1.6.3. 3, 4, 5, 13, 15

\[43\] Ke Niu, Haiyang Yu, Zhuofan Chen, Zhengtao Yao, Weitao Jia, Xiaodong Ge, Jingqun Tang, Benlei Cui, Bin Li, and Xiangyang Xue. Cme-cad: Heterogeneous collaborative multi-expert reinforcement learning for cad code generation. In *Proceedings of the IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition*, pages 39272–39281, 2026. 15

\[44\] Nimra Noor, Muhammad Bilal, Abdullah Hussain, and Hassan Baig. Nova3d: Code-native generation of programmable 3d assets. *arXiv preprint arXiv:2607.22738*, 2026. 2, 3 https://

\[45\] NVIDIA. NVIDIA SimReady Assets. `huggingface.co/datasets/nvidia/simready-` assets, 2026. 15 `https://cad.onshape.`

\[46\] Onshape. FeatureScript. `com/FsDoc/`, 2026. 2, 3 https :

\[47\] OpenAI. GPT-5.6 system card. //deploymentsafety.openai.com/gpt- 5- 6,

2026. 7 https : / /

\[48\] OpenAI. GPT-6 Astra system card. `deploymentsafety.openai.com/gpt-6-astra`, 2026. 7

\[49\] Herwart Opitz. *A Classification System to Describe Work-* *pieces*. Pergamon Press, Oxford, 1970. 5, 14

\[50\] Maxime Oquab, Timoth ́ee Darcet, Th ́eo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, et al. Dinov2: Learning robust visual features without supervision. *arXiv preprint arXiv:2304.07193*, 2023. 24

\[51\] Ofek Pearl, Itai Lang, Yuhua Hu, Raymond A Yeh, and Rana Hanocka. Geocode: Interpretable shape programs. In *Com-* *puter Graphics Forum*, page e15276. Wiley Online Library, 2025. 2

\[52\] Dustin Podell, Zion English, Kyle Lacey, Andreas Blattmann, Tim Dockhorn, Jonas M ̈uller, Joe Penna, and Robin Rombach. Sdxl: Improving latent diffusion models for high-resolution image synthesis. In *International Confer-* *ence on Learning Representations*, pages 1862–1874, 2024.

\[53\] Vladislav Pyatov, Gleb Bobrovskikh, Saveliy Galochkin, Nikita Boldyrev, Oleg Voynov, Alexander Filippov, Gonzalo Ferrer, Peter Wonka, and Evgeny Burnaev. Cadfs: A big cad program dataset and framework for computer*arXiv preprint* aided design with large language models. *arXiv:2605.01925*, 2026. 2, 4, 15

\[54\] Qwen Team. Qwen3.5: Towards native multimodal agents.

`https://qwen.ai/blog?id=qwen3.5`, 2026. 5, 7,

\[55\] Qwen Team. Qwen3.8-Max: A new bar for coding and `https://qwen.ai/blog?id=qwen3.8`, cowork. 2026. 7, 16

\[56\] Alexander Raistrick, Lahav Lipson, Zeyu Ma, Lingjie Mei, Mingzhe Wang, Yiming Zuo, Karhan Kayan, Hongyu Wen, Beining Han, Yihan Wang, et al. Infinite photorealistic In *2023 IEEE/CVF* worlds using procedural generation. *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 12630–12641. IEEE, 2023. 2, 3, 4, 15

\[57\] Alexander Raistrick, Karhan Kayan, Jack Nugent, David Yan, Lingjie Mei, Meenal Parakh, Hongyu Wen, Dylan Li, Yiming Zuo, Erich Liang, et al. Procfunc: Function-oriented abstractions for procedural 3d generation in python. *arXiv* *preprint arXiv:2604.26943*, 2026. 3, 13

\[58\] Fadlullah Raji, Stefano Petrangeli, Matheus Gadelha, Yu Shen, Uttaran Bhattacharya, and Gang Wu. Proc3d: Procedural 3d generation and parametric editing of 3d shapes with *arXiv preprint arXiv:2601.12234*, large language models. 2026. 3

\[59\] Daniel Ritchie, Anna Thomas, Pat Hanrahan, and Noah Goodman. Neurally-guided procedural models: Amortized inference for procedural graphics programs using neural networks. *Advances in neural information processing systems*, 29, 2016. 2

\[60\] Juan Rodriguez, Haotian Zhang, Abhay Puri, Rishav Pramanik, Aarash Feizi, Pascal Wichmann, Arnab Mondal, Mohammad R Samsami, Rabiul Awal, Perouz Taslakian, et al.

Rendering-aware reinforcement learning for vector graphics generation. *Advances in Neural Information Processing Sys-* *tems*, 38:60496–60534, 2026. 3

\[61\] Danila Rukhovich, Elona Dupont, Dimitrios Mallis, Kseniya Cherenkova, Anis Kacem, and Djamila Aouada. Cad-recode: Reverse engineering cad code from point clouds. In *2025* *IEEE/CVF International Conference on Computer Vision* *(ICCV)*, pages 9801–9811. IEEE, 2025. 2

\[62\] Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, YK Li, Yang Wu, et al. Deepseekmath: Pushing the limits of mathematical reasoning in open language models. *arXiv preprint* *arXiv:2402.03300*, 2024. 3, 6

\[63\] Gopal Sharma, Rishabh Goyal, Difan Liu, Evangelos Kalogerakis, and Subhransu Maji. Csgnet: Neural shape In *Proceedings of* parser for constructive solid geometry. *the IEEE conference on computer vision and pattern recog-* *nition*, pages 5515–5523, 2018. 2

\[64\] Yiwen Tang, Zoey Guo, Kaixin Zhu, Ray Zhang, Qizhi Chen, Dongzhi Jiang, Junli Liu, Bohan Zeng, Haoming Song, Delin Qu, et al. Are we ready for rl in text-to-3d

generation? a progressive investigation. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 3197–3207, 2026. 3

\[65\] Maxim Tatarchenko, Stephan R Richter, Ren ́e Ranftl, Zhuwen Li, Vladlen Koltun, and Thomas Brox. What do single-view 3d reconstruction networks learn? In *recognition (CVPR)*, pages 3400–3409. IEEE, 2019. 7

\[66\] Thingiverse. Thingiverse: The community for open hardware. `https://www.thingiverse.com`, 2026. 15

\[67\] Yonglong Tian, Andrew Luo, Xingyuan Sun, Kevin Ellis, William T Freeman, Joshua B Tenenbaum, and Jiajun Wu. *arXiv* Learning to infer and execute 3d shape programs. *preprint arXiv:1901.02875*, 2019. 2

\[68\] Rui-Huan Wang, Si-Tong Wei, Jia-Qi He, Heng-Yi Wei, Baoquan Chen, and Peng-Shuai Wang. adsl: Agentic 3d *arXiv preprint* creation via joint agent-program design. *arXiv:2608.17975*, 2026. 3

\[69\] Yinghui Wang, Xinyu Zhang, and Peng Du. Gacocad: Geometry-augmented and conciseness-optimized cad *arXiv preprint* model generation from single image. *arXiv:2510.17157*, 2025. 2

\[70\] Karl DD Willis, Yewen Pu, Jieliang Luo, Hang Chu, Tao Du, Joseph G Lambourne, Armando Solar-Lezama, and Wojciech Matusik. Fusion 360 gallery: A dataset and environment for programmatic cad construction from human design sequences. *ACM Transactions on Graphics (TOG)*, 40(4): 1–24, 2021. 4, 15

\[71\] Rundi Wu, Chang Xiao, and Changxi Zheng. Deepcad: A deep generative network for computer-aided design models. In *2021 IEEE/CVF International Conference on Computer* *Vision (ICCV)*, pages 6752–6762. IEEE, 2021. 2, 4, 15

\[72\] Jianfeng Xiang, Zelong Lv, Sicheng Xu, Yu Deng, Ruicheng Wang, Bowen Zhang, Dong Chen, Xin Tong, and Jiaolong Yang. Structured 3d latents for scalable and versatile 3d generation. In *2025 IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition (CVPR)*, pages 21469–21480.

## 2019 IEEE/CVF conference on computer vision and pattern

IEEE, 2025. 1, 2, 7

\[73\] Jianfeng Xiang, Xiaoxue Chen, Sicheng Xu, Ruicheng Wang, Zelong Lv, Yu Deng, Hongyuan Zhu, Yue Dong, Hao Zhao, Nicholas Jing Yuan, et al. Native and compact structured latents for 3d generation. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 14419–14429, 2026. 2, 7

\[74\] Shaofeng Yin, Jiaxin Ge, Zora Zhiruo Wang, Chenyang Wang, Xiuyu Li, Michael J Black, Trevor Darrell, Angjoo Kanazawa, and Haiwen Feng. Vision-as-inverse-graphics In *European* agent via interleaved multimodal reasoning. *Conference on Computer Vision*, pages 557–575. Springer, 2026. 2, 3, 7, 19

\[75\] Qiying Yu, Zheng Zhang, Ruofei Zhu, Yufeng Yuan, Xiaochen Zuo, Yu Yue, Weinan Dai, Tiantian Fan, Gaohong Liu, Lingjun Liu, et al. Dapo: An open-source llm reinforcement learning system at scale. *Advances in Neural Informa-* *tion Processing Systems*, 38:113222–113244, 2026. 3

\[76\] Jizong Zhan. Fllumaone: A code-native multimodal cad dataset with executable programs and kernel-validated feature histories. *arXiv preprint arXiv:2606.17696*, 2026. 15

\[77\] Haozhe Zhang, Kaichen Liu, Miaomiao Chen, Lei Li, Shaojie Yang, Cheng Peng, and Hanjie Chen. Benchcad: A comprehensive, industry-standard benchmark for programmatic cad. *arXiv preprint arXiv:2605.10865*, 2026. 2, 7, 21

\[78\] Lvmin Zhang, Anyi Rao, and Maneesh Agrawala. Adding conditional control to text-to-image diffusion models. In *sion (ICCV)*, pages 3813–3824. IEEE, 2023. 24

\[79\] Xinyi Zhang, Daoyi Gao, Naiqi Li, and Angela Dai. Procgen3d: Learning neural procedural graph represen*arXiv preprint* tations for image-to-3d reconstruction. *arXiv:2511.07142*, 2025. 2

\[80\] Yunzhi Zhang, Zizhang Li, Matt Zhou, Shangzhe Wu, and Jiajun Wu. The scene language: Representing scenes with programs, words, and embeddings. In *2025 IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition (CVPR)*, pages 24625–24634. IEEE, 2025. 3

\[81\] Wang Zhao, Yan-Pei Cao, Jiale Xu, Yuejiang Dong, and Ying Shan. Di-pcg: Diffusion-based efficient inverse procedural content generation for high-quality 3d asset creation. In *2025 IEEE/CVF Conference on Computer Vision and Pat-* *tern Recognition (CVPR)*, pages 11061–11072. IEEE, 2025.

\[82\] Chujie Zheng, Shixuan Liu, Mingze Li, Xiong-Hui Chen, Bowen Yu, Chang Gao, Kai Dang, Yuqiong Liu, Rui Men, An Yang, Jingren Zhou, and Junyang Lin. Group sequence policy optimization. *arXiv preprint arXiv:2507.18071*, 2025. 3, 6, 15

\[83\] Matt Zhou, Ruining Li, Xiaoyang Lyu, Zhaomou Song, Zhening Huang, Chuanxia Zheng, Christian Rupprecht, Andrea Vedaldi, and Shangzhe Wu. Articraft: An agentic system for scalable articulated 3d asset generation. *arXiv* *preprint arXiv:2605.15187*, 2026. 3, 4, 15

## 2023 IEEE/CVF International Conference on Computer Vi-

**Code Any Shape: Feedforward 3D Program Generation from a Single Image**

Supplementary Material

Sections A to C detail GeoFunc, CAS-600K and the train-

ing, inference and prompts of Code-Any-Shape. Section D

shows that success grows log-linearly with the training data,

while the gains from larger base models shrink above 4B

parameters. Sections E to G define CAS-Bench and its

metrics, and add quantitative and qualitative results on it:

Code-Any-Shape leads every single-image method at ev-

ery distance threshold, and RL helps most on long pro-

grams and on program structures unseen in training. Sec-

tion H gives the full results on the three external bench-

marks, where Code-Any-Shape ranks first on each. The

ablations (Sec. I) show that CAD data also help the other

domains, that GeoFunc outperforms Blender Python as

the output language, and that RL needs geometric feed-

back. Section J transfers Code-Any-Shape to color images

with a small amount of data. Finally, Sec. K shows that

Code-Any-Shape does not rely on memorization or retrieval

of training shapes but achieves reasonable generalization.

## Contents

A. GeoFunc . . . . . . . . . . . . . . . . . . . . . . 13

B. CAS-600K . . . . . . . . . . . . . . . . . . . . 13

C. Implementation Details . . . . . . . . . . . . . .

D. Data and Model Scaling . . . . . . . . . . . . . .

E. CAS-Bench and Evaluation Protocol . . . . . . . F. Additional Results on CAS-Bench . . . . . . . .

G. More Qualitative Results . . . . . . . . . . . . .

H. External Benchmarks . . . . . . . . . . . . . . . I. Additional Ablations . . . . . . . . . . . . . . . J. Transfer to Color Images . . . . . . . . . . . . .

K. Generalization . . . . . . . . . . . . . . . . . . .

## A. GeoFunc

**Programs and values.** A GeoFunc program is Python text

without imports: named constants, then helper functions,

then a single geometry() function without arguments

that returns a mesh or a group of parts. It may use the words

of the vocabulary (gf.\<word\>), the selector namespace

gf.sel, math, vector and matrix values and a restricted

set of Python built-ins; a linter rejects everything else before

execution. Values have seven types: *profiles* (2D segments

and closed loops in a sketch plane), *paths* (3D curves),

*meshes*, *groups* (parts that are not fused), *selectors* (lazy

predicates over faces, edges or vertices, evaluated by the

operation that consumes them and free of element indices),

*fields* (lazy per-element expressions) and *textures*. Tab. 4

lists the vocabulary. Expressiveness is layered: most pro-

grams need only the base words; further layers add field and

node-level operations, numerical access to vertices, and, as

guarded low-level access, mesh edits inside gf.island

and generic modifiers through gf.modify.

**Canonical form.** One normalizer defines the canonical

text, and every training program is a fixed point of it:

dimensions are positional and options are keywords, de-

fault values are omitted, placements are written with at,

rotation and scale, numbers carry at most four dec-

imals, angles are in radians, and a canonical printer fixes

the layout. The structure of the source is kept (named con-

stants, loops, helper functions and parametric parts), and a

construct is never replaced by a literal table of its evaluated

result.

**Execution.** Each word is a fixed composition of Blender

operations (Geometry Nodes, modifiers, mesh operators

and primitives) with every input pinned, so nothing is inher-

ited from Blender’s defaults; CAD words such as fillet,

chamfer, shell and loft are fixed algorithms on

meshes. The executor resets Blender before each program,

seeds every random generator from the program’s key and

runs single-threaded in a sandbox, under one runtime pro-

file for training and evaluation. A word that cannot build

its result exactly raises an error instead of approximating it.

Every program can be exported as a self-contained Blender

Python file.

**Language comparison.** Tab. 5 gives the numbers behind

Fig. 2 (bottom). For each language we take the datasets

whose own programs exist for objects of CAS-600K and

compare the two programs of the same object, for up to

2,000 objects per dataset. Tokens are counted as Sand3D

counts them \[42\] (the o200k base tokenizer, code only), and

operations are the calls a program makes. Both are counted

on the geometry of the other program: materials, joints,

scene setup and export, which have no counterpart in Ge-

oFunc, are removed first. The marks mean: *CAD*, sketch-

based solids with fillets, chamfers, shells and holes as oper-

ations; *organic*, noise, displacement, scattering, field-driven

deformation and subdivision; *stateless*, every operation re-

turns a new value, with no selection, mode or context state.

ProcFunc \[57\] is not a row because no programs of the same

objects exist in it.

**B. CAS-600K**

**Sources.** Tab. 6 lists the 24 public datasets and the three

agentic routes. Large CAD corpora are capped and curated

Family # Words

line, arc, circle, rect, polygon, superellipse, ellipse, spline, text,

2-D profiles 15 round corners, offset2d, union2d, cut2d, intersect2d, buffer2d bezier, qbezier, helix, spiral

3-D paths 4 solid, lathe, sweep, tube, loft, fill, fill grid, hole

Profile to solid 8 box, cylinder, cone, sphere, icosphere, torus, grid, mesh, circle ring, isosurface

Primitives 10 place, assembly, union, cut, intersect, hull, weld, flip, mirror, array, polar,

Combine, repeat 13 instances, scatter fillet, bevel, chamfer, shell, thicken

Edges, shells 5 subsurf, bend, taper, twist, curve deform, remesh, smooth, displace, ripple, blend,

Modifiers 11 triangulate attr, delete, extrude, bisect, subdivide, bridge, parts, scale elements, orient

Mesh edits 9 bounds, count, distance2d, loops2d

Queries 4 deform, noise

Fields, noise 2 vertices, with vertices, raycast, island, modify

Low-level access 5

Selectors (gf.sel) all, tag, role, seam, between, parallel, perpendicular, normal, extreme, sharp, 16 circular, boundary, loose, grow, edges of, where

Table 4. **The GeoFunc vocabulary:** the 86 words in the 11 families of the language reference, all of which occur in CAS-600K, and the

predicates of the selector namespace, which are not counted as words. Fig. 2 draws queries and low-level access as one card.

![Table 5](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-04.png)

Table 5. **Language comparison on the same objects** (the numbers behind Fig. 2, bottom). Tokens and operations of the other language’s

program relative to the GeoFunc program of the same object: median \[quartiles\] over the objects. Marks as in Fig. 2.

before translation, so that no single source dominates the

parts. In the agentic routes, a coding agent writes one pro-

gram per text prompt (text to program), a parametric gener-

ator per object family described in a text prompt, sampled

into many objects (text to generator), or one program per

reference image (image to program). The agents are a mix

of GPT-6 Astra, Claude Opus 5.5 and Claude Fable 5.1.

**Verification and rendering.** A translated or agent-written

program is kept only if it is canonical, executes and repro-

duces its source geometry: the Chamfer distance between

its mesh and the source mesh, both normalized to a unit

box, must be below 0.02. Over the corpus, the median dis-

tance is 0.0015 and the 99th percentile 0.0073. Each mesh

is rendered as a 518 × 518 untextured image from one fixed

viewpoint (azimuth 315◦, elevation 35◦).

**Taxonomy.** The five domains split into 22 subdomains: the

four Opitz classes of mechanical parts \[49\], with 27 part

types computed from the mesh, and 18 subdomains by use

for the other domains, with 19.8K categories. Labels come

from source metadata and rules where these exist and from

a vision–language model for the remaining objects.

**Counting protocol of Tab.** 1. Every dataset, ours included,

is counted on its released programs by the same rules. A

skeleton is a program with its numbers, strings and own

names masked and its repetitions collapsed. A paramet-

ric generator counts once with all its samples: CADEvolve

by its 7,945 released generators, MeshCoder by its 42, and

3DCodeBench and RFW-A by one generator per category;

the samples of these generators in CAS-600K are counted

the same way. For Zero-to-CAD, the table gives the full

release and, in parentheses, its curated release of 100K pro-

grams, which is the part we translate. 3DCodeVerse is

counted on its 159K object programs; its other rows hold

shaders, web pages and agent logs. Each object is placed

in one of the five domains by our label of the same object

where we translate it, otherwise by its release’s own labels,

names or groups, and by hand for the 105 object and family

names that none of these place; a skeleton found in several

domains counts once, in the domain that holds most of its

programs, so the domain columns add up to All, apart from

![Table 6](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-05.png)

**Sources of CAS-600K.**

Table 6. Objects after translation, verification and screening (train, validation and test); Test: objects in

CAS-Bench. Domains that hold at least 5% of a source’s objects are listed. Objaverse, SimReady, AutoMate and part of Articraft en-

ter through the programs that Sand3D released for their objects.

rounding. Categories are the object types that each release

labels or names; Sand3D and CAS-600K are labeled on our

taxonomy.

**Licenses.** Every object translated from a public dataset

keeps the license of its source, and 7.9% of all objects carry

a non-commercial license; the objects of our agentic routes

are released under CC BY 4.0.

## C. Implementation Details

**Supervised fine-tuning.** We fine-tune every parameter

of Qwen3.5-4B (language model, projector and vision en-

coder) for 3 epochs on the 602,431 training triplets (477M

target tokens, 56,478 steps of 32 samples). The input is one

518×518 image and the target the canonical program, of at

most 9,856 tokens. We use AdamW (β1 = 0.9, β2 = 0.95,

weight decay 0.1) with a learning rate of 10−5, 3% warm-

up, cosine decay and gradient clipping at 1.0, in bfloat16.

Training takes about one day on 8 NVIDIA A100 GPUs.

**Reinforcement learning.** RL starts from the fine-tuned

model and updates all parameters with GSPO \[82\] for 200 Each iteration samples K = 8 programs for

iterations.

each of 256 training images, so that 51,200 training images

are used once. The sampled programs run in sandboxed

Blender workers and are rewarded by Eqs. (2) to (4), with d

the Chamfer distance of Eq. (5) and the missing-part check

on the 95th percentile of δ(x, T) over x ∈Q⋆; the length

penalty applies from the first iteration. The weight λ = 0.1

is small next to the reward span 1 −rg = 0.9 of scored

shapes, and up to 2.1 times the length of P⋆the penalty

does not exceed the margin rg −re = 0.04, so in general

the tiers keep their order (Sec. 5). Only longer programs can

score below a short failing program (if their shape is far off)

or below an invalid output (if they fail), which also discour-

ages looping outputs. A sample’s advantage is its reward

minus the mean reward of its group, without division by the

standard deviation, and groups whose samples all receive

the same reward are dropped. The policy is updated in mini-

batches of 128 samples with a learning rate of 10−6, which

follows a cosine schedule down to 5×10−7after 3 warm-up

iterations, on 8 NVIDIA A100 GPUs. Length-normalized

sequence ratios are clipped to \[1−3×10−4, 1+4×10−4\],

with a dual clip at 3 for negative advantages; truncated im-

portance weights, capped at 2, correct for the difference be-

tween the sampling engine and the trainer, and no KL term

is used.

**Inference.** Code-Any-Shape decodes at temperature 0.2

with top-p 0.95 and at most 12,288 new tokens, and its re-

sults on CAS-Bench average two such decodes per item.

The external benchmarks and all rendered examples use

one greedy decode, which gives the same success rate on

CAS-Bench (difference 0.1 points, 95% CI \[−0.8, 0.9\]).

Generation takes 5.7 s per object on the 2,000-item sub-

set on average (median 3.2 s) on one RTX 6000 Ada GPU,

served one request at a time.

**Prompts.** SFT, RL and inference use the same prompts,

with the image before the user prompt:

**System prompt:** *You convert a single image of an object into GeoFunc*

*Python that builds it. Output only the code.*

**User prompt:** ⟨image⟩*Reconstruct this object as GeoFunc Python.*

## D. Data and Model Scaling

We retrain the SFT stage of Sec. C on less training data and

on other base models (Fig. 9). The reference is the SFT

model of Tab. 3; like it, every model is scored on the 2,000-

item subset of CAS-Bench (Sec. E). Differences between

two models are paired per item and given with 95% con-

fidence intervals from the normal approximation; as every

setting is trained once, they do not cover the variation be-

tween training runs.

**Training data.** Figure 9 (top) extends the data rows of

Tab. 3 to seven nested subsets, from 1% of the training

programs to all of them; each subset keeps the shares of

sources, domains, subdomains and program lengths of the

whole, and each run trains for three epochs over its subset.

Success grows about linearly in the logarithm of the data, by

8.6 points per doubling on average, and every step is signif-

icant on paired items (exact McNemar test, p \< 10−12); the

last step, from half of the data to all of it, adds the least (6.8

points, Sec. 6.4). The validation loss follows a power law

in the number N of training programs, L ∝N−0.158, with

no floor that a fit can resolve: fitted to the runs on 1–50%

of the data, the law predicts the loss of the full run within

0.0003.

75.1

68.3

60.6

48.6

38.4

29.9

19.5

2.5

Share of the 602,431 training programs (%, log scale)

![Figure 9](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-09.png)

Figure 9. **Scaling the SFT stage**: success rate on the 2,000-item

subset of CAS-Bench against the share of the training programs

for Qwen3.5-4B (top) and against the size of the base model with

all training programs (bottom); error bars: 95% Wilson intervals.

Filled marker: the SFT model of Tab. 3, the same model in both

panels. Bottom: a saturating power law in the number of parame-

ters fitted to the four Qwen3.5 sizes (shaded: 95% bootstrap band),

dashed beyond them; Qwen3.8-27B is a newer generation.

**Base model.** Figure 9 (bottom) trains the same programs in

the same order on three other sizes of Qwen3.5 \[54\] and on

Qwen3.8-27B \[55\], a newer generation with the same tok-

enizer, which we train on 8 NVIDIA B200 GPUs. Within

Qwen3.5 the gains shrink above 4B: success rises by 7.7

points from 0.8B to 2B and by 5.4 points from 2B to 4B,

but by only 1.5 points from 4B to 9B (95% CI \[−0.2, 3.1\]),

while training takes 2.3 times as long (48.8 instead of 21.3

hours on the same 8 A100 GPUs). Qwen3.8-27B reaches

78.8%, 3.7 points more than the 4B model (95% CI \[2.0,

5.3\]) and close to the 79.3% that the curve fitted to the

Qwen3.5 sizes predicts for its size; its gain lies mostly on

items whose program structure does not occur in training

(4.6 points, \[2.4, 6.7\], against 1.3, \[−0.7, 3.2\], on the oth-

ers). Weights saved after the second of the three epochs, be-

fore the learning rate has fully decayed, solve fewer items

than the final ones, 1.8 points fewer for the 4B model (\[0.1,

3.4\]) and 2.9 for the 9B model (\[1.2, 4.6\]), although the

validation loss of the 9B and 27B models is lowest at that

point.

## E. CAS-Bench and Evaluation Protocol

**Splits.** CAS-600K is split into 602,431 training, 5,000 vali-

dation and 10,000 test objects (Sec. 4); CAS-Bench is built

from the test objects, and its fixed 2,000-item subset, de-

scribed below, is the evaluation set of Tabs. 2 and 3. Each

![Table 7](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-06.png)

Table 7. **Every input setting on CAS-Bench** (2,000 items; metrics of Tab. 2). Ours: the image Code-Any-Shape reads; own view: the

first of cadrille’s four renders.∗Rendered in CAD-Coder’s style.†Reads 4 or 8 rendered images (including depth maps for CADEvolve);

not ranked (gray). Bold: best; underline: second best.

![Table 8](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-07.png)

Table 8. **Metric variants on CAS-Bench** (2,000 items; failures count as 0). F@τ: F-score at τ. CD \< τ: items within a Chamfer distance

of τ, so CD \< 0.02 is Succ. in Tab. 2. CD median: over the items with a mesh.∗,†: as in Tab. 2. Bold: best; underline: second best.

source receives a test quota that grows with the square root

of its size. Where a source has an official test split or bench-

mark, its test objects are drawn from it: 3,707 of the 10,000

objects are such items and 1,138 more come from the vali-

dation split of Sand3D. Every official test item is excluded

from training, whether it is drawn or not. Within a source,

![Table 9](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-08.png)

Table 9. **Best of 24 axis-aligned rotations,** an oracle on CAS-Bench (2,000 items): every prediction, ours included, is scored under the

rotation with the lowest Chamfer distance to the ground truth, one of ±X, ±Y, ±Z made vertical and then 0, 90, 180 or 270◦about it,

chosen per item. As predicted: success as in Tab. 2. Turned: share of items whose best rotation is not the identity. Other columns as in

Tab. 2 (%). Bold: best; underline: second best.

Success by domain ↑

Overall Per object

Exec ↑ Succ. ↑ F@0.02 ↑ IoU-s. ↑ $ ↓ s ↓

Method PART ARCH ITEM EQPT ORGA

*API models, single pass (Blender Python)* **100.0**

GPT-6 Astra \[Medium\] 40.0 50.8 51.3 75.0 50.0 25.0 50.0 0.0 0.138 50.0 **100.0** **100.0**

GPT-6 Astra \[Max\] 55.0 62.6 60.9 50.0 25.0 75.0 25.0 0.907 **100.0**

Claude Fable 5.1 \[Low\] 30.0 41.7 43.2 75.0 25.0 25.0 25.0 0.0 0.072 11.6 **100.0**

Claude Fable 5.1 \[High\] 35.0 47.0 42.1 75.0 25.0 25.0 25.0 25.0 0.108 20.7 **50.0**

Claude Fable 5.1 \[Max\] 95.0 50.0 58.0 56.3 50.0 50.0 25.0 75.0 2.25

Gemini 4 Argon \[Low\] 95.0 35.0 46.2 45.6 75.0 25.0 0.0 50.0 25.0 0.053 74.0 **100.0** 50.0 75.0 25.0 0.317

Gemini 4 Argon \[High\] 90.0 60.0 62.3 59.7 50.0

GPT-5.6 Sol \[Medium\]† **100.0** 30.0 45.7 45.0 75.0 25.0 0.0 25.0 25.0 0.057 43.6

Claude Opus 5.5 \[Low\]† **100.0** 25.0 45.5 47.4 75.0 25.0 0.0 25.0 0.0 0.023 6.5

Claude Opus 5.5 \[High\]† **100.0** 40.0 46.3 50.7 75.0 25.0 25.0 75.0 0.0 0.046 17.6

Claude Opus 5.5 \[Max\]† **100.0** **75.0** 60.0 67.3 66.4 75.0 50.0 75.0 25.0 2.59 1,210

*API coding agents, render and compare (up to 6 renders)*

![Table 10](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-09.png)

Table 10. **All runs of Fig.** 5 on its 20 test items: the metrics of Tab. 2, and the marginal inference cost ($) and time (s) per object. Brackets

give the reasoning effort of a single pass.†Model of the previous generation. Bold: best; underline: second best.

objects are drawn by a systematic sample over subdomain,

category and program length. A training object is removed

when its mesh nearly duplicates a test object or an excluded

item, and every test program must reproduce its ground-

truth mesh under the benchmark’s scorer, so a success rate

of 100% is attainable.

**The 2,000-item subset.** All methods are compared on a

fixed subset that keeps the source shares of the test set: 989

PART (250 rotational, 302 flat, 77 long and 360 cubic parts),

261 ARCH, 301 ITEM, 338 EQPT and 111 ORGA objects,

drawn from every source of Tab. 6.

**Protocol.** Code-Any-Shape reads one 518 × 518 render of

the ground-truth mesh, in the convention of its training im-

ages. Proprietary models answer once from the same im-

age, each through its vendor’s command-line interface in a

single turn without tool use, to a prompt that asks for one

Blender 5.0 Python script and states the frame and camera

conventions; Claude and Gemini run at low reasoning ef-

fort, GPT at the Codex default (medium). Open-sourced

VLMs read the same image with the prompts of Sec. C,

“GeoFunc Python” replaced by “Blender 5.0 Python”, and

write at most 12,288 new tokens, the thinking included;

their programs, like those of the proprietary models, run in

Blender 5.0.1. Domain code models run their released in-

ference code and execute in a sandbox; 3D generators draw

one sample from the same image as Code-Any-Shape. Each

mesh is centered and scaled to a unit longest edge and is

compared with the ground truth without alignment. On the

surface of the predicted mesh we draw 8,192 query points Q

and 262,144 target points T uniformly, and Q⋆and T⋆like-

wise on the ground truth; with δ(x, T) = miny∈T ∥x −y∥2,

the Chamfer distance is

![Equation 4](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/eq-04.png)

and an item succeeds if d \< 0.02. F@0.02 is the harmonic

mean of the shares of Q and of Q⋆within 0.02 of the other

mesh’s target points, and the volumetric IoU uses a 643grid.

Differences are paired per item and given with 95% confi-

dence intervals from 2,000 bootstrap resamples of the items;

the items a baseline was trained on, 95 for CADEvolve, are

left out of its comparison.

**Input settings.** Tab. 7 lists every setting we ran for each

baseline; Tab. 2 keeps the best input of each domain code

model and, for the open-sourced VLMs, thinking on (Muse

Glimmer: high reasoning), the better setting for all of

them but Qwen3.5-4B, which fails either way. cadrille and

CADEvolve fail almost every item from one image, so the

main table gives them their native multi-view input; six of

CADEvolve’s eight views are depth maps. CAD-Coder’s

training renderer is not released; we emulate its renders,

which on CAD-Coder’s own test designs costs it a few

points against the real renders, so its row may slightly un-

derestimate it.

**Metric variants.** Tab. 8 scores the same predictions at

other thresholds, and Code-Any-Shape leads every single-

image method at each of them. Only at the finest threshold,

0.005, do the multi-view baselines, which see renders of the

ground truth, reach a higher F-score (61.2 and 55.4 against

53.8), and CADEvolve also a higher share of items below it

(39.6% against 37.5%).

## F. Additional Results on CAS-Bench

**Orientation.** Tab. 9 scores every prediction under the

best of 24 axis-aligned rotations, chosen per item with the

ground truth. This oracle mostly helps the 3D generators,

whose meshes come in their own frame: their best rotation

differs from the identity on 43–67% of the items, against

4% for Code-Any-Shape. Under the oracle, TRELLIS.2

leads on architecture and furniture and on organic shapes,

and Code-Any-Shape on the other three domains.

**Accuracy versus cost.** Tab. 10 lists all runs of Fig. 5 on its

20 test items, four per domain, which are disjoint from the

2,000-item subset. Single passes are one turn without tools,

at the reasoning effort in brackets. Coding agents are the

same models inside their vendors’ agentic coding tools with

![Table 11](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-10.png)

**Success rate by slice** on the 2,000-item subset of

Table 11.

CAS-Bench (%; SFT as in Tab. 3, SFT + RL as in Tab. 2). Struc-

ture: whether the item’s program, with its numbers masked, occurs

among the training programs. ∆: from the unrounded rates.

![Table 12](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-11.png)

Table 12. **Oracle best of** k **samples** on the 2,000-item subset of

CAS-Bench: the share of items for which at least one of the first k

of 16 samples per item (temperature 0.7) succeeds, as in the best-

of-8 rows of Tab. 3, and the number of items solved by all, some

or none of the 16 samples.

a render tool: they may build and render their script from the

input camera and revise it, and are asked to use at most six

renders; GPT-6 Astra Ultra is the sub-agent mode of its tool

and used up to ten. The 3DCodeVerse harness \[18\] is hosted

by the same tools, and VIGA \[74\] runs with Qwen3.8-27B

for up to ten rounds. Cost is the marginal inference cost per

object: API list prices of November 2026 for the tokens of

a run, and $1.09 per GPU-hour for self-hosted models, with

Code-Any-Shape served one request at a time. Time is the

wall clock of the request or run and excludes the execution

of a single-pass program.

**Slices.** Tab. 11 splits the success rate by program structure,

by the length of the ground-truth program and by popula-

tion. Of the 2,000 items, 1,443 have a program structure

that never occurs in training; RL helps most on these items

and on long programs. RL also shortens the generated pro-

grams, from 844 to 532 tokens on average, against 785 for

the ground-truth programs.

**Test-time sampling.** Tab. 12 reports the oracle best of the

## Input Ground truth Code-Any-Shape (ours)

**GPT-6 Astra** **Gemma 4 31B** **CAD-Coder** **TRELLIS.2**

p

fails to execute

p

fails to execute

p

fails to execute

p

fails to execute

Figure 10. **More comparisons**: three more test items per domain, in the layout of Fig. 7. Code-Any-Shape recovers 13 of the 15 shapes

(Chamfer distance \< 0.02), against four for GPT-6 Astra, two each for Gemma 4 31B and CAD-Coder, and six for TRELLIS.2.

first k of 16 samples per item at temperature 0.7, so that

k = 8 gives the best-of-8 rows of Tab. 3. RL raises the

success of a single sample from 70.9% to 79.3% but that of

the best of 16 only from 90.7% to 91.5%: it mostly turns

items that some of the samples solve into items that all 16

solve (723 to 1,196).

## G. More Qualitative Results

Figure 10 shows three more test items per domain, selected

from the items of the 2,000-item subset under permissive

licenses.

## H. External Benchmarks

For every benchmark, Code-Any-Shape reads one 518×518

gray render of the ground-truth shape, made with our ren-

derer in the convention of our training images, and never

sees the mesh; its programs are scored with the benchmark’s

own metric code. Prior entries are taken from each bench-

mark’s public leaderboard or paper and read the bench-

mark’s own input.

**3DCodeBench** \[17\] (Tab. 13) asks for a Blender program

from images of one reference object per category, 212 cat-

egories, in a single shot; two categories whose reference

has no usable mesh count as failures. Leaderboard mod-

els read four textured renders; their scores come from the

leaderboard website or, where its image-input row repeats

the text-input row, from the authors’ published rebuttal. Ev-

ery metric except Exec averages the items that produced a

mesh, as on the leaderboard. Chamfer distance (squared,

on the unit sphere, minimum over four yaw rotations) is

the main metric and Uni3D, a point-cloud similarity, the

second. Uni3D-img, SigLIP-2 and DINOv3 compare with

the leaderboard’s textured reference images, so they also

score color and texture, which Code-Any-Shape never sees

in its gray input; they cannot be compared directly with

the leaderboard models, and even the untextured reference

mesh, scored as a prediction, stays below the best of them

on all three. Tab. 13 prints these three metrics in gray and

does not rank them. 205 categories have other instances

in our training data (seen) and 7 have none (unseen); the

benchmark’s own instances are not in our training data.

**CADBench** \[11\] (Tab. 14) has 18,000 items in six fami-

lies; we take part in its image-to-CAD track, whose mod-

els read the benchmark’s single-view render. We run the

official evaluation and aggregation: IoU and surface IoU

(SIoU) of alpha-wrapped meshes after centroid, gyration-

radius and principal-axis alignment, as the median of each

family-by-complexity cell with failures as 0, averaged over

the cells with the two mesh families weighted three times;

CD is the aligned Chamfer distance over valid outputs and

VSR the rate of valid shapes. 951 of the 3,000 CAD-Fusion

items share a Fusion 360 design with our training data; the

last two columns of Tab. 14 remove them and re-aggregate

every method on the other items from its per-item results.

**BenchCAD** \[77\] (Tab. 15) asks for the program of a me-

chanical part from synthetic parametric families that do not

overlap our data. We build each record’s ground-truth solid

from its CadQuery program; of the 17,900 records, 2 have

a solid that does not build and 156 one that fails the official

tessellation, so we score the other 17,742, and counting the

156 that fail the tessellation as failures gives an IoU-score

of 0.752. The metric is the official voxel IoU at pitch 1/64

without rotation alignment, and the IoU-score averages it

over all records with failures as 0. Leaderboard models read

a 2 × 2 composite of four orthographic views and were re-

graded by the benchmark on an undocumented sample of

about 200 records (Grok 4.5: 50 records).

## I. Additional Ablations

Three further ablations retrain the SFT stage of Sec. C with-

out the CAD training data or with Blender Python instead

of GeoFunc as the output language, or its RL stage with

parts of the reward (Tabs. 16 to 18); models are scored and

compared as in Sec. D.

**Transfer from CAD data.** All five domains are written

in the same canonical GeoFunc representation, so what the

model learns from one domain can carry over to the others.

To measure this transfer, we train once more on the 238,899

programs of the four non-CAD domains alone, without the

363,532 PART programs (Tab. 16). Mixed training raises

success on the non-CAD domains by 3.0 points (95% CI

\[0.5, 5.6\]), from 67.7% to 70.7%, with a gain in each of the

four domains, although none is significant on its own items.

The gain lies on items whose program structure occurs in no

training program (3.6 points, \[0.5, 6.7\], against 1.0, \[−2.3,

4.3\], on the others), and no non-CAD test item has a struc-

ture that occurs only among the PART programs: the CAD

programs supply no structures to copy and appear to im-

prove program writing in general. The transfer also runs

the other way: without a single PART program in training,

the model still solves 54.2% of the PART items (79.6% with

them). As the mixed run also takes 2.5 times as many opti-

mizer steps, the gain is that of adding the CAD data, not of

CAD content against the same amount of other data.

**Output language.** To compare GeoFunc with plain Blender

Python as the output language, we translate every train-

ing program into Blender Python (bpy, bmesh and modi-

fiers, with the few helper algorithms a program needs writ-

ten out), keep each translation that builds the same shape

and fits the training window, and train the same recipe on

these Blender Python programs (Tab. 17). This model suc-

ceeds on 69.1% of the items, 6.0 points below the GeoFunc

![Table 13](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-12.png)

Table 13. **3DCodeBench, image to 3D** (single shot, 212 categories; every metric except Exec averages the items with a mesh, as on

the leaderboard). Leaderboard models read four textured views; Code-Any-Shape reads one gray render. Seen (unseen) categories: our

training data holds other (no) instances of the category; not ranked. The last row scores the reference mesh itself. Gray: metrics that also

score color and texture against the textured references, not directly comparable and not ranked. Bold: best; underline: second best among

![Table 14](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-13.png)

Table 14. **CADBench, image-to-CAD track** (18,000 items; official aggregation). Leaderboard models read CADBench’s single-view †Mesh-to-CAD models given the single-view image (CADBench appendix). Without

render; Code-Any-Shape reads one gray render.

overlap: IoU and Fusion IoU without the 951 CAD-Fusion items that share a design with our training data (2,049 left), re-aggregated with

the official rules for every method. Bold: best; underline: second best.

model (95% CI \[4.2, 7.9\]), and trails it on every metric; on

mechanical parts, whose profiles, extrusions, Boolean oper-

ations, fillets and holes are single GeoFunc calls but many

lines of bmesh code, the gap is 8.0 points (79.6% against

71.6%, \[5.4, 10.6\]). The Blender Python programs have 3.3

times as many tokens as the GeoFunc programs of the same

objects on average, so a training step takes 1.9 times as long

and the answers are 3.0 times as long; 7.4% of these an-

swers stop with an error or are no valid program, against

3.2% in GeoFunc, while the answers that run succeed about

as often (74.6% and 77.6%). The translations are written

by our translator, so a terser Blender Python style remains

untested.

**Reward.** Tab. 18 repeats the RL stage from the same SFT

model, for the same 200 iterations, with parts of its reward.

The validity and execution tiers of Eq. (2) alone help only at

first: success on 600 validation objects rises from 71.8% to

about 75% around iteration 50, but without geometric feed-

back falls to 70.9% by the end. On CAS-Bench, they raise

the execution rate to 98.9% but lower success by 4.0 points

Exec (%) ↑ IoU (exec.) ↑ IoU-score ↑

Method

*Leaderboard, re-graded by BenchCAD*

Kimi K3 (max thinking) – – 0.367

Grok 4.6 (xhigh thinking) – – 0.364

Grok 4.6 (high thinking) – – 0.351

Grok 4.5 (high thinking) – – 0.319

Gemini 3.1 Pro (thinking) 81.5 0.355 0.289

Gemini 3.1 Pro 88.5 0.314 0.278

Claude Opus 4.7 (max thinking) 96.5 0.279 0.269

Claude Opus 4.7 95.5 0.274 0.262

Claude Sonnet 4.6 (max thinking) 86.5 0.257 0.222

Claude Sonnet 4.6 79.5 0.241 0.192

GPT-5.3 81.5 0.230 0.187

GPT-4o 91.0 0.200 0.182

GPT-5.3 (max thinking) 82.0 0.219 0.179

OpenAI o3 54.0 0.226 0.122

Moonshot v1-128k 12.5 0.128 0.016

Moonshot v1-8k 10.0 0.127 0.013

Qwen3-VL-2B 14.6 0.003 0.001

*Domain models (BenchCAD paper)*

CADEvolve v3‡ 92.7 0.750 0.695

cadrille (RL)‡ 91.2 0.068 0.062

**99.2** **0.764** **0.758**

Code-Any-Shape (ours)

*Not ranked: self-reported by vendors (own subsets and inputs)*

![Table 15](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-14.png)

Table 15. **BenchCAD 1.0, Vision2Code.** Leaderboard entries

were re-graded by BenchCAD (single shot, four-view composite

input); Code-Any-Shape is scored on 17,742 records. IoU (exec.)

averages executed records; IoU-score counts failures as 0.‡From

the BenchCAD paper, IoU-score derived as IoU × Exec. Self-

reported vendor scores, models trained on BenchCAD and a blank-

image control are listed but not ranked. Bold: best; underline: sec-

ond best among ranked entries.

(95% CI \[−5.8, −2.2\]): once nearly every sample runs, the

samples of a group earn the same reward, so over the last ten

iterations only 9.8% of the groups have samples with differ-

ent rewards, against 93.0% with the Chamfer term. The

Chamfer term of Eq. (3) adds 9.5 points (\[7.7, 11.2\]), and

the length penalty of Eq. (4) keeps this success while short-

ening the programs from 602 to 532 tokens on average.

![Table 16](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-15.png)

Table 16. **Transfer from CAD data**: success rate (%) on the

2,000-item subset of CAS-Bench after SFT on the 238,899 pro-

grams of the four non-CAD domains (No CAD) and on all pro-

grams, the 363,532 PART programs included (Mixed, the SFT

model of Tab. 3). Non-CAD: the four non-CAD domains together.

![Table 17](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-16.png)

Table 17. **Output language**: the SFT recipe trained to write plain

Blender Python (on the training programs whose translation builds

the same shape) or GeoFunc (the SFT model of Tab. 3), on the

![Table 18](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-17.png)

Table 18. **RL reward**: the RL stage run from the SFT model (first

row) with the validity and execution tiers of Eq. (2) alone, with

the Chamfer term of Eq. (3) added, and with the length penalty

of Eq. (4) as well (last row: Code-Any-Shape, as in Tab. 2), on

the 2,000-item subset of CAS-Bench (metrics of Tab. 2). Tokens:

mean length of an answer.

## J. Transfer to Color Images

Code-Any-Shape is trained on gray renders only (Sec. B),

so color images lie outside its training distribution. We test

whether it learns to read them from a small amount of new

data: color images of a tenth of the training objects, with

their existing programs as targets (Tab. 19).

**Color images.** For 60K training objects and for every item

of the 2,000-item subset, the depth of the object’s mesh,

rendered from the viewpoint of its gray render, conditions

![Table 19](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/table-18.png)

Table 19. **Transfer to color images**: the 2,000-item subset of

CAS-Bench with gray renders or color images of the same items

as input (%; metrics of Tab. 2). + RL: Code-Any-Shape. + Color

SFT: one epoch on color images of 60K training objects. + Hybrid

RL: RL on half color, half gray images. Bold: best.

## EQPT PART ARCH

## ITEM ORGA

Figure 11. **Color images** of one test item per domain. Top: the

gray render that Code-Any-Shape reads. Middle: the depth of the

ground-truth mesh from the same viewpoint, the condition of the

ControlNet. Bottom: the image that RealVisXL V5.0 generates

through the ControlNet from this depth and a text prompt, cut out

with the object’s silhouette.

RealVisXL V5.0, a photorealistic fine-tune of SDXL \[52\],

through a depth ControlNet \[78\] (ControlNet-Union). The

prompt names the object and asks for its typical materials

and colors; a mechanical part is given one of 14 materi-

als (metals, opaque plastics or light wood) at random. The

generated image is cut out with the object’s silhouette, so

it shows the same shape from the same view as the gray

render (Fig. 11).

**Transfer.** Starting from Code-Any-Shape, we fine-tune for

one epoch on the color images of the training objects (Color

SFT, learning rate 5 × 10−6) and then continue RL with the

reward of Sec. 5 for 199 iterations on batches of half color

and half gray images (Hybrid RL); models are compared as

in Sec. D. Before this transfer, the SFT model solves 33.0%

of the color images, against 75.1% of the gray renders, and

Code-Any-Shape 54.6%, against 80.7%. Color SFT raises

success on color images by 15.9 points, to 70.5% (95% CI

\[13.6, 18.2\]), but lowers it on gray renders to 71.9%; Hy-

brid RL then raises both, by 6.2 points on color images

to 76.7% (\[4.3, 8.1\]) and by 8.2 points on gray renders

to 80.1% (\[6.4, 10.0\]). The final model raises success on

color images by 22.1 points over Code-Any-Shape (\[20.0,

24.2\]) and falls only 3.4 points short of its own success on

gray renders (\[1.9, 4.9\]), while it stays within 0.6 points of

Code-Any-Shape on gray renders. Code-Any-Shape thus

transfers easily to color input from a small amount of data.

## K. Generalization

CAS-Bench draws its test objects per source and removes

only near-identical copies of them from the training data

(Sec. E), so a test object can still have close relatives among

the training objects. For each of the 2,000 items we there-

fore measure how close its nearest training examples are,

and relate accuracy to this distance (Figs. 12 and 13).

**Nearest training examples.** The distance d of an item is

the Chamfer distance of the benchmark from its ground

truth to the nearest of the 602,431 training shapes, the low-

est over four quarter turns about the up axis, so that a

turned copy counts as seen. A search over occupancy and

distance-field descriptors of all training meshes proposes

candidates for each item and turn, and d is computed ex-

actly for the best of them. Two programs are compared by

2 LCS(a, b)/(|a| + |b|) over their tokens with the numbers

masked, so that 1 means the same program structure as in

Tab. 11, and two images by the cosine similarity of their

DINOv2 features \[50\].

**How close are the test items?** Close: a training shape lies

within 0.005 of 30.6% of the items and within the success

threshold of 0.02 of 84.7%, and the median distance is 0.008

(Fig. 12, top left). Below about 0.005, the nearest training

shape is usually a close variant of the same object; from

about 0.01 on, it can be a different object of similar pro-

portions (Fig. 13). 3DCodeBench’s reference objects lie

at a similar distance (median 0.010, 81.1% within 0.02),

as most of its categories also have instances in our train-

ing data (Tab. 13). Programs are less close: 27.9% of the

ground-truth programs share their structure with a training

program, and the median similarity to the most similar train-

ing program is 0.91.

**Retrieval is not enough.** At this distance, retrieval is a

strong baseline (Fig. 12, bottom). Outputting the train-

ing shape whose render is most similar to the input image

succeeds on 48.5% of the items, as often as GPT-6 As-

tra (47.5%) and TRELLIS.2 (48.6%), and an oracle that

outputs the best of the three training shapes nearest to the

ground truth succeeds on 77.7%. Code-Any-Shape suc-

ceeds on 80.7% without such an oracle, and its prediction

is closer to the ground truth than the nearest training shape

on 54.8% of the items, against 12.8% for GPT-6 Astra and

21.7% for TRELLIS.2 (Fig. 12, top middle). It does not

## Share of test items

## Chamfer distance of our prediction

30% CAS-Bench 3DCodeBench

above: farther, 45.2%

0.1

20%

0.01

10%

below the diagonal: closer to the ground

truth than the nearest training shape: **54.8%**

0.001

0%

0.001 0.002 0.005 0.01 0.02 0.05 0.1

0.001 0.002 0.005 0.01 0.02 0.05 0.1

Chamfer distance from the ground truth to the nearest training shape (log scale; dashed: the success threshold)

## Success rate

100%

75%

50%

## Code-Any-Shape

TRELLIS.2

GPT-6 Astra

Image retrieval

Oracle retrieval

25%

0%

0.001 0.002 0.005 0.01 0.02 0.05 0.1

![Figure 12](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-10.png)

Figure 12. **Distance to the training data.** d: Chamfer distance from an item’s ground truth to the nearest of the 602,431 training shapes

(best of four quarter turns about the up axis; dashed: the success threshold of 0.02). *Top left:* share of the items of CAS-Bench’s 2,000-item

subset and of 3DCodeBench’s 212 reference objects per bin of d. *Top middle:* the Chamfer distance of Code-Any-Shape’s predictions in

Tab. 2 against d; below the diagonal, the prediction is closer to the ground truth than the nearest training shape. *Top right and bottom:*

success rate, and share of predictions closer than the nearest training shape (no mesh counts as farther), per bin of d on the 2,000 items;

points at each bin’s median d. Retrieval outputs a training shape as is: the one whose render is most similar to the input image, or (∗) the

best of the three shapes nearest to the ground truth, an oracle that needs the ground truth.†Reads 8 ground-truth views (gray, as in Tab. 2).

![Figure 13](assets/code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1/figure-11.png)

Figure 13. **Test items and their nearest training shapes.** Two items from each distance bin of Fig. 12 (bottom), sorted by distance;

every shape is shown in the render the model reads. Values: Chamfer distance to the item’s ground truth (Code-Any-Shape in bold when it

succeeds; training shapes: best of four quarter turns).

copy programs either: 68.0% of its programs have a struc-

ture that no training program has, and of the 1,115 items

with a new ground-truth structure that it solves, it solves

82.2% with a new structure as well.

**Accuracy and distance.** Every method succeeds less often

on items farther from our training data (Fig. 12, top right),

not only Code-Any-Shape, which learned from these data:

GPT-6 Astra falls from 70.8% below 0.005 to 10.5% be-

yond 0.02, and TRELLIS.2 from 60.3% to 27.1%. The dis-

tance d is thus also a property of the item: far items are

more intricate, with longer ground-truth programs (median:

345 tokens below 0.005, 749 beyond 0.02) and shapes that

depart more from their convex hulls (median Chamfer dis-

tance to the hull: 0.008 below 0.005, 0.045 beyond 0.02; 0

for a convex shape). A falling success rate alone therefore

says little about generalization; what matters is how meth-

ods compare within a bin. Code-Any-Shape leads GPT-6

Astra by 25.5 to 39.7 points in every bin, and TRELLIS.2

by 33.2 to 37.3 points below 0.02 but by 12.8 beyond it.

On the 306 items (15.3%) without a training shape within

0.02, where neither retrieval baseline succeeds on more

than 1% of the items, Code-Any-Shape succeeds on 39.9%;

CADEvolve, which reads eight ground-truth views, reaches

46.1%. These items, together with the external benchmarks,

in particular BenchCAD, whose part families do not over-

lap our data (Sec. H), measure how far Code-Any-Shape

generalizes beyond its training distribution.
