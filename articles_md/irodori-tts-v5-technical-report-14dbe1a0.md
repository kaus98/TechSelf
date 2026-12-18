---
title: "Irodori-TTS v5 Technical Report"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.20156"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:57:52+00:00"
tags: []
---

# Irodori-TTS v5 Technical Report

_Original: https://arxiv.org/pdf/2612.20156_

Chihiro Arata

Independent Researcher

## Abstract

We present Irodori-TTS v5, an open Japanese text-to-speech model. It is a diffusion transformer trained with flow matching that generates the continuous latents of an audio variational autoencoder (VAE). A single model supports zero-shot voice cloning from up to 120 seconds of reference audio, voice design from a free-form description of the speaker, style control from a description of the delivery, local control through tags written inside the text, and continuation of an existing recording. It is trained on about 123,000 hours of speech whose captions and tags were written by a fine-tuned audio language model. On the Joyo Kanji Yomi Benchmark: Parakeet Edition, Irodori-TTS v5 reaches a reading accuracy of 95.1% without reference audio, the highest among the open models we compare with. We also release a MeanFlow-distilled model that generates in four steps without classifier-free guidance and stays close to the 40-step model in reading accuracy and speaker similarity. Code and weights are available at https: //github.com/Aratako/Irodori-TTS and https://huggingface.co/Aratako/Irodori-TTS-v5-Small.

## 1 Introduction

Open text-to-speech (TTS) models have improved quickly. Most recent systems are autoregressive language models over discrete audio tokens, such as Fish Audio S2 Pro \[1\], Fish Audio Drama 3 \[2\], Qwen3-TTS \[3\], Sarashina2.2-TTS \[4\], and T5Gemma-TTS \[5\]. They clone a voice from a short recording, and several of them follow natural-language instructions or tags written inside the text. A second line of work generates speech without autoregression, by diffusion or flow matching \[6, 7, 8\]. Within it, Echo-TTS \[9\] showed that a diffusion transformer over continuous audio latents, conditioned on text and on a long speaker reference through joint attention, produces high-quality speech with a simple architecture. Japanese is a demanding language for these models. The reading of a kanji depends on its context, and since recent models read raw text without a phonemizer, the model has to resolve it on its own; wrong readings remain a characteristic error \[4\]. Most open models are also multilingual, with Japanese as one language among many, and the controls that make speech expressive, such as describing a voice or a manner of speaking in words, are less developed for Japanese than for English and Chinese. This report describes Irodori-TTS v5, an open Japanese TTS model built on the design of Echo-TTS. It generates the continuous latents of an audio variational autoencoder (VAE) with a diffusion transformer trained by flow matching, and a single model accepts text together with any of the following controls:

- **Voice cloning** from one or more reference recordings, up to 120 seconds in total.

- **Voice design** from a Voice caption, a free-form description of the speaker, without any reference audio.

- **Style control** through a Style caption, which describes how the utterance is delivered and can be combined with either a designed or a cloned voice.

- **Tags** written inside the text, which control delivery and non-verbal sounds at the place where they are written.

- **Continuation** of an existing recording, which also extends generation beyond the 60 seconds of a single pass.

![Figure 1](assets/irodori-tts-v5-technical-report-14dbe1a0/figure-01.png)

*Figure 1: Architecture of Irodori-TTS v5. The conditions are encoded separately, and the diffusion transformer attends to all encoded conditions in every block. The Duration Predictor sets the number of frames before sampling starts.*

Three components support the model. The first is an audio VAE derived from the DAC-VAE of SAM Audio \[10, 11\], with a latent reduced to 32 dimensions and aligned with a self-supervised speech model, following Semantic-VAE \[12\] and CALM \[13\]. The second is an audio annotator, a fine-tuned audio language model that writes the captions and tags of the training data, about 123,000 hours of speech, and reports problems that are used to filter it. The third is a MeanFlow distillation \[14, 15\] that turns the model into one that generates in four steps without classifier-free guidance; the distilled model supports all controls except voice design. On the Joyo Kanji Yomi Benchmark: Parakeet Edition, Irodori-TTS v5 reads kanji more accurately than the open models we compare with, at 95.1% reading accuracy without reference audio. In voice cloning, speaker similarity increases with the amount of reference audio up to the full 120 seconds, and the four-step distilled model stays close to the 40-step model in both reading accuracy and speaker similarity. We release the code, including the training code and configurations, and the weights of the model (Irodori-TTS v5 Small, 1.19 B parameters), of the distilled model, and of the audio VAE under the MIT license.1

## 2 Architecture

Irodori-TTS v5 generates speech as a sequence of continuous audio-VAE latents, which the VAE decodes to a 48 kHz waveform. The generator is a diffusion transformer (DiT) \[16\] trained with flow matching in its rectified flow form \[17, 18\], and a separate Duration Predictor estimates the length of the output from the text. Figure 1 gives an overview, and Appendix A lists the sizes of the released model.

### 2.1 Overview

The model takes five conditions (Table 1). Only the text is required at inference; the others are optional. The *text* is what is spoken and may contain *tags*, annotations that are not spoken. The speaker is chosen either by

*Table 1: The five conditions of the model.*

Condition Input Encoder Used for

Text Text with tags Text backbone and projector Spoken content Speaker Reference audio latents Speaker reference encoder Voice cloning Voice Voice caption Caption backbone and Voice projector Voice design Style Style caption Caption backbone and Style projector Delivery Prefix Preceding audio latents Prefix encoder Continuation

*reference audio* or by a *Voice caption*, a free-form description of the voice. A *Style caption* describes how the utterance is delivered. *Preceding audio* is an existing recording that the model continues.

### 2.2 Audio VAE

Audio is represented by the latents of Semantic-DACVAE-Japanese-32dim2, a variational autoencoder derived from the DAC-VAE released with SAM Audio \[10, 11\]. DAC-VAE keeps the convolutional encoder and decoder of the Descript Audio Codec \[19\] and replaces its residual vector quantizer with a Gaussian bottleneck. It encodes 48 kHz audio at 25 latent frames per second. Our variant reduces the latent from 128 to 32 dimensions per frame, which gives the generator a smaller target to predict, and aligns the latent with the features of a self-supervised speech model (Section 3.1).

### 2.3 Rectified Flow Transformer

The rectified flow transformer follows the design of Echo-TTS \[9\]: each condition is encoded by its own encoder, and a DiT attends to all encoded conditions while it denoises the latent sequence. We keep the DiT block of Echo-TTS and change what surrounds it. The byte-level text encoder is replaced by a pretrained language model, the Voice caption and the Style caption are added as conditions, and a Duration Predictor sets the length of the output. The encoder of the preceding audio follows the latent-prefix encoder that Echo-TTS introduces for block-wise generation.

