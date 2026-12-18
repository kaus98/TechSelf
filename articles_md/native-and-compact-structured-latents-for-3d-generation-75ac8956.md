---
title: "Native and Compact Structured Latents for 3D Generation"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2512.14692"
author: ""
published: "2025"
fetched_at: "2026-12-17T09:57:33+00:00"
tags: []
---

# Native and Compact Structured Latents for 3D Generation

_Original: https://arxiv.org/pdf/2512.14692_

![Figure 1](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-01.png)

*Figure 1. **Left:** A 15363 asset reconstruction by our method. Despite the high compactness of the latents (see token counts below), it faithfully recovers extremely fine geometric and material details, supports arbitrary topology, and preserves enclosed structures (shown in the second row). **Middle:** A 15363 3D asset generated in about one minute (∼35s for shape and ∼25s for texture; see more runtime in bottom row). Building on our latents, the generator efficiently produces high-quality PBR-textured assets, delivering intricate geometric*

detail and realistic materials across open-domain inputs. **Right:** Latent representation comparison on shape reconstruction. Our method achieves much higher fidelity with modest token number, pushing the frontier of both quality and compactness. **(Best viewed with zoom.)**

## Abstract

*Recent advancements in 3D generative modeling have sig-* *nificantly improved the generation realism, yet the field is* *still hampered by existing representations, which struggle* *to capture assets with complex topologies and detailed ap-* *pearance. This paper presents an approach for learning a* *structured latent representation from native 3D data to ad-* *dress this challenge. At its core is a new sparse voxel struc-* *ture called O-Voxel, an omni-voxel representation that en-* *codes both geometry and appearance. O-Voxel can robustly* *model arbitrary topology, including open, non-manifold,*

∗Open-source project; see our project page for code, model, and data. ⋆Work done during internship at Microsoft Research †Corresponding author

*and fully-enclosed surfaces, while capturing comprehensive* *surface attributes beyond texture color, such as physically-* *based rendering parameters.* *Based on O-Voxel, we de-* *sign a Sparse Compression VAE which provides a high* *spatial compression rate and a compact latent space. We* *train large-scale flow-matching models comprising 4B pa-* *rameters for 3D generation using diverse public 3D asset* *datasets. Despite their scale, inference remains highly effi-* *cient. Meanwhile, the geometry and material quality of our* *generated assets far exceed those of existing models. We be-* *lieve our approach offers a significant advancement in 3D* *generative modeling.*

## 1. Introduction

3D generative modeling has progressed at an unprecedented rate recently, spurred by innovations in latent 3D representation design and the integration of large latent learning and generative models \[76, 65, 3, 21, 64\]. These advancements have dramatically enhanced both reconstruction fidelity and generation realism, bringing 3D content creation closer to real-world deployment and industrial applications. Despite the progress, the field still lacks fundamental representations that can both faithfully capture the *full-* *spectrum information* of *arbitrary* 3D assets and effectively be processed into latents with neural networks. Recent large 3D generation models \[76, 65, 7, 3, 64, 21, 34\] pre-dominantly leverage *iso-surface fields* (*e.g*., signed distance function, Flexicubes \[53\]) to represent geometry, which have *intrinsic limitations in handling open surfaces, non-* *manifold geometry, and enclosed interior structures*. Moreover, most existing works focus on 3D shape generation while *neglecting the appearance and material information* inherent in 3D assets that are fundamentally correlated with shape. \[65\] introduces a structured 3D latent (SLAT) representation that jointly models geometry and appearance, but its reliance on multiview 2D image feature input and pure rendering-based supervision leads to deficiencies in capturing complex structures and materials. In this work, we introduce a new *“field-free”* sparse voxel structure termed *O-Voxel*. O-Voxel is an omni-voxel representation that encodes both geometry and appearance, serving as a nexus between mesh assets and neural networks. The “omnipotence” of this structure not only lies in its integrated approach to modeling geometry and appearance but also in its robust capacity to handle their inherent complexity. For *geometry*, it can handle arbitrary topology including open, non-manifold, and fully-enclosed surfaces, unlike existing field-based methods. By introducing a flexible dual grid structure corresponding to the primal sparse voxels, it can accommodate complex topology without lossy data preprocessing and preserve sharp edge features and normal discontinuities for accurate geometry reproduction. For *appearance*, it can capture arbitrary surface attributes beyond mere texture color. In this work, we implement physically-based rendering (PBR) parameters aligned with surface geometry to enable re-lighting capability. In particular, it incorporates material opacity, allowing it to handle translucent surfaces—a capability not present in previous methods. Another notable advantage of O-Voxel is its instant bidirectional conversions to and from raw 3D assets. The processes are both optimization-free and rendering-free. Transforming a mesh into this structure takes only a few seconds on a single CPU, while reconstructing surfaces and materials from it completes within tens of milliseconds. Given the O-Voxel representation, we design a sparse 3D

variational autoencoder to learn a proper latent space. This leads to a *native* structured latent space compared to that in \[65\] which is built from multiview 2D information. Furthermore, we aim for a *compact* latent space to support efficient and high-resolution 3D generation. Utilizing a residual autoencoding design \[1\] applied to sparse voxel structure, our VAE achieves a *16*× *spatial downsampling*, a high ratio not seen in prior voxel-based methods. Our approach encodes a fully textured asset with *10243resolution into only* ∼*9.6K* *latent tokens* with negligible perceptual degradation upon reconstruction. Experiments show that our reconstruction quality surpasses prior methods by a wide margin, albeit using substantially fewer tokens. In addition to enabling highresolution 3D generation, our compact latent space also facilitates the scaling of the generative model. We train large flow-matching generative models in the learned latent space for image-to-3D generation. The models contain about *4 billion* parameters in total and are trained on diverse public 3D asset datasets. Despite their scale, *in-* *ference remains highly efficient*: it takes only ∼3s for 5123

fully-textured assets generation, ∼17s for the 10243resolution, and ∼60s for the 15363resolution on a NVIDIA H100 GPU, which are significantly faster than existing large 3D generation models. Meanwhile, the geometry and material quality of our generated assets far exceed those of existing models, as demonstrated in our experiments. **All our model,** **code, and dataset will be publicly released to facilitate re-** **production and further research.**

## 2. Related Work

**3D Representations for Generation.** Effectively representing geometry and appearance for neural network processing is a key challenge in 3D generation. Early works adopted implicit fields or their discretized structures to represent shape, such as occupancy fields \[41\] and Signed Distance Functions (SDF) \[48, 14, 22, 79\]. NeRF \[42, 59, 43\] integrates geometry and appearance in a radiance field, yielding realistic rendering but suffering from low geometry quality and heavy sampling costs. Unstructured 3D representations, including meshes \[45, 4\], point clouds \[46, 39, 81\], and Gaussians \[27, 72, 75, 20\], offer explicit 3D representations but lack structural regularity, posing challenges for network processing and latent compression. Recent works have introduced structured representations tailored for 3D generation \[21, 34\]. They combine field-based iso-surface modeling with sparse voxels to achieve highresolution geometry. However, their reliance on field-based primitives limits their capability to represent open or non-manifold surfaces and they do not handle appearance, unlike our approach.

**Latent 3D Representations.** Recent advances in 3D generation have increasingly shifted from using explicit geo-

![Figure 2](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-02.png)

*Figure 2. Overview of our approach. We introduce O-Voxel for shape and material representation (Sec. 3.1), based on which we employ Sparse Compression VAEs for compact latent space learning (Sec. 3.2) and large flow models for 3D generation (Sec. 3.3).*

metric representations to compact latent spaces, analogous to those used in the 2D domain \[52\]. Various latent formulations have been explored, including latent point clouds \[30, 68, 7, 61\], volumetric or hierarchical grids \[47, 66, 51, 40\], and triplane embeddings \[63, 29, 19\]. Among these, two latent paradigms have emerged as the dominant choices for The first is the *un-* recent large 3D generation models. *structured latent*, inspired by the Perceiver-style architectures \[24\], where 3D data are encoded as unordered feature vectors. Representative works include \[74, 78\] and the follow-up methods \[26, 76, 31, 32, 23\]. These methods can achieve strong compression but are typically constrained by reconstruction fidelity. The second category is the *struc-* *tured latent* built upon sparsity priors, exemplified by \[65\] and its extensions \[34, 21\]. Such representations yield high geometric accuracy but require a larger number of latent tokens, which reduces compression efficiency. Some efforts \[64, 5\] attempted to mitigate this issue by optimizing network computation rather than improving latent compactness. In this work, our method learns a compact structured latent space directly from native 3D inputs, achieving higher spatial dowmsampling rate and fewer latent tokens.

**Large 3D Asset Generation Models and Systems.** With the rapid expansion of large-scale 3D asset datasets \[12, 13, 77\], there has been a surge in large models and systems capable of generating 3D assets with high-quality shapes and textures \[76, 65, 7, 23, 69, 32, 33\]. A common paradigm decomposes the generation into two stages: shape generation and multi-view texture synthesis \[76, 23, 69, 32, 32, 33\]. While this pipeline benefits from powerful 2D image diffusion backbones, it typically requires complex multi-view rendering, baking, and texture alignment, which hinder scalability and often introduce appearance inconsistencies. \[65\] tackles 3D generation with material information, yet still relies on multiview baking to merge the generated mesh and 3D Gaussians for asset extraction. In contrast, our approach performs native, end-to-end 3D asset generation, directly producing high-fidelity, fully textured 3D assets without any view-dependent postprocessing.

## 3. Method

Our objective is to generate high-resolution 3D assets with arbitrary shape topology and flexible material attributes. An

![Figure 3](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-03.png)

*Figure 3. Illustration of O-Voxel and the instant bidirectional convertion between 3D asset and O-Voxel.*

overview of our approach is presented in Fig. 2.

### 3.1. O-Voxel: A Native 3D Representation

Given a 3D asset, O-Voxel represents it as a collection of feature tuples associated with *sparse* voxels on a regular 3D grid of resolution N × N × N:

shape mat

![Equation 1](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-01.png)

where fshape encodes local geometric information, fmat eni i codes material properties, and pi ∈{0, 1, . . . , N −1}3denotes the coordinate of the i-th active voxel. Empty voxels that do not intersect with the asset are set inactive.

#### 3.1.1. Flexible Dual Grid for Shape

