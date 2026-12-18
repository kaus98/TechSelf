---
title: "StruC: Structured SVG Generation via Contour Latent Flow"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.15910"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:19:43+00:00"
tags: []
---

# StruC: Structured SVG Generation via Contour Latent Flow

_Original: https://arxiv.org/pdf/2612.15910_

Mingrui Zhao1\* Pengkai Zhu2 Sunil Hadap2 Seungbae Bang2

1Simon Fraser University 2Amazon

*Figure 1. StruC generates structured SVG from raster images, by predicting coarse contour support across ordered layers (left), generating local contour geometry and appearance within this structure (middle), and assembling them into output SVG with paint operations (right).*

## Abstract

*Recovering editable vector graphics from a raster image* *requires inferring the shapes, paint assignments, and draw-* *ing order underlying its flattened appearance. We present* *StruC, an image-conditioned SVG generation method that* *couples the learning of these properties within a spatially* *structured contour representation. An SVG is represented* *by coarse contour occupancy across ordered layers, to-* *gether with local contour fragments carrying geometry and* *appearance attributes.* *We represent contour geometry* *through spatially sampled on-contour points, decoupling* *geometric learning from authored curve parameterizations.* *Structured latent flow models generate contour support and* *its associated local content, which is decoded and assem-* *bled into editable SVGs supporting open strokes, closed* *shapes, and compound fills. Experiments on the SVG-Stack* *dataset show that StruC outperforms the evaluated base-* *lines in structural recovery and editability, while maintain-* *ing strong raster fidelity and efficient inference.* *Project Page:* mingrui-zhao.github.io/StruC

\*Work done during an internship at Amazon.

## 1. Introduction

Scalable Vector Graphics (SVG) is a vital part in 2D illustration. It describes a scene through ordered paint operations, each specifying geometric contours and their appearance. This structure allows individual elements to be reshaped, recolored, and animated, while the parametric geometry supports rendering at arbitrary resolutions. Reversing this process, however, is considerably harder. The rasterized image contains only the final flattened composition, from which a vectorization method must infer the constituent shapes, their paint grouping and drawing order. Although tracing and differentiable fitting can closely reproduce the visible pixels \[8, 12, 17\], visual agreement alone does not determine a coherent underlying construction. Learning from authored SVGs provides a prior over plausible drawing constructions. Existing generative models learn to predict SVG command sequences or code \[1, 22, 33, 39\], inheriting the organization present in their training data. However, the SVG representation itself introduces another ambiguity. For example, subdividing a Bézier curve, changes both its parameters and their cardinality without changing the drawn contour. The same geometry can therefore correspond to multiple prediction targets, requiring

the model implicitly resolve that ambiguity upon inference. Another line of work uses foundation models to infer or complete raster layers before tracing or fitting their geometry \[4, 25, 34\]. These pipelines provide structural guidance, but establish that structure in raster space and recover vector geometry through a separate representation. In this paper, we introduce StruC, which learns SVG structure and content within a shared spatial representation. Our key observation is that contours provide a common geometric basis for SVG scenes. Their geometry defines shape boundaries, their grouping and depth order determine the drawing structure, and their associated colored fill or stroke determine the rendered appearance. We use this connection to extend structured latent learning from 3D generation \[35, 36\] to SVG, organizing structure, geometry, and appearance around contours in their native spatial domain. We represent structure as an ordered stack of 32 × 32 grids, where each occupied cell indicates that a contour passes through that region of a layer. The stacked grids capture both the coarse contour layout and the compositing order. The geometries are represented as an ordered point set sampled along each contour. Sampling follows the contour’s spatial extent rather than its authored curve subdivisions. To distribute samples consistently across the canvas, we partition the canvas into a finer 1024 × 1024 grid and sample a three-point-fragment each time a contour passes through a fine cell. Each fragment also carries appearance attributes specifying its painting properties. We encode this fine-scale content into local latents and attach to coarse active supporting cells to enforce spatial correlations. With this representation, our learning goal is to generate an SVG from an input image by first predicting its coarse contour support, then generating local content conditioned on both this support and the image. For each stage, we train a VAE to learn its latent space and a corresponding imageconditioned flow model to generate its latents, a structured latent design that builds on that of TRELLIS \[35, 36\]. The local content latents decode into ordered on-contour points with appearance attributes in fine cells. We assemble these points into polylines and fit piecewise cubic Bézier curves to them for SVG export.

On the SVG-Stack dataset \[22\], StruC demonstrates strong structural learning capabilities, outperforming all evaluated baselines in structural and editability metrics, while retaining strong raster fidelity and efficient inference. Our main contributions are summarized as follows:

- A contour-based SVG representation for unified learning of structure, geometry, and appearance in a shared space.

- A successful adaptation of structured latent learning to SVG generation task over the proposed representation.

- An end-to-end SVG generation pipeline achieving stateof-the-art structural quality and editability.

## 2. Related work

**Vector Graphics Representation.** Prior works adopt various parametrization pathways to represent an SVG. Sketches typically use open polylines \[3, 21\] or cubic Bézier strokes \[14, 28\], while filled regions use cyclic chains of connected Bézier segments that enforce closure by construction \[5, 12, 20\]. Aside from single type geometric primitives, SVG command combine straight lines and curves \[1, 11, 30, 33\] learnt through a VAE or transformer decoder. With the emergence of vision-language models, this representation is extended to further enriched SVG tokens \[38, 39\] or native XML code with richer primitives and attributes \[22, 29\]. Neural parameterizations instead encode scenes as implicit fields followed by contour extraction \[27\], or map shape embeddings to explicit control points and colors \[16\]. However, these representations do not guarantee a canonical form, as identical geometry can be described using different primitives, subdivisions, and command sequences in explicit SVGs or different fields in implicit representations. Our method predicts on-contour points, providing a shared geometric target across different parametrizations of the same geometry.

**Image Vectorization.** Current image vectorization methods can be broadly divided into three streams. The first is the generative approach, where a conditioning image is fed into a learned network to predict the underlying SVG representation \[6, 9, 22, 29, 39\]. They inherit structural regularities and parametrization cleanness from training data, but their generalization depends on the learned prior. The second method, direct fitting, traces raster contours \[17, 23\] or optimizes paths through differentiable rasterization \[8\] with progressive optimization \[7, 12\]. These methods fit the input without paired training data, and remain high fidelity with respect to the input image, although visual agreement alone does not determine a meaningful layer decomposition. The third stream combines decomposition and vectorization in a sequential or iterative pipeline. It first decomposes the image into superpixels \[5\], semantic regions \[40\] or raster layers \[4, 13, 25, 34\], and each component is then traced, fitted, or decoded into vector geometry. By establishing grouping and layer order before geometry recovery, decomposition helps preserve the structural integrity of the vector output. However, the decomposition may rely on separate foundation models for reasoning and completion \[4, 34\], and its errors can propagate to subsequent vectorization. Our work follows the learned approach, coupling explicit scene structure with structured latent flow learning over contour space without separate decomposition.

**Structured Latent Learning.** Existing SVG generative models learn global shape or style codes \[1, 11, 30\], as well as command- or path-level latents \[37, 42\], without explicit spatial anchoring. TRELLIS \[35\] first introduced structured

## Image-conditioned generation

Noise Noise on S coordinates

Support DINOv3

Feature

Support decoder

flow

Coarse contour

Image

support *S*

Image features

## Contour representation

## Local connectivity

Point Connectivity 10242 contour grid Appearance coordinates

## prediction

relation

*gi* *ak* *hi*

Selected link

mid

entry

exit