#### 2.3.1 Condition Encoders

The text is encoded by a pretrained ModernBERT-Ja backbone \[20, 21\] **Text and caption encoders.** followed by a small projector. Captions have a second backbone of the same architecture with its own weights. The Voice caption and the Style caption pass through this backbone separately and have separate projectors, so they remain two conditions that can be dropped or guided independently.

The latents of the reference audio are grouped into patches of **Speaker reference and prefix encoders.** four frames and encoded by a transformer; the mean of its output is prepended as a summary token. The preceding audio of a continuation has an encoder of the same structure with its own weights.

#### 2.3.2 Diffusion Transformer

The DiT predicts the velocity of the noisy latent sequence at a given flow time. Each block consists of a joint attention layer and a SwiGLU MLP \[22\], both modulated by the flow time through a low-rank adaptive normalization \[23\]. The attention uses query-key normalization \[24\] and a gate on its output \[25\]. In the joint attention, queries come from the target frames, and keys and values are the concatenation of the target frames and the five encoded conditions, each condition with its own key and value projections. One attention operation thus serves as self-attention and as cross-attention to all conditions. Because the conditions stay separate sequences inside the attention, any subset of them can be removed by masking its keys. This is what allows a condition to be absent, and it gives classifier-free guidance a separate unconditional branch for each condition (Section 2.5). The same holds for the two captions: the Voice caption says who speaks and the Style caption says how, and keeping them apart lets a Style caption be combined with either a

described voice or a cloned one. Rotary position embeddings \[26\] are applied to half of the attention heads. The target frames and the preceding audio share one time axis, so that the model continues exactly where the preceding audio ends; the other conditions carry no position.

#### 2.3.3 Duration Predictor

A flow model generates a sequence of a fixed length, so the number of frames must be known before sampling starts. Echo-TTS does not predict it: its base model always generates a zero-padded 30-second sequence. We instead predict the length from the text, which lets one model cover utterances of any length up to 60 seconds without spending computation on padding. The Duration Predictor is a small network on top of the encoded text. Every text token predicts its own duration, and the length of the utterance is the sum over the tokens, so the prediction grows with the text. The speaker and caption conditions modulate the token durations, since the same text takes a different time for a different speaker or delivery. Tags do not fit a plain sum over tokens and are treated according to their meaning (Section 2.4). A free-form tag such as \[long pause\] describes one event whose duration does not depend on how many words describe it, so its tokens are pooled into a single unit with one duration. A scoped tag such as \<slow\> is not spoken; it has no duration of its own and instead scales the durations of the text it encloses by a predicted rate. The predicted length can be scaled or overridden by the user.

### 2.4 Inputs and Controls

The model reads text without a phonemizer or any other language-specific front end: the text is **Text.** tokenized with the subword tokenizer of ModernBERT-Ja. Kanji readings, which depend on context in Japanese, are therefore resolved by the model itself.

Two kinds of tags can be written inside the text, in the format of Fish Audio Drama 3 \[2\]. A **Tags.** *free-form tag* is a short English description in square brackets, such as \[soft breathy giggle\]. It describes a non-verbal sound or a manner of delivery at the place where it is written, and is tokenized like ordinary text, so it is not limited to a fixed list. A *scoped tag* encloses the span of text it applies to. There are seven: whisper, emphasis, soft, fast, slow, stress, and forceful, each with an opening and a closing control token.

The Voice caption and the Style caption are free-form descriptions in Japanese or English, **Captions.** written as full sentences or as a list of keywords. The Voice caption describes the speaker, for example age, gender, pitch, and timbre, and generates a voice without any reference audio (*voice design*). The Style caption describes the delivery of the utterance, for example emotion, pace, and manner of speaking.

Voice cloning takes one or more reference clips of a speaker, up to 120 seconds in total, **Reference audio.** and needs no transcript of them. Reference audio and a Voice caption are two ways to specify the same thing, the speaker, and one utterance uses one of them.

Continuation takes an existing recording and its transcript and generates the speech **Preceding audio.** that follows, in the same voice and recording conditions. It is also how texts longer than one generation are produced: each piece is generated as a continuation of the audio before it.

The controls act at different ranges. The Voice caption or the reference audio fixes **Combining controls.** the speaker, the Style caption sets the delivery of the whole utterance, and tags change the delivery locally, at the place where they are written. They can therefore be combined: a designed or cloned voice can be given a Style caption for the overall mood and tags for what changes within the utterance. Table 2 shows examples.

### 2.5 Sampling and Guidance

Starting from Gaussian noise of the predicted length, the latent sequence is obtained by integrating the predicted velocity from t = 1 (noise) to t = 0 (data) with Euler steps, 40 by default. One generation covers up to 60 seconds.

*Table 2: Examples of the controls, alone and combined.*

Control Example

Voice caption An adult man with a warm, smooth, low-pitched voice. 落ち着いた丁寧な話し方。一定のペースで、明瞭に語る。 Style caption \[hesitant, shy\]あの. . . . . . \[soft inhale\]これ、受け取ってもらえますか。 Free-form tags \[stern, commanding\]いいか、\<emphasis\>必ず時間通りに\</emphasis\>来い。 Scoped tags

Combined Voice caption: A young woman with a bright, clear, slightly high-pitched voice. Style caption: Cheerful and energetic, speaking briskly with crisp articulation. Text: \[cheerful, animated\]おはようございます!今日も一日、よろしくお願いしま す。

We use classifier-free guidance \[27\] with an independent term for every condition. Let v(c) be the velocity with all given conditions and v(c\\k) the velocity with condition k removed. The guided velocity is

![Equation 1](assets/irodori-tts-v5-technical-report-14dbe1a0/eq-01.png)

![Equation 2](assets/irodori-tts-v5-technical-report-14dbe1a0/eq-02.png)

where sk is the guidance scale of condition k. Following the idea of restricting guidance to an interval of the sampling trajectory \[28\], each term has its own interval and is applied only at flow times t ≥τk. Tags need separate treatment, because they are part of the text: removing the text also removes them, so Eq. (1) alone cannot guide them independently of the spoken words. We therefore split the text term in two. Let cplain be the conditions with all tags removed from the text while the spoken words stay. The text term of Eq. (1) becomes (︁ )︁ (︁ )︁ (2) v(cplain) −v(c\\text) v(c) −v(cplain) gtext(t) + gtag(t) ,

where the first part guides the words and the second part guides the tags, each with its own scale and interval. Where gtag(t) = gtext(t) this is the ordinary text term; a larger tag scale makes the tags act more strongly without changing how closely the words are followed. The split costs one additional branch, the text without its tags. The default scales and intervals are listed in Appendix A.

## 3 Training

