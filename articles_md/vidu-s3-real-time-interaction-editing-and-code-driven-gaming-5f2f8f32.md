---
title: "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.05429"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:51:37+00:00"
tags: []
---

# Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming

_Original: https://arxiv.org/pdf/2612.05429_

**Jintao Zhang**∗†**, Kai Jiang**∗**, Jintao Chen**∗**, Deyuan Liu**∗**, Yaole Wang**∗**, Xu Wang**∗**, Jungang Li**∗**, Zinan Guo**∗, **Qi Jia**∗**, Kunyan Dai**∗**, Xiaohang Wang, Yangshuai Liu, Haopeng Jin, Jingjiang Zhou, Zikun Dai,** **Zhanqiang Zhang, Huimei Wu, Shuyue Xiong, Baijun Song, Xuanyi Liu, Siyu Tao, Haoxu Wang, Ran Li,** **Dechuang Chen, Yuji Wang, Mang Ning, Chengyang Ye, Lei Zhao, Min Zhao, Hongzhou Zhu, Hengkai Tan,** **Zeyuan Wang, Chendong Xiang, Kaiwen Zheng, Zhijie Deng, Fan Bao**‡**, Jianfei Chen**‡**, Jun Zhu**‡

Tsinghua University, Shengshu Technology **Open-source Model:** **Code (GitHub)** **Weights (Hugging Face)** **Try it:** `https://vidu.com/vidu-stream`

## Abstract

We present Vidu S3, a family of models for character interaction, video editing, and code-driven gaming. Each uses a large mixture-of-experts backbone and outputs 1080p video in real time on consumer GPUs. Vidu S3-Avatar generates character videos from speech, text instructions, and visual references. Users can ask characters to move, handle objects, or change clothes and backgrounds during a stream. Vidu S3-Editing edits incoming video streams, covering clothing changes, style transfer, background replacement, subject replacement, local editing, and visual effects. Vidu S3-Game turns game descriptions into playable worlds: agents write and update the game code, while a streaming video model renders low-fidelity RGB gameplay in a chosen visual style. All three models support synchronized left- and right-eye views for spatial interaction. Starting December 7, 2026, the model weights will be available on Hugging Face and the code on GitHub.

**Vidu S3:130B+ MoE** parameters;          Real-time **1080p** on **consumerGPUs**;          Real-time **Avatar, Editing, and Gaming**.

**Vidu S3-Editing** **Vidu S3-Avatar**

'Use this blazer, swap

her mic for a sunflower, and cover

the frame in thin, lightly cracked ice." “Read the book” “Stand up and take the fan” “Step right and dance"

**Vidu S3-Game**

Input

Game Engine (Low-poly RGB) Style Reference Rendered Game VR Conversion

“Build a modern city

where I can explore

on foot, enter buildings, and interact with people.”

Streaming

Renderer

Coding Agent

**Figure 1** Vidu S3 Overview.

\*Core contributors, co-first authorship.†Project lead.‡Advisors.

## 1 Introduction

Recent video generation models, such as Sora, Veo, **Demand for Real-time Interactive Video Generation.** Wan, and Seedance \[1–4\], have shown strong ability in generating high-quality videos. However, most of them still follow an offline, one-shot generation paradigm: a user enters a prompt, waits for minutes or even tens of minutes, and receives the complete video only after generation finishes. During this process, the user can only passively wait to receive information and cannot actively initiate any interaction. This limitation comes from the offline diffusion paradigm, where the model denoises the entire video synchronously over many steps and only produces an entire clean video at the end. Such a paradigm works well for offline content creation, but human visual entertainment is not limited to pre-generated videos. People also enjoy face-to-face communication, live streaming, games, talking with someone, and other interactive visual experiences, where content must respond immediately to the user. From a demand perspective, suppose that each user has an average demand of α ∈\[0, 1\] for real-time interactive visual content, e.g., α = 0.5. Then the total demand scales with α×N, where N is the number of users. In contrast, suppose that each user has an average demand of β ∈\[0, 1\] for offline-generated visual content, e.g., β = 0.5. Since offline-generated videos can be replayed and shared, their generation demand scales more like β × N/m, where m is the average number of views per generated video. If we assume α ≈β and m \> 100, then the demand for real-time interactive video generation is much greater than that for offline-generated videos.

**Real-time interactive multimodal generation is one of the most important future directions for industry.**

Vidu S2 \[5\] built on the voice-controlled avatars of Vidu S1 \[6\] and added live video editing. **Vidu S2.** Vidu S2-Avatar supported 720p output, large body motions such as dancing, and reference images that users could update during a stream. Vidu S2-Editing followed text instructions and optional reference images to change clothes, visual styles, subjects, and backgrounds while keeping the source motion and timing. Vidu S2 also explored spatial video generation and editing for VR displays. Building on these capabilities, Vidu S3 adds code-driven gaming to avatar interaction and video editing (Figure 1). The avatar generator, video editor, and game renderer each use a large mixture-of-experts backbone.

Vidu S3-Avatar lets users talk to a character and guide its actions while video generation **Vidu S3-Avatar.** continues. Users can ask the character to pick up an object, change clothes, move to a new background, or carry out a sequence of actions. The model builds on the S3 multimodal backbone and generates short video chunks from speech, text, and visual references. We retain Self-Replay Forcing from Vidu S2 to train the model on its own generated history, and use one-step streaming super-resolution to add fine detail. A dialogue model produces spoken replies, and a vision-language model plans actions and checks recent frames. A state machine coordinates speech, actions, and reference changes, and carries the relevant character and scene details into each prompt.

Vidu S3-Editing edits a video stream as it arrives, using a text instruction and optional **Vidu S3-Editing.** visual references. It supports clothing changes, style transfer, background replacement, subject replacement, local editing, and visual effects within one model. For example, a user can replace a person’s jacket, remove an object, or add visual effects. The model builds on the same S3 backbone and links each output frame to the source frame at the same time step. This frame-aligned attention helps keep the source motion and timing while text and visual references guide the requested changes. The editor generates short chunks, refines them with one-step super-resolution, and keeps the source audio.

Vidu S3-Game turns a natural-language description into a playable game and lets the world **Vidu S3-Game.** develop as the user plays. A coding agent builds the initial scene and game rules. During play, agents use the player’s actions and dialogue to write new story events, act as game characters, and update the game code. The system keeps track of the world state, while the game engine renders low-fidelity RGB gameplay that shows the scene layout, motion, and basic object colors. A streaming video renderer uses the same architecture as Vidu S3-Editing to add textures and lighting, with a separate image setting the visual style. This design lets the code define how the game works while the video model defines how it looks. It also supports spatial gaming by rendering synchronized left- and right-eye views from the engine.

**Vidu S is dedicated to creating the ultimate interactive multimodal experience for humans.**

We summarize our contributions as follows. **Contributions.**

1. We introduce Vidu S3-Avatar for real-time character interaction guided by speech, text, and visual references.

2. We introduce Vidu S3-Editing, which extends real-time video editing to local editing and visual effects, alongside clothing changes, style transfer, background replacement, and subject replacement.

3. We introduce Vidu S3-Game, which combines agents that create and update playable games with a video model that renders low-fidelity RGB gameplay in real time.

4. Our streaming inference optimizations enable all three S3 models to produce 1080p video in real time on consumer GPUs.

5. We extend the spatial video pipeline from Vidu S2 to all three S3 models, including game rendering, to support synchronized left- and right-eye output for VR displays.

6. Vidu S3-Avatar ranks first overall on all seven tasks in our avatar benchmark. On the public editing benchmarks RefVIE-Bench and TryAny-Bench, Vidu S3-Editing earns the highest overall scores among the models we compare. In head-to-head tests on S3-Bench-Game, human raters prefer Vidu S3-Game to each of the seven baselines.

## 2 Vidu S3-Avatar

### 2.1 Data Preparation

## Source footage

## 1. Shot quality

## 2. Visual content

Film, TV & other video

Clear view

Continuous shots

Livestreams & talks

Short dramas

Occluded mouth or distracting overlays

Dance

Animation

Poor picture or sound or unstable motion

## 3. A/V sync

## Training data

## 4. Visible speaker

## CT

Sampled clips

On-screen speech

Aligned audio and video

Selected screened clips

Off-screen speech

A/V mismatch

## Human review

## Additional review sources

## SFT

Accepted

Commissioned performances

Synthesized interactions

Rejected

**Figure 2** Avatar data selection. We sample screened clips for continued training (CT). Reviewers assess a subset alongside Gray branches show rejections during screening and human review. Ribbon widths are illustrative.

commissioned performances and synthesized interactions. Only accepted examples enter supervised fine- tuning (SFT).

Vidu S1 \[6\] established a pipeline for preparing continuous shots with aligned speech and captions for both the full clip and its segments. Vidu S2-Avatar \[5\] broadened the range of body movements and character styles and adopted dense captions that describe events in temporal order. Vidu S3-Avatar extends this pipeline to train avatars to respond to instructions during a stream. We screen shots for visible speakers and isolate the driving speech. Screened shots go directly to captioning or are edited first to create examples of these interactions. We retain both caption scales and link the reference image for a transition to the segment where the change begins.

Figure 2 shows how we select clips for continued training (CT) and supervised fine-tuning **Data Sources.** (SFT). For CT, we expand the Vidu S2-Avatar corpus. Livestreams and talking head videos show how lip

## (a) Object introduction

## (b) Object removal

Out of view In view

In view Out of view

Bouquet enters from the right

Tote leaves on the left

## (c) Clothing transition

## (d) Background transition

Stage Sky terrace

White top Blue shirt

Outfit reference Same setting

Scene reference Same outfit

**Figure 3** Avatar interaction synthesis. Each pair shows the performance before (left) and after (right) the requested change. The avatar brings a bouquet into view by hand in (a) and carries a tote out of frame in (b). A reference image specifies the new outfit in (c) or the new setting in (d) while the gesture continues.

movements, facial expressions, and gestures accompany speech. Dance clips cover larger body movements, and animation adds more varied character styles. We add shots with more varied camera motion. Films and television series provide scripted dialogue. We add scenes from short dramas to broaden coverage of how characters take turns speaking and react while listening. We also commission actors to perform specific actions. We manually review clips from the expanded CT corpus and select high-quality examples for SFT. We also edit selected shots to train avatars to bring objects into or out of view, switch outfits, or change backgrounds in response to instructions during streaming generation.

We normalize the frame rate and align audio with video. **Shot Screening and Off-Screen Speech Filtering.** To split videos into shots, we combine scores from shot boundary detection \[7, 8\] with changes in visual features between consecutive frames. We screen each shot for picture and sound quality \[9, 10\], motion continuity, audiovisual synchronization. We discard shots where text or watermarks cover a large portion of the frame. We use a vision-language model to flag mouth occlusion, unstable overlays, and distracting effects. To identify speech from outside the frame, we detect and track faces \[11, 12\]. We compare intervals from active speaker detection \[13, 14\] with those from voice activity detection \[15, 16\]. We discard shots with sustained speech that cannot be matched to a visible speaker.

We use target sound extraction \[17, 18\] to separate foreground speech from **Foreground Speech Separation.** music and ambient noise while preserving the original timing. A prompt specifies what to extract. When we can reliably locate the speaker’s face, we use its bounding box to indicate whose speech to extract. Otherwise, we use a text prompt that specifies speech as the target.

Quiet syllables can remain in the audio left after the first pass. To recover them, we obtain an independent vocal estimate using music source separation \[19, 20\] and compare it with the speech extracted in the first pass. We restore missing sounds only where they appear in both the vocal estimate and the remaining audio at the same time and frequency. We use audio event classification \[21, 22\] to obtain speech scores for both the recovered signal and the remaining audio. These scores determine how much of the recovered signal to add back, limiting the amount of singing added to the speech track. Finally, we subtract the refined speech from the original mix to obtain a background track on the same timeline.

We train the avatar to respond to new instructions after video generation has **Object Interaction Synthesis.** begun. To create training examples, we edit selected shots so that the requested action starts partway through the performance. Figure 3 follows four such interactions from the moment before the change to the moment after it. For object introduction, a video-to-video (V2V) model takes a source shot and an object name, and edits the video so the avatar brings the object into view in their own hand (Figure 3a). For object removal, we start from clips where the target object is already held and instruct the V2V model to have the avatar carry it out of the frame (Figure 3b). Both tasks keep the source audio. We discard clips with floating objects, extra hands, another person’s intervention, prolonged face occlusion, or sudden framing shifts.

We also train the avatar to change its outfit or background **Clothing and Background Transition Synthesis.** during an ongoing performance. The new outfit or background appears at the cut, and the avatar’s movement continues across it (Figure 3c,d).

For each transition, we prepare one reference image showing either a target outfit with accessories or an empty scene. We choose a cut frame near the middle of the shot and pass the rest of the clip to the V2V model together with a short preceding window, which shows the direction of gestures already in progress. We then discard the regenerated preceding frames, splice the original opening to the edited continuation at the cut frame, and retain the source audio across the boundary.

In clothing transitions, the target outfit must appear without changing the avatar’s pose or room layout. In background transitions, the avatar, outfit, and held objects must stay consistent while lighting and shadows adapt to the new scene.

Following Vidu S1 \[6\] and Vidu S2 \[5\], we caption each finished clip **Hierarchical Temporal Captioning.** at two time scales. A full-clip caption states who is in the shot, where the scene takes place, and how actions and speech unfold over time. Pose and framing cues distinguish subject movement from camera motion, while speech transcripts and visual speaker cues link each spoken line to the right person. We write the full-clip caption in three passes: establishing the event order, checking gesture order and spoken words against audio–visual cues, and revisiting the frames to add missing visual details. For streaming training, we divide the clip into segments using event timestamps or shot boundaries. Each segment caption is written from its local video and audio, using the full-clip caption as context to keep subject and object identities consistent across segments. Verbs reflect how far an action has progressed, such as holding a tote, moving it toward the frame edge, and completing the gesture after it leaves the view. For reference-guided transitions, the full-clip caption describes both appearances in order, and the recorded cut timestamp links the reference image only to the segment where the new appearance starts. Finally, we check that all segment intervals match the clip duration and preserve the edit order.

### 2.2 Method

## Token projections

Timestep

Reference

latent images

Cached history

## Video

Video Projection

Noisy latent

frames

Video tokens

DAC

Audio Projection

## Speech

Wav2Vec2

Speech tokens

External speech

Text Projection

T5 Gemma

## Text

Text tokens

Text prompt

## DiT Architecture

*N*

✖

Video FFN

Block 1: Dense

Block 2~N:  MoE

Joint attention

Audio FFN ( *Dense* )

*Block-causal*

Text FFN ( *Dense* )

**Figure 4** Streaming architecture of Vidu S3-Avatar. Video, speech, and text use separate token projections. The DiT mixes the streams with block-causal joint attention and receives the diffusion timestep and cached history. The video

stream uses a dense FFN in the initial block and sparse MoE thereafter. Audio and text use dense FFNs throughout.

Vidu S3-Avatar builds on the S3 base model, a bidirectional diffusion model that jointly **Model Overview.** generates video and audio and supports conditioning on multiple reference images. Related work explores unified audio–video understanding and generation \[23\] and multi-reference image generation \[24\]. Its Diffusion Transformer (DiT) \[25\] backbone projects video, audio, and text tokens separately and combines

them through joint attention. The video stream uses a dense feed-forward network (FFN) in the initial block and sparse mixture-of-experts (MoE) FFNs in subsequent blocks, whereas the audio and text streams use dense FFNs throughout.

For streaming avatar generation, Vidu S3-Avatar conditions on externally supplied speech, which is typically more expressive than the audio generated by the S3 base model and gives users direct control over what is said and how it is delivered. To better capture the semantics of the input speech, we add a Wav2Vec2 encoder \[26\] and combine its semantic features with Descript Audio Codec (DAC) latents \[27\] to form speech tokens aligned with the corresponding video latent chunks. The model also conditions on a clean first frame, optional visual references, and text prompts encoded by T5 Gemma \[28\].

During streaming inference, Vidu S3-Avatar generates one small chunk (roughly 0.5 s) at a time, and multiple consecutive chunks corresponding to a single caption form a segment. Let i = 1, . . . , M index the chunks of an avatar clip. Denote the clean first-frame latent by rfirst, the optional visual reference condition by rref, the chunk-aligned speech condition by ai, and the text condition of the corresponding segment by ci. We use flow matching \[29\] with rectified-flow interpolation \[30\]. A noisy chunk latent at diffusion timestep ti ∈\[0, 1\] is formed as xi ti= (1 −ti)xi 0+ tiϵiwith ϵi∼N(0, I), and the target velocity is vi ⋆= ϵi−xi 0. At diffusion timestep ti, the autoregressive velocity predictor far θestimates the velocity of xi tias

![Equation 1](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-01.png)

## x

where h\<i denotes the cached history retained from earlier chunks (with h\<1 = ∅for the initial chunk). The cache retains an attention sink \[31\] and a sliding window of recent chunks, as in LongLive \[32\]. Block-causal attention enables chunk-by-chunk streaming generation \[33, 34\], while the clean first frame provides a shared appearance reference throughout the stream. Figure 4 illustrates the streaming conditioning path and the structure of a DiT block.

