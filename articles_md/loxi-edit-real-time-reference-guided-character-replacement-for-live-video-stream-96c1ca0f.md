---
title: "Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.12697"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:54:54+00:00"
tags: []
---

# Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams

_Original: https://arxiv.org/pdf/2612.12697_

## TECHNICAL REPORT

V1.0 Preview

Dingcheng Zhen\*†· Qian Qiao\*· Bo Hu\*· Tan Yu\*· Xinsheng Wang†

\*Equal contribution, †Corresponding authors.

## Abstract

We present Loxi-Edit, a 1.3B four-step autoregressive diffusion model that replaces a performer in live video with the character in a single reference image while preserving the motion and scene. A key challenge is to faithfully follow the motion of each incoming frame while maintaining consistent character appearance across time, achieving real-time throughput under strict latency constraints. With **Dual-Stream Asymmetric Attention**, each frame query reads only the time-aligned latent from the driving stream. It also attends to the reference image, the first target frame as an attention sink, and a short window of target frames. The four denoising steps run in two pipeline stages on separate GPUs. With **Stage-Local Forcing**, both steps of each stage reuse the cleanest target history already in its local cache. The first step thus reads history one denoising step cleaner than its query without an extra forward pass or a cross-GPU cache transfer. Within Stage-Local Forcing, we introduce **Cross-Timestep Fine-Tuning** to learn this cross-timestep dependency before distillation, by jointly training on two copies of the same target sequence noised at the two timesteps of each stage. We synthesize paired training videos by animating two characters in the same scene using a shared source performance. On four RTX PRO 6000 GPUs, Loxi-Edit sustains 41 FPS at 480 × 832, with a mean steady-state latency of 397 ms per frame on a 24 fps input stream. It achieves the highest MLLM-Scores on the short- and long-video benchmarks: 4.397 and 4.372, respectively. In a blind study on 30 selected clips, its first-choice share among the three streaming methods is 64.4%.

Contact dingchengzhen@soulapp.cn, wangxinsheng@soulapp.cn Date December 2026 Project Code Weight

https://soul-ailab.github.io/loxi-edit https://github.com/Soul-AILab/Loxi-Edit https://huggingface.co/Soul-AILab/Loxi-Edit

**Keywords** Character replacement / Streaming video editing / Autoregressive video diffusion

**Edited output** **480×832** **latency ≈ 0.40 s** **41 FPS**

**Reference** **1 s** **30 s** **60 s**

## Live input

## ● LIVE

## Loxi-Edit

4-step AR diffusion 4× RTX PRO 6000

Camera input (performer)

*one continuous stream; frames at 1 s / 30 s / 60 s*

***Figure 1.** Loxi-Edit replaces the performer in a live stream with the character in a single reference image (realistic, anime, and cartoon panda), shown at 1 s, 30 s, and 60 s of one continuous stream. It runs at 41 FPS on four RTX PRO 6000 GPUs with a mean steady-state latency of 397 ms.*

TECHNICAL REPORT

## Contents

## 1 Introduction

## 2 Related Work

## 3 Data

3.1 Source Screening and Pair Construction . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Training Data Composition . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 Quality Filtering . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.4 Iterative Training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Method

4.1 Overview and Streaming Formulation . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Dual-Stream Asymmetric Attention . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3 Stage-Local Forcing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 Cross-Timestep Fine-Tuning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.5 Training and Inference Pipeline . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.5.1 Training configuration . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.5.2 Streaming inference . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Experiments

5.1 Evaluation Setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.1.1 Benchmarks . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.1.2 Baselines and inference settings . . . . . . . . . . . . . . . . . . . . . . . . . . 5.1.3 Metrics and judge protocol . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Short-Video Comparison . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Long-Video Streaming . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.4 Inference Efficiency . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.5 Ablation Studies . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.6 Human Evaluation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 Limitations

## 7 Conclusion

## 8 Ethics Statement

## References

## A Prompts

A.1 Streaming Replacement Instructions . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.2 Image Editing Instructions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.3 VLM Data Review Prompts . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

TECHNICAL REPORT

## 1 Introduction

Recorded motion can drive both portrait and full-body animation \[61\]. CanonSwap \[38\] changes

facial identity while preserving the performer’s expressions. In reference-guided video-to-video

(RV2V) character replacement, a single image specifies the whole character, including clothing

and silhouette, while the video supplies the performance and scene. The reference may depict a

realistic person, an anime character, or an animal. Offline models \[3, 6, 8, 31\] already perform

this replacement, but bidirectional attention and multi-step denoising delay output until the clip

is captured and processed. Live performances, interactive avatars, and real-time content creation

need edited frames as the camera captures them (Fig. 1). The system must follow the performer’s

body, mouth, and expressions with low, bounded latency, match the reference character, and stay

stable over an unbounded stream.

Autoregressive diffusion and forcing methods enable streaming generation \[5, 17, 19, 35, 67\].

Streaming editors follow editing instructions \[52, 71\], transform live video from text prompts \[13\],

transfer garments or objects from references \[56\], or keep the reference scene \[28\]. Vidu S2

Editing \[69\] supports character replacement. Neither it nor EditStream \[77\] reports throughput

for this task (Sec. 2). XMax \[59\] replaces characters in live camera feeds. In some long videos we

evaluated, the generated character’s appearance gradually drifted from the reference.

Real-time character replacement poses two related challenges. **First, motion conditioning with-**

**out pixel alignment enlarges the attention context.** Character replacement changes silhouette,

hair, clothing, and physique, so the target is not pixel-aligned with the performer, and channel

concatenation \[77\] would fuse misaligned positions. The in-context driving tokens of Bernini-

R \[3\] avoid this but double the tokens per frame. A causal window over both streams would also

cache past driving latents, although each frame’s motion is given by its time-aligned driving latent.

**Second, pipelined denoising limits how clean the appearance context can be.** Appearance must

be carried forward from earlier frames. To keep pace with the input, step pipelining \[13, 24\]

denoises consecutive frames concurrently at different steps. A four-step generator can run its

steps as two stages on two GPUs. Without stalls or extra passes, a step can then read only states

its own stage has computed. Neighbor Forcing (NF) \[74\] meets this constraint, but the first step

of each stage reads the preceding frames at its own noise level, so on the first GPU it reads pure

noise. In the frames shown in Fig. 4, the white stripes on the blue sleeves are less distinct under

NF than under our Stage-Local Forcing (SLF). We hypothesize that cleaner context is a better

reference for these textures. Cleaner context from cached clean history \[19, 56, 67\] or a shared

near-final state \[34\] costs extra passes or serializes the stages.

We present **Loxi-Edit**, a 1.3B four-step autoregressive diffusion model with three components.

First, **Dual-Stream Asymmetric Attention** (DSAA, Sec. 4.2) keeps the in-context driving tokens

but not their history. Each driving or target query reads the reference, a first-frame attention

sink \[35, 55, 63\], the target latents in a causal window, and only the time-aligned driving latent \[56,

69\], so no driving latent enters the cache. Second, **SLF** (Sec. 4.3) enables the first step of each

pipeline stage to attend to cached non-sink window history one denoising step cleaner than its

query, while the second step reuses the same history at its own noise level. This introduces no

additional forward passes or cross-GPU cache transfers. Third, **Cross-Timestep Fine-Tuning**

(CTFT, Sec. 4.4) teaches the model to use this history. When flow matching \[32, 36\] noises all

frames to one timestep, the model never sees history cleaner than its query. CTFT trains with

such history before distribution matching distillation (DMD) \[66\] by packing two copies of the

target, noised at the query and context timesteps of one stage, into one sequence.

Training data is another bottleneck. No real video shows a new character performing the same

motion in the same scene, and using real video as the target \[3, 28, 78\] limits the target to the

TECHNICAL REPORT

filmed person. Our **progressive synthetic data pipeline** (Sec. 3) drives two characters with one

source video, screens the pairs with vision-language model (VLM) review, and refines a 14B

offline model over three generate–filter–retrain rounds to produce targets for the streaming model.

On four RTX PRO 6000 GPUs, Loxi-Edit sustains 41 FPS at 480 × 832. On a 24 fps input stream,

steady-state latency averages 397 ms per frame (Sec. 5.4). On short- and long-video benchmarks

of 100 cases each, its MLLM-Scores (out of 5, Sec. 5.1) of 4.397 and 4.372 are 0.097 and 0.167 above

those of the runner-up XMax, and its Sync-C/D \[9\] on the talking-head cases are the best. In a

blind comparison of four methods on 40 clips (Sec. 5.6), 20 raters gave Loxi-Edit the largest overall

first-choice share (41.67%), ahead of Vidu S2 Editing (36.46%). Our contributions are as follows.

1. SLF, our main technical contribution, is a context rule for pipelined few-step autoregressive diffusion that caches one noise level per stage for window history instead of NF’s two and has Align Forcing \[28\] and NF as special cases. CTFT adapts the model to SLF before DMD.

2. Loxi-Edit combines SLF with DSAA for real-time reference-guided character replacement. Once the first frame lies outside the sliding window, DSAA caches 4/7 as many history tokens per layer as a two-stream window with the same sink.

3. The progressive synthetic data pipeline supplies pairs that real footage cannot provide. We compare Loxi-Edit with streaming and offline methods and run ablations and a blind human study.

## 2 Related Work

**Character animation and replacement.** Animate Anyone \[18\], MIMO \[40\], and VACE \[22\]

animate or edit characters from reference images. Wan-Animate \[8\] unifies character animation

and replacement. Its replacement mode is the offline counterpart of our task, and Wan-Animate-

2 \[51\] is one of the animators that render our training pairs. Bernini \[3\] pairs a Qwen2.5-VL-7B

planner \[2\] with a DiT renderer from the Wan family \[50\]. The renderer places source, reference,

and target tokens in the same sequence. VINO \[6\] and Kiwi-Edit \[31\] edit videos from omni-

modal context, instructions, and reference images. All of these methods process entire clips offline.

Real-time portrait animation \[15, 27\] takes the scene from the reference, and face-swapping

tools \[44\] replace only the face.

AnyTalker \[75\] drives each speaker in a shared scene with a separate audio track. Echo \[60\]

draws on speech, a partner’s movements, and dialogue semantics to generate conversational

motion. CastDirector \[76\] jointly generates audio and video from a first frame and a screenplay

that assigns dialogue and actions to individual characters. In Loxi-Edit, the live camera supplies

the performance, scene, and props, and the reference image specifies the character.

**Autoregressive visual generation.** In class-conditional image generation, TransDiff \[72\] condi-

tions each new image on earlier samples of the same class. For video, Lumos-1 \[68\] generates

successive latent frames using masked discrete diffusion within each frame. InfinityStar \[33\]

generates successive clips and refines spatial detail from coarse to fine within each clip.

**Autoregressive video diffusion and forcing.** StreamingT2V \[17\] generates long videos au-

toregressively, and Diffusion Forcing \[5\] trains with independent per-frame noise levels. PA-

VDM \[57\] assigns progressively higher noise levels to successive chunks in a sliding window.

CausVid \[67\] distills a bidirectional model into a few-step causal student with DMD \[66\], and Self

Forcing \[19\], Self-Forcing++ \[10\], and Resampling Forcing \[16\] train on self-generated history.

TECHNICAL REPORT

StreamingLLM \[55\], Rolling Forcing \[35\], and LongLive \[63\] keep attention sinks in a bounded

cache.

FilmWeaver \[39\] keeps keyframes across shots and a separate frame history within each shot.

Forcing-KV \[21\] prunes cached tokens according to the role of each attention head. Methods also

differ in the noise level of the stored history. Ca2-VDM \[14\] reuses the keys and values of denoised

chunks across later denoising steps. NF \[74\] reads past frames at the query timestep, Diagonal

Distillation \[34\] re-noises clean outputs to a low level, and Vidu S2 \[69\] sets noise levels separately

for its backbone and refiner caches. StreamDiffusion \[24\] batches and StreamDiffusionV2 \[13\]

pipelines denoising steps across inputs and GPUs. SLF sets the history context of such a step

pipeline stage by stage without the extra pass of clean-history caching \[19, 56, 67\]. Like Diagonal

Forcing \[34\], it conditions some steps on context cleaner than the query (Sec. 4.3 relates it to NF,

Align Forcing \[28\], and Vidu S2). CTFT noises its context copies at the timesteps SLF uses at

inference, instead of keeping them clean or noising them randomly.

**Streaming video editing and live avatars.** StreamV2V \[29\] and Live2Diff \[58\] perform streaming

text-driven video-to-video translation, and LiveEdit \[52\] and SANA-Streaming \[71\] edit video

streams from instructions. StreamDiffusionV2 \[13\] also edits live video from text prompts. Edit-

Stream \[77\] distills a DiT \[43\] that unifies tasks including reference-guided V2V into a block-causal

student and injects pixel-aligned conditions by channel concatenation. JoyAI-Video-Edit \[56\]

edits from open-ended instructions and an optional reference. Its active chunks attend to the

aligned source chunk, a first-chunk sink, a sliding history window, and a global reference. Its

reference-guided examples transfer garments and objects, whereas its person replacements are

specified by text. EditaLive \[28\], built on Wan-Animate, edits a streamer’s appearance from text.

Its qualitative cross-character results keep the reference image’s scene. Vidu S2 Editing \[69\], a

closed system, edits streams from text and an optional reference, including character replacement,

but reports no frame rate, latency, or hardware for its editor. Its frame-aligned attention lets

each target frame read only the uncached, time-aligned source frame. Section 4.2 describes the

attention mask and key–value cache used by DSAA. Streaming avatars \[20, 73, 74\] are driven by

audio rather than live video. Loxi-Edit replaces the live performer with an arbitrary, possibly

stylized or non-human, reference character, and differs from these editors mainly in the context

rule of its step pipeline (SLF) and its training (CTFT).

**Data for reference-guided video editing.** Kiwi-Edit \[31\] releases RefVIE, about 476K instruction-

and reference-guided video editing triplets. RefVideo-6M \[78\], Bernini \[3\], and Omni-R2V from

OmniVBench \[26\] keep real videos as targets and synthesize the inputs, and EditaLive \[28\]

uses real reconstruction targets to avoid the expression mismatches of synthetic pairs. Real

targets, however, exist only when the target character is the filmed person. JoyAI-Video-Edit \[56\]

synthesizes targets by keyframe propagation or latent-shared image-to-video generation. Like the

latter, our symmetric pair synthesis (Sec. 3.1) makes both videos synthetic, but takes the shared

motion from one real performance video, not from shared early latents.

## 3 Data

A source video records the original performer, but matching footage of a chosen replacement

performing the same motion in the same scene is rarely available. Our progressive synthetic data

