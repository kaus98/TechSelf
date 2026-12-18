---
title: "Improving and Expanding Video Editing Capabilities Without Videos"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.34941"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:35:26+00:00"
tags: []
---

# Improving and Expanding Video Editing Capabilities Without Videos

_Original: https://arxiv.org/pdf/2611.34941_

![Figure 1](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/figure-01.png)

*Figure 1. **Video editing capabilities learned from images.** I2VT expands video editors to new editing tasks, including action changes, expression changes, body movements, and scene relighting. Each pair shows frames from the source video on the left and the video edited by our I2VT model on the right, with the editing instruction below.*

## Abstract

*Image editing models can follow a wide range of instructions,* *but video editing models still lag behind, limited in part by* *the difficulty of collecting paired source and edited videos.* *Is it possible to transfer advanced image editing capabilities* *to video editors without new paired videos? We introduce* *Image-to-Video Transfer (***I2VT***), which improves pretrained* *video editors and expands them to new editing tasks using* *an image editor. It enables efficient post-training with no* *architectural changes and no new videos, using only individ-* *ual images. Our key idea is to let the video editor* role-play as an image editor*: it edits an image as a* one-frame video*,* *with the image editor guiding the video editor’s predictions*

*at each denoising step. Although the video editor sees only* *single images during training, at test time it applies the im-* *proved and expanded capabilities to whole video clips while* *preserving temporal consistency. To push the boundaries* *of video editing, we introduce* **OpenVE++***, an extension* *of OpenVE-Bench that adds four new editing tasks useful* *for video production, including* action changes*,* expression changes*,* body movements*, and* scene relighting*. Our exper-* *iments across three different video editors show that I2VT* *improves existing editing capabilities and expands them to* *new tasks, and our models achieve state-of-the-art (SOTA)* *performance on both OpenVE-Bench and OpenVE++.*

*Figure 2. **Motivation and intuition.** Left: image editors handle complex edits such as actions and relighting on single frames, whereas video editors lack the paired data to learn them. Our goal is a video editor that makes these edits while keeping the video temporally consistent. Middle: can a video editor learn to edit images by treating each image as a one-frame video? Right: video editing ability improves while temporal quality remains comparable.*

## 1. Introduction

Recent image editing models have advanced rapidly and can follow detailed instructions and offer fine-grained control over a wide range of edits \[4, 5, 8, 17, 58, 68, 73, 89, 110\]. This progress has been supported by increasingly diverse image editing datasets \[6, 87, 103, 106, 111\]. However, current video editors \[2, 13, 24, 28, 93, 116\] still perform only moderately well on basic edit types such as object removal. They struggle even more with edits that change a person’s actions, facial expressions, body movements, or a scene’s lighting, although video production often needs these edits \[7, 18, 63, 107, 115\] (Figure 2, left). This gap remains even though modern image and video editors are built in similar ways: they use the same flowmatching objective and similar diffusion transformer (DiT) architectures \[64\], and many recent models also share a variational autoencoder (VAE) \[37\] latent space \[77, 79, 89, 100\]. One reason video editors still lag behind is training data. A good training pair for video editing must include an edited video that follows the instruction closely over the whole clip while leaving unrelated regions unchanged. Yet current data pipelines struggle to produce such videos, especially when edits become complex and diverse \[2, 7, 62\]. This raises a question: *can a video editor improve its existing* *editing capabilities and expand them to new tasks* **without** *new paired videos?* To answer this question, we introduce Image-to-Video Transfer (**I2VT**), which efficiently improves and expands a pretrained video editor using only images instead of new paired videos. Our intuition is that an image is simply a one-frame video, so editing images well could be a foundation for editing videos well. We therefore let the video editor *role-play as an image editor*: it edits a source image as a *one-frame video* under the supervision of a frozen image editor. A direct way to give this supervision is offline distillation, which fine-tunes the video editor on the image editor’s pre-computed edit results. I2VT instead lets the image editor tell the video editor how to update its current noisy prediction at each step of its own denoising trajectory (Figure 3).

Although the video editor sees only single images during training, at test time it applies the improved and expanded capabilities to whole video clips while preserving temporal consistency (Figure 1). To push the boundaries of video editing, we introduce **OpenVE++**, an extension of OpenVE-Bench \[24\] that adds four editing tasks useful for video production: *Action* *Change*, *Expression Change*, *Body Movement*, and *Scene* *Relighting* (Figure 4). These tasks test whether video editors can change a person’s performance and a scene’s lighting, which video production often requires \[7, 63, 115\]. Across three video editors, our experiments show that I2VT improves basic edits and enables new tasks that their pretrained base editors barely perform, and the resulting models achieve state-of-the-art (SOTA) results among the open-source video editors we compare. Our contributions are as follows:

- We propose I2VT, which improves and expands pre-trained video editors by letting them role-play as image editors, without new paired videos or architecture changes.

- We introduce OpenVE++, an extension of OpenVE- Bench that adds four new editing tasks useful for video production: action changes, expression changes, body movements, and scene relighting.

- We validate I2VT across three video editing models: editing capabilities improved and expanded with single images generalize to whole video clips while preserving temporal consistency, and the resulting models achieve SOTA results on OpenVE-Bench and OpenVE++.

## 2. Method

Image-to-Video Transfer (I2VT) lets a pretrained video editor *role-play as an image editor*: it edits an individual image as a *one-frame video*, with a frozen image editor guiding its predictions at each denoising step. During fine-tuning, the video student takes one source image and an editing instruction at a time. I2VT matches the teacher’s velocity predictions on the student’s own denoising trajectory. As

## Offline Distillation

**I2VT** Student rollout

Source *𝐼𝑠*

x*𝑡*0 x*𝑡𝑘*−1 x*𝑡𝑘* x*𝑡𝐾*

## Image Editor

*𝑐*img

**At each step** *𝑘*

Teacher *𝜙*

*𝑐*img

*𝐼𝑠*

Teacher velocity

## Image Editor

Edited target *𝐼𝑒*

Teacher *𝜙*

Student velocity

## Video Editor

Noised target x*𝑒* *𝑡*

Student *𝜃*

Loff

*𝑐*video

## Video Editor

*𝑐*video

Student *𝜃*

## Inference

Source video

Calculate next state

“Make the woman jump

throughout the video”

## Video Editor

*𝜔𝑇*

Student *𝜃*

sg

LI2VT

*𝜔𝑆*

*𝜔𝑅* Rollout velocity

Edited video

*𝜔* : Classifier-free guidance with scale *𝜔* *𝑐*video : “Make the person jump throughout the video” *𝑐*img : “Make the person jump”

*Figure 3. **I2VT and the offline distillation baseline.** Left: offline distillation fine-tunes on teacher-edited images. Middle: I2VT supervises the student along its own rollout. The cross marks stop-gradient. Right: at inference, the student edits whole video clips.*

a baseline, we also consider offline distillation, which fine-tunes the student on source and edited image pairs prepared by the image teacher.

### 2.1. Preliminaries

**Latent Diffusion and Flow Matching.** Latent diffusion models \[70\] use a pretrained variational autoencoder (VAE) \[37\] to encode an image into a clean latent x0 and decode generated latents back to images. In flow matching \[50, 54\], a noisy latent is constructed as xt = (1−t)x0+ tϵ, where ϵ ∼N(0, I) and t ∈\[0, 1\], so x1 = ϵ is the noise endpoint. The model predicts the velocity dxt/dt = ϵ −x0, and during sampling its velocity field v(xt, t, c) moves the noisy latent xt from noise at t = 1 toward the clean latent at t = 0, conditioned on an editing instruction c and the source image. **Image and Video Editors.** The frozen image teacher ϕ and the pretrained video student θ predict velocities ϕ(xt, t, cimg) and θ(xt, t, cvideo), respectively. Each example in our training set D contains a source image Is, which the student treats as a *one-frame video*, and two instructions, cimg and cvideo, that describe the same edit.

### 2.2. Offline Distillation Baseline

Since an image is simply a one-frame video, a good video editor should also edit images well. We therefore first try offline distillation, in which the video editor is fine-tuned on image pairs edited by the image editor. For each training example, the image editor applies the instruction cimg to the source image Is and produces an edited image Ie. We fine-tune the pretrained video editor on each source and edited image pair (Is, Ie), treating both images as one-frame videos and using cvideo as the editing instruction. To form the flowmatching target, we encode Ie into a clean latent xe 0and

add noise at a random time t to obtain xe t= (1 −t)xe 0+ tϵ, where the superscript e denotes the edited target. The student learns to predict the velocity ϵ −xe 0:

![Equation 1](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-01.png)

Offline distillation requires a separate stage in which the teacher generates the edited targets. This offline approach fine-tunes the student on noised teacher outputs rather than states from its own rollouts, which may disrupt the student’s original rollout distribution \[1, 22\].

### 2.3. I2VT

I2VT is designed to fine-tune the video student along its own denoising trajectory with supervision from an image editor: the student edits each source image as a one-frame video from noise, and the teacher guides its prediction at each step. We take advantage of the shared VAE latent space used by existing image and video models, including JoyAI-Image- Edit, Qwen-Image, Wan2.1, and Wan2.2-14B \[77, 80, 83, 89\], which lets the teacher predict a target velocity directly from the student’s noisy latent. As shown in Figure 3 (middle), for each training example we initialize the student at xtK = ϵ with ϵ ∼N(0, I) and roll out K denoising steps, xtK →· · · →xt0. The timesteps decrease from tK = 1 (noise) to t0 = 0 (the edited image), and each step updates the state as follows:

![Equation 2](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-02.png)

rollout velocity

At each step k, we feed the state xtk to the teacher, which returns a target velocity for the edited frame, and we fine-tune the student by matching its own velocity to this target:

![Equation 3](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-03.png)

(3)

![Equation 4](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-04.png)

student velocity

teacher velocity

![Figure 4](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/figure-02.png)

*Figure 4. **Editing tasks in OpenVE++.** Source frames and instructions illustrate the four task groups evaluated across 207 clips.*

where sg is the stop-gradient operator, and we average the loss over the K rollout steps, training examples, and noise samples. Rollout states and teacher targets are treated as constants, so gradients flow only through the student velocity. **Guidance.** Image and video editors follow the instruction through classifier-free guidance (CFG) \[26\]. For a diffusion model θ and a guidance scale ω, the guided velocity is

![Equation 5](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-05.png)

where ∅denotes an empty or negative prompt. In I2VT, the rollout, student, and teacher velocities each use their own scale, ωR, ωS, and ωT . We set all three to 1 by default and raise the teacher guidance to ωT = 2 where the student is weak, namely on action changes and body movements and for VideoCoF (Section 4.2.1). The settings for each model and task are listed in the appendix. **Inference.** At inference time, the teacher is discarded, and the student edits a source video using the sampler and the same settings as the pretrained editor. Although fine-tuned only on single frames, it generalizes the improved and expanded editing capabilities to the whole video (Figure 6).

### 2.4. Task and Training Data

We build **I2VT-17K** by sampling individual frames from OpenVE-3M \[24\], a dataset already commonly used to train video editors \[49, 108\]. We organize these images and their instructions into two pools: the OpenVE pool for basic edits and the OpenVE++ pool for four new task groups. *Action* *Change* covers head, gaze, and arm edits where the person stays in place, distinct from *Body Movement*, which involves whole-person movements like crouching, jumping, sitting down, standing up, and turning (Figure 4). *Expression* *Change* covers facial expressions such as sadness, happiness, and anger, and *Scene Relighting* changes the light type and direction.

For the new tasks, a Vision-Language Model (VLM) describes the source frame so that we can choose a suitable edit and write its instruction. We accept an instruction only if the frame contains what the edit needs and does not already show the requested change, so raising an arm, for example, requires that arm to be visible and not already raised. The two instructions specify the same edit, with wording adapted to each model: cimg refers to a single image, while cvideo refers to a video and may include temporal requirements such as “throughout the video.” This conversion can be automated with simple text replacements.

## 3. Effectiveness of I2VT

We apply our approach to three pretrained video editors and study three research questions:

- Can I2VT strengthen basic editing capabilities (Section 3.3)?

- Can I2VT teach video editors new editing tasks using only images (Section 3.4)?

- How does online distillation compare with offline distillation (Section 3.5)?

### 3.1. Experimental Setup

**Models and Data.** We evaluate I2VT on Bernini-R- 1.3B \[79\], Bernini-R-14B, and VideoCoF \[100\], using the powerful image editor JoyAI-Image-Edit \[77\] as their shared teacher. The teacher and students share the 16-channel Wan 2.1 VAE latent representation \[80\], and their detailed architecture descriptions are in the appendix.

**Training Configuration.** We fine-tune each base editor for 200 steps with low-rank adaptation (LoRA) \[27\], where each I2VT update uses K = 10 rollout steps per image and a global batch size of 24, or 48 when training jointly on both pools. Because training on single frames instead of videos

Source

Base

Offline

I2VT

Change the man's hair color to platinum blonde.

Source

Base

Offline

I2VT

Make the visible person stand up

*Figure 5. **Offline versus online distillation with I2VT.** Bernini-R-1.3B on a basic edit from OpenVE-Bench (left) and a body-movement edit from OpenVE++ (right), showing three frames sampled from each video.*