The audio VAE is trained first and then frozen. The rectified flow transformer is then trained on its latents in three phases: the flow model, the Duration Predictor, and an optional distillation into a few-step model. Appendix A lists the hyperparameters of the three phases.

### 3.1 Audio VAE

We fine-tune the released DAC-VAE on about 20,000 hours of audio: about 19,000 hours of Japanese speech and about 1,000 hours of speech in other languages, with a very small amount of music and environmental sound. The encoder, the bottleneck, and the decoder are all trained, with the objective of the Descript Audio Codec \[19\], that is, a multi-scale mel-spectrogram reconstruction loss, an adversarial loss with multi-period and multi-band spectrogram discriminators, and a feature-matching loss, together with the KL term of the VAE. The watermarking branch of the original model is not used. In addition, we distill a self-supervised speech model into the latent, following Semantic-VAE \[12\] and CALM \[13\]. The features of the 23rd layer of a frozen WavLM-Large \[29\], the layer that Semantic-VAE uses, are interpolated to the frame rate of the latent and passed through a small projection, and a cosine-similarity loss aligns the latent with them. Semantic-VAE reports that such alignment makes the latent easier for a downstream TTS model to learn. The 32-dimensional model was obtained in two stages. We first fine-tuned the model with its original 128-dimensional latent, and then replaced the bottleneck with a 32-dimensional one and continued training of the whole model for 300,000 steps.

### 3.2 Rectified Flow Transformer

The rectified flow transformer is trained on the latents of the frozen audio VAE.

#### 3.2.1 Data and Annotation

The training data is an internal collection of about 96,000 hours of Japanese speech and about 27,000 **Data.** hours of English speech, measured after processing and filtering. A clip is at most 60 seconds long. The processing differs between sources, but in general consists of segmentation into clips, removal of segments in which music or singing overlaps the speech, detected with the audio event detection of FireRedVAD \[30\], and, for part of the data, removal of background sound with a Mel-Band RoFormer \[31\] and assignment of speaker labels by diarization \[32\]. Speaker labels are what make voice cloning trainable: the reference audio of a clip is taken from other clips of the same speaker.

The captions and tags come from an audio annotator that we built for this purpose by **Annotation.** fine-tuning Qwen3-Omni \[33\]. Given a clip and its transcript, the annotator writes a Voice caption and a Style caption and returns the transcript with tags inserted. It also reports problems of the clip in words, such as a mismatch between the audio and the transcript, background noise or music, or the presence of more than one speaker. We annotated the whole collection and used these reports to filter it. The captions were then rephrased by text language models into several variants per clip, in Japanese and in English and in different forms such as full sentences and keyword lists; training picks one variant at random each time a clip is read.

#### 3.2.2 Phase 1: Rectified Flow

The first phase trains everything except the Duration Predictor, including the two pretrained backbones.

Training starts from the weights of our previous model, Irodori-TTS v4.1 Small3, which has **Initialization.** the same overall architecture but a single caption condition and no continuation. The components that are new in v5 are initialized from existing ones where possible: the caption backbone from the text backbone, the Voice and Style caption paths from the single caption path, and the prefix encoder from the speaker reference encoder.

For a clean latent sequence x0, Gaussian noise ϵ, and a flow time t ∈(0, 1), the model is trained **Objective.** on the straight path between data and noise,

![Equation 3](assets/irodori-tts-v5-technical-report-14dbe1a0/eq-03.png)

RF

with t drawn from a logit-normal distribution \[34\]. The squared error is averaged over the frames of each utterance before it is averaged over the batch, so that every utterance has the same weight whatever its length.

Conditions are dropped at random, independently of each other, which is what allows the **Conditions.** per-condition guidance of Section 2.5. The text and the speaker source are each dropped with probability 0.1, and the Style caption with probability 0.1, or 0.3 when the text contains a scoped tag. With probability 0.1 all tags are removed from the text while the words stay, which provides the additional branch for tag guidance. The speaker source of a clip is either its Voice caption or its reference audio: a clip that has both uses only one of them, so the two are never seen together. Preceding audio is never dropped. The reference audio is assembled from other clips of the same speaker, concatenated up to a random length between 1 and 120 seconds. Continuation is learned from the same data: in about one tenth of the cases a window of the clip is the target, the audio directly before it is the preceding audio, and the loss covers only the target window.

We train for one million steps with a global batch size of 1,280 clips. The weight matrices outside **Schedule.** the pretrained backbones are optimized with Muon \[35\], and the backbones and all remaining parameters with AdamW \[36\]. The learning rate follows a warmup-stable-decay learning-rate schedule \[37, 38\]: after a short warm-up the learning rate is held constant, and it decays over the last 200,000 steps. During the stable part the model sees the whole collection. During the decay it is trained on a higher-quality subset of about 50,000 hours of Japanese and about 1,000 hours of English. The two later phases use this subset as well.

#### 3.2.3 Phase 2: Duration Predictor

The second phase adds the Duration Predictor and trains only it; the flow model is frozen. The target is the number of frames of the whole clip, and the loss is a Huber loss on log(1 + L), where L is the number of frames. The speaker and caption conditions are dropped at random here as well, so that the predictor works with any subset of them. This phase needs no noise and no pass through the diffusion blocks, and takes about 200,000 steps with a global batch size of 640.

#### 3.2.4 Phase 3: MeanFlow Distillation

The rectified flow model needs 40 sampling steps, each with several guidance branches. To reduce this cost we distill it into a MeanFlow model \[14\], which predicts the *average* velocity uθ(xt, r, t, c) over an interval of flow time from t down to r instead of the velocity at t, so that one evaluation replaces many small steps. We use the CFG-aware MeanFlow distillation of dots.tts \[15\], and our implementation is based on theirs. In this method the target comes from the frozen rectified flow model, which acts as a teacher. For a noisy latent xt and a pair r \< t, the teacher integrates xt from t to r in 40 Euler steps, which gives xr, and the student is regressed on

![Equation 4](assets/irodori-tts-v5-technical-report-14dbe1a0/eq-04.png)

The teacher steps use classifier-free guidance, in our case the per-condition guidance of Section 2.5 with its default scales. Because the guidance is part of the target, the student is sampled without guidance: one generation takes four evaluations of the network in place of 40 steps with several branches each. In half of the cases r = t and the target is the rectified flow target of Phase 1, which anchors the student to the instantaneous velocity. The student is the teacher network with one addition, an embedding of the interval length t −r. Only its diffusion transformer is trained, for 50,000 steps with a global batch size of 1,024. The condition encoders and the Duration Predictor are shared with the teacher, so both models predict the same length for the same input. The distillation does not use Voice captions, and the distilled model therefore does not support voice design; the other controls are unchanged.

## 4 Evaluation