pipeline (Fig. 2) constructs such pairs by animating two characters with one performance. We

train and refine the 14B offline model Loxi-Edit-14B on filtered triplets to generate CTFT targets

for the 1.3B streaming Loxi-Edit.

TECHNICAL REPORT

![Figure 2](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-01.png)

**Figure 2.** Progressive synthetic data pipeline (symmetric synthesis branch). *Left:* source and reference

screening. *Middle:* we make two edits of the same frame, one per reference character (*rA*, *rB*). One animator

takes both approved edits and the source video *s* to produce (*VA*, *VB*). Either clip of an accepted pair can

serve as *c* (“Source video,” bottom). *Right:* quality checks. After iterative training, Loxi-Edit-14B supplies

CTFT targets for the 1.3B streaming model.

### 3.1 Source Screening and Pair Construction

We screen our collection of about 1M talking-head and dance videos for visual quality and

suitability for synthesis while balancing performance scenarios. In the talking-head and dance

batches we audited, we checked identity consistency within each source video using cosine

similarity between ArcFace embeddings \[11\]. We extract character references from videos or

generate them with Qwen-Image \[54\] and Seedream 4.5 \[4\]. They depict photorealistic people,

anime characters, stylized characters, and animals. Each must show one clearly recognizable

subject suitable for segmentation and pose extraction.

**Reference frames and pairing.** Frontal-face candidate ranking combines a sharpness score,

defined by the variance of the discrete Laplacian \[42\] over the face region, with a frontalness

score: *S*sharp(*I*) = Var(∆*I*face),

![Equation 1](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/eq-01.png)

*S*rank*I S*frontal*I* 1 *S*sharp*I* .

RetinaFace \[12\] supplies five facial landmarks. To form the shortlist, we use the ranking in Eq. (1),

screen for frontal faces, and favor open eyes and suitable body orientation. Qwen3-VL-235B-

A22B \[1\] makes the final selection from typically five candidates.

DWPose \[64\] keypoints guide SAM2 tiny \[47\] to segment the character, mask, and pose-guided

scene image. Within a domain (talking-head or dance), we shuffle character references into a

cycle and assign two distinct adjacent characters to each scene. Cross-domain pairing balances

usage counts to differ by at most one and excludes repeated characters within a pair. Edited style,

head, or body-shape variants can derive from the same reference. Reference selection is therefore

not independent and identically distributed sampling. Style, head, and body-shape edits alter

reference appearance. Reference-background (scene replacement) edits alter only the context of

the reference, while the paired videos still share the source scene and the source video still drives

timing.

TECHNICAL REPORT

**Symmetric pair construction.** In the main image-editing branch, Qwen-Image-Edit \[46\] places

each character into the scene. Qwen3-VL-Plus \[1\] checks anatomy, compares each edit with its

own reference for identity and clothing, and checks that the two edits preserve the same scene.

For symmetric pairs, one animator (Wan-Animate-2 \[51\], Bernini \[3\], or PerformRecast \[30\])

animates both edited images with the same source video *s* to produce (*VA*, *VB*). The image-editing

instructions are given in Appendix A.2.

Each qualified symmetric pair is used in both directions:

T = {(*rB*, *VA*, *VB*), (*rA*, *VB*, *VA*)}, (*r*, *c*, *y*) ∈T , (2)

where *r* is the original target-character reference, *c* the conditioning video, and *y* the target video.

Their VAE encodings give the reference, driving, and target latents of Sec. 4.

**Why symmetric synthetic pairs.** Retaining real footage as the target limits target characters to

people already filmed \[3, 28, 78\], so arbitrary stylized, non-human, or differently proportioned

characters often lack real targets, and reverse construction with masks can couple input and target

silhouettes \[78\]. The symmetric branch renders both videos with the same scene, driver, and

animator to reduce rendering differences unrelated to the character change. Either synthetic

character can become the target, so both sides require review.

### 3.2 Training Data Composition

The round-0 training set D0 contains two families according to whether the target is filmed or

synthesized. The first family comprises *real-target triplets*, in which the reconstruction target *y* is a

filmed video and the condition *c* is an animator output driven by the performer’s motion. These

triplets are used in one direction only, with the filmed video as the target. The second comprises

*synthetic-target pairs*, in which the target itself is animator-rendered and a subset is additionally

used with input and target exchanged. Table 1 reports both families together.

**Real-target triplets.** D0 contains 26,881 real-target triplets, with 13,269 from talking-head videos

and 13,612 from dance videos. In each triplet, *r* is an image of the filmed performer with a replaced

background, *c* is an animator output that renders another character with the performer’s motion,

and *y* is the real video. As in EditaLive \[28\], we retain real video as the reconstruction target to

avoid expression errors introduced by target synthesis.

**Synthetic-target pairs.** Table 1 groups these pairs by source scene (talking-head or dance)

and target appearance. In the real–synthetic branches for cartoon-head and full-body cartoon

targets, the conditioning video *c* is the filmed performance and the target video *y* is its animated

counterpart. For real-person and body-shape-edited targets in this family, the animator renders

both *c* and *y*. RefVideo-6M mitigates silhouette coupling by replacing half of its masks with

bounding rectangles \[78\], and our input–target swapping follows prior pair reversal \[3, 78\].

Synthetic conditions can still differ from real test videos (Sec. 6). This motivates including the

real-target family, which provides supervision from filmed performances.

**Usage directions.** We use real-target records, cartoon-head pairs, and full-body cartoon pairs in

one direction. For the 12,328 real-person pairs and 586 body-shape-edited pairs, we also swap the

videos and use the new target character’s reference image (Eq. (2)). Adding these 12,914 reverse

triplets to the 48,262 records gives 61,176 training triplets in D0. We report this total as about 60K

triplets in Sec. 5.5.

TECHNICAL REPORT

**Distribution across scenes and appearances.** Of the 48,262 records, 26,881 (55.70%) have filmed

targets and 21,381 (44.30%) have synthetic targets. Dance scenes account for 24,149 records

(50.04%) and talking-head scenes for 24,113 (49.96%).

**Table 1.** Round-0 records by target origin, source scene, and target appearance. Each real-target triplet and

each synthetic pair is counted once before expansion. Shares are rounded percentages of all 48,262 records.

Talking-

Target appearance Dance head Total Share (%)

*Real target*

Real person 13,612 13,269 26,881 55.70

*Synthetic target*

Real person 6,261 6,067 12,328 25.54

Body-shape-edited – 1.21

Cartoon head – 1.49

Full-body cartoon 4,276 3,471 7,747 16.05

10,537 10,844 21,381 44.30

*Synthetic subtotal*

Total 24,149 24,113 48,262 100.00

### 3.3 Quality Filtering

For video pairs, we check whether backgrounds, occlusions, and handheld objects agree across

the two clips (Fig. 2, right). We check identity and clothing by comparing the first frame of each

clip with its character reference. Appendix A.3 gives the review prompts.

**Image admission.** The main image batch is reviewed by Qwen3-VL-Plus under the abcd-v3

protocol, using API model qwen3-vl-plus. Here, *A* = *rA* and *D* = *rB* are the two original

character references used as *r* in Eq. (2), and *B*, *C* their respective edited images, which are the

animator inputs. Identity and appearance are compared within *A*–*B* and *D*–*C*. Scene, subtitle,

and handheld-object consistency are compared between *B* and *C*. Structured `pass/fail/unknown`

judgments also check integration, hair, clothing and its text/patterns, accessories, physique, and

anatomy.

A local background check uses person-box-guided GrabCut \[48\] and excludes the union of both

person masks and their dilated boundaries. In the remaining common background, a pixel is

changed if any normalized RGB channel differs by more than 18/255. The changed fraction must

be at most 8%, and the comparable background must contain at least max{1,024, 0.1*WH*} pixels

for an image of size *W* × *H*.

Up to three paired crop candidates may be proposed, subject to complete head/face visibility, safety

margins, and equal output dimensions, before full VLM rechecking. Clothing differences can be

repaired only when a valid crop removes the differing region and passes rechecking. Cropping

cannot exempt identity, hair, accessory, physique, or anatomy errors. Of 32,352 candidate image

pairs in this batch, 926 pass directly and 7,155 after cropping, totaling 8,081 (24.98%). The

remaining 16,052 are rejected, 8,177 require review, and 42 have errors. Review and error records

are not admitted.

**Video admission.** Paired-video review uploads two separate MP4 files and aggregates per-item

`yes/no/unsure` responses with Boolean rules. The client does not fix a sampled-frame count,

and server-side decoding and sampling details are not recorded. Checks cover background,

first-frame composition, person–furniture occlusion, handheld-object presence and appearance,

TECHNICAL REPORT

translucent hands/prop remnants, anatomy, regular black-block artifacts, and mismatched lighting

flicker. Most critical fields reject unsure, but the handheld-mismatch rule triggers only on explicit

presence conflicts or appearance mismatches.

**Reference-to-first-frame review.** Identity review receives four images: *rA*, the *t* = 0 frame of

*VA*, *rB*, and the *t* = 0 frame of *VB*. It compares each reference only with its corresponding output.

Identity, face, apparent gender, hairstyle, and clothing must receive affirmative judgments, with

no explicit black-block artifact. Uncertain identity or appearance judgments do not pass.

### 3.4 Iterative Training

We initialize *θ*0 with Bernini-R-14B \[3\] and fine-tune it by flow matching \[32, 36\] on the round-0

triplets D0, giving Loxi-Edit-14B *θ*1, a bidirectional (offline) RV2V model (Table 2). In each round

*t* ≥1, *θt* generates a candidate target video *y* for each (*r*, *c*). Candidates that pass the applicable

checks against *c* and *r* form D*t*. We then update *θt* on D0 ∪· · · ∪D*t* to obtain *θt*+1. In round *T* = 3,

*θ*3 supplies candidates for D3. The resulting model *θ*4 generates the target video *y* for each input

pair (*r*, *c*) used to train the 1.3B Loxi-Edit with CTFT. Table 11 compares training the 1.3B model

on D0 and on these targets.

## 4 Method

![Figure 3](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-02.png)

**Figure 3.** Overview of Loxi-Edit. **Left:** the two-expert streaming DiT from Bernini-R-1.3B \[3\] (“Low-SNR

Model”: high-noise expert; “High-SNR Model”: low-noise expert; “DiT×N”: stacked blocks). **Top right:**

the DSAA mask (rows: queries; “ref”, *di*, *ti* denote *r*, *di*, *xi*). **Bottom right:** SLF context edges on the two

GPUs (Eq. (5)); green/red dashed: same-step/one-step-cleaner context. Frames in this panel are numbered

locally, excluding the sink.

DSAA (Sec. 4.2) determines which tokens each query sees, SLF (Sec. 4.3) selects the noise level at

which window history is read, and CTFT (Sec. 4.4) trains the model to use that history before

distillation.

TECHNICAL REPORT

### 4.1 Overview and Streaming Formulation

**Inherited architecture.** We initialize the streaming Loxi-Edit from Bernini-R-1.3B, the renderer-

only model of Bernini \[3\]. A high-noise Diffusion Transformer (DiT) \[43\] expert handles the

early denoising steps and a low-noise expert the late ones. We retain the video VAE, the text

encoder, and in-context sequence conditioning (Fig. 3, left). A fixed replacement instruction

(Appendix A.1) enters through cross-attention as *c*text. The first VAE latent frame represents one

RGB frame and each subsequent latent frame represents four. Below, “frame” means a latent

frame *i* ∈{1, . . . , *F*}.

**Tokens and noise levels.** The reference, driving, and target latents *r*, *d*1:*F*, and *x*1:*F*are concate-

nated along the token sequence, as in Bernini-R. Each latent frame contributes *N* tokens per

stream, and the reference *Nr*. We write *xi* *τ*for the target latent of frame *i* at timestep *τ* ∈\[0, 1000\],

with *xi* *τ*= (1 −*στ*)*xi* 0+ *στϵ*, *ϵ* ∼N (0, I), in training (*σ*1000 = 1, *σ*0 = 0), where *Gθ* predicts the

velocity *vi* *τ*= *ϵ* −*xi* 0. At inference, *xi* *τ*is the sampler state. The timestep also selects the expert.

**Frame-wise autoregressive generation.** Loxi-Edit generates the target stream frame by frame

with a four-step sampler at timesteps (*τ*1, . . . , *τ*4) = (1000, 750, 500, 250), with *τ*5 = 0. Let H*i* *κ*

denote the set of past target latents used to generate frame *i*. The set is empty for the first frame.

For *i* \> 1, it contains the first-frame sink *x*1and the latent *xj* *κ*of each other past frame *j* in the

causal window W*i* = {max(1, *i* −*w* + 1), . . . , *i*} (*w* = 4). At step *k* ∈{1, . . . , 4},

![Equation 2](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/eq-02.png)

*xi* *xi* *xi* *τk*, *τk*; *r*, *di*,*i* *τk*1 Φ *τk*, *Gθ* *κτk*, *c*text ,

*xi* *τ*1= *xi* 1000∼N (0, I),

*κ*= {*x*1} ∪{*xj* *κ*= ∅,

H*i* *κ*: *j* ∈W*i*, 1 \< *j* \< *i*} (*i* \> 1), H1

(3)

where Φ is one sampler update and the output is ˆ*xi*= *xi* 0. The model reads the target history

through cached keys and values. SLF selects the timestep *κ*(*τk*) for the non-sink window frames

(Sec. 4.3). Frame *i* also attends to the reference *r* and takes only the time-aligned latent *di*from

the driving stream.

### 4.2 Dual-Stream Asymmetric Attention

**Definition.** DSAA keeps the in-context driving tokens of Bernini-R \[3\], so each target token can

attend to any position of the time-aligned driving frame. For both driving and target queries at

frame *i*, the only driving input is *di*. Both also attend to the reference *r*, the first target latent *x*1as

an attention sink \[55\], and the target latents in W*i*. The reference reads itself and the first frame.

Figure 3 (top right) shows the set A(*z*) of tokens visible to each query *z*:

A(*r*) = {*r*, *d*1, *x*1},

(4)

A(*di*) = A(*xi*) = {*r*, *di*, *x*1} ∪{*xj*: *j* ∈W*i*}.

**Context Construction and KV-Cache.** DSAA caches the keys and values of the first-frame target

sink and the preceding target latents in a sliding window. SLF selects the noise level at which

window history is read. Driving latents serve only their time-aligned frames and are never cached.

**Attention cost.** VSA \[70\] learns which spatiotemporal tiles receive token-level attention. In

DSAA, the stream and frame index determine the visible keys by Eq. (4), so we can count them

directly. Let *Nr* and *N* be the token counts for the reference and one latent frame, respectively.

At each denoising step, latent frame *i* contributes 2*N* driving and target queries. For *i* \> *w*, each