reduces the number of visual tokens and lowers the cost of spatiotemporal attention, fine-tuning takes only 20 A100 GPU-hours for Bernini-R-1.3B and 20–25 B300 GPU-hours for Bernini-R-14B and VideoCoF.

### 3.2. Evaluation Benchmarks and Metrics

**OpenVE++ Benchmark.** Existing video editing benchmarks mainly evaluate basic edit types. Inspired by ImgEdit-Bench \[102\] and GEdit-Bench \[53\], we introduce OpenVE++, which extends OpenVE-Bench with four new categories defined in Section 2.4. OpenVE++ comprises 207 video–instruction pairs across four categories (42–73 per category), keeping category sizes roughly balanced and matching the per-category scale of OpenVE-Bench \[24\]. Each category covers diverse fine-grained edits, and all source videos are strictly disjoint between the training and evaluation splits. Figure 4 illustrates group sizes and examples for these categories.

**Metrics.** Following the OpenVE-Bench protocol \[24\], we evaluate basic editing on OpenVE-Bench and new abilities on OpenVE++. Our automatic evaluation combines two complementary dimensions: **(i) Semantic and visual align-** **ment**, using Gemini 2.5 Pro \[20\] and Gemini 3.8 Flash to rate instruction compliance, source consistency, and visual quality, and **(ii) Temporal consistency and motion dynam-** **ics**, using widely adopted VBench \[30\] metrics (Sec. 4.3). Together, they jointly capture editing fidelity and motion execution. We use Gemini 2.5 Pro to score edits before and after fine-tuning and to compare distillation methods, guidance scales, and training losses. For the comparison with existing editors (Table 3), we report scores from Gemini 2.5 Pro on OpenVE-Bench and from both Gemini 2.5 Pro and Gemini 3.8 Flash on OpenVE++. Evaluation details, Gemini prompts, and a user study validating alignment with human judgments are provided in the appendix.

### 3.3. Strengthening Existing Abilities

To verify whether I2VT strengthens existing abilities, we train on the OpenVE pool and evaluate on OpenVE-Bench

![Table 1](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-01.png)

***Table 1. Basic edits after distillation.** I2VT raises the basic-edit score of all three video editors.*

I2VT **improves overall basic editing performance** for all three editors (Table 1 and Figure 6), raising their scores from 3.10 to 3.48, 2.29 to 3.19, and 3.33 to 3.68. Gains vary across categories: VideoCoF’s Local Add score is nearly unchanged (2.50 to 2.51), although its overall score approaches that of base Bernini-R-14B (3.33).

### 3.4. Adding New Abilities

To test whether I2VT transfers new editing abilities to video editors, we train on the *Action Change*, *Expression Change*, and *Body Movement* data of the OpenVE++ pool.

![Table 2](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-02.png)

***Table 2. New editing abilities after distillation**. All three students improve on their base editors.*

Training on individual images raises the new-task overall score of Bernini-R-1.3B from 1.66 to 2.99 and Bernini-R-

![Table 3](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-03.png)

***Table 3. One I2VT model handles both basic edits and new editing tasks.** All scores are reported without prompt enhancement. We cite*

![Table 4](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-04.png)

basic and new tasks for 200 updates using the same source images and teacher. The default offline setup samples ten independent noise states per image, matching the ten supervised rollout timesteps in I2VT. Both use 24 images and 240 supervised states per update (Table 4). **Offline distillation learns new tasks**, but its basic-edit gains involve trade-offs: all three configurations improve global style while reducing background-change scores. The comparison in Figure 5 illustrates a remaining gap on body movement, where the offline model leaves the woman seated while I2VT produces the requested standing pose. Although some offline configurations slightly outperform I2VT on action changes or body movements, **I2VT achieves the** **highest overall scores on both task pools**, reaching 3.48 on basic edits and 2.99 on new tasks (Table 4).

***Table 4. Offline configurations on Bernini-R-1.3B.** Basic and new tasks are trained separately.*

## 4. Evaluation

### 4.1. Comparison with Existing Video Editors

We fine-tune the three base editors on both pools of I2VT- 17K (Section 2.4) and name the resulting models I2VT-1.3B, I2VT-14B, and I2VT-CoF. Each model handles both basic and new edits. **Our models achieve state-of-the-art results** among the compared open-source video editors, with I2VT-14B scoring 3.58 on OpenVE-Bench and 3.34 on OpenVE++ under Gemini 2.5 Pro, and I2VT-CoF scoring 4.01 on OpenVE++ under Gemini 3.8 Flash.1Under Gemini 2.5 Pro, jointly fine-tuned models (Table 3) perform close to separately fine-

Source

Base

I2VT

Source

Base

Make the person turn away from the camera

Make the visible person look angry

Apply the Cartoon animation style to this video

Dress the girl in a sleeveless pastel summer dress

Source

JoyAI-Video-Edit

LoomVideo (RL)

I2VT-1.3B

Make the visible person raise the arm on the left side of the frame

I2VT

Source

Base

I2VT

Use magenta and cyan lighting from the lower right

Remove the man with purple sunglasses

Source

JoyAI-Video-Edit

LoomVideo (RL)

I2VT-1.3B

Make the visible person cry, with tears on their face

*Figure 6. **Qualitative results.** Top and middle rows show new and basic edits, comparing the source, base editor, and I2VT. The bottom row*

![Table 5](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-05.png)

matches the student prediction to the teacher target. The teacher, student, and rollout scales control the three applications of classifier-free guidance in Section 2.3. All ablations use Bernini-R-1.3B with the setup in Section 3.1, trained on the OpenVE pool or the three new task groups in Section 3.4.

***Table 5. Ablation on guidance scales.** On OpenVE-Bench, the default ωR = ωS = ωT = 1 scores highest overall.*

![Table 6](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-06.png)

#### 4.2.1. Guidance Scales

On the OpenVE pool, we vary one guidance scale at a time from the default ωR = ωS = ωT = 1 (Table 5). For the new tasks, we compare using ωT = 1 for every task with using ωT = 2 for actions and body movements and ωT = 1 for expressions (Table 6). On basic edits, **rollout guidance matters little**: ωR = 5 scores 3.35 on basic edits, close to the default (3.48). In contrast, **student guidance of** 1 **works best among the** **tested values**: ωS = 2 lowers the score to 3.17, and ωS = 5 drops it to 1.88, below Base (3.10). **Stronger teacher guidance helps harder tasks.** On basic edits, ωT = 2 and 5 score 3.26 and 3.20, below the default, whereas on the new task groups the selective policy raises the overall score from 2.86 to 2.99, with gains in

***Table 6. Selective teacher guidance.** ⋆: ωT = 2 for actions and body movements, and ωT = 1 for expressions. This setting improves action changes and body movements over using ωT = 1 throughout.*

action changes and body movements, and both policies keep the OpenVE-Bench score of Base (3.12 and 3.13 versus 3.10).

#### 4.2.2. Matching Losses

Prior on-policy distillation methods match teacher predictions using different formulations \[44, 114\]. To examine this choice for image-to-video transfer, we compare mean squared error (mse) and cosine distance (cos) on velocity

![Table 7](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-07.png)

***Table 7. Ablation on matching losses.** We compare velocity (v) and clean-latent (x) targets using mean squared error (mse) or cosine distance (cos). All four improve on Base.*

predictions (v) and predicted clean latents (x), using the OpenVE pool and ωR = ωS = ωT = 1 (Table 7). Both targets use the same rollout states as in Equation (3); teacher targets are detached, and detailed definitions are provided in the appendix. Velocity mse scores 3.48 versus 3.37–3.39 for the other three losses in Table 7. Both targets improve on Base (3.10) with either distance metric.

### 4.3. Video Quality and Temporal Quality

To check whether single-frame fine-tuning preserves video and temporal quality while improving editing abilities, we follow VBench \[30\] to evaluate OpenVE++ videos edited by I2VT-1.3B, I2VT-14B, and I2VT-CoF from Section 4.1, comparing each with its base editor. We measure subject and background consistency, flickering, motion smoothness, and aesthetic and imaging quality, where higher is better, alongside dynamic degree, which measures motion magnitude. Temporal and visual scores show small increases and decreases for the Bernini-R series. VideoCoF improves in subject and background consistency as well as aesthetic and imaging quality, with a slight decrease in the flickering score. The editing gains therefore come with **broadly comparable**

![Table 8](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/table-08.png)

***Table 8.** **Temporal quality remains comparable after fine-** **tuning.** We report VBench metrics on edited OpenVE++ videos from the base editors and I2VT.*

### 4.4. Out-of-Distribution Generalization

To test whether the editing gains generalize beyond OpenVE- Bench and OpenVE++, we evaluate I2VT-1.3B, I2VT-14B, and I2VT-CoF from Section 4.1 on the short-video subset of IVEBench \[12\], whose clips, instructions, and metrics differ from those of OpenVE-Bench. I2VT **improves instruction compliance and overall** **scores on this out-of-distribution benchmark** (Table 9).

***Table 9. IVEBench results.** I2VT raises the overall score and instruction compliance of all three editors, and temporal quality stays on par with the base editors. Short-video subset, scores ×100.*

VideoCoF shows substantial gains, whereas Bernini-R- 1.3B’s fidelity falls from 80.2 to 77.1, partly offsetting the instruction-compliance gain in Overall, which averages compliance, quality, and fidelity.2Further comparisons are provided in the appendix.

## 5. Related Work

**Instruction-Based Video Editing.** Early video editors adapt a text-to-image or text-to-video prior at inference time without paired editing data, through inversion \[9, 14, 52, 56, 65\], attention control and sharing across frames \[25, 31, 35, 36, 46, 99, 109\], or feature propagation \[15, 21, 85, 97, 98\], and some tune the model or a video representation on each source video \[10, 59, 92\]. Learning-based editors instead fine-tune a pretrained video backbone \[23, 38, 80, 101\] on synthetic source, instruction, and target triplets \[2, 13, 24, 28, 48, 93, 100, 108, 113, 116\] or attach task adapters to it \[33\], and recent unified models combine generation and editing across modalities \[11, 29, 34, 49, 51, 57, 61, 78, 88, 90\]. Image editors also help construct paired training videos by editing a source frame and using a video model to generate the edited clip \[2, 79, 86\]. However, training data still concentrate on basic edit types such as object addition, removal, replacement, and style transfer \[2, 24\], while reliably changing a subject’s actions, expressions, or body movements remains difficult.

**Image Editing for Video Editing.** Paired image editing data are far more abundant than paired video edits \[6, 87, 103, 106, 111\], and many prior works bring them to video. One group edits the first frame with an image editor and fine-tunes an image-to-video (I2V) or video diffusion model to propagate the edit, either on each source video \[60\] or by training added modules on videos \[42, 62, 74\]. Another group trains on image editing pairs by repeating frames or warping them into synthetic motion \[86, 105\], uses image edit pairs as in-context examples \[66\], or mixes image and video training in unified editors \[11, 34, 55, 69, 88, 94\]. A third group modifies the architecture of pretrained image or video generative models, or adds adapters to them, to

enable video editing \[3, 76, 96, 104\]. In contrast, I2VT fine-tunes an existing video editor directly on single source images along its own denoising trajectory, as in on-policy distillation \[1, 19, 43, 44, 71, 114\], without constructing video targets, engineering artificial motion, or altering the core architecture.

## 6. Conclusion

We introduced I2VT, which transfers image editing capabilities to pretrained video editors using only individual source images, without paired videos or architectural changes. Across three video editors, it improves basic edits and enables new editing tasks, while outperforming offline distillation in matched comparisons. These gains carry over to whole video clips, showing that image editing supervision can improve video editing without new video training pairs.

## References

\[1\] Rishabh Agarwal, Nino Vieillard, Yongchao Zhou, Piotr Stanczyk, Sabela Ramos Garea, Matthieu Geist, and Olivier Bachem. On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes. In *International Con-* *ference on Learning Representations*, pages 21246–21263, 2024. 3, 9

\[2\] Qingyan Bai, Qiuyu Wang, Hao Ouyang, Yue Yu, Hanlin Wang, Wen Wang, Ka Leong Cheng, Shuailei Ma, Yanhong Zeng, Zichen Liu, Yinghao Xu, Yujun Shen, and Qifeng Chen. Scaling Instruction-Based Video Editing with a High- Quality Synthetic Dataset. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 37971–37981, 2026. 2, 6, 8, 15, 16, 19

\[3\] Yunpeng Bai, Yossi Gandelsman, Michaël Gharbi, and Qixing Huang. Instruction-Based Video Editing by Repurposing an Image Editing Model. *arXiv preprint arXiv:2608.14790*,

2026. 9

\[4\] Black Forest Labs. FLUX.2: Frontier Visual Intelligence.

`https://bfl.ai/blog/flux-2`, 2025. 2

\[5\] Black Forest Labs, Stephen Batifol, Andreas Blattmann, Frederic Boesel, Saksham Consul, Cyril Diagne, Tim Dockhorn, Jack English, Zion English, Patrick Esser, Sumith Kulal, Kyle Lacey, Yam Levi, Cheng Li, Dominik Lorenz, Jonas Müller, Dustin Podell, Robin Rombach, Harry Saini, Axel Sauer, and Luke Smith. FLUX.1 Kontext: Flow Matching for In-Context Image Generation and Editing in Latent Space. *arXiv preprint arXiv:2506.15742*, 2025. 2

