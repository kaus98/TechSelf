---
title: "ManyUp: Multi-View Any Feature Upsampling"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.10935"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:12:15+00:00"
tags: []
---

# ManyUp: Multi-View Any Feature Upsampling

_Original: https://arxiv.org/pdf/2612.10935_

![Figure 1](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-01.png)

*Figure 1. **Teaser.** 2D visual foundation models (VFMs) \[12, 45, 58, 66\] produce low-resolution and view-inconsistent features. **ManyUp** jointly upsamples and aggregates multi-view features from any frozen VFM in a single feed-forward pass, yielding fine-grained, viewconsistent representations. These representations can be readily applied to downstream 3D tasks such as open-vocabulary segmentation, part segmentation, and part-aware grasping.*

## Abstract

*Lifting 2D features from pretrained visual foundation mod-* *els (VFMs) onto reconstructed 3D geometry is a compelling* *paradigm for open-world 3D scene understanding, yet it* *faces two tightly coupled challenges: coarse patch reso-* *lution and cross-view inconsistency. Existing approaches* *address these issues in isolation. We introduce* **ManyUp** *(*M*ulti-view* **Any** *Feature* **Up***sampling), a feature-agnostic* *framework that jointly upsamples and aggregates multi-* *view features from any frozen VFM in a single feed-forward* *pass.* *Learning correspondences implicitly via all-to-all* *cross-view attention scales poorly to dense pixel queries* *and tends to overfit to a specific backbone. Instead, we use* *dense 3D pointmaps readily available from geometric foun-* *dation models as an explicit geometric bridge across views.* *Specifically, ManyUp extends the local 2D window atten-* *tion to a multi-view 3D neighborhood, in which each high-* *resolution pixel query attends to its* K *nearest 3D patches* *across all views. Trained once, ManyUp generalizes zero-* *shot to unseen VFMs while preserving their native feature* *spaces. Across 2D and 3D tasks including open-vocabulary*

\*Equal contribution. †Corresponding author.

*segmentation, mask transfer, part segmentation, part-aware* *grasping, and robot manipulation policy learning, ManyUp* *consistently outperforms prior upsampling and lifting base-* *lines, and matches or surpasses recent self-supervised 3D* *foundation models under 3D linear probing.*

## 1. Introduction

3D scene understanding from multi-view images is a longstanding goal in computer vision, enabling applications in autonomous driving \[5\], augmented reality \[4\], and robotic manipulation \[73\]. As individual images often capture only partial observations, holistic scene understanding typically proceeds in two stages: recovering the underlying 3D geometry and endowing it with rich semantic representations. While advances in feed-forward geometric foundation models like VGGT \[70\] and Depth Anything 3 \[37\] make it possible to obtain dense, pixel-aligned 3D pointmaps directly from unposed multi-view images, learning generalizable semantic representations directly in 3D remains bottlenecked mostly due to the limited scalability of 3D scan data \[42\]. To bridge this gap, the standard paradigm is to lift 2D features from pretrained visual foundation models (VFMs), such as CLIP \[47\], SigLIP \[85\], and

![Figure 2](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-02.png)

*Figure 2. **Limitations of existing approaches.** Red dots mark corresponding points near object boundaries across views. (a) Methods that upsample each view independently (AnyUp \[74\], NAF \[7\]) capture fine details in each region, but break multi-view consistency, where the features at corresponding points differ between views. (b) 3D-aware encoders \[53, 84\] increase feature similarity at corresponding points, but their features remain blurry around boundaries and fail to separate fine details.*

DINOv2/v3 \[45, 58\], onto the reconstructed 3D point clouds \[28, 32, 46\]. Trained on web-scale 2D image and image-text corpora without requiring 3D annotations, these VFMs capture rich, transferable semantic priors that support a wide range of downstream tasks \[12, 13\]. Despite their strong semantic priors, directly lifting pre-trained VFM features to multi-view 3D scenes exposes a fundamental mismatch between dense 3D geometry and patch-level 2D features, introducing two challenges: **coarse** **spatial resolution** and **cross-view inconsistency**. First, VFMs often encode images on coarse patch grids (e.g., 14 × 14 or 16 × 16 pixels per token), where a single patch token often spans multiple distinct objects or thin boundaries. When lifted to fine-grained 3D point clouds, spatially distinct 3D structures within the same patch inherit identical, over-smoothed features. Second, because VFMs process each image independently, features corresponding to the exact same 3D surface often vary across viewpoints due to changes in camera perspective, occlusion, and illumination \[84\], leading to noisy and conflicting representations when aggregated in 3D. We observe that while these two challenges are tightly coupled and should be addressed jointly, existing approaches have only tackled them independently \[15, 24, 83, 84\]. On one hand, feature-agnostic upsamplers such as AnyUp \[74\] and NAF \[7\] recover pixel-level spatial details from coarse VFM tokens while preserving their pretrained semantic space. However, because they operate strictly on single images, applying them to multi-view scenes requires upsampling each view independently, which ignores complementary multi-view observations and amplifies cross-view discrepancies (Fig. 2-(a)). On the other hand, 3Daware encoders such as FiT3D \[84\] and MVFM \[53\] adapt 2D backbones to enforce cross-view consistency by increasing the similarity of corresponding features. Yet, operating

at the coarse patch level forces entire patches that share only partial 3D overlap to become similar, blurring object boundaries and causing the transformed features to drift away from the VFM’s original semantic space (Fig. 2-(b)). In this work, we argue that spatial upsampling and cross-view aggregation are synergistic and should be solved simultaneously: resolving fine-grained pixel boundaries disambiguates which exact 3D surfaces correspond across views, while aggregating multi-view observations provides complementary cues to sharpen local details. Building on this insight, we introduce **ManyUp** (Multi-view **Any** Feature **Up**sampling), a lightweight, feature-agnostic framework that jointly upsamples and aggregates multi-view VFM features in a single feed-forward pass. Revisiting the local query-key attention formulation of AnyUp \[74\], we elevate the upsampling operation from a 2D intra-image neighborhood to a 3D multi-view neighborhood. Specifically, high-resolution target queries attend not only to local patches within the same view, but also to patch tokens across all views simultaneously. Crucially, rather than relying on costly all-to-all multi-view attention to implicitly learn cross-view correspondences from scratch as in prior alignment networks \[53\], we directly exploit the 3D pointmaps from off-the-shelf GFMs as an explicit geometric guide. Specifically, for each highresolution target query pixel, we use the pointmap coordinates to restrict cross-attention solely to the K-nearest patch tokens in 3D space across all views. We then guide the attention weights with two complementary geometric cues from the pointmaps: relative 3D position, injected via *3D Rotary Positional Embeddings (3D RoPE)* between the query point and each patch centroid, and *3D patch ex-* *tent*, modeled via the 3D covariance of points within each patch to favor compact surface patches over those straddling depth boundaries. This pointmap-driven formulation

substantially reduces computational overhead by pruning irrelevant cross-view tokens, accurately resolves fine 3D object boundaries across views, and seamlessly preserves AnyUp’s feature-agnostic architecture. Without per-backbone fine-tuning, ManyUp serves as a general-purpose, zero-shot multi-view upsampler for arbitrary frozen VFMs. Because ManyUp outputs pixel-dense, view-consistent feature maps, the resulting features can be evaluated directly on 2D multi-view tasks or seamlessly lifted onto 3D point clouds without coarse-to-fine resolution mismatches. In 2D, ManyUp consistently outperforms single-view upsamplers and multi-view feature baselines on open-vocabulary semantic segmentation, multi-view mask transfer, and cross-view correspondence. When lifted to 3D across diverse downstream tasks, including 3D part segmentation, part-aware grasping, and robot manipulation policy learning, our representations yield substantial gains over prior feature lifting schemes. Most notably, under 3D linear probing on ScanNet200 \[52\] and ScanNet++ \[81\], ManyUp’s lifted 2D features achieve competitive or superior performance compared to recent self-supervised 3D point cloud foundation models \[75, 86, 87\], demonstrating its effectiveness in unlocking a wide range of 3D applications from existing 2D foundation models.

## 2. Related work

**3D representation learning and feature lifting.** Generalizable 3D representations are typically acquired either by pretraining directly on 3D point clouds or by lifting 2D visual foundation models (VFMs) \[45, 47, 58, 85\] into 3D. Native 3D encoders such as Sonata \[75\], Concerto \[86\], and Utonia \[87\] learn point transformers via self-distillation on curated 3D scans (with Concerto and Utonia further distilling 2D VFM features), yet remain bounded by 3D dataset scale and lack native language alignment. Conversely, 2D-to-3D feature lifting transfers web-scale VFM priors into 3D for open-vocabulary scene/part understanding \[16, 25, 40, 46\] and manipulation \[56, 73\] by pooling back-projected per-view features (OpenScene \[46\], ConceptFusion \[25\], COPS \[16\]), distilling features into perscene radiance fields \[29, 91\], or regressing 3D Gaussian features in a feed-forward pass (LSM \[14\], C3G \[2\]). However, projection- and field-based pipelines aggregate independently extracted per-view features in 3D, whereas feedforward lifters require VFM-specific training. ManyUp instead performs geometry-guided cross-view aggregation during upsampling across arbitrary VFMs, seamlessly supporting both direct 2D multi-view tasks and 3D featurelifting pipelines. **3D-aware foundation features.** Because 2D VFMs (e.g., CLIP \[47\], SigLIP \[85\], DINOv2/v3 \[45, 58\]) are trained on single images, their patch representations suffer from cross-view inconsistency under viewpoint changes and oc-

clusions \[13, 84\]. To address this problem, several prior works attempt to instill 3D awareness into the backbone. FiT3D \[84\] distills scene-optimized 3D Gaussian features into 2D encoders, You *et al*. \[83\] fine-tune backbones for multi-view equivariance, and MVFM \[53\] inserts poseconditioned cross-view attention adapters. Yet, modifying or adapting the encoder requires per-backbone training, risks drifting from the original VFM embedding space, and still outputs coarse patch-level tokens. ManyUp instead keeps the VFM frozen and enforces cross-view consistency at pixel resolution during upsampling, better preserving the native feature space. **Feature upsampling.** To recover pixel-level detail from coarse VFM patch grids, learned upsamplers such as FeatUp \[15\], LoftUp \[24\], and JAFAR \[8\] improve upon classical non-parametric guided filtering \[20, 30\] using highresolution RGB guidance, while AnyUp \[74\], NAF \[7\], and PixelUp \[59\] further generalize across arbitrary VFM backbones with a single feature-agnostic model. However, all existing upsamplers process each image independently, ignoring multi-view cues and offering limited gains over standard interpolation when lifted to 3D \[77\]. To bridge this gap, ManyUp generalizes feature-agnostic upsampling to process multiple views jointly, integrating cross-view aggregation directly into the upsampling process.

## 3. Methodology

We introduce ManyUp, a lightweight, feature-agnostic framework that jointly upsamples and aggregates lowresolution features from any frozen VFM across multiple views of a scene. We first revisit single-view featureagnostic upsampling (§ **3.1**) and formulate the multi-view feature upsampling problem (§ **3.2**). We then describe our architecture (§ **3.3**) and finally present our training objectives (§ **3.4**). The overall architecture is illustrated in Fig. 3.

### 3.1. Preliminary: Single-view feature upsampling

RH×W ×3 ∈ Given a high-resolution RGB image I

and a frozen pretrained vision encoder E(·), extracting features yields a coarse, patch-level feature map p := E(I) ∈Rh×w×c, where h = H/s and w = W/s for a patch stride s, and c denotes the feature dimension specific to E(·). The goal of single-view feature upsampling \[7, 15, 24, 74\] is to learn an upsampler fsingle that recovers a pixeldense feature map q := fsingle(p, I) ∈RH×W ×cwhile pre-serving the semantics of the original feature space. To generalize across arbitrary encoders E(·) with varying channel dimensions c, AnyUp \[74\] formulates up-sampling as a local window cross-attention operation over the raw VFM features. Specifically, using lightweight convolutional stems and a channel-agnostic projection ∈ layer, AnyUp extracts pixel-level query features Q RH×W ×dfrom I and patch-level key features K ∈

![Figure 3](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-03.png)

*Figure 3. **Architecture overview.** (a) Given multi-view RGB images, low-resolution VFM features, and 3D pointmaps, ManyUp encodes the RGB images into pixel-level queries, fuses RGB and projected VFM features into patch-level keys, and uses the raw VFM tokens directly as values. Each pixel-level query then attends over the patch-level keys to aggregate its corresponding VFM features. (b) Since each query must aggregate features across multiple views, we retrieve its K nearest patches in 3D space using the pointmaps, and employ 3D RoPE and 3D variance modeling so that the query attends to the corresponding multi-view features.*

Rh×w×dfrom the downsampled image and p, where d is a fixed internal hidden dimension independent of c. Let u ∈{1, . . . , H} × {1, . . . , W} index a high-resolution pixel coordinate and v ∈{1, . . . , h} × {1, . . . , w} index a coarse patch on the low-resolution grid (each covering an s × s pixel block). For each query pixel u, the upsampled feature q(u) ∈Rcis computed by attending over a local 2D spatial window N2D(u) of surrounding coarse patches v while using the unprocessed VFM patch tokens p(v) directly as values, i.e., q(u) =P

v∈N2D(u)αu,v p(v), with attention weights:

![Equation 1](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-01.png)

where ϕ(·, ·) denotes 2D relative positional encoding \[61\].

### 3.2. Multi-view feature upsampling

Extending feature upsampling to multi-view scenes, we consider a set of N RGB images {Ii ∈RH×W ×3}N i=1observing a 3D scene and their corresponding low-resolution VFM feature maps {pi := E(Ii) ∈Rh×w×c}N i=1. Rather than upsampling each view i in isolation via fsingle(pi, Ii), which ignores complementary observations from other viewpoints and fails to enforce cross-view consistency, our goal is to learn a single feature-agnostic multi-view upsampler fmulti that jointly processes all N views:

![Equation 2](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-02.png)

multi Specifically, fmulti aims to recover pixel-dense feature maps {qi}N i=1that are both spatially sharp and consistent across views for any pixels observing the same 3D surface, while remaining within the pretrained feature space of E(·) across arbitrary channel dimensions c.

### 3.3. Architecture

**Bridging views via off-the-shelf 3D pointmaps.** To realize fmulti in Eq. (2), each target query pixel (i, u) must aggregate patch features not only from its own view i, but also from corresponding regions across all other views. In single-view upsampling (Eq. (1)), candidate patches v are easily selected using a local 2D window N2D(u) because pixel queries and patch keys share the same 2D image grid. Across multiple views, however, 2D coordinates no longer share a common reference frame and provide no direct correspondence. To bypass this issue, prior multi-view adapters \[53\] often apply all-to-all cross-view attention to implicitly learn correspondences from scratch. However, while all-to-all attention is feasible at the coarse patch grid (h × w), we observe that scaling it to dense pixel-level queries (H × W) quickly becomes computationally prohibitive, severely restricting the number of input views and output resolution. Furthermore, training an upsampler to implicitly discover cross-view correspondences often becomes backbone-specific, restricting general utilization. Instead, we observe that recent feed-forward geometric foundation models (GFMs) such as VGGT-Ω\[71\] already excel at robustly estimating dense, pixel-aligned 3D pointmaps {Xi ∈RH×W ×3}N i=1and confidence maps {ωi ∈RH×W}N i=1directly from unposed images. Rather than re-learning cross-view correspondence within the upsampler, we introduce a more efficient and effective approach of directly leveraging these predicted 3D pointmaps from off-the-shelf GFMs as an explicit geometric bridge across views. **Pointmap-guided 3D neighborhood aggregation.** To connect fine-grained pixel queries (i, u) with coarse patch keys (j, v) across views using {Xi}N i=1, we first map both into

the shared 3D coordinate space. After jointly normalizing the pointmaps to a canonical scene center and scale, each high-resolution query pixel (i, u) maps directly to a single 3D coordinate xi,u = Xi(u) ∈R3. Because each coarse patch (j, v) in view j covers an s × s block of pixels, we summarize its 3D location by the confidence-weighted 3D centroid µj,v ∈R3of the pixels within patch v. We then generalize the intra-view 2D window N2D(u) to a multi-view 3D neighborhood N3D(i, u). This neighborhood is defined as the set of up to K patches (j, v) across all N views (including view i) whose 3D centroids µj,v are closest in Euclidean distance to the centroid of the coarse patch containing query pixel (i, u). Using the unprocessed VFM tokens pj(v) as values, the upsampled feature qi(u) ∈Rcis computed as a unified cross-view weighted average:

![Equation 3](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-03.png)

![Equation 4](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-04.png)

![Equation 5](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-05.png)