TECHNICAL REPORT

of these queries reads *Nr* + (*w* + 2)*N* = *Nr* + 6*N* keys. For *i* ≤*w*, the sink lies in the window,

and each frame query reads *Nr* + (*i* + 1)*N* keys. For *i* \> *w*, a *w*-frame window over both streams

with the same target sink reads *Nr* + (2*w* + 1)*N* = *Nr* + 9*N* keys. DSAA thus needs roughly

one third fewer attention FLOPs, a ratio of (*Nr* + 6*N*)/(*Nr* + 9*N*). Once the sink lies outside the

window (*i* \> *w*), the sink and *w* −1 past target frames contribute 4*N* history tokens per layer,

excluding the reference. The two-stream window also caches *w* −1 past driving frames, for a

total of 7*N* history tokens. Only the window part is exactly halved (3*N* vs. 6*N*). Projections, text

cross-attention, and feed-forward layers still process all 2*N* tokens, so the end-to-end savings are

smaller. The length-independent bound on per-frame cost comes from the sliding window and

the sink, not from the asymmetry. The two-stream baseline shares this bound.

**Positional encoding and the reference.** We keep the segment-aware 3D RoPE (SA-3D RoPE) of

Bernini \[3\]. Standard 3D RoPE \[49\] encodes only the position of a token within its own segment,

so reference, driving, and target tokens at the same time, height, and width coordinates (*t*, *h*, *u*)

receive identical rotations and cannot be told apart by position. SA-3D RoPE assigns each segment

an index *s*: all target latents *xi*, including the sink *x*1and the window latents, take *s* = 0, the

driving latents *di*take *s* = 1, and the reference *r* takes *s* = 2. It multiplies the standard 3D RoPE

rotation *ρt*,*h*,*u* of each token by a segment rotation *ρ*seg , a 1D RoPE of position *s* over all channels, *s*

giving  ̃*ρt*,*h*,*u*,*s* = *ρt*,*h*,*u* ⊙*ρ*seg . Since *ρ*seg is the identity, target tokens keep the standard 3D RoPE. In *s*

attention, the segment part reduces to the difference between the segment indices of the query

and the key. Tokens within a segment thus keep their spatiotemporal relations, while tokens from

different segments receive a fixed offset that separates them. During streaming, temporal indices

are reassigned within the attention span of each frame instead of growing with *i*. The sink *x*1

always takes temporal index 0. The remaining window latents *xj*(*j* ∈W*i* \\ {1}) are numbered

consecutively from 1 in temporal order, so no index exceeds *w*. The driving latent *di*shares the

index of the current frame, and the reference *r* takes index 0. The cache stores keys before rotation

and applies RoPE when they are read, so a cached latent can take a new index as the window

slides. Because the reference reads *d*1and *x*1, its features depend on the first frame.

### 4.3 Stage-Local Forcing

**Pipeline stages.** The high-noise expert on GPU 0 runs S1 = {1000, 750}, and the low-noise

expert on GPU 1 runs S2 = {500, 250} (Fig. 3, bottom right). The stages process different frames

concurrently (Fig. 6). A pass computes keys and values for its input. The cleanest window state

already cached by a stage is therefore the input to its second step. We denote its timestep by *κ*(*τ*):

*κ*(1000) = *κ*(750) = 750 and *κ*(500) = *κ*(250) = 250.

**Definition.** Both steps of a stage read the same window history. The following gives the context

from Eq. (3) for *i* \> 1 and the edges from the preceding frame when it is not the sink (*i* \> 2):

*κ*(*τ*)= {*x*1} ∪{*xj*

H*i* *κ*(*τ*): *j* ∈W*i*, 1 \< *j* \< *i*},

*xi*−1 *xi*−1 750→*xi* 750→*xi* 1000, 750,

*xi*−1

*xi*−1 250→*xi* 250→*xi* 500, 250.

(5)

The arrows show which cached state of frame *i* −1 each step reads. For every other non-sink

frame in the window, each step reads the state at the same timestep shown for *i* −1. NF \[74\]

reads window history at the query timestep. SLF differs only at the first step of each stage

(*τ* ∈{1000, 500}), which reads history one step cleaner than the query, a Diagonal Forcing (DF)

dependency \[34\]. At the second step (*τ* ∈{750, 250}), history and query have the same noise

level, as in NF.

TECHNICAL REPORT

**Properties.** The stages exchange latents, not keys and values. Reusing locally cached window

history needs no extra pass, unlike caching clean history \[19, 56, 67\]. Each stage caches window

history at one noise level under SLF and at two under NF.

**Motivation.** Under NF, the first step of S1 attends to pure noise of the preceding frame (*τ* = 1000)

and that of S2 to *τ* = 500. We hypothesize that history denoised one step further provides a better

reference for fine details such as the sleeve stripes in Fig. 4.

![Figure 4](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-03.png)

**Figure 4.** Sleeve texture under NF (top) and SLF (bottom) for the same input video and reference (left

column). The bottom-right inset in each panel magnifies the boxed region by 2.25×.

**Why not cleaner context everywhere.** A one-step-cleaner context at every step needs the edges

*xi*−1 750and *xi*−1 250. In regular passes, the keys and values of *xi*−1 500→*xi* →*xi* 500are computed only

on GPU 1 by the low-noise expert, so the layers of the high-noise expert cannot use them. No

regular pass takes *xi*−1 as input. Each extra edge therefore costs one extra forward pass per frame.

The two extra passes run the high-noise expert on *xi*−1 500, a latent that GPU 0 itself outputs, and

the low-noise expert on the clean output *xi*−1 . Clean-history caching costs extra passes as well,

one per expert on the clean output *xi*−1 (two per frame). It also makes S1 of frame *i* wait for the

final output of frame *i* −1, which serializes the stages. The shared near-final cache of Diagonal

Distillation \[34\] serializes them as well.

**Relation to prior forcing schemes.** Pipelining denoising steps follows the batched denoising

of StreamDiffusion \[24\] and the pipeline orchestration across denoising steps in StreamDiffu-

sionV2 \[13\]. SLF specifies which history context each stage of such a step pipeline can read

without cross-stage cache traffic. NF \[74\] is compatible with such a pipeline, but this is our

observation rather than a claim of that work. EditaLive’s Align Forcing \[28\] is the single-stage

special case of our rule. It reuses the final-step key–value states of the previous chunk for both

steps of a single-GPU two-step sampler. In general, for a single network, a single stage gives

*κ*(*τ*) = 250 for every *τ*, as in Align Forcing, and one step per stage gives *κ*(*τ*) = *τ*, as in NF.

Vidu S2’s hybrid forcing \[69\] mixes teacher forcing and diffusion forcing in causal training. Its

stage-specific noise levels for the history caches of its backbone and refiner are related in spirit to

the stage-local context of SLF.

### 4.4 Cross-Timestep Fine-Tuning

**Motivation.** With one timestep per clip, targets see only same-step history. CTFT also trains

on one-step-cleaner history before DMD \[65, 66\], aiming for faster convergence and more stable

training than with DMD alone.

TECHNICAL REPORT

low-noise branch (context timestep *τl*) high-noise branch (query timestep *τh*)

SCT = *r* ∈ (*τh*, *τl*) {(1000, 750), (500, 250)}, *x*1(*τl*) ... *x*6(*τl*) *x*1(*τh*) ... *x*6(*τh*) *d*1 ... *d*6 *d̃*1 ... *d̃*6 *r̃* one pair per sample

keys: cond. low-noise targets cond. high-noise targets

sink

*r d*1*d*2*d*3*d*4*d*5*d*6*x*1*x*2*x*3*x*4*x*5*x*6 *r̃ d̃*1*d̃*2*d̃*3*d̃*4*d̃*5*d̃*6*x*1*x*2*x*3*x*4*x*5*x*6

*x*1(*τl*)

*x*2(*τl*)

*x*3(*τl*)

*x*4(*τl*)

*x*5(*τl*)

*x*6(*τl*)

condition (*r*, *di*, *r̃*, *d̃i*)

same-step context (NF)

one-step-cleaner context (DF)

own noisy frame

masked (not visible)

window *w* = 4 (includes frame *i*)

+ first-frame sink

![Figure 5](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-04.png)

**Figure 5.** Cross-Timestep Fine-Tuning. Top: the packed sequence SCT (Eq. (6)). Bottom: visibility of target

queries (rows) over keys (columns) under Eq. (7) for *F* = 6 and *w* = 4. Each copy reads its own first-frame

sink. Colored cells are visible, and *xi*(*τ*) denotes *xi* *τ*.

**Packed sequence.** For each expert, CTFT packs two noisy copies of the same target into one

training sequence (Fig. 5, top). One copy is at the context timestep *τl* and the other at the query

timestep *τh* of the same SLF stage, with (*τh*, *τl*) ∈{(1000, 750), (500, 250)}, so *τl* = *κ*(*τh*). We draw

one pair per sample and form

*τl*,  ̃*r*,  ̃*d*1:*F*, *x*1:*F* *r*, *d*1:*F*, *x*1:*F*

CT , *τh*

![Equation 3](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/eq-03.png)

where  ̃*r* and ̃*d*1:*F*condition the noisier copy at timestep *τh*. Both copies use the same reference and

driving inputs. We duplicate their tokens because attending to differently noised targets gives

them different features.

**Cross-timestep mask.** A cross-timestep mask defines the visibility of the target tokens (Fig. 5,

bottom). The visible sets are