\[6\] Tim Brooks, Aleksander Holynski, and Alexei A. Efros. InstructPix2Pix: Learning To Follow Image Editing Instructions. In *Proceedings of the IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition (CVPR)*, pages 18392– 18402, 2023. 2, 8

\[7\] Ryan Burgert, Charles Herrmann, Forrester Cole, Michael S Ryoo, Neal Wadhwa, Andrey Voynov, and Nataniel Ruiz. MotionV2V: Editing Motion in a Video. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 35988–35997, 2026. 2, 15

\[8\] ByteDance Seed Team. Beyond Generation, It Understands Design | Introducing Seedream 5.0 Pro. https : / / seed . bytedance . com / en / blog / beyond - generation - it - understands - design - introducing - seedream - 5 - 0 - pro, 2026. 2 \[9\] Duygu Ceylan, Chun-Hao P. Huang, and Niloy J. Mitra. Pix2Video: Video Editing using Image Diffusion. In *Pro-* *ceedings of the IEEE/CVF International Conference on Com-* *puter Vision (ICCV)*, pages 23206–23217, 2023. 8

\[10\] Wenhao Chai, Xun Guo, Gaoang Wang, and Yan Lu. StableVideo: Text-driven Consistency-aware Diffusion Video Editing. In *Proceedings of the IEEE/CVF International Con-* *ference on Computer Vision (ICCV)*, pages 23040–23050, 2023. 8

\[11\] Junyi Chen, Tong He, Zhoujie Fu, Pengfei Wan, Kun Gai, and Weicai Ye. VINO: A Unified Visual Generator with Interleaved OmniModal Context. *arXiv preprint* *arXiv:2601.02358*, 2026. 6, 8, 21

\[12\] Yinan Chen, Jiangning Zhang, Teng Hu, Yuxiang Zeng, Zhucun Xue, Qingdong He, Chengjie Wang, Yong Liu, Xiaobin Hu, and Shuicheng Yan. IVEBench: Modern Benchmark Suite for Instruction-Guided Video Editing Assessment. In *International Conference on Learning Representa-* *tions*, 2026. 8, 18, 20

\[13\] Jiaxin Cheng, Tianjun Xiao, and Tong He. Consistent Video-to-Video Transfer Using Synthetic Dataset. In *In-* *ternational Conference on Learning Representations*, pages 16867–16879, 2024. 2, 8, 15, 19

\[14\] Nathaniel Cohen, Vladimir Kulikov, Matan Kleiner, Inbar Huberman-Spiegelglas, and Tomer Michaeli. Slicedit: Zero- Shot Video Editing With Text-to-Image Diffusion Models Using Spatio-Temporal Slices. In *Proceedings of the 41st* *International Conference on Machine Learning*, pages 9109– 9137. PMLR, 2024. 8

\[15\] Yuren Cong, Mengmeng Xu, Christian Simon, Shoufa Chen, Jiawei Ren, Yanping Xie, Juan-Manuel Perez-Rua, Bodo

Rosenhahn, Tao Xiang, and Sen He. FLATTEN: optical FLow-guided ATTENtion for consistent text-to-video editing. In *International Conference on Learning Representa-* *tions*, pages 52086–52106, 2024. 8

\[16\] Decart AI Team. Lucy Edit: Open-Weight Text- Guided Video Editing. Technical report, 2025, https: / / d2drjpuinn46lb . cloudfront . net / Lucy \_ Edit\_\_High\_Fidelity\_Text\_Guided\_Video\_ Editing.pdf. 6, 19

\[17\] Chaorui Deng, Deyao Zhu, Kunchang Li, Chenhui Gou, Feng Li, Zeyu Wang, Shu Zhong, Weihao Yu, Xiaonan Nie, Ziang Song, Guang Shi, and Haoqi Fan. Emerging Properties in Unified Multimodal Pretraining. *arXiv preprint* *arXiv:2505.14683*, 2025. 2

\[18\] Ye Fang, Zeyi Sun, Shangzhan Zhang, Tong Wu, Yinghao Xu, Pan Zhang, Jiaqi Wang, Gordon Wetzstein, and Dahua Lin. RelightVid: Temporal-Consistent Diffusion Model for Video Relighting. *arXiv preprint arXiv:2501.16330*, 2025.

\[19\] Zhen Fang, Wenxuan Huang, Yu Zeng, Yiming Zhao, Shuang Chen, Kaituo Feng, Yunlong Lin, Lin Chen, Ze-

hui Chen, Shaosheng Cao, and Feng Zhao. Flow-OPD: On-Policy Distillation for Flow Matching Models. *arXiv* *preprint arXiv:2605.08063*, 2026. 9

\[20\] Gemini Team. Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and *arXiv preprint* Next Generation Agentic Capabilities. *arXiv:2507.06261*, 2025. 5

\[21\] Michal Geyer, Omer Bar Tal, Shai Bagon, and Tali Dekel. TokenFlow: Consistent Diffusion Features for Consistent Video Editing. In *International Conference on Learning* *Representations*, pages 1608–1620, 2024. 8

\[22\] Yuxian Gu, Li Dong, Furu Wei, and Minlie Huang. MiniLLM: Knowledge Distillation of Large Language Models. In *The Twelfth International Conference on Learning* *Representations*, 2024. 3

\[23\] Yoav HaCohen, Nisan Chiprut, Benny Brazowski, Daniel Shalem, Dudu Moshe, Eitan Richardson, Eran Levin, Guy Shiran, Nir Zabari, Ori Gordon, Poriya Panet, Sapir Weissbuch, Victor Kulikov, Yaki Bitterman, Zeev Melumian, and Ofir Bibi. LTX-Video: Realtime Video Latent Diffusion. *arXiv preprint arXiv:2501.00103*, 2024. 8

\[24\] Haoyang He, Jie Wang, Jiangning Zhang, Zhucun Xue, Xingyuan Bu, Qiangpeng Yang, Shilei Wen, and Lei Xie. OpenVE-3M: A Large-Scale High-Quality Dataset for Instruction-Guided Video Editing. In *Computer Vision –* *ECCV 2026*, pages 607–623. Springer Nature Switzerland, 2026. 2, 4, 5, 6, 8, 15, 17, 20, 21

\[25\] Amir Hertz, Ron Mokady, Jay Tenenbaum, Kfir Aberman, Yael Pritch, and Daniel Cohen-Or. Prompt-to-Prompt Image Editing with Cross-Attention Control. In *The Eleventh In-* *ternational Conference on Learning Representations, ICLR* *2023, Kigali, Rwanda, May 1-5, 2023*. OpenReview.net, 2023. 8

\[26\] Jonathan Ho and Tim Salimans. Classifier-Free Diffusion Guidance. In *NeurIPS 2021 Workshop on Deep Generative* *Models and Downstream Applications*, 2021. 4

\[27\] Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen- Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. LoRA: Low-Rank Adaptation of Large Language Models. In *The Tenth International Conference on Learning Repre-* *sentations, ICLR 2022, Virtual Event, April 25-29, 2022*. OpenReview.net, 2022. 4

\[28\] Jiahao Hu, Tianxiong Zhong, Xuebo Wang, Boyuan Jiang, Xingye Tian, Fei Yang, Pengfei Wan, and Di Zhang. VIVID- 10M: A Dataset and Baseline for Versatile and Interactive *arXiv preprint arXiv:2411.15260*, Video Local Editing. 2024. 2, 8

\[29\] Xiaohu Huang, Haoyang He, Hao Zhou, Qiangpeng Yang, Shilei Wen, and Kai Han. JoVA: Unified Multimodal Learning for Joint Video-Audio Generation and Editing. In *Euro-* *pean Conference on Computer Vision (ECCV)*, pages 346– 365, 2026. 8

\[30\] Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, Yaohui Wang, Xinyuan Chen, Limin Wang, Dahua Lin, Yu Qiao, and Ziwei Liu. VBench: Comprehensive Benchmark Suite for Video Generative Models.

In *Proceedings of the IEEE/CVF Conference on Computer*

*Vision and Pattern Recognition*, pages 21807–21818, 2024.

5, 8

\[31\] Hyeonho Jeong and Jong Chul YE. Ground-A-Video: Zero-shot Grounded Video Editing using Text-to-image Diffusion Models. In *International Conference on Learning Represen-* *tations*, pages 45012–45039, 2024. 8

\[32\] Bingqing Jiang, Li Luo, Zichao Yu, Yujin Han, Zhaolong Su, and Difan Zou. From Static to Dynamic: On- Policy Distillation from Image to Video Diffusion Models, arXiv:2609.34371, 2026. 15

\[33\] Zeyinzi Jiang, Zhen Han, Chaojie Mao, Jingfeng Zhang, Yulin Pan, and Yu Liu. VACE: All-in-One Video Creation and Editing. In *Proceedings of the IEEE/CVF In-* *ternational Conference on Computer Vision (ICCV)*, pages 17191–17202, 2025. 6, 8, 19

\[34\] Xuan Ju, Tianyu Wang, Yuqian Zhou, He Zhang, Qing Liu, Cherry Zhao, Zhifei Zhang, Yijun Li, Yuanhao Cai, Shaoteng Liu, et al. EditVerse: Unifying image and video editing and generation with in-context learning. In *Inter-* *national Conference on Learning Representations*, pages 137234–137255, 2026. 8

\[35\] Ozgur Kara, Bariscan Kurtkaya, Hidir Yesiltepe, James M. Rehg, and Pinar Yanardag. RAVE: Randomized Noise Shuffling for Fast and Consistent Video Editing with Diffusion Models. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 6507–6516, 2024. 8

\[36\] Levon Khachatryan, Andranik Movsisyan, Vahram Tadevosyan, Roberto Henschel, Zhangyang Wang, Shant Navasardyan, and Humphrey Shi. Text2Video-Zero: Textto-Image Diffusion Models are Zero-Shot Video Generators. In *Proceedings of the IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pages 15954–15964, 2023. 8

\[37\] Diederik P. Kingma and Max Welling. Auto-Encoding Variational Bayes. In *International Conference on Learning* *Representations*, 2014. 2, 3

\[38\] Weijie Kong, Qi Tian, Zijian Zhang, Rox Min, Zuozhuo Dai, Jin Zhou, Jiangfeng Xiong, Xin Li, Bo Wu, Jianwei Zhang, Kathrina Wu, Qin Lin, Junkun Yuan, Yanxin Long, Aladdin Wang, Andong Wang, Changlin Li, Duojun Huang, Fang Yang, Hao Tan, Hongmei Wang, Jacob Song, Jiawang Bai, Jianbing Wu, Jinbao Xue, Joey Wang, Kai Wang, Mengyang Liu, Pengyu Li, Shuai Li, Weiyan Wang, Wenqing Yu, Xinchi Deng, Yang Li, Yi Chen, Yutao Cui, Yuanbo Peng, Zhentao Yu, Zhiyu He, Zhiyong Xu, Zixiang Zhou, Zunnan Xu, Yangyu Tao, Qinglin Lu, Songtao Liu, Dax Zhou, Hongfa Wang, Yong Yang, Di Wang, Yuhong Liu, Jie Jiang, and Caesar Zhong. HunyuanVideo: A Systematic Framework For Large Video Generative Models. *arXiv* *preprint arXiv:2412.03603*, 2024. 8

\[39\] Max Ku, Dongfu Jiang, Cong Wei, Xiang Yue, and Wenhu Chen. VIEScore: Towards Explainable Metrics for Conditional Image Synthesis Evaluation. In *Proceedings of the* *62nd Annual Meeting of the Association for Computational* *Linguistics (Volume 1: Long Papers)*, pages 12268–12290, Bangkok, Thailand, 2024. Association for Computational Linguistics. 21

\[40\] Max Ku, Cong Wei, Weiming Ren, Huan Yang, and Wenhu Chen. AnyV2V: A Tuning-Free Framework For Any Videoto-Video Editing Tasks. *Trans. Mach. Learn. Res.*, 2024, 2024. 15, 19

\[41\] Nupur Kumari, Sheng-Yu Wang, Cherry Zhao, Yotam Nitzan, Yuheng Li, Krishna Kumar Singh, Richard Zhang, Eli Shechtman, Jun-Yan Zhu, and Xun Huang. Learning an Image Editing Model without Image Editing Pairs. In *In-* *ternational Conference on Learning Representations*, pages 111234–111265, 2026. 15

\[42\] Guojun Lei, Hong Li, Hongbing Yang, Lixue Gong, Chi Wang, and Zheng Dong. EditDistill: Is It Possible to Guide Video Editing with Image Editing? *arXiv preprint* *arXiv:2610.34303*, 2026. 8

\[43\] Bingnan Li, Haozhe Wang, Haozhong Xiong, Fangtai Wu, Jinpeng Yu, Yang Shi, Jiaming Liu, and Ruihua Huang. Rethinking Classifier-Free Guidance in On-Policy Diffusion Distillation. *arXiv preprint arXiv:2607.24731*, 2026. 9

