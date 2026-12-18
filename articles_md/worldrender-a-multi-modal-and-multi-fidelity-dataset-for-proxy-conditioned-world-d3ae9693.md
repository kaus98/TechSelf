---
title: "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.11702"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:06:12+00:00"
tags: []
---

# WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling

_Original: https://arxiv.org/pdf/2612.11702_

![Figure 1](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/figure-01.png)

*Figure 1. **WorldRender overview.** 461 game maps with pixel-aligned RGB, white-box renders of fine, medium, and coarse proxies, depth, normals, optical flow, and material buffers, in first- and third-person views. 3,699 local revisit trajectories return to previously observed locations for appearance memory.*

## Abstract

*Recent advances in LLM-based 3D modeling have made it* *possible to pair agent-built coarse proxies with video dif-* *fusion renderers, enabling a hybrid generation paradigm* *for interactive video world models. Scaling this paradigm* *requires models to handle diverse proxy types and vary-* *ing levels of detail while maintaining consistent appearance* *across long trajectories and repeated visits. However, exist-* *ing datasets are limited in scale and cover a narrow range* *of proxy fidelities and modalities, with short trajectories* *that lack sufficient loop closures for learning long-term con-* *sistency. To address these limitations, we introduce Worl-* *dRender, a comprehensive dataset for proxy-conditioned* *world modeling.* *It pairs RGB videos with colored and*

*white-box proxies at three levels of detail, covering diverse* *local revisits and long traversals in both first- and third-* *person views. Each sequence also includes aligned ground-* *truth depth, normals, optical flow, and material buffers.* *To improve long-horizon consistency, we also develop a* *geometry-guided memory mechanism that retrieves com-* *plementary historical views as references for subsequent* *generation. Trained on WorldRender, the resulting model* *produces high-quality videos and surpasses state-of-the-* *art closed-source models in revisit consistency.* *Finally,* *we introduce a benchmark to evaluate appearance mem-* *ory across scenes and revisit intervals, enabling systematic* *comparisons of how well models retain generated content* *under proxy control.*

## 1. Introduction

Recent advances in LLMs have enabled agents to create 3D scenes and videos through modeling tools \[3, 64\], yet producing photorealistic rendered videos remains timeconsuming and costly \[26, 117\]. Proxy-conditioned video world models offer a hybrid paradigm that uses video diffusion to synthesize fine geometric details and realistic appearances from coarse scene proxies \[16, 18, 26\], generating geometrically controlled, interactive, and explorable worlds \[12, 14, 48, 57, 117, 119\]. Although these models generate plausible videos, they still struggle to recover earlier appearance when revisiting locations after extended exploration \[18, 117\], and generalization beyond narrow scene domains remains unestablished for some approaches \[53, 57\]. Training for both visual quality and persistent memory requires diverse RGB sequences paired with the proxy formats and fidelity levels used by different models \[12, 18, 52, 117\], together with extended trajectories that deliberately revisit earlier content. Existing paired datasets cover limited combinations of scenes and proxy fidelities \[1, 26, 61, 100, 117\]. Dedicated revisit datasets provide memory supervision but lack paired multi-fidelity proxies \[96, 105, 107\]. Few datasets provide both diverse proxy conditions and sustained revisits, which limits joint large-scale training of proxy-conditioned visual synthesis and persistent memory. We introduce WorldRender, the largest open-source synthetic rendering dataset to date for proxy-conditioned world modeling with 461 scenes. Each scene pairs ground-truth RGB videos with aligned colored and white-box proxies at fine, medium, and coarse levels of detail. To construct these proxies, we develop an agentic modeling pipeline that progressively abstracts scene assets by identifying which semantic parts to retain, merge, or remove. This approach preserves object identity and structural integrity more faithfully than existing primitive abstraction methods \[21, 104\] (Figure 3), producing high-quality RGB-proxy pairs across fidelity levels. An agentic trajectory planner then adapts to each scene’s layout to create routes with varying lengths and revisit frequencies, combined with both first- and thirdperson perspectives, providing diverse sequences for learning memory over different exploration horizons. Alongside these pairs, we provide synchronized depth, surface normals, optical flow, and material buffers including albedo, roughness, and metallic. These aligned modalities support individual or combined proxy conditions for world modeling, while also providing supervision for geometry estimation and texture generation \[7, 52, 115\]. To maintain consistency throughout long-horizon exploration, we further develop a geometry-guided memory mechanism tailored to proxy-conditioned video world models. Our *memory tracing* uses rendered proxy depth to trace target-visible surfaces back to historical cameras and select

complementary references through occlusion-aware visibility tests. This target-to-history formulation avoids the sampling errors of sparse forward projection \[39, 74\], which affects covisibility estimates and lead to ranking errors of candidate references. Since proxy depth is rendered, memory tracing also requires no depth estimation on generated frames, which saves its cost and prevents its errors from accumulating over long trajectories. We feed the retrieved history frames into the diffusion model’s self-attention as context for subsequent generation. Using this mechanism, we train a proxy-conditioned video world model on WorldRender for long-horizon generation with persistent appearance memory. It produces high-quality videos and outperforms both commercial and open-source models in long-horizon revisit consistency. To evaluate long-horizon consistency under proxy control, we introduce a benchmark for proxy-conditioned video world models. It covers held-out scenes and diverse trajectories that include revisits at short, medium, and long intervals. The protocol combines pixel-level evaluation of samepose revisits with geometry-aware appearance comparisons across viewpoints, allowing memory to be assessed under parallax and image misalignment. Our contributions are:

- We introduce WorldRender, the largest open-source synthetic rendering dataset to date for proxy-conditioned world modeling, pairing RGB videos with colored and white-box proxies at three fidelity levels, aligned auxiliary modalities, and diverse revisit trajectories in first- and third-person views.

- We design a geometry-guided memory mechanism for proxy-conditioned video world models, supporting longhorizon appearance consistency throughout exploration and repeated visits.

- We establish a comprehensive benchmark for evaluating consistency in proxy-conditioned video world models across diverse revisit intervals, including same-pose and cross-view revisits.

## 2. Related Work

**Proxy-conditioned generative rendering.** LLM agents build editable 3D scenes through tools such as Blender and Unreal Engine \[3, 32, 56, 64, 77\]. These editable scenes can guide video generation \[43, 78\], forming a hybrid rendering paradigm in which diffusion models synthesize detailed appearance from reference inputs, geometric buffers, or coarse proxies \[16, 18, 26, 38, 40, 52, 62, 115, 117\]. Beyond generating videos from predefined routes and scripts, video world models support exploration in response to user actions \[67, 76\]. Here, proxy-conditioned approaches use code or game engines to maintain world state and guide successive observations, enabling continuous interaction within programmable environments \[12, 14, 20,

*Table 1. **Comparison with public datasets.** Each modality paired with the target RGB can serve as a proxy condition.*

## Proxy modalities

**Dataset** **Scenes** **Res.** **View (F/T)** **Chars.** **WB** DN FM S**Revisit** **Text**

*World Model Memory* ✓/ ✓ ✗ ✗ ✗ ✗ ✗ ✗ ✓ **1080p** MIND \[105\] 40+ NR Short ✗/ ✗ ✗ ✗ ✗ ✗ ✗ ✗ ✓ Context as Memory \[107\] 12 NR NR Short

*Proxy-Paired Rendering* ✓ ✗ ✗ ✗ ✗ ✗ ✓ **1080p** Magpie Lite \[117\] 20 NR NR NR ✓/ ✓ ✓a ✓ ✗ ✓ ✗ ✗ ✗ WorldRover \[100\] 6 720p 70+ NR ✓/ ✓ ✓b ✗ ✗ ✗ ✗ ✓c ✗ 1344×768 **Structured** SolarRenderer \[18\] NR NR

✓/ ✓ ✓✓ ✓ ✓ ✓ ✓ ✗ ✓ **WorldRender (Ours)** **461** **1080p** **205** **Structured**

Our scene count is the number of unique map IDs. F/T: first-/third-person. ✓: documented; ✗: not documented; NR: not reported. WB: white-box RGB (✓✓: multiple detail levels); D: depth; N: normals; F: optical flow; M: material; S: segmentation masks. Revisit: a dedicated protocol for returning to previously observed locations. Text: Short, free-form descriptions; Structured, field- or tag-based annotations.aWhite-shaded renders preserve the original bWB pairs come from Blender renders (not publicly released) and the public Magpie Lite scene geometry and fine details, without previs abstraction. dataset.cSemantic segmentation for CARLA; object masks for UnrealZoo.

36, 48, 57, 63, 117, 119\]. To support training proxy-conditioned world models, existing datasets each cover only part of the required supervision. Simulation datasets and environments provide scenes, camera trajectories, and geometric annotations \[1, 22, 41, 50, 68, 83, 100, 125\], while paired rendering datasets match target videos with synthetic or video-derived conditions \[18, 26, 27, 37, 61, 80, 98\]. Complementing these structural signals, memory datasets organize long sequences around revisits to support recovery of previously observed appearance \[96, 105, 107\]. Learning appearance under different levels of geometric detail further calls for multiple abstractions of the same scene. WorldRender integrates multi-fidelity colored and white-box proxies, aligned auxiliary modalities, and diverse revisit trajectories.

**Memory in video world models.** While proxies prescribe current-view structure, consistent revisits require access to visual history *beyond the recent context* \[42\]. Existing methods retain or retrieve visual observations and attention features \[6, 10, 13, 17, 23, 24, 28, 30, 33, 39, 49, 66, 69, 73, 76, 85, 87, 94, 97, 101–103, 107, 120\], construct spatially aligned memories \[8, 15, 19, 29, 35, 46, 58, 71, 79, 81, 84, 86, 92, 99, 106, 110, 112, 118, 123, 124\], or encode history in learned scene representations and recurrent states \[4, 9, 11, 25, 31, 34, 45, 47, 51, 54, 70, 72, 75, 88– 91, 93, 95, 108, 109, 113, 121, 126\]. For geometric retrieval, camera-frustum overlap does not resolve occlusion, while retrieval from reconstructed surfaces depends on depth estimates that can be unreliable on generated frames \[49, 74, 86, 101, 107\]. In proxy-conditioned generation, rendered proxy depth is available for historical and up-coming views, eliminating depth estimation from generated frames. Our memory tracing (Section 4) uses this geometry to trace target surfaces back to historical cameras, test vis-

ibility, and select complementary references covering content absent from the current context. WorldRender supplies the revisit trajectories, proxies, and cameras needed for this retrieval, and its benchmark tests whether models remember surfaces after they leave the view. Surfaces already visible in the input frame are carefully excluded to avoid leakage.

## 3. The WorldRender Dataset

### 3.1. WorldRender Data Engine

Our goal is to construct a dataset that supports two capabilities of world models: **proxy-conditioned rendering** and **memory training**. Proxy-conditioned rendering requires each video to be paired with a *previs proxy* that is *faith-* *ful* to the scene’s geometry and layout, yet *abstract* enough for the model to generate the appearance. Memory training requires trajectories that return to previously observed locations, because only then does consistency with the past constrain what the model should generate. In the following content, we first outline the data engine and then detail its two core designs, multi-level proxy construction and trajectory planning, which are central to achieving these goals.

**Pipeline overview.** Our WorldRender data engine (Figure 2) produces training samples from Unreal Engine maps in five stages. First, a modeling agent builds multi-level proxies for every asset and assembles them into proxy maps using the original instance transforms. In parallel, a trajectory planning agent plans local revisits and long traversals from the map layout and landmarks, and an in-engine character then executes them in the original scene to record camera paths. Each recorded path is then replayed in the original scene and in every proxy map to render aligned RGB, white-box videos, and G-buffer channels. Next, a quality

![Figure 2](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/figure-02.png)

*Figure 2. **WorldRender data engine.** Agents build multi-level proxies and plan revisit trajectories in Unreal Engine maps. Each recorded path is replayed in the original scene and the proxies to render aligned modalities, which are then filtered and captioned.*

filtering stage removes frame intervals with heavy occlusion, irregular wall contact, or cross-modal misalignment, all of which would compromise the quality of the dataset. Finally, a captioning agent writes high-quality structured prompts for the remaining clips. Built on an agentic harness, the data engine adapts flexibly to heterogeneous maps and asset packs while keeping the orchestration of largescale production uniform. Supplementary Section A describes this process in detail.

A *previs proxy* **Agentic multi-level proxy construction.** is fundamentally a representation of semantics and scene layout: it conveys what each object is and how it shapes the scene, while abstracting away detailed appearance for the model to generate. Primitive abstraction methods \[21, 104\] aim to represent a shape with a compact set of simple primitives. However, they fit these primitives to surface geometry only and neglect the semantics of each instance, so they misjudge which parts matter (Figure 3). Thin structures that define an object, such as window frames and desk legs, are thickened, merged, or detached, while organic shapes such as foliage break into many overlapping primitives. We instead take an agentic approach that abstracts each object to different levels of detail while preserving its semantics and coarse shape. For each asset, a modeling agent first inspects the source geometry, size, materials, and reference views. It then decides which semantic parts to keep, merge, or remove, and writes Blender code that assembles the retained parts from simple primitives such as boxes, cylinders, extrusions, and revolutions. Since the generated code can still misplace or distort parts, we wrap modeling in an agentic loop. The agent reviews each result by assem-