The O-Voxel can robustly represent surfaces with arbitrary topology, owing to its *Flexible Dual Grid* formulation. In this *dual* grid, one vertex is defined per primal cell and one quadrilateral face per primal edge, connecting dual vertices in adjacent primal cells. By constructing a dual grid corresponding to the primal regular voxel grid, our algorithm flexibly adjusts the positions of dual vertices and the existence of dual grid faces to accurately represent arbitrary input surface data (illustrated in the first row of Fig. 3). This formulation is inspired by Dual Contouring (DC) \[25, 6\], an algorithm to extract surfaces from a signed grid with edges tagged by Hermite data (*i.e*., intersection points and normals). The original DC was designed to process descritized scalar fields such as SDFs. Different from DC, we *do not utilize any field representation*. Our approach is straightforward: we directly use the asset’s mesh

surface to determine edge intersection flags (rather than detecting sign changes as in DC) and to assign Hermite data. Each edge that intersects the mesh activates the corresponding dual face, and the associated Hermite data are then used to adjust the positions of the dual vertices. Given Hermite data {qi, ni}, we compute the dual vertex v in closed form using the following quadratic error function (QEF):

![Equation 2](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-02.png)

bound

voxel

The original QEF in DC only contains the first component, which measures the squared distance from v to the plane determined by {qi, ni}, d2 Π,i= (ni·(v−qi))2. We introduce an additional error term that penalizes the distance between v and any boundary edges of the mesh intersecting the pri- L,j= ∥(v −oj) −((v −oj) · dj)dj∥2, as well mal cell, d2 as a regularization term that encourages v to stay close to the average of the intersecting points, d2 ˆq= ∥v −¯q∥2. The former guides the dual vertex to align with boundary edges, improving the representation of open surfaces, while the latter encourages a smoother vertex distribution and stabilizes the QEF optimization against singularities. Based on the above algorithm description, for each active voxel, our geometric feature fshape comprises: i

- **Dual vertex** vi ∈R3 \[0,1\], a vertex within the grid to represent local surface shape.

- **Edge intersection flags** δi ∈{0, 1}3, which determine the quad connections among neighboring dual vertices. We use the surface-edge intersections on 3 predefined voxel edges along the X, Y , and Z axes, respectively (*e.g*., those that share the minimum-coordinate corner)1.

- **Splitting weights** γi ∈R\>0, controlling how quadrilateral faces are adaptively subdivided into triangles, following the flexible topology rule in \[53\]. The conversion algorithm between O-Voxel and mesh is summarized as follows (see also Fig. 3 for an illustration). **Mesh** →**O-Voxel.** Given a mesh, we first identify all voxel edges intersecting with the mesh surface and mark their neighboring voxels as active. The intersection points and their normals are computed analytically from mesh triangles, yielding Hermite data. The dual vertex for each active voxel is then calculated by solving the QEF in Eq. (2). **O-Voxel** →**Mesh.** From an O-Voxel, we recover mesh surfaces by connecting dual vertices across intersected edges, forming quadrilateral faces among neighboring active voxels. Each quadrilateral can be adaptively subdivided into two triangles guided by the splitting weights, allowing the surface to better conform to local geometric features. The Flexible Dual Grid offers several **key advantages**: 1. *Instant bidirectional conversion* — it enables rapid mapping with meshes and supports high-resolution conversion with minimal computation overhead. The costly

processes in prior works such as SDF evaluation, floodfill procedure, and iterative optimization are not needed. 2. *Arability-topology modeling* — it is free from the watertight and manifold constraints, enabling robust handling of arbitrary geometry including self-intersecting surfaces and fully-enclosed interior structures. 3. *High precision and sharp feature preservation* — the dual vertices are aligned with local geometric features by algorithm design \[25\], allowing for the preservation of sharp features. Additionally, the dual vertex positions and splitting weights can receive learnable adjustments by neural network using other supervisions such as rendering loss (see Section 3.2.2), further enhancing the flexibility and precision of the geometry.

#### 3.1.2. Volumetric Attributes for Material

The O-Voxel can model arbitrary surface attributes aligned with surface geometry, including color and other material attributes. In this work, we implement physicallybased rendering (PBR) parameters to capture the intrinsic light–surface interaction characteristics of the materials. Specifically, our material feature fmat for each active voxel i consists of six channels:

mat

![Equation 3](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-03.png)

where ci ∈R3 \[0,1\]denotes the *base color*, mi ∈R\[0,1\] the *metallic ratio*, ri ∈R\[0,1\] the *roughness*, and αi ∈R\[0,1\] the *opacity*. This parameterization follows the standard PBR convention widely adopted in modern physically-based rendering pipelines. The conversion between O-Voxel data and mesh texture is simple and fast, as illustrated in Fig. 3. **Texture** →**O-Voxel.** For an active voxel, we project its center onto each intersected triangle and sample each material attribute from the texture map using UV coordinates and appropriate mipmap levels. The sampled attributes are weighted-averaged based on the point-to-surface distances to obtain the final value. More details of this process can be found in the *supplementary material*. **O-Voxel** →**Texture.** During reconstruction, for each query point – either a mesh vertex position for vertex coloring or a 3D surface point corresponding to a texture map texel – material attributes are obtained via trilinear interpolation of the neighboring voxel attributes. The reconstructed mesh is then ready for rendering without need for any additional post-processing.

### 3.2. Sparse Compression VAE

We apply a VAE to learn a proper latent space from O-Voxel data. Our goal is to obtain a compact latent space that facilitates efficient, high-resolution 3D generation. We design a Sparse Compression VAE (SC-VAE) to achieve this.

## Sparse Residual

![Figure 4](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-04.png)

## Add

## Add

*Figure 4. The network structure of SC-VAE.*

#### 3.2.1. Network Architecture

The architecture of our SC-VAE is illustrated in Fig. 4. Unlike transformer-based designs in priors work \[65, 21\], our SC-VAE employs a *fully sparse-convolutional network* that is both computationally efficient at high resolutions and generalizes well across scales. Following a U-shaped VAE design \[52\], our encoder hierarchically downsamples sparse voxel features through multiple residual blocks, and the decoder mirrors this process for reconstruction. We meticulously design the residual and (down/up)sampling blocks to enable high-compression encoding and faithful recovery.

**Sparse Residual Autoencoding Layer.** We adapt the Residual Autoencoding principle from DC-AE \[1\] to sparse voxel data by introducing non-parametric residual shortcuts within downsampling and upsampling blocks. These shortcuts mitigate optimization challenges under high spatial compression by rearranging information between space and channel dimensions in the sparse grid. Specifically, for a downsampling factor of 2, we aggregate each voxel’s eight children into its channel dimension. Given input features Ffine ∈RCand target coarse features Fcoarse ∈RC′(typically C′= 2C), we have:

∈R8C, Fraw    coarse= stack Fchild1, . . . , Fchild8

**Early-pruning Upsampler.** To further enhance efficiency, we employ an *early-pruning* mechanism \[51\] for the upsampler. Before each upsampling step, the module pre-dicts a binary mask ˆρ ∈{0, 1}8specifying the active child voxels of each parent node. Inactive nodes are skipped sub-sequently, thus greatly reducing runtime and memory cost.

**Optimized Residual Block.** Sparse convolutions exhibit low effective computation and parameter efficiency for high sparsity data. In light of this, we redesign the residual block by reducing convolutional layers and incorporating pointwise MLPs for richer feature transformation. Specifically, we substitute the standard design of two conv layers with a single conv layer and fewer normalization and activation layers, following the ConvNeXt-style \[37\] simplification. The second conv is replaced by a wide point-wise MLP – analogous to a Transformer FFN – which expands channel dimensions for enhanced nonlinearity and representation. This modification does not affect efficiency but improves reconstruction quality, as demonstrated in our experiments.

#### 3.2.2. VAE Training

SC-VAE is trained in two stages. In the first stage, we use low-resolution data to quickly stabilize learning with direct O-Voxel reconstruction loss and KL loss. For geometry features, Mean-Squared-Error (MSE) and Binary Cross Entropy (BCE) losses are applied on dual vertex positions v and dual face flags δ, respectively. Material attributes fmat

and the pruning mask ρ are supervised by the L1 and BCE loss, receptively:

![Equation 4](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-04.png)

mat matKLKL + λmat|ˆf

In the second stage, we add rendering-based perceptual supervision at high resolution to enhance geometric and material fidelity. We render *mask*, *depth*, and *normal* maps and supervise them with L1 loss, augmented with SSIM and LPIPS terms on normals. The material attributes are rendered and supervised by these perceptual losses as well. The loss can be written as:

![Equation 5](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-05.png)

raw coarse

where the avg groups operation averages grouped channels to produce a coarse residual estimate. Missing voxels contribute zero vectors due to sparsity. During upsampling, a symmetric channel-to-space shortcut distributes each coarse feature back to its neighborhood:

![Equation 6](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-06.png)

Fraw fine coarse

![Equation 7](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-07.png)

raw

where dup groups copies channels within each group to match the target dimension.

Ls2 = Ls1 + Lrender.

We randomly place cameras around with a shallow near plane to *slice through the surface*, encouraging the model to capture both external and internal structures. More details of the losses are provided in the *supplementary material.* To facilitate a sequential generation scheme for shape and material (in particular, to enable the application of material generation for given shapes), we learn decoupled latent spaces with two SC-VAEs: one models shape, while the other models material conditioned on the shape VAE’s subdivision structures during upsampling.

### 3.3. Generative Modeling

Built upon the learned latent space, we construct a scalable generative framework following the overall design of \[65\]. We adopt full DiT-based architectures \[49\] trained with the flow matching paradigm \[35\] and extend the pipeline of \[65\] to fully leverage the power of our new latents.

**Model and Generation Pipeline.** The complete generation process unfolds in three stages with three models: 1) *sparse structure generation*, which predicts the occupancy layout of the sparse voxel grid; 2) *geometry gener-* *ation*, which produces geometry latents within active voxels; and 3) *material generation*, which synthesizes material latents aligned to the geometry structure. The first two stages largely follow the strategy of \[65\], forming the geometric backbone of the asset. The novel *material genera-* *tion* stage models PBR materials directly in the native 3D space. A sparse DiT predicts material latents conditioned jointly on the input image and the generated geometry latents. This design unifies geometric and material generation in the same native 3D latent domain and ensures their spatially alignment under arbitrary topology.

**Architectural and Training Details.** All our DiT modules employ the AdaLN-single modulation \[2\] and Rotary Position Embedding (RoPE) \[57\] for better scalability and cross-resolution generalization. Image conditioning features are extracted from DINOv3-L \[54\]. Benefiting from the high spatial compression achieved by SC-VAE, our sparse DiTs discard the convolutional packing and skip connection designs in \[65\], resulting in a vanilla-style DiT which reduces complexity and improves efficiency. We first train the sparse structure generation with 512 × 512 conditioning images to learn coarse occupancy priors and establish the global sparse layout. In the subsequent stages, training proceeds in a progressive manner, gradually increasing both the spatial and visual resolution. The geometry and material generators are scaled from 5123outputs (323latent resolution) to 10243outputs (643latent resolution), with the conditioning image resolution correspondingly increased to 1024. This progressive strategy allows the learned priors to transfer smoothly across resolutions, enabling efficient training of large-scale sparse DiTs while maintaining fidelity in both geometry and material.