(*f*, *c*, *w*,

Feature decoder

Assembly

flow

& fitting

SVG

Contour fragments

Contour latent

Edits

## Connectivity and assembly

## Global connectivity

## Paint & curve fitting

## completion

*ak*

fill

Bézier

![Figure 2](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/figure-01.png)

*Figure 2. **Overview of StruC.** Conditioned on the input image, the support flow predicts layer organization and coarse contour locations, and the feature flow generates local latent on this structure. Decoding recovers contour fragments, appearance attributes, and relations for connectivity and paint grouping, which are subsequently assembled to form the output SVG. The lower panels illustrate the contour fragment representation (left) and its assembly process through local connectivity prediction, global completion, and Bézier fitting (right).*

3D latents (SLAT), which attach local geometry and appearance features to sparse voxels along object surfaces. TREL- LIS.2 \[36\] extends this formulation with native shape and material encoding and greater spatial compression. These representations organize latents by geometric location, with sparse support capturing coarse structure and attached features encoding local detail. We observe that SVG contours and layer order offer a geometric structure through which this idea can be extended to vector graphics. We construct this connection by organizing layers as ordered 2D grids, using cells intersected by contours as sparse support, and attaching latent features that encode local contour geometry. To the best of our knowledge, our work is the first to adapt structured latent representation for SVG generation.

## 3. Method

StruC generates a structured, editable SVG from an input image I in two stages (Fig. 2). The first stage infers how the scene is organized into ordered layers and predicts the coarse contour layout within each layer. Conditioned on this support and the image, the second stage generates local features at the predicted support locations. A decoder converts these features into fine contour fragments, appearance attributes, and relations for contour connectivity and paint grouping. Finally, we assemble the fragments into complete contours and paint operations, fit cubic Bézier curves, and optionally refine RGB values to produce the final SVG. Below we introduce the representation, followed by its latent encoding, assembly and image-conditioned generation.

### 3.1. Vector Graphics Representation

Our representation couples three components. **Structure** specifies the organization of contours across ordered layers and their coarse spatial locations. **Geometry** describes the contours through local on-contour samples. **Appearance** determines how these contours are filled or stroked.

**Structure.** A *paint operation* applies one fill or stroke to one or more contours. An SVG contains N such operations, and the placement and drawing order of them defines the scene structure. We define a *superlayer* as a set of non-overlapping paint operations whose relative drawing order does not affect the rendered image. For the resulting M ≤ N superlayers from N paint operations, we record contour occupancy on a 32 × 32 grid per superlayer. The occupied cells form the *coarse contour support* S,

![Equation 1](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-01.png)

Here, (x, y) identifies an active cell coordinate, and d indexes the superlayer in compositing order.

**Geometry.** Contour is the geometric essence of an SVG scene. We opt to learn this geometry through on-contour point set for two advantages. First, point set is geometrically native, bypassing levels of abstraction introduced by parametrization or painting command. Second, it is invariant to the parametrization choices. The same contour geometry admits different curve parameterizations. Subdividing Bézier segments by two folds, for example, changes both the parameters and their cardinality without changing the

geometry. We argue that on-contour points provide a comparatively more canonicalized and stable representation that could better facilitate learning. The contour points are sampled through structured grid per superlayer. The canvas is partitioned into 1024 × 1024 cells. Each contiguous portion of a contour within a cell forms a *fragment*, represented by three ordered points in local cell coordinates,

![Equation 2](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-02.png)

These points mark the beginning, arc-length midpoint, and end of the fragment, as illustrated in Fig. 2. Sampling therefore abides an uniform density depending on where the contour travels, rather than on its command sequence or authored segment count.

**Appearance.** For each paint operation k, we store

![Equation 3](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-03.png)

comprising fill or stroke type, RGBA color, stroke width, cap and join styles, miter limit, and fill rule. Such representation allows both stroke and filled-region representation, and enables filled region to be defined over multiple contours. Upon grid-based contour fragment sampling and prediction, each fragment carries a copy of appearance attributes of its paint operation.

### 3.2. Learning with Structured Latent

We learn separate latent spaces for the coarse contour support and its contents using two variational autoencoders (VAEs). The support latent captures the arrangement of contours across the scene. Features attached to the active support cells encode the finer geometry, appearance, and relations needed to reconstruct those contours.

**Support autoencoder.** We pad the contour support occupancy tensor B to K × 32 × 32, where K is the maximum number of superlayers in the dataset. A dense convolutional VAE compresses the spatial dimensions by a factor of four while retaining depth, producing U ∈R8×K×8×8. Its decoder learns to reconstruct the original tensor B back from the compressed latent.

**Feature autoencoder.** The feature VAE encodes contour fragments sampled from the fine 1024 × 1024 grid. Each fragment’s three-point geometry and appearance attributes are embedded and combined through learned attention pooling to form a per-cell feature. We adapt the sparse convolutional architecture of TRELLIS.2 \[36\], applying five factor-of-two reductions in XY to reach the 32×32 coarse support grid. Depth is preserved throughout, so contours at the same spatial location in different superlayers retain distinct latent locations. At the bottleneck, we pool features within each superlayer, apply attention across the resulting layer summaries, and broadcast the updated

context back to their cells. Each active support coordinate s ∈S carries a 32-dimensional variational code zs, forming the structured feature latent Z = {zs | s ∈S}. The decoder expands these codes through five XY up-sampling stages, predicting active child cells at each resolution. At the finest resolution, it predicts the number of fragments in each cell and reconstructs their three-point geometry, appearance attributes, and relation descriptors hi.

### 3.3. Assembly and Fitting

We assemble the decoded contour fragments through local and global connectivity completion, appearance attribute assignment, then finally fit cubic Bézier curves with optional postprocessing on color and geometry.

**Local connectivity prediction.** For each contour fragment, we consider possible successors and predecessors among fragments in its own cell and the eight neighboring cells within the same superlayer. A learned predictor scores these directed connections using fragment relation descriptors and relative geometry, together with a no-connection option for open contour endpoints. We retain a connection only when the source selects the target as its successor and the target selects the source as its predecessor, linking the fragments into initial contour chains.

**Global connectivity completion.** These chains may remain disconnected when geometric prediction errors place consecutive fragments beyond the local search neighborhood. To bridge such gaps, we consider joins between nearby chain endpoints within each superlayer and score them using endpoint distance, tangent agreement, and learned affinities that estimate shared contour and paint membership. A minimum-cost one-to-one assignment jointly selects the joins. For each selected join, we reconcile the endpoint positions through a weighted average, giving the connected chains a shared junction. We then pool relation descriptors hi within each assembled contour and predict paint affinities upon it to group contours into paint operations. This allows disconnected contours, such as the inner and outer boundaries of a filled ring, to be painted together. For each paint group, we pool its fragment descriptors and decode shared appearance attributes. Both stages use predicted geometry and learned relations without optimizing against the input image.

**Bézier fitting.** We convert the assembled polylines into connected cubic Bézier curves, using detected corners to divide each contour into sections. Within each section, leastsquares fitting keeps the endpoints fixed and aligns tangent directions at smooth joins. When a fitted curve deviates from the polyline beyond a preset tolerance, we subdivide the section and refit until the tolerance is met. This conversion preserves the contours’ open or closed status, paint grouping, and drawing order.

Input Support Contours SVG Input Support Contours SVG Input Support Contours SVG

*Figure 3. Intermediate generation progress of StruC. The generated coarse contour support are colored by their superlayer depth, contours are colored by their predicted appearance attribute and the final SVG is assembled and fitted with Bézier curves.*

**Postprocessing.** We provide two image-guided postprocessing strategies to refine color and filled geometry. For color, we match the RGB value per paint operation with the input image while keeping all other paint attributes fixed. For geometry, we provide an optional, training-free repair based on the Signed Heat Method \[2\]. Starting from the predicted fragments, it constructs a generalized signeddistance field and combines this field with input RGB evidence to optimize filled regions. Both post processing operations remain optional in our pipeline, implementation details and runtime are provided in the Supp. Material.

### 3.4. Image-Conditioned Generation

We generate coarse contour support from the input image, then generate local features conditioned on both the support and the image,

![Equation 4](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-04.png)

Both flows adopt the transformer-based flow matching design of TRELLIS \[10, 35, 36\], with image features provided by a frozen DINOv3 encoder \[24\]. The support flow generates a dense latent U, whose decoded occupancy determines the active coordinates S. The feature flow then operates at these coordinates, generating one local code zs per active cell to form the structured feature latent Z, and then decoded and assembled to the output SVG.

### 3.5. Training

We first train the support and feature VAEs with KL regularization. The support VAE is trained with GT occupancy supervision. The feature VAE is jointly supervised for geometry, appearance, and fragment relations. Once the VAEs are trained, we freeze them and train the two image-conditioned flows in their learned latent spaces using the flow-matching objective \[10\]. The feature flow receives ground-truth support during training and generated support at inference. Detailed architectures, loss formulations, and training settings are provided in the Supp. Material.

## 4. Experiments

### 4.1. Data and evaluation

We train on the public SVG-Stack dataset \[22\] for its cleanly authored SVGs with both stroke and fill representations. We preprocess the dataset to retain SVGs with solidcolor fills and strokes, prune off-canvas contours, and deduplicates, resulting in 1.3M training, 69K validation, and 3,740 test scenes under the original split membership \[22\]. Training the support and feature VAE and flow models takes a total of 100 hours on eight NVIDIA H200 GPUs. Our models contain 0.17B parameters in total, and single-image inference uses 1.87 GB of peak GPU memory. We compare with the VLM-based methods StarVector- 8B \[22\], InternSVG-8B \[29\], OmniSVG 1.1-8B \[39\], and Dots-mocr-svg \[41\]; decomposition-and-fitting methods LayerTracer \[25\] and AdaVec \[40\]; and the boundary tracing method VTracer \[17\]. All methods receive the same raster images at 512×512 resolution. Our main comparison take only RGB matching postprocessing while leave the optional geometric postprocessing as an ablation option. We evaluate all methods using four groups of metrics. Detailed formulations are provided in the Supp. Material.

**Structural quality** assesses how shapes are decomposed and layered. Summed-area MAE compares the total area of all predicted paint operations with that of the ground truth. VeC \[32\] measures how well predicted elements respect component boundaries. For each visible GT component, it reports the fraction of intersecting predicted elements with more than 90% of their visible area inside that component. Occlusion order \[13\] checks whether overlapping components appear in the correct front-to-back order. Peel RGB L1 evaluates the content revealed when upper layers are removed. After conservatively splitting disjoint SVG components, we repeatedly remove all elements with no overlapping element above them, independently for prediction and GT, and compare the remaining RGB images. We accumu-

![Table 1](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/table-01.png)

*Table 1. Image-conditioned SVG generation on SVG-Stack. Structure, editability, and raster metrics are evaluated on each method’s valid outputs, with the success rate indicating the evaluated fraction of the test set. Efficiency is measured over the entire test set. **Best** and **second-best** scores are highlighted; a dash indicates methods without stroke support.*

late these post-peel errors until both scenes are empty and normalize by the GT peeling depth.

**Editability** assesses whether individual predicted paint operations retain the original authoring intent. Selected amodal IoU greedily selects a subset of predicted elements using visible-region IoU with each GT component, then compares the union of their full shapes with the component’s complete authored geometry, including occluded portions. Stroke IoU checks how well authored strokes are pre-served in the prediction, allowing their width and style to be edited directly. Area IoU is calculated between one-to-one matched predicted and GT strokes. Strokes that are approximated as fills in prediction are excluded.

**Raster fidelity** assesses how closely the rendered SVG matches the input image. RGB L1 measures color differences, SSIM \[31\] measures similarity in local image structure, and foreground IoU measures overlap between their silhouettes. Together, these metrics evaluate the visible result, complementing the structural and editability metrics that examine its underlying construction.

**Efficiency** measure inference cost and stability of yielding valid SVGs. Our reported runtime includes end-to-end generation and postprocessing. To improve the success rate, we allow all VLM-based methods to decode up to their maximum context length. This can occasionally produce very long inference runs that raise the mean runtime, so we additionally report the median to reflect typical inference cost.

### 4.2. Image-conditioned SVG generation

Table 1 reports quantitative results on the SVG-Stack test set. StruC outperforms all learning-based baselines in raster fidelity, while remaining slightly below VTracer \[17\], which traces image boundaries directly. The advantage of StruC is more pronounced in the underlying SVG con-

struction. It achieves the best scores across all structural and editability metrics, indicating more faithful shape decomposition, layer ordering, and recovery of editable geometry. VTracer’s strong raster fidelity does not extend to these properties, highlighting the ambiguity of recovering drawing structure from visible pixels alone. StruC also achieves a 100% success rate with a reasonable inference time around 3 seconds per image, including postprocessing. Figure 3 shows the progression from predicted coarse contour support to assembled contours and final SVGs. Figure 6 compares rendered results and separated layers across methods, revealing differences in the underlying decomposition alongside visual fidelity. Additional qualitative results and further benchmarking on SArena \[29\] and SGP- Bench \[18\] are provided in the Supp. Material.

### 4.3. Ablation

We ablate support conditioning and image-guided postprocessing through five configurations. *w/o S* removes the support VAE and flow and instead trains the feature VAE and flow on the dense latent grid. Without support-based sparsification, it increases per-epoch feature-flow training time approximately tenfold. We allocate these two models the same total training time as our four-model default. *GT-S* replaces predicted coarse contour support with ground truth. *w/o RGB* removes RGB matching from StruC, while *+Geo* enables both RGB matching and geometry repair. Quantitative results are reported in Tab. 2, with qualitative comparisons in Fig. 5. More results are provided in Supp. Material. GT-S improves both structural and raster fidelity, with particularly large gains in stroke recovery, highlighting the importance of accurate support for subsequent feature generation. Removing explicit structure modeling degrades performance across all metrics under a matched training budget. RGB matching reduces RGB L1 by 41.5% while

![Figure 4](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/figure-02.png)

*Figure 4. Applications of StruC. Top: editing and morphing. Structured layers allow individual paint operations to be edited independently. We animate these edits by interpolating their parameters, or morph between topologically isomorphic shapes by interpolating matched Bézier control points. Bottom: text-conditioned SVG generation using reference images generated by Z-Image-Turbo \[26\].*

![Table 2](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/table-02.png)

*Table 2. Support and postprocessing ablations of StruC over SVG-*

![Figure 5](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/figure-03.png)

*Figure 5. Qualitative results on support and postprocessing ablations of StruC. W/o support leads to visible result degradation, and w/o RGB leads to color discrepancies. Further improvements are gained by providing geometric repair and oracle support.*

adding approximately 1.2 seconds per image. +Geo further improves raster fidelity, achieving lower RGB L1 than VTracer \[17\], but requires substantially longer processing. These ablations underscore the importance of accurate support and contour connectivity for SVG generation. Our default pipeline serves as a balanced choice between generation quality and inference time.

### 4.4. Applications

We demonstrate downstream applications of StruC in Fig. 4. Since the generated SVG complies authored structure, one can edit each inferred paint operations separately and apply interpolate two end states to produce animation (top left). Given two topologically isomorphic SVGs, we achieve smooth morphing by first match their contour identities, then fit them with equal number of Bézier curves to do direct morphing (top right). Lastly, we perform text-to-SVG generation by prepending a text-to-image module Z-Image- Turbo \[26\] to generate the reference images and vectorize.

## 5. Conclusion

We present StruC and, to the best of our knowledge, the first spatially structured latent representation for SVG generation. It couples explicit layer organization with local contour-based latent, separating the geometric learning target from the choices of curve parametrizations. With this novel representation built on the structured latent learning paradigm, StruC demonstrates promising results in generating structurally coherent and highly editable SVG scenes, alongside strong raster fidelity and efficient inference.

**Limitations.** Errors in support prediction and connectivity can still disrupt the recovered SVG structure, leaving room for further improvement, as shown in Fig. 5. Inaccurate support can omit or misplace contours, while incorrect fragment connections can produce large fill errors even when much of the contour geometry is preserved. These cases motivate more reliable support estimation and contour assembly. In addition, our current appearance attributes limit to solid colors that yet to support complex textures and gradients. Future work will also explore broader generalization to complex SVG scenes and styles.

GT StarVector InternSVG OmniSVG Dots LayerTracer AdaVec VTracer Ours

*Figure 6. Qualitative results on image conditioned SVG generation. Top row are rasterized SVG predictions and the bottom row are layers. Non-blocking paint operations are merged into superlayers for better visualization. Our method produces both visually coherent rasterization and reasonable structures. Note in row 3 and 5 that our method uses even-odd fill to efficiently represent hollow regions.*

## LLM Usage Statement

We used OpenAI ChatGPT to improve the clarity and organization of author-drafted text through iterative revision guided by the authors. ChatGPT also helped render the illustrative schematics in Figure 2 and assisted with figure layout. All intermediate and final results shown in the figures, including the coarse contour support, SVGs, and edits in Figure 2, are actual pipeline outputs; assistance with the remaining figures was limited to layout. OpenAI Codex supported code development and experiments under author supervision. The scientific ideas, technical content, and interpretation of results were developed by the authors.

## Supplementary Material

**S1. Comparison with Proprietary Methods**

We compare StruC with Recraft \[19\], LayerPeeler \[34\], and GPT-6 Astra \[15\] on 100 randomly sampled SVG-Stack test images containing at least two visibly occluding layers. Recraft is a commercial image vectorisation product. LayerPeeler uses Gemini to infer a layer graph, a fine-tuned FLUX model to peel the image, and Recraft to vectorize the layers. We run experiments on its released defaults. GPT- 6 Astra is the at the time latest OpenAI LLM model, we run it at medium reasoning effort in a shared-context Codex session for all examples. Table S1 and Fig. S1 report the results.

StruC achieves the lowest summed-area MAE and Peel RGB L1, and ranks second in occlusion order and Stroke IoU. Astra leads in occlusion order, both editability metrics, and foreground IoU; LayerPeeler leads in VeC, and Recraft in RGB L1 and SSIM. The remaining gap to Astra motivates further improvements in shape and stroke recovery. However, proprietary services also incur recurring API charges and longer recorded processing times. In comparison, StruC records a median of 2.72 s/image and supports local inference without per-request API charges, making repeated and on-scale generation practical.

Metric GPT-6 Astra \[15\] LayerPeeler \[34\] Recraft \[19\] StruC

Summed-area MAE ↓ **0.1679** **0.1433** 0.3561 0.9129 VeC \[32\] ↑ **0.4495** **0.4836** 0.4315 0.3464 Occlusion order \[13\] ↑ **0.7912** **0.7534** 0.6215 0.4662 Peel RGB L1 ↓ **0.0694** **0.0661** 0.1377 0.1805

Selected amodal IoU ↑ **0.7545** **0.7114** 0.6630 0.6943 Stroke IoU ↑ **0.6429** **0.2419** 0.0000 0.0000

RGB L1 ↓ **0.0070** **0.0038** 0.0379 0.0205 SSIM \[31\] ↑ **0.9820** **0.9971** 0.9530 0.9406 FG IoU ↑ **0.9824** **0.9533** 0.8172 0.9336

Mean time (s) ↓ 45.11 140.41 6.95 2.90 Median time (s) ↓ 10.68 107.78 7.34 2.72 Success (%) ↑ 21.11–22.16‡ API cost ($/100) ↓ 14.26 1.00

Table S1. Comparison with proprietary methods on 100 sampled SVG-Stack test images. **Best** and **second-best** quality scores are highlighted.

‡Astra is an API-equivalent estimate from token usage.

**S2. Additional Benchmarks**

We evaluate the SVG-Stack-trained model on SArena \[29\] and SGP-Bench \[18\] without further training. For each benchmark, we randomly sample 300 images from the icon split and evaluate the same quality metrics as the main comparison. Quality scores use each method’s valid, evaluable

GT LayerPeeler Recraft Astra StruC

Figure S1. **Comparison with proprietary methods.** Each example pairs the rendered SVG with its separated superlayers. The layer views reveal differences in decomposition even when the final rasterizations look similar.

outputs, while time and success rates cover all attempts. VLM baselines use their released decoding limits. Table S4 reports the number of images used to average each quality metric for each method. These counts cover the SVG-Stack comparison in Table 1 of the main paper and the SArena and SGP-Bench results reported here.

**S2.1. SArena**

We sample 300 icons from SArena, the benchmark dataset coupled with InternSVG \[29\], and use its released 512×512 rasters as input. StruC achieves the best structural and editability scores except for Stroke IoU, where InternSVG leads (Tab. S2). As on SVG-Stack, it achieves the best raster fidelity among learning-based methods, second only to VTracer. Qualitative comparisons are provided in Fig. S8.

**S2.2. SGP-Bench**

We adapt 300 sampled records from SGP-Bench \[18\] to image-conditioned generation by rendering their source SVGs at 512 × 512 on white and using only these rasters as model inputs. StruC leads all reported structural and editability metrics and achieves the best raster fidelity among

Metric StarVector \[22\] InternSVG \[29\] OmniSVG \[39\] Dots \[41\] LayerTracer \[25\] AdaVec \[40\] VTracer \[17\] StruC

Summed-area MAE ↓ **0.1585** **0.1207** 0.2423 0.4390 1.1344 2.6999 1.0981 0.3525 VeC \[32\] ↑ **0.5919** **0.6610** 0.4119 0.4083 0.3490 0.2941 0.4298 0.3004 Occlusion order \[13\] ↑ **0.6366** **0.7888** 0.5217 0.4366 0.6040 0.3804 0.6304 0.4097 Peel RGB L1 ↓ **0.0573** **0.0402** 0.0855 0.2009 0.1227 1.2457 0.4888 0.6450

Selected amodal IoU ↑ **0.7740** **0.8412** 0.6180 0.5746 0.7124 0.7348 0.7537 0.7388 Stroke IoU ↑ **0.2800** **0.2111** 0.2029 0.0000 0.2051 0.0000 0.0000 0.0000

RGB L1 ↓ **0.0093** **0.0114** 0.0839 0.0452 0.1242 0.0632 0.0650 0.0322 SSIM \[31\] ↑ **0.9581** **0.9507** 0.8543 0.9168 0.8153 0.8990 0.8555 0.9314 FG IoU ↑ **0.9642** **0.9554** 0.7314 0.8630 0.6767 0.8202 0.7951 0.9030

Mean time (s) ↓ 78.66 18.24 11.73 62.30 11.99 15.72 0.0486 3.46 Median time (s) ↓ 15.38 7.10 5.91 14.79 11.13 14.57 0.0457 2.65 Success (%) ↑ 83.00 83.67 100.00 91.33 100.00 100.00 100.00 100.00

Table S2. Image-conditioned SVG generation on SArena. **Best** and **second-best** scores are highlighted. Metric-specific counts are given in Tab. S4.

Metric StarVector \[22\] InternSVG \[29\] OmniSVG \[39\] Dots \[41\] LayerTracer \[25\] AdaVec \[40\] VTracer \[17\] StruC

Summed-area MAE ↓ **0.1342** **0.0688** 0.3451 0.6049 1.1948 2.4377 1.1578 0.4778 VeC \[32\] ↑ **0.4914** **0.5661** 0.2346 0.3536 0.2853 0.2940 0.4351 0.4211 Occlusion order \[13\] ↑ **0.7224** **0.7655** 0.4792 0.4348 0.5329 0.4732 0.5148 0.3996 Peel RGB L1 ↓ **0.0817** **0.0414** 0.1739 0.2801 0.1528 1.1057 0.7362 0.5028

Selected amodal IoU ↑ **0.7476** **0.7680** 0.5392 0.5479 0.6568 0.7452 0.7143 0.6891

RGB L1 ↓ **0.0093** **0.0164** 0.1164 0.0594 0.1282 0.0957 0.0586 0.0361 SSIM \[31\] ↑ **0.9493** **0.9231** 0.7974 0.8850 0.8039 0.8551 0.8468 0.9227 FG IoU ↑ **0.9746** **0.9678** 0.7237 0.8484 0.7043 0.7987 0.8314 0.9254

Mean time (s) ↓ 113.11 28.65 15.73 111.58 11.75 18.56 0.0406 4.18 Median time (s) ↓ 33.00 18.06 12.02 31.57 11.21 17.57 0.0378 3.58 Success (%) ↑ 78.33 71.67 100.00 83.33 100.00 100.00 100.00 100.00

Table S3. Image-conditioned SVG generation on SGP-Bench. **Best** and **second-best** scores are highlighted. Metric-specific counts are given in Tab. S4.

learning-based methods, again second only to VTracer (Tab. S3). We omit Stroke IoU because only three reference scenes contain eligible strokes. Qualitative comparisons are provided in Fig. S9.

**S3. Architecture and Training Details**

We detail the support and feature autoencoders, the relation heads used for assembly, and their training objectives.

**S3.1. Support autoencoder**

The support VAE uses a convolutional encoder to compress the K × 32 × 32 occupancy tensor into an eight-channel K × 8 × 8 latent grid through two factor-of-two downsampling stages in XY, preserving the layer axis. The decoder mirrors this process to recover occupancy logits at the original resolution. Their sigmoid probabilities are thresholded at 0.5 to obtain binary contour support.

**S3.2. Feature autoencoder**

The feature VAE encodes contour geometry and appearance per cell on a 1024 × 1024 grid in each superlayer (Fig. S2). Each fragment is encoded by 19 scalars for its three point coordinates, appearance attributes, closure, and entry/exit cell-boundary labels.

**Cell encoding.** An MLP with widths 19 →128 →64 embeds each fragment. Features are aggregated when multiple fragments share a cell and projected to 32 channels, forming sparse cell features on the 1024×1024 grid. The sparse encoder adopts the ConvNeXt blocks of TRELLIS.2 \[36\] and progressively reduces the XY resolution from 1024 to 512, 256, 128, 64, and 32. Between resolutions, an XY space-to-channel operation gathers each 2 × 2 group into its parent cell, using zeros for the empty cells, and a learned projection maps the gathered features to the next channel width. Depth coordinates remain unchanged.

GT / Others\*StarVector InternSVG Dots Metric(s)

**SVG-Stack** (N = 3, 740) Summed-area MAE 3332 3332 VeC / Selected amodal IoU 3326 3325 Occlusion order Peel RGB L1 3332 3331 Stroke IoU RGB L1 / SSIM / FG IoU 3341 3351

**SArena** (N = 300) Summed-area MAE 287 231 238 257 VeC / Selected amodal IoU Occlusion order 94 63 63 75 Peel RGB L1 Stroke IoU RGB L1 / SSIM / FG IoU

**SGP-Bench** (N = 300) Summed-area MAE / VeC / Selected amodal IoU/Peel RGB L1 Occlusion order 145 102 89 114 RGB L1 / SSIM / FG IoU 300 235 215 250

\*Others: OmniSVG, LayerTracer, AdaVec, VTracer, StruC

Table S4. Evaluated-image counts for SVG-Stack, SArena, and SGP-Bench. GT gives eligible, supported reference scenes; method counts are the quality-score denominators. Grouped metrics have identical counts. Raster counts also equal valid-output counts. Mean/median time and Success use all N attempts per method. Stroke counts include fill-only outputs scored zero (displayed as dashes in the main table). SGP-Bench omits Stroke IoU because only three GT scenes are eligible.

**Layer context and latent encoding.** At the bottleneck, we exchange information across layers by pooling one summary per occupied superlayer and applying self-attention among these summaries. The updated summary is added back to every cell in its superlayer. A linear projection then parameterizes a 32-dimensional Gaussian latent code per active support cell.

**Sparse decoding and fragment prediction.** The decoder mirrors the encoder through five XY upsampling stages, progressively recovering the fine grid from resolution 32 to 1024. At each stage, it predicts occupancy for the four child cells and expands their features, using the predicted occupancy to select active cells during generation. At the finest resolution, an MLP predicts each fragment’s three points, appearance attributes, and an additional 32-dimensional relation descriptor hi.

**S3.3. Contour assembly and paint grouping**

After predicting contour fragments in each cell, we establish their connectivity in two steps. Local completion connects neighboring fragments into chains, and global completion joins compatible chains to form contours. We then group the contours into paint operations and consolidate their appearance attributes.

## Fine fragments Sparse codes Z

## Decoded fragments

Encode Decode

Figure S2. **Feature autoencoder.** Each fine cell stores contour point triplets and their appearance attributes. A sparse encoder compresses these features from 10242to 322; the decoder reconstructs the fine contour fragments.

**Local connectivity completion.** For each fragment i, we consider successor candidates in its own cell and the eight neighboring cells within the same superlayer. A learned predictor scores each candidate connection i →j as eij = floc(hi, hj, ρij), using the two relation descriptors and their Let relative geometry. be the fragment’s three canvas coordinates in fine-grid cell units. The geometric input is

![Equation 5](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-05.png)

![Equation 6](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-06.png)

Here, ∆ij = xin j−xout and ∆mid = xmid −xmid describe i ij j i the endpoint and midpoint offsets, while dij = ∥∆ij∥2 measures the endpoint gap. The unit directions tin iand tout i run from entry to midpoint and from midpoint to exit. Thus, )⊤tin (tout jmeasures tangent agreement across the proposed i connection. The remaining terms indicate a self-connection and the fragment span li = ∥xout −xin i∥2. These scores i rank both successor and predecessor candidates, including a no-connection option for open endpoints. Links are formed only upon mutual selection.

**Global connectivity completion.** Local prediction can leave a contour split into chains when geometric errors create gaps beyond the search neighborhood. To reconnect them, we compare nearby chain ends within each superlayer, restricting candidates to compatible paint types and closure labels. The contour-affinity head Ac estimates whether their endpoint fragments belong to the same contour, while the paint-affinity head Ap estimates whether they belong to the same paint operation. We combine these learned affinities with endpoint distance and tangent agreement in a fixed matching cost,

![Equation 7](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-07.png)

A minimum-cost one-to-one assignment selects joins while retaining the local links and allowing ends to remain unmatched. The matched chains use a learned weighted average of their endpoint positions as a shared connection point. Both completion stages use predicted geometry and relation descriptors without optimizing against the input image.

**Paint grouping and shared attributes.** An assembled contour contains many member fragments with similar but not necessarily identical appearance predictions. We consolidate these predictions into one shared attribute set for each paint operation, which may contain several disconnected contours. We first pool the fragment descriptors within each contour into a summary using learned weights. The paintaffinity head compares these summaries to identify contours that should be painted together. Pairs in the same superlayer and of the same paint type are linked when their paintaffinity probability exceeds 0.5, and connected components define the paint groups. For each group, we pool the descriptors of all its member fragments and decode one shared set of appearance attributes. The grouped contours retain their superlayer’s compositing order.

**S3.4. Losses**

We train the support VAE to reconstruct binary contour occupancy using binary cross-entropy. The feature VAE is supervised on both the decoded fragments and the relations needed to assemble them.

**Fragment reconstruction.** Point coordinates and continuous appearance attributes use MSE losses, while categorical attributes use cross-entropy. Fragment counts are supervised through classification and regression. During sparse upsampling, binary cross-entropy and Dice losses supervise which child cells are active at each resolution.

**Connectivity and shared appearance.** Ground-truth fragment adjacency supervises the local predictor through cross-entropy over successor and predecessor candidates, including the no-connection option at open endpoints. Contour and paint membership supervise the two affinity heads through binary cross-entropy. For connected fragments, a smooth L1 loss encourages their endpoint predictions to agree at the shared junction. We also supervise the appearance decoded from pooled paint features, using MSE for continuous attributes and cross-entropy for categorical attributes, so that the shared prediction agrees with the authored paint operation.

**Latent regularization.** Both VAEs use KL regularization toward a unit Gaussian prior. The support VAE uses weight 10−6, while the feature VAE gradually increases its weight to 10−5during training. After freezing the VAEs, we train the two flow models with the standard velocity-regression objective of flow matching \[10, 35, 36\].

**S3.5. Training details**

We train all four models with AdamW, weight decay 0.01, and optimizer ϵ = 10−8. Learning rates use linear warmup followed by cosine decay. The VAEs are trained first and frozen before training their corresponding flows. Featureflow targets use posterior means; support-flow targets use

one fixed posterior sample per scene. Both are normalized using training-set channel statistics.

**S4. Image-Guided Postprocessing**

**S4.1. RGB matching**

Input w/o RGB w RGB

Input w/o RGB w RGB

Figure S3. **RGB matching.** Each triplet shows the input image and the same predicted geometry before and after matching paint colors to the input.

RGB matching corrects residual color differences after SVG assembly (Fig. S3). With geometry, opacity, and drawing order fixed, each rendered pixel is a weighted sum of the paint colors. Let αk(x) be the rasterized coverage of paint operation k at pixel x, including antialiasing and opacity. Its visible contribution is

![Equation 8](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-08.png)

![Equation 9](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-09.png)

where larger indices are painted later. The remaining transmittance gives the white-background contribution b(x) = k(1 −αk(x)). We therefore fit one RGB triplet per operation by solving

![Equation 10](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-10.png)

![Equation 11](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-11.png)

(S1)

with image pixels arranged as rows. We solve this bounded linear least-squares problem independently for each color channel. Fully hidden operations retain their predicted colors, and all non-RGB attributes remain unchanged.

**S4.2. Image-guided geometry repair**

**Geometry prior from predicted fragments.** Incorrect contour connections can produce large filled-region errors even when the predicted fragments lie close to the desired The **+Geo** variant in main-paper Table 2 adboundary. dresses this failure by reconstructing filled regions directly from the fragments and the input image. It retains the pre-dicted assignment of fragments to paint operations, together with their drawing order, opacity, and appearance.1Figure S4 shows that the raw fragments still capture the eye’s main contours despite substantial errors in the filled prediction.

Fragmentonly GT Predicted +Geo

Figure S4. **Geometry retained despite fill failure.** Fragment only displays all raw predicted fragments without connecting or filling them. +Geo reconstructs filled regions from these fragments and the input image.

Each predicted cell fragment defines two directed line segments through its three points. After expressing the segments in image coordinates, we split each segment at its intersections with the edges of a fixed triangular mesh over the image plane. Each subsegment lies within a single triangle, with its endpoints represented in that triangle’s barycentric coordinates. This subdivision preserves the predicted geometry and directions. For each fill paint, we use these directed subsegments as input to the Signed Heat Method \[2\], obtaining a generalized signed-distance field dk evaluated at pixel centers. We convert the distances to a soft occupancy prior: (S2)

![Equation 12](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-12.png)

Here, τ controls how rapidly the occupancy prior changes across the boundary; we use τ = 2 pixels for all reported repairs.

**Image-guided region optimization.** Let F ⊆{1, . . . , N} index the fill paint operations in the predicted scene, as determined by the source assembly. The fill/stroke assign- We optimize a binary mask mk(x) ∈ ments are fixed. {0, 1} for each k ∈F, indicating whether paint k covers pixel x. Predicted stroke operations retain their geometry, width, and opacity, and contribute fixed rasterized coverage to the composite. Let R(m)(x) be the reconstructed RGB color at pixel x, obtained by compositing the fill masks and fixed strokes using the predicted colors, opacities, and drawing order. We seek masks whose composite matches the input image, while remaining consistent with the fragment-derived occupancy prior and avoiding unnecessary boundaries. These requirements give the objective

![Equation 13](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-13.png)

![Equation 14](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-14.png)

(S3)

![Equation 15](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-15.png)

![Equation 16](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-16.png)

![Equation 17](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-17.png)

where N contains horizontal and vertical pixel neighbors. The first term measures squared RGB reconstruction error; the second penalizes disagreement with the Heat prior. The third penalizes placing a mask boundary between neighboring pixels. This penalty is reduced when the pixel pair lies

near a predicted fragment or has a large input-color difference. The normalization s is the mean squared contrast of the predicted fill colors against white, after applying their opacities and averaging over fills and RGB channels, with a minimum of 0.01. It is computed once per image and held fixed. We initialize each mask by thresholding pk at 0.5. Starting with the frontmost fill, we hold all other masks fixed and compute the cost of filling or emptying each pixel. A binary graph cut jointly selects these pixel labels, including the boundary penalties; the new mask is accepted only if the total energy in Eq. (S3) decreases. We make at most three passes through the fills: front to back, back to front, then front to back, stopping when a pass makes no changes. This procedure does not guarantee a joint global minimum. For a single nearly opaque dark fill, a special case uses RGBderived coverage for the image and boundary costs and runs one graph cut.

**Contour extraction and Bézier fitting.** We extract the 0.5 isolines of each optimized binary mask using marching squares and fit the resulting contours with corner-preserving cubic Bézier curves. The fitted contours are exported as SVG fills with the even–odd fill rule.

**Runtime.** On one AMD EPYC 7R13 CPU thread without a GPU, complete repair averaged 13.66 s/image with the solver initialized. This includes Bézier fitting, color matching, and export; Table 2 adds the 13.66 s pilot mean to Ours’ 2.83 s inference.

**S5. Metric Definitions**

Table S4 lists the number of images contributing to each quality score in the main SVG-Stack comparison and our SArena and SGP-Bench comparisons. Metrics with identical counts share a row. The raster rows also give the number of available valid outputs; smaller structural or editability counts reflect GT applicability and evaluator limitations, not a minimum reconstruction-quality threshold. We average component-based (e.g., VeC, Selected amodal IoU) and pair-based (e.g., Occlusion order) scores first within each scene, then across scenes. Let Ωdenote the raster canvas with P pixels, and let X X denote the reference and predicted SVG scenes. We andˆ︁ use Ai for a complete authored shape and Vi for its visible region after compositing; hats denote their predicted counterparts. We split disconnected paint components, preserving holes, appearance, and source order.

**S5.1. Structural quality**

**Summed-area MAE.** Treat fills and strokes as separate paint operations. Let ci(x) ∈\[0, 1\] be isolated antialiased coverage with positive opacity set to one, preserving stroke

style, fill rules, and supported clipping. Define

![Equation 18](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-18.png)

(S4) Occluded paint contributes; holes do not. This measures total painted area in canvas units, can exceed one, and does not assess grouping. **VeC.** VeC measures whether predicted elements remain within the boundaries of visible GT components, following Wang et al. \[32\]. For target Vi, let Ti = {j : |ˆ︁Vj ∩Vi| \> 0} contain all intersecting predictions. We compute

![Equation 19](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-19.png)

(S5)

All intersecting elements contribute equally without subset selection. Thus, VeC measures containment purity rather than coverage or fragmentation; a target with no intersecting prediction receives zero. **Occlusion order.** We adapt the pixel-pair ordering evaluation of Illustrator’s Depth \[13\] to observable overlapping GT pairs. For each eligible back/front pair (i, j), we sample Q = 4096 pixel pairs (pq, qq) from its visible cores. Letˆ︁d(x) be the source paint-order index visibly covering x, with −1 denoting uncovered pixels. The score is

![Equation 21](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-21.png)

(S6)

This tests whether the prediction preserves the GT front– back relation at fixed pixel locations, without element matching. Missing coverage, ties, and reversals receive zero credit. We ignore disjoint pairs and omit scenes with no eligible pair from this metric. **Peel RGB L1.** Peel RGB L1 evaluates the content revealed as frontmost layers are removed. We construct an overlap graph independently for each scene, connecting i →j when j is painted later and their alpha supports (a \> 0.05) overlap by at least four pixels. The resulting peel depth is

![Equation 23](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-23.png)

(S7)

Elements at the same depth are removed together as a superlayer, computed from split components independently of model slots. Let DX = maxi hi (zero if empty) and R(k) render only hi \> k on white. With K = max(DX, D ˆ︁ X), we compute

X

![Equation 24](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-24.png)

(S8)

We accumulate error after the first peel until *both* scenes are empty and normalize by GT depth. Extra predicted groups can therefore contribute after GT is empty, and the score can exceed one. Reordering disjoint elements does not affect the score; RGB L1 complements it for errors that disappear after the first peel.

**S5.2. Editability**

**Selected amodal IoU.** Selected amodal IoU measures whether visible selections recover the full authored shapes that editing may expose. For each target Vi, we start with Ji = ∅and greedily add the prediction maximizing visibleunion IoU with Vi. Selection stops when the best improvement is at most 10−8or 64 components have been selected, with ties following component order. We then compare the selected full shapes:

![Equation 20](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-20.png)

(S9)

Here IoU(A, B) = |A ∩B|/|A ∪B|. Selection uses no hidden GT geometry and may reuse predictions across targets; an empty selection receives zero. The reference is the full *authored* shape, rather than unobserved geometry never drawn. **Stroke IoU.** Stroke IoU rewards geometry recovered as editable stroke primitives. We render actual strokes with fills disabled, preserving width, opacity, transforms, and style. Stroke subpaths are split only when rendering is preserved, and masks require alpha \> 0.5 and at least eight pixels. We use maximum-IoU one-to-one matching M between GT masks G1, . . . , Gn and predicted masks P1, . . . , Pm:

![Equation 22](assets/struc-structured-svg-generation-via-contour-latent-flow-f092e8c0/eq-22.png)

(S10)

Missing strokes and fill substitutes receive zero credit, while scenes with n = 0 are inapplicable. The score measures stroke recovery rather than color or precision, since unmatched predictions are not directly penalized.

**S5.3. Raster fidelity, efficiency, and reliability**

Let I be the reference raster andˆ︁I the unsplit final SVG render, both on white. We measure mean color error using **RGB L1** (↓), defined as ∥ˆ︁I −I∥1/(3P), and local image similarity using **SSIM** (↑) \[31\]. **Foreground IoU** (↑) measures overlap between the non-white supports F(I) = {x : minc Ic(x) \< 0.98} and F(ˆ︁I), assigning one when both are empty. We report this IoU as a fraction in additional benchmarks and a percentage in the main table. We report **mean and median time** over recorded inference attempts, including failures, and **Success (%)** as the fraction returning valid final SVGs irrespective of quality.

Both summaries use all 300 attempts per method on SArena and SGP-Bench. Archived timings exclude offline refinement and metric computation; our main timings include generation and postprocessing.

**S6. Additional Qualitative Results**

**S6.1. Support and postprocessing ablations**

Figure S5 shows additional qualitative results on ablation experiments. *w/o S* trains only the feature VAE and flow on a dense grid; *GT-S* supplies ground-truth support; *w/o* *RGB* omits color matching from *Ours*; *+Geo* reconstructs fills from the predicted fragments using image-guided geometry repair, retaining the source assembly’s paint groups and strokes.

GT No support GT support No RGB StruC + Geo fix

Figure S5. **Support and postprocessing ablations.** Each row compares the input with five pipeline variants. The columns labeled No support, GT support, No RGB, and + Geo fix correspond to *w/o S*, *GT-S*, *w/o RGB*, and *+Geo*, respectively. These examples are selected to highlight differences between the variants, particularly the effect of connectivity repair.

**S6.2. Additional SVG-Stack comparisons**

Figures S6 and S7 show additional SVG-Stack test results using predicted support and RGB matching, extending the main paper’s result gallery. Each example pairs the rasterized scene with its separated superlayers. Missing or invalid outputs have blank layer views.

Figure S6. **Additional SVG-Stack comparisons.** Each example shows the rendered scene above its separated superlayers. All predictions are generated from the input image.

Figure S7. **Additional SVG-Stack comparisons, continued.** Generation settings and display conventions follow Fig. S6.

Figure S8. **Image-conditioned SVG generation on SArena.** Each example pairs the rendered SVG with its separated superlayers.

Figure S9. **Image-conditioned SVG generation on SGP-Bench.** Inputs are rendered from the source SVGs. Generation settings and display conventions follow Fig. S8.

## References

\[1\] Alexandre Carlier, Martin Danelljan, Alexandre Alahi, and Radu Timofte. DeepSVG: A Hierarchical Generative Net*arXiv preprint* work for Vector Graphics Animation. *arXiv:2007.11301*, 2020. 1, 2

\[2\] Nicole Feng and Keenan Crane. A heat method for generalized signed distance. *ACM Transactions on Graphics*, 43(4), 2024. 5, 14

\[3\] David Ha and Douglas Eck. A neural representation of sketch drawings. In *International Conference on Learning* *Representations*, 2018. 2

\[4\] Juncheng Hu, Ziteng Xue, Guotao Liang, Anran Qi, Buyu Li, Sheng Wang, Dong Xu, and Qian Yu. AmodalSVG: Amodal Image Vectorization via Semantic Layer Peeling. *arXiv preprint arXiv:2604.10940*, 2026. 2

\[5\] Teng Hu, Ran Yi, Baihong Qian, Jiangning Zhang, Paul L Rosin, and Yu-Kun Lai. Supersvg: Superpixel-based scalable vector graphics synthesis. In *2024 IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition (CVPR)*, pages 24892–24901. IEEE, 2024. 2

\[6\] Omri Kaduri, Kate Feingold, Phillip Isola, and Tali Dekel. Reinforcement learning from intermediate renders for image-to-code generation. *arXiv preprint arXiv:2609.34587*, 2026. 2

\[7\] Jaerin Lee, Kanggeon Lee, and Kyoung Mu Lee. Vector scaffolding: Inter-scale orchestration for differentiable image vectorization. In *European Conference on Computer Vi-* *sion*, pages 571–587. Springer, 2026. 2

\[8\] Tzu-Mao Li, Michal Lukáˇc, Michaël Gharbi, and Jonathan Ragan-Kelley. Differentiable vector graphics rasterization for editing and learning. *ACM Transactions on Graphics*, 39 (6):193:1–193:15, 2020. 1, 2

\[9\] Guotao Liang, Zhangcheng Wang, Juncheng Hu, Haitao Zhou, Ziteng Xue, Jing Zhang, Dong Xu, and Qian Yu. Render-in-the-loop: Vector graphics generation via visual self-feedback. In *European Conference on Computer Vision*,

pages 229–245. Springer, 2026. 2

\[10\] Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow Matching for Generative Modeling. *arXiv preprint arXiv:2210.02747*, 2022. 5, 13

\[11\] Raphael Gontijo Lopes, David Ha, Douglas Eck, and Jonathon Shlens. A learned representation for scalable vector graphics. In *2019 IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pages 7929–7938. IEEE, 2019. 2

\[12\] Xu Ma, Yuqian Zhou, Xingqian Xu, Bin Sun, Valerii Filev, Nikita Orlov, Yun Fu, and Humphrey Shi. Towards Layer- Wise Image Vectorization. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition*, pages 16314–16323, 2022. 1, 2

\[13\] Nissim Maruani, Peiying Zhang, Siddhartha Chaudhuri, Matthew Fisher, Nanxuan Zhao, Vladimir G Kim, Pierre Alliez, Mathieu Desbrun, and Wang Yifan. Illustrator’s depth: Monocular layer index prediction for image decomposition. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition*, pages 26824–26834, 2026. 2, 5, 6, 7, 10, 11, 15

\[14\] Haoran Mo, Zhongyue Guan, Yixin Hu, and Zeyu Wang. Layerinbetween: Occlusion-aware stroke correspondence and inbetweening with automatic layering. *ACM Transac-* *tions on Graphics (TOG)*, 45(4):1–18, 2026. 2

\[15\] OpenAI. GPT-6 Astra: A new generation of intelligence.

https://openai.com/index/gpt- 6- astra/, 2026. 10

\[16\] Sagi Polaczek, Yuval Alaluf, Elad Richardson, Yael Vinker, and Daniel Cohen-Or. Neuralsvg: An implicit representa- In *2025 IEEE/CVF In-* tion for text-to-vector generation. *ternational Conference on Computer Vision (ICCV)*, pages 15458–15468. IEEE, 2025. 2

\[17\] Sanford Pun and Chris Tsang. Vtracer: Raster to vector graphics converter, 2020. 1, 2, 5, 6, 7, 11

\[18\] Zeju Qiu, Weiyang Liu, Haiwen Feng, Zhen Liu, Tim Z Xiao, Katherine M Collins, Joshua B Tenenbaum, Adrian Weller, Michael J Black, and Bernhard Schölkopf. Can large language models understand symbolic graphics programs? *arXiv preprint arXiv:2408.08313*, 2024. 6, 10

\[19\] Recraft. Recraft API. `https://www.recraft.ai/` api. 10

\[20\] Pradyumna Reddy, Michael Gharbi, Michal Lukac, and Niloy J. Mitra. Im2Vec: Synthesizing Vector Graphics without Vector Supervision. *arXiv preprint arXiv:2102.02798*, 2021. 2

\[21\] Leo Sampaio Ferraz Ribeiro, Tu Bui, John Collomosse, and Moacir Ponti. Sketchformer: Transformer-based representation for sketched structure. In *2020 IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 14141–14150. IEEE, 2020. 2

\[22\] Juan A. Rodriguez, Abhay Puri, Shubham Agarwal, Issam H. Laradji, Pau Rodriguez, Sai Rajeswar, David Vazquez, Christopher Pal, and Marco Pedersoli. StarVector: Generating Scalable Vector Graphics Code from Images and Text. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition*, 2025. 1, 2, 5, 6, 11

\[23\] Peter Selinger. Potrace: a polygon-based tracing algorithm,

2003. 2

\[24\] Oriane Siméoni, Huy V. Vo, Maximilian Seitzer, Federico Baldassarre, Maxime Oquab, Cijo Jose, Vasil Khalidov, Marc Szafraniec, Seungeun Yi, Michaël Ramamonjisoa, Francisco Massa, Daniel Haziza, Luca Wehrstedt, Jianyuan Wang, Timothée Darcet, Théo Moutakanni, Leonel Sentana, Claire Roberts, Andrea Vedaldi, Jamie Tolan, John Brandt, Camille Couprie, Julien Mairal, Hervé Jégou, Patrick La*arXiv preprint* batut, and Piotr Bojanowski. DINOv3. *arXiv:2508.10104*, 2025. 5

\[25\] Yiren Song, Danze Chen, and Mike Zheng Shou. Layer- Tracer: Cognitive-Aligned Layered SVG Synthesis via Diffusion Transformer. *arXiv preprint arXiv:2502.01105*, 2025. 2, 5, 6, 11

\[26\] Z-Image Team. Z-image: An efficient image generation foundation model with single-stream diffusion transformer. *arXiv preprint arXiv:2511.22699*, 2025. 7

\[27\] Vikas Thamizharasan, Difan Liu, Matthew Fisher, Nanxuan Zhao, Evangelos Kalogerakis, and Michal Lukac. NIVeL: Neural Implicit Vector Layers for Text-to-Vector Generation. *arXiv preprint arXiv:2405.15217*, 2024. 2

\[28\] Yael Vinker, Ehsan Pajouheshgar, Jessica Y. Bo, Roman Christian Bachmann, Amit Haim Bermano, Daniel Cohen-Or, Amir Zamir, and Ariel Shamir. CLIPasso: *arXiv preprint* Semantically-Aware Object Sketching. *arXiv:2202.05822*, 2022. 2

\[29\] Haomin Wang, Jinhui Yin, Qi Wei, Wenguang Zeng, Lixin Gu, Shenglong Ye, Zhangwei Gao, Yaohui Wang, Yanting Zhang, Yuanqi Li, et al. InternSVG: Towards Unified SVG Tasks with Multimodal Large Language Models. In *Interna-* *tional Conference on Learning Representations*, 2026. 2, 5, 6, 10, 11

\[30\] Yizhi Wang and Zhouhui Lian. Deepvecfont: synthesizing high-quality vector fonts via dual-modality learning. *ACM* *Transactions on Graphics (TOG)*, 40(6):1–15, 2021. 2

\[31\] Zhou Wang, Alan C. Bovik, Hamid R. Sheikh, and Eero P. Simoncelli. Image quality assessment: From error visibility to structural similarity. *IEEE Transactions on Image Pro-* *cessing*, 13(4):600–612, 2004. 6, 7, 10, 11, 15

\[32\] Zhenyu Wang, Jianxi Huang, Zhida Sun, Daniel Cohen-Or, and Min Lu. Layered image vectorization via semantic simplification. *arXiv preprint arXiv:2406.05404*, 2024. Version 1, Section 8: VeC containment threshold greater than 90 percent. 5, 6, 7, 10, 11, 15

\[33\] Ronghuan Wu, Wanchao Su, Kede Ma, and Jing Liao. Iconshop: Text-guided vector icon synthesis with autoregressive transformers. *ACM Transactions on Graphics (TOG)*, 42(6): 1–14, 2023. 1, 2

\[34\] Ronghuan Wu, Wanchao Su, and Jing Liao. LayerPeeler: Autoregressive Peeling for Layer-wise Image Vectorization. *arXiv preprint arXiv:2505.23740*, 2025. 2, 10

\[35\] Jianfeng Xiang, Zelong Lv, Sicheng Xu, Yu Deng, Ruicheng Wang, Bowen Zhang, Dong Chen, Xin Tong, and Jiaolong Yang. Structured 3D Latents for Scalable and Versatile 3D Generation. *arXiv preprint arXiv:2412.01506*, 2024. 2, 5, 13

\[36\] Jianfeng Xiang, Xiaoxue Chen, Sicheng Xu, Ruicheng Wang, Zelong Lv, Yu Deng, Hongyuan Zhu, Yue Dong, Hao Zhao, Nicholas Jing Yuan, and Jiaolong Yang. Native

and Compact Structured Latents for 3D Generation. *arXiv* *preprint arXiv:2512.14692*, 2025. 2, 3, 4, 5, 11, 13

\[37\] Ximing Xing, Juncheng Hu, Ziteng Xue, Jing Zhang, Buyu Li, Sheng Wang, Dong Xu, and Qian Yu. Svgfusion: A vaediffusion transformer for vector graphic generation. *arXiv* *preprint arXiv:2412.10437*, 2024. 2

\[38\] Ximing Xing, Ziteng Xue, Zhenxi Li, Weicong Liang, Linqing Wang, Zhantao Yang, Tiankai Hang, Zijin Yin, Qinglin Lu, Chunyu Wang, et al. Hierarchical svg tokenization: Learning compact visual programs for scalable vector graphics modeling. *arXiv preprint arXiv:2604.05072*, 2026. 2

\[39\] Yiying Yang, Wei Cheng, Sijin Chen, Xianfang Zeng, Fukun Yin, Jiaxu Zhang, Liao Wang, Gang Yu, Xingjun Ma, and Yu-Gang Jiang. Omnisvg: A unified scalable vector graphics generation model. *Advances in Neural Information Process-* *ing Systems*, 38:113670–113696, 2026. 1, 2, 5, 6, 11

\[40\] Kaibo Zhao, Liang Bao, Yufei Li, Xu Su, Ke Zhang, and Xiaotian Qiao. Less is more: Efficient image vectorization with adaptive parameterization. In *2025 IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition (CVPR)*, pages 18166–18175. IEEE, 2025. 2, 5, 6, 11

\[41\] Handong Zheng, Yumeng Li, Kaile Zhang, Liang Xin, Guangwei Zhao, Hao Liu, Jiayu Chen, Jie Lou, Qi Fu, Rui Yang, et al. Multimodal ocr: Parse anything from documents. *arXiv preprint arXiv:2603.13032*, 2026. 5, 6, 11

\[42\] Leonardo Zini, Elia Frigieri, and Lorenzo Baraldi. A scalable vector graphics latent space. In *European Conference* *on Computer Vision*, pages 100–117. Springer, 2026. 2

## Footnotes

1For +Geo, paint groups and strokes come from the source assembly, before Ours’ final affinity-assembled stroke export and per-contour RGB grouping.