where ℓ(i,u),(j,v) is the geometry-aware attention logit between query (i, u) and key patch (j, v), which we detail next. Jointly normalizing attention weights via a single softmax across views allows candidate patches from all viewpoints to directly contribute according to their visual and geometric affinity, naturally prioritizing views that capture the target 3D surface at closer range, finer spatial resolution, or without occlusion. At the same time, pruning attention to the K-nearest 3D patches keeps the per-query attention cost bounded regardless of the total number of views, while aggregating raw VFM tokens pj(v) directly preserves the native feature space of E(·) without value projection. Once the K candi- **Geometry-aware attention logits.** date patches in N3D(i, u) are identified, the attention logits ℓ(i,u),(j,v) determine how strongly each patch contributes to the target pixel (i, u). In single-view upsampling (Eq. (1)), spatial affinity is measured on a regular 2D pixel grid via 2D positional encodings, while boundary disambiguation relies purely on RGB appearance. When extending upsampling to multiple views in 3D, however, 2D grid coordinates are no longer shared across cameras, and relying on visual similarity alone fails to resolve complex 3D surface layouts. To make the attention mechanism explicitly aware of fine-grained 3D geometry, we leverage the normalized pointmaps to inject two complementary geometric cues into ℓ(i,u),(j,v): *relative 3D position* and *3D patch extent*. First, we apply 3D rotary positional embeddings (3D RoPE) to each query Qi(u) and key Kj(v) using their 3D positions xi,u and µj,v, allowing queries and keys from arbitrary viewpoints to measure spatial affinity directly from Second, µj,v gives only the their relative 3D positions. mean 3D location of a key patch, and a single center point

cannot capture how the patch’s 3D points are distributed. When a key patch lies entirely on a single surface, its 3D points are tightly clustered around µj,v; when it straddles an object boundary, however, its points spread across multiple objects or depths. To account for this *3D patch extent*, we model the 3D points of each key patch as a Gaussian N(µj,v, Σj,v) and use its covariance Σj,v to form a geometric bias bext that reflects how well the query point xi,u falls within the patch’s 3D distribution:

      ℓ(i,u),(j,v) = sRoPE Qi(u), Kj(v) + bext xi,u, µj,v, Σj,v , (5) where sRoPE denotes the 3D RoPE-modulated similarity, and bext acts as a spatial prior that favors tightly clustered patches lying on the same surface as xi,u while penalizing boundary patches spread across multiple objects.

### 3.4. Training

We train ManyUp using two complementary objectives, cross-view consistency and local-crop supervision, while keeping both the VFM encoder E(·) and the pointmaps fixed. Both objectives measure feature discrepancy via a distance function D(·, ·) that combines cosine distance with a normalized squared error \[8, 74, 78\]. **Cross-view consistency.** To ensure that different viewpoints observing the same 3D surface yield consistent representations, we use the input pointmaps to identify a set C of (i, u), (j, u′)    mutually visible corresponding pixel pairs

across views i ̸= j, and minimize:

![Equation 6](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-06.png)

cons

where sg\[·\] denotes the stop-gradient operator and C includes symmetric pairs in both directions. Features qi(u) and qj(u′) are bilinearly interpolated at continuous reprojected coordinates, enforcing cross-view alignment directly at the fine output resolution rather than the coarse patch grid. **Local-crop supervision.** To prevent cross-view aggregation from over-smoothing features or drifting away from the VFM’s original semantic space, we regularize the outputs via local-crop supervision \[74\]. For each view i, we pass high-resolution random image crops through E(·) to obtain pseudo-ground-truth VFM features at the target output resolution, and define Lcrop as the average distance D between our upsampled features and the crop targets over the corresponding region. We optimize the combined objective L = **Total loss.** λconsLcons + λcropLcrop. To train a single encoder-agnostic model, each training iteration randomly samples one frozen VFM E(·) from a diverse pool of backbones, enabling zero-shot generalization to unseen encoders at inference time.

*Table 1. **Multi-view 2D open-vocabulary semantic segmentation on ScanNet \[**9**\] and Replica \[60\].** We evaluate upsampled LSeg \[33\] and PixelCLIP \[57\] features across 4 and 16 input views. Darker and lighter shading indicate the best and second-best ranked results, respectively.∗Single-view VFM inference on each input view, left unranked.†Methods trained with instance-level supervision, shown in grey for reference.*

## ScanNet

Feed Methods Forward

## Replica

LSeg PixelCLIP LSeg PixelCLIP 4 views 16 views 4 views 16 views 4 views 16 views 4 views 16 views mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑

IGGT†\[34\] ✓ 51.65 76.84 42.31 67.62 46.98 82.29 41.47 76.35 60.42 82.02 58.49 77.56 62.21 83.13 59.80 79.51

LSeg \[33\] / PixelCLIP \[57\]∗ – 53.88 80.76 53.88 80.76 39.62 82.71 39.62 82.71 62.81 88.56 62.81 88.56 59.53 86.60 59.53 86.60

✗ NeRF-DFF \[29\] 53.95 80.45 52.59 79.01 42.94 82.80 44.05 80.91 59.97 88.39 58.71 87.52 62.56 88.70 62.93 88.22 ✗ 40.41 80.72 42.19 81.27 25.76 79.81 25.75 80.68 60.49 88.84 62.55 90.13 54.01 85.36 54.51 85.83 Feature-3DGS \[91\]

✓ C3G \[2\] 52.10 78.71 46.14 73.24 50.60 85.84 46.73 80.44 61.38 86.77 58.19 83.97 62.67 87.78 60.40 84.57 ✓ **ManyUp (Ours)** 55.30 81.39 56.07 81.80 50.31 86.45 51.75 87.06 67.25 90.44 68.48 91.05 67.93 90.07 70.92 91.07

## 4. Experiments

After training, ManyUp outputs pixel-level dense, viewconsistent feature maps across input views, which can be used directly in 2D or lifted to 3D via the input pointmaps. We first evaluate ManyUp’s upsampled feature maps in 2D (§ **4.2**), then lift them to 3D point clouds and evaluate on various 3D downstream applications (§ **4.3**), and finally analyze representation properties, including the complementary effect of joint upsampling and multi-view aggregation (§ **4.4**).

### 4.1. Experimental setup

**Implementation details.** ManyUp contains only 0.88M parameters and is trained from scratch on roughly 13k multi-view scenes from ScanNet++ \[81\], Hypersim \[51\], CO3Dv2 \[50\], DL3DV \[38\], BlendedMVS \[80\], and Objaverse \[11\]. Each iteration samples N ∈{2, . . . , 12} views (total batch size 48 at 512 × 512) and randomly selects one frozen VFM E(·) from five backbones: DINOv3 ViT- H+/16 \[58\], DINOv2 ViT-S/14 (reg) \[10, 45\], CLIP ViT- B/16 \[47\], SigLIP 2 ViT-B/16 \[66\], and PixelCLIP ViT- By default, pointmaps Xi are predicted in a B/16 \[57\]. single feed-forward pass by VGGT-Ω\[71\], and we use a 3D neighborhood size of K = 2048 patches for cross-view attention. Output feature maps qi are supervised at 2× the patch grid resolution using AdamW \[41\] (lr = 3 × 10−4, λcons = 0.3, λcrop = 0.1) for 20k iterations. Further training and evaluation details are provided in § A and § B. **Baselines and protocol.** Using a single frozen ManyUp checkpoint across downstream evaluations, we compare against: (1) *per-view upsamplers* applied independently to each view before 3D view-averaging, including bi-linear/bicubic interpolation, AnyUp \[74\], and NAF \[7\]; (2) *3D-aware encoders* FiT3D \[84\] and MVFM \[53\] evaluated with their official DINOv2 ViT-S/14 weights; and (3) *task-specific 3D baselines*, including 3D feature fields \[29, 91\] and feed-forward 3D methods \[2, 34\] (§ **4.2**), as well as self-supervised 3D point encoders \[75, 86, 87\] (§ **4.3.1**).

### 4.2. Evaluation on 2D multi-view features

**Open-vocabulary semantic segmentation.** We first evaluate upsampled features directly in 2D on multi-view open-vocabulary semantic segmentation across ScanNet \[9\] and Replica \[60\], following the evaluation protocol of C3G \[2\]. Using VGGT-Ω\[71\] pointmaps at 256 × 256 resolution, we upsample frozen features from LSeg \[33\] and PixelCLIP \[57\], comparing against the base 2D encoders, per-scene optimized 3D feature fields (NeRF- DFF \[29\], Feature-3DGS \[91\]), and feed-forward 3D methods (C3G \[2\], IGGT \[34\]). As shown in Tab. 1, ManyUp consistently outperforms the base 2D encoders and even the per-scene optimized NeRF-DFF and Feature-3DGS across all settings. Whereas prior feed-forward methods (C3G and IGGT) generally degrade as the number of views increases, ManyUp improves with additional views, achieving the best 16-view mIoU across all datasets and backbones. Notably, despite never seeing LSeg during training, ManyUp generalizes zero-shot and outperforms C3G, which is trained specifically on LSeg features, while seamlessly supporting PixelCLIP without backbone-specific retraining, demonstrating its ability to perform multi-view upsampling in a feature-agnostic manner. **Multi-view mask transfer.** We evaluate mask transfer on eight SPIn-NeRF \[44\] scenes. Following LUDVIG \[43\], we fit a linear readout on the annotated reference view and apply it to the target view. ManyUp jointly upsamples features from the two unposed views using pointmaps pre-dicted by VGGT-Ω\[71\]. As shown in Tab. 2-(a), a single frozen ManyUp checkpoint achieves the highest mean IoU across all six SAM \[27, 49\] and DINO \[45, 58\] encoders, four of which are unseen during training. Notably, per-view AnyUp \[74\] falls below bilinear interpolation on all three SAM backbones, and multi-view fine-tuned MVFM \[53\] trails ManyUp on both evaluated backbones despite using COLMAP poses. In Tab. 2-(b), both ManyUp variants substantially outperform direct mask reprojection with the same VGGT-Ωpointmaps, indicating that the pre-

*Table 2. **Multi-view mask transfer on SPIn-NeRF \[44\].** Mean target-view IoU (%) across eight scenes. *Tokens* uses the native token grid, *Geometry only* directly reprojects the reference mask, and grey rows denote unranked full-scene or task-trained references.†Unseen*

![Table 3](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-01.png)

*Table 3. **Linear probing on 3D semantic and part segmentation.** A linear probe is trained on frozen per-voxel features from each method; 3D encoders are evaluated with and without test-time augmentation (TTA). ManyUp uses ground-truth (GT) or VGGT-Ω\[71\] pointmaps for upsampling before lifting.*

**ScanNet200** **ScanNet++** **ShapeNetPart** **PartNetE** Methods TTA mIoU↑ mAcc↑ allAcc↑ mIoU↑ mAcc↑ allAcc↑ ins. mIoU↑ cat. mIoU↑ mIoU↑

✗ Sonata \[75\] 27.12 37.16 80.28 33.76 44.97 82.22 78.95 71.81 41.32 ✗ Concerto \[86\] 37.25 50.75 82.41 41.89 52.89 85.04 78.21 71.12 39.80 ✗ Utonia \[87\] 34.10 45.80 82.17 40.03 50.29 84.10 77.95 73.68 46.15

✓ Sonata \[75\] 28.64 38.16 81.60 35.72 45.85 83.37 81.42 74.16 44.17 ✓ Concerto \[86\] 39.52 52.33 83.43 44.01 54.21 86.07 80.64 74.20 42.62 ✓ Utonia \[87\] 36.02 47.37 83.35 42.37 51.92 85.57 80.48 76.27 49.56

✗ DINOv3 \[58\] + Bilinear 36.46 51.35 79.05 39.52 53.10 78.94 81.79 80.16 55.28 ✗ **ManyUp (DINOv3, GT)** 38.66 52.25 80.56 44.25 57.10 81.28 82.99 80.69 56.23 ✗ **ManyUp (DINOv3, VGGT-**Ω) 37.56 51.50 79.67 41.39 54.87 79.89 82.12 79.55 55.94

dicted geometry is insufficient on its own and that our performance cannot be attributed solely to pointmap correspondence. Moreover, from just two unposed views and a linear readout, ManyUp + SAM 2.1 Hiera-L surpasses our full-scene 3DGS reproduction of LUDVIG and closely approaches SAM 2.1-L Video without any task-specific mask decoder or memory module.

### 4.3. Lifted features as 3D representations

**4.3.1. 3D semantic segmentation**

We evaluate our lifted features as 3D representations via linear probing on semantic segmentation with ScanNet200 \[9, 52\] and ScanNet++ \[81\] and on object part segmentation with ShapeNetPart \[82\] and PartNetE \[40\] datasets, following the evaluation protocol of Utonia \[87\]. Given the ground-truth point cloud as input, we upsample frozen DI- NOv3 \[58\] features across multi-view images and averagepool them into 3D voxels. We compare our model against bilinear lifting and self-supervised 3D point cloud encoders, including Sonata \[75\], Concerto \[86\], and Utonia. The 3D point cloud encoders are evaluated both with and without test-time augmentation (TTA). As shown in Tab. 3, ManyUp outperforms bilinear lifting on all nine metrics when using ground-truth pointmaps for upsampling and on eight of the nine when using VGGT- Ωpredictions. With ground-truth pointmaps, ManyUp also

surpasses all single-pass 3D encoders in mIoU and mAcc on both scene benchmarks and in all reported mIoU metrics on both object benchmarks. Qualitatively, Fig. 4 shows that the lifted DINOv3 features clearly delineate individual objects in 3D indoor scenes. Overall, these results highlight the potential of 2D-to-3D feature lifting: when cross-view aggregation and spatial upsampling are performed properly, 2D foundation representations can be effectively transferred to 3D without the need for specialized 3D encoders.

**4.3.2. 3D part segmentation and part-aware grasping**

We further evaluate on training-free 3D part segmentation and part-aware grasping, which directly expose both coarse spatial resolution and cross-view inconsistency (Fig. 2). Detailed parts are often thinner than a single patch and prone to occlusion, which makes multi-view consistent up-sampling more important. We follow the 3D part segmentation evaluation protocol of COPS \[16\] on ShapeNet- Part \[82\] and PartNetE \[40\], comparing upsamplers by lifting features from 10 rendered views onto the points. We then report the part segmentation mIoU with and without COPS geometric feature aggregation (+GFA). For partaware grasping, we use 16 PartNet-Mobility \[76\] categories, each observed by six RGB-D cameras in Mu- JoCo \[65\]. We annotate parts in a single view and propagate the labels to all observed points via nearest-neighbor feature matching, then GraspGen-X \[19\] proposes grasps

*Figure 4. **3D feature lifting on indoor scenes.** The top row shows RGB point clouds from ScanNet++ \[81\] and ScanNet \[9\], and the bottom row shows PCA visualizations of frozen DINOv3 \[58\] features upsampled and lifted to the same points with ManyUp.*

**Training-free 3D part segmentation and part-** Table 4. **aware grasping.** Part segmentation mIoU (%) with and without +GFA \[16\], and grasping target-part IoU (%) on all 16 categories (IoU16), five small-part categories (IoU5), and first-attempt success rate (Succ.@1, %).

## ShapeNetPart PartNetE Grasping

Methods

mIoU↑ +GFA↑ mIoU↑ +GFA↑ IoU16↑ IoU5↑ Succ.@1↑

*DINOv3 ViT-H+/16 backbone* Bilinear 65.8 71.1 50.0 52.8 72.3 80.2 52.1 Bicubic 66.2 71.5 50.3 53.0 73.6 81.7 50.4 AnyUp \[74\] 63.9 68.8 50.6 52.5 61.7 66.6 48.7 NAF \[7\] 66.3 70.9 50.5 52.9 73.1 81.5 47.9 **ManyUp (Ours)** 71.2 73.1 51.9 53.9 78.8 86.1 53.8

*DINOv2 ViT-S/14 (reg) backbone* Bilinear 62.0 69.6 51.5 54.1 69.9 74.9 48.7 Bicubic 60.9 69.7 51.3 54.2 70.9 75.4 47.0 AnyUp \[74\] 62.3 68.8 52.6 54.0 62.7 67.2 47.9 FiT3D \[84\] + Bilinear 57.5 64.5 48.8 51.2 64.0 70.3 47.9 MVFM \[53\] + Bilinear 58.1 65.2 46.1 49.2 66.2 71.4 42.7 FiT3D \[84\] + AnyUp \[74\] 58.5 65.3 50.6 51.9 57.4 60.6 48.7 MVFM \[53\] + AnyUp \[74\] 59.2 65.4 47.6 49.9 58.6 61.8 47.9 **ManyUp (Ours)** 71.1 73.4 53.2 55.3 78.2 84.7 53.0

on the predicted target part, which we evaluate by execution in MuJoCo. We report the IoU on all 16 categories and on a subset of five categories with small parts, along with the first-attempt grasp success rate over 117 objects.

As shown in Tab. 4, performing spatial upsampling and cross-view aggregation sequentially proves ineffective in either order. Upsampling views independently before 3D pooling (*upsampling then aggregation*) offers little benefit over naive interpolation on part segmentation and degrades cross-view grasping, while coarse patch alignment before per-view upsampling (*alignment then upsampling*, *i.e*., FiT3D or MVFM with AnyUp) blurs fine part boundaries and similarly trails simple interpolation. In contrast, by jointly aggregating multi-view cues during pixel-level upsampling, ManyUp consistently achieves the best part segmentation and grasping performance across all benchmarks and backbones.

![Table 6](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-02.png)

## Analysis of multi-view consistency and semantic

*Table 6. **preservation.** We measure cross-view correspondence accuracy and similarity to the original DINOv2 \[45\] features, respectively.*

## Multi-view consistency Semantic preservation

Methods