We evaluate reading accuracy against other open models, voice cloning as a function of the amount of reference audio, and the few-step MeanFlow model against the rectified flow model. All results are from automatic metrics. None of the evaluation sets is part of the training data.

### 4.1 Setup

Japanese text cannot be read aloud without choosing a reading for every kanji, and **Reading accuracy.** wrong readings are a characteristic error of Japanese TTS. We measure reading accuracy with the Joyo Kanji Yomi Benchmark: Parakeet Edition \[4, 39\] (JKYB-Parakeet), which covers 4,512 pairs of a joyo kanji and one of its readings with three sentences each, 13,536 sentences in total. The generated speech is transcribed to kana with the automatic speech recognition (ASR) model kana-whisper \[4\]. *Reading accuracy* is the share of sentences in which the target kanji is read correctly, *Target Kana-CER* is the character error rate on the reading of the target, and *Sentence Kana-CER* that on the whole sentence. *Text CER* is the character error rate of a transcript by Whisper large-v3-turbo \[40\] against the input text. For the comparison of our own models we also report Sentence Kana-CER and Text CER on the 5,000 sentences of JSUT BASIC5000 \[41\], with the same two ASR models.

*Table 3: Reading accuracy on JKYB-Parakeet (13,536 sentences), in percent; mean and standard deviation over five runs. Within each condition, models are ordered by reading accuracy and the best value is in bold. †Not an officially supported mode of this model.*

Reading acc. ↑ Target Kana-CER ↓ Sent. Kana-CER ↓ Text CER ↓ Model

*Without reference audio* **95.09** ± 0.10 **4.49** ± 0.09 **0.75** ± 0.01 **3.96** ± 0.01 Irodori-TTS v5 Small (ours) Fish Audio Drama 3 \[2\] 92.88 ± 0.10 9.00 ± 3.45 1.49 ± 0.38 5.94 ± 0.12 Sarashina2.2-TTS \[4\]† 90.02 ± 0.26 10.71 ± 1.25 3.67 ± 0.28 7.93 ± 0.43 T5Gemma-TTS \[5\] 88.51 ± 0.05 11.80 ± 0.35 2.11 ± 0.09 6.39 ± 0.23 Fish Audio S2 Pro \[1\] 84.75 ± 0.08 14.20 ± 0.10 3.23 ± 0.02 7.92 ± 0.06 OmniVoice \[8\] 83.81 ± 0.12 15.43 ± 0.04 2.79 ± 0.02 4.80 ± 0.05

*With reference audio* **95.00** ± 0.06 **4.65** ± 0.06 **0.73** ± 0.01 **3.85** ± 0.03 Irodori-TTS v5 Small (ours) Fish Audio Drama 3 94.03 ± 0.10 5.77 ± 0.08 0.87 ± 0.01 4.48 ± 0.03 Sarashina2.2-TTS 91.49 ± 0.69 8.65 ± 1.49 2.50 ± 1.40 5.62 ± 0.14 Fish Audio S2 Pro 89.72 ± 0.08 10.25 ± 0.06 1.53 ± 0.01 5.42 ± 0.06 T5Gemma-TTS 89.38 ± 0.15 12.15 ± 1.65 1.81 ± 0.17 6.11 ± 0.28 OmniVoice 84.10 ± 0.05 15.04 ± 0.06 2.31 ± 0.02 4.86 ± 0.04 Qwen3-TTS 1.7B \[3\] 72.32 ± 0.18 30.77 ± 0.66 4.40 ± 0.08 7.41 ± 0.10 Qwen3-TTS 0.6B \[3\] 60.46 ± 0.16 61.88 ± 19.97 8.67 ± 1.92 10.32 ± 0.55

We compare with open models that support Japanese: Fish Audio Drama 3 \[2\], Fish **Compared models.** Audio S2 Pro \[1\], Sarashina2.2-TTS \[4\], OmniVoice \[8\], T5Gemma-TTS \[5\], and Qwen3-TTS \[3\] in its two sizes. Every model is run with its official implementation and default sampling settings (Appendix B), and all outputs are scored with the same evaluation code and ASR models. Each model is evaluated without reference audio and with one reference utterance, the same for all models, taken from the JVS corpus \[42\] and given together with its transcript where a model takes one. The Qwen3-TTS checkpoints we use (Base) require reference audio and are evaluated in that condition only. Our model uses 40 sampling steps and the default guidance scales, with no captions and no tags.

Speaker similarity is measured on JVS with all 100 speakers, five target texts, and references **Voice cloning.** of four lengths: one utterance, and about 30, about 60, and 120 seconds obtained by concatenating utterances of the speaker, each set containing the shorter ones. We embed the generated speech with CAM++ \[43\] and ERes2Net \[44\] and report the cosine similarity to the centroid of ten held-out natural utterances of the speaker, and the top-1 accuracy of identifying the speaker among the 100. The target of the comparison is thus the same for all reference lengths.

Every condition is generated five times with seeds 0 to 4, and we report the mean and the sample **Runs.** standard deviation over the five runs. The exception is Fish Audio Drama 3, whose five runs are unseeded (Appendix B).

### 4.2 Japanese Reading Accuracy

Table 3 shows the results. Irodori-TTS v5 has the highest reading accuracy in both conditions, 95.09% without and 95.00% with reference audio, and the lowest error rate on every other metric. The second-best model in reading accuracy is Fish Audio Drama 3, with 92.88% and 94.03%. The other models read more accurately when they are given reference audio with its transcript, by up to five points for Fish Audio S2 Pro, whereas the accuracy of our model is essentially unchanged. A breakdown by type of reading is given in Appendix C.

### 4.3 Voice Cloning and Reference Length

The model accepts up to 120 seconds of reference audio, and Table 4 shows that it makes use of it. With a single utterance the generated voice is identified as the right speaker in 94% of the cases by CAM++ and in 91% by ERes2Net. With about 30 seconds of reference, the CAM++ similarity rises from 0.69 to 0.77 and the identification exceeds 98% with both encoders. Both continue to improve up to 120 seconds, where the

*Table 4: Speaker similarity of Irodori-TTS v5 (40 steps) on JVS (100 speakers) for references of different total length. Cosine is the similarity to the centroid of ten held-out natural utterances of the speaker. Mean and*

![Table 5](assets/irodori-tts-v5-technical-report-14dbe1a0/table-01.png)

*Table 5: Reading metrics of the rectified flow model and the MeanFlow model without reference audio, in percent; mean and standard deviation over five runs.*

JKYB-Parakeet JSUT BASIC5000

Reading acc. ↑ Target Kana-CER ↓ Sent. Kana-CER ↓ Text CER ↓ Model Steps