bling the proxies back into the scene and observing them from key views, and proxies that do not match the original structure are revised in the next iteration. A single level of abstraction would tie the model to one conditioning strength, whereas previs inputs vary in fidelity. We therefore build three levels of detail with progressive abstraction: *fine* proxies keep the main silhouette, major openings, supports, and occluders; *medium* proxies keep the main volumes and large openings, but merge small openings and repeated details; *coarse* proxies reduce each asset to a few simple volumes and keep only the openings that a person can pass through. Each level is built independently from the source asset, so errors do not propagate across levels. Training across levels exposes the model to a range of conditioning strengths, and the level of detail controls the trade-off between control and generative freedom. Each proxy is also produced in two appearance variants. The *white-box* variant uses uniform white materials, whereas the *colored* variant assigns each part a flat color derived from its source materials but with no texture or lighting. Finally, every proxy mesh is placed with the original instance transforms, so all levels stay pixel-aligned with the original scene without a separate registration step.

**Agentic trajectory planning.** To learn to use memory, a world model must see trajectories that revisit previously observed views and landmarks. Random trajectories, such as splines through randomly sampled points \[107\] or walks toward random goals on a navigation mesh \[100\], return to earlier content only by chance. Template-based trajectories \[55, 76\] repeat a few fixed motion patterns whose shapes are not adapted to the map, which increases the risk

Source SuperDec **Ours (Coarse)** **Ours (Fine)** PrimitiveAnything

*Figure 3. **Proxy construction methods.** SuperDec \[21\] and PrimitiveAnything \[104\] thicken or detach thin parts and fragment organic shapes. Our coarse proxy keeps each asset’s dominant volume, and our fine proxy keeps its thin structural parts.*

## (a)

![Figure 4](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/figure-03.png)

*Figure 4. **Agentic trajectory planning across complex terrain.** Our agent plans and executes a long traversal that climbs a spiral staircase and passes through doorways and stepped passages (red boxes), connecting indoor halls, a roof terrace, and an outdoor courtyard in a continuous walk. (a) Recorded trajectory, colored by time; dashed segments indicate occlusion. (b) Captured views along the route.*

of passing through walls or blocked by occluders. Short templates also cover little of a large scene, which limits their value for training long-horizon world models.

We instead plan two complementary types of trajectories. *Local revisits* are organized around one to three recognizable landmarks and return to them after an interval from a different viewpoint. *Long traversals* cross regions through different landmarks and connections, and often return to earlier areas along alternative routes (Figure 4).

To achieve this, the planning agent first drafts a coarse

![Figure 5](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/figure-04.png)

*Figure 5. **WorldRender dataset statistics.** (a) Scene categories across 461 maps. (b) Local revisits and long traversals contribute 4,110 trajectories and 30.48 hours of retained footage. (c) Environment distribution over the same maps. Scene categories and environment labels are annotated by a VLM.*

plan for each trajectory based on map regions and landmarks, specifying its starting point, approximate duration, and the landmarks to visit. A coding agent then implements the plan as a compact program. The program composes control points on the map with gaze directives, such as facing a landmark. The agent refines control points around stair turns and landings and aligns passage approaches with the openings. This turns trajectory planning into a coding problem: the coding agent can preview a route, check that every segment lies on the navigable surface, and edit the program before recording.

### 3.2. Statistics and Details

Figure 1 shows the modalities, proxy levels, and revisit trajectories in WorldRender, and Table 1 compares it with public datasets for world model memory and proxy-paired rendering. MIND \[105\] and Context as Memory \[107\] provide no proxies, WorldRover \[100\] renders the original detailed assets in white without abstraction, and Magpie Lite \[117\] offers coarse white-box scenes of limited variety with frequent misalignment to the RGB. WorldRender is the only one that pairs revisit trajectories with white-box proxies at multiple levels of detail. We manually rate each map on a 1–5 scale and discard maps scored 2 or lower. After filtering, WorldRender contains diverse 4,110 trajectories across 461 maps, totaling 30.48 hours of captioned clips. The maps span eight semantic categories and indoor, outdoor, and mixed environments (Figure 5). Although long traversals make up only 10% of trajectories, they provide 32.9% of the footage, complementing short local revisits with longer paths across scene regions.

![Figure 6](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/figure-05.png)

**Memory tracing and memory as references.** Figure 6. (a) In a constructed proxy scene, sparse history-to-target projection without splatting reverses the coverage ranking; target-to-history depth tests preserve it. (b) Greedily selected memory keyframes and a structured prompt condition generation alongside the RoPEaligned proxy video and fixed prefix. New keyframes are appended to memory.

## 4. Method

The proxy provides scene geometry and camera motion that we use to recover previously generated appearance during revisits. Our mechanism has two stages (Figure 6): *mem-* *ory tracing* retrieves complementary historical views, and *memory as references* conditions subsequent generation on the retrieved appearance.

**Memory tracing.** Existing methods typically index historical frames by camera pose when retrieving them as memory references. They select frames whose field of view or estimated geometry overlaps the target camera \[39, 49, 74, 86, 97, 107\]. However, history geometry estimated from generated frames may introduce pose and depth errors which accumulate over long trajectories \[74, 86, 88\]. We instead compute covisibility from rendered *proxy depth*, so retrieval requires no depth estimation and remains independent of generated image quality. Rather than projecting history geometry into the target view (history-to-target), which is the common approach \[39, 74\], we determine which tar-

![Figure 7](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/figure-06.png)

*Figure 7. **Revisit events.** Colored links illustrate patch correspondences between the history frame H and the memory revisit frame R. The matched surfaces must remain unseen throughout the absence interval J = \[tH +δ, tR −δ\]; the two transition margins are excluded. The gray image illustrates an intervening unseen view.*

get surfaces each historical keyframe observed and select keyframes that jointly observe as much of the target as possible (target-to-history). Specifically, we sample target pixels on a regular grid, lift them to 3D points with proxy depth, and project them into each historical keyframe. A point counts as observed only if it projects within the image and passes a depth-consistency test against the historical proxy depth. Keyframes are then selected greedily, each adding the most target points not yet covered. Starting from target-visible surfaces and testing their visibility in history accounts for occlusion in both views. It also avoids the coverage underestimation caused by sparse history-to-target projection without splatting, which can reverse reference rankings in the constructed toy example of Figure 6 (a).

**Memory as references.** Recent omni-reference video models accept images and videos as context and read their relation to the target from the prompt \[59\]. We provide the traced history frames as reference context to the diffusion model’s self-attention, with a structured prompt identifying them as memory frames and specifying when their content reappears (Figure 6 (b); Supplementary Section A). This supplies historical appearance without adding a dedicated memory module. Alongside these references, the proxy video guides camera motion and structure: proxy and target tokens at corresponding patches share the same rotary position embedding (RoPE) coordinates. Similar to Solar- Renderer \[18\], this RoPE alignment provides a useful inductive bias for the spatial correspondence between proxy and target.

## 5. Benchmark

To assess whether models recover historical appearance under proxy control, we introduce a benchmark with cross-view and same-pose revisits. Existing benchmarks for

*Table 2. **Cross-view revisit results.** Bidirectional DINOv2 and reprojected SigLIP scores, averaged with equal weight per event, per absence-duration tier and over all 55 events. Bold and underline mark the best and second-best results.*

![Figure 8](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/figure-07.png)

*Figure 8. **Qualitative comparison on revisit events.** History and revisit frames under **different camera poses** from three scenes, comparing Ours, MiniMax H3 \[59\], SolarRenderer \[18\], Seedance 2.5 \[5\], Kling 4.0 \[44\], and Wan 3.0 \[2\]. Blue boxes and dashed connecting lines indicate enlarged details from our model; orange boxes mark regions where baseline outputs change between the history and revisit frames. indicates camera-motion mismatch with the proxy input. The rightmost column shows the corresponding proxy input frames. The left column shows the input-camera trajectories with direction arrows; H and R mark the history and revisit frames.*

world model memory, such as Orbia \[55\], evaluate text-, action-, or camera-conditioned generation rather than generation conditioned on scene proxies. Here, proxy geometry provides surface correspondences for evaluating recall across viewpoints, complemented by aligned comparisons at identical camera poses.

**Cross-view revisits.** To isolate memory from continuity in recent frames, we evaluate surfaces that disappear from view before the camera returns (Figure 7). For a history

frame H and revisit frame R at times tH and tR, let F(t) be the visible surfaces at time t. The memory support S contains surfaces shared by H and R but unseen throughout the intervening absence interval J:

![Equation 1](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/eq-01.png)

![Equation 2](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/eq-02.png)

The margin δ allows the camera to leave and return, giving an absence duration ∆= tR −tH −2δ. Only events with nonempty memory support are retained.

The suite contains 55 events from 11 maps, grouped into short, middle, and long absence-duration tiers. Every model receives the real first frame of each clip and afterwards draws only on its own generated history, and surfaces visible in this first frame are removed from S. On occlusionaware patch correspondences between H and R within S, computed from the proxy geometry and recorded cameras, we compare the generated frames with DINOv2 \[65\] and SigLIP \[116\] features.

**Same-pose revisits.** To measure appearance consistency without viewpoint misalignment, this suite plays 12 trajectory segments forward and then in reverse, so that mirrored frames share the same camera. We compare each model’s own generated frames at mirrored pairs with PSNR, LPIPS \[122\], DINOv2, and SigLIP. These comparisons cover the full frame and are reported separately from the cross-view memory support. Supplementary Section B details the event selection, duration tiers, and scoring protocol.

## 6. Experiments

**Implementation details.** We train a proxy-conditioned video world model on WorldRender with the memory mechanism in Section 4 for long-horizon appearance consistency. We initialize the model from pretrained MiniMax H3 Ref2VA \[59\] and fine-tune it using LoRA on 158-frame clips (about 6.6 s) at 1344 × 768 and 24 FPS, varying the number of memory frames per clip. To avoid degrading the CFG-distilled model during fine-tuning, we apply the DeCFG training adapter \[60\] and remove it at inference. We use DMAD \[114\] for 4-step sampling with overlappingwindow rollout, fixing the preceding window’s generated tail as a prefix and appending only newly generated frames.

**Baselines.** We compare with the commercial models Seedance 2.5 \[5\], Wan 3.0 \[2\], and Kling 4.0 \[44\] and the open-source models MiniMax H3 \[59\] and SolarRenderer \[18\]. To standardize commercial models’ different generation windows, we chain image-to-video generation in 5 s chunks, using the shared first frame initially and the last generated frame thereafter, together with each chunk’s caption. This supports trajectories longer than a single generation window. SolarRenderer \[18\] uses its official causal 4-step model, which keeps block-causal history but retrieves no history frames. Ours w/o memory retains the full model’s weights, sampler, captions, and window over-lap but removes the memory frames and their prompt, isolating the combined contribution of image and text memory conditioning.

*Table 3. **Same-pose revisit results.** 12 trajectories with 144 frame pairs per model, averaged with equal weight per trajectory. Each video is compared at its own corresponding forward and return frames. Bold and underline mark the best and second-best results.*

**PSNR**↑ **LPIPS**↓ **DINOv2**↑ **SigLIP**↑ **Method**

*Commercial models* Seedance 2.5 \[5\] 11.97 0.6186 0.4903 0.4687 0.6212 0.4570 0.4542 Wan 3.0 \[2\] 13.34 Kling 4.0 \[44\] 10.93 0.6748 0.3989 0.4187

*Open-source models* MiniMax H3 \[59\] 10.78 0.6774 0.3761 0.4347 SolarRenderer \[18\] 12.45 0.5650 0.5588 0.5117

Ours w/o memory 11.74 0.5816 0.5665 0.5007 **Ours** **18.85** **0.2656** **0.8727** **0.7560**

**Quantitative results.** Tables 2 and 3 report results on cross-view and same-pose revisits, respectively. On cross-view revisits, our model gives the best result on every tier and metric, raising the overall DINOv2 score from 0.5001 for SolarRenderer, the strongest baseline, to 0.6241. On same-pose revisits, the margin is wider: our model reaches 18.85 dB PSNR, while the open-source baselines stay below 12.5 dB. Removing memory brings the overall cross-view DINOv2 score down to 0.4958, on par with SolarRenderer, and lowers it on 51 of the 55 events; on same-pose revisits, it costs 7.10 dB PSNR. Since this variant shares the weights of our full model, the gain comes from the retrieved memory rather than from fine-tuning on our data.