Following Vidu S2 \[5\], we train a bidirectional model fbi θbefore causal adaptation. **Bidirectional Training.** With the index range 1 : M denoting the full clip sequence, t = (t1, . . . , tM) collecting the independently sampled chunk timesteps, and x1:M = (x1 t1, . . . , xM tM) denoting the noisy chunk latents, the model attends t across all M chunks in one pass and predicts the video-latent velocity sequence as

![Equation 2](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-02.png)

## t

Sampling independent chunk timesteps during bidirectional training prepares the backbone for Diffusion Forcing and block-causal streaming. We write the expected velocity loss over training clips and sampled diffusion timesteps as

![Equation 3](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-03.png)

![Equation 4](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-04.png)

where v is the target velocity sequence and ℓvideo is the per-example velocity loss.

CausVid \[35\] distills a bidirectional video **Causal Training via Hybrid Forcing and Self-Replay Forcing.** diffusion model into a few-step autoregressive generator. Following Vidu S2 \[5\], we replace bidirectional temporal attention with block-causal temporal attention. In *Hybrid Forcing*, we sample between Teacher Forcing (TF), which conditions on clean ground-truth history, and Diffusion Forcing (DF) \[36\], which adds noise to the ground-truth history at sampled noise levels.

In *Self-Replay Forcing* (SRF; Figure 5) \[5, 37\], which builds on Self Forcing \[38\], the student first generates an autoregressive rollout with gradients disabled. To save GPU memory, we do not replay the entire rollout; instead, we sample a contiguous window of chunks \[a, b\], add noise to those chunks, and replay only this window in a single differentiable block-causal pass while keeping the preceding KV context h\<a (the attention sink and recent window) detached and fixed. Gradients from later chunks can thus propagate to earlier chunks within the replay window. From the replayed velocity predictions, we recover clean-latent estimates x

![Equation 5](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-05.png)

Related work on few-step image generation explores self-adversarial training via condition shifting \[39\] and distribution matching with intrinsic feature statistics \[40\]. For the replayed video chunks, we optimize

## 1. Rollout (No Grad) & Re-noising

## 2. Single Differentiable Block-Causal Replay

no grad **Autoregressive Rollout**

Conditions: ref images rref, speech a*a:b*, text c*a:b*

**···** *1* a b *a−1* **a+1**

## Single Differentiable Pass

## Sample window \[a, b\]

Preceding rollout

a x$0

2 ∶ a

x$0

x$0

⊘**stop-grad**

## Re-noise (+ε, ta:b)

ar

**Generator** fθ

Block-Causal DiT

x#a x#a+1 x#b

h\<a

## 3. SRF Supervision

Distribution Matching Distillation (DMD)

## Forward Noise (+ε′, t′)

## Real Score sreal

## Fake Score sfake

x$1

Frozen teacher

Online critic

a+1 x$0

b

## −

∇

a:b

## Block-Causal Attention Mask

Score Diff (*s*fake − *s*real) → LDMDx#0

## h\<a a b

**a+1** *Q \\ K* a **a+1**

## +

## b

a:b

LpercDx#0

KV (w/o grad) Mask **Causal (**∇)

Perceptual Loss

Forward / causal pass Detached context (stop-grad ⊘) **Gradient backpropagation (**∇) LSRF= LDMD+ λpercLperc

Preceding context

Re-noised chunk Clean latent

**Figure 5** Self-Replay Forcing (SRF) training pipeline. (1) After a gradient-free autoregressive rollout, we detach the preceding context h\<a and re-noise a sampled chunk window \[a, b\]. (2) The block-causal DiT far θreplays \[a, b\] in a single differentiable pass, where each chunk attends to h\<a and to current and earlier chunks in \[a, b\]. (3) Recovered clean latents ˆxa:b are concatenated with the detached preceding latents ˆx0:a into a complete clean sequence ˆx0 and supervised by LDMD and Lperc (Equation 4), with gradients propagating unidirectionally from later to earlier chunks within \[a, b\] without entering h\<a.

an objective combining distribution matching distillation (DMD) \[41, 42\] and a perceptual loss based on LPIPS \[43\] and DINOv2 \[44\] applied to the decoded frames:

(︁ˆxa:b (︁ˆxa:b )︁ (︁ )︁)︁ LSRF(θ) = LDMD + λperc Lperc D , (4)

where D denotes the VAE decoder and λperc \> 0 balances the perceptual loss.

## Super-Resolution Process of Chunk i

## Clean HR

## Aligned

## Recent LR latents

## reference

## speech

New HR

latents

## Latent Upsampler One-step DiT

New LR latents

Streaming decode 2x spatial upscale

Bidirectional attention

## Clean Feedback

## Decoder cache

Last frame

## VAE Decoder

## VAE Encoder

Refined RGB

No cache

**Figure 6** FastVS2R-Avatar at inference. Each chunk uses a single bidirectional DiT pass conditioned on aligned speech. cache is dedicated to streaming VAE decoding. Solid arrows show the data flow within a chunk. Dashed arrows show

The VAE encoder re-encodes the last refined RGB frame of chunk i as the clean HR reference for chunk i+1. The decoder context carried across chunks.

FastVS2R-Avatar refines low-resolution **FastVS**2**R-Avatar: One-Step Video Streaming Super-Resolution.** (LR) video latents from the streaming backbone to high-resolution (HR) latents in a single bidirectional DiT pass per refinement chunk. Its fixed-timestep latent initialization follows Vidu S2 \[5\]. Among related streaming refiners, the Vidu S2 refiner conditions on a low-noise HR latent cache, FlashVSR \[45\] uses locality-constrained sparse attention with a lightweight conditional decoder for one-step streaming video restoration, and Ultra Flash \[46\] pairs a causal latent upsampler with a single-step causal refiner for cascaded video generation. In contrast, FastVS2R-Avatar conditions on a clean RGB-re-encoded HR reference and chunk-aligned speech to recover lip movements and preserve speech synchronization, while omitting text conditioning.

For refinement chunk i, we form the LR input sequence zLR by concatenating the newly generated LR latents with recent LR history when available. A learned latent upsampler U, adopting the upsampler architecture of LTX-2 \[47\], uses this recent LR history solely as temporal context when mapping zLR to the target spatial grid. We then retain only the upsampled latents at the new positions, denoted \[U(zLR )\]new, and mix them

![Equation 6](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-06.png)

i i

with standard Gaussian noise ϵi ∼N(0, I) at a fixed noise level tr ∈(0, 1) to obtain the refiner input zi,tr:

![Equation 7](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-07.png)

