---
title: "WeMM-Video: Pushing the Frontiers of Open-Source Omni-Modal Video Understanding"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.26409"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:34:06+00:00"
tags: []
---

# WeMM-Video: Pushing the Frontiers of Open-Source Omni-Modal Video Understanding

_Original: https://arxiv.org/pdf/2611.26409_

**Changli Tang1,2,\*, Jie Yang1,\*, Tianyi Wang1,\*,**†**, Lei Li1,\*, Daoze Zhang1,\*, Zijie Xin1,\***,

**Zhan Liu1,2, Li Li**1**, Jinchang Xu**1**, Fengyun Rao1,**‡**, Chao Zhang**2**, Jing LYU**1

## 1 WeChat Vision, Tencent Inc. 2 Tsinghua University

## Abstract

Video understanding, particularly with accompanying audio, remains a central challenge in multimodal intelligence. In this report, we introduce **WeMM-Video**, a family of Chinese-English bilingual omni-modal foundation models spanning 2B, 4B, 9B, and 35B-A3B variants. Centering on joint audio-visual perception and reasoning, WeMM-Video unifies text, image, audio, and video processing within a hybrid-thinking paradigm, seamlessly supporting both a non-thinking instruct mode for fast, direct responses and a thinking mode for explicit step-by-step reasoning. The models are trained on a large-scale multimodal corpus of approximately 1.2 trillion tokens through progressive pre-training and a multi-stage post-training pipeline incorporating multi-teacher OPD, anti-repetition MrDPO, and specialist RL. Evaluated across more than 120 benchmarks, WeMM- Video demonstrates superior performance in omni-modal video understanding and reasoning, while maintaining highly competitive capabilities across general audio, silent video, image, and text tasks. Specifically, in omni-modal video evaluations, our flagship WeMM-Video-35B-A3B establishes a new open-source state of the art, substantially outperforming proprietary models such as Qwen3.5- Omni-Flash and Seed2.0-Mini-0428 while narrowing the gap with the strong Gemini-3.0-Flash, and our compact WeMM-Video-9B surpasses the larger open-source Qwen3-Omni-30B-A3B-Instruct. We publicly release the WeMM-Video family along with our evaluation and reproduction pipeline to foster further research and development in the open-source community.

https://huggingface.co/collections/tencent/wemm-video

https://github.com/Tencent/WeMM-Video

**Date:** November 19, 2026

## 1 Introduction

Video understanding, particularly the unified comprehension of continuous visual scenes and acoustic signals, represents a pivotal frontier in modern multimodal intelligence. Driven by increasingly prevalent real-world scenarios such as short-form video feeds and embodied intelligence, the demand for machines to perceive dynamic audio-visual environments accurately has grown substantially. Building upon rapid advances in large language models (LLMs) \[3, 17, 33, 34, 90, 102, 105, 133\], the multimodal community has witnessed the rise of capable vision-language models \[2, 4, 53, 60, 103, 112\] and audio LLMs \[16, 21, 57, 96, 125\], with pioneering efforts beginning to explore collaborative audio-visual capabilities \[18, 31, 87, 104, 123\].

Despite this progress, comprehensively interpreting real-world videos remains a formidable challenge. Beyond recognizing isolated objects, actions, or sounds, an effective model must capture fine-grained temporal dynamics

∗Core contributors. †Project leader. ‡Corresponding author.

## Omni-Modal Understanding

00:00

00:45

01:40

02:10

03:25

04:32

05:18

Kettle

This kettle is full price.

Moving on to the cup.

Next, this cup.

The second one

Two cups $30 total.

The kettle is excluded.

$39

$20 each.

is half price.

**Query:** When is the $30 deal confirmed, and what does it cover?

## WeMM-Video:

At 04:32, she confirms the $30 bundle price. It covers two green tumblers, not the white kettle.

## Audio & Music Understanding

## WeMM-Video

**Query:** How does the music change midway?

## WeMM-Video:

Drums join the piano with a steady beat. The mood shifts from calm to energetic.

## Omni-Modal Reasoning

Where is my pendant?

Wait, I can

You took my necklace!

I broke the clasp.

I had it repaired.

Here it is, good as new.

I misunderstood.

explain.

Thank you.

**Query:** Why does she stop suspecting him of theft?

## WeMM-Video:

The child admits breaking the clasp. His repair receipt explains why he took it.

## Image & Text Understanding

## Sales

Units sold

0

Jan Feb Mar

**Query:** Which month has higher growth (%)?

## WeMM-Video:

February grew faster at about 44.4% (8/18), compared with about 30.8% (8/26) in March.

**Figure 1** WeMM-Video can perceive and understand omni-modal videos, perform complex multimodal reasoning, and effectively handle general tasks across audio, image, and text modalities.

across frames, connect long-range events, and synthesize visual and acoustic cues through deliberate reasoning to grasp both high-level semantics and subtle details. Existing open-source models, however, remain brittle in complex real-world scenarios: they often overlook critical audio-visual details, fail to align acoustic cues with their corresponding visual events, and suffer from cross-modal hallucinations unsupported by video evidence.

To bridge this gap, we introduce and open-source **WeMM-Video**, a family of Chinese-English bilingual omni-modal foundation models spanning 2B, 4B, 9B, and 35B-A3B variants. Centering on omni-modal video perception and reasoning, WeMM-Video unifies text, image, audio, and video processing within a hybrid-thinking paradigm, supporting both a non-thinking (instruct) mode for low-latency, direct responses and a thinking mode for extended chain-of-thought reasoning. By generating grounded reasoning traces over both visual-only and audio-visual inputs, the thinking mode effectively mitigates cross-modal hallucinations and substantially boosts performance on complex video tasks. To endow the models with these capabilities, we train WeMM-Video on a curated multimodal corpus comprising approximately 1.2 trillion (T) tokens via progressive pre-training, followed by a three-stage post-training pipeline incorporating multi-teacher on-policy distillation (OPD), anti-repetition multi-round direct preference optimization (MrDPO) \[97\], and specialist reinforcement learning (RL). Across comprehensive omni-modal video benchmarks, our strongest model, WeMM-Video-35B-A3B, achieves state-of-the-art (SOTA) performance among open-source models of comparable scale and rivals leading proprietary models, including Gemini-3.0-Flash, Seed2.0-Mini-0428 and Qwen3.5-Omni-Flash. WeMM-Video models also maintain strong, well-rounded capabilities across standalone audio, visual-only video, image, and text tasks. Beyond standard benchmarks, WeMM-Video has been deployed across multiple core video services within WeChat, supporting diverse applications including livestream commerce, short-form drama analysis, and interactive video scenarios. Recognizing that standardized evaluation and transparent reproducibility are vital for the open-source community, we release our evaluation and reproduction pipeline alongside the model weights. We hope the WeMM-Video family can serve as a versatile foundation for community-driven research and real-world applications, pushing the frontiers of open-source omni-modal video understanding.

## 2 Model Architecture

The overall architecture of WeMM-Video primarily draws upon the design of video-SALMONN 2 \[97\], receiving multimodal inputs comprising text, image, audio, and video, and producing textual outputs autoregressively, as illustrated in Fig. 2. WeMM-Video-2B, WeMM-Video-4B, and WeMM-Video-9B are built on Qwen3.5-2B,

Text Token Image Token

Audio Token

Output Token Video Frame Token Timestamp Token

## Large Language Model

Here is the image. Next is the video. \<0.0 sec\> \<1.0 sec\>

## Vision Encoder

Here is the detailed description.

The image/video/audio is ...

...

...

Next is the audio.

Please describe the image/video/audio.

## Audio Encoder

Image Video Audio

**Figure 2** Model architecture of WeMM-Video.

Qwen3.5-4B, and Qwen3.5-9B \[81\], respectively, while WeMM-Video-35B-A3B is built on Qwen3.6-35B-A3B \[82\]. The audio encoders of WeMM-Video models are initialized from Qwen2.5-Omni \[123\].

For visual processing, including both static images and dynamic video frames, we retain the native visual encoders and projection mechanisms of the respective backbones, preserving their pretrained image and video understanding capabilities. To handle continuous acoustic signals, WeMM-Video incorporates a dedicated audio module comprising a Whisper-based audio encoder \[83\] and a window-level Q-Former \[95\]. The Whisperbased encoder extracts acoustic features from audio inputs sampled at 16,000 Hz and segmented into 30-second chunks. The window-level Q-Former then compresses these features within local temporal windows of 0.1 seconds across all model variants, mapping each window to a single audio token in the LLM input space and yielding 10 audio tokens per second. For video inputs with accompanying audio, visual and audio tokens are interleaved in chronological order, supplemented with explicit textual timestamps to facilitate fine-grained cross-modal temporal alignment.

## 3 Data

To establish robust multimodal perception and reasoning, WeMM-Video is trained on a comprehensive, high-capacity training corpus. As shown in Fig. 3a, the corpus encompasses about 1.2T tokens. Notably, joint audio-visual data constitutes the largest share, contributing 45.4% of the overall volume, providing dense temporal supervision for modeling complex multimodal dynamics.

Besides, Fig. 3b illustrates the detailed token distribution across tasks. Captioning accounts for the largest task proportion (37.7%) and serves as the bedrock for foundational multimodal perception. Within this category, we place strategic emphasis on two complementary types of video captions: fine-grained visual captions and joint audio-visual captions. First, for fine-grained visual captioning, we curate an action- and event-dense video split spanning competitive sports, esports, gaming, choreography, and outdoor activities, annotated with dense descriptions that capture rapid physical dynamics and subtle temporal state transitions. Second, for audio-visual captioning, we scale up native omni-modal videos such as films, short-form dramas, interviews, variety shows, and live-stream commerce, synthesizing comprehensive captions that jointly describe visual actions, spoken dialogue, and ambient acoustic signals along a continuous timeline. All candidate captioning data undergo a rigorous pipeline of automated quality scoring, semantic deduplication, and toxicity filtering to ensure both perceptual fidelity and data diversity.

Knowledge & Reasoning QA 17.5%

**1.2T**

training tokens

Cross-Media Understanding 3.3%

**45.4%** Audio-Visual

**28.4%** Visual

**23.6%** Audio

**2.6%** Text

**(a)** Token distribution by modality.

**Figure 3** Composition of the WeMM-Video training data.

Captioning 37.7%

Grounding 12.6%

ASR 8.1%

Music Understanding 6.6%

Dialogue & Instruction 5.4%

Summarization 4.9%

OCR 1.9%

Counting 1.6%

Agent & Tool use 0.4%

Token Share by Task (%)

**(b)** Token distribution by task.

Since the base model natively lacks acoustic perception, we incorporate a dedicated audio corpus to construct and align the acoustic representation space. This collection covers large-scale automatic speech recognition (ASR), music understanding, and general audio understanding.

Beyond standard single-video streams, real-world applications frequently require models to process streaming feeds and multi-video contexts. To enhance generalization over heterogeneous and complex inputs, we construct a dedicated cross-media understanding split, targeting multi-source tasks such as pairwise video comparison, video-soundtrack compatibility analysis, and e-commerce product-to-ad consistency verification.

While perceptual understanding is critical, audio-visual joint reasoning remains a significant bottleneck that existing open-source models rarely address effectively. High-quality knowledge, STEM, and complex reasoning data are indispensable for cultivating these advanced cognitive capabilities; however, verifiable audio-visual reasoning data is naturally scarce in the wild. To bridge this gap, we curate a substantial knowledge and reasoning QA collection via a dual strategy: we incorporate large-scale vision-language STEM and knowledge reasoning datasets augmented with high-quality thinking traces, alongside a curated set of native audio-visual reasoning tasks. This synergy effectively transfers deep reasoning capabilities to omni-modal scenarios while preserving and augmenting the backbone model’s intrinsic problem-solving proficiencies.