\[44\] Quanhao Li, Junqiu Yu, Kaixun Jiang, Yujie Wei, Zhen Xing, Pandeng Li, Ruihang Chu, Shiwei Zhang, Yu Liu, and Zuxuan Wu. DiffusionOPD: A Unified Perspective of On-Policy Distillation in Diffusion Models. *arXiv preprint* *arXiv:2605.15055*, 2026. 7, 9

\[45\] Tianhong Li and Kaiming He. Back to Basics: Let De- In *Proceedings of* noising Generative Models Denoise. *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 36115–36125, 2026. 20

\[46\] Xirui Li, Chao Ma, Xiaokang Yang, and Ming-Hsuan Yang. VidToMe: Video Token Merging for Zero-Shot Video Editing. In *Proceedings of the IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition (CVPR)*, pages 7486– 7495, 2024. 8

\[47\] Sen Liang, Cong Wang, Zhentao Yu, Fengbin Guan, Zhengguang Zhou, Teng Hu, Youliang Zhang, Yuan Zhou, Xin Li, Qinglin Lu, and Zhibo Chen. Goku: A Million-Scale Uni-versal Dataset and Benchmark for Instruction-Based Video

Editing. In *Computer Vision – ECCV 2026*, pages 191–208. Springer Nature Switzerland, 2026. 16, 20

\[48\] Xinyao Liao, Xianfang Zeng, Ziye Song, Zhoujie Fu, Gang Yu, and Guosheng Lin. In-Context Learning with Unpaired Clips for Instruction-based Video Editing. *arXiv preprint* *arXiv:2510.14648*, 2025. 6, 8, 19

\[49\] Yiqi Lin, Guoqiang Liang, Ziyun Zeng, Zechen Bai, Yanzhe Chen, and Mike Zheng Shou. Kiwi-Edit: Versatile Video *arXiv* Editing via Instruction and Reference Guidance. *preprint arXiv:2603.02175*, 2026. 4, 6, 8, 21

\[50\] Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow Matching for Generative Modeling. In *The Eleventh International Conference on* *Learning Representations*, 2023. 3

\[51\] Qi Liu, Gang Yue, Mingyu Yin, Lisai Zhang, Yidi Wu, Yaole Wang, Yaohui Wang, Chang Yao, Jingyuan Chen, and Lin Ma. TIDE: Task-Isolated Diffusion for Unified Video Editing and Generation. *arXiv preprint arXiv:2606.08260*, 2026. 8

\[52\] Shaoteng Liu, Yuechen Zhang, Wenbo Li, Zhe Lin, and Jiaya Jia. Video-P2P: Video Editing with Cross-attention

Control. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 8599–8608, 2024. 8

\[53\] Shiyu Liu, Yucheng Han, Peng Xing, Fukun Yin, Rui Wang, Wei Cheng, Jiaqi Liao, Yingming Wang, Honghao Fu, Chunrui Han, Guopeng Li, Yuang Peng, Quan Sun, Jingwei Wu, Yan Cai, Zheng Ge, Ranchen Ming, Lei Xia, Xianfang Zeng, Yibo Zhu, Binxing Jiao, Xiangyu Zhang, Gang Yu, and Daxin Jiang. Step1X-Edit: A Practical Framework for General Image Editing. *arXiv preprint arXiv:2504.17761*, 2025.

\[54\] Xingchao Liu, Chengyue Gong, and qiang liu. Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow. In *The Eleventh International Conference* *on Learning Representations*, 2023. 3

\[55\] Jinjie Mai, Chaoyang Wang, Gordon Guocheng Qian, Willi Menapace, Sergey Tulyakov, Bernard Ghanem, Peter Wonka, and Ashkan Mirzaei. EasyV2V: A High-quality Instructionbased Video Editing Framework. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 30435–30445, 2026. 8

\[56\] Ron Mokady, Amir Hertz, Kfir Aberman, Yael Pritch, and Daniel Cohen-Or. NULL-Text Inversion for Editing Real Images Using Guided Diffusion Models. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 6038–6047, 2023. 8

\[57\] Chong Mou, Qichao Sun, Yanze Wu, Pengze Zhang, Xinghui Li, Fulong Ye, Songtao Zhao, and Qian He. InstructX: Towards Unified Visual Editing with MLLM Guidance. *arXiv preprint arXiv:2510.08485*, 2025. 8

\[58\] OpenAI. Introducing 4o Image Generation. https:// `openai.com/index/introducing-4o-image-` generation/, 2025. 2

\[59\] Hao Ouyang, Qiuyu Wang, Yuxi Xiao, Qingyan Bai, Juntao Zhang, Kecheng Zheng, Xiaowei Zhou, Qifeng Chen, and Yujun Shen. CoDeF: Content Deformation Fields for

Temporally Consistent Video Processing. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 8089–8099, 2024. 8

\[60\] Wenqi Ouyang, Yi Dong, Lei Yang, Jianlou Si, and Xingang Pan. I2VEdit: First-Frame-Guided Video Editing via Image-to-Video Diffusion Models. In *SIGGRAPH Asia 2024* *Conference Papers*, page 1–11. ACM, 2024. 8, 15

\[61\] Kaihang Pan, Qi Tian, Jianwei Zhang, Weijie Kong, Jiangfeng Xiong, Yanxin Long, Shixue Zhang, Haiyi Qiu, Tan Wang, Zheqi Lv, Shuyuan Tu, Yue Wu, Liefeng Bo, Siliang Tang, and Zhao Zhong. OmniWeaving: Towards Unified Video Generation with Free-form Composition and Reasoning. *arXiv preprint arXiv:2603.24458*, 2026. 8

\[62\] Tianlin Pan, Jiayi Dai, Chenpu Yuan, Zhengyao Lv, Binxin Yang, Hubery Yin, Chen Li, Jing Lyu, Caifeng Shan, and Chenyang Si. NOVA: Sparse Control, Dense Synthesis for Pair-Free Video Editing. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 1917–1927, 2026. 2, 8, 15, 16

\[63\] Foivos Paraperas Papantoniou, Panagiotis P. Filntisis, Petros Maragos, and Anastasios Roussos. Neural Emotion Director:

Speech-Preserving Semantic Control of Facial Expressions in ”In-the-Wild” Videos. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 18781–18790, 2022. 2

\[64\] William Peebles and Saining Xie. Scalable Diffusion Models with Transformers. In *Proceedings of the IEEE/CVF* *International Conference on Computer Vision (ICCV)*, pages 4195–4205, 2023. 2

\[65\] Chenyang QI, Xiaodong Cun, Yong Zhang, Chenyang Lei, Xintao Wang, Ying Shan, and Qifeng Chen. FateZero: Fusing Attentions for Zero-shot Text-based Video Editing. In *Proceedings of the IEEE/CVF International Conference on* *Computer Vision (ICCV)*, pages 15932–15942, 2023. 8

\[66\] Leigang Qu, Feng Cheng, Ziyan Yang, Bangbang Yang, Zhaoyang Huang, Wei Chow, Yicong Li, Wenjie Wang, Tat-Seng Chua, and Yan Zeng. VINCIE-NExT: Unlocking Video Editing from Images via In-Context Modeling. *arXiv* *preprint arXiv:2610.12104*, 2026. 8

\[67\] Qwen Team. Qwen3.5: Towards Native Multimodal Agents, 2026, `https://qwen.ai/blog?id=qwen3.5`. 17, 20

\[68\] Naina Raisinghani. Introducing Nano Banana Pro. `https://blog.google/innovation-and-ai/` `products/nano-banana-pro/`, 2025. 2

\[69\] Zhefan Rao, Bin Zou, Haoxuan Che, Xuanhua He, Chong Hou Choi, Yanheng Li, Rui Liu, and Qifeng Chen. InsEdit: Towards Instruction-based Visual Editing via Data- Efficient Video Diffusion Models Adaptation. *arXiv preprint* *arXiv:2604.08646*, 2026. 8

\[70\] Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. High-Resolution Image Synthesis With Latent Diffusion Models. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 10684–10695, 2022. 3

\[71\] Stephane Ross, Geoffrey Gordon, and Drew Bagnell. A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning. In *Proceedings of the Four-*

*teenth International Conference on Artificial Intelligence* *and Statistics*, pages 627–635, Fort Lauderdale, FL, USA, 2011. PMLR. 9

\[72\] Seyedmorteza Sadat, Otmar Hilliges, and Romann Weber. Eliminating Oversaturation and Artifacts of High Guidance Scales in Diffusion Models. In *International Conference on* *Learning Representations*, pages 84127–84153, 2025. 16

\[73\] Team Seedream, :, Yunpeng Chen, Yu Gao, Lixue Gong, Meng Guo, Qiushan Guo, Zhiyao Guo, Xiaoxia Hou, Weilin Huang, Yixuan Huang, Xiaowen Jian, Huafeng Kuang, Zhichao Lai, Fanshi Li, Liang Li, Xiaochen Lian, Chao Liao, Liyang Liu, Wei Liu, Yanzuo Lu, Zhengxiong Luo, Tongtong Ou, Guang Shi, Yichun Shi, Shiqi Sun, Yu Tian, Zhi Tian, Peng Wang, Rui Wang, Xun Wang, Ye Wang, Guofeng Wu, Jie Wu, Wenxu Wu, Yonghui Wu, Xin Xia, Xuefeng Xiao, Shuang Xu, Xin Yan, Ceyuan Yang, Jianchao Yang, Zhonghua Zhai, Chenlin Zhang, Heng Zhang, Qi Zhang, Xinyu Zhang, Yuwei Zhang, Shijia Zhao, Wenliang Zhao, and Wenjia Zhu. Seedream 4.0: Toward Nextgeneration Multimodal Image Generation. *arXiv preprint* *arXiv:2509.20427*, 2025. 2

\[74\] Wonyong Seo, Jaeho Moon, Jaehyup Lee, Soo Ye Kim, and Munchurl Kim. PropFly: Learning to Propagate via On-the-Fly Supervision from Pre-trained Video Diffusion Models. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 43228–43238, 2026. 8

\[75\] Enis Simsar, Alessio Tonioni, Yongqin Xian, Thomas Hofmann, and Federico Tombari. UIP2P: Unsupervised Instruction-based Image Editing via Edit Reversibility Constraint. In *Proceedings of the IEEE/CVF International Con-* *ference on Computer Vision (ICCV)*, pages 18895–18905, 2025. 15

\[76\] Uriel Singer, Amit Zohar, Yuval Kirstain, Shelly Sheynin, Adam Polyak, Devi Parikh, and Yaniv Taigman. Video Editing via Factorized Diffusion Distillation. In *Computer Vision* *– ECCV 2024*, pages 450–466. Springer Nature Switzerland, 2024. 9, 15

\[77\] Lin Song, Wenbo Li, Guoqing Ma, Wei Tang, Bo Wang, Yuan Zhang, Yijun Yang, Yicheng Xiao, Jianhui Liu, Yanbing Zhang, Guohui Zhang, Wenhu Zhang, Hang Xu, Nan Jiang, Xin Han, Haoze Sun, Maoquan Zhang, Haoyang Huang, and Nan Duan. JoyAI-Image: Awaking Spatial Intelligence in Unified Multimodal Understanding and Generation. *arXiv preprint arXiv:2605.04128*, 2026. 2, 3, 4,

\[78\] Zhiyu Tan, Hao Yang, Luozheng Qin, Jia Gong, Mengping Yang, and Hao Li. Omni-Video: Democratizing Uni-fied Video Understanding and Generation. *arXiv preprint* *arXiv:2507.06119*, 2025. 8, 19

\[79\] Bernini Team, Chenchen Liu, Junyi Chen, Lei Li, Lu Chi, Mingzhen Sun, Zhuoying Li, Yi Fu, Ruoyu Guo, Yiheng Wu, Ge Bai, and Zehuan Yuan. Bernini: Latent Semantic Planning for Video Diffusion. *arXiv preprint arXiv:2605.22344*, 2026. 2, 4, 6, 8, 16