**95.09** ± 0.10 **4.49** ± 0.09 **3.18** ± 0.02 **6.82** ± 0.04 Rectified flow Rectified flow 92.16 ± 0.11 6.76 ± 0.13 4.97 ± 0.16 8.85 ± 0.24 MeanFlow 94.72 ± 0.08 4.77 ± 0.10 3.37 ± 0.01 7.05 ± 0.11

CAM++ similarity reaches 0.79 and the identification exceeds 99.5% with both encoders. Most of the gain is thus obtained with the first 30 seconds. The character error rate of Whisper transcripts of these samples stays between 2.7% and 2.9% for all four lengths, so content accuracy changes little with the length of the reference.

### 4.4 Few-step Generation

We compare the MeanFlow model at four steps with the rectified flow model at 40 steps and, as a reference point for the same cost in steps, at four steps. A MeanFlow step is also cheaper than a rectified flow step, because it has no guidance branches. On the reading metrics (Table 5) the MeanFlow model stays close to the 40-step model: reading accuracy on JKYB-Parakeet is 94.72% against 95.09%, and Sentence Kana-CER on JSUT is 3.37% against 3.18%. The rectified flow model at four steps is clearly worse, with 92.16% and 4.97%. The difference is larger for voice cloning (Table 6). At four steps the rectified flow model breaks down when it is given reference audio: the similarity falls below 0.34 for every reference length and decreases further as the reference grows, and the character error rate of Whisper transcripts exceeds 60%. The MeanFlow model keeps most of the similarity of the 40-step model, for example 0.756 against 0.771 with about 30 seconds of reference, and with CAM++ it identifies the speaker in more than 98% of the cases from 30 seconds on. Its character error rate stays between 3.0% and 3.1%. The 40-step model remains slightly better on every metric.

*Table 6: Speaker similarity on JVS with CAM++ for the rectified flow model (RF) and the MeanFlow model (MF) at the given number of steps; mean and standard deviation over five runs. Results with ERes2Net are in Appendix C.*

Cosine ↑ Top-1 (%) ↑

Reference RF 40 RF 4 MF 4 RF 40 RF 4 MF 4

One clip 0.694 ± 0.001 0.330 ± 0.007 0.686 ± 0.002 93.96 ± 1.04 26.48 ± 1.97 92.12 ± 0.64 About 30 s 0.771 ± 0.001 0.240 ± 0.002 0.756 ± 0.001 99.60 ± 0.14 17.72 ± 0.99 98.64 ± 0.55 About 60 s 0.779 ± 0.001 0.204 ± 0.004 0.764 ± 0.001 99.84 ± 0.26 12.60 ± 1.71 99.08 ± 0.11 120 s 0.787 ± 0.001 0.185 ± 0.002 0.773 ± 0.001 99.92 ± 0.11 11.16 ± 1.33 99.44 ± 0.26

## 5 Conclusion

We described Irodori-TTS v5, a Japanese text-to-speech model that generates continuous audio-VAE latents with a diffusion transformer trained by flow matching. One model combines voice cloning, voice design, Style captions, tags, and continuation. It rests on an audio VAE with a compact, semantically aligned latent and on training data annotated by an audio language model. Among the open models we compared, it reads kanji most accurately on JKYB-Parakeet, its speaker similarity grows with the amount of reference audio, and a MeanFlow distillation reduces sampling to four steps at a small cost in reading accuracy and speaker similarity. The evaluation in this report has clear limits. All results are automatic metrics; we did not run a human evaluation of naturalness or speaker similarity. The controls that distinguish the model, that is, voice design, Style captions, and tags, are described but not evaluated quantitatively, and their effect is not always consistent in practice. The model was also trained on English speech, but we evaluated only Japanese. We leave these evaluations to future work, and release the code, the training configurations, and the weights so that others can run them.

## References

\[1\] Shijia Liao, Yuxuan Wang, Songting Liu, Yifan Cheng, Ruoyi Zhang, Tianyu Li, Shidong Li, Yisheng Zheng, Xingwei Liu, Qingzheng Wang, Zhizhuo Zhou, Jiahua Liu, Xin Chen, and Dawei Han. Fish Audio S2 technical report. *arXiv preprint arXiv:2603.08823*, 2026.

\[2\] Dawei Han, Shidong Li, Shijia Liao, Jiahua Liu, Songting Liu, Qingzheng Wang, Yuxuan Wang, Xin Chen, Yifan Cheng, Tianyu Li, Gangin Park, Xuehao Yang, Chang Zeng, Haoyang Zhang, Ruoyi Zhang, and Xiangyu Zhang. Fish Audio Drama 3 technical report. *arXiv preprint arXiv:2610.18010*, 2026.

\[3\] Hangrui Hu, Xinfa Zhu, Ting He, Dake Guo, Bin Zhang, Xiong Wang, Zhifang Guo, Ziyue Jiang, Hongkun Hao, Zishan Guo, Xinyu Zhang, Pei Zhang, Baosong Yang, Jin Xu, Jingren Zhou, and Junyang Lin. Qwen3-TTS technical report. *arXiv preprint arXiv:2601.15621*, 2026.

\[4\] Lianbo Liu, Shiao Zhu, Kai Washizaki, Reo Yoneyama, Haesung Jeon, Mengjie Zhao, Yusuke Fujita, Hao Shi, Nao Yoshida, Yuan Gao, Roman Koshkin, Yukiya Hono, and Yui Sudo. Sarashina2.2-TTS: Tackling kanji polyphony in Japanese speech generation via data scaling and targeted data synthesis. *arXiv preprint arXiv:2606.25369*, 2026.

\[5\] Chihiro Arata and Kiyoshi Kurihara. T5Gemma-TTS technical report. *arXiv preprint arXiv:2604.01760*, 2026.

\[6\] Sefik Emre Eskimez, Xiaofei Wang, Manthan Thakker, Canrun Li, Chung-Hsien Tsai, Zhen Xiao, Hemin Yang, Zirun Zhu, Min Tang, Xu Tan, Yanqing Liu, Sheng Zhao, and Naoyuki Kanda. E2 TTS: Embarrassingly easy fully non-autoregressive zero-shot TTS. In *Proc. IEEE Spoken Language Technology* *Workshop (SLT)*, pages 682–689, 2024. doi:10.1109/SLT61566.2024.10832320. arXiv:2406.18009.

\[7\] Yushen Chen, Zhikang Niu, Ziyang Ma, Keqi Deng, Chunhui Wang, Jian Zhao, Kai Yu, and Xie Chen. F5-TTS: A fairytaler that fakes fluent and faithful speech with flow matching. In *Proc. 63rd Annual*

*Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, pages 6255–6271,

2025. doi:10.18653/v1/2025.acl-long.313. arXiv:2410.06885.