## 4 Training

The WeMM-Video family is trained through a unified pipeline comprising progressive multimodal pre-training and multi-stage post-training.

### 4.1 Pre-training

The pre-training of WeMM-Video follows a progressive three-stage curriculum that systematically expands the context window while enriching cross-modal representations. This strategy smoothly bridges modality gaps, injects broad omni-modal knowledge, and scales long-horizon contextual comprehension, as outlined below.

**Stage 1: Acoustic Modality Alignment.** The initial stage focuses on bridging the acoustic representation space with the pre-trained backbone under a compact context window. In this stage, only the audio aligner (i.e., the window-level Q-Former) is optimized, while the backbone LLM and modality encoders remain frozen. Training on foundational audio-text pairs equips the model with core auditory perception capabilities, encompassing ASR and general audio captioning.

**Stage 2: Omni-Modal Knowledge Injection.** With an expanded context window, Stage 2 serves as the core pre-training phase for large-scale omni-modal knowledge injection. Starting from this stage, we unfreeze all model parameters except the visual encoder, as the inherited visual encoder already provides sufficiently strong visual representations. By training on a diverse mixture of textual, visual, auditory, and joint audio-visual data, this stage establishes a unified cross-modal representation space and prepares the model for native omni-modal video comprehension.

**Stage 3: Long-Context Capability Scaling.** In the final pre-training stage, we maintain the same trainable parameter configuration as Stage 2 while further scaling the context window to accommodate extended multimodal sequences. Training on lengthy multimodal inputs, such as long-form videos, extended audio recordings, and multi-video scenarios, enhances the model’s capacity to capture long-range temporal dependencies across modalities while preserving robust performance on general downstream tasks.

### 4.2 Post-training

Following large-scale pre-training, the models acquire strong foundational omni-modal capabilities but still face several challenges. First, general language and vision-language capabilities can be further improved, particularly in complex perception and reasoning tasks. Second, generation stability remains a challenge in complex multimodal scenarios, where models may produce excessively long reasoning traces or repetitive outputs. Third, specialized capabilities require further enhancement, especially in challenging tasks such as audio-visual speaker identification, video-soundtrack matching, structured music understanding, and complex audio-visual reasoning. To address these challenges, we develop a progressive three-stage post-training pipeline consisting of multi-teacher OPD, anti-repetition MrDPO, and specialist RL, targeting general capability enhancement, generation stabilization, and specialized capability improvement, respectively.

**Multi-Teacher OPD.** We adopt a multi-teacher distillation strategy to enhance general language and vision-language capabilities while preserving omni-modal understanding. Specifically, stronger external teachers provide supervision for text and vision-language tasks to improve general perception and reasoning, while teachers from the same model family are employed to retain existing audio and audio-visual capabilities. We further leverage cross-modal distillation to transfer knowledge from text to audio tasks, enhancing speech understanding and instruction-following. This strategy enables complementary knowledge transfer across modalities while mitigating capability degradation.

**Anti-Repetition MrDPO.** We observe that the base models have a non-trivial tendency toward repetitive, endless decoding, which persists after pre-training and OPD and hinders subsequent RL training. To address this, we apply MrDPO \[97\] to iteratively optimize the model using offline-mined hard-negative samples exhibiting repetitive decoding across video, audio, and vision-language tasks. Compared with online optimization methods, offline mining more efficiently captures these relatively rare degeneration cases. To maintain stability across multiple optimization rounds, we only update LoRA \[39\] adapters during each round, merging and reinitializing them between successive rounds.

**Specialist RL.** In the final stage, we employ reinforcement learning to enhance challenging downstream capabilities. We curate diverse and challenging training instances through offline inference and evaluation, filtering out samples that the model already solves reliably. Depending on task verifiability, we combine rule-based rewards for deterministic tasks with rubric-based and teacher-consistency rewards for open-ended tasks. A dynamic reward router assigns task-specific rewards, while instruct and thinking modes are jointly optimized through stochastic sampling. We further extend RL to long-context training with increased video frame coverage and sequence lengths, enabling the model to better adapt to extended multimodal inputs and maintain generation stability.

## 5 Evaluation

We conduct comprehensive evaluations of the WeMM-Video family across four core modalities: video, audio, image, and text, covering all four parameter scales: 2B, 4B, 9B, and 35B-A3B.

For omni-modal video understanding, we compare WeMM-Video against leading proprietary models, including Gemini-3.0-Flash (medium thinking), Seed2.0-Mini-0428 (medium thinking), and Qwen3.5-Omni-Flash, alongside open-source omni-modal models such as Qwen3-Omni-30B-A3B-Instruct and MiniCPM-o-4.5-9B. For silent video understanding, we further include Qwen3.5-9B and Qwen3.6-35B-A3B as baselines. Across both video evaluation suites, we report both instruct and thinking mode results for WeMM-Video-35B-A3B to provide a direct comparison with non-thinking baselines and highlight reasoning gains, while reporting only the thinking mode for the 2B, 4B, and 9B variants for conciseness.

For audio understanding, we compare against Qwen3.5-Omni-Flash, Qwen3-Omni-30B-A3B-Instruct, and MiniCPM-o-4.5-9B, evaluating all WeMM-Video variants in instruct mode given the direct perceptual nature of most standard audio benchmarks. For image and text tasks, we compare against Qwen3.5-Omni-Flash, Qwen3.5-9B, and Qwen3.6-35B-A3B, and report thinking mode results across all WeMM-Video variants.

### 5.1 Omni-Modal Video Evaluation

Table 1 and Table 2 summarize the performance on joint audio-visual benchmarks. The evaluation is organized around five critical dimensions: general audio-visual understanding, audio-visual hallucination, video-music understanding, audio-visual interaction, and detailed audio-visual captioning. This evaluation suite incorporates 33 representative benchmarks, including Video-MME (with audio) \[26\], Video-MME-v2 (with audio) \[27\], Daily-Omni \[144\], WorldSense \[36\], AVUT Human \[127\], AV-SpeakerBench \[74\], Video- Holmes \[14\], OmniVideoBench \[48\], RivaBench \[93\], LVOmniBench \[99\], FutureOmni \[11\], JointAVBench \[7\], SciVideoBench \[20\], MMOU \[30\], OmniCompass-AV \[62\], EvaOmni \[41\], OmniReasoningBench \[59\], AVHBench Judgement \[94\], SVHalluc \[135\], MUSIC-AVQA \[50\], HarmonySet \[143\], Qualcomm IVD \[79\], OmniVChat \[35\], ODU-Bench \[10\], O-IN-Bench \[122\], SocialOmni \[121\], Omni-Cloze \[71\], video-SALMONN 2 testset \[97\], UGCVideoCap \[118\], DVD-Bench (En) \[98\], OmniCap-IF \[109\], Caption-Based QA on DailyOmni and WorldSense \[12\].

As shown in Table 1 and Table 2, our flagship model, WeMM-Video-35B-A3B, establishes a new open-source state of the art in omni-modal video understanding, demonstrating dominance among open-source models while holding a clear advantage over proprietary models such as Seed2.0-Mini-0428 and Qwen3.5-Omni-Flash, and approaching Gemini-3.0-Flash. In general audio-visual understanding, WeMM-Video-35B-A3B (Thinking) surpasses Seed2.0-Mini-0428 on 16 out of 17 benchmarks and also outperforms Qwen3.5-Omni-Flash on 16 out of 17 benchmarks. Beyond general comprehension, WeMM-Video-35B-A3B also performs on par with leading proprietary models across specialized dimensions, including audio-visual hallucination, video-music understanding, audio-visual interaction, and audio-visual captioning. Moreover, WeMM-Video stands out among existing open-source models for its strong native omni-modal thinking capability: as evidenced by comparing the instruct and thinking modes of WeMM-Video-35B-A3B, explicit step-by-step reasoning unlocks substantial performance gains across most audio-visual comprehension and complex reasoning tasks.

Across the smaller variants, the WeMM-Video family similarly delivers strong performance. Notably, WeMM- Video-9B (Thinking) outperforms the leading open-source omni-modal models, Qwen3-Omni-30B-A3B-Instruct and MiniCPM-o-4.5-9B, across most general audio-visual understanding and downstream tasks, while WeMM- Video-4B (Thinking) also surpasses the 30B-scale baseline on the vast majority of benchmarks. Even our most compact WeMM-Video-2B model matches or outperforms the 30B-scale baseline on numerous general perception, hallucination, and captioning benchmarks, offering a highly competitive choice for resourceconstrained deployments.

### 5.2 Silent Video Evaluation

Table 3 and Table 4 present the evaluation results on silent video benchmarks. We evaluate the models across seven core dimensions: general video understanding, long video understanding, fine-grained perception, temporal grounding, spatial understanding, streaming video understanding, and multi-video understanding. The evaluation suite encompasses 32 established benchmarks, including Video-MME \[26\], Video-MME-v2 \[27\], MVBench \[54\], Video-MMMU \[40\], MME-VideoOCR \[89\], TempCompass \[64\], NExT-QA \[120\], TOMATO \[88\], Video-IFBench \[61\], VidHalluc \[49\], VideoVista \[56\], MMVU \[138\], Video-Index \[91\], Perception Test \[78\], TimeBlind \[47\], Video-MME-Logical \[45\], MLVU \[141\], LVBench \[111\], LongVideoBench \[117\], EgoSchema \[72\],

**Table 1** Comparison of WeMM-Video-35B-A3B with leading proprietary omni-modal models on joint audio-visual video benchmarks. Best results excluding the gray-shaded reference column are in bold.

**Gemini-3.0-** **Seed2.0-Mini-** **Qwen3.5-Omni-** **WeMM-Video-35B-A3B** **Benchmark**1 **Flash** **(Thinking)**

## 0428 Flash (Instruct)

*General Audio-Visual Understanding*

**86.4** Video-MMEw/ audio 88.6 83.6 79.3 84.2 **54.9** Video-MME-v2w/ audio 63.2 51.7 36.6 47.5 **83.4** 82.4 82.5 81.8 81.5 Daily-Omni **62.7** WorldSense 63.8 61.3 57.9 59.6 **85.9** AVUT Human 86.4 83.0 81.4 83.6 **72.6** AV-SpeakerBench 75.9 68.5 65.2 66.5 **63.4** Video-Holmes 71.2 62.1 61.7 63.2 **55.3** 63.3 51.3 43.7 48.6 OmniVideoBench **70.8** RivaBench 72.3 68.3 68.5 67.9 **52.6** LVOmniBench 59.8 49.7 43.7 50.3 **58.4** FutureOmni 65.3 52.2 55.4 56.2 **69.0** 68.4 64.7 67.4 65.9 JointAVBench **69.4** SciVideoBench 75.2 60.1 51.3 57.8 **74.5** MMOU (test-mini) 84.7 65.8 69.9 71.4 **47.9** OmniCompass-AV 50.8 39.5 41.5 46.3 **57.8** EvaOmni 66.4 54.3 30.4 48.8 **45.4** OmniReasoningBench 52.4 42.9 37.2 44.3

*Audio-Visual Hallucination*

AVHBench Judgement2 **80.3** 78.5 75.8 77.5 80.0 SVHalluc3 **80.3** 86.4 75.4 63.6 75.3

*Video-Music Understanding*

**82.1** MUSIC-AVQA 76.2 74.2 79.6 79.5 HarmonySet4 **5.97** 5.73 5.74 5.48 5.63

*Audio-Visual Interaction*5

**72.3** Qualcomm IVD 72.2 70.0 66.3 70.2 **49.8** OmniVChat 54.5 36.9 44.8 48.9 ODU-Bench6 **74.2** | **78.9** 72.2 | 72.5 69.8 | 73.6 64.4 | 70.4 72.5 | 77.8 **49.4** O-IN-Bench 53.3 34.2 38.4 49.0 SocialOmni7 89.1 | 49.0 | **90.0** 87.4 | **67.0** | 43.6 **90.6** | 43.5 | 74.8 90.2 | 79.5 | 87.9 90.5 | 62.0 | 85.2