## 4. Experiments

**Implementation details.** Our SC-VAE is trained using the Trellis-500K setup \[65\] after filtering out assets without PBR materials, resulting in a curated collection from Objaverse-XL \[13\], ABO \[9\], and HSSD \[28\]. We use an optimized Triton \[60\] implementation for Submanifold convolution \[18\] to further improve training speed. SC-VAEs are trained on 16 H100 GPUs with a batch size of 128.

The generative model is trained on an extended collection of about 800K assets, augmented with TexVerse \[77\] to enrich PBR diversity and realism. For image prompts, we render 16 views per asset in Blender \[10\] with randomized FoVs and lighting. All models are trained using AdamW \[38\] (learning rate 1 × 10−4, weight decay 0.01) with classifier-free guidance (drop rate 0.1). Each DiT in our framework contains approximately 1.3B parameters (width: 1536, blocks: 30, heads: 12, MLP width: 8192), trained on 32 H100 GPUs with a batch size of 256. For reconstruction evaluation, we use the Toys4K benchmark \[56\] together with a curated test set containing 90 assets featuring complex PBR materials and detailed shapes from recent Sketchfab assets \[55\] released within the past two years. Both test sets are unseen during training. For generation quality comparison and user studies, 100 AIgenerated image prompts \[16\] are used to ensure training–testing disjointness. Split-sum renderer from nvdiffrec \[44\] is used for PBR asset rendering. All runtime statistics are reported on an NVIDIA A100 GPU. Additional details are provided in the *supplementary material*.

**4.1. 3D Asset Reconstruction**

**Shape Reconstruction.** We compare with four representative baselines: Dora \[3\] based on Shape2Vecset; TREL- LIS \[65\], Direct3D-s2 \[64\], and SparseFlex \[21\] based on sparse voxel structure. For evaluation, we employ multi-ple metrics: (i) Mesh Distance (MD) calculated as Bidirectional Point-to-Mesh Distance with F1-score to measure reconstruction fidelity of meshes including internal structures; (ii) Chamfer Distance with F1-score computed on point clouds sampled from visible surfaces, focusing only on external shapes; and (iii) surface quality metrics using PSNR and LPIPS of rendered normal maps. As shown in Table 1, our method consistently outperforms all baselines by a substantial margin across every metric, despite using only a modest number of tokens and requiring significantly less runtime. This demonstrates not only its superior geometric fidelity, finer detail preservation, and more accurate modeling of internal structures, but also the high efficiency of our approach.

**Material Reconstruction.** As no suitable baseline exists for encoding only material properties given shapes, we report metrics solely for our method. We assess the fidelity of directly rendered PBR attribute maps and shaded images using PSNR and LPIPS. Our method achieves 38.89 dB / 0.033 on PBR attributes and 38.69 dB / 0.026 on shaded images, demonstrating faithful material reproduction and consistent geometry–appearance alignment.

### 4.2. Image to 3D Generation

We next evaluate the generative capabilities of our framework by producing 3D assets conditioned on input images.

*Figure 5. High-quality 3D assets generated by our method, featuring intricate geometric details and physically accurate materials with high visual fidelity, including thin structures, open surfaces, and translucent regions that highlight the model’s expressive capability.*

![Figure 6](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-05.png)

*Figure 6. Visual comparison showing the normal (main image) and the final render, base color, metallic, and roughness (small images).*

Fig. 5 presents representative results, illustrating both geometric fidelity and material realism. Leveraging the compact latent space compressing O- Voxels, our method generates assets that faithfully preserve fine-scale structures, sharp surface features, and internally complex or non-manifold shapes—ranging from detailed gears, enclosed cockpit and open leaves and flowers. It also reproduces vivid, realistic PBR textures with physically consistent shading under novel lighting, including challenging translucent or reflective materials such as glass and metal. Together, These results demonstrate that our native 3D latent space enables the generation of tightly aligned, high-fidelity geometry and photorealistic appearance, even for topologically complex assets.

**Qualitative comparison.** We compare our approach against state-of-the-art 3D generation systems, including TRELLIS \[65\], Hi3DGen \[70\], Direct3D-s2 \[64\], Step1X- 3D \[32\], and Hunyuan3D 2.1 \[23\]. Samples from Fig. 6 demonstrate that our method achieves superior generation quality—delivering accurate and detailed geometry, physically plausible materials, and faithful prompt alignment.

**Quantitative comparison.** We conduct quantitative evaluation using AI-generated images. Visual alignment is measured with the CLIP score \[50\], while multimodal models ULIP-2 \[67\] and Uni3D \[80\] are employed to assess the geometric similarity. Table 2 shows that our method achieves

the highest alignment score across all metrics, demonstrating clear superiority in visual and geometric consistency. We also conduct a user study with about 40 participants to evaluate perceptual quality. Using 100 AI-generated image prompts, we generate assets with each method under identical conditions without curation and collect preference votes. Table 2 shows our method is favored by participants, highlighting its clear superiority in visual realism, richness of geometric detail, and alignment with input prompts.

### 4.3. Shape-Conditioned Texture Generation

The third stage of our generation pipeline can be independently used as a 3D PBR texture synthesis model given 3D mesh and reference image. To evaluate its performance, we compare against representative baselines: multi-view PBR generation and fusion methods Hunyuan3D-Paint \[23\], and UV-based TEXGen \[71\]. As shown in Fig. 7, multi-view approaches often suffer from inconsistencies both between the shape and synthesized images, as well as across different views, resulting in ghosting or blurred textures. UV-based methods suffer from ambiguous UV charts and seam artifacts, resulting in degraded visual quality. In contrast, our framework performs appearance reasoning **natively in 3D**. This enables sharper textures, consistent shape–material alignment, and synthesis of textures for internal surfaces, crucial for complex as-

![Table 3](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/table-02.png)

![Table 2](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/table-01.png)

*Table 2. Comparison of image-to-3D generation results. -N: measured with normal map.*

## Alignment Quality (User Study)

## Method

**CLIP**↑**CLIP-N**↑**ULIP-2**↑**Uni3D**↑**Pref%**↑**Pref-N**%↑

TRELLIS 0.876 0.748 0.470 0.414 6.40% 2.82% Hi3DGen – 0.753 0.395 0.373 – 6.57% Direct3D-S2 – 0.746 0.420 0.392 – 12.2% Step1X-3D 0.875 0.738 0.464 0.411 11.8% 0.469% Hunyuan3D 2.1 0.869 0.753 0.474 0.427 13.3% 7.51% *Ours* **0.894** **0.758** **0.477** **0.436** **66.5%** **69.0%**

![Figure 7](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-06.png)

*Figure 7. Visual comparison of PBR texture generation.*

sets with occluded or non-manifold geometry.

### 4.4. Ablation and Design Analysis

We conduct ablation study to analyze the architecture design of SC-VAE. All ablations are conducted on the curated sketchfab assets at a resolution of 2563.

**Sparse residual autoencoding.** To evaluate the effect of the sparse residual autoencoding layer, we compare SC- VAE with a baseline using average pooling and nearestneighbor upsampling. As shown in Table 3, the baseline exhibits severe quality degradation: MD increases by 69%

*Table 3. Ablation study of SC-VAE architecture designs.*

![Figure 8](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-07.png)

*Figure 8. Scaling up resolution for finer detail and compute for higher quality during test time. **(Best viewed with zoom)***

and PSNR decreases 0.5dB at 16× compression, worsening to 526% and 1.6dB at 32×. In contrast, the sparse residual design maintains high fidelity across compression ratios, confirming its robustness under strong spatial bottlenecks.

**Optimized residual block.** To assess the effect of the optimized residual block, we compare SC-VAE with a baseline using standard residual blocks. Table 3 shows that this leads to a clear drop in reconstruction quality, MD increases by 16% and PSNR decreases by 0.6dB, while runtime remains unchanged. This confirms that the hybrid sparse convolution and point-wise MLP design better preserves fine-scale details without sacrificing efficiency.

### 4.5. Test-time Compute and Resolution Scaling

Our framework enables flexible test-time scaling of both compute and resolution, facilitated by the efficiency of our compact latent space. Notably, our generation process requires significantly fewer tokens than prior approaches, thanks to SC-VAE’s 16× spatial compression. This efficiency permits a cascaded application of the second-stage generator, allowing for the synthesis of shapes at resolutions exceeding the training scale efficiently. Specifically, after predicting the O-Voxel structure from the gemetry latent, we can downsample it into a higher-res sparse structure layout (*e.g*., max-pooling a generated 10243O-Voxel to a 963sparse structure resolution). Subsequently, we re-apply

the geometry generation stage to obtain a higher-res shape (a 963sparse structure to a 15363O-Voxel). See Fig. 8 (left) for an exmaple. Similar stratgies can be applied when operating within the trained resolution to improve generation quality. Rather than directly using the sparse structure generated by the first stage, one can obtain an alternative by downsampling a generated O-Voxel (*e.g*., downsampling a 5123O-Voxel to a 643sparse structure). This can correct local errors and yield cleaner layouts for the subsequent high-resolution generation (*e.g*., a 10243O-Voxel). Such a cascaded inference mechanism offers a controllable trade-off between computational efficiency and generation quality. As demonstrated in Fig. 8 (right), cascaded inference yielded finer details and enhanced structural stability.

## 5. Conclusion

We present an approach for learning a comprehensive yet compact structured 3D latent representation for 3D generation. A key innovation is O-Voxel, an omni-voxel representation that is capable of encoding complex geometry and materials. We also introduce a Sparse Compression VAE that achieves a high spatial compression rate on O-Voxel to construct the latent space. Our large flow-matching models deliver substantially superior generation quality compared to existing methods while maintaining high efficiency. We believe our approach offers a significant advancement in 3D generative modeling, enhancing both the efficiency and realism of 3D content creation and opening avenues for broader applications across various domains.

## References

\[1\] Junyu Chen, Han Cai, Junsong Chen, Enze Xie, Shang Yang, Haotian Tang, Muyang Li, Yao Lu, and Song Han. Deep compression autoencoder for efficient high-resolution diffusion models. *arXiv preprint arXiv:2410.10733*, 2024. 2, 5,