= ∅); for For the initial chunk (i = 1), no preceding chunk exists and the HR reference is omitted (rHR each subsequent chunk (i \> 1), the VAE encoder re-encodes the last refined RGB frame of chunk i−1 as the clean HR reference r . With aSR denoting the chunk-aligned speech condition, the one-step refiner fSR ϕ—a bidirectional velocity predictor parameterized by ϕ—recovers the HR latents from a single velocity prediction as

![Equation 8](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-08.png)

![Equation 9](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-09.png)

The VAE decoder retains its temporal state across chunks (Figure 6). During training, we feed the refiner its own generated references to match streaming inference.

### 2.3 Inference Infrastructure

**Consumer-grade GPUs** can perform **real-time** inference at **1080p** with a **130B+ MoE model**.

Efficient attention Linear-layer quantization

Kernel fusion & launch Multi-GPU parallelism

**Figure 7** Inference infrastructure for Vidu S3-Avatar. The system combines efficient attention, linear-layer quantization, kernel fusion and launch optimization, and multi-GPU parallelism to enable real-time 1080p inference with a 130B+ MoE model on consumer GPUs.

The Vidu S3-Avatar inference system is designed for streaming character video generation conditioned on speech, text instructions, and visual references. To meet the latency requirements of real-time generation, we use software–hardware co-design to reduce computation and GPU memory consumption while preserving generation quality. We adopt and extend selected techniques from TurboDiffusion \[48\] and TurboServe \[49\] to optimize operator execution, memory access, and multi-GPU communication. With these optimizations, the system can perform real-time inference on consumer-grade GPUs using our mixture-of-experts (MoE) model with over 130B parameters, even at an output resolution of 1080p. Figure 7 summarizes the four main components of our inference system.

High-precision full attention compares every pair of video tokens and can take up much **Efficient Attention.** of the inference time in video diffusion transformers \[50\]. Layers differ in their sensitivity to quantization and sparsity, so we use a layer-wise hybrid attention strategy that selects among SageAttention \[51–55\], SpargeAttention \[56, 57\], and Sparse-Linear Attention (SLA) \[58, 59\]. We use more aggressive approximations in less sensitive layers. This reduces attention latency while preserving generation quality.

The expert weights in Vidu S3-Avatar occupy substantial GPU memory and are **Linear-Layer Quantization.** costly to read during inference. We therefore designed a W4A8 quantization scheme for the MoE linear layers, using 4-bit weights and 8-bit activations. Before quantization, we apply SmoothQuant \[60\] and calibrate its smoothing parameter α for each layer. For the weights, we use progressive group quantization \[61\] with a UINT8 scale for each group of input channels and an FP32 scale for each output channel. For the activations, we use dynamic INT8 quantization with an FP32 scale for each token. We also implement a grouped GEMM kernel that handles matrix multiplications of different sizes across experts in a single launch. This scheme reduces GPU memory use and the amount of weight data read during inference while preserving generation quality.

Streaming inference repeatedly executes many short-running **Kernel Fusion and Launch Optimization.** operators, so kernel launches, synchronization, and memory accesses for intermediate tensors all contribute to inference overhead. We fuse adjacent operators into custom Triton/CUDA kernels, reducing both the number of launches and the global-memory reads and writes for intermediate tensors. For subnetworks with stable tensor shapes, we capture their execution with CUDA Graphs. During replay, the host issues a single graph launch to execute the kernels in the graph. Together, these optimizations reduce launch and synchronization overhead, lower memory traffic, and improve GPU utilization.

To meet memory and real-time latency requirements, we combine tensor parallelism **Multi-GPU Parallelism.** with token sharding to distribute weights, activations, and computation across GPUs. We shard activations along the token dimension and partition the Q, K, and V projection weights by attention head. Each GPU also holds a shard of every MoE expert’s weights. To reduce communication overhead, we use a custom backend that limits the compute resources needed for cross-GPU transfers, and we quantize the tensors to reduce the amount of data transferred. In tensor-parallel MoE layers, we fuse cross-GPU communication with expert computation so that data transfer and computation can proceed concurrently within the same operator. Outside these operators, we schedule activation gathering, activation prequantization, and weighted aggregation of expert outputs according to their data dependencies. This allows asynchronous transfers to overlap with independent computation. Together, these optimizations reduce per-GPU memory use and time spent waiting for communication, lowering streaming inference latency.

### 2.4 Agentic System

Vidu S3-Avatar uses the user’s text or speech to guide the character’s dialogue and actions. A single request can specify several actions or change the character’s pose, props, or surroundings in ways that persist across video segments.

First frame and reference images

User text or audio

## Omni dialogue model

Driving speech **User inputs**

## VLM agent

## State machine

User text

Coordinate overlapping updates

Intent recognition

Plan

User audio

State and scene awareness

Track pose, props, and scene

First frame

State

Reference images

Long-horizon task planning

Apply reference changes

Prompt **Vidu**

**S3-Avatar**

Video frames

**Figure 8** Agentic system for Vidu S3-Avatar. The VLM agent sends its plan to the state machine and receives the current state in return. The video generator combines the visual prompt from the state machine with the speech generated by the Omni dialogue model, the first frame, and the active reference images.

As shown in Figure 8, the vision-language model (VLM) agent groups language-based planning and visionbased analysis, reflecting broader efforts to couple visual understanding with generation \[62\]. The planner receives user text or transcribed speech, the current state, and descriptions of the opening frame and optional reference images supplied by visual analysis. The Omni dialogue model generates the character’s spoken reply. The opening frame initializes the session and serves as a persistent appearance reference throughout the stream. For each video segment, the state machine combines the plan with the character and scene details that still apply to produce a visual prompt.

#### 2.4.1 VLM Agent

Interpreting user intent is central to multimodal interaction \[63\]. The VLM identifies **Intent Recognition.** whether the user is asking the character to act, the camera to move, or a reference image to change. For

## State awareness

## Action planning

“Create a bouquet, then

“Put down the book, take this fan and dance.”

wave while holding it.”

Start

Create

Wave

Hold

Read

Set down

Take fan

## Scene planning

“Walk toward the camera.”

Dance

Trees

Cars

Café

Bookstore

**Figure 9** State and scene awareness and long-horizon task planning. The Vidu S3-Avatar video frames on the left show the character holding a bouquet in one hand and waving with the other. The generated storyboards show the actions for a fan dance (center) and the route of a walk along a sidewalk (right).

example, asking the character to walk toward the camera and asking the camera to move toward the character both reduce the distance between them. The first requires the VLM to plan the character’s steps, while the second requires it to plan the camera motion. When a request contains several instructions, the VLM identifies each intent before planning the actions.

The VLM uses the character’s pose, the props the character holds, and the **State and Scene Awareness.** scene description supplied by the state machine to identify the objects involved in a request and the starting conditions for the action. In Figure 9 (left), the character holds a bouquet in one hand. To carry out the request to wave, the VLM assigns the wave to the free hand so the character can continue holding the bouquet.

When sequential planning is enabled, the planner breaks a multi-step request **Long-Horizon Task Planning.** into an ordered sequence of actions, adds transitions required by the initial state, and schedules each step according to its planned duration. Each step’s intended endpoint provides context for the next segment. In Figure 9 (center), the user asks the character to put down her book, pick up a fan, and dance. Because she starts out reading on a sofa, the VLM schedules her to stand up before putting down the book. The plan then has her bend to place the book on the table, pick up the fan, and begin to dance. This planning also extends to the scene. In Figure 9 (right), the user asks only for the character to walk toward the camera. The VLM plans a continuous route along one sidewalk, past trees, parked cars, a café, and a bookstore.

#### 2.4.2 Omni Dialogue Model

The Omni dialogue model takes text or speech from the user and generates the character’s spoken reply. Speech generation runs in parallel with the VLM’s planning of visual actions. For each video chunk, the avatar backbone uses speech from the same time interval in Omni’s reply to drive the character’s lip movements.

#### 2.4.3 State Machine

A single segment can involve a character action, a change in pose, and **Coordinate Overlapping Updates.** a change to a reference image. The state machine uses the VLM’s plan and the current state to determine which updates apply only to the current segment and which should be deferred to later segments. Action-hold windows specify the scheduled duration of action prompts and guide transitions to subsequent action or terminal-state prompts. These windows govern prompt scheduling; they do not establish visual completion. The state machine also records planned changes that should persist after the current action. A clap, for example, appears only in the current action prompt. A plan to sit down records the seated pose as the intended starting point for the next segment. A plan to pick up a cup records its intended location in the character’s hand. Subsequent prompts preserve the locations of the other objects on the counter.

Across segments, the state machine tracks the character’s planned pose, **Track Pose, Props, and Scene.** held props, and their positions relative to nearby objects. The pose specifies how the character should begin the next action. The record of held props describes what the character is expected to hold and which hand

**(a) Subject + scene** **(b) Subject** **(c) Local object** **(e) Style transfer** **(d) Visual effects**

Source

Edited

Person

Guide

1.5 s

4.0 s

Text instruction Style Apply a wireframe effect

Object

**Figure 10** Synthesis of video pairs for five editing tasks. Each edited frame is directly below its source frame at the same instant. In (a), the subject and scene references are derived from the edited clip. Reference images guide subject replacement (b), local object editing (c) and style transfer (e). A text instruction specifies the wireframe effect in (d).

is available for a new action. The scene description locates objects for subsequent interactions. The state machine supplies this information to the VLM for planning and carries the relevant character and scene details into each segment’s visual prompt. Planned states describe intended outcomes, engine acknowledgements record accepted control updates, and optional visual review supplies observations of the generated video.

The state machine maintains the active reference images across video segments. **Apply Reference Changes.** When the user requests a change, it schedules the reference update for the affected segments. The controller keeps a pending selection separate from the committed reference set. It commits the new selection only after the generator’s acknowledgement matches the pending update and its expected reference set. On failure, the controller does not commit the target reference selection; stale acknowledgements are ignored.

## 3 Vidu S3-Editing

### 3.1 Data Preparation

Vidu S2 \[5\] used pairs of source and edited videos for subject replacement, background replacement, virtual try-on, and style transfer. Vidu S3-Editing uses the same paired format and adds local editing and visual effects. Each pair aligns the source and edited clips in time.

We reuse editing pairs from Vidu S2 and build new pairs from talking head videos, scripted **Data Sources.** scenes, dance clips, animation, and still images. We use clips of people turning or handling objects to train clothing and handheld object edits that follow the source motion. Dance clips provide examples for replacing the subject and background together while preserving the original motion and camera view. Animation broadens the range of visual styles in the source videos. For some local edits and background replacements, we build aligned video pairs from still images with the same composition before and after editing.

We select visual references by task. Portraits specify the new subject, empty scenes specify the new background, and images of garments or objects specify the items to add or replace. For style transfer, we use references with different subjects and settings to specify the target rendering medium, palette, and texture. Text instructions can specify visual effects or item removal.

We screen source clips and pair optional visual references according to **Source Screening and Task Pairing.** each task’s constraints. Figure 10 pairs each source frame with the result of the requested edit at the same instant. For handheld-object edits, we select clips where a held item or free hand is clearly visible. For subject

replacement, we record visible body coverage and pair each clip with a distinct reference person. When replacing the background, we match the target scene to the camera viewpoint and ensure sufficient room for the source motion. Across subject and background pipelines, we also apply SAM 3 \[64\] to check subject alignment and discard pairs with large position or scale drift.

For standalone subject replacement, we extract person masks with **Subject and Background Replacement.** SAM 3 \[64\] and run SCAIL-2 \[65\] to swap the character while preserving source motion, background, and camera view (Figure 10b). For standalone background replacement, we pair empty scene references with Bernini \[66\] and camera-animated edited frames to change the environment without altering the subject. To support combined edits, we also construct joint subject-and-background pairs (Figure 10a). An image editor places the target subject into a clean scene at the source opening pose, protected by SAM 3 masks and checked for framing and ground contact. Conditioned on this aligned composite, SCAIL-2 transfers the source motion, held props, timing, and audio into the new scene. Because keeping the composite would leak the opening pose, we discard it after quality filtering and create fresh training references: one image redrawing the subject in a new pose, and an empty scene plate with the subject, shadows, and reflections removed.

Clothing and local edits modify garments, accessories, handheld objects, or **Clothing and Local Editing.** hairstyles while preserving the person’s identity, motion, and scene. Text alone specifies item removal, while reference images and text guide addition or replacement. We use Bernini \[66\] to synthesize clothing and accessory edits, verifying that new items follow body motion naturally without disturbing the rest of the outfit. For handheld objects, direct V2V model editing often distorts hands when object shape changes. We therefore edit a static source frame, verify natural hand–object contact and grip, and animate the original and edited frames along the same virtual camera path to obtain aligned video pairs (Figure 10c). For hairstyles, portrait references contain another person’s face and can cause identity leakage. We first transfer only the target hair onto the source person over a plain background to guide full-clip V2V model editing.

For visual effects, text instructions specify full-shot appearance changes— **Visual Effects and Style Transfer.** such as wireframe overlays, metallic surfaces, or frost—while keeping motion timing intact (Figure 10d). Prompts enforce that each effect stays active from the first frame to the last without fading in or out, while allowing the material and lighting changes it requires. In style transfer, a reference image defines the rendering medium, palette, and texture, whereas the source video supplies all scene content and motion (Figure 10e). To prevent content copying, we extract surface normals with NormalCrafter \[67\] to stylize the opening source frame while preserving layout, then redraw it with a different subject, pose, and scene in the same style. A VLM scores content overlap across subject, objects, and scene, regenerating and selecting the lowest-overlap reference before V2V models.

Live streaming requires an editing instruction at request time, **Unidirectional and Bidirectional Captioning.** before future frames or edited results exist. Offline pretraining, by contrast, benefits from full descriptions of the completed edit. Following Vidu S2 \[5\], we generate both unidirectional and bidirectional captions for every pair. For the unidirectional caption, a VLM extracts task-relevant attributes from any visual reference and combines them with the requested operation and edit scope. For the bidirectional caption, the captioner inspects the source clip, edited clip, and references together to describe both the achieved edit and the preserved actions and camera motion.

### 3.2 Method

Vidu S3-Editing adapts the DiT backbone of Vidu S3-Avatar for streaming visual **Model Overview.** editing, omitting audio conditioning. The model takes an incoming source-video stream, an editing instruction, and optional visual references: the source video supplies the content and motion to preserve, while the instruction and visual references specify the intended edit.

Following the same temporal hierarchy as Vidu S3-Avatar, streaming inference generates one chunk at a time, while multiple consecutive chunks sharing a single caption form a segment. Let i = 1, . . . , M index the chunks of a video clip. For chunk i, sidenotes the source-video latents, ci the text editing condition of the

## Token projections

Reference

latent images

Timestep

Source

Cached history

video

## Video

Video Projection

Noisy latent

frames

Video tokens

Text Projection

T5 Gemma

## Text

Text tokens

Text prompt

## DiT Architecture

*N*

✖

Video FFN

Block 1: Dense

Joint attention

Block 2~N:  MoE

*Block-causal*

Text FFN ( *Dense* )

**Figure 11** Streaming architecture of Vidu S3-Editing. The source video, optional reference images, and noisy target latents enter the video projection. The editing instruction follows a separate text pathway. The DiT combines the video and text streams through block-causal joint attention and receives the diffusion timestep and cached history.

corresponding segment, and ti the diffusion timestep; the optional visual reference condition r is shared across tifor the noisy target-video latents and ˆvi for their predicted velocity, using 1 : M for the the clip. We write xi full clip sequence and t = (t1, . . . , tM) for the chunk timesteps. We denote the bidirectional and autoregressive velocity predictors by fedit,bi and fedit,ar , respectively. The temporal cache h\<i stores only history from earlier θ θ edited chunks, while the autoregressive predictor receives the source-video tokens aligned to the current chunk.

*In-context reference injection.* External information can support visual understanding and generation \[68\]. We place the source-video tokens and any visual reference tokens in the same DiT context as the noisy target-video tokens, using in-context learning (ICL) \[69–73\] so that the model can attend directly to the visual conditions. Multimodal rotary positional embeddings (M-RoPE) \[71, 74, 75\] distinguish the visual streams while preserving the temporal correspondence between source and target frames. Figure 11 illustrates how these inputs enter the streaming editing backbone.

*Frame-aligned attention.* Following Vidu S2 \[5\], each target frame attends to source-video tokens only at the corresponding time index, whereas the optional visual references provide shared guidance across all target frames. Frame alignment preserves the timing of the source motion while the model applies the requested visual changes.

We train a single bidirectional model across the mixed editing tasks **Bidirectional Video Editing Training.** using the paired source and edited clips from Section 3.1. The model predicts the target-video velocities for all chunks in one pass as

![Equation 10](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-10.png)

## t

Target-video tokens use bidirectional attention across the clip while their attention to the source stream remains frame aligned, and the predicted velocities are supervised against the paired edited video.

We initialize the streaming editor from the bidirectional model and apply **Causal Streaming Training.** block-causal temporal attention to the target stream. For each incoming source chunk, the causal editor predicts the corresponding target velocity as

![Equation 11](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-11.png)

## x

with h\<1 = ∅for the initial chunk, preserving source-to-target frame correspondence within each chunk. As in Vidu S3-Avatar, we apply Self-Replay Forcing to train the editor on its own generated history: the causal editor first generates an autoregressive editing rollout with gradients disabled; we then re-noise the edited target latents and replay them in a single differentiable block-causal pass conditioned on their original frame-aligned source-video tokens. From the replayed velocity predictions, we recover clean target-latent

estimates, supervising them with distribution matching distillation (DMD) \[41, 42\] alongside a perceptual loss based on LPIPS \[43\] and DINOv2 \[44\] applied to the decoded edited frames.

**FastVS**2**R-Editing.** The editing refiner shares the learned latent upsampler and one-step DiT architecture of FastVS2R-Avatar, but uses video-only conditioning. Each step refines one new video latent frame at the target resolution before passing it to the streaming VAE decoder, which retains its temporal state across windows. When a preceding refinement window is available, the VAE encoder re-encodes its last refined RGB frame as the clean HR reference for the current window.

### 3.3 Inference Infrastructure

Vidu S3-Editing reuses the quantization, kernel fusion, and tensor parallelism strategies described for Vidu S3-Avatar in Section 2.3. Given a source video, reference images, and a caption, the model generates only video frames and preserves the source audio. Compared with Vidu S3-Avatar, Vidu S3-Editing uses fewer denoising steps and processes fewer frames per chunk. Fixed costs such as kernel launches and scheduling therefore account for a larger share of per-chunk latency. To reduce this overhead, we use a whole-network CUDA Graph.

Each resolution preset sets an upper bound on the number of tokens per **Whole-Network Execution Graph.** video frame and per reference image. The number of reference images and the caption length are also bounded. At initialization, we preallocate input buffers to accommodate these limits and capture a whole-network CUDA Graph. At runtime, we write the valid data at the start of each buffer, and the attention kernels use the recorded sequence lengths to process only valid tokens. This allows inputs with different spatial dimensions, reference image counts, and caption lengths to share a single graph within the same resolution preset. Once the history KV window is full, a single graph replay executes the computation for an entire chunk.

## 4 Vidu S3-Game

### 4.1 Data Preparation

Training Vidu S3-Game requires time-aligned pairs of low-fidelity RGB gameplay and high-fidelity target videos, each conditioned on a style reference. We build this dataset through two complementary routes and decoupled style pairing.

**Route 1: 3D proxy** **Route 2: Restyling** **Style pairing**

(a) Real game

(b) Live-action

Agent

Agent

(c) Synthetic

(d) New scene

V2V model

Redraw

Engine capture

Style ref

**Figure 12** Data preparation for Vidu S3-Game. Route 1 reconstructs coarse 3D proxies from (a) real 3D games and

(b) live-action film via vision experts and a coding agent; Route 2 (c) captures synthetic worlds offline and restyles them via image and V2V models; (d) each pair conditions on a visually filtered, different-scene style reference.

As shown in Figure 12, our data combines real footage with synthetic 3D worlds. From **Data Sources.** commercial 3D games, we collect continuous, HUD-free clips spanning exploration, urban, natural, and combat scenes. From live-action film and television, we sample deduplicated, subtitle-free single shots covering diverse framing, lighting, and multi-person scenes. To complement real footage, coding agents also generate diverse executable 3D worlds.

Route 1 turns real footage into paired training data by recon- **Proxy Reconstruction from Real Footage.** structing a coarse 3D proxy for each clip. Pretrained vision and geometry experts \[64, 76–78\] extract depth, metric scale, instance tracks, and 3D character motion. Game clips directly reuse recorded camera poses and engine metadata, whereas film and television clips rely solely on these experts to estimate camera trajectories and scene geometry from RGB frames. A coding agent then builds a coarse low-poly 3D scene, renders it along the locked camera path, and iteratively refines its layout and motion. Finally, we discard misaligned pairs, keeping the 3D proxy as input and the original clip as target.

Route 2 creates paired training data directly from these synthetic 3D **Native Capture and Video Restyling.** worlds. We record low-fidelity clips offline along planned camera paths checked for clearance and visibility, and filter out obstructed or empty views using near-camera depth, contrast, and edge density. An image editor then restyles the first frame, guiding a V2V model to synthesize a higher-fidelity target video that preserves the original layout and camera motion.

Each training clip also takes a single style reference image. To prevent the renderer **Style Reference Pairing.** from copying layout or character identity from target frames, we redraw a target frame as a different scene in the same visual style and filter out low-quality candidates. The renderer thus learns geometry, motion, and clothing colors from the gameplay frames, while drawing fine textures and lighting from the style reference.

### 4.2 Method

## Agent-Based Game Generation

Initial game

description Gameplay controls

RGB gameplay proxy

Coding agent Game engine

In-game player request

Persistent state update

## Streaming Game Rendering

Style image Noisy target Past context

Rendered gameplay

Block-causal diffusion Transformer One-step SR

**Figure 13** Overview of Vidu S3-Game. The coding agent creates and updates the game logic. The engine renders

## (a) Game world generation

## (b) Visual effect generation

Game

Render

Game

Create a zombie game

Add a lightning strike

## (c) Character replacement

Render

Game

Render

Give a Chinese Fantasy swordsman an

**Figure 14** Low-fidelity RGB gameplay proxies (*Game*) paired with stylized renders (*Render*) in Vidu S3-Game. In each

Figure 13 shows the two stages of Vidu S3-Game: agent-based game generation and **Model Overview.** streaming game rendering. The coding agent turns a game description into a playable game. The engine

executes the generated code and renders low-fidelity RGB frames during play. A video renderer with the same diffusion Transformer architecture as Vidu S3-Editing uses these frames and a separate style reference image to generate the video shown to the player. Figure 14 illustrates three rendering applications using frames from a native gameplay recording.

Conventional games define story branches, character rosters, and gameplay **Agent-Based Game Generation.** rules before play begins. In Vidu S3-Game, a coding agent initializes the playable scene and core rules from the game description, and a dedicated multi-agent system maintains the persistent world state and evolves the game during play. As the session runs, the runtime records player actions, dialogue history, and world-state transitions. At key event milestones or upon player-initiated interactions, three specialized agents collaborate to author upcoming plot stages and characters from recent player behavior, enact non-player characters, and refine the executable game code.

*Behavior-driven plot and character authoring.* At event milestones or upon player requests, a narrative agent distills the recorded gameplay trace into a summary of recent player behavior and intent. Conditioned on this summary and the persistent world state, the agent writes the next plot stage, updating active objectives, resolving prior choices, and scheduling upcoming events. When the plot calls for new cast members, the agent also creates their character profiles and storylines, defining identity, personality, motivations, relationships, and entrance triggers alongside simplified 3D geometry and base outfit colors for consistent visual instantiation in the engine.

*Character role-playing.* During live encounters, a role-playing agent drives non-player characters (NPCs) using their authored profiles, active storyline context, and memory of prior interactions with the player. Rather than selecting from fixed dialogue trees, the agent generates contextual dialogue and in-character decisions, such as sharing clues, negotiating terms, or shifting from neutral to hostile in response to player actions. Encounter outcomes write back to the persistent world state, updating character attitudes and informing subsequent behavior summaries.

*Executable game-code refinement.* Rather than implementing every possible subsystem upfront, Vidu S3-Game progressively completes and refines the game codebase as play unfolds. When new plot stages, characters, or role-play outcomes demand logic absent from the current build, a coding agent translates these requirements into incremental patches to the executable game code. These updates spawn configured 3D character entities, add gameplay mechanics and interactive objects, script NPC routines such as patrol routes or quest triggers, and resolve state or logic inconsistencies. The runtime applies code patches in place without resetting the session and retains the revised logic and persistent world state across scenes, carrying each change forward to shape later events and available actions.

Prior work uses depth maps, semantic segmentation maps, or renderings of **RGB Gameplay Proxies.** simplified 3D geometry to pass scene layout and motion from the game engine to the video renderer. Reference images and text guide the rendered appearance \[79–83\]. Depth maps describe the distance to visible surfaces, leaving clothing color and material unspecified. Semantic segmentation labels pixels by object class, so two characters wearing different outfits can share the same label. During live play, players may encounter characters who are absent from the initial reference image. The renderer then has little information about what those characters are wearing.

In Vidu S3-Game, the engine renders simple 3D models from the current gameplay camera. The resulting RGB frames capture scene layout, character motion, and camera movement. These frames also show the basic shapes and colors of each character’s clothes, including those of characters who enter during play. The video renderer adds fine textures and lighting. A separate reference image sets the overall visual style and can depict a different scene from the gameplay.

Our renderer uses the same diffusion Transformer architecture as Vidu **Streaming Game Rendering.** S3-Editing. The low-fidelity gameplay video provides the scene layout, character motion, and camera trajectory. A separate reference image provides the visual style and can depict a different scene. The model

processes the gameplay, reference, and noisy target tokens together. M-RoPE distinguishes the three inputs, and frame-aligned attention links each target frame to its corresponding gameplay frame.

We follow the training procedure of Vidu S3-Editing. We first train a bidirectional renderer on paired lowand high-fidelity gameplay clips. We then use its weights to initialize a block-causal renderer and train it with Self-Replay Forcing. At inference, the renderer generates one chunk at a time. For chunk i, it predicts the target velocity as x

![Equation 12](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-12.png)

where siencodes the current gameplay chunk, rstyle encodes the style image shared across all chunks, and h\<i is the cached context from earlier chunks (with h\<1 = ∅for the initial chunk).

### 4.3 Inference Infrastructure

The Vidu S3-Game renderer reuses the diffusion Transformer and streaming inference implementation of Vidu S3-Editing, with identical inference optimizations. At inference, the two models differ mainly in their conditioning inputs. The game renderer takes low-fidelity RGB frames from the engine as its source video. A single, separate reference image sets the visual style for all gameplay chunks. We refer to Section 3.3 for the details and do not repeat them here.

## 5 Real-Time Spatial Video Generation, Editing, and Gaming

Vidu S3-Avatar and Vidu S3-Editing retain the streaming stereo pipelines introduced in Vidu S2 \[5\]. In addition, Vidu S3-Game extends the series to VR gameplay with head tracking. Its streaming renderer jointly processes the left- and right-eye RGB frames produced by the game engine.

Vidu S3-Avatar generates a monocular video stream. The conversion stage **Spatial Video Generation.** estimates and temporally stabilizes depth, maps it to horizontal disparity, and warps each frame from the center view to synthesize the two eye views. Lightweight hole filling covers regions revealed by the warping.

Left eye Right eye Left eye Right eye Left eye Right eye

## Input from the game engine

## Output after neural rendering

**Figure 15** Stereoscopic gameplay in Vidu S3-Game. Each scene occupies two columns, one per eye. The top row shows low-fidelity RGB frames from the game engine. The streaming neural renderer processes each stereo pair jointly to produce practices with a sword in a courtyard.

the views in the bottom row. From left to right, the player accepts a bowl, travels by boat through a cloud harbor, and

For monocular input, Vidu S3-Editing edits the stream before stereo conversion. **Spatial Video Editing.** For stereoscopic input, we concatenate the left and right views horizontally and edit them in a single pass. Both views share the same text instruction and any visual references.

An LLM-based coding agent translates a natural-language game specification into executable **Spatial Gaming.** code that defines the 3D environment, game rules, and player interactions. When the player turns their head in VR, the game engine updates the camera orientation and renders synchronized low-fidelity RGB frames for the left and right eyes. We concatenate each stereo pair horizontally and pass the combined stream to the Vidu S3-Game streaming renderer described in Section 4. The renderer processes both views in a single pass with a shared style reference image (Figure 15).

## 6 Experiments

We evaluate the Vidu S3 family across streaming avatar generation, streaming video editing, and code-driven gaming. Recent benchmarks examine task execution, long-term consistency, and responsiveness in interactive and streaming audio-video generation \[84, 85\]. Our evaluation combines public benchmarks with S3-Bench (Figure 16), a 500-case in-house suite partitioned into S3-Bench-Avatar (147 cases), S3-Bench-Editing (229 cases), and S3-Bench-Game (124 cases, comprising 89 rendering and 35 world-model cases).

## (a)  Task hierarchy

**S3-Bench**

## (b)  Task duration

5–15 s 60–\<120 s 120–180 s

Avatar

Editing

Rendering

World model

100%

## (c)  Reference images

Avatar Editing

60%

4+

Optional reference images

**Figure 16 Overview and input statistics of S3-Bench.** (a) Task hierarchy for 500 cases: Avatar (147), Editing (229), and character image; bar heights are normalized within each suite. Annotations in (b,c) are case counts.

Game (124; 89 rendering and 35 world-model cases, shown as Interactive control). Editing outer sectors show task-tag frequencies. (b) Task-duration distributions, normalized within each track; rendering and world-model tasks last 5 s and 10 s, respectively. (c) Available optional reference-image counts for Avatar and Editing, excluding the initial Avatar

### 6.1 Experimental Setup

#### 6.1.1 Tasks and Benchmarks

For streaming avatar generation, we evaluate on the single-person subset of **Public Benchmarks.** MoChaBench \[86\] (142 paired cases for SyncNet evaluation and 152 cases for the THEval metric suite), HOIVG-Bench \[87\], and GroundedInter \[88\] (Table 2). For streaming video editing, we evaluate on RefVIE-

Bench \[89\] (120 cases: 80 subject replacement and 40 background replacement) and TryAny-Bench \[90\] (Table 4), as well as Sparkle \[91\] for instruction-guided video background replacement (Table 5).

S3-Bench-Avatar evaluates functional coverage and capability boundaries in multi- **S3-Bench-Avatar.** reference, time-segmented streaming avatar generation across 147 cases distributed evenly over seven tasks (21 cases each): Speech-Driven Generation, mid-stream object changes, instantaneous clothing changes, instantaneous background replacement, mid-stream clothing changes, camera motion, and walking into a new background. Each case pairs an initial character image and driving speech with time-segmented control prompts over 60 s and 120 s streaming horizons; reference-guided tasks include 1–8 optional visual references specifying target objects, garments, accessories, or scenes.

S3-Bench-Editing is a 229-case benchmark for reference-guided and instruction-guided **S3-Bench-Editing.** streaming video editing across six core capabilities: clothing changes, style transfer, background replacement, subject replacement, local editing (addition, removal, and modification), and visual effects, spanning eight fine-grained tags with 169 multi-tag cases (73.8%). Each case pairs a streamed source video with editing instructions across short (5–15 s) and long (60–180 s) horizons; 222 cases provide 1–3 optional visual references, while 7 cases provide no reference images. For automatic evaluation, we report the full 229- case set and a short-video subset excluding cases over 60 s (Table 3). These cases cover simultaneous edit compositions and timestamped sequential edits, where each timed update must preserve active earlier edits, temporal coherence, and non-target content.

S3-Bench-Game comprises 124 cases sampled from five 3D game environments (city, **S3-Bench-Game.** battlefield, island, space, and wuxia) across two tracks for code-driven gaming: an 89-case rendering track (5 s each) that pairs low-fidelity RGB gameplay with a style reference image and proxy control signals, and a 35-case world-model generation track (10 s each) that pairs aligned opening views and style reference images across seven visual styles with synchronized engine control trajectories (keyboard inputs, 3D character coordinates, and camera poses).

Figure 16(a) organizes S3-Bench by task, while panels (b,c) characterize its **Benchmark Input Coverage.** temporal span and available visual conditioning. Avatar cases span 60 s and 120 s, and 26.2% of Editing cases fall in the 60–180 s range, whereas the Game tracks use fixed 5 s and 10 s protocols. Excluding the initial Avatar character image, 57.1% of Avatar cases and 57.2% of Editing cases provide at least two optional reference images. This distribution supports the evaluation of sustained temporal consistency and adherence to multiple visual conditions.

#### 6.1.2 Baselines

On S3-Bench-Avatar (Table 1), we compare Vidu S3-Avatar against six avatar baselines: Vidu S2-Avatar \[5\], LTX-2 \[47\], PixVerse R2 Persona \[92\], LongCat-Video-Avatar 1.6 \[93\], AptAvatar \[94\], and TaoMate-R1 \[95\]. On public avatar benchmarks (Table 2), we compare Vidu S3-Avatar with measured TaoMate-R1 on HOIVG (left column group), and with LongCat-Video-Avatar 1.6, AptAvatar, and TaoMate-R1 (evaluated with self-generated speech) on GroundedInter (right column group). On S3-Bench-Editing (Table 3), we compare Vidu S3-Editing with XMAX X2.1, Decart Lucy 2.6, SANA-Streaming \[96\], and EdenLive, supplying composite reference images or text-only prompts when a baseline does not accept multiple visual references. For Decart Lucy 2.6, multiple visual references are combined into a single composite image. For multi-reference cases, XMAX X2.1 and EdenLive receive a single composite image with numbered references. SANA-Streaming receives the source video and text instructions without visual references. For cases without visual references, EdenLive receives the source video, text instructions, and the first frame of the source video as its reference image. On public editing benchmarks, we compare Vidu S3-Editing with JoyAI-Video-Edit and SVEET on RefVIE-Bench (Table 4, left column group); with JoyAI-Video-Edit, LiveEdit \[97\], StreamEdit (Self-Forcing), SVEET, and SANA-Streaming 2B on TryAny-Bench (Table 4, right column group); and with JoyAI-Video-Edit, LiveEdit, SANA-Streaming 2B, StreamEdit (Self-Forcing), and StreamDiffusionV2 \[98\] on Sparkle (Table 5).

#### 6.1.3 Metrics and Evaluation Protocols

Each public benchmark is evaluated under its native metrics **Public-Benchmark Metrics and Protocols.** and scales. On MoChaBench, we evaluate SyncNet confidence (Sync-C ↑) and feature distance (Sync-D ↓) on the 142 cases in the 152-case single-person subset for which both the generated and reference videos have a detected face and no scoring error. For THEval, we average each base metric over its finite outputs separately for Vidu S3-Avatar (am) and the reference videos (rm), normalize each metric as sm = 1 −|am −rm|/|rm|, and report the unweighted mean of the eight normalized scores as Overall. In Table 2, HOIVG (left column group) reports text alignment (TA), visual quality (VQ), motion quality (MQ), face similarity (FaceSim), aesthetic quality (AES), VBench image quality assessment (IQA), Sync-C ↑, and Sync-D ↓; GroundedInter (right column group) reports text alignment (CLIP\_text), audio–visual synchronization confidence (Sync\_conf), and gemini-4-argon step completion (Step and Full-step). In Table 4, RefVIE-Bench (left column group) uses gemini-3.8-flash full-video scoring (1–5 scale) under the benchmark rubric across Subject (Subj.), Background (Backg.), and Overall. TryAny-Bench (right column group) uses gemini-3.8-flash scoring (out of 10) across nine equal-weight dimensions—visual fidelity (VF), action synchronization (AS), environmental stability (ES), object integrity (OI), material fidelity (MF), size naturalness (SN), temporal stability (TS), anatomical integrity (AI), and dynamic plausibility (DP)—together with their unweighted arithmetic mean, reported as Overall.

Sparkle evaluates instruction-guided background changes **Sparkle Background-Replacement Evaluation.** across location, season, time, and style. We score the full source and edited videos with gemini-3.8-flash under the benchmark rubric on a 1–5 scale across six criteria: instruction compliance (IC), overall visual quality (OVQ), foreground integrity (FI), foreground motion consistency (FMC), background dynamics (BD), and background visual quality (BVQ). Each criterion is averaged within each category and then weighted equally across the four categories; Overall is the mean of the six criteria under the same category-balanced aggregation.

On S3-Bench-Avatar (Table 1), Speech-Driven Generation is evalu- **S3-Bench-Avatar Evaluation Protocol.** ated with gemini-3.8-flash and the six interactive tasks with gemini-4-argon. We report the per-task Overall score (1–5) alongside seven dimension metrics: visual quality (VQ, 1–5), identity consistency (ID, 1–5), reference fidelity (Ref., 1–5, marked N/A for tasks without optional visual references), temporal stability (Stab., 0–1), instruction following (Follow., 0–1), non-target preservation (Pres., 0–1), and continuity (Cont., 0–1). Overall is the equal-weight mean of the applicable dimension scores on a common 1–5 scale: each 0–1 score x is mapped to 1 + 4x, and dimensions marked N/A are excluded. We also compute SyncNet confidence, DINOv2 input–output cosine similarity, and valid sampling coverage as separate auxiliary diagnostics.

S3-Bench-Editing is scored with gemini-4-argon over the temporal **S3-Bench-Editing Evaluation Protocol.** intersection of the source and output videos across five 1–5 dimensions (Table 3): edit fulfillment (E), reference adherence (R), source preservation (P), temporal stability (T), and visual quality (Q). Per-case totals use relative weights E : R : P : T : Q = 30 : 15 : 20 : 10 : 10 normalized over the applicable dimensions (R is omitted for cases without optional visual references), and the benchmark Overall score is the unweighted mean across cases. We also report DOVER++ perceptual quality scores (0–1 scale) on full output videos as a separate diagnostic study.

S3-Bench-Game uses human pairwise preference evaluation com- **S3-Bench-Game Evaluation Protocol.** paring each baseline directly against Vidu S3-Game across five independently rated dimensions (Table 6): video quality (VQ), motion quality (MQ), first-frame consistency, temporal consistency, and Overall preference. Motion quality measures the perceived naturalness and coherence of movement in the generated video.

For each pairwise comparison in S3-Bench-Game, raters record baseline-preferred (G), tie (S), or Vidu S3-Game-preferred (B) outcomes. Table 6 reports the unadjusted percentages for these outcomes in the order Vidu S3-Game preferred, tie, and baseline preferred. To compute a tie-adjusted rate for each model, we split

tied votes equally between the two models and use the original counts in the denominator.

![Equation 13](assets/vidu-s3-real-time-interaction-editing-and-code-driven-gaming-5f2f8f32/eq-13.png)

A tie-adjusted rate above 0.5 indicates a net preference for that model, and a rate of 0.5 indicates no net preference.

We conduct human pairwise preference eval- **Human Pairwise Preference Evaluation Across S3-Bench.** uations across S3-Bench-Avatar, S3-Bench-Editing, and S3-Bench-Game using anonymized model outputs with randomized presentation positions within each paired comparison, rated by evaluators with relevant domain expertise. The human-evaluation protocol includes spot checks and quality control. Percentages are computed from the final outcome for each case and criterion. In each comparison, raters compare Vidu S3 against a baseline and record Vidu S3-preferred (B), tie (S), or baseline-preferred (G) outcomes separately for Overall preference and task-specific criteria; we report direct outcome percentages (B/N, S/N, and G/N, where N = G + S + B). The avatar preference study covers four task groups: camera motion (21 cases), mid-sequence changes (63 cases), instantaneous changes (42 cases), and Speech-Driven Generation (21 cases per baseline). S3-Bench-Editing evaluates 161 available cases against Decart Lucy 2.6 and 229 cases against XMAX X2.1, SANA-Streaming, and EdenLive.

### 6.2 Streaming Avatar Generation

On the 142 paired single-person clips of **Public Avatar Benchmarks:** **MoChaBench and THEval.** MoChaBench, Vidu S3-Avatar achieves higher Sync-C (6.6674 vs. 6.4090) and lower Sync-D (7.9544 vs. 8.1481) than the released MoCha reference videos, outperforming the reference set on both lip-sync metrics. On the 152-clip MoCha-152 set under THEval, Vidu S3-Avatar attains an Overall score of 0.8573 (the arithmetic mean of the eight normalized base metrics), with aggregate Synchronization of 0.9707, Video quality of 0.9475, and Naturalness of 0.6913, where Head motion dynamics is the lowest individual base metric (0.3268).

On HOIVG (Table 2, left column group), Vidu **Public Avatar Benchmarks: HOIVG and GroundedInter.** S3-Avatar outperforms measured TaoMate-R1 on six of the eight metrics, achieving higher text alignment (TA 7.678 vs. 7.601), visual and aesthetic quality (VQ 10.344 vs. 9.896; AES 0.4959 vs. 0.4692), identity preservation (FaceSim 0.8201 vs. 0.7684), and lip synchronization (Sync-C 8.866 vs. 6.680; lower Sync-D 7.351 vs. 8.065), whereas TaoMate-R1 attains higher MQ (4.391 vs. 4.377) and IQA (0.7442 vs. 0.7200). On GroundedInter (right column group), among models driven by the supplied speech, Vidu S3-Avatar leads all four metrics, with higher Full-step completion (56.93% vs. 22.06% for LongCat-Video-Avatar 1.6 and 21.64% for AptAvatar) and Step completion (79.71% vs. 51.58% and 50.39%), alongside higher CLIP\_text (0.3006 vs. 0.2968) and Sync\_conf (6.9911 vs. 6.7182 and 6.7233). Evaluated on GroundedInter with its own self-generated speech, TaoMate-R1 records 50.00% Full-step and 76.27% Step completion.

Vidu S3-Avatar achieves the highest native Overall score within **In-House Full-Function Avatar Evaluation.** each of the seven tasks in Table 1. In Speech-Driven Generation, it reaches an Overall score of 4.601, exceeding the runner-up Vidu S2-Avatar by 0.123. It also leads in VQ (4.784), Stab. (1.000), Follow. (0.773), and Cont. (0.985), and ranks second in ID (4.002) and Pres. (0.946). Its Follow. and Cont. scores exceed the external baselines’ ranges of 0.196–0.426 and 0.615–0.875, respectively, reflecting stronger adherence to timesegmented control prompts and continuity across segments. Across the six interactive tasks, Vidu S3-Avatar improves on Vidu S2-Avatar on every reported metric; its Overall scores span 3.215–3.888, compared with 2.713–3.216 for Vidu S2-Avatar and 2.317–3.177 for TaoMate-R1, while leading both baselines in reference fidelity, instruction following, and continuity.

**Table 1** Evaluation on S3-Bench-Avatar across seven tasks. Judge assignments and scoring protocols are described in Section 6.1.3. Visual quality (VQ), identity consistency (ID), reference fidelity (Ref.), and per-task Overall are scored on a 1–5 scale; temporal stability (Stab.), instruction following (Follow.), non-target preservation (Pres.), and continuity (Cont.) are measured on a 0–1 scale. N/A indicates tasks without optional visual references. Higher values are better; bold and underline mark the best and second-best results within each task and column (including ties at displayed precision).

## Model VQ ID

**Ref.** **Stab.** **Follow.** **Pres.** **Cont.** **Overall**

*Speech-Driven Generation* Vidu S2-Avatar 4.528 3.925 N/A 0.998 0.748 0.907 0.951 4.478 LTX-2 3.734 3.691 N/A 0.822 0.215 0.616 0.741 3.501 PixVerse R2 Persona 4.729 3.937 N/A 0.959 0.196 0.794 0.615 3.820 LongCat-Video-Avatar 1.6 4.278 N/A 0.996 0.311 0.929 0.863 4.112 **4.004** AptAvatar 4.532 3.988 N/A 0.988 0.370 0.931 0.850 4.179 TaoMate-R1 4.496 3.986 N/A 0.982 0.426 0.875 4.255 **0.978** 4.002 N/A 0.946 **Vidu S3-Avatar** **4.784** **1.000** **0.773** **0.985** **4.601**

*Mid-stream object changes* Vidu S2-Avatar 3.38 3.43 2.82 0.569 0.439 0.758 0.395 3.182 TaoMate-R1 3.44 2.53 0.419 0.097 0.786 0.035 2.737 **3.84** 3.60 **Vidu S3-Avatar** **3.77** **3.18** **0.655** **0.467** **0.892** **0.489** **3.509**

*Instantaneous clothing changes* Vidu S2-Avatar 3.75 3.28 2.53 0.772 0.506 0.296 0.443 3.090 TaoMate-R1 3.80 2.47 0.679 0.163 0.354 0.046 2.797 **4.34** 4.28 **Vidu S3-Avatar** **3.82** **3.51** **0.933** **0.703** **0.702** **0.563** **3.888**

*Instantaneous background replacement* Vidu S2-Avatar 3.53 3.17 2.26 0.683 0.183 0.329 0.375 2.749 TaoMate-R1 2.20 0.829 0.119 0.393 0.061 2.844 **4.33** **3.77** 4.10 3.62 **Vidu S3-Avatar** **3.70** **0.883** **0.496** **0.724** **0.606** **3.751**

*Mid-stream clothing changes* Vidu S2-Avatar 3.10 3.27 2.79 0.449 0.276 0.428 0.304 2.713 TaoMate-R1 3.24 2.44 0.292 0.112 0.266 0.022 2.317 **3.77** 3.74 **Vidu S3-Avatar** **3.61** **3.42** **0.520** **0.418** **0.657** **0.338** **3.215**

*Camera motion* Vidu S2-Avatar 3.73 3.26 N/A 0.907 0.378 0.554 0.238 3.216 TaoMate-R1 4.11 N/A 0.883 0.194 0.643 0.050 3.177 **3.87** 3.76 N/A **Vidu S3-Avatar** **4.30** **0.915** **0.412** **0.681** **0.266** **3.526**

*Walking into a new background* Vidu S2-Avatar 3.61 3.23 2.19 0.692 0.195 0.434 0.210 2.736 TaoMate-R1 4.27 2.20 0.703 0.070 0.402 0.063 2.732 **3.70** 3.60 **Vidu S3-Avatar** **4.32** **3.32** **0.810** **0.304** **0.699** **0.296** **3.382**

**Table 2** Measured comparisons on public avatar benchmarks, with HOIVG and GroundedInter in the left and right column groups, respectively. Metric definitions are given in Section 6.1.3. On GroundedInter, TaoMate-R1 uses self-generated speech and is unranked; the other models use supplied speech and are ranked together. Lower is better for Sync-D (↓), and higher is better for all other metrics. Bold and underline mark the best and second-best results within each ranked group. Dashes indicate unreported results; Vidu S3-Avatar is placed last and highlighted in light blue.

## HOIVG

## GroundedInter

## CLIP

## Sync

## Step

## Full-step

**IQA Sync-C Sync-D** ↓ **Model** **TA** **VQ** **MQ FaceSim** **AES**

## text

## conf

## (%)

## (%)

TaoMate-R1 7.601 9.896 **4.391** 0.7684 0.4692 **0.7442** 6.680 8.065 0.2961 0.5201 76.27 50.00 LongCat-Video- — — — — — — — — 0.2968 6.7182 51.58 22.06 Avatar 1.6

AptAvatar — — — — — — — — 0.2968 6.7233 50.39 21.64

**Vidu S3-Avatar 7.678 10.344** 4.377 **0.8201 0.4959** 0.7200 **8.866** **7.351 0.3006 6.9911 79.71** **56.93**

Across the six interactive tasks in Table 1, Vidu S3-Avatar obtains its **Avatar Capability Boundary Analysis.** highest Overall scores on instantaneous clothing changes (3.888) and instantaneous background replacement (3.751), with Stab. of 0.883–0.933 and Cont. of 0.563–0.606. Camera motion (3.526) and mid-stream object changes (3.509) achieve intermediate Overall scores: camera motion pairs high VQ (4.30) and Stab. (0.915) with lower Cont. (0.266), whereas mid-stream object changes reach Pres. of 0.892 and Stab. of 0.655. Walking into a new background (3.382; Follow. 0.304, Cont. 0.296) and mid-stream clothing changes (3.215; Stab. 0.520, Cont. 0.338) are the lowest-scoring interactive settings, pointing to instruction following and continuity during gradual transitions as key directions for future improvement.

## Camera motion

**Vidu S3-Avatar preferred** **Tie** **Baseline preferred**

## Criterion

Vidu S2-Avatar vs Vidu S3-Avatar S3 (%) Tie (%) Baseline (%)

**Overall** **76.2** **19.0** **4.8**

Motion quality 9.5 85.7 4.8

Video quality 28.6 42.9 28.6

First-frame consistency 90.5 9.5 0.0

Temporal consistency 57.1 23.8 19.0

Audio–video synchronization 57.1 42.9 0.0

Instruction following 4.8 95.2 0.0

**Figure 17** Human pairwise preference for camera motion on S3-Bench-Avatar (21 cases). Overall and six criteria are

On camera motion (Figure 17), Vidu S3-Avatar receives **Human Pairwise Preference on S3-Bench-Avatar.** 76.2% Overall preference against Vidu S2-Avatar, compared with 4.8% for Vidu S2-Avatar and 19.0% ties. Its direct preference reaches 90.5% on first-frame consistency and 57.1% on temporal consistency. Motion quality and instruction following are predominantly tied (85.7% and 95.2%, respectively), while video quality receives equal direct preference for both models (28.6% each).

## Mid-sequence changes

**Vidu S3-Avatar preferred** **Tie** **Baseline preferred**

## Criterion

Vidu S2-Avatar vs Vidu S3-Avatar S3 (%) Tie (%) Baseline (%)

**Overall** **66.7** **25.4** **7.9**

Motion quality 17.5 74.6 7.9

Video quality 27.0 49.2 23.8

First-frame consistency 81.0 17.5 1.6

Temporal consistency 52.4 38.1 9.5

Audio–video synchronization 63.5 36.5 0.0

Instruction following 19.0 69.8 11.1

Edited-region consistency 65.1 34.9 0.0

Unedited-region stability 28.6 68.3 3.2

Human–object interaction 17.5 77.8 4.8

**Figure 18** Human pairwise preference for mid-sequence changes on S3-Bench-Avatar (63 cases). Overall and nine criteria are rated separately. Bars report direct case percentages: S3 preferred (B/N), tied (S/N), and baseline preferred (G/N).

For mid-sequence changes (Figure 18), Vidu S3-Avatar receives 66.7% Overall preference against Vidu S2-Avatar. Its direct preference reaches 81.0% on first-frame consistency, 65.1% on edited-region consistency, and 52.4% on temporal consistency, while human–object interaction and unedited-region stability are predominantly tied at 77.8% and 68.3%, respectively.

## Instantaneous changes

**Vidu S3-Avatar preferred** **Tie** **Baseline preferred**

## Criterion

Vidu S2-Avatar vs Vidu S3-Avatar S3 (%) Tie (%) Baseline (%)

**Overall** **100.0** **0.0** **0.0**

Motion quality 35.7 54.8 9.5

Video quality 40.5 38.1 21.4

First-frame consistency 38.1 61.9 0.0

Temporal consistency 78.6 16.7 4.8

Audio–video synchronization 71.4 28.6 0.0

Instruction following 38.1 50.0 11.9

Instant change / editing 69.0 31.0 0.0

Edited-region consistency 97.6 2.4 0.0

Unedited-region stability 57.1 35.7 7.1

**Figure 19** Human pairwise preference for instantaneous changes on S3-Bench-Avatar (42 cases). Overall and nine criteria are rated separately. Bars report direct case percentages: S3 preferred (B/N), tied (S/N), and baseline preferred (G/N).

In instantaneous changes (Figure 19), Vidu S3-Avatar receives 100.0% Overall preference against Vidu S2- Avatar. Its direct preference reaches 97.6% on edited-region consistency, 78.6% on temporal consistency, and 69.0% on instant change / editing. Motion quality shows a narrower preference margin, with 35.7% for Vidu S3-Avatar, 9.5% for Vidu S2-Avatar, and 54.8% ties.

## Speech-Driven Generation

**Vidu S3-Avatar preferred** **Tie** **Baseline preferred**

Vidu S2-Avatar **Criterion** vs Vidu S3-Avatar

LTX2 vs Vidu S3-Avatar

PixVerse R2 Persona

vs Vidu S3-Avatar

S3 / Tie / Baseline (%)

**81.0** **14.3** **4.8** **85.7** **14.3** **0.0** **100.0** **0.0** **0.0** **Overall**

14.3 76.2 9.5 33.3 38.1 28.6 23.8 0.0 76.2 Motion quality

9.5 85.7 4.8 66.7 14.3 19.0 61.9 9.5 28.6 Video quality

100.0 0.0 0.0 61.9 28.6 9.5 90.5 9.5 0.0 First-frame consistency

71.4 28.6 0.0 52.4 23.8 23.8 61.9 4.8 33.3 Temporal consistency

61.9 38.1 0.0 38.1 23.8 38.1 61.9 4.8 33.3 Audio–video synchronization

4.8 71.4 23.8 85.7 14.3 0.0 100.0 0.0 0.0 Instruction following

**Figure 20** Human pairwise preference for Speech-Driven Generation on S3-Bench-Avatar across 21 cases per baseline, with Overall and six individual criteria rated separately. Within each baseline column, triplets report direct case percentages for S3 preferred (B/N), tied (S/N), and baseline preferred (G/N), from left to right.

In Speech-Driven Generation (Figure 20), Vidu S3-Avatar receives 81.0%, 85.7%, and 100.0% Overall preference against Vidu S2-Avatar, LTX-2, and PixVerse R2 Persona, respectively. Vidu S2-Avatar leads on instruction following (23.8% vs. 4.8%; 71.4% ties), and PixVerse R2 Persona leads on motion quality (76.2% vs. 23.8%), while Vidu S3-Avatar and LTX-2 receive equal audio–video synchronization preference (38.1% each).

Figures 21 and 23 illustrate the seven tasks in S3-Bench-Avatar, and **Avatar Qualitative Comparisons.** Figures 22 and 24–28 compare sampled frames under identical inputs. In mid-stream object and clothing transitions, Vidu S3-Avatar accurately introduces the teddy bear, mug, and books as well as the requested garments and denim hat, whereas Vidu S2-Avatar retains the mug in later frames and TaoMate-R1 exhibits partially blended garment regions. In camera motion and background transitions, Vidu S3-Avatar follows the requested close-up and wider framing alongside updated scenes, whereas TaoMate-R1 and Vidu S2-Avatar retain earlier framing, garments, or backgrounds in later sampled frames.

## (a)

Initial image

## Prompt

Turn head, make a finger heart, clap, and wave hello.

## (c)

Initial image

References

## (b)

Initial image

## Prompt

Zoom in, zoom out, and dolly in.

## (d)

Initial image

Reference

**Figure 21 Avatar Overview (Part 1).** Example tasks from the avatar suite: (a) Speech-Driven Generation (turn head, make a finger heart, clap, and wave hello), (b) Camera Motion (zoom in, zoom out, and dolly in), (c) Instant Clothing Changes from an initial image and garment references, and (d) Clothing Changes with a garment reference.

## Prompt

Initial image

Touch the glasses, lift a red book, spread both palms, touch the stacked books.

TaoMate-R1

Vidu S2-Avatar

**Vidu S3-Avatar**

**Figure 22 Speech-Driven Generation.** Qualitative comparison for generating a speaking avatar from an initial image,

## (a)

Initial image

References

## (c)

Initial image

Reference

## (b)

Initial image

References

**Figure 23 Avatar Overview (Part 2).** Additional tasks from the avatar suite conditioned on an initial image and references: (a) Instant Background Changes, (b) Object Changes, and (c) Walking into a New Scene.

## Prompt

Hold up the teddy bear, white mug, and books in sequence.

Vidu S2-Avatar

TaoMate-R1

**Vidu S3-Avatar**

Initial image

References

**Figure 24 Object Changes.** Qualitative comparison for sequential object interaction from an initial image and object

## Prompt

Put on and take off the reference garments in sequence.

Initial image

References

TaoMate-R1

Vidu S2-Avatar

**Vidu S3-Avatar**

**Figure 25 Clothing Changes.** Qualitative comparison for sequential garment transitions from an initial image and garment references, prompted to put on and take off the reference garments in sequence.

## Prompt

Initial image

Zoom in to head and shoulders, pull back, push in to face and hand, pull back.

TaoMate-R1

Vidu S2-Avatar

**Vidu S3-Avatar**

**Figure 26 Camera Motion.** Qualitative comparison for camera-motion control from an initial image, prompted to zoom in to the head and shoulders, pull back, push in to the face and hand, and pull back.

## Prompt

Instantly switch between the reference tops.

TaoMate-R1

Vidu S2-Avatar

**Vidu S3-Avatar**

Initial image

References

**Figure 27 Instant Clothing Changes.** Qualitative comparison for instant garment switching from an initial image and garment references, prompted to instantly switch between the reference tops.

## Prompt

Switch between the reference backgrounds.

TaoMate-R1

Vidu S2-Avatar

**Vidu S3-Avatar**

Initial image

References

0:10 0:14 0:16

**Figure 28 Instant Background Changes.** Qualitative comparison for background switching from an initial image and scene references, showing selected frames at 0:10, 0:14, and 0:16.

### 6.3 Streaming Video Editing

On S3-Bench-Editing (Table 3), Vidu S3-Editing achieves the highest **In-House Video Editing Evaluation.** Overall score among all compared models on both the full 229-case benchmark (3.53 vs. 3.13 for XMAX X2.1, 2.25 for SANA-Streaming, and 2.24 for EdenLive) and the short-video subset (3.50 vs. 3.11 for XMAX X2.1, 3.07 for Decart Lucy 2.6, 2.27 for SANA-Streaming, and 2.20 for EdenLive). On the full benchmark, it leads every dimension, with the largest gains over XMAX X2.1 in source preservation P (+0.74, 3.80 vs. 3.06), visual quality Q (+0.69, 3.71 vs. 3.02), and temporal stability T (+0.64, 3.75 vs. 3.11), alongside higher edit fulfillment E (3.31 vs. 3.17) and reference adherence R (3.37 vs. 3.28). In the DOVER++ perceptual quality evaluation on full output videos, Vidu S3-Editing scores 0.5950, ahead of XMAX X2.1 (0.5134), EdenLive (0.4377), and SANA-Streaming (0.3998).

**Table 3** Evaluation on S3-Bench-Editing using gemini-4-argon on the full benchmark (229 cases) and the shortvideo subset (cases over 60 s excluded). Edit fulfillment (E), reference adherence (R), source preservation (P), temporal stability (T), visual quality (Q), and Overall are rated on a 1–5 scale. Bold and underline denote the best and second-best scores within each split (including ties at displayed precision).

## Model E R

## P T Q Overall

*Full benchmark* XMAX X2.1 3.17 3.28 3.06 3.11 3.02 3.13 SANA-Streaming 2.26 2.08 2.36 2.33 2.16 2.25 EdenLive 2.33 2.39 2.06 2.24 2.16 2.24 **Vidu S3-Editing** **3.31** **3.37** **3.80** **3.75** **3.71** **3.53**

*Short-video subset* XMAX X2.1 3.21 3.09 3.57 3.13 2.99 3.11 Decart Lucy 2.6 2.92 3.19 3.61 3.16 3.38 3.07 SANA-Streaming 2.26 2.41 3.08 2.36 2.18 2.27 EdenLive 2.26 2.05 2.72 2.16 2.11 2.20 **Vidu S3-Editing** **3.27** **3.86** **3.94** **3.74** **3.74** **3.50**

**Table 4** Quantitative comparison on public streaming video editing benchmarks. RefVIE-Bench (left, 1–5) reports Subject (Subj.), Background (Backg.), and Overall scores; TryAny-Bench (right, out of 10) reports nine dimensions (defined in Section 6.1.3) and their unweighted mean as Overall. Both use gemini-3.8-flash. Higher is better; bold and underline mark the best and second-best results in each column. Dashes indicate unreported results. The Vidu S3-Editing row is highlighted in light blue.

## RefVIE-Bench

## Model Subj. Backg. Overall VF

**AS** **ES** **OI** **MF** **SN** **TS** **AI** **DP Overall**

## TryAny-Bench

JoyAI-Video-Edit 3.438 2.467 3.1139 **6.461** 6.599 6.912 5.982 6.516 6.677 6.770 6.595 6.498 6.5566 LiveEdit — — — 6.005 6.779 6.880 4.539 4.525 5.590 6.544 6.369 6.277 5.9452 StreamEdit — — — 5.277 6.788 6.880 4.134 4.244 4.696 5.880 5.802 5.848 5.5054 (Self-Forcing)

SVEET 2.046 2.175 2.0750 4.300 6.843 5.922 3.922 3.853 4.677 5.719 5.585 5.737 5.1731 — 4.184 6.885 6.539 3.221 3.240 3.820 5.364 5.742 5.701 4.9662 SANA-Streaming 2B — —

**3.425 3.6750** 6.369 **6.995 6.982 6.668 6.779 6.917 6.802 6.866 6.770 6.7942** **Vidu S3-Editing** **3.800**

In Table 4, Vidu S3-Editing leads all three RefVIE-Bench metrics, achieving **Public Video Editing Benchmarks.** an Overall score of 3.6750 compared with 3.1139 for JoyAI-Video-Edit and 2.0750 for SVEET. Relative to JoyAI- Video-Edit, its margin is larger on Background replacement (3.425 vs. 2.467) than on Subject replacement (3.800 vs. 3.438). On TryAny-Bench, Vidu S3-Editing attains the highest Overall score among the six compared models (6.7942 vs. 6.5566 for JoyAI-Video-Edit) and ranks first on eight of the nine dimensions. Its largest gains over JoyAI-Video-Edit appear in object integrity (OI 6.668 vs. 5.982) and action synchronization (AS 6.995 vs. 6.599), with additional leads in environmental stability (ES 6.982 vs. 6.912), material fidelity (MF 6.779 vs. 6.516), anatomical integrity (AI 6.866 vs. 6.595), and dynamic plausibility (DP 6.770 vs. 6.498), while JoyAI-Video-Edit leads in visual fidelity (VF 6.461 vs. 6.369).

**Table 5** Quantitative comparison on Sparkle (458 cases) for instruction-guided video background replacement. Scores are evaluated with gemini-3.8-flash on a 1–5 scale across the six benchmark criteria defined in Section 6.1.3. Each criterion is averaged within each category and weighted equally across the four editing categories; Overall is the mean of the six criteria. Higher values are better; bold and underline mark the best and second-best results in each column. The Vidu S3-Editing row is highlighted in light blue.

## Model IC OVQ

**FI** **FMC** **BD** **BVQ** **Overall**

JoyAI-Video-Edit 2.897 3.214 2.710 3.031 3.1469 **3.516** **3.514** LiveEdit 3.328 2.902 3.121 3.320 3.044 3.0776 **2.750** SANA-Streaming 2B 3.198 2.736 2.856 3.172 2.622 2.926 2.9185 StreamEdit 2.054 2.037 2.052 2.054 2.022 2.041 2.0434 (Self-Forcing)

StreamDiffusionV2 2.007 2.004 2.000 2.007 2.007 2.007 2.0052

3.330 3.330 2.742 **Vidu S3-Editing** **3.033** **3.325** **3.134** **3.1488**

Sparkle extends the public editing evaluation to instruction- **Instruction-Guided Background Replacement.** guided background changes in location, season, time, and style (Table 5). Vidu S3-Editing attains an Overall score of 3.1488, compared with 3.1469 for JoyAI-Video-Edit and 3.0776 for LiveEdit. Across the six criteria, Vidu S3-Editing ranks first in overall visual quality (OVQ 3.033), foreground integrity (FI 3.325), and background visual quality (BVQ 3.134), and ranks second in instruction compliance (IC 3.330), foreground motion consistency (FMC 3.330), and background dynamics (BD 2.742). These leads in OVQ, FI, and BVQ indicate that Vidu S3-Editing generates high-quality target backgrounds while preserving the foreground subject across instruction-guided scene changes.

## (a)

References

## Prompt

Add the veiled hat and use the reference dancer.

Source Source

## (b)

Reference

## Prompt

Remove the tie; use a night city street.

**Vidu S3-Editing** **Vidu S3-Editing**

**Figure 29 Editing Overview (Local and Replacement Tasks).** Representative editing examples showing reference inputs, reference dancer) and (b) Tie Removal and Background Replacement (remove the tie and use a night city street).