\[80\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren

Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang, Zhen Han, Zhi-Fan Wu, and Ziyu Liu. Wan: Open and Advanced Large-Scale Video Generative Models. *arXiv preprint arXiv:2503.20314*, 2025. 3, 4, 8, 16

\[81\] Yoad Tewel, Yuval Atzmon, Gal Chechik, and Lior Wolf. Unpaired Visual Editing with Self-Consistent Flow Matching. In *Proceedings of the 43rd International Conference on* *Machine Learning*, pages 120203–120221. PMLR, 2026. 15

\[82\] vrgamedevgirl84. Wan14BT2VFusioniX. Hugging Face,

huggingface.co/vrgamedevgirl84, 2025. 16

\[83\] Wan Team. Wan2.2. Official model repository, 2025, `https://github.com/Wan-Video/Wan2.2`. 3

\[84\] Feng Wang, Zijie Li, Ceyuan Yang, Alan Yuille, and Peng Wang. Transforming Image Editors into Video Editors, arXiv:2610.11037, 2026. 18, 19

\[85\] Jiangshan Wang, Yue Ma, Jiayi Guo, Yicheng Xiao, Gao Huang, and Xiu Li. COVE: Unleashing the Diffusion Feature Correspondence for Consistent Video Editing. In *Ad-* *vances in Neural Information Processing Systems*, pages 96541–96565. Curran Associates, Inc., 2024. 8

\[86\] Weicheng Wang, Zhicheng Zhang, Zhongqi Zhang, Juncheng Zhou, Yongjie Zhu, Wenyu Qin, Meng Wang, Pengfei Wan, and Jufeng Yang. LIVE: Leveraging Image Manipulation Priors for Instruction-based Video Editing. *arXiv preprint arXiv:2604.17021*, 2026. 8

\[87\] Cong Wei, Zheyang Xiong, Weiming Ren, Xeron Du, Ge Zhang, and Wenhu Chen. OmniEdit: Building Image Editing Generalist Models Through Specialist Supervision. In *In-* *ternational Conference on Learning Representations*, pages 259–271, 2025. 2, 8

\[88\] Cong Wei, Quande Liu, Zixuan Ye, Qiulin Wang, Xintao WANG, Pengfei Wan, Kun Gai, and Wenhu Chen. UniVideo: Unified Understanding, Generation, and Editing for Videos. In *International Conference on Learning Representations*, pages 113905–113933, 2026. 8

\[89\] Chenfei Wu, Jiahao Li, Jingren Zhou, Junyang Lin, Kaiyuan Gao, Kun Yan, Sheng ming Yin, Shuai Bai, Xiao Xu, Yilei Chen, Yuxiang Chen, Zecheng Tang, Zekai Zhang, Zhengyi Wang, An Yang, Bowen Yu, Chen Cheng, Dayiheng Liu, Deqing Li, Hang Zhang, Hao Meng, Hu Wei, Jingyuan Ni, Kai Chen, Kuan Cao, Liang Peng, Lin Qu, Minggang Wu, Peng Wang, Shuting Yu, Tingkun Wen, Wensen Feng, Xiaoxiao Xu, Yi Wang, Yichang Zhang, Yongqiang Zhu, Yujia Wu, Yuxuan Cai, and Zenan Liu. Qwen-Image Technical Report. *arXiv preprint arXiv:2508.02324*, 2025. 2, 3

\[90\] Jianzong Wu, Hao Lian, Jiongfan Yang, Dachao Hao, Ye Tian, Yunhai Tong, Jingyuan Zhu, Biaolong Chen, Qiaosong Qi, Aixi Zhang, Wanggui He, Mushui Liu, Jinlong Liu, Pipei

Huang, and Hao Jiang. LoomVideo: Unifying Multimodal Inputs into Video Generation and Editing. *arXiv preprint* *arXiv:2606.06042*, 2026. 6, 7, 8, 21

\[91\] Jiangtao Wu, Jiaming Wang, Yiwen He, Yuanxing Zhang, Shihao Li, Dunyuan Liu, Xuedong Zhao, Jialu Chen, Zekun Moore Wang, and Jiaheng Liu. CoVEBench: Can Video Editing Models Handle Complex Instructions? *arXiv* *preprint arXiv:2606.08415*, 2026. 20

\[92\] Jay Zhangjie Wu, Yixiao Ge, Xintao Wang, Stan Weixian Lei, Yuchao Gu, Yufei Shi, Wynne Hsu, Ying Shan, Xiaohu Qie, and Mike Zheng Shou. Tune-A-Video: One-Shot Tuning of Image Diffusion Models for Text-to-Video Generation. In *Proceedings of the IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pages 7623–7633, 2023. 8

\[93\] Yuhui Wu, Liyi Chen, Ruibin Li, Shihao Wang, Chenxi Xie, and Lei Zhang. InsViE-1M: Effective Instruction-based Video Editing with Elaborate Dataset Construction. In *Pro-* *ceedings of the IEEE/CVF International Conference on Com-* *puter Vision (ICCV)*, pages 16692–16701, 2025. 2, 8, 16

\[94\] Bin Xia, Jiyang Liu, Yuechen Zhang, Bohao Peng, Ruihang Chu, Yitong Wang, Xinglong Wu, Bei Yu, and Jiaya

Jia. DreamVE: Unified Instruction-based Image and Video Editing. *arXiv preprint arXiv:2508.06080*, 2025. 8 \[95\] Yicheng Xiao, Wenxun Dai, Xinran Qin, Lin Song, Maoquan Zhang, Hang Xu, Yukang Chen, Yitong Li, Guohui Zhang, Yuan Zhang, Xuying Zhang, Tommy Zhang, Jianlong Yuan, Peihao Li, Shuai Lu, Siming Fu, Chuyang Zhao, Xin Han, Jie Huang, Wenbo Li, Guoqing Ma, Wei Huang, Xiaojuan Qi, Haoyang Huang, and Nan Duan. JoyAI-Video- Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion. *arXiv preprint arXiv:2608.03974*, 2026. 6, 7, 21 \[96\] Jiayang Xu, Fan Zhuo, Majun Zhang, Changhao Pan, Zehan Wang, Siyu Chen, Xiaoda Yang, Tao Jin, and Zhou Zhao. ImVideoEdit: Image-learning Video Editing via 2D Spatial Difference Attention Blocks. *arXiv preprint* *arXiv:2604.07958*, 2026. 9, 15 \[97\] Shuai Yang, Yifan Zhou, Ziwei Liu, and Chen Change Loy. Rerender A Video: Zero-Shot Text-Guided Video-to-Video Translation. In *SIGGRAPH Asia 2023 Conference Papers*, page 1–11. ACM, 2023. 8 \[98\] Shuai Yang, Yifan Zhou, Ziwei Liu, and Chen Change Loy. FRESCO: Spatial-Temporal Correspondence for Zero-Shot Video Translation. In *Proceedings of the IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition (CVPR)*, pages 8703–8712, 2024. 8 \[99\] Xiangpeng Yang, Linchao Zhu, Hehe Fan, and Yi Yang. VideoGrain: Modulating Space-Time Attention for Multi- Grained Video Editing. In *International Conference on* *Learning Representations*, pages 30669–30687, 2025. 8

\[100\] Xiangpeng Yang, Ji Xie, Yiyuan Yang, Yue Ma, Yan Huang, Min Xu, and Qiang Wu. VideoCoF: Unified Video Editing with Temporal Reasoner. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 37940–37949, 2026. 2, 4, 6, 8, 16, 19

\[101\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, Ming Ding, Shiyu Huang, Jiazheng Xu, Yuanming Yang, Wenyi Hong, Xiaohan Zhang, Guanyu Feng, Da Yin, Yuxuan Zhang, Weihan

Wang, Yean Cheng, Xu Bin, Xiaotao Gu, Yuxiao Dong, and Jie Tang. CogVideoX: Text-to-Video Diffusion Models with An Expert Transformer. In *International Conference on* *Learning Representations*, pages 83048–83077, 2025. 8

\[102\] Yang Ye, Xianyi He, Zongjian Li, lin bin, Shenghai Yuan, Zhiyuan Yan, Bohan Hou, and Li Yuan. ImgEdit: A Unified Image Editing Dataset and Benchmark. In *Advances in* *Neural Information Processing Systems*. Curran Associates, Inc., 2025. 5

\[103\] Qifan Yu, Wei Chow, Zhongqi Yue, Kaihang Pan, Yang Wu, Xiaoyang Wan, Juncheng Li, Siliang Tang, Hanwang Zhang, and Yueting Zhuang. AnyEdit: Mastering Unified High-Quality Image Editing for Any Idea. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 26125–26135, 2025. 2, 8

\[104\] Ruonan Yu, Zhenxiong Tan, Zigeng Chen, Songhua Liu, and Xinchao Wang. ViFeEdit: A Video-Free Tuner *arXiv preprint* of Your Video Diffusion Transformer. *arXiv:2603.15478*, 2026. 9, 15

\[105\] Dingyun Zhang, Lixue Gong, and Wei Liu. FlowMimic: Mask-free Visual Editing and Generation with Pixel-

pair Warped Flow Field for Online Video Editing Data *arXiv preprint* Generation and Modality Mimicry. *arXiv:2607.18227*, 2026. 8

\[106\] Kai Zhang, Lingbo Mo, Wenhu Chen, Huan Sun, and Yu Su. MagicBrush: A Manually Annotated Dataset for Instruction- Guided Image Editing. In *Advances in Neural Information* *Processing Systems*, pages 31428–31449. Curran Associates, Inc., 2023. 2, 8

\[107\] Lvmin Zhang, Anyi Rao, and Maneesh Agrawala. Scaling In-the-Wild Training for Diffusion-based Illumination Harmonization and Editing by Imposing Consistent Light Transport. In *The Thirteenth International Conference on* *Learning Representations*, 2025. 2

\[108\] Xinyao Zhang, Wenkai Dong, Yuxin Song, Bo Fang, Qi Zhang, Jing Wang, Fan Chen, Hui Zhang, Haocheng Feng, Yu Lu, Hang Zhou, Chun Yuan, and Jingdong Wang. SAMA: Factorized Semantic Anchoring and Motion Alignment for Instruction-Guided Video Editing. In *Computer Vision –* *ECCV 2026*, pages 228–246. Springer Nature Switzerland, 2026. 4, 8

\[109\] Yabo Zhang, Yuxiang Wei, Dongsheng jiang, XIAOPENG ZHANG, Wangmeng Zuo, and Qi Tian. ControlVideo: Training-free Controllable Text-to-video Generation. In *In-* *ternational Conference on Learning Representations*, pages 54441–54461, 2024. 8

\[110\] Zechuan Zhang, Ji Xie, Yu Lu, Zongxin Yang, and Yi Yang. Enabling Instructional Image Editing with In-Context Generation in Large Scale Diffusion Transformer. In *Advances* *in Neural Information Processing Systems*, pages 139195– 139227. Curran Associates, Inc., 2025. 2

\[111\] Haozhe Zhao, Xiaojian Ma, Liang Chen, Shuzheng Si, Rujie Wu, Kaikai An, Peiyu Yu, Minjia Zhang, Qing Li, and Baobao Chang. UltraEdit: Instruction-based Fine-Grained Image Editing at Scale. In *Advances in Neural Information* *Processing Systems*, pages 3058–3093. Curran Associates, Inc., 2024. 2, 8

\[112\] Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan

Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, Hao Zhang, Joseph Gonzalez, and Ion Stoica. Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena. In *Advances in Neural Information Pro-* *cessing Systems*, pages 46595–46623. Curran Associates, Inc., 2023. 21

\[113\] Donghao Zhou, Haoyang He, Fan Zhang, Hao Yang, Guisheng Liu, Xin Gao, Zhongwei Wan, Xingyuan Bu, Jie Wang, Qiangpeng Yang, Shilei Wen, Chi-Wing Fu, and Pheng-Ann Heng. ThinkV2V: Unleashing the Reasoning Capability of MLLMs for Instruction-Guided Video Editing. *arXiv preprint arXiv:2609.38541*, 2026. 8

\[114\] Wei Zhou, Xiongwei Zhu, Zelin Xu, Bo Dong, Lixue Gong, Yongyuan Liang, Meng Chu, Leigang Qu, Lingdong Kong, Wei Liu, and Tat-Seng Chua. DanceOPD: On-Policy Generative Field Distillation. *arXiv preprint arXiv:2606.27377*, 2026. 7, 9

\[115\] Yujie Zhou, Jiazi Bu, Pengyang Ling, Pan Zhang, Tong Wu, Qidong Huang, Jinsong Li, Xiaoyi Dong, Yuhang Zang, Yuhang Cao, Anyi Rao, Jiaqi Wang, and Li Niu. Light-A- Video: Training-free Video Relighting via Progressive Light

Fusion. In *Proceedings of the IEEE/CVF International Con-* *ference on Computer Vision (ICCV)*, pages 13315–13325, 2025. 2

\[116\] Bojia Zi, Penghui Ruan, Marco Chen, Xianbiao Qi, Shaozhe Hao, Shihao Zhao, Youze Huang, Bin Liang, Rong Xiao, and Kam-Fai Wong. Señorita-2M: A High-Quality Instructionbased Dataset for General Video Editing by Video Specialists. In *Advances in Neural Information Processing Systems*. Curran Associates, Inc., 2025. 2, 8

**Improving and Expanding Video Editing Capabilities Without Videos**

Supplementary Material

## Appendix Contents

**A.** Discussion . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 15

**B.** Implementation Details . . . . . . . . . . . . . . . . . . . . . . . . 16

**C.** Training Data Construction . . . . . . . . . . . . . . . . . . . . . 17

**D.** Additional OpenVE-Bench Results . . . . . . . . . . . . . . . 18

**E.** Generalization to IVEBench . . . . . . . . . . . . . . . . . . . . 18

**F.** More Ablations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 19

**G.** OpenVE++ . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

**H.** User Study . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

**I.** Evaluation Details . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

**J.** Evaluation Prompts . . . . . . . . . . . . . . . . . . . . . . . . . . . 21

**K.** Additional VideoCoF Results . . . . . . . . . . . . . . . . . . . 23

## A. Discussion

**A.1. Relation to Other Work**

Three lines of work are closest to I2VT: video editors trained

from image pairs instead of videos, editors trained without

edited targets, and on-policy distillation from image models

into video models.

**Video Editing from Image Pairs.** ViFeEdit \[104\] and

ImVideoEdit \[96\] also learn video editing without video

data. Both build a new video editor from the text-to-video

model Wan2.1-T2V-1.3B by adding spatial attention mod-

ules, keeping the pretrained 3D attention frozen, and fine-

tuning on synthetic image-edit pairs treated as single-frame

videos, with edited targets rendered in advance by an image

editor. I2VT differs from them in three ways. First, instead

of building a new editor from a text-to-video model, **we**

**keep the architecture unchanged and strengthen existing**

**instruction-based video editors** with a LoRA. Second, **we**

**need no edited targets** because an existing frozen image

editor acts as the teacher and supervises the student’s own

denoising rollout at every step. Third, while both works

evaluate only appearance edits (style, replacement, color,

addition, and removal, plus relighting and background re-

placement in ImVideoEdit) on their own test sets, **we extend**

**editing to action, expression, and body-movement ed-**

**its**. Because these edits change how a subject moves across

frames, they demand strong temporal consistency, and we

show that the temporal quality of the edited videos stays on

par with that of the base editors (Tables 8 and 9). We do

not compare with ViFeEdit or ImVideoEdit directly, since

ImVideoEdit released no code and ViFeEdit released code

without trained weights.

**Editors Trained without Edited Targets.** EVE \[76\] also

trains a video editor without supervised video data, build-

ing it from a text-to-image model and distilling from two

adapters on that model, an image-editing adapter for per-

frame edits and a video-generation adapter for temporal

consistency. In contrast, we strengthen an existing video edi-

tor without changing its architecture, **using a single frozen**

**image editor and no second teacher**, and temporal qual-

ity still stays on par with the base editors. BYG \[81\] uses

no external teacher at all and trains flow-matching editors

without paired examples from the frozen base model’s own

instruction-following cues and cycle consistency, whereas

**our external image editor can also teach edits that the**

**base video editor does not yet make well**, such as edits that

change how a subject moves. UIP2P \[75\] and NP-Edit \[41\]

also train editors without edited targets, though they work

only on images.

**On-Policy Distillation from Image Models.** MILD \[32\]

improves text-to-video generation with image experts for

composition, aesthetics, and text rendering. Its student rolls

out whole videos, and the image experts supervise slices of

the video latents along that rollout. Because its image and

video models use different VAEs, MILD learns connectors

to map those slices into the image latent space, anchors the

transferred corrections to a frozen copy of the video model,

and adds an optical-flow motion reward. In contrast, I2VT

**rolls out single images**: our video editor role-plays as an

image editor and edits each source image as a one-frame

video, the same input the image editor receives. Since the

teacher and the students share a VAE latent space, we need

no connectors, and training renders no multi-frame videos.

**A.2. Constructing Paired Video Edits**

**Why Paired Video Edits Are Hard to Build.** An editing

pair needs a source video and a second video that differs

from it only in the requested edit. Such pairs almost never

occur naturally \[13, 62\], so existing datasets synthesize them

at a high cost \[2\] and mostly for appearance edits such as

addition, removal, replacement, and style \[7, 24\]. Motion

edits are harder still, because the target must change how a

subject moves while the rest of the scene, the camera, and

the timing follow the source.

**Editing One Frame and Regenerating the Video.** A com-

mon shortcut edits one frame with an image editor and lets an

image-to-video model generate the rest \[40, 60\]. These meth-

ods steer the image-to-video model with inverted source fea-

tures \[40\] or per-video motion LoRAs \[60\], and where this

guidance is weak, the model regenerates the motion instead

of keeping the source motion. Content that is not visible in

the first frame is hallucinated \[7\], the result drifts from the

source dynamics under camera or object motion \[62\], and the

quality of each pair is capped by the propagation model \[2\].

Goku \[47\] builds part of its *Subject Movement* data in this

way: an image editor moves the subject in the first frame,

and a video model generates the clip from it. For action

changes, the same video model generates both the source

and the target from two text descriptions, so the source is

itself synthetic, which transfers poorly to real videos \[93\].

Its filter discards about 88% of the generated samples, yet

the released targets still do not follow the source motion

(Figure S1). Asked to lower a waving hand, the target lowers

it and then freezes the person, and asked to turn the torso

by 20 degrees, it replaces the whole dance. I2VT builds

no video targets: the student learns from single images and

relies on the pretrained video editor for motion.

Source Goku target

Lower the person's left hand to their side, fully revealing their face and

upper body

Rotate the person's torso and head 20 degrees to their right, maintaining

the current hand pose

Figure S1. **Released Goku Subject Movement pairs.** Top: the

target lowers the hand, and the lips that move in the source stay

still in the target. Bottom: the target turns the torso and performs a

different dance.

## B. Implementation Details

**Algorithm S1** One training step of I2VT

1: Sample (Is, cimg, cvideo) from the source-only data

2: Encode Is as a one-frame source

4: **for down to do** vR k←θωR(xtk, tk, cvideo) on all generated frames vS k←θωS(xtk, tk, cvideo) on the edited frame x on the edited frame vT

![Equation 6](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-06.png)

5:

6:

7:

![Equation 7](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-07.png)

8:

9:

10: **end for**

11: Update the student LoRA with ∇θLI2VT, keeping the image editor ϕ frozen

**Bernini-R.** Bernini-R \[79\] adopts the Wan architec-

ture \[80\], including the Wan VAE and the UMT5 text

encoder. Bernini-R-1.3B follows Wan2.1-T2V-1.3B, and

Bernini-R-14B follows the two-expert layout of Wan2.2-

14B, which denoises high noise levels with one expert and

low noise levels with the other. To edit a video, Bernini-R

places the source and target latents in one token sequence

and gives the two segments different rotary position embed-

dings. It reads the instruction through cross-attention and

denoises only the target tokens. At inference, Bernini-R uses

adaptive projected guidance (APG) \[72\] with separate scales

for the source video (1.25), the image (4.5), and the text

(4.0).

**VideoCoF.** VideoCoF \[100\] adapts Wan2.1-T2V-14B \[80\]

with a LoRA for instruction-based editing without masks. It

arranges the source frames, a reasoning frame, and the edited

frames in one sequence along the temporal axis and reads

the instruction through cross-attention. The reasoning frame

marks the region to edit, so the model first predicts where to

edit and then generates the edited frames. Its rotary position

embeddings align the edited frames with the source frames in

time, which keeps the source motion and lets VideoCoF edit

videos longer than its training clips. Following its official

inference, VideoCoF samples in four steps with the FusionX

acceleration LoRA for Wan2.1-T2V-14B \[82\].

**Training VideoCoF with I2VT.** The student generates the

reasoning and edited frames together, but the loss supervises

only the edited frame. In the loss equations, states and

velocities therefore refer to the edited frame, whereas the

rollout advances all generated frames.

**Solver.** During each I2VT training step (Algorithm S1),

we use the Euler update with K = 10 denoising steps on a

normalized schedule 1 = tK \> · · · \> t0 = 0 and a rollout

time shift of 5 (Appendix F compares other rollout lengths

and time shifts). At inference, each editor instead uses its

official sampler and settings (Table S1).

**Teacher.** The teacher is JoyAI-Image-Edit \[77\], used

frozen and without modification. It receives the image-edit

instruction and the student’s edited-frame latents and returns

a velocity on those latents. For CFG, the teacher uses an

empty instruction and the video student uses its pretrained

negative prompt, while both retain the source conditioning.

When ωT \> 1, the teacher rescales its guided velocity to the

norm of its conditional velocity, as the JoyAI-Image-Edit

sampler does.

**Training Settings.** We train a LoRA on every linear layer

of each student’s DiT (Figure S2) and keep the backbone

frozen. Table S1 lists the settings, and ωR and ωS stay at

1 except where Section 4.2.1 varies them. For VideoCoF,

we initialize the editing LoRA from the official VideoCoF

LoRA and keep the acceleration LoRA frozen, so the base

and fine-tuned editors share it. Bernini-R-14B uses learning

rate 5 × 10−5. Joint training on I2VT-17K takes about 20

A100 GPU-hours for Bernini-R-1.3B on three GPUs and

Bernini-R-1.3B Bernini-R-14B VideoCoF

## Base editor

Weights Bernini-R-1.3B Bernini-R-14B Wan2.1-T2V-14B + LoRA

Edit types 7 OpenVE categories 7 OpenVE categories add, remove, swap, local style

**I2VT training**

LoRA rank / α 128 / 64 128 / 64 per expert 128 / 64

Learning rate

![Equation 8](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-08.png)

Effective batch 24 (joint: 48) 24 (joint: 48) 24 (joint: 48)

Rollout steps K 1–2† 1–2† 1 / 1 1 / 1 1 / 1

Loss velocity mse velocity mse velocity mse

Training steps

**Inference**

Sampler UniPC UniPC 4-step FusionX LoRA

Steps

Frames

Guidance APG APG none

Time shift

![Equation 9](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-09.png)

**Table S1. Editor and training settings.**†Both Bernini-R editors use ωT = 2 on actions and body movements and ωT = 1 on the OpenVE

pool, expressions, and relighting.

20–25 B300 GPU-hours for Bernini-R-14B and VideoCoF

on two GPUs. The I2VT-14B row in Table 3 uses one step-

200 checkpoint for every benchmark column, with APG

guidance 4, time shift 5, and seed 42 at inference.

**Two Instructions.** The image-edit instruction must de-

scribe an edit that makes sense for a single image, while the

video-edit instruction may mention temporal consistency.

Feeding the video-edit instruction to the teacher, or the

image-edit instruction to the student, puts one of the two

models outside the input distribution it was trained on.

## C. Training Data Construction

We build two training pools, the OpenVE pool and the

OpenVE++ pool (Table S2). Their union, I2VT-17K, trains

I2VT-1.3B, I2VT-14B, and I2VT-CoF in Table 3. Both pools

are *source-only*: a row holds one source frame, an image-

edit instruction for the teacher, and a video-edit instruction

for the student. Offline distillation and I2VT train on the

same source rows, and offline training additionally uses the

teacher edits described below. Figure S3 shows how we

build a new-task example.

**Source Frames.** Every source frame is the first frame of a

clip from OpenVE-3M \[24\], at the clip’s resolution (mostly

1280 × 720). The videos are distributed as a split archive,

so we take frames by streaming the archive and decoding

each clip’s first frame in memory. Before building a pool, we

place every clip already used by an earlier pool, by OpenVE-

Bench, or by OpenVE++ on an exclusion list. We use each

remaining clip at most once within a pool, so no source

appears under two instructions.

**OpenVE++ Pool.** The OpenVE++ pool covers the four

new task groups. We build its action, expression, and body-

Pool and subset Source images

**OpenVE pool** **6,026** *Global Style* 2,000 *Creative Edit* 1,326 *Background Change* 1,000 *Local Add* *Local Change* *Local Remove* *Subtitle Edit*

**OpenVE++ pool** **11,201** *Action Change* 4,351 *Expression Change* 2,955 *Body Movement* 1,305 *Scene Relighting* 2,590

**Total (I2VT-17K)** **17,227**

**Table S2. Training pools.** Each source image comes with an image-

edit and a video-edit instruction. Counts are from the released data.

movement data in four stages. (1) We extract frames from

clips not on the exclusion list. (2) A VLM (Qwen3.5-

27B \[67\]) describes each frame once, including the people

in shot and their pose, gaze, expression, and visible arms.

(3) A frame is eligible for an edit if it shows one person with

a visible face and upper body, does not already show the

edit, and contains what the edit needs, such as the arm to

be raised. (4) We assign frames to the edits with the fewest

eligible frames first to balance the pool. We state directions

in frame terms (“the arm on the left side of the frame”),

because “turn to the left” leaves open whose left is meant

and the teacher resolved it inconsistently. The data cover 15

action and expression edits and five body-movement edits.

We leave out turning to face the camera, for which only three

frames were eligible. The relighting data of the OpenVE++ pool (2,590 im-

+× gate

FFN

Linear → GELU → Linear

*t*

LayerNorm + modulation

+

Output projection

Cross-attention

Q norm & K norm

V

Text tokens

UMT5 features

Q projection

K / V projections

*N×*

LayerNorm

+× gate

Output projection

Self-attention

3D RoPE (Q, K)

V

Q norm & K norm

Q / K / V projections

modulation

LayerNorm + modulation

shift, scale from t

Video tokens

source + edited latents

Timestep t

frozen

LoRA (trainable), rank 128

Figure S2. **Transformer block of the student editors.** A rank-128

LoRA trains the linear layers marked with a flame. The block

repeats 30 times in Bernini-R-1.3B, 40 times per expert in Bernini-

R-14B, and 40 times in VideoCoF.

ages) ask for a scene light, such as window sunlight, or a

colored light, from one of up to ten directions, including

front and back light. Most of the 35 light types in the *Scene*

*Relighting* group of OpenVE++ also appear in training. For

most frames, the VLM first classifies the scene (indoor or

outdoor, whether a window, water, or street is in shot, and

the current light). We then assign only lights that are plausi-

ble for the scene and would change the image, so window

sunlight goes only to indoor scenes with a window. The

student’s instruction ends with a clause asking to preserve

the scene content, motion, and camera, whereas the teacher’s

instruction omits motion.

**OpenVE Pool.** The OpenVE pool takes 6,026 source

frames from the OpenVE-3M training split in seven cat-

egories (Table S2). For the six categories that the training

split covers, it keeps each clip’s original instruction as the

student’s video-edit instruction. The training split has no

*Creative Edit* category, so we build its 1,326 rows with the

same pipeline as the OpenVE++ pool: a VLM describes

each frame and proposes a creative edit that suits it, written

as separate instructions for the teacher and the student.

**Teacher Edits for Offline Distillation.** The teacher ren-

ders one edit per source image with 50 sampling steps and

guidance 2 for every offline baseline. We chose guidance 2

after rendering training frames at guidance 1, 2, and 5 with

the same 50 steps (Figure S4). At guidance 1, the teacher

can leave an edit undone, such as a requested frown or head

turn. At guidance 5, it over-edits by exaggerating expres-

sions, removing objects the instruction does not mention, or

moving the camera in background changes. Guidance 2 is

a compromise between these two failure modes and gives

stable edits, completing all three examples in Figure S4 with-

out these side effects. The teacher resizes its input to a fixed

aspect bucket and center-crops what does not fit, so we crop

the source to that bucket first and train the student against

the cropped source, which keeps source and target aligned.

## D. Additional OpenVE-Bench Results

Table S3 adds *Creative Edit* and *Subtitle Edit* to the five edit

types in Table 3 for the same checkpoints and reports the

mean over the seven categories.

Creative Subtitle 7-category

Model Edit Edit Overall

Bernini-R-1.3B 3.52 3.05 3.15

I2VT-1.3B 3.59 (+0.07) 3.05 (±0.00) 3.39 (+0.24)

Bernini-R-14B 3.58 3.13 3.34

I2VT-14B 3.61 (+0.03) 3.17 (+0.04) 3.53 (+0.19)

VideoCoF 2.32 2.67 2.35

I2VT-CoF 3.06 (+0.74) 3.02 (+0.35) 3.10 (+0.75)

**Table S3. Additional OpenVE-Bench results.** I2VT raises the

seven-category score of all three editors, and VideoCoF gains in

both added categories. Overall averages the seven categories.

## E. Generalization to IVEBench

We test whether the gains carry over to IVEBench \[12\],

whose clips, instructions, and metrics differ from those of

OpenVE-Bench. As in Section 4.4, we evaluate the jointly

trained I2VT-1.3B, I2VT-14B, and I2VT-CoF on its short-

video subset. **I2VT achieves state-of-the-art results on**

**IVEBench** (Table S4). On the short subset, I2VT-14B ranks

first overall and in instruction compliance among the editors

on the official leaderboard and AVE \[84\]. The overall score

averages video quality, instruction compliance, and fidelity,

so editors with weak compliance can still score close to the

top. Ditto, for example, scores 66.7 on IVEBench, close

to I2VT-1.3B (68.9), but 2.13 on OpenVE-Bench against

3.42 (Table 3). IVEBench computes video quality from four

temporal consistency metrics and a single-frame aesthetic

score (Table 9).

**Check the frame**

1

**Assign an edit**

2

## Source frame

A VLM (Qwen3.5-27B) describes

the frame once:

Frames go first to the

edits with the fewest

eligible frames.

person count pose

## first

visible body parts expression ...

**The frame is eligible for an edit**

**only if it**

eligible frames per edit

shows one person with a

visible face and upper body

Each source is used for

one edit.

does not already show the edit

## stand up

here:

first frame of a clip

from OpenVE-3M

contains what the edit needs

## Training example

no edited image or video

## Image instruction

frozen teacher

Make the visible person stand up while

preserving identity, clothing, background,

lighting, composition, and camera

viewpoint. Keep the camera unchanged.

## Video instruction

trainable student

Make the visible person stand up

throughout the video while preserving

identity, clothing, background, lighting,

motion, camera viewpoint, and temporal

consistency. Keep the camera unchanged.

source

Figure S3. **A new-task training example from I2VT-17K.** We check a source frame before assigning it a body-movement edit and then

pair it with instructions for the image and video editors.

## F. More Ablations

We report the five-category OpenVE-Bench score for the

following OpenVE-pool comparisons.

**F.1. Rollout Schedule**

Table S5 varies the number of rollout steps K and the rollout

time shift of Bernini-R-1.3B on the OpenVE pool, one at

a time from the default (K = 10, time shift 5). **Shorter**

**rollouts lower the score**: with 8 or 5 steps, Overall drops

from 3.48 to 3.33 or 3.39. A time shift of 3 scores slightly

higher (3.54), and a shift of 1 scores 3.36.

no edit

no edit

camera pulls back

over-edited

cup removed

Replace the background

with a snowy mountain

Make the visible person

Make the visible person

turn their head toward

frown

pass

the left side of the

frame

Figure S4. **Teacher guidance for offline distillation targets.**

JoyAI-Image-Edit edits training frames at guidance 1, 2, and 5.

Instructions are abridged.

Video Instruction Overall↑ Fidelity↑

Method Quality↑ Compliance↑

**71.5** **56.0**

I2VT-14B 78.4 80.3

Bernini-R-14B⋆ 71.0 78.7 53.7 80.3

AVE†\[84\] **82.1** 70.6 49.7 80.0

I2VT-1.3B 68.9 79.1 50.5 77.1 **83.5**

I2VT-CoF 68.2 80.6 40.5

Bernini-R-1.3B⋆ 67.4 79.3 42.8 80.2

Ditto \[2\] 66.7 78.1 49.1 73.0

InsV2V \[13\] 66.7 79.6 38.6 81.9 **82.1**

Lucy-Edit-Dev \[16\] 63.5 33.9 74.6

VACE \[33\] 62.6 79.8 25.4 82.6

ICVE \[48\] 60.3 71.3 45.4 64.4

Omni-Video \[78\] 58.7 78.2 43.6 54.1

AnyV2V \[40\] 57.7 72.7 41.7 58.6

VideoCoF⋆\[100\] 52.9 71.4 25.5 61.6

StableV2V 50.9 69.2 42.7 40.8

**Table S4. IVEBench short-subset leaderboard.** I2VT-14B ranks

first overall. Unmarked rows are from the official leaderboard, the

row marked † is from its paper, and we evaluate the rows marked ⋆

and our models. Scores ×100.

**F.2. Matching Losses**

We compare mse and cos losses on velocity predictions (v)

and predicted clean latents (x), using Bernini-R-1.3B on the

OpenVE pool with ωR = ωS = ωT = 1, and report the

five-category comparison in Table 7. Writing vS kand vT kfor the student and teacher velocities

Global Local Background Local Local Overall↑

Setting Style↑ Change↑ Change↑ Remove↑ Add↑

Base 3.27 4.01 2.94 2.88 2.41 3.10

Default **4.04** (+0.77) 4.21 (+0.20) **3.50** (+0.62) 2.61 (+0.20) 3.48 (+0.38) 3.03 (+0.09)

K = 8 3.91 (+0.64) 4.13 (+0.12) 2.98 (+0.04) 3.09 (+0.21) 2.52 (+0.11) 3.33 (+0.23)

K = 5 4.01 (+0.74) 4.01 (±0.00) 3.01 (+0.07) 3.39 (+0.51) 2.50 (+0.09) 3.39 (+0.29)

Shift 3 4.03 (+0.76) **4.33** (+0.32) **3.19** (+0.25) 3.48 (+0.60) **2.70** (+0.29) **3.54** (+0.44)

Shift 1 3.84 (+0.57) 4.16 (+0.15) 2.81 (−0.13) 3.42 (+0.54) 2.57 (+0.16) 3.36 (+0.26)

**Table S5. Ablation on the rollout schedule.** Shorter rollouts lower

the score, and a time shift of 3 scores slightly above the default of

5. Bernini-R-1.3B trained on the OpenVE pool.

in Equation (3), at the same rollout state xtk the student and

teacher predict clean latents as

![Equation 10](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-10.png)

## x

(S1)

x

![Equation 11](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-11.png)

We apply either distance below to the velocity pair

v or the clean-latent pairx

![Equation 12](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-12.png)

![Equation 13](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-13.png)

(S2)

![Equation 14](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-14.png)

Here N is the number of latent positions and C the channel

dimension, with losses averaged over rollout states as in

Equation (3). Because the two predictions share the state xtk, the clean-

latent difference equals −tk times the velocity difference. A

change of loss space thus effectively reweights the loss \[45\]:

the clean-latent mse is a reweighted form of the velocity

mse, with weight t2 kat step k. The comparison between v

and x therefore changes both the matched quantity and the

weighting across rollout steps.

## G. OpenVE++

OpenVE++ contains 207 clips in four groups: *Action Change*

(73 clips with head, gaze, and arm edits), *Expression Change*

(42), *Body Movement* (42), and *Scene Relighting* (50, with

35 light types and 10 directions, phrased differently from

the training data). Overall is the mean of the four group

means. The source clips come from OpenVE-3M videos

that no training pool uses, so OpenVE++ follows the CC BY-

NC 4.0 license of OpenVE-3M. For the action, expression,

and body-movement groups, a VLM checks that the first

frame suits the edit, and we check that the requested change

does not already appear later in the clip. For relighting,

Qwen3.5-27B \[67\] checks that the requested light would

visibly change the clip, that the clip is not already lit that

way, and that the light fits the scene. Finally, we check every

case of the four groups by hand. Figure S5 shows edits of

Bernini-R-1.3B on OpenVE++.

**Comparison with Other Benchmarks.** Table S6 com-

pares OpenVE++ with three recent benchmarks. *Single Edit*

means that each instruction asks for one edit, and *Open*

*Source* means that the test set is public. OpenVE++ will be

released with the paper. IVEBench \[12\] puts motion edits, in-

cluding six laughing or crying edits, into one *Subject Motion*

*Editing* category and has no lighting edits. CoVEBench \[91\]

covers expressions, actions, and lighting changes, but 583

of its 626 instructions combine several edits, so its marks in

Table S6 count only the 43 single-edit instructions. None of

its lighting edits specifies a light type and direction. Goku-

Bench \[47\] has a *Subject Movement* category without expres-

sion or lighting edits, and its test set has not been released.

OpenVE++ gives each of the four task groups its own cat-

egory and asks for one edit per instruction, so each group

score measures one ability.

## H. User Study

We run a user study to check whether people also prefer

I2VT edits over those of the base editors on OpenVE++. For

each of the four task groups, we select four OpenVE++ clips

and compare two pairs of editors from Table 3: Bernini-R-

1.3B with I2VT-1.3B, and Bernini-R-14B with I2VT-14B.

Each of 20 participants judges 16 pairs of edits, two clips per

task group for each editor pair. For every pair, a participant

chooses which edit is better overall or calls a tie, without

separate criteria. The participants are volunteers recruited

from the authors’ acquaintances, and we record only their

choices, with no names, contact details, or other personal

data. No IRB or equivalent body reviewed the study, since

it studies nothing about the participants themselves, and the

participants agreed to take part without a written consent

form. **Participants prefer I2VT over the base editor in every**

**task group at both sizes** (Table S7). I2VT-1.3B wins 68.1%

of its 160 judgments and loses 6.9%. Against the stronger

Bernini-R-14B, I2VT-14B wins 50.6% and loses 15.0%, and

more of its judgments end in a tie, most of all for body

movements (50.0%). This preference agrees in direction

with the Gemini 2.5 Pro scores on OpenVE++ in Table 3.

## I. Evaluation Details

We follow the OpenVE-Bench protocol \[24\], whose authors

report close agreement with human judgment. For each edit,

the Gemini judge receives the source video followed by the

edited video as two video-file inputs, with a category-specific

scoring prompt supplied as the system instruction. We up-

load the complete videos without local frame extraction and

leave the temperature at the API default for the Gemini 2.5

Pro runs.

CoVE- Goku-

IVEBench OpenVE++ Bench Bench

![Equation 15](assets/improving-and-expanding-video-editing-capabilities-without-videos-40ea4622/eq-15.png)

Action Change

Expression Change

Body Movement

Scene Relighting

Single Edit

Open Source

**Table S6. OpenVE++ and other video editing benchmarks.** ✓:

a dedicated category. ◦: a few cases in a broader category. ×: no

coverage.

Source Base I2VT Source Base I2VT Source Base I2VT

Source Base I2VT Source Base I2VT Source Base I2VT

Figure S5. **New abilities on OpenVE++** (Bernini-R-1.3B). Each example shows three frames of the source, the base editor, and the student

trained with I2VT. Asked to lower the woman’s head (top left), the base editor adds a cap, and asked to raise the man’s arm (top middle), it

adds another person’s arm.

I2VT-1.3B vs. Base I2VT-14B vs. Base

Win↑ Loss↓ Win↑ Loss↓

Task group Tie Tie

Action Change 72.5 20.0 7.5 50.0 30.0 20.0

Expression Change 60.0 27.5 12.5 62.5 22.5 15.0

Body Movement 62.5 37.5 0.0 35.0 50.0 15.0

Scene Relighting 77.5 15.0 7.5 55.0 35.0 10.0

All 68.1 25.0 6.9 50.6 34.4 15.0

**Table S7. User study on OpenVE++.** Participants prefer I2VT

over the base editor in every task group. Each cell is the percentage

of the 40 judgments (160 in the last row) in which I2VT wins, ties,

or loses.

The prompts, including those for OpenVE++ in Ap-

pendix J, rate instruction compliance, consistency with the

source, and visual quality from 1 to 5 \[39, 112\]. They pe-

nalize flickering and other temporal artifacts according to

the category-specific rubric, and instruct the evaluator not to

assign consistency or quality scores above instruction com-

pliance. We average the three ratings for each clip, then

average clip scores within each category and category means

for Overall. For comparisons with published editors, we report five

OpenVE-Bench categories: *Global Style*, *Local Change*,

*Background Change*, *Local Remove*, and *Local Add*, fol-

lowing the five-category comparison of prior work such as

Kiwi-Edit \[49\] and JoyAI-Video-Edit \[95\].

**Published OpenVE-Bench Scores.** For the unmarked

rows of existing editors in Table 3, we take VACE, OpenVE-

Edit, ICVE, Ditto, and Lucy-Edit scores from the OpenVE-

3M table “Quantitative Comparison on OpenVE-Bench with

Gemini 2.5 Pro” (Table 3 of arXiv v2) \[24\], and Kiwi-

Edit scores from Table 2 of Kiwi-Edit \[49\]. VInO scores

come from its Table 7 \[11\] and LoomVideo scores from

its OpenVE-Bench comparison \[90\]. We count VInO as

17B, its 13B HunyuanVideo generation backbone plus its

Qwen3-VL-4B encoder \[11\]. We map columns by category

name and recompute Overall as the mean of the five reported

categories. We evaluate the starred rows (Bernini-R-1.3B,

VideoCoF, Bernini-R-14B, and JoyAI-Video-Edit) with this

OpenVE-Bench protocol, running each with the default in-

ference settings of its official repository.

**OpenVE++ Scores from a Second Judge.** Table S8 lists

the Gemini 3.8 Flash scores from Table 3. We used the

same prompts (Section J) and aggregation for both judges.

OpenVE-Edit has no results on OpenVE++ because its

weights are unavailable. **The two judges give similar Overall rankings on**

**OpenVE++** (Table 3). Under Gemini 3.8 Flash, I2VT-CoF,

I2VT-14B, and I2VT-1.3B take the top three Overall scores

(4.01, 3.77, and 3.39), and each improves on its base editor

in all four task groups. Spearman’s ρ is 0.91 across the 14

editors with scores from both judges.

## J. Evaluation Prompts

OpenVE-Bench uses the scoring prompts released with

OpenVE-3M \[24\]. Below are the prompts for the four

OpenVE++ groups, written in the same three-axis format.

The placeholder {edit\_prompt} is replaced by the re-

quested editing instruction, and the source and edited videos

Scene Body Expression Action Relighting↑Overall↑

Model Movement↑ Change↑ Change↑

Bernini-R-1.3B 1.43 1.50 1.10 2.11 1.54

Lucy-Edit 1.34 1.51 1.04 2.07 1.49

Kiwi-Edit 1.11 1.97 1.00 2.43 1.63

LoomVideo (RL) 1.26 1.40 1.30 3.10 1.77

ICVE 1.24 1.56 1.07 1.98 1.46

VACE 1.10 1.36 1.00 2.77 1.56

Ditto 1.68 2.79 1.00 3.03 2.13

VideoCoF 1.11 1.12 1.00 1.41 1.16

Bernini-R-14B 2.57 1.31 2.47 2.84 2.30

JoyAI-Video-Edit 2.51 2.21 2.52 3.76 2.75

VInO 3.29 3.94 2.45 3.55 3.31

I2VT-1.3B 3.35 3.67 2.90 3.65 3.39 **3.67**

I2VT-14B 3.86 3.82 3.73 3.77 **4.07** **4.53** **4.27** **4.01**

I2VT-CoF 3.14

**Table S8. OpenVE++ scores from Gemini 3.8 Flash.** The three

I2VT models still score highest overall, and each improves on its

base editor in every task group.

are supplied in that order.

Prompt 1: Evaluation Prompt of Action Change

You are a data rater specializing in grading video edits that change a

visible person’s pose, gesture, facial expression, or gaze while preserv-

ing the camera.

**Instruction Compliance**

1. The requested action is absent, targets the wrong subject, changes

the camera, or makes an unrelated edit.

2. The requested action is weakly attempted, changes the wrong body

part/expression, or introduces camera movement.

3. The action is recognizable but inaccurate in direction, degree, limb,

expression, or consistency.

4. The requested action is correct with only minor pose, anatomy,

expression, or temporal inaccuracies.

5. The requested action is executed precisely and consistently while

keeping the camera unchanged.

**Visual Quality & Stability**

1. Severe artifacts, broken anatomy, unusable face/hands, flicker, or

major video corruption.

2. Obvious anatomical distortions, face damage, jitter, or distracting

artifacts.

3. Acceptable but with visible local artifacts, imperfect anatomy, or

temporal instability.

4. Clean and stable result with only minor artifacts.

5. Natural, clean, realistic, and temporally stable action edit.

**Consistency & Detail Fidelity**

1. Background, identity, clothing, camera viewpoint, or unrelated

objects are heavily changed.

2. Important unrelated details are changed or the person identity/cam-

era viewpoint is unstable.

3. Main content is preserved but with noticeable unintended changes.

4. Nearly all unrelated details and camera viewpoint are preserved.

5. Only the requested action changes; identity, clothing, background,

and camera viewpoint are perfectly preserved.

The second and third scores should not be higher than the first score.

**Example Response Format**

Brief reasoning: No more than 20 words.

Instruction Compliance: 1-5.

Visual Quality & Stability: 1-5.

Consistency & Detail Fidelity: 1-5.

Editing instruction is: {edit\_prompt}.

Below are the videos before and after editing:

Prompt 2: Evaluation Prompt of Expression Change

You are a data rater specializing in grading video edits that change

a visible person’s facial expression while leaving everything else,

including the head pose and the camera, unchanged.

**Instruction Compliance**

1. The face is unchanged, or it shows a different emotion than the one

asked for, or the edit lands on the wrong person.

2. The expression shifts but reads as the wrong emotion, appears on

part of the face only, or arrives with a head turn or camera move that

was not requested.

3. The requested emotion is recognizable but under- or over-played, in-

consistent between the mouth and the eyes, or unstable across frames.

4. The requested emotion is clearly present and read correctly from

both mouth and brow, with minor timing or intensity imperfections.

5. The requested emotion is unmistakable, coherent across mouth,

brow and eyes, and held steadily for the whole clip.

**Visual Quality & Stability**

1. The face is destroyed: melted features, doubled mouths, broken

teeth or eyes, or heavy flicker.

2. Obvious facial distortion, unstable features between frames, or

distracting artifacts around the mouth and eyes.

3. Acceptable but with visible local artifacts on the face or mild

frame-to-frame wobble.

4. Clean and stable, with only minor imperfections in fine facial detail.

5. Natural and photographic throughout, with skin, teeth and eyes

rendered convincingly and no flicker.

**Consistency & Detail Fidelity**

1. The person has been replaced, or hair, clothing, background or

camera viewpoint are heavily changed.

2. Identity drifts noticeably, or the head pose, framing or background

changes along with the expression.

3. The person remains recognizable but with unintended changes to

face shape, hair, or surroundings.

4. Identity, head pose, clothing, background and camera viewpoint are

nearly all preserved.

5. Only the expression changes; the same person, the same head pose,

the same clothing, background and camera viewpoint.

The second and third scores should not be higher than the first score.

**Example Response Format**

Brief reasoning: No more than 20 words.

Instruction Compliance: 1-5.

Visual Quality & Stability: 1-5.

Consistency & Detail Fidelity: 1-5.

Editing instruction is: {edit\_prompt}.

Below are the videos before and after editing:

Prompt 3: Evaluation Prompt of Body Movement

You are a data rater specializing in grading video edits that make a

visible person perform a whole-body movement – jumping, crouching,

standing up, sitting down, or turning to face the other way – while the

camera stays where it was.

**Instruction Compliance**

1. The person does not move, performs a different movement, or the

camera moves or cuts instead.

2. A movement is attempted but it is the wrong one, only partially

carried out, or achieved by zooming, panning or re-framing rather

than by the person moving.

3. The requested movement is recognizable but incomplete, in the

wrong direction, or the body does not follow through the way the

instruction implies.

4. The requested movement is carried out correctly with minor errors

in extent, timing, or balance.

5. The requested movement is performed fully and plausibly, with the

whole body following through, and the camera unchanged.

**Visual Quality & Stability**

1. Limbs detach, duplicate or melt; the body is unusable or the clip is

badly corrupted.

2. Obvious anatomical breakage during the movement, or heavy jitter

as the pose changes.

3. Acceptable but with visible distortion at the joints, feet or hands

while moving.

4. Clean and stable through the movement with only minor artifacts.

5. Anatomically sound and temporally smooth from start to finish.

**Consistency & Detail Fidelity**

1. The person is replaced, or the room, floor, furniture or camera

viewpoint are rebuilt around the movement.

2. Identity or surroundings change noticeably, or the framing shifts to

accommodate the new pose.

3. The scene survives but with unintended changes to clothing, nearby

objects, or the person’s proportions.

4. Identity, clothing, background and camera viewpoint are nearly all

preserved through the movement.

5. Only the person’s pose changes; identity, clothing, the surrounding

scene and the camera viewpoint are untouched.

The second and third scores should not be higher than the first score.

**Example Response Format**

Brief reasoning: No more than 20 words.

Instruction Compliance: 1-5.

Visual Quality & Stability: 1-5.

Consistency & Detail Fidelity: 1-5.

Editing instruction is: {edit\_prompt}.

Below are the videos before and after editing:

Prompt 4: Evaluation Prompt of Scene Relighting

You are a data rater specializing in grading video relighting edits. You

will be given two videos (before and after editing) and the editing

instruction.

**Instruction Compliance**

1. Lighting is unchanged, changed in the wrong direction/style, or the

edit is unrelated.

2. The requested lighting appears only weakly, in the wrong area, or

with major style mismatch.

3. The requested lighting is recognizable but incomplete, inconsistent,

or mixed with incorrect illumination.

4. The requested lighting is applied well with only minor intensity,

direction, or color inaccuracies.

5. The lighting exactly matches the requested style and direction while

preserving the original scene content.

**Visual Quality & Stability**

1. Severe flicker, artifacts, blown-out regions, or unusable video.

2. Distracting temporal instability, inconsistent shadows, or obvious

relighting artifacts.

3. Mostly stable but with visible lighting flicker, halos, or local

artifacts.

4. Stable and clean relighting with only minor artifacts.

5. Perfectly stable, natural illumination, shadows, and color across the

whole video.

**Consistency & Detail Fidelity**

1. Objects, identity, materials, motion, or camera viewpoint are heavily

changed.

2. Important scene details or geometry are changed while relighting.

3. Main content is preserved but with noticeable unintended changes.

4. Nearly all unrelated details, motion, and camera viewpoint are

preserved.

5. Only lighting changes; all scene content, motion, materials, and

camera viewpoint are perfectly preserved.

The second and third scores should not be higher than the first score.

**Example Response Format**

Brief reasoning: No more than 20 words.

Instruction Compliance: 1-5.

Visual Quality & Stability: 1-5.

Consistency & Detail Fidelity: 1-5.

Editing instruction is: {edit\_prompt}.

Below are the videos before and after editing:

## K. Additional VideoCoF Results

Figure S6 shows edits from I2VT-CoF on OpenVE-Bench

and OpenVE++.

Source

I2VT-CoF

Source

I2VT-CoF

Apply the Watercolor

animation style to this video

Apply the Sketch animation

style to this video

Source

I2VT-CoF

Source

I2VT-CoF

Replace the green muscle car with

Replace the man's black long-sleeve

shirt with a sharp dark grey business

a sleek metallic red muscle car

suit jacket

Source

I2VT-CoF

Source

I2VT-CoF

Make the visible person lift their head

Make the visible person look angry

to look upward

Source

I2VT-CoF

Source

I2VT-CoF

Transform the milk instantly

into a miniature ocean scene

Transform the walls into towering

bookshelves filled with colorful books

Source

I2VT-CoF

Source

I2VT-CoF

Remove the man with short, neatly

Transform the cat instantly into a

styled hair and dark sunglasses

mythical chimera with large golden

eagle wings

Source

I2VT-CoF

Source

I2VT-CoF

Make the visible person crouch down

Make the lighting a strong navy blue

glow from below

Figure S6. **I2VT-CoF on OpenVE-Bench and OpenVE++.** Each example shows three source frames (left) and the edited frames (right).

The bottom row shows one OpenVE++ edit from each new task group. Instructions are abridged.

## Footnotes

1Google will retire Gemini 2.5 Pro from its API on December 1, 2026, so we also report Gemini 3.8 Flash scores for future comparisons on OpenVE++. A dash marks an unavailable score.

2Fidelity measures similarity to the source. The IVEBench authors note that leaving edits incomplete can yield high fidelity; see their implementation discussion.