*Audio-Visual Captioning*8

**44.2** Omni-Cloze 34.3 39.9 41.8 42.6 video-SALMONN 2 testset9 **27.5** 37.7 32.7 28.0 28.3 **75.1** UGCVideoCap 71.0 74.8 70.5 74.9 DVD-Bench (En)10 **79.1** 81.2 75.3 72.5 76.2 OmniCap-IF11 **79.1** | **23.6** 83.2 | 31.1 75.1 | 16.8 65.6 | 9.2 74.8 | 16.9 **62.2** DailyOmni (Caption-Based QA) 51.8 50.9 44.0 51.9 **36.6** WorldSense (Caption-Based QA) 32.4 28.5 26.0 32.3

**Table 2** Comparison of WeMM-Video-2B, 4B, and 9B with open-source omni-modal baselines on joint audio-visual video benchmarks. Best results are in bold.

**Qwen3-Omni-** **MiniCPM-o** **WeMM-Video-** **Benchmark**1 **30B-A3B-Instruct** **4.5-9B** **2B (Thinking)** **4B (Thinking)** **9B (Thinking)**

*General Audio-Visual Understanding*

**85.1** Video-MMEw/ audio 77.3 69.2 72.4 83.9 **51.6** Video-MME-v2w/ audio 36.3 28.1 37.7 48.1 **83.6** Daily-Omni 70.7 80.2 76.5 82.5 **63.4** WorldSense 54.0 55.7 52.4 60.3 **85.8** AVUT Human 74.2 78.6 80.2 84.3 **71.1** AV-SpeakerBench 50.4 56.7 56.2 68.6 **64.3** Video-Holmes 57.6 48.8 58.8 61.3 **52.8** OmniVideoBench 45.4 37.2 39.2 49.7 **70.1** RivaBench 69.6 68.7 63.8 69.6 **51.0** LVOmniBench 42.7 37.0 40.2 48.1 **56.1** FutureOmni 55.1 45.2 50.9 53.7 **65.1** JointAVBench 64.6 60.0 60.3 64.6 **64.2** SciVideoBench 49.9 32.7 39.6 59.2 **71.7** MMOU (test-mini) 60.5 40.9 45.7 63.3 **42.7** OmniCompass-AV 28.7 21.5 29.1 40.7 **50.7** EvaOmni 26.1 21.2 32.8 46.5 **43.9** OmniReasoningBench 24.1 16.3 27.6 39.5

*Audio-Visual Hallucination*

AVHBench Judgement2 **80.0** 74.5 79.2 74.3 75.4 SVHalluc3 **86.8** 65.2 68.9 73.9 80.2

*Video-Music Understanding*

**79.3** MUSIC-AVQA 71.0 71.6 75.4 78.0 HarmonySet4 **6.02** 5.15 5.55 5.94 5.98

*Audio-Visual Interaction*5

**70.3** Qualcomm IVD 64.6 43.0 62.3 69.9 **49.5** OmniVChat 46.5 30.4 33.1 44.3 ODU-Bench6 **72.6** | **75.6** 57.9 | 65.5 47.8 | 58.4 56.5 | 62.1 70.2 | 73.1 **44.1** O-IN-Bench 35.7 29.3 32.4 42.0 SocialOmni7 **90.9** | 57.5 | 80.3 90.6 | **59.5** | **84.4** 74.7 | 58.0 | 44.5 83.9 | 39.5 | 67.4 82.0 | 41.0 | 44.5

*Audio-Visual Captioning*8

**41.5** Omni-Cloze 27.0 27.1 38.4 40.1 video-SALMONN 2 testset9 **27.9** 50.6 34.3 30.4 30.9 **75.1** UGCVideoCap 70.8 56.9 72.2 74.4 DVD-Bench (En)10 **78.5** 67.8 64.9 73.6 78.3 OmniCap-IF11 **76.7** | **20.0** 62.7 | 7.2 64.7 | 9.3 63.3 | 6.8 73.2 | 14.0 **59.7** DailyOmni (Caption-Based QA) 19.4 26.6 51.1 58.6 **34.6** WorldSense (Caption-Based QA) 14.6 16.6 29.6 34.1

**Table 3** Comparison of WeMM-Video-35B-A3B with proprietary and open-source baselines on silent video benchmarks. Best results excluding the gray-shaded reference column are in bold.

**Gemini-3.0-** **Seed2.0-Mini-** **Qwen3.5-Omni-** **Qwen3.6-** **WeMM-Video-35B-A3B** **Benchmark**1 **Flash** **(Instruct)** **(Thinking)**

## 0428 Flash 35B-A3B

*General Video Understanding*

**82.5** Video-MME 86.4 78.1 77.0 78.0 80.4 **45.3** Video-MME-v2 55.6 44.4 33.7 39.8 45.2 **74.6** MVBench 70.0 73.4 70.8 72.8 73.1 **83.7** Video-MMMU 86.9 81.0 64.0 80.8 83.6 **80.5** 81.5 70.5 75.8 73.3 78.4 MME-VideoOCR **85.9** TempCompass 88.1 78.1 83.7 82.4 84.3 **85.7** NExT-QA 83.0 83.9 84.1 84.3 84.6 **53.8** TOMATO 45.9 28.2 51.4 46.4 52.5 Video-IFBench2 51.2 | **34.1** **57.8** | 31.8 72.2 | 49.5 56.5 | 28.9 53.6 | 26.6 50.8 | 24.7 VidHalluc3 **84.1** 80.0 76.7 76.1 84.0 80.2 **84.5** VideoVista 83.2 81.8 84.1 83.1 83.5 **74.7** MMVU 77.1 70.5 62.7 68.5 74.4 **38.3** Video-Index 58.8 24.3 38.1 27.5 37.9 **81.1** Perception Test 78.9 74.1 79.8 77.9 80.4 **80.6** TimeBlind 77.9 67.8 77.0 73.8 78.0 **28.9** Video-MME-Logical 31.5 19.7 27.5 25.1 26.0

*Long Video Understanding*

**86.2** MLVU 87.9 81.6 81.9 80.8 85.3 **71.6** LVBench 73.8 63.4 65.7 71.4 68.7 **76.7** LongVideoBench 77.4 74.4 66.9 74.0 76.6 **78.4** EgoSchema 64.8 70.0 77.2 76.0 74.2 MMBench-Video4 **2.50** 2.56 2.48 2.06 2.49 2.43

*Fine-grained Perception*

**68.4** MotionBench 65.0 61.7 66.1 67.1 65.7 TemporalBench5 **45.9** 50.9 44.9 30.6 43.3 39.0 F-16-NBA6 **94.8** 90.1 87.3 82.8 89.0 89.9

*Temporal Grounding*

TimeLens-Charades7 **56.9** 58.8 40.8 47.4 54.7 54.8 **58.9** TimeLens-ActivityNet 47.1 56.2 30.3 53.9 56.4 **69.0** TimeLens-QVHighlights 68.2 68.5 37.3 66.8 68.4

*Spatial Understanding*

**67.7** PAI-Bench-U 65.8 51.5 65.3 62.5 65.5 **35.6** MMSI-Video-Bench 43.2 34.1 29.5 32.7 31.1 **62.7** VSI-Bench 53.3 49.4 55.2 56.1 57.2

*Streaming Video Understanding*

**70.6** OVO-Bench 69.3 55.7 61.0 63.1 63.9

*Multi-Video Understanding*

**50.2** CrossVid 53.2 49.9 40.4 45.2 45.0

**Table 4** Comparison of WeMM-Video-2B, 4B, and 9B with open-source baselines on silent video benchmarks. Best results are in bold.

**Qwen3-Omni-** **Qwen3.5-** **MiniCPM-o-** **WeMM-Video-** **Benchmark**1 **30B-A3B-Instruct** **9B** **4.5-9B** **2B (Thinking)** **4B (Thinking)** **9B (Thinking)**

*General Video Understanding*

**78.5** Video-MME 70.5 78.4 70.4 67.6 75.7 **42.4** Video-MME-v2 29.7 26.8 32.8 39.5 40.6 **74.4** MVBench 68.8 63.4 64.6 70.0 71.4 **79.6** Video-MMMU 54.7 78.9 52.9 65.1 79.2 **77.3** MME-VideoOCR 67.7 75.9 55.4 67.7 75.0 **84.9** TempCompass 76.5 82.8 74.4 78.5 84.8 **84.8** NExT-QA 81.9 80.2 76.6 81.6 83.1 **48.5** TOMATO 35.2 45.0 29.4 34.4 47.9 Video-IFBench2 **56.0** | **32.2** 44.3 | 18.0 23.2 | 10.4 33.1 | 13.5 48.5 | 22.2 52.8 | 26.1 VidHalluc3 **83.0** 76.2 81.9 75.2 77.5 82.5 **84.7** VideoVista 83.7 82.5 78.8 81.2 82.2 **70.2** MMVU 62.9 69.6 59.2 50.8 64.9 **34.6** Video-Index 19.6 34.2 11.7 18.3 30.5 **78.0** Perception Test 75.3 77.5 67.8 71.2 76.5 **76.6** TimeBlind 66.6 60.5 67.5 75.2 76.4 **24.1** Video-MME-Logical 15.9 14.7 18.7 21.7 21.8

*Long Video Understanding*

**84.4** MLVU 75.2 76.5 74.4 80.4 82.4 **70.0** LVBench 50.2 50.9 55.8 65.3 68.2 **74.8** **74.8** LongVideoBench 63.5 66.0 66.0 74.7 **74.4** EgoSchema 66.4 60.4 66.4 74.2 73.6 MMBench-Video4 **2.44** 2.13 2.16 2.20 2.20 2.38

*Fine-grained Perception*

**64.0** MotionBench 61.9 63.3 61.4 58.0 63.4 TemporalBench5 **40.9** 34.7 39.5 23.9 29.0 38.3 F-16-NBA6 **88.7** 74.0 75.8 77.1 61.4 87.0

*Temporal Grounding*

TimeLens-Charades7 **54.9** 45.5 50.6 29.0 49.7 52.3 **55.3** **55.3** TimeLens-ActivityNet 38.2 52.2 15.8 43.3 **66.8** TimeLens-QVHighlights 47.5 64.3 12.9 48.7 66.0

*Spatial Understanding*

**64.8** PAI-Bench-U 59.2 63.4 48.4 52.9 62.7 **32.4** MMSI-Video-Bench 29.5 31.2 27.3 26.3 32.0 **58.3** VSI-Bench 55.7 44.0 44.1 51.1 54.5

*Streaming Video Understanding*

**63.3** OVO-Bench 60.0 60.8 56.4 57.2 61.6

*Multi-Video Understanding*

**45.2** CrossVid 32.4 37.8 33.1 31.8 39.9

MMBench-Video \[25\], MotionBench \[37\], TemporalBench \[6\], F-16-NBA \[55\], TimeLens \[136\], PAI-Bench-U \[139\], MMSI-Video-Bench \[58\], VSI-Bench \[126\], OVO-Bench \[75\], CrossVid \[52\].

Overall, the WeMM-Video family demonstrates highly competitive performance on silent video understanding without suffering much from the visual degradation often introduced by acoustic modality integration. In particular, WeMM-Video-35B-A3B holds a clear lead over Qwen3.5-Omni-Flash across nearly all benchmarks, while performing on par with its strong vision-language backbone, Qwen3.6-35B-A3B, as well as the proprietary Seed2.0-Mini-0428 across evaluated dimensions. Consistent trends are observed across the smaller variants: WeMM-Video-9B and WeMM-Video-4B substantially outperform the open-source omni-modal baselines Qwen3-Omni-30B-A3B-Instruct and MiniCPM-o-4.5-9B, with WeMM-Video-9B matching or surpassing its Qwen3.5-9B backbone on the majority of benchmarks and WeMM-Video-2B delivering competitive results at a compact scale.