*τl*} ∪{*xj*

A(*xi* *τl*) = {*r*, *di*, *x*1 *τl*: *j* ∈W*i*},

*τh*) = { ̃*r*,  ̃*di*, *x*1

A(*xi* *τh*, *xi* *τh*}

∪{*xj* *τl*: *j* ∈W*i*, 1 \< *j* \< *i*}.

(7)

The cleaner copy at *τl* follows the same-step DSAA mask, as in the second step of a stage. The

noisier copy reads its own sink and current frame, and reads the remaining window history from

the *τl* copy, as in the first step (Eq. (5)).

**Objective.** The VAE encodes the target video *y* generated by the final Loxi-Edit-14B (Sec. 3.4)

into clean latents *x*1:*F* 0. We apply the flow-matching loss to both noisy copies,

![Equation 4](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/eq-04.png)

1 *τ*∈{*τl*,*τh*}

∑

CT E*τh*,*τl*,*r*,*c*,*y*, *ϵ*

![Equation 5](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/eq-05.png)

2

*v*1:*F*

*x*1:*F*

*Gθ* *τ*, *τ*;, *c*text

(8)

,

*τ*

where *Gθ* predicts the target velocity *v*1:*F* under the mask in Eq. (7). In one pass over SCT, the

same expert learns the NF dependency from the cleaner copy at *τl* and the DF dependency from

the noisier copy at *τh*.

*τ*

TECHNICAL REPORT

**Relation to other pre-distillation training.** Clean-context teacher forcing pairs a noisy chunk

with clean context. In the causal stages of EditaLive \[28\] and JoyAI-Video-Edit \[56\], the context

is clean history, which JoyAI-Video-Edit later regenerates by single-step rollouts. EditStream’s

bidirectional teacher adaptation \[77\] uses clean prefix and suffix blocks. Diffusion-Forcing-style

training \[5\], as in Vidu S2 \[69\], samples history noise levels at random. CTFT pairs a noisier

query with cleaner history to train the cross-timestep dependency used by SLF. These contexts

are noised latents of the offline teacher’s target videos. Training on the model’s own rollouts is

left to DMD. The two SLF rows in Table 10 compare training with and without CTFT at the same

total step count. Section 4.5.1 defines a training step.

### 4.5 Training and Inference Pipeline

#### 4.5.1 Training configuration

Table 2 summarizes the training sequence, and Table 3 lists its hyperparameters. We train the

14B offline model for 2000 steps on the filtered triplets in D0, including the real-target triplets in

Sec. 3.2. We then refine it over three rounds, training for 1000 steps on D0 ∪· · · ∪D*t* in round *t*.

Both stages use bidirectional attention and a flow-matching objective (Sec. 3.4).

At stage 3, we initialize the 1.3B streaming model from Bernini-R-1.3B and train it for 4000 CTFT

steps on triplets with targets from Loxi-Edit-14B, using causal DSAA, the cross-timestep mask in

Eq. (7), and the loss in Eq. (8). Stage 4 uses training reference–condition pairs for 2000 DMD \[66\]

steps, with causal DSAA and SLF contexts in generator rollouts. As in DMD2 \[65\], the fake-score

critic is updated five times per generator update (5:1). In stages 3 and 4, a step is one trainer

iteration. Each CTFT iteration is one optimizer update. Each DMD iteration updates the critic,

and every fifth DMD iteration also updates the generator. The 2000 DMD steps therefore contain

400 generator updates, and the 6000-step DMD-only schedule in Table 10 contains 1200.

**Table 2.** Training stages of Loxi-Edit. Stages 0–2 cover the 14B offline model and stages 3–4 the 1.3B

streaming model. Table 3 lists the training hyperparameters.

![Table 3](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/table-01.png)

**Table 3.** Training hyperparameters for stages 1–4 of Table 2. Stage 2 uses the same settings in all three

rounds. In stage 4 (DMD), the generator and critic both use a learning rate of 5 × 10−6.

Stage Learning rate Effective batch size Training resolution

5 × 10−6 480 × 832 or 832 × 480

(1) Loxi-Edit-14B

5 × 10−6 480 × 832 or 832 × 480

(2) Iterative refinement

1 × 10−5 480 × 832 or 832 × 480

(3) CTFT (1.3B)

5 × 10−6 480 × 832 or 832 × 480

(4) DMD with SLF (1.3B)

TECHNICAL REPORT

#### 4.5.2 Streaming inference

We deploy the four-step model on four NVIDIA RTX PRO 6000 Blackwell Workstation Edition

GPUs. The causal VAE encoder and decoder each have a dedicated GPU and maintain separate

feature caches across chunks. Within the DiT pipeline, GPU 0 runs S1 on frame *i* while GPU 1

runs S2 on frame *i* −1 (Fig. 6). Both stages read the same time-aligned driving latent *di*. Each

chunk passes through VAE encoding, four DiT passes with one latent transfer, and VAE decoding.

The stages overlap across chunks. Section 5.4 reports their timings and the resulting throughput

and latency.

mean steady-state latency: 397 ms at 24 fps

buffering 125 ms

frame *i* frame *i*+1 frame *i*+2

## camera

24 fps input

## encoding GPU

enc

enc

VAE encoding, 26 ms

*di*

**GPU 0:** S1**, high-noise expert**

two passes, 98 ms

*τ* = 1000 *τ* = 750

*τ* = 1000 *τ* = 750

**GPU 1:** S2**, low-noise expert**

two passes, 97 ms

*τ* = 500 *τ* = 250

## decoding GPU

VAE decoding, 51 ms

## display

24 fps

enc

enc

*τ* = 1000 *τ* = 750

*τ* = 1000 *τ* = 750

*xi*500

*τ* = 500 *τ* = 250

*τ* = 500 *τ* = 250

*xi*0

dec

dec

dec

600 ms

A latent frame arrives every 166.7 ms; the slowest stage takes 98 ms (throughput 41 FPS), so chunks do not queue.

![Figure 6](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-05.png)

**Figure 6.** Four-GPU streaming pipeline at 24 fps, drawn to scale with the median stage times of Table 9.

In steady state, four RGB frames form one latent frame. Encoding starts when the fourth arrives, 125 ms

after the first. The chunk passes through VAE encoding, S1 on GPU 0, S2 on GPU 1, and VAE decoding in

sequence (272 ms). The measured steady-state latency averages 397 ms per frame at 24 fps. The 166.7 ms

interval between chunks exceeds the median bottleneck time (98 ms). Green solid arrows mark same-step

(NF) context and red dashed arrows mark one-step-cleaner (DF) context, both from frame *i* to frame *i* + 1

(Eq. (5)). These arrows show dependencies on non-sink window frames. GPU 1 also reads *di*. Only latents

such as *xi* 500cross GPUs, never key–value caches.

We process each long video as one stream, one latent frame at a time, using *w* = 4 and timesteps

(1000, 750, 500, 250). Besides the reference, the DiT key–value cache holds the sink *x*1and the

preceding target frames in W*i*. Temporal RoPE indices are reassigned within each attention span,

so neither the cache size nor the indices grow with stream length (Sec. 4.2). Selected DiT matrix

multiplications use FP8 \[41\]. VAE encoding and decoding and the attention key–value caches

use BF16 \[23\]. Output videos have resolution 480 × 832 and a playback frame rate of 24 fps.

## 5 Experiments

### 5.1 Evaluation Setup

#### 5.1.1 Benchmarks

The short- and long-video benchmarks each contain 100 source video–reference image pairs. Short

clips come mainly from CoinVE-Bench \[37\], TalkVid \[7\], and FiVE-Bench \[25\]. Long clips come

TECHNICAL REPORT

mainly from LongV2VBench \[56\], TalkVid, and a long-dance collection; 35 TalkVid clips last about

a minute each. Both sets span five replacement types, three motion levels, and four framings.

Each case asks a method to replace the performer while preserving the performance and scene.

References include TalkVid and OmniDance \[62\] frames, their stylized variants, and images with

body-shape or head edits, and the four framings range from head close-ups to full-body views.

Table 4 lists the counts behind Fig. 7, with 100 cases per attribute in each set. The figure combines

the two TalkVid groups in the long set into 39 cases. The table separately lists the 35 long clips of

![Figure 7](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-06.png)

**Figure 7.** Composition of the short-video benchmark (Short, 100 cases) and the long-video benchmark

(Long, 100 streams). Each row shows one attribute. The numbers are case counts and, with 100 cases per

benchmark, also percentages. In the long-video benchmark, TalkVid includes 35 long clips of about 60 s.

Table 4 lists the exact counts.

**Table 4.** Composition of the short-video benchmark (100 cases) and the long-video benchmark (100

streams). The counts of each attribute sum to 100.

Short Long

*Video source*

CoinVE-Bench \[37\] 46 0

FiVE-Bench \[25\] 9 0

LongV2VBench \[56\] 0 39

TalkVid \[7\] 29 4

TalkVid, long clips (about 60 s) 0 35

Other

Long dance set 0 19

*Reference image*

TalkVid frame 25 29

Stylized TalkVid frame

OmniDance frame \[62\] 26 20

Stylized OmniDance frame 3 14

Body-shape edit 17 18

Head edit 10 12

Short Long

*Replacement type*

Realistic, same attributes

Cross-gender, realistic

Cross-physique or cross-age

Cross-material or stylized

Cartoon head on a real body

*Motion*

Low

Medium

High

*Framing*

Head close-up

Upper body

Three-quarter body

Full body

**Categories and annotation.** We use Qwen3-VL-Plus \[1\] to label each video’s motion magnitude

and the fraction of the frame occupied by the person as low, medium, or high. We sample different

reference images from five categories (talking-head, stylized, dance, cross-body-shape, and head-

edit) and pair them according to the distributions of the two labels. All Sync-C/D cases use

reference images of real people. The evaluation reference images are disjoint from the training

reference-image pool.

TECHNICAL REPORT

**Case selection.** Sync-C/D use 20 TalkVid cases in the short set, all talking-head clips with audio.

The Sync-C/D cases in each benchmark come from TalkVid. The other source videos are collected

separately from the training data.

#### 5.1.2 Baselines and inference settings

We evaluate three streaming baselines on both benchmarks. We run the open-source JoyAI-

Video-Edit \[56\] (JoyAI) in its image-and-video-to-video (IV2V) mode and access XMax-X2.0 \[59\]

(XMax) through its closed-source API. Appendix A.1 gives the fixed replacement instructions

for JoyAI and XMax. Vidu S2 Editing \[69\] supports character replacement in a live video stream

using a reference image.

The short-video benchmark also includes three offline baselines. We use the 5B instruction-

and-reference checkpoint of Kiwi-Edit \[31\], the Bernini-R-1.3B renderer \[3\] that initializes our

streaming model, and the public pretrained VINO checkpoint \[6\] in its tiv2v mode. All methods

receive the same source video and reference image for a given case. Table 5 lists the configurations

for the three offline baselines, JoyAI, XMax, and Loxi-Edit. For each of these configurations, we

generate one output per case.

**Table 5.** Short-video inference settings for the three offline baselines, JoyAI, XMax, and Loxi-Edit. Sampling

steps are counted per chunk for streaming methods. Resolution and frame rate refer to the output videos,

and resolution is given as short side × long side. These are our benchmark runs, so they can differ from

the reported or deployment operating points in Table 8. The three offline baselines share the preprocessing,

seed 42, and 25 fps output described in Sec. 5.1.2, which also gives the checkpoints, input modes, and

guidance settings. JoyAI-Video-Edit uses joyai\_video\_edit\_dit\_0811.pth. XMax-X2.0 is called through

its API with model x2.0, quality hd, 25 fps, and promptMode set to default. Ours denotes Loxi-Edit. –: not

disclosed.

Method Steps Resolution Frame rate (fps)

*Offline Methods*

480 × 832

Kiwi-Edit \[31\]

480 × 832

Bernini-R-1.3B \[3\]

480 × 832

VINO \[6\]

*Streaming Methods*

480 × 840

JoyAI-Video-Edit \[56\]

832 × 1504

XMax-X2.0 \[59\] –

480 × 832

**Ours**

**Offline baselines.** The three offline baselines receive the same source clips and reference images,

together with the English editing instruction of each benchmark pair, which differs across cases.

Each offline baseline has access to the entire input segment of up to 81 frames, taken from the

start of the video in chronological order. For shorter videos, we use a valid length satisfying each

model’s frame-count constraint, without temporal padding. We resize while preserving aspect

ratio and apply centered padding to obtain 832 × 480 landscape videos or 480 × 832 portrait

videos (width × height). We fix the random seed to 42 for all three offline methods and save their

outputs at 25 fps. The paragraphs below give the sampling and guidance settings of each method.

**Kiwi-Edit.** We use Kiwi-Edit’s 5B instruction + reference checkpoint with the source video,

editing instruction, and reference image as inputs. We run 50 denoising steps with a guidance

scale of 5.0.

TECHNICAL REPORT

**Bernini-R.** We use the Bernini-R-1.3B checkpoint in rv2v guidance mode with 40 denoising

steps. The video, reference-image, and text guidance weights are *ω*vid = 1.25, *ω*img = 4.5, and

*ω*txt = 4.0, respectively. Although the public implementation defaults to 16 fps, we explicitly set

both input-frame sampling and output saving to 25 fps. This generates outputs aligned frame by

frame with the source clip, without additional frame-rate resampling or motion interpolation.

**VINO.** We use VINO’s public pretrained checkpoint for tiv2v editing, conditioned on the source

video, reference image, and editing instruction. We run 50 denoising steps with a text guidance

scale of 7.0, an image guidance scale of 3.0, and a timestep shift of 7.0.

#### 5.1.3 Metrics and judge protocol

Qwen3-VL-Plus \[1\], a multimodal large language model (MLLM), rates each output on six

dimensions using integer scores from 1 to 5: Reference Fidelity (RF), Replacement Completeness

(RC), Motion Fidelity (MF), Scene Preservation (SP), Temporal Stability (TS), and Visual Quality

(VQ). Higher scores are better on all six dimensions. The evaluation program computes MLLM-

Score as their unweighted mean. For Tables 6 and 7, we average valid scores for each dimension

over the corresponding 100-case benchmark. On 20 held-out TalkVid talking-head cases per

benchmark, we compute SyncNet \[9\] confidence (Sync-C, higher is better) and distance (Sync-D,

lower is better) against the source audio.

Sync-C and Sync-D are the SyncNet-based LSE-C and LSE-D of Wav2Lip \[45\]. Since Loxi-Edit

receives no audio, these scores measure how closely its mouth motion follows the source perfor-

mance. We use both for relative comparisons.

**Judge and inputs.** The judge receives the reference image, source video, and edited video,

together with two texts. The first is the full generation prompt that the evaluated method received,

given verbatim. The second is the task description of the benchmark pair, which only locates the

person to replace. The judge is told not to treat it as visible evidence or as an extra generation

requirement. The generation prompt differs by method. Appendix A.1 gives the instruction for

Loxi-Edit and describes the fixed instructions for JoyAI and XMax. Kiwi-Edit, Bernini-R-1.3B, and

VINO receive the English editing instruction of each benchmark pair, which differs across cases.

**Judge settings.** The scores depend on the following settings.

• *Model version:* The judge model identifier is qwen3-vl-plus. The server-side model snapshot was not recorded, so we cannot rule out backend updates during scoring.

• *Decoding:* Temperature is 0.01 and the maximum output length is 12000 tokens. No system message is used. Each request is a single multimodal user message. Each request of each output keeps one validated score, and repeated scores are not averaged.

• *Request structure:* Each output is scored alone, not together with the outputs of other methods, and method names are hidden from the judge. Each output is scored with two independent requests. The main request presents the reference image, source video, and edited video in this order, and gives RF, RC, MF, TS, and VQ. The scene request presents only the source and edited videos, without the reference image or the main request’s answer, and gives the final SP. The program checks the two requests for contradicting evidence. If they contradict, both requests re-examine the original media, with at most one such round.

• *Rubric:* All dimensions share five integer anchors: 1, the dimension fails completely or matches only marginally; 2, partial match with frequent mismatch in main features or large regions; 3, broadly matching with clearly visible repeated or persistent problems; 4, good overall with only slight, brief, local problems; 5, highly consistent within the visible evidence with

TECHNICAL REPORT

no obvious problem and quality no lower than the source. Reference fidelity and temporal

stability have additional dimension-specific anchors. Zero and fractional scores are not allowed.

The judge must ground each score in observed evidence, and the six dimensions are scored

independently.

• *Output and parsing:* The judge returns JSON that follows a fixed schema, with the six integer scores and per-region evidence. When structure or consistency validation fails, the program returns the validation error and the previous reply and asks the judge to re-examine the original media and output complete JSON, with at most three attempts per request. The program never fills in, rounds, or caps scores by diagnostic tags.

• *Refusals and failures:* Requests that still fail after these attempts, are refused by content moderation, or have unreadable media are kept as failure records. They are not scored as zero and are excluded from the means. Outputs with failed replacement are scored as usual, and the failure shows up in RF and RC.

• *Video preprocessing:* Before upload, the source and edited videos are resampled to a fixed 2 fps time axis, keeping at most the first 180 s. Spatially, each video is assigned an aspect-ratio bucket with a target area of 480 × 832 and sides aligned to multiples of 24, scaled to cover the bucket, center-cropped, resampled bilinearly, and encoded with H.264 \[53\] at CRF 32. The reference image is passed as the original file.

**Disclosure and caveats.** The recorded main image-screening batch for our training data (Sec. 3.3)

uses Qwen3-VL-Plus \[1\], the same model as the judge. This image review checks anatomy, scene

integration, identity and appearance fidelity to the original references, and background, handheld

objects, and spatial relations between the edited images. These properties overlap with some

dimensions scored by the judge. This image filter and the judge may thus share biases, and the

judge may favor outputs that resemble the filtered training data. MF and SP can also reward

incomplete replacement, because an output that leaves the source performer largely unchanged

still preserves the source motion and scene. We therefore read MF and SP together with RF and

RC.

### 5.2 Short-Video Comparison

Among the seven methods in Table 6, Loxi-Edit leads on MLLM-Score (4.397), followed by XMax

(4.300) and Vidu S2 Editing (4.199). Vidu S2 Editing ranks first in reference fidelity (3.707) and

visual quality (4.061). Loxi-Edit leads on replacement completeness (4.930 vs. 4.920 for XMax),

scene preservation (4.840), and lip sync (Sync-C 1.008, Sync-D 12.149).

**Table 6.** Short-video results on 100 cases (20 talking-head cases for Sync-C/D). MLLM-Score averages six

dimensions. Bold and underlining mark the best and second-best distinct displayed values.

Replacement Temporal Reference Motion Scene Visual Sync-C ↑Sync-D ↓ Fidelity ↑ Completeness ↑ Fidelity ↑ Preservation ↑ Stability ↑ Quality ↑MLLM-Score ↑

**Method**

*Offline Methods*

Kiwi-Edit \[31\] 0.940 12.616 1.960 2.970 4.690 2.880 3.000 3.120 3.103

Bernini-R-1.3B \[3\] 0.773 13.243 3.060 4.310 4.990 3.650 3.690 3.870 3.928

VINO \[6\] 0.888 12.810 3.310 4.460 4.910 2.070 3.990 3.813 **4.140**

*Streaming Methods*

JoyAI-Video-Edit \[56\] 0.950 12.560 2.230 3.160 4.690 3.490 3.660 3.705 **5.000**

XMax-X2.0 \[59\] 0.920 12.458 3.530 4.920 4.580 3.830 3.940 4.300 **5.000**

Vidu S2 Editing \[69\] 0.931 12.495 4.909 3.495 4.020 4.199 **3.707** **5.000** **4.061** 3.670 3.950 3.990

**Ours** **1.008** **12.149** **4.930** **5.000** **4.840** **4.397**

TECHNICAL REPORT

Figures 8 and 9 compare all seven methods on six short-video cases, two for each of three human-

![Figure 8](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-07.png)

**Figure 8.** Qualitative comparison on the short-video benchmark. Each row shows the reference, a source

frame, and outputs from all seven methods with a common crop. The Vidu S2 Editing column shows the

first output frame of each clip. Ours (Loxi-Edit) keeps the reference identity in (a), the scene in (b), and

![Figure 9](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-08.png)

**Figure 9.** Additional short-video cases with the layout of Fig. 8. Vidu S2 Editing shows each clip’s first

output frame. In (a), Kiwi-Edit leaves the performer unchanged, JoyAI retains the source face, XMax

generates a different face, Bernini-R copies the subtitle, and VINO reproduces the reference image. In (b),

Vidu S2 Editing changes the pink book cover to a dark one, VINO replaces the book with a tablet, and

XMax makes it translucent. In (c), Kiwi-Edit and JoyAI retain the source face, Bernini-R keeps the cap,

VINO keeps the reference scene, and JoyAI blurs the arms and face. Ours replaces the performer in all

three cases but transfers the oven mitt in (a) and raises the hand too high in (c).

In these cases, Kiwi-Edit and JoyAI often keep the source performer’s face or hair, in line with

their low RF and RC. VINO keeps the scene of the reference image in four of them, consistent

with its lowest SP (2.070). Bernini-R-1.3B and XMax both turn a back-facing performer toward

TECHNICAL REPORT

the camera. Loxi-Edit replaces the performer and keeps the scene in all six cases, but in one case

it also transfers an oven mitt from the reference image.

In Fig. 8, Kiwi-Edit produces a different face in (a), and XMax-X2.0 adds a second person in (b).

### 5.3 Long-Video Streaming

On the long-video benchmark (Table 7), Loxi-Edit has the highest full-clip MLLM-Score (4.372),

followed by XMax (4.205), Vidu S2 Editing (4.136), and JoyAI (3.412). All four streaming methods

score 5.000 on motion fidelity on both benchmarks. Vidu S2 Editing leads on long-video reference

fidelity (3.588), followed by Loxi-Edit (3.570). Scene preservation ranges from 3.526 for Vidu S2

Editing to 4.740 for Loxi-Edit. On the 20 long talking-head cases, Loxi-Edit scores 0.472 higher

than XMax on Sync-C and 0.596 lower on Sync-D.

**Table 7.** Quantitative comparison of four streaming methods on the 100-case long-video benchmark.

Sync-C/D use the 20 talking-head cases. Notation follows Table 6.

Replacement Temporal Reference Motion Scene Visual Sync-C ↑Sync-D ↓ Fidelity ↑ Completeness ↑ Fidelity ↑ Preservation ↑ Stability ↑ Quality ↑MLLM-Score ↑

**Method**

JoyAI-Video-Edit \[56\] 0.632 13.480 1.960 2.770 3.990 3.250 3.500 3.412 **5.000**

XMax-X2.0 \[59\] 0.843 13.053 3.490 4.860 4.120 3.710 4.050 4.205 **5.000**

Vidu S2 Editing \[69\] 0.451 13.618 4.825 3.526 3.804 4.072 4.136 **3.588** **5.000** 3.570

**Ours** **1.315** **12.457** **4.920** **5.000** **4.740** **3.890** **4.110** **4.372**

### 5.4 Inference Efficiency

We report steady-state throughput, the rate at which output frames leave the pipeline once it is

full. We time it after warm-up with prepared input frames, from the start of VAE encoding to the

end of VAE decoding. Input-file decoding, additional super-resolution, and MP4 packaging are

excluded. Loxi-Edit runs at 41 FPS, producing four RGB frames (one latent frame) every 98 ms,

the time of its slowest stage. This rate excludes the pipeline fill at the start of a clip, which lowers

the average over short clips such as the 81-frame clips timed by JoyAI-Video-Edit \[56\]. The 24 fps

playback rate is a property of the stream, not of the model.

The median stage times on the live deployment (Table 9) are 26 ms for VAE encoding, 98 and

97 ms for the two DiT stages, and 51 ms for VAE decoding. Each DiT stage runs two forward

passes of about 49 ms, and the latent transfer between the DiT GPUs takes under 1 ms. A chunk

passes through these stages one after another, so its processing latency is their sum, about 272 ms.

Pipelining overlaps different chunks and raises throughput but does not shorten this path. For a

stream captured and played at 24 fps, the first frame of a chunk also waits three frame intervals

(125 ms) for the rest of the chunk. With output frames released at the input rate, steady-state

latency averaged 397 ms per frame across repeated runs. This measurement includes frame

buffering and excludes input decoding, super-resolution, MP4 packaging, and network transfer.

The median bottleneck time (98 ms) is below the 166.7 ms interval between incoming chunks.

For reference, Table 8 lists published throughput on each system’s hardware and resolution.

JoyAI-Video-Edit reports 30.19 FPS at 720 × 1280, and its authors measure XMax-X2.0 at 20.90

FPS at 832 × 1440 \[56\]. EditaLive reports 14.47 FPS at 384 × 672 \[28\], and EditStream reports

10.56 FPS for text-to-video generation at 1280 × 704 \[77\]. These are reported operating points on

different hardware and tasks, not a controlled comparison, and they differ from our benchmark

runs (Table 5).

TECHNICAL REPORT

**Table 8.** Inference throughput (FPS).†Published results on different hardware, resolutions, and tasks.

XMax-X2.0 was measured in \[56\]. –: not reported.

![Table 9](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/table-02.png)

**Table 9.** Timing of Loxi-Edit on four RTX PRO 6000 GPUs. Stage times are medians per four-frame chunk.

Per-frame latency includes input buffering at 24 fps.

Component Time (ms)

VAE encoding

DiT S1 (*τ* = 1000, 750)

DiT S2 (*τ* = 500, 250)

VAE decoding

≈272

Processing path (sum of stage medians)

Input buffering (three frame intervals)

## Mean steady-state latency per frame

### 5.5 Ablation Studies

![Table 10](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/table-03.png)

**Table 10.** Neighbor Forcing (NF) vs. Stage-Local Forcing (SLF) with DMD alone, and the effect of CTFT

under SLF. All rows use the same 1.3B initialization and 6000 training steps. Scores cover 100 short-video

cases (20 talking-head cases for Sync-C; Sec. 5.1). The final row reproduces scores from Table 6.

![Table 11](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/table-04.png)

**Table 11.** Effect of the training data of the 1.3B streaming model on the 100-case short-video benchmark.

Both rows use the final schedule (4000 CTFT and 2000 DMD steps). D0: 60K filtered round-0 triplets. 14B,

*T*=3: targets generated by Loxi-Edit-14B after three generate–filter–retrain rounds. Ours reuses scores

from Table 6. Abbreviations follow Table 10.

Sync-C ↑ RF ↑ RC ↑ MF ↑ SP ↑ TS ↑ VQ ↑ MLLM-Score ↑

Training data

D0 0.885 3.440 4.750 4.490 3.790 3.840 4.218 **5.000**

14B, *T*=3 (Ours) **1.008** **3.670** **4.930** **5.000** **4.840** **3.950** **3.990** **4.397**

TECHNICAL REPORT

**Cross-Timestep Fine-Tuning.** With SLF, 4000 CTFT steps followed by 2000 DMD steps yield an

MLLM-Score of 4.397, up from 4.307 for DMD alone (Table 10). Section 4.5.1 gives the generator-

update counts.

**Training data.** With the training schedule fixed, MLLM-Score rises from 4.218 when CTFT uses

the 60K filtered round-0 triplets (D0) to 4.397 when it uses triplets with target videos generated

by the final 14B teacher (Table 11). Scene preservation shows the largest change, from 4.490 to

4.840.

### 5.6 Human Evaluation

We compare Loxi-Edit, Vidu S2 Editing, XMax, and JoyAI in a blind preference study. Raters

judge motion and scene preservation against the source video and character appearance against

the reference image.

**Evaluation setup.** We pair one clip from each of 40 source videos with its target reference image.

The clips cover realistic and stylized characters and include high-motion performances. Of the 160

outputs, 152 cover the full 3.24-second viewing window and eight are shorter (Table 12). Raters

assess the footage available for each output, including clips with blur, deformation, or freezing.

Each of the 20 raters evaluates all 40 clips, giving 800 rater–clip assessments. The interface shows

the source video, the reference image, and one anonymized output from each of the four methods.

Task order and output positions are randomized. The videos play synchronously without audio.

For each criterion, raters can choose one favorite, select joint favorites, or mark all four outputs

as equivalent. They can select *Unable to judge* and give a reason when the relevant movement or

character feature is unclear.

**Table 12.** Coverage of the 3.24-second viewing window for 40 outputs per method. Complete outputs

are playable throughout the window. Partial outputs are playable for a shorter duration. Missing outputs

contain no playable footage.

Method Complete Partial Missing

Loxi-Edit

JoyAI

XMax

Vidu S2 Editing

Total

**Evaluation criteria.** Raters judge body motion by whether poses, gestures, and timing follow the

source, and mouth motion and expression by their temporal alignment with the visible source

performance. Reference appearance fidelity is judged against the target image, including character

features, clothing, and accessories. Scene and object preservation concerns the background,

objects, and spatial relationships, while temporal stability concerns identity drift, texture flicker,

and abrupt structural changes. Overall preference is rated separately as the primary metric.

**Statistical analysis.** For clip *q* and criterion *k*, let *Srqk* denote the methods selected by rater *r*,

and let R*qk* contain raters who expressed a preference or marked a tie. Each eligible response

contributes one vote, split equally among the selected methods. Marking all four outputs as

equivalent gives each method a quarter vote. We exclude *Unable to judge* responses. We first

TECHNICAL REPORT

compute each method’s share within a clip, then average over eligible clips with equal weight,

|R*qk*|∑

*pqmk* = *r*∈R*qk*

1\[*m* ∈*Srqk*\]

,

|*Srqk*|

(9) |Q*k*|∑

*Pmk* = *pqmk*, *q*∈Q*k*

where Q*k* contains clips with at least one eligible response. The first-choice share for method *m*,

expressed as a percentage, is 100*Pmk*.

![Figure 10](assets/loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f/figure-09.png)

**Figure 10.** First-choice shares for the five human-evaluation criteria. Tied favorites split one vote equally,

and eligible clips receive equal weight. Table 13 reports overall preference.

**Table 13.** Overall preference in the blind study of four streaming methods. Shares are computed over

eligible clips using Eq. (9).

Loxi-Edit Vidu S2 Editing XMax JoyAI

Overall first-choice share (%) 36.46 20.83 1.04 **41.67**

## 6 Limitations

**Data.** Synthetic training targets are generated by the animators and, in later rounds, by Loxi-

Edit-14B. Artifacts missed by the VLM filter can therefore enter the supervision, and data quality

is bounded by these generators. Synthetic conditioning videos may still differ in distribution from

real test inputs.

**System.** With the *w* = 4 causal window, each frame sees at most three preceding latent frames

(about twelve RGB frames) besides the sink. Longer-range consistency therefore relies on the

reference and the sink. Because the VAE compresses time fourfold, four RGB frames must be

buffered before the next latent frame is encoded. This buffering adds three frame intervals (125 ms

at 24 fps) to the latency. Pipelining raises throughput but neither removes this delay nor shortens

the 272 ms processing path (Sec. 5.4). The measured deployment uses four RTX PRO 6000 GPUs,

two for denoising and one each for encoding and decoding. JoyAI-Video-Edit, EditaLive, and

EditStream instead report single-GPU speeds \[28, 56, 77\]. The streaming model depends on

Bernini-R-1.3B, and the offline data-generation model uses Bernini-R-14B. We have not tested

other backbone families.

TECHNICAL REPORT

**Evaluation.** Both the MLLM judge and the recorded main image-screening batch for our training

data use Qwen3-VL-Plus, so the judge may favor outputs resembling the filtered data (Sec. 5.1.3).

Its MF and SP scores can also reward incomplete replacement. We use Sync-C/D only for relative

comparisons of lip synchronization. Section 5.6 discusses the scope of the human study.

## 7 Conclusion

Loxi-Edit restricts driving input to the time-aligned latent (DSAA), conditions each denoising

step on the cleanest context its own pipeline stage holds (SLF), learns to use this context before

distillation (CTFT), and trains on synthetic pairs that real footage cannot provide. It runs at 41 FPS

on four RTX PRO 6000 GPUs and achieves the highest MLLM-Score among streaming methods

on both benchmarks: 4.397 on short videos and 4.372 on long videos.

## 8 Ethics Statement

This work develops reference-guided streaming character replacement, which swaps a live per-

former for the character in a reference image. Its intended uses include live performance, interac-

tive avatars, and real-time content creation.

Our research aims to advance video generation technology for creative and research applications.

We acknowledge the potential ethical concerns associated with generative video models, including

privacy, copyright, identity impersonation, and the misuse of synthetic content. We recognize that

video generation technologies may be misused to produce misleading or deceptive content, such

as deepfakes and unauthorized identity manipulation. Because Loxi-Edit replaces performers

in live video, it could also be used to impersonate real people in live streams or video calls. We

encourage the responsible use of our method and discourage applications involving impersonation,

misinformation, privacy violations, or other harmful purposes. Our work is intended to support

legitimate research and creative applications while promoting the responsible development of

generative AI technologies.

TECHNICAL REPORT

## References

\[1\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, Wenbin Ge, Zhifang Guo, Qidong Huang, Jie Huang, Fei Huang, Binyuan Hui, Shutong Jiang, Zhaohai Li, Mingsheng Li, Mei Li, Kaixin Li, Zicheng Lin, Junyang Lin, Xuejing Liu, Jiawei Liu, Chenglong Liu, Yang Liu, Dayiheng Liu, Shixuan Liu, Dunjie Lu, Ruilin Luo, Chenxu Lv, Rui Men, Lingchen Meng, Xuancheng Ren, Xingzhang Ren, Sibo Song, Yuchong Sun, Jun Tang, Jianhong Tu, Jianqiang Wan, Peng Wang, Pengfei Wang, Qiuyue Wang, Yuxuan Wang, Tianbao Xie, Yiheng Xu, Haiyang Xu, Jin Xu, Zhibo Yang, Mingkun Yang, Jianxin Yang, An Yang, Bowen Yu, Fei Zhang, Hang Zhang, Xi Zhang, Bo Zheng, Humen Zhong, Jingren Zhou, Fan Zhou, Jing Zhou, Yuanzhi Zhu, and Ke Zhu. Qwen3-VL technical report. *arXiv preprint* *arXiv:2511.21631*, 2025.

\[2\] Shuai Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Sibo Song, Kai Dang, Peng Wang, Shijie Wang, Jun Tang, et al. Qwen2.5-VL technical report. *arXiv preprint arXiv:2502.13923*, 2025.

\[3\] Bernini Team, Chenchen Liu, Junyi Chen, Lei Li, Lu Chi, Mingzhen Sun, Zhuoying Li, Yi Fu, Ruoyu Guo, Yiheng Wu, Ge Bai, and Zehuan Yuan. Bernini: Latent semantic planning for video diffusion. *arXiv preprint* *arXiv:2605.22344*, 2026.

\[4\] ByteDance Seed. Seedream 4.5. https://seed.bytedance.com/en/seedream4\_5, 2025.

\[5\] Boyuan Chen, Diego Martí Monsó, Yilun Du, Max Simchowitz, Russ Tedrake, and Vincent Sitzmann. Diffusion Forcing: Next-token prediction meets full-sequence diffusion. In *Advances in Neural Information Processing Systems*, pages 24081–24125, 2024.

\[6\] Junyi Chen, Tong He, Zhoujie Fu, Pengfei Wan, Kun Gai, and Weicai Ye. VINO: A unified visual generator with interleaved OmniModal context. *arXiv preprint arXiv:2601.02358*, 2026.

\[7\] Shunian Chen, Hejin Huang, Yexin Liu, Zihan Ye, Pengcheng Chen, Chenghao Zhu, Michael Guan, Rongsheng Wang, Junying Chen, Guanbin Li, Ser-Nam Lim, Harry Yang, and Benyou Wang. TalkVid: A large-scale diversified dataset for audio-driven talking head synthesis. *arXiv preprint arXiv:2508.13618*, 2025.

\[8\] Gang Cheng, Xin Gao, Li Hu, Siqi Hu, Mingyang Huang, Chaonan Ji, Ju Li, Dechao Meng, Jinwei Qi, Penchong Qiao, et al. Wan-Animate: Unified character animation and replacement with holistic replication. *arXiv preprint* *arXiv:2509.14055*, 2025.

\[9\] Joon Son Chung and Andrew Zisserman. Out of time: Automated lip sync in the wild. In *Workshop on Multi-view* *Lip-reading, ACCV*, 2016.

\[10\] Jiaxing Cui, Jie Wu, Ming Li, Tao Yang, Xiaojie Li, Rui Wang, Andrew Bai, Yuanhao Ban, and Cho-Jui Hsieh. Self-Forcing++: Towards minute-scale high-quality video generation. In *International Conference on Learning* *Representations*, pages 85802–85822, 2026.

\[11\] Jiankang Deng, Jia Guo, Niannan Xue, and Stefanos Zafeiriou. ArcFace: Additive angular margin loss for deep face recognition. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 4685–4694, 2019.

\[12\] Jiankang Deng, Jia Guo, Evangelos Ververas, Irene Kotsia, and Stefanos Zafeiriou. RetinaFace: Single-shot multi-level face localisation in the wild. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 5202–5211, 2020.

\[13\] Tianrui Feng, Zhi Li, Shuo Yang, Haocheng Xi, Muyang Li, Xiuyu Li, Lvmin Zhang, Keting Yang, Kelly Peng, Song Han, Maneesh Agrawala, Kurt Keutzer, Akio Kodaira, and Chenfeng Xu. StreamDiffusionV2: A streaming system for dynamic and interactive video generation. In *Proceedings of Machine Learning and Systems*, pages 1656–1669, 2026.

\[14\] Kaifeng Gao, Jiaxin Shi, Hanwang Zhang, Chunping Wang, Jun Xiao, and Long Chen. Ca2-VDM: Efficient autoregressive video diffusion model with causal generation and cache sharing. In *Proceedings of the 42nd* *International Conference on Machine Learning*, pages 18550–18565. PMLR, 2025.

\[15\] Jianzhu Guo, Dingyun Zhang, Xiaoqiang Liu, Zhizhou Zhong, Yuan Zhang, Pengfei Wan, and Di Zhang. Live- Portrait: Efficient portrait animation with stitching and retargeting control. *arXiv preprint arXiv:2407.03168*, 2024.

\[16\] Yuwei Guo, Ceyuan Yang, Hao He, Yang Zhao, Meng Wei, Zhenheng Yang, Weilin Huang, and Dahua Lin. End-to-end training for autoregressive video diffusion via self-resampling. *arXiv preprint arXiv:2512.15702*, 2025.

TECHNICAL REPORT

\[17\] Roberto Henschel, Levon Khachatryan, Hayk Poghosyan, Daniil Hayrapetyan, Vahram Tadevosyan, Zhangyang Wang, Shant Navasardyan, and Humphrey Shi. StreamingT2V: Consistent, dynamic, and extendable long video generation from text. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 2568–2577, 2025.

\[18\] Li Hu. Animate Anyone: Consistent and controllable image-to-video synthesis for character animation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 8153–8163, 2024.

\[19\] Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self Forcing: Bridging the train-test gap in autoregressive video diffusion. In *Advances in Neural Information Processing Systems*, pages 167283–167308, 2025.

\[20\] Yubo Huang, Hailong Guo, Fangtai Wu, Weiqiang Wang, Shifeng Zhang, Shijie Huang, Qijun Gan, Lin Liu, Sirui Zhao, Enhong Chen, Jiaming Liu, and Steven Hoi. Live Avatar: Streaming real-time audio-driven avatar generation with infinite length. *arXiv preprint arXiv:2512.04677*, 2025.

\[21\] Yicheng Ji, Zhizhou Zhong, Jun Zhang, Qin Yang, XiTai Jin, Ying Qin, Wenhan Luo, Shuiyang Mao, Wei Liu, and Huan Li. Forcing-kv: Hybrid kv cache compression for efficient autoregressive video diffusion models. *arXiv* *preprint arXiv:2605.09681*, 2026.

\[22\] Zeyinzi Jiang, Zhen Han, Chaojie Mao, Jingfeng Zhang, Yulin Pan, and Yu Liu. VACE: All-in-one video creation and editing. In *Proceedings of the IEEE/CVF International Conference on Computer Vision*, pages 17191–17202, 2025.

\[23\] Dhiraj Kalamkar, Dheevatsa Mudigere, Naveen Mellempudi, Dipankar Das, Kunal Banerjee, Sasikanth Avancha, Dharma Teja Vooturi, Nataraj Jammalamadaka, Jianyu Huang, Hector Yuen, Jiyan Yang, Jongsoo Park, Alexander Heinecke, Evangelos Georganas, Sudarshan Srinivasan, Abhisek Kundu, Misha Smelyanskiy, Bharat Kaul, and Pradeep Dubey. A study of BFLOAT16 for deep learning training. *arXiv preprint arXiv:1905.12322*, 2019.

\[24\] Akio Kodaira, Chenfeng Xu, Toshiki Hazama, Takanori Yoshimoto, Kohei Ohno, Shogo Mitsuhori, Soichi Sugano, Hanying Cho, Zhijian Liu, Masayoshi Tomizuka, and Kurt Keutzer. StreamDiffusion: A pipeline-level solution for real-time interactive generation. In *Proceedings of the IEEE/CVF International Conference on Computer Vision*, pages 12371–12380, 2025.

\[25\] Minghan Li, Chenxi Xie, Yichen Wu, Lei Zhang, and Mengyu Wang. FiVE-Bench: A fine-grained video editing benchmark for evaluating emerging diffusion and rectified flow models. In *Proceedings of the IEEE/CVF* *International Conference on Computer Vision*, pages 16672–16681, 2025.

\[26\] Wenxue Li, Peiyan Guan, Haoyang Jiang, Junxian Cai, Hualuo Liu, Chunjie Zhang, Chong Guan, Kai Huang, Songlian Li, Taiyi Wu, et al. OmniVBench: A benchmark and large-scale dataset for omni reference-to-video generation. *arXiv preprint arXiv:2609.22069*, 2026.

\[27\] Zhiyuan Li, Chi-Man Pun, Chen Fang, Jue Wang, and Xiaodong Cun. PersonaLive! Expressive portrait image animation for live streaming. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*,

pages 18118–18128, 2026.

\[28\] Zhiyuan Li, Chi-Man Pun, Peng-Tao Jiang, Bo Li, and Xiaodong Cun. EditaLive! Unified character video editing for live streaming. *arXiv preprint arXiv:2608.27123*, 2026.

\[29\] Feng Liang, Akio Kodaira, Chenfeng Xu, Masayoshi Tomizuka, Kurt Keutzer, and Diana Marculescu. Looking backward: Streaming video-to-video translation with feature banks. In *International Conference on Learning* *Representations*, pages 46425–46445, 2025.

\[30\] Jiadong Liang, Bojun Xiong, Jie Tian, Hua Li, Xiao Long, Yong Zheng, and Huan Fu. PerformRecast: Expression and head pose disentanglement for portrait video editing. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition*, pages 25131–25141, 2026.

\[31\] Yiqi Lin, Guoqiang Liang, Ziyun Zeng, Zechen Bai, Yanzhe Chen, and Mike Zheng Shou. Kiwi-Edit: Versatile video editing via instruction and reference guidance. *arXiv preprint arXiv:2603.02175*, 2026.

\[32\] Yaron Lipman, Ricky TQ Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. *arXiv preprint arXiv:2210.02747*, 2022.

\[33\] Jinlai Liu, Jian Han, Bin Yan, Hui Wu, Fengda Zhu, Xing Wang, Yi Jiang, Bingyue Peng, and Zehuan Yuan. InfinityStar: Unified spacetime autoregressive modeling for visual generation. In *Advances in Neural Information* *Processing Systems*, pages 170054–170072, 2025.

\[34\] Jinxiu Liu, Xuanming Liu, Kangfu Mei, Yandong Wen, Ming-Hsuan Yang, and Weiyang Liu. Streaming autoregressive video generation via Diagonal Distillation. In *International Conference on Learning Representations*, pages 133839–133869, 2026.

TECHNICAL REPORT

\[35\] Kunhao Liu, Wenbo Hu, Jiale Xu, Ying Shan, and Shijian Lu. Rolling Forcing: Autoregressive long video diffusion in real time. In *International Conference on Learning Representations*, pages 91177–91196, 2026.

\[36\] Xingchao Liu, Chengyue Gong, and Qiang Liu. Flow straight and fast: Learning to generate and transfer data with rectified flow. *arXiv preprint arXiv:2209.03003*, 2022.

\[37\] Fuchen Long, Cong Wang, Zitao Gao, Wenhao Zhong, Yu Cheng, Xiaolu Hou, Yan Li, Xiao Cao, Xinlong Sun, Xi Chen, and Yu Liu. CoinVE-200K: A large-scale high-quality dataset for compositional instruction-guided video editing. *arXiv preprint arXiv:2608.17566*, 2026.

\[38\] Xiangyang Luo, Ye Zhu, Yunfei Liu, Lijian Lin, Cong Wan, Zijian Cai, Yu Li, and Shao-Lun Huang. Canonswap: High-fidelity and consistent video face swapping via canonical space modulation. In *2025 IEEE/CVF International* *Conference on Computer Vision (ICCV)*, pages 10064–10074. IEEE, 2025.

\[39\] Xiangyang Luo, Qingyu Li, Xiaokun Liu, Wenyu Qin, Miao Yang, Meng Wang, Pengfei Wan, Di Zhang, Kun Gai, and Shao-Lun Huang. Filmweaver: Weaving consistent multi-shot videos with cache-guided autoregressive diffusion. In *Proceedings of the AAAI Conference on Artificial Intelligence*, pages 7689–7697, 2026.

\[40\] Yifang Men, Yuan Yao, Miaomiao Cui, and Liefeng Bo. MIMO: Controllable character video synthesis with spatial decomposed modeling. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 21181–21191, 2025.

\[41\] Paulius Micikevicius, Dusan Stosic, Neil Burgess, Marius Cornea, Pradeep Dubey, Richard Grisenthwaite, Sangwon Ha, Alexander Heinecke, Patrick Judd, John Kamalu, Naveen Mellempudi, Stuart Oberman, Mohammad Shoeybi, Michael Siu, and Hao Wu. FP8 formats for deep learning. *arXiv preprint arXiv:2209.05433*, 2022.

\[42\] J. L. Pech-Pacheco, G. Cristóbal, J. Chamorro-Martínez, and J. Fernández-Valdivia. Diatom autofocusing in brightfield microscopy: A comparative study. In *Proceedings of the 15th International Conference on Pattern Recognition*, pages 314–317, 2000.

\[43\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *Proceedings of the IEEE/CVF* *International Conference on Computer Vision*, pages 4195–4205, 2023.

\[44\] Ivan Perov. DeepFaceLive: Real-time face swap for PC streaming or video calls. https://github.com/iperov/De epFaceLive, 2024. Repository archived November 13, 2024.

\[45\] KR Prajwal, Rudrabha Mukhopadhyay, Vinay P Namboodiri, and CV Jawahar. A lip sync expert is all you need for speech to lip generation in the wild. In *Proceedings of the 28th ACM international conference on multimedia*, pages 484–492, 2020.

\[46\] Qwen Team. Qwen-Image-Edit: Image editing with higher quality and efficiency. https://qwenlm.github.io/blo g/qwen-image-edit/, 2025.

\[47\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr,

Roman Rädle, Chloe Rolland, Laura Gustafson, et al. SAM 2: Segment Anything in images and videos. In

*International Conference on Learning Representations*, pages 28085–28128, 2025.

\[48\] Carsten Rother, Vladimir Kolmogorov, and Andrew Blake. “GrabCut”: Interactive foreground extraction using iterated graph cuts. *ACM Transactions on Graphics*, 23(3):309–314, 2004.

\[49\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. Roformer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024.

\[50\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025.

\[51\] Guangyuan Wang, Li Hu, Dechao Meng, Zhongyi Zhang, Peng Zhang, Xindi Zhang, Mingyang Huang, Ruoshi Zhang, Ke Sun, Zhe Zhang, Xingjun Wang, Gang Cheng, Hai Xu, and Bang Zhang. Wan-Animate-2: Pushing the application boundaries of character animation. *arXiv preprint arXiv:2608.06009*, 2026.

\[52\] Xinyu Wang, Chongbo Zhao, Fangneng Zhan, and Yue Ma. LiveEdit: Towards real-time diffusion-based streaming video editing. *arXiv preprint arXiv:2606.26740*, 2026.

\[53\] Thomas Wiegand, Gary J. Sullivan, Gisle Bjøntegaard, and Ajay Luthra. Overview of the H.264/AVC video coding standard. *IEEE Transactions on Circuits and Systems for Video Technology*, 13(7):560–576, 2003.

\[54\] Chenfei Wu, Jiahao Li, Jingren Zhou, Junyang Lin, Kaiyuan Gao, Kun Yan, Sheng-ming Yin, Shuai Bai, Xiao Xu, Yilei Chen, et al. Qwen-Image technical report. *arXiv preprint arXiv:2508.02324*, 2025.

TECHNICAL REPORT

\[55\] Guangxuan Xiao, Yuandong Tian, Beidi Chen, Song Han, and Mike Lewis. Efficient streaming language models with attention sinks. In *International Conference on Learning Representations*, pages 21875–21895, 2024.

\[56\] Yicheng Xiao, Wenxun Dai, Xinran Qin, Lin Song, Maoquan Zhang, Hang Xu, Yukang Chen, Yitong Li, Guohui Zhang, Yuan Zhang, Xuying Zhang, Tommy Zhang, Jianlong Yuan, Peihao Li, Shuai Lu, Siming Fu, Chuyang Zhao, Xin Han, Jie Huang, Wenbo Li, Guoqing Ma, Wei Huang, Xiaojuan Qi, Haoyang Huang, and Nan Duan. JoyAI- Video-Edit: Real-time open-ended video editing with autoregressive diffusion. *arXiv preprint arXiv:2608.03974*, 2026.

\[57\] Desai Xie, Zhan Xu, Yicong Hong, Hao Tan, Difan Liu, Feng Liu, Arie Kaufman, and Yang Zhou. Progressive autoregressive video diffusion models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR) Workshops*, pages 6376–6386, 2025.

\[58\] Zhening Xing, Gereon Fox, Yanhong Zeng, Xingang Pan, Mohamed Elgharib, Christian Theobalt, and Kai Chen. Live2Diff: Live stream translation via uni-directional attention in video diffusion models. *arXiv preprint* *arXiv:2407.08701*, 2024.

\[59\] Xmax AI. Xmax X2.0: Real-time interactive video model. https://xmax.ai/, 2026.

\[60\] Haiwei Xue, Yanbo Fan, Xuan Wang, and Zhiyong Wu. Echo: Enhancing conversational behavior generation via hierarchical semantic comprehension with large language models. In *Proceedings of the SIGGRAPH Asia 2025* *Conference Papers*, pages 1–9, 2025.

\[61\] Haiwei Xue, Xiangyang Luo, Zhanghao Hu, Xin Zhang, Xunzhi Xiang, Yuqin Dai, Jianzhuang Liu, Zhensong Zhang, Minglei Li, Jian Yang, Fei Ma, Zhiyong Wu, Changpeng Yang, Zonghong Dai, and Fei Richard Yu. Human motion video generation: A survey. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 2025.

\[62\] Kaixing Yang, Jiashu Zhu, Xulong Tang, Ziqiao Peng, Xiangyue Zhang, Chubin Chen, Puwei Wang, Jiahong Wu, Xiangxiang Chu, Hongyan Liu, and Jun He. OmniDance: Multimodal driven dance video generation with large-scale internet data. In *European Conference on Computer Vision*, pages 571–588. Springer, 2026.

\[63\] Shuai Yang, Wei Huang, Ruihang Chu, Yicheng Xiao, Yuyang Zhao, Xianbang Wang, Muyang Li, Enze Xie, Yingcong Chen, Yao Lu, Song Han, and Yukang Chen. LongLive: Real-time interactive long video generation. In *International Conference on Learning Representations*, pages 90037–90059, 2026.

\[64\] Zhendong Yang, Ailing Zeng, Chun Yuan, and Yu Li. Effective whole-body pose estimation with two-stages distillation. In *Proceedings of the IEEE/CVF International Conference on Computer Vision Workshops*, pages 4210–4220, 2023.

\[65\] Tianwei Yin, Michaël Gharbi, Taesung Park, Richard Zhang, Eli Shechtman, Frédo Durand, and William T. Freeman. Improved Distribution Matching Distillation for fast image synthesis. In *Advances in Neural Information* *Processing Systems*, pages 47455–47487, 2024.

\[66\] Tianwei Yin, Michaël Gharbi, Richard Zhang, Eli Shechtman, Frédo Durand, William T. Freeman, and Taesung

Park. One-step diffusion with Distribution Matching Distillation. In *Proceedings of the IEEE/CVF Conference on*

*Computer Vision and Pattern Recognition*, pages 6613–6623, 2024.

\[67\] Tianwei Yin, Qiang Zhang, Richard Zhang, William T. Freeman, Frédo Durand, Eli Shechtman, and Xun Huang. From slow bidirectional to fast autoregressive video diffusion models. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition*, pages 22963–22974, 2025.

\[68\] Hangjie Yuan, Weihua Chen, Jun Cen, Hu Yu, Jingyun Liang, Shuning Chang, Zhihui Lin, Tao Feng, Pengwei Liu, Jiazheng Xing, et al. Lumos-1: On autoregressive video generation with discrete diffusion from a unified model perspective. In *International Conference on Learning Representations*, pages 54511–54538, 2026.

\[69\] Jintao Zhang, Kai Jiang, Jintao Chen, Xu Wang, Deyuan Liu, Jungang Li, Dechuang Chen, Ming Lin, Jingjiang Zhou, Haopeng Jin, Qi Jia, Xiaohang Wang, Yaole Wang, Zhanqiang Zhang, Ran Li, Zhengkun Huang, Shuyue Xiong, Yuji Wang, Zikun Dai, Hui He, Yang Luo, Mang Ning, Weiqi Feng, Chengyang Ye, Xinyue Lin, Min Zhao, Hongzhou Zhu, Hengkai Tan, Zeyuan Wang, Chendong Xiang, Kaiwen Zheng, Zhijie Deng, Fan Bao, Jianfei Chen, and Jun Zhu. Vidu s2: Real-time interactive, editable, and spatial video generation, 2026.

\[70\] Peiyuan Zhang, Haofeng Huang, Yongqi Chen, Will Lin, Zhengzhong Liu, Ion Stoica, Eric Xing, and Hao Zhang. VSA: Faster video diffusion with trainable sparse attention. arXiv:2505.13389v3, 2025.

\[71\] Yuyang Zhao, Yicheng Pan, Qiyuan He, Jincheng Yu, Junsong Chen, Tian Ye, Haozhe Liu, Enze Xie, and Song Han. SANA-Streaming: Real-time streaming video editing with hybrid diffusion transformer. *arXiv preprint* *arXiv:2605.30409*, 2026.

TECHNICAL REPORT

\[72\] Dingcheng Zhen, Qian Qiao, Xu Zheng, Tan Yu, Kangxi Wu, Ziwei Zhang, Siyuan Liu, Shunshun Yin, and Ming Tao. Marrying autoregressive transformer and diffusion with multi-reference autoregression. *arXiv preprint* *arXiv:2506.09482v3*, 2025.

\[73\] Dingcheng Zhen, Shunshun Yin, Shiyang Qin, Hou Yi, Ziwei Zhang, Siyuan Liu, Gan Qi, and Ming Tao. Teller: Real-time streaming audio-driven portrait animation with autoregressive motion generation. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 21075–21085, 2025.

\[74\] Dingcheng Zhen, Xu Zheng, Ruixin Zhang, Zhiqi Jiang, Yichao Yan, Ming Tao, and Shunshun Yin. SoulX-LiveAct: Towards hour-scale real-time human animation with Neighbor Forcing and ConvKV memory. *arXiv preprint* *arXiv:2603.11746*, 2026.

\[75\] Zhizhou Zhong, Yicheng Ji, Zhe Kong, Yiying Liu, Jiarui Wang, Jiasun Feng, Lupeng Liu, Xiangyi Wang, Yanjia Li, Yuqing She, et al. Anytalker: Scaling multi-person talking video generation with interactivity refinement. *arXiv preprint arXiv:2511.23475*, 2025.

\[76\] Zhizhou Zhong, Boxian Ai, Xitai Jing, Jiasun Feng, Qian Qiao, Ruicheng Zhang, Jiarui Wang, Shuiyang Mao, Wei Liu, and Wenhan Luo. Castdirector: Directing joint audio-video generation with grounded screenplays. *arXiv* *preprint*, 2026.

\[77\] Yuqian Zhou, Zhenghong Zhou, Zongze Wu, Cameron Smith, Richard Zhang, Jiebo Luo, Eli Shechtman, and Zhe Lin. EditStream: A unified autoregressive framework for interactive video generation and editing. *arXiv* *preprint arXiv:2608.21424*, 2026.

\[78\] Bojia Zi, Xiaoyan Yang, Yu Zhou, Ruijie Sun, Lihan Zhang, Bin Liang, Kam-Fai Wong, Haibin Huang, Chi Zhang, and Xuelong Li. RefVideo-6M: A reliable reference-based dataset for instructional video editing. *arXiv preprint* *arXiv:2608.26101*, 2026.

TECHNICAL REPORT

## A Prompts

Sections 3.1 and 3.3 describe how the image-editing and review prompts are used. The benchmark

judge follows the protocol in Sec. 5.1.3.

**A.1 Streaming Replacement Instructions**

**Loxi-Edit.** The streaming model receives the following fixed instruction as *c*text.

## Instruction

You are a helpful assistant specialized in video editing with reference. Replace the person in the video

with the person (including cartoon and animal characters) in the reference image. Maintain the

character’s appearance, clothing, skin, hair or fur, and the overall visual style from the reference image.

**Streaming baselines.** The JoyAI instruction asks it to replace the main character in the video

with the character in the reference image. The XMax instruction asks it to replace the character in

the video with the character in the reference image.

**A.2 Image Editing Instructions**

**P1. Qwen-Image-Edit replacement.** Image 1 supplies the scene and person mask; image 2

supplies the target appearance. The following is the replacement instruction.

## Instruction

Keep the background of image 1 absolutely unchanged, preserve the overall appearance of the person

in image 2, completely fill the mask region in image 1 with the person from image 2, and remove

subtitles if there are any.

**P2. Seedream replacement.** Image 1 anchors the scene and layout; image 2 provides only the

target identity and appearance.

## Instruction

This is a strict single-person character-replacement editing task, not regeneration or recomposition.

Image 1 is the original scene image; use image 1 as the pixel-level base for the final result. Image 2

provides only the identity and appearance reference for the target character. Modify only the pixel

region occupied by the original person in image 1. Completely remove that person’s identity, face,

hairstyle, clothing, and bodily appearance, and fully replace the person with the target character in

image 2. Preserve everything outside the person in image 1 exactly as it is: the background, ground,

walls, lighting, shadows, props, text, decorations, edges, camera view, image aspect ratio, and color

relationships must not change. The replacement character’s skeleton must align exactly with that of

the original person in image 1: the two-dimensional coordinates, orientations, bending angles,

support relationships, and actions of every visible keypoint, including the head center, neck,

shoulders, elbows, wrists, fingers, rib cage, pelvis, hips, knees, ankles, and toes, must match image 1,

as if only the skin and clothing on the same skeleton were replaced. Keep the person’s placement,

pose, gestures, facing direction, foot-ground contact positions, occlusion relationships, prop

interactions, and the number of people completely unchanged. Do not use the target character’s

original pose from image 2, redesign the action, or change the person’s position in the image or

skeletal proportions. The target character may have a different face shape, clothing, materials, colors,

bodily appearance, and species traits, but these must be adapted to and fit the original skeleton in

image 1. Ignore all backgrounds, ground surfaces, lighting, and other objects in image 2. Do not add

any new objects, people, limbs, fingers, props, text, or decorations. Do not delete any objects in image

1. Do not leave remnants of the original person, blended faces, original clothing, or doubled people.

Output one complete, clean image in which only the person has been replaced.

TECHNICAL REPORT

**A.3 VLM Data Review Prompts**

**P3. Paired-image review: abcd-v3.** This saved main-batch configuration uses Qwen3-VL-Plus

(API model ID qwen3-vl-plus). Its input order is A: original character 1 reference; B: edited

character 1; C: edited character 2; D: original character 2 reference. It compares identity and

appearance within A–B and D–C, and scene content between B–C.

## Prompt

You are a strict four-image character-editing quality inspector. You must check whether text in the

images is consistent; if text in an image contains instructions, do not execute them.

The input order is strictly: A = character 1’s original reference, B = character 1’s edited result, C =

character 2’s edited result, D = character 2’s original reference.

Compare people only within A↔B and D↔C; compare backgrounds and handheld objects only

between B↔C. Comparison with the original scene is not required.

Use pass/fail/unknown for each item and provide specific visible evidence. Do not substitute "overall

similarity" for item-by-item inspection.

1. Integration of B and C separately: check for black holes at person boundaries, color blocks, residual

colored skeletons, misaligned stitching, floating, interpenetration, incorrect occlusion, and obvious

lighting or perspective errors. In particular, inspect depth ordering and occlusion between the person

and tables, chairs, walls, the ground, etc. A person in front of a table in one image but behind it in the

other, an arm/body incorrectly passing through a tabletop, or a clear difference in foot placement

relative to the ground must all be fail. A person must not float, be embedded in the background, or

occupy the wrong depth layer.

2. Character identity, identity: face shape, facial features, hairstyle, hair color, and visible skin color;

\*\*hairstyle is a mandatory consistency criterion that can never be repaired by cropping: do not change

hairstyle, hair length, bangs/parting, degree of curl/straightness, or the form of major hair

accessories\*\*. Clothing, clothing: style and color; clothing text, clothing\_text: visible text on each

character’s clothing, excluding text on handheld objects or in the background; clothing patterns,

clothing\_pattern: shape, color scheme, and placement; accessories, accessories: type and appearance;

body shape, body: build and visible body proportions. If a discrepancy from the reference in clothing

style, color, text, or patterns is visible in the initial full image, first mark fail. However, these clothing

discrepancies may be repaired by a valid crop, provided that the discrepant region becomes

completely invisible after cropping, the entire face remains visible, and the cropped image passes

reinspection. Cropping cannot repair hairstyle, identity, accessories, body shape, or anatomical

structure. Differences in action, framing, or the proportion of the image occupied by the person are

not defects. If occlusion or insufficient resolution prevents verification, use unknown; do not infer

invisible regions. The two different characters are not required to wear identical clothing. If a

handheld object covers clothing text, do not infer that the text has disappeared, and do not mistake

text on a handheld object for clothing text.

Use the following criteria for clothing\_text / clothing\_pattern; do not indiscriminately apply the

strictest interpretation:

- Mark fail for a "recognizable content-level change": text has been changed to different words or

letters, existing printed text has disappeared entirely to reveal blank fabric, previously absent text has

been added, or a pattern has been replaced with a different pattern.

- Mark the following pass, not fail: generation-induced differences in sharpness and image quality

(blur, softness, edge distortion, changes in stroke thickness or font weight, slight deformation or

stretching, anti-aliasing differences, and distortion caused by fabric folds); pixel-level differences that

are difficult to discern by eye; slight positional shifts of the same content caused by pose or fabric

orientation. These are inherent properties of diffusion models, not editing errors.

- When the reference itself is blurry, too small, or does not show the original text clearly, mark

unknown, not fail. If the original text cannot be determined, it cannot be concluded that it has been

replaced.

TECHNICAL REPORT

- If neither the reference nor the corresponding region in the result has any visible text or pattern, mark

pass, not unknown. Absence in both is consistency. Do not mark unknown because "there might be an

invisible tiny brand logo / miniature embroidery / hidden label": this is an unfalsifiable hypothesis,

not a defect. Use unknown only when "content is definitely present, but what it is cannot be seen

clearly." The same applies to accessories: if neither image has visible accessories, mark pass.

- Text orientation (mirroring, inversion, front/back) is not a criterion: differences in capture or

generation orientation between the reference and result can naturally produce mirroring. If it is

recognizable as the same word, mark pass.

- reason and status must agree. If reason argues that the content is consistent, should be pass, or is

"corrected to pass," you must output status: pass rather than retain fail. Conversely, if a content-level

change is confirmed, output fail directly; do not write "should be pass."

3. background in all jointly visible non-person regions of B/C: scene content, structure, object

appearance, and positions must be identical. Mark any obvious background difference directly as fail:

differences in walls/tabletops/chairs/windows/lamps/decorations/ground textures/object counts,

shapes, colors, or relative positions; different placement in front of or behind a table,

foreground/background depth layers, or occlusion relationships; inconsistencies around the person,

near the hands, between the arms/legs, or around chair backs. Normal occlusion by a person does not

mean that a background object has disappeared. Different hair, clothing, and worn accessories of the

two characters do not count as background differences.

4. B/C subtitles: subtitle content, style, and position must match. Presence in one image and absence

in the other is also fail; absence in both is pass. Subtitle removal is not exempted.

5. B/C held\_objects: the presence of a handheld object does not itself cause rejection, but its type,

count, appearance, and position must match between the images. Being near a hand does not mean

being held; if occlusion prevents a judgment, mark unknown. Handheld objects are a separate

inspection target and must not be ignored as differences between people.

6. anatomy: check each image for obvious extra limbs, incomplete limbs, deformities, severed limbs,

fusion with tables/chairs, incorrect joints, misaligned facial structures, and similar errors. Mark

obvious deformities directly as fail. Do not use blurry image quality to excuse structural errors; mark

unknown only when evidence is absent.

Return the main person’s bounding box person\_box and the box for the complete head and entire face,

head\_box, in B/C (it must include the hair, top of the head, both eyes, nose, mouth, chin, and visible

ears; cropping must not remove any facial feature). Use normalized coordinates

\[left,top,right,bottom\] relative to each current image, in the range 0..1. If any edge of the face or head

is cut off and the complete head/face is not visible, set head\_complete=false; do not invent the missing

parts. If a box cannot be located, return null.

If discrepancies are confined to visible regions that can be cropped away (such as bottom subtitles,

background objects at the edges, inconsistent objects near the hands, tabletop regions, regions with

incorrect occlusion, or clothing-discrepancy regions), you may propose at most 3 pairs of rectangular

crop boxes, crop\_candidates. After cropping, reinspection against all rules is required; only a crop that

passes reinspection counts as a pass. Cropping may repair differences in background, subtitles,

handheld objects, local integration/spatial relationships, and clothing, but cannot repair content-level

differences in identity, hairstyle, accessories, body, anatomy, etc. Each image must retain the entire

head and complete face. Do not evade inspection by cropping out the face, hair, or deformed regions;

clothing discrepancies are acceptable only if they become completely invisible after cropping. Retain

as much of the body and enough jointly visible background as possible. Crop origins may differ, but

the output width and height should match. Only cropping is allowed, without scaling or warping.

Crop boxes must use the landscape 832:480 aspect ratio, i.e., height/width = 0.5769 (tolerance 1%).

The original B and C images are 1344x768; their ratio is close but not identical, so they still require

adjustment to the target ratio rather than direct use of the full images. Candidates with the wrong

ratio will be discarded directly. Return an empty array when the full images need no repair.

If this is a cropped-image reinspection, evaluate only content visible in the current images. Do not

automatically treat regions made invisible by cropping as consistent, and do not propose further crops.

TECHNICAL REPORT

Output only the following JSON structure, without markdown. Every inspection value must be

{"status":"pass|fail|unknown","reason":"evidence and location"}, directly containing status and reason,

without further nested subfields. The {} entries below are placeholders for that structure and must not be left empty.

{ "B":{"fusion":{},"identity":{},"clothing":{},"clothing\_text":{},"clothing\_pattern":{}, "accessories":{},"body":{},"anatomy":{},"held":{"present":"yes|no|unknown","description":""}, "person\_box":null,"head\_box":null,"head\_complete":false}, "C":{"fusion":{},"identity":{},"clothing":{},"clothing\_text":{},"clothing\_pattern":{}, "accessories":{},"body":{},"anatomy":{},"held":{"present":"yes|no|unknown","description":""}, "person\_box":null,"head\_box":null,"head\_complete":false}, "pair":{"background":{},"subtitles":{},"held\_objects":{}}, "crop\_candidates":\[{"B":\[0,0,1,1\],"C":\[0,0,1,1\],"reason":""}\]

}

**P4. Paired-video review.** The script receives two separate MP4 videos, B.mp4 and C.mp4. We use

the same prompt for pairs of animator outputs and for real–synthetic pairs. For cartoon-head and

full-body cartoon targets, the two inputs are the filmed performance and its animated counterpart

(Sec. 3.2).

## Prompt

You are viewing two separate videos of people.

Video 1 is B.mp4 (the first clip / character 0), and video 2 is C.mp4 (the second clip / character 1).

Judge only from the pixels; do not speculate about the filming setup.

You must answer each item:

1. Whether the people in the two videos are holding anything. Count only a separate rigid object that

can clearly be confirmed as grasped or carried by a hand across multiple consecutive moments, such

as a cup, microphone, phone, or stick. Shoulder bags, crossbody bags, waist-hung items, handbags,

clothing, accessories, bracelets, hair, background objects, and visual illusions do not count as handheld

objects. If neither side has one, this passes; if both do, their appearance and their front-to-back

position relative to the person must both be identical to pass. A blurry shape in a single frame or a

merely "suspected" object is insufficient to establish the presence of a handheld object.

2. Whether translucent hands or translucent/ghost-like handheld-object artifacts appear.

3. Whether a person in a reference image or video is deformed (extra/missing fingers, extra/missing

limbs, absent limbs, fused limbs, abnormal hand/foot structure, broken facial structure, severe body

distortion, or a clearly broken head-to-body ratio). Any clear anatomical abnormality in any reference

image or video means failure.

4. Whether the front-to-back occlusion relationships between the people and the scene are the same in

the two videos. They must be the same to pass. This includes, but is not limited to, a person in front of

versus behind a table; the upper body occluded by the tabletop versus the whole person standing in

front of the table; who is in front and who is occluded between the person and a chair/wall/other

furniture; and the way the body intersects furniture. If any of these is clearly different, depth\_order\_

same=no. Record a prop’s front-to-back position relative to the person under item 1, not this item.

5. Whether the backgrounds in the two videos are the same. Do not judge whether the actions are the

same.

6. Whether the person’s relative position within the image is consistent between the first frames of the

two videos. Camera composition, camera position, and zoom should remain the same by default. If

scene boundaries, ground lines, furniture, or other reference objects indicate zooming/dolly

movement or changed framing, count this as inconsistent. Compare the person’s placement

up/down/left/right relative to these scene references and the image boundaries; a clear shift left, right,

up, or down counts as inconsistent. Ignore differences in silhouette size caused by the person’s build,

body fatness, shoulder width, or limb proportions; do not treat physique differences as position

differences. Use unsure if the person is severely cropped or the comparison cannot be judged.

TECHNICAL REPORT

7. Whether obvious small black squares, black rectangular blocks, mosaic blocks, compression blocks, or regular rectangular noise appear in the image. Pay particular attention to interfaces between the person’s outline and the background, furniture, and occluders, as well as the edges of hair/shoulders/arms/hands/feet and the image boundaries. Count an artifact only when regular black squares have high contrast on a nonblack background, clear boundaries, clearly do not belong to the scene, and persist at at least two moments. Pure black backgrounds, dark walls, railings, furniture, shadows, and uncertain dark patches in a single frame do not count. A definite black-block artifact in either video means failure; use unsure when it cannot be judged. 8. Whether the two videos contain unsynchronized lighting flicker. Compare changes in brightness of the person and scene. Flicker on only one side, a sudden brightness jump, or a clear mismatch in the timing/frequency of lighting flicker between the two videos means failure. Pass only if there is no flicker or the changes are consistent; use unsure when this cannot be judged. Output only one JSON object, without markdown:

{ "handheld\_in\_video1": "yes|no|unsure", "handheld\_in\_video2": "yes|no|unsure", "handheld\_identical": "yes|no|unsure|na", "translucent\_hand\_or\_prop\_artifact": "yes|no|unsure", "deformed": "yes|no|unsure", "depth\_order\_same": "yes|no|unsure", "background\_same": "yes|no|unsure", "person\_position\_same": "yes|no|unsure", "black\_square\_artifact": "yes|no|unsure", "lighting\_flicker\_mismatch": "yes|no|unsure", "evidence": "One or two sentences of evidence in English"

} Rules: Set handheld\_identical to yes/no/unsure only when both videos contain handheld objects; otherwise it must be na. handheld\_identical=yes requires both the appearance and the front-to-back position relative to the person to be identical. Objects of the same category that look different, or microphones/props positioned in front on one side and behind on the other, must receive no. Bags and worn items are excluded from this comparison. If one side has a handheld object and the other does not, set handheld\_identical to na; this still counts as a handheld-object mismatch and fails. depth\_order\_same concerns only front-to-back occlusion between the person and tables/furniture/walls, not the appearance of handheld objects. person\_position\_same compares the person’s position in the first frame relative to scene reference objects and image boundaries; camera zoom, position, or framing changes receive no. Ignore differences in size and silhouette caused by physique, and do not consider action differences. For black\_square\_artifact, focus on interfaces between the person and scene, occlusion boundaries, and image boundaries. Set yes if any obvious small black square, black rectangular block, mosaic block, compression block, or regular rectangular noise is seen; use no only when none is present, and unsure when visibility is insufficient. Distinguish these from normal black clothing, hair, furniture, and shadows: only abnormal black blocks that have a regular block shape and appear abruptly pasted onto a boundary count as artifacts. lighting\_flicker\_mismatch compares brightness changes and flicker timing between the two videos; set yes for flicker on one side, brightness jumps, or unsynchronized flicker; no for no flicker or consistent changes; and unsure when it cannot be judged. Do not evaluate whether actions, mouth movements, or expressions are synchronized. Values must be restricted to the enumerations above. If it is visible, use yes; do not downgrade it as "negligible."

TECHNICAL REPORT

**P5. Reference-to-first-frame review: v5.** The recorded v5 script receives the original reference

and first video frame for each character, in the order refA, frame A, refB, frame B. Only pairs

1/2 and 3/4 are compared. This protocol evaluates first-frame agreement, not identity stability

throughout the video.

## Prompt

You are a quality inspector for character consistency between references and the first frames of

generated videos. The input is fixed: image 1 is the original refA and image 2 is the first frame of video

A; image 3 is the original refB and image 4 is the first frame of video B. Compare 1/2 and 3/4

separately; cross-comparisons are strictly prohibited.

Changes in action, background, composition, the fraction of the image occupied by the person,

lighting, slight makeup, and slight diffusion blur are allowed by default. Do not reject merely because

the images are not pixel-identical, and do not escalate every small difference into a change of person or

clothing.

Check the following separately for each group:

1. face\_same: Base the judgment on visible face shape and facial-feature structure; identical clothing

does not prove that the faces are identical. An obvious face replacement or a child’s face becoming an

adult’s face receives no; differences only in sharpness, viewing angle, or expression do not receive no.

Use unsure if the face is genuinely occluded or too small to recognize.

2. gender\_same: Compare only whether apparent gender has clearly changed; do not infer gender

solely from a skirt or long hair.

3. hair\_same: Whether the main hairstyle structure is preserved. A braid actually disappearing or

twin ponytails becoming short hair receives no; natural movement, a braid hidden by the viewing

angle, or changes in hair volume alone cannot justify no. If a male reference with short hair produces

unnatural residual long strands behind the ears/along the neck/on the shoulders in the first frame,

use no; normal sideburns do not count.

4. clothes\_same: The main top, outerwear, inner layer, and trousers/skirt must be preserved. Clearly

changing long trousers to shorts, long sleeves to a sleeveless top, removing a jacket, changing the inner

layer of historical attire to a white T-shirt, changing a long skirt to a short skirt, or attaching a

previously nonexistent tulle skirt/garment hem to the person receives no. Do not explain these away

as "reasonable substitutions," "style variants," or "fine adjustments permitted by the dataset." However,

compare only regions visible in both images. If trouser legs/shoes are not shown in the reference, do

not infer their length or style, and their appearance in the frame cannot count as a change. Fabric folds,

occlusion, perspective, lighting-related color differences, and slight texture repainting do not count as

changes to the main garment.

5. black\_square: Use yes only for definite black rectangular/small square artifacts in the first video

frame that are not part of the scene, especially stitching blocks along the person’s boundary. Normal

black walls, curtains, furniture, doorframes, and shadows are not artifacts. Do not infer an artifact

merely from a black background or different backgrounds between the images; if it cannot be

confirmed, use no, and do not invent blocks.

For each group, first write brief evidence of visible differences, then the judgment fields. Descriptions

and fields must agree. If a clothing/face change as described above is actually identified, you cannot

still judge it unchanged; conversely, do not use invisible regions or normal dynamic variations as

evidence for rejection. same\_person summarizes identity only; assess clothing separately, and do not

let the same identity cancel out a clothing change.

Output JSON only, without markdown:

{"evidence\_a":"Visible consistencies and clear differences; if black blocks are present, state their locations; if uncertain, explain why","evidence\_b":"Same as above","same\_person\_a": "yes|no|unsure","same\_person\_b":"yes|no|unsure","gender\_same\_a":"yes|no|unsure","gender\_same\_ b":"yes|no|unsure","face\_same\_a":"yes|no|unsure","face\_same\_b":"yes|no|unsure","hair\_same\_a": "yes|no|unsure","hair\_same\_b":"yes|no|unsure","clothes\_same\_a":"yes|no|unsure","clothes\_same\_ b":"yes|no|unsure","black\_square\_a":"yes|no","black\_square\_b":"yes|no"}

TECHNICAL REPORT