\[8\] Han Zhu, Lingxuan Ye, Wei Kang, Zengwei Yao, Liyong Guo, Fangjun Kuang, Zhifeng Han, Weiji Zhuang, Long Lin, and Daniel Povey. OmniVoice: Towards omnilingual zero-shot text-to-speech with diffusion language models. In *Proc. Interspeech*, pages 266–271, 2026. doi:10.21437/Interspeech.2026-3256. arXiv:2604.00688.

\[9\] Jordan Darefsky. Echo-TTS, 2025. URL https://jordandarefsky.com/blog/2025/echo/. Blog post. Code: https://github.com/jordandare/echo-tts; weights: https://huggingface.co/jordand/ echo-tts-base.

\[10\] Adam Polyak, Amit Zohar, Andrew Brown, Andros Tjandra, Animesh Sinha, Ann Lee, Apoorv Vyas, Bowen Shi, Chih-Yao Ma, Ching-Yao Chuang, et al. Movie Gen: A cast of media foundation models. *arXiv preprint arXiv:2410.13720*, 2024.

\[11\] Bowen Shi, Andros Tjandra, John Hoffman, Helin Wang, Yi-Chiao Wu, Luya Gao, Julius Richter, Matthew Le, Apoorv Vyas, Sanyuan Chen, Christoph Feichtenhofer, Piotr Dollár, Wei-Ning Hsu, and Ann Lee. SAM Audio: Segment anything in audio. In *Proc. International Conference on Machine* *Learning (ICML)*, volume 306, pages 112167–112194, 2026. arXiv:2512.18099.

\[12\] Zhikang Niu, Shujie Hu, Jeongsoo Choi, Yushen Chen, Peining Chen, Pengcheng Zhu, Yunting Yang, Bowen Zhang, Jian Zhao, Chunhui Wang, and Xie Chen. Semantic-VAE: Semantic-alignment latent representation for better speech synthesis. In *Proc. Interspeech*, pages 3955–3959, 2026. doi:10.21437/Interspeech.2026-533. arXiv:2509.22167.

\[13\] Simon Rouard, Manu Orsini, Axel Roebel, Neil Zeghidour, and Alexandre Défossez. Continuous audio language models. In *Proc. International Conference on Learning Representations (ICLR)*, pages 136805–136827, 2026. URL https://proceedings.iclr.cc/paper\_files/paper/2026/hash/ dd51dbce305433cd60910dc5b0147be4-Abstract-Conference.html. arXiv:2509.06926.

\[14\] Zhengyang Geng, Mingyang Deng, Xingjian Bai, J. Zico Kolter, and Kaiming He. Mean flows for one-step generative modeling. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 38, 2025. arXiv:2505.13447.

\[15\] dots.tts Team. dots.tts technical report. *arXiv preprint arXiv:2606.07080*, 2026.