Cos. sim.↑ PCK@1↑ PCK@2↑ Base sim.↑ mIoU↑

Bilinear 0.784 3.1 10.9 0.987 30.2 AnyUp \[74\] 0.794 2.7 6.7 0.936 28.2 MVFM \[53\] + Bilinear 0.951 16.2 44.0 0.904 24.5 MVFM \[53\] + AnyUp \[74\] 0.946 6.8 16.3 0.877 24.7 **ManyUp (Ours)** 0.992 29.5 56.4 0.900 28.1

#### 4.3.3. Robust policy learning with an unseen encoder

Finally, we evaluate ManyUp on multi-camera robot manipulation policy learning using Adapt3R \[73\] on LIBERO- 10 \[39\], which lifts 32×32 features from an unseen convolutional backbone (CLIP RN50 \[47\]) across scene and wrist RGB-D cameras to train a 3D policy. Keeping the pipeline fixed, we upsample the feature maps to 128×128 before lifting (Tab. 5). While per-camera upsampling lowers success from 78.0% to 73.0% (bilinear) and 65.0% (AnyUp), joint upsampling with ManyUp boosts success to 80.0%, suggesting zero-shot generalization to unseen feature encoders and robustness to large viewpoint changes.

### 4.4. Properties of multi-view upsampled features

Beyond downstream task performance, we directly evaluate the properties of the upsampled features produced by ManyUp. Specifically, we examine (i) upsampled feature quality, (ii) multi-view consistency/semantic space preser-

![Figure 5](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-04.png)

*Figure 5. **Qualitative comparison of upsampled features.** (a) Upsampled DINOv3 \[58\] features of two views, with a PCA projection shared across methods and views. NAF \[7\] and AnyUp \[74\] blur fine structures, whereas ManyUp keeps them sharp and consistent across views. (b) Segmentation predictions on ADE20K \[90\] (top) and Hypersim \[51\] (bottom) from a frozen linear head trained on the original DINOv3 features. ManyUp yields cleaner boundaries than AnyUp. (c) Cross-view correspondences on a Mip-NeRF 360 \[3\] image pair using DINOv2 ViT-S/14 (reg) \[45\] features. Most matches from MVFM \[53\] + AnyUp lie more than 4 px from their ground-truth locations (red), whereas nearly all matches from ManyUp are within 4 px (green).*

*Table 7. **Ablations of cross-view consistency and geometry-** **aware attention.** Learned variants are trained for 5k steps; *Pixel-* *level (Ours)* is the full model, and b*ext only* weights the same 3D neighbors without learned parameters.*

**Open-vocab seg.** **Correspondence** **Part seg.** Variant

4 views↑ 16 views↑ Sim.↑ @1px↑ @2px↑ mIoU↑ +GFA↑

*Cross-view consistency loss* **Pixel-level (Ours)** 67.4 71.4 98.9 32.5 60.5 71.0 73.0 Patch-level 66.7 69.8 99.0 30.9 57.3 70.3 72.5 None 65.8 67.2 91.3 14.2 28.3 69.6 73.0

*Geometry-aware attention* w/o sRoPE 65.9 68.7 99.0 32.4 59.6 70.6 72.7 w/o bext 63.8 67.8 98.8 30.3 58.0 71.2 73.1 bext only (training-free) 62.0 65.4 95.8 25.0 54.8 67.3 72.0

vation, and (iii) the roles of pixel-level cross-view consistency and geometry-aware attention. **Upsampled feature quality.** Relying on RGB or shallow pixel guidance, per-view upsamplers \[8, 74\] are prone to feature leakage across similarly colored regions \[7\] and remain sensitive to view-dependent appearance \[2\]. By aggregating multi-view cues during upsampling, ManyUp pre-serves fine details and cleanly separates objects with similar colors, as shown in the PCA visualizations (Fig. 5-(a)) and the semantic probing results (Fig. 5-(b)), whereas AnyUp blends the features of such objects. **Multi-view consistency.** Tab. 6 compares ManyUp against the per-view upsampler AnyUp \[74\] and the multi-view adapted MVFM \[53\], alone and combined, on DINOv2 \[45\] features from held-out ScanNet++ \[81\] scenes. We measure feature similarity and PCK at ground-truth correspondences \[53\]. AnyUp severely degrades multi-view consistency, falling below bilinear upsampling in PCK and even harming MVFM when applied on top of it (Fig. 5-(c)), whereas ManyUp surpasses even MVFM across all three metrics by a wide margin. **Semantic preservation.** In the same setting, we measure how well the native VFM semantics are preserved via cosine similarity to the original tokens and frozen linear-probe mIoU \[74\]. While incorporating cross-view cues lowers

per-view token similarity for both MVFM and ManyUp, MVFM also suffers a clear drop in frozen linear-probe mIoU, whereas ManyUp matches AnyUp in linear-probe mIoU while retaining strong correspondence accuracy. This highlights the benefit of aggregating frozen VFM tokens through predicted pointmaps, improving cross-view consistency while largely preserving the pretrained semantic space. **Complementary synergy.** To validate the synergy between spatial upsampling and cross-view aggregation, Tab. 7 compares enforcing Lcons at the fine output resolution (*Pixel-* *level*) against coarse patch supervision (*Patch-level*) or re- Removing Lcons severely degrades moving it (*None*). cross-view correspondence and lowers segmentation mIoU. Meanwhile, patch-level supervision yields high cross-view similarity (*Sim.*) but degrades pixel-level correspondence (PCK) and segmentation across all metrics, confirming the need to enforce cross-view alignment directly at the upsampled resolution. **Geometry-aware attention.** In Tab. 7, removing 3D RoPE sRoPE lowers accuracy across all three tasks, most notably on open-vocabulary segmentation. Dropping the patch extent bias bext causes even larger drops in both openvocabulary segmentation and correspondence PCK, while slightly raising ShapeNetPart mIoU. At the other extreme, the training-free bext-only baseline still improves from 4 to 16 views yet trails the full model by a wide margin across every benchmark, showing that explicit 3D priors and learned attention are both essential.

## 5. Conclusion

We presented ManyUp, a lightweight, feature-agnostic framework that jointly upsamples and aggregates multi-view features from any frozen VFM in a single feedforward pass. Using off-the-shelf 3D pointmaps as a geometric bridge, ManyUp attends to K-nearest 3D patches

across views, recovering pixel-dense, view-consistent features while preserving the native embedding space. Across diverse 2D and 3D tasks, ManyUp generalizes zero-shot to unseen backbones and demonstrates that coupled upsampling and cross-view aggregation can effectively transfer 2D representations to 3D without specialized 3D encoders.

## References

\[1\] Omar Alama, Darshil Jariwala, Avigyan Bhattacharya, Seungchan Kim, Wenshan Wang, and Sebastian Scherer. Radseg: Unleashing parameter and compute efficient zero-shot open-vocabulary segmentation using agglomerative models. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR) Findings*, pages 9294–9304, 2026. 21, 34

\[2\] Honggyu An, Jaewoo Jung, Mungyeom Kim, Chaehyun Kim, Minkyeong Jeon, Jisang Han, Kazumi Fukuda, Takuya Narihira, Hyunah Ko, Junsu Kim, et al. Learning compact 3d representations from feed-forward novel view synthesis. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition*, pages 363–373, 2026. 3, 6, 9, 17, 20, 26, 27

\[3\] Jonathan T Barron, Ben Mildenhall, Dor Verbin, Pratul P Srinivasan, and Peter Hedman. Mip-nerf 360: Unbounded In *2022 IEEE/CVF* anti-aliased neural radiance fields. *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 5460–5469. IEEE, 2022. 9

\[4\] Gilad Baruch, Zhuoyuan Chen, Afshin Dehghan, Tal Dimry, Yuri Feigin, Peter Fu, Thomas Gebauer, Brandon Joffe, Daniel Kurz, Arik Schwartz, et al. Arkitscenes: A diverse real-world dataset for 3d indoor scene understanding using mobile rgb-d data. *arXiv preprint arXiv:2111.08897*, 2021.

\[5\] Jens Behley, Martin Garbade, Andres Milioto, Jan Quenzel, Sven Behnke, Cyrill Stachniss, and Jurgen Gall. Semantickitti: A dataset for semantic scene understanding of

In *Proceedings of the IEEE/CVF inter-* lidar sequences. *national conference on computer vision*, pages 9297–9307, 2019. 1

\[6\] Mathilde Caron, Hugo Touvron, Ishan Misra, Herv ́e J ́egou, Julien Mairal, Piotr Bojanowski, and Armand Joulin. Emerging properties in self-supervised vision transformers. In *sion (ICCV)*, pages 9630–9640. IEEE, 2021. 20

\[7\] Lo ̈ıck Chambon, Paul Couairon, Eloi Zablocki, Alexandre Boulch, Nicolas Thome, and Matthieu Cord. Naf: Zero-shot feature upsampling via neighborhood attention filtering. In *Proceedings of the IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition*, pages 26604–26613, 2026. 2, 3, 6, 8, 9, 18, 21, 22, 23

\[8\] Paul Couairon, Loick Chambon, Louis Serrano, Jean- Emmanuel Haugeard, Matthieu Cord, and Nicolas Thome. Jafar: Jack up any feature at any resolution. *Advances in* *Neural Information Processing Systems*, 38:99265–99292, 2025. 3, 5, 9, 16, 21, 22

\[9\] Angela Dai, Angel X Chang, Manolis Savva, Maciej Halber, Thomas Funkhouser, and Matthias Nießner. Scan-

## 2021 IEEE/CVF international conference on computer vi-

net: Richly-annotated 3d reconstructions of indoor scenes. In *2017 IEEE conference on computer vision and pattern* *recognition (CVPR)*, pages 2432–2443. IEEE, 2017. 6, 7, 8, 17, 18, 20

\[10\] Timoth ́ee Darcet, Maxime Oquab, Julien Mairal, and Piotr Bojanowski. Vision transformers need registers. In *Interna-* *tional conference on learning representations*, pages 2632– 2652, 2024. 6, 18, 19, 20

\[11\] Matt Deitke, Dustin Schwenk, Jordi Salvador, Luca Weihs, Oscar Michel, Eli VanderBilt, Ludwig Schmidt, Kiana Ehsani, Aniruddha Kembhavi, and Ali Farhadi. Objaverse: In *Proceedings of* A universe of annotated 3d objects. *the IEEE/CVF conference on computer vision and pattern* *recognition*, pages 13142–13153, 2023. 6, 17

\[12\] Xiaoyi Dong, Jianmin Bao, Yinglin Zheng, Ting Zhang, Dongdong Chen, Hao Yang, Ming Zeng, Weiming Zhang, Lu Yuan, Dong Chen, et al. Maskclip: Masked self-distillation advances contrastive language-image pretraining. In *2023 IEEE/CVF Conference on Computer Vision and Pat-* *tern Recognition (CVPR)*, pages 10995–11005. IEEE, 2023. 1, 2

\[13\] Mohamed El Banani, Amit Raj, Kevis-Kokitsi Maninis, Abhishek Kar, Yuanzhen Li, Michael Rubinstein, Deqing Sun, Leonidas Guibas, Justin Johnson, and Varun Jampani. Probing the 3d awareness of visual foundation models. In *tern Recognition (CVPR)*, pages 21795–21806. IEEE, 2024. 2, 3

\[14\] Zhiwen Fan, Jian Zhang, Wenyan Cong, Peihao Wang, Renjie Li, Kairun Wen, Shijie Zhou, Achuta Kadambi, Zhangyang Wang, Danfei Xu, et al. Large spatial model: *Advances in* End-to-end unposed images to semantic 3d. *neural information processing systems*, 37:40212–40229, 2024. 3, 17, 20, 26, 27

\[15\] Stephanie Fu, Mark Hamilton, Laura E Brandt, Axel Feldmann, Zhoutong Zhang, and William Freeman. Featup:

## 2024 IEEE/CVF Conference on Computer Vision and Pat-

A model-agnostic framework for features at any resolution. In *International Conference on Learning Representations*, pages 45324–45350, 2024. 2, 3

\[16\] Marco Garosi, Riccardo Tedoldi, Davide Boscaini, Massimiliano Mancini, Nicu Sebe, and Fabio Poiesi. 3d part segmentation via geometric aggregation of 2d visual features. In *puter Vision (WACV)*, pages 3257–3267. IEEE, 2025. 3, 7, 8, 18, 19, 22, 23, 24, 28, 35

\[17\] Jiangshan Gong, Yuqun Wu, Qiqian Fu, Yao Xiao, Chuhang Zou, Shenlong Wang, and Derek Hoiem. Sam-v: Geometryaware segment anything for multi-view instance segmentation. *arXiv preprint arXiv:2609.25490*, 2026. 24

\[18\] Siddhant Haldar, Zhuoran Peng, and Lerrel Pinto. Baku: An efficient transformer for multi-task policy learning. *Advances in Neural Information Processing Systems*, 37: 141208–141239, 2024. 19

\[19\] Beining Han, Yu-Wei Chao, Erwin Coumans, Clemens Eppner, Jia Deng, Stan Birchfield, and Adithyavairavan Murali. Graspgen-x: Cross-embodiment 6-dof diffusion-based grasping. In *Proceedings of the IEEE/CVF Conference on*

## 2025 IEEE/CVF Winter Conference on Applications of Com-

*Computer Vision and Pattern Recognition*, pages 20878– 20889, 2026. 7, 19

\[20\] Kaiming He, Jian Sun, and Xiaoou Tang. Guided image filtering. *IEEE transactions on pattern analysis and machine* *intelligence*, 35(6):1397–1409, 2012. 3

\[21\] Kaiming He, Xinlei Chen, Saining Xie, Yanghao Li, Piotr Doll ́ar, and Ross Girshick. Masked autoencoders are scalable vision learners. In *2022 IEEE/CVF conference on computer* *vision and pattern recognition (CVPR)*, pages 15979–15988. IEEE, 2022. 20

\[22\] Greg Heinrich, Mike Ranzinger, Hongxu Yin, Yao Lu, Jan Kautz, Andrew Tao, Bryan Catanzaro, and Pavlo Molchanov. Radiov2.5: Improved baselines for agglomerative vision foundation models. In *Proceedings of the IEEE/CVF Con-* *ference on Computer Vision and Pattern Recognition*, pages 22487–22497, 2025. 21

\[23\] Kotaro Horikawa, Keisuke Toida, Junya Komori, and Kazuhiro Hotta. Anchorup: Anchoring feature up-*arXiv preprint* sampling on a classical interpolation. *arXiv:2611.24296*, 2026. 21, 22

\[24\] Haiwen Huang, Anpei Chen, Volodymyr Havrylov, Andreas Geiger, and Dan Zhang. Loftup: Learning a coordinatebased feature upsampler for vision foundation models. In *sion (ICCV)*, pages 9913–9923. IEEE, 2025. 2, 3, 21, 22

\[25\] Krishna Murthy Jatavallabhula, Alihusein Kuwajerwala, Qiao Gu, Mohd Omama, Tao Chen, Alaa Maalouf, Shuang Li, Ganesh Iyer, Soroush Saryazdi, Nikhil Keetha, et al. *arXiv* Conceptfusion: Open-set multimodal 3d mapping. *preprint arXiv:2302.07241*, 2023. 3

\[26\] Rohit Jayanti, Swayam Agrawal, Vansh Garg, Siddharth Tourani, Muhammad Haris Khan, Sourav Garg, and Madhava Krishna. Segmast3r: Geometry grounded segment matching. *Advances in Neural Information Processing Sys-* *tems*, 38:45488–45508, 2025. 24

\[27\] Alexander Kirillov, Eric Mintun, Nikhila Ravi, Hanzi Mao,

## 2025 IEEE/CVF International Conference on Computer Vi-

Chloe Rolland, Laura Gustafson, Tete Xiao, Spencer Whitehead, Alexander C Berg, Wan-Yen Lo, et al. Segment anything. In *2023 IEEE/CVF international conference on com-* *puter vision (ICCV)*, pages 3992–4003. IEEE, 2023. 6, 18

\[28\] Karim Knaebel, Kadir Yilmaz, Daan De Geus, Alexander Hermans, David Adrian, Timm Linder, and Bastian Leibe. Dino in the room: Leveraging 2d foundation models for 3d segmentation. In *2026 International Conference on 3D Vi-* *sion (3DV)*, pages 1884–1894. IEEE, 2026. 2

\[29\] Sosuke Kobayashi, Eiichi Matsumoto, and Vincent Sitzmann. Decomposing nerf for editing via feature field distillation. *Advances in neural information processing systems*, 35:23311–23330, 2022. 3, 6, 17, 20, 26, 27

\[30\] Johannes Kopf, Michael F Cohen, Dani Lischinski, and Matt Uyttendaele. Joint bilateral upsampling. *ACM Transactions* *on Graphics (ToG)*, 26(3):96–es, 2007. 3, 22, 23

\[31\] Mengcheng Lan, Chaofeng Chen, Yiping Ke, Xinjiang Wang, Litong Feng, and Wayne Zhang. Proxyclip: Proxy attention improves clip for open-vocabulary segmentation. In *European Conference on Computer Vision*, pages 70–88. Springer, 2024. 20, 21, 34