### 5.3 Audio Evaluation

Table 5 summarizes the evaluation results on standalone audio benchmarks across five core dimensions: general audio understanding, music understanding, speech recognition, lyrics recognition, and voice interaction. The evaluation suite encompasses 18 established benchmarks, including MMAU \[86\], MMAU-Pro \[44\], MMAR \[70\], MMSU \[108\], DCase 2025 AQA (dev subset) \[124\], RUL-MuchoMusic \[132\], HumMusQA \[116\], MusTBench \[46\], GigaSpeech \[8\], VoxPopuli \[107\], LibriSpeech \[77\], WenetSpeech \[134\], MIR-1K \[38\], Opencpop \[113\], VoiceBench \[13\], IFEval-Audio \[28\], Speech-IFEval \[66\], and Audio MultiChallenge \[32\].

**Table 5** Evaluation results of the WeMM-Video family and omni-modal baselines on standalone audio benchmarks. Best results are in bold.

**Qwen3.5-Omni-** **Qwen3-Omni-** **MiniCPM-o** **WeMM-Video-** **Benchmark** **Flash** **30B-A3B-Instruct** **4.5-9B** **2B (Instruct)** **4B (Instruct)** **9B (Instruct)** **35B-A3B (Instruct)**

*General Audio Understanding*

**80.4** MMAU 77.5 76.9 72.4 75.2 77.0 78.0 **70.9** MMAU-Pro 64.8 60.2 62.7 62.9 68.1 70.6 **74.0** MMAR 73.2 66.3 56.9 67.3 72.8 73.6 **76.8** MMSU 72.2 69.0 67.4 65.6 72.6 76.0 **67.2** **67.2** DCase 2025 AQA 62.6 65.9 58.6 64.9 66.7

*Music Understanding*

**60.5** RUL-MuchoMusic 52.0 43.9 46.8 55.4 57.2 57.4 **70.0** HumMusQA 69.6 65.9 56.6 55.9 66.6 65.3 **46.6** MusTBench 42.2 32.4 24.0 33.9 41.8 42.0

*Speech Recognition*1

**8.5** GigaSpeech 9.2 8.7 10.1 9.1 8.6 8.6 **5.6** VoxPopuli 5.7 6.4 8.5 6.7 5.7 5.7 LibriSpeech2 1.3 | **2.4** **1.2** | 2.5 1.4 | 2.8 2.3 | 4.7 1.7 | 3.5 1.5 | 3.1 1.6 | 3.4 WenetSpeech3 **4.4** | **5.5** 4.7 | 5.9 5.9 | 5.7 6.4 | 7.7 5.8 | 6.9 5.4 | 6.8 5.7 | 6.8

*Lyrics Recognition*4

**4.9** MIR-1K (vocal) 5.9 25.9 9.7 8.3 8.1 7.9 **1.1** Opencpop 1.5 23.0 3.1 2.6 2.8 2.4

*Voice Interaction*

**89.0** VoiceBench 87.8 85.5 68.3 66.5 83.0 88.4 **63.6** IFEval-Audio 58.2 57.9 52.1 44.3 56.1 59.6 **96.5** Speech-IFEval 88.2 77.6 64.8 94.1 91.7 95.7 Audio MultiChallenge5 **62.0** 58.2 52.2 45.4 37.7 54.9 59.2

Although primarily centered on video understanding, the WeMM-Video family exhibits strong, well-rounded audio capabilities. Notably, WeMM-Video excels in general audio understanding. The 35B-A3B variant surpasses open-source baselines across widely used benchmarks like MMAU-Pro, MMAR, and MMSU, and performs on par with the proprietary Qwen3.5-Omni-Flash. Moreover, benefiting from targeted optimization,

WeMM-Video leads on voice interaction and spoken instruction-following benchmarks, while also remaining highly competitive in music understanding as well as speech and lyrics recognition.

### 5.4 Image Evaluation

Table 6 presents the evaluation results on static image benchmarks across seven core dimensions: STEM and puzzle reasoning, general VQA, text and document understanding, spatial understanding, multi-image understanding, object counting, and multimodal instruction following. The evaluation suite encompasses 28 established benchmarks, including MMMU \[130\], MMMU-Pro \[131\], MathVision \[110\], MathVista \[67\], DynaMath \[145\], ZEROBench \[85\], ZEROBench\_sub \[85\], VisualPuzzles \[92\], RealWorldQA \[119\], MMStar \[9\], MMBenchEN-DEV-v1.1 \[63\], MMBenchCN-DEV-v1.1 \[63\], SimpleVQA \[15\], WorldVQA \[142\], CharXiv RQ \[115\], CC-OCR \[128\], AI2D\_TEST \[43\], MMLongBench-Doc \[69\], OCRBench \[65\], DocVQA \[73\], ERQA \[101\], CountBench \[76\], RefCOCO (avg) \[129\], EmbSpatialBench \[23\], CV-Bench \[106\], MIHBench \[51\], TallyQA \[1\], and MMIFEval \[22\].

**Table 6** Evaluation results of the WeMM-Video family and baselines on image understanding benchmarks. Best results are in bold.

**Qwen3.5-Omni-** **Qwen3.6-** **Qwen3.5-** **WeMM-Video-** **Benchmark** **Flash** **35B-A3B** **9B** **2B (Thinking)** **4B (Thinking)** **9B (Thinking)** **35B-A3B (Thinking)**

*STEM/Puzzle*

**81.7** MMMU 76.9 78.4 61.2 78.4 78.9 81.1 **75.3** MMMU-Pro 68.2 70.1 49.4 64.7 69.4 72.9 **80.4** MathVision 65.4 78.9 49.2 73.3 76.0 79.6 **86.6** MathVista (mini) 82.9 86.4 85.7 78.8 85.2 86.1 **83.6** DynaMath 79.3 82.8 73.4 81.8 82.2 81.5 **5.6** ZEROBench 1.0 3.0 0.4 0.8 2.0 3.8 **34.4** ZEROBench\_sub 26.0 31.1 21.0 25.8 30.5 34.1 **60.1** VisualPuzzles 44.9 58.1 55.1 39.6 53.4 56.8

*General VQA*

**85.3** RealWorldQA 77.5 80.3 73.6 80.1 80.3 83.4 **80.7** MMStar 75.7 79.7 71.8 76.4 77.9 79.8 **92.8** MMBenchEN-DEV-v1.1 88.8 90.1 83.1 88.9 89.9 90.9 **89.2** MMBenchCN-DEV-v1.1 81.7 88.9 86.7 80.1 88.2 88.9 **62.0** SimpleVQA 54.4 58.9 51.2 45.9 51.9 55.4 **28.6** WorldVQA 13.6 19.9 15.7 14.1 20.3 23.6

*Text/Doc*

**78.0** CharXiv RQ 64.4 73.0 62.0 70.3 73.6 75.7

**84.7** CC-OCR 80.8 81.9 79.3 79.8 82.9 84.2 **92.7** AI2D\_TEST 89.0 90.2 83.2 88.4 89.6 90.6 **61.2** MMLongBench-Doc 53.6 57.7 42.8 55.5 56.1 60.2 **90.2** OCRBench 89.1 87.9 89.2 81.8 85.7 89.6 **97.5** **97.5** DocVQA 95.3 97.3 97.2 95.1 96.5

*Spatial*

**61.8** ERQA 50.0 59.8 55.5 43.8 53.0 54.5 **92.6** RefCOCO (avg) 92.0 89.7 63.7 86.3 89.0 89.5 **84.3** EmbSpatialBench 82.7 83.0 79.0 83.3 82.8 83.9 **89.2** CV-Bench 86.6 87.8 87.2 84.2 88.6 88.6

*Multi-Image*

**83.1** MIHBench 61.8 81.3 81.8 80.8 81.5 82.9

*Counting*

**97.2** CountBench 88.2 96.3 83.9 93.3 94.3 96.3 **81.5** TallyQA 81.2 79.8 79.8 78.8 80.4 80.7

*Instruction-Following*

**81.4** MMIFEval 67.0 81.1 79.5 58.8 74.6 80.8

Overall, the WeMM-Video family effectively preserves the strong image perception and reasoning capabilities of its vision-language backbones from omni-modal training. Specifically, WeMM-Video-35B-A3B and WeMM- Video-9B comprehensively outperform Qwen3.5-Omni-Flash across nearly all evaluated benchmarks, while performing on par with their respective Qwen3.6-35B-A3B and Qwen3.5-9B backbones.

### 5.5 Text Evaluation

Table 7 presents the evaluation results on pure text benchmarks across five core dimensions: general knowledge, instruction following, long-context understanding, STEM problem solving, and mathematical reasoning. The evaluation suite encompasses 12 established benchmarks, including MMLU-Pro \[114\], MMLU-Redux \[29\], SuperGPQA \[24\], C-Eval \[42\], IFEval \[140\], IFBench \[80\], CFBench \[137\], AA-LCR \[100\], LongBench v2 \[5\], GPQA \[84\], HMMT Nov 25 \[19\], and IMOAnswerBench \[68\].

**Table 7** Evaluation results of the WeMM-Video family and baselines on pure text benchmarks. Best results are in bold.

**Qwen3.5-Omni-** **Qwen3.6-** **Qwen3.5-** **WeMM-Video-** **Benchmark** **Flash** **35B-A3B** **9B** **2B (Thinking)** **4B (Thinking)** **9B (Thinking)** **35B-A3B (Thinking)**

*Knowledge*

**85.2** MMLU-Pro 79.9 82.5 63.7 78.3 81.6 84.7 **93.7** MMLU-Redux 90.0 93.3 91.1 75.7 88.7 90.5 **64.7** SuperGPQA 54.9 58.2 36.3 52.4 56.7 63.4 **90.4** C-Eval 86.0 90.0 88.2 72.0 84.8 87.6

*Instruction-Following*

**93.2** **93.2** IFEval 85.2 90.9 91.5 84.3 91.3 **70.7** **70.7** IFBench 38.4 63.7 64.5 45.3 63.7 **87.7** CFBench 83.4 87.3 85.3 77.6 86.0 86.9

*Long Context*

**64.0** AA-LCR 46.0 60.0 63.0 14.0 56.0 59.0 **59.6** LongBench v2 46.4 55.2 33.8 53.5 54.7 58.1

*STEM*

**86.0** GPQA 76.4 81.7 56.1 73.2 77.8 83.8

*Reasoning*

**90.0** HMMT Nov 25 59.0 89.1 82.9 26.7 75.8 75.0 **78.9** IMOAnswerBench 51.5 67.8 22.5 58.8 62.8 74.8

Consistent with the image evaluation findings, incorporating audio-visual modalities into WeMM-Video preserves the core linguistic capabilities of the base models. Across all evaluated dimensions, WeMM-Video- 35B-A3B and WeMM-Video-9B substantially outperform Qwen3.5-Omni-Flash, while performing on par with their respective Qwen3.6-35B-A3B and Qwen3.5-9B backbones and achieving further improvements in instruction following.

## 6 Conclusion

In this report, we present WeMM-Video, a family of Chinese-English bilingual omni-modal foundation models spanning 2B, 4B, 9B, and 35B-A3B parameter scales. Centered on omni-modal video understanding and reasoning, WeMM-Video unifies text, image, audio, and video processing within a hybrid-thinking paradigm through progressive three-stage pre-training and a multi-stage post-training pipeline comprising multi-teacher OPD, anti-repetition MrDPO, and specialist RL. Comprehensive evaluations demonstrate that our flagship WeMM-Video-35B-A3B establishes a new open-source state of the art in omni-modal video understanding and rivals leading proprietary models, while our lightweight variants exhibit strong cross-scale efficiency. Beyond joint audio-visual comprehension, the WeMM-Video family also delivers leading performance across audio, silent video, image, and text modalities. We publicly release the model weights along with the complete evaluation and reproduction pipeline, and we hope WeMM-Video will serve as a solid foundation for future research and real-world omni-modal applications.