source video frames, and edited outputs: (a) Hat Addition and Subject Replacement (add the veiled hat and use the

## Video editing

**Vidu S3-Editing preferred** **Tie** **Baseline preferred**

Decart Lucy 2.6 **Criterion** vs Vidu S3-Editing

XMAX X2.1 vs Vidu S3-Editing

SANA-Streaming vs Vidu S3-Editing

EdenLive vs Vidu S3-Editing

S3 / Tie / Baseline (%)

**73.3** **13.7** **13.0** **95.2** **4.4** **0.4** **99.6** **0.4** **0.0** **100.0** **0.0** **0.0** **Overall**

53.4 44.1 2.5 68.1 31.4 0.4 92.1 7.9 0.0 97.4 2.6 0.0 Motion quality

58.4 25.5 16.1 92.6 7.4 0.0 99.6 0.4 0.0 99.1 0.4 0.4 Video quality

28.0 41.6 30.4 74.2 24.0 1.7 92.1 7.0 0.9 94.8 3.5 1.7 Temporal consistency

49.7 39.8 10.6 57.2 37.1 5.7 95.6 4.4 0.0 95.6 3.9 0.4 Instruction following

54.7 32.9 12.4 58.5 26.2 15.3 95.2 4.4 0.4 94.8 3.5 1.7 Edited-region consistency

23.0 59.6 17.4 63.8 34.1 2.2 81.2 9.6 9.2 88.2 6.6 5.2 Unedited-region stability

**Figure 30** Human pairwise preference on S3-Bench-Editing for Overall and six individual criteria. Decart Lucy 2.6 uses 161 available cases; each other baseline comparison uses 229 cases. Within each baseline column, triplets report direct case percentages for S3 preferred (B/N), tied (S/N), and baseline preferred (G/N), from left to right.

Figure 30 reports Overall preference rates of 73.3%, **Human Pairwise Preference on S3-Bench-Editing.** 95.2%, 99.6%, and 100.0% for Vidu S3-Editing against Decart Lucy 2.6, XMAX X2.1, SANA-Streaming, and EdenLive, respectively. Vidu S3-Editing is preferred across all six individual editing criteria against XMAX X2.1, SANA-Streaming, and EdenLive. Against Decart Lucy 2.6, it leads on motion quality, video quality, instruction following, and edited-region consistency, whereas temporal consistency is closely matched (28.0% vs. 30.4%, with 41.6% ties) and unedited-region stability shows a high tie rate (59.6%) with a slight lead for Vidu S3-Editing.

Across both evaluation splits, Vidu S3-Editing leads all four editing- **Editing Complexity Stratification.** complexity strata: single-edit, simultaneous combined-edit, two-stage sequential-edit, and three-stage sequential-edit. On the full benchmark, these four strata contain 60, 50, 101, and 18 cases, respectively. There, Vidu S3-Editing scores 3.48, 3.37, 3.63, and 3.65 across the four strata, compared with 3.04, 3.13, 3.16, and 3.33 for XMAX X2.1, while SANA-Streaming and EdenLive range from 2.13 to 2.40.

On the short-video subset, Vidu S3-Editing scores 3.48, 3.37, 3.60, and 3.65, ahead of XMAX X2.1 (3.05, 3.12, 3.11, 3.33) and Decart Lucy 2.6 (3.00, 3.04, 3.08, 3.28). In both splits, simultaneous combined edits record lower scores than the two-stage and three-stage sequential-edit strata.

Figures 29–32 illustrate reference-guided and instruction-guided **Video Editing Qualitative Comparisons.** editing, and Figures 33–40 compare eight representative cases at aligned source timestamps. Vidu S3-Editing applies composite edits while preserving visible poses, non-target clothing, and scene layout. In cases combining local editing with subject replacement, background replacement, or visual effects—such as adding a veiled hat while replacing the dancer, removing a red necktie while replacing the background with a night street, or adding a pink cap and feathered wings—XMAX X2.1 and Decart Lucy 2.6 omit the hat or cap or alter unedited garments, while SANA-Streaming and EdenLive exhibit blur and identity drift; Vidu S3-Editing completes both requested modifications in the sampled frames.

## (a)

## Prompt

Add the pink cap and white feathered wings.

Source Source

## (b)

References

## Prompt

Use the reference woman and a sandy beach.

**Vidu S3-Editing** **Vidu S3-Editing**

## (c)

References

## Prompt

Use the reference man and add the puppy filter.

Source Source

## (d)

Reference

## Prompt

Use the reference room and add pink hearts.

**Vidu S3-Editing** **Vidu S3-Editing**

**Figure 31 Editing Overview (Combined Tasks).** Multi-aspect editing examples on source videos: (a) Cap Addition and Visual Effects (add the pink cap and white feathered wings), (b) Subject and Background Replacement (use the reference woman and a sandy beach), (c) Subject Replacement and Visual Effects (use the reference man and add the puppy filter), and (d) Background Replacement and Visual Effects (use the reference room and add pink hearts).

## (a)

Reference

## Prompt

Render the whole video in the reference ink-wash style.

Source Source

## (b)

Reference

## Prompt

Apply a soft, warm cream color palette.

**Vidu S3-Editing** **Vidu S3-Editing**

## (c)

Reference

## Prompt

Replace the dancer with the reference 3D character and add a soft glow.

Source Source

## (d)

Reference

## Prompt

Swap in the hoodie in a Hong Kong neon night look.

**Vidu S3-Editing** **Vidu S3-Editing**

**Figure 32 Editing Overview (Style and Replacement Tasks).** Style transfer and replacement examples on source videos: (a) Ink Wash style transfer, (b) Warm Cream color restyling, (c) 3D Character Replacement and Visual Effects (replace the (swap in the hoodie in a Hong Kong neon night look).

dancer with the reference 3D character and add a soft glow), and (d) Hoodie Replacement and Neon Night Restyling

## Prompt

Add the veiled hat and use the reference dancer.

Source video

XMAX X2.1

SANA-Streaming

EdenLive

**Vidu S3-Editing**

**Figure 33 Hat Addition and Subject Replacement.**

## Prompt

Remove the tie; use a night city street.

Source video

XMAX X2.1

SANA-Streaming

EdenLive

**Vidu S3-Editing**

**Figure 34 Tie Removal and Background Replacement.**

References

Reference

## Prompt

Add the pink cap and white feathered wings.

Source video

Decart Lucy 2.6

XMAX X2.1

SANA-Streaming

**Vidu S3-Editing**

**Figure 35 Cap Addition and Visual Effects.**

## Prompt

Use the reference woman and a sandy beach.

Source video

XMAX X2.1

SANA-Streaming

EdenLive

**Vidu S3-Editing**

**Figure 36 Subject and Background Replacement.**

Reference

References

## Prompt

Render the whole video in the reference ink-wash style.

Source video

XMAX X2.1

SANA-Streaming

EdenLive

**Vidu S3-Editing**

**Figure 37 Style Transfer: Ink Wash.**

## Prompt

Reference

Reference

Replace the dancer with the reference 3D character and add a soft glow.

Source video

XMAX X2.1

SANA-Streaming

EdenLive

**Vidu S3-Editing**

**Figure 38 3D Character Replacement and Visual Effects.**

## Prompt

Use the reference man and add the puppy filter.

Source video

Decart Lucy 2.6

XMAX X2.1

SANA-Streaming

**Vidu S3-Editing**

**Figure 39 Subject Replacement and Visual Effects.**

## Prompt

Use the reference room and add pink hearts.

Source video

XMAX X2.1

SANA-Streaming

EdenLive

**Vidu S3-Editing**

**Figure 40 Background Replacement and Visual Effects.**

References

Reference

### 6.4 Code-Driven Gaming

**Table 6** Human pairwise preferences on S3-Bench-Game. The top panel reports 89 rendering cases (5 s), and the bottom panel reports 35 world-model cases (10 s). Each bar gives the percentages of cases in which raters preferred Vidu S3-Game, recorded a tie, or preferred the baseline, in that order. Overall preference, motion quality, video quality, first-frame consistency, and temporal consistency were rated independently.

## Game rendering

**Vidu S3-Game preferred** **Tie** **Baseline preferred**

SolarRenderer **Criterion** vs Vidu S3-Game

89 cases  /  5 s

StreamRender-H3

Invoker-Render vs Vidu S3-Game

vs Vidu S3-Game

S3 / Tie / Baseline (%)

**41.6** **30.3** **28.1** **49.4** **34.8** **15.7** **58.4** **28.1** **13.5** **Overall**

3.4 93.3 3.4 28.1 68.5 3.4 66.3 32.6 1.1 Motion quality

20.2 60.7 19.1 43.8 47.2 9.0 48.3 33.7 18.0 Video quality

25.8 70.8 3.4 25.8 68.5 5.6 21.3 73.0 5.6 First-frame consistency

29.2 41.6 29.2 34.8 39.3 25.8 31.5 36.0 32.6 Temporal consistency

## World-model generation

**Vidu S3-Game preferred** **Tie** **Baseline preferred**

Happy Oyster **Criterion** vs Vidu S3-Game

Genie 4 vs Vidu S3-Game

35 cases  /  10 s

Hy-Nomas vs Vidu S3-Game

LingBot World 2.0

vs Vidu S3-Game

S3 / Tie / Baseline (%)

**77.1** **20.0** **2.9** **80.0** **20.0** **0.0** **82.9** **11.4** **5.7** **91.4** **5.7** **2.9** **Overall**

91.4 8.6 0.0 97.1 2.9 0.0 97.1 2.9 0.0 94.3 5.7 0.0 Motion quality

37.1 42.9 20.0 28.6 42.9 28.6 31.4 45.7 22.9 65.7 31.4 2.9 Video quality

11.4 82.9 5.7 31.4 62.9 5.7 20.0 74.3 5.7 5.7 88.6 5.7 First-frame consistency

28.6 42.9 28.6 37.1 25.7 37.1 40.0 40.0 20.0 82.9 5.7 11.4 Temporal consistency

Hy-Nomas uses the sinbad camera trajectory. LingBot World 2.0 uses keyboard controls.

Our evaluation in this section focuses on rendered gameplay clips in the 5 s rendering track and the 10 s world-model track. The reported comparisons assess perceived video quality, motion quality, consistency, and human preference in these clips; they do not test runtime code updates, interaction-rule correctness, or the persistence of executable state across scenes.

In the 5 s rendering track of S3-Bench-Game (Table 6), we compare Vidu S3-Game with SolarRenderer, StreamRender-H3, and Invoker-Render. In the 10 s world-model track, Vidu S3-Game renders the low-fidelity RGB stream of a low-poly game generated by a coding agent and controlled via WASD inputs; we compare it with Happy Oyster \[99\] and Genie 4 (conditioned on a stylized starting image, scene-description text, and interactive keyboard controls for movement and camera rotation), Hy-Nomas \[100\] (conditioned on sinbad camera trajectories), and LingBot World 2.0 (conditioned on keyboard controls).

On the 35-case, 10 s world-model generation track of S3-Bench- **Code-Driven Gaming: World-Model Track.** Game (Table 6), Vidu S3-Game leads in Overall preference across all four baselines, reaching tie-adjusted preference rates of 0.8714 against Happy Oyster, 0.9000 against Genie 4, 0.8857 against Hy-Nomas (sinbad camera trajectory), and 0.9429 against LingBot World 2.0 (keyboard), corresponding to direct win rates of 77.1%–91.4%. Motion quality yields the largest margins (0.9571–0.9857 tie-adjusted; 91.4%–97.1% direct wins). Video quality against Genie 4, first-frame consistency against LingBot World 2.0, and temporal consistency against Happy Oyster and Genie 4 show no net preference at 0.5000, while Vidu S3-Game leads on all remaining criteria.

On the 89-case, 5 s rendering track (Table 6), Vidu S3-Game **Code-Driven Gaming: Rendering Track.** leads all three baselines in Overall preference, with tie-adjusted rates of 0.5674 against SolarRenderer, 0.6685 against StreamRender-H3, and 0.7247 against Invoker-Render (41.6%–58.4% direct wins). Against SolarRenderer, Vidu S3-Game leads in first-frame consistency (0.6124), and the video-quality comparison yields tie-adjusted preference rates of 0.5056 for Vidu S3-Game and 0.4944 for SolarRenderer; motion quality (93.3% direct ties) and temporal consistency show no net preference at 0.5000 for both models. It leads StreamRender-H3 across all five criteria (0.5449–0.6742). Against Invoker-Render, Vidu S3-Game leads in motion quality (0.8258), video quality (0.6517), and first-frame consistency (0.5787), whereas temporal consistency yields tie-adjusted rates of 0.5056 for Invoker-Render and 0.4944 for Vidu S3-Game (32.6% vs. 31.5% direct wins).

The tie-adjusted rates cited here use the original vote counts. **Tie-Adjusted vs. Direct Preference Breakdown.** Table 6 shows the corresponding direct preferences and ties. For example, in the Overall comparison with SolarRenderer, raters preferred Vidu S3-Game in 37 of the 89 rendering cases, recorded 27 ties, and preferred SolarRenderer in 25. These outcomes account for 41.6%, 30.3%, and 28.1% of the cases. Splitting the ties equally gives Vidu S3-Game a tie-adjusted rate of (37 + 27/2)/89 ≈0.5674.

Input

8% 30% 52% 74% 92%

Source gameplay

Invoker-Render

StreamRender-H3

SolarRenderer

**Vidu S3-Game**

**Figure 41 City (Rendering Track).**

Input

8% 30% 52% 74% 92%

Source gameplay

Invoker-Render

StreamRender-H3

SolarRenderer

**Vidu S3-Game**

**Figure 42 Battlefield (Rendering Track).**

Input

8% 30% 52% 74% 92%

Source gameplay

Invoker-Render

StreamRender-H3

SolarRenderer

**Vidu S3-Game**

**Figure 43 Island (Rendering Track).**

Input

8% 30% 52% 74% 92%

Source gameplay

Genie 4

Happy Oyster

LingBot World 2.0 (C)

LingBot World 2.0 (K)

Hy-Nomas

**Vidu S3-Game**

**Figure 44 Papercut (World-Model Track).**

Frames sampled at 8%, 30%, 52%, 74%, and 92% of sequence **Code-Driven Gaming Qualitative Cases.** progress illustrate lighting, style, and scene layout across both gaming tracks. In the rendering track (Figures 41–43 and 45), Vidu S3-Game preserves bridge, trench, and shoreline geometry while synthesizing night reflections and water splashes; by contrast, StreamRender-H3 introduces red-and-blue color artifacts in later city frames, and SolarRenderer produces darker battlefield and island textures. In the world-model track (Figures 44 and 46–48), Vidu S3-Game maintains the target artistic styles and architectural landmarks, whereas LingBot World 2.0 drifts toward photorealistic colors in the ink-wash scene and Genie 4 and Hy-Nomas exhibit blur, overexposure, or black borders in later frames.

Source gameplay

Invoker-Render

StreamRender-H3

**Figure 45 Water Interaction (Rendering Track).**

Input

**Vidu S3-Game**

SolarRenderer

8% 30% 52% 74% 92%

Source gameplay

Genie 4

Happy Oyster

LingBot World 2.0 (C)

LingBot World 2.0 (K)

Hy-Nomas

**Vidu S3-Game**

**Figure 46 Charcoal Sketch (World-Model Track).**

Input

8% 30% 52% 74% 92%

Source gameplay

Genie 4

Happy Oyster

LingBot World 2.0 (C)

LingBot World 2.0 (K)

Hy-Nomas

**Vidu S3-Game**

**Figure 47 Knitted Textile (World-Model Track).**

Input

8% 30% 52% 74% 92%

Source gameplay

Genie 4

Happy Oyster

LingBot World 2.0 (C)

LingBot World 2.0 (K)

Hy-Nomas

**Vidu S3-Game**

**Figure 48 Ink Wash (World-Model Track).**

## 7 Conclusion

Vidu S3 lets users steer an ongoing video stream through character interaction, live editing, and gameplay. S3-Avatar responds to speech, text instructions, and updated visual references. S3-Editing applies instructions to incoming video and aligns each output frame with its source frame to preserve motion and timing. In S3-Game, agents write and update the code that governs play, the game engine renders low-fidelity RGB frames, and a streaming neural renderer gives those frames the chosen visual style. All three systems stream 1080p video in real time on consumer GPUs. They also support synchronized left- and right-eye views. On S3-Bench, Vidu S3 achieved the highest overall scores on all seven avatar tasks and on video editing. On the game-rendering and world-model generation tracks, human evaluators gave S3-Game higher overall preference scores than every baseline in the pairwise comparisons.

## References

\[1\] Tim Brooks, Bill Peebles, Connor Holmes, Will DePue, Yufei Guo, Li Jing, David Schnurr, Joe Taylor, Troy Luhman, Eric Luhman, Clarence Ng, Ricky Wang, and Aditya Ramesh. Video generation models as world simulators. 2024.

\[2\] Google DeepMind. Veo: A text-to-video generation system. Technical report, Google DeepMind, 2025. Veo 3 Tech Report.

\[3\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025.

\[4\] Team Seedance, De Chen, Liyang Chen, Xin Chen, Ying Chen, Zhuo Chen, Zhuowei Chen, Feng Cheng, Tianheng Cheng, Yufeng Cheng, et al. Seedance 2.0: Advancing video generation for world complexity. *arXiv preprint* *arXiv:2604.14148*, 2026.

\[5\] Jintao Zhang, Kai Jiang, Jintao Chen, Xu Wang, Deyuan Liu, Jungang Li, Dechuang Chen, Ming Lin, Jingjiang Zhou, Haopeng Jin, et al. Vidu S2: Real-time interactive, editable, and spatial video generation. *arXiv preprint* *arXiv:2609.11638*, 2026.

\[6\] Jintao Zhang, Kai Jiang, Jintao Chen, Xu Wang, Yang Luo, Yuji Wang, Dechuang Chen, Jungang Li, Chengyang Ye, Marco Chen, et al. Vidu S1: A real-time interactive video generation model. *arXiv preprint arXiv:2607.03118*, 2026.

\[7\] Ahmed Hassanien, Mohamed Elgharib, Ahmed Selim, Sung-Ho Bae, Mohamed Hefeeda, and Wojciech Matusik. Large-scale, fast and accurate shot boundary detection through spatio-temporal convolutional neural networks. *arXiv preprint arXiv:1705.03281*, 2017.

\[8\] Shitao Tang, Litong Feng, Zhanghui Kuang, Yimin Chen, and Wei Zhang. Fast video shot transition localization with

deep structured models. In *Computer Vision – ACCV 2018*, pages 577–592, 2019.

\[9\] Haoning Wu, Erli Zhang, Liang Liao, Chaofeng Chen, Jingwen Hou, Annan Wang, Wenxiu Sun, Qiong Yan, and

Weisi Lin. Exploring video quality assessment on user generated contents from aesthetic and technical perspectives.

In *Proceedings of the IEEE/CVF international conference on computer vision*, pages 20144–20154, 2023.

\[10\] Andros Tjandra, Yi-Chiao Wu, Baishan Guo, John Hoffman, Brian Ellis, Apoorv Vyas, Bowen Shi, Sanyuan Chen,

Matt Le, Nick Zacharov, Carleigh Wood, Ann Lee, and Wei-Ning Hsu. Meta audiobox aesthetics: Unified automatic

quality assessment for speech, music, and sound, 2025.

\[11\] Jiankang Deng, Jia Guo, Evangelos Ververas, Irene Kotsia, and Stefanos Zafeiriou. RetinaFace: Single-shot multi-level face localisation in the wild. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern*

*Recognition*, pages 5203–5212, 2020.

\[12\] Jonghyeon Kim, Chan-Yang Ju, Gun-Woo Kim, and Dong-Ho Lee. BoT-FaceSORT: Bag-of-tricks for robust multi-face tracking in unconstrained videos. In *Proceedings of the Asian Conference on Computer Vision*, 2024.

\[13\] Joseph Roth, Sourish Chaudhuri, Ondrej Klejch, Radhika Marvin, Andrew C. Gallagher, Liat Kaver, Sharadh

Ramaswamy, Arkadiusz Stopczynski, Cordelia Schmid, Zhonghua Xi, and Caroline Pantofaru. AVA-ActiveSpeaker:

An audio-visual dataset for active speaker detection. In *IEEE International Conference on Acoustics, Speech and Signal*

*Processing*, pages 4492–4496, 2020.

\[14\] Ruijie Tao, Zexu Pan, Rohan Kumar Das, Xinyuan Qian, Mike Zheng Shou, and Haizhou Li. Is someone speaking? exploring long-term temporal features for audio-visual active speaker detection. In *Proceedings of the 29th ACM* *International Conference on Multimedia*, pages 3927–3935, 2021.

\[15\] Qing Wang, Jun Du, Xiao Bao, Zi-Rui Wang, Li-Rong Dai, and Chin-Hui Lee. A universal VAD based on jointly trained deep neural networks. In *Interspeech*, pages 2282–2286, 2015.

\[16\] Ruben Zazo, Tara N. Sainath, Gabor Simko, and Carolina Parada. Feature learning with raw-waveform CLDNNs for voice activity detection. In *Interspeech*, pages 3668–3672, 2016.

\[17\] Ariel Ephrat, Inbar Mosseri, Oran Lang, Tali Dekel, Kevin Wilson, Avinatan Hassidim, William T. Freeman, and Michael Rubinstein. Looking to listen at the cocktail party: A speaker-independent audio-visual model for speech separation. *ACM Transactions on Graphics*, 37(4), 2018.

\[18\] Xubo Liu, Qiuqiang Kong, Yan Zhao, Haohe Liu, Yi Yuan, Yuzhuo Liu, Rui Xia, Yuxuan Wang, Mark D. Plumbley, and Wenwu Wang. Separate anything you describe. *IEEE Transactions on Audio, Speech, and Language Processing*, 33:458–471, 2025.

\[19\] Romain Hennequin, Anis Khlif, Felix Voituret, and Manuel Moussallam. Spleeter: a fast and efficient music source separation tool with pre-trained models. *Journal of Open Source Software*, 5(50):2154, 2020.

\[20\] Simon Rouard, Francisco Massa, and Alexandre Défossez. Hybrid transformers for music source separation. In *IEEE* *International Conference on Acoustics, Speech and Signal Processing*, 2023.

\[21\] Qiuqiang Kong, Yin Cao, Turab Iqbal, Yuxuan Wang, Wenwu Wang, and Mark D. Plumbley. PANNs: Large-scale pretrained audio neural networks for audio pattern recognition. *IEEE/ACM Transactions on Audio, Speech, and* *Language Processing*, 28:2880–2894, 2020.

\[22\] Yuan Gong, Yu-An Chung, and James Glass. AST: Audio spectrogram transformer. In *Interspeech*, pages 571–575, 2021.

\[23\] Kai Liu, Jungang Li, Yuchong Sun, Shengqiong Wu, Jianzhang Gao, Daoan Zhang, Wei Zhang, Sheng Jin, Sicheng Yu, Geng Zhan, Jiayi Ji, Fan Zhou, Liang Zheng, Shuicheng Yan, Hao Fei, and Tat-Seng Chua. JavisGPT: A Unified Multi-modal LLM for Sounding-Video Comprehension and Generation. In *Advances in Neural Information Processing* *Systems*, 2025.

\[24\] Dingcheng Zhen, Qian Qiao, Xu Zheng, Tan Yu, Kangxi Wu, Ziwei Zhang, Siyuan Liu, Shunshun Yin, and Ming Tao. Marrying Autoregressive Transformer and Diffusion with Multi-Reference Autoregression. *arXiv preprint* *arXiv:2506.09482*, 2025.

\[25\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *Proceedings of the IEEE/CVF*

*International Conference on Computer Vision (ICCV)*, pages 4195–4205, 2023.

\[26\] Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. wav2vec 2.0: A framework for self-supervised learning of speech representations. In *Advances in Neural Information Processing Systems*, volume 33,

pages 12449–12460, 2020.

\[27\] Rithesh Kumar, Prem Seetharaman, Alejandro Luebs, Ishaan Kumar, and Kundan Kumar. High-fidelity audio

compression with improved RVQGAN. In *Advances in Neural Information Processing Systems*, volume 36, 2023.

\[28\] Biao Zhang, Fedor Moiseev, Joshua Ainslie, Paul Suganthan, Min Ma, Surya Bhupatiraju, Fede Lebron, Orhan Firat, Armand Joulin, and Zhe Dong. Encoder-decoder Gemma: Improving the quality-efficiency trade-off via adaptation. *arXiv preprint arXiv:2504.06225*, 2025.

\[29\] Yaron Lipman, Ricky TQ Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative

modeling. *arXiv preprint arXiv:2210.02747*, 2022.

\[30\] Xingchao Liu, Chengyue Gong, and Qiang Liu. Flow straight and fast: Learning to generate and transfer data with rectified flow. In *International Conference on Learning Representations*, 2023.

\[31\] Guangxuan Xiao, Yuandong Tian, Beidi Chen, Song Han, and Mike Lewis. Efficient streaming language models with attention sinks. In *International Conference on Learning Representations*, volume 2024, pages 21875–21895, 2024.

\[32\] Shuai Yang, Wei Huang, Ruihang Chu, Yicheng Xiao, Yuyang Zhao, Xianbang Wang, Muyang Li, Enze Xie, Yingcong Chen, Yao Lu, et al. Longlive: Real-time interactive long video generation. *arXiv preprint arXiv:2509.22622*, 2025.

\[33\] Kaiwen Zheng, Guande He, Min Zhao, Jintao Zhang, Huayu Chen, Jianfei Chen, Chen-Hsuan Lin, Ming-Yu Liu, Jun Zhu, and Qianli Ma. Causal-rCM: A unified teacher-forcing and self-forcing open recipe for autoregressive diffusion distillation in streaming video generation and interactive world models. *arXiv preprint arXiv:2606.25473*, 2026.

\[34\] Dingcheng Zhen, Xu Zheng, Ruixin Zhang, Zhiqi Jiang, Yichao Yan, Ming Tao, and Shunshun Yin. SoulX-LiveAct: Towards Hour-Scale Real-Time Human Animation with Neighbor Forcing and ConvKV Memory. *arXiv preprint* *arXiv:2603.11746*, 2026.

\[35\] Tianwei Yin, Qiang Zhang, Richard Zhang, William T Freeman, Fredo Durand, Eli Shechtman, and Xun Huang. From slow bidirectional to fast autoregressive video diffusion models. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, pages 22963–22974, 2025.

\[36\] Boyuan Chen, Diego Martí Monsó, Yilun Du, Max Simchowitz, Russ Tedrake, and Vincent Sitzmann. Diffusion forcing: Next-token prediction meets full-sequence diffusion. *Advances in Neural Information Processing Systems*, 37:24081–24125, 2024.

\[37\] Deyuan Liu, Jungang Li, Kaiwen Zheng, Kai Jiang, Jintao Chen, Yaole Wang, Ming Lin, Tao Lin, Jianfei Chen, Jun Zhu, and Jintao Zhang. Few-step streaming video generation via condition shifting. *arXiv preprint arXiv:2611.14033*, 2026.

\[38\] Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self forcing: Bridging the train-test gap in autoregressive video diffusion. *Advances in Neural Information Processing Systems*, 38:167283–167308, 2026.

\[39\] Deyuan Liu, Peng Sun, Yansen Han, Zhenglin Cheng, Chuyan Chen, and Tao Lin. Self-adversarial one step generation via condition shifting. *arXiv preprint arXiv:2604.12322*, 2026.

\[40\] Deyuan Liu, Yansen Han, Kaiwen Zheng, Jun Xie, Jiacheng Liu, Zhenglin Cheng, Peng Sun, Jintao Zhang, Jianguo Li, and Tao Lin. Intrinsic distribution matching. *arXiv preprint arXiv:2610.39633*, 2026.

\[41\] Tianwei Yin, Michaël Gharbi, Richard Zhang, Eli Shechtman, Fredo Durand, William T Freeman, and Taesung Park. One-step diffusion with distribution matching distillation. In *Proceedings of the IEEE/CVF conference on computer* *vision and pattern recognition*, pages 6613–6623, 2024.

\[42\] Tianwei Yin, Michaël Gharbi, Taesung Park, Richard Zhang, Eli Shechtman, Fredo Durand, and William T Freeman. Improved distribution matching distillation for fast image synthesis. *Advances in neural information processing* *systems*, 37:47455–47487, 2024.

\[43\] Richard Zhang, Phillip Isola, Alexei A. Efros, Eli Shechtman, and Oliver Wang. The unreasonable effectiveness of deep features as a perceptual metric. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 586–595, 2018.

\[44\] Maxime Oquab, Timothée Darcet, Théo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, Mahmoud Assran, Nicolas Ballas, Wojciech Galuba, Russell Jégou, Julien Mairal, Patrick Labatut, Armand Joulin, and Piotr Bojanowski. DINOv2: Learning robust visual

Howes, Po-Yao Huang, Shang-Wen Li, Ishan Misra, Michael Rabbat, Vasu Sharma, Gabriel Synnaeve, Hu Xu, Hervé

features without supervision. *arXiv preprint arXiv:2304.07193*, 2023.

\[45\] Junhao Zhuang, Shi Guo, Xin Cai, Xiaohui Li, Yihao Liu, Chun Yuan, and Tianfan Xue. Flashvsr: Towards real-time diffusion-based streaming video super resolution. In *Proceedings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, pages 43482–43493, 2026.

\[46\] Jie Huang, Xin Lu, Zihao Fan, Xiaoxiao Ma, Jun-hao Zhuang, Yuming Li, Zeyue Xue, Siming Fu, Haoran Li,

Mingchen Zhong, et al. Ultra flash: Scaling real-time streaming video generation to high resolutions. *arXiv preprint*

*arXiv:2606.09150*, 2026.

\[47\] Yoav HaCohen, Benny Brazowski, Nisan Chiprut, et al. LTX-2: Efficient joint audio-visual foundation model. *arXiv* *preprint arXiv:2601.03233*, 2026.

\[48\] Jintao Zhang, Kaiwen Zheng, Kai Jiang, Haoxu Wang, Ion Stoica, Joseph E Gonzalez, Jianfei Chen, and Jun Zhu.

Turbodiffusion: Accelerating video diffusion models by 100-200 times. *arXiv preprint arXiv:2512.16093*, 2025.

\[49\] Youhe Jiang, Haoxu Wang, Haotong Bao, Kai Jiang, Jianfei Chen, Jun Zhu, Fangcheng Fu, and Jintao Zhang. Turboserve: Serving streaming video generation efficiently and economically. *arXiv preprint arXiv:2606.19271*,

2026.

\[50\] Jintao Zhang, Rundong Su, Chunyu Liu, Jia Wei, Ziteng Wang, Haoxu Wang, Pengle Zhang, Huiqiang Jiang, Haofeng Huang, Chendong Xiang, et al. Efficient attention methods: Hardware-efficient, sparse, compact, and linear attention. *Technical report*, 2025.

\[51\] Jintao Zhang, Jia Wei, Pengle Zhang, Jun Zhu, and Jianfei Chen. Sageattention: Accurate 8-bit attention for plug-and-play inference acceleration. In *International Conference on Learning Representations (ICLR)*, 2025.

\[52\] Jintao Zhang, Haofeng Huang, Pengle Zhang, Jia Wei, Jun Zhu, and Jianfei Chen. Sageattention2: Efficient attention with thorough outlier smoothing and per-thread int4 quantization. In *International Conference on Machine* *Learning (ICML)*, 2025.

\[53\] Jintao Zhang, Xiaoming Xu, Jia Wei, Haofeng Huang, Pengle Zhang, Chendong Xiang, Jun Zhu, and Jianfei Chen. Sageattention2++: A more efficient implementation of sageattention2. *arXiv preprint arXiv:2505.21136*, 2025.

\[54\] Jintao Zhang, Jia Wei, Pengle Zhang, Xiaoming Xu, Haofeng Huang, Haoxu Wang, Kai Jiang, Jun Zhu, and Jianfei Chen. Sageattention3: Microscaling fp4 attention for inference and an exploration of 8-bit training. *arXiv preprint* *arXiv:2505.11594*, 2025.

\[55\] Jintao Zhang, Marco Chen, Haoxu Wang, Kai Jiang, Ion Stoica, Joseph E Gonzalez, Jianfei Chen, and Jun Zhu. Sagebwd: A trainable low-bit attention. *arXiv preprint arXiv:2603.02170*, 2026.

\[56\] Jintao Zhang, Chendong Xiang, Haofeng Huang, Jia Wei, Haocheng Xi, Jun Zhu, and Jianfei Chen. Spargeattention: Accurate and training-free sparse attention accelerating any model inference. *arXiv preprint arXiv:2502.18137*, 2025.

\[57\] Jintao Zhang, Kai Jiang, Chendong Xiang, Weiqi Feng, Yuezhou Hu, Haocheng Xi, Jianfei Chen, and Jun Zhu. Spargeattention2: Trainable sparse attention via hybrid top-k+ top-p masking and distillation fine-tuning. *arXiv* *preprint arXiv:2602.13515*, 2026.

\[58\] Jintao Zhang, Haoxu Wang, Kai Jiang, Shuo Yang, Kaiwen Zheng, Haocheng Xi, Ziteng Wang, Hongzhou Zhu, Min Zhao, Ion Stoica, Joseph E. Gonzalez, Jun Zhu, and Jianfei Chen. Sla: Beyond sparsity in diffusion transformers via fine-tunable sparse-linear attention. *arXiv preprint arXiv:2509.24006*, 2025.

\[59\] Jintao Zhang, Haoxu Wang, Kai Jiang, Kaiwen Zheng, Youhe Jiang, Ion Stoica, Jianfei Chen, Jun Zhu, and Joseph E Gonzalez. SLA2: Sparse-linear attention with learnable routing and quantization-aware training. *arXiv preprint* *arXiv:2602.12675*, 2026.

\[60\] Guangxuan Xiao, Ji Lin, Mickael Seznec, Hao Wu, Julien Demouth, and Song Han. Smoothquant: Accurate and efficient post-training quantization for large language models. In *International Conference on Machine Learning* *(ICML)*, 2023.

\[61\] Yujun Lin, Haotian Tang, Shang Yang, Zhekai Zhang, Guangxuan Xiao, Chuang Gan, and Song Han. Qserve:

W4a8kv4 quantization and system co-design for efficient llm serving. *arXiv preprint arXiv:2405.04532*, 2024.

\[62\] Yuanhuiyi Lyu, Chi Kit Wong, Chenfei Liao, Lutao Jiang, Xu Zheng, Zexin Lu, Linfeng Zhang, and Xuming Hu.

Understanding-in-Generation: Reinforcing Generative Capability of Unified Model via Infusing Understanding into

Generation. *arXiv preprint arXiv:2509.18639v1*, 2025.

\[63\] Ye Pan, Chenfei Liao, Bin Ren, Hanqian Li, Haocong He, Jialei Chen, Jinlin He, Kunyu Peng, Mengyu Jin, Shijie Li, Wenqian Cui, Yuanqi Yao, Yuqian Fu, Kailong Ruan, Yuan Gao, Wei Wang, Xuming Hu, Irwin King, Nicu Sebe,

and Xu Zheng. UUBench: Understanding the Unspoken toward Full-Duplex Multimodal Interaction. *arXiv preprint*

*arXiv:2611.30157*, 2026.

\[64\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoubhik Debnath, Ronghang Hu, Didac Suris, Chaitanya Ryali, Kalyan Vasudev Alwala, Haitham Khedr, Andrew Huang, et al. SAM 3: Segment anything with concepts. *arXiv*

*preprint arXiv:2511.16719*, 2025.

\[65\] Wenhao Yan, Fengjia Guo, Zhuoyi Yang, and Jie Tang. SCAIL-2: Unifying controlled character animation with

end-to-end in-context conditioning. *arXiv preprint arXiv:2606.10804*, 2026.

\[66\] Bernini Team, Chenchen Liu, Junyi Chen, Lei Li, Lu Chi, Mingzhen Sun, Zhuoying Li, Yi Fu, Ruoyu Guo, Yiheng Wu, et al. Bernini: Latent semantic planning for video diffusion. *arXiv preprint arXiv:2605.22344*, 2026.

\[67\] Yanrui Bin, Wenbo Hu, Haoyuan Wang, Xinya Chen, and Bing Wang. NormalCrafter: Learning temporally consistent normals from video diffusion priors. In *2025 IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 8330–8339. IEEE, 2025.

\[68\] Xu Zheng, Ziqiao Weng, Yuanhuiyi Lyu, Lutao Jiang, Haiwei Xue, Bin Ren, Danda Paudel, Nicu Sebe, Luc Van Gool, and Xuming Hu. Retrieval Augmented Generation and Understanding in Vision: A Survey and New Outlook. *arXiv* *preprint arXiv:2503.18016*, 2025.

\[69\] Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. Language models are few-shot learners. *Advances in neural* *information processing systems*, 33:1877–1901, 2020.

\[70\] Zixuan Ye, Xuanhua He, Quande Liu, Qiulin Wang, Xintao Wang, Pengfei Wan, Di Zhang, Kun Gai, Qifeng Chen, and Wenhan Luo. Unic: Unified in-context video editing. *arXiv preprint arXiv:2506.04216*, 2025.

\[71\] Yicheng Xiao, Wenxun Dai, Xinran Qin, Lin Song, Maoquan Zhang, Hang Xu, Yukang Chen, Yitong Li, Guohui Zhang, Yuan Zhang, et al. Joyai-video-edit: Real-time open-ended video editing with autoregressive diffusion. *arXiv* *preprint arXiv:2608.03974*, 2026.

\[72\] Shitao Xiao, Yueze Wang, Junjie Zhou, Huaying Yuan, Xingrun Xing, Ruiran Yan, Chaofan Li, Shuting Wang, Tiejun Huang, and Zheng Liu. Omnigen: Unified image generation. In *2025 IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 13294–13304. IEEE, 2025.

\[73\] Fangyuan Mao, Aiming Hao, Jintao Chen, Dongxia Liu, Xiaokun Feng, Jiashu Zhu, Meiqi Wu, Chubin Chen, Jiahong Wu, and Xiangxiang Chu. Omni-effects: Unified and spatially-controllable visual effects generation. In *Proceedings* *of the AAAI Conference on Artificial Intelligence*, volume 40, pages 7927–7935, 2026.

\[74\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. Roformer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024.

\[75\] Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Yang Fan, Kai Dang, Mengfei Du, Xuancheng Ren, Rui Men, Dayiheng Liu, Chang Zhou, Jingren Zhou, and Junyang Lin. Qwen2-VL: Enhancing vision-language model’s perception of the world at any resolution. *arXiv* *preprint arXiv:2409.12191*, 2024.

\[76\] Jianyuan Wang, Minghao Chen, Shangzhan Zhang, Nikita Karaev, Johannes Schönberger, Patrick Labatut, Piotr Bojanowski, David Novotny, Andrea Vedaldi, and Christian Rupprecht. VGGT-Ω. *arXiv preprint arXiv:2605.15195*, 2026.

\[77\] Lingyu Kong, Ruicheng Li, Ruicheng Wang, Sicheng Xu, Chengtang Yao, Jianfeng Xiang, and Jiaolong Yang. MoGe-3: Fine-detail monocular geometry estimation with self-guided sparse volumetric refinement. *arXiv preprint* *arXiv:2607.17967*, 2026.

\[78\] Zehong Shen, Huaijin Pi, Yan Xia, Zhi Cen, Sida Peng, Zechen Hu, Hujun Bao, Ruizhen Hu, and Xiaowei Zhou. World-grounded human motion recovery via gravity-view coordinates. In *SIGGRAPH Asia 2024 Conference Papers*,

2024.

\[79\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code World Model: Coding agent as world brain. *arXiv preprint*

*arXiv:2608.25927*, 2026.

\[80\] Yanzuo Lu, Tian Ye, Yitong Li, Shuchen Xue, Haozhe Liu, Song Han, and Enze Xie. StreamRender-H3: Interactive coding worlds with real-time streaming diffusion render. https://nvlabs.github.io/Sana/Sol-Engine/

StreamRender-H3/, 2026. NVIDIA Research project page.

\[81\] Guian Fang, Shengju Qian, Dongyue Lu, Junchao Huang, Lutao Jiang, Xin Wang, Yiren Song, Li Jiang, and

Mike Zheng Shou. SolarRenderer: Few-step generative reference rendering. *arXiv preprint arXiv:2610.28630*, 2026.

\[82\] Ruoyu Wang, Hao Zhong, Yanming Yang, Jiahao Tian, Lin Liu, Biao Gong, Guoshan Lu, Yiding Tian, Chunhua Shen, *preprint arXiv:2611.22925*, 2026.

Zhenzhong Lan, and Chi Zhang. Code World Model 2.0: Towards infinite controllable video generation. *arXiv*

\[83\] Runze Wang, Fei Zha, Bing He, Ke Xu, Zhongyuan Wu, Yuxuan Xie, Wenzheng Wu, Zhongyuan Liu, Youcheng Cai, *arXiv:2611.25838*, 2026.

and Ligang Liu. ContextRenderer: Dynamic-context video generation for interactive game worlds. *arXiv preprint*

\[84\] StreamEval Team. StreamEval: Evaluating interactive streaming video generation models. *arXiv preprint*

*arXiv:2610.28402*, 2026.

\[85\] Kaiqi Liu, Haoxuan Zeng, Jingqi Liu, Jiacong Fang, Ziqi Cai, Yunyao Mao, Henglin Liu, Yu Sheng, Shuchen Weng, and Boxin Shi. StreamAV-Bench: A comprehensive benchmark for streaming audio-video generation, 2026.

\[86\] Cong Wei, Bo Sun, Haoyu Ma, Ji Hou, Felix Juefei-Xu, Zecheng He, Xiaoliang Dai, Luxin Zhang, Kunpeng Li, Tingbo Hou, Animesh Sinha, Peter Vajda, and Wenhu Chen. MoCha: Towards movie-grade talking character synthesis. *arXiv preprint arXiv:2503.23307*, 2025.

\[87\] Donghao Zhou, Guisheng Liu, Hao Yang, Jiatong Li, Jingyu Lin, Xiaohu Huang, Yichen Liu, Xin Gao, Cunjian Chen, Shilei Wen, Chi-Wing Fu, and Pheng-Ann Heng. OmniShow: Unifying multimodal conditions for human-object interaction video generation. *arXiv preprint arXiv:2604.11804*, 2026.

\[88\] Youliang Zhang, Zhengguang Zhou, Zhentao Yu, Ziyao Huang, Teng Hu, Sen Liang, Guozhen Zhang, Ziqiao Peng, Shunkai Li, Yi Chen, Zixiang Zhou, Yuan Zhou, Qinglin Lu, and Xiu Li. Making avatars interact: Towards text-driven human-object interaction for controllable talking avatars. *arXiv preprint arXiv:2602.01538*, 2026.

\[89\] Yiqi Lin, Guoqiang Liang, Ziyun Zeng, Zechen Bai, Yanzhe Chen, and Mike Zheng Shou. Kiwi-edit: Versatile video editing via instruction and reference guidance. *arXiv preprint arXiv:2603.02175*, 2026.

\[90\] Changliang Xia, Chengyou Jia, Minnan Luo, Zhuohang Dang, Xin Shen, and Bowen Ping. OmniTryOn: Video try-on anything at once! *arXiv preprint arXiv:2606.08514*, 2026.

\[91\] Ziyun Zeng, Yiqi Lin, Guoqiang Liang, and Mike Zheng Shou. Sparkle: Realizing lively instruction-guided video background replacement via decoupled guidance. *arXiv preprint arXiv:2605.06535*, 2026.

\[92\] PixVerse. PixVerse R2: Scaling real-time omni world models. Official technical overview. https://pixverse.ai/ en/blog/pixverse-r2-scaling-real-time-omni-world-models, August 2026.

\[93\] Meituan LongCat Team. LongCat-Video-Avatar 1.6. Official project page. https://meigen-ai.github.io/ LongCat-Video-Avatar-1.6-Page/, 2026.

\[94\] Hengyuan Zhang, Jingna Sun, Meiguang Jin, and Junfeng Ma. AptAvatar: Fast and vivid long-form audio-driven video generation for production-ready avatars. *arXiv preprint arXiv:2607.24013*, 2026.

\[95\] Qijun Gan, Chenwei Zhang, Xinyang Li, Meiguang Jin, and Junfeng Ma. TaoMate-R1: Temporal role specialization for streaming multi-reference video generation. *arXiv preprint arXiv:2611.14307*, 2026.

\[96\] Yuyang Zhao, Yicheng Pan, Qiyuan He, Jincheng Yu, Junsong Chen, Tian Ye, Haozhe Liu, Enze Xie, and Song Han. Sana-streaming: Real-time streaming video editing with hybrid diffusion transformer. *arXiv preprint* *arXiv:2605.30409*, 2026.

\[97\] Xinyu Wang, Chongbo Zhao, Fangneng Zhan, and Yue Ma. Liveedit: Towards real-time diffusion-based streaming video editing. *arXiv preprint arXiv:2606.26740*, 2026.

\[98\] Tianrui Feng, Zhi Li, Shuo Yang, Haocheng Xi, Muyang Li, Xiuyu Li, Lvmin Zhang, Keting Yang, Kelly Peng, Song Han, et al. Streamdiffusionv2: A streaming system for dynamic and interactive video generation. *arXiv preprint*

*arXiv:2511.07399*, 2025.

\[99\] Alibaba. Alibaba launches happyoyster, a world model product for real-time immersive creation and interaction.

Official product release, 2026.

\[100\] Qiaoling Chen, Jiaxiang Cheng, Xueqing Deng, Tiankai Hang, Ji Hou, Jiaqi Li, Yifan Liu, Tao Lu, Junshu Tang, Ma, Cong Wang, Lei Wang, Bing Wu, Ke Xing, Ray Ying, Zhentao Yu, Key Zhang, Yuan Zhou, Zhengguang Zhou,

Yu Tang, Yao Teng, Yu Tian, Heng Wang, Weizhi Wang, Xiyao Wang, Xilun Wu, Mingyu Yang, Yangbin Yu, Rui Zhao,

Longjun Cao, Linghao Chen, Haoyi Duan, Jiaming Han, Mingji Han, Enhua Jiang, Shunkai Li, Yanzhe Liang, Qinwei

and Kai Zou. Hy-Nomas: Towards free-form interactive world generation. *arXiv preprint arXiv:2610.36729*, 2026.

## Footnotes

3D proxy

3D proxy

low-fidelity RGB frames, which guide the streaming renderer together with a separate style reference image.

energy slash

pair, the left frame shows the native game output and the right frame shows the rendered result.

rated separately. Bars report direct case percentages: S3 preferred (B/N), tied (S/N), and baseline preferred (G/N).

prompted to touch glasses, lift a red book, spread both palms, and touch stacked books.

references, prompted to hold up the teddy bear, white mug, and books in sequence.