\[2\] Junsong Chen, YU Jincheng, GE Chongjian, Lewei Yao, Enze Xie, Zhongdao Wang, James Kwok, Ping Luo, Huchuan Lu, and Zhenguo Li. Pixart-α: Fast training of diffusion transformer for photorealistic text-to-image synthesis. In *ICLR*, 2024. 6, 1

\[3\] Rui Chen, Jianfeng Zhang, Yixun Liang, Guan Luo, Weiyu Li, Jiarui Liu, Xiu Li, Xiaoxiao Long, Jiashi Feng, and Ping Tan. Dora: Sampling and benchmarking for 3d shape variational auto-encoders. In *Proceedings of the Computer Vision* *and Pattern Recognition Conference*, pages 16251–16261, 2025. 2, 6

\[4\] Yiwen Chen, Tong He, Di Huang, Weicai Ye, Sijin Chen, Jiaxiang Tang, Xin Chen, Zhongang Cai, Lei Yang, Gang Yu, et al. Meshanything: Artist-created mesh generation with autoregressive transformers. *arXiv preprint arXiv:2406.10163*, 2024. 2

\[5\] Yiwen Chen, Zhihao Li, Yikai Wang, Hu Zhang, Qin Li, Chi Zhang, and Guosheng Lin. Ultra3d: Efficient and high*arXiv preprint* fidelity 3d generation with part attention. *arXiv:2507.17745*, 2025. 3 \[6\] Zhiqin Chen, Andrea Tagliasacchi, Thomas Funkhouser, and Hao Zhang. Neural dual contouring. *ACM Transactions on* *Graphics (TOG)*, 41(4):1–13, 2022. 3 \[7\] Zhaoxi Chen, Jiaxiang Tang, Yuhao Dong, Ziang Cao, Fangzhou Hong, Yushi Lan, Tengfei Wang, Haozhe Xie, Tong Wu, Shunsuke Saito, et al. 3dtopia-xl: Scaling high*arXiv* quality 3d asset generation via primitive diffusion. *preprint arXiv:2409.12957*, 2024. 2, 3 \[8\] Chris Choy and NVIDIA Research. Warpconvnet: Highperformance 3d deep learning library. `https://github.` `com/NVlabs/warpconvnet`, 2025. 4 \[9\] Jasmine Collins, Shubham Goel, Kenan Deng, Achleshwar Luthra, Leon Xu, Erhan Gundogdu, Xi Zhang, Tomas F Yago Vicente, Thomas Dideriksen, Himanshu Arora, et al. Abo: Dataset and benchmarks for real-world 3d object un- In *Proceedings of the IEEE/CVF conference* derstanding. *on computer vision and pattern recognition*, pages 21126– 21136, 2022. 6, 4

\[10\] Blender Online Community. *Blender — a 3D modelling and* *rendering package*. Blender Foundation, Stichting Blender Foundation, Amsterdam, 2018. 6, 4

\[11\] Spconv Contributors. Spconv: Spatially sparse convolution library. `https://github.com/traveller59/` spconv, 2022. 3, 4

\[12\] Matt Deitke, Dustin Schwenk, Jordi Salvador, Luca Weihs, Oscar Michel, Eli VanderBilt, Ludwig Schmidt, Kiana Ehsani, Aniruddha Kembhavi, and Ali Farhadi. Objaverse: In *Proceedings of* A universe of annotated 3d objects. *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 13142–13153, 2023. 3

\[13\] Matt Deitke, Ruoshi Liu, Matthew Wallingford, Huong Ngo, Oscar Michel, Aditya Kusupati, Alan Fan, Christian Laforte, Vikram Voleti, Samir Yitzhak Gadre, et al. Objaverse-xl: A

universe of 10m+ 3d objects. *Advances in Neural Informa-* *tion Processing Systems*, 36, 2024. 3, 6, 4

\[14\] Yu Deng, Jiaolong Yang, and Xin Tong. Deformed implicit field: Modeling 3d shapes with learned dense correspondence. In *Proceedings of the IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition*, pages 10286–10296, 2021. 2

\[15\] Patrick Esser, Sumith Kulal, Andreas Blattmann, Rahim Entezari, Jonas M ̈uller, Harry Saini, Yam Levi, Dominik Lorenz, Axel Sauer, Frederic Boesel, et al. Scaling rectified flow transformers for high-resolution image synthesis. In *ICML*, 2024. 2

\[16\] Alisa Fortin, Guillaume Vernade, Kat Kampf, and Ammaar Reshi. Introducing gemini 2.5 flash image: Our state-of-the-art image model. `https://developers.` `googleblog.com/en/introducing-gemini-2-` 5-flash-image/, 2025. Google Developer Blog. 6

\[17\] Huan Fu, Rongfei Jia, Lin Gao, Mingming Gong, Binqiang Zhao, Steve Maybank, and Dacheng Tao. 3d-future: 3d furniture shape with texture. *International Journal of Computer* *Vision*, pages 1–25, 2021. 4

\[18\] Benjamin Graham and Laurens Van der Maaten. Sub-*arXiv preprint* manifold sparse convolutional networks. *arXiv:1706.01307*, 2017. 6

\[19\] Anchit Gupta, Wenhan Xiong, Yixin Nie, Ian Jones, and Barlas O ̆guz. 3dgen: Triplane latent diffusion for textured mesh generation. *arXiv preprint arXiv:2303.05371*, 2023. 3

\[20\] Xianglong He, Junyi Chen, Sida Peng, Di Huang, Yangguang Li, Xiaoshui Huang, Chun Yuan, Wanli Ouyang, and Tong He. Gvgen: Text-to-3d generation with volumetric representation. In *ECCV*, 2024. 2

\[21\] Xianglong He, Zi-Xin Zou, Chia-Hao Chen, Yuan-Chen Guo, Ding Liang, Chun Yuan, Wanli Ouyang, Yan-Pei Cao, and Yangguang Li. Sparseflex: High-resolution and arbitrary-topology 3d shape modeling. *arXiv preprint* *arXiv:2503.21732*, 2025. 2, 3, 5, 6

\[22\] Ka-Hei Hui, Ruihui Li, Jingyu Hu, and Chi-Wing Fu. Neural wavelet-domain diffusion for 3d shape generation. In *SIG-* *GRAPH Asia 2022 Conference Papers*, pages 1–9, 2022. 2

\[23\] Team Hunyuan3D, Shuhui Yang, Mingxin Yang, Yifei Feng, Xin Huang, Sheng Zhang, Zebin He, Di Luo, Haolin Liu, Yunfei Zhao, et al. Hunyuan3d 2.1: From images to highfidelity 3d assets with production-ready pbr material. *arXiv* *preprint arXiv:2506.15442*, 2025. 3, 7

\[24\] Andrew Jaegle, Sebastian Borgeaud, Jean-Baptiste Alayrac, Carl Doersch, Catalin Ionescu, David Ding, Skanda Koppula, Daniel Zoran, Andrew Brock, Evan Shelhamer, et al. Perceiver io: A general architecture for structured inputs & outputs. *arXiv preprint arXiv:2107.14795*, 2021. 3

\[25\] Tao Ju, Frank Losasso, Scott Schaefer, and Joe Warren. Dual contouring of hermite data. In *Proceedings of the 29th an-* *nual conference on Computer graphics and interactive tech-* *niques*, pages 339–346, 2002. 3, 4

\[26\] Heewoo Jun and Alex Nichol. Shap-e: Generat*arXiv preprint* ing conditional 3d implicit functions. *arXiv:2305.02463*, 2023. 3

\[27\] Bernhard Kerbl, Georgios Kopanas, Thomas Leimk ̈uhler,

and George Drettakis. 3d gaussian splatting for real-time radiance field rendering. *ACM Trans. Graph.*, 42(4):139–1, 2023. 2

\[28\] Mukul Khanna\*, Yongsen Mao\*, Hanxiao Jiang, Sanjay Haresh, Brennan Shacklett, Dhruv Batra, Alexander Clegg, Eric Undersander, Angel X. Chang, and Manolis Savva. Habitat Synthetic Scenes Dataset (HSSD-200): An Analysis of 3D Scene Scale and Realism Tradeoffs for ObjectGoal Navigation. *arXiv preprint*, 2023. 6, 4

\[29\] Yushi Lan, Fangzhou Hong, Shuai Yang, Shangchen Zhou, Xuyi Meng, Bo Dai, Xingang Pan, and Chen Change Loy. Ln3diff: Scalable latent neural fields diffusion for speedy 3d generation. In *ECCV*, 2024. 3

\[30\] Yushi Lan, Shangchen Zhou, Zhaoyang Lyu, Fangzhou Hong, Shuai Yang, Bo Dai, Xingang Pan, and Chen Change Loy. Gaussiananything: Interactive point cloud latent diffusion for 3d generation. In *ICLR*, 2025. 3

\[31\] Weiyu Li, Jiarui Liu, Rui Chen, Yixun Liang, Xuelin Chen, Ping Tan, and Xiaoxiao Long. Craftsman: High-fidelity mesh generation with 3d native generation and interactive geometry refiner. *arXiv preprint arXiv:2405.14979*, 2024. 3

\[32\] Weiyu Li, Xuanyang Zhang, Zheng Sun, Di Qi, Hao Li, Wei Cheng, Weiwei Cai, Shihao Wu, Jiarui Liu, Zihao Wang, et al. Step1x-3d: Towards high-fidelity and con*arXiv preprint* trollable generation of textured 3d assets. *arXiv:2505.07747*, 2025. 3, 7

\[33\] Yangguang Li, Zi-Xin Zou, Zexiang Liu, Dehu Wang, Yuan Liang, Zhipeng Yu, Xingchao Liu, Yuan-Chen Guo, Ding Liang, Wanli Ouyang, et al. Triposg: High-fidelity 3d shape *arXiv* synthesis using large-scale rectified flow models. *preprint arXiv:2502.06608*, 2025. 3

\[34\] Zhihao Li, Yufei Wang, Heliang Zheng, Yihao Luo, and Bihan Wen. Sparc3d: Sparse representation and construction for high-resolution 3d shapes modeling. *arXiv preprint* *arXiv:2505.14521*, 2025. 2, 3

\[35\] Yaron Lipman, Ricky TQ Chen, Heli Ben-Hamu, Maximilian Nickel, and Matthew Le. Flow matching for generative modeling. In *ICLR*, 2023. 6, 3

\[36\] Xingchao Liu, Chengyue Gong, and Qiang Liu. Flow straight and fast: Learning to generate and transfer data with rectified flow. In *ICLR*, 2023. 3

\[37\] Zhuang Liu, Hanzi Mao, Chao-Yuan Wu, Christoph Feichtenhofer, Trevor Darrell, and Saining Xie. A convnet for the 2020s. In *Proceedings of the IEEE/CVF conference on com-* *puter vision and pattern recognition*, pages 11976–11986, 2022. 5, 1

