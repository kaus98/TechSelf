---
title: "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.02428"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:59:01+00:00"
tags: []
---

# Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond

_Original: https://arxiv.org/pdf/2612.02428_

NOVEMBER 2026

**Liuzhou Zhang**2 **Te Sun**3 **Shipeng Luo**4 **Lingshuai Lin**5 **Yijie Jin**3 **Zirui Lang**3 **Guian Fang**6 **Xinye Li**1

**Haoqin Hong7,8** **Xuyang Liu**9 **Yuxuan Tian**4 **Chaoran Feng10** **Yue Su11** **Enjun Du11,2** **Shihong Huang**4 **Yuzhe Chen12**

**Jiarui Chen**5 **Jiaxin Fang**5 **Kexu Cheng13** **Hanqing Wang**2 **Xiangnan Wu**4 **Jingwen Wu**7 **Haojing Chen14** **Ye Huang10**

**Zhenhao Zhang14** **Siyuan Li15** **Dengpeng Wu14** **Haodong Chen16** **Disen Lan**5 **Yuanlei Wang17** **Tinghe Zhang**4 **Wulin Xie**4

**Yan Huang**4 **Yanbiao Ma18** **Shaofeng Zhang**7 **Yuchao Gu**6 **Shu Wu**4

**Kevin Qinghong Lin**6 **Zhijie Deng**3 **Fangqiang Ding**2 **Linfeng Zhang**3 **Wai Lam**1

1 **CUHK** · 2 **HKUST(GZ)** · 3 **SJTU** · 4 **CASIA** · 5 **FDU** · 6 **NUS** · 7 **USTC** · 8 **CityUHK** · 9 **PolyU**

**10 PKU** · **11 HKU** · **12 TJU** · **13 UCAS** · **14 THU** · **15 NJU** · **16 HKUST** · **17 SYSU** · **18 RUC**

## Core Contributors Project Lead

**A B S T R A C T**

## Senior Authors

Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded both tasks into one generator. Recent systems are separating them again: what a video contains and how it unfolds are increasingly specified upstream—through detailed prompts, reference images and clips, or spatial proxies from artists, programs, game engines, and simulators—leaving the video model to preserve what is specified and fill in the remaining visual detail. We call video models used this way *generative renderers*, and argue that video generation is shifting from open-ended content invention toward faithful conditional rendering. We organize external inputs along a *specification ladder*: text prompts (tier 0), subject references (tier 1), combinations of images, clips, audio, and timed text (tier 2), and externally constructed structure (tier 3), supplied as a fixed clip before generation (3a) or streamed from an evolving state (3b). Synthesizing over 340 works and comparing 72 representative systems across tiers 1–3, we examine why this shift is happening now (physics, memory, iteration cost), why completing coarse proxies generatively remains attractive where rasterization requires finished 3D assets, and what separates 2026 systems from 2023 pipelines: persistent programmatic state, native clay references in commercial models, and real-time streaming. We then review **interfaces**, **proxy interpretation**, **training**, **streaming**, **adherence evaluation**, and the conditions under which this separation would fold back toward end-to-end generation.

 **Survey Hub:** https://genrender-hub.github.io

§ **GitHub Repo:** https://github.com/GenRender-Hub/Awesome-Generative-Renderers

# **Contact:** xyli@se.cuhk.edu.hk

***Figure 1. External specification in generative video rendering.** Text describes content (tier 0), references anchor appearance (tier 1), and composed conditions specify separate content factors (tier 2). An external system supplies a complete structural proxy before rendering (tier 3a) or streams proxy chunks as its state changes (tier 3b).*

## Contents

## 1 Introduction

1.1 Text as the earliest external specification . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.2 Upstream specification and lineage convergence . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.3 How we got here . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.4 Why now, why a generative renderer, and what is new . . . . . . . . . . . . . . . . . . . . . . . . . 1.5 Relation to existing surveys . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.6 Contributions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.7 Organization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 2 Definition and Framework

2.1 An operational, per-factor definition . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.2 Where the model ends . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.3 The specification ladder . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.4 The condition determination matrix . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.5 When conditions overreach . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.6 World state versus visual memory . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.7 Formalization and the renderer’s obligations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.8 Backbones and native pathways . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.9 Scope . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 3 Driving Domains

3.1 Creative production: the director decides . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Interactive worlds: the engine decides . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 Physical and embodied simulation: the simulator and the scene decide . . . . . . . . . . . . . . . . 3.4 What the domains ask of the renderer . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Renderer Interfaces: References and Structure

4.1 Sources: from observations to constructed specifications . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Representations: what is specified and what remains open . . . . . . . . . . . . . . . . . . . . . . . 4.3 Injection: connecting representations to the generator . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 References: a short lineage and complementary appearance inputs . . . . . . . . . . . . . . . . . . 4.5 Exported control maps versus direct proxy videos . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.6 Sufficiency, transfer, and the limits of convergence . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 From Injection to Understanding

5.1 Condition injection interfaces . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Correspondence and entity binding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Condition strength across denoising . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.4 Interpreting specification roles and precision . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.5 Comparative evidence and design implications . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 Training and Data

6.1 Paired supervision and selective adherence . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.2 Adapting video priors to external specifications . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.3 Causal training under changing specifications . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.4 Few-step distillation without eroding control . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.5 Post-training for condition fidelity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.6 Data and optimization limitations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 7 Streaming and Interaction

7.1 Generation granularity and streaming schedules . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.2 Visual memory . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.3 From streaming codecs to decoder-free pixel rendering . . . . . . . . . . . . . . . . . . . . . . . . . 7.4 Latency, throughput, and playout continuity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.5 Streaming serving systems . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.6 Interventions and condition switching . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 8 Evaluation

8.1 Pipeline stages and their targets . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.2 Three kinds of renderer evaluation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.3 How current systems evaluate themselves . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

8.4 Reference fidelity and leakage across tiers . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.5 Open protocol and diagnostic experiments . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 9 The Other Path: End-to-End Generalist Video Models

9.1 The generalist position . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.2 What a stronger video prior cannot internalize . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.3 Costs of the renderer route . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.4 When end-to-end generation is the better choice . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 10 Open Problems and Future Directions

10.1 Paradigm-level open questions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 10.2 Future research directions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 11 Conclusion

## A Detailed Comparison Records

## B Master Table

## C Recurring Anti-Overreach Remedies Across Tiers

## 1 Introduction

Traditional computer graphics separates scene construction from rendering: an artist, simulator, or game engine determines geometry, motion, and camera framing, and a renderer turns that scene into pixels. Early text-to-video models collapsed both responsibilities into a single network that had to invent the cast, layout, choreography, and timing while synthesizing frames. Recent video systems are pulling the two tasks apart again. Decisions about what appears on screen and how it behaves are moving upstream—first into detailed prompts, then into reference images and clips, and now into explicit spatial proxies produced by artists, programs, game engines, and simulators—leaving the video model to preserve what the specification fixes and synthesize the visual detail left open. We refer to video models used in this role as *generative renderers* and argue that frontier video generation is shifting from open-ended content invention toward faithful conditional rendering. Chapter 9 compares this division of labor with stronger end-to-end generators, and Section 9.4 sets out the observations that would decide against it.

Evidence of this transition appears simultaneously across commercial platforms, research prototypes, and benchmarks. On the product side, ByteDance’s Seedance 2.5 accepts untextured clay renders as references to lock in spatial layout, character poses, motion paths, and camera angles while inferring realistic lighting from the scene geometry \[1\]. In research, DAR frames 4D synthesis as rendering a pretrained video prior from an animated mesh, a camera trajectory, and an appearance reference \[2\]. In our master table (Appendix B), 36 of the 54 structure-conditioned renderers appeared between mid-August and late November 2026, 18 of them in October alone, spanning coding-agent and multi-granularity world renderers \[3–6\], real-time and interaction-centric game and dynamic-context renderers \[7–10\], renderers with geometry-aligned appearance memory \[11, 12\], shared-proxy multiplayer renderers \[13\], and representation-general renderers \[14\]. Benchmarks follow the same shift: PROWBench, WorldDraft, WMEval, and StreamEval test whether video generators execute the entities, physical outcomes, target appearances, and multi-turn changes prescribed by an external program or simulator \[15–18\].

Figure 1 illustrates the perspective of this survey. We arrange external inputs along a *specification ladder* spanning text prompts (tier 0), subject reference images (tier 1), multimodal compositions of images, clips, audio, and timed captions (tier 2), and externally constructed structure (tier 3), supplied either as a complete clip before generation (3a) or as a causal stream from an evolving state (3b). Surveys of world models ask how a video model can simulate a world on its own. We focus primarily on tier 3 and ask how the model faithfully, consistently, and interactively renders a scene whose state is decided elsewhere.

### 1.1 Text as the earliest external specification

Efforts to move content specification upstream began with text. In image generation, DALL·E 3 showed that training on dense synthetic captions markedly improves prompt adherence, and that at inference time a large language model (LLM) can “upsample” a brief user query into a detailed scene description before sampling \[19\]. Text-to-video pipelines adopted the same strategy to bridge the gap between terse user inputs and verbose training captions: VPO optimizes a prompt rewriter using both text-level and video-level preference feedback \[20\], Prompt-A-Video adapts an LLM rewriter to a specific video generator via reward-guided evolution and preference optimization \[21\], and VC4VG decomposes video captions into structured factor dimensions whose coverage correlates strongly with reconstruction quality \[22\]. A dense caption thus already acts as a written scene specification, and the prompt rewriter serves as an upstream module that settles visual details before the video generator runs.

Even a carefully written prompt, however, offers limited precision and no binding authority over the output. Words can name a character without fixing a face, or call for a camera turn without pinning down its trajectory or exact frame timing, and diffusion models frequently drop or swap attributes when prompts grow complex \[19\]. Each of these blind spots motivated richer conditioning modalities: reference photos to anchor character identity and dress, reference clips and audio tracks to convey motion and timing, and 3D or spatial proxies from engines, programs, and simulators to specify geometry frame by frame. Meanwhile, once an LLM sits upstream of the generator, its role extends from rewriting prompts to planning multi-shot scripts, selecting reference assets, and writing executable scene code. Companion surveys examine how such agents plan and orchestrate tools \[23, 24\]. We focus on the video model on the receiving end of that interface.

Despite very different production workflows, several major application domains have converged on a similar division of responsibilities (Table 1). Whether the upstream source is a studio’s casting sheet, an

LLM avatar planner, a game engine, or a physics simulator, core decisions about cast, layout, motion, and events are settled before the video generator samples.

***Table 1. Upstream specification across application domains.** In each workflow, key content factors are settled upstream before sampling, and the video generator synthesizes the remaining visual detail (Chapter 3).*

## Domain Settled upstream Conditioning interface

Short-form drama \[25, 26\]

Cast appearance, voices, and shot Reference portraits, voice clips, script (studio) timed text

## Tier

**T3a** *emerging* **T1** **T2**

Digital humans \[27, 28\] Dialogue delivery and gesture plan Reference portrait, speech audio, (multimodal LLM planner) action plan

Games and coding agents \[3, 4, 7\]

World state, entity logic, and rules Frame-aligned spatial proxy per (engine or program) clip or chunk

Physics simulation \[29, 30\]

Object trajectories and contact Simulated motion fields or point trajectories dynamics (simulator)

Driving and robotics \[31–33\]

Road layout, agent boxes, and scene G-buffers, HD maps, and 3D geometry (simulator) bounding boxes

**T2**

**T3**

**T3a**

**T3a**

### 1.2 Upstream specification and lineage convergence

Section 2.3 formalizes the specification ladder by coverage, precision, and state authority (Figure 4 and Table 5). Before that, the courtyard duel below introduces a diagnostic scenario revisited throughout Chapters 4–8. It shows that moving content decisions upstream *trades* one class of failures (ungrounded generation and attribute drift) for another (over-constrained proxies and visual-memory conflicts), which motivates the interface, training, streaming, and evaluation problems analyzed in the rest of this survey.

☼**Running example: Two fighters in a courtyard (revisited in Chs. 4–8)**

**Scenario.** Two fighters—one in red and one in blue—duel in a courtyard. At 0:04 the red fighter is knocked down and must remain down while the camera circles them. Climbing the ladder shifts more of this scene upstream, trading open-ended drift for stricter conditioning contracts:

## Tier Upstream specification Synthesized by renderer

Text prompt Faces, choreography, timing, **T0** camera

One reference portrait per Choreography, timing, **T1** fighter camera, background

Portraits, fight clip, “0:04 Exact 3D layout, contact **T2** red falls”, audio timing, routing

Pre-fixed clay clip with Materials, lighting, fine **T3a** skeletons + portraits motion detail

Live engine state streamed Surface continuity via visual **T3b** chunk by chunk memory

## Characteristic failure traded into

Wrong fighter falls or stands back up

Portrait poses and backgrounds copied

Outfits swap; actors from clip leak in

Stiff placeholder keyframing copied verbatim

Cached memory revives the fallen fighter

**Where this returns:** Fight World Model instantiates this loop for a fighting game, letting an executable engine resolve hits and health while a video model renders motion detail, textures, and effects \[34\]. Later chapters revisit this knockdown to compare structural interfaces (Ch. 4), proxy interpretation (Ch. 5), training objectives (Ch. 6), live intervention latency (Ch. 7), and adherence evaluation (Ch. 8).

The ladder classifies input specifications and says nothing about historical descent. Structure-conditioned rendering descends from computer-graphics synthesis and video-to-video translation (Section 1.3), a lineage separate from reference-to-video (R2V) customization. The two threads meet at tier 3 when structural renderers reuse R2V pathways for appearance—or even for structure itself. Seedance 2.5 exposes clay renders alongside image, video, and audio references in one unified interface \[1\], and OmniVBench evaluates factor preservation, disentanglement, and routing across omni-reference tasks that include white-box structural videos \[35\]. A growing family of tier-3 renderers feeds white-box, semantic, or multi-granularity proxies directly through the native reference sequence of a pretrained R2V backbone \[3, 6, 9, 13, 14, 36–38\].

How far this architectural convergence goes depends on whether one looks at user interfaces or internal mechanisms. On the product and benchmark side, structural proxies and appearance references increasingly

share a single multi-reference interface. Across research prototypes, however, implementations remain split: 14 of the 54 tier-3 systems in our master table route structure through the MiniMax-H3 reference sequence—every one released from late August 2026 onward—whereas the other 40 use input or feature fusion (18), parallel control paths such as ControlNet-style branches or adapters (13), other in-context token layouts (4), cross-attention (3), training-free latent inversion (1), or undisclosed pathways (1) (Figure 2b; Section 5.1). The recent cluster around reference-sequence conditioning thus reflects both genuine interface unification and the practical appeal of one strong open R2V backbone.

Because tier 3 places the tightest demands on conditional adherence and introduces distinct systems bottlenecks, it anchors our technical chapters (Figure 3). Each chapter covers tiers 0–2 briefly, as context and as the source of appearance conditioning, without a standalone review of R2V generation.

### 1.3 How we got here

Figure 2 traces the four research threads that feed into modern generative renderers. Each line is a historical lineage, not a tier: geometry conditioning and appearance customization converge at tier 3, while LLM scene authoring and interactive world models supply upstream scene programs and causal streaming runtimes. The terminal on the right samples tier-3 systems released between August and late November 2026. Its clip-level renderers take structure from code, programmable proxies, 3D scaffolds, engine buffers, or simulators \[3, 13, 14, 31, 37, 38, 90–95\]. Its streamed and stateful renderers are driven by game engines and live structure streams \[6, 7, 9–11, 34, 36, 96\], by coding agents and rule harnesses \[4, 5, 8, 97–101\], or by explicit 3D state such as 3DGS maps, meshes, and occupancy grids \[12, 102, 103\]. Below them, implicit end-to-end world models first released in the same window mark the contrasting route \[104–109\]. Even the strongest of these borrows reasoning from outside the generator, as Genie 4 does with Gemini 3.8 Flash (Chapter 9) \[109\].

Mapping geometric or semantic buffers into photorealistic imagery has deep roots in computer vision and graphics. Paired image and video translation \[58, 59, 110–113\], 3D-guided world-consistent video synthesis \[114\], and neural shading or photorealism enhancement over G-buffers \[60, 61, 115\] all learned to translate structured intermediate passes into RGB frames. Within this geometry lineage, vid2vid \[59\] established temporally coherent video synthesis from semantic and pose sequences, while Generative Rendering \[64\] brought the paradigm to pretrained diffusion priors by using mesh correspondences to turn animated low-fidelity assets into coherent video. Subsequent video diffusion adapters generalized spatial, 3D-tracking, and intrinsic conditioning across pretrained backbones \[62, 65–68, 70, 116–118\]. Renderers trained on AAA game buffers followed, and NVIDIA’s DLSS 5 brought a real-time neural rendering model to commercial game graphics, shipping with NBA 2K27 in September 2026 \[71, 72, 119\]. Late in 2025 the lineage forked toward streaming: FrameDiffuser conditions each new frame on engine G-buffers and the previous output \[73\], and real-time renderers driven by physics and game engines followed \[74, 75\]. What sets the 2026 wave apart is scale and system role: multi-billion-parameter video priors, interfaces flexible enough to accept coarse proxies from diverse engines, SLAM-updated 3DGS worlds, shared two-player 3D worlds, or coding agents \[13, 14, 94, 102\], explicit subordination of visual memory to external state, and few-step causal streaming at interactive frame rates.

The appearance lineage developed independently around subject customization. Building on subjectdriven image personalization and lightweight image-prompt adapters \[120, 121\], early tier-1 video models conditioned text-to-video generators on one or a few reference photos to preserve character or object identity \[47, 48, 122–124\], arriving alongside commercial features such as Vidu’s character-to-video launch in July 2024 \[46\] and recently extending to training-free causal streaming anchors \[125\]. Multi-concept binding \[126\] and cross-context subject-to-video datasets and benchmarks followed \[127, 128\], enabling tier- 2 frameworks that compose multiple visual references and text instructions in one pass, often coordinated by a multimodal large language model (MLLM) \[27, 49–51, 54, 129–132\], while audio-driven models added speech as a reference stream \[52\]. From late 2025 these capabilities became native to foundation models and products: Veo 3.1 accepted up to three reference images (October 2025), Kling 3.0 Omni and Seedance 2.0 extended references to subject elements and video clips in February 2026, and by late July 2026 MiniMax-H3 placed text, reference videos, and audio in one attention sequence while Seedance 2.5 accepted up to 30 images and 10 video and audio clips each, including clay renders \[1, 53, 55–57\].

Two further threads complete the picture. Along the text-and-code line, language models moved early from writing prompts to generating spatial layouts and scene scripts: in 2023, LLM-grounded Video Diffusion and VideoDirectorGPT produced bounding-box trajectories for layout-conditioned synthesis

paper **a. Four converging lineages & Late-2026 Tier-3 Generative Renderer Terminal** product / workflow streamed / stateful (3b) one work on two lines

**IIIb. Aug–Nov 2026** · **Tier-3 Generative Renderer Terminal** **II. 2023–25** · **Controllable Priors & R2V** **I. 2016–22** **IIIa. Jan–Jul 2026**

ChronoAgentic \[44\]

Scene Co-pilot \[42\]

VideoDirectorGPT \[39\]

GPT4Motion \[40\]

VC4VG \[22\]

## LLM Scene Authoring

**DALL**·**E 3** \[19\]

Kubrick \[41\]

VPO \[20\]

MoReGen \[43\]

**VideoCoCo** \[45\]

*appearance slot & H3 ref. seq.*

OmniHuman-1.5 \[27\]

ConsisID \[48\]

**Wan-S2V** \[52\]

**Seedance 2.5** \[1\]

**Subject & Multi-Ref R2V**

Kling 3.0 Omni \[55\]

SkyReels-A2 \[50\]

Vidu C2V \[46\]

Veo 3.1 \[53\]

CustomCrafter \[47\]

Kling-Omni \[54\]

**MiniMax-H3** \[57\]

Phantom \[49\]

HunyuanCustom \[51\]

Seedance 2.0 \[56\]

*LLM-written scenes* *condition diffusion*

*control videos and* *references in one model*

## Graphics & Buffer Synthesis

Photoreal. Enh. \[61\]

Diff. as Shader \[65\]

ControlHair \[69\]

Gen. World Rend. \[72\]

AnimateDiff \[63\]

VerseCrafter \[70\]

**vid2vid** \[59\]

**VACE** \[67\]

pix2pix \[58\]

ControlNet \[62\]

DiffusionRenderer \[66\]

**DLSS 5** \[71\]

Deferred NR \[60\]

Cosmos-Transfer1 \[68\]

**Gen. Rendering** \[64\]

*from fixed clips to causal* *streams of engine state*

**AlayaRenderer-Flash** \[75\]

FrameDiffuser \[73\]

RealWonder \[74\]

*causal few-step* *distillation*

Oasis \[79\]

**Genie 3** \[83\]

Self-Forcing \[81\]

**HY-WorldPlay** \[85\]

Genie \[77\]

## Action WMs

GameGAN \[76\]

GameNGen \[78\]

AAPT \[82\]

LingBot-World \[86\]

CausVid \[80\]

LongLive \[84\]

Matrix-Game 3.0 \[87\]

## 2025 Jan ’26 Jul ’26

**T3a Clip Renderers** · **Fixed Structure (12 representative)** **3a**

## Executable code & programmable proxies

Code Video Model \[38\]

Video-Coder \[90\]

**Code World Model** \[3\]

AnyGameRenderer \[37\]

CoCode-World \[13\]

**SolarRenderer** \[14\]

**Engine buffers, 3D scaffolds & simulators**

BodyBridge \[92\]

Proxy2World \[93\]

GenCine \[91\]

WorldWeave \[94\]

NeuralSRender \[31\]

RGBX-Next \[95\]

**T3b Stream & Stateful Renderers (20 representative)** **3b**

**Interactive game engines & live structure streams**

StreamRender-H3 \[36\]

**Matrix-Game 4.0** \[7\]

**EdenLive** \[96\]

Fight World Model \[34\]

SolarRenderer-C. \[14\]

**GameWM** \[9\]

ContextRenderer \[10\]

MemoRenderer \[11\]

**CWM 2.0** \[6\]

## Coding agents & executable rule harnesses

CoDeR \[5\]

Stateful Harness \[98\]

**Wizard** \[97\]

**DAR** \[2\]

Programmable WM \[4\]

AgentGarten \[99\]

BoxWorld \[8\]

Streaming CWM \[101\]

Mallea \[100\]

**Explicit 3D state: 3DGS maps, meshes & occupancy**

GSExplorer \[102\]

**PlayGen2** \[103\]

M2R \[12\]

HappyOyster \[88\]

**Contrasting Route: Implicit End-to-End WMs (Aug–Nov, Ch.** 9)

Alaya-EVOKE \[104\]

EchoWM \[105\]

Matrix-Game 3.5 \[106\]

Hy-Nomas \[108\]

SolarWM \[107\]

**Genie 4** \[109\]

Cosmos 3 \[89\]

**2016** **2020** **2023** **2024** **Aug–Nov 2026 Terminal (chip colors match pathways in b)**

![Figure 2](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-01.png)

***Figure 2. Four converging lineages and the 2026 surge of tier-3 generative video renderers. (a)** Four research threads (2016–July 2026) converge into the **Tier-3 Generative Renderer Terminal** (August–November 2026), which groups representative clip-level (**tier 3a**) and streamed/stateful (**tier 3b**) renderers by upstream specification source. Implicit end-to-end world models (WMs) first released in the same window continue below as the contrasting paradigm (Chapter 9). Each station shows the icon of its lead organization or first-author institution and its reference number. Interchanges mark works in two lineages (GPT4Motion, VACE), and bold labels mark key works (CWM = Code World Model; SolarRenderer-C. = causal variant). **(b)** Monthly releases and injection pathways of all 54 tier-3 systems (Table 19).*

\[39, 133\], and GPT4Motion used GPT-4 to author Blender physics scripts whose simulated passes guided Stable Diffusion \[40\], followed in 2024–2026 by agentic Blender and physics-code pipelines \[41–44, 134\]. Recent 2026 coding-agent systems go further in two ways. Some use generated Blender or Three.js code as editable full-scene previsualizations, now also trained with multi-turn reinforcement learning and benchmarked systematically \[38, 45, 90, 135\], and related code-centric paradigms and benchmarks render educational, scientific, and symbolic SVG visuals directly from executable code \[136–140\]. Others maintain and update an executable world state across successive turns \[3, 5, 6, 98, 100, 141\]. Agents are also getting asset tools of their own: MeshAxiom generates low-poly meshes at a requested face count that an agent can inspect, repair, and assemble in scene programs \[142\]. Meanwhile, action-conditioned video world models \[76–79, 83, 85–89, 107, 143–146\] developed the causal autoregressive training, adversarial post-training, and few-step distillation recipes \[80–82, 84, 147–151\] that now power tier-3b streaming renderers \[6, 7, 9, 75\], even though their underlying premise—holding world state implicitly inside the generator—represents the competing paradigm examined in Chapter 9.

### 1.4 Why now, why a generative renderer, and what is new

Three practical limitations of standalone video generators drive the current push toward external specifications (Table 2; Chapter 3): brittle physical interactions, weak object persistence over long horizons, and the compute and labor cost of regenerating clips until a random sample works. Counterfactual and geometric probes reinforce how deep these gaps remain: standalone world models miss millimeter-scale physical boundaries \[152\], plan-conditioned driving generators reproduce at most roughly a third of true scene response \[153\], and 14 of 15 open interactive world models deform static scenes and stall or drift on composed routes, with only an explicit-3D-cache model preserving rigidity \[154\]. Offloading scene logic addresses all three bottlenecks directly. Simulators and programs enforce consistent mechanics, explicit state keeps off-screen entities alive, and re-rendering a trajectory revised in the specification replaces trial and error over random seeds.

***Table 2. Why now, why generative rendering endures, and what is new.** Current model bottlenecks explain the timing of the shift, asset-light generative completion explains its staying power relative to classical rasterization, and stateful real-time execution separates 2026 systems from 2023 control workflows.*

**Factor / advance** **Mechanism and representative evidence** **Section**

**Why now: bottlenecks of standalone video generators** Physical consistency Generating an editable Blender scene before video restyling raises PhyGenBench Ch. 3 from 0.475 to 0.558 \[45\]

Long-horizon memory Proxy-conditioned models beat camera-only world models on entity placement in Ch. 3, 7 38/40 PROWBench scenes, though long rollouts remain challenging \[15\]

Iteration cost Ch. 3 Revising an explicit trajectory or layout and re-rendering replaces repeated random resampling

## Why it endures alongside classical rasterization

Coarse proxies + prior Untextured boxes or simulated strands bypass full asset modeling, rigging, and Sec. 10.1 completion lighting while priors synthesize cloth, hair, and illumination \[69\]

**What distinguishes 2026 renderers from 2023 pipelines** Persistent scene state Programs and game engines maintain and update world state across successive Ch. 4, 7 renderer calls \[3, 7, 100\]

Native clay references Frontier commercial video models accept untextured clay renders directly in their Ch. 4 reference interface \[1\]

Causal real-time Distilled renderers consume live state chunks at interactive frame rates \[7\] Ch. 7 streaming

Because base models will continue to improve on physics and memory, these bottlenecks explain why external specifications are spreading now better than why they should endure. From a computer graphics perspective, the question is why an explicitly specified 3D scene—or a Blender script written by a coding agent—is not simply rasterized or path-traced. The key advantage is that a generative renderer operates on coarse, inexpensive proxies, whereas rasterization needs finished production assets. Benchmarks of agentic 3D reconstruction show that forcing coding agents to author detailed meshes instead of primitive proxies degrades camera and dynamic accuracy \[135, 155\]. With a generative renderer downstream, an untextured block-out or capsule can stand in for a character, bypassing detailed sculpting, UV texturing, rigging, secondary cloth or hair setup, and manual lighting, while the video prior synthesizes realistic surfaces, secondary motion, and illumination around an editable layout. ControlHair illustrates this split on physical materials, combining simulated hair motion with diffused strand appearance \[69\]. Even in interactive games—where polished 3D environments can be amortized across long play sessions (Section 10.1)— GameWM keeps rules, hit timing, and coarse capsule kinematics in the engine and lets the video model turn one shared game mechanic into diverse character-specific interactions from a 2D character sheet and skill text, so no character needs rigging, hand animation, or pre-animated frames \[9\].

Basic proxy-to-video pipelines are not new. By 2023, community workflows were already driving Animate- Diff with per-frame ControlNet depth or edge maps exported from 3D scenes \[62, 63, 156, 157\], LLMs were scripting box layouts and Blender physics \[40, 133\], and VACE later unified spatial control videos and reference images within a single model \[67\]. What distinguishes 2026 systems (bottom of Table 2) is the transition from one-off static control passes to stateful, native, and interactive rendering: upstream programs and engines persist and update scene state across renderer calls, frontier commercial models support clay renders natively as reference inputs, and distilled causal renderers stream frames in real time.

### 1.5 Relation to existing surveys

Among recent reviews, *Video Generation Meets Agent Harness* \[23\] comes closest to our topic: its Section 4.3 (“Explicit World State and Generative Rendering”) already outlines the system-level case for external state, including proxy-detail trade-offs, engine-specific training, frame rate versus responsiveness, and paired-data alignment. Building on this system-level observation, we complement adjacent agentic reviews from the rendering side of the interface. Fan et al. \[23\] examine the surrounding agent runtime and recursive self-improvement loop, and Huang et al. \[24\] classify upstream controller autonomy from passive conditioning to experience-adaptive control. We study what happens inside the video model once an external specification arrives: which content factors it constrains, with what precision and state authority, and how the renderer is architected, trained, distilled, streamed, and evaluated to honor that contract. Neighboring surveys map the broader landscape around this interface. Wu et al. \[158\] organize video foundation models across the full cycle of reading, writing, sharing, and interacting with an underlying world. The visual-world-simulation roadmap advocates implicit end-to-end world models with internal rendering \[159\], embodied world-action surveys separate visual world forecasting from action policies \[160\], and earlier graphics reports on neural rendering surveyed learned shading modules prior to foundation video models \[161, 162\]. Table 3 summarizes how these and related surveys complement our focus. Individual method papers have likewise begun framing pretrained video models as renderers \[2, 16\], and we develop that framing into a unified taxonomy and engineering synthesis.

***Table 3. Positioning relative to neighboring surveys and roadmaps.** Marks give each survey’s primary scope: ✓primary focus, ◦partial or brief coverage, ✗outside primary focus.*

**Ext.** **Video** **Cond.** **Select.** **Causal** **Adher.** **Survey / roadmap** **Primary lens** **state** **priors** **arch.** **reading** **stream.** **eval.**

## Agentic & harness views

✓ ✓

-

-

-

- Agent Harness \[23\] Agent runtime ✓ ✗ ✗

-

-

- Agentic Visual Gen. \[24\] Controller autonomy ✗ ✗ ✗

-

-

- Agentic World Modeling \[163, 164\] Agent world proxies **Video world-model views** ✗ ✓ ✗ ✗

-

- Visual World Roadmap \[159, 165\] Implicit video WMs ✓ ✗

-

-

-

- Video World Centrism \[158\] World–video cycle ✗ ✓ ✗ ✓

-

- Interactive & Action WMs \[160, 166, 167\] Action / embodied ✓ ✗ ✗

-

-

- From Pixels to States \[168, 169\] Explicit game state ✗ ✓ ✗ ✗

-

- Mechanistic Video WMs \[170\] Internal state probing **Control, backbones & graphics / 3D** ✓ ✓ ✗

-

-

- Controllable Video Gen. \[171\] Control modalities ✗ ✓ ✗ ✓ ✗

- Video Foundations & Post-Tr. \[172, 173\] Backbones & RL ✓ ✗ ✓ ✗ ✗

- Neural Rendering STARs \[161, 162\] Graphics shading ✓ ✗ ✗ ✗

-

- 3D & 4D World Modeling \[174\] Native 3D/4D worlds

✓ ✓ ✓ ✓ ✓ ✓ **This survey** **Generative rendering**

### 1.6 Contributions

- A factor-level **specification ladder** for conditional video generation ordered by coverage, precision, and state authority, defining tier 3 by upstream scene construction, splitting clip-level (3a) from causally streamed (3b) regimes, and distinguishing the graphics-derived geometry lineage from R2V customization (Chapter 2, Figure 4).

- An analysis of **why external specification is gaining ground now** (physical consistency, longhorizon memory, iteration cost), **why generative completion of coarse proxies remains useful** **alongside classical rasterization**, and what differentiates 2026 stateful and real-time renderers from 2023 control workflows (Section 1.4, Chapter 3).

- A **renderer-centered review** focused on tier 3—covering source-to-injection interfaces and mapversus-clay trade-offs, selective reading of rough proxies, control-preserving training and distillation, streaming memory and latency at tier 3b, and adherence evaluation (Chapters 4–8)—backed by a verified bibliography and a system master table (Appendix B).

- A direct comparison with **implicit end-to-end video world models** (Chapter 9), together with concrete empirical criteria under which external specifications would become unnecessary (Section 9.4).

### 1.7 Organization

Figure 3 outlines the structure of the paper, following an external specification from its upstream construction through the renderer pipeline to adherence evaluation and open challenges. Every result we quote is as reported in the cited work, and none was re-measured, so numbers obtained on different hardware, data, or benchmarks are not directly comparable. The experiments and checks proposed in Chapters 6, 8, and 10 were not run for this survey.

![Figure 3](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-02.png)

***Figure 3. Roadmap of the survey.** The track starts from the framework (Chapter 2) and the domains that drive it (Chapter 3), follows a tier-3 specification through the renderer (Chapters 4–8), and passes the competing end-to-end path (Chapter 9) before the open problems and outlook (Chapters 10–11).*

## 2 Definition and Framework

### 2.1 An operational, per-factor definition

Generating a video entails decisions across several distinct content factors (Table 4). To avoid an all-or-nothing label, we define “generative renderer” factor by factor: a video model acts as a *renderer for a given* *factor* whenever that factor is specified explicitly outside the generator prior to sampling. For example, a character portrait fixes identity and wardrobe, a voice sample fixes vocal timbre, a physics rollout fixes object trajectories, a timestamped caption fixes event timing, and an untextured white-box pass fixes layout, coarse geometry, and camera framing. The subset of factors settled upstream then determines how far a system acts as a renderer. We group these eight factors into an *appearance specification* (who appears, how they look and sound, and how the shot is lit and graded) and a *spatiotemporal specification* (scene geometry, motion, camera movement, and event timing).

Defining rendering per factor avoids artificial boundary disputes. A subject-driven generator conditioned on a single portrait still invents motion, camera work, and background, so calling the entire model a renderer would stretch the term. At the factor level, it renders subject appearance and generates the dynamics. The same lens maps onto the ladder of Section 2.3. Text prompts describe factors loosely, and R2V pipelines anchor identity, look, and occasionally voice or motion patterns. Structural proxies fix layout, geometry, motion, and camera, and full G-buffers also specify surface materials.

### 2.2 Where the model ends

Modern pipelines increasingly package upstream planning and video synthesis inside a single product: OmniHuman-1.5 uses a multimodal large language model (MLLM) to plan gestures before synthesis \[27\],

***Table 4. Content factors of a video specification.** Factor icons follow the tier palette across all tables: gold for appearance, plum for spatiotemporal structure, teal for text, and coral for multimodal compositions.*

## Factor What it specifies

## Appearance specification

## Typical upstream input

Identity Which specific characters or objects Subject reference portrait appear

Appearance Wardrobe, surface materials, and Reference images; G-buffer albedos scene look

Speech and sound Dialogue, vocal timbre, and sound Voice sample or synchronized audio track effects

Style and lighting Illumination, color grade, and visual Style frame; environment map style

## Spatiotemporal specification

Layout and geometry 3D placement, shape, and occlusion White-box render; 3D boxes; depth / normals Motion Articulated pose and object Skeleton sequence; physics rollout trajectories

Camera Viewpoint trajectory and framing Camera extrinsics / intrinsics; clay render Events and timing Discrete state transitions and shot Timestamped script or state update timing

and Kling-Avatar first generates an intermediate multimodal “blueprint” \[28\]. Classifying such systems requires a clear rule for where external specification ends and internal generation begins.

We draw this boundary by *inspectability prior to sampling*: a component counts as external specification whenever it settles a content factor in an explicit, inspectable intermediate representation—such as rewritten text, reference assets, spatial layouts, trajectories, or executable program state—before the video generator samples frames. Packaging and training regime do not move this boundary. A planner remains upstream even if it ships inside the same commercial product or is trained jointly with the denoiser, whereas uninspectable latent planning tokens that evolve only inside the diffusion transformer remain internal to the generator \[170\]. Under this rule, MLLM directors that emit readable shot scripts or spatial blueprints \[27, 28\] and coding agents that output Blender or Three.js drafts \[38, 45\] act as upstream specifiers, and the downstream video model is the renderer that executes them.

### 2.3 The specification ladder

External specifications vary along three dimensions. *Coverage* asks which of the eight content factors from Section 2.1—four appearance factors (A: identity, appearance, voice, style) and four spatiotemporal structure factors (S: layout, motion, camera, events)—an input addresses. *Precision* asks how tightly each factor is constrained: left *open* to the generator, *described* in words, *exemplified* by a reference asset that the output should resemble without pixel-level alignment, or *aligned* frame by frame with the output video, as in a clay render or skeleton sequence. *Authority* asks which component serves as the source of truth over time. Prompts and reference bundles act as soft guidance that a generator interprets and may override, whereas at tier 3 an external engine, program, or simulator maintains the authoritative state of what exists and happens, either for a single clip or across an interactive session (Section 2.6).

Figure 4 shows how factor coverage and constraint precision step up across the four tiers, together with the two historical lineages that feed into them. At tier 0 (*text specification*), words loosely describe both appearance and dynamics and leave concrete execution to the generator. At tier 1 (*appearance anchoring*), subject reference images exemplify identity and visual appearance, while layout and dynamics stay largely open or text-described. At tier 2 (*compositional specification*), bundles of images, video clips, audio tracks, and timed text exemplify appearance factors and guide motion, camera, or event timing, leaving the video model to read, disentangle, and route each condition into a coherent shot. At tier 3 (*external* *structure*), frame-aligned structure constructed outside the model fixes all four spatiotemporal factors while appearance references supply visual look, and the renderer preserves surface consistency through visual memory when chunks stream over time. The flanking arrows in Figure 4 show that the *appearance* *lineage* climbs through tiers 0–2 into tier 3’s appearance slot, whereas the *geometry lineage* enters tier 3 directly from computer graphics and bypasses tiers 1–2.

Table 5 turns these dimensions into concrete classification rules and settles the main boundary cases. Entry

![Figure 4](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-03.png)

***Figure 4. The specification ladder.** Inputs step up from text prompts (tier 0) and subject images (tier 1) to multimodal compositions (tier 2) and externally constructed structure (tier 3). The 2 × 4 cells give factor precision for appearance (A) and structure (S). Flanking arrows trace the appearance lineage through tiers 0–2 into tier 3 and the geometry lineage directly from computer graphics into tier 3. Table 5 gives the rules and the 3a/3b split.*

***Table 5. Tier classification rules along the specification ladder.** Each tier is defined by condition provenance, constraint precision, specification timing, and state authority. The pre-fixed (tier 3a) versus streamed (tier 3b) split is orthogonal to inference speed (Section 2.3). Table 19 catalogs representative systems across tiers 1–3b.*

## What is specified?

## Tier Condition Precision

## Described or referenced content

## When, and by whom?

## Timing Authority

Text prompt Described Input-dependent Generator interprets **T0**

Subject images + text Exemplified Input-dependent Generator interprets **T1**

Composed references; Exemplified / Input-dependent Generator interprets **T2** aligneda recorded controls supplied references

## Externally constructed structure

## Pre-fixed

Constructed structure Aligned External clip **T3a** before sampling specification

## Streamed

Constructed structure Aligned External evolving state **T3b** during generation

aPose or depth extracted from recordings can be frame-aligned and still belongs to tier 2. Timing does not define tiers 0–2, and the fixed/streamed distinction applies to constructed structure at tier 3. Tiers classify specifications, not output quality.

into tier 3 is governed by *provenance*: frame-aligned structure must be constructed upstream—by an artist, program, game engine, or simulator—so that the underlying scene can be edited and re-rendered. Pose sequences or depth maps extracted from existing footage can look identical as tensors and be frame-aligned, yet they replay motion from a fixed recording with no editable external world behind it, so they remain at tier 2 (extending the canonical compositional bundle shown in Figure 4).

Within tier 3, *specification timing and causality* separate two operating modes. At tier 3a (*pre-fixed clip*), the structural inputs S1:T for all T steps of the clip are finalized before sampling begins and cannot change mid-rollout. This mode covers clay previsualizations, commercial clay-reference modes, and pre-fixed programmatic clips such as VideoCoCo and Code World Model (CWM) \[3, 45\]. At tier 3b (*causal evolving* *state*), structural chunks arrive online from a persistent upstream state that user or agent actions can modify during generation, as in Matrix-Game 4.0 and Wizard \[7, 97\]. The renderer then has no access to the structural chunks S(\>k)that follow the current chunk k (formalized in Section 2.7) and faces strict

visual-memory, intervention, and latency constraints. The 3a/3b split is orthogonal to wall-clock frame rate: distilling a pre-fixed clip renderer to run faster than real time leaves it at tier 3a (no causal loop with an evolving state), whereas a causally streamed or multi-turn stateful renderer that runs well below real time (e.g., FrameDiffuser or Streaming CWM) still operates at tier 3b. Chapters 4–6 address challenges shared across tier 3, and Chapter 7 examines the interactive runtime of tier 3b.

## Clarifying the boundaries of the ladder

1. **Coverage or alignment alone does not imply tier 3.** A multimodal bundle of images, clips, audio, and timed captions can touch every factor, and depth or pose estimated from real video is frame-aligned. Tier 3 also requires the structure to be editable and constructed upstream. 2. **Tiers classify specifications, not historical stages.** Structural rendering grew out of computer graphics and video translation (Section 1.3), and tier-3 systems now adopt the R2V pathways of tiers 1–2 to supply appearance. 3. **Systems are placed by their received inputs, not by application domain.** An avatar driven only by a portrait and speech audio sits at tier 2, whereas one driven by explicit 3D facial or body parameters from an engine sits at tier 3. Likewise, Cosmos-Transfer sits at tier 3a when conditioned on simulator depth and at tier 2 with depth estimated from captured video. 4. **Higher tiers are not inherently better.** Climbing the ladder trades ease of prompting for explicit scene authoring. Projects that need consistent characters without persistent 3D state are often best served at tiers 1–2. Tier 3 pays off when spatial relationships, physical outcomes, or interactive state must persist, be edited, or be verified.

Workflows move to richer specifications when simpler inputs break down (Table 5): text prompts drop attributes and leave geometry open, single portraits are copied together with their pose and background, and multi-reference bundles tangle attributes or leak unwanted actors from motion clips. Tier 3 resolves these ambiguities but introduces failure modes of its own, which Chapters 4–7 examine. Throughout the survey, we use “reference route” as shorthand for tiers 1–2 and “structure route” for tier 3. More generally, the “renderer route” denotes any pipeline in which a video model renders an externally constructed specification, and Chapter 9 contrasts it with the end-to-end route.

### 2.4 The condition determination matrix

At every tier, effective conditioning is selective. Table 6 maps common conditioning signals to the factors they are meant to govern. An identity portrait should specify facial features and clothing but leave the photo’s pose, studio lighting, and background open. A motion reference clip should convey choreography or camera movement while keeping its original actors out of the shot. An untextured white-box pass should dictate layout, occlusion, and camera motion, not flat gray shading or placeholder keyframing.

### 2.5 When conditions overreach

Many seemingly unrelated artifacts across conditional video generation stem from breaking that selective contract: a condition spills into factors it was never meant to control. At tier 1, over-conditioning on a reference photo produces rigid copy-paste outputs, and at tier 2, cross-entity leakage swaps garments or faces between characters. At tier 3, structural inputs can leak either incidental surface appearance or unnatural placeholder motion. Figure 5 illustrates pose copying at tier 1 and color leakage at tier 3a. Early structure-conditioned models and zero-shot foundation backbones frequently copy the flat shading or conflicting colors of a draft, and on WorldDraft conflicting draft colors still persist in 27–64% of source-color probes across its 12 models \[16\]. Paired fine-tuning largely curbs gray-surface leakage on neutral proxies, and the dominant failure shifts toward verbatim copies of stiff keyframing or faceted low-poly silhouettes (Section 5.4). Techniques that limit overreach, such as restricting structural guidance to early denoising steps, injecting localized first-frame visual cues \[16\], or spatially masking attention, recur throughout Chapters 4 and 5 and are summarized in Appendix C.

***Table 6. Condition determination matrix.** Marks give the intended conditioning contract: ✓primary factor; ◦ task-dependent factor; – outside the intended transfer.*

## Appearance specification

## Condition

## Spatiotemporal specification

ID Look Audio Style Geom. Motion Camera Events

## Appearance and performance references

✓ ✓ Identity image – – – – – –

-

-

- Reference video – – – – –

✓ Audio – – – – – – –

## Spatial and motion specifications

✓ ✓a ✓ White-box render – – – – –

✓b ✓ G-buffers – – – – – –

✓ Semantic map / boxes – – – – – – –

✓ Skeleton / body mesh – – – – – – –

✓ Simulated trajectory – – – – – – –

## Timed instructions

✓ Timed event text – – – – – – –

Look covers surface appearance and materials, Style covers lighting and grading, and Geom. covers layout and occlusion.aIntended trajectory and timing, excluding stiff placeholder keyframing.bSurface attributes supplied in the buffers.

**The precision–completion trade-off: finer proxies are not monotonically better**

A finer proxy fixes structure more precisely but leaves less for the renderer to complete, and it carries more of its own appearance into the output. We call this the *precision–completion trade-off*. Recent tier-3 systems and benchmarks point to three regimes of proxy granularity: 1. **Dense engine buffers** (G-buffers, intrinsic channels, full meshes \[66, 71, 75\]) pin surface geometry and motion closely, but shift full asset and animation authoring back upstream. 2. **Mid-fidelity previsualizations and explicit skeletons** sit in an error-prone middle regime. In zero-shot or prompt-conflicting settings, dense synthetic shading latches onto cross-attention and degrades text-specified appearance binding (in all 10 open-weight models and 11 of the 12 models evaluated on WorldDraft \[16\]). Even frontier multi-reference generators trade completion for preservation as proxy detail rises from block-outs to detailed meshes (+1.1 to +6.7 Preserve vs. −4.8 to −7.9 Complete across five models on ProxyGenBench, e.g., +2.1 vs. −6.0 for Seedance 2.5 and +2.9 vs. −7.2 for Kling 4.0 \[175\]). In fine-tuned renderers, rigid placeholder limb keyframes and low-poly meshes similarly overconstrain the prior into stiff articulation and blocky silhouettes \[13, 15\]. 3. **Coarse semantic and mechanic proxies**—such as oriented boxes, root-driven mannequins, or capsule hit schedules paired with character sheets \[6, 8, 9\]—fix trajectories, contact timing, and causal outcomes, leaving natural limb motion and secondary dynamics to the video prior. Pairing coarse and fine proxies of one event in training lets structural detail be chosen per interaction \[6\].

### 2.6 World state versus visual memory

Whereas Section 2.5 concerns an external condition spilling into unconstrained visual details, streaming rendering introduces the converse risk from inside the generator: cached visual history overriding an updated external state. At tier 3, ground truth over what exists in the scene and how it evolves resides in an upstream system, which advances state through an explicit transition rule F and projects it into a visual proxy:

![Equation 1](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-01.png)

where st stores entities, poses, persistent IDs, rules, and hidden variables, at denotes user or agent actions, Ct specifies the camera, and P compiles the visually relevant state into proxy Pt (Figure 6).

Although the video model does not own st, it maintains *visual memory*—via reference tokens, attention sinks, rolling KV caches, or retrieved frames—to keep fine textures, faces, and lighting consistent over time.

## Supplied condition Requested result

## Reference image

**T1**

Upright product photo

Lay the shirt on a sunlit rock.

*Saber (Zhou et al., CVPR 2026, Fig. 5). Center uses mask augmentation. Right omits it.*

**T3a Fixed structure**

Dense proxy and forklift detail

Yellow body with a navy band.

*WorldDraft C05, MiniMax-H3 at 4.5 s. The center uses a P1 proxy and the right uses P2.*

## Observed failure

**The shirt stays upright.**

**The lower body stays red.**

***Figure 5. Two examples of condition overreach.** At tier 1, the shirt reference specifies its design. Without mask augmentation, Saber also copies its upright presentation \[176, Fig. 5\]. At tier 3a, the forklift proxy specifies geometry and motion, while the prompt calls for a yellow body with a navy band. Both MiniMax-H3 frames show WorldDraft case C05 at the same instant with conflicting proxy colors. The coarser simulation proxy yields a yellow body, whereas the denser previsualization proxy leaves red on the lower body \[16\].*

![Figure 6](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-04.png)

***Figure 6. System architecture of an externally specified generative renderer.** An engine, simulator, or program maintains authoritative state st and compiles it into structural proxy Pt. The renderer reads the proxy with appearance references, text or event cues, and optional camera inputs, and its output frames update visual memory mk. Dashed arrows compare the proxy and output in a proposed runtime adherence check (Chapter 10).*

The two roles should stay separate: world state governs *existence and dynamics*, whereas visual memory governs *surface appearance*. Cached frames must never revive an entity that st has removed or pull a knocked-down fighter back to his feet, nor should st have to specify every fabric fold or specular highlight. Recent interactive renderers build this separation into their memory mechanisms. Matrix-Game 4.0 recomputes history KV caches without structural control signals, so cached tokens carry appearance but no outdated geometry \[7\]. Wizard masks cached tokens from a character’s prior form after an agent triggers a transformation \[97\], and Programmable World Model ties each external object to a dedicated identity slot \[4\]. Mallea maintains an explicit object texture memory indexed by program-defined white-box entities and refreshes entries when materials change \[100\]. An analogous division appears in multi-shot tier-2 pipelines, where character sheets fix how the cast looks while the shot list decides who enters each frame.

### 2.7 Formalization and the renderer’s obligations

Formally, a generative renderer is a conditional generator over video chunks coupled with a bounded memory update (Table 7):

![Equation 2](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-02.png)

where Rθ generates chunk Y(k), S(k)denotes the structural input for chunk k (empty at tiers 0–1, extracted from recordings at tier 2, and constructed upstream at tier 3), R collects image, video, and audio references, c(k)provides text or timed event descriptions, and mk is the visual memory updated by M. Pre-fixed tier-3a clip rendering corresponds to a single chunk with empty m0.

***Table 7. Notation for external world state and conditional video rendering.** Chapter-specific symbols such as Lg, TITP, Tchunk, and ∆are defined where they are first used.*

## Symbol

## Meaning

t, k World-state step and output-chunk index, respectively Authoritative external state, action, and camera at step t State transition function, proxy compiler, and compiled proxy Structural inputs, multimodal references, and text for chunk k Combined external specification supplied to the renderer Rendered video chunk and conditional generator Bounded visual memory and its update rule Specified content factors and unconstrained complement Factor measurement operator and acceptable value set Factor-level discrepancy metric and tolerance

![Equation 3](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-03.png)

![Equation 4](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-04.png)

![Equation 5](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-05.png)

![Equation 6](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-06.png)

![Equation 7](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-07.png)

![Equation 8](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-08.png)

![Equation 9](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-09.png)

![Equation 10](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-10.png)

Provenance separates recorded structure S (tier 2) from externally constructed structure S (tier 3). At tier 3, S(k)packages the proxies Pt within chunk k, and S(\>k)denotes future structural chunks. The generator’s prior over unconstrained factors is pprior. Camera Ct is distinct from the full specification C, and neither t nor k counts diffusion denoising steps.

Under tier 3b streaming, realized future conditions S(\>k)are unavailable when generating chunk k, and any internal prediction of future motion carries no authority to override subsequent upstream states. Let D(C) denote the subset of factors governed by C = (S, R, c), Φf a measurement operator for factor f (such as a face embedding for identity, a depth or point-track estimator for geometry, or a lip-sync scorer for speech), and Af(C) the set of acceptable values—allowing, for instance, a portrait to fix identity without prescribing a single pose. With a factor-level discrepancy df extended to sets as df(z, V) = infv∈V df(z, v), an ideal renderer satisfies

![Equation 11](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-11.png)

while avoiding leakage from properties of C outside the intended transfer (Table 6). The first condition keeps every specified factor within tolerance ϵf, and the second leaves the unconstrained factors¯D(C) to the generator’s prior. Equation (3) is not a direct training loss. It captures the evaluation logic behind metrics such as proxy point-track error \[14\] and factor-grounded checklists for reference-conditioned generation \[35\], and it yields three requirements used throughout later chapters: *condition fidelity* (respecting all specified factors), *temporal fidelity* (keeping unconstrained details coherent across chunks without peeking ahead), and *interactive fidelity* (reflecting upstream state edits promptly and accurately).

### 2.8 Backbones and native pathways

Nearly all renderers in our core corpus adapt pretrained latent video diffusion or flow-matching models \[177–179\] built on diffusion transformers \[180\]. Current tier-3 research concentrates heavily on two open backbone families (Table 16 in Appendix A): Wan \[181\], whose Fun-Control checkpoints expose dedicated spatial control latents \[182\], and MiniMax-H3, a 33B single-stream transformer whose Ref2VA variant places text, reference videos, audio, and the tokens of the generated video into one shared full-attention sequence \[14, 57\]. As Chapter 5 discusses, the conditioning interface a base model exposes natively accounts for much of the architectural variation across recent renderers. PlayGen2 is an instructive exception: a compact renderer trained from scratch that cross-attends to depth and semantic projections of a learned explicit state alongside RGB history \[103\].

Multi-reference backbones at tiers 1–2 follow two corresponding patterns. Closed commercial platforms (Veo 3.1, Kling 3.0 Omni, Seedance 2.0 and 2.5) and unified models such as Kling-Omni and MiniMax-H3 expose native omni-reference interfaces that place interleaved images, video clips, audio, and text into one shared attention context \[1, 53–57\]. Open modular frameworks instead attach reference conditioning to text-to-video backbones through VAE reference tokens, dedicated visual encoders, or MLLM connectors that route multiple subjects to their intended roles \[49, 50, 67, 130–132\].

### 2.9 Scope

- **Core scope (tier 3).** Systems that synthesize video from externally constructed, frame-aligned structure, including learned-state renderers that project an explicit state into such structure \[103, 183\]; methods adapting pretrained backbones to coarse spatial proxies or engine buffers; causal streaming runtimes for live state updates; and benchmarks of structural or programmatic adherence.

- **Selective context (tiers 0–2 and adjacent paradigms).** Subject- and multi-reference generation (tiers 1–2) as the source of appearance conditioning; captioning and prompt rewriting (tier 0) as the earliest upstream specification (Section 1.1); recording-derived control such as pose-driven animation \[184\]; camera re-rendering of captured videos—which shares the term *generative rendering* \[185–189\] and overlaps with trajectory redirection \[190\]; unified video-and-4DGS world generators \[191\]; and hybrid world models whose learned network advances an explicit state before rendering \[192–194\].

- **Out of primary scope.** Unconditional or text-only video synthesis, high-level agent planning decoupled from rendering interfaces, and purely implicit action-conditioned world models (covered only as a foil in Chapter 9). Short-drama production workflows are analyzed only in Chapter 3.

## Takeaways

- A video model acts as a renderer for each content factor settled explicitly upstream, and the specification ladder orders inputs by factor coverage, precision, and state authority.

- Tier 3 requires editable structure constructed upstream, not extracted from footage. Its split into pre-fixed clips (3a) and causal streams from evolving state (3b) is orthogonal to inference speed.

- Across all tiers, characteristic artifacts, such as copied stiff placeholder motion at tier 3, arise when conditioning signals overreach into factors they were not meant to govern.

- Upstream systems hold ground truth over what exists and happens, whereas the renderer maintains visual memory only to keep surface appearance consistent.

## 3 Who Decides What Happens Next When Video Models Become Renderers?

Consider a shot in which a red ball rolls down a ramp and knocks aside a blue ball blocking the exit. A text description leaves the video model to decide how steep the ramp is, where the two balls meet, and what the collision looks like. Now add three different requirements to this shot: a director wants the impact to occur half a second later, a player wants to remove the blue ball before the collision, and a robot must reach out and pick it up. In all three cases the blue ball leaves its original position, but what determines that outcome changes with the task. The director needs to reshoot the same event with one change, the game must compute the consequences of an intervention, and the robot must detect whether the gripper has closed on the ball or on empty space.

Each requirement hands the decision to a different party, and this chapter follows that division (Figure 7). In creative production the director decides, together with agents acting on the director’s behalf (Section 3.1). In interactive worlds an engine or program holds the state and decides what follows an action (Section 3.2). In physical and embodied simulation a simulator decides the trajectory, and in robot control the physical scene has the final say (Section 3.3). Across the three, planning is increasingly done by agents that write their decisions down as a script, a 3D scene, or a program, and the video model’s role narrows from inventing the event to rendering what they write. Each family feels one of the three problems of Section 1.4 most acutely: the cost of revising a shot, the memory of entities and rules, and physical consistency, respectively. Each has also climbed to a different tier of the ladder (Figure 4). Section 3.4 summarizes what each family asks of the renderer, and Chapter 9 asks whether these decisions should leave the model.

![Figure 7](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-05.png)

***Figure 7. One shot, three decision loops.** Rows are the chapter’s three families, each with its change to the ramp shot, and columns are the roles in each loop, which closes beneath its row. Agents (rounded) plan from outside the loop, except in robot control, where a planner replaces the video model, which supplies training video and predictions from outside. Tiers refer to the ladder of Figure 4.*

### 3.1 Creative production: the director decides

Many videos satisfy the description “two balls collide.” A steeper ramp, a faster red ball, or camera movement that emphasizes the impact are all choices the creator has left unspecified. The problem changes once the director has seen a first draft and asks to move only the blue ball slightly to the right, so that the impact comes half a second later, while keeping the rest of the setup. Both versions may look realistic in isolation, yet viewers see what the displacement changes only if the release point, the ramp, and the camera stay fixed. Generating a sample requires less information than making a targeted revision to the same scene, which is why creative production feels the cost of revising a shot most directly.

The first thing a production holds fixed is the cast: each character must **References fix the cast.** keep the same face, wardrobe, and voice across cuts, which a text prompt describes but does not pin down (Table 5). Reference-to-video interfaces answer this need. Movie Weaver binds several concepts in one generation \[126\], and by 2026 multi-subject references had become native inputs of Veo 3.1, Vidu, Kling 3.0 Omni, and Seedance (Section 1.3) \[1, 53, 55, 195\]. Production tools keep the remaining decisions with the director: in Google’s Flow, a person selects the references and decides when to join shots \[196\]. Controlled comparisons show both what references add and what they cost. With the same Wan2.2 backbone, starting each shot from a reference keyframe raises MSVBench cross-shot consistency from 2.15 to 2.86 \[197\], and on EntityBench a per-entity reference memory keeps faces more consistent across shots than multi-shot generators driven by text \[198\]. In exchange, the text-only model scores higher on physical plausibility in the same MSVBench comparison, and on MuSS the reference-driven Phantom copies its reference outright in 18.5% of clips \[199\].

References fix how characters look, while continuity **Agents and explicit scenes fix the blocking.** also depends on what they do and who sees it. In a short drama about a secret handover, a close-up of the handover and a separate shot of a bystander may each work well, yet together they can show a character who should stay uninformed witnessing everything. DramaChain Bench, developed by Tencent Hunyuan and collaborators, finds this in a full script-to-clip pipeline: annotators rate the single shots of one episode 3.23–4.00 on a five-point scale, but the same footage only 1.67 as a sequence, because actions, character portrayals, and the arrangement of scenes and props do not match across cuts \[25\]. Productions therefore delegate these decisions to agents and, at the top of the ladder, fix them in an explicit scene. One Sentence, One Drama records the characters, key props, and start and end states of each shot and

arranges the characters in a shared 3D scene before generation, and in its ablations removing this 3D first-frame step mainly degrades the continuity of character positions and layouts \[200\]. World Narrative Model lets agents build editable scene, action, and camera previsualizations that the director adjusts before rendering, which places the workflow at tier 3a \[26\]. In VOL-Agent, adding Blender white-box renders to the references of MiniMax-H3 raises its Gemini-judged score from 3.745 to 4.149 \[201\]. The agents still fall short on long briefs: on VAHBench, the completeness of delivered episodes falls from 0.647 for the shortest brief to 0.284 for the longest \[202\].

The same pattern holds within a single perfor- **Digital humans plan the performance upstream.** mance. A portrait and an audio track fix who speaks and what they say, which places a talking head such as VASA-1 at tier 2 \[203\], but the audio leaves open whether a character who calls out a name faces the camera or turns toward the person being called. OmniHuman-1.5 therefore adds a multimodal large language model (MLLM) that plans actions and expressions for each segment before the video generator renders them, and removing this planning raises motion unnaturalness in paired human judgments from 0.37 to 0.58 \[27\]. Kling-Avatar turns speech, reference images, and instructions into a storyline that is first rendered as a blueprint video, whose keyframes then anchor sub-clips generated in parallel \[28\], and TalkingMachines places an audio LLM upstream of a real-time avatar generator \[204\]. Because these planners fix the performance in an explicit, inspectable form before the video model samples, the boundary rule of Section 2.2 counts them as external specifications even when they ship in the same product.

Most short-form and commercial work still stops at **Short drama has begun to climb to tier 3.** tiers 1–2, since regenerating a clip costs little when no 3D state must persist between shots. Tier 3 pays off when blocking, contact, or camera trajectories must hold exactly, as in the revision of the ramp shot. World Narrative Model cites production houses that need 20–50 generations on average for one usable shot. Its white-box frames condition Seedance 2.0, and in its user study the attempts per shot fall from 18.6 to 5.1 for novices and from 9.4 to 3.2 for professionals \[26\]. Video models now accept such drafts directly: Seedance 2.5 lets users build a scene’s structure, poses, motion paths, and camera angles from untextured 3D models, and Kling 4.0 takes a white-box video as a reference for motion and spatial information \[1, 205\]. Drafts are also getting cheaper: MAVE reconstructs an editable 3D block-out from an existing film shot at an average API cost of $0.054 \[206\], and a short-drama practitioner interviewed for PrevizWhiz names generating in 3D and then transferring the result as the next best approach \[207\].

### 3.2 Interactive worlds: the engine decides

A correct collision covers only one possible player choice. If the player can remove the blue ball beforehand and then turn the camera elsewhere, the system must track a fact that is invisible in the current frame but changes subsequent motion. End-to-end video world models keep such facts implicitly in pixels and context, and memory is where they fail. On CombatStateBench, Programmable World Model, whose renderer follows an engine-held state, reaches 98% state accuracy, against 8% for LingBot-World 2.0, which receives state changes only through prompts \[4\]. BoxWorld succeeds on 97.3% of counterfactual pairs against at most 16.2% for its baselines, which include end-to-end world models \[8\], and on PROWBench proxy-conditioned models place entities better than camera-conditioned world models in 38 of 40 scenes \[15\]. Part of the gap lies before memory, in actions that never happen: in 41 of 43 baseline clips on MIST the requested change is never executed, and rewriting the instruction alone improves the same generator on WRBench \[208, 209\]. These benchmarks are designed around external state, which favors the renderer route, so the size of the gap should be read with that in mind.

Game engines already hold layout, rules, and state. Matrix- **Engines leave only the rendering open.** Game 4.0 names four problems of video-only game worlds (no continuous external correction, accumulating errors, uncompressed frame-based memory, and limited gameplay mechanics) and responds by keeping rules in code and state in an engine while a causal video model renders low-poly frames \[7\]. Magpie separates an Unreal Engine game from an independent render server that receives a text prompt and a first frame at initialization and afterwards only white-box frames and camera poses, never actions or game state \[210\]. AlayaRenderer-Flash renders five engine G-buffers in real time with a text-controlled style that can change during streaming \[75\], and AnyGameRenderer re-renders crude footage of agent-made games \[37\]. Adoption points the same way: DLSS 5, a real-time neural rendering model that infuses game frames with photoreal lighting and materials \[71\], shipped with NBA 2K27 in September 2026 \[119\]. Since

engines, levels, and game logic exist before any video model is attached, the renderer adds appearance to a world whose structure is already paid for.

In Code World Model (CWM), a coding agent intervenes when **Streaming separates tier 3a from 3b.** a new goal arises or the rules must change, a running program updates positions, collisions, and timers, and a compiler converts the state in view into coarse, frame-aligned images that condition the generator \[3\]. In its qualitative experiments a complete proxy sequence is recorded under player control and then rendered, so the conditioning is fixed before generation begins and CWM sits at tier 3a. Matrix-Game 4.0 instead streams engine frames to the renderer while the player drives, which places it at tier 3b. Its chase mode shows why the engine must keep what a frame does not show: the player must stay close to a target vehicle for five seconds, so two drives with nearly identical current frames can end differently depending on a timer that only the engine holds \[7\]. External state does not remove the memory problem altogether, since a renderer can still drop an entity that the engine keeps (Section 9.3). Identity is the hard part: on OPIS, eight generators score 85.6–93.5 on whether objects are present but only 28.1–36.9 on whether each is the same object as before, and identity falls further as scenes hold more objects \[211\].

### 3.3 Physical and embodied simulation: the simulator and the scene decide

Physical consistency is where standalone generators fail most visibly. In a controlled 2D physics testbed, Kang et al. find that video diffusion models trained from scratch fail to abstract the underlying rule out of distribution and mimic the closest training example \[212\]. For robots, visual quality is also a poor guide to usefulness. On Dream.exe, Veo 3.1 reaches only 3.3% binary task success at Level 1, and physical plausibility ratings are uncorrelated with success \[213\]. On WorldArena, a visual-quality score that correlates with human ratings at r = 0.825 correlates with action-planning utility at only r = 0.360 \[214\]. Generated futures also fail as input to a fixed inverse-dynamics model \[215\] and predict policy success only moderately when used as evaluators \[216\]. Even a perfect prior would not supply the initial conditions of a particular event, a point Chapter 9 develops.

Simulators compute the physics before **Simulators and coding agents supply the conditions.** rendering. PhysGen simulates rigid-body dynamics from a single image and renders the result, and WonderPlay conditions a video generator on coarse 3D dynamics from a physics solver. Human raters judge both clearly more physically plausible than their baselines \[29, 30\]. Coding agents make the specification executable and editable. VideoCoCo writes a Blender program whose clay draft a video editor refines, raising the PhyGenBench score from 0.475 for its OmniWeaving baseline to 0.558 \[45\], and Video-Coder trains the agent to revise layouts and timing from execution errors and rendered previews \[90\].

Agents also choose the conditioning itself. VideoGen-Agent trains an 8B policy that, for each shot, can retrieve a portrait to establish identity or, for a collision, run a simulator and pass the resulting optical flow to the video generator \[217\], and Coda-DaVinci decides for each task whether to build a proxy and adapts its granularity to each entity \[218\]. This planning transfers across tools and generators. Upgrading VideoGen-Agent’s generation tools without retraining the agent raises its VABench score from 75.6 to 86.1 \[217\], and NEWTON’s planner, tools, and verifier raise the joint physical and semantic pass rate on the same 100 prompts by 8.4 points for LTX-Video-2B and 6.7 points for Veo 3.1 \[219\].

Here the simulator supplies the scene and **For robots, the renderer closes the gap to real footage.** the renderer adds realism. Augmenting real demonstrations with Cosmos-Transfer2.5 lets a pick-and-place policy succeed in 24 of 30 trials across the training setting and nine unseen variations, against 1 of 30 without augmentation \[220\], although in RoboVIP’s tests the same augmentation lowers a diffusion policy’s success in an open scene while raising it in a cluttered one \[221\]. Rendering simulator trajectories into photorealistic multi-view video lifts RoboRender’s policies from 10% to 71% average success on eight real tasks \[222\]. SimPWM renders a simulated robot whose arm follows the proxy more closely than in end-to-end models, and simulating the objects as well cuts missed pick-ups from 54% to 38% \[223\]. Driving pipelines such as SimGen and Cosmos-Drive-Dreams render simulator layouts, maps, and 3D boxes into video \[32, 224\], and with Seedance 2.0 fixed, TrafficImag’s conditioning interface more than doubles success on counterfactual roadside scenes over direct prompting \[225\]. In each case the renderer mainly adds appearance. In Code as Worlds, re-rendering simulator output with a video model halves the distance to the distribution of real video while trajectory error stays about the same \[226\], so the

renderer’s value depends on how faithfully the conditions describe the scene. The tier follows the source of the structure, as the Cosmos-Transfer example in Section 2.3 shows.

Once a game engine registers a successful pickup, **In robot control, the scene has the final say.** it can make the blue ball move with the gripper in the next frame. A real gripper closing on the ball may merely touch its edge, and a predicted video may show the ball rising with the hand while the next step still has to observe whether it has left the tabletop. A rendered or predicted future is therefore one input to the next action, alongside task planning and execution feedback. World action models such as DreamZero predict video and actions jointly \[227\] and use the predicted video in two ways. As a training signal it can be dropped at inference: Fast-WAM generates no future at test time, yet removing video co-training lowers its RoboTwin success from 91.8% to 83.8% \[228\], although it reaches only 45.0% on 15 new tasks \[229\]. As a runtime specification it must be corrected by observation: when LingBot-VA acts on stale predicted frames, its long-horizon success falls from 85.6% to 32.9% \[230\]. Robot-use agents drive the robot through code from camera feedback and revise their programs after a failure \[231–233\], and Chapter 9 compares where these designs place planning, while Section 10.1 returns to such agents.

### 3.4 What the domains ask of the renderer

Every domain starts with text (Section 1.1) and climbs when text fails, and the party that decides shapes what the renderer must do. In creative production the director, or agents acting for the director, fix the cast, the performance, and sometimes the blocking. The renderer must preserve what the references and drafts fix, leave everything else open to revision, and keep the physical plausibility that current reference models trade for consistency. Routing each reference to the right entity and following a draft without copying its placeholders \[16\] are the subjects of Chapters 4 and 5. In interactive worlds an engine or program decides, and the renderer must accept structure chunk by chunk as the state changes, keep its visual memory consistent with that state, and respond within the latency of play (Chapter 7). In physical simulation a simulator decides the trajectory, and the video is useful only if it follows that trajectory, which must be measured against the simulator’s record (Chapter 8). Robots must further separate predictions that train a policy from predictions that the policy acts on. All three need training data that pairs an external specification with realistic appearance (Chapter 6).

Returning to the ramp, the director works from a shot that can be edited and re-rendered, the game keeps the removal of the blue ball in an engine, and the robot needs a simulator for training data and an observation of the real table for control. The tier each domain reaches reflects what must persist and who has the authority to decide it, and it sets how far the video model’s role has narrowed. Games have gone furthest, since a render server can receive only white-box frames and camera poses after initialization. Simulation fixes the trajectory and leaves the model with appearance and the gap to real footage. Most creative work still leaves layout, motion, and camera to the model around a cast fixed by references, and short drama has only begun to fix them in white-box renders. How much of each decision could move back into a stronger end-to-end model, and what keeping it outside costs, is the subject of Chapter 9.

## 4 Renderer Interfaces: References and Structure

An interface translates an externally specified scene into conditions a video model can consume. Its design determines what the upstream system must supply, which factors the conditions constrain, and what remains for the model to complete. We follow this translation through three stages: the *source* of a specification, its *representation*, and its *injection pathway* (Figure 8). Content and encoding are two properties of the representation: what information it carries and how it is packaged. Both are distinct from the source and from the injection pathway, since the same depth map can be estimated or rendered, and either a map or a clay video can enter through a reference pathway. Constructed structure is our main case, but appearance references and other complementary conditions remain part of the interface.

### 4.1 Sources: from observations to constructed specifications

At inference, a specification originates from an artist’s animation, an agent-authored program, an engine or simulator, or a recording processed by perception models. These sources differ in what can be edited before rendering: a program can revise an entity’s trajectory and regenerate its condition, whereas a depth estimator applied to a recording describes motion that has already occurred. The convention of

![Figure 8](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-06.png)

***Figure 8. From specification source to renderer input.** Provenance, representation content, encoding, and injection pathway are separate choices, so arrows connect stages, not individual rows: neither maps nor proxy videos imply a particular pathway. Appearance references, event text, and camera conditions complement the structural input. Chapter 5 continues with binding and interpretation.*

Section 2.3 accordingly places structure extracted from a recording at tier 2 and frame-aligned structure constructed externally at tier 3, so a representation name alone does not identify a tier.

In Code World Model (CWM), the inference source differs from the supervision source: an agent maintains executable state and a lightweight compiler renders a proxy from it, whereas aligned training conditions are constructed from recorded gameplay state \[3\]. DiffusionRenderer supports another source: its inverse renderer estimates geometry and material buffers from images or videos, which its forward renderer then renders under supplied illumination \[66\]. An interface survey should record the *inference source* separately from the supervision source: training on estimated depth does not imply that deployment requires a recorded video, and engine-derived training data alone do not establish generalization to another engine.

Time supplies a second distinction: the structure of a clip is either fixed before generation (tier 3a) or arrives from a state that external actions update during generation (tier 3b). This split concerns when the specification can change and is independent of rendering speed. An offline renderer may consume conditions recorded from an interactive engine, and generating a fixed clip faster than playback does not establish an interactive control loop. Table 8 records this temporal form, which is distinct from wall-clock throughput or interactive latency (Chapter 7).

### 4.2 Representations: what is specified and what remains open

Figure 9 shows one scene in several representations. The families below are defined by information content, independently of the encoder or injection module, and they overlap: a system can combine geometry, identity, and motion in one condition.

Depth and normals constrain visible geometry, and edges constrain **Geometry and semantic maps.** projected boundaries but need not distinguish a geometric contour from a texture boundary. Semantic maps additionally attach class labels to regions. None of these signals alone supplies a complete identity or material specification. StreamRender-H3 illustrates the ambiguity of class-level semantics: rival cars share a semantic color, so their individual appearance has to come from references and visual context \[36\]. CWM packs geometry and semantics together into a depth and semantic-ID proxy \[3\].

Boxes with persistent identifiers expose existence, location, **Entity states and articulated motion.** and object-level attributes while leaving detailed surfaces open. Programmable World Model rasterizes identity, semantic, and direction information into aligned maps, and BoxWorld represents objects through boxes, attributes, and changing status \[4, 8\]. Skeletons specify joints and articulation, while a parametric

## Depth

## Low-poly RGB proxy

far near

## Shape, occlusion; incidental appearance

## Visible distance; no instance identity

## Semantic map

## Boxes + persistent IDs

**ID 01** **ID 02**

## Shared class color; two fighters

## Entity regions; fine shape stays open

## Surface normals

## Visible orientation; no material identity

## Skeletons

## Joint layout; no surface specification

**Schematic channels of one courtyard duel (not renderer outputs). G-buffers add material attributes to geometry channels.**

***Figure 9. Six schematic descriptions of the same projected duel.** (a) Low-poly RGB proxy, (b) depth, (c) normals, (d) semantic classes, (e) boxes with persistent IDs, and (f) skeletons. Shared class labels do not distinguish the fighters, boxes leave fine shape open, and joints do not specify surfaces.*

body adds a surface approximation \[234, 235\]. A pose signal by itself does not identify clothing, accessories, or the full geometry that determines their occlusion. Entity identity and skeletal motion are consequently complementary quantities, even when both are rendered into pixels.

Clay, white-box, and low-poly videos expose projected shape, occlusion, **Appearance-bearing proxies.** motion, and camera changes together. Their silhouettes convey object cues absent from an isolated depth or edge channel, but they also carry a crude appearance that the output need not reproduce. Matrix-Game 4.0 exports low-poly engine frames, Magpie uses white-box frames, and AnyGameRenderer accepts several forms of crude gameplay imagery \[7, 37, 210\]. The specification is only as precise as the proxy: a box standing for a person fixes a region and trajectory, not the person’s final silhouette.

G-buffers add surface attributes to geometry. DiffusionRenderer uses normals and **Material buffers.** depth together with base color, roughness, and metallicity, and supplies illumination separately \[66\]. This makes material and lighting edits addressable, unlike an RGB proxy in which their effects are mixed. Buffers exported by an engine require the upstream scene to provide the corresponding attributes, whereas buffers estimated from footage make the uncertainty in those attributes part of the interface.

The network need not receive these quantities as raw maps. Raster **Encoding the same information.** frames can be VAE-encoded, dense features can replace pixels, and entity states can become tokens or rasterized embeddings. Coarse-to-Real and EdenLive use learned visual representations, while BoxWorld exposes object conditions as tokens \[8, 96, 236\]. Composite encodings can also share one raster: Wizard packs scene and character information into a proxy while supplying character references separately \[97\]. Thus *geometry*, *RGB video*, and *reference tokens* lie on three different axes, describing content, an encoding format, and an injection pathway, respectively.

### 4.3 Injection: connecting representations to the generator

Table 8 follows representative configurations end to end, from the source and representation to the injection pathway that reads them. The pathways themselves (input fusion, parallel control paths, in-context

tokens, and cross-attention) are compared in Section 5.1 and Figure 11, together with correspondence and entity binding (Section 5.2) and the interpretation of each condition’s role and precision (Section 5.4).

The signal type does not fix the pathway. SolarRenderer reads structural videos as in-context tokens through MiniMax-H3’s native reference pathway \[14\], whereas Matrix-Game 4.0 concatenates its low-poly proxy with the generated latent along channels \[7\]. Conversely, VACE packages both control videos and appearance references into a Video Condition Unit, with masks distinguishing regions to preserve from those to regenerate, and its context adapter inserts the resulting information into the backbone \[67\]. A unified user-facing format can therefore coexist with specialized internal processing.

### 4.4 References: a short lineage and complementary appearance inputs

Text specifies desired content without a frame-aligned **From prompts to composable workflows.** geometric realization. Community workflows made additional controls composable: AnimateDiff supplies temporal generation, ControlNet supplies spatial conditioning, and ComfyUI integrations expose combinations of such components \[62, 63, 156, 157\]. Personalized checkpoints and LoRAs add appearance learned from examples, so these workflows let users compose spatial controls and customized appearance within one video generation pipeline. The workflow system, the spatial interface, and parameter adaptation play different roles here and are not successive tiers by themselves.

At tier 1, subject images anchor identity and appearance while motion **Identity and composition.** and scene composition remain partly open. CustomCrafter and PersonalVideo study how to preserve these generative capabilities during subject customization \[47, 123\]. DreamVideo-2 separates the roles of a subject image and a bounding-box sequence \[124\], so only its appearance component is an identity anchor, and the provenance of the supplied trajectory matters for where the full configuration sits on the ladder.

At tier 2, the interface also has to associate references with subjects and requested factors. Movie Weaver exposes anchors in the prompt for multiple concepts, CINEMA and BindWeave use multimodal interpretation to associate subjects with their roles and relationships, and Kling-Omni accepts text, images, and video context in one framework \[54, 126, 130, 131\]. A video reference can specify a motion or camera pattern without authorizing transfer of its actors and background. Cinematic replacement assigns the same source clip opposite roles: PAI-Actor keeps a film clip’s motion, camera, and background while replacing its characters, whereas PAI-Studio keeps the foreground performer and replaces the background from a reference scene, aligning it with the camera motion and relighting the performer \[240, 241\]. Likewise, an audio condition that drives timing or articulation differs in role from a voice reference that specifies generated timbre, so each interface should state its supported role, which the file type does not reveal.

OpenS2V-Nexus evaluates subject consistency together with naturalness and text relevance, Phantom-Data separates subject identity from its original context through cross-context pairs, and OmniVBench checks whether intended factors are preserved and correctly assigned \[35, 127, 128\]. For this chapter, their significance is the interface requirement: a reference needs a declared role, not merely a slot in an upload list. Training and evaluation details belong to Chapters 6 and 8.

At tier 3, these capabilities provide appearance while a **Complementing constructed structure.** constructed condition supplies layout and motion. A first-frame anchor establishes a scene’s look, subject images specify individual characters, and text names events and details absent from the proxy. CWM combines a proxy with text and an appearance anchor, Matrix-Game 4.0 combines low-poly control, dynamic captions, a first frame, and spatial-memory frames, and GameWM pairs a coarse capsule or buffer proxy with an opening scene frame, a three-view character sheet, and skill descriptions so that one engine mechanic renders in character-specific ways \[3, 7, 9\]. An explicit camera channel is useful when the projection alone does not express the intended control, as in Programmable World Model \[4\]. These channels should be described by the factors they contribute, including whether they refer to a whole scene, an entity, or a time interval.

### 4.5 Exported control maps versus direct proxy videos

Exported maps and direct proxy videos divide information processing differently between the upstream system and the renderer. Exporting control maps makes selected quantities explicit: depth describes distance, normals describe orientation, and a semantic map assigns classes. It also makes omissions

***Table 8. Representative conditioning interfaces and injection pathways across tiers and tier-3** **renderers.** Structural carriers are depth, semantics, G-buffers, rendered proxy RGB, and boxes/handles; appearance references are image, video, and audio (plum/gold = listed in the evaluated setup, pale = absent). Entries combine the interface view of Chapter 4 with the injection-pathway view of Chapter 5 (Figure 11). All 54 tier-3 systems are recorded in Table 19.*

## External specification

## Method Backbone Source

## Structure Refs. Injection Time / steps

**General conditioning interfaces (cross-tier baselines & commercial platforms)**

AnimateDiff + ControlNet \[63, 156\]

## Rendering

SD 1.5 Workflow Config.-dep. Control branch Clip / window

VACE \[67\] Wan2.1 Supplied Frames / masks Context adapter Clip

Cosmos-Transfer1 \[68\] Cosmos Built / rec. Modality branches Clip

Seedance 2.5 \[1\] Proprietary Supplied Clip / extend NR **Tier 3a: Externally constructed structure, fixed per clip**

Channel concat. Clip / 50 Diffusion as Shader \[65\] CogVideoX Built

DiffusionRenderer \[66\] SVD Built / est. Fusion + x-attn. Clip / multi

VerseCrafter \[70\] Wan2.1-14B Built / est. GeoAdapter Clip / 50

RealMaster \[237\] Wan2.2-14B Engine IC-LoRA concat. Clip

Latent inv. (train-free) Clip / 32 ProxyUp \[238\] Wan2.2 Built / rec.

DAR \[2\] Wan2.2-5B Built Cam. branch + LoRA Clip / 50

RGBX-Next \[95\] Wan2.1 Built / est. Typed seq. concat. Clip / 20

Code World Model \[3\] MiniMax-H3 Built H3 ref. + LoRA Overlap / 20

WorldWeave \[94\] MiniMax-H3 Built Depth adapter Trajectory

Code Video Model \[38\] MiniMax-H3 Built Early-step ref. (train-free) Clip / 20

Body branch Clip BodyBridge \[92\] Cosmos Built

SolarRenderer \[14\] MiniMax-H3 Built H3 ref., shared RoPE Clip, stream / 4

NeuralSRender \[31\] Wan2.2-5B Built Projector + LoRA Clip

AnyGameRenderer \[37\] MiniMax-H3 Built / eng. H3 ref. + LoRA Clip / 20

CoCode-World \[13\] MiniMax-H3 Engine 2-view ref. + LoRA 2-player / 50, 8 **Tier 3b: Streamed, causal, and stateful multi-turn renderers**

FrameDiffuser \[73\] SD 1.5 Engine ControlNet + LoRA Frame-AR / 10

Flow concat. + LoRA Chunk-AR / 4 RealWonder \[74\] Wan2.1 Simulator

AlayaRenderer-Flash \[75\] Wan2.1 Engine Channel concat. Chunk-AR / 4

Magpie \[210\] Wan2.2-5B Engine History x-attn. Chunk-AR / 3

Programmable WM \[4\] LingBot-W. Built ControlNet branch Chunk-AR

CoDeR \[5\] MiniMax-H3 Built Branch + LoRA Multi-turn

Mallea \[100\] Built Sequential NR NR

AgentGarten \[99\] Cosmos 3 Built / est. In-context, RoPE Block-AR / 4

EdenLive \[96\] Wan 5B/14B Built Feature concat. Chunk-AR / 4

Stateful Harness \[98\] MiniMax-H3 Built Frozen H3 ref. Multi-turn

Matrix-Game 4.0 \[7\] Wan2.2-Fun Engine 148-ch. concat. Chunk-AR / 1–2

UniWorld \[239\] MiniMax-H3 Built / est. ControlNet-Union Window-AR / 8

BoxWorld \[8\] LongLive Built Gated masked x-attn. Frame-AR / 4

Concat. + masks Chunk-AR / 2 Wizard \[97\] Wan2.2-5B Built

Fight World Model \[34\] Wan2.2-5B Engine Gated token concat. Segment-AR

StreamRender-H3 \[36\] MiniMax-H3 Engine H3 ref. video Chunk-AR / 2

GSExplorer \[102\] Wan2.1 3DGS Adapter + rays Step- AR+SLAM

PlayGen2 \[103\] Scratch DiT Learned Scene/hist. x-attn. Frame-AR / 8

GameWM \[9\] H3 / Wan2.2 Engine H3 ref. / prefix Clip, stream / 4

Code World Model 2.0 \[6\] MiniMax-H3 Built / eng. H3 ref., shared RoPE Clip, stream / 4

ContextRenderer \[10\] H3 / Wan Built / eng. Shared-RoPE seq. Chunk-AR / 30–50

M2R \[12\] Cosmos 3 Built / rec. Additive patch embed. Chunk-AR / 2

MemoRenderer \[11\] Wan2.1 1.3B Built / eng. Channel concat. Chunk-AR / 4

Built = authored, programmed, or simulated; rec./est. = recovered from recordings; eng. = engine; AR = autoregressive; NR = undisclosed; WM = world model. The icon strip omits text, RGB history, and camera rays.

explicit, because a depth map lacks material identity and an edge map can omit smooth surfaces while keeping unwanted texture boundaries. Combining modalities can recover complementary information, as the modality and weighting comparisons in Cosmos-Transfer1 illustrate \[68\]. Extraction from footage adds estimator errors, whereas export from an engine requires access to the corresponding scene quantities.

A direct clay video keeps projected geometry, occlusion, and visible scene cues together. It reuses an upstream renderer’s ordinary video output, so no separate exporter is needed for each control modality. The cost is interpretive: rough shapes and simple shading coexist with the structure that should be followed, and the receiving model has to determine which features encode the intended scene and which are incidental to the proxy. Direct video input therefore reduces some interface engineering, but does not remove the work of creating assets, specifying motion, or adapting a model to the input distribution.

A map can use a reference pathway and a clay video can use input fusion (Section 5.1), so the choice between them does not fix the architecture. Reusing a pretrained injection pathway reduces architecture changes, but the model may still need adaptation before it obeys new structural inputs. A fair comparison varies the *representation* and the *injection* separately under a common task and comparable training, whereas published cross-system results confound both with the backbone and data.

An early and visible failure of proxy-video rendering is **A brief failure case: appearance leakage.** to reproduce the proxy’s crude appearance instead of just its intended structure. SolarRenderer reports that the unadapted reference backbone does not reliably follow structural inputs, Code Video Model discusses copying the flat look of a Three.js proxy, and WorldDraft documents substantial source-color leakage when draft shaders conflict with the prompt (Sections 2.5 and 8.2) \[14, 16, 38\]. WorldDraft-Primer partially mitigates this leakage at test time by drawing non-intrusive peripheral brackets and localized attribute cues onto the first draft frame. These cases motivate separating the desired appearance from the structural input. Leakage is one instance of a broader interpretation problem: deciding which rough shapes or motions to preserve or refine. Chapter 5 discusses this problem together with conditioning schedules and other remedies (see also Appendix C).

### 4.6 Sufficiency, transfer, and the limits of convergence

An interface is sufficient relative to a task. Boxes fix entity-level state but leave contact geometry open, whereas a material-buffer interface additionally requires surface attributes (Figure 10).

Constructibility matters at inference. An agent often manipulates a few primitives more reliably than a detailed articulated asset, and a simulator may already expose accurate geometry and materials. CWM formulates proxy design as a trade-off between grounding strength and the effort to construct and maintain it \[3\], while Code World Model 2.0 (CWM 2.0) trains a single Invoker-Render checkpoint across matched coarse root mannequins and fine articulated bodies within five proxy families so downstream applications can choose structural detail per interaction at runtime \[6\]. The useful choice is the cheapest representation that expresses the distinctions the task will test, plus complementary conditions for the remaining factors.

☼**Running example: Structural interfaces for the 0:04 knockdown**

For the courtyard duel (red fighter A knocked down at 0:04 and staying down while B remains standing; Figure 10), three interfaces expose progressively tighter contracts. *3D boxes with entity* *IDs and state tags* settle who falls, when, and where with minimal upstream authoring, leaving limb articulation, contact pose, and surface detail to the video prior. *A coarse clay or skeletal proxy* pins joint trajectories and camera framing, trading heavier rigging effort for tighter contact geometry at the risk of stiff placeholder motion. When full 3D assets exist, *full geometry and material buffers* also lock surface normals and base albedo, leaving only shading and fine detail open.

A common tensor format does not guarantee a common interpreta- **Transfer across representations.** tion. SolarRenderer evaluates transfer to structural representations absent from training using untyped references, whereas RGBX-Next explicitly encodes reference types \[14, 95\]. The two address different settings, so whether typing helps in general is still open. Supporting an input type and adhering to it on unseen encodings, sources, or engines are separate claims and should be reported separately.

**Shared intent: A falls at 0:04 and stays down; B remains standing.**

Snapshot: 4.2 s

![Figure 10](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-07.png)

***Figure 10. Upstream preparation and generative completion for three illustrative interface configura-** **tions.** Event, camera, and appearance references are held fixed, and only the 4.2 s keyframe is shown. (a) Boxes carry IDs and explicit state, so “down” is supplied, not inferred from box shape. (b) A coarse proxy supplies geometry and animation at the authored precision. (c) Buffers additionally supply material attributes, shown as selected passes. Fields describe intended contracts, and the images are analytic scene renders.*

Research systems such as VACE and SolarRenderer put **Convergence at the input boundary.** structure and appearance through reusable conditioning interfaces \[14, 67\]. Product documentation provides a separate kind of evidence: Seedance 2.5 lists clay-render references alongside its other reference capabilities \[1\]. Table 9 records the documented product limits at its stated access date.

***Table 9. Documented reference interfaces of frontier commercial video models.** Limits follow vendor documentation accessed November 5, 2026, and change across releases.*

## Platform / version

## Documented reference capacity and modalities

Veo 3.1 Up to 3 reference images anchoring a single person, character, or product \[53\] Vidu Q2 / Q1 1–7 subject images (up to 3 in Vidu 1.5 / 2.0); image references only \[195\] Kling 3.0 Omni Up to 7 images or visual elements, or up to 4 images when paired with 1 reference video \[55\] Seedance 2.0 0–9 images, 0–3 videos, and 0–3 audio clips (audio-only or audio+text unsupported) \[56\] Seedance 2.5 Up to 30 images, 10 video clips, and 10 audio clips; explicitly supports untextured clay-render references \[1\]

Research systems and products thus converge on the inputs they accept. Their pathways and structural adherence are a separate question: product pathways are undisclosed, so Table 8 lists Seedance 2.5’s injection as unknown and counts it toward no pathway, and adherence has to be measured as in Chapter 8.

## Takeaways

- Trace each configuration from inference source to representation and injection, and keep its training-data source separate, since the two can differ.

- Control maps make selected factors explicit, whereas proxy videos package more cues together. Neither determines the injection pathway or guarantees adherence.

- Combine structure with references and text according to their intended roles, and choose inputs that suffice for the task and that the upstream system can supply.

- Accepting an input does not show generalization, and streaming does not imply real time.

## 5 From Injection to Understanding

A generative renderer follows an external specification and completes what that specification leaves open. Following has to be selective: a proxy can settle an object’s trajectory without settling its surface shape, and an appearance reference can identify a subject without prescribing its pose. Copying either input indiscriminately therefore reduces rendering fidelity. This chapter traces a specification through three operations: making its information available to the backbone, binding it to the intended output, and interpreting the authority and precision of what it depicts.

The distinction matters most at tier 3, where structure is constructed upstream and the renderer has to obey an editable specification while keeping its placeholder geometry, motion, and appearance out of the output. An injection pathway determines whether the renderer can access that structure, correspondence determines where it applies, and condition interpretation determines which of its properties should survive. We first summarize the architectural pathways, then examine binding and denoising schedules as tools for controlling their influence, and finally turn to how a renderer reads each condition’s role and precision.

### 5.1 Condition injection interfaces

Four injection pathways recur across structural renderers (Figure 11; Table 8). They differ in where conditions are processed and how they interact with video features. Since a pathway alone does not specify how a proxy should be interpreted, most systems combine it with position, source, or entity information.

## Four Architectural Sites for Condition Injection

## (a) Input Fusion

## condition

## renderer

## video

## (c) In-context Tokens

## shared self-attention

## condition

## video

**Orthogonal choices: alignment · typing · masking · scheduling**

## (b) Parallel Residual Branch

## residual

## branch

## condition

## video

## main backbone

## (d) Cross-Attention

## K, V

## condition

## cross-

## attention

## Q

## video

***Figure 11. Four condition injection pathways.** (a) Input fusion combines condition and output-video representations before the backbone. (b) A parallel control path adds condition residuals at intermediate depths. (c) In-context condition and video tokens share self-attention. (d) Cross-attention reads condition keys and values using video queries. Video thumbnails denote output-video features, which are noisy during denoising. Position, source typing, entity masks, and denoising schedules combine with any of the four pathways.*

To keep structural control on the output video’s spatiotemporal grid, an aligned condition **Input fusion.** grid is concatenated with, or added to, the noisy-video representation. Matrix-Game 4.0 supplies a low-poly engine proxy through channel concatenation, and AlayaRenderer-Flash similarly supplies physical buffers \[7, 75\]. The representation also filters what transfers: EdenLive concatenates adapted DINOv3 features, whereas Coarse-to-Real adds adapted structural features to the latent grid \[96, 236\]. Fusion supplies a local address and compact access, but no fusion operator recovers what the encoder has discarded.

A condition-specific control path adds residual features at selected backbone **Parallel control paths.** layers. ControlNet established this design with a trainable copy connected to a frozen backbone through

zero-initialized projections \[62\]. Programmable World Model adapts the pattern to structured spatial control, and Cosmos-Transfer1 combines modality-specific branches with spatiotemporal control weights \[4, 68\]. A separate path supports heterogeneous buffers and independently weighted conditions at the cost of extra blocks and activations, and its temporal operations determine whether it can run causally.

Video and condition tokens share one attention sequence. SolarRenderer uses **In-context tokens.** MiniMax-H3’s native reference pathway and assigns aligned proxy and output latent frames shared spatiotemporal coordinates \[14\]. AgentGarten similarly aligns geometry and RGB tokens and pools geometry tokens to shorten the context \[99\]. The renderer inherits pretrained reference reading at the cost of a longer context. The two sources must also stay distinguishable: SolarRenderer uses different reference and output noise levels, whereas RGBX-Next explicitly types input and output frames \[95\].

Video features query a separate condition sequence. This accommodates sparse or **Cross-attention.** variable-length inputs: BoxWorld reads object-state tokens through spatially restricted cross-attention, while Magpie reads white-box proxy information through a history-conditioning sequence \[8, 210\]. The same architecture can carry another factor, such as lighting in DiffusionRenderer \[66\]. A separate read interface makes its influence addressable, but object tokens still need binding to their video regions.

The choice of pathway depends on the supplied representation and the backbone’s native interface. Dense buffers already aligned with the output suit grid fusion or aligned context, whereas object lists suit token reads with explicit binding. A renderer can combine both: Wizard uses structural input fusion alongside masked character-reference tokens \[97\]. Tables 19 and 17 list system inventories and adaptation recipes.

### 5.2 Correspondence and entity binding

A condition helps only if its information reaches the correct location, time, and entity, and these are distinct associations. Rasterizing an engine state through the output camera supplies spatial correspondence, and matching structural and output latent-frame coordinates supplies temporal correspondence. Neither operation establishes which appearance reference belongs to which moving object (Figure 12).

## Spatiotemporal Correspondence and Entity Binding

structural

## Character A

proxy (gray-box/

identity: A appearance: coral-red

pose)

role: adventurer

**0:03** **0:04** **0:05**

## Character B

game world (rendered)

identity: B appearance: muted-blue

role: techno mage

**(1) Temporal alignment**

**(2) Spatial alignment**

## condition

## condition

## (t)

## time

## alignment

## (t t)

## →

## target

## target

## (t)

**(3) Entity binding**

## A

## persistent

## spatial

## alignment

## identity

## B

**Note:** Shared position encoding can help spatial-temporal alignment, but persistent identity is a separate problem.

***Figure 12. Spatiotemporal correspondence and entity binding in the courtyard duel.** Proxy and output frames share video timestamps, projected regions localize each subject, and references A and B keep their entity assignments as A falls at 0:04 and remains down at 0:05. Matching frame coordinates supplies correspondence, whereas persistent entity identifiers and routed reference features preserve who occupies each region.*

Persistent upstream identifiers expose this association directly. Wizard derives a character region from its animated skeleton and restricts that character’s reference influence to the moving region \[97\]. BoxWorld uses per-frame boxes to restrict video queries to the corresponding object-state tokens \[8\]. If Ωi(n) is the

projected region of entity i in output frame n, the entity component of such an attention mask is

![Equation 12](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-12.png)

where p indexes an output position. The mask acts on video-to-entity attention logits before normalization, giving an excluded pair zero attention probability. For cross-attention, the allowed keys are condition tokens, whereas in shared self-attention, video and other permitted keys remain in the same normalization. Outside all object regions, an object-only read needs a background key or a zero-update path to keep normalization defined. The region comes from the current specification, while temporal alignment and a causal mask can further restrict access. A region localizes influence, and the admitted features specify appearance or state. Overlapping boxes can admit more than one entity, leaving occlusion and identity ambiguity to the representation and learned attention.

The same binding rule applies across injection pathways. Wizard restricts video tokens’ reads of VAEencoded character-reference tokens within shared self-attention. BoxWorld inserts a separate frame-wise masked cross-attention module: each object’s box, persistent attributes, and dynamic status are encoded as grounding tokens, and the attended features enter through a gated residual \[8, 97\]. The mask supplies the spatial assignment, and the object features supply what is assigned, so a state change can alter an entity’s pose or status while the reference that defines its appearance stays in place.

Binding can also be encoded before attention. Programmable World Model rasterizes learned identity-slot embeddings into projected object boxes, making entity identity part of a dense spatial condition \[4\]. A semantic segmentation map identifies what kind of object occupies a region and can assign two characters the same class label, whereas an identity slot distinguishes which instance it is.

Earlier reference-conditioned video models supply complementary mechanisms. DreamVideo-2 uses a box trajectory to localize a single subject’s reference influence, while Movie Weaver connects prompt concepts to ordered reference images through anchor tokens and concept embeddings \[124, 126\]. These establish spatial and semantic associations, respectively. They help a renderer once appearance references are tied to entities already located by the external specification. That assignment has to persist through motion, disappearance, or a state edit, while the reference’s source pose and background need not follow.

### 5.3 Condition strength across denoising

A condition can describe every frame yet act during only part of sampling. Video time indexes the specified event, whereas the denoising trajectory indexes when the generator reads or emphasizes the condition. Reducing late proxy influence lets the prior refine appearance once the proxy has fixed coarse structure.

Code Video Model provides a direct comparison. With a frozen MiniMax-H3 backbone and 20 sampling steps, its default uses the proxy for the first five steps, then removes it from both the multimodal-encoder context and the VAE reference sequence while keeping text and appearance conditioning \[38\]. Activating the proxy for the first five steps scores higher than activating it for the last five, and keeping it for all 20 also scores below the early-only setting (Table 10). The first comparison isolates timing at an equal number of active steps, whereas the all-step setting also changes exposure duration.

Exposure timing and condition corruption change different information. Code Video Model keeps the proxy clean while varying when its semantic and VAE tokens are available. Adding noise to the proxy instead weakens geometric and motion evidence together with synthetic appearance. Its condition-noising comparison therefore changes what can be read throughout sampling, whereas early removal preserves a clean structural cue in the initial steps. Since the appearance reference stays active in the early-only schedule, the generator can refine an established layout under continuing appearance guidance \[38\].

Noise also enters the interface in other ways. BoxWorld emphasizes high-noise examples when learning grounding and activates its grounding module only above an inference noise threshold of 0.8 \[8\]. SolarRenderer’s structural guidance changes the teacher target during student post-training, including an ablation restricted to re-noising levels of at least 0.9 \[14\]. Its near-clean reference timesteps serve another purpose, distinguishing condition tokens from noisy output tokens even when both share positional coordinates. These settings govern learning emphasis, sampling access, teacher guidance, and source identification, so a comparison has to name the varied operation and the condition paths still active.

Reference personalization offers a brief parallel: PersonalVideo delays identity adaptation and CustomCrafter strengthens subject-LoRA influence later in sampling \[47, 123\]. Together with early proxy conditioning, this motivates coordinating structural and appearance influence. The cutoff depends on the sampler and the precision required by the specification: a dense buffer that fixes materials as well as geometry may require a different schedule from a rough block-out.

***Table 10. Within-study ablations of injection pathway, spatial binding, and proxy exposure.** Dashes mark metrics outside a study’s ablation.*

Control ↑Stability ↑Quality ↑mIoU ↑FVD ↓Overall ↑ Study Configuration

SolarRenderer \[14\] Native reference path 48.0 91.6 59.6 – – – ControlNet branch 46.8 90.5 60.2 – – –

BoxWorld \[8\] With box mask – – – 0.572 – Without box mask – – – 0.291 –

Code Video Model First 5 steps – – – – – 85.82 \[38\]

Last 5 steps – – – – – 74.25 All 20 steps – – – – – 80.94

*Settings and sources.* SolarRenderer: MiniMax-H3, mixed proxies \[14, Table 4\]. BoxWorld: LongLive, YouTube-VIS, Stage 3 \[8, Appendix C.5, Table 6\]. Code Video Model: frozen MiniMax-H3, 20 sampling steps. Overall is a model-judged mean of structure, style, and quality (0–100) \[38, Table 2\].

### 5.4 Interpreting specification roles and precision

The renderer’s central task is to decide what an input is evidence for. A gray proxy depicts geometry, a motion, a surface color, and a lighting arrangement, but only some of those properties are intended constraints. Even geometry can have mixed precision: object placement may be exact while hands and joint articulation are placeholders. Following the input therefore requires a factor assignment together with a reading of how tightly each factor is specified.

Chapter 2 expresses adherence through the acceptable values of each **Authority is factor-specific.** specified factor. For an individual condition xi, we make its assignment explicit as

![Equation 13](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-13.png)

contains its assigned factors, F− where F+ its incidental properties to suppress, Ai,f the allowed values i i of an assigned factor, and Ωi(n) the relevant entity or region. This refines Equation (3) at the level of a source. A reference image can fix identity while leaving pose open, and another condition can fix that pose. Likewise, a coarse body proxy can fix root translation yet allow a range of consistent limb articulations. The allowed set thus encodes precision: visible proxy features need not all be equally exact.

This assignment explains why stronger conditioning can make a renderer worse. Copying a placeholder walk cycle preserves projected keypoints but defeats the intended realistic motion. Conversely, discarding too much of a coarse proxy can change contact, timing, or which entity acts. The desired completion preserves upstream decisions at their specified precision and fills in the rest from the video prior.

Recent renderer studies expose this issue directly. **Proxy granularity changes what should transfer.** PROWBench reports that following low-poly geometry too closely can reproduce blocky shapes, whereas coarser box proxies weaken entity-level appearance binding \[15\]. In CoCode-World, a human-like skeleton driving a non-human beagle produces overly rigid articulation, and the system favors detailed environment geometry with coarser character-motion proxies \[13\]. Both cases distinguish fidelity to an intended scene from literal fidelity to the proxy’s construction.

Code World Model 2.0 (CWM 2.0) addresses granularity through paired coarse and articulated proxies of the same RGB event \[6\]. In its self-collected corpus, the alternatives share camera parameters, timestamps, entity identities, and the target video. A root-driven mannequin specifies global placement and motion, an articulated body adds joint information, and both enter the same native conditioning pathway. The shared event lets a model learn which scene properties stay fixed across proxy forms. Chapter 6 covers the training recipes. At the interface, proxy type conveys how much articulation is settled upstream.

WorldDraft separates this granularity question from agreement between source and requested appearance: its drafts vary both structural detail and whether proxy appearance is neutral, aligned with the request, or contradictory \[16\]. Beyond the precision–completion trade-off of Section 2.5, the comparison exposes two separate choices: how precisely to constrain a factor and whether to transfer it from the proxy at all.

To reduce sensitivity to appear- **Representations can make irrelevant variation easier to ignore.** ance differences, EdenLive fine-tunes a DINOv3 structural encoder on aligned proxy–video pairs, while a first frame and text provide the intended appearance \[96\]. Coarse-to-Real instead uses frozen DINOv3 features with a learned temporal adapter and applies a video-consistent color transform only to the control input during training \[236\]. Its color-decorrelation ablation shows unwanted appearance transfer when that intervention is removed. These choices move part of selective transfer into the representation, encouraging the structural pathway to keep layout and motion but not every color or texture of the proxy.

AgentGarten addresses a related mismatch between geometry estimated from natural footage and geometry supplied by an engine. Its condition augmentation, which targets estimator-specific cues, includes modality dropout, texture suppression, spatial warps anchored to the first frame, and latent noise \[99\]. Together with Coarse-to-Real’s failure on very crude scene geometry, these interventions identify both sides of the problem: incidental evidence should be suppressed, but the spatial information that preserves the requested layout has to remain.

The correspondence itself can also carry information that an appearance-like proxy obscures. DAR conditions on tracking, world position, normals, and camera rays, exposing surface and camera relationships through dedicated geometric channels \[2\]. A learned feature representation and explicit geometric buffers therefore offer different ways to state what should remain stable. Neither replaces the need to specify precision: even an appearance-insensitive feature can encode a stiff placeholder motion, while a geometric buffer can omit an identity distinction needed for binding.

SolarRenderer supplies representation-specific descriptions of what to follow and **Role descriptions.** what to synthesize \[14\]. For gray block-outs, its instructions assign layout, large geometry, motion, and camera to the structural video while leaving materials, colors, lighting, and fine detail to generation. StreamRender-H3 similarly assigns appearance to a reference image and outlines, positions, motion, and camera to a semantic stream \[36\]. The language states the factor assignment, which aligned features and the trained reference pathway carry into the denoiser.

The reference route shows how a semantic assignment reaches **Semantic states and readable plans.** a visual generator. CINEMA jointly encodes images and instructions with Qwen2-VL, maps the hidden states into CogVideoX’s conditioning space through AlignerNet, and concatenates VAE reference tokens to keep entity detail \[130\]. BindWeave projects Qwen2.5-VL hidden states and combines them with T5 prompt features for cross-attention. A second cross-attention stream supplies CLIP image features, while VAE reference features and subject masks occupy padded conditioning slots \[131\]. Both separate relational semantics from visual detail: their semantic outputs are feature sequences through which the generator associates subjects with instructions, and the VAE paths keep details lost to semantic compression.

OmniHuman-1.5 makes the intermediate decision readable. An Analyzer interprets the reference, speech, and optional instruction, and a Planner turns that analysis into shot-wise actions and expressions. The primary model conditions its multimodal diffusion network on the resulting reasoning text \[27\]. Under Section 2.2’s inspectability rule, this readable schedule is upstream specification, even inside one product. Hidden-state interfaces communicate an assignment in the generator’s feature space, while a readable plan exposes decisions for inspection before sampling.

Tier-3 renderers inherit the reference route’s selective conditioning: semantic features associate instructions and subjects, while visual paths preserve the assigned appearance. Structural inputs add an editable specification of where entities are and what happens to them. The engine settles those events, and the renderer interprets the exported conditions and completes their unspecified detail. Moving a plan upstream therefore leaves a concrete understanding task at the rendering interface: execute the intended factor assignment at the precision that the specification supports.

☼**Running example: Preserve the event, complete the draft**

In the courtyard duel, each appearance reference must remain bound to its own projected body region. The upstream state places the red fighter on the ground at 0:04 and keeps him there. A coarse proxy can settle that event and body location accurately while providing only a rigid limb arrangement. The renderer should preserve the fall, contact, and continued down state while generating plausible articulation, clothing, and lighting within the specified constraints. Reusing an upright body from visual history would violate state authority, and reproducing the draft’s stiff joints would misuse its precision.

The same division applies to both tier-3 settings. Tier 3a receives a constructed sequence fixed before sampling, whereas tier 3b receives structural chunks from an evolving upstream state. In both, the specification remains authoritative over the factors it settles. Visual memory supplies continuity for appearance left open by the current structure, and must yield when an upstream edit changes an entity or event. Chapter 7 develops that runtime problem. Here, condition understanding is assessed through correct factor transfer, appropriate completion of coarse detail, and obedience to current state.

### 5.5 Comparative evidence and design implications

Table 10 separates three interface decisions. SolarRenderer’s native reference path improves control and stability over its ControlNet alternative at slightly lower quality. BoxWorld’s mask ablation supports explicit spatial assignment, and Code Video Model’s equal-exposure early-versus-late comparison supports scheduling proxy access. These within-study results motivate treating the injection pathway, binding, and timing as separate choices. Broader comparisons appear in Table 18.

Three design choices follow. First, match the pathway to the supplied information: native reference paths read aligned proxy tokens, parallel control paths process heterogeneous buffers, and object lists benefit from entity-to-region binding. Second, state proxy precision, since root trajectories, articulated poses, low-poly surfaces, and material buffers authorize different completions even when all are encoded as video. Third, evaluate adherence alongside the freedom left to generation: reconstructing a proxy more literally can undermine execution of a coarse specification.

Interface comparisons should hold the upstream event and appearance request fixed while varying one choice, such as proxy granularity or spatial binding. Measure the affected factors: trajectories and contact events alongside natural articulation and correct identity. Streaming tests must also include state edits and the history available during generation. Chapter 8 develops this evaluation framework.

## Takeaways

- Injection makes a condition accessible, correspondence binds it to the intended output, and interpretation assigns its role and precision.

- Coarse structure should preserve upstream decisions while leaving placeholder articulation, shape, and appearance open to completion.

- Compare injection pathways, masks, and schedules through the factors they control, using withinstudy evidence and the same upstream specification.

## 6 Training and Data

Training a generative renderer means preserving externally specified content while completing unspecified details. A plausible continuation can still violate a trajectory, change who falls, or restore a removed entity, and a renderer that copies every placeholder detail of a crude proxy fails in the opposite direction. Training therefore has to teach both adherence and selectivity (Chapter 5).

Data define condition–target relationships, adaptation teaches their semantics, and causal training maintains control under changing specifications and generated history. These requirements apply to fixed (tier 3a) and streamed (tier 3b) specifications. Distillation and reward feedback are optional paths whose effects on control need their own checks. World-model techniques enter here when they help execute an externally maintained state. Figure 13 illustrates the control checks on one authored event.

![Figure 13](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-08.png)

***Figure 13. Training checks for the courtyard renderer.** The authored event requires the red fighter to fall at 0:04 and stay down through 0:05. (a) Paired supervision preserves the event while omitted appearance details vary. (b) Cached RGB supplies appearance cues, while the current proxy determines state. (c) A distilled or reward-tuned student can delay the fall to 0:05 and still score well on a visual-defect reward.*

### 6.1 Paired supervision and selective adherence

To teach selective adherence, supervision has to reflect the coverage, precision, and authority of a specification (Section 2.3). Condition design determines which factors are supplied, pairing and augmentation vary incidental details while keeping specified geometry and timing, and role descriptions explain how to interpret the inputs. The contract in Equation (3) supplies the evaluation criteria, while each system chooses its own training loss.

*Engine-recorded pairs* share a state and camera **Where condition–target supervision comes from.** but cover only the captured engines, assets, and states: Matrix-Game 4.0 records 114k aligned lowpoly/high-fidelity clips (1,712 hours) across four UE5 scenes \[7\]. *Estimated pairs*, such as AgentGarten’s recovered depth and normals, broaden coverage but introduce perception errors and estimator-specific cues \[99\]. Tier 2 refers to transferring a recording’s motion at inference, not to training data.

*Generated targets* pair authored proxies with another generator’s outputs, as in StreamRender-H3 and EdenLive \[36, 96\]. GameWM pairs each interaction-cut proxy with multiple H3-rendered targets and character sheets to diversify visual realizations \[9\]. Code World Model 2.0 (CWM 2.0) reconstructs gameplay to render matched coarse and fine proxies for the same RGB event \[6\]. Generated labels need a validity check: before reusing annotations after appearance edits, Fight World Model checks trajectories, event timing, and health, and re-annotates skill-effect edits that may change the interaction \[34\].

*Alternative pairing strategies* move the supervision burden. Coarse-to-Real combines real video with synthetic coarse–fine pairs, and Proxy2World uses posed RGB-D video without authored proxy–RGB training pairs \[93, 236\]. Recent real-video proxy corpora scale editable 3D reconstructions directly from footage. ProxyVerse-15K uses harness distillation to pair 14,923 real clips (112.0 hours across driving, outdoor walking, and indoor egocentric domains, including 1,111 gold-refined test proxies) with object-editable 4D typed-primitive scenes \[242\]. MAVEData-3K reconstructs 3,000 frame-aligned Blender white-box block-out–film pairs via metric observation, agentic modeling, and programmatic verification \[206\]. WorldPrism pairs 20k clips across 11 coarse proxy formats and 150 target styles so ContextRenderer’s Cross-Representation Flow Alignment (CRFA) can connect proxy reconstruction and appearance variation through a shared target \[10\]. C2R#, a pair-free variant of Coarse-to-Real, learns real-to-coarse prediction from aligned image pairs, then constructs pseudo-coarse controls for real videos \[243\], which keeps paired

supervision only at the image level. Code Video Model is a training-free alternative \[38\].

4Director pairs depth from recovered rigid-object **Teach what to preserve and what to complete.** motion with original video containing non-rigid dynamics \[244\]. Its adapter follows rigid trajectories while the frozen prior supplies omitted limb motion, appearance, and lighting, and users edit object and camera trajectories at deployment. The prior’s freedom covers only omitted detail, so explicitly specified joint poses or event times stay authoritative.

Reported corpus sizes differ in unit **Match sources to supervision by alignment reliability.** and construction: SolarRenderer combines eight sources (136k clips / 243 hours), while CWM 2.0 uses approximately 200 unique source hours before windowing (150 self-collected, 50 public) \[6, 14\]. SolarRenderer keeps WildWorld/OmniWorld clips only for first-frame appearance supervision because their structure is misaligned or incomplete, and CWM 2.0 likewise withholds unreliable public structure. SolarRenderer pre-binds input combinations and prompts during dataset construction: structure plus first frame (67.1%), structure only (16.7%), first frame only (13.2%), and text only (2.9%). Structurally paired sources also supply samples without structure, so missing structure is not tied to particular game styles. Fixed prompt–input assignments prevent random training-time structure dropout from leaving prompts that describe the omitted condition.

SolarRenderer checks temporal alignment by **Preserve alignment, weaken irrelevant correlations.** requiring motion cross-correlation to peak at zero offset, and spatial alignment by comparing target-edge recall for original versus horizontally mirrored conditions. It rejects information-poor coarse boxes in favor of grayscale depth truncated at 30 m. In its half-resolution data ablation, alignment matters more than volume: mixing in misaligned WildWorld boxes lowers the structural score from 47.4 to 46.6, whereas keeping only one tenth of the data changes each reported metric by at most 0.2 \[14\]. SimPWM applies a similar alignment screen in robot manipulation, filtering DROID training pairs to episodes whose rule-based simulation agrees with the real video before fine-tuning MiniMax-H3 \[223\].

Augmentations weaken irrelevant correlations but have to preserve authoritative geometry and timing. AgentGarten perturbs geometry and EdenLive rewrites appearance \[96, 99\]. CWM 2.0 removes foreground masks from background depth/semantics and fills them from neighboring frames before inserting simplified dynamic primitives, suppressing appearance leakage from clothing/hair silhouettes \[6\]. C2R# decodes coarse features to RGB and re-encodes them to restrict hidden target cues \[243\].

Generated targets also need checks against their conditions. GameWM requires vision-language model (VLM) scores of at least 3 on every applicable axis: camera, motion, spatial relations, style, layout, and identity when a character sheet is supplied. Approximately 72% of 1,414 recent verdicts pass, with exact engine sources outperforming estimated sources and sparse white-box models \[9\].

The reference lineage offers a brief contrast: same-source references correlate identity with pose and background. Phantom-Data’s cross-context pairing improves Reward-TA and GPT-4o subject consistency while lowering DINO similarity, motivating joint evaluation of identity and contextual flexibility \[128\]. Saber constructs augmented references dynamically from target videos, which avoids pre-collected R2V triplets but keeps same-source supervision \[176\].

### 6.2 Adapting video priors to external specifications

Adaptation has to teach proxy semantics without replacing visual priors with proxy artifacts. Updates range from control branches (FrameDiffuser), through control LoRA (SolarRenderer), to per-game backbone fine-tuning (Matrix-Game 4.0) \[7, 14, 73\]. SolarRenderer separates control and acceleration adapters and freezes the control adapter during acceleration training, which keeps it reusable \[14\]. Matrix-Game 4.0’s per-game fine-tuning shows that specialization works, but the number of updated parameters says little about adherence or transfer. Table 11 compares supervision and control mechanisms, and Table 12 lists the training and runtime choices of causal and stateful renderers.

Beyond input-role semantics (Chapter 5), **Caption hygiene must match training-time visibility.** annotations should describe only what each training stage can see. CWM 2.0 uses whole-window captions for bidirectional training and for the teacher and fake-score models of distribution matching distillation (DMD), but strictly causal, chunk-timestamped action annotations for teacher forcing, Resampling Forcing,

and the student, excluding future actions \[6\]. GameWM decodes per-second evidence tables from packed depth–semantics video (DUV) proxies, and a captioner returns JSON observations from which code renders caption text and timestamps \[9\]. Whether captions should also follow the backbone’s pretraining caption style remains open, since no study separates its effect from data quality and condition design.

Complete-clip training coordinates appearance **Complete-clip training as a renderer and a teacher.** across a fixed specification and supplies a teacher for streamed generation, as in EdenLive and AgentGarten \[96, 99\]. The same sequence recurs outside tier-3 rendering: SolarWM applies bidirectional adaptation, teacher-forced autoregressive initialization, and DMD across Wan2.2, LTX-2.5, and MiniMax-H3 backbones, and PAI-Actor distills a bidirectional 1080p character-replacement model into an autoregressive video-to-video student for longer clips \[107, 240\]. The stage is optional: BoxWorld starts from a causal generator and FrameDiffuser generates frame by frame \[8, 73\]. Chapter 7 covers runtime and codecs.

***Table 11. Representative training regimes by supervision, factor split, and control mechanism.** Paired video marks whether the core structural-to-video step uses matched video pairs (✓matched engine/multi-source clips, ◦recovered or predicted from real videos, ✗unpaired trajectories in post-training). Factor icons follow Table 4: plum for structure factors ( geometry, motion, camera, events/state) and gold for appearance factors ( look, style/lighting). Known limits: coverage restricted to captured games (Matrix-Game 4.0), qualitative bottleneck evidence (C2R#), control gains that trade off with stability and first-frame preservation (SolarRenderer), and defect rewards that score only part of an authored scene (DreamTrue).*

## Paired

## Factor split

**Regime** **Example** **vid.** **Specified** **Left open** **Supervision & control mechanism**

✓ Recorded low-poly→HQ pairs; per-game FT, Matrix-Game 4.0 \[7\] **Engine pairs** clean-history CF++, rollout distillation

![Equation 14](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-14.png)

Recovered rigid-motion depth→video; adapter on 4Director \[244\] **Self-recovered** frozen prior (user paths at test)

![Equation 15](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-15.png)

Paired images train coarse predictor→real video; C2R# \[243\] **Image bridge** RGB decode–re-encode bottleneck

✓ Sim./est. structure→video; geom. perturb., aligned AgentGarten \[99\] **Perturb + est.** TF, history replay (shortcuts/drift)

✓ Multi-source proxies→clips; alignment checks, SolarRenderer \[14\] **Multi-source** structure-guided DM

✗ DreamTrue \[245\] Rendered robot traj. + unpaired perturbed rollouts; **Unpaired RL** defect-reward branch RL

aNon-rigid motion remains open while rigid-object and camera paths are specified. FT = fine-tuning; CF++ = Causal Forcing++; TF = teacher forcing; DM = distribution matching.

### 6.3 Causal training under changing specifications

With streamed input, future structure is unavailable, and causal masking alone does not make the current specification override contradictory history: a stable rollout can still depict the wrong state. Training therefore aligns the current conditions and exposes the model to realistic history.

EdenLive and AgentGarten train with **Clean history, noisy current chunk, clean current proxy.** clean and noisy copies: a noisy chunk attends to clean preceding chunks and itself, but not its clean target or future chunks \[96, 99\]. Each copy carries aligned conditions, and the current proxy stays clean and visible \[99\]. The renderer thus learns to denoise uncertain RGB under an authoritative current proxy.

Teacher forcing trains on perfect history, so the model never sees its **Exposure to imperfect history.** own inference errors. BoxWorld uses Diffusion Forcing during grounding, StreamRender-H3 resamples history, and Programmable World Model corrupts or drops history features \[4, 8, 36\]. FrameDiffuser reports a 5.87 dB PSNR improvement from self-conditioning with noise injection \[73\]. Responsiveness to changed conditions needs a separate intervention test (Section 8.5).

Training should reproduce the deployed history’s **Match the history available at deployment.** contents, visibility, and relative-position range. Matrix-Game 4.0 excludes control when caching completed chunks, limiting direct reuse of obsolete proxies \[7\], although old state can persist in the generated RGB. EdenLive, Streaming CWM, and StreamRender-H3 bound or reposition history \[36, 96, 101\], defining the learner’s context distribution. Section 7.2 covers cache construction and runtime trade-offs.

***Table 12. Training and runtime choices across causal and stateful renderers.** Symbols refer to the evaluated configuration. Table 17 and Sections 6.2 and 6.3 give implementation details.*

## Training recipe

## System Adaptation Temporal recipe

## Offline baseline

## Runtime

## Distill Visual history

✗ Code World Model \[3\] LoRA Offline First frame **Causal and sequential rendering** ✗ FrameDiffuser \[73\] Control + LoRA SC Previous frame ✓ RealWonder \[74\] LoRA AR First frame + sim. state ✓ AlayaRenderer-Flash \[75\] Full DiT + AR Tiered history codecs

✓ Closing the Loop \[246\] Training-free SF (base) Pose-retrieved KV ✓ Magpie \[210\] AR FOV + recent NR Programmable WM \[4\] Control branch AR Spatial + anchor NR ✓ AgentGarten \[99\] Generation tower TF Bounded KV ✓ EdenLive \[96\] Generator TF Sink + rolling ✓ SolarRenderer (causal) \[14\] LoRA TF Window KV ✓ Matrix-Game 4.0 \[7\] Full model CF++ Retrieved + recent UniWorld \[239\] ControlNet- Noise-aligned Union win.

✓ Committed window latents

✓ DF →TF BoxWorld \[8\] Module + LoRA LongLive history ✓ Wizard \[97\] DiT TF Identity-masked KV ✗ GSExplorer \[102\] Adapter + DiT Step-AR Updated 3DGS scene ✓ TF →RF StreamRender-H3 \[36\] Fine-tuning Sink + recent ✓ Streaming CWM \[101\] LoRA DF Window KV ✓ GameWM \[9\] LoRA / full FT TF AnyFlow Anchor + sheet + 5-chunk KV Code World Model 2.0 \[6\] GFT (full) ProForcing (TF→RF)

✓ Anchor sink + sliding KV

✗ ContextRenderer \[10\] DCL + CRFA Chunk-AR Anchor + recurrent compress. ✓ CF++ →SF M2R \[12\] Video-tower FT Sink + 1-chunk window + mesh-surface KV ✓ TF →SGF MemoRenderer \[11\] Fine-tuning Sink + instance KV bank (geometry retrieval) **Learned-state renderers (boundary cases)** ✓ DeXplicit \[183\] Renderer + dyn. Causal block Transported 3D + history ✗ PlayGen2 \[103\] From scratch Mixed history Four RGB frames

Distill records an explicit few-step distillation stage (✓reported; ✗absent; NR not reported). TF = teacher forcing; DF = Diffusion Forcing; DCL = Dynamic-Context Learning; CRFA = Cross-Representation Flow Alignment; RF = Resampling Forcing; CF++ = Causal Forcing++ \[147\]; SC = self-conditioning; SF = Self Forcing; SGF = Self-Gradient Forcing; GFT = Guidance-Free Training; AR = autoregressive; KV = key–value cache; FOV = field of view.

### 6.4 Few-step distillation without eroding control

Few-step distribution matching need not preserve trajectories, layouts, or event timing: MotionEcho identifies motion-control degradation, and SolarRenderer reports shifts when generic acceleration and control adapters are composed \[14, 247\], so acceleration needs control-specific supervision and evaluation.

The teacher signal has to make condition **Make the teacher emphasize the controlled factors.** dependence explicit. SolarRenderer does so with structure-guided distribution matching, extrapolating a teacher prediction with and without the structural condition,

![Equation 16](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-16.png)

where C∅omits structure. Starting from DMAD’s pretrained four-step LoRA, ordinary matching lowers overall Elo from 1024 to 820, whereas structure guidance at w = 1.5 reaches 1156 \[14\]. StreamRender- H3 likewise emphasizes semantic-video guidance \[36\]. CWM 2.0 uses Guidance-Free Training during bidirectional training to sharpen proxy adherence without inference-time classifier-free guidance \[6\].

Self-Forcing-style DMD exposes students to **Distillation recipes differ in how they expose errors.** their own rollouts, as in BoxWorld and EdenLive \[8, 81, 96\]. Mask Forcing perturbs the rollout itself: random spatial and temporal masks place cleaner tokens among noisy rollout inputs, so that DMD also supervises teacher modes the student has not yet covered \[151\]. AnyFlow distills flow-map transitions over arbitrary intervals and simulates Euler rollouts on-policy, addressing both few-step discretization error

and causal exposure bias \[149\]. GameWM uses Self-Gradient Forcing after teacher-forced AnyFlow causal initialization \[9, 150\], and CWM 2.0’s ProForcing moves from Resampling-Forcing DMD to continuous long-rollout Self-Forcing DMD \[6\]. AgentGarten adds exact history replay and adversarial supervision, whereas AlayaRenderer-Flash uses progressive reduction and mean-flow refinement after DMD instability \[75, 99\]. As a boundary case, PhysOPSD uses executable simulation code only as training-time privileged context, so its text-conditioned student does not need code at inference \[248\]. Table 17 records the variants, which lack a shared control protocol. Rollouts address the history distribution, while condition-aware teachers address what the student should preserve.

SolarRenderer’s guided post-training improves control and quality but reduces stability and first-frame preservation \[14\]. GameWM reports that smaller four-step causal students can preserve character appearance while losing fine event timing \[9\]. Condition fidelity and temporal fidelity therefore need separate scores beyond total quality and speed.

### 6.5 Post-training for condition fidelity

This section covers task-reward optimization of the renderer itself, as distinct from guided distillation, adversarial critics, and training a policy or coding agent that uses the renderer.

DreamTrue renders robot trajectories into RGB, depth, and masks, with gripper and camera cues \[245\]. After supervised training, it perturbs trajectories to obtain counterfactual conditions without paired futures. Defect rewards assess embodiment, object consistency, and interaction, and recorded actions also receive PSNR rewards. GDPO combines the advantages, and DiffusionNFT updates the DiT and VACE LoRA branches. Interaction defects fall from 48.12% to 6.25% while counterfactual action following is preserved \[245\]. Because robot motion is specified while object responses are predicted, these rewards score only part of an authored scene.

CamVerse uses geometry-reward GRPO for camera control, and ID-Crafter combines subject fidelity with aesthetic and naturalness rewards \[249, 250\]. Their different targets motivate stating what each reward measures, what it updates, and what it leaves unchecked.

For authored proxies, RGB similarity can reward unwanted coarse appearance, and identity similarity alone can favor static copying. Reward feedback therefore needs changed-condition tests and independent adherence and leakage checks (Chapter 8).

☼**Running example: Training supervision for the 0:04 knockdown**

Across the training stages in Figure 13, the courtyard knockdown requires four distinct safeguards. Paired data and appearance-perturbing augmentations hold the 0:04 fall and floor contact fixed while varying costume texture and lighting so the model does not copy flat proxy shading (Section 6.1). Causal training pairs clean knockdown proxies with imperfect standing-fighter history so cached RGB frames do not keep the red fighter upright (Section 6.3). Few-step distillation supplies structureguided teacher signals so step compression does not blur hit timing (Section 6.4). Post-training rewards also check the authored schedule, since visual plausibility alone would reward a smooth fall delayed by one second to 0:05 (Section 6.5).

### 6.6 Data and optimization limitations

Diverse scenes need not cover interventions such as entity **Coverage and train–test separation.** removal, state reversal, or identity changes, so data checks should report appearance diversity, state/event combinations, and condition provenance separately. For estimated or pseudo-paired data, related clips and generated variants should remain within one split, with assets, trajectories, engines, or representations held out according to the claimed transfer. Existing safeguards include Matrix-Game 4.0’s splits by complete capture session or multi-machine collection batch, as well as CWM 2.0’s cross-source deduplication of the same game world and recording splits (also by scene/map where identifiable), which keep overlapping windows and coarse/fine variants together \[6, 7\].

C2R#’s bottleneck evidence is qualitative, FrameDiffuser’s PSNR **What the evidence establishes.** measures reconstruction, and SolarRenderer’s Elo aggregates preferences, so none isolates selective

adherence across factors. End-to-end recipe comparisons leave component attribution open. Natural completion can also conflict with execution: C2R# reports smoothing or retiming abrupt controls \[243\].

The protocol in Section 8.5 supplies a distinct check for **Connect training claims to evaluation.** each training choice. Pairing and augmentation require adherence and leakage measurements, history training requires valid state interventions and transition-lag tests, distillation requires before/after factor scores on matched inputs, and reward feedback requires adherence checks independent of the optimized scorer. Generalization claims also need condition sources or representations disjoint from training, and every check should report visual quality and temporal stability.

## Takeaways

- Data must preserve specified geometry and timing while weakening correlations with irrelevant details of the reference or proxy.

- Streamed specifications require training with aligned current conditions and imperfect history that does not override the external state.

- Acceleration and reward feedback must be checked for control erosion and side effects, not only for quality or speed gains.

## 7 Streaming and Interaction

Bidirectional diffusion models denoise an entire clip before emitting its first frame, which rules out live control. Tier-3b renderers instead execute Equation (2) online as structural chunks arrive from an evolving external state, building on causal streaming techniques first developed for text- and reference-driven generation at tiers 0–2 \[80, 81, 84, 251\]. Because the upstream engine or simulator already maintains geometry, physics, and persistent state, a tier-3b renderer does not have to memorize the world. It has to sustain appearance continuity, low input-to-photon latency, and strict adherence to state changes, which the sections below trace through streaming schedules, visual memory, decoding, serving, and interventions.

### 7.1 Generation granularity and streaming schedules

Streaming renderers generate one latent frame or a short chunk per update. **Chunk granularity.** Matrix-Game 4.0 denoises a single latent frame (four video frames) per call \[7\], matching frame-level autoregressive designs at tiers 0–2 such as LongLive and FastFrames \[84, 252\]. EdenLive uses chunks of three latent frames \[96\], AlayaRenderer-Flash and AgentGarten use four \[75, 99\], Magpie and Streaming CWM use five (20 and 17 video frames) \[101, 210\], and SolarRenderer’s causal variant uses at most five \[14\]. StreamRender-H3 generates two scheduling units of one or two latent frames with bidirectional attention inside each unit \[36\]. Programmable World Model denoises bidirectionally within chunks and propagates causally across boundaries \[4\], whereas FrameDiffuser and BoxWorld step per frame \[8, 73\]. Granularity sets a three-way trade-off: shorter chunks lower the floor on input-to-photon latency but expose less per-call parallelism (raising GPU launch overhead, as Matrix-Game 4.0 profiles) and need more autoregressive transitions over a fixed horizon, which EdenLive notes widens the drift window \[96\].

Given the chunk size and denoising step count N, the **Three streaming execution schedules.** schedule determines which chunks run concurrently and which history they read (Figure 14). The three designs differ in cache contents, inter-device traffic, and the number of chunks in flight under live control.

- **Sequential chunk-wise generation.** Complete one chunk before starting the next. Implementations such as Self Forcing, Causal Forcing/++, and LongLive-2.0 run N denoising passes and a clean-context pass to write KV for future chunks, showing that clean-KV sequential rollouts can remain stable over minutes without a noisy multi-chunk window \[81, 147, 253, 254\]. Keeping one active chunk avoids pipeline-fill lookahead and permits a single-device 1×-weight implementation, as in Matrix-Game 4.0 \[7\]. Its main overhead is the extra clean-context pass—reducible by lighter cache updates or, as in Code World Model 2.0 (CWM 2.0), by fusing the write into the next chunk’s computation \[6\]—together with per-layer collective barriers when sharding a single chunk across GPUs.

- **Stage-local noisy-KV pipelines.** Assign consecutive denoising steps to different devices so that multiple chunks advance concurrently while passing only latents downstream, as in Live Avatar’s

**STREAMING EXECUTION SCHEDULES (4 ROUNDS × 4 STAGES, τ₃** → **τ₀)**

**(a) Sequential (NF1C)** **1 active chunk**

## (b) Stage-local Noisy-KV

**r₁** **r₂** **r₃** **r₄**

**r₁** **r₂** **r₃** **r₄**

**τ₃**

**k+1** **k+2** **k+3** k

**G₁(τ₃)**

## k

**τ₂**

**k-1** **G₂(τ₂)**

## k

**τ₁**

**k-2** **k-1** **G₃(τ₁)**

## k

**τ₀**

**k-3** **k-2** **k-1** **out(τ₀)**

## KV

**4 serial passes / chunk · writes clean KV (τ₀)**

**Red dashed: local noisy KV · Solid: latent pass**

## +

## +

Clean-KV aligned; 1× VRAM; 0 lookahead

1F1C stage overlap; zero KV-cache comm

Noisy (τ3→τ1)

Clean (τ0) Local noisy KV

## (c) Causal Wavefront

## Latent-only

**1F1C live KV**

**r₁** **r₂** **r₃** **r₄**

**k+1** **k+2** **k+3** k

**G₁(τ₃)**

**k+1** **k+2** k

**k-1** **G₂(τ₂)**

**k+1** **k+2** k

**k+1** k

**k-2** **k-1** **G₃(τ₁)**

**k+1** k

**k-3** **k-2** **k-1** **G₄(τ₀)**

## k

## KV

**Upward: live cleaner KV · Diag: latent pass**

## +

Live cleaner KV; barrier-free 1F1C FPS

![Figure 14](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-09.png)

***Figure 14. Three streaming execution schedules** on a shared four-round by four-stage schematic (τ3 →τ0; teal marks chunk k). Sequential chunk-wise generation completes one chunk per round and writes clean KV, stage-local pipelines overlap chunks while keeping same-timestep noisy KV local and passing only latents, and causal wavefront schedules read live KV from cleaner predecessors. Footers summarize input admission and deployment costs.*

Timestep-forcing Pipeline Parallelism (TPP), StreamDiffusionV2, and Block Cascading \[255–257\]. Limiting inter-device traffic to latents avoids KV-cache communication and yields long-rollout stability in portrait- and audio-conditioned avatars with a largely fixed subject and background \[255\]. On more varied open-ended scenes, stage-local noisy caches are prone to drift and require stronger anchoring— such as tier-3b external proxies—or auxiliary cache correction, while responsiveness to fresh input remains bounded by the chunks already in flight.

- **Causal wavefront schedules.** Stagger denoising across chunks, as in joint-window approaches such as Rolling Forcing \[258\], and enforce a chunk-causal dependency so noisier chunks read live KV from cleaner predecessors. Wave Forcing emits one output chunk per round after pipeline fill to maximize steady-state multi-GPU throughput without KV-refining patches, but requires weight replicas, live KV transfers, and an in-flight chunk window that does not yet resolve low-lag live action preemption \[259\]. Section 7.5 compares how these schedules trade off steady-state FPS against interactive responsiveness across GPUs.

### 7.2 Visual memory

The renderer’s memory mk preserves visual appearance across chunks, whereas what exists is decided upstream. Four runtime mechanisms recur, often in combination.

- **Sink plus rolling window and position remapping.** An opening frame or chunk is pinned as an attention sink while recent latents occupy a fixed-capacity window: Wizard keeps one sink and 20 recent latent frames \[97\], EdenLive reserves a fixed number of sink frames within a fixed-size cache \[96\], StreamRender-H3 follows LynnReal-Omni’s sink-plus-window layout \[36, 260\], SolarRenderer’s causal variant uses a bounded window \[14\], and LongLive pairs a frame-level sink with short-window attention \[84\]. As old frames are evicted, systems bound relative rotary positions via ring KV buffers (Matrix-Game 4.0 \[7\]) or explicit RoPE repositioning (Vidu S1 \[251\]) so long rollouts stay within the position range seen during causal training (Section 6.3).

- **Multi-level compression and noise-asymmetric caches.** Recent context stays at full resolution while older context is packed more coarsely. AlayaRenderer-Flash maintains three compression levels plus a first-frame anchor \[75\], and Programmable World Model separates recent, mid-range, and long-range memory \[4\], following frame-packing designs \[261, 262\]. ContextRenderer pairs a first-frame anchor with Recurrent History Compression, which compresses older observations more strongly than

recent chunks within a fixed token budget, for minute-long rollouts under changing prompts and subject references \[10\]. Vidu S1 and S2 instead separate history by noise level through TwinCache: intermediate backbone steps read a higher-noise cache that propagates coarse motion without amplifying high-frequency artifacts, whereas the final step—or Vidu S2’s one-step 720p Refiner—reads a clean or low-noise cache with persistent references to restore sharp identity details \[251, 263\].

- **Geometry- and content-indexed retrieval.** Past observations are retrieved selectively: Matrix- Game 4.0 selects up to three spatial-memory frames by camera pose \[7\], Magpie retrieves by frustum overlap following Context-as-Memory \[210, 264\], SolarWM H3 + Memory reads the five camera-closest stored latents through an adapter LoRA that composes with the distilled backbone without re-distillation \[265\], and Programmable World Model reprojects world-space memory \[4, 114\]. MemoRenderer matches patches through engine-rendered world and instance-level canonical coordinate maps and stores clean KV of finished chunks in a bounded bank organized by instance, so the bank grows with surface coverage, not video length \[11\]. M2R also stores the renderer’s own KV per surface, but on mesh cells defined in each object’s frame, so remembered appearance moves with the object; each new token reads at most two tokens from this memory besides its recent window, and peak memory stays below 45 GiB over an 8,001-frame rollout \[12\]. Eidetic CWM keeps its store outside the renderer: it lifts generated frames into a 3D Gaussian map registered to the executable proxy and renders that map as an appearance reference for later windows along a fixed camera route \[266\]. LongLive-RAG treats self-generated latents as content-addressable memory trained with a temporal-delta objective to counter irreversible sliding-window drift \[267\].

- **Persistent condition caches and mid-stream recaching.** Static text and reference keys are encoded once: Matrix-Game 4.0 recomputes text KV only when dynamic captions change \[7\], StreamRender-H3 caches the text–reference–sink prefix \[36\], and AlayaRenderer-Flash injects a persistent prompt sink into every self-attention layer \[75\]. When textual or visual instructions change mid-stream, LongLive refreshes cached states under the new prompt via KV-recache \[84\], Block Cascading avoids the ∼200 ms recaching stall through cascaded transitions \[257\], and Vidu S2 leaves transient reference updates (such as putting on or removing accessories) uncached outside the segment they apply to \[263\].

Training with imperfect or resampled history addresses the **Memory against the current proxy.** context-distribution mismatch analyzed in Section 6.3. At runtime, the complementary problem is to keep cached tokens from overriding an updated external state when an entity is removed or transformed. Matrix-Game 4.0 re-runs each completed chunk at zero noise without structural control to populate its clean KV cache \[7\], which keeps obsolete proxy channels out of the cache, although old state cues can still persist in cached RGB pixels. Wizard masks cached tokens of superseded character identities \[97\]. MemoRenderer likewise writes its bank from a clean forward pass, and its CodeMemBench scores consistency only for attributes that should persist and scores attributes a program changes against the updated state \[11\]. Even so, Wizard notes gradual proxy–video divergence over long rollouts \[97\], SolarRenderer observes causal color drift \[14\], and Reference Forcing shows that rolling KV caches distilled over short windows drift unless region-guided attention re-anchors entities to initial references \[268\].

**Visual memory is not world state, and should be indexed by it**

The external system knows which entities exist, where they are, and which identity each carries, while the renderer knows what each looks like. Most current memories are indexed by time (sinks, windows) or by camera pose and visual similarity (retrieval). A renderer whose appearance memory is keyed by the external system’s entity identities, as Programmable World Model’s identity slots and Wizard’s slot-coded skeletons begin to do, could retrieve the right appearance when an entity reappears and drop it when the entity is destroyed, so stale pixels would not override current control. Three recent systems key appearance memory this way. Mallea keeps a texture store outside the renderer, indexed by the coding agent’s white-box object identities, and invalidates regions affected by material or damage edits \[100\]. MemoRenderer keeps the renderer’s own clean KV in a bank indexed by engine instance and canonical surface cell \[11\], and M2R keeps it on mesh surface cells that move with each object \[12\]. MemoRenderer and M2R report quantitative gains (M2R’s object permanence on HSSD homes is 91.5, against 34.7 for AgentGarten), but none of the three describes dropping a destroyed entity’s memory.

### 7.3 From streaming codecs to decoder-free pixel rendering

Once denoising takes one to four steps, 3D video VAEs **Causal and lightweight streaming codecs.** dominate memory and runtime. Matrix-Game 4.0 replaces the Wan decoder with TAEHV \[7, 269\], EdenLive and Magpie adopt LightTAE \[96, 210\], and M2R trains a decoder in the Wan2.2 latent space that raises its rate from 19.2 to 41.1 FPS \[12\]. AlayaRenderer-Flash distills both a tiny temporal decoder and a shared tiny G-buffer encoder that replaces five VAE passes, lifting throughput from 6.30 to 31.54 FPS and cutting peak memory from 22.6 to 16.2 GB \[75\]. SolarRenderer uses a training-free streaming H3 decoder that needs no future latents \[14, 270\], and CWM 2.0 pairs a lightweight tiny autoencoder (TAE) for online proxy packets with a tensor-parallel causal RGB decoder, trimming its 768p chunk period from 1770 to 1410 ms before DiT optimizations \[6\]. Aggressive decoder compression can hurt detail: StreamRender-H3 found that a tiny decoder reached only 27 dB PSNR against the full H3 VAE with visible grass and road flicker, and instead pruned a 1.62B-parameter causal decoder (24 of 36 layers) that decodes two latent frames in 23.8 ms at 720p on one GB200 \[36\]. Vidu S2 keeps its causal backbone at low resolution and applies a single-step latent super-resolution Refiner to sustain 25–42 FPS at 720p \[263\]. Across chunk boundaries, AlayaRenderer-Flash carries temporal encoder/decoder features and Magpie inserts inter-chunk bridges to preserve causal continuity \[75, 210\].

FastFrames reports that VAE decoding and KV-cache updates **Eliminating the VAE bottleneck.** together account for more than half of a profiled autoregressive inference path, and reduces the model-side latency to 36 ms per generation unit for its 1.3B text-to-video configuration on one B200 \[252\]. Temporal 4× VAE compression also bundles multiple frames per latent, so actions and frame-aligned proxies wait for a multi-frame block. Two lines of work remove the VAE decoder or the whole autoencoder. First, pretrained latent DiTs can be lifted to predict pixels directly. Decoding Without a Decoder (DWD) keeps the original denoising head to preserve the sampling trajectory while fine-tuning only the last few DiT blocks with a linear pixel head at the final step, which removes the decoder and reduces Wan video warping error by 23% \[271\]. Back to Pixels (PixVid) replaces the Wan2.1 decoder with a lightweight convolutional head that generates every frame directly in pixel space, doubling spatial resolution at the same per-frame token count, improving depth-conditioned alignment under fast motion, and letting each action take effect on the next frame \[272\]. Second, native latent-free video Transformers—including JVT and U-JiT \[273, 274\], extending pixel-space image generators \[275–278\]—train end to end on large pixel patches without a pretrained VAE and support pixel-aligned geometric channels such as RGB plus disparity \[273\]. For tier-3b renderers, removing temporal VAE packing and heavy 3D decoding reduces both the decoding time and the chunk-duration latency floor.

### 7.4 Latency, throughput, and playout continuity

*Steady-state throughput* measures how many frames **Throughput versus input-to-photon latency.** per second a pipeline emits once full, and *input-to-photon latency* (TITP) measures the wall-clock delay from a user or agent action to the first displayed pixel reflecting that action. A renderer sustaining 60 FPS can still take over a second to react. For a chunked causal renderer generating L-frame chunks at playback rate r (Tchunk = L/r),

(7) TITP ≈Talign + Tchunk + Tenc + Tgen + Tdec + Tpresent,

where Talign ∈\[0, Tchunk) waits for the next chunk boundary, Tchunk collects the chunk’s live proxy frames from the engine, and Tenc, Tgen, Tdec, and Tpresent cover condition encoding, denoising, decoding, and transport/display (Figure 15). Sustaining real-time playback without stalls requires only per-chunk processing to beat the playback clock (Tenc + Tgen + Tdec ≤Tchunk, or one round per Tchunk in a pipelined runtime), whereas TITP sums the entire chain and is lower-bounded by Tchunk whenever the engine cannot simulate future player inputs ahead of time.

Reported systems illustrate this gap (Table 13). Magpie sustains 32.2 FPS compute throughput on one H100, yet recording a 20-frame clay chunk at 24 FPS already takes 0.83 s, yielding ≈1.55 s end-to-end response \[210\], and EdenLive’s one-chunk lookahead incurs roughly two chunk durations plus transmission \[96\]. With the unit shrunk to four video frames (one latent), Matrix-Game 4.0’s cumulative optimizations reach 83.4 FPS and 112 ms keypress-to-frame latency with one denoising step on one RTX 5090. Within that ablation, adding fused kernels to the one-step configuration cuts latency from 367 to 121 ms while raising throughput only from 57.7 to 65.8 FPS \[7\]. Framewise FastFrames reaches 36 ms per frame (28

## 0 D 2D

**keypress (0.15D)**

## Player input

waits *T*align until boundary D

action / keypress

## External engine

**chunk k proxy** **chunk k+1 proxy** **chunk k+2 proxy** **wall-clock capture D**

**chunk k−1**

live capture → proxy

**3D** **4D** **time** →

**2.62D** **Renderer** **denoise** **gen. k−1** **enc** **dec** **chunk k** enc · denoise · dec

## Display

transport & playout

**Input-to-photon latency** T**ITP** ≈ T**align** + T**chunk** + T**enc** + T**gen** + T**dec** + T**present**

**gen. k+1**

**2.8D**

## play chunk k

**play k−1**

## first affected frame

**Real-time steady-state throughput:** requires only *T*enc + *T*gen + *T*dec ≤ *T*chunk (or one round per *T*chunk in a pipelined runtime)

***Figure 15. Schematic input-to-photon timeline for chunked causal rendering** (not drawn to scale; D is the chunk duration Tchunk). A keypress at 0.15D waits for the next chunk boundary; although engine rasterization takes only milliseconds per frame, collecting chunk k’s live proxy frames spans D in wall-clock time (D to 2D) because future player inputs cannot be simulated ahead of playback. Encoding, denoising, and decoding then finish within D (at 2.62D) to sustain real-time throughput (Tenc + Tgen + Tdec ≤Tchunk), and presentation completes at 2.8D, so TITP spans the whole chain.*

responses/s) at 1.3B on one B200 and 45 ms (22 responses/s) at 14B on eight B200s \[252\]. Measurement boundaries matter equally. SolarWM H3 Realtime lowers backend action-to-frame time from 6.90 to 0.58 s at 24.38 FPS with a streaming H3 decoder, while its browser loop measures 1.15 s median keypressto-frame latency \[270, 279\]. Wan-Streamer similarly separates ∼200 ms model response on 160 ms units from ∼550 ms full-duplex interaction latency over a 350 ms network budget \[280\], and Matrix-Game 4.0’s two-chunk latencies for third-party systems are analytical estimates, not end-to-end measurements \[7\]. Even the same checkpoint varies by protocol and hardware: StreamRender-H3 reports a 218 ms two-step pass on eight GB200s, whereas EdenLive measures it at 2.56 FPS on eight H100s \[36, 96\].

In multi-user streaming, fixed average FPS is insufficient as a **Playout slack in online serving.** service-level objective (SLO). Online systems track time-to-first-frame/chunk (TTFF/TTFC), per-frame deadline jitter \[256\], and *playout slack*—the buffered playable duration remaining ahead of the client’s playout timeline \[281\]. Whenever generation falls behind and playout slack hits zero, the viewer experiences a visible stall regardless of long-run throughput.

### 7.5 Streaming serving systems

Real-time interactive rendering requires co-designing single-step efficiency, asynchronous Engine–DiT–VAE execution, multi-GPU parallelism, and cluster-level session scheduling.

Within each forward **Step-wise kernels, low-bit quantization, and decoupled module timelines.** pass, Matrix-Game 4.0 captures the DiT as a CUDA graph with FP8 weights, fused Triton kernels, and split-window attention \[7\]. TurboDiffusion combines 8-bit SageAttention \[282\], trainable Sparse-Linear Attention, step distillation, and W8A8 linear quantization for 100–200× single-GPU speedups powering Vidu S1 and S2 \[251, 263, 283\]. LongLive-2.0 extends quantization to W4A4 NVFP4 compute and NVFP4 KV caches on Blackwell GPUs, cutting memory and sequence-parallel traffic to reach 45.7 FPS at 5B (1.84× speedup) \[254\]. Across system components, serving stacks decouple simulation, encoding, denoising, and decoding. BoxWorld connects engine and renderer asynchronously through a latest-state buffer \[8\], and EdenLive overlaps simulation and reference encoding with a one-chunk lookahead while stretching the simulation clock to prevent state overrun \[96\]. CWM 2.0 fuses clean-history and proxy KV commits into the first denoising step and overlaps next-chunk TAE encoding with current-chunk causal decoding on SGLang-Omni, and together with its TAE proxy encoder and asynchronous CPU delivery these steps cut the steady-state chunk period from 1770 to 930 ms and raise throughput from 9.9 to 18.0 FPS on an eight-GPU node at 1344×768 \[6\]. Vidu S2 time-shares GPUs across its VAE encoder, causal backbone, Refiner, and decoder on one timeline so idle backbone GPUs handle encoding and decoding \[263\].

***Table 13. Reported runtime throughput, latency, and memory across streaming renderers.** Rows are not directly comparable across hardware, resolutions, or latency boundaries.aQualitative output resolution (captured at 1920×1080).bEstimated in Matrix-Game 4.0 as two chunk generation times, not a measured inputto-photon latency.cMeasured by EdenLive under precomputed semantic maps.dPer GPU.eModel weights plus allocation increase per GPU, VAE excluded. NR = not reported.*

## System Resolution Hardware

## Steps Throughput (boundary) Latency (definition) Memory

864×480 1×RTX 5090 83.4 (1-step) / ≈57 Matrix-Game 4.0 \[7\] 1 / 2 (2-step) FPS (steady-state model)

112 ms keypress-to-frame at 60 18.2 GiB FPS game loop (1-step)

864×480 same RTX 5080 / 1 67 / 58 FPS (fixed 5070 Ti prompts)

12.8 / NR 10.9 GiB 832×480 1×H100 EdenLive 5B \[96\] 4 73.52 FPS (encode + DiT + decode + transfer)

First chunk 826 ms; 28.5 GiB input-to-display ≈2 chunks

1 / 8×H100 EdenLive 5B / 14B 704p / 4 29.80 / 26.76 FPS First chunk 1162 / 1714 ms 36.8 / 50.8dGiB 480p (same boundary) 1280×704 1×GB200 M2R \[12\] 41.1 FPS (FastVAE decoder; 19.2 FPS with the Wan2.2 VAE)

0.19 s from an input to the first 33.6 GiB frame it affects

≈878 msb 832×480 1×H100 \>35 FPS (incl. encode, AgentGarten \[99\] 4 NR decode, transfer)

1280×768a1×H100 32.2 FPS compute Magpie \[210\] (620 ms / 20-frame chunk)

≈1.55 s end-to-end (0.83 s prep + ≈34 GB 0.1 s + 0.62 s)

832×448 1×H200 AlayaRenderer-Flash \[75\] 4 31.54 FPS (encode + DiT + decode); 30 FPS loop

16.2 GB NR

1344×768 SolarRenderer \[14\] 1 GPU 4 Bidir. 158 frames in ≈209 s; causal “up to 28 FPS”

NR NR

832×480 1×H100 MemoRenderer \[11\] 4 25.95 FPS (condition processing to CPU RGB; TinyVAE)

NR NR

832×480 Wizard \[97\] 2 20 FPS NR NR NR 832×480 BoxWorld \[8\] NR (H100 4 20.7 FPS (matching base) LongLive \[84\])

NR NR

960×544 8×H100 UniWorld \[239\] 8 14.47 FPS steady state (DiT only; 14 FPS target)

First window 21.1 s (DiT only, 9.0 + 7.0 GiBe 345 fr.)

832×480 1×H200 RealWonder \[74\] 4 13.2 FPS interactive 0.73 s action to outcome; \<100 ms/fr.; ≈13.5 s initial 3D physics + DiT recon.

NR

160×120 PlayGen2 \[103\] MacBook M4 4 / 8 6.19 / 4.98 FPS serial Pro (Doom state + neural render)

161 / 201 ms backend per frame NR

≈517 msb(2.56 FPS on 8×H100c)

1344×768 8×GB200 StreamRender-H3 \[36\] 2 218 ms two-step DiT per streaming step; VAE decode 23.8 ms

per 2 latent frames (720p, 1×GB200)

NR

1344×768 Code World Model 2.0 \[6\] 8 GPUs 4 18.0 FPS steady-state, 1.82× over 9.9 FPS (Ulysses-8) (TAE + DiT + causal VAE)

930 ms steady-state chunk period (vs. 1770 ms)

NR

1280×704 8×H200 GameWM (33B) \[9\] 4 13–18 FPS latent rollout (0.94–1.30 s / 17-fr. chunk)

First chunk 3.1 s (incl. 2.2 s KV prefill; offline VAE)

NR

≈10.2 sb 1344×768 1×H200 Streaming CWM \[101\] 5.1 s per 0.71 s chunk 123 GB (sub-real-time)

1×RTX 4090 ≈1 FPS FrameDiffuser \[73\] 10 NR NR NR

Context parallelism **Multi-GPU parallelism: from forward sharding to cross-chunk pipelines.** splits the attention workload of a single active chunk across devices, as in StreamRender-H3 and CWM 2.0 \[6, 36\]. This reduces per-device computation, but its collectives sit on the per-layer critical path. Short, few-step chunks shrink the computation available to amortize communication, synchronization, and kernel launches, so adding GPUs need not yield proportional FPS gains. Stage-local and causal wavefront schedules instead expose cross-chunk concurrency, with devices advancing different chunks at different stages. Stage-local designs mainly transfer latents, while causal wavefronts also transfer live KV, which can be overlapped with downstream computation when cleaner producers publish it in time. This horizontal filling of otherwise idle stage slots complements vertical optimizations that shorten or remove denoising steps. These gains cost replica memory, KV traffic, stage imbalance, and pipeline fill/drain. The response to a new action also depends on when its condition is accepted and which chunks are already in flight.

Empirical measurements high- **Throughput versus interactive responsiveness across schedules.** light a clear split between maximizing steady-state multi-GPU throughput and minimizing live interactive latency. On the throughput axis, Wave Forcing and Wave Runtime (WaveRT) provide direct evidence for cross-chunk wavefront execution \[259\]: in matched 1.3B, five-step, six-GPU BF16 DiT-only tests, WaveRT’s Wave Parallelism reaches 150.09 DiT FPS, versus 80.60 for Ulysses and 41.19 for Ring (1.862× the faster context-parallel baseline), without reducing denoising steps per chunk. On eight H200 GPUs, four-step WaveRT also reports 0.609 s p50 first-chunk latency (comparable to 0.579 s for single-GPU four-step Causal Forcing) and 0.802 s p50 prompt-switch response to the first continuation RGB chunk under a resident prefix (versus 0.993 s for Causal Forcing and 2.888 s for five-step Rolling Forcing). Yet this strength is primarily an extreme gain in steady-state throughput rather than fully solved real-time interaction: the switching protocol assumes no stale future chunks in flight, excludes history reconstruction and transport/display, and the current runtime does not preempt or re-condition in-flight future stages under arbitrary mid-stream proxy edits. By contrast, single-GPU sequential renderers with one to two steps—such as Matrix-Game 4.0 (112 ms keypress-to-frame), M2R (0.19 s input-to-frame), and framewise FastFrames (36 ms/frame) \[7, 12, 252\]—avoid replica memory and in-flight lookahead altogether, trading peak multi-GPU FPS for simpler, lower-lag reactive control.

The StreamDiffusion series progresses from **Stream-level and fine-grained stage scheduling.** single-stream batching to SLO-aware multi-GPU orchestration. The original StreamDiffusion batches inputs at staggered denoising steps through Stream Batch and combines this with residual classifierfree guidance, stochastic similarity filtering, and input–output queues for real-time image streams \[284\]. StreamDiffusionV2 adapts the approach to video diffusion: an SLO-aware batching scheduler adjusts stream batch to meet TTFF and per-frame deadlines, pipeline orchestration spans denoising steps and network layers, a dynamic DiT-block scheduler rebalances measured stage costs, and separate compute and communication CUDA streams overlap transfer with local work \[256\]. Without TensorRT or quantization, it reports TTFF below 0.5 s and 58.28/64.52 FPS for 14B/1.3B models on four H100s, and 31.62/61.57 FPS with more denoising steps. PhysisServe instead makes individual (denoising step, Transformer block) pairs its fine-grained stages, using virtual ranks and time-sharing to share GPUs across stages and batch tasks from different chunks or requests on the same block \[285\]. This lets a single stream meet its SLO with fewer exclusively owned GPUs, while multiple requests share a common GPU pool.

Serving many concurrent interactive streams introduces session- **Multi-session cluster scheduling.** duration heterogeneity, bursty user activity, and competing playout deadlines. SlackServe uses each stream’s real-time playout slack as a unified control signal, reallocating GPUs across streams via threelevel priority queues, live re-homing, and elastic sequence parallelism while routing per-chunk fidelity configurations along a Pareto frontier. On 16 H100s, it improves continuous play ratio by 1.64–3.29× and reduces TTFC by 1.61–9.65× \[281\]. TurboServe addresses long-lived interactive sessions with active and idle phases by combining coalesced multi-session chunk batching, GPU–CPU KV suspension/offloading, load-driven autoscaling, and NCCL live session migration. On production streaming traces across up to 64 B300 GPUs, it cuts worst-case per-chunk latency by 37.5% and GPU cost by 37.2% \[286\].

Placed by the conditions they **Real-time digital humans and stream editors on the ladder.** receive, conversational and voice-steered avatars—where speech, text instructions, and portrait or accessory references stream from a user or an upstream LLM+TTS pipeline—belong to tier 2: Live Avatar streams \> 10,000-second audio-driven sessions at 45 FPS (1.21 s TTFF) \[255\], TalkingMachines and OmniHuman- 1.5 couple speech synchronization with semantic gesture planning \[27, 204\], Wan-Streamer frames fullduplex interaction as a persistent world plus an audio-visual event stream (∼550 ms turn-taking latency) \[280\], and Vidu S1 and Vidu S2-Avatar support live voice redirection and mid-stream reference updates at 42 FPS (540p) and 25–42 FPS (720p) \[251, 263\]. Real-time video-to-video editors such as Vidu S2-Editing, LiveEdit, and StreamV2V likewise sit at tier 2 because their frame-aligned structure comes from an incoming camera or video recording \[263, 287, 288\]. By contrast, an avatar driven online by facial blendshapes, skeletal rigs, or meshes from an external game or physics engine operates at tier 3b. Across both tiers, identity portraits are pinned in persistent prefix or sink caches so face and outfit remain anchored over hours, while conversational naturalness hinges on keeping TITP (including ASR/LLM/TTS or engine rigging plus rendering) within human turn-taking budgets of roughly half a second.

### 7.6 Interventions and condition switching

Interactive rendering is tested most severely by abrupt but valid mid-stream changes, which fall into two operational patterns: *sudden environmental or style shifts* and *user- or agent-triggered state events*. On the environmental side, AlayaRenderer-Flash switches text prompts every five chunks across 637-frame rollouts \[75\], Wizard inverts scenes or transforms character classes mid-play \[97\], and Vidu S2 swaps outfits, backgrounds, or accessories on the fly \[263\]. On the event-triggered side, Programmable World Model renders combat death events and reveals entities placed behind the initial view under rapid camera turns \[4\], BoxWorld executes causal state transitions such as opening a door only after a key is collected \[8\], and Matrix-Game 4.0’s dynamic captions announce newly entering objects \[7\].

Evaluating such interventions requires separating three timestamps that single-number benchmarks often conflate: (i) when the updated proxy or condition arrives at the renderer, (ii) when the generated frames first depict the new state, and (iii) when that transition frame reaches the viewer’s display. BoxWorld’s PairedStateBench probes the second on recorded rollouts—scoring required triggers (92.2%), forbiddenconsequence suppression (90.5%), counterfactual pair accuracy (97.3%), and onset-window adherence (91.2%) \[8\]—whereas Equation (7) governs the third. No surveyed paper yet systematically measures *transition lag* (in frames and milliseconds) from proxy arrival to visual state onset as a function of chunk size, pipeline depth, and memory horizon (Chapter 8).

☼**Running example: Interactive intervention in the courtyard**

In the courtyard fight of Chapters 1 and 6, suppose the red fighter has stood throughout the opening exchange and falls at 0:04—or that a player keypress mid-exchange reverses the outcome so the blue fighter is knocked down instead. Three runtime requirements meet in that moment. First, chunk alignment (Talign + Tchunk) determines how soon the engine’s updated knockdown proxy enters denoising. Second, once the new proxy arrives, cached RGB history of both fighters standing must supply courtyard lighting and costume continuity without resurrecting the fallen fighter or delaying the fall across chunks (*transition lag*). Third, encoding, denoising, and pixel output must finish within the input-to-photon latency budget (Figure 15) while keeping playout slack positive so the blow lands without a playback stall.

Because an external engine owns geometry, physics, and persistent **Design implications for tier 3b.** state, tier-3b renderers can pair compact few-step backbones with lighter or decoder-free pixel heads to cut both decoding overhead and multi-frame chunk blocking \[271, 272\]. The execution schedule should then match the deployment constraint: single-GPU sequential rollouts minimize memory footprint and in-flight lookahead for reactive control, whereas stage-local and causal wavefront pipelines unlock high steady-state multi-GPU FPS once external anchoring and explicit in-flight condition boundaries—deciding which active chunks belong to the old state and which adopt a new proxy—are handled. All of these choices require joint evaluation under live input at the deployed resolution and frame rate.

## Takeaways

- Cross-chunk scheduling trades off lookahead lag, memory, and communication beyond per-layer forward sharding: sequential rollouts keep one active chunk on clean KV, stage-local pipelines overlap chunks with latent-only handoffs, and causal wavefronts maximize steady-state multi-GPU FPS with live KV at the cost of replica memory, KV traffic, and unresolved in-flight preemption.

- Runtime KV caches preserve appearance via sinks, windows, noise-asymmetric caches, pose or content retrieval, and banks keyed by engine instance and surface coordinates, but must yield immediately when upstream proxies delete, move, or transform entities.

- As few-step DiTs shrink, 3D VAEs and multi-frame latent blocks dominate latency and backpressure. Pruned causal VAEs, direct pixel heads (DWD, PixVid), and pixel-space DiTs progressively remove this bottleneck.

- Steady-state FPS measures output rate. Input-to-photon latency, transition lag, and playout slack measure response time, how well the transition tracks the proxy, and playback continuity.

## 8 Evaluation

A renderer is judged by whether its output realizes the specification it received. Following Equation (3), evaluation measures every factor in D(C) with a matching extractor and checks that free factors stay coherent with what was already shown and that nothing incidental in the condition leaks into the output. This chapter places these checks along the pipeline (Figure 16), develops three kinds of rendering evaluation, contrasts them with current practice, defines leakage at every tier, and lists open gaps.

1 2 3

## Specification construction Rendering a given specification

“Roll the ball into the tray,

## Renderer

away

then look away and return.”

C

C (given)

Scene specification C Agent

## Is the specification

## correct?

## Does the video follow C ?

Layout · motion · camera · state

Constructed scene

Target scene / source video

Adherence · proxy precision · memory · leakage

(by agent)

**Target:** target scene / source video

**Target:** engine log / proxy / real target video

## Final video or interactive system

Y

## Does the final experience work?

Quality · physics · memory · task success

**Target:** user request / oracles

***Figure 16. Evaluation along the pipeline.** Each stage is scored against its own target, independent of the generated video: the constructed scene against the target scene or source video, the rendered video Y against an engine log, proxy, or real target video, and the final experience against the user request or oracles (Table 14). Rendering is checked for adherence, sensitivity to proxy precision, memory, and leakage (Sections 8.2 and 8.4).*

### 8.1 Pipeline stages and their targets

Evaluation follows the pipeline stage by stage, not only its output (Table 14), and since visual synthesis is open-ended, each stage needs several dimensions. Benchmarks for *specification construction* check whether an agent or program builds the intended scene, from text and images \[289, 290, 308, 309\], by reconstructing a video \[155, 206, 291, 292\], or as multi-shot previsualization \[135\]. The informative ones score the built scene or symbolic representation, not only its renders, as Code4Scene does for 3D scenes and VCode for SVG visual coding \[138, 290\]. MAVEBench scores camera motion, spatial layout, and character blocking on 50 film shots and 416 keyframes \[206\]. Video understanding limits both the agent that reads a source video and the VLM judge, which enters the score of all but two stage-1 benchmarks in Table 14. Current VLMs are weak at spatial reasoning, geometric camera motion, and precise spatiotemporal grounding, and when they describe a video as code, leading models still miss complex temporal dynamics \[293, 310–312\]. In VibePrevisBench, spatial and camera understanding separate coding agents most.

Benchmarks for *rendering* check whether a video model realizes a given specification, scoring it against a *target* that follows the source of that specification: at tiers 1–2 the references or controls extracted from real video \[35, 295, 296\], and at tier 3 an engine log, a simulated draft, an agent-built proxy, or a reconstructed scene \[15, 16\]. ProxyBench scores renderings of agent-built proxies \[93\], ProxyGenBench evaluates proxy-guided generation paired with text, image, and audio references through verified casespecific checklists spanning structural preservation, completion, and binding \[175\], and RenderBench adds what such proxies lack, a real target video, by pairing proxy renders of 12 digital twins with real footage of the same scenes \[294\].

Benchmarks for the *final video or interactive system* assess quality, cinematic craft over multiple shots, consistency, memory, physics, and adherence to the user’s request \[297, 298, 303, 304, 313, 314\]. Table 14 lists representative end-stage benchmarks spanning 3D consistency (WorldScore \[299\]), physics (GAUGE \[301\]), interactive streams (WMEval, PlayWorld \[17, 305\]), and hidden-state tracking (StateBench, Visual Shell Game \[306, 307\]); Liu et al. \[166\] survey interactive world-model benchmarks in full. A failure found at this last stage can be attributed to a stage only when the earlier stages are evaluated as well \[23, 24\]. Within each stage, measures must stay separate and targets independent of the output: in BVB the best agent reaches 88.6 latent similarity to the source video yet keeps only 53.7% of its spatiotemporal facts, and across eight models in RigidBench, higher SSIM correlates with larger 3D trajectory error (r = 0.89) \[302\]. StrideWorld anchors 3D points to ground-truth depth, not the generated video, and finds scene

***Table 14. Benchmarks grouped by the pipeline stage they evaluate.** Icons follow Table 8, plus text, camera path, action stream, and pose. Stage-1 output is the built scene, its render, or both. Scale lists the breakdown each paper uses (tasks, tracks, categories, or dimensions), test cases (per dimension for VBench, per chain length for Visual Shell Game), further data, and evaluated models (Mod.). Scores come from metrics and extractors, a VLM or LLM judge, or humans (◦validation only). Checks: prescribed state, input preservation, revisit memory, 3D self-consistency, and visual quality.*

## Benchmark Input Output

## Target Breakdown Cases Data

**Stage 1: specification construction (an agent or program builds the scene)**

## Scale Scoring

## Checks

12 ✓ ✓ ✓ ✓ ✓ Both GT mesh, renders 2 tracks – – – – 3DCodeBench \[289\]

14 ✓ ✓ ✓ ✓ ✓ Code4Scene \[290\] Scene Checklist; GT 2 tasks – – –

![Equation 17](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-17.png)

18 ✓ ✓ ✓ ✓ ✓ 4DCodeBench \[291\] Both Video; 4D GT 2 sets 1,251 VQA – –

![Equation 18](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-18.png)

51 ✓ ✓ ✓ ✓ ✓ BVB \[292\] Render Video & QA 1 task 5,130 QA – –

![Equation 19](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-19.png)

16 ✓ ✓ ✓ ✓ ✓ CodeCap-Bench \[293\] Render Video, focal pts. 5 cat. – – –

![Equation 20](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-20.png)

✓ ✓ ✓ ✓ CineRecon \[155\] Render Video; checklists 3 settings 49.7k checks 13 – – –

![Equation 21](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-21.png)

✓ ✓ ✓ ✓ MAVEBench \[206\] Both Cam., mask, depth 3 axes 416 kf. – – –

![Equation 22](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-22.png)

99.0k checks 11 ✓ ✓ ✓ ✓ ✓ Both Hidden facts 4 briefs – – VibePrevisBench \[135\] **Stage 2: rendering a given specification (tiers 1–3)**

![Equation 23](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-23.png)

11 ✓ ✓ ✓ ✓ ✓ PROWBench \[15\] Clip Engine log 5 subsets 600 videos – –

![Equation 24](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-24.png)

12 ✓ ✓ ✓ ✓ ✓ ✓ WorldDraft \[16\] Clip Sim. state; prompt 48 worlds – –

![Equation 25](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-25.png)

✓ ✓ ✓ ✓ ✓ ✓ ProxyGenBench \[175\] Clip Checklists; inputs 3 tasks 60 scenes –

![Equation 26](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-26.png)

✓ ✓ ✓ ✓ RenderBench \[294\] Clip Real target video 2 tracks 1,496 frames – – –

![Equation 27](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-27.png)

10 ✓ ✓ ✓ ✓ ✓ ✓ Clip Input path; proxy – 78 scored – – ProxyBench \[93\]

11 ✓ ✓ ✓ ✓ ✓ OmniVBench \[35\] Clip Ref. checklists 7 families 12.2k items – –

![Equation 28](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-28.png)

✓ ✓ ✓ PAI-Bench-C \[295\] Clip Source controls 5 controls 3.6k prompts 4 – – – – –

✓ ✓ ✓ ✓ Clip Video, mask, pose 9 cat. 1,544 – – – – WYD \[296\] **Stage 3: final video and interactive system**

![Equation 29](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-29.png)

✓ ✓ ∼100 – VBench \[297\] Clip Prompt, labels 16 dims – – – – –

![Equation 30](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-30.png)

✓ ✓ ✓ ✓ ∼70 Clip Expected outcomes 18 dims – – – – VBench-2.0 \[298\]

![Equation 31](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-31.png)

20 ✓ ✓ ✓ WorldScore \[299\] Clip Path, objects 2 types 3,000 – – – – –

![Equation 32](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-32.png)

27 ✓ ✓ ✓ ✓ ✓ Orbia \[300\] Clip RGB-D; 1st visit 2 lengths 859 anchors – –

![Equation 33](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-33.png)

15 ✓ ✓ ✓ StrideWorld \[154\] Stream GT depth; stride 6 actions 54.6k videos – – – –

![Equation 34](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-34.png)

✓ ✓ GAUGE \[301\] Clip Real trajectories 5 tasks 20 / task – – – – – –

✓ ✓ ✓ ✓ RigidBench \[302\] Clip Sim. rollout 5 tasks – – – – –

✓ ✓ ✓ ✓ ✓ Stream Unity rollout, logs 6 dims – – – WMEval \[17\]

![Equation 35](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-35.png)

38 ✓ ✓ ✓ ✓ ✓ ✓ StreamEval \[18\] Stream Checkpoint oracles 5 tasks 1,347 events – –

20 ✓ ✓ ✓ ✓ ✓ WBench \[303\] Stream Path; 1st frame 4 types 1,058 turns – –

![Equation 36](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-36.png)

10 ✓ ✓ ✓ ✓ Stream Flow; past frames 2 views – – – – WorldMark \[304\]

![Equation 37](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-37.png)

✓ ✓ ✓ ✓ ✓ ✓ PlayWorld \[305\] Stream Yes/no rubric – 820+ QA –

![Equation 38](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-38.png)

✓ ✓ ✓ StateBench \[306\] Clip Annotated state 3 types – – – – – –

own ✓ ✓ ✓ Visual Shell Game \[307\] Stream Simulated ball – 64 – – – – – –

deformation in 14 of 15 open models \[154\].

### 8.2 Three kinds of renderer evaluation

PROWBench serves as the running case \[15\]. An engine executes 170 episodes, logs entity states and timestamped events (including those outside the view), and renders 600 proxy videos in three representations that share state and camera: coarse 3D, a semantic proxy, and colored boxes. Box IoU scores entity placement, and a VLM judge checks whether each recorded event reaches its action and end state (ISR) and whether each segment of the timeline is visible in its window (LRA). The variants gISR and gLRA multiply each score by box IoU. The results raise three questions for any tier-3 renderer.

Plausibility does not imply adherence. In PROWBench’s opening **Per-factor specification adherence.** example, CLIP rates a clip that realizes none of three prescribed interactions above one that realizes all three (24.51 against 22.29), and LingBot-World 2.0 \[146\] has the highest ISR in the setting with a verified first frame (0.727) but ranks fifth in gISR (0.238). Adherence is therefore scored per factor on D(C), with behavior gated by placement. Current evaluations use point tracks, edges, keypoints, and DINO features (Table 15), and edge scores can reward copying: Cosmos-Transfer2.5 and Wan2.2-VACE-Fun trace

***Table 15. Evaluation dimensions for generative video renderers.** Labels mark metrics used in surveyed papers \[reported\], adaptations of existing extractors \[adapted\], and protocols proposed here \[proposed\].*

**Dimension** **Core question** **Reported measurements in the literature** **Adaptations and proposed protocols**

Visual quality Is rendered appearance FVD \[315\], DOVER \[316\], aesthetic score, realistic? VideoScore2, VBench / VBench-2.0 \[297, 298\]; VLM preference \[reported\]

Blind human preference with proxy hidden \[adapted\]

Factor-specific Φf evaluated strictly on D(C) (depth, mIoU, 3D box IoU, PCK), across proxy granularity (Exp. A) \[adapted\] Are reference factors Subject consistency, naturalness \[127\]; face Reference fidelity kept and bound? similarity \[318\]; factor checklists \[35\] \[reported\]

Structural Does output obey Point-track error \[317\], edge F1 \[14\]; fidelity specified factors? vulnerable-road-user PCK \[92\]; entity/state accuracy \[4, 37\]; placement-gated ISR/LRA \[15\] \[reported\]

Factor checks reported with pose and background leakage Lg of Equation (8) \[proposed\] Condition Do incidental proxy VLM proxy-leakage judge \[96\]; counterfactual leakage traits leak in? leakage diagnostics \[98\]; source leakage under conflicting drafts \[16\] \[reported\]

Counterfactual leakage rate Lg at every tier; proxy-style classifier score \[proposed\] Temporal Do free factors stay Flicker \[319\], adjacent DINO, warped tLPIPS \[320\], consistency coherent? chunk-seam MSE/SSIM; revisit and reappearance IoU \[15, 300\] \[reported\]

Entity identity stability across occlusion and long-horizon revisits \[adapted\] Generalization Does it transfer to 16 structural representations, 11 unseen in training unseen proxies? \[14\]; cross-genre agent games \[37\]; unseen Doom maps \[103\] \[reported\]

Held-out engine and representation suite with paired ground truth \[proposed\] Intervention Does it reflect state Trigger, suppress, paired counterfactual, on-time obedience edits promptly? \[8\]; hidden-state twin pairs \[98\]; scripted streams \[18\]; command-switch response latency \[304\] \[reported\]

State-transition lag ∆and false-transition rate (Exp. B) \[proposed\]

Interactive How fast do actions Keypress-to-frame (112 ms) \[7\]; end-to-end latency reach pixels? breakdown \[210\]; first-chunk latency \[96\] \[reported\]

Standardized input-to-photon measurement of Equation (7), separating control vs. render FPS \[321\] \[adapted\] Compute cost What hardware budget Steady-state FPS, peak VRAM, step count, GPU is needed? class \[reported\]

Throughput normalized at matched resolution, boundary, and joules/sec \[adapted\]

edges closely yet score low in appearance \[14\]. Entity and state checks go further: CombatStateBench counts living characters and confirms deaths, with 94% and 98% accuracy on 50 clips \[4\], and BoxWorld’s PairedStateBench checks triggered and suppressed consequences, counterfactual pairs, and onset timing \[8\]. High average structural scores hide failures to meet constraints jointly. On ProxyGenBench (312 cases across 60 scenes, scored on 32 checklist criteria), adding a proxy raises action-transition accuracy from 0.894 to 1.000 and cross-shot spatial consistency from 0.833 to 0.952, yet leading models Seedance 2.5 and Kling 4.0 (Strict scores 0.450 and 0.425 without independent audio) pass all 12 critical Preserve checks together in only 14.0% and 15.0% of cases (7.2–17.4% across five generators), and action–object binding averages 0.636 against 0.897–0.909 for identity matching \[175\]. Within one proxy video, adherence can split across factors and backbones. When SimPWM freezes simulated objects and keeps recorded robot-arm motion on unseen DROID setups, rigid-object lift rate falls from 42% to 10% for fine-tuned MiniMax-H3 but only from 57% to 49% for LTX-2.3 trained on the same 3,000 episodes, so the latter largely inferred grasps from arm motion, not the simulated object state \[223\].

Because a renderer is valuable for completing rough proxies (Sec- **Sensitivity to proxy precision.** tion 1.4), adherence should be reported across proxy precision. WorldDraft drafts each of 48 executable 4D world families at three granularities, from primitives to previsualization, and pairs each draft with neutral, aligned, or conflicting source appearance, giving 432 paired cases for 12 models \[16\]. ProxyGenBench steps proxy detail from a coarse block-out (Pr0) to detailed geometry (Pr2) on five commercial and open multi-reference generators \[175\]. Both measure the precision–completion trade-off of Section 2.5. In WorldDraft, conflicting source colors persist in up to 64% of source-color probes (Wan2.1-VACE) and still in 27.4% and 28.6% for Wan3.0 and MiniMax-H3. What a proxy encodes matters as much as its detail. Swapping PROWBench’s three proxies barely changes box IoU (0.503–0.514 on ten pairs), yet a box does not bind an appearance to a person, and MiniMax-H3 \[57\] swaps two people’s appearances in 12 of 62 multi-person scenes. Background objects matter too: adding half of them to a boxes-only proxy cuts LynnReal-Omni’s camera rotation error from 6.89◦to 3.31◦\[260\].

A memory probe asks whether content persists when the camera leaves and returns. **Memory probes.** If a camera pans away from five apples and back, a return view with four apples violates the specification, which fixes count and position at tier 3, whereas apples with a different color violate the visual memory that

the renderer owns (Section 2.6). Orbia separates these obligations for static scenes, scoring preservation of the input against registered RGB-D and persistence of newly generated regions against their first appearance \[300\]. Across 27 models, that persistence drops from 66.21 to 40.96 for world models on forward–backward paths extended to one minute, and among world models visual quality has a rank correlation of only 0.33 with the mean consistency score. In PROWBench’s 30-second recordings, box IoU falls to 0.175–0.280, and returning entities reach a reappearance IoU of only 0.053–0.131. Position and state of a returning entity need separate scores: Code World Model (CWM) has the lowest reappearance IoU (0.053) but a state persistence of 0.886 on only 17–21 judged events \[3\].

### 8.3 How current systems evaluate themselves

Most code world models and agentic systems evaluate themselves on their own data. The common protocol is VLM-judged pairwise preference summarized as Elo, as in SolarRenderer, Code World Model 2.0 (CWM 2.0), and EdenLive \[6, 14, 96\], while CWM and Wizard report qualitative results only \[3, 97\]. A shared benchmark can change these conclusions: on PROWBench, CWM has lower box IoU than its base MiniMax-H3 in 71% of the pairs with an unverified first frame, whereas Programmable World Model, trained only on gunfights, reaches an ISR of 0.850 against 0.600 for MiniMax-H3 on 20 gunfight scenes. Two limits remain. A single “overall” score mixes quality, adherence, and identity. Responsiveness is measured as event timing in offline clips \[8\], task completion in scripted streams \[18\], or command-switch response latency in WorldMark, but no surveyed paper reports how many frames a streaming renderer needs to reflect a sudden proxy change.

### 8.4 Reference fidelity and leakage across tiers

At tiers 1–2, holistic similarity rewards copying the reference. OpenS2V-Eval documents models that transfer the pose, lighting, and contours of the reference image \[127\], and in RefAlign’s ablation, removing the alignment loss lowers the total score from 55.73% to 49.93% while face similarity rises from 53.15% to 68.45% \[318\]. OmniVBench therefore checks with 12,172 case-specific items whether each intended factor is preserved, disentangled, and bound to its intended entity \[35\]. Copying is one form of leakage, which we define at every tier. Let g be a property of the condition outside D(C), such as the pose of a reference or the flat shading of a proxy, let C′differ from C only in g, and let Φg extract g from a video. The leakage rate

![Equation 39](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-39.png)

is 1/2 if the renderer ignores g and approaches 1 if it copies g. It quantifies the reference-replacement test of Huang et al. \[24\], and WorldDraft’s source leakage sets C′to the requested attribute.

### 8.5 Open protocol and diagnostic experiments

Table 15 labels each measurement \[reported\], \[adapted\], or \[proposed\]. Besides the leakage rate Lg, four measurements are still missing: (i) interface-specific adherence restricted to D(C); (ii) the transition lag ∆= min{t ≥t0 : df(Φf(Yt), Af(Pt)) ≤ϵf} −t0 of the output frames Yt after a valid proxy change to factor f at step t0, together with a false-transition rate; (iii) input-to-photon latency that states which terms of Equation (7) it includes; and (iv) generalization to an unseen engine or representation.

Four experiments would measure gaps (i) and (ii), source conflicts, and drift. **Diagnostic experiments.** **(A)** Train one renderer per interface exported from one engine state, under matched budgets, to find each factor’s sufficiency floor. **(B)** Inject valid proxy discontinuities and measure transition lag and false transitions against chunk size and memory design. **(C)** Set the proxy against text, history, and references to see which source wins (Section 4.5). **(D)** Track structural and appearance drift over multi-minute revisits. Parts already exist: WorldDraft has run zero-shot parts of A and C \[16\], ProxyGenBench probes the precision–completion trade-off across five generators \[175\], and SimPWM runs a fine-tuned counterfactual test of C by freezing simulated objects while keeping robot-arm motion \[223\].

☼**Running example: Evaluating adherence on the courtyard knockdown**

For the two fighters, coverage checks each fighter’s identity against the portrait and pose against the skeleton, and precision is the keypoint error against the projected skeletons for box, skeleton, and clay versions of the same fight. Authority asks whether the red fighter stays down after 0:04, as Programmable World Model’s state accuracy checks for deaths in gunfights \[4\]. A memory probe then checks that both fighters look the same when the circling camera returns.

## Takeaways

- Evaluate each stage against its own target, independent of the generated video.

- Plausibility can rank renderers against adherence, so score per factor, gated by placement.

- Report adherence across proxy precision, together with leakage.

- Memory probes separate fixed state from created appearance, and long horizons remain unsolved.

## 9 The Other Path: End-to-End Generalist Video Models

Chapter 1 framed our thesis as a prediction that can fail. Its primary alternative holds that end-to-end video foundation models will absorb geometry, physics, and world state inside their weights, making external specifications unnecessary. This chapter states that generalist position at its strongest, separates what scaling and training cannot supply, weighs the costs of the renderer route, and defines three measurable conditions under which the division would fold back toward end-to-end generation.

### 9.1 The generalist position

The counter-position holds that video models are becoming general visual foundation models that internalize world knowledge. Wiedemer et al. report that Veo 3 performs perception, editing, and visual reasoning tasks such as segmentation, edge detection, and maze solving zero-shot \[322\], although on VIPER, requiring the intermediate process to be correct as well as the final frame lowers the best model from 70% to 23.3% \[323\]. NVIDIA’s Cosmos 3 subsumes vision–language models, video generators, world simulators, and world action models in a single framework \[89\]. Interactive world models keep all state inside the network \[77, 85, 146\]: Genie 3 generates navigable worlds in real time at 24 FPS and 720p that DeepMind reports stay largely consistent for minutes \[83\], and Genie 4 adds native audio and dialogue \[109\].

The generalist position also has a convergent form, and current products follow it. Frontier generalists accept structure as one more optional reference: Seedance 2.5 and Kling 4.0 take untextured 3D renders and white-box videos as references (Section 3.1) \[1, 205\], and 14 of the 54 tier-3 renderers in Appendix B pass their structure through MiniMax-H3’s native reference sequence \[57\]. In this form the renderer is not a separate model but a mode of the generalist, switched on when a shot must follow a specification.

The opposite reading holds that planning lives solely in language and coding agents and that a video model contributes no intelligence however well it renders. The domains of Chapter 3 lean toward this split, and even Genie 4 keeps Gemini 3.8 Flash in the loop as a guiding agent that breaks goals into steps and reviews incoming frames to verify each step, and DeepMind names hybrid world models, which combine code and language reasoning with pixel-level simulation, as a promising path \[109\]. Some reasoning credited to video generators also originates upstream: Wan2.5 loses almost all of its text-reasoning ability on VideoThinkBench once its prompt rewriter is disabled \[324\]. Yet executing a specification still takes judgment: telling authoritative proxy structure from placeholders, binding each reference to its entity, and completing what is left open (Chapter 5). Our thesis sits between the two poles: planning moves to agents, and the video model’s intelligence shifts to rendering their specifications faithfully, whether as a dedicated renderer or as a generalist reading optional structure.

### 9.2 What a stronger video prior cannot internalize

Training and retrieval can move some external structure or physical knowledge into video generation \[325\]. VideoREPA distills spatiotemporal relations from a video understanding model into a generator \[326\], PhysOPSD uses executable simulation code purely as a training-time privilege \[248\], and DreamZero makes short-term planning implicit by denoising future video and executable actions together \[227\]. What

is absorbed this way does not yet obey explicit physical quantities stated by a user: on PhysResponse, prompted gravity and the gravity recovered from generated video correlate at −0.13 to +0.16 across ten models, against +0.77 for real video \[327\], and Cosmos 3-Super answers all 22 physics probes correctly in text yet lands within tolerance in only 1 of 24 video bounces \[328\].

Even a much stronger prior cannot supply three things raised by Chapter 3: unstated user intent, off-screen state under intervention, and physical execution verification. A model that knows how balls roll down ramps still cannot infer a director’s intended release height or collision timestamp from one sentence. Those initial conditions exist only with the user and have to reach the model through an interface. Interaction sharpens the gap: once a player removes the blue ball, the world must remember which collisions can still happen while the camera looks elsewhere. On FlipTest, where a millimeter-scale boundary shift flips the physical outcome, the strongest model, Gemini Omni Flash 1.1, averages 18.3% pair accuracy (below 25% random guessing) and Cosmos 3-Super reaches 13.7% \[152\]. DeepMind itself notes that object permanence in Genie 4 can still drift over long sessions, repeated edits, or extended navigation \[109\]. Even in static scenes, 14 of 15 open interactive world models deform geometry during camera motion, and the one that stays rigid, Lyra 2.0 with an explicit 3D cache, holds it at the wrong depth \[154\].

Physical tasks expose a third boundary: predicting an outcome is not evidence that an action succeeded, nor does predicting consequences choose an intervention. Told which outcome occurs, Gemini Omni Flash 1.1 rises on FlipTest from 18.3% to 73.7%, showing it can draw the future without inferring which future unfolds \[152\]. In a DreamZero oven task, the predicted video showed the robot taking bread before opening the oven door, and the arm followed suit and jammed \[227\]. Fast-WAM instead keeps video prediction as a training signal and generates no future at test time \[228\], and closed-loop robot agents check their attempts with hidden verifiers or fresh camera images, never with generated rollouts \[232, 329\]. Give the director two candidate ramp previews, one in which the ball clears the exit and one in which it stays blocked. Changing the brief leaves both previews untouched and changes only which one to pick. A system plans only if it chooses correctly both when the goal changes over fixed futures and when the winning action changes under a fixed goal.

Between pure end-to-end generation (no factors fixed **Partial externalization along the ladder.** outside) and full G-buffer rendering \[66\], systems allocate control factor by factor and region by region along the coverage dimension of the ladder (Section 2.3). Cosmos-Transfer1 weights its depth, edge, and segmentation branches across space and time \[68\], PSIVG and WonderPlay compute motion in a simulator \[30, 330\], and Coda-DaVinci adapts proxy granularity to each entity \[218\]. Programmable World Model keeps game factions in the engine while streaming identity, semantic, and motion-direction maps \[4\]. The boundary can also move within a session. AW-0 denoises a program jointly with future video and actions before executing it \[331\], WonderPlay feeds the synthesized video back to update its coarse simulation \[30\], and in Oneira an agent registers an object invented during exploration in the world-state table so that later actions can reach it \[332\]. Whether runtime video synthesis is needed at all at the fully explicit end is examined alongside code-native worlds in Section 10.1.

### 9.3 Costs of the renderer route

**Externalizing dynamics moves complexity to the external system**

Moving dynamics out of the video model simplifies the renderer’s job, but only by requiring the external system to produce reliable structure, as Wizard’s reconstruction, rigging, and motion retrieval pipeline and the exclusion of skeletal pose in Code World Model (CWM) both illustrate \[3, 97\]. The renderer then inherits the external system’s coverage: it can render only what the proxy represents, while secondary dynamics such as cloth, smoke, splashes, and hit reactions are completed by the prior without any guarantee of consistency with the external rules. This defines the renderer’s design problem: be robust to sparse, imperfect, agent-built proxies, and make the boundary between specified and invented content explicit.

Externalization has its own overhead: authoring references or proxies at inference time, coverage limited to what the external system models, condition-preparation latency (Section 7.4), proxy leakage (Section 2.5), and brittle hand-offs. Few works report full authoring cost. PhysLoop estimates $29.37 per video ($25.07 for the agent) and 7–12 minutes excluding scene construction \[333\]. VibePrevisBench tasks cost $0.73– $32.59 depending on the coding agent \[135\], against $3.20 for one 8-second Veo 3.1 clip \[334\]. Only World

Narrative Model compares end-to-end effort across routes in a user study \[26\].

Verification does not disappear either. PhysAgent checks scene reconstruction and event simulation separately \[335\], PhysLoop still verifies the final rendered video after simulation passes \[333\], and engineheld state requires checking whether a missing character was dropped by the engine, misprojected, or omitted by the renderer \[4, 211\]. Hand-offs can also contaminate automated judges. When a clip comes with a trace reporting a successful tool call, three open-weight Qwen-VL judges accept 78–90% of failed clips, against 7–19% without the trace, and a regeneration loop gated by such a judge reaches a judge pass rate of 1.00 while only 0.28 of its clips pass by human labels \[336\]. Frontier proprietary judges resist this trace. A judge should see only the evidence its criterion needs and report agreement with human labels.

### 9.4 When end-to-end generation is the better choice

End-to-end generation is preferable whenever nothing has to persist, be edited selectively, or be verified. Exploratory mood shots and early ideation prioritize plausible novelty over exact arrangement, so constructing a proxy costs more than sampling (Section 2.3). Open-ended exploration of unauthored worlds, the native regime of Genie-style models, likewise favors the end-to-end route, because no engine exists to hold state and content is meant to be invented.

The division would fold back toward end-to-end generation under three falsifiable conditions: (i) implicit models keep objects and causal physics consistent over long interactive rollouts without external state, or absorb executable proxies purely as a training-time privilege \[248\]; (ii) text and references alone reach the adherence a task requires; or (iii) building and updating proxies costs more than sampling a stronger generator. Each condition is measurable via counterfactual state-boundary probes \[152\], tier-3 adherence trackers run on text/reference control, and total authoring-cost studies. Current readings favor the renderer route on the first two: under interrupted observation, every model on StEvo-Bench evolves hidden state in fewer than 10% of tasks \[337\], and on WorldExam explicit 3D reprojection scores 97.33 on camera control against 63.29 for the best language-driven model, which leads instead on physical reactions \[338\]. The cost condition remains open, and recovering simulator parameters from video to build proxies cheaply is still hard \[339\]. For the convergent form of Section 9.1, the telling comparison holds the model fixed and varies only whether it receives the structure. ProxyGenBench runs it, and adding a proxy raises action-transition accuracy from 0.894 to 1.000 \[175\], while most other comparisons set structure-conditioned renderers against baselines that never see the state.

## 10 Open Problems and Future Directions

The preceding chapters trace how external specifications help current video models maintain layout, rules, and interactive state (Chapters 4–8) and contrast that division against implicit end-to-end video world models (Chapter 9). Looking forward, open questions arise at two levels: structural questions about how video models, code-driven graphics pipelines, and tool-use agents divide responsibilities (Section 10.1), and concrete technical directions within the rendering pipeline and its governance (Section 10.2). Figure 17 summarizes this three-way paradigm boundary and the six research directions.

### 10.1 Paradigm-level open questions

By late 2026, interactive world synthesis and visual simulation sit under a three-way tension. On the left, implicit generalist video world models such as Genie 4 and Cosmos 3 aim to internalize geometry, memory, and dynamics inside network weights (Chapter 9). In the middle, externally specified generative renderers keep state in a program, simulator, or engine and use a video model to synthesize pixels (Chapters 4–8). On the right, a growing code-native camp skips runtime video diffusion altogether and raises the reverse question: why use a video model once structure is already explicit?

Code-only generation already serves structured domains where executable programs or symbolic SVG code draw every frame directly, including motion graphics, educational explainers, and scientific presentations \[136–138\], with the strongest system on VibeVideoBench satisfying every core requirement in 76.3% of tasks \[140\].1Frontier multimodal coding agents such as Claude Fable 5.2 extend code-only rendering to real-time interactive 3D worlds, authoring single-file HTML/WebGL2/WebGPU environments whose

![Figure 17](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/figure-10.png)

***Figure 17. Open problems in generative rendering.** (a) Schematic courtyard vignettes illustrate how three paradigms represent state and synthesize pixels. The strip lists four possible roles for video models. (b) Six research directions cover rendering interfaces, system design, evaluation, and governance.*

geometry, shaders, and audio are synthesized procedurally at load time without external assets or video diffusion \[341, 342\]. Agent-native asset stacks lower explicit authoring costs further: MeshAxiom generates editable low-poly meshes at a requested face count that agents can assemble into animated scenes, either for direct rasterization or as coarse proxies for a generative renderer \[142\]. The same shift reaches robotics. After an independent evaluation found that GPT-6 Astra, used directly as the policy, tops the public RoboDojo board \[343\], tool-use agents that operate arms through code and camera images, with no video forecasting, multiplied \[231\]. In Anthropic’s internal runs Claude Fable 5.2 reaches 64.9% on the simulated benchmark \[341\], yet it completes only 24.4% of physical WetLabs attempts \[344\], so real physical contact remains open for pixel-predictive and tool-driven systems alike.

Neither extreme yet subsumes the other. Procedural code achieves deterministic state and high local frame rates, but faces authoring latency, token cost, and visual ceilings on photorealistic humans, natural clutter, and unrigged non-rigid surfaces. This three-way boundary raises two empirical questions that current benchmarks do not yet settle.

Current evidence shows that **Where does runtime neural video rendering remain necessary?** generative renderers earn their place on photoreal completion where finished 3D assets are unavailable or unamortized. On PhysLoop, refining simulator output with Seedance 2.5 raises both task success and realism, while unconditioned Seedance 2.5 looks more real still but succeeds in fewer tasks (73% against 85%) \[333\]. Economics also depends on asset reuse: commercial games amortize polished 3D environments across long play sessions and already rasterize them, so neural rendering enters as a shading and lighting layer over rasterized frames \[71, 119\], whereas generative completion pays off where authoring grows with content, as when GameWM turns one engine mechanic into many character-specific interactions \[9\], or for film and drama shots that are seen only once. Leaving room for completion, however, runs into the precision–completion trade-off of Section 2.5: denser controls lower output diversity and carry more of the draft’s appearance into the shot \[16, 68\]. As procedural shaders and agent-native 3D asset tools improve, where each camp wins on total authoring cost, visual fidelity, and interactive latency remains unmeasured on shared tasks that favor neither approach.

Current systems assign **What is the durable role of video models in world-building stacks?** video models at least four distinct roles (Figure 17a): (i) an always-on per-frame generative renderer (e.g., Matrix-Game 4.0 and Code World Model 2.0 \[6, 7\]), (ii) a lightweight neural shading and lighting

layer over rasterized game frames (e.g., DLSS 5 \[71, 119\]), (iii) an offline synthesizer of reusable visual assets or previsualizations amortized across sessions, and (iv) a training-time privileged prior or auxiliary objective that is dropped at inference (e.g., PhysOPSD and Fast-WAM \[228, 248\]). Whether frontier systems converge on one of these roles or specialize by domain and asset-reuse horizon remains open.

### 10.2 Future research directions

Within and across these paradigms, the gaps of Chapters 4–9 point to six research directions (Figure 17b).

Current **1.** **Unified, minimal sufficient interface contracts and multi-reference routing.** systems arbitrate among conflicting proxies, text, multiple subject references, and visual history mostly through implicit prompts or task-specific masks \[7, 14, 68, 97\]. Under the precision–completion tradeoff of Section 2.5, denser proxies weaken text-driven appearance binding while conflicting draft colors still leak into outputs \[16\]. Denser proxies also complicate agent authoring \[135\]. Promising directions include formal interface contracts that specify frame rate, coordinate conventions, identity encoding, and precedence rules across multiple references and structural streams. Two further directions are dynamic mid-stream switching between coarse and fine proxy granularities \[6\] and systematic maps from task fidelity requirements to minimal sufficient representations (Experiment A in Section 8.5).

Sliding KV windows eventually evict off- **2. Entity-indexed long-horizon appearance memory.** screen scene details \[6\], and short-window distilled rollouts accumulate appearance drift unless explicitly re-anchored \[268\]. Keying appearance memory by the external system’s persistent entity identities— combining slot-based identity tokens \[4, 97\] with geometry-aligned 3D retrieval \[7, 114\]—would restore a character’s appearance on re-entry and discard destroyed entities, so that stale pixels do not override state changes (Section 7.2). Mallea, MemoRenderer, and M2R already key appearance memory by entity or surface \[11, 12, 100\], but none yet discards the memory of destroyed entities.

Procedural WebGPU/rasterization **3. Hybrid procedural-code and lightweight neural rendering.** and neural video rendering need not exclude each other. Hybrid stacks can let coding agents author deterministic geometry, shaders, and reusable environments while invoking generative rendering selectively for photoreal lighting and materials, non-rigid character interactions \[9\], or regions where procedural shaders fall short. Investigating adaptive per-entity or per-region hand-offs between classical rasterization and neural completion \[218\] connects the graphics and video-model communities.

Tier 3b renderers built **4. Sub-chunk, VAE-free interactive serving on accessible hardware.** on 33B backbones still need multi-GPU nodes to run in real time, and chunk duration Tchunk plus 3D VAE decoding remain primary contributors to input-to-photon latency (Section 7.4). Emerging directions include compact 1–5B few-step backbones, decoder-free and direct pixel-space heads that eliminate multi-frame VAE blocking (Section 7.3), speculative execution of likely next chunks, and consumer-GPU serving stacks that report standardized input-to-photon latency alongside throughput.

Because **5. Online closed-loop verification and cross-paradigm ground-truth benchmarks.** external state is known, adherence monitors that extract Φf(Y(k)) online for each specified factor f and trigger re-generation, stronger guidance, or a fallback render pass could close the loop at runtime \[23\]. Fitting pixel-level verification within interactive latency budgets remains unsolved, and execution logs shown to a judge can contaminate its verdicts \[336\]. On evaluation, the field lacks licensed, cross-engine benchmarks that pair multiple exported proxy interfaces with photoreal ground truth for transfer to unseen engines and representations (Section 8.5), as well as unified protocols that compare end-to-end video models, generative renderers, and procedural code on identical tasks and end-to-end authoring cost.

Extending **6.** **Multimodal, multi-viewer consistency and rights-aware data governance.** external control beyond single-view RGB requires audio synchronized with external events \[36, 57\], exact programmatic text and HUD overlays \[96\], and real-time multi-view consistency for shared multi-player states \[7, 13\]. Because tiers 1–3 rely on human likeness references and recorded commercial game footage, open governance questions concern subject consent for identity references, watermarking and provenance of rendered outputs, and transparent licensing of game-recorded and multi-source training corpora.

## 11 Conclusion

Across modern video generation, decisions about what a scene contains and how it unfolds are steadily moving upstream of the video model, which increasingly acts as a *generative renderer*. Along the *specification ladder*, prompts and rewritten captions describe scenes in words at tier 0, reference portraits lock in who appears at tier 1, and multimodal inputs combine portraits, reference clips, audio, and timed text at tier 2. At tier 3, artists, coding agents, game engines, and simulators build frame-aligned spatial proxies from an explicit scene state. These tiers classify specifications, not historical stages, since tier 3 grew out of computer graphics and video translation and not out of subject customization. Even so, the geometry and appearance threads now meet in unified interfaces, where spatial proxies settle layout and motion while visual references supply character identity and look.

At tier 3, this division of labor works because each side compensates for the other’s weaknesses. An external program, engine, or simulator keeps scene state inspectable, editable, replayable, and checkable, while a pretrained video prior fills in realistic surfaces, lighting, cloth, and hair from rough proxies, so no finished 3D assets are needed. Several practical lessons run through Chapters 4–8. Interface design trades ease of building proxies against geometric precision, and renderers must follow a rough block-out’s trajectories but not copy its stiff placeholder motion or color. Training data quality depends on frame-level alignment, anti-leakage proxy construction, and visibility-matched annotations. Few-step distillation must preserve structural adherence explicitly, not just visual quality. In streaming tier 3b systems, rolling caches must subordinate visual memory to updated state, and evaluation must report input-to-photon latency, which chunk duration and codec delay bound from below, separately from frame rate.

Whether this division lasts is an empirical question. The division would fold back toward end-to-end generation under the three conditions of Section 9.4, and code-native graphics could take over tasks that need no neural synthesis at runtime. Counterfactual state-boundary probes \[152\], factor-level adherence suites, and comparisons of total authoring cost can test whether these conditions hold, and with them which role video models end up playing, from always-on renderer to neural shading layer, offline asset synthesizer, or training-time scaffold. Where the division holds, the most consequential work lies at the hand-offs collected in Chapter 10, from interface contracts and entity-indexed memory to verification benchmarks and data governance. Making video models dependable rendering infrastructure will depend on that work as much as on scaling the generators.

## References

\[1\] ByteDance Seed. One-take creation, flexible referencing: Introducing Seedance 2.5. ByteDance Seed blog, 2026. URL https://seed.bytedance.com/en/blog/ one-take-creation-flexible-referencing-introducing-seedance-2-5. July 31, 2026; accessed November 6, 2026. \[2\] Junhao Chen, Mingjin Chen, Henghaofan Zhang, Minglin Chen, Liaoyuan Fan, Boran Zhang, Saining Zhang, Mingze Sun, Hao Zhao, Ruqi Huang, Zhihao Li, and Yufei Wang. Video Models as Native 4D Renderers: World-Grounded Conditioning from Animated Mesh. arXiv preprint arXiv:2608.00094, 2026. URL https://arxiv.org/abs/2608.00094. \[3\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code World Model: Coding Agent as World Brain. arXiv preprint arXiv:2608.25927, 2026. URL https://arxiv.org/abs/2608.25927. \[4\] Zheng-Hui Huang, Guixu Lin, Jiacheng Lin, Yi-Chuan Huang, Ruihan Yu, Muyao Niu, Siqi Yang, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, and Zhixiang Wang. Programmable World Model. arXiv preprint arXiv:2609.10540, 2026. URL https://arxiv.org/abs/2609.10540. \[5\] Zixun Fang, Yawen Shao, Kai Zhu, Jie Xiao, Shihan Chen, Yu Liu, Xueyang Fu, Yang Cao, Wei Zhai, and Zheng-Jun Zha. Code Plans, Diffusion Renders: Open-Ended Generative World Modeling. arXiv preprint arXiv:2609.26458, 2026. URL https://arxiv.org/abs/2609.26458. \[6\] Ruoyu Wang, Hao Zhong, Yanming Yang, Jiahao Tian, Lin Liu, Biao Gong, Guoshan Lu, Yiding Tian, Chunhua Shen, Zhenzhong Lan, and Chi Zhang. Code World Model 2.0: Towards Infinite Controllable Video Generation. arXiv preprint arXiv:2611.22925, 2026. URL https://arxiv.org/abs/2611.22925. \[7\] Jihai Zhang, Runjia Qian, Kaiqin Kong, Biao Jiang, Puyi Wang, Siru Chen, Tianle Li, Guanjie Chen, Junyi Wu, Chubin Chen, Yuanhang Li, Kaichen Huang, Haobo Zhang, Yangguang Li, Wei Yu, Guibin Chen, Yu Cheng, and Yahui Zhou. Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds. arXiv preprint arXiv:2610.27999, 2026. URL https://arxiv.org/abs/2610.27999. \[8\] Zike Wu, Ahmed Hatem, Chintan Trivedi, Wallace Michel Pinto Lira, Xuebin Qin, Lele Wang, and Renjie Liao. BoxWorld: Let World Engines Control and Video Generators Render. arXiv preprint arXiv:2610.36371, 2026. URL https://arxiv.org/abs/2610.36371. \[9\] Bing He, Runze Wang, Fei Zha, Zhongyuan Wu, Ke Xu, Tao Zhuang, Yuxuan Xie, and Zhongyuan Liu. GameWM: Toward Next-Generation Video Games with Interaction-Centric World Models. arXiv preprint arXiv:2611.19247, 2026. URL https://arxiv.org/abs/2611.19247.

\[10\] Runze Wang, Fei Zha, Bing He, Ke Xu, Zhongyuan Wu, Yuxuan Xie, Wenzheng Wu, Zhongyuan Liu, Youcheng Cai, and Ligang Liu. ContextRenderer: Dynamic-Context Video Generation for Interactive Game Worlds. arXiv preprint arXiv:2611.25838, 2026. URL https://arxiv.org/abs/2611.25838.

\[11\] Ming Lin, Li Yin, Zehuan Huang, Yuzhen Wang, Yang-Tian Sun, Haoran Feng, Jianyi Zhang, Zhenghao Song, Hongxing Fan, Yan-Pei Cao, and Lu Sheng. MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory. arXiv preprint arXiv:2611.37359, 2026. URL https://arxiv.org/abs/2611.37359.

\[12\] Joonghyuk Shin, Alex Trevithick, Katarína Tóthová, Liyuan Zhu, Shengyu Huang, Jaesik Park, Shalini De Mello, Laura Leal-Taixé, Riccardo de Lutio, and Haithem Turki. A Mesh to Remember: Persistent Appearance for Interactive Video Worlds. arXiv preprint arXiv:2611.32445, 2026. URL https://arxiv.org/abs/2611.32445.

\[13\] Qirui Li, Xin Zhang, Yabo Chen, Jinkun Hao, Paul L Rosin, Yu-Kun Lai, Haibin Huang, Yin Chen, Ran Yi, and Chi Zhang. CoCode-World: Shared 3D Proxy Representation for Multi-Player World Models. arXiv preprint arXiv:2611.15602, 2026. URL https://arxiv.org/abs/2611.15602.

\[14\] Guian Fang, Shengju Qian, Dongyue Lu, Junchao Huang, Lutao Jiang, Xin Wang, Yiren Song, Li Jiang, and Mike Zheng Shou. SolarRenderer: Few-Step Generative Reference Rendering. arXiv preprint arXiv:2610.28630, 2026. URL https://arxiv.org/abs/2610.28630.

\[15\] Zheng-Hui Huang, Guixu Lin, Yu-Ju Tsai, Jian-Kai Zhu, Fengbo Lan, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, and Zhixiang Wang. PROWBench: Do Video Models Render What the Program Specifies? arXiv preprint arXiv:2610.02205, 2026. URL https://arxiv.org/abs/2610.02205.

\[16\] Zhiyu Hou, Wen-Jie Shu, Harold Haodong Chen, Weilin Ruan, Chenfei Liao, Liuzhou Zhang, Disen Lan, Xiaogang Xu, Qi Chen, and Ser-Nam Lim. WorldDraft: If Code Builds the World, Can Video Models Just Render It? arXiv preprint arXiv:2611.16217, 2026. URL https://arxiv.org/abs/2611.16217.

\[17\] Lanxiang Hu, Yixin Huang, Abhilash Shankarampeta, Zilin Dai, Yuyuan Wu, Kun Qian, Junze Liu, Arvind Srinivasan, Mingjia Huo, Will Lin, Kai Zhong, Weiqi Zhang, Tian Wang, Qingjun Cui, Tajana Rosing, and Hao Zhang. WMEval: Evaluating Interactive World Models Grounded on Physical Simulations. arXiv preprint arXiv:2610.33894, 2026. URL https://arxiv.org/abs/2610.33894.

\[18\] StreamEval Team. StreamEval: Evaluating Interactive Streaming Video Generation Models. arXiv preprint arXiv:2610.28402, 2026. URL https://arxiv.org/abs/2610.28402.

\[19\] James Betker, Gabriel Goh, Li Jing, Tim Brooks, Jianfeng Wang, Linjie Li, Long Ouyang, Juntang Zhuang, Joyce Lee, Yufei Guo, Wesam Manassra, Prafulla Dhariwal, Casey Chu, Yunxin Jiao, and Aditya Ramesh. Improving image generation with better captions. OpenAI technical report, 2023. URL https://cdn.openai.com/papers/dall-e-3.pdf. Accessed November 5, 2026.

\[20\] Jiale Cheng, Ruiliang Lyu, Xiaotao Gu, Xiao Liu, Jiazheng Xu, Yida Lu, Jiayan Teng, Zhuoyi Yang, Yuxiao Dong, Jie Tang, Hongning Wang, and Minlie Huang. VPO: Aligning Text-to-Video Generation Models with Prompt Optimization. In *IEEE/CVF International Conference on Computer Vision (ICCV)*, 2025. URL https://arxiv.org/abs/2503.20491.

\[21\] Yatai Ji, Jiacheng Zhang, Jie Wu, Shilong Zhang, Shoufa Chen, Chongjian GE, Peize Sun, Weifeng Chen, Wenqi Shao, Xuefeng Xiao, Weilin Huang, and Ping Luo. Prompt-A-Video: Prompt Your Video Diffusion Model via Preference-Aligned LLM. arXiv preprint arXiv:2412.15156, 2024. URL https://arxiv.org/abs/2412.15156.

\[22\] Yang Du, Zhuoran Lin, Kaiqiang Song, Biao Wang, Zhicheng Zheng, Tiezheng Ge, Bo Zheng, and Qin Jin. VC4VG: Optimizing Video Captions for Text-to-Video Generation. In *Conference on Empirical Methods in* *Natural Language Processing (EMNLP)*, 2025. URL https://arxiv.org/abs/2510.24134.

\[23\] Liaoyuan Fan, Yuhao Zheng, Dongxing Mao, Hangyu Ran, Siyuan Hu, Weijia Mao, Rui Zhao, Weijia Wu, Guian Fang, Yanzhe Chen, Zeyu Zhu, Yuxin Jiang, Yiren Song, Yuchao Gu, Junchao Yi, Qi Hu, Dan Kong, Alex Jinpeng Wang, Kevin Qinghong Lin, Mike Zheng Shou, and Wei Liu. Video Generation Meets Agent Harness: Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement. arXiv preprint arXiv:2610.40191, 2026. URL https://arxiv.org/abs/2610.40191.

\[24\] Yinming Huang, Shuyuan Tu, Xi Yan, Jiahao Zhan, Zihan Yang, Zhen Xing, Hui Zhang, Tiehua Zhang, Yu-Gang Jiang, and Zuxuan Wu. Agentic Visual Generation: From Generative Models to Agentic Control. arXiv preprint arXiv:2609.06758, 2026. URL https://arxiv.org/abs/2609.06758.

\[25\] Haoyuan Shi, Mingtao Chen, Shuo Jiang, Ziyan Chen, Xuyi Sheng, Yiming Liu, Ying Zhang, Miao Wang, Jianxiang Lu, Fanyang Lu, Songyuanyi Lu, Xiele Wu, Zhichao Hu, Yuhong Liu, and Richeng Xuan. DramaChain Bench: An End-to-End Benchmark for Short-Drama Generation. arXiv preprint arXiv:2609.00646, 2026. URL https://arxiv.org/abs/2609.00646v2.

\[26\] Ye Chen, Xuanhong Chen, Yupeng Zhu, Liming Tan, Zhewen Wan, Yuxuan Xiong, Tielong Wang, Jinfan Liu, Wuze Zhang, Xiongzhen Zhang, Feifei Li, Xianglin Luo, Zhehan Zhao, Zhifan Zhang, Laisheng Kou, Zhujin Liang, Yugang Chen, Muchun Chen, Xu Miao, Yijing Zhang, et al. World Narrative Model for Highly Controllable Video Generation: A Paradigm Shift from Pixel Sampling to Physical World Orchestration. arXiv preprint arXiv:2606.31946, 2026. URL https://arxiv.org/abs/2606.31946.

\[27\] Jianwen Jiang, Weihong Zeng, Zerong Zheng, Jiaqi Yang, Chao Liang, Wang Liao, Han Liang, Yuan Zhang, and Mingyuan Gao. OmniHuman-1.5: Instilling an Active Mind in Avatars via Cognitive Simulation. arXiv preprint arXiv:2508.19209, 2025. URL https://arxiv.org/abs/2508.19209.

\[28\] Yikang Ding, Jiwen Liu, Wenyuan Zhang, Zekun Wang, Wentao Hu, Liyuan Cui, Mingming Lao, Yingchao Shao, Hui Liu, Xiaohan Li, Ming Chen, Xiaoqiang Liu, Yu-Shen Liu, and Pengfei Wan. Kling-Avatar: Grounding Multimodal Instructions for Cascaded Long-Duration Avatar Animation Synthesis. arXiv preprint arXiv:2509.09595, 2025. URL https://arxiv.org/abs/2509.09595.

\[29\] Shaowei Liu, Zhongzheng Ren, Saurabh Gupta, and Shenlong Wang. PhysGen: Rigid-Body Physics-Grounded Image-to-Video Generation. In *European Conference on Computer Vision (ECCV)*, 2024. URL https://arxiv.org/abs/2409.18964.

\[30\] Zizhang Li, Hong-Xing Yu, Wei Liu, Yin Yang, Charles Herrmann, Gordon Wetzstein, and Jiajun Wu. WonderPlay: Dynamic 3D Scene Generation from a Single Image and Actions. In *IEEE/CVF International* *Conference on Computer Vision (ICCV)*, 2025. URL https://arxiv.org/abs/2505.18151.

\[31\] Yipeng Lu, Youqi Liao, Zhenyu Wang, Yuning Peng, and Zhen Dong. NeuralSRender: G-Buffer Guided Video Diffusion for Sim-to-Real Rendering. arXiv preprint arXiv:2610.29200, 2026. URL https://arxiv.org/abs/2610.29200.

\[32\] Xuanchi Ren, Yifan Lu, Tianshi Cao, Ruiyuan Gao, Shengyu Huang, Amirmojtaba Sabour, Tianchang Shen, Tobias Pfaff, Jay Zhangjie Wu, Runjian Chen, Seung Wook Kim, Jun Gao, Laura Leal-Taixe, Mike Chen, Sanja Fidler, and Huan Ling. Cosmos-Drive-Dreams: Scalable Synthetic Driving Data Generation with World Foundation Models. arXiv preprint arXiv:2506.09042, 2025. URL https://arxiv.org/abs/2506.09042.

\[33\] Liu Liu, Xiaofeng Wang, Guosheng Zhao, Keyu Li, Wenkang Qin, Jiagang Zhu, Jiaxiong Qiu, Zheng Zhu, Guan Huang, and Zhizhong Su. RoboTransfer: Controllable Geometry-Consistent Video Diffusion for Manipulation Policy Transfer. arXiv preprint arXiv:2505.23171, 2025. URL https://arxiv.org/abs/2505.23171.

\[34\] Jiahua Li, Zixu John, Tom Zhong, Fuping Wu, Tianhao Xu, Ruicheng Zhang, Jun Zhou, and Zunnan Xu. Fight World Model: Customizable Combat through Visual Interaction Proxies. arXiv preprint arXiv:2610.40607, 2026. URL https://arxiv.org/abs/2610.40607.

\[35\] Wenxue Li, Peiyan Guan, Haoyang Jiang, Junxian Cai, Hualuo Liu, Chunjie Zhang, Chong Guan, Kai Huang, Songlian Li, Taiyi Wu, Yongjian Yu, Xiaotong Zhao, Alan Zhao, Quande Liu, Xi Chen, Yu Liu, and Lei Zhu. OmniVBench: A Benchmark and Large-Scale Dataset for Omni Reference-to-Video Generation. arXiv preprint arXiv:2609.22069, 2026. URL https://arxiv.org/abs/2609.22069.

\[36\] Yanzuo Lu, Tian Ye, Yitong Li, Shuchen Xue, Haozhe Liu, Song Han, and Enze Xie. StreamRender-H3: Interactive coding worlds with real-time streaming diffusion render. NVIDIA Research project page and technical blog, 2026. URL https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/. Weights released on Hugging Face October 11, 2026; accessed November 2, 2026.

\[37\] Ruicong Liu, Liangyang Ouyang, Fengbo Lan, Zhixiang Wang, and Kaipeng Zhang. AnyGameRenderer: Entity-Consistent Generative Rendering Across Games and an Entity-Level Benchmark. arXiv preprint arXiv:2610.31466, 2026. URL https://arxiv.org/abs/2610.31466.

\[38\] Code Video Model Team. Code Video Model: Conditioning video generation on code. Microsoft Research technical report, 2026. URL https://code-video-model.github.io/tech\_report.pdf. Project page: https://code-video-model.github.io/.

\[39\] Han Lin, Abhay Zala, Jaemin Cho, and Mohit Bansal. VideoDirectorGPT: Consistent Multi-scene Video Generation via LLM-Guided Planning. arXiv preprint arXiv:2309.15091, 2023. URL https://arxiv.org/abs/2309.15091.

\[40\] Jiaxi Lv, Yi Huang, Mingfu Yan, Jiancheng Huang, Jianzhuang Liu, Yifan Liu, Yafei Wen, Xiaoxin Chen, and Shifeng Chen. GPT4Motion: Scripting Physical Motions in Text-to-Video Generation via Blender-Oriented GPT Planning. arXiv preprint arXiv:2311.12631, 2023. URL https://arxiv.org/abs/2311.12631.

\[41\] Liu He, Yizhi Song, Hejun Huang, Pinxin Liu, Yunlong Tang, Daniel Aliaga, and Xin Zhou. Kubrick: Multimodal Agent Collaborations for Synthetic Video Generation. arXiv preprint arXiv:2408.10453, 2024. URL https://arxiv.org/abs/2408.10453.

\[42\] Zhaofang Qian, Abolfazl Sharifi, Tucker Carroll, and Ser-Nam Lim. Scene Co-pilot: Procedural Text to Video Generation with Human in the Loop. arXiv preprint arXiv:2411.18644, 2024. URL https://arxiv.org/abs/2411.18644.

\[43\] Xiangyu Bai, He Liang, Bishoy Galoaa, Utsav Nandi, Shayda Moezzi, Yuhang He, and Sarah Ostadabbas. MoReGen: Multi-Agent Motion-Reasoning Engine for Code-based Text-to-Video Synthesis. arXiv preprint arXiv:2512.04221, 2025. URL https://arxiv.org/abs/2512.04221.

\[44\] Hongyu Wang, Jingquan Wang, Ashvin Anilkumar, Bocheng Zou, Radu Serban, and Dan Negrut. ChronoAgentic: A Code-based Multi-Agent World Simulator for Physically Grounded Simulation Construction. arXiv preprint arXiv:2605.14398, 2026. URL https://arxiv.org/abs/2605.14398.

\[45\] Haodong Li, Tianfei Ren, Xiaoxiao Ma, Chunmei Qing, Zhen Fang, Sipeng He, Ziyu Guo, Haoyu Wu, Juanxi Tian, Yihang Zou, Ruichuan An, Dongzhi Jiang, Boxue Yang, Ji Xie, Xu Huang, Wenhao Yan, Jialv Zou, Zhengrong Yue, Yaxin Luo, Xiaotong Li, et al. VideoCoCo: Code-as-CoT for Physically-Consistent Video Generation via an Agentic Dual-Engine System. arXiv preprint arXiv:2607.27380, 2026. URL https://arxiv.org/abs/2607.27380.

\[46\] South China Morning Post. Sora finds a new rival in China as start-up Shengshu AI rolls out text-to-video tool. South China Morning Post, syndicated by Yahoo Finance, 2024. URL https://finance.yahoo.com/news/sora-finds-rival-china-start-093000105.html. July 30, 2024; accessed November 10, 2026.

\[47\] Tao Wu, Yong Zhang, Xintao Wang, Xianpan Zhou, Guangcong Zheng, Zhongang Qi, Ying Shan, and Xi Li. CustomCrafter: Customized Video Generation with Preserving Motion and Concept Composition Abilities. In *AAAI Conference on Artificial Intelligence*, 2025. URL https://arxiv.org/abs/2408.13239.

\[48\] Shenghai Yuan, Jinfa Huang, Xianyi He, Yunyuan Ge, Yujun Shi, Liuhan Chen, Jiebo Luo, and Li Yuan. Identity-Preserving Text-to-Video Generation by Frequency Decomposition. arXiv preprint arXiv:2411.17440, 2024. URL https://arxiv.org/abs/2411.17440.

\[49\] Lijie Liu, Tianxiang Ma, Bingchuan Li, Zhuowei Chen, Jiawei Liu, Gen Li, Siyu Zhou, Qian He, and Xinglong Wu. Phantom: Subject-consistent video generation via cross-modal alignment. arXiv preprint arXiv:2502.11079, 2025. URL https://arxiv.org/abs/2502.11079.

\[50\] Zhengcong Fei, Debang Li, Di Qiu, Jiahua Wang, Yikun Dou, Rui Wang, Jingtao Xu, Mingyuan Fan, Guibin Chen, Yang Li, and Yahui Zhou. SkyReels-A2: Compose Anything in Video Diffusion Transformers. arXiv preprint arXiv:2504.02436, 2025. URL https://arxiv.org/abs/2504.02436.

\[51\] Teng Hu, Zhentao Yu, Zhengguang Zhou, Sen Liang, Yuan Zhou, Qin Lin, and Qinglin Lu. HunyuanCustom: A Multimodal-Driven Architecture for Customized Video Generation. arXiv preprint arXiv:2505.04512, 2025. URL https://arxiv.org/abs/2505.04512.

\[52\] Xin Gao, Li Hu, Siqi Hu, Mingyang Huang, Chaonan Ji, Dechao Meng, Jinwei Qi, Penchong Qiao, Zhen Shen, Yafei Song, Ke Sun, Linrui Tian, Guangyuan Wang, Qi Wang, Zhongjian Wang, Jiayu Xiao, Sheng Xu, Bang Zhang, Peng Zhang, Xindi Zhang, Zhe Zhang, Jingren Zhou, and Lian Zhuo. Wan-S2V:

Audio-Driven Cinematic Video Generation. arXiv preprint arXiv:2508.18621, 2025. URL https://arxiv.org/abs/2508.18621.

\[53\] Google Cloud. Use reference images to guide video generation (Veo). Google Cloud documentation, 2026. URL https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/ use-reference-images-to-guide-video-generation. Accessed November 5, 2026.

\[54\] Kling Team, Jialu Chen, Yuanzheng Ci, Xiangyu Du, Zipeng Feng, Kun Gai, Sainan Guo, Feng Han, Jingbin He, Kang He, Xiao Hu, Xiaohua Hu, Boyuan Jiang, Fangyuan Kong, Hang Li, Jie Li, Qingyu Li, Shen Li, Xiaohan Li, Yan Li, et al. Kling-Omni Technical Report. arXiv preprint arXiv:2512.16776, 2025. URL https://arxiv.org/abs/2512.16776.

\[55\] Kling AI. Kling VIDEO 3.0 omni model user guide. Kling AI documentation, 2026. URL

https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide. Accessed November 5, 2026.

\[56\] BytePlus. Seedance 2.0. BytePlus ModelArk documentation, 2026. URL

https://docs.byteplus.com/en/docs/modelark/seedance-2-0. Accessed November 5, 2026.

\[57\] MiniMax. MiniMax H3: Model card. Hugging Face model card, 2026. URL

https://huggingface.co/MiniMaxAI/MiniMax-H3.

\[58\] Phillip Isola, Jun-Yan Zhu, Tinghui Zhou, and Alexei A. Efros. Image-to-Image Translation with Conditional Adversarial Networks. In *IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, 2017. URL https://arxiv.org/abs/1611.07004.

\[59\] Ting-Chun Wang, Ming-Yu Liu, Jun-Yan Zhu, Guilin Liu, Andrew Tao, Jan Kautz, and Bryan Catanzaro. Video-to-Video Synthesis. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2018. URL https://arxiv.org/abs/1808.06601.

\[60\] Justus Thies, Michael Zollhöfer, and Matthias Nießner. Deferred Neural Rendering: Image Synthesis using Neural Textures. *ACM Transactions on Graphics (Proc. SIGGRAPH)*, 2019. URL https://arxiv.org/abs/1904.12356.

\[61\] Stephan R. Richter, Hassan Abu AlHaija, and Vladlen Koltun. Enhancing Photorealism Enhancement. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 2023. URL https://arxiv.org/abs/2105.04619.

\[62\] Lvmin Zhang, Anyi Rao, and Maneesh Agrawala. Adding Conditional Control to Text-to-Image Diffusion Models. In *IEEE/CVF International Conference on Computer Vision (ICCV)*, 2023. URL https://arxiv.org/abs/2302.05543.

\[63\] Yuwei Guo, Ceyuan Yang, Anyi Rao, Zhengyang Liang, Yaohui Wang, Yu Qiao, Maneesh Agrawala, Dahua Lin, and Bo Dai. AnimateDiff: Animate Your Personalized Text-to-Image Diffusion Models without Specific Tuning. arXiv preprint arXiv:2307.04725, 2023. URL https://arxiv.org/abs/2307.04725.

\[64\] Shengqu Cai, Duygu Ceylan, Matheus Gadelha, Chun-Hao Paul Huang, Tuanfeng Yang Wang, and Gordon Wetzstein. Generative Rendering: Controllable 4D-Guided Video Generation with 2D Diffusion Models. In *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024. URL https://arxiv.org/abs/2312.01409.

\[65\] Zekai Gu, Rui Yan, Jiahao Lu, Peng Li, Zhiyang Dou, Chenyang Si, Zhen Dong, Qifeng Liu, Cheng Lin, Ziwei Liu, Wenping Wang, and Yuan Liu. Diffusion as Shader: 3D-aware Video Diffusion for Versatile Video Generation Control. In *ACM SIGGRAPH Conference Papers*, 2025. URL https://arxiv.org/abs/2501.03847.

\[66\] Ruofan Liang, Zan Gojcic, Huan Ling, Jacob Munkberg, Jon Hasselgren, Zhi-Hao Lin, Jun Gao, Alexander Keller, Nandita Vijaykumar, Sanja Fidler, and Zian Wang. DiffusionRenderer: Neural Inverse and Forward Rendering with Video Diffusion Models. In *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2025. URL https://arxiv.org/abs/2501.18590.

\[67\] Zeyinzi Jiang, Zhen Han, Chaojie Mao, Jingfeng Zhang, Yulin Pan, and Yu Liu. VACE: All-in-One Video Creation and Editing. In *IEEE/CVF International Conference on Computer Vision (ICCV)*, 2025. URL https://arxiv.org/abs/2503.07598.

\[68\] NVIDIA, Hassan Abu Alhaija, Jose Alvarez, Maciej Bala, Tiffany Cai, Tianshi Cao, Liz Cha, Joshua Chen, Mike Chen, Francesco Ferroni, Sanja Fidler, Dieter Fox, Yunhao Ge, Jinwei Gu, Ali Hassani, Michael Isaev, Pooya Jannaty, Shiyi Lan, Tobias Lasser, Huan Ling, et al. Cosmos-Transfer1: Conditional World Generation with Adaptive Multimodal Control. arXiv preprint arXiv:2503.14492, 2025. URL https://arxiv.org/abs/2503.14492.

\[69\] Weikai Lin, Haoxiang Li, and Yuhao Zhu. ControlHair: Synergizing Physics Simulator and Video Diffusion for Controllable Dynamic Hair Rendering. arXiv preprint arXiv:2509.21541, 2025. URL https://arxiv.org/abs/2509.21541.

\[70\] Sixiao Zheng, Minghao Yin, Wenbo Hu, Xiaoyu Li, Ying Shan, and Yanwei Fu. VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control. arXiv preprint arXiv:2601.05138, 2026. URL https://arxiv.org/abs/2601.05138.

\[71\] NVIDIA. NVIDIA DLSS 5 delivers AI-powered breakthrough in visual fidelity for games. NVIDIA

Newsroom, 2026. URL https://nvidianews.nvidia.com/news/ nvidia-dlss-5-delivers-ai-powered-breakthrough-in-visual-fidelity-for-games. March 16, 2026; accessed November 5, 2026.

\[72\] Zheng-Hui Huang, Zhixiang Wang, Jiaming Tan, Ruihan Yu, Yidan Zhang, Bo Zheng, Yu-Lun Liu, Yung-Yu Chuang, and Kaipeng Zhang. Generative World Renderer. arXiv preprint arXiv:2604.02329, 2026. URL https://arxiv.org/abs/2604.02329.

\[73\] Ole Beisswenger, Jan-Niklas Dihlmann, and Hendrik P. A. Lensch. FrameDiffuser: G-Buffer-Conditioned Diffusion for Neural Forward Frame Rendering. arXiv preprint arXiv:2512.16670, 2025. URL https://arxiv.org/abs/2512.16670.

\[74\] Wei Liu, Ziyu Chen, Zizhang Li, Yue Wang, Hong-Xing Yu, and Jiajun Wu. RealWonder: Real-Time Physical Action-Conditioned Video Generation. arXiv preprint arXiv:2603.05449, 2026. URL https://arxiv.org/abs/2603.05449.

\[75\] Guixu Lin, Zheng-Hui Huang, Siqi Yang, Ming-Hsuan Yang, Kaipeng Zhang, and Zhixiang Wang. Generative World Renderer at the Speed of Play. arXiv preprint arXiv:2607.18703, 2026. URL https://arxiv.org/abs/2607.18703.

\[76\] Seung Wook Kim, Yuhao Zhou, Jonah Philion, Antonio Torralba, and Sanja Fidler. Learning to Simulate Dynamic Environments with GameGAN. In *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2020. URL https://arxiv.org/abs/2005.12126.

\[77\] Jake Bruce, Michael Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, Yusuf Aytar, Sarah Bechtle, Feryal Behbahani, Stephanie Chan, Nicolas Heess, Lucy Gonzalez, Simon Osindero, Sherjil Ozair, Scott Reed, Jingwei Zhang, Konrad Zolna, Jeff Clune, Nando de Freitas, Satinder Singh, and Tim Rocktäschel. Genie: Generative Interactive Environments. In *International Conference on Machine Learning (ICML)*, 2024. URL https://arxiv.org/abs/2402.15391.

\[78\] Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion Models Are Real-Time Game Engines. In *International Conference on Learning Representations (ICLR)*, 2025. URL https://arxiv.org/abs/2408.14837.

\[79\] J. Q. Decart, Q. McIntyre, S. Campbell, X. Chen, and R. Wachen. Oasis: A universe in a transformer. Decart and Etched technical blog, 2024. URL https://oasis-model.github.io/. October 31, 2024; accessed November 12, 2026.

\[80\] Tianwei Yin, Qiang Zhang, Richard Zhang, William T. Freeman, Fredo Durand, Eli Shechtman, and Xun Huang. From Slow Bidirectional to Fast Autoregressive Video Diffusion Models. In *IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, 2025. URL https://arxiv.org/abs/2412.07772.

\[81\] Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion. In *Advances in Neural Information Processing Systems* *(NeurIPS)*, 2025. URL https://arxiv.org/abs/2506.08009.

\[82\] Shanchuan Lin, Ceyuan Yang, Hao He, Jianwen Jiang, Yuxi Ren, Xin Xia, Yang Zhao, Xuefeng Xiao, and Lu Jiang. Autoregressive Adversarial Post-Training for Real-Time Interactive Video Generation. arXiv preprint arXiv:2506.09350, 2025. URL https://arxiv.org/abs/2506.09350.

\[83\] Google DeepMind. Genie 3: A new frontier for world models. Google DeepMind blog, 2025. URL

https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/. August 5, 2025; accessed November 12, 2026.

\[84\] Shuai Yang, Wei Huang, Ruihang Chu, Yicheng Xiao, Yuyang Zhao, Xianbang Wang, Muyang Li, Enze Xie, Yingcong Chen, Yao Lu, Song Han, and Yukang Chen. LongLive: Real-time Interactive Long Video Generation. arXiv preprint arXiv:2509.22622, 2025. URL https://arxiv.org/abs/2509.22622.

\[85\] Wenqiang Sun, Haiyu Zhang, Haoyuan Wang, Junta Wu, Zehan Wang, Zhenwei Wang, Yunhong Wang, Jun Zhang, Tengfei Wang, and Chunchao Guo. WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling. arXiv preprint arXiv:2512.14614, 2025. URL https://arxiv.org/abs/2512.14614.

\[86\] Robbyant Team, Zelin Gao, Qiuyu Wang, Yanhong Zeng, Jiapeng Zhu, Ka Leong Cheng, Yixuan Li, Hanlin Wang, Yinghao Xu, Shuailei Ma, Yihang Chen, Jie Liu, Yansong Cheng, Yao Yao, Jiayi Zhu, Yihao Meng, Kecheng Zheng, Qingyan Bai, Jingye Chen, Zehong Shen, Yue Yu, Xing Zhu, Yujun Shen, and Hao Ouyang. Advancing Open-source World Models. arXiv preprint arXiv:2601.20540, 2026. URL https://arxiv.org/abs/2601.20540.

\[87\] Zile Wang, Zexiang Liu, Jiaxing Li, Kaichen Huang, Baixin Xu, Fei Kang, Mengyin An, Peiyu Wang, Biao Jiang, Yichen Wei, Yidan Xietian, Jiangbo Pei, Liang Hu, Boyi Jiang, Hua Xue, Zidong Wang, Haofeng Sun, Wei Li, Wanli Ouyang, Xianglong He, Yang Liu, Yangguang Li, and Yahui Zhou. Matrix-Game 3.0: Real-Time and Streaming Interactive World Model with Long-Horizon Memory. arXiv preprint arXiv:2604.08995, 2026. URL https://arxiv.org/abs/2604.08995.

\[88\] Alibaba ATH. Alibaba launches HappyOyster, a world model product for real-time immersive creation and

interaction. Alibaba Cloud Community blog, 2026. URL https://www.alibabacloud.com/blog/603048. Unveiled April 16, 2026; HappyOyster 1.0 launched June 17, 2026; accessed November 12, 2026. \[89\] NVIDIA, Aditi, Niket Agarwal, Arslan Ali, Jon Allen, Martin Antolini, Adeline Aubame, Alisson Azzolini, Junjie Bai, Maciej Bala, Yogesh Balaji, Josh Bapst, Aarti Basant, Mukesh Beladiya, Mohammad Qazim Bhat, Zaid Pervaiz Bhat, Dan Blick, Vanni Brighella, Han Cai, Tiffany Cai, et al. Cosmos 3: Omnimodal World Models for Physical AI. arXiv preprint arXiv:2606.02800, 2026. URL https://arxiv.org/abs/2606.02800. \[90\] Chaoyang Wang, Sicheng Gao, Junan Hu, Kunyang Li, Dongyang Chen, Yiyang Zhou, Huaxiu Yao, Yong Jae Lee, Radu Timofte, and Yuzhang Shang. Video-Coder: Reinforcing Agentic Coding for Video Generation. arXiv preprint arXiv:2611.09894, 2026. URL https://arxiv.org/abs/2611.09894. \[91\] Jiahan Zhang, Chaohao Yang, Namitha Guruprasad, Vivekjyoti Banerjee, Trong-Tung Nguyen, Alan Yuille, and Anand Bhattad. Generative Cinematographer: Composing Camera and Object Motion in 3D. arXiv preprint arXiv:2610.02180, 2026. URL https://arxiv.org/abs/2610.02180. \[92\] Mark Azer and Fabian B. Flohr. BodyBridge: Grounded Body Layers for Sim-to-Real Translation of Vulnerable Road Users. arXiv preprint arXiv:2610.24436, 2026. URL https://arxiv.org/abs/2610.24436. \[93\] Hongli Xu, Weilong Yan, Anbang Wang, Chunyu Zou, Siyu Hong, and Jingwei Huang. Proxy2World: Learning to Generate Worlds From Lightweight Proxies without Seeing Them. arXiv preprint arXiv:2609.35023, 2026. URL https://arxiv.org/abs/2609.35023. \[94\] Yifan Huang, Lifan Jiang, Qingyue Hao, Cheng Chen, Boxi Wu, Xiaoxue Ren, Xiaofei He, and Dehai Zhao. WorldWeave: Growing Persistent Geometric Worlds for Video Generation. arXiv preprint arXiv:2609.34221, 2026. URL https://arxiv.org/abs/2609.34221. \[95\] Zheng Zeng, Marco Salvi, Lifan Wu, Jan Novák, Daqi Lin, Saeed Hadadan, Yichen Sheng, Robert Pottorff, Shiqiu Liu, Ravi Ramamoorthi, Ling-Qi Yan, and Miloš Hašan. RGBX-Next: Towards Realistic Generative Rendering from G-Buffers. arXiv preprint arXiv:2608.13929, 2026. URL https://arxiv.org/abs/2608.13929. \[96\] Zehuan Huang, Tian-Xing Xu, Chunli Peng, Cheng Zhang, Zeyi Zheng, Yifei Song, Zekai Gu, Zhipeng Yu, Peng Wang, and Yan-Pei Cao. EdenLive: Real-time generative rendering from any visual reference. VAST technical report, 2026. URL https://assets.vast-eden.ai/assets/edenlive/EdenLive-tech-report.pdf. October 2026; code at https://github.com/VAST-AI-Research/EdenLive. \[97\] Yuzhe Wu, Zijun Lin, and Yeying Jin. Wizard: Manipulate Any World in Real Time via Agentic Control. arXiv preprint arXiv:2610.40339, 2026. URL https://arxiv.org/abs/2610.40339. \[98\] Yan Ki Chan, Yanran Zhang, Wenzhao Zheng, Xiaofeng Wang, Zheng Zhu, Lei Chen, Jie Zhou, and Jiwen Lu. State World Models: Execute the Rules, Generate the Pixels. arXiv preprint arXiv:2610.26811, 2026. URL https://arxiv.org/abs/2610.26811. \[99\] Jiawei Chi, Shangchen Miao, Zhiyuan Shi, Kailu Wu, Hanyang Wang, Weiliang Chen, Qiyu Dai, Chengyang Li, Jinshan Ren, Jun Gao, Mingsheng Long, Yueqi Duan, Jiangran Lyu, Jialong Wu, and Fangfu Liu. AgentGarten: Code Worlds for Evolving Agents. arXiv preprint arXiv:2610.12374, 2026. URL https://arxiv.org/abs/2610.12374.

\[100\] Xuanyi Liu, Ruiqi Li, and Siwei Ma. Mallea: Building, Steering, and Memorizing Worlds with Coding Agent. arXiv preprint arXiv:2610.21283, 2026. URL https://arxiv.org/abs/2610.21283.

\[101\] Tingting Liao and Guangyi Liu. Streaming code world model. GitHub repository, 2026. URL

https://github.com/TingtingLiao/streaming-code-world-model. Checkpoints released on Hugging Face in October 2026; accessed November 12, 2026.

\[102\] Sicheng Yu, Liu Liu, Xinjie Wang, Xinjiang Wang, Taojun Ding, Wenhao Hu, Beizhen Zhao, Puxin Yan, Zhizhong Su, and Hao Wang. GSExplorer: Interactive World Generation with a Persistent 3D Gaussian World State. arXiv preprint arXiv:2611.01543, 2026. URL https://arxiv.org/abs/2611.01543.

\[103\] Jihai Zhang, Yuhan Zhou, Junyou Li, Deheng Ye, Qi Dou, and Yu Cheng. PlayGen2: Learning Real-Time Playable Worlds with Explicit 3D State. arXiv preprint arXiv:2611.07867, 2026. URL https://arxiv.org/abs/2611.07867.

\[104\] Yuanyang Yin, Gongxuan Wang, Yifan Zhan, Chuanhao Li, Kaipeng Zhang, and Feng Zhao. Alaya-EVOKE: From Linear-Scaling Supervision to Endless World. arXiv preprint arXiv:2608.13546, 2026. URL https://arxiv.org/abs/2608.13546.

\[105\] Songchun Zhang, Yaowei Li, Junhao Zhuang, Weiyang Jin, Haoyu Wang, Xin Lu, Yilang Sun, Shiyi Zhang, Haoran Li, Xiaoxiao Ma, Yuming Li, Yijun Liu, Yaofeng Su, Yanwen Ma, Haoyu Wu, Zihan Su, Yue Ma, Lvmin Zhang, Haoyang Huang, Zeyue Xue, Anyi Rao, and Nan Duan. EchoWM: Open and Enterable Omnimodal World Models. arXiv preprint arXiv:2608.23189, 2026. URL https://arxiv.org/abs/2608.23189.

\[106\] Runjia Qian, Zile Wang, Jihai Zhang, Kai Zou, Wei Yu, Jiaxing Li, Zexiang Liu, Yaokun Li, Fei Kang, Kaichen Huang, Mengyin An, Haobo Zhang, Biao Jiang, Jiahua Wang, Haofeng Sun, Yang Liu, and

Yangguang Li. Matrix-Game 3.5: Enhancing Real-Time Streaming Interactive World Models with Patch Memory. arXiv preprint arXiv:2608.29910, 2026. URL https://arxiv.org/abs/2608.29910.

\[107\] Junchao Huang, Guian Fang, Shengju Qian, Xianghao Kong, Zhuoran Zhao, Wei Huang, Yihua Du, Zixin Zhang, Justin Cui, Yuchao Gu, Yukang Chen, Xinting Hu, Tianyu He, Shaoshuai Shi, Zhuotao Tian, Xin Wang, Mike Zheng Shou, and Li Jiang. SolarWM: Open Data and Scalable Training for Long-Horizon Video World Models. arXiv preprint arXiv:2609.02886, 2026. URL https://arxiv.org/abs/2609.02886.

\[108\] Qiaoling Chen, Jiaxiang Cheng, Xueqing Deng, Tiankai Hang, Ji Hou, Jiaqi Li, Yifan Liu, Tao Lu, Junshu Tang, Yu Tang, Yao Teng, Yu Tian, Heng Wang, Weizhi Wang, Xiyao Wang, Xilun Wu, Mingyu Yang, Yangbin Yu, Rui Zhao, Longjun Cao, et al. Hy-Nomas: Towards Free-form Interactive World Generation. arXiv preprint arXiv:2610.36729, 2026. URL https://arxiv.org/abs/2610.36729.

\[109\] Raia Hadsell, Diego Rivas, and Hang Qi. Genie 4: A new generation of world simulation. Google DeepMind blog, 2026. URL https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/. October 27, 2026; accessed November 12, 2026.

\[110\] Ting-Chun Wang, Ming-Yu Liu, Jun-Yan Zhu, Andrew Tao, Jan Kautz, and Bryan Catanzaro. High-Resolution Image Synthesis and Semantic Manipulation with Conditional GANs. In *IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, 2018. URL

https://arxiv.org/abs/1711.11585.

\[111\] Taesung Park, Ming-Yu Liu, Ting-Chun Wang, and Jun-Yan Zhu. Semantic Image Synthesis with Spatially-Adaptive Normalization. In *IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, 2019. URL https://arxiv.org/abs/1903.07291.

\[112\] Caroline Chan, Shiry Ginosar, Tinghui Zhou, and Alexei A. Efros. Everybody Dance Now. In *IEEE/CVF* *International Conference on Computer Vision (ICCV)*, 2019. URL https://arxiv.org/abs/1808.07371.

\[113\] Ting-Chun Wang, Ming-Yu Liu, Andrew Tao, Guilin Liu, Jan Kautz, and Bryan Catanzaro. Few-shot Video-to-Video Synthesis. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2019. URL https://arxiv.org/abs/1910.12713.

\[114\] Arun Mallya, Ting-Chun Wang, Karan Sapra, and Ming-Yu Liu. World-Consistent Video-to-Video Synthesis. In *European Conference on Computer Vision (ECCV)*, 2020. URL https://arxiv.org/abs/2007.08509.

\[115\] Oliver Nalbach, Elena Arabadzhiyska, Dushyant Mehta, Hans-Peter Seidel, and Tobias Ritschel. Deep Shading: Convolutional Neural Networks for Screen-Space Shading. *Computer Graphics Forum*, 2017. URL https://arxiv.org/abs/1603.06078.

\[116\] Patrick Esser, Johnathan Chiu, Parmida Atighehchian, Jonathan Granskog, and Anastasis Germanidis. Structure and Content-Guided Video Synthesis with Diffusion Models. arXiv preprint arXiv:2302.03011, 2023. URL https://arxiv.org/abs/2302.03011.

\[117\] Xiang Wang, Hangjie Yuan, Shiwei Zhang, Dayou Chen, Jiuniu Wang, Yingya Zhang, Yujun Shen, Deli Zhao, and Jingren Zhou. VideoComposer: Compositional Video Synthesis with Motion Controllability. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2023. URL

https://arxiv.org/abs/2306.02018.

\[118\] Zhitong Huang, Mohan Zhang, Renhan Wang, Rui Tang, Hao Zhu, and Jing Liao. X2Video: Adapting Diffusion Models for Multimodal Controllable Neural Video Rendering. arXiv preprint arXiv:2510.08530, 2025. URL https://arxiv.org/abs/2510.08530.

\[119\] Andrew Burnes. GeForce Game Ready Driver 616.64: DLSS 5 in NBA 2K27, Onimusha & Dawnwalker. NVIDIA GeForce News, 2026. URL https://www.nvidia.com/en-us/geforce/news/ nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/. September 3, 2026; accessed November 22, 2026.

\[120\] Nataniel Ruiz, Yuanzhen Li, Varun Jampani, Yael Pritch, Michael Rubinstein, and Kfir Aberman. DreamBooth: Fine Tuning Text-to-Image Diffusion Models for Subject-Driven Generation. In *IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, 2023. URL

https://arxiv.org/abs/2208.12242.

\[121\] Hu Ye, Jun Zhang, Sibo Liu, Xiao Han, and Wei Yang. IP-Adapter: Text Compatible Image Prompt Adapter for Text-to-Image Diffusion Models. arXiv preprint arXiv:2308.06721, 2023. URL https://arxiv.org/abs/2308.06721.

\[122\] Yuming Jiang, Tianxing Wu, Shuai Yang, Chenyang Si, Dahua Lin, Yu Qiao, Chen Change Loy, and Ziwei Liu. VideoBooth: Diffusion-based Video Generation with Image Prompts. arXiv preprint arXiv:2312.00777, 2023. URL https://arxiv.org/abs/2312.00777.

\[123\] Hengjia Li, Haonan Qiu, Shiwei Zhang, Xiang Wang, Yujie Wei, Zekun Li, Yingya Zhang, Boxi Wu, and Deng Cai. PersonalVideo: High ID-Fidelity Video Customization without Dynamic and Semantic Degradation. arXiv preprint arXiv:2411.17048, 2024. URL https://arxiv.org/abs/2411.17048.

\[124\] Yujie Wei, Shiwei Zhang, Hangjie Yuan, Xiang Wang, Haonan Qiu, Rui Zhao, Yutong Feng, Feng Liu, Zhizhong Huang, Jiaxin Ye, Yingya Zhang, and Hongming Shan. DreamVideo-2: Zero-Shot Subject-Driven Video Customization with Precise Motion Control. arXiv preprint arXiv:2410.13830, 2024. URL

https://arxiv.org/abs/2410.13830.

\[125\] Yunseung Ok, Hyunsoo Kim, Minseo Kim, and Suhyun Kim. Custom Forcing: Training-Free Subject Customization for Autoregressive Video Generation. arXiv preprint arXiv:2610.02914, 2026. URL https://arxiv.org/abs/2610.02914.

\[126\] Feng Liang, Haoyu Ma, Zecheng He, Tingbo Hou, Ji Hou, Kunpeng Li, Xiaoliang Dai, Felix Juefei-Xu, Samaneh Azadi, Animesh Sinha, Peizhao Zhang, Peter Vajda, and Diana Marculescu. Movie Weaver: Tuning-Free Multi-Concept Video Personalization with Anchored Prompts. arXiv preprint arXiv:2502.07802, 2025. URL https://arxiv.org/abs/2502.07802.

\[127\] Shenghai Yuan, Xianyi He, Yufan Deng, Yang Ye, Jinfa Huang, Bin Lin, Jiebo Luo, and Li Yuan. OpenS2V-Nexus: A Detailed Benchmark and Million-Scale Dataset for Subject-to-Video Generation. arXiv preprint arXiv:2505.20292, 2025. URL https://arxiv.org/abs/2505.20292.

\[128\] Zhuowei Chen, Bingchuan Li, Tianxiang Ma, Lijie Liu, Mingcong Liu, Yi Zhang, Gen Li, Xinghui Li, Siyu Zhou, Qian He, and Xinglong Wu. Phantom-Data : Towards a General Subject-Consistent Video Generation Dataset. arXiv preprint arXiv:2506.18851, 2025. URL https://arxiv.org/abs/2506.18851.

\[129\] Yufan Deng, Yuanyang Yin, Xun Guo, Yizhi Wang, Jacob Zhiyuan Fang, Shenghai Yuan, Yiding Yang, Angtian Wang, Bo Liu, Haibin Huang, and Chongyang Ma. MAGREF: Masked Guidance for Any-Reference Video Generation with Subject Disentanglement. arXiv preprint arXiv:2505.23742, 2025. URL https://arxiv.org/abs/2505.23742.

\[130\] Yufan Deng, Xun Guo, Yizhi Wang, Jacob Zhiyuan Fang, Angtian Wang, Shenghai Yuan, Yiding Yang, Bo Liu, Haibin Huang, and Chongyang Ma. CINEMA: Coherent Multi-Subject Video Generation via MLLM-Based Guidance. arXiv preprint arXiv:2503.10391, 2025. URL https://arxiv.org/abs/2503.10391.

\[131\] Zhaoyang Li, Dongjun Qian, Kai Su, Qishuai Diao, Xiangyang Xia, Chang Liu, Wenfei Yang, Tianzhu Zhang, and Zehuan Yuan. BindWeave: Subject-Consistent Video Generation via Cross-Modal Integration. In *International Conference on Learning Representations (ICLR)*, 2026. URL https://arxiv.org/abs/2510.00438.

\[132\] Zhenxing Zhang, Jiayan Teng, Zhuoyi Yang, Tiankun Cao, Cheng Wang, Xiaotao Gu, Jie Tang, Dan Guo, and Meng Wang. Kaleido: Open-Sourced Multi-Subject Reference Video Generation Model. arXiv preprint arXiv:2510.18573, 2025. URL https://arxiv.org/abs/2510.18573.

\[133\] Long Lian, Baifeng Shi, Adam Yala, Trevor Darrell, and Boyi Li. LLM-grounded Video Diffusion Models. arXiv preprint arXiv:2309.17444, 2023. URL https://arxiv.org/abs/2309.17444.

\[134\] Xiuyu Yang, Yunze Man, Jun-Kun Chen, and Yu-Xiong Wang. SceneCraft: Layout-Guided 3D Scene Generation. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2024. URL https://arxiv.org/abs/2410.09049.

\[135\] Yuzhe Chen, Muxi Diao, Lele Yang, Wenbin Xu, Xuyang Liu, Qile Su, Changyi Liu, Jiankang Chen, Kaiyu Jiang, Haoyu Zhang, Hongyi Fu, Jianxiong Wang, Tianke Zhang, Haonan Fan, Yingxin Li, Bingyi Li, Xu Wang, Xuanyu Zheng, Bin Wen, Tingting Gao, Wentao Zhang, and Jiale Cao. VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender. arXiv preprint arXiv:2611.15789, 2026. URL https://arxiv.org/abs/2611.15789.

\[136\] Yanzhe Chen, Kevin Qinghong Lin, and Mike Zheng Shou. Code2Video: A Code-centric Paradigm for Educational Video Generation. arXiv preprint arXiv:2510.01174, 2025. URL https://arxiv.org/abs/2510.01174.

\[137\] Zeyu Zhu, Kevin Qinghong Lin, and Mike Zheng Shou. Paper2Video: Automatic Video Generation from Scientific Papers. arXiv preprint arXiv:2510.05096, 2025. URL https://arxiv.org/abs/2510.05096.

\[138\] Kevin Qinghong Lin, Yuhao Zheng, Hangyu Ran, Dantong Zhu, Dongxing Mao, Linjie Li, Philip Torr, and Alex Jinpeng Wang. VCode: a Multimodal Coding Benchmark with SVG as Symbolic Visual Representation. arXiv preprint arXiv:2511.02778, 2025. URL https://arxiv.org/abs/2511.02778.

\[139\] Zhenghan Chen, Zekai Shao, Xin Lin, Leting Cheng, and Siming Chen. Code2Video-Compass: A Comprehensive Benchmark for General-Purpose Code-Based Video Generation across T2V, I2V, and V2V. arXiv preprint arXiv:2610.28416, 2026. URL https://arxiv.org/abs/2610.28416.

\[140\] Muxi Diao, Wenbin Xu, Lele Yang, Xuyang Ma, Yuzhe Chen, Jiankang Chen, Kaiyu Jiang, Changyi Liu, Haoyu Zhang, Hongyi Fu, Jianxiong Wang, Tianke Zhang, Haonan Fan, Yingxin Li, Bingyi Li, Xu Wang, Xuanyu Zheng, Bin Wen, Tingting Gao, Han Li, Wentao Zhang, Weiran Xu, Kongming Liang, and Zhanyu Ma. VibeVideoBench: Evaluating Multimodal Agents on Code-Driven Video Generation. arXiv preprint arXiv:2610.35864, 2026. URL https://arxiv.org/abs/2610.35864.

\[141\] Yingrui Wang, Zeqing Wang, and Yeying Jin. StoryEngine: A State-Grounded Agentic Framework for Video Storytelling. arXiv preprint arXiv:2609.33627, 2026. URL https://arxiv.org/abs/2609.33627.

\[142\] Yonghao Yu, Ruihan Yu, Sho Kuno, Muyao Niu, Yu-Ju Tsai, Zheng-Hui Huang, Fengbo Lan, Guixu Lin, Runyi Li, Chuanhao Li, Ming-Hsuan Yang, Kaipeng Zhang, and Zhixiang Wang. MeshAxiom: An Agent-Native 3D Foundation Stack for Programmable Worlds. arXiv preprint arXiv:2611.36484, 2026. URL

https://arxiv.org/abs/2611.36484.

\[143\] Jiaqi Li, Junshu Tang, Zhiyong Xu, Longhuang Wu, Yuan Zhou, Shuai Shao, Tianbao Yu, Zhiguo Cao, and Qinglin Lu. Hunyuan-GameCraft: High-dynamic Interactive Game Video Generation with Hybrid History Condition. arXiv preprint arXiv:2506.17201, 2025. URL https://arxiv.org/abs/2506.17201.

\[144\] Xianglong He, Chunli Peng, Zexiang Liu, Boyang Wang, Yifan Zhang, Qi Cui, Fei Kang, Biao Jiang, Mengyin An, Yangyang Ren, Baixin Xu, Hao-Xiang Guo, Kaixiong Gong, Size Wu, Wei Li, Xuchen Song, Yang Liu, Yangguang Li, and Yahui Zhou. Matrix-game 2.0: An open-source, real-time, and streaming interactive world model. arXiv preprint arXiv:2508.13009, 2025. URL https://arxiv.org/abs/2508.13009.

\[145\] Haoyi Zhu, Haozhe Liu, Yuyang Zhao, Tian Ye, Junsong Chen, Jincheng Yu, Tong He, Song Han, and Enze Xie. SANA-WM: Efficient Minute-Scale World Modeling with Hybrid Linear Diffusion Transformer. arXiv preprint arXiv:2605.15178, 2026. URL https://arxiv.org/abs/2605.15178.

\[146\] Zelin Gao, Qiuyu Wang, Jiapeng Zhu, Jingye Chen, Zichen Liu, Qingyan Bai, Jiahao Wang, Yufeng Yuan, Hanlin Wang, Yichong Lu, Ka Leong Cheng, Haojie Zhang, Jian Gao, Tianrui Feng, Yuzheng Liu, Yao Yao, Yinghao Xu, Xing Zhu, Yujun Shen, and Hao Ouyang. Infinite Worlds with Versatile Interactions. arXiv preprint arXiv:2607.07534, 2026. URL https://arxiv.org/abs/2607.07534.

\[147\] Hongzhou Zhu, Min Zhao, Guande He, Hang Su, Chongxuan Li, and Jun Zhu. Causal Forcing: Autoregressive Diffusion Distillation Done Right for High-Quality Real-Time Interactive Video Generation. In *International Conference on Machine Learning (ICML)*, 2026. URL https://arxiv.org/abs/2602.02214.

\[148\] Kaiwen Zheng, Guande He, Min Zhao, Jintao Zhang, Huayu Chen, Jianfei Chen, Chen-Hsuan Lin, Ming-Yu Liu, Jun Zhu, and Qianli Ma. Causal-rCM: A Unified Teacher-Forcing and Self-Forcing Open Recipe for Autoregressive Diffusion Distillation in Streaming Video Generation and Interactive World Models. arXiv preprint arXiv:2606.25473, 2026. URL https://arxiv.org/abs/2606.25473.

\[149\] Yuchao Gu, Guian Fang, Yuxin Jiang, Weijia Mao, Song Han, Han Cai, and Mike Zheng Shou. AnyFlow: Any-Step Video Diffusion Model with On-Policy Flow Map Distillation. In *European Conference on* *Computer Vision (ECCV)*, 2026. URL https://arxiv.org/abs/2605.13724.

\[150\] Xinye Li, Lingshuai Lin, Lei Wang, Liuzhou Zhang, Jialin Cui, Qingshan Li, Guanchu Wang, Qingbin Liu, Xi Chen, Jiang Bian, and Wai Lam. ForgeWM: Progressive Causal Training for Few-Step Action-Conditioned Video World Models. arXiv preprint arXiv:2608.14022, 2026. URL https://arxiv.org/abs/2608.14022.

\[151\] Zhuoran Zhao, Shengju Qian, Tongtong Liang, Xianghao Kong, Songchun Zhang, Junchao Huang, Guian Fang, Xin Wang, Pan Hui, and Anyi Rao. Mask Forcing: Improving Autoregressive Video Diffusion Distillation via Dual-Noise Masking Rollout. arXiv preprint arXiv:2609.09123, 2026. URL https://arxiv.org/abs/2609.09123.

\[152\] Mi Luo, Lijun Yu, Adams Wei Yu, Ang Cao, Baochen Sun, Ming-Hsuan Yang, Nan Hua, Yuan Hao, Alex Dimakis, Ya Xu, Ed H. Chi, Xuezhi Wang, and Yinxiao Liu. The Flip Test: Video World Models Fail to Learn the World State. arXiv preprint arXiv:2611.19822, 2026. URL https://arxiv.org/abs/2611.19822.

\[153\] Yuqiao Feng and Xiaoyu Ao. Driving World Models Move the Camera, Not the Scene. arXiv preprint arXiv:2611.15260, 2026. URL https://arxiv.org/abs/2611.15260.

\[154\] Chuang Wang, Rui Nie, Jie Song, Junyuan Gao, Jiahe Song, Haitao Zhou, Boyu Zhu, Xing Li, Jiang Wu, Conghui He, Qian Yu, and Weijia Li. StrideWorld: Benchmarking Scene Rigidity and Action Consistency in Interactive Video World Model. arXiv preprint arXiv:2611.24408, 2026. URL https://arxiv.org/abs/2611.24408.

\[155\] Jialei Wang, Zehan Wang, XiaoYang Wu, Ziang Zhang, Siyu Chen, Jiaer Huang, Yujia Zhang, Tianyu Pang, and Hengshuang Zhao. CineRecon: Benchmarking Frontier Models for Agentic Cinematic Reconstruction. arXiv preprint arXiv:2610.16577, 2026. URL https://arxiv.org/abs/2610.16577.

\[156\] Kosinkadink. ComfyUI-AnimateDiff-Evolved: Improved AnimateDiff for ComfyUI and advanced sampling support. GitHub repository, 2023. URL https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved. Created August 2023; accessed November 6, 2026.

\[157\] Kosinkadink. ComfyUI-Advanced-ControlNet: ControlNet scheduling and masking nodes with sliding context support. GitHub repository, 2023. URL https://github.com/Kosinkadink/ComfyUI-Advanced-ControlNet. Created August 2023; accessed November 6, 2026.

\[158\] Shengqiong Wu, Meng Luo, Bobo Li, Ziwei Liu, Shuicheng Yan, Ming-Hsuan Yang, Philip Torr, and Hao Fei. Reading, Writing, Sharing, and Interacting with the World through Video. arXiv preprint arXiv:2610.31668, 2026. URL https://arxiv.org/abs/2610.31668.

\[159\] Jingtong Yue, Ziqi Huang, Zhaoxi Chen, Xintao Wang, Pengfei Wan, and Ziwei Liu. Simulating the Visual World with Artificial Intelligence: A Roadmap. arXiv preprint arXiv:2511.08585, 2025. URL

https://arxiv.org/abs/2511.08585.

\[160\] Qiuhong Shen, Shihua Zhang, Yue Liao, Qi Li, Zhenxiong Tan, Shizun Wang, Shuicheng Yan, and Xinchao Wang. World Action Models: A Survey. arXiv preprint arXiv:2606.20781, 2026. URL https://arxiv.org/abs/2606.20781.

\[161\] Ayush Tewari, Ohad Fried, Justus Thies, Vincent Sitzmann, Stephen Lombardi, Kalyan Sunkavalli, Ricardo Martin-Brualla, Tomas Simon, Jason Saragih, Matthias Nießner, Rohit Pandey, Sean Fanello, Gordon Wetzstein, Jun-Yan Zhu, Christian Theobalt, Maneesh Agrawala, Eli Shechtman, Dan B Goldman, and Michael Zollhöfer. State of the Art on Neural Rendering. *Computer Graphics Forum*, 2020. URL https://arxiv.org/abs/2004.03805.

\[162\] Ayush Tewari, Justus Thies, Ben Mildenhall, Pratul Srinivasan, Edgar Tretschk, Yifan Wang, Christoph Lassner, Vincent Sitzmann, Ricardo Martin-Brualla, Stephen Lombardi, Tomas Simon, Christian Theobalt, Matthias Niessner, Jonathan T. Barron, Gordon Wetzstein, Michael Zollhoefer, and Vladislav Golyanik. Advances in Neural Rendering. *Computer Graphics Forum*, 2022. URL https://arxiv.org/abs/2111.05849.

\[163\] Meng Chu, Xuan Billy Zhang, Kevin Qinghong Lin, Lingdong Kong, Jize Zhang, Teng Tu, Weijian Ma, Ziqi Huang, Senqiao Yang, Wei Huang, Yeying Jin, Zhefan Rao, Jinhui Ye, Xinyu Lin, Xichen Zhang, Qisheng Hu, Shuai Yang, Leyang Shen, Wei Chow, Yifei Dong, et al. Agentic World Modeling: Foundations, Capabilities, Laws, and Beyond. arXiv preprint arXiv:2604.22748, 2026. URL https://arxiv.org/abs/2604.22748.

\[164\] Yu Yang, Xuemeng Yang, Licheng Wen, Lingdong Kong, Xiaobin Hu, Dongyue Lu, Wei Chow, Xiyan Huang, Yuxiang Feng, Yue Liao, Jianbiao Mei, Daocheng Fu, Rong Wu, Pinlong Cai, Ran Yi, Ying Tai, Jiangning Zhang, Botian Shi, Yong Liu, and Shuicheng Yan. Quo Vadis, World Modeling? arXiv preprint arXiv:2608.02713, 2026. URL https://arxiv.org/abs/2608.02713.

\[165\] Zheng Zhu, Xiaofeng Wang, Wangbo Zhao, Chen Min, Bohan Li, Nianchen Deng, Min Dou, Yuqi Wang, Botian Shi, Kai Wang, Chi Zhang, Yang You, Zhaoxiang Zhang, Dawei Zhao, Liang Xiao, Jian Zhao, Jiwen Lu, and Guan Huang. Is Sora a World Simulator? A Comprehensive Survey on General World Models and Beyond. arXiv preprint arXiv:2405.03520, 2024. URL https://arxiv.org/abs/2405.03520.

\[166\] Jiuming Liu, Chaojun Ni, Mengmeng Liu, Chensheng Peng, Fangjinhua Wang, Sitian Shen, Marc Pollefeys, Masayoshi Tomizuka, Ayush Tewari, and Per Ola Kristensson. Towards Interactive Video World Modeling: Frontiers, Challenges, Benchmarks, and Future Trends. arXiv preprint arXiv:2606.01164, 2026. URL https://arxiv.org/abs/2606.01164.

\[167\] Jiwen Yu, Yiran Qin, Haoxuan Che, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, Kun Gai, Hao Chen, and Xihui Liu. A Survey of Interactive Generative Video. arXiv preprint arXiv:2504.21853, 2025. URL https://arxiv.org/abs/2504.21853.

\[168\] Zhen Li, Zian Meng, Shuwei Shi, Mingliang Zhai, Jiaming Tan, Chuanhao Li, and Kaipeng Zhang. From Pixels to States: Rethinking Interactive World Models as Game Engines. arXiv preprint arXiv:2607.14076, 2026. URL https://arxiv.org/abs/2607.14076.

\[169\] Tong Wang, Huan Deng, Mucheng Yang, Yang He, Xiaohui Kuang, and Gang Zhao. From Generation to Simulation: How Far Are World Models from Being True Simulators? arXiv preprint arXiv:2608.23070, 2026. URL https://arxiv.org/abs/2608.23070.

\[170\] Luozhou Wang, Zhifei Chen, Yihua Du, Dongyu Yan, Wenhang Ge, Guibao Shen, Xinli Xu, Leyi Wu, Man Chen, Tianshuo Xu, Peiran Ren, Xin Tao, Pengfei Wan, and Ying-Cong Chen. A Mechanistic View on Video Generation as World Models: State and Dynamics. arXiv preprint arXiv:2601.17067, 2026. URL https://arxiv.org/abs/2601.17067.

\[171\] Yue Ma, Kunyu Feng, Zhongyuan Hu, Xinyu Wang, Yucheng Wang, Mingzhe Zheng, Bingyuan Wang, Qinghe Wang, Xuanhua He, Hongfa Wang, Chenyang Zhu, Hongyu Liu, Yingqing He, Zeyu Wang, Zhifeng Li, Xiu Li, Sirui Han, Yike Guo, Wei Liu, Dan Xu, Linfeng Zhang, and Qifeng Chen. Controllable Video Generation: A Survey. arXiv preprint arXiv:2507.16869, 2025. URL https://arxiv.org/abs/2507.16869.

\[172\] Teng Hu, Jiangning Zhang, Hongrui Huang, Ran Yi, Zihan Su, Jieyu Weng, Zhucun Xue, Lizhuang Ma, Ming-Hsuan Yang, and Dacheng Tao. Evolution of Video Generative Foundations. arXiv preprint arXiv:2604.06339, 2026. URL https://arxiv.org/abs/2604.06339.

\[173\] Chaoyu Li, Xiaoyi Gu, Yogesh Kulkarni, Eun Woo Im, Mohammadmahdi Honarmand, Zeyu Wang, Juntong Song, Fei Du, Xilin Jiang, Kexin Zheng, Tianzhi Li, Fei Tao, and Pooyan Fazli. Video Generation Models: A Survey of Post-Training and Alignment. arXiv preprint arXiv:2610.00812, 2026. URL https://arxiv.org/abs/2610.00812.

\[174\] Lingdong Kong, Yu Yang, Jianbiao Mei, Youquan Liu, Ao Liang, Dekai Zhu, Dongyue Lu, Wei Yin, Xiaotao Hu, Mingkai Jia, Junyuan Deng, Kaiwen Zhang, Yang Wu, Tianyi Yan, Shenyuan Gao, Song Wang, Linfeng Li, Liang Pan, Yong Liu, Jianke Zhu, Wei Tsang Ooi, Steven C. H. Hoi, and Ziwei Liu. 3D and 4D World Modeling: A Survey. arXiv preprint arXiv:2509.07996, 2025. URL https://arxiv.org/abs/2509.07996.

\[175\] Zhenchen Tang, Haolin Lu, Songlin Yang, Xiaotong Zhao, Ran Zhang, Bo Peng, Shuai Li, Haotian Fan,

Haobin Zhong, Yanni Zhang, Songlian Li, Ning Zhang, Xun Gao, Alan Zhao, and Jing Dong. ProxyGenBench: Benchmarking Proxy-Guided Video Generation. arXiv preprint arXiv:2611.34457, 2026. URL https://arxiv.org/abs/2611.34457.

\[176\] Zijian Zhou, Shikun Liu, Haozhe Liu, Haonan Qiu, Zhaochong An, Weiming Ren, Zhiheng Liu, Xiaoke Huang, Kam-Woh Ng, Tian Xie, Xiao Han, Yuren Cong, Hang Li, Chuyan Zhu, Aditya Patel, Tao Xiang, and Sen He. Scaling zero-shot reference-to-video generation. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 9253–9262, June 2026. URL

https://openaccess.thecvf.com/content/CVPR2026/html/Zhou\_Scaling\_Zero-Shot\_ Reference-to-Video\_Generation\_CVPR\_2026\_paper.html.

\[177\] Jonathan Ho, Tim Salimans, Alexey Gritsenko, William Chan, Mohammad Norouzi, and David J. Fleet. Video Diffusion Models. arXiv preprint arXiv:2204.03458, 2022. URL https://arxiv.org/abs/2204.03458.

\[178\] Andreas Blattmann, Robin Rombach, Huan Ling, Tim Dockhorn, Seung Wook Kim, Sanja Fidler, and Karsten Kreis. Align your Latents: High-Resolution Video Synthesis with Latent Diffusion Models. In *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2023. URL https://arxiv.org/abs/2304.08818.

\[179\] Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow Matching for Generative Modeling. In *International Conference on Learning Representations (ICLR)*, 2023. URL https://arxiv.org/abs/2210.02747.

\[180\] William Peebles and Saining Xie. Scalable Diffusion Models with Transformers. arXiv preprint arXiv:2212.09748, 2022. URL https://arxiv.org/abs/2212.09748.

\[181\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, et al. Wan: Open and Advanced Large-Scale Video Generative Models. arXiv preprint arXiv:2503.20314, 2025. URL https://arxiv.org/abs/2503.20314.

\[182\] Alibaba PAI. Wan2.2-Fun-5B-Control. Hugging Face model weights, 2025. URL

https://huggingface.co/alibaba-pai/Wan2.2-Fun-5B-Control.

\[183\] Adam Lee, Mutian Xu, Yukang Cao, Shulin Tian, and Ziwei Liu. DeXplicit: Making Physical State Explicit in Dexterous Manipulation World Models. arXiv preprint arXiv:2610.30781, 2026. URL https://arxiv.org/abs/2610.30781.

\[184\] Gang Cheng, Xin Gao, Li Hu, Siqi Hu, Mingyang Huang, Chaonan Ji, Ju Li, Dechao Meng, Jinwei Qi, Penchong Qiao, Zhen Shen, Yafei Song, Ke Sun, Linrui Tian, Feng Wang, Guangyuan Wang, Qi Wang, Zhongjian Wang, Jiayu Xiao, Sheng Xu, et al. Wan-Animate: Unified Character Animation and Replacement with Holistic Replication. arXiv preprint arXiv:2509.14055, 2025. URL https://arxiv.org/abs/2509.14055.

\[185\] Xuanchi Ren, Tianchang Shen, Jiahui Huang, Huan Ling, Yifan Lu, Merlin Nimier-David, Thomas Müller, Alexander Keller, Sanja Fidler, and Jun Gao. GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control. arXiv preprint arXiv:2503.03751, 2025. URL https://arxiv.org/abs/2503.03751.

\[186\] Jianhong Bai, Menghan Xia, Xiao Fu, Xintao Wang, Lianrui Mu, Jinwen Cao, Zuozhu Liu, Haoji Hu, Xiang Bai, Pengfei Wan, and Di Zhang. ReCamMaster: Camera-Controlled Generative Rendering from A Single Video. arXiv preprint arXiv:2503.11647, 2025. URL https://arxiv.org/abs/2503.11647.

\[187\] Zhening Huang, Hyeonho Jeong, Xuelin Chen, Yulia Gryaditskaya, Tuanfeng Y. Wang, Joan Lasenby, and Chun-Hao Huang. SpaceTimePilot: Generative Rendering of Dynamic Scenes Across Space and Time. arXiv preprint arXiv:2512.25075, 2025. URL https://arxiv.org/abs/2512.25075.

\[188\] Byeongjun Park, Byung-Hoon Kim, and Hyungjin Chung. FlashRender: Few-Step Generative Rendering via Camera-Controlled Video MeanFlow. arXiv preprint arXiv:2609.03563, 2026. URL https://arxiv.org/abs/2609.03563.

\[189\] Hanxin Zhu, Jianqi Ma, Cong Wang, Zhihao Hu, Junyao Gao, Tianyu He, Junyan Lin, Jiayin Xiao, Jiateng Shou, Sen Liang, Weidong Zhang, Zhibo Chen, and Jun Zhang. Demiurge: Forging Navigable 4D Worlds via Autoregressive Video Rerendering. arXiv preprint arXiv:2610.14685, 2026. URL https://arxiv.org/abs/2610.14685.

\[190\] Mark YU, Wenbo Hu, Jinbo Xing, and Ying Shan. TrajectoryCrafter: Redirecting Camera Trajectory for Monocular Videos via Diffusion Models. arXiv preprint arXiv:2503.05638, 2025. URL https://arxiv.org/abs/2503.05638.

\[191\] Weiqi Zhang, Wenyuan Zhang, Yu-Shen Liu, and Junsheng Zhou. AEON: Unifying Video and 3D World Models. arXiv preprint arXiv:2610.28631, 2026. URL https://arxiv.org/abs/2610.28631.

\[192\] Zian Meng, Zhen Li, Chuanhao Li, Qiang Li, and Kaipeng Zhang. Marionette: Predicting World States, Rendering Geometry, Painting Appearance. arXiv preprint arXiv:2608.14530, 2026. URL https://arxiv.org/abs/2608.14530.

\[193\] Zijun Lin, Zeqing Wang, Cheston Tan, Bihan Wen, and Yeying Jin. StatePlay: State-Aware Game World

Models for Mechanics-Consistent Generation. arXiv preprint arXiv:2607.26754, 2026. URL https://arxiv.org/abs/2607.26754.

\[194\] AlayaWorld Team, Kaipeng Zhang, Chuanhao Li, Yifan Zhan, Yongtao Ge, Yuanyang Yin, Jiaming Tan, Kang He, Liaoyuan Fan, Mingliang Zhai, Ruicong Liu, Xiaojie Xu, Xuangeng Chu, Zhen Li, Zhengyuan Lin, Zhixiang Wang, Zian Meng, and Zihui Gao. AlayaWorld: Interactive Long-Horizon World Modeling – Full Technical Report. arXiv preprint arXiv:2607.18367, 2026. URL https://arxiv.org/abs/2607.18367.

\[195\] Vidu. Reference-to-video API. Vidu open platform documentation, 2026. URL

https://docs.platform.vidu.cn/331842775e0. Accessed November 5, 2026.

\[196\] Tom Hume, Matthew Carey, and Thomas Iljic. Meet Flow: AI-powered filmmaking with Veo 3. Google Blog, May 2025. URL https://blog.google/innovation-and-ai/products/google-flow-veo-ai-filmmaking-tool/. Published May 20, 2025.

\[197\] Haoyuan Shi, Yunxin Li, Nanhao Deng, Zhenran Xu, Xinyu Chen, Longyue Wang, Baotian Hu, and Min Zhang. MSVBench: Towards Human-Level Evaluation of Multi-Shot Video Generation. arXiv preprint arXiv:2602.23969, 2026. URL https://arxiv.org/abs/2602.23969.

\[198\] Ruozhen He, Meng Wei, Ziyan Yang, and Vicente Ordonez. EntityBench: Towards Entity-Consistent Long-Range Multi-Shot Video Generation. arXiv preprint arXiv:2605.15199, 2026. URL https://arxiv.org/abs/2605.15199.

\[199\] Haojie Zhang, Di Wu, Bingyan Liu, Linjie Zhong, Yuancheng Wei, Xingsong Ye, Nanqing Liu, and Yaling Liang. MuSS: A Large-Scale Dataset and Cinematic Narrative Benchmark for Multi-Shot Subject-to-Video Generation. arXiv preprint arXiv:2604.23789, 2026. URL https://arxiv.org/abs/2604.23789.

\[200\] Yufei Shi, Weilong Yan, Naixuan Huang, Yucheng Chen, Chenyu Zhang, Tao He, Si Yong Yeo, and Ming Li. One Sentence, One Drama: Personalized Short-Form Drama Generation via Multi-Agent Systems. arXiv preprint arXiv:2605.22144, 2026. URL https://arxiv.org/abs/2605.22144v2.

\[201\] Hongji Yang, Yucheng Zhou, Lingting Zhu, Shengju Qian, Xinye Li, Huan Zheng, Dongyue Lu, Wei Chow, Xin Wang, Cheng-zhong Xu, and Jianbing Shen. VOL-Agent: Programming Your Film via Video Orchestration Language Agentic System. arXiv preprint arXiv:2611.23950, 2026. URL https://arxiv.org/abs/2611.23950.

\[202\] Hongbo Zhang, Liuyang Song, Hang Zhou, Xinchen Liu, Wei He, Kai Han, and Yunhe Wang. VAHBench: A Harness Benchmark for Agentic Long-Video Generation. arXiv preprint arXiv:2611.20535, 2026. URL https://arxiv.org/abs/2611.20535.

\[203\] Sicheng Xu, Guojun Chen, Yu-Xiao Guo, Jiaolong Yang, Chong Li, Zhenyu Zang, Yizhong Zhang, Xin Tong, and Baining Guo. VASA-1: Lifelike Audio-Driven Talking Faces Generated in Real Time. arXiv preprint arXiv:2404.10667, 2024. URL https://arxiv.org/abs/2404.10667v2. NeurIPS 2024.

\[204\] Chetwin Low and Weimin Wang. TalkingMachines: Real-Time Audio-Driven FaceTime-Style Video via Autoregressive Diffusion Models. arXiv preprint arXiv:2506.03099, 2025. URL https://arxiv.org/abs/2506.03099.

\[205\] Kling AI. Kling 4.0 vs 3.0: What’s different in the new model? Kling AI blog, 2026. URL

https://kling.ai/blog/kling-4-vs-3. September 30, 2026; accessed November 19, 2026.

\[206\] Yifan Chang, Jian Yang, Jiangnan Shao, Xiaofeng Wang, Zhaoxin Fan, Renjing Xu, Ming Lu, Xingang Wang, and Zheng Zhu. MAVE: Reconstructing Editable 3D Blockouts from Film Shots. arXiv preprint arXiv:2611.22464, 2026. URL https://arxiv.org/abs/2611.22464.

\[207\] Erzhen Hu, Frederik Brudy, David Ledo, George Fitzmaurice, and Fraser Anderson. PrevizWhiz: Combining Rough 3D Scenes and 2D Video to Guide Generative Video Previsualization. arXiv preprint arXiv:2602.03838, 2026. URL https://arxiv.org/abs/2602.03838.

\[208\] Weiyang Jin, Jiwen Yu, Sihan Xu, Yuwei Niu, and Xihui Liu. Execution Before Memory: Diagnosing Memory Failures in Video World Models. arXiv preprint arXiv:2610.23542, 2026. URL https://arxiv.org/abs/2610.23542.

\[209\] Jinpeng Lu, Dexu Zhu, Haoyuan Shi, Linghan Cai, Guo Tang, Yinda Chen, Jie Cao, Duyu Tang, Yi Zhang, Yong Dai, and Xiaozhu Ju. Current World Models Lack a Persistent State Core. arXiv preprint arXiv:2606.20545, 2026. URL https://arxiv.org/abs/2606.20545.

\[210\] Xiaoyu Zhan, Xinyu Wang, Xiaohong Zhang, Huanjie Zhu, Tengjiao Sun, Pengcheng Fang, Jiaxing Yu, Yanwen Guo, and Dongjie Fu. Magpie: Real-Time World Renderer for Interactive Games. arXiv preprint arXiv:2608.27168, 2026. URL https://arxiv.org/abs/2608.27168.

\[211\] Hao Wang, Tao Yu, Liuzhou Zhang, HeXin Wang, Haopeng Jin, Yuxuan Zhou, Xinming Wang, Hongzhu Yi, Xinye Li, Yuanlei Wang, Ping Nie, Yan Huang, Yuxuan Zhang, Pengfei Zhou, Yanyan Zou, and Wei Yang. OPIS: An Input-Grounded Benchmark for Multi-Object Memory in Video World Models. arXiv preprint arXiv:2609.35052, 2026. URL https://arxiv.org/abs/2609.35052v2.

\[212\] Bingyi Kang, Yang Yue, Rui Lu, Zhijie Lin, Yang Zhao, Kaixin Wang, Gao Huang, and Jiashi Feng. How Far is Video Generation from World Model: A Physical Law Perspective. In *International Conference on*

*Machine Learning (ICML)*, 2025. URL https://arxiv.org/abs/2411.02385.

\[213\] Rui Zhao, Kaiming Yang, Jifeng Zhu, Siyang Chen, Ziqi Wang, Weijia Wu, Kevin Qinghong Lin, Heng Wang, and Mike Zheng Shou. Dream.exe: Can Video Generation Models Dream Executable Robot Manipulation? arXiv preprint arXiv:2606.04811, 2026. URL https://arxiv.org/abs/2606.04811.

\[214\] Yu Shang, Zhuohang Li, Yiding Ma, Weikang Su, Xin Jin, Ziyou Wang, Lei Jin, Xin Zhang, Yinzhou Tang, Haisheng Su, Chen Gao, Wei Wu, Xihui Liu, Dhruv Shah, Zhaoxiang Zhang, Zhibo Chen, Jun Zhu, Yonghong Tian, Tat-Seng Chua, Wenwu Zhu, and Yong Li. WorldArena: A Unified Benchmark for Evaluating Perception and Functional Utility of Embodied World Models. arXiv preprint arXiv:2602.08971, 2026. URL https://arxiv.org/abs/2602.08971.

\[215\] Chen Zhao, Zipeng Ye, Yihan Lin, Yuchen Xie, and Jing Zhang. What Limits Cross-Task Generalization in World Action Models? arXiv preprint arXiv:2610.16641, 2026. URL https://arxiv.org/abs/2610.16641.

\[216\] Zheng Zhang, Xiaoyang Tang, Shuaiqi Cheng, Jiakai Huang, Zhongbo Wu, Ziyi Zhang, Yuan Si, Zeyu Liu, Weibo Gao, Shunyu Liu, Shan You, Fei Wang, Xiaogang Wang, and Dacheng Tao. WorldFailBench: Do World Models Understand Policy Failures? arXiv preprint arXiv:2610.33565, 2026. URL https://arxiv.org/abs/2610.33565.

\[217\] Binxu Li, Haoyi Duan, Yuhui Zhang, Yaohui Zhang, Zihao Lin, Kaituo Feng, Hui Yuan, Suozhi Huang, Xiangyi Li, Yu Li, Chunyuan Li, Mengdi Wang, and Shilong Liu. VideoGen-Agent: Reinforcing Video Generation Agents. arXiv preprint arXiv:2609.24997, 2026. URL https://arxiv.org/abs/2609.24997.

\[218\] Yiyan Ji, Qixun Wang, Yang Shi, Zhuoran Zhang, Yifan Xu, Tengfei Liu, Yuqi Tang, Xiaohan Zhang, Shujie Li, Jiafu Tang, Xuanyu Zhu, Xinyu Liu, Yan He, Yushuo Guan, Zihao Wang, Xianghua Ying, Shixuan Liu, Haotian Wang, Wenjing Yang, Zhaoxiang Zhang, Yuanxing Zhang, Pengfei Wan, and Jiaheng Liu. Coda-DaVinci: Reimagining Video Generation with Code2Video. arXiv preprint arXiv:2611.26595, 2026. URL https://arxiv.org/abs/2611.26595.

\[219\] Yuxiang Feng, Juncheng Wang, Chao Xu, Yijie Qian, Huihan Wang, Wenlong Hou, Yang Liu, Baigui Sun, Yong Liu, and Shujun Wang. NEWTON: Agentic Planning for Physically Grounded Video Generation. arXiv preprint arXiv:2605.18396, 2026. URL https://arxiv.org/abs/2605.18396v2.

\[220\] NVIDIA, Arslan Ali, Junjie Bai, Maciej Bala, Yogesh Balaji, Aaron Blakeman, Tiffany Cai, Jiaxin Cao, Tianshi Cao, Elizabeth Cha, Yu-Wei Chao, Prithvijit Chattopadhyay, Mike Chen, Yongxin Chen, Yu Chen, Shuai Cheng, Yin Cui, Jenna Diamond, Yifan Ding, Jiaojiao Fan, et al. World Simulation with Video Foundation Models for Physical AI. arXiv preprint arXiv:2511.00062, 2025. URL https://arxiv.org/abs/2511.00062.

\[221\] Boyang Wang, Haoran Zhang, Shujie Zhang, Jinkun Hao, Mingda Jia, Qi Lv, Yucheng Mao, Zhaoyang Lyu, Jia Zeng, Xudong Xu, and Jiangmiao Pang. RoboVIP: Multi-View Video Generation with Visual Identity Prompting Augments Robot Manipulation. arXiv preprint arXiv:2601.05241, 2026. URL https://arxiv.org/abs/2601.05241.

\[222\] Huang Huang, Wensi Ai, Ziyu Chen, Youhui Wang, Zijian Du, Yang Liu, Jiaolong Yang, Li Fei-Fei, and Jiajun Wu. RoboRender: Robot-Oriented Video Generation for Visual Sim-to-Real Transfer. arXiv preprint arXiv:2610.09254, 2026. URL https://arxiv.org/abs/2610.09254.

\[223\] Tingting Liao, Mingjia Huo, Hao Li, Zhengzhong Liu, Eric P. Xing, and Guangyi Liu. Simulator-as-Proxy World Model for Robot Manipulation. arXiv preprint arXiv:2611.32786, 2026. URL https://arxiv.org/abs/2611.32786.

\[224\] Yunsong Zhou, Michael Simon, Zhenghao Peng, Sicheng Mo, Hongzi Zhu, Minyi Guo, and Bolei Zhou. SimGen: Simulator-conditioned Driving Scene Generation. arXiv preprint arXiv:2406.09386, 2024. URL https://arxiv.org/abs/2406.09386.

\[225\] Xiangyu Li, Tianyi Wang, Zhihao Dou, Christian Claudel, and Zhaomiao Guo. TrafficImag: A Benchmark for Counterfactual Roadside Traffic Video Generation. arXiv preprint arXiv:2609.30722, 2026. URL https://arxiv.org/abs/2609.30722.

\[226\] Hanyang Wang, Yimo Cai, Weiliang Chen, Jiawei Chi, Haowen Sun, Qiyu Dai, Yi-Hsin Hung, Xingzhuo Guo, Jinshan Ren, Runmao Yao, Ziwei Liu, Mingsheng Long, Yueqi Duan, Jun Gao, Jiangran Lyu, Fangfu Liu, and Jialong Wu. Code as Worlds: Agentic Discovery of Executable World Representations for Physical Reasoning. arXiv preprint arXiv:2608.27549, 2026. URL https://arxiv.org/abs/2608.27549.

\[227\] Seonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George Kurian, Suneel Indupuru, You Liang Tan, Chuning Zhu, Jiannan Xiang, Ayaan Malik, Kyungmin Lee, William Liang, Nadun Ranawaka, Jiasheng Gu, Yinzhen Xu, Guanzhi Wang, Fengyuan Hu, Avnish Narayan, Johan Bjorck, Jing Wang, Gwanghyun Kim, Dantong Niu, Ruijie Zheng, Yuqi Xie, Jimmy Wu, Qi Wang, Ryan Julian, Danfei Xu, Yilun Du, Yevgen Chebotar, Scott Reed, Jan Kautz, Yuke Zhu, Linxi "Jim" Fan, and Joel Jang. World Action Models are Zero-shot Policies. arXiv preprint arXiv:2602.15922, 2026. URL https://arxiv.org/abs/2602.15922v1.

\[228\] Tianyuan Yuan, Zibin Dong, Yicheng Liu, and Hang Zhao. Fast-WAM: Do World Action Models Need Test-time Future Imagination? arXiv preprint arXiv:2603.16666, 2026. URL

https://arxiv.org/abs/2603.16666v2.

\[229\] Chenhao Qiu, Ruixiang Wang, Runyi Zhao, Sixu Lin, Songen Gu, Shufeng Nan, Guiliang Liu, Kui Jia, Yanwei Fu, and Simo Wu. Vid2WAM: Distilling Video Diffusion Priors into World Action Models. arXiv preprint arXiv:2608.08558, 2026. URL https://arxiv.org/abs/2608.08558.

\[230\] Lin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Fei Han, Mingrui Yu, Zelin Gao, Nan Xue, Xing Zhu, Yujun Shen, and Yinghao Xu. Causal World Modeling for Robot Control. arXiv preprint arXiv:2601.21998, 2026. URL https://arxiv.org/abs/2601.21998.

\[231\] Zhaoyang Chu, Earl T. Barr, Claire Le Goues, Peter O’Hearn, Mark Harman, Federica Sarro, and He Ye. OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies. arXiv preprint arXiv:2610.02459, 2026. URL https://arxiv.org/abs/2610.02459.

\[232\] Mengzhao Jia, Yang Lin, Xixin Zhang, Zhihan Zhang, Xiaobai Liu, and Meng Jiang. Agent as Policy for Robotic Manipulation. arXiv preprint arXiv:2609.12541, 2026. URL https://arxiv.org/abs/2609.12541v3.

\[233\] Jiarui Yuan, Yuxin Zuo, Xiaoyu Huang, Wenbo Zhang, Kwanyoung Park, Junlin Yang, Tianxiang Zhang, Ruoqu Chen, Yutao Ouyang, Bingxiang He, Xingtai Lv, Hongjin Wu, Jiajun Liu, Jiahao Zhao, Tianwei Luo, Haozhan Li, Cheng Qian, Jiaxin Ge, Huan-ang Gao, Kaisen Yang, et al. Democratizing Robot-Use Agents: A Unified Harness with Open Models. arXiv preprint arXiv:2611.01560, 2026. URL https://arxiv.org/abs/2611.01560.

\[234\] Li Hu, Xin Gao, Peng Zhang, Ke Sun, Bang Zhang, and Liefeng Bo. Animate Anyone: Consistent and Controllable Image-to-Video Synthesis for Character Animation. arXiv preprint arXiv:2311.17117, 2023. URL https://arxiv.org/abs/2311.17117.

\[235\] Shenhao Zhu, Junming Leo Chen, Zuozhuo Dai, Qingkun Su, Yinghui Xu, Xun Cao, Yao Yao, Hao Zhu, and Siyu Zhu. Champ: Controllable and Consistent Human Image Animation with 3D Parametric Guidance. arXiv preprint arXiv:2403.14781, 2024. URL https://arxiv.org/abs/2403.14781.

\[236\] Gonzalo Gomez-Nogales, Yicong Hong, Chongjian Ge, Peiye Zhuang, Marc Comino-Trinidad, Dan Casas, and Yi Zhou. Coarse-to-Real: Generative Rendering for Populated Dynamic Scenes. arXiv preprint arXiv:2601.22301, 2026. URL https://arxiv.org/abs/2601.22301.

\[237\] Dana Cohen-Bar, Ido Sobol, Raphael Bensadoun, Shelly Sheynin, Oran Gafni, Or Patashnik, Daniel Cohen-Or, and Amit Zohar. RealMaster: Lifting Rendered Scenes into Photorealistic Video. arXiv preprint arXiv:2603.23462, 2026. URL https://arxiv.org/abs/2603.23462.

\[238\] Zanwei Zhou, Jiazhong Cen, Jiemin Fang, Yumeng He, Chen Yang, Sikuang Li, Fanpeng Meng, Zhikuan Bao, Wei Shen, and Qi Tian. ProxyUp: Training-Free Proxy-Conditioned Video Generation for Controllable Dynamics. arXiv preprint arXiv:2607.03732, 2026. URL https://arxiv.org/abs/2607.03732.

\[239\] Xin Zhang, Yabo Chen, Shuaiwei Wang, Zixuan Duan, Haibin Huang, Feng Xu, and Xuelong Li. UniWorld: A Unified World Model for Real-Time Visual World Simulation. arXiv preprint arXiv:2610.32381, 2026. URL https://arxiv.org/abs/2610.32381.

\[240\] Bangxun Tang, Heyuan Gao, Yiren Song, Guian Fang, Zijian He, Jie Yang, and Mike Zheng Shou. PAI-Actor: Cinematic Multi-Character Replacement in Dynamic Scenes. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2026. URL https://arxiv.org/abs/2609.05918.

\[241\] Heyuan Gao, Bangxun Tang, Yiren Song, Guian Fang, Zijian He, Jie Yang, and Mike Zheng Shou. PAI-Studio: Cinematic Video Background Replacement with Camera-Aware Motion. In *European* *Conference on Computer Vision (ECCV)*, 2026. URL https://arxiv.org/abs/2606.01399.

\[242\] Kehong Gong, Guanli Hou, Xiaoxu Zheng, Seunghun Lee, Mingxi Xu, Zhengyu Li, Daisheng Jin, Yichen Zhou, Weijia Wu, Xiaoyu He, Mingyuan Zhang, and Michael Bi Mi. ProxyVerse-15K: Scaling editable 3D proxies for real video through harness distillation. Project page and Hugging Face dataset release, 2026. URL https://garfield-kh.github.io/ProxyVerse-15K/. 14,923 clips / 112.0 hours; accessed November 29, 2026.

\[243\] Gonzalo Gómez-Nogales, Daohan Lu, Peiye Zhuang, Tinghui Zhou, and Yi Zhou. Pair-Free Coarse-to-Real Video Generation via Real-to-Coarse Image Supervision, 2026. URL https://arxiv.org/abs/2610.28954v1.

\[244\] Wei Cao, Hao Zhang, Vikram Voleti, Yuqun Wu, Mallikarjun B R, Shimon Vainer, Mark Boss, and Yaoyao Liu. 4Director: Controlling Video World Models with Rigid 3D Geometry, 2026. URL https://arxiv.org/abs/2610.02160v1.

\[245\] Junyan Li, Ruizhi Li, Yu Liu, Xiangshuo Liu, Mingchao Sun, Hongyu Pan, Mu Xu, Lue Fan, and Zhaoxiang Zhang. DreamTrue: Action-Faithful Robot World Model with Counterfactual Post-Training, 2026. URL https://arxiv.org/abs/2610.12468v1.

\[246\] Wenchao Ma, Changran Liu, Sharon X. Huang, and Haomiao Jiang. Closing the Loop: Training-Free Revisit Consistency for Autoregressive Generative Rendering. arXiv preprint arXiv:2607.21848, 2026. URL https://arxiv.org/abs/2607.21848.

\[247\] Jintao Rong, Xin Xie, Xinyi Yu, Linlin Ou, Xinyu Zhang, Chunhua Shen, and Dong Gong. When

Distillation Breaks Motion Control: Restoring Generative Trajectories for Fast Video Generators. arXiv preprint arXiv:2506.19348, 2025. URL https://arxiv.org/abs/2506.19348.

\[248\] Harold Haodong Chen, Rui Peng, Lingteng Qiu, Kejie Qiu, Chao Xu, and Zilong Dong. PhysOPSD: Code as Privilege for Physically Plausible Video Generation. arXiv preprint arXiv:2611.12411, 2026. URL https://arxiv.org/abs/2611.12411.

\[249\] Zhaoqing Wang, Xiaobo Xia, Zhuolin Bie, Jinlin Liu, Dongdong Yu, Jia-Wang Bian, and Changhu Wang. Taming Camera-Controlled Video Generation with Verifiable Geometry Reward, 2025. URL https://arxiv.org/abs/2512.02870v1.

\[250\] Panwang Pan, Jingjing Zhao, Yuchen Lin, Chenguo Lin, Chenxin Li, Hengyu Liu, Tingting Shen, and Yadong Mu. ID-Crafter: VLM-Grounded Online RL for Compositional Multi-Subject Video Generation, 2025. URL https://arxiv.org/abs/2511.00511v4.

\[251\] Jintao Zhang, Kai Jiang, Jintao Chen, Xu Wang, Yang Luo, Yuji Wang, Dechuang Chen, Jungang Li, Chengyang Ye, Marco Chen, Hongzhou Zhu, Min Zhao, Yuxuan Jiang, Zhengkun Huang, Chendong Xiang, Kaiwen Zheng, Haoxu Wang, Xiaohang Wang, Qi Jia, Xin Chen, et al. Vidu S1: A Real-Time Interactive Video Generation Model. arXiv preprint arXiv:2607.03118, 2026. URL https://arxiv.org/abs/2607.03118.

\[252\] Gene Chou, Guandao Yang, Fujun Luan, Lars Mescheder, Wei Dong, Stephan Richter, and Vladlen Koltun. FastFrames: Video Generation at Interactive Latency. arXiv preprint arXiv:2611.23226, 2026. URL https://arxiv.org/abs/2611.23226.

\[253\] Min Zhao, Hongzhou Zhu, Kaiwen Zheng, Zihan Zhou, Bokai Yan, Xinyuan Li, Xiao Yang, Chongxuan Li, and Jun Zhu. Causal Forcing++: Scalable Few-Step Autoregressive Diffusion Distillation for Real-Time Interactive Video Generation. arXiv preprint arXiv:2605.15141, 2026. URL https://arxiv.org/abs/2605.15141.

\[254\] Yukang Chen, Luozhou Wang, Wei Huang, Shuai Yang, Bohan Zhang, Yicheng Xiao, Ruihang Chu, Weian Mao, Qixin Hu, Shaoteng Liu, Yuyang Zhao, Huizi Mao, Ying-Cong Chen, Enze Xie, Xiaojuan Qi, and Song Han. LongLive-2.0: An NVFP4 Parallel Infrastructure for Long Video Generation. arXiv preprint arXiv:2605.18739, 2026. URL https://arxiv.org/abs/2605.18739.

\[255\] Yubo Huang, Hailong Guo, Fangtai Wu, Weiqiang Wang, Shifeng Zhang, Shijie Huang, Qijun Gan, Lin Liu, Sirui Zhao, Enhong Chen, Jiaming Liu, and Steven Hoi. Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length. arXiv preprint arXiv:2512.04677, 2025. URL https://arxiv.org/abs/2512.04677v6.

\[256\] Tianrui Feng, Zhi Li, Shuo Yang, Haocheng Xi, Muyang Li, Xiuyu Li, Lvmin Zhang, Keting Yang, Kelly Peng, Song Han, Maneesh Agrawala, Kurt Keutzer, Akio Kodaira, and Chenfeng Xu. StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation. In *Proceedings of Machine Learning and* *Systems*, volume 8, 2026. URL https://proceedings.mlsys.org/paper\_files/paper/2026/hash/ 698cfaf72a208aef2e78bcac55b74328-Abstract-Conference.html.

\[257\] Hmrishav Bandyopadhyay, Nikhil Pinnaparaju, Rahim Entezari, Jim Scott, Yi-Zhe Song, and Varun Jampani. Block Cascading: Training Free Acceleration of Block-Causal Video Models. arXiv preprint arXiv:2511.20426, 2025. URL https://arxiv.org/abs/2511.20426.

\[258\] Kunhao Liu, Wenbo Hu, Jiale Xu, Ying Shan, and Shijian Lu. Rolling Forcing: Autoregressive Long Video Diffusion in Real Time. arXiv preprint arXiv:2509.25161, 2025. URL https://arxiv.org/abs/2509.25161.

\[259\] Yijie Jin, Yuxuan Liu, Jiajun Xu, Ye Huang, Chuzhi Wang, Jiayang Li, Ruiyang Chen, Chenling Hong, Xu Wang, and Zhijie Deng. Wave Forcing: Towards Speed-of-Light Streaming Video Generation. arXiv preprint arXiv:2611.00859, 2026. URL https://arxiv.org/abs/2611.00859v1.

\[260\] Xiaofeng Mao, Peijia Lin, Shaohao Rui, Yibo Zhang, Haibin Wan, and Weijie Ma. LynnReal-Omni: Native multi-modal Video Generation for Agentic Visual Workflows. arXiv preprint arXiv:2609.15863, 2026. URL https://arxiv.org/abs/2609.15863.

\[261\] Lvmin Zhang, Shengqu Cai, Muyang Li, Gordon Wetzstein, and Maneesh Agrawala. Frame Context Packing and Drift Prevention in Next-Frame-Prediction Video Diffusion Models. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2025. URL https://arxiv.org/abs/2504.12626.

\[262\] Shenghai Yuan, Yuanyang Yin, Zongjian Li, Xinwei Huang, Xiao Yang, and Li Yuan. Helios: Real Real-Time Long Video Generation Model. arXiv preprint arXiv:2603.04379, 2026. URL https://arxiv.org/abs/2603.04379.

\[263\] Jintao Zhang, Kai Jiang, Jintao Chen, Xu Wang, Deyuan Liu, Jungang Li, Dechuang Chen, Ming Lin, Jingjiang Zhou, Haopeng Jin, Qi Jia, Xiaohang Wang, Yaole Wang, Zhanqiang Zhang, Ran Li, Zhengkun Huang, Shuyue Xiong, Yuji Wang, Zikun Dai, Hui He, et al. Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation. arXiv preprint arXiv:2609.11638, 2026. URL https://arxiv.org/abs/2609.11638.

\[264\] Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as Memory: Scene-Consistent Interactive Long Video Generation with Memory Retrieval. In *ACM*

*SIGGRAPH Asia Conference Papers*, 2025. URL https://arxiv.org/abs/2506.03141.

\[265\] Zixin Zhang, Junchao Huang, Yihua Du, Dongyue Lu, Zhuoran Zhao, Xianghao Kong, Bohong Chen, Guian Fang, Dongyu Yan, Yaoyang Liu, and Shengju Qian. SolarWM H3 + Memory: Training memory for video world model is easier than you think. SolarX-Team blog post, 2026. URL https://solarx-team.github.io/SolarWM-H3-Memory/. November 2026; accessed November 18, 2026.

\[266\] Wenqing Tian, Zijian Zhang, Qiang Liu, and Liang Wang. Eidetic Code World Model. arXiv preprint arXiv:2611.28878, 2026. URL https://arxiv.org/abs/2611.28878.

\[267\] Qixin Hu, Shuai Yang, Wei Huang, Song Han, and Yukang Chen. LongLive-RAG: A General Retrieval-Augmented Framework for Long Video Generation. arXiv preprint arXiv:2606.02553, 2026. URL https://arxiv.org/abs/2606.02553.

\[268\] Sheng Zhao, Haitian Zheng, Weikai Lin, Junjie Zhao, and Yuhao Zhu. Reference Forcing: Long Video Generation with Region-Guided Drift Correction. arXiv preprint arXiv:2611.21559, 2026. URL https://arxiv.org/abs/2611.21559.

\[269\] Ollin Boer Bohan. TAEHV: Tiny autoencoder for hunyuan video. GitHub repository, 2025. URL

https://github.com/madebyollin/taehv.

\[270\] Bohong Chen, Yajing Chen, Yihua Du, Junchao Huang, Guian Fang, and Shengju Qian. H3 streaming VAE decoder: Training-free streaming without future latents. SolarX-Team blog post, 2026. URL https://solarx-team.github.io/H3-Streaming-VAE-Decoder/.

\[271\] Hansheng Chen, Shengqu Cai, Jan Ackermann, Rayhan Zirvi, Gordon Wetzstein, Xinchen Yan, and Leonidas Guibas. Decoding Without a Decoder: Direct Pixel Prediction from Diffusion Transformers. arXiv preprint arXiv:2611.22287, 2026. URL https://arxiv.org/abs/2611.22287.

\[272\] Yanke Song, Shuo Chen, Chris Rockwell, Guande He, Nan Liu, Desai Xie, Tianpei Gu, Yong-Hyun Park, Aryan V S, Dennis Yuren Menn, Ming-Hsuan Yang, and Xun Huang. Back to Pixels: Lifting Latent Video Diffusion into Pixel Space. arXiv preprint arXiv:2611.17336, 2026. URL https://arxiv.org/abs/2611.17336.

\[273\] Jianjun Zhou, Hua Geng, and Haoyu Guo. JVT: Just Video Transformer makes pixel-space video diffusion simple. arXiv preprint arXiv:2611.18549, 2026. URL https://arxiv.org/abs/2611.18549.

\[274\] Théophane Vallaeys, Jakob Verbeek, and Matthieu Cord. Pixel-space video generation with U-JiT. arXiv preprint arXiv:2611.04764, 2026. URL https://arxiv.org/abs/2611.04764.

\[275\] Shoufa Chen, Chongjian Ge, Shilong Zhang, Peize Sun, and Ping Luo. PixelFlow: Pixel-Space Generative Models with Flow. arXiv preprint arXiv:2504.07963, 2025. URL https://arxiv.org/abs/2504.07963.

\[276\] Shuai Wang, Ziteng Gao, Chenhui Zhu, Weilin Huang, and Limin Wang. PixNerd: Pixel Neural Field Diffusion. arXiv preprint arXiv:2507.23268, 2025. URL https://arxiv.org/abs/2507.23268.

\[277\] Tianhong Li and Kaiming He. Back to Basics: Let Denoising Generative Models Denoise. arXiv preprint arXiv:2511.13720, 2025. URL https://arxiv.org/abs/2511.13720.

\[278\] Yongsheng Yu, Wei Xiong, Weili Nie, Yichen Sheng, Shiqiu Liu, and Jiebo Luo. PixelDiT: Pixel Diffusion Transformers for Image Generation. In *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2026. URL https://arxiv.org/abs/2511.20645.

\[279\] Yihua Du, Junchao Huang, Bohong Chen, Yaoyang Liu, Zixin Zhang, Xianghao Kong, Dongyu Yan, Zhuoran Zhao, Guian Fang, Yajing Chen, and Shengju Qian. SolarWM H3 Realtime Interaction. SolarX-Team blog post, 2026. URL https://solarx-team.github.io/SolarWM-H3-Realtime/. October 2026; accessed November 18, 2026.

\[280\] Lianghua Huang, Zhi-Fan Wu, Wei Wang, Yupeng Shi, Mengyang Feng, Junjie He, Chen-Wei Xie, Yu Liu, Jingren Zhou, Ang Wang, Bang Zhang, Baole Ai, Chen Liang, Cheng Yu, Chongyang Zhong, Jinwei Qi, Kai Zhu, Pandeng Li, Peng Zhang, Wenyuan Zhang, Xinhua Cheng, Yitong Huang, Yun Zheng, Yuzheng Wang, and Zoubin Bi. Wan-Streamer v0.1: End-to-end Real-time Interactive Foundation Models. arXiv preprint arXiv:2606.25041, 2026. URL https://arxiv.org/abs/2606.25041.

\[281\] Yifei Xia, Hao Yuan, Suhan Ling, Haoran Sun, Hanke Zhang, Xupeng Miao, Fangcheng Fu, and Bin Cui. Adaptive Resource Management and Quality Control for Streaming Video Generation. arXiv preprint arXiv:2606.15319, 2026. URL https://arxiv.org/abs/2606.15319.

\[282\] Jintao Zhang, Jia Wei, Haofeng Huang, Pengle Zhang, Jun Zhu, and Jianfei Chen. SageAttention: Accurate 8-Bit Attention for Plug-and-play Inference Acceleration. In *International Conference on Learning* *Representations (ICLR)*, 2025. URL https://arxiv.org/abs/2410.02367.

\[283\] Jintao Zhang, Kaiwen Zheng, Kai Jiang, Haoxu Wang, Ion Stoica, Joseph E. Gonzalez, Jianfei Chen, and Jun Zhu. TurboDiffusion: Accelerating Video Diffusion Models by 100-200 Times. arXiv preprint arXiv:2512.16093, 2025. URL https://arxiv.org/abs/2512.16093.

\[284\] Akio Kodaira, Chenfeng Xu, Toshiki Hazama, Takanori Yoshimoto, Kohei Ohno, Shogo Mitsuhori, Soichi Sugano, Hanying Cho, Zhijian Liu, Masayoshi Tomizuka, and Kurt Keutzer. StreamDiffusion: A Pipeline-level Solution for Real-time Interactive Generation. arXiv preprint arXiv:2312.12491, 2023. URL

https://arxiv.org/abs/2312.12491.

\[285\] Physis AI Infra Team. PhysisServe: Efficient Autoregressive Denoising Serving with Fine-Grained Stage-wise Pipelining. Physis AI technical blog, 2026. URL https://physis-ai.com/blog/physisserve/en.

\[286\] Youhe Jiang, Haoxu Wang, Haotong Bao, Kai Jiang, Jianfei Chen, Jun Zhu, Fangcheng Fu, and Jintao Zhang. TurboServe: Serving Streaming Video Generation Efficiently and Economically. arXiv preprint arXiv:2606.19271, 2026. URL https://arxiv.org/abs/2606.19271.

\[287\] Xinyu Wang, Chongbo Zhao, Fangneng Zhan, and Yue Ma. LiveEdit: Towards Real-Time Diffusion-Based Streaming Video Editing. In *European Conference on Computer Vision (ECCV)*, 2026. URL https://arxiv.org/abs/2606.26740.

\[288\] Feng Liang, Akio Kodaira, Chenfeng Xu, Masayoshi Tomizuka, Kurt Keutzer, and Diana Marculescu. Looking Backward: Streaming Video-to-Video Translation with Feature Banks. arXiv preprint arXiv:2405.15757, 2024. URL https://arxiv.org/abs/2405.15757.

\[289\] Yipeng Gao, Lei Shu, Genzhi Ye, Xi Xiong, Ameesh Makadia, Meiqi Guo, Laurent Itti, and Jindong Chen. 3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code. arXiv preprint arXiv:2606.01057, 2026. URL https://arxiv.org/abs/2606.01057.

\[290\] Xiaokang Ye, Siddhant Hitesh Mantri, Zimeng Chen, Edward Zhang, Zhaoxu Zheng, Yuanheng Li, Yizhao Chen, Tianyang Huang, and Lianhui Qin. Code4Scene: Benchmarking Coding Agents for Constructing and Editing 3D Scenes. arXiv preprint arXiv:2609.36777, 2026. URL https://arxiv.org/abs/2609.36777.

\[291\] Ruihong Shen, Žiga Kovačič, Peter Kulits, Xingrui Wang, Zizhang Li, Joshua B. Tenenbaum, Alan Yuille, Jieneng Chen, and Jiajun Wu. 4DCodeBench: Benchmarking Agents on Inverse Graphics of Dynamic Scenes. arXiv preprint arXiv:2610.03715, 2026. URL https://arxiv.org/abs/2610.03715.

\[292\] Yolo Y. Tang, Daiki Shimada, Jiayue Meng, Jing Bi, Pinxin Liu, Yicheng Wang, Yunzhong Xiao, Zhangyun Tan, Zeliang Zhang, Chao Huang, Susan Liang, Qianxiang Shen, Luchuan Song, Ali Vosoughi, Mingqian Feng, Melika Filvantorkaman, and Chenliang Xu. BVB: Benchmarking Agentic Video Understanding via Programmatic Reconstruction in Blender. arXiv preprint arXiv:2609.15478, 2026. URL https://arxiv.org/abs/2609.15478.

\[293\] Jiafu Tang, Yifan Xu, Eric Tang, Junjie Zhao, Shipeng Luo, Te Sun, Haoxuan Hu, Yiyan Ji, Xinlong Chen, Zihao Wang, Yang Shi, Yuanxing Zhang, Pengfei Wan, and Jiaheng Liu. CodeCap-Bench: Can Code Serve as a Good Video Caption? arXiv preprint arXiv:2610.37341, 2026. URL https://arxiv.org/abs/2610.37341.

\[294\] Dicong Qiu, Zhiyuan Xu, Yaosheng Liu, Feng Han, and Bo Ye. RenderBench: Benchmarking Render-to-Real Video Transfer with Reconstructed Digital Twins. arXiv preprint arXiv:2610.08684, 2026. URL https://arxiv.org/abs/2610.08684.

\[295\] Fengzhe Zhou, Jiannan Huang, Jialuo Li, Deva Ramanan, and Humphrey Shi. PAI-Bench: A Comprehensive Benchmark For Physical AI. In *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2026. URL https://arxiv.org/abs/2512.01989.

\[296\] Emanuele Bugliarello, Anurag Arnab, Roni Paiss, Christy Koh, Pieter-Jan Kindermans, and Cordelia Schmid. What Are You Doing? A Closer Look at Controllable Human Video Generation. In *IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, 2026. URL

https://arxiv.org/abs/2503.04666.

\[297\] Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, Yaohui Wang, Xinyuan Chen, Limin Wang, Dahua Lin, Yu Qiao, and Ziwei Liu. VBench: Comprehensive Benchmark Suite for Video Generative Models. In *IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024. URL

https://arxiv.org/abs/2311.17982.

\[298\] Dian Zheng, Ziqi Huang, Hongbo Liu, Kai Zou, Yinan He, Fan Zhang, Lulu Gu, Yuanhan Zhang, Jingwen He, Wei-Shi Zheng, Yu Qiao, and Ziwei Liu. VBench-2.0: Advancing Video Generation Benchmark Suite for Intrinsic Faithfulness. arXiv preprint arXiv:2503.21755, 2025. URL https://arxiv.org/abs/2503.21755.

\[299\] Haoyi Duan, Hong-Xing Yu, Sirui Chen, Li Fei-Fei, and Jiajun Wu. WorldScore: A Unified Evaluation Benchmark for World Generation. arXiv preprint arXiv:2504.00983, 2025. URL https://arxiv.org/abs/2504.00983.

\[300\] Dongyue Lu, Guian Fang, Hur Lim, Yonggang Wu, Yanrong Wang, Hongshan Chen, Shengju Qian, Yue Liao, Wei Chow, Lingdong Kong, Tianxin Huang, Yu Yang, Hongji Yang, Junchao Huang, Ao Liang, Yihao Wang, Zihan Wang, Rong Li, Hanlin Chen, Xin Wang, Wei Tsang Ooi, Mike Zheng Shou, and Shuicheng Yan. Orbia: Do Generated Videos Form a Consistent 3D World? arXiv preprint arXiv:2610.20693, 2026. URL https://arxiv.org/abs/2610.20693.

\[301\] Shuai Wang, Yaxin Feng, Xuekun Jiang, Shihan Tian, Ningyu Yan, Xing Shen, Chaoyang Lyu, Hui Wang, Yunsong Zhou, Hanqing Wang, Jiangmiao Pang, Yang Xiang, Xing Gao, Chunhua Shen, and Weinan Zhang. GAUGE: A Measurement-Grounded Benchmark for Physical Fidelity in Simulation Engines and Video World Models. arXiv preprint arXiv:2608.05948, 2026. URL https://arxiv.org/abs/2608.05948.

\[302\] Swarnim Jain and Shangzhe Wu. RigidBench: Evaluating Rigid-Body Physics in Video Generation Models. arXiv preprint arXiv:2608.15555, 2026. URL https://arxiv.org/abs/2608.15555.

\[303\] Kaining Ying, Hengrui Hu, Siyu Ren, Jiamu Li, Fengjiao Chen, Ziwen Wang, Xuezhi Cao, Xunliang Cai, and Henghui Ding. WBench: A Comprehensive Multi-turn Benchmark for Interactive Video World Model Evaluation. arXiv preprint arXiv:2605.25874, 2026. URL https://arxiv.org/abs/2605.25874.

\[304\] Xiaojie Xu, Zhengyuan Lin, Kang He, Yukang Feng, Xiaofeng Mao, Yuanyang Yin, Yongtao Ge, and Kaipeng Zhang. WorldMark: A Unified Benchmark Suite for Interactive Video World Models. arXiv preprint arXiv:2604.21686, 2026. URL https://arxiv.org/abs/2604.21686.

\[305\] Kaixin Ding, Xi Chen, Minghong Cai, Zhiyuan Xu, Yiyang Wang, Yuxiang Lu, Junyi Li, Shuyang Chen, Yuan Gao, Xin Tao, Pengfei Wan, and Hengshuang Zhao. PlayWorld: Benchmarking World Models with Agent Players over Long-Horizon Objectives. arXiv preprint arXiv:2608.13552, 2026. URL https://arxiv.org/abs/2608.13552.

\[306\] Yingmao Miao, Pengfei Zhang, Chaoran Xu, Meng Yu, Jing Tang, Xiangxiang Chu, Chao Shen, and Chenhao Lin. Do Video Generators Track the World Across Segments? A Benchmark and Method for World-State Reasoning in Video Continuation. arXiv preprint arXiv:2609.03673, 2026. URL https://arxiv.org/abs/2609.03673.

\[307\] Joonghyuk Shin, Yicong Hong, Jaesik Park, and Xun Huang. Can Video World Models Track Unobserved World States? arXiv preprint arXiv:2608.30692, 2026. URL https://arxiv.org/abs/2608.30692.

\[308\] Xinyu Fang, Yuchi Wang, Weihao Yu, Rongyao Fang, Zhaohai Li, Zhixun Li, Tiancheng Gu, Xilin Wei, Yuhang Zang, Hongsheng Li, Dahua Lin, Guofeng Zhang, Shuai Bai, Zhibo Yang, and Dayiheng Liu. BlenderWorld: Benchmarking Visual Agents for 3D Creation from Real-World References. arXiv preprint arXiv:2610.23986, 2026. URL https://arxiv.org/abs/2610.23986.

\[309\] Yiming Zhang, Jiarui Guo, Haojia Wei, Yifei Liu, Yifan Yang, Hongjie Zhang, Xue Yang, and Zhihang Zhong. FilmFlow: Agentic System for 3D Virtual Film Cinematography. arXiv preprint arXiv:2610.30753, 2026. URL https://arxiv.org/abs/2610.30753.

\[310\] Jihan Yang, Shusheng Yang, Anjali W. Gupta, Rilyn Han, Li Fei-Fei, and Saining Xie. Thinking in Space: How Multimodal Large Language Models See, Remember, and Recall Spaces. In *IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, 2025. URL https://arxiv.org/abs/2412.14171.

\[311\] Zhiqiu Lin, Siyuan Cen, Daniel Jiang, Jay Karhade, Hewei Wang, Chancharik Mitra, Tiffany Ling, Yuhan Huang, Sifan Liu, Mingyu Chen, Rushikesh Zawar, Xue Bai, Yilun Du, Chuang Gan, and Deva Ramanan. Towards Understanding Camera Motions in Any Video. In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2025. URL https://arxiv.org/abs/2504.15376.

\[312\] Xuyang Liu, Shihao Wang, Xinyu Wei, Minghan Li, Zeqing Wang, Zuhao Yang, Zichen Wen, and Lei Zhang. OmniCompass: A Holistic Benchmark for Omni-Modal Video Grounding and Understanding. arXiv preprint arXiv:2610.18829, 2026. URL https://arxiv.org/abs/2610.18829.

\[313\] Jay Zhangjie Wu, Guian Fang, Haoning Wu, Xintao Wang, Yixiao Ge, Xiaodong Cun, David Junhao Zhang, Jia-Wei Liu, Yuchao Gu, Rui Zhao, Weisi Lin, Wynne Hsu, Ying Shan, and Mike Zheng Shou. Towards A Better Metric for Text-to-Video Generation. arXiv preprint arXiv:2401.07781, 2024. URL https://arxiv.org/abs/2401.07781.

\[314\] Shengyi Wang, Niantong Li, Guangzheng Hu, Hong Qi, Fei Ding, Weixu Qiao, Jinlin Wang, Xiaotong Lv, Peng Han, Zimeng Li, Fanshu Ding, Yushu Wang, Han Wu, Jingjing Chen, Chongxiao Wang, Yanhao Wu, Chenglong Huang, Xiaoqian Zhu, Jie Tian, Hua Li, et al. FilmBench: A Film-Grade Benchmark for Cinematic Video Generation. arXiv preprint arXiv:2607.24241, 2026. URL https://arxiv.org/abs/2607.24241.

\[315\] Thomas Unterthiner, Sjoerd van Steenkiste, Karol Kurach, Raphael Marinier, Marcin Michalski, and Sylvain Gelly. Towards Accurate Generative Models of Video: A New Metric & Challenges. arXiv preprint arXiv:1812.01717, 2018. URL https://arxiv.org/abs/1812.01717.

\[316\] Haoning Wu, Erli Zhang, Liang Liao, Chaofeng Chen, Jingwen Hou, Annan Wang, Wenxiu Sun, Qiong Yan, and Weisi Lin. Exploring Video Quality Assessment on User Generated Contents from Aesthetic and Technical Perspectives. In *IEEE/CVF International Conference on Computer Vision (ICCV)*, 2023. URL https://arxiv.org/abs/2211.04894.

\[317\] Nikita Karaev, Iurii Makarov, Jianyuan Wang, Natalia Neverova, Andrea Vedaldi, and Christian Rupprecht. CoTracker3: Simpler and Better Point Tracking by Pseudo-Labelling Real Videos. In *IEEE/CVF* *International Conference on Computer Vision (ICCV)*, 2025. URL https://arxiv.org/abs/2410.11831.

\[318\] Lei Wang, YuXin Song, Ge Wu, Haocheng Feng, Hang Zhou, Jingdong Wang, Yaxing Wang, and Jian Yang. RefAlign: Representation Alignment for Reference-to-Video Generation. In *European Conference on* *Computer Vision (ECCV)*, 2026. URL https://arxiv.org/abs/2603.25743.

\[319\] Zachary Teed and Jia Deng. RAFT: Recurrent All-Pairs Field Transforms for Optical Flow. In *European* *Conference on Computer Vision (ECCV)*, 2020. URL https://arxiv.org/abs/2003.12039.

\[320\] Richard Zhang, Phillip Isola, Alexei A. Efros, Eli Shechtman, and Oliver Wang. The Unreasonable

Effectiveness of Deep Features as a Perceptual Metric. In *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, 2018. URL https://arxiv.org/abs/1801.03924.

\[321\] Rajit Rajpal, Shahbuland Matiana, Liew Wei Pyn, Anmol Agarwal, Ryan Craig, Andrew Lapp, Mithun Hunsur, Sami BuGhanem, Scottie Fox, Aaron Sanders, Carson Poole, Irene Park, Dave Rossi, Spencer Frazier, and Louis Castricato. Waypoint-1.5: A Real-Time Video World Model for Consumer Hardware. arXiv preprint arXiv:2609.37107, 2026. URL https://arxiv.org/abs/2609.37107.

\[322\] Thaddäus Wiedemer, Yuxuan Li, Paul Vicol, Shixiang Shane Gu, Nick Matarese, Kevin Swersky, Been Kim, Priyank Jaini, and Robert Geirhos. Video models are zero-shot learners and reasoners. arXiv preprint arXiv:2509.20328, 2025. URL https://arxiv.org/abs/2509.20328.

\[323\] Yifan Li, Yukai Gu, Yingqian Min, Zikang Liu, Yifan Du, Kun Zhou, Min Yang, Wayne Xin Zhao, and Minghui Qiu. Beyond the Last Frame: Process-aware Evaluation for Generative Video Reasoning. arXiv preprint arXiv:2512.24952, 2025. URL https://arxiv.org/abs/2512.24952.

\[324\] Jingqi Tong, Yurong Mou, Hangcheng Li, Mingzhe Li, Yongzhuo Yang, Ming Zhang, Qiguang Chen, Tianyi Liang, Xiaomeng Hu, Yining Zheng, Xinchi Chen, Jun Zhao, Xuanjing Huang, and Xipeng Qiu. Thinking with Video: Video Generation as a Promising Multimodal Reasoning Paradigm. arXiv preprint arXiv:2511.04570, 2025. URL https://arxiv.org/abs/2511.04570.

\[325\] Kexu Cheng, Zicheng Liu, Mingju Gao, Chunhe Song, and Hao Tang. PhysRAG: Enhancing Physics-Awareness in Video Generation via Retrieval-Augmented Generation. In *European Conference on* *Computer Vision (ECCV)*, 2026. URL https://arxiv.org/abs/2606.26916.

\[326\] Xiangdong Zhang, Jiaqi Liao, Shaofeng Zhang, Fanqing Meng, Xiangpeng Wan, Junchi Yan, and Yu Cheng. VideoREPA: Learning Physics for Video Generation through Relational Alignment with Foundation Models. arXiv preprint arXiv:2505.23656, 2025. URL https://arxiv.org/abs/2505.23656v1.

\[327\] Yuhan Li, Shuran Zhang, Haixin Tian, Baonuo Rao, Weipeng Li, Yujia Hou, Zhenyu Wang, Zijun Wang, Luoyang Lin, Lijing Luo, Jiehui Huang, Kaiyuan Yang, Jingbin Tan, Panwen Hu, and Xiaodan Liang. PhysResponse: Probing the Physics of Video Generation with Controlled Interventions. arXiv preprint arXiv:2611.24419, 2026. URL https://arxiv.org/abs/2611.24419.

\[328\] Geigh Zollicoffer, Minh Vu, Rajiv Ranasinghe, and Manish Bhattarai. One Model, Two Physical Stories: Auditing Misalignment in Multi-Modal World Modeling. arXiv preprint arXiv:2609.14833, 2026. URL https://arxiv.org/abs/2609.14833.

\[329\] Yiheng Lyu, Xueying Jiang, Wenhao Li, Shijian Lu, and Gongjie Zhang. CodeActionBench: Evaluating Agentic Code-as-Policy for Embodied Manipulation. arXiv preprint arXiv:2609.33807, 2026. URL https://arxiv.org/abs/2609.33807.

\[330\] Lin Geng Foo, Mark He Huang, Alexandros Lattas, Stylianos Moschoglou, Thabo Beeler, and Christian Theobalt. Physical Simulator In-the-Loop Video Generation. arXiv preprint arXiv:2603.06408, 2026. URL https://arxiv.org/abs/2603.06408v1. Accepted to CVPR 2026.

\[331\] Zhuoyang Liu, Dantong Niu, Botong Zhang, Boning Shao, Jing Wang, Ruijie Zheng, Yuvan Sharma, Runyu Lu, Jiaming Liu, Renrui Zhang, Roei Herzig, Yutong Bai, Ken Goldberg, Danfei Xu, Yuke Zhu, Guanzhi Wang, Linxi "Jim" Fan, and Trevor Darrell. Agentic World Action Models. arXiv preprint arXiv:2610.30136, 2026. URL https://arxiv.org/abs/2610.30136v1.

\[332\] Xindi Yang, Baolu Li, Liam Lee, Zhenfei Yin, Songxin Zhang, Zhuoyang Song, Xu Jia, Jianfei Cai, Tien-Tsin Wong, Bingyi Jing, and Mengyue Yang. Oneira: From Open-Ended Generation to Open-World Interaction in Video World Models. arXiv preprint arXiv:2610.01614, 2026. URL https://arxiv.org/abs/2610.01614v1.

\[333\] Yuxuan Chen, Xiaojie Li, Hao Chen, Juncheng Ma, Kewei Zhang, Zhongjing Du, Guoqiang Wei, Fangfang Wang, Zhen Dong, Zhiyang Dou, Liming Zhao, Yan Zeng, Jianwei Zhang, and Daquan Zhou. PhysLoop: Harnessing LLMs’ Physics Awareness for Self-Improving Video Generation Models. arXiv preprint arXiv:2611.16748, 2026. URL https://arxiv.org/abs/2611.16748v2.

\[334\] Robert Geirhos, Yuxuan Li, Thaddäus Wiedemer, Neha Kalibhat, Zi Wang, Mani Malek, Oyvind Tafjord, Kevin Swersky, Been Kim, and Priyank Jaini. Visual prompt engineering for video models. arXiv preprint arXiv:2607.25537, 2026. URL https://arxiv.org/abs/2607.25537.

\[335\] Qirui Li, Jinkun Hao, Yibo Li, Ran Yi, Paul L. Rosin, and Yu-Kun Lai. PhysAgent: Reflective Agentic Physics Control for Physically Plausible Video Generation. arXiv preprint arXiv:2607.16355, 2026. URL https://arxiv.org/abs/2607.16355.

\[336\] Jian Xu. Don’t Read the Log: Execution Traces Contaminate Verifiers in Video-Generation Agents. arXiv preprint arXiv:2609.28564, 2026. URL https://arxiv.org/abs/2609.28564.

\[337\] Ziqi Ma, Mengzhan Liufu, and Georgia Gkioxari. Out of Sight, Out of Mind? Evaluating State Evolution in Video World Models. arXiv preprint arXiv:2603.13215, 2026. URL https://arxiv.org/abs/2603.13215.

\[338\] Yuxue Yang, Shuyao Shang, Jiahe Wang, Zitong Zhou, Liang Tan, Junhan Zeng, Ruizhi Li, Junyan Li, Yu Liu, Xiao Yang, Yong Li, Jun Zhu, Hongsheng Li, Tieniu Tan, Lue Fan, and Zhaoxiang Zhang. WorldExam: Benchmarking World Models from Apparent Appearance to Inherent Reactivity. arXiv

preprint arXiv:2608.02603, 2026. URL https://arxiv.org/abs/2608.02603.

\[339\] Souraja Kundu, Aditya Gupta, Joel Julin, Yizhou Zhao, Liuyue Xie, and Laszlo A. Jeni. PhySimCode: A Benchmark and Evaluation Method for Physics Video to Code Generation. arXiv preprint arXiv:2610.15722, 2026. URL https://arxiv.org/abs/2610.15722.

\[340\] OpenSenseNova. SenseNova 6.8 Code2Video: A first step toward code-driven video creation with small open models. GitHub repository and Hugging Face model card, 2026. URL https://github.com/OpenSenseNova/SenseNova-6.8-Code2Video. Repository created October 24, 2026; accessed November 22, 2026.

\[341\] Anthropic. Introducing Claude Fable 5.2 and Claude Mythos 5.2. Anthropic announcement, 2026. URL

https://www.anthropic.com/claude-fable-and-mythos-5-2. November 9, 2026; accessed November 23, 2026.

\[342\] John Tan. Fable 5.2 built a browser shooter in a few hours. NativeFirst technical inspection, 2026. URL

https://nativefirst.ai/blog/fable-52-browser-shooter/. November 11, 2026; accessed November 23, 2026.

\[343\] Wenbo Zhang, Kaixuan Wang, Yutao Ouyang, Xiaoyu Huang, Liyang Li, Kailun Su, Weiyang Jin, Wenhao Chai, Haotian Liang, Zhiyang Dou, Yue Chen, and Tianxing Chen. An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond. arXiv preprint arXiv:2609.24170, 2026. URL https://arxiv.org/abs/2609.24170.

\[344\] Mecka. Fable 5.2 in the WetLabs benchmark. Mecka technical blog, 2026. URL

https://www.mecka.ai/blog/wetlab-fable52. November 2026; accessed November 23, 2026.

\[345\] Haonan Zhao, Yiting Wang, Jingkun Chen, Valentina Donzella, Thomas Bashford-Rogers, and Kurt Debattista. DriveCtrl: Conditioned Sim-to-Real Driving Video Generation. arXiv preprint arXiv:2605.15116, 2026. URL https://arxiv.org/abs/2605.15116.

\[346\] Andreas Blattmann, Tim Dockhorn, Sumith Kulal, Daniel Mendelevitch, Maciej Kilian, Dominik Lorenz, Yam Levi, Zion English, Vikram Voleti, Adam Letts, Varun Jampani, and Robin Rombach. Stable Video Diffusion: Scaling Latent Video Diffusion Models to Large Datasets. arXiv preprint arXiv:2311.15127, 2023. URL https://arxiv.org/abs/2311.15127.

\[347\] Zixin Guo, Yehonathan Litman, Yifeng He, John Miller, Chuhan Chen, and Deva Ramanan. LightCrafter: PBR-Conditioned Video Diffusion Refinement for Controllable and Consistent Relighting. arXiv preprint arXiv:2607.08016, 2026. URL https://arxiv.org/abs/2607.08016.

\[348\] Yong Zhong, Zhuoyi Yang, Jiayan Teng, Xiaotao Gu, and Chongxuan Li. Concat-ID: Towards Universal Identity-Preserving Video Synthesis. arXiv preprint arXiv:2503.14151, 2025. URL https://arxiv.org/abs/2503.14151.

## A

## Detailed Comparison Records

Tables 16–18 supplement the compact main-text tables with the backbone inventory across tier-3 renderers,

detailed causal training and runtime recipes, and broader within-paper conditioning ablations.

**Table 16. Base video backbones across surveyed tier-3 renderers.** Two open families (Wan and MiniMax-

H3) anchor the majority of recent systems, and the injection pathway each family exposes natively strongly shapes

how downstream renderers condition on structure (Section 5.1). UND/GEN = understanding/generation.

## Backbone Native conditioning interface

**Surveyed tier-3 renderers**

ControlHair \[69\], VerseCrafter \[70\], Coarse-to-Real \[236\], RealWonder \[74\], RealMaster \[237\], Gen. World Renderer \[72\], DriveCtrl \[345\], ProxyUp \[238\], AlayaRenderer-Flash \[75\], Closing the Loop \[246\], DAR \[2\], RGBX-Next \[95\], Magpie \[210\], Proxy2World \[93\], GenCine \[91\], EdenLive \[96\], Matrix-Game 4.0 \[7\], NeuralSRender \[31\], DeXplicit \[183\] (VACE / Causal-rCM), BoxWorld \[8\] (via LongLive \[84\]), Wizard \[97\], Fight World Model \[34\], GSExplorer \[102\], GameWM (5B/14B) \[9\], ContextRenderer (5B/14B) \[10\], MemoRenderer (1.3B) \[11\]

MiniMax-H3 (33B) \[57\] Unified Ref2VA sequence; H3 ControlNet-Union / LoRA adapters

Wan family \[181\] Control latents in Fun-Control \[182\]; VACE context blocks \[67\]; camera adapters

Code World Model \[3\], Streaming CWM \[101\], LynnReal-Omni \[260\], CoDeR \[5\], WorldWeave \[94\], Code Video Model \[38\], Stateful Harness \[98\], SolarRenderer \[14\], AnyGameRenderer \[37\], UniWorld \[239\], Video-Coder \[90\], StreamRender-H3 \[36\], CoCode-World \[13\], GameWM (33B) \[9\], Code World Model 2.0 \[6\], ContextRenderer (33B) \[10\], Eidetic CWM \[266\]

Cosmos family \[68, 89\] Modality-specific control branches; UND/GEN sequence towers

Cosmos-Transfer1 \[68\], AgentGarten \[99\], BodyBridge \[92\], M2R

(Cosmos3-Nano, 8B) \[12\]

CogVideoX / SVD / SD

\[346\]

Latent channel concat.,

ControlNet, or hybrid

self-attention

Diffusion as Shader \[65\], LightCrafter \[347\] (CogVideoX);

DiffusionRenderer \[66\] (SVD); X2Video \[118\], FrameDiffuser \[73\] (SD)

LingBot-World \[86\] Dedicated camera conditioning Programmable World Model \[4\] branch

![Table 17](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/table-01.png)

**Table 17. Detailed architecture and training recipes** across causal, sequential, and learned-state renderers

(corresponding to Table 12, whose abbreviations apply here). bd. = bidirectional; CD = consistency distillation;

MFD = Mean Flow Distillation; VDN = Video DeltaNet; RRE = Relative Ray Encoding; UND/GEN =

understanding/generation towers; H+C = clean history and current proxy; NR = not reported in primary sources.

**System** **Conditioning & align.** **Trainable params.** **Causal conversion** **Few-step distillation** **Memory & codec**

Code World Rank-128 LoRA, H3 Ref2VA; 11 proxy

Model \[3\] frames to MLLM 50 blocks

None (124-frame None (20 Euler steps) First-frame anchor

win., 34 overlap) per win.; full VAE

(≈596M)

FrameDiffuser ControlNet (10 ch.) ControlNet; Frame-AR; 50% None (10 DPM-Solver steps) Previous frame +

\[73\] + ControlLoRA ControlLoRA r64 self-conditioning irradiance

RealWonder \[74\] Sim. optical flow + LoRA on Wan2.1 Autoregressive Distribution matching to 4 First frame + coarse RGB concat. rollout steps reconstructed 3D sim.

AlayaRenderer- G-buffer latents at

Flash \[75\] widened patch embed

Guidance →prog. (32→4) → Full DiT + tiny Chunk-AR w/ 3-tier history + codecs tiered history MFD + GAN anchor; tiny codecs Engine depth via

Closing the Loop

\[246\] VACE + camera poses

None

(training-free on

causal VACE)

Base: causal Base: Self-Forcing DMD Pose-retrieved KV Wan-VACE + depth reprojection bias

Magpie \[210\] White-box via history cross-attention

Chunk-wise AR (5 Pyramid distill to 3 steps + Anchor + NR latents) SF FOV-retrieved + recent; LightTAE

Programmable Copied-block

WM \[4\] ControlNet; ID/sem./dir.

Control branch + Chunk-AR, bidir. in chunk

cross-chunk

Multi-scale hist. +

NR spatial memory

AgentGarten \[99\] Seq. concat.; shared GEN tower Two-copy parallel Adversarial Forcing (DMD + 49-frame KV RoPE; zero-init (UND frozen) teacher forcing replay + R1/R2) window; tiny decoder

EdenLive \[96\] Fine-tuned DINOv3 Generator (5B / Two-copy TF, Self-Forcing DMD w/ Sink + rolling KV; ch. concat. 14B) bounded context rollout–replay (4 steps) RoPE shift; LightTAE

SolarRenderer Structural latents at

(causal) \[14\] video RoPE; untyped

TF; ≤5-latent Structure-guided DM (w=1.5, Fixed-window KV; blocks see 5 prior 4 steps) training-free streaming H3 VAE 148-ch. patch

Matrix-Game 4.0

\[7\] concat.; dyn. captions

Control LoRA

r384 + causal

LoRA

Full 5B model Causal Forcing++ Causal CD + asymmetric 3 pose-retrieved +

per game stage 1 DMD (1–2 steps) 20 chunks; TAEHV

![Table 18](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/table-02.png)

**Table 18. Broader within-paper comparisons of structural and reference conditioning.** The setting,

intervention, observation, and reported takeaway are recorded for each study.

## Study Setting Ablated factor

## Reported result Takeaway

In-context ≳

SolarRenderer \[14\] MiniMax-H3 33B; Native reference pathway Auto. control 48.0 vs. 46.8; stability 91.6

mixed proxies vs. ControlNet branch vs. 90.5; quality 59.6 vs. 60.2 branch

SolarRenderer Same (half res.) Shared vs. separate RoPE; Shared RoPE 46.6 vs. 46.4; full res. Aligned RoPE & full vs. half proxy res. control 48.0 vs. 46.6 res. help

DAR \[2\] Wan2.2-Fun-5B; Tracking + world position Replacing world position with depth animated mesh vs. camera-space depth drops PSNR by 1.26–1.55 dB across checkpoints

BodyBridge \[92\] Cosmos; CARLA Canonical SMPL pedestrians correspondence vs. depth / normal maps

World coords \>

depth

Body corr. \>

+22% near-range PCK@0.5 over depth;

−18% body flips vs. normal maps depth/normals

Magpie \[210\] Wan2.2-5B; X-attn. preferred Embed suppresses detail; AdaLN breaks Latent embed vs. AdaLN vs. white-box RGB history cross-attention chunk seams; cross-attention adopted

Addition ≳

Coarse-to-Real Wan 14B; DINOv3 Element-wise addition vs. Addition matches or outperforms

\[236\] features multi-head cross-attention cross-attention at lower cost x-attn. Seq. \> ch.

RGBX-Next \[95\] Wan2.1; G-buffers Typed frame-wise seq. Higher generality, visual quality, and concat. vs. channel concat. faster convergence for sequence concat. concat.

BoxWorld \[8\] LongLive; 2D boxes Spatial box mask & entity attributes vs. unmasked / generic

Masks & ID text

Mask: mIoU 0.572 vs. 0.291 (FVD 62 vs.

79); attributes: 0.572 vs. 0.323 vital

EdenLive \[96\] Wan 5B; mixed Fine-tuned vs. frozen Task-tuned Lower camera rotation error and cleaner proxies proxy-to-detail transfer encoder helps pretrained DINOv3 encoder

## B

## Master Table

Table 19 consolidates the systems surveyed across tiers 1–3 under a shared comparison schema: what

content decisions occur upstream, what conditioning signals enter the video model, which component

holds persistent state, how conditions are injected, what training data are used, and whether generation

runs at interactive rates. The 54 tier-3 systems split into 27 clip-level systems at tier 3a and 27 streamed

or stateful systems at tier 3b, and the table ends with 18 representative reference systems from tiers 1–2.

**Table 19. Master comparison table across surveyed generative renderers and reference-conditioned**

**systems. RT** reports whether interactive-rate throughput is achieved, which is orthogonal to the split between

tiers 3a and 3b (Section 2.3): *Stream var.* and *Causal var.* (under tier 3a) denote pre-fixed clip renderers that

also report a secondary tier 3b streaming or causal variant; *Flash var.* (under tier 3b) denotes a distilled low-step

variant; NR = undisclosed or not reported in primary sources. SF = Self Forcing; DVA/ACG = drift-adaptive

value amplification / anchor contrast guidance; DUV = packed depth–semantics video; VDA = Video Depth

Anything; VRU = vulnerable road user.

## System Settled upstream Renderer inputs

## State owner Injection Training data RT

**Tier 3a: Externally constructed structure, fixed per clip before sampling (27 systems)**

Diffusion as Shader

✗

Channel concat. \<10k synthetic

3D mesh, motion, 3D point-tracking 3D scene /

camera video, first frame mesh + real clips

\[65\]

✗

DiffusionRenderer \[66\] Geometry, PBR 5 G-buffers, env. map Scene Concat. + light Synthetic + materials, light renderer x-attn. auto-labeled real

✗

Cosmos-Transfer1 \[68\] Segmentation, Multimodal control Simulator / Modality Large-scale depth, edges videos, text workflow branches video + sim. pairs

✗

ControlHair \[69\] Strand physics, Simulated hair maps, Blender Conv. + DiT 10k curated hair wind, motion portrait physics LoRA clips

✗

X2Video \[118\] Geometry, PBR 5 intrinsic channels, 3D interior Input fusion + InteriorVideo + intrinsics, light ref. image, text scene hybrid attn. InteriorNet

✗

VerseCrafter \[70\] Static cloud + Rendered 4D control 4D world GeoAdapter VerseControl4D 3DGS paths maps, text scaffold branch (35k real)

Coarse-to-Real \[236\] Urban layout, Coarse CG as trajectories DINOv3 features, text

✗

Crowd / Additive 240k real + 1.3k

traffic sim. features synth. pairs

✗

RealMaster \[237\] Scene geometry, Engine RGB render, 3D engine IC-LoRA token Anchordynamics, IDs text (GTA V) concat. propagated VACE pairs

Gen. World Renderer

✗

Geometry, surface 5 G-buffers, text Game Channel concat. 4M AAA game

materials engine frames

\[72\]

✗

DriveCtrl \[345\] Road layout, agent Simulator depth, Driving Dual-noise Cityscapes + dynamics style ref., text simulator Fun-Control Waymo depth pairs

✗

ProxyUp \[238\] Foreground physics Coarse proxy RGB + Physics sim. Training-free None (frozen / motion fg. mask, text / clip inv. Wan2.2)

✗

LightCrafter \[347\] Relit PBR proxy PBR Proxy latent Synthetic pairs Relit PBR geometry & light video, text renderer fusion + unpaired real

VideoCoCo \[45\] Physics-consistent Blender clay draft Coding 3D scene video, text agent (Blender)

✗

Draft video VideoCoCo-3K

editor paired clips

✗

DAR \[2\] Animated mesh, Neural 4D G-buffer, 4D mesh Widened cam. Synthetic + 4D camera path Plücker rays, ref. scene dynamic scenes branch + LoRA

RGBX-Next \[95\] Geometry, materials,

G-buffers, irradiance, Renderer Typed seq. Real videos w/ Stream

text concat. est. G-buffers var.

irradiance

Code World Model \[3\] World state, rules, Coding Depth + semantic-ID camera proxy, anchor, text agent + code

✗

H3 ref. + LoRA GTA V pairs (9.4k clips)

✗

WorldWeave \[94\] Metric terrain, Versioned Depth adapter Read-only world Queried metric depth placed 3D assets + mask, style ref. 3D world (H3) queries

✗

Proxy2World \[93\] Coarse layout, 3D scene Hybrid early Posed RGB-D Proxy depth, camera, camera path first frame editor denoising (no proxy pairs)

GenCine \[91\] 3D handles, camera Handle ID + 3D trajectory world-pos. maps, image

Code Video Model

Layout, motion, Three.js proxy video, Agent H3 early-step

physics, camera ref. image program (25%), training-free

\[38\]

BodyBridge \[92\] Road geometry + Depth + SMPL articulated VRUs correspondence + masks

✗

3D scene Guidance 45k real + 5k

scaffold synthetic clips branch + LoRA

✗

None (frozen

MiniMax-H3)

✗

CARLA Cosmos body 1.65k

simulator branch CARLA-HABIT clips

SolarRenderer \[14\] Layout, geometry, Any structural video, Engine or H3 ref. + r384 136k aligned Causal bodies, camera optional 1st frame agent LoRA clips (8 sources) var.

NeuralSRender \[31\] 5 G-buffers, Driving Projector + GenReal synth. Driving geometry & materials weather/time text simulator 2-stage LoRA + est. real

AnyGameRenderer

✗

✗

Entities, layout, Crude gameplay Agent-made H3 ref. + LoRA 10k pairs (38

game timing RGB, style ref., text game agent games + UE)

\[37\]

✗

Video-Coder \[90\] Blender white-box RL coding Frozen H3 ref. SFT-6k + RL-2k Multi-turn 3D scene & motion draft video, text agent pathway (agent side)

CoCode-World \[13\] Shared 3D scene, 2-player cams. & IDs

Paired 3D proxy Shared map 7,846 2-player H3 2-view ref. + + engine LoRA GTA V clips

videos, joint ref., text

✗

## System Settled upstream Renderer inputs

Eidetic CWM \[266\] Static code scene, Gray proxy + 3DGS camera route appearance render, recent frames, text

## State owner Injection Training data RT

✗

NR

Code state

+ 3DGS memory

H3 ref. blocks +

LoRA

**Tier 3b: Externally constructed structure, streamed or updated across stateful turns (27 systems)**

FrameDiffuser \[73\] Geometry, 9 G-buffer ch. + materials, lighting irradiance, prev. frame

✗

(≈1 FPS)

Game ControlNet + UE5

engine LoRA per-environment captures

✓

(13 FPS)

RealWonder \[74\] 3D forces, Sim. optical flow + Physics Flow concat. + Distilled rigid/fluid physics coarse RGB, image simulator LoRA flow-conditioned data

AlayaRenderer-Flash

Geometry, PBR 5 G-buffers, Game /

materials switchable prompt physics engine

\[75\]

Closing the Loop \[246\] Scene geometry, Engine depth, camera poses camera poses, KV loop

✓

(32 FPS)

Channel concat. Wukong + SuperTuxKart captures

✓

3D engine Causal VACE + None attn. bias (training-free on SF base)

✓(1.55 s)

Magpie \[210\] Layout, rules, state, UE game History x-attn. 300 h human UE White-box RGB, init. motion frame + prompt engine sessions

Programmable WM

Entities, states, ID / sem. / dir.

rules, camera maps, cam., 1st frame

\[4\]

LynnReal-Omni \[260\] Scene renders, Typed 3D renders, multimodal refs. image/audio refs., text

CoDeR \[5\] Executable world White-box Canny + 5-role rules & multi-agent depth, text, reg. obs. coding agents

✗

Spatial Cyberpunk,

ControlNet Forza, GTA V

Agent-

coded

engine

Flash var.

Agentic Typed H3 Curated

workflow sequence multi-shot corpus

✗

ControlNet + Visual Cue

LoRA (H3) Hacking synth. tuples

✓

(\>35 FPS)

AgentGarten \[99\] Scene program, Depth or normals, Simulators / In-context seq. Simulated + interactive state ref. frame, text code concat. augmented est. video

EdenLive \[96\] Game state, layout, Proxy as DINOv3 live events features, 1st frame, text

Mallea \[100\] Object rules, edits, White-box + user steering depth/edges, obj. tex. mem.

✓

(74 FPS)

Upstream Feature ch. Paired +

program concat. self-paired video

✗

Coding

agent

Agent-

NR constructed episodes

✗

Stateful Harness \[98\] Hidden state, 3D preview clip, 1st Rule Frozen H3 None (frozen combat/quest rules frame, compiled text harness video ref. MiniMax-H3)

✓ (83 FPS) Hand actions →

DeXplicit \[183\] Projected 3D point Learned 3D Scaffold fusion HOT3D, metric 3D state scaffold, history dynamics (2-step) OakInk2, PhysTwin

Matrix-Game 4.0 \[7\] Rules, state, layout, Low-poly RGB, dyn. UE5 game 148-ch. patch 1,712 h paired motion, cam. engine concat. UE5 captures caption, mem. frames

UniWorld \[239\] Rolling depth Windowed depth trajectory, edits latents, ref. image, text

✓

✓

(14+ FPS)

Simulator / H3 ControlNet- Sim. +

depth state Union VDA-annotated long clips

✓

(21 FPS)

BoxWorld \[8\] Object boxes, Per-frame 2D boxes Coding- Box-masked VideoGen-1M, attributes, status + status tokens, text x-attn. 4DNeX, 4k agent engine gameplay

✓

Wizard \[97\] Height/slot/depth Agentic Concat. + ref. 50.3 h Elden Geometry, skeletons,

combat state proxy, char. refs. framework + masks Ring, UE, WildWorld

Fight World Model

(20 FPS)

✗

Hit resolution, HP, Fighter boxes, action Fighting- Gated token FightWorld

skill windows stripes, HP, refs. concat. Corpus (187 game engine chars.)

\[34\]

GSExplorer \[102\] Persistent SLAM-updated 3DGS

3DGS multimodal

renders + relative

rays

PlayGen2 \[103\] Occupancy grid + Projected depth, entity 3D states semantics, 4 RGB frames

StreamRender-H3 \[36\] Track map, physics, 13-class semantic racing rules stream, ref., narration

Streaming CWM \[101\] Driving state, CWM layout, camera depth+semantic proxy, 1st frame

GameWM \[9\] Rules, state, layout, DUV, depth, sem., hit timing capsule, sheet, 1st frame

Code World Model

2.0 \[6\]

Scene state,

multi-gran. motion,

cam.

Coarse/fine proxies, Upstream

1st frame, text engine / code

ContextRenderer \[10\] Game state, interactions, style shifts

Multi-format proxy,

dyn. text, subject

refs.

M2R \[12\] Meshes, object Flat-shaded mesh poses, agent boxes proxy, 1st frame, text, keys

✗

3DGS-

SLAM

backend

Adapter + ray 293k

branch degraded-3DGS pairs

✗

(6.2 FPS)

Learned

explicit

state

Scene/history Doom state-

x-attn. observation rollouts

✓(8×

GB200)

Code game H3 ref. + DMD 10k

engine H3-generated racing clips

✗(5.1 s)

CARLA / H3 ref. + LoRA 342 CARLA

code state clips (3.7 h)

✓(13–

18 FPS)

GameWM- H3 ref. / prefix Game buffers +

engine + LoRA screen rec. + sheets

✓

(18 FPS)

![Equation 40](assets/video-models-as-generative-renderers-foundations-interfaces-systems-and-beyond-3c16da16/eq-40.png)

H3 ref. +

ProForcing multi-gran. game + public

✗

Interactive Shared-RoPE WorldPrism (20k seq. (H3/Wan) clips, 11

game engine formats)

✓

(41 FPS)

≈200k UE

episodes

(Isekai3D)

Explicit Additive proxy

mesh world embed. + surface KV memory

## System Settled upstream Renderer inputs

Normal, instance,

world/canon. coord.

maps, 1st frame, text

MemoRenderer \[11\] Scene state, geometry, instance identity

## State owner Injection Training data RT

✓

(26 FPS)

20k UE/Blender

paired clips

Code-driven Ch. concat. +

engine instance KV bank (geom. retrieval)

**Tiers 1–2: Subject and multimodal reference conditioning (18 representative systems)**

CustomCrafter \[47\] Subject identity Subject photos, (T1) prompt

ConsisID \[48\] Human facial Face reference + identity (T1) keypoints, prompt

PersonalVideo \[123\] Human identity ID portrait(s), (T1) prompt

DreamVideo-2 \[124\] Subject + box Subject image, 2D trajectory (T1/T2) box masks, prompt

Movie Weaver \[126\] Multi-concept cast Face/body/animal (T2) refs., anchored text

Reference images,

prompt

Phantom \[49\] Single/multisubject look (T1/T2)

CINEMA \[130\] Multi-subject cast 1–6 RGBA entity & roles (T2) images, prompt

Concat-ID \[348\] Single/multi- VAE-encoded face identity (T1/T2) images, prompt

SkyReels-A2 \[50\] Characters, props, Multi-element bg. (T2) images, prompt

HunyuanCustom \[51\] Subject + audio/video cues (T2)

Ref. images, audio,

driving video, text

MAGREF \[129\] Multi-subject Region-masked appearance (T2) subject refs., prompt

TalkingMachines \[204\] Live dialogue audio Portrait image, (T2) streaming speech audio

✗

– Staged subject 20-subject LoRA DreamBooth + LAION

✗

– Low/high-freq. Curated adapters human-centric video

✗

– Late-step ID Filtered adapter portrait-video pairs

✗

– Box-masked ref. Segmented attn. subject-motion clips

✗

– Concept anchor 100k+ tokens multi-entity clips

✗

– MMDiT Cross-modal window concat. text-image-video

✗

– MLLM-guided 1.46M conditioning multi-reference clips

✗

– 3D self-attn. Cross-video seq. concat. paired faces

✗

– Joint image-text embed.

Curated

element-video

triplets

✗

– LLaVA + AudioNet + patch

Multimodal

customized

corpus

✗

– Masked ch. 4-stage concat. cross-paired video

✓

Upstream Local-window Distilled causal

audio LLM audio x-attn. avatar corpus

✗

OmniHuman-1.5 \[27\] Script & gesture Portrait, speech MLLM plan (T2) audio, MLLM plan cognitive planner

MMDiT

audio/ref.

branches

Multi-stage

avatar video

corpus

✗

Kling-Avatar \[28\] Multimodal shot Portrait, Whisper MLLM Audio x-attn. + Multi-resolution blueprint (T2) audio, blueprint director blueprint avatar corpus

BindWeave \[131\] Subjects, roles, Subject images, relations (T2) relational prompt

Kaleido \[132\] Multi-subject Multiple subject appearance (T2) images, prompt

Kling-Omni \[54\] Multimodal context Text, images, video

(T2) references

Custom Forcing \[125\] Streaming subject 5 subject anchor identity (T1) images, prompt

✗

Qwen2.5-VL →

– Augmented DiT MLP cross-paired refs.

✗

– 2.5M Reference RoPE (R-RoPE) cross-paired S2V clips

✗

– Shifted-window Proprietary

asym. attn. omni-modal corpus

✓

– None Persistent KV + DVA/ACG (training-free on Rolling Forcing)

## C

## Recurring Anti-Overreach Remedies Across Tiers

Table 20 groups five remedies that recur independently at tiers 1–2 and tier 3 to keep conditions from

spilling into unintended factors (Section 2.5 and Chapter 5).

**Table 20. Five anti-overreach remedies recurring independently at tiers 1–2 and tier 3.** No published

study compares a remedy’s tiers 1–2 and tier 3 variants under a shared protocol. VRU = vulnerable road user.

**Remedy family** **Tiers 1–2: Subject & multimodal references** **Tier 3: Externally constructed structure**

Stagger conditions CustomCrafter sets subject LoRA weight to 0.4

across noise steps for the first 5 steps and 0.8 thereafter \[47\]; PersonalVideo injects ID only in the final 25% of steps \[123\]

Code Video Model supplies proxy tokens only in the first 25% of steps \[38\]; BoxWorld enables box grounding at noise \> 0.8 \[8\]; DriveCtrl splits high/low-noise adapters \[345\]

Use appearance- RefAlign aligns reference features to DINOv3;

insensitive features dropping alignment lowers overall score (55.73%→49.93%) while inflating copy-paste face similarity (53.15%→68.45%) \[318\]

Bind conditions DreamVideo-2 restricts reference attention using

spatially via masks 2D box masks \[124\]; MAGREF combines region masks with channel concatenation \[129\]

Coarse-to-Real conditions on DINOv3 features of coarse

CG \[236\]; EdenLive fine-tunes DINOv3 to strip white-box

shading while preserving geometry \[96\]

Wizard restricts character references to expanded (+25%) skeleton masks \[97\]; BoxWorld masks cross-attention per 2D box \[8\]; BodyBridge masks VRU regions \[92\]

Break trivial Phantom-Data pairs subjects across contexts (Reward-TA 2.074→3.827; GPT-4o ID

same-clip pairing 2.481→3.041) \[128\]; Concat-ID and Kaleido use cross-video pairs \[132, 348\]

AgentGarten perturbs estimated depth/normals (dropout, warps, noise) \[99\]; EdenLive self-pairs appearance-perturbed clips \[96\]; GSExplorer synthesizes degraded 3DGS renders \[102\]

Specify roles via Movie Weaver binds concept embeddings to

text or position anchored prompts (human ID separation 42.9%→99.3%) \[126\]; Kaleido assigns Reference RoPE \[132\]

SolarRenderer pairs untyped proxies with explicit text

retention/exclusion rules \[14\]; RGBX-Next attaches QK

modality-type embeddings \[95\]

## Footnotes

1Code2Video \[136\] pioneered code-centric educational video, and SenseNova 6.8 releases an open 27B model \[340\]; unlike Coda-DaVinci \[218\] (proxies for a video model), these and Code2Video-Compass \[139\] render frames directly.
