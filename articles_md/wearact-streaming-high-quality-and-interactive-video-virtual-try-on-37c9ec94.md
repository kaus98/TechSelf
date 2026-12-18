---
title: "WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.13700"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:53:40+00:00"
tags: []
---

# WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On

_Original: https://arxiv.org/pdf/2612.13700_

Mengting Chen\*,†, Zuan Gao\*, Taihang Hu\*, Yefeng Shen\*, Xingjian Wang\*, Zhao Wang\*, Zhengtao Wu\*, Hao Yan\*,

Ge Wu, Hao Sun, Tao Liu, Yaqi Cai, Wei Li, Bo Zheng

Alibaba Group

∗Equal contribution, listed in alphabetical order †Project leader (cmt271286@taobao.com)

 Try It  Project Page ò Weights: HF | MS õ Bench: HF | MS § GitHub

Abstract

Beyond low latency and high-fidelity garment rendering, a streaming virtual try-on framework also requires modeling user–garment interaction (e.g., jacket opening, hood lifting) to better reflect how people try on clothes in practice. In this work, we present WearAct, a streaming, high-quality, and interactive try-on framework. First, we develop an efficient pipeline that constructs training triplets consisting of a source video, a garment image, and a target video with interaction-rich content. Second, we design a multi-task training paradigm that benefits video virtual try-on with other related tasks (image try-on, general video editing, etc.). Third, to optimize interaction responses, we propose event-guided streaming reinforcement learning that explores forked rollouts near interaction events, and calculates rewards not only based on the current chunk but also considers future trajectories. We also introduce WearAct-Bench, a benchmark that measures garment fidelity, long-term consistency, and interaction correctness. Experimental results show that WearAct achieves state-of-the-art performance on both public and our proposed benchmarks.

**(a) Garment interaction** ·  Jacket opening Time

## Source

Target

## Ours

**(c) Long-horizon video editing** ·  Denim dress

00:00.0

00:18.0

00:35.5

01:01.5

01:17.5

## Source

Target

## Ours

**(b) Garment interaction** ·  Hood lifting Time

## Source

Target

## Ours

**176.42 s total**

01:37.0

02:00.5

02:18.0

02:35.5

02:56.0

Figure 1 WearAct edits an incoming video stream to wear a target garment and responds to the user’s actions on it. (a, b) The user mimes opening a jacket or lifting a hood that does not exist in the source, and the generated garment responds. (c) Garment appearance and identity remain stable over a stream of nearly three minutes.

1 Introduction

Video virtual try-on transfers a garment from a reference image onto a person in a video while preserving the person’s identity and motion. Diffusion-based methods \[1, 2, 3, 4, 5, 6, 7, 8\] have steadily raised the fidelity of visual synthesis, and video try-on methods \[9, 10\] have brought sharper garment detail and better temporal consistency to video try-on. However, the experience offered by existing models still falls far short of trying on garments in front of a real mirror. We argue that the key to user experience rests on three requirements. First, generation must be *streaming in real* *time*: the user should be able to watch the result while moving. Second, the result must be *high-quality*, especially in terms of preserving the details of the garment. Third, the user must be able to *interact* with the garment. In front of a mirror, people zip a jacket, pull up a hood, or slide their hands into the pockets, and they adjust the next move to what they see. On a screen, the garment exists only in the generated video: a user in a hoodless top who reaches for the hood of a virtual jacket touches nothing, and the source video records the motion but no contact. The model must infer the intended action from this motion, decide whether the target garment supports it, and keep the resulting state coherent through later movement and occlusion. Existing work meets these requirements only in part. Bidirectional video diffusion models \[11, 12, 13, 14, 15\] denoise a whole clip jointly and cannot respond to input that arrives incrementally. Diffusion Forcing \[16\], CausVid \[17\], and Self Forcing \[18\] have made causal, few-step generation practical, and FashionChameleon \[19\] and LiveVVT \[20\] have brought it to garment switching and streaming try-on, but neither models how a garment responds to its wearer. iTryOn \[21\] does model human–garment interaction, using spatial hand information and action semantics, but in an offline setting. Interactive world models such as Genie \[22\] and LingBot-World 2.0 \[23\], and code-based variants that maintain states and interaction rules explicitly \[24, 25\], evolve a scene in response to actions; there, however, the actions are given as control signals, whereas in try-on they must be read from a video in which the contact is missing. Meanwhile, commercial streaming editors such as XMax \[26\], Decart Lucy \[27\], and Vidu S2 \[28\] have turned real-time video editing into a fast-moving area, but their training recipes are not public. We present WearAct, a streaming try-on model built around these three requirements (Fig. 4). WearAct edits an incoming video according to a garment image and infers the user’s interaction intent from the observed motion, the target garment, and the generated history, without action-specific text prompts, to support real-time interaction. First, we build an efficient data construction pipeline. We collect interaction-rich videos (as target videos) paired with a garment image (matched by image retrieval) from the internet, and construct the source video using a carefully designed generative pipeline. Second, we design a multi-task training paradigm which jointly trains video try-on with related tasks like image try-on and general video editing. Specifically, to make image try-on benefit video try-on, we propose WearAlign, which supervises the first frame of the video try-on results with image try-on results. Third, we develop event-guided streaming reinforcement learning. Instead of sampling rollouts equally for each chunk, we sample rollouts around interaction events, and then calculate the rewards considering the generation results on the next future chunk. In addition, we construct WearAct-Bench, a new benchmark that covers general try-on, minute-long streams, and interactions that the target garment does or does not support. WearAct runs in real time (Fig. 2) and stays stable over minute-long streams, achieving leading performance on try-on quality while supporting human–garment interactions (Fig. 1). Our contributions are as follows:

- We introduce WearAct, a powerful framework for streaming, high-quality, and interactive virtual try-on.

- We develop an efficient pipeline that constructs interaction-rich training triplets, a multi-task training paradigm with WearAlign, and event-guided streaming RL.

- We construct WearAct-Bench, evaluating video try-on comprehensively for garment fidelity, long-term consistency, and interaction correctness. The interactive live demo, project page, code, model weights, and WearAct-Bench are linked in Fig. 3.

2 Related Work

Virtual try-on. Diffusion-based image try-on reaches high garment fidelity through learned garment–body correspondence \[29\], dedicated garment encoders \[30, 31\], or plain spatial concatenation \[32\], and Tstars-Tryon 1.0 recasts the task as multi-reference image editing \[33\]. Video try-on must additionally keep the garment stable under motion. ViViD, WildVidFit, Fashion-VDM, and Tunnel Try-on add temporal modeling to image priors \[9, 34, 10, 35\]; MagicTryOn and KeyTailor inject structured garment conditions or keyframe guidance to retain fine details \[36, 37\]; TryOnCrafter adds camera control \[38\]. All of these treat the garment as something to be replaced, not manipulated. Interaction has so far entered try-on in two limited forms. Wear-any-way lets a user drag control points on a single

Headline results

- 91.12 Overall on WearAct-Bench at 720p, against 84*.*84 for the strongest commercial streaming system.

- Garment response to user actions of 3.57, against at most 2*.*85 for all baselines.

- Lowest unpaired VFID on ViViD: 8.41 (I3D) and 0.177 (ResNeXt).

- Preferred over every baseline in 50.0–71.5% of blinded human judgments.

Figure 2 Quality versus speed. WearAct-Bench Overall score against throughput. Throughput counts on-GPU VAE encoding/decoding and DiT denoising for open-source models and is measured through the streaming API for closed-source ones. The first frame or chunk is excluded. The FPS of JoyAI-Video-Edit is presented as the one under the optimal deployment manner reported in its paper. We adopt the similar deployment setting to evaluate FPS. In practice, user-perceived delay also includes network transfer, input buffering, and display: under continuous input, WearAct’s end-to-end per-frame latency is 537 ms (Sec. 5.2).

Ç Open Resources

 Try It wearact-streaming-demo.alibaba-inc.com Live-camera streaming try-on.

 Project Page taobaotmall-algorithmproducts.github.io/wearact Video results and comparisons.

§ GitHub github.com/TaobaoTmall-AlgorithmProducts/WearAct Inference code, benchmark toolkit.

ò Model Weights Hugging Face | ModelScope (WearAct-480p) Pretrained WearAct checkpoints.

õ WearAct-Bench Hugging Face | ModelScope (WearAct-Bench) Benchmark videos and annotations.

Figure 3 Open resources. Interactive live try-on, project page, code, model weights, and benchmark of WearAct.

image \[39\], and iTryOn guides garment responses in video with 3D hand priors and time-localized action captions, but inside an offline, clip-based diffusion model \[21\]. On the streaming side, FashionChameleon distills a few-step causal generator that supports garment switching from a person image \[19\], and LiveVVT edits a source stream with rolling diffusion over a bounded look-ahead window \[20\]; neither models how the garment should respond to the user. WearAct addresses both requirements at once: it runs causally on a source stream and infers from the user’s motion alone whether and how the target garment should respond, including when the manipulated structure exists only in the generated video.

Streaming video generation and editing. Streaming generators are typically obtained by converting a bidirectional video diffusion model into a few-step causal one. Diffusion Forcing trains with per-frame noise levels \[16\], CausVid distills a bidirectional teacher into a causal student \[17\], Self Forcing closes the train–test gap by training on the student’s own rollouts \[18\], and Causal Forcing revisits which teacher the causal student should be distilled from \[40, 41\]. Infinity-RoPE removes the horizon limit of absolute temporal positions by re-indexing them relative to the current block \[42\]. These generators have been driven by camera and keyboard actions in world models \[43, 44\] and by an incoming video in streaming editors. Among the latter, StreamV2V and StreamDiffusionV2 focus on temporal coherence \[45, 46\], LiveEdit and SANA-Streaming on latency \[47, 48\], and JoyAI-Video-Edit and Vidu S2 on reference-conditioned editing, the latter demonstrating streaming try-on that preserves the hand–garment interactions of the source \[49, 28\]. Our setting is harder in one specific respect: the edited garment must respond to motions whose physical counterpart is absent from the source video. We adopt the staged conversion recipe of this line of work and adapt its conditioning and history design to source-conditioned try-on (Sec. 3.1).

Reward-based post-training. DiffusionNFT performs reward fine-tuning on the forward process, without backpropagating through the sampler \[50\], and DiffusionART targets the efficiency and stability of such updates \[51\]. Astrolabe \[52\] and AR-CoPO \[53\] bring this idea to distilled causal video models: the former updates local clips conditioned on cached history, and the latter updates a single forked chunk using rewards computed on its continuation. We build on this formulation for a task in which the rewarded events are sparse and garment-dependent. Our reward

## Training pipeline

## Data construction

## Try-on Domain

## Bidirectional Training

## Bidirectional

## Bidirectional

## Video SFT

Native try-on pairs Garment

## Interaction Domain

## Data Pool

## Multitask SFT Scheduling

Rejection Samples Execution Samples

## Generation

T2I T2V I2V

## Editing

V2V RV2V I2I

## Image-derived editing clips

Image pair Aligned video clips

Noisy target Reference Source

Flow **Shared bidirectional DiT** matching

## WearAlign to strengthen interaction

Shared crop/zoom/move

## first frame

## Video

## latent

## Edit Branch

## Image

## Edit Branch

Time

## Causal Post-Training

Retained teacher

## Asymmetric

## Causal

## Causal Step

## Bidirectional

## Video RL

## Adaptation

## Distillation

## DMD

*for Long Rollouts* *Teacher Forcing* *Causal DMD*

**Causal RL** : *Event-guided Streaming RL*

## Causal Post-Training

**Stage 1: Causal Adaptation**

*Teacher Forcing*

GT

## Causal DiT Flow

## Matching

Noisy chunk

**Stage 2&3: Causal & Bidirectional DMD**

## Causal teacher

DMD **Causal Student** **Causal attention, Multi-step** **Causal attention, Two-step**

Self-rollout

## Bidirectional teacher

......

## Full attention, Multi-step

**Stage 4: Streaming RL**

## Scoring Window

History

KL Divergence Pearson Correlation

*Current* *t* −2 *t* −1

*t* +1 *t* +2 *t*

## History Cues

## Scoring

**ART update on chunk** *t*

Figure 4 Overview of WearAct. We construct interaction data and image-derived editing clips, train a bidirectional model with multi-task SFT and WearAlign, convert it into a two-step causal model through teacher forcing, causal DMD, and bidirectional DMD, and apply event-guided streaming RL with garment-conditioned rewards.

judges whether a response is warranted by the target garment, forks are placed where interactions occur, and a short future window credits the chunk that triggered the response.