\[38\] I Loshchilov. Decoupled weight decay regularization. *arXiv* *preprint arXiv:1711.05101*, 2017. 6

\[39\] Shitong Luo and Wei Hu. Diffusion probabilistic models for 3d point cloud generation. In *Proceedings of the IEEE/CVF* *conference on computer vision and pattern recognition*, pages 2837–2845, 2021. 2

\[40\] Quan Meng, Lei Li, Matthias Nießner, and Angela Dai. Lt3sd: Latent trees for 3d scene diffusion. In *Proceedings* *of the Computer Vision and Pattern Recognition Conference*, pages 650–660, 2025. 3

\[41\] Lars Mescheder, Michael Oechsle, Michael Niemeyer, Se-

bastian Nowozin, and Andreas Geiger. Occupancy networks: Learning 3d reconstruction in function space. In *Proceedings* *of the IEEE/CVF conference on computer vision and pattern* *recognition*, pages 4460–4470, 2019. 2

\[42\] Ben Mildenhall, Pratul P Srinivasan, Matthew Tancik, Jonathan T Barron, Ravi Ramamoorthi, and Ren Ng. Nerf: Representing scenes as neural radiance fields for view synthesis. *Communications of the ACM*, 65(1):99–106, 2021. M ̈uller,

\[43\] Norman Yawar Siddiqui, Lorenzo Porzi, Samuel Rota Bulo, Peter Kontschieder, and Matthias Nießner. Diffrf: Rendering-guided 3d radiance field In *Proceedings of the IEEE/CVF Conference* diffusion. *on Computer Vision and Pattern Recognition*, pages 4328–4338, 2023. 2

\[44\] Jacob Munkberg, Jon Hasselgren, Tianchang Shen, Jun Gao, Wenzheng Chen, Alex Evans, Thomas M ̈uller, and Sanja Fidler. Extracting triangular 3d models, materials, and lighting from images. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition*, pages 8280– 8290, 2022. 6

\[45\] Charlie Nash, Yaroslav Ganin, SM Ali Eslami, and Peter Battaglia. Polygen: An autoregressive generative model of 3d meshes. In *International conference on machine learning*, pages 7220–7229. PMLR, 2020. 2

\[46\] Alex Nichol, Heewoo Jun, Prafulla Dhariwal, Pamela Mishkin, and Mark Chen. Point-e: A system for generating 3d point clouds from complex prompts. *arXiv preprint* *arXiv:2212.08751*, 2022. 2

\[47\] Evangelos Ntavelis, Aliaksandr Siarohin, Kyle Olszewski, Chaoyang Wang, Luc V Gool, and Sergey Tulyakov. Autodecoding latent 3d diffusion models. *Advances in Neural* *Information Processing Systems*, 36:67021–67047, 2023. 3

\[48\] Jeong Joon Park, Peter Florence, Julian Straub, Richard Newcombe, and Steven Lovegrove. Deepsdf: Learning continuous signed distance functions for shape representation. In *Proceedings of the IEEE/CVF conference on computer vi-* *sion and pattern recognition*, pages 165–174, 2019. 2