\[32\] Hyunjoon Lee, Joonkyu Min, and Jaesik Park. Cf 3: Com- In *2025 IEEE/CVF In-* pact and fast 3d feature fields. *ternational Conference on Computer Vision (ICCV)*, pages 27906–27916. IEEE, 2025. 2

\[33\] Boyi Li, Kilian Q Weinberger, Serge Belongie, Vladlen Koltun, and Ren ́e Ranftl. Language-driven semantic segmentation. *arXiv preprint arXiv:2201.03546*, 2022. 6, 17, 20, 26

\[34\] Hao Li, Zhengyu Zou, Fangfu Liu, Xuanyang Zhang, Fangzhou Hong, Yukang Cao, Yushi Lan, Manyuan Zhang, Gang Yu, Dingwen Zhang, et al. Iggt: Instance-grounded geometry transformer for semantic 3d reconstruction. *arXiv* *preprint arXiv:2510.22706*, 2025. 6, 17, 20

\[35\] Feng Liang, Bichen Wu, Xiaoliang Dai, Kunpeng Li, Yinan Zhao, Hang Zhang, Peizhao Zhang, Peter Vajda, and Diana Marculescu. Open-vocabulary semantic segmentation with mask-adapted clip. In *2023 IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition (CVPR)*, pages 7061– 7070. IEEE, 2023. 26

\[36\] Yiyi Liao, Jun Xie, and Andreas Geiger. Kitti-360: A novel dataset and benchmarks for urban scene understanding in 2d and 3d. *IEEE Transactions on Pattern Analysis and Machine* *Intelligence*, 45(3):3292–3310, 2022. 28

\[37\] Haotong Lin, Sili Chen, Junhao Liew, Donny Y Chen, Zhenyu Li, Guang Shi, Jiashi Feng, and Bingyi Kang. Depth anything 3: Recovering the visual space from any views. *arXiv preprint arXiv:2511.10647*, 2025. 1, 25, 26

\[38\] Lu Ling, Yichen Sheng, Zhi Tu, Wentian Zhao, Cheng Xin, Kun Wan, Lantao Yu, Qianyu Guo, Zixun Yu, Yawen Lu, et al. Dl3dv-10k: A large-scale scene dataset for deep In *2024 IEEE/CVF Conference* learning-based 3d vision. *on Computer Vision and Pattern Recognition (CVPR)*, pages 22160–22169. IEEE, 2024. 6, 17

\[39\] Bo Liu, Yifeng Zhu, Chongkai Gao, Yihao Feng, Qiang Liu, Yuke Zhu, and Peter Stone. Libero: Benchmarking knowledge transfer for lifelong robot learning. *Advances in Neural* *Information Processing Systems*, 36:44776–44791, 2023. 8,

\[40\] Minghua Liu, Yinhao Zhu, Hong Cai, Shizhong Han, Zhan Ling, Fatih Porikli, and Hao Su. Partslip: Low-shot part segmentation for 3d point clouds via pretrained image-language models. In *2023 IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition (CVPR)*, pages 21736–21746. IEEE, 2023. 3, 7, 18

\[41\] Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. *arXiv preprint arXiv:1711.05101*, 2017. 6

\[42\] Yunze Man, Shuhong Zheng, Zhipeng Bao, Martial Hebert, Liang-Yan Gui, and Yu-Xiong Wang. Lexicon3d: Probing visual foundation models for complex 3d scene understanding. *Advances in Neural Information Processing Systems*, 37:76819–76847, 2024. 1

\[43\] Juliette Marrie, Romain M ́en ́egaux, Michael Arbel, Diane Larlus, and Julien Mairal. Ludvig: Learning-free uplifting of 2d visual features to gaussian splatting scenes. In *sion (ICCV)*, pages 7440–7450. IEEE, 2025. 6, 7, 18

\[44\] Ashkan Mirzaei, Tristan Aumentado-Armstrong, Konstantinos G Derpanis, Jonathan Kelly, Marcus A Brubaker, Igor

## 2025 IEEE/CVF International Conference on Computer Vi-

Gilitschenski, and Alex Levinshtein. Spin-nerf: Multiview segmentation and perceptual inpainting with neural radiance In *2023 IEEE/CVF Conference on Computer Vi-* fields. *sion and Pattern Recognition (CVPR)*, pages 20669–20679. IEEE, 2023. 6, 7, 18

\[45\] Maxime Oquab, Timoth ́ee Darcet, Th ́eo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, et al. Dinov2: Learning robust visual features without supervision. *arXiv preprint arXiv:2304.07193*, 2023. 1, 2, 3, 6, 8, 9, 18, 19, 20

\[46\] Songyou Peng, Kyle Genova, Chiyu Jiang, Andrea Tagliasacchi, Marc Pollefeys, and Thomas Funkhouser. Openscene: 3d scene understanding with open vocabularies. In *2023 IEEE/CVF Conference on Computer Vision and Pat-* *tern Recognition (CVPR)*, pages 815–824. IEEE, 2023. 2, 3, 20

\[47\] Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. Learning transferable visual models from natural language supervision. *arXiv preprint* *arXiv:2103.00020*, 2021. 1, 3, 6, 8, 19, 20

\[48\] Mike Ranzinger, Greg Heinrich, Jan Kautz, and Pavlo Molchanov. Am-radio: Agglomerative vision foundation In *2024 IEEE/CVF* model reduce all domains into one. *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 12490–12500. IEEE, 2024. 21