## References

\[1\] Manoj Acharya, Kushal Kafle, and Christopher Kanan. TallyQA: Answering Complex Counting Questions. In

Proc. AAAI, 2019.

\[2\] Xiang An, Yin Xie, Feilong Tang, Yunyao Yan, Huajie Tan, Didi Zhu, Changrui Chen, Xiuwei Zhao, Bin Qin, Kaicheng Yang, et al. LLaVA-Onevision-2: Towards Next-generation Perceptual Intelligence. arXiv preprint arXiv:2605.25979, 2026.

\[3\] Anthropic. The Claude 3 Model Family: Opus, Sonnet, Haiku. Technical report, Anthropic, 2024. URL

https://www-cdn.anthropic.com/de8ba9b01c9ab7cbabf5c33b80b7bbc618857627/Model\_Card\_Claude\_3.pdf.

\[4\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, et al. Qwen3-VL technical report. arXiv preprint arXiv:2511.21631, 2025.

\[5\] Yushi Bai, Shangqing Tu, Jiajie Zhang, Hao Peng, Xiaozhi Wang, Xin Lv, Shulin Cao, Jiazheng Xu, Lei Hou, Yuxiao Dong, et al. LongBench v2: Towards Deeper Understanding and Reasoning on Realistic Long-context Multitasks. In Proc. ACL, 2025.

\[6\] Mu Cai, Reuben Tan, Jianrui Zhang, Bocheng Zou, Kai Zhang, Feng Yao, Fangrui Zhu, Jing Gu, Yiwu Zhong, Yuzhang Shang, et al. TemporalBench: Benchmarking Fine-grained Temporal Understanding for Multimodal Video Models. arXiv preprint arXiv:2410.10818, 2024.

\[7\] Jianghan Chao, Wenhui Tan, Yuchong Sun, Ruihua Song, Liyun Ru, et al. JointAVBench: A Benchmark for Joint Audio-visual Reasoning Evaluation. In Proc. ICLR, 2026.

\[8\] Guoguo Chen, Shuzhou Chai, Guanbo Wang, Jiayu Du, Wei-Qiang Zhang, Chao Weng, Dan Su, Daniel Povey, Jan Trmal, Junbo Zhang, et al. GigaSpeech: An Evolving, Multi-domain ASR Corpus with 10,000 Hours of Transcribed Audio. arXiv preprint arXiv:2106.06909, 2021.

\[9\] Lin Chen, Jinsong Li, Xiaoyi Dong, Pan Zhang, Yuhang Zang, Zehui Chen, Haodong Duan, Jiaqi Wang, Yu Qiao, Dahua Lin, et al. Are We on the Right Way for Evaluating Large Vision-language Models? Proc. NeurIPS, 2024.

\[10\] Qi Chen, Yunfei Chu, Haolin He, Yifan Yang, Zihan Liu, Yuxuan Wang, Ziyang Ma, Ruiyang Xu, Meng Gao, Yinsong Yan, et al. Omni Demand Understanding: A Benchmark for Contextual User-Intent Inference in Multimodal Interaction. arXiv preprint arXiv:2609.21392, 2026.

\[11\] Qian Chen, Jinlan Fu, Changsong Li, Min Zhang, See-Kiong Ng, and Xipeng Qiu. FutureOmni: Evaluating Future Forecasting from Omni-modal Context for Multimodal LLMs. arXiv preprint arXiv:2601.13836, 2026.

\[12\] Xinlong Chen, Yue Ding, Weihong Lin, Jingyun Hua, Linli Yao, Yang Shi, Bozhou Li, Qiang Liu, Yuanxing Zhang, Pengfei Wan, and Liang Wang. Avocado: An audiovisual video captioner driven by temporal orchestration. In Proc. ICLR, 2026.

\[13\] Yiming Chen, Xianghu Yue, Chen Zhang, Xiaoxue Gao, Robby T Tan, and Haizhou Li. VoiceBench: Benchmarking LLM-based Voice Assistants. Transactions of the Association for Computational Linguistics, 2026.

\[14\] Junhao Cheng, Yuying Ge, Teng Wang, Yixiao Ge, Jing Liao, and Ying Shan. Video-Holmes: Can MLLM Think Like Holmes for Complex Video Reasoning? In Proc. ECCV, 2026.

\[15\] Xianfu Cheng, Wei Zhang, Shiwei Zhang, Jian Yang, Xiangyuan Guan, Xianjie Wu, Xiang Li, Ge Zhang, Jiaheng Liu, Yuying Mai, et al. SimpleVQA: Multimodal Factuality Evaluation for Multimodal Large Language Models. In Proc. ICCV, 2025.

\[16\] Yunfei Chu, Jin Xu, Qian Yang, Haojie Wei, Xipin Wei, Zhifang Guo, Yichong Leng, Yuanjun Lv, Jinzheng He, Junyang Lin, et al. Qwen2-Audio Technical Report. arXiv preprint arXiv:2407.10759, 2024.

\[17\] Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, et al. Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities. arXiv preprint arXiv:2507.06261, 2025.

\[18\] Junbo Cui, Bokai Xu, Chongyi Wang, Tianyu Yu, Weiyue Sun, Yingjing Xu, Tianran Wang, Zhihui He, Wenshuo Ma, Tianchi Cai, et al. MiniCPM-o 4.5: Towards Real-time Full-duplex Omni-modal Interaction. arXiv preprint arXiv:2604.27393, 2026.

\[19\] Jasper Dekoninck, Nikola Jovanović, Tim Gehrunger, Kári Rögnvaldsson, Ivo Petrov, Chenhao Sun, and Martin Vechev. Beyond Benchmarks: MathArena as an Evaluation Platform for Mathematics with LLMs. arXiv preprint arXiv:2605.00674, 2026.

\[20\] Andong Deng, Taojiannan Yang, Shoubin Yu, Lincoln Spencer, Mohit Bansal, Chen Chen, Serena Yeung-Levy, and Xiaohan Wang. SciVideoBench: Benchmarking Scientific Video Reasoning in Large Multimodal Models. arXiv preprint arXiv:2510.08559, 2025.

\[21\] Ding Ding, Zeqian Ju, Yichong Leng, Songxiang Liu, Tong Liu, Zeyu Shang, Kai Shen, Wei Song, Xu Tan, Heyi Tang, et al. Kimi-Audio Technical Report. arXiv preprint arXiv:2504.18425, 2025.

\[22\] Shengyuan Ding, Shenxi Wu, Xiangyu Zhao, Yuhang Zang, Haodong Duan, Xiaoyi Dong, Pan Zhang, Yuhang Cao, Dahua Lin, and Jiaqi Wang. MM-IFEngine: Towards Multimodal Instruction Following. In Proc. ICCV, 2025.

\[23\] Mengfei Du, Binhao Wu, Zejun Li, Xuan-Jing Huang, and Zhongyu Wei. EmbSpatial-Bench: Benchmarking Spatial Understanding for Embodied Tasks with Large Vision-language Models. In Proc. ACL, 2024.

\[24\] Xeron Du, Yifan Yao, Kaijing Ma, Bingli Wang, Tianyu Zheng, Minghao Liu, Yiming Liang, Xiaolong Jin, Zhenlin Wei, Chujie Zheng, et al. SuperGPQA: Scaling LLM Evaluation across 285 Graduate Disciplines. Proc. NeurIPS, 2025.

\[25\] Xinyu Fang, Kangrui Mao, Haodong Duan, Xiangyu Zhao, Yining Li, Dahua Lin, and Kai Chen. MMBench-Video: A Long-form Multi-shot Benchmark for Holistic Video Understanding. Proc. NeurIPS, 2024.

\[26\] Chaoyou Fu, Yuhan Dai, Yongdong Luo, Lei Li, Shuhuai Ren, Renrui Zhang, Zihan Wang, Chenyu Zhou, Yunhang Shen, Mengdan Zhang, et al. Video-MME: The First-ever Comprehensive Evaluation Benchmark of Multi-modal LLMs in Video Analysis. In Proc. CVPR, 2025.

\[27\] Chaoyou Fu, Haozhi Yuan, Yuhao Dong, Yi-Fan Zhang, Yunhang Shen, Xiaoxing Hu, Xueying Li, Jinsen Su, Chengwu Long, Xiaoyao Xie, et al. Video-MME-v2: Towards the Next Stage in Benchmarks for Comprehensive Video Understanding. arXiv preprint arXiv:2604.05015, 2026.

\[28\] Yiming Gao, Bin Wang, Chengwei Wei, Shuo Sun, and AiTi Aw. IFEval-Audio: Benchmarking Instructionfollowing Capability in Audio-based Large Language Models. In Proc. IJCNLP-AACL, 2025.

\[29\] Aryo Pradipta Gema, Joshua Ong Jun Leang, Giwon Hong, Alessio Devoto, Alberto Carlo Maria Mancino, Rohit Saxena, Xuanli He, Yu Zhao, Xiaotang Du, Mohammad Reza Ghasemi Madani, et al. Are We Done with MMLU? In Proc. NAACL, 2025.

\[30\] Arushi Goel, Sreyan Ghosh, Vatsal Agarwal, Nishit Anand, Kaousheik Jayakumar, Lasha Koroshinadze, Yao Xu, Katie Lyons, James Case, Karan Sapra, et al. MMOU: A Massive Multi-task Omni Understanding and Reasoning Benchmark for Long and Complex Real-world Videos. arXiv preprint arXiv:2603.14145, 2026.

\[31\] Google. Gemini 4 Argon: Our Next Era of Frontier Intelligence, 2026. URL https://blog.google/ innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/.

\[32\] Advait Gosai, Tyler Vuong, Utkarsh Tyagi, Steven Li, Wenjia You, Miheer Bavare, Arda Uçar, Zhongwang Fang, Brian Jang, Bing Liu, et al. Audio MultiChallenge: A Multi-turn Evaluation of Spoken Dialogue Systems on Natural Human Interaction. In Proc. ACL, 2026.

\[33\] Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. The LLaMA 3 herd of models. arXiv preprint arXiv:2407.21783, 2024.

\[34\] Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Peiyi Wang, Qihao Zhu, Runxin Xu, Ruoyu Zhang, Shirong Ma, Xiao Bi, et al. Deepseek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning. arXiv preprint arXiv:2501.12948, 2025.

\[35\] Haolin He, Yunfei Chu, Qi Chen, Wen Huang, Yuan Feng, Muzhi Zhu, Zheqi Dai, Haoning Xu, Dongchao Yang, Chunyat Wu, et al. OmniVChat: Synthesizing, Benchmarking, and Training for Native Audio-Visual Dialogue. arXiv preprint arXiv:2609.21465, 2026.

\[36\] Jack Hong, Shilin Yan, Jiayin Cai, Xiaolong Jiang, Yao Hu, and Weidi Xie. WorldSense: Evaluating Real-world Omnimodal Understanding for Multimodal LLMs. In Proc. ICLR, 2026.

\[37\] Wenyi Hong, Yean Cheng, Zhuoyi Yang, Weihan Wang, Lefan Wang, Xiaotao Gu, Shiyu Huang, Yuxiao Dong, and Jie Tang. MotionBench: Benchmarking and Improving Fine-grained Video Motion Understanding for Vision Language Models. In Proc. CVPR, 2025.

\[38\] Chao-Ling Hsu and Jyh-Shing Roger Jang. On The Improvement of Singing Voice Separation for Monaural Recordings Using The MIR-1K Dataset. IEEE Transactions on Audio, Speech, and Language Processing, 2009.

\[39\] Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. LoRA: Low-rank Adaptation of Large Language Models. arXiv preprint arXiv:2106.09685, 2021.

\[40\] Kairui Hu, Penghao Wu, Fanyi Pu, Wang Xiao, Xiang Yue, Bo Li, Yuanhan Zhang, and Ziwei Liu. Video-MMMU: Evaluating Knowledge Acquisition from Multidisciplinary Professional Videos. In Proc. ACL, 2026.

\[41\] Xiaoxing Hu, Wenxi Yao, Chaoyuan Shi, Ziqi Ye, Xiaorong Guo, Peixuan Li, Zhuoran Sun, Ziyang Gong, Peiyuan Zhang, Mingxin Liu, et al. EvaOmni: An Evidence-Grounded Benchmark for Audio-Visual Reasoning. arXiv preprint arXiv:2610.28444, 2026.

\[42\] Yuzhen Huang, Yuzhuo Bai, Zhihao Zhu, Junlei Zhang, Jinghan Zhang, Tangjun Su, Junteng Liu, Chuancheng Lv, Yikai Zhang, Yao Fu, et al. C-Eval: A Multi-level Multi-discipline Chinese Evaluation Suite for Foundation Models. Proc. NeurIPS, 2023.

\[43\] Aniruddha Kembhavi, Mike Salvato, Eric Kolve, Minjoon Seo, Hannaneh Hajishirzi, and Ali Farhadi. A Diagram is Worth A Dozen Images. In Proc. ECCV, 2016.

\[44\] Sonal Kumar, Šimon Sedláček, Vaibhavi Lokegaonkar, Fernando López, Wenyi Yu, Nishit Anand, Hyeonggon Ryu, Lichang Chen, Maxim Plička, Miroslav Hlaváček, et al. MMAU-Pro: A Challenging and Comprehensive Benchmark for Holistic Evaluation of Audio General Intelligence. In Proc. AAAI, 2026.

\[45\] Hohin Kwan, Hongyu Li, Renrui Zhang, Manyuan Zhang, Xianghao Kong, Anyi Rao, Jiahao Xie, and Si Liu. Video-MME-Logical: A Controlled Diagnostic Benchmark for Video Temporal-Logical Reasoning. In Findings of EMNLP 2026, 2026.

\[46\] Daeyong Kwon, Qiyu Wu, Shinobu Kuriya, Junghyun Koo, Shuyang Cui, Zhi Zhong, Wei-Hsiang Liao, Hiromi Wakaki, and Yuki Mitsufuji. MusTBench: Benchmarking and Advancing Temporal Grounding in Music LLMs. arXiv preprint arXiv:2605.29300, 2026.

\[47\] Baiqi Li, Kangyi Zhao, Ce Zhang, Chancharik Mitra, Jean de Dieu Nyandwi, and Gedas Bertasius. TimeBlind: A Spatio-temporal Compositionality Benchmark for Video LLMs. arXiv preprint arXiv:2602.00288, 2026.

\[48\] Caorui Li, Yu Chen, Yiyan Ji, Jin Xu, Zhenyu Cui, Shihao Li, Yuanxing Zhang, Zhenghao Song, Dingling Zhang, Ying He, et al. OmniVideoBench: Towards Audio-visual Understanding Evaluation for Omni MLLMs. In Proc. ICLR, 2026.

\[49\] Chaoyu Li, Eun Woo Im, and Pooyan Fazli. VidHalluc: Evaluating Temporal Hallucinations in Multimodal Large Language Models for Video Understanding. In Proc. CVPR, 2025.

\[50\] Guangyao Li, Yake Wei, Yapeng Tian, Chenliang Xu, Ji-Rong Wen, and Di Hu. Learning to Answer Questions in Dynamic Audio-visual Scenarios. In Proc. CVPR, 2022.

\[51\] Jiale Li, Mingrui Wu, Zixiang Jin, Hao Chen, Jiayi Ji, Xiaoshuai Sun, Liujuan Cao, and Rongrong Ji. MIHBench: Benchmarking and Mitigating Multi-image Hallucinations in Multimodal Large Language Models. In Proc. ACM MM, 2025.

\[52\] Jingyao Li, Jingyun Wang, Molin Tan, Haochen Wang, Cilin Yan, Likun Shi, Jiayin Cai, Xiaolong Jiang, and Yao Hu. CrossVid: A Comprehensive Benchmark for Evaluating Cross-video Reasoning in Multimodal Large Language Models. In Proc. AAAI, 2026.

\[53\] Junnan Li, Dongxu Li, Silvio Savarese, and Steven Hoi. BLIP-2: Bootstrapping Language-image Pre-training with Frozen Image Encoders and Large Language Models. In Proc. ICML, 2023.

\[54\] Kunchang Li, Yali Wang, Yinan He, Yizhuo Li, Yi Wang, Yi Liu, Zun Wang, Jilan Xu, Guo Chen, Ping Luo, et al. MVBench: A Comprehensive Multi-modal Video Understanding Benchmark. In Proc. CVPR, 2024.

\[55\] Yixuan Li, Changli Tang, Jimin Zhuang, Yudong Yang, Guangzhi Sun, Wei Li, Zejun Ma, and Chao Zhang. Improving LLM Video Understanding with 16 Frames Per Second. arXiv preprint arXiv:2503.13956, 2025.

\[56\] Yunxin Li, Xinyu Chen, Baotian Hu, Longyue Wang, Haoyuan Shi, and Min Zhang. VideoVista: A Versatile Benchmark for Video Understanding and Reasoning. arXiv preprint arXiv:2406.11303, 2024.

\[57\] Bin Lin, Bo Zhao, Boyong Wu, Chao Yan, Chen Wu, Cheng Yi, Chengyuan Yao, Daijiao Liu, Fei Tian, Feng Tian, et al. Step Audio 2.5 Technical Report. arXiv preprint arXiv:2605.23463, 2026.

\[58\] Jingli Lin, Runsen Xu, Shaohao Zhu, Sihan Yang, Peizhou Cao, Yunlong Ran, Miao Hu, Chenming Zhu, Yiman Xie, Yilin Long, et al. MMSI-Video-Bench: A Holistic Benchmark for Video-based Spatial Intelligence. arXiv preprint arXiv:2512.10863, 2025.

\[59\] Junming Lin, Yuxuan Wang, Zhenxin Lei, Yuxin Liu, Ruixun Liu, Yinsong Yan, Ling Wang, Minghao Han, Yunfei Chu, Shun Lei, et al. OmniReasoning: Pushing the Limits of Audio-Visual Joint Reasoning. arXiv preprint arXiv:2609.39490, 2026.

\[60\] Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. Visual Instruction Tuning. Proc. NeurIPS, 2023.

\[61\] Hongbo Liu, Peixian Chen, Sihan Liu, Peiyuan Zhang, Kai Zou, Dian Zheng, Xiaoxing Hu, Yuhao Dong, Mengdan Zhang, Yunhang Shen, et al. Video-IFBench: Evaluating Instruction Following of Multimodal LLMs in Video Understanding Scenarios. arXiv preprint arXiv:2608.25529, 2026.

\[62\] Xuyang Liu, Shihao Wang, Xinyu Wei, Minghan Li, Zeqing Wang, Zuhao Yang, Zichen Wen, and Lei Zhang. OmniCompass: A Holistic Benchmark for Omni-Modal Video Grounding and Understanding. arXiv preprint arXiv:2610.18829, 2026.

\[63\] Yuan Liu, Haodong Duan, Yuanhan Zhang, Bo Li, Songyang Zhang, Wangbo Zhao, Yike Yuan, Jiaqi Wang, Conghui He, Ziwei Liu, et al. MMBench: Is Your Multi-modal Model An All-around Player? In Proc. ECCV, 2024.

\[64\] Yuanxin Liu, Shicheng Li, Yi Liu, Yuxiang Wang, Shuhuai Ren, Lei Li, Sishuo Chen, Xu Sun, and Lu Hou. TempCompass: Do Video LLMs Really Understand Videos? In Findings of ACL, 2024.

\[65\] Yuliang Liu, Zhang Li, Mingxin Huang, Biao Yang, Wenwen Yu, Chunyuan Li, Xu-Cheng Yin, Cheng-Lin Liu, Lianwen Jin, and Xiang Bai. OCRBench: On the Hidden Mystery of OCR in Large Multimodal Models. Science China Information Sciences, 2024.

\[66\] Ke-Han Lu, Chun-Yi Kuan, and Hung-yi Lee. Speech-IFEval: Evaluating Instruction-following and Quantifying Catastrophic Forgetting in Speech-aware Language Models. arXiv preprint arXiv:2505.19037, 2025.

\[67\] Pan Lu, Hritik Bansal, Tony Xia, Jiacheng Liu, Chunyuan Li, Hannaneh Hajishirzi, Hao Cheng, Kai-Wei Chang, Michel Galley, and Jianfeng Gao. MathVista: Evaluating Mathematical Reasoning of Foundation Models in Visual Contexts. In Proc. ICLR, 2024.

\[68\] Minh-Thang Luong, Dawsen Hwang, Hoang H Nguyen, Golnaz Ghiasi, Yuri Chervonyi, Insuk Seo, Junsu Kim, Garrett Bingham, Jonathan Lee, Swaroop Mishra, et al. Towards Robust Mathematical Reasoning. In Proc. EMNLP, 2025.

\[69\] Yubo Ma, Yuhang Zang, Liangyu Chen, Meiqi Chen, Yizhu Jiao, Xinze Li, Xinyuan Lu, Ziyu Liu, Yan Ma, Xiaoyi Dong, et al. MMLongBench-Doc: Benchmarking Long-context Document Understanding with Visualizations. Proc. NeurIPS, 2024.

\[70\] Ziyang Ma, Yinghao Ma, Yanqiao Zhu, Chen Yang, Yi-Wen Chao, Ruiyang Xu, Wenxi Chen, Yuanzhe Chen, Zhuo Chen, Jian Cong, et al. MMAR: A Challenging Benchmark for Deep Reasoning in Speech, Audio, Music, and Their Mix. Proc. NeurIPS, 2025.

\[71\] Ziyang Ma, Ruiyang Xu, Zhenghao Xing, Yunfei Chu, Yuxuan Wang, Jinzheng He, Jin Xu, Pheng-Ann Heng, Kai Yu, Junyang Lin, et al. Omni-Captioner: Data Pipeline, Models, and Benchmark for Omni Detailed Perception. In Proc. ICLR, 2026.

\[72\] Karttikeya Mangalam, Raiymbek Akshulakov, and Jitendra Malik. EgoSchema: A Diagnostic Benchmark for Very Long-form Video Language Understanding. Proc. NeurIPS, 2023.

\[73\] Minesh Mathew, Dimosthenis Karatzas, and CV Jawahar. DocVQA: A Dataset for VQA on Document Images. In Proc. WACV, 2021.

\[74\] Le Thien Phuc Nguyen, Zhuoran Yu, Samuel Low Yu Hang, Subin An, Jeongik Lee, Yohan Ban, SeungEun Chung, Thanh-Huy Nguyen, JuWan Maeng, Soochahn Lee, et al. See, Hear, and Understand: Benchmarking Audiovisual Human Speech Understanding in Multimodal Large Language Models. In Proc. CVPR, 2026.

\[75\] Junbo Niu, Yifei Li, Ziyang Miao, Chunjiang Ge, Yuanhang Zhou, Qihao He, Xiaoyi Dong, Haodong Duan, Shuangrui Ding, Rui Qian, et al. OVO-Bench: How Far is Your Video-LLMs from Real-world Online Video Understanding? In Proc. CVPR, 2025.

\[76\] Roni Paiss, Ariel Ephrat, Omer Tov, Shiran Zada, Inbar Mosseri, Michal Irani, and Tali Dekel. Teaching CLIP to Count to Ten. In Proc. ICCV, 2023.

\[77\] Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. LibriSpeech: An ASR Corpus Based on Public Domain Audio Books. In Proc. ICASSP, 2015.

\[78\] Viorica Patraucean, Lucas Smaira, Ankush Gupta, Adria Recasens, Larisa Markeeva, Dylan Banarse, Skanda Koppula, Mateusz Malinowski, Yi Yang, Carl Doersch, et al. Perception test: A diagnostic benchmark for multimodal video models. Proc. NeurIPS, 2023.

\[79\] Reza Pourreza, Rishit Dagli, Apratim Bhattacharyya, Sunny Panchal, Guillaume Berger, and Roland Memisevic. Can Vision-Language Models Answer Face to Face Questions in the Real-World? In Proc. ICLR, 2026.

\[80\] Valentina Pyatkin, Saumya Malik, Victoria Graf, Hamish Ivison, Shengyi Huang, Pradeep Dasigi, Nathan Lambert, and Hanna Hajishirzi. Generalizing Verifiable Instruction Following. Proc. NeurIPS, 2025.

\[81\] Qwen Team. Qwen3.5: Towards Native Multimodal Agents, February 2026. URL https://qwen.ai/blog?id= qwen3.5.

\[82\] Qwen Team. Qwen3.6-35B-A3B: Agentic Coding Power, Now Open to All, April 2026. URL https://qwen.ai/ blog?id=qwen3.6-35b-a3b.

\[83\] Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. Robust Speech Recognition via Large-scale Weak Supervision. In Proc. ICML, 2023.

\[84\] David Rein, Betty Li Hou, Asa Cooper Stickland, Jackson Petty, Richard Yuanzhe Pang, Julien Dirani, Julian Michael, and Samuel R Bowman. GPQA: A Graduate-level Google-proof Q&A Benchmark. arXiv preprint arXiv:2311.12022, 2023.

\[85\] Jonathan Roberts, Mohammad Reza Taesiri, Ansh Sharma, Akash Gupta, Samuel Roberts, Ioana Croitoru, Simion-Vlad Bogolin, Jialu Tang, Florian Langer, Vyas Raina, et al. ZeroBench: An Impossible Visual Benchmark for Contemporary Large Multimodal Models. arXiv preprint arXiv:2502.09696, 2025.

\[86\] Sakshi Sakshi, Utkarsh Tyagi, Sonal Kumar, Ashish Seth, Ramaneswaran Selvakumar, Oriol Nieto, Ramani Duraiswami, Sreyan Ghosh, and Dinesh Manocha. MMAU: A Massive Multi-task Audio Understanding and Reasoning Benchmark. In Proc. ICLR, 2025.

\[87\] ByteDance Seed. Seed2.0, 2026. URL https://seed.bytedance.com/en/seed2.

\[88\] Ziyao Shangguan, Chuhan Li, Yuxuan Ding, Yanan Zheng, Yilun Zhao, Tesca Fitzgerald, and Arman Cohan. TOMATO: Assessing Visual Temporal Reasoning Capabilities in Multimodal Foundation Models. In Proc. ICLR, 2025.

\[89\] Yang Shi, Huanqian Wang, Xie Xie, Huanyao Zhang, Lijie Zhao, Xinfeng Li, Chaoyou Fu, Zhuoer Wen, Wenting Liu, Zhuoran Zhang, et al. MME-VideoOCR: Evaluating OCR-based Capabilities of Multimodal LLMs in Video Scenarios. Proc. NeurIPS, 2025.

\[90\] Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, et al. OpenAI GPT-5 System Card. arXiv preprint arXiv:2601.03267, 2025.

\[91\] Enxin Song, Yinuo Xu, Shusheng Yang, Wenhao Chai, and Jiatao Gu. Video-Index: A Curated Meta-Benchmark for Video Understanding. arXiv preprint arXiv:2610.00960, 2026.

\[92\] Yueqi Song, Tianyue Ou, Yibo Kong, Zecheng Li, Graham Neubig, and Xiang Yue. VisualPuzzles: Decoupling Multimodal Reasoning Evaluation from Domain Knowledge. arXiv preprint arXiv:2504.10342, 2025.

\[93\] Guangzhi Sun, Yudong Yang, Jimin Zhuang, Changli Tang, Yixuan Li, Wei Li, Zejun MA, and Chao Zhang. video-SALMONN-o1: Reasoning-enhanced Audio-visual Large Language Model. In Proc. ICML, 2025.

\[94\] Kim Sung-Bin, Oh Hyun-Bin, Lee Jung-Mok, Arda Senocak, Joon Son Chung, and Tae-Hyun Oh. AVHBench: A Cross-modal Hallucination Benchmark for Audio-visual Large Language Models. In Proc. ICLR, 2025.

\[95\] Changli Tang, Wenyi Yu, Guangzhi Sun, Xianzhao Chen, Tian Tan, Wei Li, Lu Lu, Zejun Ma, and Chao Zhang. Extending Large Language Models for Speech and Audio Captioning. In Proc. ICASSP, 2024.

\[96\] Changli Tang, Wenyi Yu, Guangzhi Sun, Xianzhao Chen, Tian Tan, Wei Li, Lu Lu, Zejun Ma, and Chao Zhang. SALMONN: Towards Generic Hearing Abilities for Large Language Models. In Proc. ICLR, 2024.

\[97\] Changli Tang, Yixuan Li, Yudong Yang, Jimin Zhuang, Guangzhi Sun, Wei Li, Zejun Ma, and Chao Zhang. video- SALMONN 2: Captioning-Enhanced Audio-Visual Large Language Models. arXiv preprint arXiv:2506.15220, 2025.

\[98\] Changli Tang, Tianyi Wang, Fengyun Rao, Jing Lyu, and Chao Zhang. D-ORCA: Dialogue-centric Optimization for Robust Audio-visual Captioning. arXiv preprint arXiv:2602.07960, 2026.

\[99\] Keda Tao, Yuhua Zheng, Jia Xu, Wenjie Du, Kele Shao, Hesong Wang, Xueyi Chen, Xin Jin, Junhan Zhu, Bohan Yu, et al. LVOmniBench: Pioneering Long Audio-video Understanding Evaluation for Omnimodal LLMs. arXiv preprint arXiv:2603.19217, 2026.

\[100\] Artificial Analysis Team. Artificial Analysis Long Context Reasoning Benchmark(LCR), 2025.

\[101\] Gemini Robotics Team, Saminda Abeyruwan, Joshua Ainslie, Jean-Baptiste Alayrac, Montserrat Gonzalez Arenas, Travis Armstrong, Ashwin Balakrishna, Robert Baruch, Maria Bauza, Michiel Blokzijl, et al. Gemini Robotics: Bringing AI into the Physical World. arXiv preprint arXiv:2503.20020, 2025.

\[102\] Kimi Team, Tongtong Bai, Yifan Bai, Yiping Bao, Jianfeng Cai, Xinyuan Cai, Peizhou Cao, Yuxuan Cao, Ziwei Chai, Y Charles, et al. Kimi K3: Open Frontier Intelligence. arXiv preprint arXiv:2607.24653, 2026.

\[103\] Kwai Keye Team, Bin Wen, Changyi Liu, Chengru Song, Chongling Rao, Guowang Zhang, Han Li, Haonan Fan, Hengrui Ju, Jiankang Chen, et al. Kwai Keye-VL-2.0 Technical Report. arXiv preprint arXiv:2606.10651, 2026.

\[104\] Qwen Team. Qwen3.8-Omni: Towards Native Omni-Modal Agents. arXiv preprint arXiv:2609.25611, 2026.

\[105\] Qwen Team et al. Qwen3 technical report. arXiv preprint arXiv:2505.09388, 2025.

\[106\] Shengbang Tong, Ellis Brown, Penghao Wu, Sanghyun Woo, Manoj Middepogu, Sai C Akula, Jihan Yang, Shusheng Yang, Adithya Iyer, Xichen Pan, et al. Cambrian-1: A Fully Open, Vision-centric Exploration of Multimodal LLMs. Proc. NeurIPS, 2024.

\[107\] Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. VoxPopuli: A Large-scale Multilingual Speech Corpus for Representation Learning, Semi-supervised Learning and Interpretation. In Proc. ACL-IJCNLP, 2021.

\[108\] Dingdong Wang, Junan Li, Jincenzi Wu, Dongchao Yang, Xueyuan Chen, Tianhua Zhang, and Helen Meng. MMSU: A Massive Multi-task Spoken Language Understanding and Reasoning Benchmark. In Proc. ICLR, 2026.

\[109\] Jiahao Wang, An Ping, Yanghai Wang, Yuanxing Zhang, Shihao Li, Hanyan Bian, Yichi Ren, Yize Zhang, Han Wang, Haowen Chen, et al. OmniCap-IF: Benchmarking and Improving Instruction Following Abilities for Omni-Video Captioning. arXiv preprint arXiv:2606.08572, 2026.

\[110\] Ke Wang, Junting Pan, Weikang Shi, Zimu Lu, Houxing Ren, Aojun Zhou, Mingjie Zhan, and Hongsheng Li. Measuring Multimodal Mathematical Reasoning with Math-vision Dataset. Proc. NeurIPS, 2024.

\[111\] Weihan Wang, Zehai He, Wenyi Hong, Yean Cheng, Xiaohan Zhang, Ji Qi, Ming Ding, Xiaotao Gu, Shiyu Huang, Bin Xu, et al. LVBench: An Extreme Long Video Understanding Benchmark. In Proc. ICCV, 2025.

\[112\] Weiyun Wang, Zhangwei Gao, Lixin Gu, Hengjun Pu, Long Cui, Xingguang Wei, Zhaoyang Liu, Linglin Jing, Shenglong Ye, Jie Shao, et al. InternVL3.5: Advancing Open-source Multimodal Models in Versatility, Reasoning, and Efficiency. arXiv preprint arXiv:2508.18265, 2025.

\[113\] Yu Wang, Xinsheng Wang, Pengcheng Zhu, Jie Wu, Hanzhao Li, Heyang Xue, Yongmao Zhang, Lei Xie, and Mengxiao Bi. Opencpop: A High-quality Open Source Chinese Popular Song Corpus for Singing Voice Synthesis. arXiv preprint arXiv:2201.07429, 2022.

\[114\] Yubo Wang, Xueguang Ma, Ge Zhang, Yuansheng Ni, Abhranil Chandra, Shiguang Guo, Weiming Ren, Aaran Arulraj, Xuan He, Ziyan Jiang, et al. MMLU-Pro: A More Robust and Challenging Multi-task Language Understanding Benchmark. Proc. NeurIPS, 2024.

\[115\] Zirui Wang, Mengzhou Xia, Luxi He, Howard Chen, Yitao Liu, Richard Zhu, Kaiqu Liang, Xindi Wu, Haotian Liu, Sadhika Malladi, et al. CharXiv: Charting Gaps in Realistic Chart Understanding in Multimodal LLMs. Proc. NeurIPS, 2024.

\[116\] Benno Weck, Pablo Puentes, Andrea Poltronieri, Satyajeet Prabhu, and Dmitry Bogdanov. HumMusQA: A Human-written Music Understanding QA Benchmark Dataset. In Proc. NLP4MusA, 2026.

\[117\] Haoning Wu, Dongxu Li, Bei Chen, and Junnan Li. LongVideoBench: A Benchmark for Long-context Interleaved Video-language Understanding. Proc. NeurIPS, 2024.

\[118\] Peiran Wu, Yunze Liu, Zhengdong Zhu, Enmin Zhou, and Junxiao Shen. UGC-VideoCaptioner: An Omni UGC Video Detail Caption Model and New Benchmarks. arXiv preprint arXiv:2507.11336, 2025.

\[119\] X.ai. Grok-1.5 Vision Preview, April 2024. URL https://x.ai/news/grok-1.5v.

\[120\] Junbin Xiao, Xindi Shang, Angela Yao, and Tat-Seng Chua. NExT-QA: Next Phase of Question-answering to Explaining Temporal Actions. In Proc. CVPR, 2021.

\[121\] Tianyu Xie, Jinfa Huang, Yuexiao Ma, Rongfang Luo, Yan Yang, Qingchuan Ma, Wang Chen, Yuhui Zeng, Yixuan Zou, Zhiqiang Lu, et al. SocialOmni: Benchmarking Audio-visual Social Interactivity in Omni Models. arXiv preprint arXiv:2603.16859, 2026.

\[122\] Zijie Xin, Tianyi Wang, Daoze Zhang, Jie Yang, Changli Tang, Qijie Wei, Fengyun Rao, and Xirong Li. Can Omni-modal LLMs Understand Spoken Intentions? arXiv preprint arXiv:2611.24706, 2026.

\[123\] Jin Xu, Zhifang Guo, Jinzheng He, Hangrui Hu, Ting He, Shuai Bai, Keqin Chen, Jialin Wang, Yang Fan, Kai Dang, Bin Zhang, Xiong Wang, Yunfei Chu, and Junyang Lin. Qwen2.5-Omni Technical Report. arXiv preprint arXiv:2503.20215, 2025.

\[124\] Chao-Han Huck Yang, Sreyan Ghosh, Qing Wang, Jaeyeon Kim, Hengyi Hong, Sonal Kumar, Guirui Zhong, Zhifeng Kong, S Sakshi, Vaibhavi Lokegaonkar, et al. Multi-domain Audio Question Answering Benchmark Toward Acoustic Content Reasoning. In Proc. ICASSP, 2026.

\[125\] Chen Yang, Chufan Yu, Hanfu Chen, Jie Zhu, Jingqi Chen, Ke Chen, Wenxuan Wang, Yang Wang, Yaozhou Jiang, Yi Jiang, et al. Moss-Audio Technical Report. arXiv preprint arXiv:2606.01802, 2026.

\[126\] Jihan Yang, Shusheng Yang, Anjali W Gupta, Rilyn Han, Li Fei-Fei, and Saining Xie. Thinking in Space: How Multimodal Large Language Models See, Remember, and Recall Spaces. In Proc. CVPR, 2025.

\[127\] Yudong Yang, Jimin Zhuang, Guangzhi Sun, Changli Tang, Yixuan Li, Peihan Li, Yifan Jiang, Wei Li, Zejun Ma, and Chao Zhang. Audio-centric Video Understanding Benchmark without Text Shortcut. In Proc. EMNLP, 2025.

\[128\] Zhibo Yang, Jun Tang, Zhaohai Li, Pengfei Wang, Jianqiang Wan, Humen Zhong, Xuejing Liu, Mingkun Yang, Peng Wang, Shuai Bai, et al. CC-OCR: A Comprehensive and Challenging OCR Benchmark for Evaluating Large Multimodal Models in Literacy. In Proc. ICCV, 2025.

\[129\] Licheng Yu, Patrick Poirson, Shan Yang, Alexander C Berg, and Tamara L Berg. Modeling Context in Referring Expressions. In Proc. ECCV, 2016.

\[130\] Xiang Yue, Yuansheng Ni, Kai Zhang, Tianyu Zheng, Ruoqi Liu, Ge Zhang, Samuel Stevens, Dongfu Jiang, Weiming Ren, Yuxuan Sun, et al. MMMU: A Massive Multi-discipline Multimodal Understanding and Reasoning Benchmark for Expert AGI. In Proc. CVPR, 2024.

\[131\] Xiang Yue, Tianyu Zheng, Yuansheng Ni, Yubo Wang, Kai Zhang, Shengbang Tong, Yuxuan Sun, Botao Yu, Ge Zhang, Huan Sun, et al. MMMU-Pro: A More Robust Multi-discipline Multimodal Understanding Benchmark. In Proc. ACL, 2025.

\[132\] Yongyi Zang, Sean O’Brien, Taylor Berg-Kirkpatrick, Julian McAuley, and Zachary Novack. Are You Really Listening? Boosting Perceptual Awareness in Music-QA Benchmarks. arXiv preprint arXiv:2504.00369, 2025.

\[133\] Aohan Zeng, Xin Lv, Zhenyu Hou, Zhengxiao Du, Qinkai Zheng, Bin Chen, Da Yin, Chendi Ge, Chenghua Huang, Chengxing Xie, et al. GLM-5: From Vibe Coding to Agentic Engineering. arXiv preprint arXiv:2602.15763, 2026.

\[134\] Binbin Zhang, Hang Lv, Pengcheng Guo, Qijie Shao, Chao Yang, Lei Xie, Xin Xu, Hui Bu, Xiaoyu Chen, Chenchen Zeng, et al. WenetSpeech: A 10000+ Hours Multi-domain Mandarin Corpus for Speech Recognition. In Proc. ICASSP, 2022.

\[135\] Chenshuang Zhang, Kyeong Seon Kim, Chengxin Liu, and Tae-Hyun Oh. SVHalluc: Benchmarking Speech-Vision Hallucination in Audio-Visual Large Language Models. arXiv preprint arXiv:2606.02642, 2026.

\[136\] Jun Zhang, Teng Wang, Yuying Ge, Yixiao Ge, Xinhao Li, and Limin Wang. TimeLens: Rethinking Video Temporal Grounding with Multimodal LLMs. In Proc. CVPR, 2026.

\[137\] Tao Zhang, Chenglin Zhu, Yanjun Shen, Wenjing Luo, Yan Zhang, Hao Liang, Fan Yang, Mingan Lin, Yujing Qiao, Weipeng Chen, et al. CFBench: A Comprehensive Constraints-following Benchmark for LLMs. In Proc. ACL, 2025.

\[138\] Yilun Zhao, Haowei Zhang, Lujing Xie, Tongyan Hu, Guo Gan, Yitao Long, Zhiyuan Hu, Weiyuan Chen, Chuhan Li, Zhijian Xu, et al. MMVU: Measuring Expert-level Multi-discipline Video Understanding. In Proc. CVPR, 2025.

\[139\] Fengzhe Zhou, Jiannan Huang, Jialuo Li, Deva Ramanan, and Humphrey Shi. PAI-Bench: A Comprehensive Benchmark for Physical AI. In Proc. CVPR, 2026.

\[140\] Jeffrey Zhou, Tianjian Lu, Swaroop Mishra, Siddhartha Brahma, Sujoy Basu, Yi Luan, Denny Zhou, and Le Hou. Instruction-following Evaluation for Large Language Models. arXiv preprint arXiv:2311.07911, 2023.

\[141\] Junjie Zhou, Yan Shu, Bo Zhao, Boya Wu, Zhengyang Liang, Shitao Xiao, Minghao Qin, Xi Yang, Yongping Xiong, Bo Zhang, et al. MLVU: Benchmarking Multi-task Long Video Understanding. In Proc. CVPR, 2025.

\[142\] Runjie Zhou, Youbo Shao, Haoyu Lu, Bowei Xing, Tongtong Bai, Yujie Chen, Jie Zhao, Lin Sui, Haotian Yao, Zijia Zhao, et al. WorldVQA: Measuring Atomic World Knowledge in Multimodal Large Language Models. arXiv preprint arXiv:2602.02537, 2026.

\[143\] Zitang Zhou, Ke Mei, Yu Lu, Tianyi Wang, and Fengyun Rao. HarmonySet: A Comprehensive Dataset for Understanding Video-music Semantic Alignment and Temporal Synchronization. In Proc. CVPR, 2025.

\[144\] Ziwei Zhou, Rui Wang, Zuxuan Wu, and Yu-Gang Jiang. Daily-Omni: Towards Audio-visual Reasoning with Temporal Alignment across Modalities. arXiv preprint arXiv:2505.17862, 2025.

\[145\] Chengke Zou, Xingang Guo, Rui Yang, Junyu Zhang, Bin Hu, and Huan Zhang. DynaMath: A Dynamic Visual Benchmark for Evaluating Mathematical Reasoning Robustness of Vision Language Models. In Proc. ICLR, 2025.

## Footnotes

1 For existing models, we report official results where available and our own evaluations otherwise. 2 AVHBench results are reported as the sample-wise accuracy across all samples in the judgment tasks. 3 SVHalluc results are reported as the sample-wise accuracy across all samples. 4 HarmonySet results are reported as the overall score judged by GPT-4o following official settings. 5 In audio-visual interaction evaluation, O-IN-Bench is evaluated with GPT-6-Luna as the judge following official settings, and the other benchmarks with GPT-6.1-Sol. 6 ODU-Bench results are reported as the average score of the AV | AO subsets, respectively. 7 SocialOmni results are reported in the order Who | When | How (QGold). 8 In audio-visual captioning evaluation, Omni-Cloze and UGCVideoCap results are judged by GPT-4o following official settings, DVD-Bench (En) results are judged by Qwen3-235B-A22B following official settings, and results of other benchmarks are judged by GPT-6.1-Sol. 9 video-SALMONN 2 testset results are reported as the total error rate, where lower values indicate better performance. 10 DVD-Bench (En) results are reported as speaker accuracy. 11 OmniCap-IF results are reported as CSR | ISR.

1 For existing models, we report official results where available and our own evaluations otherwise. 2 AVHBench results are reported as the sample-wise accuracy across all samples in the judgment tasks. 3 SVHalluc results are reported as the sample-wise accuracy across all samples. 4 HarmonySet results are reported as the overall score judged by GPT-4o following official settings. 5 In audio-visual interaction evaluation, O-IN-Bench is evaluated with GPT-6-Luna as the judge following official settings, and the other benchmarks with GPT-6.1-Sol. 6 ODU-Bench results are reported as the average score of the AV | AO subsets, respectively. 7 SocialOmni results are reported in the order Who | When | How (QGold). 8 In audio-visual captioning evaluation, Omni-Cloze and UGCVideoCap results are judged by GPT-4o following official settings, DVD-Bench (En) results are judged by Qwen3-235B-A22B following official settings, and results of other benchmarks are judged by GPT-6.1-Sol. 9 video-SALMONN 2 testset results are reported as the total error rate, where lower values indicate better performance. 10 DVD-Bench (En) results are reported as speaker accuracy. 11 OmniCap-IF results are reported as CSR | ISR.

1 For existing models, we report official results where available and our own evaluations otherwise. 2 Video-IFBench results are reported as TCSR | TISR. 3 VidHalluc results are reported as the average score across the four subtasks: BQA, MCQ, TSH, and STH. 4 MMBench-Video scores are reported on a scale of 0–3. 5 TemporalBench results are reported using the overall MBA score. 6 F-16-NBA is reported as accuracy. 7 TimeLens results are reported as mean IoU.

1 For existing models, we report official results where available and our own evaluations otherwise. 2 Video-IFBench results are reported as TCSR | TISR. 3 VidHalluc results are reported as the average score across the four subtasks: BQA, MCQ, TSH, and STH. 4 MMBench-Video scores are reported on a scale of 0–3. 5 TemporalBench results are reported using the overall MBA score. 6 F-16-NBA is reported as accuracy. 7 TimeLens results are reported as mean IoU.

1 GigaSpeech, VoxPopuli, and LibriSpeech results are reported as WER. WenetSpeech results are reported as CER. 2 LibriSpeech results are reported as the WER results of test-clean | test-other subsets. 3 WenetSpeech results are reported as the CER results of net | meeting subsets. 4 MIR-1K and Opencpop results are reported as CER. 5 Audio MultiChallenge results are reported as the average pass rate.