\[16\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *Proc.* *(ICCV)*, pages 4172–4182, 2023. *IEEE/CVF* *International* *Conference* *on* *Computer* *Vision* doi:10.1109/ICCV51070.2023.00387. arXiv:2212.09748.

\[17\] Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. In *Proc. International Conference on Learning Representations (ICLR)*, 2023. URL https://openreview.net/forum?id=PqvMRDCJT9t. arXiv:2210.02747.

\[18\] Xingchao Liu, Chengyue Gong, and Qiang Liu. Flow straight and fast: Learning to generate and transfer data with rectified flow. In *Proc. International Conference on Learning Representations (ICLR)*, 2023. URL https://openreview.net/forum?id=XVjTT1nw5z. arXiv:2209.03003.

\[19\] Rithesh Kumar, Prem Seetharaman, Alejandro Luebs, Ishaan Kumar, and Kundan Kumar. High-fidelity audio compression with improved RVQGAN. In *Advances in Neural Information Processing Systems* *(NeurIPS)*, volume 36, pages 27980–27993, 2023. arXiv:2306.06546.

\[20\] Benjamin Warner, Antoine Chaffin, Benjamin Clavié, Orion Weller, Oskar Hallström, Said Taghadouini, Alexis Gallagher, Raja Biswas, Faisal Ladhak, Tom Aarsen, Nathan Cooper, Griffin Adams, Jeremy Howard, and Iacopo Poli. Smarter, better, faster, longer: A modern bidirectional encoder for fast, memory efficient, and long context finetuning and inference. In *Proc. 63rd Annual Meeting of the Association for* *Computational Linguistics (Volume 1: Long Papers)*, pages 2526–2547, 2025. doi:10.18653/v1/2025.acllong.127. arXiv:2412.13663.

\[21\] Hayato Tsukagoshi, Shengzhe Li, Akihiko Fukuchi, and Tomohide Shibata. ModernBERT-Ja. https: //huggingface.co/collections/sbintuitions/modernbert-ja-67b68fe891132877cf67aa0a, 2025.

\[22\] Noam Shazeer. GLU variants improve transformer. *arXiv preprint arXiv:2002.05202*, 2020.

\[23\] Agrim Gupta, Lijun Yu, Kihyuk Sohn, Xiuye Gu, Meera Hahn, Fei-Fei Li, Irfan Essa, Lu Jiang, and José Lezama. Photorealistic video generation with diffusion models. In *Proc. European Conference on* *Computer Vision (ECCV)*, pages 393–411, 2024. doi:10.1007/978-3-031-72986-7\_23. arXiv:2312.06662.

\[24\] Alex Henry, Prudhvi Raj Dachapally, Shubham Pawar, and Yuxuan Chen. Query-key normalization for transformers. In *Findings of the Association for Computational Linguistics: EMNLP 2020*, pages 4246–4253, 2020. doi:10.18653/v1/2020.findings-emnlp.379. arXiv:2010.04245.

\[25\] Zihan Qiu, Zekun Wang, Bo Zheng, Zeyu Huang, Kaiyue Wen, Songlin Yang, Rui Men, Le Yu, Fei Huang, Suozhi Huang, Dayiheng Liu, Jingren Zhou, and Junyang Lin. Gated attention for large language models: Non-linearity, sparsity, and attention-sink-free. In *Advances in Neural Information Processing Systems* *(NeurIPS)*, volume 38, pages 110931–110957, 2025. doi:10.52202/085713-3345. arXiv:2505.06708.

\[26\] Jianlin Su, Yu Lu, Shengfeng Pan, Ahmed Murtadha, Bo Wen, and Yunfeng Liu. RoFormer: Enhanced transformer with rotary position embedding. *arXiv preprint arXiv:2104.09864*, 2021.

\[27\] Jonathan Ho and Tim Salimans. Classifier-free diffusion guidance. *arXiv preprint arXiv:2207.12598*, 2022. A short version appeared in the NeurIPS 2021 Workshop on Deep Generative Models and Downstream Applications.

\[28\] Tuomas Kynkäänniemi, Miika Aittala, Tero Karras, Samuli Laine, Timo Aila, and Jaakko Lehtinen. Applying guidance in a limited interval improves sample and distribution quality in diffusion models. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 37, pages 122458–122483, 2024. arXiv:2404.07724.

\[29\] Sanyuan Chen, Chengyi Wang, Zhengyang Chen, Yu Wu, Shujie Liu, Zhuo Chen, Jinyu Li, Naoyuki Kanda, Takuya Yoshioka, Xiong Xiao, Jian Wu, Long Zhou, Shuo Ren, Yanmin Qian, Yao Qian, Jian Wu, Michael Zeng, Xiangzhan Yu, and Furu Wei. WavLM: Large-scale self-supervised pre-training for full stack speech processing. *IEEE Journal of Selected Topics in Signal Processing*, 16(6):1505–1518, 2022. doi:10.1109/JSTSP.2022.3188113. arXiv:2110.13900.

\[30\] Kaituo Xu, Yan Jia, Kai Huang, Junjie Chen, Wenpeng Li, Kun Liu, Feng-Long Xie, Xu Tang, and Yao Hu. FireRedASR2S: A state-of-the-art industrial-grade all-in-one automatic speech recognition system. *arXiv preprint arXiv:2603.10420*, 2026.

\[31\] Ju-Chiang Wang, Wei-Tsung Lu, and Minz Won. Mel-Band RoFormer for music source separation. *arXiv* *preprint arXiv:2310.01809*, 2023.

\[32\] Ivan Medennikov, Taejin Park, Tatiana Timofeeva, He Huang, Alexander Polok, Sofia Kostandian, Weiqing Wang, Dongji Gao, Jagadeesh Balam, and Boris Ginsburg. Nemotron 3 Diarization: Advancing the accuracy-efficiency frontier in streaming speaker diarization. *arXiv preprint arXiv:2611.12246*, 2026. Model: https://huggingface.co/nvidia/Nemotron-3-Diarization.

\[33\] Jin Xu, Zhifang Guo, Hangrui Hu, Yunfei Chu, Xiong Wang, Jinzheng He, Yuxuan Wang, Xian Shi, Ting He, Xinfa Zhu, Yuanjun Lv, Yongqi Wang, Dake Guo, He Wang, Linhan Ma, Pei Zhang, Xinyu Zhang, Hongkun Hao, Zishan Guo, Baosong Yang, Bin Zhang, Ziyang Ma, Xipin Wei, Shuai Bai, Keqin Chen, Xuejing Liu, Peng Wang, Mingkun Yang, Dayiheng Liu, Xingzhang Ren, Bo Zheng, Rui Men, Fan Zhou, Bowen Yu, Jianxin Yang, Le Yu, Jingren Zhou, and Junyang Lin. Qwen3-Omni technical report. *arXiv* *preprint arXiv:2509.17765*, 2025.

\[34\] Patrick Esser, Sumith Kulal, Andreas Blattmann, Rahim Entezari, Jonas Müller, Harry Saini, Yam Levi, Dominik Lorenz, Axel Sauer, Frederic Boesel, Dustin Podell, Tim Dockhorn, Zion English, and Robin Rombach. Scaling rectified flow transformers for high-resolution image synthesis. In *Proc. International* *Conference on Machine Learning (ICML)*, volume 235, pages 12606–12633, 2024. arXiv:2403.03206.

\[35\] Keller Jordan, Yuchen Jin, Vlado Boza, Jiacheng You, Franz Cesista, Laker Newhouse, and Jeremy Bernstein. Muon: An optimizer for hidden layers in neural networks, 2024. URL https://kellerjordan. github.io/posts/muon/.

\[36\] Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. *arXiv preprint arXiv:1711.05101*, 2017.

\[37\] Shengding Hu, Yuge Tu, Xu Han, Chaoqun He, Ganqu Cui, Xiang Long, Zhi Zheng, Yewei Fang, Yuxiang Huang, Weilin Zhao, Xinrong Zhang, Zheng Leng Thai, Kaihuo Zhang, Chongyi Wang, Yuan Yao, Chenyang Zhao, Jie Zhou, Jie Cai, Zhongwu Zhai, Ning Ding, Chao Jia, Guoyang Zeng, Dahai Li, Zhiyuan Liu, and Maosong Sun. MiniCPM: Unveiling the potential of small language models with scalable training strategies. *arXiv preprint arXiv:2404.06395*, 2024. Accepted at the Conference on Language Modeling (COLM) 2024.

\[38\] Alexander Hägele, Elie Bakouch, Atli Kosson, Loubna Ben Allal, Leandro Von Werra, and Martin Jaggi. Scaling laws and compute-optimal training beyond fixed training durations. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, volume 37, pages 76232–76264, 2024. doi:10.52202/079017- 2427. arXiv:2405.18392.

\[39\] Parakeet Inc. Joyo Kanji Yomi Benchmark: Parakeet Edition. https://huggingface.co/datasets/ Parakeet-Inc/joyo-kanji-yomi-benchmark-parakeet, 2026. Evaluation toolkit: https://github. com/Parakeet-Inc/Joyo-Kanji-Yomi-Benchmark-Parakeet-Edition.

\[40\] Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. Robust speech recognition via large-scale weak supervision. In *Proc. International Conference on Machine* *Learning (ICML)*, volume 202, pages 28492–28518, 2023. arXiv:2212.04356.

\[41\] Ryosuke Sonobe, Shinnosuke Takamichi, and Hiroshi Saruwatari. JSUT corpus: free large-scale Japanese speech corpus for end-to-end speech synthesis. *arXiv preprint arXiv:1711.00354*, 2017.

\[42\] Shinnosuke Takamichi, Kentaro Mitsui, Yuki Saito, Tomoki Koriyama, Naoko Tanji, and Hiroshi Saruwatari. JVS corpus: free Japanese multi-speaker voice corpus. *arXiv preprint arXiv:1908.06248*, 2019.

\[43\] Hui Wang, Siqi Zheng, Yafeng Chen, Luyao Cheng, and Qian Chen. CAM++: A fast and efficient network for speaker verification using context-aware masking. In *Proc. Interspeech*, pages 5301–5305, 2023. doi:10.21437/Interspeech.2023-1513. arXiv:2303.00332.

\[44\] Yafeng Chen, Siqi Zheng, Hui Wang, Luyao Cheng, Qian Chen, and Jiajun Qi. An enhanced Res2Net with local and global feature fusion for speaker verification. In *Proc. Interspeech*, pages 2228–2232, 2023. doi:10.21437/Interspeech.2023-1294. arXiv:2305.12838.

## A

## Hyperparameters

Table 7 gives the parameter counts of the released model, Irodori-TTS v5 Small, Table 8 its sizes, and Table 9

the default guidance settings.

Table 7: Parameter counts of Irodori-TTS v5 Small. The audio VAE is a separate model and is not included.

![Table 8](assets/irodori-tts-v5-technical-report-14dbe1a0/table-02.png)

Table 8: Model hyperparameters of Irodori-TTS v5 Small.

Component Hyperparameter Value

Audio VAE latent Dimensions per frame Frames per second

Text and caption backbones Layers Hidden size Vocabulary (with 14 control tokens) 102,414

Projectors Output width (text, Voice, Style) Hidden ratio of the residual MLP 2.0

Speaker reference and prefix encoders Layers Width Attention heads MLP ratio 2.6 Patch size (frames)

Diffusion transformer Layers Width 1,280 Attention heads MLP ratio 2.875 Timestep embedding size Rank of the adaptive normalization

Duration Predictor Layers Width 1,024 Dropout 0.1

Limits Frames per generation 1,500 (60 s) Reference audio 120 s Text tokens 1,024 Caption tokens (Voice, Style) 256 each

Table 9: Default guidance scale sk and guidance interval of each condition.

Scale sk

Guided condition Guided for

Text 3

Speaker 5

Voice caption 3

Style caption 5

Tags 5

Table 10 lists the training settings of the three phases.

![Equation 5](assets/irodori-tts-v5-technical-report-14dbe1a0/eq-05.png)

Table 10: Training hyperparameters of the three phases. All phases use eight GPUs, bfloat16 autocast, Muon

(momentum 0.95) for the weight matrices outside the pretrained backbones and AdamW (β = (0.9, 0.999))

for the backbones and the remaining parameters, weight decay 0.01, gradient clipping at 1.0, and a warmup-

stable-decay schedule with cosine decay to 1% of the peak learning rate.∗The value in parentheses applies to

clips whose text contains a scoped tag.

Phase 1 Phase 2 Phase 3

Rectified flow Duration Predictor MeanFlow

Trained parameters All but the predictor Predictor Diffusion transformer

Global batch size (clips) 1,280 1,024

Steps 1,000,000 208,953 50,000

Warm-up / stable steps 1,000 / 799,000 3,000 / 185,000 1,000 / 44,000

Peak learning rate

![Equation 6](assets/irodori-tts-v5-technical-report-14dbe1a0/eq-06.png)

Learning rate of the backbones – –

Text dropout 0.1

Tag dropout 0.1 0.1 0.1

Speaker dropout 0.1 0.1 0.1

Voice caption dropout 0.1 0.1 1 (not used) 0.1 (0.3)∗ 0.1 (0.3)∗

Style caption dropout 0.1

Voice caption chosen over reference 0.25 0.25

Flow time distribution logit-normal(0, 1) – logit-normal(0.4, 1)

Share of whole-clip reads 0.9 – 0.9

Reference length 1–120 s 1–120 s 1–120 s

Reads of clips over 30 s per epoch

Huber δ – 0.1 –

Teacher steps – –

Share of anchor rows (r = t) – – 0.5

Teacher guidance scales – – text 3, tags 5, speaker 5, Style 5

## B

## Baseline Inference Settings

Table 11 lists how each compared model was run for Table 3. Sampling parameters are the defaults of each

official implementation. The reference utterance is VOICEACTRESS100\_001 of speaker jvs001 in JVS (8.6

seconds). Fish Audio Drama 3 does not accept a seed in the serving engine we used, so its five runs are

five unseeded runs. Sarashina2.2-TTS officially requires reference audio; its results without reference use the

text-only mode of its library.

Table 11: Inference settings of the compared models.

Model Code (commit) and engine Sampling settings

temperature 1.0, top-p 0.9

Fish Audio Drama 3 fish-speech (0f8a12e), SGLang-Omni temperature 0.8, top-p 0.8, top-k 30, repetition penalty

Fish Audio S2 Pro fish-speech (0f8a12e), SGLang-Omni 1.1 temperature 0.9, top-p 0.95, top-k 50

Sarashina2.2-TTS sarashina2.2-tts (e0ac9c9), vLLM

OmniVoice OmniVoice (e3c7218), PyTorch 32 steps, guidance scale 2.0, language set to Japanese temperature 0.8, top-p 0.9, top-k 30, language set to

T5Gemma-TTS T5Gemma-TTS (65244b6), PyTorch Japanese temperature 0.9, top-k 50, repetition penalty 1.05, lan-

Qwen3-TTS 0.6B / 1.7B Qwen3-TTS (022e286), PyTorch guage set to Japanese

Irodori-TTS v5 Small Irodori-TTS (671c62b), PyTorch 40 steps, guidance scales of Table 9, no captions or tags

## C

## Additional Results

Table 12 breaks the reading accuracy of Table 3 down by the type of reading, and Table 13 gives the speaker

similarity of Table 6 with ERes2Net.

Table 12: Reading accuracy on JKYB-Parakeet by type of reading, in percent: on’yomi, kun’yomi, and the

special readings of the appendix of the joyo kanji table.

![Table 13](assets/irodori-tts-v5-technical-report-14dbe1a0/table-03.png)

Table 13: Speaker similarity on JVS with ERes2Net for the rectified flow model (RF) and the MeanFlow

model (MF); mean and standard deviation over five runs.

Cosine ↑ Top-1 (%) ↑

Reference RF 40 RF 4 MF 4 RF 40 RF 4 MF 4

One clip 0.686 ± 0.001 0.277 ± 0.005 0.676 ± 0.001 90.60 ± 0.40 21.40 ± 1.56 88.20 ± 0.86

About 30 s 0.760 ± 0.001 0.185 ± 0.001 0.744 ± 0.001 98.48 ± 0.46 13.80 ± 0.91 97.92 ± 0.41

About 60 s 0.768 ± 0.001 0.150 ± 0.002 0.751 ± 0.001 99.16 ± 0.38 9.64 ± 1.40 98.04 ± 0.59

120 s 0.774 ± 0.001 0.130 ± 0.003 0.759 ± 0.001 99.56 ± 0.26 9.00 ± 0.91 98.60 ± 0.40

## Footnotes

1Code: https://github.com/Aratako/Irodori-TTS. Models: https://huggingface.co/Aratako/ Irodori-TTS-v5-Small, https://huggingface.co/Aratako/Irodori-TTS-v5-Small-MF, https://huggingface.co/Aratako/ Semantic-DACVAE-Japanese-32dim.

2https://huggingface.co/Aratako/Semantic-DACVAE-Japanese-32dim

3https://huggingface.co/Aratako/Irodori-TTS-v4.1-Small