\[49\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr, Roman R ̈adle, Chloe Rolland, Laura Gustafson, et al. Sam 2: Segment anything in images and videos. In *International Con-* *ference on Learning Representations*, pages 28085–28128, 2025. 6, 7, 18, 24

\[50\] Jeremy Reizenstein, Roman Shapovalov, Philipp Henzler, Luca Sbordone, Patrick Labatut, and David Novotny. Com-

mon objects in 3d: Large-scale learning and evaluation of real-life 3d category reconstruction. In *2021 IEEE/CVF In-* *ternational Conference on Computer Vision (ICCV)*, pages 10881–10891. IEEE, 2021. 6, 17

\[51\] Mike Roberts, Jason Ramapuram, Anurag Ranjan, Atulit Kumar, Miguel Angel Bautista, Nathan Paczan, Russ Webb, and Joshua M Susskind. Hypersim: A photorealistic synthetic dataset for holistic indoor scene understanding. In *sion (ICCV)*, pages 10892–10902. IEEE, 2021. 6, 9, 17

\[52\] David Rozenberszki, Or Litany, and Angela Dai. Languagegrounded indoor 3d semantic segmentation in the wild. In *European conference on computer vision*, pages 125–141. Springer, 2022. 3, 7, 18

\[53\] Leo Segre, Or Hirschorn, and Shai Avidan. Multi-view foundation models. In *European Conference on Computer Vision*, pages 44–61. Springer, 2026. 2, 3, 4, 6, 7, 8, 9, 18, 19, 22, 23, 24, 28

\[54\] Minseok Seo, Mark Hamilton, and Changick Kim. Upsample anything: A simple and hard to beat baseline for feature upsampling. In *Proceedings of the IEEE/CVF Conference*

## 2021 IEEE/CVF International Conference on Computer Vi-

*on Computer Vision and Pattern Recognition*, pages 29707– 29716, 2026. 21, 22

\[55\] David Shavin and Sagie Benaim. Splat and distill: Augmenting teachers with feed-forward 3d reconstruction for 3daware distillation. *arXiv preprint arXiv:2602.06032*, 2026.

\[56\] William Shen, Ge Yang, Alan Yu, Jansen Wong, Leslie Pack Kaelbling, and Phillip Isola. Distilled feature fields enable few-shot language-guided manipulation. *arXiv preprint* *arXiv:2308.07931*, 2023. 3

\[57\] Heeseong Shin, Chaehyun Kim, Sunghwan Hong, Seokju Cho, Anurag Arnab, Paul Hongsuck Seo, and Seungryong Kim. Towards open-vocabulary semantic segmentation without semantic labels. *Advances in Neural Information Pro-* *cessing Systems*, 37:9153–9177, 2024. 6, 17, 19, 20, 26

\[58\] Oriane Sim ́eoni, Huy V Vo, Maximilian Seitzer, Federico Baldassarre, Maxime Oquab, Cijo Jose, Vasil Khalidov, Marc Szafraniec, Seungeun Yi, Micha ̈el Ramamonjisoa, et al. Dinov3. *arXiv preprint arXiv:2508.10104*, 2025. 1, 2, 3, 6, 7, 8, 9, 18, 19, 27

\[59\] Deepank Singh, Anurag Nihal, and Vedhus Hoskere. Pixelup: Zero-shot semantic feature upsampling for fine-grained vision tasks. *arXiv preprint arXiv:2608.02792*, 2026. 3

\[60\] Julian Straub, Thomas Whelan, Lingni Ma, Yufan Chen, Erik Wijmans, Simon Green, Jakob J Engel, Raul Mur-Artal, Carl Ren, Shobhit Verma, et al. The replica dataset: A digital replica of indoor spaces. *arXiv preprint arXiv:1906.05797*, 2019. 6, 17, 20

\[61\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. Roformer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024. 4, 16

\[62\] Yang-Che Sun, Cheng Sun, Chin-Yang Lin, Fu-En Yang, Min-Hung Chen, Yen-Yu Lin, and Yu-Lun Liu. 3am: 3egment anything with geometric consistency in videos. *arXiv* *preprint arXiv:2601.08831v3*, 2026. 24

\[63\] Balakumar Sundaralingam, Siva Kumar Sastry Hari, Adam

Fishman, Caelan Garrett, Karl Van Wyk, Valts Blukis, Alexander Millane, Helen Oleynikova, Ankur Handa, Fabio Ramos, et al. curobo: Parallelized collision-free *arXiv preprint* minimum-jerk robot motion generation. *arXiv:2310.17274*, 2023. 19

\[64\] Mukund Varma T, Peihao Wang, Zhiwen Fan, Zhangyang Wang, Hao Su, and Ravi Ramamoorthi. Lift3d: Zero-shot In *Proceedings of* lifting of any 2d vision model to 3d. *the IEEE/CVF Conference on Computer Vision and Pattern* *recognition*, pages 21367–21377, 2024. 26

\[65\] Emanuel Todorov, Tom Erez, and Yuval Tassa. Mujoco: A physics engine for model-based control. In *2012 IEEE/RSJ* *international conference on intelligent robots and systems*, pages 5026–5033. IEEE, 2012. 7, 18

\[66\] Michael Tschannen, Alexey Gritsenko, Xiao Wang, Muhammad Ferjad Naeem, Ibrahim Alabdulmohsin, Nikhil Parthasarathy, Talfan Evans, Lucas Beyer, Ye Xia, Basil Mustafa, et al. Siglip 2: Multilingual vision-language encoders with improved semantic understanding, localization, and dense features. *arXiv preprint arXiv:2502.14786*, 2025. 1, 6, 21

\[67\] Matthew Walmer, Saksham Suri, Anirud Aggarwal, and Abhinav Shrivastava. Uplift: Efficient pixel-dense fea- In *Proceedings of* ture upsampling with local attenders. *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 41288–41298, 2026. 21, 22

\[68\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025.

\[69\] Krispin Wandel, Jingchuan Wang, and Hesheng Wang. Vitup: Faithful feature upsampling for vision transformers. *arXiv preprint arXiv:2606.14024*, 2026. 22

\[70\] Jianyuan Wang, Minghao Chen, Nikita Karaev, Andrea Vedaldi, Christian Rupprecht, and David Novotny. Vggt: Visual geometry grounded transformer. In *2025 IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 5294–5306. IEEE, 2025. 1, 25, 26

\[71\] Jianyuan Wang, Minghao Chen, Shangzhan Zhang, Nikita Karaev, Johannes Sch ̈onberger, Patrick Labatut, Piotr Bojanowski, David Novotny, Andrea Vedaldi, and Christian VGGT-Ω. *arXiv preprint arXiv:2605.15195*, Rupprecht. 2026. 4, 6, 7, 17, 18, 19, 24, 25, 26

\[72\] Yifan Wang, Jianjun Zhou, Haoyi Zhu, Wenzheng Chang, Yang Zhou, Zizun Li, Junyi Chen, Jiangmiao Pang, Chunhua Shen, and Tong He. π3: Permutation-equivariant visual geometry learning. In *International Conference on Learning* *Representations*, pages 10481–10497, 2026. 25, 26

\[73\] Albert Wilcox, Mohamed Ghanem, Masoud Moghani, Pierre Barroso, Benjamin Joffe, and Animesh Garg. Adapt3r: Adaptive 3d scene representation for domain transfer in imitation learning. *arXiv preprint arXiv:2503.04877*, 2025. 1, 3, 8, 19

\[74\] Thomas Wimmer, Prune Truong, Marie-Julie Rakotosaona, Michael Oechsle, Federico Tombari, Bernt Schiele, and Jan Eric Lenssen. Anyup: Universal feature upsampling. In *International Conference on Learning Representations*,

pages 140700–140720, 2026. 2, 3, 5, 6, 8, 9, 16, 18, 19, 20, 21, 22, 23, 24

\[75\] Xiaoyang Wu, Daniel DeTone, Duncan Frost, Tianwei Shen, Chris Xie, Nan Yang, Jakob Engel, Richard Newcombe, Hengshuang Zhao, and Julian Straub. Sonata: Self-supervised learning of reliable point representations. In *tern Recognition (CVPR)*, pages 22193–22204. IEEE, 2025. 3, 6, 7, 18

\[76\] Fanbo Xiang, Yuzhe Qin, Kaichun Mo, Yikuan Xia, Hao Zhu, Fangchen Liu, Minghua Liu, Hanxiao Jiang, Yifu Yuan, He Wang, et al. Sapien: A simulated part-based interactive environment. In *2020 IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition (CVPR)*, pages 11094– 11104. IEEE, 2020. 7, 18, 22, 23

\[77\] Ling Xiao, Yuliang Xiu, Yue Chen, Guoming Wang, and Toshihiko Yamasaki. Spectral probing of feature upsam*arXiv preprint* plers in 2d-to-3d scene reconstruction. *arXiv:2603.05787*, 2026. 3

\[78\] Jiawei Yang, Katie Z Luo, Jiefeng Li, Congyue Deng, Leonidas Guibas, Dilip Krishnan, Kilian Q Weinberger, Yon-

## 2025 IEEE/CVF Conference on Computer Vision and Pat-

glong Tian, and Yue Wang. Denoising vision transformers. In *European Conference on Computer Vision*, pages 453– 469. Springer, 2024. 5, 16

\[79\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, Ming Ding, Shiyu Huang, Jiazheng Xu, Yuanming Yang, Wenyi Hong, Xiaohan Zhang, Guanyu Feng, et al. Cogvideox: Text-to-video diffusion models with an expert transformer. In *In-* *ternational Conference on Learning Representations*, pages 83048–83077, 2025. 29

\[80\] Yao Yao, Zixin Luo, Shiwei Li, Jingyang Zhang, Yufan Ren, Lei Zhou, Tian Fang, and Long Quan. Blendedmvs: A largescale dataset for generalized multi-view stereo networks. In *tern Recognition (CVPR)*, pages 1787–1796. IEEE, 2020. 6,

\[81\] Chandan Yeshwanth, Yueh-Cheng Liu, Matthias Nießner, and Angela Dai. Scannet++: A high-fidelity dataset of 3d indoor scenes. In *2023 IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pages 12–22. IEEE, 2023. 3, 6, 7, 8, 9, 17, 18, 19, 24

\[82\] Li Yi, Vladimir G Kim, Duygu Ceylan, I-Chao Shen, Mengyan Yan, Hao Su, Cewu Lu, Qixing Huang, Alla Sheffer, and Leonidas Guibas. A scalable active framework for region annotation in 3d shape collections. *ACM Transactions* *on Graphics (ToG)*, 35(6):1–12, 2016. 7, 18, 23, 28, 32

\[83\] Yang You, Yixin Li, Congyue Deng, Yue Wang, and Leonidas Guibas. Multiview equivariance improves 3d correspondence understanding with minimal feature finetuning. In *International Conference on Learning Representations*, pages 58081–58094, 2025. 2, 3, 22

\[84\] Yuanwen Yue, Anurag Das, Francis Engelmann, Siyu Tang, and Jan Eric Lenssen. Improving 2d feature representations by 3d-aware fine-tuning. In *European Conference on Com-* *puter Vision*, pages 57–74. Springer, 2024. 2, 3, 6, 8, 18, 19, 22, 23

\[85\] Xiaohua Zhai, Basil Mustafa, Alexander Kolesnikov, and Lucas Beyer. Sigmoid loss for language image pre-training.

## 2020 IEEE/CVF Conference on Computer Vision and Pat-

In *2023 IEEE/CVF International Conference on Computer* *Vision (ICCV)*, pages 11941–11952. IEEE, 2023. 1, 3

\[86\] Yujia Zhang, Xiaoyang Wu, Yixing Lao, Chengyao Wang, Zhuotao Tian, Naiyan Wang, and Hengshuang Zhao. Concerto: Joint 2d-3d self-supervised learning emerges spatial representations. *Advances in Neural Information Processing* *Systems*, 2025. 3, 6, 7, 18

\[87\] Yujia Zhang, Xiaoyang Wu, Yunhan Yang, Xianzhe Fan, Han Li, Yuechen Zhang, Zehao Huang, Naiyan Wang, and Hengshuang Zhao. Utonia: Toward one encoder for all point clouds. *arXiv preprint arXiv:2603.03283*, 2026. 3, 6, 7, 18

\[88\] Sijie Zhao, Yong Zhang, Xiaodong Cun, Shaoshu Yang, Muyao Niu, Xiaoyu Li, Wenbo Hu, and Ying Shan. Cvvae: A compatible video vae for latent generative video models. *Advances in Neural Information Processing Systems*, 37: 12847–12871, 2024. 29

\[89\] Shuaifeng Zhi, Tristan Laidlow, Stefan Leutenegger, and Andrew J Davison. In-place scene labelling and understanding with implicit scene representation. In *2021 IEEE/CVF In-* *ternational Conference on Computer Vision (ICCV)*, pages 15818–15827. IEEE, 2021. 17

\[90\] Bolei Zhou, Hang Zhao, Xavier Puig, Sanja Fidler, Adela Barriuso, and Antonio Torralba. Scene parsing through ade20k dataset. In *2017 IEEE conference on computer vision* *and pattern recognition (CVPR)*, pages 5122–5130. IEEE, 2017. 9

\[91\] Shijie Zhou, Haoran Chang, Sicheng Jiang, Zhiwen Fan, Zehao Zhu, Dejia Xu, Pradyumna Chari, Suya You, Zhangyang Wang, and Achuta Kadambi. Feature 3dgs: Supercharging 3d gaussian splatting to enable distilled feature fields. In *tern Recognition (CVPR)*, pages 21676–21685. IEEE, 2024. 3, 6, 17, 20, 26, 27

## 2024 IEEE/CVF Conference on Computer Vision and Pat-

## ManyUp: Multi-View Any Feature Upsampling

Supplementary Material

This supplementary material provides additional implementation details, analyses, and experimental results for ManyUp. We

first describe the model architecture, training setup, and computational cost (§ A) and outline our evaluation protocols for 2D

and 3D tasks and multi-view feature properties (§ B). We then present quantitative results (§ C), ablation studies (§ D), and

qualitative results (§ E) before discussing limitations (§ F).

## Table of Contents

## A Implementation details

A.1 Architecture details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.2 Training details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.3 Complexity and runtime analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## B Evaluation protocols

B.1 2D open-vocabulary semantic segmentation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.2 Multi-view mask transfer . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.3 3D semantic segmentation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.4 3D part segmentation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.5 Part-aware grasping . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.6 Policy learning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.7 Properties of multi-view upsampled features . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## C Additional quantitative results

C.1 Open-vocabulary semantic segmentation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.2 3D part segmentation and grasping . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.3 Two-frame mask matching . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## D Additional ablations and analyses

D.1 Model component ablations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.2 Effect of the 3D neighborhood size K . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.3 Robustness to 3D geometry models . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.4 Novel-view open-vocabulary segmentation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.5 Feature property analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.6 Scaling with the number of input views . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.7 Disentangling cross-view aggregation and spatial upsampling . . . . . . . . . . . . . . . . . . . . . . . . . . .

## E Qualitative results

E.1 Feature visualization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

E.2 2D open-vocabulary semantic segmentation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

E.3 Part segmentation and grasping . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

E.4 Policy learning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## F Limitations

## A. Implementation details

**A.1. Architecture details**

**Query and key encoders.** We adopt the lightweight

feature-agnostic encoder architecture of AnyUp \[74\] with

a hidden dimension of d = 128. Each input image Ii ∈

RH×W ×3is first processed by a shared image encoder be-

fore branching into the query and key encoders; all three

RGB encoders consist of a convolution followed by two

residual blocks. The query encoder (*Query Enc.*) processes

the shared features and applies adaptive average pooling

(*Opt. Pool*) to the target output resolution Hout × Wout, fol-

lowed by a convolution to produce query features Qi ∈

RHout×Wout×d. When the target output matches the input

image resolution H × W, this pooling step leaves the fea-

ture map unchanged. Similarly, the key encoder (*Key Enc.*)

processes the shared features and average-pools them (*Avg.*

*Pool*) to the coarse patch grid h × w. In parallel, to handle arbitrary VFM channel dimensions

c, the channel-agnostic projection layer convolves each

channel of the ℓ2-normalized VFM features pi ∈Rh×w×c

with d shared learnable depthwise basis filters and aggre-

gates the filter responses via softmax and averaging into

a d-dimensional representation per patch. These projected

VFM features pass through two residual blocks before be-

ing concatenated with the pooled RGB key features and

fused through a convolutional block to form the patch-level

key features Ki ∈Rh×w×d, while the unprocessed VFM

tokens pi ∈Rh×w×cdirectly serve as values.

**3D** K**-NN retrieval (**N**3D).** For each coarse patch (j, v)

covering an s × s pixel block Pj,v, we compute its ∈R3from the

confidence-weighted 3D centroid µj,v

pointmap Xj and confidence map ωj as:

P u∈Pj,vωj(u) Xj(u)

. (7)

u∈Pj,vωj(u)

µj,v =

P

To efficiently construct the multi-view 3D neighborhood

N3D(i, u) without running a separate nearest-neighbor

search for every query, we group queries by their parent

coarse patch (*Geometric Clustering*) and retrieve at most

K = 2048 candidate patches (j, v) across all N views with

the smallest 3D Euclidean distance to the parent patch cen-

troid. All queries within the same parent patch share this

candidate set N3D(i, u) retrieved around the parent patch

centroid, whereas the subsequent attention logits are evalu-

ated using each query’s individual 3D coordinate xi,u.

**3D rotary positional embeddings (**s**RoPE).** To normalize

the multi-view pointmaps {Xi}N i=1into the canonical scene

frame, we center all 3D points at their confidence-weighted

mean across all N views and scale them to unit scene radius.

We then extend RoPE \[61\] to continuous 3D coordinates

by partitioning the dhead = 32 channels of each attention

head across the three spatial axes (x, y, z) and applying the

3D rotation operator R(·) to the linearly projected per-head

queryˆQi(u) ∈Rdheadand keyˆKj(v) ∈Rdheadaccording

to their 3D positions xi,u and µj,v:

![Equation 7](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-07.png)

RoPE

where R(x) rotates each 2D channel pair assigned to axis

a ∈{x, y, z} by angle θpx(a), with frequencies θp initial-

ized on a logarithmic scale and learned during training.

**3D patch extent bias (**b**ext).** To capture the 3D spatial distri-

bution of each key patch (j, v), we compute its confidence-

weighted 3D covariance Σj,v ∈R3×3over the pixel block

Pj,v as:

![Equation 8](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-08.png)

Modeling the patch as a 3D Gaussian N(µj,v, Σj,v), we for-

mulate the extent bias bext in Eq. (5) from its log-density

evaluated at the query point xi,u:

![Equation 9](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-09.png)

ext

where ∆µ = xi,u −µj,v denotes the 3D offset, βh ≥0 is a

learnable per-head scaling weight initialized to 1, and˜Σj,v

is obtained by clamping the eigenvalues of Σj,v from below

so that it remains invertible on flat surfaces, where variance

along the surface normal approaches zero.

**A.2. Training details**

Following prior work \[8, 74, 78\], we measure feature dis-

crepancy with a distance combining cosine distance and

normalized squared error. For feature vectors a, b ∈Rc,

we define

∥a −b∥2

D(a, b) = 1 −cos(a, b) + 2,   max(b) −min(b) + ϵ c

(11)

where max(b) and min(b) are taken over the c channels of

the target feature b, and ϵ is a small constant for numerical

stability. In ManyUp, we use this distance for both cross-

view consistency and local-crop supervision, stopping gra-

dients through b in both objectives.

**Cross-view consistency (**L**cons).** To construct the mutually

visible correspondence set C in Eq. (6), we unproject anchor

pixels from each view i into 3D using the input pointmap

and reproject them onto every other view j ̸= i. We retain

only pairs that fall within image bounds with high pointmap

confidence and consistent depth in view j to filter out oc-

cluded surfaces.

**Local-crop supervision (**L**crop).** To supervise the outputs

qi ∈R2h×2w×cat 2× the patch grid resolution, we sample

Table 8. **Training dataset mixture.** Number of scenes (or ob-

jects), dataset sampling ratios, and datasets for which ground-truth

pointmaps are mixed during training.

Dataset Scenes / Objs. Ratio GT pointmap

✓

ScanNet++ \[81\] 25% ✓

Hypersim \[51\] 357 13%

CO3Dv2 \[50\] 10,684 15%

DL3DV \[38\] 20% ✓

BlendedMVS \[80\] 10% ✓

Objaverse \[11\] 17%

## Total

13,315 100%

four random half-side crops per view, where each crop en-

coded by E(·) yields an h × w target map that supervises

the corresponding h × w window of qi using the same dis-

tance function D in Eq. (11). Because our model queries

features at continuous 3D coordinates rather than a fixed 2D

upsampling factor, supervising qi at 2h×2w during training

transfers directly to arbitrary output resolutions at inference

time.

**Training datasets and geometry.** Table 8 summarizes our

training mixture across the six multi-view datasets. For

ScanNet++, we use disjoint sets of scenes for training and

evaluation. For the four datasets providing dense ground-

truth depth and camera poses (marked in Tab. 8), we replace

the predicted VGGT-Ω\[71\] pointmaps with ground-truth

pointmaps for 31% of their samples, exposing ManyUp to

both predicted and ground-truth geometry during training.

**A.3. Complexity and runtime analysis**

**Computational complexity.** In dense all-to-all cross-

view attention, each query pixel (i, u) attends to all Nhw

patches, requiring operations per query

and across all NHW queries. By

restricting attention to at most K nearest 3D patches in  

N3D(i, u), ManyUp bounds the per-query cost at O K(d +    and reduces the total attention complexity to O NHW ·

c) . Grouping queries by their parent patch cell for 3D K-NN

retrieval (§ **A.1**) also reduces the 3D distance evaluations by

a factor of s2, from NHW ×Nhw to (Nhw)2. Finally, be-

cause each query pixel is decoded independently, 3D tasks

requiring features at only M ≪NHW target pixels can

evaluate attention solely at those locations, lowering the at-

tention cost to .

**Runtime and memory analysis.** Table 9 reports the stage-

wise latency, per-view upsampler latency, and peak allo-

cated GPU memory across view counts N ∈{2, . . . , 64}

on an NVIDIA B200 GPU for 512 × 512 input images

and 256 × 256 output feature maps, comparing ManyUp

against dense all-to-all attention. While the per-view up-

sampler latency of all-to-all attention grows linearly with

![Equation 11](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-11.png)

![Equation 12](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-12.png)

![Equation 13](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-13.png)

Table 9. **Inference runtime and peak GPU memory across view**

**counts** N. Upsampling DINOv3 ViT-H+/16 from 512 × 512 in-

puts to 256 × 256 outputs on an NVIDIA B200 GPU (K = 2048

vs. all-to-all K = Nhw). Parentheses report 3D K-NN retrieval

time, and Mem. denotes full-pipeline peak memory.

## Stage breakdown (ms)

**Per-view (ms/view)** Mem. (GiB)

VGGT-ΩVFM ManyUp (K-NN) ManyUp All-to-all

![Equation 10](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-10.png)

35.5 16.9 107.9 (–) 53.9 53.9 10.2 57.8 27.1 143.2 (0.7) 35.8 51.1 10.2 107.7 48.4 187.0 (2.2) 23.4 62.4 12.2 238.6 92.3 370.2 (8.0) 23.1 99.9 13.1 578.3 176.6 751.9 (32.2) 23.5 207.0 25.7

1595.7 344.9 1590.2 (105.5) 24.8 507.4 28.2

N, ManyUp maintains a nearly constant per-view latency

(24.8 vs. 507.4 ms/view at N = 64, over a 20× speedup),

with 3D K-NN retrieval taking only 8.0 ms at N = 16 and

105.5 ms at N = 64.

## B. Evaluation protocols

**B.1. 2D open-vocabulary semantic segmentation**

**Datasets and setup.** Following the source-view protocol

of LSM \[14\] and C3G \[2\], all methods are given the same

256 × 256 source views and evaluated directly on those

views at 256 × 256 resolution, while internal processing

resolutions vary by method. We evaluate on ScanNet \[9\]

across the 40 test scenes of LSM and on the 8 Replica \[60\]

scenes from the Semantic-NeRF sequences \[89\] (office0–4

and room0–2). We evaluate each method separately with

two frozen VFMs, LSeg \[33\] and PixelCLIP \[57\]. ManyUp

uses pointmaps predicted by VGGT-Ω\[71\] from the input

RGB views.

**Baselines and metrics.** The 2D baselines (LSeg / Pix-

elCLIP) extract features from each view independently,

whereas the 3D feature-field baselines lift 2D features into

3D and render feature maps back at the input views. Specif-

ically, the per-scene methods NeRF-DFF \[29\] and Feature-

3DGS \[91\] are optimized on each tuple using ground-truth

camera poses, with Feature-3DGS additionally initialized

from a point cloud constructed from ground-truth depth.

The feed-forward baseline C3G \[2\] predicts 3D Gaussians

directly from the unposed tuple views and renders the

source views after test-time pose alignment initialized from

the dataset camera poses. We use C3G’s officially released

LSeg head and train a new one for PixelCLIP, for which

no pretrained C3G head was available. For the instance-

supervised reference IGGT \[34\], we use the clustering set-

tings from its official inference script and assign each pre-

dicted multi-view instance cluster the mean VFM feature of

its pixels across the tuple. Each pixel is classified into the

category whose text embedding has the highest cosine sim-

ilarity with the pixel feature, and we report per-view mIoU

and pixel accuracy (Acc).

**B.2. Multi-view mask transfer**

**Datasets and setup.** We evaluate on eight SPIn-NeRF \[44\]

scenes. Following LUDVIG \[43\], we fit a linear mask read-

out on the annotated reference view and apply it to the tar-

get view. ManyUp jointly upsamples the two views using

pointmaps predicted from RGB by VGGT-Ω\[71\].

**Baselines and metrics.** For the SAM \[27, 49\] and

DINO \[10, 45, 58\] encoders, the *Tokens* baseline uses the

native token grid, while the upsampling methods produce

features at ≈384 × 512 before readout. MVFM \[53\] uses

COLMAP camera poses. For LUDVIG, we report our re-

production using all views of each scene and per-scene

3DGS optimization. We report mean target-view IoU across

the eight scenes.

**B.3. 3D semantic segmentation**

**Datasets and setup.** Following the linear-probing proto-

col of Utonia \[87\], we evaluate 3D semantic segmentation

on the validation splits of ScanNet200 \[9, 52\] (200 classes)

and ScanNet++ \[81\] (100 classes), and 3D object part seg-

mentation on the test splits of ShapeNetPart \[82\] (50 part

classes) and PartNetE \[40\] (103 part classes).

For the 2D feature-lifting methods (DINOv3 \[58\] + Bi-

linear and ManyUp), we use 512×512 multi-view RGB im-

ages to provide sufficient spatial coverage of each scene or

object (up to 64 views per scene on ScanNet200, 128 views

per scene on ScanNet++, and 20 and 6 rendered views per

object on ShapeNetPart and PartNetE) and upsample frozen

DINOv3 ViT-H+/16 features to the image resolution. By

default, ManyUp uses pointmaps derived from ground-truth

depth and camera poses to jointly upsample the selected

views in a single forward pass. For both methods, we use

the same depth and poses to lift the upsampled features and

average them on the voxel grids used by the 3D encoders.

**Baselines and metrics.** We use the pretrained self-

supervised 3D point cloud encoders Sonata \[75\], Con-

certo \[86\], and Utonia \[87\] to extract features directly from

the dataset point clouds and upcast these features to the

finest voxel resolution. Across all methods, we train a sin-

gle linear layer on the resulting frozen per-voxel represen-

tations without point-cloud augmentation. At inference, the

3D encoders are evaluated both in a single forward pass

and with standard test-time augmentation (TTA), which av-

erages predictions over 13 augmented point-cloud passes

(rotations, rescalings, and flips) for indoor scenes and 10

passes for objects. We report mIoU, mean class accuracy

(mAcc), and overall point accuracy (allAcc) on ScanNet200

and ScanNet++, instance and category mIoU (ins. mIoU

and cat. mIoU) on ShapeNetPart, and part mIoU on Part-

NetE.

**B.4. 3D part segmentation**

**Datasets and setup.** Following the training-free protocol

of COPS \[16\], we evaluate on the test sets of ShapeNet-

Part \[82\], which contains 2,874 shapes across 16 categories,

and PartNetE \[40\], which contains 1,906 shapes across 45

categories. For all methods, we render each shape from

10 viewpoints at 256 × 256, encode 32 × 32 patch grids

at 512 × 512 for stride-16 backbones such as frozen DI-

NOv3 \[58\] ViT-H+/16 and at 448 × 448 for stride-14 back-

bones such as DINOv2 \[10, 45\] ViT-S/14 with registers, and

upsample the features to 256×256. We then lift the features

to 3D by averaging each point’s features over the views in

which it is visible. During upsampling, ManyUp processes

the views jointly using pointmaps derived from the rendered

depth and camera poses.

**Baselines and metrics.** We compare against two groups

of baselines. Feature upsamplers, *i.e*., bilinear and bicu-

bic interpolation, AnyUp \[74\], and NAF \[7\], take the same

backbone token map as ManyUp and upsample it indepen-

dently per view, using their released weights. 3D-aware en-

coders, *i.e*., FiT3D \[84\] and MVFM \[53\], instead adapt the

backbone for 3D consistency: FiT3D extracts features inde-

pendently per view, whereas MVFM takes all 10 rendered

views jointly together with their rendering camera parame-

ters. For both models, we use their released DINOv2 ViT-

S/14 weights and upsample their features with either bilin-

ear interpolation or AnyUp. Following the COPS↑evalua-

tion protocol of COPS \[16\], the lifted features are clustered

by k-means with k set to the number of ground-truth parts,

and the clusters are matched to the ground-truth parts via

the Hungarian algorithm. +GFA additionally applies the

geometric feature aggregation of COPS. We report mIoU

averaged over shapes on ShapeNetPart and over categories

on PartNetE.

**B.5. Part-aware grasping**

**Datasets and setup.** We place each PartNet-Mobility \[76\]

object mesh, paired with part labels from PartNetE \[40\], on

a table in MuJoCo \[65\] and obtain its point cloud from six

512 × 512 RGB-D views. Following § **B.4**, all methods

encode 32 × 32 patch grids at 512 × 512 for DINOv3 and

448 × 448 for the DINOv2 backbones and upsample the

features to 256 × 256. They then use the rendered depth

and camera poses to lift the upsampled features to the point

cloud, averaging each point’s features over the views in

which it is visible. ManyUp also uses pointmaps derived

from the same depth and poses to jointly upsample features

across the six views. We propagate ground-truth part labels

from one annotated view at a time to all observed 3D points

by 1-NN matching in feature space, without training a clas-

sifier. For target-part IoU, we evaluate the predictions on

all observed points for 459 objects across the 16 categories

with at least three eligible test objects each. For grasp ex-

ecution, we use the 117 objects from five categories with

small or thin target parts (the handles of Kettle, KitchenPot,

and Bucket, the lid of Stapler, and the head of Dispenser).

GraspGen-X \[19\] proposes grasps on the predicted target-

part points, and cuRobo \[63\] plans the trajectories we exe-

cute in MuJoCo.

**Baselines and metrics.** We compare against the same base-

lines as in § **B.4**. We average target-part IoU over the valid

annotated views of each object, then over objects within

each category. IoU16 and IoU5 are the means of these cate-

gory scores over all 16 categories and over the five grasping

categories, respectively. Succ.@1 is the fraction of objects

lifted on the first grasp attempt with the gripper in contact

with the target part.

**B.6. Policy learning**

**Datasets and setup.** On LIBERO-10 \[39\], we train on all

50 demonstrations per task using 128 × 128 RGB-D obser-

vations from the scene and wrist cameras. Adapt3R \[73\] ex-

tracts a 32×32 feature map per view using CLIP \[47\] RN50,

a backbone unseen during ManyUp training. All methods

use the simulator depth and camera poses to lift image fea-

tures to 3D. Before lifting, ManyUp uses pointmaps derived

from the same depth and poses to jointly upsample the two

feature maps to the input resolution. For all methods, we

train the BAKU \[18\] policy from scratch using Adapt3R’s

official implementation and reported training settings. In

the ManyUp setting, both CLIP RN50 and ManyUp are kept

frozen.

**Baselines and metrics.** The original Adapt3R baseline

uses the native feature maps directly, whereas Bilinear and

AnyUp \[74\] upsample each view’s feature map indepen-

dently to the input resolution. We report the success rate

over the 10 tasks with 10 rollouts per task (up to 300 envi-

ronment steps per rollout), using the same initial states for

all methods.

**B.7. Properties of multi-view upsampled features**

**Multi-view consistency.** In Tab. 6, we evaluate all meth-

ods on DINOv2 ViT-S/14 (with registers) \[10, 45\] fea-

tures across the multi-view correspondence benchmark of

MVFM \[53\], comprising 50 held-out ScanNet++ \[81\] val-

idation scenes (20 four-view tuples per scene). All meth-

ods upsample the backbone features to 256 × 256: the per-

view upsamplers (Bilinear and AnyUp \[74\]) process each

view independently, whereas MVFM and ManyUp pro-

cess each 4-view tuple jointly using camera parameters and

pointmaps predicted by VGGT-Ω\[71\], respectively. Across

all view pairs in each tuple, we measure the cosine similar-

ity (Cos. sim.) between features at ground-truth 3D corre-

spondences, along with PCK@1 and PCK@2, the percent-

ages of source points whose nearest-neighbor feature match

falls within 1 or 2 pixels of the ground-truth location in the

target view.

**Semantic preservation.** On the same evaluation views,

Base sim. measures the cosine similarity between each

method’s output (average-pooled back to the coarse patch

grid) and the original DINOv2 patch tokens. Following

AnyUp \[74\], linear-probe mIoU instead evaluates on over-

lapping validation view pairs using a frozen linear segmen-

tation head trained solely on the original patch tokens on

the ScanNet++ 100-class split of FiT3D \[84\], where MVFM

uses the dataset camera poses and ManyUp uses VGGT-Ω

pointmaps.

**Cross-view consistency and geometry-aware attention.**

For the ablations in Tab. 7, we train each learned variant

for 5,000 iterations following § **4.1** and § **A.2**. *Pixel-level*

*(Ours)* applies Lcons at the upsampled output resolution,

*Patch-level* average-pools the output back to the backbone’s

patch grid before computing Lcons, and *None* omits it. Keep-

ing 3D K-NN retrieval fixed, w/o sRoPE disables 3D RoPE

rotation on queries and keys, and w/o bext removes the patch

extent bias. The training-free bext-only baseline uses solely

bext in Eq. (10) with βh = 1 to aggregate frozen VFM to-

kens over the same 3D neighbors. We evaluate all variants

on (i) 2D open-vocabulary segmentation on Replica with

PixelCLIP \[57\] at 4 and 16 views, (ii) 4-view correspon-

dence on ScanNet++ under the 4-view setup above, and (iii)

training-free 3D part segmentation on ShapeNetPart under

COPS \[16\], using DINOv3 ViT-H+/16 \[58\] for (ii) and (iii).

We use VGGT-Ωpointmaps on Replica and ScanNet++ and

pointmaps derived from rendered depth and camera poses

on ShapeNetPart.

Table 10. **Multi-view 2D open-vocabulary semantic segmentation on ScanNet \[**9**\].** Runtime (including per-scene fitting) and peak

![Table 12](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-04.png)

![Table 11](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-03.png)

## C. Additional quantitative results

**C.1. Open-vocabulary semantic segmentation**

**2D open-vocabulary semantic segmentation.** Tables 10

and 11 report the full results across N ∈{2, 4, 8, 12, 16}

input views on ScanNet \[9\] and Replica \[60\]. At N = 2

views, we additionally compare against the 2-view feed-

forward baseline LSM \[14\], using its official pretrained

weights for LSeg \[33\] and a checkpoint fine-tuned on Scan-

Net for PixelCLIP \[57\]. ManyUp outperforms LSM across

all 2-view settings (while LSM’s ScanNet-tuned PixelCLIP

model transfers poorly to Replica) and improves as N

grows to reach its highest mIoU and accuracy at N = 16

on both datasets and backbones, whereas C3G \[2\] and

IGGT \[34\] degrade at larger view counts. Table 10 also re-

ports 2-view runtime and peak GPU memory, showing that

ManyUp runs in well under a second whereas IGGT, C3G

with test-time pose alignment, and the per-scene optimized

baselines require tens to hundreds of seconds.

**3D open-vocabulary semantic segmentation.** Beyond the

3D linear-probing evaluation in Tab. 3, we further demon-

strate training-free 3D open-vocabulary semantic segmen-

tation by lifting language-aligned LSeg \[33\] features. Ta-

ble 12 evaluates 3D open-vocabulary semantic segmenta-

tion across the 312 validation scenes of ScanNet \[9\] (20

classes) following OpenScene \[46\] under both 2D-to-3D

fusion (*2D fusion*) and 2D–3D ensembling with its offi-

cial pretrained 3D distilled model (*+ 3D distill*). To com-

pare upsamplers on a shared low-resolution input, each

240×320 LSeg feature map is average-pooled to 120×160

and upsampled back to the original resolution before lift-

Table 12. **3D open-vocabulary semantic segmentation on Scan-**

**Net \[**9**\].** mIoU and mAcc (%) under OpenScene \[46\] using lifted

LSeg \[33\] features (*2D fusion*) and ensembling with its pretrained

3D model (*+ 3D distill*).∗Unpooled LSeg reference (grey).

**2D fusion** **+ 3D distill**

Methods

mIoU↑ mAcc↑ mIoU↑ mAcc↑

LSeg \[33\]∗ 49.31 62.04 53.91 66.10

Bilinear 49.32 62.02 53.91 66.09

AnyUp \[74\] 48.51 60.23 53.74 65.57

**ManyUp (Ours)** 50.04 62.79 54.29 66.59

ing to 3D, with ManyUp processing all views of each scene

jointly in a single forward pass. While per-view upsam-

pling with AnyUp \[74\] falls below bilinear interpolation,

ManyUp achieves the highest mIoU and mAcc in both set-

tings, even surpassing direct lifting of the unpooled LSeg

feature maps.

**ProxyCLIP for open-vocabulary segmentation.** We

also test plugging ManyUp into the training-free open-

vocabulary segmentation pipeline ProxyCLIP \[31\], which

aligns CLIP \[47\] ViT-B/16 features using patch affinities

from a frozen proxy VFM. Under the multi-view protocol

of § **B.1** on ScanNet and Replica, we feed full 336 × 336

views without sliding-window tiling, keep all ProxyCLIP

settings fixed, and replace its coarse score interpolation by

upsampling the language-aligned output features by 8× be-

fore text matching. We evaluate three proxy backbones un-

seen during ManyUp training, namely DINOv2 ViT-B/14

with registers \[10, 45\], DINO ViT-B/8 \[6\], and MAE ViT-

B/16 \[21\], against bilinear feature upsampling and per-view

Table 13. **Open-vocabulary semantic segmentation with ProxyCLIP \[31\] across unseen proxy backbones.** mIoU and pixel accuracy

(%) under the protocol of § **B.1**. *ProxyCLIP* denotes the original pipeline, and + rows upsample its output features before text matching.

![Table 14](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-05.png)

Table 14. **Open-vocabulary semantic segmentation with RADSeg \[**1**\] on an unseen C-RADIOv3-B \[22**, **48\] backbone.** mIoU and

pixel accuracy (%) under the protocol of § **B.1**. *RADSeg* denotes the original pipeline, and + rows upsample its projected features before

classification.

## ScanNet Replica

Methods

2 views 4 views 8 views 16 views 2 views 4 views 8 views 16 views

mIoU↑Acc↑mIoU↑Acc↑mIoU↑Acc↑mIoU↑Acc↑mIoU↑Acc↑mIoU↑Acc↑mIoU↑Acc↑mIoU↑Acc↑

RADSeg \[1\] 46.54 72.55 46.54 72.55 46.54 72.55 46.54 72.55 65.60 88.22 65.60 88.22 65.60 88.22 65.60 88.22

+ Bilinear 46.53 72.63 46.53 72.63 46.53 72.63 46.53 72.63 65.81 88.39 65.81 88.39 65.81 88.39 65.81 88.39

+ AnyUp \[74\] 48.34 73.71 48.34 73.71 48.34 73.71 48.34 73.71 68.32 89.36 68.32 89.36 68.32 89.36 68.32 89.36

+ NAF \[7\] 48.14 73.45 48.14 73.45 48.14 73.45 48.14 73.45 69.37 89.88 69.37 89.88 69.37 89.88 69.37 89.88

## + ManyUp (Ours)

50.09 74.14 50.17 74.27 50.66 74.56 51.33 74.79 69.35 89.44 69.66 90.01 69.99 90.09 70.05 90.17

AnyUp \[74\] and NAF \[7\]. As shown in Tab. 13, learned

per-view upsamplers improve over both original ProxyCLIP

and bilinear feature upsampling, yet remain fixed across

view counts. In contrast, ManyUp benefits from multi-view

aggregation, achieving the highest mIoU in 20 of the 24 set-

tings and ranking first across all datasets and unseen proxy

backbones from 8 views onward.

**RADSeg for open-vocabulary segmentation.** We fur-

ther test plugging ManyUp into the training-free pipeline

RADSeg \[1\], which projects features from the unseen ag-

glomerative C-RADIOv3-B \[22, 48\] backbone into the

SigLIP 2 \[66\] space for text matching. Under the multi-

view protocol of § **B.1**, we keep all RADSeg settings fixed

and replace its coarse probability interpolation by upsam-

pling the projected features by 8× before classification. As

shown in Tab. 14, learned per-view upsamplers AnyUp \[74\]

and NAF \[7\] improve over both original RADSeg and bi-

linear feature upsampling while remaining constant across

view counts. In contrast, ManyUp improves steadily as

more views are added, achieving the best mIoU and accu-

racy in 7 of the 8 settings and ranking first from 4 to 16

views on both datasets.

**C.2. 3D part segmentation and grasping**

**Additional baselines.** Tables 15 and 16 extend the training-

free 3D part segmentation evaluation of Tab. 4 with ad-

ditional baselines under the protocol of § **B.4**. Table 4

focuses on feature-agnostic upsamplers that apply to any

backbone and on the 3D-aware encoders closely related to

ManyUp, and we complement it in two directions. First,

Tab. 15 adds two recent feature-agnostic per-view upsam-

plers, AnchorUp \[23\] and Upsample Anything \[54\], which

we evaluate on all four backbones alongside AnyUp and

NAF. Second, Tab. 16 compares against methods tied to

particular encoders, namely the backbone-specific upsam-

plers JAFAR \[8\], LoftUp \[24\], UPLiFT \[67\], and ViT-

Table 15. **Training-free 3D part segmentation with feature-agnostic upsamplers across four backbones.** COPS \[16\] mIoU (%) before

![Table 16](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-06.png)

Table 16. **Training-free 3D part segmentation with backbone-**

**specific upsamplers and 3D-aware encoders.** COPS \[16\] mIoU

(%) before GFA (§ **B.4**), using official per-backbone checkpoints †Unseen

for baselines and one frozen checkpoint for ManyUp.

during ManyUp training.

Methods ShapeNetPart PartNetE

*DINOv2 ViT-S/14 (reg) backbone*

Bilinear 62.0 51.5

JAFAR \[8\] 63.6 53.0

LoftUp \[24\] 59.4 52.2 57.5 48.8

FiT3D \[84\] + Bilinear

MVFM \[53\] + Bilinear 58.1 46.1

FiT3D \[84\] + AnyUp \[74\] 58.5 50.6

MVFM \[53\] + AnyUp \[74\] 59.2 47.6

You *et al*. \[83\] + Bilinear 61.2 48.0

**ManyUp (Ours)** 71.1 53.2

*DINOv2 ViT-S/14 (no reg) backbone*†

64.3 51.4

Bilinear

SnD \[55\] + Bilinear 61.8 52.6

**ManyUp (Ours)** 72.1 53.6

*DINOv3 ViT-S+/16 backbone*†

Bilinear 63.7 49.6

UPLiFT \[67\] 66.3 50.6 62.6 50.5

ViT-Up \[69\]

JAFAR \[8\] 65.4 50.5

**ManyUp (Ours)** 69.7 49.8

Up \[69\], and the 3D-aware encoders You *et al*. \[83\] and

SnD \[55\]. Since none of these methods provides an offi-

cial checkpoint for DINOv3 ViT-H+/16, the main backbone

of Tab. 4, we add two backbones, DINOv2 ViT-S/14 with-

out registers and DINOv3 ViT-S+/16, both unseen during

ManyUp training, and use the official pretrained checkpoint

for each reported method–backbone pair. As in Tab. 4, the

newly added 3D-aware encoders You *et al*. and SnD are fol-

lowed by bilinear interpolation. With a single checkpoint

for all backbones, ManyUp consistently achieves the high-

est mIoU on ShapeNetPart and ranks first on PartNetE for

three of the four backbones, remaining competitive even on

the unseen DINOv3 ViT-S+/16.

Table 17. **Target-part IoU on all observed points vs. points un-**

**seen in the annotated view.** Category-balanced target-part IoU

(%) over all 16 PartNet-Mobility \[76\] categories (IoU16) and five

small-part categories (IoU5), evaluated on all points (Tab. 4) vs.

points occluded in the annotated view.

## All points Unseen points

Methods

IoU16↑ IoU5↑ IoU16↑ IoU5↑

*DINOv3 ViT-H+/16 backbone*

Bilinear 72.3 80.2 61.5 69.4

Bicubic 73.6 81.7 62.7 70.6

JBU \[30\] 69.5 78.2 59.1 68.0

AnyUp \[74\] 61.7 66.6 52.2 56.5

NAF \[7\] 73.1 81.5 62.4 71.2

**ManyUp (Ours)** 78.8 86.1 66.1 73.7

*DINOv2 ViT-S/14 (reg) backbone*

Bilinear 69.9 74.9 57.0 60.5

Bicubic 70.9 75.4 57.6 60.8

AnyUp \[74\] 62.7 67.2 51.8 54.1

FiT3D \[84\] + Bilinear 64.0 70.3 52.9 56.6

MVFM \[53\] + Bilinear 66.2 71.4 52.8 56.6

FiT3D \[84\] + AnyUp \[74\] 57.4 60.6 48.0 49.9

MVFM \[53\] + AnyUp \[74\] 58.6 61.8 47.8 48.7

**ManyUp (Ours)** 78.2 84.7 64.2 70.1

**Part IoU on points unseen in the annotated view.** In

the part-aware grasping evaluation of Tab. 4, part labels are

given in only one annotated view and propagated to all ob-

served 3D points via 1-NN feature matching, as detailed in

§ **B.5**. Because evaluating over all observed points includes

points visible in the annotated view itself, whose pooled

features already incorporate their annotated-view features,

Tab. 17 isolates cross-view label propagation by computing

target-part IoU strictly on points not visible in the annotated

view. Here and in Tabs. 18 to 20, the DINOv3 block addi-

tionally includes classical joint bilateral upsampling \[30\],

denoted as JBU. While IoU drops for all methods on these

unannotated regions, AnyUp, JBU, and the 3D-aware en-

coders fall below simple interpolation and NAF remains

close to it. In contrast, ManyUp achieves the highest IoU

across every unseen-point setting on both backbones by a

Table 18. **Per-category 3D part segmentation on ShapeNetPart \[82\].** COPS \[16\] mIoU (%) before GFA across all 2,874 test shapes and

16 categories. mIoUI denotes the instance mean over all shapes, as in Tab. 4, and mIoUC denotes the category mean over the 16 categories.

![Table 19](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-07.png)

Table 19. **Per-category part-aware grasping on PartNet-Mobility \[76\].** Target-part IoU (%) under the protocol of Tab. 4 and § **B.5**,

averaged per object over valid annotated views. IoU16 and IoU5 denote the category-balanced means over all 16 categories across 459

objects and over the five small-part categories in the first five category columns across 117 objects, respectively.

Methods

*DINOv3 ViT-H+/16 backbone*

Bilinear 72.3 80.2 88.0 85.5 76.9 65.4 85.1 91.5 34.3 90.6 82.4 75.1 55.1 99.8 34.2 97.5 18.5 77.0

Bicubic 73.6 81.7 89.7 85.9 78.5 68.4 85.9 91.7 36.3 91.6 83.2 76.6 55.8 99.8 36.7 97.7 20.8 78.5

JBU \[30\] 69.5 78.2 83.3 84.7 76.0 65.4 81.7 90.4 30.7 88.8 76.7 73.3 42.1 99.7 26.1 97.6 18.3 77.1

AnyUp \[74\] 61.7 66.6 65.5 79.1 65.5 48.7 74.1 87.8 27.2 84.8 60.8 68.2 24.5 99.5 19.4 96.1 14.0 71.7

NAF \[7\] 73.1 81.5 85.1 85.7 80.8 71.1 84.7 91.7 34.8 90.5 79.3 75.2 51.1 99.6 34.5 97.9 22.5 85.2

**ManyUp (Ours)** 78.8 86.1 89.3 88.3 84.4 80.7 88.1 93.4 37.3 95.9 90.6 84.1 63.9 99.9 47.4 98.9 32.8 86.1

*DINOv2 ViT-S/14 (reg) backbone*

Bilinear 69.9 74.9 72.4 81.6 72.7 64.4 83.2 90.6 35.4 91.1 74.8 69.8 55.8 99.5 34.6 96.7 18.9 76.2 70.9 75.4 73.5 81.3 73.5 66.0 82.9 90.8 39.3 91.5 75.9 71.1 57.1 99.6 36.7 97.0 21.3 76.8

Bicubic

AnyUp \[74\] 62.7 67.2 58.6 76.3 67.8 61.0 72.4 88.9 30.4 87.5 59.1 65.9 30.2 99.3 23.7 95.5 15.2 71.2

FiT3D \[84\] + Bilinear 64.0 70.3 66.3 75.8 71.4 59.2 78.6 89.9 22.7 83.4 67.2 59.8 50.0 99.6 26.8 95.2 9.1 69.1

MVFM \[53\] + Bilinear 66.2 71.4 66.4 79.9 70.3 58.8 81.5 89.3 24.8 86.1 68.0 60.5 58.4 99.6 32.0 94.9 14.1 74.9

FiT3D \[84\] + AnyUp \[74\] 57.4 60.6 53.2 67.9 64.0 51.1 66.9 87.3 23.4 77.4 51.5 55.0 30.2 99.3 22.0 93.7 11.0 63.7

MVFM \[53\] + AnyUp \[74\] 58.6 61.8 51.2 72.7 64.0 49.7 71.3 87.3 26.1 80.8 51.1 54.5 35.5 99.4 22.1 93.7 11.6 66.9

**ManyUp (Ours)** 78.2 84.7 87.4 86.7 81.4 80.7 87.3 92.7 41.2 96.1 88.3 83.5 64.7 99.9 44.0 98.8 32.8 85.5

clear margin, showing more reliable part label transfer to

regions occluded in the annotated view.

**Per-category results.** Tables 18 and 19 report the per-

category results of Tab. 4 for 3D part segmentation on

ShapeNetPart and part-aware grasping on PartNet-Mobility,

respectively. ManyUp ranks first on 13 of the 16 ShapeNet-

Part categories with both backbones, and achieves the high-

est target-part IoU on 15 of the 16 grasping categories with

DINOv3 and on all 16 with DINOv2.

**Performance across object part sizes.** In the main paper,

we note that detailed parts are often thinner than a single

patch and prone to occlusion, which makes multi-view con-

sistent upsampling more important (§ **4.3.2**). To examine

how performance varies with part size, we bin the parts by

Table 20. **Performance across object part sizes.** IoU (%) reported as ManyUp / best same-backbone baseline, binned by part point share.

![Table 21](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-08.png)

Table 21. **Two-frame mask matching on ScanNet++ \[81\].** Object-averaged IoU (%) over all 8,589 frame pairs (*IoU*), object-present pairs

(*Pos.*), and pairs with nonzero overlap (*Succ.*). *Tokens* uses the native token grid, *Geometry only* reprojects the reference mask, and grey

rows denote unranked task-trained or per-frame oracle references.†Unseen during ManyUp training.

## (a) Upsamplers across two encoders (%)

**SAM ViT-H**† **DINOv3 ViT-H+**

Upsampler

IoU↑ Pos.↑ Succ.↑

Method Geo. Task tr.

IoU↑ Pos.↑ Succ.↑ IoU↑ Pos.↑ Succ.↑

Geometry only (VGGT-Ω) VGGT-Ω – 76.4 34.0 36.6

MVFM (SAM ViT-B) \[53\] GT pose – 73.9 24.6 36.8

**ManyUp + SAM ViT-H**† VGGT-Ω – 79.9 44.0 47.6 VGGT-Ω

**ManyUp + DINOv3 ViT-H+** – 84.4 55.9 60.6

Tokens 70.5 15.3 28.3 73.0 19.9 38.0

Bilinear 70.1 14.0 28.5 73.5 21.7 41.5

AnyUp \[74\] 69.6 11.7 28.0 71.9 15.8 40.6

SegMASt3R (SAM AMG) \[26\] MASt3R 79.1 37.5 60.7

SAM-V (10 pt.) \[17\] VGGT 82.3 50.2 57.9

SAM 2.1-L Video (mask) \[49\] – 78.2 34.8 71.8

## ManyUp (Ours)

79.9 44.0 47.6 84.4 55.9 60.6

*Best-IoU candidate per frame (oracle)* *87.6* *62.5* *67.4* – –

their percentage of the object points and compare ManyUp

with the best baseline of the same backbone in each bin

(Tab. 20). ManyUp outperforms or ties the best baseline in

every bin across all three tasks and both backbones, tying

only in the smallest bin on PartNetE with DINOv3, where

all methods still achieve low IoU on parts covering less

than 5% of the object. In both part-aware grasping and

ShapeNetPart part segmentation, the relative IoU gain is

largest on parts covering less than 5% of the object, while

in grasping the absolute gain is smallest on the largest parts

covering more than 20%.

**C.3. Two-frame mask matching**

**ScanNet++ two-frame mask matching.** To test wider

camera baselines and frequent object absence, we further

evaluate two-frame mask matching on 50 held-out Scan-

Net++ \[81\] validation scenes comprising 464 objects and

8,589 object-level frame pairs from 20 uniformly sam-

pled frames per scene, following the two-frame protocol

of 3AM \[62\]. For each object, all feature-based methods

fit the linear readout on the reference view with the largest

mask, using native-grid features for *Tokens* and features up-

sampled to 512 × 512 for the others. MVFM \[53\] uses

ground-truth camera poses. All methods share a VGGT-

**(b) Comparison with geometry and task-specific methods (%)**

![Equation 14](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/eq-14.png)

Ω\[71\] visibility gate that predicts an empty mask whenever

the reference mask does not reproject into the target view.

In Tab. 21-(a), Bilinear barely changes object-present Pos.

relative to raw tokens and AnyUp \[74\] trails both on both

encoders, whereas ManyUp more than doubles Pos. on both

DINOv3 ViT-H+/16 and the unseen SAM ViT-H alongside

clear gains in IoU and Succ. In Tab. 21-(b), both ManyUp

variants outperform direct VGGT-Ωmask reprojection and

MVFM across all three metrics. Using only a frozen en-

coder and a linear readout, ManyUp + DINOv3 even sur-

passes SegMASt3R \[26\], ScanNet++-trained SAM-V \[17\],

and SAM 2.1-L Video in both IoU and Pos. despite their

task-specific mask decoders or matching heads, beating

SAM-V on every metric and nearly matching SegMASt3R

in Succ. While SAM 2.1-L Video attains the highest Succ.

on matched frames, frequent empty predictions under wide

viewpoint shifts sharply lower its Pos. and IoU.

## D. Additional ablations and analyses

**D.1. Model component ablations**

Complementing Tab. 7, Tab. 22 compares the full model

with three variants under the 5k-step protocol of § **B.7**. Each

variant changes one component of the training recipe and

Table 22. **Ablations of local-crop supervision, geometry encod-**

**ing, and multi-backbone training.** All variants are trained for 5k

steps under the protocol of Tab. 7 and § **B.7**, with the full model

included for comparison.

**Open-vocab seg.** **Correspondence** **Part seg.**

Variant

4 views↑ 16 views↑ Sim.↑ @1px↑ @2px↑ mIoU↑ +GFA↑

## ManyUp (full model)

67.4 71.4 98.9 32.5 60.5 71.0 73.0

w/o Lcrop 27.2 38.4 99.9 20.9 49.9 64.3 65.2

Learnable covariance embedding 65.3 68.7 98.8 31.1 59.8 71.0 73.0

DINOv3 only 65.1 67.7 98.7 32.6 61.1 70.6 72.9

uses the same random seed and batch order.

**Local-crop supervision.** Without Lcrop, cosine similarity at

ground-truth correspondences approaches 100%, yet corre-

spondence PCK and segmentation mIoU drop on all three

benchmarks. Local-crop supervision thus helps retain the

feature distinctions needed for matching and segmentation.

**Geometry encoding.** We replace the explicit patch extent

bias bext with an MLP that projects each patch’s 3D covari-

ance into an embedding added to its key features. This sub-

stitution lowers open-vocabulary segmentation mIoU and

correspondence PCK, with comparable part segmentation

mIoU on ShapeNetPart.

**Multi-backbone training.** Even when trained only on DI-

NOv3 ViT-H+/16, ManyUp transfers to unseen PixelCLIP

features, with Replica mIoU increasing from 4 to 16 input

views. Multi-backbone training further improves Replica

mIoU at both view counts, while the DINOv3-only model

achieves slightly higher correspondence PCK.

**D.2. Effect of the 3D neighborhood size** K

Figure 6 investigates the sensitivity of ManyUp to the

3D neighborhood size K in cross-view attention, evaluat-

ing both Replica open-vocabulary segmentation with Pix-

elCLIP and ScanNet++ 4-view correspondence with DI-

NOv3 under the protocol of § **B.7**. Hollow markers indi-

cate settings where K reaches or exceeds the total number

of patches across all views, corresponding to the dense all-

to-all attention baseline of Tab. 9.

**Inference-time neighborhood size.** In the top row of

Fig. 6, we take our frozen main checkpoint trained with

K = 2048 and vary K only at inference time without re-

training. On ScanNet++ correspondence, both PCK@1px

and PCK@2px improve smoothly as K increases from 64

to 1024 and saturate at K = 2048, matching dense all-to-

all attention at K = 4096. On Replica open-vocabulary

segmentation, performance peaks around K = 256 to 512

and declines slightly when attending to all patches, indicat-

ing that restricting attention to local 3D neighbors can sup-

press irrelevant distant patches while avoiding dense all-to-

all computation. Across all benchmarks, we fix K = 2048

without per-task tuning as a single default balancing accu-

racy and efficiency across tasks.

**Training-time neighborhood size.** In Fig. 6-(c, d), ∈

we train separate models for 5,000 steps with K

![Figure 6](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-05.png)

Figure 6. **Effect of the neighborhood size** K. (a, b) The main

checkpoint, trained with K=2048, evaluated with a different K at

inference. (c, d) Models trained with K for 5k steps and evaluated

with the same K. Open-vocabulary segmentation uses PixelCLIP

on Replica (mIoU); correspondence uses 4 views of ScanNet++

(PCK). Hollow markers indicate that K is at least the number of

patches, so every patch is attended, which equals the all-to-all set-

ting of Tab. 9.

{8, 32, 128, 512, 2048} under the ablation recipe of § **D.1**

and evaluate each model at its own training K. Very

small neighborhoods such as K = 8 starve each query of

sufficient cross-view context, causing sharp drops in both

open-vocabulary segmentation and correspondence accu-

racy. As K increases, correspondence improves steadily

through K = 2048, whereas open-vocabulary segmenta-

tion peaks around K = 128 to 512 and dips slightly at

K = 2048, mirroring the inference-time trend above.

**D.3. Robustness to 3D geometry models**

**Test-time geometry.** Table 23 evaluates whether our frozen

checkpoint trained with VGGT-Ω\[71\] generalizes zero-shot

to alternative 3D geometry sources at inference time with-

out retraining. Under the 4- and 16-view open-vocabulary

segmentation protocol of Tab. 1 on ScanNet and Replica, we

swap only the test-time pointmaps with those predicted by

VGGT \[70\], π3\[72\], and DA3 \[37\], alongside a ground-

truth depth and camera pose reference in which missing

depth pixels are filled with low-weight VGGT-Ωpredic-

tions. Across all datasets, backbones, and view counts, un-

seen geometry estimators maintain closely matched accu-

racy and consistent scaling from 4 to 16 views, exhibiting

Table 23. **Robustness to test-time 3D geometry models.** 4- and 16-view open-vocabulary segmentation (%) as in Tab. 1, evaluating

our frozen VGGT-Ω\[71\]-trained checkpoint with alternative test-time geometry sources without retraining. Bold denotes the main-paper

![Table 24](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-09.png)

Table 24. **Robustness to training-time 3D geometry models.** 4- and 16-view open-vocabulary segmentation (%) as in Tab. 1 for 5k-step

variants trained with different geometry models, evaluated with their training geometry and with shared ground-truth geometry (*+ GT*

*geometry at test time*).

## ScanNet

## Replica

LSeg PixelCLIP LSeg PixelCLIP 4 views 16 views 4 views 16 views 4 views 16 views 4 views 16 views

mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑ mIoU↑ Acc↑

Training geometry

VGGT-Ω\[71\] 55.27 81.38 56.07 81.76 49.12 86.00 50.81 86.67 66.93 90.52 69.01 91.33 67.40 89.85 71.36 91.50 *+ GT geometry at test time* 55.30 81.47 56.25 81.80 48.89 86.02 50.88 86.81 67.23 90.60 69.30 91.41 68.95 90.09 71.79 91.69

π3\[72\] 55.58 81.29 56.83 81.81 49.46 86.14 51.19 86.91 67.31 90.79 69.23 91.83 68.10 89.80 70.90 91.47 *+ GT geometry at test time* 55.48 81.35 56.65 81.79 49.68 86.19 51.38 87.12 67.51 90.81 69.75 91.91 68.30 89.60 71.79 91.60

VGGT \[70\] 55.47 81.34 56.66 81.69 49.01 85.42 50.51 86.31 67.31 90.30 68.77 91.08 66.63 89.65 68.96 90.58 *+ GT geometry at test time* 55.65 81.42 56.59 81.79 49.71 86.04 51.46 86.92 67.90 90.52 69.46 91.44 69.17 90.35 71.06 91.35

DA3 \[37\] 55.52 81.27 56.66 81.61 48.27 85.21 49.93 86.07 68.41 90.64 69.51 91.44 67.20 88.90 70.25 90.64 *+ GT geometry at test time* 55.46 81.40 56.67 81.78 48.43 85.23 49.99 86.11 68.46 90.71 69.52 91.58 67.77 89.06 70.59 91.02

only minor variations relative to both the training geome-

try and ground-truth depth and cameras. This confirms that

ManyUp is not overfitted to a single geometry estimator

and that off-the-shelf feed-forward pointmaps already yield

near-ground-truth segmentation performance, with all four

estimators staying within one mIoU point of the ground-

truth geometry reference on average across the eight evalu-

ation settings.

**Training geometry.** To examine whether ManyUp depends

on VGGT-Ωduring training, Tab. 24 trains separate mod-

els for 5,000 steps under the same recipe while replacing

VGGT-Ωwith π3, VGGT, or DA3 as the training geometry

model. Each variant is evaluated both with its own train-

ing geometry and on shared ground-truth depth and camera

poses at test time to separate the effect of training geome-

try from test-time reconstruction accuracy. All four mod-

els train reliably and exhibit consistent multi-view gains

from 4 to 16 views across both backbones and datasets.

While slight differences arise when each model uses its

own test-time predictions, evaluating all four checkpoints

on shared ground-truth geometry yields closely matched ac-

curacy across all variants, confirming that ManyUp is de-

coupled from any specific geometry backbone during both

training and inference.

**D.4. Novel-view open-vocabulary segmentation**

**Query-only novel-view transfer.** Prior work such as

Lift3D \[64\] renders 2D model features from input views to

novel viewpoints without per-scene optimization, extending

zero-shot even to unseen models such as OVSeg \[35\]. Al-

though ManyUp is not trained for novel-view synthesis, it

can predict clean dense features for an unseen target view

when given only a rendered target RGB image on the target

side. In our evaluation, we take target RGB images ren-

dered by LSM \[14\] or C3G \[2\], estimate three-view geom-

etry with VGGT-Ω\[71\] from the two context views and the

rendered target RGB, form target queries from the rendered

RGB inside ManyUp, and draw attention keys and values

strictly from the two context views. Because no VFM is

run on the target view, the same off-the-shelf RGB ren-

derer transfers arbitrary backbones such as LSeg \[33\] and

PixelCLIP \[57\] without retraining. Table 25 compares this

setup on ScanNet and Replica against feed-forward LSM

and C3G as well as per-scene NeRF-DFF \[29\] and Feature-

3DGS \[91\], with grey rows denoting references that use the

real target RGB.

**Results.** Pairing frozen ManyUp with off-the-shelf RGB

renders achieves the highest score in seven of the eight

ranked columns, trailing only C3G in mIoU on ScanNet

with PixelCLIP. Relative to each renderer’s own semantic

features, ManyUp + LSM render improves over LSM across

Table 25. **Novel-view open-vocabulary segmentation from two context views.** mIoU and pixel accuracy (%) on an unseen intermediate

target view across 160 ScanNet and 79 Replica pairs. *ManyUp + X render* queries target features from the RGB rendered by X while

attending strictly to VFM features from the two context views.‡Uses the real target image, shown in grey for reference.

![Table 27](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-11.png)

![Table 26](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/table-10.png)

all four settings, while ManyUp + C3G render outperforms

C3G on three of the four. Whereas the PixelCLIP baselines

rely on a ScanNet-fine-tuned LSM model and a PixelCLIP

feature head for C3G, ManyUp reuses the exact same RGB

renders produced by each renderer’s public checkpoint for

both LSeg and PixelCLIP. Notably, without observing the

real target image, ManyUp + LSM render matches direct

LSeg inference and clearly outperforms direct PixelCLIP

inference on the real target image, while using the real target

RGB as the query view surpasses direct 2D VFM inference

across every metric.

**D.5. Feature property analysis**

**Semantic space and language-alignment preservation.**

Complementing the 2D semantic preservation analysis in

§ **4.4**, Tab. 26 evaluates whether ManyUp preserves the na-

tive 3D-lifted VFM feature space under the linear-probing

protocol of Tab. 3. On ScanNet200, ScanNet++, and

ShapeNetPart, we freeze the 3D linear segmentation head

trained solely on lifted DINOv3 \[58\] + Bilinear features and

apply it directly, without retraining, to voxel features lifted

from ManyUp using the exact same backbone and view

counts. Although mAcc decreases on the two scene bench-

marks under zero-shot transfer, the frozen head maintains

mIoU on ScanNet200 and ScanNet++ as well as instance

mIoU on ShapeNetPart without retraining, confirming that

ManyUp largely preserves the original 3D-lifted DINOv3

feature space. The open-vocabulary results in § **C.1** fur-

ther show that ManyUp preserves alignment with language.

Table 27. **Number of input views for 3D part segmentation.**

Linear probing as in Tab. 3, with ManyUp features lifted from N

nested rendered views with frozen DINOv3 ViT-H+/16. We report

part mIoU (%) on PartNetE and instance mIoU (%) on ShapeNet-

Part.

N PartNetE ShapeNetPart

47.49 78.67

52.88 81.22

56.23 81.88

58.06 82.46

58.17 82.99

For both LSeg and PixelCLIP, ManyUp at 16 views im-

proves mIoU over the corresponding single-view baseline

on ScanNet and Replica while classifying pixels directly

with the original text embeddings, without fitting a segmen-

tation head.

**D.6. Scaling with the number of input views**

Table 27 examines how the number of input views N af-

fects 3D part segmentation under the linear-probing pro-

tocol of Tab. 3 and § **B.3**. We evaluate nested sets of

N ∈{2, 4, 6, 10, 20} rendered views, progressing from

two opposite azimuths at N = 2 and four azimuths at

N = 4 to full top and bottom coverage at N = 6 and

denser viewpoints up to N = 20. For each view count,

ManyUp jointly upsamples all N views of frozen DINOv3

ViT-H+/16 features in a single forward pass before voxel

pooling and linear head training, matching the 6-view Part-

Table 28. **Cross-view aggregation without learned upsampling**

**on training-free 3D part segmentation.** COPS \[16\] mIoU (%)

before GFA with DINOv2 ViT-S/14 (reg) (§ **B.4**). ManyUp 1×

outputs at patch resolution before bilinear upsampling; grey rows

are from Tab. 4.

Methods ShapeNetPart PartNetE

Bilinear (frozen backbone) 62.0 51.5

MVFM \[53\] + Bilinear 58.1 46.1

**ManyUp 1**× **+ Bilinear** 69.5 52.5

ManyUp (Ours) 71.1 53.2

NetE and 20-view ShapeNetPart settings of Tab. 3. Across

both benchmarks, performance improves monotonically as

more views are provided, with the steepest gains emerging

between N = 2 and N = 6 as additional viewpoints resolve

self-occlusions around the object. Beyond N = 6, accu-

racy continues to rise and begins to saturate after N = 10

on PartNetE while steadily improving through N = 20

on ShapeNetPart, showing that ManyUp performs strongly

even under sparse multi-view inputs while effectively lever-

aging denser coverage when available.

**D.7. Disentangling cross-view aggregation and spa-** **tial upsampling**

Complementing the training-objective synergy study in

Tab. 7, Tab. 28 isolates the inference-time contributions of

cross-view aggregation and spatial upsampling on training-

free 3D part segmentation under the COPS \[16\] protocol of

Tab. 4 using DINOv2 ViT-S/14 with registers. To evalu-

ate cross-view aggregation without learned upsampling, we

run our frozen checkpoint with the output resolution set to

the coarse 32 × 32 patch grid, denoted as ManyUp 1×, and

then apply the exact same bilinear interpolation used by the

frozen Bilinear and MVFM \[53\] + Bilinear baselines be-

fore lifting features to 3D via identical multi-view averag-

ing. Both ranked rows therefore aggregate features across

views at patch resolution and share the same bilinear up-

sampling and 3D fusion pipeline. Yet MVFM + Bilinear,

which adapts the backbone with pose-conditioned cross-

view layers, falls below the frozen Bilinear baseline on both

ShapeNetPart and PartNetE, consistent with the semantic

drift observed in Tab. 6. In contrast, ManyUp 1× + Bilinear

keeps the VFM frozen and aggregates patch features across

views through 3D pointmaps, outperforming both MVFM +

Bilinear and the frozen Bilinear baseline on both ShapeNet-

Part and PartNetE. Finally, at the same final output resolu-

tion, full ManyUp with learned spatial upsampling provides

further gains over ManyUp 1× + Bilinear on both datasets.

## E. Qualitative results

**E.1. Feature visualization**

We encourage readers to explore the 2D and 3D feature vi-

sualizations in this subsection using the interactive HTML

viewer on our project page, which also includes additional

indoor, outdoor (KITTI-360 \[36\]), and object scenes.

**2D feature visualization.** Figure 7 extends the PCA visual-

ization of Fig. 5-(a) to additional indoor scenes from Scan-

Net++ and Hypersim. Within each view, ManyUp resolves

fine structures such as thin plant stems and chair backs more

clearly than bilinear interpolation or the per-view upsam-

plers AnyUp and NAF. Across views, joint upsampling with

ManyUp yields more consistent features for the same phys-

ical surface than per-view upsampling, as shown in Fig. 8.

**3D feature lifting.** Complementing the indoor-scene vi-

sualizations in Fig. 4, Fig. 9 presents PCA visualizations

of DINOv3 ViT-H+/16 features lifted to 3D objects from

ShapeNetPart \[82\] following the pipeline of § **B.3**, reveal-

ing clear boundaries between object parts.

**E.2. 2D open-vocabulary semantic segmentation**

**Multi-view segmentation.** Figure 10 shows qualitative re-

sults for the ScanNet and Replica experiments in Tab. 1.

For both LSeg and PixelCLIP, ManyUp better separates ad-

jacent objects and produces cleaner masks that more closely

follow the ground-truth boundaries.

**ProxyCLIP.** Figure 11 shows qualitative results for the

ProxyCLIP experiment in Tab. 13. Here, DINOv2 ViT-B/14

(reg) serves as ProxyCLIP’s proxy backbone and was un-

seen during ManyUp training. Upsampling ProxyCLIP’s

language-aligned features with ManyUp yields segmenta-

tion maps that more closely follow the ground-truth bound-

aries.

**RADSeg.** Figure 12 shows qualitative results for the RAD-

Seg experiment in Tab. 14. RADSeg uses C-RADIOv3-B, a

backbone unseen during ManyUp training. ManyUp jointly

upsamples RADSeg’s features across views, yielding more

accurate class predictions within objects and fewer spurious

labels on surrounding surfaces.

**E.3. Part segmentation and grasping**

**Part segmentation.** Figure 13 shows examples of training-

free 3D part segmentation on PartNetE. Compared with the

per-view upsamplers, ManyUp better separates small or thin

parts from adjacent regions and produces more consistent

labels within larger parts.

**Part-aware grasping.** Figures 14 and 15 compare 3D

target-part predictions on the small-part categories using

DINOv3 and DINOv2, with part labels provided in a single

view. Compared with the baselines, ManyUp more closely

matches the ground-truth extent of the target part, recover-

ing regions not visible in the annotated view while limiting

label leakage onto adjacent surfaces. In the trials shown in

Fig. 16, grasps planned using predictions from ManyUp lift

each object by its target part on the first attempt, while the

baseline grasps either slip or lift it by a different part.

**E.4. Policy learning**

Figure 17 compares the CLIP RN50 features from the scene

and wrist cameras on LIBERO-10 before Adapt3R lifts

them into a common 3D point cloud (§ **B.6**). In the high-

lighted regions, corresponding surfaces have more similar

PCA colors across views with ManyUp than with AnyUp.

## F. Limitations

Because ManyUp computes upsampled features as

attention-weighted averages of raw VFM tokens to pre-

serve the native embedding space, ManyUp cannot recover

concepts missed across all input views. Although ManyUp

is robust across off-the-shelf geometry estimators as

shown in § **D.3**, severe pointmap errors or object motion

in dynamic scenes can misalign 3D neighborhoods and

degrade cross-view aggregation. Finally, associating each

feature token with a local 3D patch assumes per-view 2D

feature grids, which prevents directly applying ManyUp to

spatiotemporally compressed representations such as video

VAEs \[68, 79, 88\] that jointly encode multiple frames.

Image DINOv3 Bilinear NAF AnyUp **ManyUp (Ours)**

Figure 7. **Qualitative comparisons of 2D upsampled features.** We visualize DINOv3 ViT-H+/16 features before and after upsampling

on ScanNet++ (top) and Hypersim (bottom) using a single PCA projection per scene. Each row shows one of the input views for a different

scene. Compared to the per-view upsamplers, ManyUp preserves fine details more sharply, *e.g*., thin plant stems and chair backs.

Image DINOv3 Bilinear NAF AnyUp **ManyUp (Ours)**

Figure 8. **Multi-view consistency of upsampled 2D features.** We visualize DINOv3 ViT-H+/16 features using a single PCA projection

per scene. By jointly upsampling the four input views, ManyUp produces more consistent features for the same surface across viewpoints:

in the boxed regions, the partition wall and desk side in the top scene and the towel in the bottom scene keep consistent PCA colors across

views, whereas their colors shift with viewpoint under per-view upsampling.

Figure 9. **3D feature lifting on objects.** The top row shows RGB point clouds of ShapeNetPart \[82\] objects. The bottom row shows a

PCA visualization of DINOv3 features lifted to the same points with ManyUp.

Image GT LSeg / PixelCLIP\* Feature-3DGS NeRF-DFF C3G LSM† **ManyUp (Ours)**

Figure 10. **Qualitative results of 2D open-vocabulary semantic segmentation.** We show results on ScanNet (top) and Replica (bottom)

in the 16-view setting. The third ScanNet row and the second Replica row use LSeg features, and all other rows use PixelCLIP features.

Compared to per-scene optimization methods (Feature-3DGS and NeRF-DFF) and feed-forward methods (C3G and LSM), ManyUp yields

segmentation maps closer to the ground truth.∗Single-view encoder prediction.†LSM uses two input views.

RGB GT ProxyCLIP AnyUp NAF **ManyUp (Ours)**

Figure 11. **Qualitative results of ProxyCLIP \[31\].** Results on ScanNet (top) and Replica (bottom) in the 16-view setting, using DINOv2

ViT-B/14 (reg) as the proxy backbone.

RGB GT RADSeg AnyUp NAF **ManyUp (Ours)**

Figure 12. **Qualitative results of RADSeg \[**1**\].** Results on ScanNet (top) and Replica (bottom) in the 16-view setting, using the C-

RADIOv3-B backbone.

Ground truth Bicubic AnyUp NAF **ManyUp (Ours)**

Figure 13. **Qualitative results of training-free 3D part segmentation.** On PartNetE, we use DINOv3 ViT-H+/16 under the 10-view

COPS \[16\] protocol without GFA. Predicted clusters are matched to ground-truth parts using the Hungarian algorithm and shown in the

corresponding colors.

![Figure 14](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-06.png)

Figure 14. **Part-aware grasping with DINOv3 ViT-H+/16.** Part labels are provided only in the view shown in the first column. The point

clouds are shown from the viewpoint in the second column. In the predictions, red marks correctly identified target points, orange marks

false positives, and blue marks missed target points. ✓and ✗indicate success and failure on the first grasp attempt, respectively. Compared

with the baselines, the predictions from ManyUp more closely match the ground-truth target regions, including portions not visible in the

![Figure 15](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-07.png)

Figure 15. **Part-aware grasping with DINOv2 ViT-S/14 (reg).** The layout and colors follow Fig. 14. In the first row, ManyUp correctly

labels most of the kettle handle in 3D even though only 17 points on the handle are visible in the annotated view.

Bilinear AnyUp

Ground truth

grasp

after lift

IoU 63.2

IoU 52.8

✕ slipped off the handle

Bilinear AnyUp

grasp

after lift

IoU 82.1

IoU 80.7

✕ slipped off the handle

MVFM + AnyUp Bilinear

grasp

after lift

## ManyUp (Ours)

grasp

after lift

grasp

after lift

**IoU 80.5**

✕ slipped off the handle

✓ lifted by the handle

## ManyUp (Ours)

grasp

after lift

grasp

after lift

**IoU 90.3**

✕ slipped off the body

✓ lifted by the handle

## ManyUp (Ours)

grasp

after lift

grasp

after lift

![Figure 16](assets/manyup-multi-view-any-feature-upsampling-49b5c07e/figure-08.png)

Figure 16. **First-attempt grasp execution.** Each row compares first grasp attempts on the same object using target-part predictions from

ManyUp and two baselines. The first column shows the ground-truth target part. For each method, we show the predicted target part and

its IoU, the executed grasp, and the scene after the lift attempt. Green frames indicate a lift by the target part, and red frames indicate a slip

or a lift by a different part.

RGB

CLIP RN50

Bilinear

AnyUp

## ManyUp (Ours)

AnyUp: same surface, different color in the two cameras ManyUp (Ours): same color in the two cameras

Figure 17. **Cross-camera feature consistency in policy learning.** We visualize Adapt3R’s CLIP RN50 features for three LIBERO-10

training frames with overlapping scene (top) and wrist (bottom) camera views. The feature maps are 32 × 32 at native resolution and

128 × 128 after upsampling. Within each frame, both cameras and all methods share the same PCA basis and color scale. In the boxed

regions, corresponding surfaces have more similar PCA colors across cameras with ManyUp (solid green) than with AnyUp (dashed red).