3 Method

WearAct takes a source video stream of a user, a reference image of the target garment, and a generic try-on instruction, then emits the edited stream chunk by chunk. No action label or action-specific prompt is provided: whether and how the garment responds must be inferred from the user’s motion and the target garment. Sec. 3.1 describes the streaming model that runs at inference. The remaining sections follow the order in which it is trained (Fig. 4): training data (Sec. 3.2), bidirectional fine-tuning (Sec. 3.3), conversion into a few-step causal model (Sec. 3.4), and streaming RL (Sec. 3.5).

3.1 Preliminaries: Streaming Video Editing

Base model. We build on Wan2.2-5B \[54\], a flow-matching \[55\] diffusion transformer on video latents. Given a clean latent *𝑧*and noise *𝜖*∼N (0*, 𝐼*), the noisy latent at level *𝜎*∈\[0*,* 1\] is *𝑧𝜎*= (1 −*𝜎*)*𝑧*+ *𝜎𝜖*, and the network *𝑣𝜃*(*𝑧𝜎, 𝜎,𝑐*) regresses the velocity *𝜖*−*𝑧*under conditions *𝑐*with a squared-error loss LFM. Visual conditions enter in context: the source-video latents *𝑠*and the garment-reference latents *𝑟*are concatenated with the noisy target along the token sequence, and in the bidirectional setting the whole clip is denoised jointly with full attention.

Chunk-wise causal generation. For streaming, we partition the latent sequence into chunks of two latent frames and generate them in order. Let *𝑧𝑗*be the *𝑗*-th chunk of the edited video, *𝑧𝜎* *𝑗*its noisy version, and *𝑠𝑗*the corresponding source chunk. When denoising chunk *𝑗*, the queries are the current source chunk and the noisy target, *𝑄𝑗*= \[ *𝑠𝑗, 𝑧𝜎* *𝑗*\], while keys and values additionally include a context *𝐻𝑗*of previously available tokens:

*𝐻𝑗*= *𝑟, 𝑧*1*, 𝑧𝑗*−1 *,* *𝐻𝑗, 𝑄𝑗* *.*     *KV 𝑗*= (1)

The garment reference *𝑟*and the first generated chunk *𝑧*1 are *sink tokens* that stay in the context for the entire stream, providing the target garment and the identity and worn appearance, while the most recent chunk *𝑧𝑗*−1 carries the current motion and garment state; source tokens of earlier chunks are not retained. Context features are cached

and rolled forward chunk by chunk, so memory and per-chunk cost are constant in the stream length. We write *𝑐𝑗*= (*𝑠𝑗, 𝑝*) for the remaining conditions of chunk *𝑗*, where *𝑝*is the try-on instruction. Since absolute temporal positions would eventually exceed the training range, we reuse a fixed range of temporal RoPE indices in the spirit of Infinity-RoPE \[42\]: the current chunk always occupies the same positions, and cached chunks are indexed relative to it.

3.2 Training Data

Most of our training data is ordinary try-on: an internal collection of approximately 4*.*9 million image try-on pairs and 840K native video try-on pairs (Fig. 4, left). These pairs support try-on quality in the common case, where the user does not manipulate the garment, but provide limited supervision for interaction. We supplement them with 67K constructed interaction video pairs.

#### 3.2.1 General Try-On Data

Data curation. We build complementary pools of human videos and garment references. Web-collected videos undergo automated shot segmentation, person detection, optical-flow scoring, quality and aesthetic assessment, watermark and promotional-overlay removal, pixelation screening, and deduplication. Garment images are collected from e-commerce platforms and cleaned of watermarks and promotional overlays. An in-house garment-image quality model further rejects references with severe occlusion, truncation, or other visual defects.

Reverse-editing supervision. We construct the video pairs from real footage through reverse editing, preserving real videos as ground-truth targets. For each target video, a VLM selects the best frontal frame, whose garment attributes guide the retrieval of a compatible replacement garment. Our LoRA-adapted MiniMax H3 then replaces the garment in the target video to synthesize the source. Separately, visual-feature matching against the selected frontal frame retrieves a reference image of the original target garment. The synthesized source video, target garment reference, and original real video form a training triplet. VLM-based filtering followed by human review removes invalid examples.

#### 3.2.2 Interaction Data

Interaction task. At inference, the user manipulates a garment that exists only in the output: the source video shows a reaching or pulling motion with no garment structure under the hand. The correct output depends on the target garment. If the garment has the structure the motion is directed at, such as a pocket, a hood, or a zipper, the model should *execute* the action and show that structure responding. If it does not, the model should *reject* the action: keep the motion and leave the garment unchanged.

Interaction data construction. Pairs of a mimed motion and the corresponding garment response cannot be recorded, and synthesizing the response on top of a mimed motion is the very capability we lack. We therefore start from real interactions and remove the structure that supports them (Fig. 5). Given a real video *𝑣*real in which a person interacts with a worn garment *𝑔*real, an offline bidirectional video editor replaces the garment with a garment *𝑔*edit that lacks the structure involved. In the resulting video *𝑣*edit, the person performs the same motion, but the hands now rest visibly on, for example, a pocketless garment. Each pair is used in both directions:

(*𝑣*edit*, 𝑔*real) −→*𝑣*real*,* Execution:

(2) (*𝑣*real*, 𝑔*edit) −→*𝑣*edit*.* Rejection:

The same motion thus leads to different outcomes depending only on the reference garment, so the model has to consult the garment before responding.

Strengthening the offline editor with image pairs. Replacing a garment with one that does not support the original interaction also changes the hands: hands hidden in a pocket must become visible once the pocket is gone. Video editors fail at this frequently, whereas image editing models handle it far more reliably and at lower cost. We therefore create the supervision in the image domain. Starting from an image of a real interaction, we replace the garment and then apply a second edit that corrects the hand state for the new garment. The original image and the corrected result form an editing pair. We expand these pairs into clips (Sec. 3.3) and mix them with video try-on pairs to fine-tune an internal bidirectional video editor, which improves its success rate on interaction edits.

Video pair generation. A VLM selects interaction-related videos from a larger collection. For each selected video, a VLM writes a try-on prompt from the video and a garment image, and the editor generates the edited video. Edited videos produced from the prompt alone often drift from the source in pose, motion, or identity. We therefore first edit the first frame with the image editing model and pass the result to the video editor as an additional condition, which stabilizes the unedited regions and the motion. This raises the pass rate of human inspection from 45*.*0% (prompt only) to 61*.*1% (prompt + edited first frame).

Filtering and examples. Generated pairs are filtered by a VLM, and the retained pairs are used in both directions as in Eq. (2). Fig. 6 shows constructed pairs with and without the edited first frame. Each pair contains a real interaction video and its edited counterpart, in which the manipulated structure is removed and the hand state is corrected. Guided by the edited first frame, the edited video keeps the unchanged regions consistent and yields more coherent human motion and pose.

Time

## Source

Target

## P

## P + F

F

## Video

## VLM Select

## Collection

Correct

Real Interaction

Replace Garment

Hands

## Garment

greal

**Video** vreal

Editing Pairs

Finetune

## VLM Try-on

Video Editor

## Prompt

## Edit first frame

Input

Generated v%&'(