**Qualitative results.** Figure 8 compares the history and revisit frames of each method. At the revisit, our model restores fine details from the history frame, such as the carved pattern above the courtyard door, the wooden trash can in the shopping mall, and the graffiti on the alley wall. The baselines fail in two ways. Some fail to follow the camera motion specified by the proxy, so their revisit frames never return to the region shown in the history frame: MiniMax H3 \[59\] in all three scenes, Wan 3.0 in the courtyard and the alley, and Seedance 2.5 in the alley. When a baseline does return to that region, it often regenerates the content instead of restoring it. SolarRenderer \[18\], which keeps block-causal history but retrieves no history frames, replaces the arched door with a plain wall and the curved bench with an empty railing. Kling 4.0 turns the metal trash can into a wooden cabinet, and Wan 3.0 adds green cushions to the bench. These examples show that a consistent revisit requires two capabilities of a proxy-conditioned world model: following the layout and camera motion specified by the proxy, and recalling the content it generated earlier.

## 7. Conclusion

We introduce WorldRender, the largest open-source synthetic rendering dataset for proxy-conditioned world modeling, with 461 scenes, aligned modalities, proxies at three fidelity levels, and diverse revisit trajectories. Our geometryguided memory mechanism retrieves historical appearance using proxy depth. Trained on WorldRender, the resulting model achieves the best revisit consistency among all compared models on our benchmark, which covers both cross-view and same-pose revisits.

## References

https : / /

\[1\] AlayaLab. WorldRover-styles. huggingface . co / datasets / AlayaLab / WorldRover-styles, 2026. 2, 3 https:

\[2\] Alibaba Cloud. Wan3.0 Video Generation. //www.alibabacloud.com/help/en/model`studio/wan3-video-generation-guide`, 2026. Model Studio documentation. 7, 8, 19, 20 https : / / www .

\[3\] Anthropic. Claude Fable 5.2. `anthropic.com/claude/fable`, 2026. 2

\[4\] Yuxuan Bian, Zeyue Xue, Songchun Zhang, Shiyi Zhang, Weiyang Jin, Yaowei Li, Junhao Zhuang, Haoran Li, Jie Huang, Haoyang Huang, et al. Echo-Infinity: Learning Evolving Memory for Real-Time Infinite Video Generation. *arXiv:2606.04527*, 2026. 3 `https://seed.`

\[5\] ByteDance Seed. Seedance 2.5. `bytedance.com/en/seedance2_5`, 2026. Official model page. 7, 8, 19, 20

\[6\] Shengqu Cai, Ceyuan Yang, Lvmin Zhang, Yuwei Guo, Junfei Xiao, Ziyan Yang, Yinghao Xu, Zhenheng Yang, Alan Yuille, Leonidas Guibas, et al. Mixture of Contexts for Long Video Generation. In *ICLR*, 2026. 3

\[7\] Dave Zhenyu Chen, Yawar Siddiqui, Hsin-Ying Lee, Sergey Tulyakov, and Matthias Nießner. Text2Tex: Text-

driven Texture Synthesis via Diffusion Models. In *ICCV*, 2023. 2 \[8\] Junyi Chen, Haoyi Zhu, Xianglong He, Yifan Wang, Jianjun Zhou, Wenzheng Chang, Yang Zhou, Zizun Li, Zhoujie Fu, Jiangmiao Pang, et al. DeepVerse: 4D Autoregressive Video Generation as a World Model. *arXiv:2506.01103*, 2025. 3 \[9\] Kaijin Chen, Dingkang Liang, Xin Zhou, Yikang Ding, Xiaoqiang Liu, Pengfei Wan, and Xiang Bai. Out of Sight but Not Out of Mind: Hybrid Memory for Dynamic Video World Models. *arXiv:2603.25716*, 2026. 3

\[10\] Taiye Chen, Xun Hu, Zihan Ding, and Chi Jin. Learning World Models for Interactive Video Generation. In *NeurIPS*, 2025. 3

\[11\] Taiye Chen, Zihan Ding, Anjian Li, Christina Zhang, Zeqi Xiao, Yisen Wang, and Chi Jin. Recurrent Autoregressive Diffusion: Global Memory Meets Local Attention. In *ECCV*, 2026. 3