\[49\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *Proceedings of the IEEE/CVF Inter-* *national Conference on Computer Vision*, pages 4195–4205, 2023. 6

\[50\] Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, et al. Learning transferable visual models from natural language supervision. In *International conference on machine learning*, pages 8748–8763. PMLR, 2021. 7, 6

\[51\] Xuanchi Ren, Jiahui Huang, Xiaohui Zeng, Ken Museth, Sanja Fidler, and Francis Williams. Xcube: Large-scale 3d generative modeling using sparse voxel hierarchies. In *Pro-* *ceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition*, pages 4209–4219, 2024. 3, 5

\[52\] Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Bj ̈orn Ommer. High-resolution image In *Proceedings of* synthesis with latent diffusion models. *the IEEE/CVF conference on computer vision and pattern* *recognition*, pages 10684–10695, 2022. 3, 5

\[53\] Tianchang Shen, Jacob Munkberg, Jon Hasselgren, Kangxue Yin, Zian Wang, Wenzheng Chen, Zan Gojcic, Sanja Fidler, Nicholas Sharp, and Jun Gao. Flexible isosurface extraction for gradient-based mesh optimization. *ACM Trans. Graph.*, 42(4), 2023. 2, 4

\[54\] Oriane Sim ́eoni, Huy V Vo, Maximilian Seitzer, Federico Baldassarre, Maxime Oquab, Cijo Jose, Vasil Khalidov, Marc Szafraniec, Seungeun Yi, Micha ̈el Ramamonjisoa, et al. Dinov3. *arXiv preprint arXiv:2508.10104*, 2025. 6

\[55\] Sketchfab. Sketchfab - the best 3d viewer on the web. `https://sketchfab.com/`, 2025. 6, 4

\[56\] Stefan Stojanov, Anh Thai, and James M Rehg. Using shape to categorize: Low-shot learning with an explicit shape bias. In *Proceedings of the IEEE/CVF conference on computer vi-* *sion and pattern recognition*, pages 1798–1808, 2021. 6, 4

\[57\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. Roformer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024. 6, 2

\[58\] Haotian Tang, Shang Yang, Zhijian Liu, Ke Hong, Zhongming Yu, Xiuyu Li, Guohao Dai, Yu Wang, and Song Han.

Torchsparse++: Efficient training and inference framework for sparse convolution on gpus. In *IEEE/ACM International* *Symposium on Microarchitecture (MICRO)*, 2023. 4

\[59\] Zhicong Tang, Shuyang Gu, Chunyu Wang, Ting Zhang, Jianmin Bao, Dong Chen, and Baining Guo. Volumediffusion: Flexible text-to-3d generation with efficient volumetric encoder. *arXiv preprint arXiv:2312.11459*, 2023. 2

\[60\] Philippe Tillet, Hsiang-Tsung Kung, and David Cox. Triton: an intermediate language and compiler for tiled neural network computations. In *Proceedings of the 3rd ACM* *SIGPLAN International Workshop on Machine Learning and* *Programming Languages*, pages 10–19, 2019. 6, 3

\[61\] Arash Vahdat, Francis Williams, Zan Gojcic, Or Litany, Sanja Fidler, Karsten Kreis, et al. Lion: Latent point diffusion models for 3d shape generation. *Advances in Neural* *Information Processing Systems*, 35:10021–10039, 2022. 3

\[62\] Francis Williams, Jiahui Huang, Jonathan Swartz, Gergely Klar, Vijay Thakkar, Matthew Cong, Xuanchi Ren, Ruilong Li, Clement Fuji-Tsang, Sanja Fidler, et al. fvdb: A deeplearning framework for sparse, large scale, and high performance spatial intelligence. *ACM Transactions on Graphics* *(TOG)*, 43(4):1–15, 2024. 4

\[63\] Shuang Wu, Youtian Lin, Feihu Zhang, Yifei Zeng, Jingxi Xu, Philip Torr, Xun Cao, and Yao Yao. Direct3d: Scalable image-to-3d generation via 3d latent diffusion transformer. *arXiv preprint arXiv:2405.14832*, 2024. 3

\[64\] Shuang Wu, Youtian Lin, Feihu Zhang, Yifei Zeng, Yikang Yang, Yajie Bao, Jiachen Qian, Siyu Zhu, Xun Cao, Philip Torr, et al. Direct3d-s2: Gigascale 3d generation *arXiv preprint* made easy with spatial sparse attention. *arXiv:2505.17412*, 2025. 2, 3, 6, 7

\[65\] Jianfeng Xiang, Zelong Lv, Sicheng Xu, Yu Deng, Ruicheng Wang, Bowen Zhang, Dong Chen, Xin Tong, and Jiaolong Yang. Structured 3d latents for scalable and versatile 3d generation. In *Proceedings of the Computer Vision and Pattern* *Recognition Conference*, pages 21469–21480, 2025. 2, 3, 5,

6, 7, 4

\[66\] Bojun Xiong, Si-Tong Wei, Xin-Yang Zheng, Yan-Pei Cao, Zhouhui Lian, and Peng-Shuai Wang. Octfusion: Octreebased diffusion models for 3d shape generation. In *Computer* *Graphics Forum*, page e70198. Wiley Online Library, 2025.

\[67\] Le Xue, Ning Yu, Shu Zhang, Artemis Panagopoulou, Junnan Li, Roberto Mart ́ın-Mart ́ın, Jiajun Wu, Caiming Xiong, Ran Xu, Juan Carlos Niebles, et al. Ulip-2: Towards scalable multimodal pre-training for 3d understanding. In *Proceed-* *ings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, pages 27091–27101, 2024. 7, 6

\[68\] Haitao Yang, Yuan Dong, Hanwen Jiang, Dejia Xu, Georgios Pavlakos, and Qixing Huang. Atlas gaussians diffusion for 3d generation with infinite number of points. *arXiv preprint* *arXiv:2408.13055*, 2024. 3

\[69\] Jiayu Yang, Taizhang Shang, Weixuan Sun, Xibin Song, Ziang Cheng, Senbo Wang, Shenzhou Chen, Weizhe Liu, Hongdong Li, and Pan Ji. Pandora3d: A comprehensive framework for high-quality 3d shape and texture generation. *arXiv preprint arXiv:2502.14247*, 2025. 3

\[70\] Chongjie Ye, Yushuang Wu, Ziteng Lu, Jiahao Chang, Xiaoyang Guo, Jiaqing Zhou, Hao Zhao, and Xiaoguang Han. Hi3dgen: High-fidelity 3d geometry generation from images via normal bridging. *arXiv preprint arXiv:2503.22236*, 3:2, 2025. 7

\[71\] Xin Yu, Ze Yuan, Yuan-Chen Guo, Ying-Tian Liu, Jianhui Liu, Yangguang Li, Yan-Pei Cao, Ding Liang, and Xiaojuan Qi. Texgen: a generative diffusion model for mesh textures. *ACM Transactions on Graphics (TOG)*, 43(6):1–14, 2024. 7

\[72\] Zehao Yu, Anpei Chen, Binbin Huang, Torsten Sattler, and Andreas Geiger. Mip-splatting: Alias-free 3d gaussian splatting. In *Proceedings of the IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition*, pages 19447–19456, 2024. 2

\[73\] Biao Zhang and Rico Sennrich. Root mean square layer normalization. *Advances in Neural Information Processing Sys-* *tems*, 32, 2019. 2

\[74\] Biao Zhang, Jiapeng Tang, Matthias Niessner, and Peter Wonka. 3dshape2vecset: A 3d shape representation for neural fields and generative diffusion models. *ACM Transactions* *on Graphics (TOG)*, 42(4):1–16, 2023. 3

\[75\] Bowen Zhang, Yiji Cheng, Jiaolong Yang, Chunyu Wang, Feng Zhao, Yansong Tang, Dong Chen, and Baining Guo. Gaussiancube: Structuring gaussian splatting using opti*arXiv preprint* mal transport for 3d generative modeling. *arXiv:2403.19655*, 2024. 2

\[76\] Longwen Zhang, Ziyu Wang, Qixuan Zhang, Qiwei Qiu, Anqi Pang, Haoran Jiang, Wei Yang, Lan Xu, and Jingyi Yu. Clay: A controllable large-scale generative model for creating high-quality 3d assets. *ACM Transactions on Graphics* *(TOG)*, 43(4):1–20, 2024. 2, 3

\[77\] Yibo Zhang, Li Zhang, Rui Ma, and Nan Cao. Texverse: A universe of 3d objects with high-resolution textures. *arXiv* *preprint arXiv:2508.10868*, 2025. 3, 6, 4

\[78\] Zibo Zhao, Wen Liu, Xin Chen, Xianfang Zeng, Rui Wang, Pei Cheng, Bin Fu, Tao Chen, Gang Yu, and Shenghua Gao.

Michelangelo: Conditional 3d shape generation based on shape-image-text aligned latent representation. *Advances in* *Neural Information Processing Systems*, 36, 2024. 3

\[79\] Xin-Yang Zheng, Hao Pan, Peng-Shuai Wang, Xin Tong, Yang Liu, and Heung-Yeung Shum. Locally attentional sdf diffusion for controllable 3d shape generation. *ACM Trans-* *actions on Graphics (SIGGRAPH)*, 42(4), 2023. 2

\[80\] Junsheng Zhou, Jinsheng Wang, Baorui Ma, Yu-Shen Liu, Tiejun Huang, and Xinlong Wang. Uni3d: Exploring unified 3d representation at scale. *arXiv preprint arXiv:2310.06773*, 2023. 7, 6

\[81\] Linqi Zhou, Yilun Du, and Jiajun Wu. 3d shape generation and completion through point-voxel diffusion. In *Proceed-* *ings of the IEEE/CVF international conference on computer* *vision*, pages 5826–5835, 2021. 2

## A. More Implementation Details

**A.1. O-Voxel Conversion Algorithms**

This section provides a detailed breakdown of the bidirec-

tional conversion algorithms between standard 3D assets

(meshes and PBR textures) and our O-Voxel representation.

We present the process in four parts: converting a mesh

to the O-Voxel shape representation, reconstructing a mesh

from it, converting PBR textures to the O-Voxel material

representation, and reconstructing textures from it.

**A.1.1. Shape Conversion**

The geometric component of O-Voxel is based on our *Flex-*

*ible Dual Grid* formulation. Algo. 1 and 2 detail its conver-

sion to and from a triangle mesh.

**A.1.2. Material Conversion**

The material component of O-Voxel stores PBR attributes

in active voxels. The conversion to and from standard

mesh textures is a direct sampling and interpolation process

(Algo. 3 and 4).

**A.2. Network Architectures**

## Sparse Compression VAE

The Sparse Compression

VAE (SC-VAE) is a *fully sparse-convolutional network* de-

signed to compress the O-Voxel representation into a com-

pact latent space with a 16× spatial downsampling ratio.

We employ a conventional U-Shaped VAE architecture,

optimized with ConvNeXt-style \[37\] residual blocks and

Residual AutoEncoding layers \[1\] for (down/up)sampling.

The detailed architecture for the SC-VAE encoder is pre-

sented in Table4. The decoder is constructed symmetrically

using inverted block numbers and dimensions. The com-

plete model comprises ∼800M parameters (354M for the

encoder and 474M for the decoder). This configuration

achieves near-lossless reconstruction fidelity while main-

taining high computational efficiency.

**Generative Models.** Our generation framework consists

of three Transformer-based models. These models adopt

a standard encoder-only architecture, intentionally omitting

complex designs such as token packing or skip connections

to maintain a clean and scalable architecture (shown in Ta-

ble 5). Conditional inputs are integrated using mechanisms

tailored to the nature of the data: We use the *AdaLN-single* \[2\]

• **Timestep Injection:** scheme for the conditioning on diffusion timestep. This method modulates the activations within the network, allowing the model to effectively incorporate temporal information while drastically reducing required parameters comparing to the AdaLN baseline.

• **Image Prompt Conditioning:** Image prompts are integrated via *cross-attention* layers. This enables the model to align its generative process with the semantic content of the visual conditioning signal.

**Algorithm 1:** Mesh-to-O-Voxel Conversion

**Input:** Input mesh M, grid resolution N, weights λbound, λreg

**Output:** O-Voxel shape features fshape

▷1. Initialize a map to store data for each active voxel

voxel data ←EmptyMap\[p →{QEF, ¯q, δ}\]

▷2. Accumulate plane-distance QEFs from triangle intersections

**for** *each triangle* T *in* M **do**

**for** *each voxel edge* e *intersected by* T **do**

{q, n} ←GetIntersectionAndNormal(T, e)

**for** *each neighboring voxel* V *of edge* e **do**

p ←GetCoordinate(V )

Initialize voxel data\[p\] if not exists

plane qef ←BuildPlaneQEF(q, n)

voxel data\[p\].QEF.acc(plane qef)

voxel data\[p\].¯q.acc(q)

voxel data\[p\].δ.update(e)

▷3. Accumulate boundary-distance QEFs from open mesh edges

**for** *each boundary edge* b *in* M **do**

**for** *each voxel* V *intersected by* b **do**

p ←GetCoordinate(V )

**if** p *in voxel data* **then**

{o, d} ←GetLineParameters(b)

line qef ←BuildLineQEF(o, d)

voxel data\[p\].QEF.acc(λbound · line qef)

▷4. Accumulate regularization-term QEFs

**for** *each* p *in voxel data* **do**

reg qef ←BuildPointQEF(voxel data\[p\].¯q)

voxel data\[p\].QEF.acc(λreg · reg qef)

▷5. Solve QEFs and finalize O-Voxel features

fshape←EmptyMap\[\]

**for** *each* p*, data in voxel data* **do**

v ←SolveQEF(data.QEF)

δ ←data.δ

![Equation 8](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-08.png)

**return** fshape

• **Shape Conditioning:** For the material generation stage, shape information is provided as a condition by *concate-* *nating* it channel-wise with the input tensor. This direct approach ensures that geometric constraints are explicitly

**Algorithm 2:** O-Voxel-to-Mesh Conversion

**Input:** O-Voxel shape features fshape

**Output:** Reconstructed mesh M′

▷1. Create a mesh vertex for each dual vertex in the O-Voxel data

V′←EmptyList\[\]

vertex indices ←EmptyMap\[p →index\]

**for** *each* p*, data in* f*shape***do**

V′.append(data.v)

vertex indices\[p\] ←|V′| −1

▷2. Generate faces by connecting vertices across active edges

F′←EmptyList\[\]

**for** *each* p*, data in* f*shape***do**

▷Iterate over the 3 predefined axes to avoid duplicate faces

**for** *each axis* a ∈{X, Y, Z} **do**

**if** *data*.δ\[a\] == 1 **then**

quad coords ←GetQuadVoxel(p, a)

▷Ensure all four voxels are active

**if** *all quad coords exist in* f*shape***then**

![Equation 10](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-10.png)

vertex indices\[quad coords\]

▷Split the quadrilateral into two triangles

t1, t2 ←Split({i0, i1, i2, i3}, data.γ)

F′.extend(\[t1, t2\])

▷3. Construct the final mesh from vertices and faces

**return**

![Equation 11](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-11.png)

provided, help improve material-shape alignment.

To enhance generalization across different input reswe incorporate *Rotary Position Embedding*

olutions,

*(RoPE)* \[57\]. Furthermore, we employ a *QK-Norm*

scheme \[15\] to stabilize the attention mechanism. This

involves applying Root Mean Square Normalization (RM-

SNorm) \[73\] to the query and key tensors before the atten-

tion operation, which improves training stability.

**A.3. Training Details**

**Sparse Compression VAE.** As described in the main pa-

per, the SC-VAE is trained using a two-stage strategy. The

first stage focuses on stabilizing the training process by em-

ploying a direct O-Voxel feature regression loss at a reso-

lution of 2563. In the second stage, resolution is increased

to 5123while rendering-based perceptual loss is introduced

**Algorithm 3:** Texture-to-O-Voxel Conversion

**Input:** Input mesh M with PBR textures, O-Voxel shape features fshape

**Output:** O-Voxel material features fmat

▷1. Initialize an empty map for material features

fmat←EmptyMap\[p →{c, m, r, α}\]

▷2. For each active voxel, sample material attributes from the mesh

**for** *each voxel coordinate* p *in* f*shape***do**

pcenter ←GetVoxelCenter(p)

intersecting tris ← FindIntersectingTriangles(M, p)

▷Collect weighted samples from all intersecting triangles

samples ←EmptyList\[\]

weights ←EmptyList\[\]

**for** *each triangle* T *in intersecting tris* **do**

q ←ProjectPointOntoTriangle(pcenter, T)

d ←∥pcenter, q∥2

mip level ←GetMipLevel(T, voxel size)

uv ←GetUVCoordinates(q, T)

pbr sample ←SampleTexture(M.textures, uv, mip level)

samples.append(pbr sample)

weights.append(w)

![Equation 9](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-09.png)

▷Compute the final feature via weighted average

fmat\[p\] ←WeightedAverage(samples, weights)

**return** fmat

to enhance visual quality, such as geometric sharpness and

high-frequency material details, and to facilitate the model’s

adaptation to higher resolutions. This rendering loss is im-

plemented as follows:

![Equation 12](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-12.png)

render= ∥ˆm −m∥1 + 10 · ∥ˆd −d∥1 + dp(ˆn, n)

Lshape

(8)

Lmat render= dp(ˆc, c) + dp( ˆ mra, mra)

where Lshape renderand Lmat renderare the rendering losses for shape

and material, respectively. The term dp(·, ·) denotes a per-

ceptual distance metric combining the L1 norm with SSIM

and LPIPS losses. In these equations, variables with a

hat (ˆ·) represent model predictions, while variables with-

out are the ground-truth targets. Specifically, m is the sil-

houette mask, d is the depth map, n is the normal map,

c is the base color, and mra corresponds to the metallic-

**Algorithm 4:** O-Voxel-to-Texture Conversion

**Input:** Reconstructed mesh M′, O-Voxel material features fmat, mode ∈{’vertex’, ’map’}

**Output:** Mesh M′with PBR materials applied

**if** *mode == ’vertex’* **then**

▷1. Generate vertex colors via trilinear interpolation

vertex materials ←EmptyList\[\]

**for** *each vertex* v *in* M′**do**

material ←TrilinearInterp(v, fmat)

vertex materials.append(material)

ApplyVertexMaterials(M′, vertex materials)

**else if** *mode == ’map’* **then**

▷2. Generate texture maps by filling interpolated values

texture maps ←Parameterize(M′)

**for** *each texel* (u, v) *in texture maps* **do**

q ←GetSurfacePointFromUV(M′, u, v)

material ←TrilinearInterp(q, fmat)

texture maps\[u, v\] ←material

![Table 4](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/table-03.png)

Table 4. Architectural details of the SC-VAE encoder. The de-

coder follows a symmetrical design.

**Stage (**f**down**) **Block**

Table 5. Architectural Details for the Generative models.

## Stage

## Block

![Equation 13](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-13.png)

## In proj

AdaLN-single SelfAttn(12 × 128) LayerNorm

CrossAttn(12 × 128) AdaLN-single FFN(1536, 8192)





 × 30



## Stem

![Equation 14](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-14.png)

## Out proj

The fully sparse-convolutional design of the SC-VAE is

inherently resolution-agnostic, a property that allows the

models to generalize effectively to larger spatial resolutions

without requiring fine-tuning.

We employ the *rectified flow* formu-

**Generative Models.**

lation \[36\] to train our generative models. This frame-

work defines a forward process based on linear interpola-

tion, x(t) = (1 −t)x0 + tϵ, which constructs a straight

path from a data sample x0 to a random noise sample ϵ,

indexed by timestep t ∈\[0, 1\]. The corresponding reverse process is governed by a

time-dependent vector field, v(x, t) = ∇tx, which guides

samples from the noise distribution back toward the data

distribution. This vector field is approximated by a neural

network, denoted vθ, which is trained by minimizing the

*Conditional Flow Matching (CFM)* objective \[35\]:

![Equation 15](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-15.png)

1×

SubMConv(3, 128, 128) LayerNorm Linear(128, 512) SiLU







× 4

2×

Linear(512, 128)

ResEnc(128, 256)

SubMConv(3, 256, 256) LayerNorm Linear(256, 1024) SiLU Linear(1024, 256)







× 8

4×

ResEnc(256, 512)

SubMConv(3, 512, 512) LayerNorm Linear(512, 2048) SiLU Linear(2048, 512)







× 16

8×

ResEnc(512, 1024)

SubMConv(3, 1024, 1024) LayerNorm Linear(1024, 4096) SiLU Linear(4096, 1024)







× 4

**16**×

Linear(1024, 32 × 2)

roughness-alpha map. *For inputs with resolutions exceeding* 5123*, we directly*

*apply the pre-trained SC-VAE models without modification.*

Following the approach of \[65\], we adopt an altered

timestep sampling strategy, utilizing a logitNorm(1, 1) dis-

tribution for better generation quality.

## B. FlexGEMM: Our

## High-Performance Sparse Convolution Backend

The sparse convolutional networks in our model are acceler-

ated by a *custom* high-performance backend developed for

this work. This backend was engineered to address the per-

formance and platform-dependency limitations of existing

libraries, which are often tightly coupled to the NVIDIA By implementing our kernels in *Tri-*

CUDA ecosystem.

*ton* \[60\], a high-level GPU programming language, we cre-

ated a single, cross-platform codebase that delivers near-

optimal performance on both NVIDIA and AMD hardware. Our final, optimized implementation employs a *Masked*

*Implicit GEMM* strategy \[11\]. This approach moves beyond

naive explicit matrix multiplication by fusing the feature

gathering (im2col) and the matrix multiplication (GEMM)

steps into a single, highly-optimized kernel. This fusion

minimizes global memory I/O by keeping intermediate data

in fast on-chip memory. To further enhance performance in

![Figure 9](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/figure-08.png)

Figure 9. Speed test for FlexGEMM backend and baselines including Spconv \[11\], Torchsparse \[58\], fvdb \[62\], and WarpConvNet \[8\]

Table 6. Composition of the training set and evaluation set.

## Source Shape Availible

## Material Availible

TexVerse \[77\]

ObjaverseXL (sketchfab) \[13\] 168307 141623 ObjaverseXL (github) \[13\] ABO \[9\] HSSD \[28\] 6670 6670 **SC-VAE training set** **All training set**

Toys4k \[56\] (evaluation set)

sparse contexts, we introduce a masking mechanism that in-

telligently skips computation on empty neighbor slots. This

is achieved by first reordering active voxels using *Gray code*

*ordering*, a technique that groups voxels with similar neigh-

borhood patterns together. This grouping significantly im-

proves the SIMD efficiency of the GPU, reducing warp di-

vergence and wasted computation. Finally, we incorporate

a *Split-K* technique, which increases parallelism by divid-

ing the accumulation dimension of the matrix multiplication

into independent parallel tasks. This is particularly effective

in common scenarios, such as those with a large number of

channels or a small number of active voxels. The combina-

tion of these techniques results in a highly efficient backend,

yielding up to a *2*× *speedup over widely-used sparse con-*

*volution libraries* in our benchmarking (see Fig. 9).

## C. Data Preparation Details

The data preparation pipeline is largely based on the setup

proposed in TRELLIS \[65\]. We begin by curating a collec-

tion of 3D assets but exclude the 3D-FUTURE \[17\] dataset

due to its lack of Physically-Based Rendering (PBR) mate-

rials. The remaining assets form the basis for training our

SC-VAEs. All assets in this curated collection are used to extract

geometric data for training the shape SC-VAE. For the ma-

terial SC-VAE, a more specific filtering process is required.

We employ a custom Blender \[10\] script to parse materi-

als from the raw assets and retain only those that utilize

a standard metallic-roughness PBR workflow. This filter-

ing process yields a subset of approximately 350,000 assets

suitable for training the material VAE. To train the generative models, we further augment the

dataset with TexVerse \[77\] to increase the diversity of high-

quality PBR materials. As a final quality control step, we

filter the assets based on an aesthetic score. For simplicity,

we leverage the thumbnail images provided on the Sketch-

fab \[55\] platform to estimate this score. Objects with an

estimated aesthetic score below 4.5 are excluded from the

training set. Detailed statistics of the final dataset are pro-

vided in Table 6. To generate the image prompts required for training our

image-conditioned model, we render a diverse set of views

for each 3D asset using Blender. We apply a series of

augmentations during this rendering process to ensure the

model is robust against common ambiguities found in real-

world inputs. Key augmentations include:

• **Field of View (FoV):** The camera’s Field of View (FoV) is randomly sampled between 10◦and 70◦. This augmentation is designed to make the model robust to variations in camera intrinsics, which are often unknown in practice.

• **Lighting Conditions:** The lighting environment is randomized by ramdomly placing and adjusting the intensity of light sources. This improves the model’s ability to predict intrinsic PBR attributes accurately, disentangling them from environmental illumination.

## D. More Experiment Details

**D.1. Evaluation Protocol**

In the main paper, we present quantitative comparisons and

ablation studies using a series of numerical metrics. We

provide the detailed protocols for their calculation below.

**D.1.1. Reconstruction Experiments**

**Test set.** To ensure a robust evaluation of reconstruction

quality, we prepared two distinct test sets.

• *Toys4k-PBR.* Our first test set is derived from the Toys4k dataset. For a rigorous metric, we filtered the raw assets to include only those containing all three standard PBR maps (base color, metallic, and roughness). This process resulted in a refined test set of 473 instances.

• *Sketchfab Featured.* Recognizing that the assets in Toys4k are relatively simple, we curated a second, more challenging test set from high-quality, recent assets on Sketchfab. Specifically, we selected models from the “Staff Picks” category, which features professionally curated content. We then applied a filter to retain only assets that utilize the metallic-roughness PBR workflow and were uploaded within the last two years. This process yielded a high-quality test set comprising 90 instances, designed to evaluate performance on complex, professional-grade assets.

**Geometry Accuracy.** To assess the overall geometric fi-

delity, we use *Mesh Distance* and the corresponding *F-*

*score*. Unlike Chamfer Distance, which is sensitive to point

cloud density, Mesh Distance provides a more stable mea-

sure of the discrepancy between two triangle meshes. This

makes it particularly suitable for evaluating reconstruction

accuracy across all surfaces, including those that are fully

enclosed. For this evaluation, we sample 1 million points

from the surface of each mesh. For the F-score calculation,

we use a distance threshold of τ = 1 × 10−8. For evaluating the accuracy of visible surfaces, we com-

pute *Chamfer Distance (CD)* and the corresponding *F-*

*score*. The evaluation is performed on point clouds gener-

ated by sampling the outer shell of the meshes. Specifically,

we render depth maps for each mesh from 100 uniformly

sampled camera views. These depth maps are then unpro-

jected to create a dense 3D point cloud, from which we ran-

domly sample 1 million points. For the F-score calculation,

we use a distance threshold of τ = 1 × 10−6. To evaluate the quality of fine surface details, we com-

pute *PSNR* and *LPIPS* on rendered normal maps. For this,

we render images from four fixed camera positions for all

assets. The camera is placed on a sphere of radius 10

with a fixed pitch angle of 30◦and a narrow Field of View

(FoV) of 6◦. The four views correspond to yaw angles of

30◦, 120◦, 210◦, and 300◦.

Prior to any metric calculation, all ground-truth and pre-

dicted meshes are normalized to fit within a unit cube. The

definitions for the geometric metrics are as follows:

• *Mesh Distance (MD).* MD is calculated as the bidirectional point-to-mesh surface distance, averaged over a dense sampling of points from both meshes. Given two meshes SX and SY , with sampled points PX and PY , MD is defined as:

![Equation 16](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-16.png)

![Equation 17](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-17.png)

• *Chamfer Distance (CD).* Given two point clouds, X and Y , the Chamfer Distance is defined as:

![Equation 18](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-18.png)

![Equation 19](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-19.png)

• *F-score.* The F-score evaluates shape correspondence by combining precision and recall, calculated based on a distance threshold τ. Given a ground-truth shape Sgt and a predicted shape Spred, we sample point sets Pgt from Sgt and Ppred from Spred. Precision and Recall are then defined as:

![Equation 20](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-20.png)

Prec

![Equation 21](assets/native-and-compact-structured-latents-for-3d-generation-75ac8956/eq-21.png)

Rec

where I(·) is the indicator function and d(p, S) is the

minimum Euclidean distance from a point p to the

shape S. The F-score is the harmonic mean of these

values:

F-score(τ) = 2 · Prec(τ) · Rec(τ)

Prec(τ) + Rec(τ). (13)

The distance function d(p, S) is defined differently de-

pending on the context, described below.

– For CD F-score: The shapes Sgt and Spred are treated as discrete point clouds. The distance d(p, S) is the Euclidean distance from point p to the nearest point within the point cloud S.

– For MD F-score: The shapes Sgt and Spred are treated as continuous triangle meshes. The distance d(p, S) is the Euclidean distance from point p to the closest point on the surface of the mesh S.

**Appearance Fidelity.** To assess the quality of the recon-

structed materials, we evaluate both the raw PBR attribute

maps and the final shaded images. For both the ground-

truth and the reconstructed 3D assets, we render two sets

of images using the nvdiffrec renderer \[44\]. This render-

ing is performed using the same fixed-camera setup as the

normal map evaluation, capturing four distinct views. The

PSNR and LPIPS metrics are then calculated by comparing

the rendered outputs from the reconstructed asset against

those from the ground truth. The final reported scores are

the average values across these four views.

**D.1.2. Generation Experiments**

**Test Set.** For quantitative evaluation of our image-to-3D

generation capabilities, we conduct experiments on a chal-

lenging test set of 100 image prompts generated by the

NanoBanana text-to-image model \[16\]. This dataset was

specifically chosen for its diversity and complexity. It fea-

tures prompts that describe objects with intricate geome-

tries, varied and dramatic lighting conditions, and a wide

range of realistic materials, including metal, leather, rust,

and translucent substances such as glass.

**Evaluation Metrics.** We employ a suite of metrics target-

ing different aspects of the output. The visual and seman-

tic alignment between the input image prompt and rendered

images of the asset is measured using the *CLIP score* \[50\].

To evaluate how well the 3D geometry and appearance

properties match the image prompt, we use the multimodal

foundation models *ULIP-2* \[67\] and *Uni3D* \[80\]. Details of

the metrics are listed below:

• *CLIP Score.* The CLIP score measures the semantic similarity between two images. In our evaluation, we render the generated 3D asset from 4 predefined viewpoints (same yaw, pitch setup as previous metrics). We then compute the average cosine similarity between the CLIP embedding of the input image prompt and the rendered images (or normal map). A higher CLIP score indicates a better semantic alignment between the conditional input and the appearance (or geometry) of the generated asset.

• *ULIP-2 and Uni3D Scores.* ULIP-2 and Uni3D are models designed to understand and align 3D content with text/image . To prepare the input for these models, we first convert our generated mesh into a colored point cloud. Specifically, we uniformly sample 10,000 points from the surface of the mesh with Farthest Point Sampling. The color for each point is determined by querying its corresponding RGB value from the asset’s base color map. This colored point cloud is then fed into the ULIP-2 and Uni3D models to compute a similarity score against the image prompt. These scores provide a quantitative measure of how well the generated asset align with the condition from a native 3D perspective.

## Example question for overall quality

## Example question for shape quality

Figure 10. The interface for our user study. Participants were pre-

sented with two types of questions: one for evaluating the *overall*

*quality* of fully rendered assets (top) and another for assessing the

*shape quality* using normal map visualizations (bottom). The in-

terface provided interactive controls for a thorough inspection.

**D.2. User Study**

While quantitative metrics provide objective measurements

of fidelity, they often fail to capture the nuanced percep-

tual qualities that define a high-quality 3D asset, such as

aesthetic appeal and fine-detail plausibility. To provide a

comprehensive evaluation that aligns with human percep-

tion, we conducted a rigorous user study to compare our

method against others.

**Study Design and Interface.** Our study was designed to

assess two critical aspects of 3D asset quality: *overall qual-*

Table 7. Detailed statistics of the user study.

## Overall Shape Method

**Selections**↑ **Perentage**↑ **Selections**↑ **Perentage**↑

Not Sure 2.0% 1.4% TRELLIS 6.4% 2.8% Hi3DGen – – 14 6.6% Direct3D-S2 – – 12.2% Step1X-3D 11.8% 0.5%

Hunyuan3D 2.1 27 13.3% 16 7.5% **Ours** **66.5%** **69.0%**

## Total

100% 100%

*ity* (combining geometry and appearance) and *shape quality*

(isolating geometric fidelity). Participants were presented

with a series of choice questions through a custom web in-

terface, as shown in Figure 10. For each question, participants were shown a reference

image and a set of turntable video renderings of the 3D

models generated by different methods. The interface pro-

vided interactive controls, allowing users to play, pause,

scrub through the animation timeline, and zoom in to in-

spect details closely. This ensured that participants could

perform a thorough comparison. The positions of the gen-

erated models were randomized for each question to prevent

positional bias. The study consisted of two distinct types of questions:

• **Overall Quality Evaluation:** In this task, participants were shown fully textured and rendered 3D models. They were instructed to select the model with the “highest over-all quality that best matches the object in the input image.” The evaluation criteria emphasized a holistic assessment, including accurate shape, high-definition textures, realistic material properties (reflection and transmission), and consistent appearance with the reference.

• **Shape Quality Evaluation:** To specifically evaluate geometric accuracy without the confounding influence of materials, this task presented the models rendered with only a normal map. Participants were asked to select the model with the best shape, focusing on criteria such as “a well-defined shape, high-definition detail, sharp edges, and clear boundaries.”

**Detailed Analysis.** We recruited about 40 participants in

the evaluation. For each question, the model selected by a

participant was recorded as a “win” over the other options

presented. We aggregated these results from all participants

and computed a global preference rate for each method.

This percentage provides a clear ranking of perceptual qual-

ity. Detailed statistics of the user study are shown in Table 7.

## E. More Results

**E.1. 3D Asset Reconstruction**

**Additional Reconstruction Results.** We present addi-

tional reconstruction results of our SC-VAE in Figure 11.

The figure showcases the model’s ability to achieve high-

fidelity reconstruction across a diverse range of 3D assets.

Our method successfully captures hard-surface mechanical

objects (a combat mech), intricate thin structures (a shop-

ping cart, a ferris wheel), open surfaces (a plant), words (a

fridge), and complex material properties (a crystal). Despite

the highly compact nature of the learned latent space, the

model faithfully recovers both complex geometries, visual-

ized via normal maps, and detailed PBR materials, shown

in the final renders.

**Additional Qualitative Comparisons.** Figure 12 pro-

vides an extended qualitative comparison of shape recon-

struction fidelity against several state-of-the-art methods.

The comparison includes normal map renderings, magni-

fied insets to highlight fine details, and corresponding er-

ror maps that visualize the deviation from the ground truth.

Across all examples, our method consistently demonstrates

a superior ability to preserve high-frequency geometric de-

tails. For instance, our model more accurately reconstructs

the intricate chainmail links of the helmet and the sharp

ornamental patterns on the decorative vessel, where other

methods often produce overly smooth or blurry surfaces.

Notably, as demonstrated in the final column, our method

also excels at recovering enclosed internal structures, which

pose a significant challenge for many surface reconstruction

techniques. This high fidelity is further corroborated by the

error maps, which show visibly lower reconstruction errors

for our method across all examples when compared to the

baselines.

**E.2. Image to 3D Asset Generation**

**Additional Generation Results.** We present additional

qualitative results from our image-to-3D generation method

in Figure 13. The figure demonstrates the model’s versatil-

ity and robustness across a wide range of categories, includ-

ing organic structures (a garden trellis with ivy), complex

hard-surface machinery (a sci-fi pod, a bulldozer), and de-

tailed characters (a dwarf blacksmith, a soldier). For each

generated asset, we display the final physically-based ren-

der, the corresponding normal map to illustrate geometric

detail, and a breakdown of the constituent PBR attribute

maps along with relighting results. This comprehensive vi-

sualization highlights our method’s ability to jointly gener-

ate not only high-fidelity geometry but also plausible PBR

materials that respond correctly to novel lighting condi-

tions.

**Additional Qualitative Comparisons.** In Figure 14, we

provide further qualitative comparisons for the image-to-3D

generation task against several recent state-of-the-art meth-

ods. A primary advantage of our method is its ability to gen-

erate high-quality PBR materials, a capability not present in

several baselines such as Step1X-3D, TRELLIS, Direct3D-

S2, and Hi3DGen. When comparing geometric fidelity via

the normal maps, our results consistently exhibit sharper

and more coherent details. For example, our method more

accurately captures the fine mechanical joints of the crab

and the face of the character, whereas competing methods

often produce results that are overly smoothed or contain

noticeable artifacts. Furthermore, for methods that do pro-

duce PBR materials (Hunyuan3D 2.1), our approach gen-

erates textures that are visually more plausible and better

aligned with the input prompts.

## F. Limitation Discussion and Future Work

Despite the promising results, our method has several limi-

tations that open avenues for future research. First, similar to other voxel-based methods, O-Voxel’s

representation power is bounded by its spatial resolution.

For detailed geometric features smaller than the voxel size,

the Flexible Dual Grid formulation could produce aliasing

artifacts. For example, when two parallel surfaces that are

very close to each other intersect the same voxel, the QEF

solver, by design, will place the dual vertex at a position

that minimizes the error to both surfaces, often resulting in

a vertex located between them rather than accurately on one.

Similarly, the volumetric material attributes in such a voxel

will be an average of the properties of both surfaces, leading

to blurred appearance. Second, we observe that the reconstructed and gener-

ated results sometimes contain small holes, though they

can mostly be rectified with standard mesh post-processing

techniques (e.g., hole filling). We attribute this issue to chal-

lenges in the sparse nature of our decoder, where ensuring a

perfectly closed, manifold surface from the high-resolution

sparse structure predicted by our decoder can be difficult.

Improving the inherent stability of decoding process is an

important area for improvement. Finally, our O-Voxel is currently focused on geometry

and material and it does not explicitly encode higher-level

structural or semantic information. A significant direction

for future research is to extend our representation to incor-

porate part-level segmentation and a graph-based topologi-

cal structure. Such a structured representation would unlock

an even wider range of downstream applications.

Figure 11. Reconstruction results of our method. Despite highly compact, it achieves high-fidelity recovery of complex shapes and

materials.

Figure 12. Qualitative comparison of shape reconstruction fidelity. Error maps are shown on the bottom right.

Figure 13. More image-to-3D generation results of our method. PBR attrbutes and relightings are shown below. (**Best viewed with zoom**)

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

No

PBR

Figure 14. More comparisons of image-to-3D generation results. Rendering results and PBR attrbutes (if applicable) are shown below.

(**Best viewed with zoom**)

## Footnotes

1The flags for the other 9 voxel edges are stored in neighboring voxels.

coarse

fine