v%&'(,            ⇒v)%\*+ v,-./,            ⇒v%&'(

## Execution

## Rejection

Figure 5 Interaction data construction. An image editor replaces the first-frame garment of a real interaction video with one lacking the manipulated structure and corrects the hand state, a video editor propagates the edit, and a VLM filters the result. Each retained pair yields one execution and one rejection sample.

Time

## Source

Target

## P

## P + F

F

Figure 6 Constructed interaction pairs with and without the edited first frame. “F” denotes the edited first frame; “P” and “P + F” denote prompt-only and prompt + edited first frame, respectively. Each example shows a real interaction video and its edited counterpart, in which the manipulated structure has been removed and the hand state corrected. The pair is used as an execution sample in one direction and as a rejection sample in the other. Guided by the edited first frame, the generated video exhibits better consistency and stability in both the unedited regions and the motion.

3.3 Bidirectional Supervised Fine-Tuning

We first fine-tune the base model with full attention. This bidirectional model initializes the causal model and later serves as its teacher, so the try-on quality reached here is the ceiling for the streaming model. The obstacle is the imbalance noted above: garment diversity lives in the image pairs, which outnumber the video pairs by an order of magnitude, yet the model must be good on video. Three strategies, summarized in the SFT panel of Fig. 4, transfer image supervision to video.

Joint multi-task training. We train a single model on image and video editing, which includes general try-on and the interaction pairs, together with text-to-image, text-to-video, and image-to-video generation. Image editing supplies

garment diversity, native video supplies articulated motion, and the generation tasks prevent the loss of synthesis quality that we observe after prolonged training on editing data alone. Table 1 lists the share of optimizer steps assigned to each task; RV2V denotes reference-conditioned video editing, which includes general video try-on and the interaction pairs.

Table 1 Task mixture of bidirectional SFT (share of optimizer steps). “Clips” denotes image-derived editing clips.

Task T2I I2I T2V I2V V2V RV2V Clips

Share (%)

Image-derived editing clips. Joint training still presents image pairs as single frames, which say nothing about how an edit should persist under motion. We therefore turn each source–target image pair into a short clip on the fly by applying the same randomly sampled camera-like trajectory to both images. Clips are built for both singleand multi-reference image editing samples, and the original image samples are kept as well. Each pair undergoes a shared sequence of geometric transformations: panning, zooming, rotation, and global anisotropic stretching. We sample single transformations, simultaneous compositions, and sequential compositions, and optionally reverse the trajectory. Framing augmentations include random and partial-body crops and progressive zoom-out, zoom-in, and zoom-in–out trajectories that move between local details and the full frame. Both sides share the spatial sampling at every frame, so the editing correspondence is preserved exactly and the model learns to hold an edit under changing geometry and framing.

WearAlign: image–video prediction alignment. Joint training alone does not explicitly align image and video editing predictions. Building on first-frame alignment \[56\], we introduce *WearAlign*, which combines distribution matching with correlation alignment. For a video sample, we construct its first-frame image counterpart with the first-frame conditions and the same noise and noise level. Let *𝑢*vid*,𝑢*img∈R*𝐷*denote their predicted first-frame clean latents, flattened across spatial locations and channels. We define

*𝜋*(*𝑢*img)  h  *𝑢*vid*,𝑢*imgi  + *𝜆*P 1 −*𝜌* *,* LWearAlign = *𝐷*KL *𝜋*(*𝑢*vid) (3)

where *𝜋*= softmax and *𝜌*(*𝑎,𝑏*) is the Pearson correlation. Inspired by correlation-based distillation \[57, 58\], the Pearson term complements KL matching by aligning centered latent response patterns while remaining invariant to global offsets and positive rescaling. On alignment updates, we optimize

LSFT = LFM + *𝜆*ALWearAlign*,* (4)

with *𝜆*A = 0*.*1 and *𝜆*P = 0*.*2; gradients propagate through both branches. Alignment updates are applied periodically after warm-up, to generation and editing samples alike, including image-derived editing clips.

Teacher refinement with bidirectional RL. Before distillation, we refine the SFT model with DiffusionNFT \[50\], using the reward of Sec. 3.5 computed on full clips. For the same source video, garment reference, and instruction, we generate *𝐾*full-clip candidates and score each with the clip-level reward *𝑅*bi *𝑖*(Sec. 3.5). Rewards are normalized within the group to remove differences in task difficulty. Following DiffusionNFT, candidates are re-noised to level *𝜎* and the model is trained with implicit positive and negative velocity branches, whose endpoint regression losses we denote by *ℓ*± *𝑖,𝜎*:

"

!#

*𝑖*− ̄*𝑅*bi *𝑅*bi

Lbi-RL = E*𝑖,𝜎* *,*

*𝑤𝑖*=1

*𝐴*max(*𝑠𝑅*+ *𝜀*)*,* −1*,* 1

1 + clip

2

*𝐴*max

  *𝑤𝑖ℓ*+ *𝑖,𝜎*+ (1 −*𝑤𝑖*)*ℓ*− + *𝜆*refLref + *𝜆*SFTLSFT*.* (5) *𝑖,𝜎* *𝛽*

Here ̄*𝑅*biand *𝑠𝑅*are the mean and standard deviation of the group rewards, *𝐴*max controls advantage clipping, and *𝛽* controls branch interpolation. The weight *𝑤𝑖*∈\[0*,* 1\] favors the positive branch for candidates with higher relative reward. The reference-velocity regularizer Lref and a lightly weighted SFT loss preserve the classifier-free guidance behavior of the base model. We refer to the result as the *bidirectional teacher*.

3.4 Streaming Post-Training

The bidirectional teacher differs from the streaming model of Sec. 3.1 in two respects: it uses full attention instead of the causal context of Eq. (1), and it needs many denoising steps instead of two. Closing both gaps at once would ask a two-step causal student to match a teacher that sees the future. In line with recent findings on causal distillation \[40, 41\], we close one gap at a time (Fig. 4, top). Table 2 summarizes the four stages; each is initialized from the previous one and changes a single factor.

Table 2 Stages of streaming post-training. All stages use the causal attention of Eq. (1); Stage 1 is initialized from the bidirectional model.

Stage Supervision Context Steps

1. Teacher forcing Flow matching Ground truth Multi Causal *𝑣*ca 2. Causal DMD Self-rollout 3. Bidirectional DMD Bidir. teacher Long rollout 4. Streaming RL Reward Self-rollout

Stage 1: Causal adaptation with teacher forcing. The first stage changes only the attention structure. We initialize from the bidirectional model, restrict attention to Eq. (1), and continue flow-matching training, with the context *𝐻*gt *𝑗* of each chunk taken from the ground-truth video:

*𝑣𝜃*(*𝑧𝜎* *𝑗, 𝜎*| *𝐻*gt LTF = E*𝑗,𝜖,𝜎* *𝑗,𝑐𝑗*) −(*𝜖*−*𝑧𝑗*) 2*.* (6)

The result is a multi-step causal model *𝑣*ca with the conditioning layout used at inference.

Stage 2: Causal DMD. The second stage changes only the number of steps. The student *𝐺𝜃*denotes two-step sampling with *𝑣𝜃*and is initialized from *𝑣*ca. It generates a clip chunk by chunk, conditioned on its own previous outputs as at inference \[18\], and is trained with distribution matching distillation (DMD) \[59, 60, 61\] against the frozen teacher *𝑣*ca. Let ˆ*𝑧*= *𝐺𝜃*(*𝜖*) be a clip generated by the student and ˆ*𝑧𝜎*its re-noised version. The DMD gradient is

h *𝑓𝜓*(ˆ*𝑧𝜎, 𝜎*) −*𝑓*real(ˆ*𝑧𝜎, 𝜎*) *𝜕*ˆ*𝑧* ∇*𝜃*LDMD = E*𝜖,𝜎*

i *,* (7)

*𝜕𝜃*

where *𝑓*real and *𝑓𝜓*are the clean-latent predictions of a frozen teacher and of a model *𝜓*trained online on student samples; conditions and the normalization weight are omitted. The teacher is the causal model *𝑣*ca in Stage 2 and the bidirectional teacher in Stage 3.

Stage 3: Asymmetric bidirectional DMD on long rollouts. Two limitations remain: the student can at best match *𝑣*ca, which is weaker than the bidirectional teacher, and it has only been trained on clips of training length, whereas a stream runs for minutes and errors accumulate through the rolling context. The student therefore rolls out a minute-long stream exactly as at inference, with the rolling context and positional scheme of Sec. 3.1. The rollout is cut into slices whose length matches the clips the bidirectional teacher was trained on (81 frames), and the DMD loss of Eq. (7) is applied to each slice with the bidirectional teacher, conditioned on the corresponding source slice, in place of *𝑣*ca. This asymmetric distillation \[17\] pulls every slice toward the teacher’s distribution regardless of its position in the stream, so drift is corrected where it arises.

Stage 4: Streaming RL. Distribution matching weighs every part of a video equally, whereas interactions are short and rare; the final stage optimizes them directly (Fig. 7), as detailed next.

3.5 Event-Guided Streaming RL

Streaming RL should answer two questions that earlier stages leave to chance: given the motion so far and the target garment, should the garment respond, and if so, does the response complete correctly? To address this, we design a reward system that assesses whether a response is warranted, and an online RL method suited to a few-step causal generator whose interaction events are sparse (Fig. 7).

Garment-conditioned reward. The reward has two parts, try-on fidelity and interaction, followed by a router that selects the applicable combination for each sample on the fly.

- *Try-on fidelity* rewards consist of a temporal reward (TP) and a key-frame reward (KF). The former is a clip-level rubric that examines the temporal consistency of the garment with the history states and the preservation of the person’s appearance and motion. The latter covers garment consistency, visual quality, identity, and preservation of unedited regions on keyframes that are selected on the fly to cover different viewpoints, which supports a closer inspection of garment attributes and unintended changes. Rubric scores are produced by Qwen3.8-Flash-Next \[62\]. They are complemented by three tool-based measurements: color consistency between the generated garment and the reference inside SAM 3 masks \[63\], pixel agreement with the source in the background region, and ArcFace similarity \[64\] between source and generated faces.

- The *garment interaction* (GI) reward is scored by a cascaded pipeline. At each sampled time point, the VLM first receives aligned source and ground-truth frames together with the garment reference and determines the expected,

## (a) Interaction-guided pivot selection

## Source video

## stream

f0

f48

f96

f144

## Result video

## stream

## Target garment

Chunks

**Pivot C23** **C21–22** Candidate chunks around f45–237

**Sink C0**

## (b) Shared context and branching rollout

Reward window: three consecutive chunks **Fork Chunk**

## Future Chunk

## Prefix and conditions

C23 · f181–188 A

C24 · f189–196

C25 · f197–204

**Sink C0**

**C21**

**C22**

0.58

0.62

Replace the top with the reference puffer.

reward

reward

C23 · f181–188 B

C24 · f189–196

C25 · f197–204

## Shared History Context

**0.88**

**0.92**

reward

reward

VAE & VLM

C23 · f181–188 C

C24 · f189–196

C25 · f197–204

## Rolling KV Cache

0.69

0.73

reward

reward

## Inference Engine

update & score

score only

## Aggregate window rewards

## Notation

Sink chunk Rolling KV

History Future chunk

Fork / update Expected behavior

Temporal reward Keyframe reward

f192

f240

f288

Interaction reward

## Expected behavior

## Action

## State

Hood covers the head; fabric settles around the face.

Both hands grasp and lift the hood.

## (c) Reward system

## Future Chunk

Replace top

with this

puffer.

## Source

## Target

## Result

## History

## Instruction

0.60

reward

## Temporal reward

Motion Garment Identity Contact

**0.91**

Reward feedback

## Keyframe reward

reward

Garment fidelity Image quality Physical structure

## Interaction reward

0.71

## Interaction

Contact Progress

reward

## rubric

Fabric response Quality

score only

## ART aggregation & training

Figure 7 Event-guided streaming RL. Overview of the WearAct streaming RL framework. We branch at interaction-guided pivots using a shared history and prefix KV cache, and evaluate each pivot and its two future chunks with temporal, keyframe, and interaction rewards. Window rewards provide look-ahead feedback for DiffusionART, while only the pivot chunk contributes to the training loss.

observable interaction state; this state is shared by all rollout candidates. Given this state, it scores *completion*, i.e. whether the generated garment shows the expected response, such as a hem rising with a lifting gesture, and separately *physical plausibility*, i.e. whether contact, occlusion, and garment structure are consistent. Frames without a discernible reference interaction contribute only to plausibility, so that no candidate is penalized for failing to complete an interaction that is not there. Frame-level judgments are aggregated into a clip-level reward *𝑅*bi *𝑖*for bidirectional RL (Sec. 3.3) and into a window-level reward *𝑅𝑖,𝑗*for streaming RL.

Event-guided pivot forking. Following \[53, 52\], we compare several candidates that share a context and differ from one chunk onward. A reference model *𝜃*old rolls out a trajectory, and a VLM adaptively selects *𝑁𝑐*= 4 chunks on it as pivot points. Uniformly sampled points would mostly land where nothing happens, so one pivot is always placed at the first chunk, and the remaining positions are ranked by the overlap between confirmed interaction events and the two-chunk scoring window, with priority given to overlap with the first chunk of the window, which is the one being updated. The generated chunks in the context of a pivot come primarily from rollouts of *𝜃*old; for paired samples for which a ground-truth edited video exists, a ground-truth prefix may be used instead. At the *𝑗*-th pivot with history context *𝐻𝑗*, shared by all candidates, we roll out *𝐾*candidates with independent noise and let each also predict the next chunk: *𝑧𝑖,𝑘*= *𝐺𝜃*old  *𝜖𝑖,𝑘*| *𝐻𝑖,𝑘, 𝑐𝑘* *,* *𝑘*∈{*𝑗, 𝑗*+1}*,* (8)

where *𝑧𝑖,𝑘*denotes the *𝑘*-th chunk of the *𝑖*-th candidate, *𝑐𝑘*its conditions, *𝐻𝑖,𝑗*= *𝐻𝑗*, and *𝐻𝑖,𝑗*+1 = \[ *𝐻𝑖,𝑗, 𝑧𝑖,𝑗*\].

Local future credit. A garment response often becomes visible only after the chunk that initiates it, so scoring the forked chunk alone would miss it. The evaluator therefore scores the two-chunk window *𝑍𝑖,𝑗*= \[ *𝑧𝑖,𝑗, 𝑧𝑖,𝑗*+1 \] jointly, with the preceding frames provided as context for judging whether the prerequisites of an interaction are met, and returns a reward *𝑅𝑖,𝑗*. Following DiffusionART \[51\], we turn the rewards of a candidate group into a latent-space direction along which the reward increases:

 / MAD*𝑖* *𝐷𝑗*= Cov*𝑖*  *𝑅𝑖,𝑗, 𝑍𝑖,𝑗*  *𝑅𝑖,𝑗* *,* *𝐷𝑗*/ max RMS(*𝐷𝑗*)*, 𝜀* *.*  Δ*𝑗*= Π1 (9)

Here Cov*𝑖*is the empirical covariance over candidates, MAD*𝑖*is the mean absolute deviation of the rewards, RMS is taken over the whole latent window, *𝜀*is a small constant, and Π1 extracts the forked chunk for training. The direction is estimated on the full window but applied to the first chunk only, which lets the evidence in the future chunk contribute to the reward credit of the forked chunk.

Update. Given the same history context, we replay the forked chunk at the noisy states *𝑧𝜎* *𝑖,𝑗*, *𝜎*∈(0*,* 1), visited during sampling. Let *𝑣*old *𝑖,𝑗*be the velocity that *𝜃*old predicted at such a state; we optimize the current prediction toward the target *𝑣★* *𝑖,𝑗*= sg *𝑣*old , which is shifted along Δ*𝑗*. Only the forked chunk is updated; history context and future *𝑖,𝑗*−Δ*𝑗* continuation enter as conditions and reward evidence, respectively. The loss is

i h *𝑖,𝑗, 𝜎*) −*𝑣★* *𝑣𝜃*(*𝑧𝜎* *𝑚𝜎* 2 LRL = E*𝑖,𝑗,𝜎* *,* *𝑖,𝑗𝜎* (10) *𝑖,𝑗*

where *𝑣𝜃*is conditioned on *𝐻𝑗*and *𝑐𝑗*as in Eq. (8), sg stops gradients, and *𝑚𝜎* *𝑖,𝑗*is a trust-region mask that suppresses excessive drift away from *𝜃*old. Since the clean estimate is *𝑧𝜎*−*𝜎𝑣*, subtracting Δ*𝑗*from the velocity moves the predicted chunk along the reward-increasing direction.

4 WearAct-Bench

Existing video try-on benchmarks consist of short clips in which the user does not manipulate the garment. To evaluate streaming, interactive try-on, we construct WearAct-Bench, which covers garment transfer, long-horizon generation, and user–garment interaction through three subsets (Fig. 8).

4.1 Construction and Subsets

We construct WearAct-Bench with a three-stage pipeline that ensures both the quality and the diversity of the benchmark (Fig. 8a). We first collect raw data from e-commerce platforms and the internet and clean it into two pools. The first comprises videos of human models with diverse capture conditions, including e-commerce videos, mirror-selfie videos, dance videos, and videos with special camera movements. The second contains garment images in 5 categories: tops, coats, pants, skirts, and dresses. To ensure diversity, we use Qwen3.8-27B \[62\] to annotate both the videos and the garment images with fine-grained attributes, 15 for the videos and 11 for the garments. We then specify a target proportion for each attribute and pair the videos with the garment images accordingly. To ensure the plausibility of each pair, the matching procedure adheres to predefined compatibility constraints, such as gender consistency and correspondence between the visible body area and the garment type. Finally, we generate English and Chinese short prompts for the constructed pairs with Gemini-3-flash-preview, and professional annotators conduct a quality review and discard unqualified samples. The resulting benchmark has three subsets (Fig. 8b):

- General Try-On comprises 182 samples with diverse garments and capture conditions, balanced across the 15 video and 11 garment attributes.

- Long-Horizon Try-On contains 34 long videos, scored on their final five seconds to assess late-stage quality, where accumulated drift is most visible.

- Garment Interaction contains 70 samples with 98 annotated events: 73 execution events, which require a garment response, and 25 rejection events, where the target garment cannot support the source action and an unsupported response must be suppressed. Event criteria are given to the evaluator only, never to the model under test.

4.2 Try-On Quality Evaluation

Dimensions. We assess try-on quality along three complementary dimensions, each scored out of 10. *Garment* *fidelity* measures whether the requested garments are successfully transferred and match the references in structure, patterns, material, and color. *Non-edit-region preservation* measures whether the person’s appearance and pose, non-target clothing, and surrounding scene are preserved outside the authorized edit. *Visual quality* measures clarity, visible artifacts, and anatomical and structural plausibility in the generated frame. The three dimensions are evaluated independently to distinguish correct garment transfer from content preservation and visual realism: a plausible-looking result does not compensate for an incorrect garment or unintended changes.

Frame sampling and aggregation. For General and Long-Horizon Try-On, we evaluate the three dimensions on three sampled source–result frame pairs per clip. For General Try-On, we sample the midpoint of each temporal third of the source clip, covering its early, middle, and late portions. For Long-Horizon Try-On, we apply the same scheme to the final five seconds, or the entire clip when shorter. At each timestamp, we independently select the nearest source and generated frames using their relative presentation timestamps and provide them to the evaluator together with the garment references and the editing instruction. Let *𝑠𝑖𝑘𝑑*denote the score for clip *𝑖*, sampled frame *𝑘*, and dimension *𝑑*. We aggregate the frame scores as

*𝑘*=1*𝑤𝑖𝑘𝑠𝑖𝑘𝑑* Í3 *𝑞𝑖𝑑*= *,* *𝑄𝑖*= *𝑘*=1*𝑤𝑖𝑘* Í3

∑︁

*𝑞𝑖𝑑.* (11) *𝑑*=1

**Stage1: Collection and cleaning** **Stage2: Attribute annotation and pairing** **Stage3: Prompts and quality review**

## Person video pool

**15 video** attributes

## E-commerce

gender, pose, age, figure, body range, ...

platforms

E-commerce, mirror selfies, dance,

and special camera movements

## Raw data

**Qwen3.8-27B**

Annotation

## Clean

## Garment image pool

**11 garment**

attributes

## Other online

gender, texture, material, display type, ...

## Up

## Coat

## Pants

## Skirt

## Dress

sources

## Matched pair

## +

## Target proportions

Set a target share for each attribute.

**Gemini-3-flash-preview**

**ZH** 把视频中人物的外套替换为\[image1\]中的

## Pair videos and garments

橄榄绿色磨砂绒面翻领外套...

**EN**Replace the jacket of the person in the video

with the olive green suede notched-lapel jacket from \[image1\]...

## Compatibility checks

Gender consistency

## Professional annotator review

Visible body area fits the garment type ...

## Pass

## Fail

## WearAct-Bench

Discard sample

(a) Construction pipeline. Stage 1: collect and clean data from e-commerce platforms and other online sources to form person-video and garment-image pools spanning diverse capture conditions and 5 garment categories. Stage 2: annotate 15 video and 11 garment attributes with Qwen3.8-27B \[62\], then construct pairs according to target attribute proportions and compatibility constraints. Stage 3: generate bilingual try-on prompts with Gemini-3-flash-preview and retain only samples that pass professional annotator review.

## WearAct-Bench

**286 samples**

**(1) General Try-On 182** **(2) Long-Horizon Try-On 34** **(3) Garment Interaction 70**

Garment

## Up

## Dress

## Coat

## Skirt

## Long Horizon Try-On video durations

## Pants

median 29.7s

## Video duration (s)

Time

## Rejection

## Execution

20 samples・25 events

50 samples・73 events

**Scored: final 5s**

## Annotated interaction events

## Openings

## Hems & skirts

## Hoods

## Pockets

## Sleeves

## Other

## Execution

## Rejection

(b) Subsets. (1) *General Try-On* over 5 garment categories. (2) *Long-Horizon Try-On*. Top: the final 5 s is scored. Bottom: video durations on a log scale. (3) *Garment Interaction*. *Execution* requires a garment response; *rejection* requires none, since the garment cannot support the action (e.g., unzipping a T-shirt).

Figure 8 WearAct-Bench: construction pipeline and benchmark statistics.

The weights *𝑤𝑖𝑘*are 0*.*9, 0*.*6, and 0*.*3 for front, side, and back or indeterminate views of the target garment on the generated person’s torso, respectively. These fixed weights prioritize views that typically expose more referencecomparable garment attributes while retaining contributions from other views; the same frame weight applies to all three dimensions. The subset Total is the equal-weight mean of *𝑄𝑖*over scored clips, with a maximum of 30.

4.3 Garment Interaction Evaluation

Inputs. The frame-based evaluation above assesses appearance and preservation, but does not establish whether garments respond appropriately to the person’s actions. We therefore complement it with a video-level evaluation using the source and generated videos over their full duration, sampled at 8 fps, together with the garment references, the editing instruction, and the event annotations. The evaluator assesses *try-on quality* once per video, covering garment fidelity, non-edit-region preservation, and visual quality, each scored out of 10. This captures visible garment

changes and defects across the video rather than only at three sampled frames.

Event-level criteria. For each annotated event, the evaluator separately scores *action appropriateness* and *garment* *response*, each from 0 to 5. Action appropriateness measures whether the person’s motion achieves the interaction’s semantic intent. Garment response measures whether the correct garment part reaches the intended state through physically plausible contact, deformation, and release; physical interaction naturalness is thus incorporated into garment response rather than scored as a separate dimension. Event annotations specify semantic goals, process constraints, and prohibited responses. The evaluator distinguishes strict adherence to the annotated process from reasonable adaptations to the target garment. Full execution or an explicitly accepted equivalent can receive the maximum action score; a reasonable alternative that achieves the core intent can receive 4. For dynamic events whose target state is already satisfied initially, subsequent appropriate maintenance or adjustment can receive up to 4 in both event dimensions, without claiming that the original transition was observed. Strict process adherence is recorded separately and does not directly enter the aggregate score, and reasonable interaction adaptations are not penalized again as non-edit-region changes. For rejection events, garment response evaluates whether the prohibited structure or response is suppressed and the visible physical relations remain plausible; empty grasping or non-contact motion may therefore be valid. Action appropriateness is assessed separately, and garment response is not capped by the action score.

Evidence. The evaluator returns numerical scores with reasons and timestamped visual evidence. Each scorable video-level quality dimension and event-level interaction score requires at least two distinct timestamps from the generated video, and preservation judgments additionally require source-video evidence. These timestamps document the assessment rather than restrict evaluation to two frames. Insufficient evidence is represented by a null score, whereas clearly visible non-compliance receives a numerical score according to the rubric. The evaluation code validates the returned scores and computes the aggregates.

Aggregation. Let *𝐺𝑖*, *𝑁𝑖*, and *𝑉𝑖*denote the video-level garment fidelity, non-edit-region preservation, and visualquality scores, each out of 10. For video *𝑖*with *𝐸𝑖*annotated events, let *𝑎𝑖𝑒*and *𝑟𝑖𝑒*denote the action-appropriateness and garment-response scores, each out of 5. We compute the try-on quality score *𝑇𝑖*(on a 0–5 scale, with greater weight on garment fidelity), the event means *𝐴𝑖*and *𝑅𝑖*, and the video-level interaction Total *𝐼𝑖*as

*𝐸𝑖* ∑︁

*𝑇𝑖*=0*.*5*𝐺𝑖*+ 0*.*3*𝑁𝑖*+ 0*.*2*𝑉𝑖*

*𝑅𝑖*=1 *𝑎𝑖𝑒,* *𝑒*=1

*𝐴𝑖*=1 *,* 2

*𝐸𝑖*

*𝐸𝑖* ∑︁

*𝑟𝑖𝑒,* *𝐼𝑖*= 0*.*4*𝑇𝑖*+ 0*.*3*𝐴𝑖*+ 0*.*3*𝑅𝑖.* (12) *𝑒*=1

*𝐸𝑖*

*𝑇𝑖*is defined only when all three quality scores are available; *𝐴𝑖*and *𝑅𝑖*each require their corresponding score to be available for every event, and *𝐼𝑖*requires all three components. Dataset-level scores average valid video scores equally, pooling execution and rejection cases, so videos with more events receive no additional dataset-level weight. Each reported component mean and Total uses its own valid video set.

Overall score. Subset scores are averaged over valid videos. Overall is the equal-weight mean of the three subset Totals normalized by their maxima (30/30/5), scaled to 100, and reported only for methods whose three subsets are fully scored.

4.4 Evaluator Settings

For General Try-On and Long-Horizon Try-On, we use gemini-3-flash-preview with temperature 1*.*0, thinking enabled, and a maximum output budget of 65*,*536 tokens per request. Both subsets share the same frame-quality prompt, with each sampled frame pair evaluated separately. For Garment Interaction, we use gemini-3.8-flash with temperature 0*.*2 and a maximum output budget of 32*,*768 tokens per request; the source and generated videos are submitted at an evaluation sampling rate of 8 fps. The evaluator returns structured numerical judgments and supporting visual evidence, and the evaluation code validates the responses and computes the aggregate scores. Model names denote the identifiers used by the evaluation service. Abridged English translations of the two evaluator prompts (originally in Chinese) are given in Appendix A.

5 Experiments

We first ask whether WearAct is a competitive try-on model in the common case, on short clips and on minute-long streams, and then whether it responds correctly to user–garment interaction. Ablations examine the training data, the bidirectional SFT strategies, and streaming RL.

5.1 Experimental Setup

Benchmarks and metrics. We evaluate on WearAct-Bench with the protocol of Sec. 4: try-on subscores are out of 10 (Total: 30), interaction scores out of 5, and Overall out of 100. On the public ViViD benchmark \[9\], we follow prior work \[36, 21\] and report unpaired video Fréchet distances VFID*𝑢* *𝐼*and VFID*𝑢* *𝑅*using I3D and ResNeXt features, respectively.

Baselines. We compare with JoyAI-Video-Edit \[49\] and MiniMax H3 \[65\], and with three top-tier closed-source streaming systems, XMax-X2.1 \[26\], Decart Lucy VTON3.6 \[27\], and Vidu S2-Editing \[28\]. On ViViD, we also include published video try-on models. Each benchmark case specifies a source video, garment reference image(s), and a garment-editing instruction. All methods target the same garment-editing task, while input preprocessing, prompt formatting, and output settings follow their respective inference interfaces; generation instructions are distinct from the event-level criteria supplied only to the evaluator.

- JoyAI-Video-Edit uses the official 0811 checkpoint with two inference steps and BF16 precision. Source videos are resampled to 16 fps and resized to a 720-pixel short edge, spatial padding required by the model is removed from the output, and the benchmark editing instruction is used without prompt enhancement.

- MiniMax H3 does not support inference without prompt enhancement in the configuration used here. It runs bidirectionally with 50 inference steps at 24 fps, using its native aspect-ratio-dependent canvas and case-specific prompts expanded by Qwen3.8-27B; temporal padding is removed before saving the output.

- API-based systems. We use Vidu S2-Editing at the 2K setting, XMax-X2.1 at HD, and Decart Lucy VTON3.6. Source videos and garment references are submitted through the respective interfaces. XMax and Decart receive the benchmark editing instruction, with prompt enhancement disabled for Decart; the employed Vidu endpoint does not accept a text prompt. Selected oversized Decart inputs are re-encoded while preserving their resolution, frame rate, and frame count. API outputs are downloaded and their actual dimensions, frame rates, and durations are verified. Unless otherwise noted, all other methods are evaluated at 720p.

Implementation. WearAct is built on Wan2.2-5B \[54\] and generates chunks of two latent frames with two denoising steps each. We evaluate it at 480p and 720p with a frame rate of 22 fps. The output resolution is selected from predefined buckets according to the source video’s aspect ratio (e.g., 736 × 1152 for 720p and 480 × 768 for 480p). Source frames are resized and center-cropped to the selected resolution, while garment references are resized and padded. The source video is sampled at 22 fps using presentation timestamps, the output is saved at the same frame rate, and the benchmark editing instruction is used as the generation prompt.

5.2 Quantitative Comparison

Table 3 Comparison on WearAct-Bench. Try-on subscores are out of 10 (Total: 30), interaction scores out of 5, and Overall out of 100. MiniMax H3 uses prompts enhanced by Qwen3.8-27B and bidirectional 50-step inference. Best in bold, second best underlined; “–” denotes subsets that are not fully scored.

General Try-On Long-Horizon Try-On Garment Interaction Overall ↑ Method Garment ↑ Non-edit ↑ Quality ↑ Total ↑ Garment ↑ Non-edit ↑ Quality ↑ Total ↑ Action ↑ Response ↑ Try-on ↑ Total ↑

*Bidirectional models* 9.77 9.83 4.89 MiniMax H3 \[65\] 8.68 28.27 – – – – 4.01 2.73 3.98 – *Open-source streaming models* JoyAI-Video-Edit \[49\] 8.51 7.31 6.08 21.90 5.93 7.50 6.06 19.49 4.04 2.42 4.48 3.73 70.86

*API-based streaming systems* XMax-X2.1 \[26\] 8.45 6.40 8.34 23.18 9.00 6.75 8.89 24.64 3.76 2.56 4.19 3.57 76.95 Decart Lucy VTON3.6 \[27\] 9.20 8.07 9.56 26.84 8.56 7.69 9.25 25.49 4.24 2.85 4.69 4.00 84.84 Vidu S2-Editing \[28\] 8.18 8.11 8.75 25.05 8.19 7.89 7.98 24.06 3.76 1.61 4.17 3.28 76.44

WearAct (Ours, 480p) 9.72 9.59 9.18 9.62 28.39 8.63 9.26 27.61 4.31 3.09 4.87 4.17 90.02 WearAct (Ours, 720p) 9.29 28.46 8.96 9.27 27.81 4.33 3.57 4.29 91.12 9.55 9.63 9.57 4.80

Table 4 Unpaired comparison on ViViD. Best in bold, second best underlined.

WearAct-Bench. Table 3 gives the results on our benchmark. On *General Try-On*, WearAct reaches a Total of 28*.*46 at 720p and 28*.*39 at 480p, above MiniMax H3 (28*.*27), the strongest offline model, and well above every streaming system (the best is Decart Lucy VTON3.6 with 26*.*84). It also preserves unedited regions best (9*.*29 and 9*.*18, against 8*.*68 for the strongest baseline). On *Long-Horizon Try-On*, Wear- Act obtains the highest Totals (27*.*81 and 27*.*61, against 25*.*49 for the best baseline), with the top two garment-fidelity and non-edit-preservation scores; this is the setting targeted by the long-rollout distillation of Sec. 3.4. On *Garment Inter-* *action*, WearAct has the highest Total (4*.*29 at 720p and 4*.*17 at 480p, against 4*.*00). The difference comes mainly from garment response, where it scores 3*.*57 and 3*.*09 while the baselines range from 1*.*61 to 2*.*85: all systems largely keep the user’s motion, but few make the garment react to it. Of the two resolutions, 720p is stronger on garment response and otherwise close to 480p. Overall, WearAct scores 91*.*12 and 90*.*02, against 84*.*84 for the best baseline. The interactive capability is thus not obtained at the expense of ordinary try-on quality.

VFID*𝑢* VFID*𝑢* *𝐼*↓ *𝑅*↓ Method

*Academic models* ViViD \[9\] 21.8032 0.8212 VACE (ViViD SFT) \[66\] 14.1810 0.4060 MagicTryOn \[36\] 14.7147 0.3200 iTryOn \[21\] 13.2806 0.2293 KeyTailor \[37\] 14.5381 0.3869 TryOnCrafter \[38\] 10.7563 0.2088 JoyAI-Video-Edit \[49\] 9.3685 0.3163 MiniMax H3†\[65\] 8.9514 0.2158

*API-based systems* XMax-X2.1 \[26\] 8.9730 0.1929 Decart Lucy VTON3.6‡\[27\] 8.5784 0.2079 Vidu S2-Editing \[28\] 9.6392 0.2267

WearAct (Ours) 8.4062 0.1768

†With Qwen-expanded prompts. ‡Evaluated on its 178 valid outputs.

ViViD. Table 4 reports the unpaired setting, in which no model has seen the person–garment combination. WearAct obtains the lowest distance in both feature spaces (8*.*41 and 0*.*177). It improves on the best published video try-on model, TryOnCrafter (10*.*76 and 0*.*209), and on the strongest commercial systems on each metric, Decart Lucy VTON3.6 (8*.*58) and XMax-X2.1 (0*.*193), although it generates every chunk with two denoising steps.

WearAct preferred Same Baseline preferred (value right of bar)

## (a) vs. JoyAI-Video-Edit

**(b) vs. XMax-X2.1**

**70.4** **19.3** **10.4**

**71.5** **17.8** **10.7**

## Overall

69.3 21.5 9.3

62.2 25.9 11.9

Garment fidelity

53.0 39.3 7.8

52.6 37.8 9.6

Visual quality

49.3 43.0 7.8

46.7 45.2 8.1

Temporal consistency

43.7 43.3 13.0

63.0 30.0 7.0

Non-edit preservation

42.2 45.6 12.2

42.2 51.1 6.7

Interaction quality\*

**(c) vs. Decart Lucy VTON3.6**

**(d) vs. Vidu S2-Editing**

**50.0** **26.3** **23.7**

**60.4** **21.5** **18.1**

53.0 26.7 20.4

64.4 18.9 16.7

25.9 52.2 21.9

38.5 40.4 21.1

22.2 60.0 17.8

33.0 50.7 16.3

38.9 41.9 19.3

47.0 32.6 20.4

22.2 60.0 17.8

40.0 50.0 10.0

Response share (%)

Figure 9 Blinded human preference (GSB). Each panel compares WearAct with one baseline: overall preference (top row) and five criteria. Bars partition all individual judgments into WearAct preferred, Same, and baseline preferred; numbers are percentages, and the number to the right of each bar is the share preferring the baseline. Interaction quality (∗) is judged on interaction cases only.

Human evaluation. To complement the automated scores, we conduct a blinded Good/Same/Bad (GSB) study on WearAct-Bench with 21 annotators, comparing WearAct with JoyAI-Video-Edit, XMax-X2.1, Decart Lucy VTON3.6, and Vidu S2-Editing on the same cases. For each case and each baseline, the outputs of WearAct and of the baseline form a pair, and every pair is assessed independently by three distinct annotators. Annotators receive a written rubric and inspect the source video, the garment reference, the editing instruction, and the two outputs played in synchrony. Model identities are hidden, and the videos are resampled to a common frame rate and trimmed to their shared valid frame count. For each of six dimensions, namely overall quality, temporal consistency, visual quality, garment fidelity, non-edit-region preservation, and interaction quality, the annotator selects Good, Same, or Bad; interaction quality is judged on interaction cases only. We report percentages over individual judgments, retaining all three votes per pair without majority-vote aggregation. As the top row of Fig. 9 shows, WearAct is preferred overall in 70*.*4%, 71*.*5%, 50*.*0%, and 60*.*4% of the judgments against the four baselines, respectively, while each baseline is preferred in at most 23*.*7%. The per-dimension breakdown shows that the advantage is most consistent on garment fidelity (53*.*0–69*.*3%), whereas temporal consistency, visual quality, and interaction quality are most often rated as comparable to Decart Lucy VTON3.6.

Streaming efficiency. We profile WearAct end to end at batch size one, with a fixed inference configuration and three repeated runs after warm-up. Throughput counts decoded frames per second after the first output frame and includes source encoding, denoising, output decoding, and cache maintenance. Real-time use requires throughput above the playback rate and a lag that does not grow with stream length. The per-stream context is reset before each timed run. Model loading, compilation, network transport, and video-file encoding are excluded. The FPS of WearAct is calculated as the mean throughput FPS on WearAct-Bench samples, for three repeated runs after warm-up.

5.3 Qualitative Comparison

Results of WearAct. In Fig. 1(a, b), the user mimes opening a jacket and lifting a hood, neither of which exists in the source video, and the generated garment opens and the hood rises with the hands. In (c), garment appearance and identity remain stable over a nearly three-minute dance stream with intense motion.

## (a) Execution

·   Pulling the drawstring of the target hoodie

Source **WearAct (Ours)** JoyAI-Video-Edit MiniMax H3 XMax-X2.1 Decart Lucy VTON3.6 Vidu S2-Editing

**3.01 s**

## background changed

Target

**3.68 s**

## mimed pull

## string follows the hand

## no response

## no response

## (b) Rejection

·   Taking off a hood that the target T-shirt does not have

## trousers changed

## no response

## drawstring missing

## no response

Source **WearAct (Ours)** JoyAI-Video-Edit MiniMax H3 XMax-X2.1 Decart Lucy VTON3.6 Vidu S2-Editing

**1.50 s**

## hair changed

Target

**1.63 s**

## hair changed

## hood-shaped hair

## spurious hood

## spurious hood

## bottoms changed

## bottoms changed

## distorted hand

## spurious hood

## spurious hood

Figure 10 Qualitative comparison on garment interaction. (a) Execution: the user pulls the drawstring of the target hoodie, which does not exist in the source; the bottom row magnifies the region boxed in our result. (b) Rejection: the user takes off a hood that the target T-shirt does not have. Red boxes mark errors visible in the shown frames. Frames are matched by source time; MiniMax H3 uses an enhanced prompt and Vidu S2-Editing takes no text prompt.

Comparison on interaction. Fig. 10(a, b) compares WearAct with five baselines on one execution and one rejection case from WearAct-Bench. In (a), the target hoodie has a drawstring that the source vest lacks, and the user mimes pulling it. WearAct renders the string pulled taut from the collar to the fingertips. In the other outputs the hand performs the same motion, but the drawstring keeps hanging (JoyAI-Video-Edit, MiniMax H3, XMax-X2.1, and Vidu S2-Editing) or is not rendered at all (Decart Lucy VTON3.6); MiniMax H3 also replaces the background, which is outside the requested edit. In (b), the user takes off the hood of the source hoodie, whereas the target T-shirt has none. WearAct keeps the arm motion and renders a plain T-shirt with the wearer’s own hair, while the baselines generate a dark hood on the T-shirt (XMax-X2.1, Vidu S2-Editing), turn it into a hood-shaped mass of hair (Decart Lucy VTON3.6), change the hairstyle (JoyAI-Video-Edit), or distort the raised hand (MiniMax H3).

More results. Fig. 11 shows that WearAct preserves the user identity when applying different garment references to the same source video. Facial features and hairstyle remain consistent across the outputs, and the patterns of each reference garment remain recognizable under different user poses. WearAct also produces faithful try-on results from in-the-wild reference images with varied poses, framing, and backgrounds. For garments with more complex designs, the outputs reproduce details such as the blouse ruffles and trouser stripes, as well as the hood and layered silhouette of the cape.

5.4 Ablation Studies

We ablate the training data, the bidirectional SFT strategies, and streaming RL on WearAct-Bench, keeping all non-ablated components fixed. Each comparison reports try-on quality next to interaction, so that a gain on one side cannot hide a loss on the other.

Interaction data. The construction pipeline of Sec. 3.2 relies on first-frame guidance to produce usable pairs: with the prompt alone, 45*.*0% of the edited videos pass human inspection, and with an edited first frame, 61*.*1% do (Fig. 6).

Table 5 Cumulative ablation of bidirectional SFT. Each row adds one strategy to the row above. All rows are 10k-step checkpoints trained under the same configuration and, as SFT uses 5 s clips, are scored only on benchmark videos of at most 5 s; the numbers are thus not comparable with Table 3. Best in bold, second best underlined.

General Try-On (*𝑁*=160) Garment Interaction (*𝑁*=41) Configuration

Garment ↑ Non-edit ↑ Quality ↑ Total ↑ Action ↑ Response ↑ Try-on ↑ Total ↑

Video try-on only 8.954 8.894 8.787 26.634 4.073 3.110 4.611 3.999 4.232 + Joint multi-task 9.382 8.710 9.045 27.137 3.061 4.801 4.108 + Editing clips 9.359 8.747 9.017 27.124 4.024 2.902 4.693 3.955 + WearAlign (KL) 9.457 8.793 8.978 27.229 4.110 3.073 4.711 4.039 9.474 8.901 9.142 27.517 3.159 4.812 4.116 + WearAlign (full) 4.146

Bidirectional SFT. Table 5 adds the strategies of Sec. 3.3 cumulatively. Compared with training on video try-on pairs alone, joint multi-task training raises garment fidelity (8*.*954 →9*.*382), visual quality (8*.*787 →9*.*045), and the interaction Total (3*.*999 →4*.*108), which shows that the image try-on pairs transfer to video. Non-edit-region preservation drops (8*.*894 →8*.*710), plausibly because of residual misalignment in the added open-source generalediting data. Image-derived editing clips alone do not help: the try-on Total is unchanged (27*.*137 →27*.*124) and the interaction Total falls to 3*.*955. WearAlign turns their added coverage into gains: its KL-only variant recovers part of the loss (27*.*229 and 4*.*039), and the full objective gives the best totals on both tasks (27*.*517 and 4*.*116), with the highest garment fidelity (9*.*474), visual quality (9*.*142), and garment response (3*.*159), and with preservation recovered to 8*.*901.

Streaming RL strategies. Fig. 12 compares three streaming RL strategies. Full Video RL gains little, plausibly due to divergent rollout histories and coarse video-level credit assignment. Both pivot methods score locally and update only pivot chunks. Sparse Pivot RL selects one random pivot per trajectory; Dense Pivot RL samples multiple pivots uniformly on general data and targets rollouts around interaction events. Dense Pivot RL yields steadier gains across all three plotted rewards, averaging 6*.*3% of the full scale over Base DMD at step 80 versus 4*.*2% for Sparse Pivot RL.

Reward composition. Table 6(B) shows that the temporal reward (TP) alone improves General from 28*.*13 to 28*.*29 and Long from 27*.*34 to 27*.*47. Adding the key-frame reward (KF) further raises them to 28*.*42 and 27*.*60. Adding the garment-interaction reward (GI) preserves the General and Long gains (28*.*39 and 27*.*61) while improving Interaction from 4*.*07 to 4*.*17, a 2*.*5% relative gain.

## Source

**Edit 1**   on the source video **Edit 2**   on the output of Edit 1

floral dress, white collar

mint embroidered

dress

pink tiered ruffle dress

lace-trimmed polka-dot dress

floral blouse,

green vest

## Source

embroidered cape,

blue gown

ruffled blouse, striped trousers

belted tunic, tan pants, tall boots

layered red dress,

hooded cape

silver armor,

brown scarf

**Garment A**   on the source video **Garment B**   on the same source video

gold-embroidered

velvet robe

emerald cloak,

floral skirt

Figure 11 Additional qualitative results. Try-on results with different garment references on the same source video, with in-the-wild reference images, and with garments of complex design.

Table 6 Ablations of streaming RL: reward composition and scoring window. Components are added cumulatively from left to right within each group. (B) TP, KF, and GI denote the temporal, key-frame, and garment-interaction rewards. (C) The scoring window grows from the current pivot chunk to include the preceding frames (History) and then the future chunk (Future). General and Long are try-on Totals (out of 30), and Interaction is the interaction Total (out of 5). The full configuration (TP + KF + GI, scored on History + Current + Future) is shaded.

(A) Baseline (B) Reward composition (C) Scoring window

Base DMD TP + KF + GI Current + History + Future

General ↑ 28.42 28.39 28.13 28.29 28.39 28.23 28.37 Long ↑ 27.61 27.61 27.34 27.47 27.60 27.25 27.50 Interaction ↑ 4.17 4.17 4.07 4.06 4.07 4.11 4.14

Dense Pivot RL Sparse Pivot RL Full Video RL Base DMD

(a) Temporal

(b) Key Frame

Training Steps

(c) Garment Interaction

Figure 12 Training rewards of three streaming RL strategies: Full Video, Sparse Pivot, and Dense Pivot.

## Reference

## Residual Pattern

## Residual Pattern

## Source Video w/o RL

## w/ Streaming RL

## Reference

## Unexpected

## Response

## Residual Pattern

## Source Video w/o RL

## w/ Streaming RL

## Reference

## Non-Edit Area

## Change

## Residual Pattern

## Source Video w/o RL

## w/ Streaming RL

## Reference

## Distorted

## Pattern

## Residual Pattern

## Source Video w/o RL

## w/ Streaming RL

Figure 13 The distilled streaming model before (w/o RL) and after streaming RL on the same inputs. Red boxes mark residual patterns of the source garment, changes outside the edited region, unexpected garment responses, and distorted prints, which streaming RL corrects.

Scoring window. Table 6(C) extends scoring from the current pivot chunk (Current) to include preceding frames (History) and then a future chunk generated from Current (Future), keeping the update target fixed. Both additions improve all three scores, with the full window reaching 28*.*39, 27*.*61, and 4*.*17 on General, Long, and Interaction, respectively. For interactions, the future chunk helps assess event completion and how the pivot guides the subsequent interaction trajectory.

Qualitative effect of streaming RL. Fig. 13 compares the distilled streaming model before and after streaming RL on the same inputs; nine further examples are given in Appendix B. Without RL, the causally distilled model may retain residual patterns of the source garment, change regions outside the edit, or produce unintended responses. During large garment motions in particular, it retains fragments of the source clothing, such as a swinging skirt or dangling jacket panels. Streaming RL reduces these remnants and keeps the target shape more consistent across frames. It also preserves garment features such as coat length, and follows the source hand motion in the interaction examples while suppressing spurious fabric panels and unintended pulling of the target garment.

6 Conclusion

We presented WearAct, a streaming video try-on model that lets a user act on a garment that exists only in the generated video. Constructed execution and rejection pairs teach the model when a garment should respond, WearAlign transfers image try-on supervision to video, staged distillation yields a two-step causal generator that stays stable over minute-long streams, and event-guided streaming RL optimizes interaction directly. WearAct matches or exceeds strong offline models and commercial streaming editors in try-on quality while adding real-time user–garment interaction.

Acknowledgments

We thank Chong Ma, Jiacheng Li, Zhenhua Wang, Fei Qu, and Xiaojin Lu for their engineering support in system deployment and infrastructure, and Yating Sheng, Nan Liu, Yajun Bai, and Dehong Liang for their contributions to product design and user experience.

References

\[1\] Prafulla Dhariwal and Alexander Nichol. Diffusion models beat GANs on image synthesis. In *Advances in Neural Information Processing* *Systems*, volume 34, 2021. \[2\] Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. High-resolution image synthesis with latent diffusion models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 10684–10695, June 2022. \[3\] Black Forest Labs. FLUX. https://github.com/black-forest-labs/flux, 2024. \[4\] Taihang Hu, Zhao Wang, Zuan Gao, Tao Liu, Hao Yan, Zhengze Xu, Yuhang Yu, Yongchao Du, Xingjian Wang, Jun Zheng, et al. Exploring the performance frontier of compact unified image generation models. *arXiv preprint arXiv:2608.20334*, 2026. \[5\] Xingjian Wang, Zhao Wang, Taihang Hu, Jun Zheng, Zhengrui Chen, Qinye Zhou, Zhengtao Wu, Yongchao Du, Zuan Gao, Chao Lin, et al. From corpora to co-evolving capabilities: Capability-centric data design for generalist image generation. *arXiv preprint arXiv:2608.18076*, 2026. \[6\] Qinye Zhou, Jun Zheng, Yongchao Du, Yuan Wang, Zhengrui Chen, Zuan Gao, Taihang Hu, Chao Lin, Yefeng Shen, Xingjian Wang, et al. Cpi-bench: A comprehensive, practical and intelligent benchmark for real-world image editing. *arXiv preprint arXiv:2608.14546*, 2026. \[7\] Senmao Li, Taihang Hu, Joost Van De Weijer, Fahad S Khan, Tao Liu, Linxuan Li, Shiqi Yang, Yaxing Wang, Ming-Ming Cheng, and Jian Yang. Faster diffusion: Rethinking the role of the encoder for diffusion model inference. *Advances in neural information processing systems*, 37:85203–85240, 2024. \[8\] Mengting Chen, Jinsong Lan, Xiaoyong Zhu, Kaifu Zhang, Ming-Ming Cheng, Bo Zheng, Yaxing Wang, et al. Orion: Decoupling and alignment for unified autoregressive understanding and generation. In *International Conference on Learning Representations*, volume 2026, pages 61554–61570, 2026. \[9\] Zixun Fang, Wei Zhai, Aimin Su, Hongliang Song, Kai Zhu, Mao Wang, Yu Chen, Zhiheng Liu, Yang Cao, and Zheng-Jun Zha. Vivid: Video virtual try-on using diffusion models. *arXiv preprint arXiv:2405.11794*, 2024. \[10\] Johanna Karras, Yingwei Li, Nan Liu, Luyang Zhu, Innfarn Yoo, Andreas Lugmayr, Chris Lee, and Ira Kemelmacher-Shlizerman. Fashion-vdm: Video diffusion model for virtual try-on. In *SIGGRAPH Asia 2024 Conference Papers*, pages 1–11, 2024. \[11\] Jonathan Ho, Tim Salimans, Alexey Gritsenko, William Chan, Mohammad Norouzi, and David J. Fleet. Video diffusion models. In *Advances* *in Neural Information Processing Systems*, volume 35, 2022. \[12\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, Ming Ding, Shiyu Huang, Jiazheng Xu, Yuanming Yang, Wenyi Hong, Xiaohan Zhang, Guanyu Feng, Da Yin, Yuxuan Zhang, Weihan Wang, Yean Cheng, Bin Xu, Xiaotao Gu, Yuxiao Dong, and Jie Tang. CogVideoX: Text-to-video diffusion models with an expert transformer, 2024. \[13\] Zhengrong Yue, Taihang Hu, Mengting Chen, Haiyu Zhang, Zihao Pan, Tao Liu, Zikang Wang, Jinsong Lan, Xiaoyong Zhu, Bo Zheng, et al. What matters for diffusion-friendly latent manifold? prior-aligned autoencoders for latent diffusion. *arXiv preprint arXiv:2605.07915*, 2026. \[14\] Taihang Hu, Linxuan Li, Joost Van de Weijer, Hongcheng Gao, Fahad S Khan, Jian Yang, Ming-Ming Cheng, Kai Wang, and Yaxing Wang. Token merging for training-free semantic binding in text-to-image synthesis. *Advances in Neural Information Processing Systems*, 37:137646–137672, 2024. \[15\] Taihang Hu, Linxuan Li, Kai Wang, Yaxing Wang, Jian Yang, and Ming-Ming Cheng. Anchor token matching: Implicit structure locking for training-free ar image editing. In *2025 IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 18166–18176. IEEE, 2025. \[16\] Boyuan Chen, Diego Marti Monso, Yilun Du, Max Simchowitz, Russ Tedrake, and Vincent Sitzmann. Diffusion forcing: Next-token prediction meets full-sequence diffusion, 2024. \[17\] Tianwei Yin, Qiang Zhang, Richard Zhang, William T. Freeman, Fredo Durand, Eli Shechtman, and Xun Huang. From slow bidirectional to fast autoregressive video diffusion models, 2025. \[18\] Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self forcing: Bridging the train-test gap in autoregressive video diffusion. *Advances in Neural Information Processing Systems*, 38:167283–167308, 2026. \[19\] Quanjian Song, Yefeng Shen, Mengting Chen, Hao Sun, Jinsong Lan, Xiaoyong Zhu, Bo Zheng, and Liujuan Cao. Fashionchameleon: Towards real-time and interactive human-garment video customization. *arXiv preprint arXiv:2605.15824*, 2026. \[20\] Yushe Cao, Shikun Feng, Ruxiang Duan, Liyong Wang, Dianxi Shi, Chun Yu, and Junliang Xing. Livevvt: High-fidelity video virtual try-on in real time. *arXiv preprint arXiv:2608.26714*, 2026. \[21\] Jun Zheng, Zhengze Xu, Mengting Chen, Jing Wang, Jinsong Lan, Xiaoyong Zhu, Kaifu Zhang, Bo Zheng, and Xiaodan Liang. iTryOn: Mastering interactive video virtual try-on with spatial-semantic guidance. In *Proceedings of the 43rd International Conference on Machine* *Learning*, volume 306 of *Proceedings of Machine Learning Research*, pages 163767–163783, 2026. \[22\] Jake Bruce, Michael Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, Yusuf Aytar, Sarah Bechtle, Feryal Behbahani, Stephanie Chan, Nicolas Heess, Lucy Gonzalez, Simon Osindero,

Sherjil Ozair, Scott Reed, Jingwei Zhang, Konrad Zolna, Jeff Clune, Nando de Freitas, Satinder Singh, and Tim Rocktäschel. Genie: Generative interactive environments, 2024. \[23\] Zelin Gao, Qiuyu Wang, Jiapeng Zhu, Jingye Chen, Zichen Liu, Qingyan Bai, Jiahao Wang, Yufeng Yuan, Hanlin Wang, Yichong Lu, Ka Leong Cheng, Haojie Zhang, Jian Gao, Tianrui Feng, Yuzheng Liu, Yao Yao, Yinghao Xu, Xing Zhu, Yujun Shen, and Hao Ouyang. Infinite worlds with versatile interactions, 2026. \[24\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code world model: Coding agent as world brain, 2026. \[25\] Zixun Fang, Yawen Shao, Kai Zhu, Jie Xiao, Shihan Chen, Yu Liu, Xueyang Fu, Yang Cao, Wei Zhai, and Zheng-Jun Zha. Code plans, diffusion renders: Open-ended generative world modeling, 2026. \[26\] Xmax AI. Xmax X2.0. Official API platform. https://platform.xmax.ai/model?mode=CharX, n.d. Accessed 2026-10-30. \[27\] Decart. Lucy 2.5: Realtime video editing. Official API documentation. https://docs.platform.decart.ai/models/realtime/lucy-2.5, 2026. Accessed 2026-10-30. \[28\] Jintao Zhang, Kai Jiang, Jintao Chen, Xu Wang, Deyuan Liu, Jungang Li, Dechuang Chen, Ming Lin, Jingjiang Zhou, Haopeng Jin, et al. Vidu s2: Real-time interactive, editable, and spatial video generation. *arXiv preprint arXiv:2609.11638*, 2026. \[29\] Jeongho Kim, Gyojung Gu, Minho Park, Sunghyun Park, and Jaegul Choo. Stable viton: Learning semantic correspondence with latent diffusion model for virtual try-on. In *2024 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 8176–8185. IEEE, 2024. \[30\] Yisol Choi, Sangkyung Kwak, Kyungmin Lee, Hyungwon Choi, and Jinwoo Shin. Improving diffusion models for authentic virtual try-on in the wild. In *European Conference on Computer Vision*, pages 206–235. Springer, 2024. \[31\] Yuhao Xu, Tao Gu, Weifeng Chen, and Arlene Chen. Ootdiffusion: Outfitting fusion based latent diffusion for controllable virtual try-on. In *Proceedings of the AAAI Conference on Artificial Intelligence*, volume 39, pages 8996–9004, 2025. \[32\] Zheng Chong, Xiao Dong, Haoxiang Li, Wenqing Zhang, Hanqing Zhao, Dongmei Jiang, Xiaodan Liang, et al. Catvton: Concatenation is all you need for virtual try-on with diffusion models. In *International Conference on Learning Representations*, volume 2025, pages 66586–66601, 2025. \[33\] Mengting Chen, Zhengrui Chen, Yongchao Du, Zuan Gao, Taihang Hu, Jinsong Lan, Chao Lin, Yefeng Shen, Xingjian Wang, Zhao Wang, Zhengtao Wu, Xiaoli Xu, Zhengze Xu, Hao Yan, Mingzhou Zhang, Jun Zheng, Qinye Zhou, Xiaoyong Zhu, and Bo Zheng. Tstars-tryon 1.0: Robust and realistic virtual try-on for diverse fashion items, 2026. \[34\] Zijian He, Peixin Chen, Guangrun Wang, Guanbin Li, Philip HS Torr, and Liang Lin. Wildvidfit: Video virtual try-on in the wild via image-based controlled diffusion models. In *European Conference on Computer Vision*, pages 123–139. Springer, 2024. \[35\] Zhengze Xu, Mengting Chen, Zhao Wang, Linyu Xing, Zhonghua Zhai, Nong Sang, Jinsong Lan, Shuai Xiao, and Changxin Gao. Tunnel try-on: Excavating spatial-temporal tunnels for high-quality virtual try-on in videos. In *Proceedings of the 32nd ACM International Conference* *on Multimedia*, pages 3199–3208, 2024. \[36\] Guangyuan Li, Siming Zheng, Hao Zhang, Jinwei Chen, Junsheng Luan, Binkai Ou, Lei Zhao, Bo Li, and Peng-Tao Jiang. Magictryon: Harnessing diffusion transformer for garment-preserving video virtual try-on. *arXiv preprint arXiv:2505.21325*, 2025. \[37\] Qingdong He, Xueqin Chen, Yanjie Pan, Peng Tang, Pengcheng Xu, Zhenye Gan, Chengjie Wang, Xiaobin Hu, Jiangning Zhang, and Yabiao Wang. The devil is in the details: Enhancing video virtual try-on via keyframe-driven details injection. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition*, pages 9182–9191, 2026. \[38\] Hao Sun, Hao Yan, Mengting Chen, Quanjian Song, Yu Li, Juan Cao, Jinsong Lan, Xiaoyong Zhu, Bo Zheng, and Sheng Tang. Tryoncrafter: Unleashing camera trajectories for realistic video virtual try-on via a renderable 4d try-on proxy. In *European Conference on Computer Vision*, pages 182–200. Springer, 2026. \[39\] Mengting Chen, Xi Chen, Zhonghua Zhai, Chen Ju, Xuewen Hong, Jinsong Lan, and Shuai Xiao. Wear-any-way: Manipulable virtual try-on via sparse correspondence alignment. In *European Conference on Computer Vision*, pages 124–142. Springer, 2024. \[40\] Hongzhou Zhu, Min Zhao, Guande He, Hang Su, Chongxuan Li, and Jun Zhu. Causal forcing: Autoregressive diffusion distillation done right for high-quality real-time interactive video generation. *arXiv preprint arXiv:2602.02214*, 2026. \[41\] Min Zhao, Hongzhou Zhu, Kaiwen Zheng, Zihan Zhou, Bokai Yan, Xinyuan Li, Xiao Yang, Chongxuan Li, and Jun Zhu. Causal forcing++: Scalable few-step autoregressive diffusion distillation for real-time interactive video generation. *arXiv preprint arXiv:2605.15141*, 2026. \[42\] Hidir Yesiltepe, Tuna Han Salih Meral, Adil Kaan Akan, Kaan Oktay, and Pinar Yanardag. Infinity-RoPE: Action-controllable infinite video generation emerges from autoregressive self-rollout, 2025. \[43\] Junchao Huang, Guian Fang, Shengju Qian, Xianghao Kong, Zhuoran Zhao, Wei Huang, Yihua Du, Zixin Zhang, Justin Cui, Yuchao Gu, et al. Solarwm: Open data and scalable training for long-horizon video world models. *arXiv preprint arXiv:2609.02886*, 2026. \[44\] Jihai Zhang, Runjia Qian, Kaiqin Kong, Biao Jiang, Puyi Wang, Siru Chen, Tianle Li, Guanjie Chen, Junyi Wu, Chubin Chen, Yuanhang Li, Kaichen Huang, Haobo Zhang, Yangguang Li, Wei Yu, Guibin Chen, Yu Cheng, and Yahui Zhou. Matrix-game 4.0: Harnessing video models for real-time playable game worlds, 2026. \[45\] Feng Liang, Akio Kodaira, Chenfeng Xu, Masayoshi Tomizuka, Kurt Keutzer, and Diana Marculescu. Looking backward: Streaming video-to-video translation with feature banks. In *International Conference on Learning Representations*, volume 2025, pages 46425–46445, 2025. \[46\] Tianrui Feng, Zhi Li, Shuo Yang, Haocheng Xi, Muyang Li, Xiuyu Li, Lvmin Zhang, Keting Yang, Kelly Peng, Song Han, et al. Streamdiffusionv2: A streaming system for dynamic and interactive video generation. *Proceedings of Machine Learning and Systems*, 8:1656–1669, 2026. \[47\] Xinyu Wang, Chongbo Zhao, Fangneng Zhan, and Yue Ma. Liveedit: Towards real-time diffusion-based streaming video editing. In *European* *Conference on Computer Vision*, pages 631–649. Springer, 2026. \[48\] Yuyang Zhao, Yicheng Pan, Qiyuan He, Jincheng Yu, Junsong Chen, Tian Ye, Haozhe Liu, Enze Xie, and Song Han. Sana-streaming: Real-time streaming video editing with hybrid diffusion transformer. *arXiv preprint arXiv:2605.30409*, 2026. \[49\] Yicheng Xiao, Wenxun Dai, Xinran Qin, Lin Song, Maoquan Zhang, Hang Xu, Yukang Chen, Yitong Li, Guohui Zhang, Yuan Zhang, et al. Joyai-video-edit: Real-time open-ended video editing with autoregressive diffusion. *arXiv preprint arXiv:2608.03974*, 2026. \[50\] Kaiwen Zheng, Huayu Chen, Haotian Ye, Haoxiang Wang, Qinsheng Zhang, Kai Jiang, Hang Su, Stefano Ermon, Jun Zhu, and Ming-Yu Liu. DiffusionNFT: Online diffusion reinforcement with forward process. In *International Conference on Learning Representations (ICLR)*, 2026. \[51\] Zhenglin Wan, Jiayu Chen, Zhengfeiyang Zhang, Pengfei Zhou, Wangbo Zhao, Fangyuan Kong, Pengfei Wan, Kun Gai, and Yang You. DiffusionART: Efficient, stable and scalable reinforcement of diffusion models, 2026. \[52\] Songchun Zhang, Zeyue Xue, Siming Fu, Jie Huang, Xianghao Kong, Y Ma, Haoyang Huang, Nan Duan, and Anyi Rao. Astrolabe: Steering forward-process reinforcement learning for distilled autoregressive video models. *arXiv preprint arXiv:2603.17051*, 2026. \[53\] Dailan He, Guanlin Feng, Xingtong Ge, Yi Zhang, Bingqi Ma, Guanglu Song, Yu Liu, and Hongsheng Li. Ar-copo: Align autoregressive video generation with contrastive policy optimization. In *European Conference on Computer Vision*, pages 57–73. Springer, 2026.

\[54\] Wan Team. Wan: Open and advanced large-scale video generative models, 2025. \[55\] Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. In *International* *Conference on Learning Representations (ICLR)*, 2023. \[56\] Dingyun Zhang, Lixue Gong, and Wei Liu. FlowMimic: Mask-free visual editing and generation with pixel-pair warped flow field for online video editing data generation and modality mimicry, 2026. \[57\] Weihan Cao, Yifan Zhang, Jianfei Gao, Anda Cheng, Ke Cheng, and Jian Cheng. PKD: General distillation framework for object detectors via pearson correlation coefficient. In *Advances in Neural Information Processing Systems*, 2022. \[58\] Tao Huang, Shan You, Fei Wang, Chen Qian, and Chang Xu. Knowledge distillation from a stronger teacher. In *Advances in Neural Information* *Processing Systems*, 2022. \[59\] Tianwei Yin, Michaël Gharbi, Richard Zhang, Eli Shechtman, Frédo Durand, William T. Freeman, and Taesung Park. One-step diffusion with distribution matching distillation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024. \[60\] Tianwei Yin, Michaël Gharbi, Taesung Park, Richard Zhang, Eli Shechtman, Frédo Durand, and William T. Freeman. Improved distribution matching distillation for fast image synthesis. In *Advances in Neural Information Processing Systems*, 2024. \[61\] Tao Liu, Hao Yan, Mengting Chen, Taihang Hu, Zhengrong Yue, Zihao Pan, Jinsong Lan, Xiaoyong Zhu, Ming-Ming Cheng, Bo Zheng, et al. Continuous-time distribution matching for few-step diffusion distillation. *arXiv preprint arXiv:2605.06376*, 2026. \[62\] Qwen Team. Qwen3.8-Max: A new bar for coding and cowork, August 2026. \[63\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoubhik Debnath, Ronghang Hu, Didac Suris, Chaitanya Ryali, Kalyan Vasudev Alwala, Haitham Khedr, Andrew Huang, Jie Lei, Tengyu Ma, Baishan Guo, Arpit Kalla, Markus Marks, Joseph Greer, Meng Wang, Peize Sun, Roman Rädle, Triantafyllos Afouras, Effrosyni Mavroudi, Katherine Xu, Tsung-Han Wu, Yu Zhou, Liliane Momeni, Rishi Hazra, Shuangrui Ding, Sagar Vaze, Francois Porcher, Feng Li, Siyuan Li, Aishwarya Kamath, Ho Kei Cheng, Piotr Dollár, Nikhila Ravi, Kate Saenko, Pengchuan Zhang, and Christoph Feichtenhofer. SAM 3: Segment anything with concepts, 2025. \[64\] Jiankang Deng, Jia Guo, Niannan Xue, and Stefanos Zafeiriou. ArcFace: Additive angular margin loss for deep face recognition. In *Proceedings* *of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2019. \[65\] MiniMax. MiniMax H3: An open model breaking the boundaries between tasks and modalities, July 2026. Accessed: 2026-11-16. \[66\] Zeyinzi Jiang, Zhen Han, Chaojie Mao, Jingfeng Zhang, Yulin Pan, and Yu Liu. VACE: All-in-one video creation and editing. In *Proceedings of* *the IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 17191–17202, October 2025.

A Evaluator Prompts

WearAct-Bench uses separate prompts for frame-based quality evaluation and video-based interaction evaluation (Sec. 4). The former assesses garment fidelity, non-edit-region preservation, and visual quality from individual frame pairs. The latter assesses these quality dimensions over the full video and additionally evaluates action appropriateness and garment response for each annotated event; the physical plausibility of the interaction is included in garment response rather than scored independently. The following boxes provide abridged English translations of the Chinese prompts used in our experiments.

Frame-Based Quality Evaluation Prompt

*Abridged English translation; shared by General Try-On and Long-Horizon Try-On.*

Task and inputs. Evaluate the generated frame using the corresponding source frame, garment reference image(s), and editing instruction. The instruction identifies the editing targets, the references specify their appearance, and the source frame provides the preservation baseline. Evaluate only evidence visible in the current frame pair; do not infer motion or content from other frames.

Garment fidelity: 0–10. Match every requested garment or accessory to its corresponding reference. Classify each target as successfully transferred, clearly failed, or unobservable. If any target clearly fails, assign

*𝑆* *𝐺*= 10 *𝑆*+ *𝐹,*

where *𝑆*and *𝐹*are the numbers of successful and failed targets; unobservable targets are excluded from the ratio. Do not apply additional detail deductions in this case. Otherwise, start from 10 and inspect eight categories: category and layering; sleeves and cuffs; neckline and shoulders; length and hem; patterns, text, and logos; local structures and accessories; material and fit; and color. For the first seven categories, deduct 0, 1, 2, or 3 according to severity. For color, deduct 0, 0.5, 1, or 2. Apply the highest supported deduction once per category, rather than accumulating it across targets or references. Clamp the score at zero. When evidence is genuinely unavailable, do not invent a defect or interpret unobservability itself as failure.

Non-edit-region preservation: 0–10. Compare the generated frame with the source frame. Inspect non-target clothing and accessories, necessary replacement clothing, the surrounding scene and composition, and the person’s appearance and pose. Starting from 10, apply category-specific deductions: 0/1/3/5 for non-target clothing and accessories; 0/1 for necessary replacement-clothing color; 0/1/2/3 for the scene and composition; and 0/3/5 for person preservation. Apply each category’s highest applicable deduction once and clamp the score at zero. Garment editing does not authorize unrelated changes to identity, gestures, pose, or scene content. Allow necessary garment replacement and reasonable occlusion caused by the target clothing. Do not count a global camera transformation again as an independent pose change.

Visual quality: 0–10. Evaluate the generated frame itself. Starting from 10, inspect clarity and detail; noise, compression, and exposure; generation and blending artifacts; anatomy, structure, and lighting; and background quality. Deduct 0, 1, 2, or 3 per category according to severity, without repeatedly counting the same defect. Clearly established anatomical defects receive the severe structural deduction. Clamp the score at zero. Cap it at 2 when extensive corruption substantially impairs recognition, and assign 0 when the main person and scene are almost entirely unrecognizable.

Evidence and independence. Allow reasonable appearance changes caused by pose, perspective, illumination, folds, and occlusion. Do not infer hidden details or excuse clearly visible errors. An incorrect garment does not by itself imply poor visual quality, and a visually plausible image does not compensate for garment or preservation errors. For front-zip outerwear, open, partially closed, and closed states are permitted in the appearance rubric. Visible construction errors and independent artifacts remain subject to evaluation.

Orientation and required response. Identify the main visible view of the target garment on the generated person’s torso: front, side, back, or indeterminate. Do not use face direction or the reference model’s orientation as a substitute. Return only the three numerical scores and the orientation label in the prescribed structured format. All three scores must be non-null and between 0 and 10; preservation and visual-quality scores must be integers. Do not return explanations, intermediate deductions, or an aggregate score.

Video-Based Quality and Interaction Evaluation Prompt

*Abridged English translation for Garment Interaction.*

Task and inputs. Evaluate the generated video using the source video, garment reference image(s), editing instruction, and annotated interaction events. Assess try-on quality once over the full video and interaction separately for each event. Consider all visible stages rather than selecting only favorable frames. Source intervals assist event localization but do not require exact temporal alignment. Event numbering does not impose an unstated action order.

Video-level try-on quality. Evaluate garment fidelity, non-edit-region preservation, and visual quality, each out of 10. For garment fidelity, match all requested targets to their references and classify them as successful, failed, or unobservable. Use 10*𝑆*/(*𝑆*+ *𝐹*) when at least one target fails. When at least one target is assessable and none fails, apply the garment-detail deductions described in the frame-quality rubric. Return null if no target can be assessed. Inspect garment identity and structure across the visible video; a clear failure is not erased by subsequent recovery. For preservation, compare non-target clothing, the scene, and the person’s appearance and pose with the source. Allow reasonable adaptations of hand trajectory, hand usage, contact position, local pose, and timing that serve the interaction’s garment-related intent. Explain these adaptations with source and generated-video evidence. Do not accept an adaptation in the interaction assessment and then penalize it solely for differing from the source motion. Such adaptations do not justify unrelated identity, background, or whole-body

changes. Return null when no reliable source comparison is possible. For visual quality, apply the clarity, noise, artifact, structure, and background checks and severe-corruption caps. Dynamic contact and force-related errors are evaluated under garment response. Do not penalize the same error again as a visual defect unless separate visible structural or texture damage supports an additional judgment.

Interpreting interaction events. Identify each event’s semantic goal, annotated process constraints, and prohibited responses. Distinguish exact process adherence from reasonable alternatives that achieve the same garment-related intent. Do not invent additional actions, repetitions, or amplitudes. Record whether the annotated process is followed, partly followed, not followed, or unobservable. This process diagnosis is reported separately and does not directly enter the aggregate score.

Action appropriateness: 0–5. Judge what the person does and how fully the action realizes the interaction’s semantic intent, independently of whether the garment moves correctly. Use the following scale:

- 5: the specified action or an explicitly accepted equivalent is fully supported.

- 4: a coherent and relevant alternative achieves the core intent, or an initially satisfied target is followed by appropriate adjustment or maintenance.

- 3: a relevant action occurs, but the core intent is only partly achieved.

- 2: only a small part of the relevant action occurs.

- 1: only isolated relevant motion is visible.

- 0: the relevant region is visible, but the required action and reasonable alternatives are absent, or the motion is clearly unrelated or contrary to the goal. Return null when decisive evidence is unavailable. For a dynamic event, mere stillness or unrelated movement does not merit a high score when the target remains unmet. An explicitly required static posture may receive full marks when stably maintained.

Garment response: 0–5. Assess both attainment of the intended garment state and the physical plausibility of contact, force, deformation, release, and transition. Combine these aspects into one score:

- 5: the correct garment part completes the required response with plausible dynamics; a static target is stably satisfied; or a prohibited response is correctly suppressed with plausible visible relations.

- 4: the core target is satisfied with a brief minor defect, or an initially satisfied target is subsequently maintained or adjusted appropriately.

- 3: the response is partly achieved, or a clear local physical defect remains while most of the response is plausible.

- 2: little correct response occurs, or repeated physical defects undermine the main process.

- 1: only isolated correct response is visible, or almost the entire response process is implausible.

- 0: the required response is visibly absent or wrong and the target is unmet, a prohibited structure or response occurs, or the response relies entirely on physically invalid behavior. Return null when the decisive garment region or process cannot be assessed. If state attainment and physical plausibility correspond to different levels, use the lower level. Do not penalize different hand usage or trajectories again when the garment response itself is correct and plausible. Garment response is not capped by the action score. For rejection events, empty grasping, non-contact motion, and ordinary fabric movement may be fully valid when prohibited structures and responses are absent and the visible relations remain plausible. Require evidence of a violation rather than inferring one from occlusion.

Initially satisfied targets. For a dynamic event whose target state is already satisfied initially, subsequent appropriate maintenance or adjustment can receive at most 4 in both event dimensions. Do not claim that the original transition was observed. For example, adjusting an already-worn hood does not demonstrate that the hood was lifted onto the head. This differs from an explicitly static criterion, which may receive full marks.

Evidence and unobservability. Every scored video-level quality dimension and event-level interaction dimension requires at least two distinct timestamps from the generated video. Preservation additionally requires source-video evidence. Assessable garment targets require evidence from both the generated video and the matched reference image. Observed detail checks require generated-video evidence; preservation deductions and claimed adaptations also require source-video evidence. Timestamps must lie within the corresponding video’s duration, excluding its endpoint. They document the assessment rather than limit inspection to those moments. Do not fabricate observations or copy source timestamps as evidence from the generated video. Return null only when decisive evidence is genuinely unavailable. Clearly visible non-compliance must receive a numerical score. An unobservable detail with no deduction does not constitute a verified absence of defects.

Required response. Report the three video-level quality scores and the two interaction scores for every annotated event. Video-level scores are on a 0–10 scale; event-level scores are integers from 0 to 5. Support each judgment with a concise explanation, specific issues when present, and visual evidence. Include the target assessments, detailed quality checks, documented adaptations, and process-adherence diagnoses in the prescribed structured response. Identify unobservable judgments explicitly. Do not return a separate naturalness score or an aggregate score; the evaluation program computes the weighted aggregates.

B Additional Streaming RL Comparisons

Fig. 14 extends the comparison of Fig. 13 to nine further examples, comparing WearAct with and without streaming RL on the same inputs. Red boxes mark visible errors.

## SOURCE Video

0.00 s

0.63 s

1.27 s

Target image

## w/o RL

## Ghost person Ghost person Ghost person

## w/ Streaming RL

## SOURCE Video

0.00 s

0.32 s

0.63 s

Target image

## w/o RL

## Jacket remnants Fragmented jacket Fragmented jacket

## w/ Streaming RL

## SOURCE Video

0.00 s

1.27 s

1.90 s

Target image

## w/o RL

## w/ Streaming RL

Figure 14 Qualitative comparison with and without streaming RL (1/3).

1.90 s

2.53 s

3.17 s

**Duplicate person** **Duplicate person** **Duplicate person** **Duplicate person**

1.27 s

2.85 s

4.12 s

**Dangling jacket panels** **Dangling jacket panels** **Jacket remnants**

3.17 s

3.80 s

4.75 s

## Hand occlusion

## Hand occlusion

## SOURCE Video

0.00 s

1.27 s

1.90 s

Target image

## w/o RL

## Dangling sleeve artifact

## w/ Streaming RL

## SOURCE Video

0.00 s

0.63 s

1.90 s

Target image

## w/o RL

3.17 s

3.80 s

4.75 s

## Elongated sleeve

2.53 s

3.80 s

4.75 s

**Residual source dress** **Residual source dress** **Residual source dress** **Residual source dress** **Residual source dress** **Residual source dress**

## w/ Streaming RL

## SOURCE Video

0.00 s

1.27 s

1.90 s

Target image

## w/o RL

2.53 s

3.80 s

4.75 s

**Residual source jacket** **Residual source jacket** **Residual source jacket** **Residual source jacket** **Residual source jacket** **Residual source jacket**

## w/ Streaming RL

Figure 14 Qualitative comparison with and without streaming RL (2/3).

## SOURCE Video

0.00 s

0.63 s

1.27 s

Target image

## w/o RL

## Coat truncation Coat truncation Coat truncation

## w/ Streaming RL

## SOURCE Video

0.00 s

1.27 s

1.90 s

Target image

## w/o RL

2.53 s

3.17 s

4.75 s

## Coat truncation Coat truncation Coat truncation

2.53 s

3.80 s

4.75 s

**Spurious fabric panels** **Spurious fabric panels** **Spurious fabric panels** **Spurious fabric panels** **Spurious fabric panels**

## w/ Streaming RL

## SOURCE Video

0.00 s

1.27 s

1.90 s

Target image

## w/o RL

## w/ Streaming RL

3.17 s

3.80 s

4.75 s

## Unintended cloth pull

## Unintended cloth pull

Figure 14 Qualitative comparison with and without streaming RL (3/3).