\[12\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code World Model: Coding Agent as World Brain. *arXiv:2608.25927*, 2026. 2

\[13\] Zhifei Chen, Luozhou Wang, Guibao Shen, Dongyu Yan, Shuai Yang, Tianshuo Xu, Yihua Du, Wei Wang, Tianyi Gui, Lianghua Huang, et al. ReWorld: An Interactive World *arXiv:2608.23565*, Model with Long-Horizon Memory. 2026. 3

\[14\] Jiawei Chi, Shangchen Miao, Zhiyuan Shi, Kailu Wu, Hanyang Wang, Weiliang Chen, Qiyu Dai, Chengyang Li, Jinshan Ren, Jun Gao, et al. AgentGarten: Code Worlds for Evolving Agents. *arXiv:2610.12374*, 2026. 2

\[15\] Jinhyeok Choi, JoungBin Lee, Jongmin Lee, Minkyeong Jeon, Jiyoung Kim, Kaeun Han, Yoonjin Yoon, and Seungryong Kim. L3G-World: Real-Time Infinite World Generation with Latent 3D Gaussian Memory. *arXiv:2610.40614*, 2026. 3

\[16\] Code Video Model Team. Code Video Model. https:// code-video-model.github.io/tech\_report. pdf, 2026. Technical report. 2

\[17\] Weijia Dou, Hui Li, Jiahao Cui, Lei Zhou, Jingdong Wang, and Siyu Zhu. SlotMemory: Object-Centric KV Memory for Streaming Long-Video Generation. *arXiv:2605.31033*, 2026. 3

\[18\] Guian Fang, Shengju Qian, Dongyue Lu, Junchao Huang, Lutao Jiang, Xin Wang, Yiren Song, Li Jiang, and Mike Zheng Shou. SolarRenderer: Few-Step Generative Reference Rendering. *arXiv:2610.28630*, 2026. 2, 3, 6, 7, 8, 19

\[19\] Shaoheng Fang, Yiqun Mei, Hanwen Jiang, Xin Sun, Haitian Zheng, Hao Tan, Kalyan Sunkavalli, Georgios Pavlakos, Qixing Huang, and Yiwei Hu. AgiWorld: An Agentic Video World Model for Building Persistent Worlds. *arXiv:2611.02341*, 2026. 3

\[20\] Zixun Fang, Yawen Shao, Kai Zhu, Jie Xiao, Shihan Chen, Yu Liu, Xueyang Fu, Yang Cao, Wei Zhai, and Zheng-Jun Zha. Code Plans, Diffusion Renders: Open-Ended Generative World Modeling. *arXiv:2609.26458*, 2026. 2

\[21\] Elisabetta Fedele, Boyang Sun, Leonidas Guibas, Marc

Pollefeys, and Francis Engelmann. SuperDec: 3D Scene In *ICCV*, Decomposition with Superquadric Primitives. 2025. 2, 4, 5

\[22\] Michael Fonder and Marc Van Droogenbroeck. Mid-Air: A Multi-Modal Dataset for Extremely Low Altitude Drone Flights. In *CVPRW*, 2019. 3

\[23\] Xiao Fu, Shitao Tang, Min Shi, Xian Liu, Jinwei Gu, Ming- Yu Liu, Dahua Lin, and Chen-Hsuan Lin. Plenoptic Video Generation. *arXiv:2601.05239*, 2026. 3

\[24\] Xinhang Gao, Junlin Guan, Shuhan Luo, Wenzhuo Li, Guanghuan Tan, and Jiacheng Wang. MemCam: Memory- Augmented Camera Control for Consistent Video Generation. In *IJCNN*, 2026. 3

\[25\] Samuel Garcin, Thomas Walker, Steven McDonagh, Tim Pearce, Hakan Bilen, Tianyu He, Kaixin Wang, and Jiang Bian. Beyond Pixel Histories: World Models with Persistent 3D State. In *ICML*, 2026. 3

\[26\] Gonzalo Gomez-Nogales, Yicong Hong, Chongjian Ge, Peiye Zhuang, Marc Comino-Trinidad, Dan Casas, and Yi Zhou. Coarse-to-Real: Generative Rendering for Populated Dynamic Scenes. *arXiv:2601.22301*, 2026. 2, 3

\[27\] Gonzalo G ́omez-Nogales, Daohan Lu, Peiye Zhuang, Tinghui Zhou, and Yi Zhou. Pair-Free Coarse-to-Real Video Generation via Real-to-Coarse Image Supervision. *arXiv:2610.28954*, 2026. 3

\[28\] Yanjun Guo, Zhengqiang Zhang, Pengfei Wang, Xinyue Liang, Zhiyuan Ma, and Lei Zhang. Memorize When Needed: Decoupled Memory Control for Spatially Consistent Long-Horizon Video Generation. *arXiv:2604.18215*, 2026. 3

\[29\] Yuze He, Bin Tan, Zelin Gao, Yujun Shen, Yong-Jin Liu, Nan Xue, and Yinghao Xu. Persistent Planar Memory for Video World Models. *arXiv:2610.23795*, 2026. 3

\[30\] Yicong Hong, Yiqun Mei, Chongjian Ge, Yiran Xu, Yang Zhou, Sai Bi, Yannick Hold-Geoffroy, Mike Roberts, Matthew Fisher, Eli Shechtman, et al. RELIC: Interactive Video World Model with Long-Horizon Memory. *arXiv:2512.04040*, 2025. 3

\[31\] JiaKui Hu, Tailai Chen, Yuqi Pan, Xuerui Qiu, Jialun Liu, Xiao Cao, Zhenxin Zhu, Guang Chen, Hangjun Ye, Bing Wang, et al. Learning to Retrieve: Internalizing Memory Retrieval for Video World Models. *arXiv:2610.11444*, 2026. 3

\[32\] Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A Ross, Cordelia Schmid, and Alireza Fathi. SceneCraft: An LLM Agent for Synthesizing 3D Scenes as Blender Code. In *ICML*, 2024. 2

\[33\] Junchao Huang, Xinting Hu, Boyao Han, Shaoshuai Shi, Zhuotao Tian, Tianyu He, and Li Jiang. Memory Forcing: Spatio-Temporal Memory for Consistent Scene Generation on Minecraft. *arXiv:2510.03198*, 2025. 3

\[34\] Kaiyi Huang, Yukun Huang, Yu Li, Jianhong Bai, Xintao Wang, Zinan Lin, Xuefei Ning, Jiwen Yu, Yu Wang, and Xihui Liu. CineScene: Implicit 3D as Effective Scene Representation for Cinematic Video Generation. In *CVPR*, 2026.

\[35\] Tianyu Huang, Wangguandong Zheng, Tengfei Wang, Yuhao Liu, Zhenwei Wang, Junta Wu, Jie Jiang, Hui Li,

Rynson W. H. Lau, Wangmeng Zuo, et al. Voyager: Long-Range and World-Consistent Video Diffusion for Explorable 3D Scene Generation. *arXiv:2506.04225*, 2025.

\[36\] Zheng-Hui Huang, Guixu Lin, Jiacheng Lin, Yi-Chuan Huang, Ruihan Yu, Muyao Niu, Siqi Yang, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, et al. Programmable World Model. *arXiv:2609.10540*, 2026. 3

\[37\] Zheng-Hui Huang, Zhixiang Wang, Jiaming Tan, Ruihan Yu, Yidan Zhang, Bo Zheng, Yu-Lun Liu, Yung-Yu Chuang, and Kaipeng Zhang. Generative World Renderer. *arXiv:2604.02329*, 2026. 3

\[38\] Zeyinzi Jiang, Zhen Han, Chaojie Mao, Jingfeng Zhang, Yulin Pan, and Yu Liu. VACE: All-in-One Video Creation and Editing. In *ICCV*, 2025. 2

\[39\] Minseok Joo, Dogyun Park, Taehoon Lee, Kyujin Lee, and Hyunwoo J. Kim. Retrieve What’s Missing: Coverage- Maximizing Retrieval for Consistent Long Video Generation. *arXiv:2606.02479*, 2026. 2, 3, 6

\[40\] Xuan Ju, Weicai Ye, Quande Liu, Qiulin Wang, Xintao Wang, Pengfei Wan, Di Zhang, Kun Gai, and Qiang Xu.

FullDiT: Video Generative Foundation Models with Multi-modal Control via Full Attention. In *ICCV*, 2025. 2

\[41\] Marius K ̈astingsch ̈afer, Th ́eo Gieruc, Sebastian Bernhard, Dylan Campbell, Eldar Insafutdinov, Eyvaz Najafli, and Thomas Brox. SEED4D: A Synthetic Ego-Exo Dynamic 4D Data Generator Driving Dataset and Benchmark. In *WACV*, 2025. 3

\[42\] Wayne King, Zeyue Xue, Yuxuan Bian, Jie Huang, Haoran Li, Yaowei Li, Yaofeng Su, Yuming Li, Haoyu Wang, Shiyi Zhang, et al. Echo-Memory: A Controlled Study of Memory in Action World Models. *arXiv:2606.09803*, 2026. 3

\[43\] Weijie Kong, Qi Tian, Zijian Zhang, Rox Min, Zuozhuo Dai, Jin Zhou, Jiangfeng Xiong, Xin Li, Bo Wu, Jianwei Zhang, et al. HunyuanVideo: A Systematic Framework For Large Video Generative Models. *arXiv:2412.03603*, 2024.

\[44\] Kuaishou Technology. Kling AI Officially Launches Next- Generation Kling 4.0, Raising the Bar for Professional`https://ir.kuaishou.` Grade Video Models. com / news - releases / news - release - details/kling- ai- officially- launchesnext-generation-kling-40-raising/, 2026. Official release announcement. 7, 8, 19

\[45\] Jia-Hua Lee, Bor-Jiun Lin, Wei-Fang Sun, and Chun- Yi Lee. EDELINE: Enhancing Memory in Diffusionbased World Models via Linear-Time Sequence Modeling. *arXiv:2502.00466*, 2025. 3

\[46\] Jia Li, Han Yan, Yihang Chen, Siqi Li, Xibin Song, Yifu Wang, Jianfei Cai, Tien-Tsin Wong, and Pan Ji. I3DM: Implicit 3D-aware Memory Retrieval and Injection for Consistent Video Scene Generation. *arXiv:2603.23413*, 2026.

\[47\] Kunyang Li, Mubarak Shah, and Yuzhang Shang. Attend Locally, Remember Linearly: Linear Attention as Cross-Frame Memory for Autoregressive Video Diffusion. *arXiv:2605.16579*, 2026. 3

\[48\] Qirui Li, Xin Zhang, Yabo Chen, Jinkun Hao, Paul L Rosin, Yu-Kun Lai, Haibin Huang, Yin Chen, Ran Yi, and Chi Zhang. CoCode-World: Shared 3D Proxy Representation for Multi-Player World Models. *arXiv:2611.15602*, 2026. 2, 3

\[49\] Runjia Li, Philip Torr, Andrea Vedaldi, and Tomas Jakab. VMem: Consistent Interactive Video Scene Generation with Surfel-Indexed View Memory. In *ICCV*, 2025. 3, 6

\[50\] Yixuan Li, Lihan Jiang, Linning Xu, Yuanbo Xiangli, Zhenzhi Wang, Dahua Lin, and Bo Dai. MatrixCity: A Largescale City Dataset for City-scale Neural Rendering and Beyond. In *ICCV*, 2023. 3

\[51\] Zhiqi Li, Chengrui Dong, Zhenhua Du, Hangning Zhou, Cong Qiu, Hailong Qin, Mu Yang, Dongxu Wei, and Peidong Liu. Walking in the Implicit: Interactive World Exploration via Neural Scene Representation. In *ECCV*, 2026. 3

\[52\] Ruofan Liang, Zan Gojcic, Huan Ling, Jacob Munkberg, Jon Hasselgren, Zhi-Hao Lin, Jun Gao, Alexander Keller, Nandita Vijaykumar, Sanja Fidler, et al. DiffusionRenderer: Neural Inverse and Forward Rendering with Video Diffusion Models. In *CVPR*, 2025. 2

\[53\] Tingting Liao and Guangyi Liu. Streaming Code World `https://github.com/TingtingLiao/` Model. streaming- code- world- model, 2026. GitHub repository. 2

\[54\] Hansen Lillemark, Benhao Huang, Fangneng Zhan, Yilun Du, and T. Anderson Keller. Flow Equivariant World Models: Structured Memory for Dynamic Environments. In *ICML*, 2026. 3

\[55\] Dongyue Lu, Guian Fang, Hur Lim, Yonggang Wu, Yanrong Wang, Hongshan Chen, Shengju Qian, Yue Liao, Wei Chow, Lingdong Kong, et al. Orbia: Do Generated Videos Form a Consistent 3D World? *arXiv:2610.20693*, 2026. 4, 7, 17

\[56\] Sining Lu, Guan Chen, Nam Anh Dinh, Itai Lang, Ari Holtzman, and Rana Hanocka. LL3M: Large Language 3D Modelers. *arXiv:2508.08228*, 2025. 2

\[57\] Yanzuo Lu, Tian Ye, Yitong Li, Shuchen Xue, Haozhe Liu, Song Han, and Enze Xie. StreamRender-H3: Interactive Coding Worlds with Real-time Streaming Diffusion Ren`https://nvlabs.github.io/Sana/Sol-` der. `Engine/StreamRender-H3/`, 2026. Project page. 2, 3

\[58\] Zelong Lv, Sicheng Xu, Jianfeng Xiang, Ruicheng Wang, Yue Dong, Yu Deng, Guangzhong Sun, and Jiaolong Yang. OctWorld: Long-Range World-Consistent Video Generation with Octree-Based 3D Mapping. In *ECCV*, 2026. 3

\[59\] MiniMax. MiniMax H3: An Open Model Breaking the https:// Boundaries Between Tasks and Modalities. `www.minimax.io/blog/minimax-h3`, 2026. Official technical blog. 6, 7, 8, 16, 19, 20, 22 `https://github.`

\[60\] ModelScope. DiffSynth-Studio. com / modelscope / DiffSynth - Studio, 2026. GitHub repository. 8, 20

\[61\] MogoAI. Magpie Lite. `https://huggingface.co/` `datasets/MogoAI/Magpie_lite`, 2026. 2, 3

\[62\] NVIDIA, Hassan Abu Alhaija, Jose Alvarez, Maciej Bala,

Tiffany Cai, Tianshi Cao, Liz Cha, Joshua Chen, Mike Chen, Francesco Ferroni, et al. Cosmos-Transfer1: Conditional World Generation with Adaptive Multimodal Control. *arXiv:2503.14492*, 2025. 2

\[63\] NVIDIA, Anis Ahmad, Jon Allen, Malik Aqeel Anwar, Jesse Archer, Maciej Bala, Piotr Barejko, Aarti Basant, Dan Blick, Taras Bolzhelarskyi, et al. Interactive World Simulation with Cosmos for Physical AI. *arXiv:2611.06627*, 2026. 3

\[64\] OpenAI. GPT-6 Astra: A new generation of intelligence.

`https://openai.com/index/gpt-6-astra/`, 2026. 2

\[65\] Maxime Oquab, Timoth ́ee Darcet, Th ́eo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, et al. DINOv2: Learning Robust Visual Features without Supervision. *arXiv:2304.07193*, 2023. 8, 17

\[66\] Yuta Oshima, Yusuke Iwasawa, Masahiro Suzuki, Yutaka Matsuo, and Hiroki Furuta. WorldPack: Dynamic Frame Compression for Long-context Video World Modeling. *TMLR*, 2026. 3

\[67\] Jack Parker-Holder and Shlomi Fruchter. Genie 3: A new frontier for world models. `https://deepmind.` google / blog / genie - 3 - a - new - frontier - for-world-models/, 2025. Google DeepMind technical blog. 2

\[68\] Manthan Patel, Fan Yang, Yuheng Qiu, Cesar Cadena, Sebastian Scherer, Marco Hutter, and Wenshan Wang. Tartan- Ground: A Large-Scale Dataset for Ground Robot Perception and Navigation. In *IROS*, 2025. 3

\[69\] Zhan Peng, Jie Ma, Huiqiang Sun, Chong Gao, Zhijie Xue, Zhiyu Pan, Zhiguo Cao, Jun Liang, and Jing Li. Compression and Retrieval: Implicit Memory Retrieval for Video World Models. *arXiv:2606.23105*, 2026. 3

\[70\] Ryan Po, Yotam Nitzan, Richard Zhang, Berlin Chen, Tri Dao, Eli Shechtman, Gordon Wetzstein, and Xun Huang. Long-Context State-Space Video World Models. In *ICCV*, 2025. 3

\[71\] Xuanchi Ren, Tianchang Shen, Jiahui Huang, Huan Ling, Yifan Lu, Merlin Nimier-David, Thomas M ̈uller, Alexander Keller, Sanja Fidler, and Jun Gao. GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control. In *CVPR*, 2025. 3

\[72\] Nedko Savov, Naser Kazemi, Deheng Zhang, Danda Pani Paudel, Xi Wang, and Luc Van Gool. StateSpaceDiffuser: Bringing Long Context to Diffusion World Models. In *NeurIPS*, 2025. 3

\[73\] Junyoung Seo, Hyunwook Choi, Minkyung Kwon, Jinhyeok Choi, Siyoon Jin, Gayoung Lee, Junho Kim, Joung- Bin Lee, Geonmo Gu, Dongyoon Han, et al. Grounding World Simulation Models in a Real-World Metropolis. *arXiv:2603.15583*, 2026. 3

\[74\] Tianchang Shen, Sherwin Bahmani, Kai He, Sangeetha Grama Srinivasan, Tianshi Cao, Jiawei Ren, Ruilong Li, Zian Wang, Nicholas Sharp, Zan Gojcic, et al. Lyra 2.0: Explorable Generative 3D Worlds. *arXiv:2604.13036*, 2026. 2, 3, 6

\[75\] Jack Wei Lun Shi, Kaichen Zhou, Haoyu Chen, Yufeng Weng, Keane Ong, Ruojin Cai, Hang Hua, Justin K. W. Yeoh, and Mengyu Wang. Honeycomb: Constant-Size Scene Memory Representation for Video World Models. *arXiv:2609.37690*, 2026. 3

\[76\] Wenqiang Sun, Haiyu Zhang, Haoyuan Wang, Junta Wu, Zehan Wang, Zhenwei Wang, Yunhong Wang, Jun Zhang, Tengfei Wang, and Chunchao Guo. WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling. In *ICML*, 2026. 2, 3, 4

\[77\] Song Tang, Kaiyong Zhao, Lei Wang, Yuliang Li, Xuebo Liu, Junyi Zou, Qiang Wang, and Xiaowen Chu. UnrealLLM: Towards Highly Controllable and Interactable 3D Scene Generation by LLM-powered Procedural Content Generation. In *Findings of ACL*, 2025. 2

\[78\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and Advanced Large-Scale Video Generative Models. *arXiv:2503.20314*, 2025. 2, 16

\[79\] Zichen Wan, Tianyu Huang, Fan Li, Kai Wang, Hongzhi Zhang, and Wangmeng Zuo. Totem: Object-Centric

3D Memory for World-Consistent Video Generation. *arXiv:2610.15807*, 2026. 3

\[80\] Haoyu Wang, Songchun Zhang, Haoran Li, Haoyang Huang, Zeyue Xue, and Nan Duan. Building Pre-training Data for World Models: An Unreal Engine- Based Pipeline for Action-Conditioned Video Generation. *arXiv:2609.03557*, 2026. 3

\[81\] Jiahao Wang, Luoxin Ye, TaiMing Lu, Junfei Xiao, Jiahan Zhang, Yuxiang Guo, Xijun Liu, Rama Chellappa, Cheng Peng, Alan Yuille, et al. EvoWorld: Evolving Panoramic World Generation with Explicit 3D Memory. *arXiv:2510.01183*, 2025. 3

\[82\] Ruicheng Wang, Sicheng Xu, Yue Dong, Yu Deng, Jianfeng Xiang, Zelong Lv, Guangzhong Sun, Xin Tong, and Jiaolong Yang. MoGe-2: Accurate Monocular Geometry with Metric Scale and Sharp Details. In *NeurIPS*, 2025. 20, 21

\[83\] Wenshan Wang, Delong Zhu, Xiangwei Wang, Yaoyu Hu, Yuheng Qiu, Chen Wang, Yafei Hu, Ashish Kapoor, and Sebastian Scherer. TartanAir: A Dataset to Push the Limits of Visual SLAM. In *IROS*, 2020. 3

\[84\] Weijie Wang, Haoyu Zhao, Yifan Yang, Feng Chen, Zeyu Zhang, Yefei He, Zicheng Duan, Donny Y. Chen, Yuqing Yang, and Bohan Zhuang. Latent Spatial Memory for Video World Models. *arXiv:2606.09828*, 2026. 3

\[85\] Ziming Wang, Chuyue Gong, Hongliang Cao, Jingmin Zhu, Chutian Wang, Yuheng He, and Xiuyu Li. Old Is Not False: Valid-Time Memory for Interactive Video World Models. *arXiv:2611.00758*, 2026. 3

\[86\] Zun Wang, Han Lin, Jaehong Yoon, Jaemin Cho, Yue Zhang, and Mohit Bansal. AnchorWeave: World- Consistent Video Generation with Retrieved Local Spatial Memories. In *ECCV*, 2026. 3, 6

\[87\] Zile Wang, Zexiang Liu, Jiaxing Li, Kaichen Huang, Baixin Xu, Fei Kang, Mengyin An, Peiyu Wang, Biao Jiang, Yichen Wei, et al. Matrix-Game 3.0: Real-Time and

Streaming Interactive World Model with Long-Horizon Memory. *arXiv:2604.08995*, 2026. 3

\[88\] Zhengxuan Wei, Xu Guo, Xinghui Li, Xunzhi Xiang, Min Wei, Yiran Zhu, Qiulin Wang, Xintao Wang, Pengfei Wan, Xiangwang Hou, et al. Geometry-Aware Implicit Memory for Video World Models. *arXiv:2606.02436*, 2026. 3, 6

\[89\] Haoyu Wu, Diankun Wu, Tianyu He, Junliang Guo, Yang Ye, Yueqi Duan, and Jiang Bian. Geometry Forcing: Marrying Video Diffusion and 3D Representation for Consistent World Modeling. In *ICLR*, 2026.

\[90\] Junyi Wu, Zekun Li, Chenhongyi Yang, Chen Guo, Lingchen Yang, Yongan Zhang, Xinyi Zhang, Hongbing Hu, Bartek Rymkowski, Srinath Sridhar, et al. World-T3: Test-Time Training as Persistent Memory for Real-Time Video World Models. *arXiv:2610.17434*, 2026.

\[91\] Ruiqi Wu, Xuanhua He, Meng Cheng, Tianyu Yang, Yong Zhang, Zhuoliang Kang, Xunliang Cai, Xiaoming Wei, Chunle Guo, Chongyi Li, et al. Infinite-World: Scaling Interactive World Models to 1000-Frame Horizons via Pose- Free Hierarchical Memory. In *ICML*, 2026. 3

\[92\] Tong Wu, Shuai Yang, Ryan Po, Yinghao Xu, Ziwei Liu, Dahua Lin, and Gordon Wetzstein. Video World Models with Long-term Spatial Memory. In *NeurIPS*, 2025. 3 \[93\] Xiaofei Wu, Guozhen Zhang, Zhiyong Xu, Yuan Zhou, Qinglin Lu, and Xuming He. Pack and Force Your Memory: Long-form and Consistent Video Generation. *arXiv:2510.01784*, 2025. 3 \[94\] Xindi Wu, Sven Elflein, James Lucas, Olga Russakovsky, Laura Leal-Taix ́e, Despoina Paschalidou, Jonathan Lorraine, and Aljoˇsa Oˇsep. Addressable Memory for Video World Models. *arXiv:2608.07408*, 2026. 3 \[95\] Ji Xia, Tingting Liao, Xuezhi Liang, Hao Li, and Guangyi Liu. LOCI: Spatial Linear Memory for Streaming World Models. *arXiv:2609.40222*, 2026. 3 \[96\] Chendong Xiang, Jiajun Liu, Jintao Zhang, Xiao Yang, Zhengwei Fang, Shizun Wang, Zijun Wang, Yingtian Zou, Hang Su, and Jun Zhu. Geometry-Aware Rotary Position Embedding for Consistent Video World Model. *arXiv:2602.07854*, 2026. 2, 3 \[97\] Zeqi Xiao, Yushi Lan, Yifan Zhou, Wenqi Ouyang, Shuai Yang, Yanhong Zeng, and Xingang Pan. WorldMem: Long-term Consistent World Simulation with Memory. In *NeurIPS*, 2025. 3, 6 \[98\] Hongli Xu, Weilong Yan, Anbang Wang, Chunyu Zou, Siyu Hong, and Jingwei Huang. Proxy2World: Learning to Generate Worlds From Lightweight Proxies without Seeing Them. *arXiv:2609.35023*, 2026. 3 \[99\] Tianxing Xu, Zixuan Wang, Guangyuan Wang, Li Hu, Zhongyi Zhang, Peng Zhang, Bang Zhang, and Songhai Zhang. UCM: Unified Modeling of Camera Control and Memory with Time-aware Positional Encoding Warping for World Models. In *SIGGRAPH*, 2026. 3

\[100\] Xiaojie Xu, Zhengyuan Lin, Runyi Li, Yihao Liu, Kaipeng Zhang, and Yongtao Ge. WorldRover: A Scalable Synthetic Video Data Engine for World Exploration with Rich Annotations. *arXiv:2608.15659*, 2026. 2, 3, 4, 5

\[101\] Zhufeng Xu, Henglei Lv, Bailin Deng, Yikang Ding, Xiaoqiang Liu, Guoxin Zhang, Hongbo Fu, and Lin Gao. GLIMPSE: Global-Local Indexing with Multi-Precision Spectral Encoding for Explorable Video World Models. *arXiv:2610.13706*, 2026. 3

\[102\] Zesong Yang, Weikai Chen, Liyuan Cui, Lutao Jiang, Runze Zhang, Yingda Yin, Xiaoyang Huang, Kai Yan, Keyang Luo, Wangguandong Zheng, et al. Geometry as Address: Routing Attention to Visual Memory for Long-Horizon Camera-Controlled Video Generation. *arXiv:2609.34722*, 2026.

\[103\] Zhenhao Yang, Xiaoshi Wu, Zhengyao Lv, Xiaoyu Shi, Xintao Wang, Pengfei Wan, Kun Gai, and Kwan-Yee K. Wong. DecMem: Towards Minute-Long Consistent World Generation with Decoupled Memory. *arXiv:2605.31336*, 2026. 3

\[104\] Jingwen Ye, Yuze He, Yanning Zhou, Yiqin Zhu, Kaiwen Xiao, Yong-Jin Liu, Wei Yang, and Xiao Han. PrimitiveAnything: Human-Crafted 3D Primitive Assembly In *SIG-* Generation with Auto-Regressive Transformer. *GRAPH*, 2025. 2, 4, 5

\[105\] Yixuan Ye, Xuanyu Lu, Yuxin Jiang, Yuchao Gu, Rui Zhao, Qiwei Liang, Jiachun Pan, Fengda Zhang, Weijia Wu, and Alex Jinpeng Wang. MIND: Benchmarking Memory Consistency and Action Control in World Models. *arXiv:2602.08025*, 2026. 2, 3, 5

\[106\] Yuanyang Yin, Gongxuan Wang, Yifan Zhan, Chuanhao Li, Kaipeng Zhang, and Feng Zhao. Alaya- EVOKE: From Linear-Scaling Supervision to Endless World. *arXiv:2608.13546*, 2026. 3

\[107\] Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as Memory: Scene-Consistent Interactive Long Video Generation with Memory Retrieval. In *SIGGRAPH Asia*, 2025. 2, 3, 4, 5, 6, 20, 21

\[108\] Jiwen Yu, Jianxiong Gao, Jianhong Bai, Yiran Qin, Kaiyi Huang, Quande Liu, Xintao Wang, Pengfei Wan, Kun Gai, and Xihui Liu. MemLearner: Learning to Query Context Memory for Video World Models. In *ECCV*, 2026. 3

\[109\] Sihyun Yu, Meera Hahn, Dan Kondratyuk, Jinwoo Shin, Agrim Gupta, Jos ́e Lezama, Irfan Essa, David Ross, and Jonathan Huang. MALT Diffusion: Memory-Augmented Latent Transformers for Any-Length Video Generation. *arXiv:2502.12632*, 2025. 3

\[110\] Wangbo Yu, Jinbo Xing, Li Yuan, Wenbo Hu, Xiaoyu Li, Zhipeng Huang, Xiangjun Gao, Tien-Tsin Wong, Ying Shan, and Yonghong Tian. ViewCrafter: Taming Video Diffusion Models for High-fidelity Novel View Synthesis. *IEEE TPAMI*, 2025. 3

\[111\] Wangbo Yu, Kunhao Liu, Wenbo Hu, Shenghai Yuan, Chaoran Feng, Haiyang Zhou, Yukun Huang, Yiran Wang, Wang Zhao, Yingmin Luo, et al. WorldCrafter: Consistent Video World Model with Implicit 3D-aware Memory. *arXiv:2609.24984*, 2026. 20, 21

\[112\] Wei Yu, Runjia Qian, Yumeng Li, Liquan Wang, Songheng Yin, Sri Siddarth Chakaravarthy P, Dennis Anthony, Yang Ye, Yidi Li, Weiwei Wan, et al. MosaicMem: Hybrid Spatial Memory for Controllable Video World Models.

*arXiv:2603.17117*, 2026. 3

\[113\] Yifei Yu, Xiaoshan Wu, Xinting Hu, Tao Hu, Yangtian Sun, Xiaoyang Lyu, Bo Wang, Lin Ma, Yuewen Ma, Zhongrui Wang, et al. VideoSSM: Autoregressive Long Video Generation with Hybrid State-Space Memory. *arXiv:2512.04519*, 2025. 3

\[114\] Zhengming Yu, Junkun Yuan, Haotian Yang, Gordon Guocheng Qian, Yizhi Wang, Angtian Wang, Yiding Yang, Bo Liu, Xin Li, Wenping Wang, et al. DMAD: Distribution Matching as Adversarial Distillation for Fast Visual Generation. *arXiv:2610.02188*, 2026. 8, 20, 22

\[115\] Zheng Zeng, Marco Salvi, Lifan Wu, Jan Nov ́ak, Daqi Lin, Saeed Hadadan, Yichen Sheng, Robert Pottorff, Shiqiu Liu, Ravi Ramamoorthi, et al. RGBX-Next: Towards Realistic Generative Rendering from G-Buffers. *arXiv:2608.13929*, 2026. 2

\[116\] Xiaohua Zhai, Basil Mustafa, Alexander Kolesnikov, and Lucas Beyer. Sigmoid Loss for Language Image Pre- Training. In *ICCV*, 2023. 8, 17

\[117\] Xiaoyu Zhan, Xinyu Wang, Xiaohong Zhang, Huanjie Zhu, Tengjiao Sun, Pengcheng Fang, Jiaxing Yu, Yanwen Guo,

and Dongjie Fu. Magpie: Real-Time World Renderer for Interactive Games. *arXiv:2608.27168*, 2026. 2, 3, 5

\[118\] Jianhui Zhang, Zuyao Lin, Pengxin Xu, Jingdong Wang, and Xingyu Chen. 4LC: 4D Latent Cache for Efficient Conditioning in Dynamic World Modeling. *arXiv:2610.17625*, 2026. 3

\[119\] Jihai Zhang, Runjia Qian, Kaiqin Kong, Biao Jiang, Puyi Wang, Siru Chen, Tianle Li, Guanjie Chen, Junyi Wu, Chubin Chen, et al. Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds. *arXiv:2610.27999*, 2026. 2, 3

\[120\] Lvmin Zhang, Shengqu Cai, Muyang Li, Gordon Wetzstein, and Maneesh Agrawala. Frame Context Packing and Drift Prevention in Next-Frame-Prediction Video Diffusion Models. In *NeurIPS*, 2025. 3

\[121\] Lvmin Zhang, Shengqu Cai, Muyang Li, Chong Zeng, Beijia Lu, Anyi Rao, Song Han, Gordon Wetzstein, and Maneesh Agrawala. TinyHistory: Lightweight Video History Embeddings via Two-Stage Context Learning. *arXiv:2512.23851*, 2025. 3

\[122\] Richard Zhang, Phillip Isola, Alexei A. Efros, Eli Shechtman, and Oliver Wang. The Unreasonable Effectiveness of Deep Features as a Perceptual Metric. In *CVPR*, 2018. 8,

\[123\] Yisu Zhang, Chenjie Cao, Tengfei Wang, Xuhui Zuo, Junta Wu, Jianke Zhu, and Chunchao Guo. WorldStereo: Bridging Camera-Guided Video Generation and Scene Reconstruction via 3D Geometric Memories. *arXiv:2603.02049*, 2026. 3

\[124\] Jinjing Zhao, Fangyun Wei, Zhening Liu, Hongyang Zhang, Chang Xu, and Yan Lu. Spatia: Video Generation with Updatable Spatial Memory. In *CVPR*, 2026. 3

\[125\] Fangwei Zhong, Kui Wu, Churan Wang, Hao Chen, Hai Ci, Zhoujun Li, and Yizhou Wang. UnrealZoo: Enriching Photo-realistic Virtual Worlds for Embodied AI. In *ICCV*, 2025. 3

\[126\] Tianrui Zhu, Shiyi Zhang, Zhirui Sun, Jingqi Tian, and Yansong Tang. Memorize-and-Generate: Towards Long-Term Consistency in Real-Time Video Generation. *arXiv:2512.18741*, 2025. 3

**WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned** **World Modeling**

Supplementary Material

## Contents

## A. Data Engine Details

A.1. Asset Proxies and Scene Assembly . . . . .

A.2. Trajectory Planning and Execution . . . . . .

A.3. Synchronized Rendering . . . . . . . . . . .

A.4. Visual Quality Filtering . . . . . . . . . . .

A.5. Clip Extraction and Structured Prompts . . .

A.6. Trajectory-Level Distributions . . . . . . . .

A.7. Data production orchestration. . . . . . . . .

**B. Benchmark Details** **16** B.1. Revisit Event Construction . . . . . . . . . . 16 B.2. Generation and Scoring . . . . . . . . . . . 16 B.3. Benchmark Composition . . . . . . . . . . .

**C. Model Implementation Details** **19** C.1. Training Conditions . . . . . . . . . . . . . 19 C.2. Visibility Test for Training References . . . . 19 C.3. Commercial Baseline Inference . . . . . . . 19

**D. Additional Quantitative Results** **19**

## E. Ablation Studies

E.1. Memory Retrieval Strategies . . . . . . . . . 20

E.2. Task Adaptation and Memory Conditioning . 21

E.3. Multi-Detail Proxy Training . . . . . . . . . 22

## A. Data Engine Details

**A.1. Asset Proxies and Scene Assembly**

For each placed asset, the modeling agent inspects the orig-

inal mesh, its local bounds, and matched reference views

of the source appearance, white-box geometry, and mate-

rial slots. The agent uses those views to check the shape

and placement of the proxy parts and then reviews the as-

sembled proxies in the scene, prioritizing floors, walls, and

major occluders. We export one mesh per asset and detail

level in the source asset’s local coordinate frame and apply

the original translation, rotation, and scale of each instance

when assembling the proxy maps. Unreal Engine land-

scapes follow a separate path: we sample terrain heights on

a regular grid and triangulate cells with four valid heights.

All proxy levels share this terrain mesh.

**A.2. Trajectory Planning and Execution**

The planning agent specifies a starting pose, landmarks

to visit, and a target duration. The coding agent imple-

ments this plan as a Python program that controls where

the character walks and when it turns to look. To choose

waypoints, the coding agent inspects a top-down naviga-

tion view alongside a rendering of the same height slice.

It can ask Unreal Engine to connect sparse points across

a hall or specify a direct segment to guide the character

through a doorway. The preview returns the resolved three-

dimensional waypoints, the path length, and the location of

any gaps. The agent adjusts points around a gap and pre-

views the connection again. It then copies the connected

waypoints into a follow call inside a recording block. In the original scene, Unreal Engine’s path-following

and character-movement components use capsule collision,

floor following, and step-up behavior to move the character

along the authored route. The camera tracks a point ahead

on the route with bounded angular velocity and accelera-

tion to limit abrupt viewpoint changes. After execution,

the agent inspects the recorded trail and sampled camera

frames. If a walk is interrupted, the recorded endpoint and

heading help it identify which waypoints to edit before re-

running the program. In the castle traversal in Figure 4, two

attempts failed on the descent. The agent widened the turns

at the landing and on the broad stairs, and the next run com-

pleted the route. The code below is an example of using scripts to perform

trajectory planning.

with recording():

# Walk to each (x, y, z) in meters.

follow(\[

# ... earlier waypoints ... (-53.96, -9.88, 12.443828125), (-52.36, -11.46, 12.443828125), (-51.88, -2.5, 12.443828125),

\])

# Turn in place over 3.5 seconds.

# Relative yaw +80 deg, pitch +2 deg.

act(3.5, move="", look=(80, 2))

**A.3. Synchronized Rendering**

We render synchronized clips in multiple modalities by re-

playing each recorded camera path in the original map and

in every proxy map. From the original scene, we export the

game-engine RGB, which serves as the target, together with

Figure S1. **Human map filtering interface.** Each map card presents reference images and the five rating options. The highlighted option

shows the saved human rating.

metric depth, surface normals, optical flow, and the material

G-buffers albedo, roughness, and metallic. Proxies are ren-

dered as white-box videos with a uniform matte white ma-

terial and as colored videos with flat part colors. Both use

neutral lighting with fixed exposure and no dynamic global

illumination, and effects such as fog, atmosphere, particles,

and decals are disabled, so that the proxy videos show only

geometry and, for the colored variant, coarse color regions.

We also render metric depth for every proxy level. All

passes share frame indices, camera poses, and projection

matrices. We recover pixel intrinsics from the evaluated

projection matrix and express camera poses as camera-to-

world transforms with OpenCV camera axes (right, down,

and forward) and translations in meters. Depth stores the

metric distance along the camera’s forward axis, with zero

reserved for background and invalid pixels.

**A.4. Visual Quality Filtering**

For map-level filtering, we first select representative views

of each map using an asset-density heuristic. Then review-

ers inspect reference images and assign a rating from 1 to 5

using the graphical user interface shown in Figure S1. We

retain maps rated 3 or higher. Rendered frames still contain potential failures. For ex-

ample, missing structures or spurious occluders in a proxy

may break the correspondence between condition and tar-

get, while camera clipping or a stuck camera may produce

unusable motion. An inspection agent compares original

RGB and white-box frames at matching frame indices and

marks intervals that fail any of three checks: *structural in-*

*tegrity*, whether the proxy preserves the scene’s main struc-

tures at the intended level of abstraction; *trajectory viabil-*

*ity*, whether the camera moves without clipping or getting

stuck; and *visual usability*, whether the view is not domi-

nated by occluders or nearby walls. We discard the invalid

intervals and retain the clean portions of each trajectory.

When filtering retains clean intervals, we extend each lo-

calized severe defect by 12 frames on either side, clip the

interval to the trajectory bounds, and discard the union of

the extended intervals. This margin corresponds to 0.5 s

at 24 FPS. Pervasive defects such as missing floors or cor-

rupted renders can disqualify the entire trajectory.

**A.5. Clip Extraction and Structured Prompts**

Recent work \[59, 78\] highlights the role of captioning

and prompt design in controllable video generation. We

therefore annotate each clip with a high-quality structured

prompt. Following MiniMax H3 \[59\], we use a template

to describe the conditioning inputs and their roles. The

stored prompt uses subject definitions to iden-

tify inputs, summary to state the generation task, and

retention analysis to specify how input attributes

carry over to the target. The detailed description

field incorporates the visual caption and can also refer to Tags such as \<Video 1\> and

the conditioning inputs.

\<Picture k\> refer to the proxy video and memory refer-

ences, respectively. We use the same prompt structure dur-

ing training and inference, so that inference prompts stay

close to the training distribution \[78\]. A captioning agent uses sampled target RGB frames and

recorded camera actions to describe the opening view, cam-

era motion, and closing view. The caption contains visible

objects, materials, colors, lighting, and readable text. For

the 158-frame training configuration, each retained interval

is split into consecutive, non-overlapping windows starting

at its first frame. A remaining segment shorter than 158

frames is dropped. Our annotations also include memory references and

their temporal relationships to the target clip. We use proxy

depth and recorded camera poses to reproject surfaces from

sampled target frames into earlier frames, checking depth

consistency to measure geometric co-visibility. Figure 6 (a)

illustrates how sparse history-point projections can under-

estimate target coverage and reverse reference rankings in

a constructed scene. Among earlier frames that precede the

clip by a fixed margin, we greedily select references that

cover the most target surface not yet covered and retrieve

the corresponding original RGB frames. For the timed

prompt variant, retention analysis specifies when

each reference’s content reappears in the target clip, based

on the co-visible intervals. Figure S2 shows how a recorded

prompt uses three earlier RGB views to maintain appear-

ance as the camera revisits the scene.

**A.6. Trajectory-Level Distributions**

Figure S3 summarizes all 4,110 retained trajectories. Af-

ter removing caption wrappers and conditioning tags, we

count the words in each retained window’s visual caption

and take the median across windows for each trajectory. For

motion, we measure displacement and yaw in steps of up to

12 frames within each contiguous retained span. We project

horizontal displacements onto the camera heading and right

axes and measure elevation along the world vertical. We

keep projected components with speed at least 0.20 m/s and

magnitude at least 34% of the planar displacement for hor-

izontal motion or 20% of the 3D displacement for vertical

motion. A direction is dominant when its retained projected

distance reaches 0.75 m and 15% of the total sampled travel

after speed filtering. For yaw, changes of at least 15◦/s con-

tribute to the accumulated rotation for each direction, which

is classified as substantial at 30◦.

**A.7. Data production orchestration.**

We use a Python-based task queue to coordinate production

across maps (Figure S4). The batch specifies which tasks

depend on one another, and workers claim ready tasks on

their assigned routes. Task dependencies exist in various

stages. For example, for each map, the rendering task be-

comes eligible only after proxy construction and trajectory

recording both succeed. The task queue handles this task

dependency internally and orchestrates the data production

in a flexible and elastic manner.

## B. Benchmark Details

**B.1. Revisit Event Construction**

Using the memory support in Equation (1), a revisit event

on trajectory τ is the quadruple e = (τ, tH, tR, S) with

nonempty S. A surface that briefly reappears during the ab-

sence interval J drops out of S, while the rest of the event

remains valid. The transition margin δ gives the camera

time to leave after H and to return before R. Without this

margin, surfaces still visible immediately after H would be

excluded, leaving only slivers at the image border.

**B.2. Generation and Scoring**

To keep a model from hacking self-consistency with over-

smoothed, simple textures, every model receives the real

first frame I0 of each clip, taken at time t0, and afterwards

draws only on its own generated history. Each clip starts

shortly before the history frame H, so that every model

generates H from nearly the same style real appearance, be-

fore long-horizon degradation sets in, which keeps the com-

parison fair. To prevent leakage from the input first frame,

**\<Picture 1\>**

## Historical RGB

## Target RGB

## White-box proxy

**\<Video 1\>**

## subject\_definitions

**\<Video 1\>** is an untextured grey rendering of the scene and

the main character, from the same camera as the target

video, giving the layout of the scene, the character's pose

and motion, and the camera of every frame. ...

## summary

\[reference generation\] For the restoration of consistent scene

appearance on returns to earlier areas, with the target video

matching the frame-by-frame geometry and camera motion

of **\<Video 1\>**, historical visual memory from **\<Picture 1\>**,

**\<Picture 2\>**, **\<Picture 3\>** is recalled.

## retention\_analysis

... **\<Picture 1\>**: partially\_preserved - When using the

historical visual memory in **\<Picture 1\>** for corresponding

structures that reappear along **\<Video 1\>**, preserve

consistency in surface materials, colors, and lighting instead

of reproducing its historical camera pose. ...

**\<Picture 3\>**

**\<Picture 2\>**

## detailed\_description

\[Shot 1\] Drawing grounding from the historical scene as it is

held in memory from **\<Picture 1\>**, **\<Picture 2\>**, **\<Picture 3\>**,

3D CG, cinematic first-person POV shot frames a sunlit canal

on the left side of the frame and a cobblestone quay

extending ahead on the right. ... **A blue parking sign**

reading "P", black ornamental lamps, leafy trees, and a

rounded stone bollard line the near bank. ...

... The camera tracks forward and pans left with large

amplitude, bringing the **opposite facades** squarely across

the water as parking and triangular warning signs slide

through the foreground. ...

... The view finishes beside a gray plaster building on the left

side of the frame, with white-framed windows and a **large**

**arched entrance**; a red hydrant, orange-and-white cones,

and stacked wooden pallets crowd the cobbled foreground.

...

Figure S2. **Structured training prompt.** Each column pairs a historical RGB observation with a target view of the same landmark for

illustration. From left to right, the camera passes a parking sign, turns toward the red-brick facade across the canal, and returns to an arched

entrance. The bottom row shows the white-box proxy (\<Video 1\>) at the same camera poses as the target RGB.

we remove surfaces visible in I0 from the memory support,

S ←S \\F(t0), so the model must recall the generated new

content from H. We compute occlusion-aware patch corre-

spondences between H and R from the proxy geometry and

recorded cameras. The correspondences within the memory

support S form a fixed set C of patch pairs (a, b), with a in

H and b in R, on which we evaluate each model. Follow-

ing Orbia \[55\], we compare DINOv2 features \[65\] fH and

fR of the generated frames and take the best match within

a one-patch neighborhood N:

![Equation 3](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/eq-03.png)

We define the backward score s←symmetrically over N(a)

and report the mean s = (s→+ s←)/2. The neighborhood

tolerates small misalignment between the generated content

and the proxy geometry. We also report SigLIP \[116\] sim-

ilarity on C. Besides this cross-view memory consistency,

## (a) Scene distribution

**4,110**

trajectories

Historical 27.7%

Urban street 12.0%

Nature 14.4%

Commercial & civic 9.0%

Industrial / transport 13.4%

Residential 7.3%

Science fiction 12.9%

Fantasy 3.3%

## (b) Caption length

Median 167 words

20%

10%

0%

Median caption length per trajectory (words)

## (c) Camera translation

Forward 21.6% Forward + left 20.0% Forward + right 18.2% Forward + left + right 16.9% Forward + backward + left + right 9.2% Forward + backward + left 5.5% Forward + backward + right 4.6% 4.1% Other combinations

**(d) Camera yaw**

Both directions 71.8%

Right only 15.1%

Left only 11.9%

No substantial yaw 1.2%

Figure S3. **Trajectory-level statistics for World Render.** (a) The inner ring groups trajectories by environment, and the outer ring breaks

each environment down by scene category. The legend gives each category’s share of all retained trajectories. (b) Distribution of median

caption length across the retained windows of each trajectory. (c) Dominant camera translation directions and (d) substantial yaw directions

are derived from recorded camera poses over the retained spans.

## Worker pool Batch Task queue

## submitter

Worker 1 Worker 2

Submit tasks

Dependency  A → B

Claim

Return A

## Run A

Report success

## B ready

Claim

Return B

Figure S4. **Data production orchestration.** The submitted de-

pendency A →B requires A to succeed before B can be claimed.

Here, one worker completes A and another claims B.

we also evaluate appearance consistency when the camera

returns to exactly the same pose. We construct such revisits

by playing a trajectory segment forward and then in reverse,

so that each frame has a mirrored frame with the same cam-

era; the proxies and cameras follow the same frame map-

ping. Each model generates the full sequence under the

same protocol, and we compare its own generated frames

at fixed mirrored pairs over the full frame with PSNR and

LPIPS \[122\], together with DINOv2 and SigLIP similar-

ity between patches at the same position, without neighbor-

hood matching. For PSNR, we average the MSE over the

pairs of a trajectory before converting it to decibels.

**B.3. Benchmark Composition**

We search 119 held-out trajectories from 14 maps with

δ = 2 s and keep events with ∆≥7 s and at least 256

patches of R in S, which yields 468 candidate events from

76 trajectories in 11 maps. We group events by absence

duration ∆into short \[7, 15) s, middle \[15, 30) s, and long

(≥30 s) tiers, and select one event per trajectory, favoring

larger memory supports under per-tier quotas and a per-map

cap. After excluding one event from the initial selection, the

benchmark contains 55 events (29 short, 20 middle, 6 long)

from 11 maps, with 20 min 27 s of video and absence dura-

tions from 7 to 76 s. We average scores with equal weight

per event and report each tier separately. For same-pose re-

visits, we select by visual inspection 12 trajectories from 9

maps, at most two per map. Each plays 217 consecutive

frames forward and the preceding 216 frames in reverse,

which gives an 18 s sequence in which frames t and 432 −t

share the same camera, and we score 12 fixed pairs per tra-

jectory separated by 12 to 16 s. Because the scored region is

the full frame and may include content that stays in view be-

tween the paired frames, we report these revisits separately

from the 55 events.

## C. Model Implementation Details

**C.1. Training Conditions**

The model in Section 6 uses a 158-frame proxy clip at

1344 × 768 and 24 FPS as video conditioning. Its training

target is the original RGB at the same frame indices. The

prompt incorporates a visual caption of the target clip and

identifies the proxy and any reference images by tag. We

also retain windows for which the retrieval finds no usable

historical references.

**C.2. Visibility Test for Training References**

For the coarse-proxy training configuration, we sample tar-

get frames every 12 frames from the start of the window

and include its last frame. We sample their positive, finite

depth values on a 32-pixel grid and unproject the sampled

pixels into 3D. For a window starting at frame s, eligible

historical frames lie on a 12-frame grid anchored at the start

of the trajectory and satisfy h \< s −24. In each candidate

frame h, a point must project inside the image in front of

the camera, at a pixel with valid proxy depth dh. We count

the point as visible if its projected depth zh satisfies

![Equation 4](assets/worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693/eq-04.png)

Coverage counts samples across the target frames, so a sur-

face observed in multiple target frames can contribute mul-

tiple samples. When the clip’s original first frame is sup-

plied as a condition, we mark the samples visible in that

frame as covered before selecting historical references. The

historical references then prioritize surfaces the opening

view does not show.

**C.3. Commercial Baseline Inference**

All baseline models are supplied with the same white-box

proxy video as our model, including the commercial base-

line models. For each 5 s chunk, we pass the matching seg-

ment as a reference video and prompt the model to follow its

camera motion and coarse scene layout. We pair the chunk

caption with the shared first frame for the first chunk and

the previous chunk’s final generated frame thereafter.

Table S1. **Additional quantitative comparison on video quality,**

**temporal stability, and proxy alignment.** Case-averaged scores

over all 55 cross-view revisit events for all commercial and open-

source baselines in Table 2. Bold and underline mark the best and

second-best results in each column.

## Perceptual

## Temporal & Alignment

**Aesth.**↑**Imag.**↑**BG Cons.**↑**Flicker**↓**Track**↓

**Method**

*Commercial models*

Seedance 2.5 \[5\] 0.5466 0.5866 0.9305 1.5183 0.3690

Wan 3.0 \[2\] 0.5816 0.6579 0.9277 1.9830 0.4552 **0.6067**

Kling 4.0 \[44\] 0.6788 0.9231 1.5542 0.3554

*Open-source models* **0.9369** **1.3453**

MiniMax H3 \[59\] 0.5470 0.6440 0.3360 **0.3264**

SolarRenderer \[18\] 0.5679 0.6988 0.9256 1.5568

**Ours** **0.7085** 0.5535 0.9199 1.6329 0.3267

Aesthetic quality (**Aesth.**), imaging quality (**Imag.**), background consis-

tency (**BG Cons.**), flow-warp flicker (**Flicker**, 8-bit scale), and CoTracker3

proxy tracking error (**Track**).

## D. Additional Quantitative Results

While Table 2 in the main paper evaluates cross-view re-

visit consistency (bidirectional DINOv2 and reprojected

SigLIP), Table S1 compares all commercial and open-

source baselines on five complementary metrics of percep-

tual video quality, temporal stability, and proxy alignment

over the same 55-event cross-view benchmark.

*aesthetic*

**Metrics.** We evaluate five auxiliary metrics:

*quality* (CLIP ViT-L/14 with LAION aesthetic head, scaled

by 1/10), *imaging quality* (MUSIQ-SPAQ with 512 px

long-edge resizing, scaled by 1/100), *background consis-*

*tency* (CLIP ViT-B/32 similarity across adjacent frames and

relative to each clip’s opening frame), *flow-warp flicker*

(low-pass RGB L1 warp residual on an 8-bit scale over

forward–backward consistent RAFT optical flow across all

adjacent frame pairs, including window boundaries), and

*proxy track error* (diagonal-normalized mean 2D deviation

between offline CoTracker3 tracks on the generated video

and the input white-box proxy). For the three clip-level

metrics (aesthetic quality, imaging quality, and background

consistency), each video is split into the fewest equal-length

contiguous segments of at most 144 frames at 24 FPS and

aggregated by frame count; all metrics are then averaged

with equal weight per event.

Paired with the revisit gains in Table 2 (+0.1240

**Results.**

DINOv2 and +0.0493 SigLIP over SolarRenderer \[18\]),

Table S1 shows that *Ours* achieves the highest imaging

quality (0.7085 vs. 0.6988 for SolarRenderer and 0.6788

for Kling 4.0 \[44\]) and near-tied best proxy tracking er-

ror (0.3267 vs. 0.3264 for SolarRenderer). All three com-

mercial models exhibit substantially larger proxy tracking

errors—0.3554 for Kling 4.0, 0.3690 for Seedance 2.5 \[5\],

and 0.4552 for Wan 3.0 \[2\]—alongside lower imaging qual- Notably, while both *Ours* and So-

ity (0.5866–0.6788).

larRenderer adhere much more closely to the input proxy

trajectories than the remaining baselines (Track 0.3264–

0.3267 vs. 0.3360–0.4552), neither achieves the highest

scores on generic temporal stability (background consis-

tency and flow-warp flicker), where MiniMax H3 \[59\] and

Seedance 2.5 lead despite higher tracking error and the low-

est revisit scores in Table 2 (0.3734 and 0.4057 DINOv2; cf.

the camera-motion drift in Figure 8). These lower temporal

scores are potentially due to rapid viewpoint changes along

the prescribed camera trajectories: following large camera

motions faithfully makes adjacent-frame appearance match-

ing and optical-flow alignment more challenging than gen-

erating smoother, lower-motion trajectories. On aesthetic

quality, Kling 4.0 (0.6067) and Wan 3.0 (0.5816) rank high-

est, while *Ours* remains competitive (0.5535) and outper-

forms MiniMax H3 (0.5470) and Seedance 2.5 (0.5466).

## E. Ablation Studies

We perform four controlled ablation studies on the 55-event

cross-view revisit benchmark to isolate the contribution

of each component: Table S2 compares memory tracing

against alternative retrieval strategies under a fixed genera-

tor, Table S3 analyzes the internal design factors of memory

tracing, Table S4 evaluates task LoRA adaptation and mem-

ory conditioning, and Table S5 examines multi-detail proxy

training across coarse, medium, and fine white-box inputs.

**E.1. Memory Retrieval Strategies**

**Evaluation protocol.** All retrieval variants in Tables S2

and S3 share the same fine-tuned generator (MiniMax H3

Ref2VA \[59\] with task LoRA trained via DeCFG \[60\] and

4-step DMAD \[114\]), deterministic 4-step Euler sampling

(1344 × 768, 24 FPS), 158-frame overlapping rollout (1-

frame continuation), causal self-rollout history, and struc-

tured prompt template. In each window, memory tracing

sets the per-window reference budget K ∈\[0, 6\] on the

causal 12-frame candidate grid (h \< s −24) after fil-

tering views that add fewer than 30 newly covered target

samples, yielding 546 reference slots across 219 windows

(K = 0 on opening windows). Every baseline selects up to

K frames from the same candidate grid, and prompt reap-

pearance spans are computed from the selected frames un-

der the same proxy visibility criterion (Equation (3)).

**Comparison with retrieval baselines (Table S2).** We

compare memory tracing against five alternative retrieval

strategies:

• *Context-as-Memory retrieval* \[107\] adapts the horizontalplane ray-intersection rule (FOV+Non-adj) over 0.1–30 m

using recorded poses and intrinsics, sampling across consecutive candidate groups up to budget K.

• *Camera FoV overlap* draws 10,000 volume samples per target frustum (0.1–20 m) and selects the top K historical views by mean frustum containment.

• *WorldCrafter retrieval* \[111\] adapts the trajectory maxcoverage selector over 0.1–30 m (10 × 10 × 10 frustum grid), greedily maximizing upcoming frustum coverage conditioned on the continuation anchor and prior selections.

• *H*→*T (Proxy / MoGe-2, Top-*K*)* unprojects points from each historical depth map (32-pixel stride) into sampled target views, ranks candidates independently by the fraction passing target proxy depth consistency (Equation (3)), and selects the top K. The Proxy variant uses rendered historical proxy depth, whereas MoGe-2 \[82\] estimates metric depth with MoGe-2 ViT-L from each generated RGB candidate given the recorded horizontal FoV.

Table S2 shows that memory tracing ranks first on every

absence-duration tier and both metrics (0.6241 DINOv2,

0.7323 SigLIP overall). Compared with WorldCrafter re-

trieval \[111\], the strongest pose-only baseline, memory

tracing improves overall consistency by 0.0097 DINOv2

(0.6241 vs. 0.6145) and 0.0038 SigLIP (0.7323 vs. 0.7285).

Although frustum coverage remains competitive on short

and middle revisits, its performance drops sharply on long

revisits (≥30 s, n = 6), where occlusion-aware depth

indexing widens the DINOv2 margin to 0.0610 (0.5455

vs. 0.4845). Memory tracing also outperforms Camera

FoV overlap by 0.0299 DINOv2 and 0.0124 SigLIP, and

Context-as-Memory retrieval \[107\] (which retrieves 144 of

546 slots under its stricter planar ray test) by 0.0826 DI-

NOv2 and 0.0326 SigLIP. Against independent forward

depth projection, memory tracing leads H→T (Proxy, Top-

K) by 0.0262 DINOv2 and 0.0096 SigLIP, and H→T

(MoGe-2, Top-K) by 0.0195 DINOv2 and 0.0085 SigLIP.

**Design-factor analysis (Table S3).** Table S3 disentangles

the three internal design choices of our depth-indexed re-

trieval framework: history depth source, selection strategy, For the greedy H→T variants,

and projection direction.

depth-consistent forward hits are mapped onto the same tar-

get sampling grid, pre-covered by the continuation view,

and selected greedily up to budget K. Three trends emerge:

(1) *Greedy target-surface coverage drives the largest gain*:

replacing independent top-K ranking with greedy cover-

age and continuation pre-coverage increases H→T (Proxy)

by 0.0250 DINOv2 (0.5979 to 0.6229) and 0.0098 SigLIP

(0.7227 to 0.7325), and improves H→T (MoGe-2) by

0.0037 on both metrics, as greedy selection avoids re-

dundant historical views and prioritizes newly visible re- (2) *Rendered proxy depth outperforms estimated*

gions.

*monocular depth*: under the same greedy formulation, ren-

Table S2. **Comparison of memory tracing against alternative retrieval strategies on the 55-event cross-view revisit benchmark.** All

methods share the same fine-tuned generator, overlapping rollout, prompt template, and per-window reference budget K ∈\[0, 6\]; only the

historical frame selection rule varies. We report case-averaged bidirectional DINOv2 and reprojected SigLIP across absence-duration tiers

and over all 55 events. Shading marks the **first** , second , and third best scores in each column.

**Short (29)** **Middle (20)** **Long (6)** **All (55)**

**DINOv2**↑**SigLIP**↑**DINOv2**↑**SigLIP**↑**DINOv2**↑**SigLIP**↑**DINOv2**↑**SigLIP**↑

**Retrieval Strategy** **Memory Indexing Selection**

Context-as-Memory retrieval \[107\] 2D FoV Ray match 0.5328 0.6956 0.5815 0.7154 0.4501 0.6676 0.5415 0.6997 Top-K

Camera FoV overlap 3D frustum 0.5657 0.7111 0.6610 0.7431 0.5092 0.6855 0.5942 0.7199

H→T (Proxy, Top-K) H→T top-K Proxy depth 0.5789 0.7181 0.6476 0.7411 0.5245 0.6837 0.5979 0.7227

H→T (MoGe-2, Top-K) \[82\] H→T top-K Est. / proxy 0.5840 0.7146 0.6577 0.7452 0.5273 0.6975 0.6046 0.7239

WorldCrafter retrieval \[111\] 3D frustum Greedy cov. 0.5953 0.7201 0.6812 0.7502 0.4845 0.6967 0.6145 0.7285

T→H greedy

**Memory tracing (Ours)** **0.5963** **0.7206** **0.6881** **0.7572** **0.5455** **0.7060** **0.6241** **0.7323** Proxy depth

H→T and T→H denote history-to-target and target-to-history projection, respectively. “Est. / proxy” estimates historical metric depth with MoGe-2 \[82\]

from generated RGB frames and checks consistency against target proxy depth.

Table S3. **Design-factor ablation of memory tracing on the 55-event cross-view revisit benchmark.** Under the same generator, rollout,

and per-window budget K ∈\[0, 6\] as Table S2, we ablate three components of our depth-indexed retrieval framework: history depth

source (rendered proxy vs. MoGe-2 \[82\] RGB depth), selection rule (greedy target-surface coverage with continuation pre-coverage vs.

independent top-K ranking), and projection direction (T→H vs. H→T). Bold and underline mark the best and second-best scores in each

column.

**Design Factors** **Short (29)** **Middle (20)** **Long (6)** **All (55)**

T→H **DINOv2**↑ **SigLIP**↑ **DINOv2**↑ **SigLIP**↑ **DINOv2**↑ **SigLIP**↑ **DINOv2**↑ **SigLIP**↑

**Variant** **Proxy** **Greedy**

✗ ✗ ✗

H→T (MoGe-2, Top-K) \[82\] 0.5840 0.7146 0.6577 0.7452 0.5273 0.6975 0.6046 0.7239 ✓ ✗ ✗

H→T (Proxy, Top-K) 0.5789 0.7181 0.6476 0.7411 0.5245 0.6837 0.5979 0.7227 ✗ ✓ ✗

H→T (MoGe-2, Greedy) \[82\] 0.6083 0.7275 0.5859 0.7194 0.6654 0.7466 0.5263 0.7034 ✓ ✓ ✗

H→T (Proxy, Greedy) **0.5964** **0.7227** **0.5460** **0.7325** 0.6843 0.7571 0.6981 0.6229 ✓ ✓ ✓

**Memory tracing (Ours)** **0.6881** **0.7572** **0.7060** **0.6241** 0.5963 0.7206 0.5455 0.7323

Design factors: rendered historical proxy depth (**Proxy**), greedy target-surface coverage with continuation pre-coverage (**Greedy**), and target-to-history

projection (T→H).

dered proxy depth surpasses MoGe-2 \[82\] by 0.0146 DI-

NOv2 (0.6229 vs. 0.6083) and 0.0050 SigLIP (0.7325 vs.

0.7275), while our full T→H tracing leads H→T (MoGe-

2, Greedy) across every tier and metric (+0.0159 DINOv2

and +0.0048 SigLIP overall). Using rendered proxy depth

also eliminates per-candidate depth inference and avoids

degenerate zero-gain selections (0 vs. 33 of 546 slots for

MoGe-2 Greedy). (3) *T*→*H projection provides a direct vis-*

*ibility formulation*: once rendered proxy depth and greedy

target-grid coverage are matched, T→H and H→T (Proxy,

Greedy) reach similar aggregate scores, with T→H achiev-

ing the highest overall DINOv2 (0.6241 vs. 0.6229), best

middle-tier consistency on both metrics (0.6881 vs. 0.6843

DINOv2; 0.7572 vs. 0.7571 SigLIP), and highest long-tier

SigLIP (0.7060 vs. 0.6981), while H→T (Proxy, Greedy) is

slightly higher on short revisits and overall SigLIP (0.7325

vs. 0.7323). Because T→H evaluates visibility directly on

the target sampling grid without forward grid binning and

avoids the sparse-coverage ranking bias illustrated in Fig-

ure 6 (a), we adopt it as our default retrieval formulation.

**E.2. Task Adaptation and Memory Conditioning**

Table S4 isolates the effect of task fine-tuning and memory

conditioning under the same 158-frame overlapping rollout

and 4-step DMAD sampler. *Ours w/o task LoRA* removes

the task LoRA fine-tuned on WorldRender while keeping

pretrained MiniMax H3 Ref2VA, 4-step DMAD, and iden-

tical memory-tracing frame indices and prompts (retriev- *Ours w/o memory*

ing pixels from its own self-rollout).

keeps the task LoRA, base captions, and 1-frame contin-

uation while removing historical images and reappearance

clauses. Removing the task LoRA while retaining memory trac-

ing lowers overall scores by 0.0335 DINOv2 (0.5907 vs.

0.6241) and 0.0392 SigLIP (0.6931 vs. 0.7323). On the six-

event long tier, the two metrics split: *Ours w/o task LoRA*

scores higher on DINOv2 (0.5605 vs. 0.5455), while the

full fine-tuned model leads on SigLIP (0.7060 vs. 0.6904).

Adding full memory conditioning over *Ours w/o mem-*

*ory* raises overall DINOv2 by 0.1284 (improving 51 of 55

events) and SigLIP by 0.0546.

Table S4. **Component ablation of task adaptation and memory conditioning on the 55-event cross-view revisit benchmark.** All rows

share the MiniMax H3 Ref2VA \[59\] base weights, 4-step DMAD \[114\] sampler, and 158-frame overlapping rollout (1-frame continuation).

Task LoRA refers to the LoRA trained on our dataset. Bold and underline mark the best and second-best scores in each column.

**Short (29)** **Middle (20)** **Long (6)** **All (55)**

**DINOv2**↑ **SigLIP**↑ **DINOv2**↑ **SigLIP**↑ **DINOv2**↑ **SigLIP**↑ **DINOv2**↑ **SigLIP**↑

**Model Variant** **Task LoRA** **Memory**

✓ ✗

Ours w/o memory 0.4972 0.6817 0.5106 0.6794 0.4398 0.6530 0.4958 0.6778 ✗ ✓ **0.5605**

Ours w/o task LoRA 0.5602 0.6789 0.6438 0.7146 0.6904 0.5907 0.6931 ✓ ✓

**Ours (full model)** **0.5963** **0.7206** **0.6881** **0.7572** **0.7060** **0.6241** **0.7323** 0.5455

Table S5. **Controlled ablation of multi-detail proxy training on the 55-event mixed-detail white-box benchmark.** Unlike the uniform

coarse-proxy evaluations in Tables S1 to S4, each event here uses one assigned white-box proxy level (19 coarse, 18 medium, 18 fine)

shared by both step-600 checkpoints under identical 4-step DMAD \[114\] sampling, 158-frame overlapping rollout, and memory tracing

(K ∈\[0, 6\]). We report the two revisit metrics from Table 2 alongside all five auxiliary metrics from Table S1, averaged with equal weight

over the 55 events. Bold marks the better score in each column, and ∆gives the paired difference (multi-detail −coarse-only) from

full-precision case means.

## Train Proxies Revisit Consistency Perceptual Quality

## Temporal Stability & Alignment

**DINOv2**↑ **SigLIP**↑ **Aesth.**↑ **Imag.**↑ **BG Cons.**↑ **Flicker**↓ **Track**↓

**Model Variant** CM F

✓ ✗ ✗ **1.6433**

Ours (coarse-only) 0.6213 0.7314 0.5559 0.7091 0.9203 0.2756 ✓ ✓ ✓

**Ours (multi-detail)** **0.6245** **0.7350** **0.5644** **0.7212** **0.9217** **0.2755** 1.6786

−0.0001

*Paired* ∆ +0.0032 +0.0036 +0.0086 +0.0121 +0.0014 +0.0353

Train proxies: C (coarse), M (medium), F (fine). Metrics match Tables S1 and 2: bidirectional DINOv2, reprojected SigLIP, aesthetic quality (**Aesth.**),

imaging quality (**Imag.**), background consistency (**BG Cons.**), flow-warp flicker (**Flicker**, 8-bit scale), and normalized 2D CoTracker3 proxy tracking error

(**Track**).

**E.3. Multi-Detail Proxy Training**

**Controlled protocol.** In the main benchmark (Tables S1

to S4), all models are evaluated uniformly on coarse white-

box proxies for a standardized comparison. To test how

multi-detail training responds to varying geometric fidelity,

Table S5 instead evaluates on a mixed-detail version of

the same 55-event suite, assigning each event one white-

box proxy level—19 coarse, 18 medium, and 18 fine—

balanced across maps, clip lengths, and absence-duration

tiers. Because the input proxies differ from the uniform

coarse suite (with medium and fine white-box inputs pro-

viding denser geometric features for point tracking), scores

in Table S5 are directly comparable within the table rather

than to earlier coarse-only tables, while the benchmark

cameras, coarse proxy depth for retrieval and scoring, first

frames, and captions remain frozen and shared across both

checkpoints (on the 19 shared coarse events, *Ours (coarse-*

*only)* matches *Ours* in Tables S1 and 2 identically). We

compare *Ours (coarse-only)* and *Ours (multi-detail)* at the

same training step (step 600) under identical MiniMax

H3 Ref2VA \[59\] initialization, 4-step DMAD \[114\] sam-

pling, deterministic single-seed 158-frame overlapping roll-

out, and memory tracing (K ∈\[0, 6\]). We report bidirec-

tional DINOv2 and reprojected SigLIP together with all five

auxiliary metrics defined in Supplementary Section D, av-

eraged with equal weight per event.

Table S5 shows that *Ours (multi-detail)* im-

**Results.**

proves 6 of the 7 reported metrics across the 55 mixed-detail

events while remaining virtually on par on flow-warp flicker

(1.6786 vs. 1.6433, +0.0353 on the 0–255 scale), with the

clearest gains in perceptual quality. Overall aesthetic qual-

ity increases by +0.0086 (0.5559 to 0.5644), imaging qual-

ity by +0.0121 (0.7091 to 0.7212), and background con-

sistency by +0.0014 (0.9203 to 0.9217); all three metrics

improve on every proxy detail level (coarse, medium, and

fine). On cross-view revisit consistency and proxy tracking,

multi-detail training raises overall DINOv2 (+0.0032) and

SigLIP (+0.0036) while keeping overall tracking error vir-

tually unchanged (−0.0001). Broken down by input proxy

level (note that different proxy splits contain different tra-

jectories), training across all three detail levels does not

degrade coarse performance (19 events), where it still im-

proves DINOv2 (+0.0031), aesthetic and imaging quality,

background consistency, and tracking error (−0.0042). On

unseen higher-detail proxies, medium inputs (18 events)

gain most in DINOv2 (+0.0077) and imaging quality

(+0.0214), while fine inputs (18 events) gain +0.0139 in

SigLIP alongside higher aesthetic and imaging quality, with

small regressions in DINOv2 (−0.0013) and tracking error

(+0.0047). Grouped by absence duration, aesthetic qual-

ity and imaging quality gains hold across short (29), middle

(20), and long (6) tiers; bidirectional DINOv2 improves on

short (+0.0086) and long (+0.0215, n = 6) revisits and

decreases on middle revisits (−0.0102), with SigLIP fol-

lowing the same direction across tiers.
