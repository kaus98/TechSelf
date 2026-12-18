---
title: "PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.13820"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:07:22+00:00"
tags: []
---

# PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?

_Original: https://arxiv.org/pdf/2612.13820_

FacePhys Team

**Project Page:** `https://facephys.github.io/PsyPhys-Bench`

## Abstract

Vision-language models (VLMs) are increasingly used to infer human states from video. These states show through different cues, from facial expressions of emotion to changes in pulse and breathing after physical exertion. Yet existing human-centric benchmarks focus on facial cues, leaving VLMs’ ability to perceive the full range of human states untested. We introduce PsyPhys- Bench, a systematic evaluation of both kinds of cues: 10,110 test items from 21 public datasets that cover six facial and physiological signals, with physiological labels from contact sensors, and three states that depend on these signals. Across 31 VLMs, emotion and eye state are recognized well above chance and gaze partly, but physiological estimates do not follow the contact sensors (*𝑟*≤0*.*17), regardless of model size or thinking mode. States follow the same split: driver attention, which depends on gaze, is judged above chance in nearly every run, while recent exercise, which depends on heart rate, is recognized in almost none. Given the measured heart rate as text, three large VLMs do recognize recent exercise, so the failure lies in perception. The pulse and breathing are present in the input frames but are lost in the visual encoder, whose early layers suppress the small color change of the pulse, and no component before the language model compares neighboring frames. PsyPhys-VLM adds skin-color averaging and frame comparison alongside the encoder of a 2B VLM. On held-out datasets, it outperforms every evaluated VLM on heart rate (4.9 bpm mean error) and respiration, and it recognizes recent exercise from its own readings at 60.9% balanced accuracy, compared with at most 52.7% for the VLMs.

Drowsiness

Raw scales per axis; outward = better

Classification: %; physiology: MAE

PsyPhys-VLM Qwen3-VL-2B (base)

Gemini-4-Argon Qwen3.5-397B Kimi-K3.1-Pro

**Figure 1 PsyPhys-Bench evaluates signal perception and state recognition from faces and upper-body** **video.** *Left:* each signal’s input: one frame for gaze and eye state, 16 frames for emotion, 10 s for HR and SpO2, 30 s for RR; three states draw on these cues. *Right:* scores on the nine tasks. VLMs read emotion and eye state but not physiology; PsyPhys-VLM recovers HR and RR.

## Contents

## 1 Introduction

## 2 Related Work

## 3 PsyPhys-Bench

3.1 Tasks and labels . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.2 From recordings to items . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3 Evaluation protocol . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Evaluating VLMs on PsyPhys-Bench

4.1 Setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.2 Signal perception . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3 State recognition . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Why Do VLMs Miss the Pulse and the Breath?

5.1 Where the pulse disappears . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5.2 Where the breath disappears . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5.3 Changing the visual input . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 The Construction of PsyPhys-VLM

6.1 Inputs and training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

6.2 Recovering the rates . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

6.3 States from the readings . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 7 Conclusion

## Authors

## Supplementary Material

## A Benchmark

A.1 Test sets and labels . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.2 Physiological labels and quality control . . . . . . . . . . . . . . . . . . . . . . . .

A.3 Test subjects . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.4 Audits . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.5 Lite split and released pool . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## B Evaluation protocol

B.1 Models . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.2 Prompts . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.3 Parsing and unusable answers . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.4 Statistics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## C Results of all VLMs

C.1 All runs with intervals . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.2 Prompt controls . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**D Following the pulse through the model**

D.1 Probe setup and statistics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.2 The input carries the signal . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.3 Where the pulse disappears: all ten models . . . . . . . . . . . . . . . . . . . . . .

D.4 What removes the pulse . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.5 The breath . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.6 Changing the visual input . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.7 The native video path . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.8 Where the residual correlation comes from . . . . . . . . . . . . . . . . . . . . . .

D.9 The same probes on PsyPhys-VLM . . . . . . . . . . . . . . . . . . . . . . . . . . .

## E Gaze: asking for angles

## F PsyPhys-VLM

F.1 Training data . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.2 Inputs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.3 Pixel pathway . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.4 Optimization, decoding and state items . . . . . . . . . . . . . . . . . . . . . . . .

## G Ablations and controls

G.1 Removing an input . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

G.2 Retraining . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

G.3 Reading the same frames . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

G.4 Readings and states . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## H Limitations, release and ethics

## 1 Introduction

Camera-based assistants increasingly use vision-language models (VLMs) to answer questions about the state of the people they observe, from driver monitoring to in-home assistance \[5, 54, 93\]. Some of these states are hard to see in appearance; a person who has just exercised, for example, may look calm while their heart rate and breathing are still elevated. Perceiving a person therefore requires two kinds of cues. Psychological states such as emotion and attention show in the face, while physiological states leave traces that a camera records but the eye barely notices: each heartbeat shifts skin color by less than one intensity level of the image, and each breath slightly moves the head and chest \[43, 68, 75\].

Existing human-centric benchmarks cover only the cues that show in the face. Human-centric benchmarks evaluate attributes, expressions and emotions that annotators label by watching the video \[20, 46, 54, 86, 94\]. Camera physiology has developed specialized models for heart rate and respiration \[24, 37, 75, 83\] and language models fine-tuned to output vital signs \[78, 80, 90\]; Period-LLM and VL-phys test general VLMs on heart rate and find them inaccurate, without examining where the signal is lost \[85, 90\]. No benchmark evaluates both sides on the same models, so three questions remain open: (1) Can off-the-shelf VLMs read physiological signals from video? (2) Does this ability limit their judgments of states that depend on these signals? (3) If the signals are lost, where in the model does this happen?

To answer these questions, we introduce PsyPhys-Bench (Fig. 1), a benchmark of 10,110 test items built from 21 public datasets and organized in two tiers. The signal-perception tier asks models to read six signals: heart rate (HR), respiration rate (RR) and blood-oxygen saturation (SpO2), scored against contact sensors recorded with the video, and facial emotion, gaze direction and eye state. The state-recognition tier asks models to recognize attention, drowsiness and recent exercise, which depend on gaze, eye behavior and heart rate, respectively. Each signal is given the input its measurement requires, the splits are audited for identity shortcuts, and every numeric score is read against a constant predictor that always outputs the typical value, because such a predictor can reach a low error without reading the signal at all \[45\].

Across 31 VLMs, performance drops as the signal becomes harder to see. All models recognize emotion and eye state well above chance, and gaze only partly. Their physiological estimates, however, do not follow the sensor readings, with a best correlation of *𝑟*= 0*.*17 regardless of model size or thinking mode. The state-recognition tier follows the same order: whether a driver is looking at the road is judged above chance in 42 of 45 model runs, but recent exercise in only 3. For recent exercise, the bottleneck is perception, since adding the sensor-measured heart rate to the prompt as text raises InternVL3-78B, Qwen3.8-27B and Qwen3.5-397B from 51–53% to 64–72% balanced accuracy. For attention and drowsiness, we find a second gap, as models that read gaze or eye state more accurately do not judge these states more accurately (Sec. 4.3).

To find where the physiological signals are lost, we trace them through five VLMs and five specialized remote photoplethysmography (rPPG) models, which estimate heart rate from skin color in video. The pulse is present in the input, since a training-free rPPG method recovers HR from the same frames the VLMs receive (*𝑟*= 0*.*85). It is lost inside the visual encoders, whose early layers suppress the uniform color change that carries the pulse; after the projector, a linear probe can no longer read HR. Breathing is lost differently: the encoders keep the position of the chest in each frame but weaken its change between frames, and no component before the language model compares neighboring frames. VLMs therefore lack two operations that camera-based physiology relies on: averaging skin color before the image is re-quantized, and comparing neighboring

**Table 1 PsyPhys-Bench against human-centric benchmarks and large-model work on physi-** **ology.** ✓yes, ✗no, ◦partly (only as model input, in an appendix, or as closed-class questions), “–” not stated. *Numeric*: a continuous value scored by error. *State recognition*: states such as recent exercise or drowsiness.*𝑎*Text, image, audio and video.

Scale Physiological Facial cues

#Items #Sources #Models Sensor State Numeric HR RR SpO2 Benchmark Venue Input Emotion Gaze Eye GT recognition

*Human-centric benchmarks* ✗ ✗ ✗ ✗ ✓ ✗ ✗ ✗

- Face-Human-Bench \[54\] NeurIPS’25 Image 1,800 Mixed*𝑎* ✗ ✗ ✗ ✗ ✗ ✓ ✗ ✗ ✗ EmotionHallucer \[79\] ICLR’26 2,742 ✗ ✗ ✗ ✗ ✗ ✓ ✗ ✗ ✗ MME-Emotion \[86\] ICLR’26 Video 6,500 ✗ ✗ ✗ ✓ ✓ ✗ ✗ ✗ ✗ HumanPCR \[32\] ICLR’26 Image, video 6,000+ – ✗ ✗ ✗ ✗ ✗ ✓ ✗ ✗ ✗ FaceXBench \[46\] T-BIOM’26 Image 5,000 ✗ ✗ ✗ ✓ ✗ ✗ ✗ ✗ ✗ HumanVBench \[94\] CVPR’26 Video 2,475 *Physiology with large models* ✓ ✓ ✗ ✗ ✗ ✗ ✗

-

- Health-LLM \[28\] CHIL’24 Wearable – – ✓ ✗ ✗ ✗ ✗ ✗ ✗ ✓ ✓ Period-LLM \[90\] CVPR’25 Video – ✓ ✗ ✗ ✗ ✗

-

-

-

- PH-LLM \[26\] Nat. Med.’25 Wearable 3,271 – ✓ ✗ ✗ ✗ ✗ ✗ ✓ ✓

- PhysLLM \[78\] ICLR’26 Video – ✓ ✓ ✓ ✗ ✗ ✗ ✗ ✗

- VITAL \[80\] arXiv’26 Video –

✓ ✓ ✓ ✓ ✓ ✓ ✓ ✓ ✓ **PsyPhys-Bench** (ours) — Image, video 10,110

frames. SpO2 is a negative control, because a one-point change in oxygen saturation barely changes the ratios between broadband RGB channels \[45, 67\].

To test this diagnosis, we build PsyPhys-VLM (Fig. 7), which keeps the frozen encoder of Qwen3- VL-2B \[2\] for semantic tasks. Beside it, established specialist components supply the two missing operations from the source video: skin color averaged before resizing, a pixel pathway that differences neighboring face frames, and optical flow over the upper body. On datasets held out from training, PsyPhys-VLM outperforms every evaluated VLM on both rates, with mean errors of 4.9 bpm for HR and 1.1 breaths per minute (brpm) for RR. Removing the pixel pathway breaks HR and removing the optical flow breaks RR, so each rate depends on the operation our analysis assigns to it. From its own readings, PsyPhys-VLM recognizes recent exercise at 60.9% balanced accuracy, compared with at most 52.7% for the VLMs.

Our contributions are:

- PsyPhys-Bench, a systematic evaluation of psychological and physiological perception in VLMs, with contact-sensor labels, signal-matched inputs and audited splits.

- An evaluation of 31 VLMs that locates the failure of physiology-dependent states in perception, and an analysis that traces it to two operations missing from the visual encoder.

- PsyPhys-VLM, which adds these operations beside a frozen encoder and recovers HR and RR on unseen data.

## 2 Related Work

Human-centric benchmarks evaluate face and video understand- **Human-centric benchmarks.** ing \[32, 46, 54, 94\], emotion understanding and hallucination \[79, 86\], and contextual under-standing and response selection \[55\]. EgoIntrospect uses egocentric video and physiological measurements for some judgments of self-reported internal states \[76\], and HumanPhys evaluates physical quantities derived from source metadata, calibration and rendering \[91\]. PsyPhys-Bench adds contact-sensor heart rate, respiration and oxygen saturation, and the states that depend on them, to facial cues, and reads every score against a constant or chance baseline.

CREMAD

**Figure 2 Tasks, test sets and samples of PsyPhys-Bench.** (a) Six signal and three state tasks over 27 test sets, 22 for signals and five for states. (b) Items per task in the lite split, at most 400 per signal test set; DAiSEE counts the 176 identity-balanced clips. (c) Test-set samples; DAiSEE faces are pixelated.

Studies of VLM errors find visual-encoder blind **Fine-grained and temporal perception in VLMs.** spots \[64\] and information that internal features retain but generated answers fail to use \[14, 89\]. Video studies test single-frame shortcuts, sensitivity to frame order and content revealed only by temporal change \[1, 58, 66\], and probes recover repetition counts and ego-vehicle speed more accurately than the models’ answers \[27, 77\]. We combine layerwise probes with frame shuffling and injected color or motion oscillations to locate where the pulse and breath are lost and whether answers follow the temporal evidence.

Remote photoplethysmography (rPPG) estimates the pulse **Camera physiology with large models.** from skin-color changes, and respiration from body motion \[43, 47\]. Frame-difference pathways also support general video reasoning \[95\]. Large-model methods learn frequency-oriented representations \[85\], generate heart-rate text \[90\] or predict waveforms \[78\]; others verify candidates, refine temporal features or select training videos \[10, 33, 81\]. The concurrent VITAL adds FactorizePhys-based physiological tokens beside semantic tokens for heart-rate prediction, tests recovery after exercise in stationary videos, and compares encoders and numerical prediction under distribution shift \[80\]. PsyPhys-VLM differs in purpose: it tests the diagnosis of our analysis, adding frozen rPPG features, upper-body optical flow from 30 fps video and skin-color averages at source resolution, and removing each at inference shows which operation each rate depends on.

## 3 PsyPhys-Bench

PsyPhys-Bench builds its nine task categories (Sec. 3.1) from existing face and upper-body corpora in camera physiology, affective computing, gaze estimation, and attention and drowsiness research (Fig. 2). These corpora carry labels that cannot be added later by watching the video, such as contact-sensor waveforms, self-reported drowsiness and whether a recording followed exercise. We cut them into test items with re-derived labels and audited splits (Sec. 3.2) and fix the inputs and scoring of every task (Sec. 3.3).

### 3.1 Tasks and labels

Signal perception tests whether a model can read a facial cue or a vital sign **Signal perception.** from a single image, clip or window. Facial cues are answered as categories: the emotion of a clip among the six to eleven classes of its dataset, the gaze direction in an image as one of nine regions mapped from the measured gaze angle, and whether the eyes are open or closed. Regions test gaze direction without asking for calibrated degrees. Vital signs are answered as numbers for a fixed window, HR and RR per minute and SpO2 in percent, and are scored against contact sensors recorded with the video. SpO2 serves as a negative control, since broadband RGB channels blend the two narrow wavelengths at which oximeters measure it (Sec. 5).

State recognition tests whether a model can judge a person’s attention, drowsi- **State recognition.** ness or recent exercise from a recording of 3 s to 20 min. Attention covers whether a driver looks at the road over a 3 s window, labeled from per-frame gaze annotation (DMD \[51\]), and whether a learner watching online lectures is engaged or distracted, from observers’ four-level ratings with the lower two levels counted as distracted (DAiSEE \[17\]). Drowsiness has three levels, alert, low vigilance and drowsy, which participants report themselves (UTA-RLDD \[16\]) or which we map from the Karolinska Sleepiness Scale (DROZY \[42\]). Recent exercise asks whether a recording was taken before or after exercise (MMPD \[63\]). A category’s score is the equal-weight mean over its datasets.

### 3.2 From recordings to items

The signal tasks draw on 17 public corpora, which form 22 task–dataset **Test sets and splits.** test sets \[3, 6, 9, 13, 18, 22, 25, 34, 38, 39, 52, 60–63, 65, 87\] (Fig. 2a; per-dataset statistics and subject skin types in the supplement). Each split follows its field’s convention: physiological corpora are held out whole, as in cross-dataset rPPG evaluation \[37\], and the other corpora use their official test fold or designated test subjects where these exist and are otherwise held out whole. Signal perception is scored on a lite split of 7,868 items drawn from a pool of 120,430, with at most 400 items per test set, balanced classes and subjects spread evenly (Fig. 2b). State recognition uses 2,242 test clips or windows from its five datasets, four of which appear only in this tier, with DAiSEE reduced to 176 identity-balanced clips (see below), for 10,110 test items from 21 public datasets in total. We also release the full pool, on which scores and rankings closely match the lite split’s.

Physiological items are non-overlapping windows, 10 s **Physiological labels and quality control.** for HR and SpO2 and 30 s for RR, whose labels we recompute from the raw contact signals: HR and RR from the spectral peak of the pulse and respiration-belt waveforms, and SpO2 as the oximeter mean. Quality control removes 2,007 of 13,454 windows whose contact signal is unreliable, whose HR disagrees with the device or beat-to-beat rate by more than 5 bpm, or whose face appears in too few frames.

In the state tier, a class can coincide with a person: on the official **Leakage and identity audits.** DAiSEE test set, the 88 distracted clips come from 16 of 21 subjects, 25 of them from one person. We pair each distracted clip with the nearest engaged clip of the same subject and recording, and Attention scores these 176 clips; the official split is kept as a shortcut audit (Sec. 4.3).

**Table 2 Main results.** Emotion: UAR; eye state and states: balanced accuracy; gaze: region recall; physiology: subject-level MAE (bpm, brpm, %) and Pearson *𝑟*(c: the same answer for every item, so *𝑟*is undefined); all averaged over test sets. Attention averages DMD and identity-balanced DAiSEE, Drowsiness UTA-RLDD and DROZY. Params: total, A: activated. **Bold**: best; underline: second best. Think ✓: thinking on. Δ: PsyPhys-VLM minus its base, including the effect of training on the facial-cue tasks.

Signal perception State recognition

Facial cues HR RR SpO2 (control)

Recent *𝑟*↑ *𝑟*↑ *𝑟*↑ Think Emotion↑ Eye↑ Gaze↑ MAE↓ MAE↓ MAE↓ Attention↑Drowsiness↑ Model Params exercise↑

Constant / chance 0.138 0.500 0.125 16.2 5.7 1.93 0.500 0.333 0.500

*Proprietary* Seed-2.1-Pro – 0.469 0.741 0.186 16.8 +.04 5.7 +.10 2.18 +.06 0.612 0.420 0.517 0.488 0.838 0.319 15.9 +.05 5.9 +.06 2.09 +.05 0.586 0.458 0.505 Qwen3.8-Max – Gemini-3.8-Flash – 0.518 0.882 0.321 15.0 +.17 5.7 +.17 2.12 0.530 0.387 0.453 **+.14** 0.532 0.896 17.1 +.17 5.6 +.12 2.21 +.05 0.613 0.450 0.392 Gemini-4-Argon – **0.401** ✓ Kimi-K3.1-Pro – 0.496 0.781 0.212 15.7 +.09 6.1 +.04 2.09 +.02 0.661 0.356 0.468 *Open-weight* InternVL3 78B 0.415 0.844 0.232 18.4 +.02 6.6 +.05 2.39 -.01 0.570 0.391 0.527 InternVL3.5 38B 0.411 0.776 0.189 16.5 +.05 5.7 -.06 2.26 +.01 0.552 0.426 0.490 ✓ 0.418 0.814 0.194 16.9 +.05 6.1 -.00 2.19 -.01 0.575 0.370 0.512 0.429 0.856 0.209 16.5 +.03 5.9 -.08 2.07 +.08 0.564 0.420 0.506 InternVL3.5 241B-A28B ✓ 0.429 0.861 0.206 16.2 +.01 6.4 -.04 2.13 +.06 0.571 0.427 0.506 Qwen3-VL 8B 0.387 0.802 0.177 18.5 +.09 6.8 c 2.28 -.05 0.546 0.413 0.506 Qwen3-VL 2B 0.374 0.725 0.153 20.0 -.03 6.7 +.02 2.36 -.03 0.533 0.390 0.525 Molmo2 8B 0.361 0.803 0.227 15.9 c 6.9 -.02 2.10 +.03 0.501 0.379 0.514 Qwen3.5 397B-A17B 0.464 0.831 0.230 15.7 +.10 6.0 +.05 1.97 +.11 0.566 0.380 0.521 ✓ 0.478 0.824 0.240 15.6 +.10 6.4 +.01 2.16 +.02 0.570 0.448 0.498 Qwen3.5 2B 0.385 0.713 0.091 15.7 +.02 6.4 -.02 3.89 -.04 0.439 0.214 0.261 LLaVA-OneVision-2 8B 0.380 0.806 0.177 20.1 +.04 10.1 +.04 2.19 c 0.542 0.387 0.478 Qwen3.8 27B 0.437 0.817 0.223 15.9 +.05 5.6 +.13 2.04 +.11 0.569 0.374 0.514 ✓ 0.443 0.808 0.220 16.5 +.07 6.1 +.01 2.16 -.00 0.532 0.506 **0.495** DeepSeek-V4.1-Flash 552B 0.418 0.798 0.217 16.1 +.00 6.5 +.03 2.07 +.06 0.568 0.378 0.465 ✓ 0.438 0.821 0.190 15.9 +.06 6.2 +.00 2.16 +.05 0.578 0.432 0.490 MiniCPM-V-4.7 35B-A3B 0.416 0.781 0.211 15.7 +.11 5.2 +.15 2.15 -.01 0.548 0.455 0.502 ✓ 0.399 0.776 0.225 15.7 +.09 5.9 +.05 2.13 -.06 0.557 0.392 0.507 ✓ Skywork-R1V2 38B 0.316 0.760 0.168 15.9 +.08 6.1 +.02 2.25 -.09 0.541 0.402 0.465

*Trained model with additional physiological input* PsyPhys-VLM 2B 0.290 -.01 0.438 **0.563** **0.916** **4.9** **+.74** **1.1** **+.79** **1.71** **0.713** **0.609** Δ vs. Qwen3-VL-2B +0.188 +0.191 +0.137 -15.1 +.77 -5.7 +.77 -0.65 +.02 +0.179 +0.048 +0.084

### 3.3 Evaluation protocol

Frames are sent as a timestamped image list, because some video inter- **Signal-matched inputs.** faces merge neighboring frames into one token and would halve the sampling rate \[2, 72\]. HR and SpO2 get a fixed face crop at 6 fps, fast enough for pulse rates up to 3 Hz \[37\], and RR gets the head and upper chest at 2 fps, since breathing stays below 0.7 Hz. These frames are lossless PNG, because chroma subsampling removes the color change of the pulse. Emotion gets 16 frames of the clip, and gaze and eye state a single image. State items use the upper-body region at 4 fps, with long recordings sampled in short bursts, from 12 frames over 3 s for DMD to 64 frames over up to 20 min.

The prompt gives the number of frames and their time span, lists **Answer parsing and failures.** the options or the unit, and asks for a JSON answer. State items are asked in three phrasings that vary the option order and answer format, each with a short rationale before the JSON, and their scores are averaged. Answers that fail strict parsing go to a text-only judge, gpt-oss-20b \[50\], and unusable answers count as wrong or take the constant predictor’s value.

Physiological estimates are scored by subject-macro MAE together with **Metrics and references.** Pearson *𝑟*, which is computed within each test set and averaged over the test sets whose answers vary (Sec. 4.2). Emotion is scored by unweighted average recall (UAR), gaze by mean recall over

the nine regions, and eye state and the state tasks by balanced accuracy. Scores are read against a constant predictor that answers the training-set median and, for recall metrics, against chance averaged over a task’s test sets.

## 4 Evaluating VLMs on PsyPhys-Bench

### 4.1 Setup

We evaluate 31 general VLMs: five proprietary models through their APIs and 26 open-weight models from 2B to 552B parameters. Each model answers once with the sampling settings recommended on its model card and with thinking off where the model allows it; 14 models are also run with thinking on, for 45 runs per tier. Tab. 2 lists 18 of them; the supplement gives all 31 with intervals.

### 4.2 Signal perception

Scores fall as the signal becomes **Facial cues above chance, physiology at the constant predictor.** harder to see in the frames (Tab. 2). All evaluated VLMs read emotion and eye state well above chance, the best at 0.532 UAR and 0.896 balanced accuracy. Gaze is read only partly, with the best model at 0.401 mean recall and the open-weight median at 0.203 against chance at 0.125. Physiological estimates stay near the constant predictor: the best errors are 15.0 bpm for HR, 5.2 brpm for RR and 1.97% for SpO2, against 16.2, 5.7 and 1.93, and the best correlation with the sensor is *𝑟*= 0*.*17.

VLMs answer physi- **Answers from a prior.** ological questions with a few habitual values that do not follow the sensor (Fig. 3). Qwen3.5-397B answers 72 bpm for 86% of the heart-rate clips, Gemini-4-Argon one of four values in 65% of its answers, and Qwen3- VL-8B 12 brpm for all 365 respiration clips, whereas PsyPhys-VLM follows the sensor on the same clips (*𝑟*= 0*.*74). Their error therefore tracks how far the habitual value lies from each corpus mean, so nearly every VLM trails the constant predictor on UBFC-rPPG, whose subjects average 98 bpm, and every VLM beats it on PURE (69 bpm). Rewording the question, stating that each heartbeat slightly changes skin color, or adding labeled examples to the prompt spreads the answers, but their correlation with the sensor stays weak (|*𝑟*| ≤0*.*33).

Qwen3.5-397B

Gemini-4-Argon

PsyPhys-VLM

*r* = 0.10

*r* = 0.17

*r* = 0.74

sensor heart rate (bpm)

**Figure 3 VLMs answer heart rate from a prior.** Answer against the contact-sensor heart rate on the 1,699 lite clips; dashed: identity; *𝑟*: mean within-corpus correlation. The two VLMs stay on a few typical values; PsyPhys-VLM follows the sensor.

Proprietary and larger models score higher on facial **Proprietary models, scale and thinking.** cues, thinking does not, and none of the three improves physiology. The proprietary models lead open-weight ones on emotion (mean 0.501 against 0.409) and gaze (0.288 against 0.194), and within a family, scale raises gaze and eye state (InternVL3-8B to 78B). HR error stays near the constant’s in both families. Thinking lowers emotion and eye state in 8 of 14 models.

### 4.3 State recognition

State recognition follows the same order as **Attention above chance, recent exercise at chance.** the signals it draws on (Tab. 2, right). Attention, cued mainly by gaze, is above chance in 41 of the 45 runs and on DMD in 42, the best at 0.810. Drowsiness, cued by eye behavior over minutes, is above chance in 32 runs, 31 on UTA-RLDD but only 12 on DROZY. Recent exercise, which raises the heart rate, is above chance in only 3 runs, none by more than 0.03.

State scores do not follow the models’ signal readings. Across the 31 **Reading versus using.** models with both tiers, gaze recall correlates with DMD accuracy at *𝜌*= 0*.*30 and eye state with UTA-RLDD at 0.06, whereas emotion, which the road question does not involve, correlates with DMD at 0.59. Thinking lifts no run above chance on recent exercise, although it raises drowsiness in 11 of the 14 pairs.

Given the sensor heart rate of each 10 s segment as text before the unchanged **Given the heart rate.** question, InternVL3-78B rises from 0.527 to 0.715, Qwen3.8-27B from 0.514 to 0.683 and Qwen3.5-397B from 0.521 to 0.636. With the same text and no frames, they score 0.712, 0.716 and 0.723. Qwen3-VL-2B, the base of PsyPhys-VLM, does not use the text: it answers “before exercise” to nearly every window and falls to 0.471.

On DAiSEE, where the distracted clips concentrate on a few **An identity shortcut in engagement.** students (Sec. 3.2), 41 of 45 runs are above chance on the official split and 4 on the split balanced within each subject and recording, and no run scores higher after balancing. Since both splits score the same predictions, the drop in mean balanced accuracy from 0.599 to 0.514 indicates that part of the score comes from recognizing the person and the session.

## 5 Why Do VLMs Miss the Pulse and the Breath?

We follow both rates from the input frames to the answer and ask at each stage whether the signal is still there; the supplement shows every probed model.

**The input carries both rates; SpO**2 **barely** On the same 60 frames the VLMs **changes it.** receive, the training-free POS estimator \[75\] recovers HR at *𝑟*= 0*.*85 and the brightness of the chest band recovers RR at *𝑟*= 0*.*56, both far above every VLM. The pulse changes skin color by less than one quantization level, so it survives only if skin pixels are averaged before the image is re-quantized \[56, 68\]; dropping frames or JPEG compression removes most of it. SpO2 instead needs two separate wavelengths \[67\], and a one-point change moves the ratio of ratios more than ten times as much at an oximeter’s wavelengths as for the best RGB band pair, which makes it the negative control. The two rates are therefore lost inside the model.

## VLMs

## rPPG specialists

InternVL3-8B Qwen3-VL-8B

FactorizePhys PhysNet

raw frames

1.52

1.05

1.12

1.55

1.73

1.04

1.06

3.19

1.98

1.5

1.05

1.04

27.53

2.76

**Figure 4 Pulse-power maps across facial re-** **gions.** Values are relative to frequency-matched controls; badges show median ratios across 499 clips (1: no pulse).

### 5.1 Where the pulse disappears

To locate the loss, we map pulse power through the visual encoders of five open VLMs and five rPPG specialists on 499 HR clips from UBFC-rPPG and PURE, scoring each patch against frequency-matched controls so that 1 means no pulse-specific signal (Fig. 4).

In the raw frames, the pulse concentrates on the **The encoders lose the pulse in their early layers.** forehead and cheeks (median ratio 1.52). The specialists keep this pattern and strengthen it with depth, FactorizePhys up to 27.5 at its last layer, whereas every VLM encoder flattens it to about 1 from its first layers on. The flattening is active: when we inject a uniform color oscillation into the frames, the early attention and MLP branches of InternVL3-8B and Qwen3-VL-8B partly subtract it, while natural variation in the same frequency band grows 1,000- to 5,000-fold and buries what remains. A linear decoder, which can pick out the few directions that still carry the pulse, reads HR from the patch embedding of every VLM before its first block (*𝑟*= 0*.*83–0*.*86), less well with depth, and not after the projector (*𝑟*≤0*.*11), so no pulse reaches the language model.

### 5.2 Where the breath disappears

**The encoders keep the chest position but lose** Breathing shows as periodic mo**its motion.** tion of the torso, so we track breathing power through the encoders by the ratio of power in the torso region to the region above it (Fig. 5). In the raw frames, breathing power concentrates on the torso (ratio 3.21). The VLM encoders lose this contrast with depth, whereas the RR specialist MTTS-CAN keeps it and slightly raises it across its frame-difference layers. Linear probes on the projector output still read the position of the chest in each frame (*𝑟*= 0*.*73–0*.*87) but hardly its change between frames (*𝑟*= 0*.*10–0*.*37), which carries the breathing rate; MTTS-CAN keeps the change at *𝑟*= 0*.*62.

### 5.3 Changing the visual input

## VLMs

## RR specialist

Qwen3-VL-8B InternVL3-8B

MTTS-CAN

raw frames

3.21

1.85

1.41

1.54

1.22

1.27

1.74

0.5

1.07

1.29

1.81

**Figure 5 Breathing-power localization across** **depth.** Badges: lower-to-upper power ratio (1: no torso localization).

**The answers do not follow the temporal evi-** If the answers used the temporal ev**dence.** idence, changing the frames should change the predicted rates. We apply four changes to the input of five VLMs from four encoder families, freezing the sequence, shuffling the frame order, and imposing a facial flicker or a torso sway at a set rate, with the untouched frames, asked twice, as controls (Fig. 6 for three of them). The heart-rate answers stay flat under every change: as the flicker sweeps from 48 to 108 bpm, no model’s mean answer moves by more than 0.2 bpm. The respiration answers move by at most 1 brpm as the sway goes from 10 to 30 brpm; the only shift, MiniCPM-V-4.7 rising to about 15 brpm, appears as soon as the frames are shuffled and does not follow the imposed rate.

Every **What a model that reads both needs.** specialist relates neighboring frames at or just after its input, whereas a VLM relates frames only in the language model, after the pulse is gone, so training the language model alone has little to work with \[89\]; Sec. 6 adds both operations beside the semantic encoder.

**The Construction of PsyPhys-** 6 **VLM**

Qwen3-VL-8B InternVL3-8B MiniCPM-V-4.7 **(a)** control control interventions

original frozen shuffled flicker

flicker

flicker

asked again

48

72

108

## (b)

sway original frozen shuffled

sway

sway

asked again

10

20

30

**Figure 6 Predicted rates under visual-input** **interventions.** (a) Heart rate (499 clips). (b) Respiration rate (365 clips). Shading: untouchedframe controls; dotted lines: baselines.

We build PsyPhys-VLM to test the diagnosis of Sec. 5: supplying color averaging and frame comparison beside the encoder of Qwen3-VL-2B \[2\] should recover both rates (Sec. 6.2) and the state that depends on them (Sec. 6.3). If the diagnosis holds, removing an input should break the rate that depends on it, while SpO2, which receives the same inputs but barely changes the RGB ratios, should still not follow the sensor (Sec. 5).

### 6.1 Inputs and training

PsyPhys-VLM **Streams beside the encoder.** freezes Qwen3-VL-2B, whose encoder still handles the facial cues, trains rank-16 LoRA \[19\] in its language model and adds one DINOv3 token per frame \[59\] (Fig. 7). A physiological stream adds one token per second, built from three inputs that read the source video at a resolution and frame rate the VLMs do not receive: skin color averaged over four face regions at source resolution, which performs the averaging before re-quantization \[56\]; a frozen FactorizePhys pathway \[24\], trained on eight public rPPG corpora, which differences 72×72 face crops at 30 fps for the pulse; and grid optical flow over the upper body across 30 s for breathing. Each input is dropped with probability 0.1 during training, so removing one at inference gives the model an input it has seen. Because the stream depends only on the input type, one model answers all tasks.

**Figure 7 PsyPhys-VLM.** Three inputs bypass the frozen vision encoder, each serving an operation the VLMs lack (i–iii, Sec. 6); an input without a physiological window gets one no-signal token.

For a state question, PsyPhys-VLM first reads the signals the state draws **Reading, then judging.** on across the recording, writes the readings as a short paragraph before the question and answers from the same frames and prompt phrasings as the VLMs. Its state training windows carry the model’s own readings, never sensor values, share no subject with the test sets and exclude MMPD and DROZY.

PsyPhys-VLM is trained in one stage on 525,038 items from 19 public datasets; **Training data.** the supplement gives the data and training details. The six physiological test corpora are absent from training, and contact-BVP fingerprints rule out shared recordings.

### 6.2 Recovering the rates

On the five held-out HR corpora, PsyPhys-VLM reaches 4.9 bpm mean MAE **Readings recovered.** at *𝑟*= 0*.*74, and on the two RR corpora 1.1 brpm at *𝑟*= 0*.*79 (Tab. 2), against 20.0 bpm and 6.7 brpm for its base Qwen3-VL-2B, whose correlations stay near zero. On the same windows, its HR error falls within the range of rPPG specialists trained on other corpora and is below all of them on VitalVideo and MMPD (VitalVideo 2.3 against 3.2 bpm for the best specialist). Combining the frozen pathway with skin color, motion and the frames gives a lower mean error than the pathway read on its own (4.9 against 5.8 bpm). SpO2 does not follow the sensor (*𝑟*= −0*.*01), as the control predicts.

Removing the **Removing an input.** pathway or the flow breaks the rate that depends on it, while removing skin color costs little (Tab. 3). Without the pixel pathway, HR on UBFCrPPG rises from 1.9 to 20.7 bpm, past the constant predictor, and at least quadruples on PURE and VitalVideo, while RR holds. Without the upper-body flow, RR loses its correlation (COHFACE *𝑟*from 0.71 to 0.12, SUMS from 0.88 to 0.08), while HR moves by at most 1.0 bpm. Retrained without the physiological stream, the model answers HR and RR near the constant predictor (UBFC-rPPG 22.7 against 19.7 bpm) while its facial cues stay nearly unchanged; adding rank-16 LoRA to its vision encoder improves gaze but leaves HR and RR there (22.2 bpm).

**Table 3 Removing one input at inference.** Top: subjectmacro MAE on the lite split; **bold**: the MAE at least doubles. col.: skin color; mot.: upper-body flow; path.: pixel pathway; phys: all three; const.: constant predictor. Bottom: balanced accuracy of the same model with and without its own readings in the prompt (same frames, three phrasings); sensor HR: its heart-rate readings replaced by the contact sensor’s.

ctrl. −col. −mot. −path. −phys −DINO const. Test set

*HR, subject-macro MAE ( bpm)* UBFC-rPPG 1.88 2.14 1.38 **20.74 14.48** 1.39 19.72 PURE 2.45 3.29 3.49 **11.60 25.98** 3.10 22.37 VitalVideo 2.27 2.76 2.41 2.87 12.50 **9.86 16.42** COHFACE 7.70 7.88 8.02 10.35 **17.61** 10.32 14.02 MMPD 10.02 9.62 9.77 12.78 13.13 9.20 12.56

*RR, subject-macro MAE ( brpm)* COHFACE 1.34 1.30 1.23 1.31 7.18 **3.88** **7.87** SUMS 0.77 0.90 0.94 1.05 4.21 **4.54** **4.06** *SpO*2*, 3 test sets*: control 1.43–2.13, constant 1.38–3.03; one physiological part moves it by ≤0.06, −DINO by ≤0.87.

State Test set readings no readings sensor HR chance

Recent exercise MMPD 0.609 0.484 0.728 0.500 Attention DMD 0.883 0.663 – 0.500 DAiSEE, balanced 0.542 0.515 – 0.500 Drowsiness UTA-RLDD 0.520 0.420 – 0.333 DROZY 0.356 0.284 – 0.333

### 6.3 States from the readings

input removed at inference

With its own readings in the prompt, PsyPhys-VLM recognizes recent exercise at 0.609 balanced accuracy, where the VLMs reach at most 0.527 and its base 0.525 (Tab. 2). With the same weights and frames but no readings, it falls to 0.484 on recent exercise and from 0.883 to 0.663 on DMD (Tab. 3, bottom), and readings shuffled across windows or set to the training median leave it at chance. Given the sensor heart rate in place of its own HR readings, the same model reaches 0.728, above a threshold on the sensor rate alone (0.673), so it uses the readings and the remaining gap lies in its HR estimates. A pipeline that

writes the frozen pathway’s HR readings into the prompt of Qwen3.8-27B reaches 0.561, whereas PsyPhys-VLM given the same pathway readings in place of its own reaches 0.667.

## 7 Conclusion

We introduce PsyPhys-Bench, a systematic evaluation of psychological and physiological perception in VLMs, and find across 31 VLMs that facial cues are read well above chance and gaze only partly, while physiological estimates do not follow the contact sensors regardless of scale, proprietary training or thinking. The pulse and the breath reach these models but are lost in their visual encoders, which neither average skin color before re-quantization nor compare neighboring frames before the language model. Supplying these two operations beside the encoder lets a 2B model read heart rate and respiration on held-out corpora and judge recent exercise from its own readings. This motivates VLMs that place measurement front-ends beside their semantic encoders when a question concerns physiology.

## Authors

Yifei Li∗, Juncheng Yan∗, Naichuan Zheng∗, Jack Tang∗, Peiyu Wang∗, Mingyu Zhang, Yiru Zhang, Wenrui Liang, Sicheng Dai, Yuntao Wang, Yuanchun Shi

∗Equal contribution.

## References

\[1\] Madhav Agarwal, Sotirios A. Tsaftaris, Laura Sevilla-Lara, and Steven McDonagh. Why do vision language models struggle to recognize human emotions? In *ECCV*, 2026.

\[2\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, et al. Qwen3-VL technical report. *arXiv preprint* *arXiv:2511.21631*, 2025.

\[3\] Serge Bobbia, Richard Macwan, Yannick Benezeth, Alamin Mansouri, and Julien Dubois. Unsupervised skin tissue segmentation for remote photoplethysmography. *Pattern Recognit.* *Lett.*, 124:82–90, 2019.

\[4\] Giuseppe Boccignone, Vittorio Cuculo, Alessandro D’Amelio, Giuliano Grossi, Raffaella Lanzarotti, and Sabrina Patania. Remote respiration measurement with RGB cameras: A review and benchmark. *ACM Comput. Surv.*, 58(5):1–36, 2026.

\[5\] Paola Natalia Cañas, Marcos Nieto, Oihana Otaegui, and Igor Rodríguez. Exploration of VLMs for driver monitoring systems applications. In *ITS European Congress*, 2025.

\[6\] Houwei Cao, David G. Cooper, Michael K. Keutmann, Ruben C. Gur, Ani Nenkova, and Ragini Verma. CREMA-D: Crowd-sourced emotional multimodal actors dataset. *IEEE TAFFC*, 5(4):377–390, 2014.

\[7\] Peter H. Charlton, Drew A. Birrenkott, Timothy Bonnici, Marco A. F. Pimentel, Alistair E. W. Johnson, Jordi Alastruey, Lionel Tarassenko, Peter J. Watkinson, Richard Beale, and David A. Clifton. Breathing rate estimation from the electrocardiogram and photoplethysmogram: A review. *IEEE RBME*, 11:2–20, 2018.

\[8\] Joaquim Comas, Alexander Joel Vera, Xavier Vives, Eleonora De Filippi, Alexandre Pereda, and Federico Sukno. CAST-Phys: Contactless affective states through physiological signals database. *IEEE TAFFC*, 17(3):2643–2657, 2026.

\[9\] Kevin Cortacero, Tobias Fischer, and Yiannis Demiris. RT-BENE: A dataset and baselines for real-time blink estimation in natural environments. In *ICCVW*, 2019.

\[10\] Tianyang Dai, Ming Chang, Yan Chen, and Yang Hu. rPPG-VQA: A video quality assessment framework for unsupervised rPPG training. In *CVPR*, 2026.

\[11\] Konstantin Egorov, Stepan Botman, Pavel Blinov, Galina Zubkova, Anton Ivaschenko, Alexander Kolsanov, and Andrey Savchenko. Gaze into the heart: A multi-view video dataset for rPPG and health biomarkers estimation. In *ACM MM*, 2025.

\[12\] Qian Feng, Pengfei Li, Rongshan Gao, Jiale Xu, Rui Gong, and Yidi Li. EMPD: An eventbased multimodal physiological dataset for remote pulse wave detection. *arXiv preprint* *arXiv:2603.26699*, 2026.

\[13\] Tobias Fischer, Hyung Jin Chang, and Yiannis Demiris. RT-GENE: Real-time eye gaze estimation in natural environments. In *ECCV*, 2018.

\[14\] Stephanie Fu, Tyler Bonnen, Devin Guillory, and Trevor Darrell. Hidden in plain sight: VLMs overlook their visual representations. In *COLM*, 2025.

\[15\] Radovan Fusek. Pupil localization using geodesic distance. In *ISVC*, 2018.

\[16\] Reza Ghoddoosian, Marnim Galib, and Vassilis Athitsos. A realistic dataset and baseline temporal model for early drowsiness detection. In *CVPRW*, 2019.

\[17\] Abhay Gupta, Arjun D’Cunha, Kamal Awasthi, and Vineeth Balasubramanian. DAiSEE: Towards user engagement recognition in the wild. *arXiv preprint arXiv:1609.01885*, 2016.

\[18\] Guillaume Heusch, André Anjos, and Sébastien Marcel. A reproducible study on remote heart rate measurement. *arXiv preprint arXiv:1709.00962*, 2017.

\[19\] Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. LoRA: Low-rank adaptation of large language models. In *ICLR*, 2022.

\[20\] He Hu, Lianzhong You, Hongbo Xu, Qianning Wang, Fei Richard Yu, Fei Ma, Zebang Cheng, Zheng Lian, Yucheng Zhou, and Laizhong Cui. EmoBench-M: Benchmarking emotional intelligence for multimodal large language models. In *ACM MM*, 2026.

\[21\] In Cheol Jeong and Joseph Finkelstein. Introducing contactless blood pressure assessment using a high speed video camera. *J. Med. Syst.*, 40(4):77, 2016.

\[22\] Xingxun Jiang, Yuan Zong, Wenming Zheng, Chuangao Tang, Wanchuang Xia, Cheng Lu, and Jiateng Liu. DFEW: A large-scale database for recognizing dynamic facial expressions in the wild. In *ACM MM*, 2020.

\[23\] Jitesh Joshi and Youngjun Cho. iBVP dataset: RGB-Thermal rPPG dataset with high resolution signal quality labels. *Electronics*, 13(7):1334, 2024.

\[24\] Jitesh Joshi, Sos S. Agaian, and Youngjun Cho. FactorizePhys: Matrix factorization for multidimensional attention in remote physiological sensing. In *NeurIPS*, 2024.

\[25\] Petr Kellnhofer, Adria Recasens, Simon Stent, Wojciech Matusik, and Antonio Torralba. Gaze360: Physically unconstrained gaze estimation in the wild. In *ICCV*, 2019.

\[26\] Justin Khasentino, Anastasiya Belyaeva, Xin Liu, Zhun Yang, Nicholas A. Furlotte, Chace Lee, Erik Schenck, Yojan Patel, Jian Cui, Logan Douglas Schneider, Robby Bryant, Ryan G. Gomes, Allen Jiang, Roy Lee, Yun Liu, Javier Perez, Jameson K. Rogers, Cathy Speed, Shyam Tailor, Megan Walker, Jeffrey Yu, Tim Althoff, Conor Heneghan, John Hernandez, Mark Malhotra, Leor Stern, Yossi Matias, Greg S. Corrado, Shwetak Patel, Shravya Shetty, Jiening Zhan, Shruthi Prabhakara, Daniel McDuff, and Cory Y. McLean. A personal health large language model for sleep and fitness coaching. *Nat. Med.*, 31(10):3394–3403, 2025.

\[27\] Mahsa Khoshnoodi and Sarah Adel Bargal. RepProbe: Can video language models count repeated actions? A diagnostic benchmark. *arXiv preprint arXiv:2610.18844*, 2026.

\[28\] Yubin Kim, Xuhai Xu, Daniel McDuff, Cynthia Breazeal, and Hae Won Park. Health-LLM: Large language models for health prediction via wearable sensor data. In *CHIL*, 2024.

\[29\] Kyle Krafka, Aditya Khosla, Petr Kellnhofer, Harini Kannan, Suchendra Bhandarkar, Wojciech Matusik, and Antonio Torralba. Eye tracking for everyone. In *CVPR*, 2016.

\[30\] Alina Kuznetsova, Hassan Rom, Neil Alldrin, Jasper Uijlings, Ivan Krasin, Jordi Pont-Tuset, Shahab Kamali, Stefan Popov, Matteo Malloci, Alexander Kolesnikov, Tom Duerig, and Vittorio Ferrari. The Open Images dataset V4: Unified image classification, object detection, and visual relationship detection at scale. *IJCV*, 128(7):1956–1981, 2020.

\[31\] Jie Lei, Tamara L. Berg, and Mohit Bansal. Detecting moments and highlights in videos via natural language queries. In *NeurIPS*, 2021.

\[32\] Keliang Li, Hongze Shen, Hao Shi, Ruibing Hou, Hong Chang, Jie Huang, Chenghao Jia, Wen Wang, Yiling Wu, Dongmei Jiang, Shiguang Shan, and Xilin Chen. HumanPCR: Probing MLLM capabilities in diverse human-centric scenes. In *ICLR*, 2026.

\[33\] Zixu Li, Jianjun Qian, Hang Shao, Daoheng Li, Lei Luo, and Jian Yang. PhysVR: Visionlanguage model guided interference-aware temporal feature refinement for remote physiological measurement. *arXiv preprint arXiv:2608.29663*, 2026.

\[34\] Ke Liu, Jiankai Tang, Zhang Jiang, Yuntao Wang, Xiaojing Liu, Dong Li, and Yuanchun Shi. Summit Vitals: Multi-camera and multi-signal biosensing at high altitudes. In *IEEE SWC*, 2024.

\[35\] Xin Liu, Josh Fromm, Shwetak Patel, and Daniel McDuff. Multi-task temporal shift attention networks for on-device contactless vitals measurement. In *NeurIPS*, 2020.

\[36\] Xin Liu, Brian Hill, Ziheng Jiang, Shwetak Patel, and Daniel McDuff. EfficientPhys: Enabling simple, fast and accurate camera-based cardiac measurement. In *WACV*, 2023.

\[37\] Xin Liu, Girish Narayanswamy, Akshay Paruchuri, Xiaoyu Zhang, Jiankai Tang, Yuzhe Zhang, Roni Sengupta, Shwetak Patel, Yuntao Wang, and Daniel McDuff. rPPG-toolbox: Deep remote PPG toolbox. In *NeurIPS Datasets and Benchmarks*, 2023.

\[38\] Yuanyuan Liu, Wei Dai, Chuanxu Feng, Wenbin Wang, Guanghao Yin, Jiabei Zeng, and Shiguang Shan. MAFW: A large-scale, multi-modal, compound affective database for dynamic facial expression recognition in the wild. In *ACM MM*, 2022.

\[39\] Steven R. Livingstone and Frank A. Russo. The Ryerson audio-visual database of emotional speech and song (RAVDESS): A dynamic, multimodal set of facial and vocal expressions in North American English. *PLOS ONE*, 13(5):e0196391, 2018.

\[40\] Xulin Ma, Jiankai Tang, Zhang Jiang, Songqin Cheng, Yuanchun Shi, Dong Li, Xin Liu, Daniel McDuff, Xiaojing Liu, and Yuntao Wang. Non-contact health monitoring during daily personal care routines. In *BSN*, 2025.

\[41\] Marek Malik, J. Thomas Bigger, A. John Camm, Robert E. Kleiger, Alberto Malliani, Arthur J. Moss, and Peter J. Schwartz. Heart rate variability: Standards of measurement, physiological interpretation, and clinical use. *Eur. Heart J.*, 17(3):354–381, 1996.

\[42\] Quentin Massoz, Thomas Langohr, Clémentine François, and Jacques G. Verly. The ULg multimodality drowsiness database (called DROZY) and examples of use. In *WACV*, 2016.

\[43\] Daniel McDuff. Camera measurement of physiological vital signs. *ACM Comput. Surv.*, 55 (9):1–40, 2023.

\[44\] Daniel J. McDuff, Ethan B. Blackford, and Justin R. Estepp. The impact of video compression on remote cardiac pulse measurement using imaging photoplethysmography. In *FG*, 2017.

\[45\] Sajana Islam Moon and Nam Kyu Kwon. RGB-only rPPG for contactless SpO2 estimation: A critical review of optical constraints, calibration dependence, and clinical validation. *Electronics*, 15(15):3477, 2026.

\[46\] Kartik Narayan, Vibashan VS, and Vishal M. Patel. FaceXBench: Evaluating multimodal LLMs on face understanding. *IEEE TBIOM*, 8(3):354–364, 2026.

\[47\] Girish Narayanswamy, Yujia Liu, Yuzhe Yang, Chengqian Ma, Xin Liu, Daniel McDuff, and Shwetak Patel. BigSmall: Efficient multi-task learning for disparate spatial and temporal physiological measurements. In *WACV*, 2024.

\[48\] Ewa M. Nowara, Daniel McDuff, and Ashok Veeraraghavan. A meta-analysis of the impact of skin type and gender on non-contact photoplethysmography measurements. In *CVPRW*, 2020.

\[49\] Ewa M. Nowara, Daniel McDuff, and Ashok Veeraraghavan. Systematic analysis of videobased pulse measurement from compressed videos. *Biomed. Opt. Express*, 12(1):494–508, 2021.

\[50\] OpenAI. gpt-oss-120b & gpt-oss-20b model card. *arXiv preprint arXiv:2508.10925*, 2025.

\[51\] Juan Diego Ortega, Neslihan Kose, Paola Cañas, Min-An Chao, Alexander Unnervik, Marcos Nieto, Oihana Otaegui, and Luis Salgado. DMD: A large-scale multi-modal driver monitoring dataset for attention and alertness analysis. In *ECCVW*, 2020.

\[52\] Gang Pan, Lin Sun, Zhaohui Wu, and Shihong Lao. Eyeblink-based anti-spoofing in face recognition from a generic webcamera. In *ICCV*, 2007.

\[53\] Scott Prahl. Optical absorption of hemoglobin. Oregon Medical Laser Center, https: //omlc.org/spectra/hemoglobin/summary.html, 1999.

\[54\] Lixiong Qin, Shilong Ou, Miaoxuan Zhang, Jiangning Wei, Yuhang Zhang, Xiaoshuai Song, Yuchen Liu, Mei Wang, and Weiran Xu. Face-Human-Bench: A comprehensive benchmark of face and human understanding for multi-modal assistants. In *NeurIPS Datasets and* *Benchmarks*, 2025.

\[55\] Zheng Qin, Ruobing Zheng, Yabing Wang, Tianqi Li, Yi Yuan, Jingdong Chen, and Le Wang. HumanSense: From multimodal perception to empathetic context-aware responses through reasoning MLLMs. In *AAAI*, 2026.

\[56\] Michal Rapczynski, Philipp Werner, and Ayoub Al-Hamadi. Effects of video encoding on camera-based heart rate estimation. *IEEE TBME*, 66(12):3360–3370, 2019.

\[57\] Rita Meziati Sabour, Yannick Benezeth, Pierre De Oliveira, Julien Chappé, and Fan Yang. UBFC-Phys: A multimodal database for psychophysiological studies of social stress. *IEEE* *TAFFC*, 14(1):622–636, 2023.

\[58\] Ziyao Shangguan, Chuhan Li, Yuxuan Ding, Yanan Zheng, Yilun Zhao, Tesca Fitzgerald, and Arman Cohan. TOMATO: Assessing visual temporal reasoning capabilities in multimodal foundation models. In *ICLR*, 2025.

\[59\] Oriane Siméoni, Huy V. Vo, Maximilian Seitzer, Federico Baldassarre, Maxime Oquab, Cijo Jose, Vasil Khalidov, Marc Szafraniec, Seungeun Yi, Michaël Ramamonjisoa, et al. DINOv3. *arXiv preprint arXiv:2508.10104*, 2025.

\[60\] Brian A. Smith, Qi Yin, Steven K. Feiner, and Shree K. Nayar. Gaze locking: Passive eye contact detection for human-object interaction. In *UIST*, 2013.

\[61\] Fengyi Song, Xiaoyang Tan, Xue Liu, and Songcan Chen. Eyes closeness detection from still images with multi-scale histograms of principal oriented gradients. *Pattern Recognit.*, 47(9): 2825–2838, 2014.

\[62\] Ronny Stricker, Steffen Müller, and Horst-Michael Gross. Non-contact video-based pulse rate measurement on a mobile service robot. In *RO-MAN*, 2014.

\[63\] Jiankai Tang, Kequan Chen, Yuntao Wang, Yuanchun Shi, Shwetak Patel, Daniel McDuff, and Xin Liu. MMPD: Multi-domain mobile video physiology dataset. In *EMBC*, 2023.

\[64\] Shengbang Tong, Zhuang Liu, Yuexiang Zhai, Yi Ma, Yann LeCun, and Saining Xie. Eyes wide shut? Exploring the visual shortcomings of multimodal LLMs. In *CVPR*, 2024.

\[65\] Pieter-Jan Toye. VitalVideos-Europe: A dataset of face videos with PPG and blood pressure ground truths. *arXiv preprint arXiv:2306.11891*, 2023.

\[66\] Ujjwal Upadhyay, Mukul Ranjan, Zhiqiang Shen, and Mohamed Elhoseiny. Time blindness: Why video-language models can’t see what humans can? In *CVPR*, 2026.

\[67\] Mark van Gastel, Sander Stuijk, and Gerard de Haan. New principle for measuring arterial blood oxygenation, enabling motion-robust remote monitoring. *Sci. Rep.*, 6:38609, 2016.

\[68\] Wim Verkruysse, Lars O. Svaasand, and J. Stuart Nelson. Remote plethysmographic imaging using ambient light. *Opt. Express*, 16(26):21434–21445, 2008.

\[69\] Wim Verkruysse, Marek Bartula, Erik Bresch, Mukul Rocque, Mohammed Meftah, and Ihor Kirenko. Calibration of contactless pulse oximetry. *Anesth. Analg.*, 124(1):136–145, 2017.

\[70\] Jiyao Wang, Xiao Yang, Qingyong Hu, Jiankai Tang, Can Liu, Dengbo He, Yuntao Wang, Yingcong Chen, and Kaishun Wu. PhysDrive: A multimodal remote physiological measurement dataset for in-vehicle driver monitoring. In *NeurIPS Datasets and Benchmarks*, 2025.

\[71\] Kegang Wang, Yantao Wei, Jiankai Tang, Yuntao Wang, Zhe Li, Mingwen Tong, Jie Gao, Yujian Ma, and Zhongjin Zhao. Camera-based HRV prediction for remote learning environments. In *IEEE SWC*, 2024.

\[72\] Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Yang Fan, Kai Dang, Mengfei Du, Xuancheng Ren, Rui Men, Dayiheng Liu, Chang Zhou, Jingren Zhou, and Junyang Lin. Qwen2-VL: Enhancing visionlanguage model’s perception of the world at any resolution. *arXiv preprint arXiv:2409.12191*, 2024.

\[73\] Peiyu Wang, Yichen Wei, Yi Peng, Xiaokun Wang, Weijie Qiu, Wei Shen, Tianyidan Xie, Jiangbo Pei, Jianhao Zhang, Yunzhuo Hao, et al. Skywork R1V2: Multimodal hybrid reinforcement learning for reasoning. *arXiv preprint arXiv:2504.16656*, 2025.

\[74\] Wenjin Wang and Albertus C. den Brinker. Algorithmic insights of camera-based respiratory motion extraction. *Physiol. Meas.*, 43(7):075004, 2022.

\[75\] Wenjin Wang, Albertus C. den Brinker, Sander Stuijk, and Gerard de Haan. Algorithmic principles of remote PPG. *IEEE TBME*, 64(7):1479–1491, 2017.

\[76\] Zeyu Wang, Chang Liu, Eduardus Tjitrahardja, Yuntao Wang, Borislav Pavlov, Fangfei Gou, Jose Manuel Davila, Dai Shi, Ran Xu, Yue Pan, Jiayi Tan, Shuting Chang, Qi Wang, Jinzhao Li, Jiacheng Hua, Yifei Huang, Jingwei Sun, Yu Zhang, Liuxin Zhang, Guocai Yao, Jia Jia, Yin Li, Qianying Wang, Yuanchun Shi, and Miao Liu. EgoIntrospect: An egocentric dataset and benchmark for user-centric internal state reasoning. *arXiv preprint arXiv:2605.17262*, 2026.

\[77\] Katharina Winter, Stefan Englmeier, and Fabian B. Flohr. Speed in the blind spot: An interpretability analysis of dynamic perception in VLMs for autonomous driving. *arXiv* *preprint arXiv:2609.37046*, 2026.

\[78\] Yiping Xie, Bo Zhao, Mingtong Dai, Jian-Ping Zhou, Yue Sun, Tao Tan, Weicheng Xie, Linlin Shen, and Zitong Yu. PhysLLM: Harnessing large language models for cross-modal remote physiological sensing. In *ICLR*, 2026.

\[79\] Bohao Xing, Xin Liu, Guoying Zhao, Chengyu Liu, Xiaolan Fu, and Heikki Kälviäinen. EmotionHallucer: Evaluating emotion hallucinations in multimodal large language models. In *ICLR*, 2026.

\[80\] Xiao Yang, Zekun Zhang, Yuxuan Fan, Duoxun Tang, Ziyang Liu, Dengbo He, Kaishun Wu, and Jiyao Wang. Why do VLMs fail at remote physiological measurement? Rethinking with physiological grounding and numerical alignment. *arXiv preprint arXiv:2610.19052*, 2026.

\[81\] Yehui Yang, Bo Zhao, Junzhe Cao, Hui Ma, Yue Sun, Wenjin Wang, and Zitong Yu. PhysAgent: A multi-agent framework for reliable remote heart rate estimation. *arXiv* *preprint arXiv:2608.00066*, 2026.

\[82\] Ze Yang, Haofei Wang, and Feng Lu. Assessment of deep learning-based heart rate estimation using remote photoplethysmography under different illuminations. *IEEE THMS*, 52(6):1236– 1246, 2022.

\[83\] Zitong Yu, Xiaobai Li, and Guoying Zhao. Remote photoplethysmograph signal measurement from facial videos using spatio-temporal networks. In *BMVC*, 2019.

\[84\] Zitong Yu, Yuming Shen, Jingang Shi, Hengshuang Zhao, Philip H. S. Torr, and Guoying Zhao. PhysFormer: Facial video-based physiological measurement with temporal difference transformer. In *CVPR*, 2022.

\[85\] Zijie Yue, Miaojing Shi, Hanli Wang, Shuai Ding, Qijun Chen, and Shanlin Yang. Bootstrapping vision-language models for frequency-centric self-supervised remote physiological measurement. *IJCV*, 2025.

\[86\] Fan Zhang, Zebang Cheng, Chong Deng, Haoxuan Li, Zheng Lian, Qian Chen, Huadai Liu, Wen Wang, Yi-Fan Zhang, Renrui Zhang, Ziyu Guo, Zhihong Zhu, Hao Wu, Haixin Wang, Yefeng Zheng, Xiaojiang Peng, Xian Wu, Kun Wang, Xiangang Li, Jieping Ye, and Pheng-Ann Heng. MME-Emotion: A holistic evaluation benchmark for emotional intelligence in multimodal large language models. In *ICLR*, 2026.

\[87\] Xucong Zhang, Yusuke Sugano, Mario Fritz, and Andreas Bulling. It’s written all over your face: Full-face appearance-based gaze estimation. In *CVPRW*, 2017.

\[88\] Xucong Zhang, Seonwook Park, Thabo Beeler, Derek Bradley, Siyu Tang, and Otmar Hilliges. ETH-XGaze: A large scale dataset for gaze estimation under extreme head pose and gaze variation. In *ECCV*, 2020.

\[89\] Yuhui Zhang, Alyssa Unell, Xiaohan Wang, Dhruba Ghosh, Yuchang Su, Ludwig Schmidt, and Serena Yeung-Levy. Why are visually-grounded language models bad at image classification? In *NeurIPS*, 2024.

\[90\] Yuting Zhang, Hao Lu, Qingyong Hu, Yin Wang, Kaishen Yuan, Xin Liu, and Kaishun Wu. Period-LLM: Extending the periodic capability of multimodal large language model. In *CVPR*, 2025.

\[91\] Yiming Zhang, Enzhi Zhou, Junan Lin, Dulan Zhou, Weiqiang Wang, Yuge Huang, and Jian Liu. HumanPhys: A human-centric physical-world perception benchmark for real-world visual reasoning. *arXiv preprint arXiv:2610.14679*, 2026.

\[92\] Zory Zhang, Pinyuan Feng, Bingyang Wang, Tianwei Zhao, Suyang Yu, Qingying Gao, Hokin Deng, Ziqiao Ma, Yijiang Li, and Dezhi Luo. Vision-language models mistake head orientation for gaze direction: Nonverbal conversation cues. In *Findings of ACL*, 2026.

\[93\] Xinyi Zhao, Congjing Zhang, Pei Guo, Wei Li, Lin Chen, Chaoyue Zhao, and Shuai Huang. SmartHome-Bench: A comprehensive benchmark for video anomaly detection in smart homes using multi-modal large language models. In *CVPRW*, 2025.

\[94\] Ting Zhou, Daoyuan Chen, Qirui Jiao, Bolin Ding, Yaliang Li, and Ying Shen. HumanVBench: Probing human-centric video understanding in MLLMs with automatically synthesized benchmarks. In *CVPR*, 2026.

\[95\] Chenghua Zhu, Zhaolu Kang, Qifan Shi, Siyan Wu, Kehan Jiang, Lei Wei, Lianyu Hu, Guangyuan Dong, Mingbo Yang, Rui Lu, and Guibo Luo. COMET: Contrastive motionenhanced temporal reasoning for video multimodal large language models. In *ACM MM*, 2026.

\[96\] Bochao Zou, Zizheng Guo, Jiansheng Chen, Junbao Zhuo, Weiran Huang, and Huimin Ma. RhythmFormer: Extracting patterned rPPG signals based on periodic sparse attention. *Pattern Recognit.*, 164:111511, 2025.

## Supplementary Material

This supplement provides details for each paper section.

## Contents

**Section** A. Benchmark.

• § A.1. Test sets and labels.

• § A.2. Physiological labels and quality control.

• § A.3. Test subjects.

• § A.4. Audits.

• § A.5. Lite split and released pool.

**Section** B. Evaluation protocol.

• § B.1. Models.

• § B.2. Prompts.

• § B.3. Parsing and unusable answers.

• § B.4. Statistics.

**Section** C. Results of all VLMs.

• § C.1. All runs with intervals.

• § C.2. Prompt controls.

## A Benchmark

**A.1** **Test sets and labels**

**Section** D. Following the pulse through the

model.

**Section** E. Gaze: asking for angles.

**Section** F. PsyPhys-VLM.

• § F.1. Training data.

• § F.2. Inputs.

• § F.3. Pixel pathway.

• § F.4. Optimization, decoding and state items.

**Section** G. Ablations and controls.

• § G.1. Removing an input.

• § G.2. Retraining.

• § G.3. Reading the same frames.

• § G.4. Readings and states.

**Section** H. Limitations, release and ethics.

Tab. 4 lists the 27 test sets. Signal perception has 22 of them and state recognition has 5. For

each test set, the table gives the subjects, items, inputs, labels and split.

Emotion is answered as one of the *𝐾*classes of its dataset, with *𝐾*between 6 and 11. Gaze is

answered as one of nine regions, which we map from the measured gaze angle: pitch of at least

10◦up or down and yaw of at least 15◦left or right as seen in the image, combined into the

center, four sides and four corners. Eye state is answered as open or closed. HR, RR and SpO2 are

answered as numbers.

Each state label comes from the source recording. DMD labels whether a driver’s gaze is on the

road in a 3 s window, based on per-frame gaze annotation. Its designated test side has 3 subjects

and 1,314 windows, and Attention pairs it with the 176 identity-balanced DAiSEE clips. DAiSEE

labels engagement with four levels rated by observers, and we count the lower two levels as

distracted. In UTA-RLDD, participants report whether they are alert, in low vigilance or drowsy.

For DROZY, we map Karolinska Sleepiness Scale scores of 1–3, 4–6 and 7–9 to the same three

levels. MMPD records whether a video was taken before or after exercise.

Chance for a recall-based metric is 1/*𝐾*for each test set. We average it over the test sets of a task.

This gives 0.138 for emotion and 0.333 for drowsiness. Gaze is at 0.125 because MPIIFaceGaze

covers only six of the nine regions. Eye state and the binary states are at 0.500.

**Table 4 PsyPhys-Bench test sets.** *Subj.*: test subjects (“—” where the source has no subject IDs).

*Videos*: source videos, clips or images covered by the test items. *Items*: windows, clips or images;

*lite* is the subset of at most 400 per test set on which all VLMs run. *cross-dataset*: held out from

all training data.∗Tracks.†Trained models regress a 3-D gaze angle.‡At most 1,000 frames per

subject.§Includes 22,498 horizontally flipped copies.

Items Input

Task Dataset Subj. Videos full lite length frames, region, format Output Ground truth Split

## Signal perception

UBFC-rPPG \[3\] 42 42 181 181

*HR, SpO*2: 60 frames at

6 fps; 1*.*5× face box

(rPPG-Toolbox), 2242.

*RR*: 60 frames at 2 fps;

head to upper chest,

long side 448.

*All*: crop fixed over the

window; lossless PNG;

per-frame timestamps

PURE \[62\] 318 318 number, contact PPG (BVP) cross-dataset

MMPD \[63\] 33 635 2,720 400 bpm

COHFACE \[18\] 40 160 847 400

VitalVideo \[65\] 819 1,512 2,654 400

Heart rate

10 s

PURE \[62\] 10 59 377 377 finger oximeter

SpO2 10 s number, % cross-dataset VitalVideo \[65\] 878 1,757 3,502 400 oximeter SUMS \[34\] 10 36 483 400 contact sensor

Resp. rate COHFACE \[18\] 40 134 213 213 30 s resp. belt number, cross-dataset breaths/min SUMS \[34\] 10 34 152 152 contact sensor

1 of *𝐾*

classes; *𝐾*=

7, 11, 6, 6, 8

(row order)

official label official fold 1

MAFW \[38\] — 1,839 1,839 400 official label official fold 1

CREMA-D, perceived \[6\] 18 1,376 1,376 400 viewer vote, muted public fold 1

CREMA-D, acted \[6\] 18 1,463 1,463 398 actor intent public fold 1

RAVDESS \[39\] 4 240 240 240 actor intent public fold 1

DFEW \[22\] — 2,341 2,341 400

Facial

emotion

clip

68∗

Gaze360 \[25\] 16,031 imgs 16,031 400

16 frames uniformly

over the clip; long side

≤448, JPEG; no

timestamps

1 image: 2242

official 3D gaze official test 15 37,667 imgs§44,996 400

MPIIFaceGaze \[87\] official 3D gaze official list

ColumbiaGaze \[60\] 56 5,880 imgs 5,880 400 fixed targets cross-dataset 15 15,000 imgs‡15,000 400

RT-GENE \[13\] eye-tracking glasses cross-dataset

Gaze

direction

image

normalized face; no 1 of 9

timestamp regions†

1 image: face (ZJU: 242 CEW \[61\] — 2,423 imgs 2,423 400

Eye state image

official label cross-dataset 16 15,754 imgs‡15,754 389

RT-BENE \[9\] blink annotation cross-dataset

ZJU-Eyeblink \[52\] — 1,640 imgs 1,640 400 official label official test

open /

closed

grey single-eye patch);

no timestamp

**State recognition: three categories** (one item = one clip or window; no lite split; 2,242 scored items, the official DAiSEE set is an audit)

DMD \[51\] 3 8 1,314 all 3 s 4 fps; clips over 16 s: 8 bursts × 2 s = 64 frames

Attention (DAiSEE 40, DMD 12 over 3 s); upper-body box fixed over the clip; long side 448, lossless PNG; timestamps

on / away per-frame gaze annot. test subjects

from road

DAiSEE \[17\] 21 1,784 1,784 all 10 s annotated level official Test distracted / engaged

DAiSEE, balanced 16 176 176 all 10 s annotated level paired subset

alert / low

DrowsinessUTA-RLDD \[16\] 18 56 56 all 3–20 min vig. / drowsy

self-reported state official test all ≈10 min DROZY \[42\] 14 36 36 KSS self-report cross-dataset

Recent MMPD \[63\] 33 660 660 all 60 s pre / post recording condition all recordings

exercise

**Signal perception:** full split 120,430 items (physiology 11,447, emotion 7,259, gaze 81,907, eye state 19,817); lite split 7,868 items.

**Total:** 10,110 test items from 21 public datasets.

**A.2** **Physiological labels and quality control**

We recompute every label from the raw contact signal. Windows do not overlap and are cut by

the real frame times. HR is the spectral peak of the blood-volume pulse between 0.7 and 3.5 Hz,

with a check for harmonics. RR is the spectral peak of the respiration belt between 0.1 and 0.7 Hz.

Both peaks are read on a 1/60 Hz grid, which equals 1 bpm or 1 brpm. SpO2 is the mean oximeter

reading after we remove invalid values, values below 70% and sudden jumps.

A window is kept only if its contact signal reaches a signal-quality index of 0.5. An HR window

must also agree within 5 bpm with the device rate and the beat-to-beat rate. Quality control

removes 2,007 of 13,454 candidate windows (Tab. 5). It keeps 79% of the HR windows, 74% of

the RR windows and 97% of the SpO2 windows. The kept HR labels lie between 43 and 150 bpm.

This is below 3 Hz, the highest rate that the 6 fps input can represent.

**A.3** **Test subjects**

Skin type is the only demographic field that the physiological test sets provide (Tab. 7). Of the

1,022 subjects with a recorded skin type, 141 have types IV to VI. VitalVideo alone contributes

887 subjects. The emotion, gaze, eye-state and state test sets have no subject metadata.

**Table 5 Quality control of the physiological windows.** Top: windows removed by each rule.

Bottom: windows kept per test set.

Rule Windows removed

*Unreliable contact signal* (1,209)

Pulse signal-quality index below 0.5

Respiration-belt signal-quality index below 0.5

Oximeter artifacts: no reading in the window, clip medians at rest differing by more than 4

points, sentinel values, readings below 70% or jumps above 4 points

Missing sensor channel or flat waveform

*HR disagrees with an independent rate* (794)

Differs from the device HR by more than 5 bpm

Differs from the beat-to-beat HR by more than 5 bpm

*Too few usable frames* (4)

Face detected in fewer than 90% of frames

Gap in the frame timestamps

Total, of 13,454 candidate windows 2,007

Signal Test set candidates removed kept

HR UBFC-rPPG

HR PURE

HR VitalVideo 3,582 2,654

HR COHFACE

HR MMPD 3,300 2,720

RR COHFACE

RR SUMS

SpO2 PURE

SpO2 VitalVideo 3,582 3,502

SpO2 SUMS

**A.4** **Audits**

We audited the physiological index before running any model. We removed 11,471 of its 26,458

rows because of identity, duplication or label errors. One example is a person filed under two IDs

on different recording days. Another is a sentinel value written by a device.

The official test folds of DFEW and MAFW contain

18 and 9 clips with a near-duplicate in the training

fold. We keep the official split. The training set of

PsyPhys-VLM leaves out the 38 training clips involved.

Sec. 3.2 pairs each distracted DAiSEE clip with an

engaged clip of the same subject. The median run

labels both clips identically in 70% of these 88 pairs.

Only 6 of 45 runs get both clips right more often than

independent guesses at their answer rates would, by

at most 3.6 points.

**A.5** **Lite split and released pool**

**Table 7 Skin types of the subjects in**

**the physiological test sets.**

Fitzpatrick skin type

Test set I II III IV V VI subjects

UBFC-rPPG

PURE

COHFACE

MMPD

VitalVideo

SUMS

total 1,022

The lite split takes at most 400 items from each test

set of the full pool. It balances these items across classes. It also takes subjects in turn, so that no

subject dominates a test set. Each lite item sends the same request as its pool item, so one set of

predictions can be scored on both.

We test whether the lite split represents the pool.

**Table 6 Lite split against the released pool.** Each column pair scores the same predictions

on the lite items and on all pool items. *Re-draw band*: half-width of the central 95% of 300 lite

redraws, averaged over six VLMs. “=”: the whole test set is in the lite split.∗Lite value outside the

band.

Items Re-draw Qwen3.5-27B InternVL3.5-38B MiniCPM-V-4.7 LLaVA-OV-2-8B PsyPhys-VLM

Test set pool lite band pool lite pool lite pool lite pool lite pool lite

*Emotion UAR* ±0.034 0.486

DFEW 2,341 400 0.464 0.437 0.411 0.490 0.459 0.477 0.473 0.583 0.581 ±0.031 0.341

MAFW 1,839 400 0.334 0.332 0.326 0.350 0.345 0.327 0.335 0.358 0.359 ±0.024 0.488

CREMA-D (visual) 1,376 400 0.478 0.438 0.420 0.423 0.399 0.358 0.346 0.627 0.600 ±0.021 0.455

CREMA-D (acted) 1,463 398 0.458 0.409 0.407 0.388 0.394 0.336 0.333 0.622 0.639

RAVDESS 240 240 = 0.531 = 0.488 = 0.484 = 0.410 = 0.637 = mean 0.460 0.453 0.421 0.411 0.427 0.416 0.382 0.380 0.565 0.563

*Eye state BA* ±0.019 0.977

CEW 2,423 400 0.973 0.939 0.921 0.972 0.960 0.950 0.947 0.957 0.968 ±0.024 0.895

RT-BENE 15,754 389 0.909 0.805 0.800 0.856 0.865 0.883 0.881 0.907 0.925 0.607∗ 0.590∗ ±0.021 0.556

ZJU-Eyeblink 1,640 400 0.548 0.634 0.514 0.517 0.544 0.869 0.857 mean 0.809 0.810 0.793 0.776 0.780 0.781 0.792 0.806 0.911 0.916

*Gaze recall* ±0.026 0.275

Gaze360 16,031 400 0.279 0.198 0.217 0.248 0.262 0.226 0.216 0.447 0.444 ±0.023 0.251

MPIIFaceGaze 44,996 400 0.247 0.197 0.200 0.207 0.217 0.168 0.170 0.275 0.283 ±0.025 0.188

ColumbiaGaze 5,880 400 0.220 0.132 0.136 0.164 0.170 0.135 0.133 0.166 0.151 ±0.025 0.203 0.187∗

RT-GENE 15,000 400 0.169 0.204 0.189 0.194 0.184 0.188 0.206 0.281 mean 0.229 0.233 0.174 0.189 0.202 0.211 0.178 0.177 0.273 0.290

*HR MAE (bpm)*

UBFC-rPPG 181 181 = 29.32 = 28.86 = 26.50 = 37.15 = 1.88 =

PURE 318 318 = 15.65 = 16.34 = 16.32 = 16.29 = 2.45 = ±1.03 16.21

MMPD 2,720 400 16.36 16.42 16.09 15.03 15.00 21.05 20.89 9.80 10.02 11.82∗ ±0.30 10.34

COHFACE 847 400 10.25 10.76 10.50 10.45 10.36 12.11 8.18 7.70 ±0.72 10.64

VitalVideo 2,654 400 10.69 11.01 10.82 10.23 10.17 13.81 14.30 2.74 2.27 mean 16.43 16.45 16.68 16.52 15.71 15.67 20.08 20.09 5.01 4.86

*RR MAE (br/min)*

COHFACE 213 213 = 3.16 = 4.23 = 3.57 = 6.36 = 1.34 =

SUMS 152 152 = 10.12 = 7.09 = 6.84 = 13.76 = 0.77 = mean 6.64 6.64 5.66 5.66 5.20 5.20 10.06 10.06 1.06 1.06

*SpO*2 *MAE (%)*

PURE 377 377 = 1.38 = 2.19 = 1.41 = 1.37 = 1.43 = ±0.12

VitalVideo 3,502 400 1.26 1.31 2.14 2.08 1.32 1.34 1.27 1.31 1.51 1.57

±0.08

SUMS 483 400 3.90 3.86 2.50 2.52 3.72 3.69 3.92 3.87 2.17 2.13 mean 2.18 2.18 2.28 2.26 2.15 2.15 2.19 2.19 1.70 1.71

We scored the same predictions of four general VLMs and PsyPhys-VLM on

**Lite against pool.**

the lite split and on all 120,430 items of the pool (Tab. 6). Their task means differ by at most

0.017 on the classification metrics and 0.16 bpm on HR. Two models swap places within a task

only when their pool means are within 0.02 of each other. PsyPhys-VLM, which is not among

the models that set the re-draw bands, differs most on RT-GENE gaze (0.206 on the pool against

0.281 on the lite split).

We redrew the lite split 300 times with the same rule and scored six

**Lite against other draws.**

VLMs on each draw: Qwen3.5-27B, InternVL3.5-38B, MiniCPM-V-4.7, LLaVA-OV-2-8B, VideoChat-

Flash-7B, run only for this check, and Seed-2.1-Pro. The released split lies within the central 95%

of the redraws for 91 of the 96 test-set scores. The five scores outside these intervals are close to

the 4.8 expected at 95% coverage.

## B Evaluation protocol

**B.1** **Models**

Tab. 25 lists the 31 general VLMs. We run the 26 open-weight models locally with vLLM and

the five proprietary models through their APIs. Each model answers every item once, with the

sampling settings recommended on its model card and with thinking off wherever the model

allows it. Fourteen models are also run with thinking on and three always think, which gives 45

runs per tier. The diagnostic analyses of Sec. 5 use open-weight models only.

**B.2** **Prompts**

Every request uses the same system prompt. Physiological and state questions precede each frame

with its time in seconds. Emotion, gaze and eye-state frames carry no timestamps. Each signal

question specifies one JSON field and lists excluded outputs. The state questions come in three

phrasings. Two request one or two sentences of visible evidence before JSON, with opposite option

orders. The third asks for the JSON alone. Fig. 19 gives the templates.

**B.3** **Parsing and unusable answers**

We first parse each answer strictly as JSON. An answer that fails goes to a text-only judge, gpt-oss-

20b \[50\] at temperature 0. The judge sees only the answer text and either the offered options or

the name and plausible range of the number. It replies with one option or number, or with NONE.

Answers it cannot map count as wrong for categories and take the constant predictor’s value for

numbers. The judge maps at most 37 answers per signal-tier run (0.5%).

Unusable answers are rare. The median run has none on the state tier and 0.03% on the signal

tier, and PsyPhys-VLM has none. Four runs are exceptions. Qwen3.5-2B runs out of output tokens

before its JSON on 14.9% of the signal items and 24.0% of the state items, which explains its state

scores below chance. InternVL3-78B leaves 6.3% of the signal items unusable. Gemini-3.8-Flash

and Gemini-4-Argon leave 27.3% and 14.7% of the DMD items unusable. All other runs lose at

most 3.2% of their signal items, 1.8% of their DMD items and 5.7% of their other state items.

The providers’ content filters blocked 10 of 39,340 signal requests, and no returned answer is a

refusal.

**B.4** **Statistics**

Intervals are 95% bootstraps over 1,000 draws. For physiology and states, a draw resamples

whole subjects. For other tasks it resamples items, grouping recordings of the same emotion

performance. A category’s interval resamples subjects within each of its datasets. One draw scores

all three phrasings of a state item. A run is above chance when its interval’s lower bound exceeds

chance.

Pearson *𝑟*is computed within each test set. We then average it over the test sets on which a run’s

answers vary. When a run gives the same answer for a whole test set, *𝑟*is undefined and Tab. 2

marks the cell with “c”. The constant predictor uses the training-split median for numeric tasks

(HR 81.9 bpm, RR 20.0 brpm, SpO2 97.0%) and the mean direction for gaze angles.

**Table 8 Signal perception with thinking off** →**on** for the 14 models that offer both modes.

Metrics as in Tab. 2. Thinking on uses the sampling settings that each model card recommends

for it, plus the official reasoning prompt for InternVL3.5. **Bold**: change beyond the combined

half-widths of the two 95% intervals. c: constant answers.

Facial cues HR RR SpO2

*𝑟*↑ *𝑟*↑ *𝑟*↑ Emotion↑ Eye↑ Gaze↑ MAE↓ MAE↓ MAE↓

Model

0.402→0.425 0.802→**0.740** 0.209→0.193 16.1→16.1 +.01→+.05 6.1→6.2 +.07→+.05 2.30→2.23 +.00→+.01

Qwen3.5-9B 0.453→0.448 0.810→0.798 0.233→0.246 16.5→15.9 +.08→+.08 6.6→6.6 +.10→-.01 2.18→2.15 -.02→-.02

Qwen3.5-27B 0.447→0.430 0.827→**0.797** 0.214→0.206 16.3→16.1 +.07→+.04 6.8→6.7 +.03→-.07 2.10→2.12 +.05→+.03

Qwen3.5-122B-A10B 0.464→0.478 0.831→0.824 0.230→0.240 15.7→15.6 +.10→+.10 6.0→6.4 +.05→+.01 1.97→2.16 +.11→+.02

Qwen3.5-397B-A17B 0.452→0.447 0.829→0.812 0.236→0.221 17.2→16.8 +.03→+.03 6.0→6.7 +.02→+.01 2.12→2.09 +.04→-.03

Qwen3.6-27B 0.413→0.428 0.794→0.774 0.197→**0.245** 18.5→17.4 +.04→-.03 5.8→7.3 +.08→-.03 2.16→2.09 +.02→+.00

Qwen3.6-35B-A3B 0.437→0.443 0.817→0.808 0.223→0.220 15.9→16.5 +.05→+.07 5.6→6.1 +.13→+.01 2.04→2.16 +.11→-.00

Qwen3.8-27B 0.379→**0.352** 0.791→0.791 0.156→**0.188** 17.8→16.3 +.03→+.00 6.9→7.0 +.08→+.00 2.48→2.24 +.01→-.03

InternVL3.5-8B 0.434→0.424 0.754→0.772 0.186→0.191 17.8→15.8 +.01→+.01 7.8→**6.3** -.02→-.01 2.43→**2.02** +.04→+.03

InternVL3.5-14B 0.421→**0.389** 0.784→0.795 0.169→0.174 17.6→15.9 -.04→+.03 6.7→5.9 +.00→-.04 2.43→2.12 -.02→-.01

InternVL3.5-30B-A3B 0.411→0.418 0.776→**0.814** 0.189→0.194 16.5→16.9 +.05→+.05 5.7→6.1 -.06→-.00 2.26→2.19 +.01→-.01

InternVL3.5-38B 0.429→0.429 0.856→0.861 0.209→0.206 16.5→16.2 +.03→+.01 5.9→6.4 -.08→-.04 2.07→2.13 +.08→+.06

InternVL3.5-241B-A28B 0.416→0.399 0.781→0.776 0.211→0.225 15.7→15.7 +.11→+.09 5.2→5.9 +.15→+.05 2.15→2.13 -.01→-.06

MiniCPM-V-4.7-35B-A3B 0.418→0.438 0.798→0.821 0.217→**0.190** 16.1→15.9 +.00→+.06 6.5→6.2 +.03→+.00 2.07→2.16 +.06→+.05

DeepSeek-V4.1-Flash

**Table 9 Recent exercise with the heart rate given as text (MMPD).** Balanced accuracy over

three phrasings, chance 0.500. The text gives the heart rate of each 10 s segment, read by POS, by

the frozen pathway of PsyPhys-VLM or by the sensor. Paired changes with 95% subject-bootstrap

intervals.

video + HR text from paired change

Model video POS pathway sensor sensor text only sensor text added frames removed

−0*.*054 \[−0*.*087, −0*.*020\] +0*.*034 \[+0*.*007, +0*.*062\]

Qwen3-VL-2B 0.525 0.478 0.489 0.471 0.505 +0*.*169 \[+0*.*121, +0*.*211\] +0*.*033 \[−0*.*001, +0*.*071\]

Qwen3.8-27B 0.514 0.541 0.561 0.683 0.716 +0*.*115 \[+0*.*076, +0*.*151\] +0*.*087 \[+0*.*055, +0*.*122\]

Qwen3.5-397B 0.521 – – 0.636 0.723 +0*.*188 \[+0*.*131, +0*.*239\] −0*.*003 \[−0*.*028, +0*.*026\]

InternVL3-78B 0.527 – – 0.715 0.712

**Table 10 State recognition with / without the frames.** Balanced accuracy over three phrasings,

chance 0.500 (drowsiness 0.333). **Bold**: the paired gain from the frames has a 95% subject-

bootstrap interval above zero. –: fewer than 90% usable answers in either condition.

Model DMD DAiSEE DAiSEE bal. UTA-RLDD DROZY MMPD

Seed-2.1-Pro 0.540 / 0.491 0.517 / 0.505 **0.684 / 0.519** **0.622 / 0.471** **0.409 / 0.330** **0.431 / 0.309**

InternVL3-78B – 0.427 / 0.332 **0.615 / 0.489** **0.628 / 0.468** **0.525 / 0.460** **0.527 / 0.473**

Qwen3.8-27B 0.390 / 0.342 0.358 / 0.365 0.514 / 0.504 **0.609 / 0.503** **0.600 / 0.492** **0.528 / 0.483**

Qwen3-VL-2B 0.560 / 0.516 0.491 / 0.521 0.407 / 0.385 0.373 / 0.400 **0.576 / 0.497** **0.525 / 0.499**

## C Results of all VLMs

**C.1** **All runs with intervals**

Tab. 26 gives the signal-perception scores of all 31 VLMs with 95% intervals. Tab. 27 gives the

state scores of all 45 runs for each dataset and each category. A score is underlined when its

whole interval lies above chance, and these marks give the counts in Sec. 4.3. Tab. 8 compares

the 14 models that we run with thinking both off and on.

**C.2** **Prompt controls**

We ask Qwen3-VL-2B, Qwen3.8-27B and InternVL3-78B two more versions of each

**Rewording.**

physiological question (Tab. 11). The plain version drops the requirements list and asks in everyday

**Table 11 Rewording the physiological questions.** Mean subject-macro MAE over test sets

(mean *𝑟*). *plain*: no requirements list, everyday words. *mechanism hint*: adds how heartbeat and

breathing show in a video.

Model question HR RR SpO2

20.00 (−0*.*03) 6.73 (+0*.*02) 2.36 (−0*.*03)

Qwen3-VL-2B main 17.12 (+0*.*04) 6.54 (−0*.*05) 2.29 (+0*.*02) plain mechanism hint 18.52 (−0*.*04) 6.43 (−0*.*02) 2.22 (+0*.*05) 15.92 (+0*.*05) 5.58 (+0*.*13) 2.04 (+0*.*11)

Qwen3.8-27B main 15.73 (+0*.*04) 5.61 (+0*.*01) 2.13 (+0*.*03) plain 15.81 (+0*.*09) 5.59 (+0*.*03) 1.98 (+0*.*03) mechanism hint 18.39 (+0*.*02) 6.58 (+0*.*05) 2.39 (−0*.*01)

InternVL3-78B main 21.85 (+0*.*00) 7.94 (+0*.*02) 4.31 (−0*.*03) plain 20.27 (+0*.*00) 7.20 (+0*.*09) 2.22 (+0*.*01) mechanism hint

**Table 12 Heart rate with** *𝐾***labeled examples in the prompt** (Qwen3.8-27B). MAE in bpm (*𝑟*,

standard deviation of the answers). All runs use 32 frames per window, so *𝐾*= 0 is the matched

reference.

*𝐾*= 0 *𝐾*= 2 *𝐾*= 4 const.

Test set

UBFC-rPPG 28.19 (−0*.*07, 2.9) 21.19 (+0*.*03, 3.7) 20.32 (+0*.*15, 7.2) 19.72 16.21 (+0*.*18, 3.0) 20.14 (+0*.*07, 4.5) 21.18 (+0*.*23, 6.3) 22.37

PURE 10.23 (+0*.*21, 2.8) 11.61 (+0*.*04, 5.1) 11.69 (+0*.*16, 7.2) 12.50

VitalVideo 10.14 (+0*.*10, 2.8) 12.74 (+0*.*04, 4.4) 15.48 (−0*.*14, 7.8) 14.02

COHFACE 15.56 (−0*.*03, 3.3) 12.84 (+0*.*08, 2.8) 14.38 (−0*.*13, 6.8) 12.56

MMPD

words. The mechanism hint adds that each heartbeat slightly changes skin color and that breathing

moves the head and shoulders. Neither version makes the answers follow the sensor. Across the

30 model and test-set cells, no version gives |*𝑟*| above 0.33.

Qwen3.8-27B sees *𝐾*= 0, 2 or 4 labeled training windows before each heart-

**Labeled examples.**

rate question (Tab. 12). All runs use 32 frames per window; *𝐾*= 0 is the matched reference.

Examples raise the answer standard deviation from 3.0 bpm to 7.0 bpm, against about 16 bpm for

the sensor. Correlation with the sensor remains weak: mean *𝑟*is 0.08, 0.05 and 0.05 for *𝐾*= 0, 2

and 4.

Given the sensor heart rate as text, InternVL3-78B, Qwen3.8-27B and Qwen3.5-

**Heart rate as text.**

397B gain 0.115 to 0.188 in balanced accuracy on recent exercise, and every paired interval lies

above zero (Tab. 9). The same text without frames scores as high or higher. Qwen3-VL-2B, the

base of PsyPhys-VLM, does not use the text. It answers “before exercise” to nearly every window

once any text is added, and falls from 0.525 to 0.471. HR from POS or the frozen pathway helps

Qwen3.8-27B less than sensor HR (0.541 and 0.561 vs. 0.683).

We also ask four VLMs the state questions with no frames

**State questions without frames.**

(Tab. 10). Without frames, every model stays near chance on every dataset. With frames, all four

gain on DMD. On DAiSEE the gain shrinks on the identity-balanced split. On drowsiness, only

Seed-2.1-Pro gains on both datasets.

D**Following the pulse through the model**

Sec. 5 finds that the VLMs answer as though the pulse and the breath were not in the video. This

section follows both signals from the frames the evaluation sends, through the layers of five VLM

encoders and five rPPG specialists, to the answers. Unless stated otherwise, every analysis uses

the 499 heart-rate clips of UBFC-rPPG \[3\] (181) and PURE \[62\] (318) in the lite split, from 52

subjects, with the frames of the main setting: 60 lossless 224×224 face frames at about 6 fps over

a 10 s window.

**D.1** **Probe setup and statistics**

Tab. 13 lists the probed models

**Models.**

and the analyses that use each of them.

For each VLM, we load only the vision

tower and the projector and run them in

float32. Frames are resized as in the eval-

uation, by each model’s official processor.

The five specialists are FactorizePhys \[24\],

PhysNet \[83\], EfficientPhys \[36\], Phys-

Former \[84\] and RhythmFormer \[96\]. As

in the evaluation, the 60 frames are inter-

polated to 30 Hz and resized to 72 or 128

pixels.

**Table 13 Probed models.** Training set of each

specialist in brackets; none includes UBFC-rPPG

or PURE. Used in: M pulse maps and decoder, I

injection, P frame perturbations, B breath read-outs.

For Molmo2-8B the outputs of blocks 19 and 25 are

concatenated, pooled 2×2 and projected, as in the

model.

Model Visual encoder / archi- Probe points Used in tecture

InternVL3-8B InternViT-300M, 24 embedding, 10 M I P B blocks, patch 14 blocks, projector

InternVL3.5- InternViT-6B, 45 as above M P B

38B blocks, patch 14

Every statistic treats a

**Pulse statistics.**

layer’s tokens as time series over the 60

frames. The local peak of a spectrum at a

frequency is its power there over the mean

power 0.3–0.5 Hz away. A pulse map divides

the local peak at a clip’s true HR by the local

peak at the same frequency in frequency-

matched controls, which are clips of the

same dataset whose HR differs by at least

36 bpm. We average the ratio geometrically

over clips, so 1 means no pulse. On the raw

pixels, shuffling HR across clips leaves the

face value at 0*.*98±0*.*09, so the statistic sits

at 1 when there is no pulse. The pulse peak

in the layer-wise curves uses one control

clip of another HR instead.

Qwen3-VL-8B Qwen ViT, 27 blocks, as above M I P B patch 16, 2D RoPE

LLaVA-OV-2- OneVision encoder, 24 as above M P B

8B blocks, patch 14

SigLIP so400m, patch as above M B

Molmo2-8B 14, 3782

MiniCPM-V- SigLIP2 so400m, 27 answers only P

4.7 blocks, patch 14

FactorizePhys 3D conv., factorized at-

(iBVP) tention; frame difference

PhysNet 3D conv. encoder–

(BP4D) decoder; differencenormalized input

EfficientPhys 2D conv., temporal 7 points M

(BP4D) shift; frame difference

PhysFormer conv. stem, temporal- 8 points M

(VIPL-HR) difference transformer

RhythmFormer frame-difference fu-

(VIPL-HR) sion stem, temporal transformer

12 conv. layers M

9 blocks, 2 upsam- M

pling

5 points M

A ridge regression maps

**Decoder read-out.**

a layer’s frame-wise features to the mean

color of the frame. POS \[75\] then reads a heart rate from the reconstructed color trace, and we

report its within-dataset correlation with the true HR. Clips are split into five folds by subject,

and each clip is reconstructed by a model fit on other subjects. No heart rate enters any fit. The

map weighs every feature dimension of a token equally, whereas the decoder can select the few

directions that still carry the pulse. This is why a VLM’s vision embedding sits near 1 in the map

**Table 14 What each physiological signal requires, and what PsyPhys-Bench supplies.** HRV

and blood pressure are left out because HRV needs at least 30 fps over 300 s \[35, 41\] and camera

blood pressure has been shown only at 420 fps \[21\].

Signal Band / Color, Spatial requirement Frame rate Compression Body motion window wavelength

many skin pixels

averaged *before*

requantization;

8×8–36×36

suffices \[47, 56\]

HR 0.7–3 Hz; 10 s green strongest, window \[37\] 500– 600 nm \[43, 75\]; pulse *\<* 1 grey level \[68\]

≥6 fps

(Nyquist);

20–30 fps

advised \[56\]

high: CRF 6 →

2.17 bpm,

CRF 30 →

7.01 bpm \[44\]

moderate: SNR

10.51 dB still →

−3*.*58 dB

stepping \[75\]

≥2 Hz \[4\];

15 fps

ample \[74\]

high: non-respiratory motion is inseparable in principle \[74\]

SpO2 no band; ratio of AC to DC, 10 s window \[69\]

not color-borne;

monochrome

suffices \[43, 74\]

sub-pixel torso

motion (0.5–6 mm);

chest, not skin

color \[43, 74\]

RR 0.1–0.5 Hz; 30–90 s window \[7\]

≥2 wavelengths

(660/940 nm);

RGB is

400–700 nm

broadband \[45,

67\]

one large fixed

region; splitting into

sub-regions

degrades the

ratio \[67\]

low: motion

survives

compression

better than

color \[43, 49\]

extreme: MAE

2.51 →24.2 pts

under head

motion \[67\]

very high:

de-trending and

normalization

remove the DC

term \[45\]

15 fps

suffices \[67,

69\]

*What PsyPhys-Bench gives the VLM* 1*.*5× face box, 2242, 6 fps × 60

HR, SpO2 10 s window raw RGB lossless frames as in the source lossless PNG frames video

RR 30 s window raw RGB head, shoulders, upper chest; long side 448

## (a)

## (b)

1.0

1.0

UBFC-rPPG

PURE

below Nyquist

60

for 180 bpm

0.8

0.8

0.6

protocol

6 fps

0.6

0.4

0.4

0.2

0.2

0.0

−0.2

0.0 body

upper q75 q95 q50 q30

PNG

1 2 3 6 frame rate (fps)

JPEG quality

2 fps × 60 lossless frames as in the source

frames video

## (c)

## (d)

1.0

oximeter vs

camera pairs

7.25

0.8

0.6

0.53 0.43

0.4

0.2

0.10

0.1

protocol 30 s

0.0

R/B

G/B G/R

660/

940 nm

4 10 20 30 window length (s) at 2 fps

**Figure 8 What each signal needs, measured on the benchmark frames.** (a) Heart rate when

keeping every *𝑘*-th of the 60 face frames. (b) The same frames as JPEG, and in the upper-body

framing (499 clips). (c) Respiration against window length (280 clips). (d) SpO2 ratio-of-ratios

change per percentage point, from extinction coefficients.

(1.05–1.13) and is still readable by the decoder (0.83–0.86). At the embedding, the decoder

matches POS on the raw frames (0.85), confirming alignment between features and frames.

We add a 1% multiplicative sinusoid along the blood-volume color direction (*𝑅*:*𝐺*:

**Injection.**

*𝐵*= 0*.*43:1:0*.*69), at 1.4 or 2.4 Hz away from the clip’s own HR. It is applied after the model’s

resizing and before its normalization, without 8-bit rounding, over the whole frame or inside a

fixed face ellipse. Each clip runs with and without the injection, so the difference isolates the

response (64 clips, 42 subjects). We report three ratios: the response energy over the natural

energy in the same band, the response inside the ellipse over the response at its border, and the

## (a)

## (b)

1.0

POS, raw frames

0.8

0.6

0.4

0.2

0.0

0.0 0.5 1.0 relative depth

0.0 0.5 1.0 relative depth

## (c)

## (d)

1.0

0.8

0.6

0.4

0.1

0.2

0.0

0.01

0.0 0.5 1.0 relative depth

0.0 0.5 1.0 relative depth

InternVL3-8B InternVL3.5-38B Qwen3-VL-8B LLaVA-OV-2-8B Molmo2-8B FactorizePhys PhysNet EfficientPhys PhysFormer RhythmFormer

**Figure 9 Four probe statistics against depth.** (a) Decoder read-out (VLMs only). (b) Pulse

peak in natural video. (c) Injected pulse over same-band background, relative to the first point.

(d) Share of the per-clip optimum recovered by a shared readout. Dashed: VLMs. Solid: specialists.

**Table 15 Probe statistics per model.** Pulse peak: first to last probe point, 1 = no pulse. Kept at

output: injected pulse over background at the last point relative to the first. Interior / edge and

shared readout: face-ellipse injection. t-SNE: same-subject share of the 10 nearest neighbors (68%

is the maximum given the clips per subject), and HR correlation with other-subject neighbors.

natural video injected pulse interior / edge shared readout last-layer t-SNE

decoder *𝑟* neighbor-HR *𝑟*

Model pulse peak kept at output min. min. before 0.5 at output same subject

*Vision-language models* (relative depth 0 = vision embedding, 1 = projector output) 0.86 →0.07 1.07 →1.09

InternVL3-8B 0.052 0.07 0.07 0.18 68% 0.17 0.86 →0.11 1.13 →1.12

InternVL3.5-38B 0.011 0.08 0.08 0.22 68% 0.10 0.83 →0.07 1.16 →1.07 −0.13

Qwen3-VL-8B 0.018 0.09 0.09 0.08 68% 0.86 →0.02 1.15 →1.08 −0.02

LLaVA-OV-2-8B 0.018 0.14 0.14 0.07 68% 0.84 →−0.01 1.11 →1.12

Molmo2-8B 0.06 0.08 0.08 0.06 46% 0.08

*rPPG specialists* (first to last probe point) 1.31 →47

FactorizePhys – 0.27 0.95 1.10 1.00 10% 0.61 1.30 →4.31

PhysNet – 1.07 0.65 2.88 0.84 18% 0.45 1.37 →20

EfficientPhys – 1.12 1.34 2.41 0.90 18% 0.66 1.31 →20

PhysFormer – 0.69 1.59 0.84 46% 0.37 1.86 →30

RhythmFormer – 1.30 0.46 2.99 0.90 25% 0.67

share of the per-clip optimum that one readout shared across subjects recovers. Each is a median

over tokens, because a few tokens dominate the deep VLM layers.

**D.2** **The input carries the signal**

Tab. 14 collects what each signal needs, and Fig. 8 measures these needs on the benchmark

frames. Keeping every second of the 60 face frames drops the HR read-out from *𝑟*= 0*.*85 to 0.08,

and keeping every sixth drops it to −0*.*07. JPEG re-encoding lowers it from 0.75 and 0.94 on

UBFC-rPPG and PURE to 0.59 and 0.76 at quality 95, and to 0.29 and 0.32 at quality 75. The

upper-body framing used for respiration gives 0.43 and 0.83, below the face framing.

Respiration needs its own input. Chest-band brightness in the 60 upper-body frames reads RR at

*𝑟*= 0*.*29 over 4 s and at 0.55–0.60 over 6 s or more. The protocol’s 30 s window is in that range.

On the same clips, the green channel of the face correlates with the rate at −0*.*09.

For SpO2, integrating published hemoglobin extinction coefficients \[53\] over each band gives the

change of the ratio of ratios per percentage point. It is 7.25% at an oximeter’s 660/940 nm and

## Vision-language models

raw

frames

Qwen3-VL

InternVL3

InternVL3.5

LLaVA-OV-2

Molmo2

8B

38B

8B

8B

1.52

1.05

1.10

1.12

1.13

1.08

1.04

1.04

1.06

1.07

1.07

1.5

1.05

1.07

1.04

1.06

1.07

## rPPG specialists

Phys-

Former

Rhythm-

Factorize-

Efficient-

Phys PhysNet

Phys

Former

8B

1.55

1.73

1.59

1.31

1.94

3.19

1.98

2.22

2.64

11.87

27.53

2.76

11.96

10.73

23.91

**Figure 10 Pulse maps by depth, all ten models.** Power at the true HR over a frequency-matched

control on the mean face (1 = no pulse). Badges: face median.

InternVL3-8B

last layer 1.03

InternVL3.5-38B

Qwen3-VL-8B

last layer 1.04

last layer 1.02

0.00

0.25

0.50

0.75

1.00

−48

−48

−48

FactorizePhys

last layer 21.54

PhysNet

last layer 3.58

EfficientPhys

last layer 12.52

0.00

0.25

0.50

0.75

1.00

−48 offset from true HR (bpm)

−48 offset from true HR (bpm)

−48 offset from true HR (bpm)

LLaVA-OV-2-8B

Molmo2-8B

last layer 1.06

last layer 1.03

0.6

0.4

0.2

−48

−48

0.0

PhysFormer

last layer 6.05

RhythmFormer

last layer 16.93

−0.1

−48 offset from true HR (bpm)

−48 offset from true HR (bpm)

**Figure 11 Spectra aligned on the true heart rate, by depth.** Rows: probe points. Columns:

offset from the true HR in 6 bpm bins, relative to frequency-matched controls.

0.53%, 0.43% and 0.10% for the camera’s green/blue, green/red and red/blue pairs. This agrees

with the evaluation, where no model correlates with the oximeter above *𝑟*= 0*.*14 (Tab. 2).

**D.3** **Where the pulse disappears: all ten models**

Fig. 10 shows the pulse maps of all ten models. No VLM map reaches 1.14 at any probe point,

and all five end between 1.04 and 1.07, against 1.52 in the raw frames. Every specialist ends

above 2.7, and four of them above 10.

The decoder read-out starts at 0.83–0.86 at the vision embedding of every VLM and ends at −0*.*01

to 0.11 after the projector (Fig. 9, Tab. 15). InternVL3.5-38B, with the largest encoder, holds the

pulse longest, at 0.83 a quarter of the way through and 0.60 halfway, and still ends at 0.11. Over

eight layers of the InternVL3-8B language model, the same decoder stays between −0*.*04 and

0.15, so no readable pulse reaches the language model.

Three other statistics separate the model types at every depth. VLM pulse peaks stay at 1.06–1.16

across layers; specialists raise them from 1.30–1.86 to at least 4.3. The injected pulse ends at

1.1–6% of its embedding-level ratio in every VLM, whereas the specialists end at 0.27 to 32 times

## Vision-language models

Qwen3-VL

InternVL3

InternVL3.5

LLaVA-OV-2

Molmo2

8B

38B

8B

8B

8B

0.00 | 0.63

0.00 | 1.97

0.00 | 0.58

0.00 | 1.15

0.00 | 0.59

0.24 | 0.07

0.24 | 0.13

0.25 | 0.13

0.24 | 0.17

0.23 | 0.08

0.44 | 0.12

0.54 | 0.09

0.46 | 0.19

0.44 | 0.25

0.46 | 0.14

0.76 | 0.15

0.76 | 0.12

0.75 | 0.21

0.76 | 0.28

0.77 | 0.14

0.1

## rPPG specialists

Phys-

Former

Rhythm-

Factorize-

Efficient-

Phys PhysNet

Phys

Former

0.08 | 3.69

0.08 | 4.93

0.12 | 3.84

0.11 | 1.59

0.17 | 2.99

0.23 | 1.32

0.25 | 4.51

0.25 | 2.41

0.22 | 2.07

0.33 | 3.04

0.46 | 1.10

0.50 | 2.08

0.50 | 2.66

0.44 | 2.05

0.50 | 0.73

0.77 | 0.96

0.75 | 1.02

0.75 | 1.34

0.78 | 0.86

0.67 | 0.46

**Figure 12 Response to a 1% pulse injected inside the face ellipse.** Each map is divided by the

natural background and by its median over the face. Badges: depth and interior-to-edge ratio.

## (a)

## (b)

background

injected pulse

ratio

proj.

blocks 1-13 subtract

0.1

0.0

−0.1

0.1

−0.2

attention

MLP

−0.3

0.01

emb 6 12 18 24 vision block

1 6 12 18 24 vision block

## (c)

## (d)

1.0

1.0

whole frame

face ellipse

fp32

bf16

bf16, plain attn.

0.8

0.8

0.6

0.6

0.4

0.4

0.2

0.2

0.0

0.0

1 6 12 18 24 vision block

emb 13 proj layer

**Figure 13 What removes the pulse in InternVL3-8B.** (a) Injected pulse, same-band background

and their ratio. (b) Coefficient of each attention and MLP branch on the injected signal (−1 cancels

it). (c) Amplitude kept along the injected direction. (d) Decoder read-out in bf16 and fp32.

their first-layer ratio. A readout shared across subjects recovers 6–22% of the per-clip optimum at

the VLM projector and 84–100% at the specialists’ last layer.

Aligning each clip’s spectrum on its true HR shows the same contrast (Fig. 11). In the specialists,

power at the true rate grows with depth into a bright line, 3.6–21.5 times the control at the last

layer. It never exceeds 1.10 in the VLMs.

The injected response follows the same pattern in all five VLMs (Fig. 12). At the vision embedding,

it fills the face ellipse. From a quarter of the depth on, it survives mainly at the border, with an

interior-to-edge ratio falling to 0.07–0.14. In the specialists, the ratio stays above 1 through the

first half of all five networks.

**D.4** **What removes the pulse**

We follow a whole-frame injection through every block of InternVL3-8B and Qwen3-VL-8B (Tab. 16).

In both encoders, the injected pulse falls by more than three orders of magnitude against the

natural variation in its band, from the raw pixels to the projector. The injected signal keeps its

energy relative to the static content, from 2*.*1×10−5in the pixels to 3*.*1×10−5at the Qwen3-VL-8B

## (a)

Qwen3-VL-8B

Qwen3-VL-8B

raw frames

24 × 28 grid

embedding

projection

median 1.57

torso/bg 3.2×

median 0.97

torso/bg 1.9×

median 0.88

torso/bg 1.1×

## (b)

## (c)

chest position,

from one frame

frame-to-frame change,

difference branch

1.00

1.00

0.75

0.75

0.50

0.50

0.25

0.25

0.00

0.00

first last layer

first last layer

BigSmall f1

small\_conv1

BigSmall f1

small\_conv4

TS-CAN

motion\_conv4

breath /

control

0.5

median 0.93

torso/bg 1.5×

median 0.99

torso/bg 1.1×

median 1.06

torso/bg 1.2×

## (d)

## (e)

frame-to-frame change,

breathing rate read

single-frame branch

from the layer

1.00

0.75

raw pixels 0.56

0.75

0.50

0.50

0.25

0.25

0.00

0.00

BigSmall respiration heads  0.02–0.16

−0.25

first last layer

first last layer

five VLMs, min–max BigSmall, 4 folds TS-CAN DeepPhys EfficientPhys PhysNet

**Figure 14 Eight rPPG-Toolbox networks on the breath probe.** (a) Breathing power of the

frame-to-frame difference over a control. (b, c) Chest position and change in the difference

branches. (d) Change in the single-frame branches. (e) Breathing rate per layer, dashed: raw

pixels.

merger. What grows is the natural variation in the pulse band, about 1,000-fold in InternVL3-8B

and 5,000-fold in Qwen3-VL-8B.

The early blocks also subtract part of the injected sig-

nal. A branch coefficient is the projection of a branch’s

output onto the injected signal already in the residual

stream, and −1 cancels it. In InternVL3-8B, nearly

every attention and MLP branch of the first 13 blocks

is negative (Fig. 13). The attention branch of block

1 removes 28% at once, those of blocks 2–5 another

11–18% each, and the MLP branches of blocks 8–13

another 7–12% each. The amplitude kept along the

injected direction falls to 64%, 31%, 8% and 7% after

blocks 1, 5, 13 and 24. In Qwen3-VL-8B, blocks 1–3

have coefficients −0*.*07, −0*.*36 and −0*.*23 for atten-

tion and −0*.*44, −0*.*17 and −0*.*06 for the MLP. They

range from −0*.*12 to 0 in blocks 4–14 and are near

zero in 15–26.

**Table 16** **Injected pulse over same-**

**band natural variation.** Whole-frame

1% injection, per-token median, fp32, 64

clips. Brackets: number of the last vision

block.

Point InternVL3-8B Qwen3-VL-8B

Raw pixels 9.0 21.6

Vision embedding 0.13 0.29

After block 1 0.060 0.048

After block 3 0.013 0.0087

After block 10 0.0052 0.0062

Last vision block 0.0029 (24) 0.0042 (27)

Projector or merger 0.0038 0.0054

The response is linear in the injection. In InternVL3-8B, tripling the amplitude multiplies the

response energy by 8.91–9.00 at every probe point, against 9 for an exactly linear response, so no

threshold cuts off a small signal. Numerical precision does not matter either. Decoders trained on

bf16 and on float32 features read 0.44 and 0.47 at block 13 and 0.09 and 0.07 at the projector.

**Table 17 Frame perturbations on five VLMs.** Share of answers unchanged under frozen frames,

shuffled frames and a repeated request, and the mean HR answer under a facial flicker or the

median RR answer under a vertical sway at three rates.

HR (499 clips) RR (365 clips)

identical answers (%) flicker mean identical answers (%) sway median

Model frozen shuffled re-ask 48 / 72 / 108 frozen shuffled sway 10 sway 20 sway 30 re-ask 10 / 20 / 30

Qwen3-VL-8B 61.7 / 61.7 / 61.7 12 / 12 / 12

InternVL3-8B 68.1 / 67.9 / 68.1 12 / 12 / 12

MiniCPM-V-4.7 72.1 / 72.1 / 72.1 15 / 15 / 16

InternVL3.5-38B 69.6 / 69.5 / 69.5 16 / 16 / 16

LLaVA-OV-2-8B 60.6 / 60.7 / 60.7 5.3 / 5.3 / 5.3

**D.5** **The breath**

Sec. 5.2 finds that the encoders keep the chest in each frame and lose its change between frames.

The pulse is a color change in every skin patch, so we read it from each token’s own time series.

The breath moves the torso, and within one patch it shows only as an edge crossing it. We therefore

score two linear read-outs on the 365 lite-split respiration clips (COHFACE 213, SUMS 152), with

60 upper-body frames at 2 fps over 30 s. The position read-out maps a layer’s features of one

frame to the brightness centroid of the chest band in that frame. The change read-out maps the

difference between the features of two neighboring frames to the change of that centroid, which

is what a breathing rate is made of. Neither uses rate labels.

In

**Position survives, change does not.**

the five VLMs, position falls from 0.92–

0.93 at the embedding to 0.73–0.87 af-

ter the projector (Tab. 18). Change falls

from 0.70–0.75 to 0.10–0.37, mostly

within the first quarter of the encoder

(Fig. 15). The rate read from a layer

follows the change. Raw pixels give

*𝑟*= 0*.*56 (COHFACE 0.67, SUMS 0.45),

and the best VLM layer reaches 0.42.

The patch grid is not where the change

is lost. A 4-pixel displacement changes

a patch’s mean brightness by 8.1 gray

levels at full resolution and still by 5.3

after the 14×14 average.

**Table 18** **Breath read-outs at the first and last**

**probed layer.** 365 respiration clips, no rate labels.

*Layer*: the best rate any probed layer yields. *Output*:

the rate from the specialist’s own respiration output.

Model first last first last layer output

*Vision-language models* (embedding to projection)

InternVL3-8B 0.92 0.87 0.70 0.30 0.41 —

InternVL3.5-38B 0.93 0.86 0.72 0.37 0.41 —

Qwen3-VL-8B 0.93 0.81 0.75 0.18 0.39 —

LLaVA-OV-2-8B 0.92 0.76 0.73 0.10 0.40 —

Molmo2-8B 0.93 0.73 0.74 0.16 0.42 —

*Respiration specialists* (first to last layer) −0*.*02

BigSmall, split 1 0.83 0.77 0.84 0.40 0.44 0*.*02

BigSmall, split 2 0.80 0.91 0.86 0.40 0.44 0*.*00

BigSmall, split 3 0.81 0.90 0.82 0.43 0.44 0*.*36

MTTS-CAN 0.95 0.96 0.80 0.62 0.56

Raw pixels — — — — 0.56 —

chest position frame-to-frame change rate

Fig. 5 divides, per patch, the

**Maps.**

breathing power of the frame-to-frame

difference at the clip’s own rate by the

same power at the rates of other clips. Badges compare power in the map’s lower and upper

halves. In the raw frames the lower torso carries 3.2 times the rest. The VLM ratio falls from

1.4–1.9 to 1.1–1.3 across the encoder.

BigSmall \[47\] (three BP4D+ splits) and MTTS-CAN \[35\] each have a single-frame

**Specialists.**

branch and a motion branch on difference-normalized frames. We interpolate the 2 fps frames

to each network’s rate (25 and 30 fps) and read every layer at the 60 original frame times. The

single-frame branch keeps position at 0.77–0.96. The motion branch carries change at 0.80–0.86

in its first layer and still at 0.40–0.43 (BigSmall) and 0.62 (MTTS-CAN) in its last. Their own

rate outputs reach at most *𝑟*= 0*.*36 on these interpolated 2 fps frames, so the comparison rests

on their features. In MTTS-CAN, the torso ratio of the motion branch rises from 1.5 to 1.8. Six

more networks that take the frame difference as input \[37\] show the same without interpolation

(Fig. 14). Change is present at their first difference-input layer (0.41–0.72) and still at their last

(0.38–0.72 for the 2-D networks). Only PhysNet, whose 3-D tower pools time from its fourth

block on, lets it fall to 0.13.

**D.6** **Changing the visual input**

Sec. 5.3 changes the frames and finds that

the answers do not move. Five VLMs from

four encoder families answer the 499 heart-

rate and 365 respiration questions of Sec. D.1

and Sec. D.5 with only the frames changed

(Tab. 17). The chat template, system prompt,

timestamps and question are those of the

evaluation. Answers are greedy, so a differ-

ence between two inputs can come only from

the frames. Greedy and sampled answers

agree on 91%, 40% and 84% of the heart-

rate clips for Qwen3-VL-8B, InternVL3-8B and

MiniCPM-V-4.7, and the most frequent answer

of InternVL3-8B is 72 bpm under both.

## (a)

## (b)

1.0

0.8

0.8

raw pixels 0.56

0.6

0.6

0.4

0.4

0.2

0.2

0.0

0.0

mid last

first relative depth

last

first depth

VLMs: chest position

VLMs: frame-to-frame change (b: rate)

BigSmall, motion branch

MTTS-CAN, motion branch

**Figure 15 What the features hold about the**

**breath, by depth.** (a) Linear read-outs of chest

position and of its frame-to-frame change (band:

five VLMs). (b) Breathing rate read from each

layer. 365 clips.

Frozen repeats the first frame 60

**Inputs.**

times. Shuffled puts the 60 frames in a fixed

random order and keeps the timestamps. The flicker adds a 10% brightness oscillation inside the

face ellipse at 48, 72 or 108 bpm, timed by the timestamps the model is given. The sway shifts the

upper body vertically by 8 sin 2*𝜋𝑓𝑡*pixels at *𝑓*= 10, 20 or 30 brpm, a motion rather than a color

change. Re-ask sends the original frames again, as a reference for how much an answer moves on

its own.

The flicker is common to the three channels, so POS removes it by

**Both changes are visible.**

design. The spectral peak of the mean face brightness recovers it within ±6 bpm on every clip. The

sway raises the power at 20 and 30 brpm 27- and 154-fold on all 24 checked clips and changes

the frames by 6.7 and 5.6 gray levels. At 10 brpm, 15 of 24 clips yield the imposed rate.

Shuffling removes the pulse, as POS on PURE falls from 0.80 to −0*.*03. It leaves

**Heart rate.**

92–98% of the answers unchanged, against 99–100% for re-ask. Across the flicker rates, no mean

answer moves by more than 0.2 bpm, and a clip is answered higher at 108 than at 48 bpm in

0.4–3.8% of cases. Freezing changes more answers than shuffling, 5–28% against 2–8%. The

models thus respond a little to whether the frames change and hardly to their order. MiniCPM-V-

4.7 answers 72 bpm on all but 13 clips. Its correlation with HR on PURE, 0.18, rests on these 13

and stays at 0.14 and 0.20 with frozen and shuffled frames, so it does not come from the pulse.

Qwen3-VL-8B answers 12 brpm

**Respiration.**

on all 365 clips under every input, and

InternVL3.5-38B changes at most 1% of its an-

swers. The other three keep 76–85% of their

answers under shuffling and sway, against

93–100% for re-ask. No median answer fol-

lows the sway, and the largest change from

10 to 30 brpm is 1 brpm. LLaVA-OV-2-8B

changes 53% of its answers when the frames

are frozen, but to one fixed value (median 12

against 5.3 brpm).

**D.7** **The native video path**

## (a)

## (b)

POS

1.00

raw px

0.75

image list

native video

0.50

3

0.25

0.00

0.0 0.5 1.0 relative depth

0.0 0.5 1.0 relative depth

## (c)

all clips no talking, no subject 07

1.0

0.80

0.8

0.67

0.6

0.42

0.4

0.2

0.08

0.07

0.01

0.0 POS video 2 fps

image

video

60 frames

list

**Figure 16 The native video path of Qwen3-**

**VL-8B.** (a, b) The 60 frames as an image list or

as video, 280 PURE clips under 81 bpm, dotted:

3 Hz reference. (c) Answer correlation on PURE,

hatched: without talking clips and the highest-

HR subject.

The evaluation sends the frames as a list of

images. Qwen3-VL-8B is the only probed VLM

whose default video path computes across

frames inside the encoder. Its first layer

merges two neighboring frames into one time

step, but the difference between them car-

ries 0.12% of the layer’s weight energy, so the

merge acts as an average. Sending the same

60 frames through this path changes nothing measurable (Fig. 16a, b). On the 280 PURE clips

with HR up to 81 bpm, below the 90 bpm limit of the 3 Hz time steps, the decoder read-out falls

from 0.91 to −0*.*03, against 0.95 to −0*.*02 for the image list. The pulse peak stays at 0.98–1.01,

against 9.64 on the raw pixels at 3 Hz. The answers agree with those of the image list on 89% of

the 499 clips. At its default 2 fps, the video path still correlates with HR at 0.42 on PURE (panel

c). This comes from talking clips and one high-HR subject, which are mostly answered 75 bpm,

and without them the correlation is 0.01.

**D.8** **Where the residual correlation comes from**

Sec. 4.2 finds that the VLMs answer with a few habitual values. Their small positive correlations

with HR also do not survive a control for what else a clip reveals (Fig. 17). We take the main-setting

answers on all 1,699 lite-split HR clips of five datasets, from the general-VLM runs and the 75

specialist runs of the heart-rate table (68 deep, 7 training-free). From both the answers and the

true HR we remove the variance explained by subject identity, by activity, or by both. Subject

cannot be controlled on VitalVideo, whose 400 clips come from 400 subjects, and activity not on

UBFC-rPPG, which has one activity. Controls were fixed before analysis, excluding each specialist’s

training datasets.

The median within-dataset correlation of the VLM runs is 0.04 without control and 0.00 with

both controls, and no run keeps a 95% interval above zero. The two highest, Gemini-3.8-Flash

and Gemini-4-Argon, fall from 0.17 to 0.04 and −0*.*01. The deep specialists go from 0.49 to 0.26

with subject removed and to 0.12 with both, and 52 of 68 stay above zero. On UBFC-rPPG with

subject removed, the specialists not trained on it keep a median of 0.71 (54 runs), whereas no

VLM run exceeds 0.14.

**D.9** **The same probes on PsyPhys-VLM**

PsyPhys-VLM keeps its Qwen3-VL-2B encoder

frozen on the protocol frames and adds the streams

of Sec. 6 beside it, so we apply the probes to each

of its inputs (Fig. 18). Heart rate uses 60 lite-split

clips of UBFC-rPPG and PURE, each read through

both the protocol frames and the native face crop.

Respiration uses all 365 COHFACE and SUMS clips.

For heart rate, the pulse peak of Sec. D.1 is 2.75 for

the protocol frames as a whole-frame color trace

and 5.54 for the native face crop. The pathway

raises it to 22.8 in its pooled features and 67.0

in its pulse waveform. On its 4×4 grid the gain

is largest over the forehead and cheeks (4.1–7.4

against 2.4–3.5 over the lowest row), where Fig. 4

puts the pulse in the raw frames.

For respiration we read a rate from each input. The

protocol frames give *𝑟*= 0*.*60, the grid’s brightness

0.34, its vertical flow 0.84, and the flow over the

chest cells 0.93. Cell by cell, the two rows over

the chest read the rate at 0.78–0.98 and the four

above them at −0*.*15 to 0.77.

## E Gaze: asking for angles

The main setting asks for one of nine gaze regions,

whereas the gaze literature reports yaw and pitch.

We also ask for both angles on the same 1,600

lite-split images, keeping the rest of the setting

unchanged. All 37 VLM runs answer 99–100% of

these requests (Tab. 19).

Most open models track pitch but not yaw. Their

answered pitch correlates with the label at up to

*𝑟*= 0*.*62, and their yaw at no more than 0.25. Pro-

prietary models also follow yaw, Gemini-4-Argon

at *𝑟*= 0*.*64 and Gemini-3.8-Flash at 0.52. Sev-

eral runs correlate with pitch above 0.5 yet have

a larger angular error than the constant predictor,

because they hold the direction but not its magni-

tude. This is why the physiological tasks report *𝑟*

next to the error.

## (a)

## (b)

0.4

0.8

0.6

0.2

0.4

0.2

0.0

0.0

none subj. act. both

0.0 0.4 0.8 within-dataset r

deep specialists training-free VLM runs

**Figure 17 Correlation of the HR answers**

**with subject and activity removed.** 1,699

lite-split clips. (a) Within-dataset *𝑟*before

and after, outlined: the two Gemini runs.

(b) Each control alone, quartiles.

## (a)

## (b)

pulse, 4×4 grid

heart rate (60 clips)

no pulse

2.7

6 fps frames

7.5

5.5

30 Hz crop

5.0

2.5

22.8

stream feat.

67.0

stream pulse

raw stream

100 101 102 103

pulse / control

## (c)

## (d)

rate, 8×6 grid

respiration (365 clips)

raw pixels (Sec. 5)

-.12.05.35.46.46.44.04-.08

0.60

2 fps frames

head/bg

-.05.09.48.42.38.46-.02-.05

1.0

-.15.04.37.43.40.33.08.09

0.34

brightness

0.5

.22.46.70.60.56.77.34.27

flow dy

0.84

0.0

.78.91.94.93.89.98.95.84

chest

0.93

chest cells

.85.87.86.92.93.93.94.83

0.0 0.5 1.0

rate vs sensor, r

**Figure 18 The same probes on the inputs**

**of PsyPhys-VLM.** Gray: what the frozen en-

coder receives. Orange: the added streams.

(a, b) Pulse peak, overall and per cell of the

pathway grid. (c, d) Respiration read-out,

overall and per cell of the motion grid.

ColumbiaGaze separates the head from the eyes. Its subjects sit at a chin rest, so the image shows

how far the head is turned, while the label is the angle of the eyes within the head, and the

two are independent across the test images (*𝑟*= 0*.*012). Kimi-K3.1-Pro answers with the head

(*𝑟*= 0*.*58) and not the eyes (0.01), the shortcut described by \[92\]. Three of the five proprietary

models follow the eyes, Gemini-4-Argon at *𝑟*= 0*.*79. The remaining runs follow neither above 0.3.

**Table 19 Gaze asked as two angles.** Mean angular error on the 1,600 lite-split images, and the

correlation of the answered yaw and pitch with the label. *Italic*: proprietary.‡Thinking on. The

constant predictor answers the training-set mean direction.

Mean angular error (◦) ↓ answered angle, *𝑟*

Model Colum. G360 MPII RT-G. Avg. yaw pitch

*Gaze specialists*

UniGaze-H14 (joint) 4.2 12.1 2.6 25.7 **11.2** — —

L2CS-Net 7.6 13.5 7.8 25.6 13.6 — —

Gaze3D-STWSGE 10.7 19.3 9.9 15.0 13.7 — —

UniGaze-H14 (cross-dataset) 5.8 16.2 6.3 29.4 14.4 — —

Gaze3D 14.1 19.2 12.9 16.7 15.7 — —

PureGaze 8.5 23.2 7.1 25.8 16.2 — —

RT-GENE 14.5 34.5 13.9 13.6 19.1 — —

GazeTR 10.2 28.8 8.5 35.9 20.8 — —

LibreFace 22.3 33.3 19.3 31.7 26.6 — —

*General VLMs, asked for yaw and pitch* 11.7 25.1 11.4 23.8 **18.0** 0.64 0.54

*Gemini-4-Argon* 14.3 30.6 12.7 22.2 20.0 0.30 0.66

*Qwen3.8-Max* 14.8 28.9 12.3 24.0 20.0 0.52 0.21

*Gemini-3.8-Flash*

Qwen3.5-9B‡ 17.1 32.0 16.2 22.9 22.0 0.22 0.57

Qwen3.5-397B-A17B‡ 18.1 31.6 14.7 24.2 22.2 0.25 0.58 19.1 30.7 15.7 23.5 22.2 0.29 0.57

*Kimi-K3.1-Pro*

Keye-VL-2.0-30B-A3B 17.1 34.8 17.1 20.6 22.4 0.12 0.52

MiniCPM-V-4.7-35B-A3B‡ 16.1 33.8 16.6 23.3 22.5 0.15 0.50 21.4 22.5 −0.03

MiniCPM-V-4.7-35B-A3B 15.5 35.8 17.4 0.56

DeepSeek-V4.1-Flash 16.5 35.0 15.8 22.9 22.6 0.05 0.44

InternVL3-38B 15.2 37.0 17.4 21.3 22.7 0.03 0.38

Qwen3.6-27B‡ 18.2 31.6 15.5 25.8 22.8 0.17 0.59

DeepSeek-V4.1-Flash‡ 18.0 34.4 15.8 23.7 22.9 0.19 0.38

Qwen3.5-27B‡ 18.7 31.5 16.1 25.8 23.0 0.18 0.62 21.1 23.1 −0.00

Qwen3-VL-8B 16.2 38.1 16.9 0.28

Qwen3.6-27B 17.7 35.4 15.9 23.3 23.1 0.03 0.51

Qwen3.8-27B‡ 18.7 31.4 15.3 27.1 23.1 0.22 0.59 22.5 23.3 −0.09

Qwen3.5-122B-A10B 15.7 38.0 17.2 0.39 21.7 23.4 −0.05

InternVL3-78B 16.5 38.3 17.0 0.24

Qwen3.8-27B 18.0 33.6 17.0 25.0 23.4 0.14 0.50

Qwen3.5-27B 17.6 36.5 16.4 23.1 23.4 0.01 0.48

InternVL3.5-241B-A28B 15.8 38.2 17.4 22.7 23.5 0.02 0.09 23.1 23.7 −0.13

Molmo2-8B 14.3 39.7 17.6 0.16

InternVL3.5-8B 16.0 37.8 17.9 23.2 23.7 0.05 0.03

Qwen3.6-35B-A3B‡

19.5 33.5 17.1 25.2 23.8 0.19 0.52 23.4 24.0 −0.05

Qwen3.5-397B-A17B 17.2 38.4 17.0 0.35 −0.22

Qwen3-VL-30B-A3B 16.4 40.3 16.9 23.0 24.1 0.06 24.1 24.4 −0.02

Qwen3.6-35B-A3B 18.1 38.0 17.5 0.31 23.4 24.6 −0.02

LLaVA-OneVision-2-8B 16.5 40.4 17.9 0.20 24.0 24.6 −0.03

InternVL3.5-14B 16.6 39.3 18.6 0.08

Qwen3.5-9B 18.6 39.2 18.8 22.9 24.9 0.03 0.10 24.9 24.9 −0.02

InternVL3-14B 18.5 38.7 17.6 0.20 −0.08

InternVL3.5-30B-A3B 17.4 39.7 18.3 24.4 25.0 0.01

Qwen3.5-122B-A10B‡ 21.5 37.0 18.3 27.1 26.0 0.11 0.31

InternVL3-8B 17.5 38.9 19.7 28.3 26.1 0.02 0.17 26.4 26.4 −0.04 17.9 40.9 20.4 0.23

*Seed-2.1-Pro* 26.9 26.8 −0.03

InternVL3.5-38B 20.0 41.6 18.6 0.13

constant predictor 15.4 38.8 15.3 21.7 22.8 — —

## F PsyPhys-VLM

**F.1** **Training data**

PsyPhys-VLM is trained in one stage on 525,038 items from 19 public datasets (Tab. 20), as

reported in Sec. 6.1.

**Table 20 Training data of PsyPhys-VLM.** Items are training windows or images; the physiological

windows match the benchmark’s (10 s for HR and SpO2, 30 s for RR). The five HR corpora are

LADH, CAST-Phys, iBVP, EMPD and BH-rPPG; ETH-XGaze and GazeCapture are subsampled to

100k images each. Datasets shared with the test side contribute their training split only, without

the 38 DFEW and MAFW training clips that duplicate test clips. State items come from the training

subjects of DMD, DAiSEE’s training and validation sets, the training folds of UTA-RLDD, and MCD-

rPPG, EMPD and UBFC-Phys \[57\]. General: questions answered by the original Qwen3-VL-2B,

used to keep its instruction following.

Task Dataset Items Subjects

HR MCD-rPPG \[11\] 51,261 RLAP \[71\] 10,384 PhysDrive \[70\] 4,337 5 corpora \[8, 12, 23, 40, 82\] 9,194

SpO2 PhysDrive, LADH, BH-rPPG 14,574

RR LADH, CAST-Phys 2,495

Emotion DFEW \[22\], MAFW \[38\] (fold 1) 15,775 – CREMA-D \[6\], RAVDESS \[39\] 12,016

Gaze ETH-XGaze \[88\], GazeCapture \[29\] 200,000 1,230 Gaze360 \[25\] 82,375 –

Eye state MRL Eye \[15\], ZJU \[52\] 90,060 –

General Open Images \[30\], QVHighlights \[31\] 18,200 –

*State items (window* × *three phrasings)*

Exercise MCD-rPPG, EMPD 3,465 –

HR trend, level MCD-rPPG, UBFC-Phys 4,014 –

Attention DMD, DAiSEE 5,454 –

Drowsiness UTA-RLDD 1,434 –

19 public datasets 525,038

Physiological labels follow the rules of Sec. A.2. Datasets that also have a test split in the benchmark

contribute their training split only, without the 38 DFEW and MAFW training clips that duplicate

test clips (Sec. A.4).

The six physiological test corpora are absent from training, and their source videos are disjoint

from the training videos. Fingerprints of the first 2,000 samples of the contact BVP, over 8,269

training and 2,705 test recordings, find no recording under two names. Perceptual hashes find no

overlap between the cross-dataset eye and gaze test sets and the eye training images. The state

items share no subject with the state test sets and do not use MMPD or DROZY.

**F.2** **Inputs**

Each second of video becomes one physiological token. The token sums three parts, each with its

own projection. The pathway part has 590 dimensions: the pulse waveform at 30 samples per

second, its spectrum over 42–210 bpm, the mean and spread of the pooled features, and the power

of the pulse signal between 4 and 40 cycles per minute. The skin-color part has 50 dimensions:

the color of four face regions at source resolution, their channel ratios and their pulsatile AC/DC

terms. The motion part has 46 dimensions: the motion and brightness spectra of an 8 × 6 grid

over the upper body at 10 Hz. A part that is missing in a given second is replaced by a learned

vector, and the token is scaled by a signal-quality gate. The pathway carries the pulse waveform,

so HR depends mainly on it (Sec. G.1).

Each frame also adds one DINOv3 token, built from a 2 × 2 grid of the frame and from the face

regions and gated by whether a face is found. An input without a physiological window gets one

learned no-signal token.

**F.3** **Pixel pathway**

The pathway has the FactorizePhys architecture with its residual factorization module \[24\]. We

train it from scratch on the eight public rPPG corpora that provide the HR items of Tab. 20:

MCD-rPPG, RLAP, PhysDrive, LADH, CAST-Phys, iBVP, EMPD and BH-rPPG. They provide 6,257

clips and 260 h with clip signal quality at least 0.5; test corpora are excluded. The pathway is

then frozen. It reads 72 × 72 face crops at 30 Hz in 160-frame chunks with 50% overlap.

**F.4** **Optimization, decoding and state items**

We apply LoRA \[19\] of rank 16 to the query, key, value, output and MLP projections

**Optimization.**

of every language layer. Training uses a learning rate of 10−4, weight decay 0.05, dropout 0.1

and a global batch of 48 on 24 GPUs, for 15,484 steps. Task weights are 2.5 for gaze, 2.0 for state

items and 1.0 otherwise. Auxiliary HR, SpO2 and RR regression heads add a 0*.*1× Huber loss on

standardized targets during training only.

PsyPhys-VLM has 2.24 B parameters, of which 27.8 M (1.2%) are trained:

**Parameters and cost.**

17.4 M in the LoRA, 10.1 M in the token projections and 0.3 M in the heads. The frozen parts are

Qwen3-VL-2B (2.13 B), DINOv3 ViT-B/16 (85.7 M) and the pathway (0.05 M). On one H20 GPU,

an item takes a median of 2.9 s for HR, 2.7 s for SpO2 and 3.4 s for RR. Emotion and eye state

take 0.4–0.5 s, and gaze, read from a regression head, 0.06 s. Skin-color and motion features take

0.5–3 s per window on one CPU thread and can run alongside GPU inference.

One model answers every task. Numbers are decoded greedily within plausible ranges

**Decoding.**

(HR 30–240 bpm, SpO2 70–100%, RR 4–80 brpm), and emotions among the labels listed in the

question. Gaze comes from a regression head whose angle is folded into the nine regions, and eye

state from each eye’s closure probability.

For a state question, the model first reads the signals the state depends on: heart

**State items.**

rate every 10 s and respiration every 30 s for recent exercise, eye closure for drowsiness, gaze for

road attention, and gaze with eye closure for engagement. It writes the readings as a paragraph

that starts with “Your own readings from this video (estimates):”, for example “Heart rate for

each 10-second segment: 0-10 s about {*𝑣*} bpm, 10-20 s about {*𝑣*} bpm, ...; mean about {*𝑚*}

bpm, maximum about {*𝑥*} bpm.” The unchanged question follows after a blank line. When a

reading cannot be made, the paragraph says so, and the item is still answered. This happens for

142 DAiSEE and 128 DMD windows, where no face or eye is found.

Each training state item pairs one window and one of the three phrasings with a readings paragraph

and a rationale written by rules fitted on the training split. Items whose readings disagree with

the label are weighted 0.3. The readings are the model’s own estimates, never sensor values. HR

and RR on MCD-rPPG and EMPD come from two models cross-fitted on two folds, each reading

the fold it was not trained on. Sensor values label only the auxiliary heart-rate trend and level

questions (MCD-rPPG and UBFC-Phys) and never enter a prompt.

## G Ablations and controls

**G.1** **Removing an input**

Each physiological token sums three projected parts: the pixel pathway, skin color and upper-body

motion. Removing a part replaces it with a learned missing-part vector. During training, every

**Table 21 Retraining PsyPhys-VLM.** E5: no physiological stream. Encoder LoRA: E5 with rank-16

LoRA in every encoder block. + projector: the projector also trained. E12: the stream computed

from the VLMs’ 60 frames. Brackets: paired change against PsyPhys-VLM, 95% subject bootstrap.

pathway: the frozen pathway read on the E12 frames.

Test set PsyPhys-VLM no stream (E5) no stream, encoder LoRA + projector VLM frames (E12) pathway const.

*HR ( bpm), subject-macro MAE* 22.74 \[+17*.*31, +24*.*71\] 22.23 \[+16*.*78, +24*.*19\] 25.18 \[+19*.*41, +27*.*28\] 9.74 \[+4*.*91, +11*.*33\]

UBFC-rPPG 1.88 0.81 19.72 18.85 \[+11*.*51, +21*.*52\] 16.22 \[+8*.*47, +20*.*65\] 17.49 \[+9*.*65, +20*.*87\] 5.88 \[+0*.*28, +8*.*41\]

PURE 2.45 1.65 22.37 12.03 \[+8*.*82, +10*.*73\] 11.20 \[+8*.*01, +9*.*89\] 10.99 \[+7*.*87, +9*.*59\] 3.69 \[+0*.*79, +2*.*10\]

VitalVideo 2.27 5.41 12.50 13.02 \[+3*.*25, +7*.*56\] 11.51 \[+1*.*94, +5*.*90\] 9.72 \[+0*.*64, +3*.*41\] 7.76 \[−1*.*06, +1*.*19\]

COHFACE 7.70 12.21 14.02 13.88 \[+2*.*11, +5*.*57\] 12.48 \[+1*.*04, +3*.*89\] 13.45 \[+1*.*89, +4*.*96\] 11.54 \[+0*.*01, +3*.*04\]

MMPD 10.02 19.71 12.56

*RR ( brpm), subject-macro MAE* 5.61 \[+3*.*28, +5*.*15\] 4.57 \[+2*.*66, +3*.*81\] 5.93 \[+3*.*80, +5*.*42\] 2.49 \[+0*.*53, +1*.*92\]

COHFACE 1.34 – 7.18 4.54 \[+2*.*60, +5*.*03\] 4.69 \[+2*.*52, +5*.*46\] 4.49 \[+2*.*51, +5*.*04\] 1.84 \[+0*.*21, +2*.*28\]

SUMS 0.77 – 4.21

part of every sample is removed this way with probability 0.1, so each removal at inference gives

the model an input it has seen. Removing the whole stream replaces it with the no-signal token,

and removing DINO drops its tokens. All conditions use the same trained model on the 3,241

physiological lite items (Tab. 3).

Removing the pathway changes 93% of the HR answers. Paired over subjects, it raises the HR

error by 18.9 \[15.7, 22.2\] bpm on UBFC-rPPG, 9.2 \[5.7, 13.2\] on PURE and 7.6 \[6.8, 8.5\] on

VitalVideo. Removing the motion changes 90% of the RR answers and raises the RR error by 2.5

\[1.9, 3.1\] brpm on COHFACE and 3.8 \[2.7, 5.1\] on SUMS. Removing skin color costs 0.85 \[0.03,

1.81\] bpm on PURE and 0.49 \[0.03, 1.00\] on VitalVideo, and its intervals span zero on the other

test sets. On COHFACE, where the pathway alone reads 11.9 bpm, removing DINO costs as much

as removing the pathway (10.32 and 10.35 bpm), so on compressed video the answer also draws

on the frames. SpO2 MAE beats the constant predictor at *𝑟*= −0*.*01; removing one physiological

part changes it by at most 0.06 and DINO by up to 0.87, so the gain comes from appearance.

**G.2** **Retraining**

Tab. 21 compares PsyPhys-VLM with four variants trained on the same data, for the same number

of steps and with the same seed. Without the physiological stream (E5), the mean HR error is

16.1 bpm against 16.2 for the constant predictor, and RR 5.1 against 5.7 brpm. Emotion, gaze

and eye state stay nearly unchanged, except eye state on ZJU-Eyeblink (0.869 to 0.823). Adding

rank-16 LoRA to every block of the vision encoder of E5 leaves them at 14.7 bpm and 4.6 brpm.

The encoder LoRA does learn, since the angular gaze error on ColumbiaGaze falls from 13*.*59◦to

8*.*36◦. Training the projector as well gives 15.4 bpm and 5.2 brpm, with *𝑟*at most 0.30 on any

test set. These variants fit the language model, the vision encoder and the projector on the same

heart-rate, SpO2 and RR labels. They are a far more flexible readout than the linear probes of

Sec. 5, and they reach the same conclusion.

With the stream computed only from the 60 frames that the VLMs receive (E12), both errors

stay well below the constant predictor. The frozen pathway reads these frames at 0.81 bpm on

UBFC-rPPG and 1.65 bpm on PURE. These frames carry the pulse; VLMs lack the operation to

read it.

**G.3** **Reading the same frames**

Tab. 22 scores 75 rPPG runs on the 60 face frames of the main setting. Seven are training-free

methods and 68 are deep models, and a deep run is counted only on datasets it was not trained

on. The specialists read these 60 frames and PsyPhys-VLM its source video; E12 (Sec. G.2) gives

**Table 24 Changing the readings given to PsyPhys-VLM (MMPD, recent exercise).** Same

weights and frames. Balanced accuracy over three phrasings, and paired change against its own

readings (95% subject bootstrap). Bottom: a leave-one-subject-out threshold on the mean HR.

Readings in the prompt BA paired change

own readings 0.609 – 0.484 −0*.*125 \[−0*.*172, −0*.*075\]

no readings 0.497 −0*.*112 \[−0*.*179, −0*.*045\]

shuffled across windows 0.492 −0*.*116 \[−0*.*159, −0*.*072\]

fixed readings (HR 81, RR 19) −0*.*018 \[−0*.*060, +0*.*024\]

POS HR 0.591 +0*.*059 \[+0*.*022, +0*.*094\]

frozen-pathway HR 0.667 +0*.*119 \[+0*.*082, +0*.*158\]

sensor HR 0.728 0.495 −0*.*114 \[−0*.*163, −0*.*064\]

E5, its own readings

*Threshold on the mean HR alone, no model*

sensor HR (635 windows) 0.673

frozen pathway (635) 0.619

POS (635) 0.607

PsyPhys-VLM’s own readings (660) 0.573

E5’s own readings (660) 0.515

PsyPhys-VLM the 60 frames alone. Training-free methods read UBFC-rPPG and PURE from these

frames, and deep specialists also read VitalVideo and COHFACE. MMPD, with motion and lighting

changes, stays hard for every method. PsyPhys-VLM’s MAE is within the deep specialists’ range

and below their best on VitalVideo and MMPD.

Tab. 23 compares the answer of

PsyPhys-VLM with the frozen path-

way read on its own. The pathway

is more precise on the two still cor-

pora, UBFC-rPPG and PURE. It is

less precise on the three corpora

with compression, motion or light-

ing change, and on MMPD it is

worse than the constant predictor.

Combining the pathway with skin

color, motion and the frames gives

the lower mean error, 4.9 against

5.8 bpm. The answer gives up 1.3–

2.1 bpm on still video and gains 0.7–

4.2 bpm on the three harder cor-

pora.

**Table 22** **rPPG specialists on the main-setting face**

**frames**, resized to 72 × 72 and interpolated to 30 Hz.

Subject-macro MAE in bpm, lite split. A deep run counts

only on datasets it was not trained on.

best (*𝑟*) runs best median best *𝑟*PsyPhys-VLM (*𝑟*) const.

Test set

UBFC-rPPG 3.45 (0.88) 1.13 1.95 1.00 1.88 (0.94) 19.72

PURE 5.19 (0.79) 1.31 4.84 0.98 2.45 (0.93) 22.37

VitalVideo 20.64 (0.27) 3.17 10.88 0.77 2.27 (0.93) 12.50

COHFACE 11.69 (0.27) 3.85 12.37 0.77 7.70 (0.52) 14.02

MMPD 15.67 (0.10) 66 10.86 15.14 0.44 10.02 (0.39) 12.56

training-free deep specialists

**Table 23 The answer of PsyPhys-VLM against its frozen**

**pathway alone.** Subject-macro MAE in bpm and Pearson *𝑟*

on the same lite-split items.

Readout UBFC PURE VitalV. COHF. MMPD mean

**G.4** **Readings and states**

PsyPhys-VLM answer MAE 1.88 2.45 2.27 7.70 10.02 4.86 *𝑟* 0.94 0.93 0.93 0.52 0.39 0.74

frozen pathway alone MAE 0.58 0.39 3.01 11.90 12.94 5.76 *𝑟* 1.00 1.00 0.79 0.30 0.33 0.68

HR on the held-out corpora

Tab. 24 changes only the readings

paragraph and keeps the weights

and frames of PsyPhys-VLM. Remov-

ing the readings, shuffling them

across windows or setting them to

the training median returns recent

exercise to chance. Better heart-rate readings raise the score, to 0.667 with the frozen pathway

and 0.728 with the sensor. Given the pathway readings, PsyPhys-VLM reaches 0.667, while

Qwen3.8-27B given the same readings reaches 0.561 (Tab. 9). The model’s own readings separate

constant predictor MAE 19.72 22.37 12.50 14.02 12.56 16.23

the two conditions by 5.5 bpm, against 16 bpm for the sensor. For each HR source, the model

beats a threshold on the same readings: 0.609 against 0.573 with its own, 0.667 against 0.619

with the pathway’s and 0.728 against 0.673 with the sensor’s. The remaining gap lies in its HR

estimates.

E5, retrained on the same data without the physiological stream, answers the state questions in

the same two steps. Its heart-rate readings separate the two conditions by −0*.*7 bpm, and it falls

to 0.495 on recent exercise, −0*.*114 \[−0*.*163, −0*.*064\] against PsyPhys-VLM. On the four test sets

that depend on gaze and eye behavior, every paired interval includes zero. The stream therefore

changes only the state that depends on the heart rate.

## H Limitations, release and ethics

SpO2 is the observability boundary of the benchmark. No method we ran follows the

**SpO**2.

oximeter. Across the three SpO2 test sets, the best general VLM reaches a mean *𝑟*of 0.14 and

PsyPhys-VLM −0*.*01. This matches Sec. 5, where a one-point change in oxygen saturation barely

changes the ratios of broadband RGB channels.

Heart-rate error is higher for subjects with skin types IV to VI, as reported for camera-

**Skin type.**

based pulse measurement \[48\]. PsyPhys-VLM is worse for these subjects by 4.2 \[2.3, 6.4\] bpm

on VitalVideo and 5.8 \[2.0, 9.9\] bpm on MMPD. On both test sets, its frozen pathway and the

best deep specialist not trained on the corpus show larger gaps, between 6.2 and 9.2 bpm. On

COHFACE and UBFC-rPPG, the interval for PsyPhys-VLM includes zero.

The internal probes cover five open VLMs and five rPPG specialists, and the

**Scope of the probes.**

frame perturbations cover five VLMs from four encoder families. Proprietary models expose no

internals and are tested through their answers. All decoders and read-outs are linear. The same

decoder reads HR at 0.83–0.86 from the vision embedding of every VLM, so it finds the pulse

wherever the pulse is linearly present.

We release the benchmark index, annotations and evaluation code; the model will be

**Release.**

released later. Raw videos stay under each source’s license and are not redistributed. DMD is

licensed CC BY-NC-ND 4.0, so we release only its window index. Evaluating proprietary models

sends face frames to external services, and we checked before doing so that the license of each of

the 21 test datasets allows this use.

Reading a person’s physiology from video without contact can also serve surveillance.

**Use.**

We release our code under Apache-2.0 and our newly trained modules under CC BY-NC 4.0 for

non-commercial use. Qwen3-VL \[2\] and DINOv3 \[59\] retain their original licenses.

**Table 25 The 31 general VLMs.** Open-weight models run locally with vLLM, proprietary models

through their APIs. HR and SpO2 frames are 224 × 224 face crops, and RR and state frames show

the upper body with a 448-pixel long side.

Model Access Weights or API version Thinking max tokens (off / on)

gemini-3.8-flash

Gemini-3.8-Flash API off 1,024 gemini-4-argon

Gemini-4-Argon API off 1,024 kimi-k3.1-pro

Kimi-K3.1-Pro API always on 4,096 qwen3.8-max

Qwen3.8-Max API off 1,024 doubao-seed-2-1-pro-260628

Seed-2.1-Pro API off 1,024 deepseek-ai/DeepSeek-V4.1-Flash

DeepSeek-V4.1-Flash local off, on 1,024 / 32,768 `OpenGVLab/InternVL3-14B`

InternVL3-14B local off 1,024 `OpenGVLab/InternVL3-38B`

InternVL3-38B local off 1,024 `OpenGVLab/InternVL3-78B`

InternVL3-78B local off 1,024 `OpenGVLab/InternVL3-8B`

InternVL3-8B local off 1,024 `OpenGVLab/InternVL3_5-14B`

InternVL3.5-14B local off, on 1,024 / 16,000 `OpenGVLab/InternVL3_5-241B-A28B`

InternVL3.5-241B-A28B local off, on 1,024 / 16,000 `OpenGVLab/InternVL3_5-30B-A3B`

InternVL3.5-30B-A3B local off, on 1,024 / 16,000 `OpenGVLab/InternVL3_5-38B`

InternVL3.5-38B local off, on 1,024 / 16,000 `OpenGVLab/InternVL3_5-8B`

InternVL3.5-8B local off, on 1,024 / 16,000 Kwai-Keye/Keye-VL-2.0-30B-A3B

Keye-VL-2.0-30B-A3B local always on 16,384 lmms-lab-encoder/LLaVA-OneVision-2-8B-Instruct

LLaVA-OneVision-2-8B local off 1,024 `OpenBMB/MiniCPM-V-4.7-35B-A3B`

MiniCPM-V-4.7-35B-A3B local off, on 1,024 / 32,768 `allenai/Molmo2-8B`

Molmo2-8B local off 1,024 `Qwen/Qwen3-VL-2B-Instruct`

Qwen3-VL-2B local off 1,024 `Qwen/Qwen3-VL-30B-A3B-Instruct`

Qwen3-VL-30B-A3B local off 1,024 `Qwen/Qwen3-VL-8B-Instruct`

Qwen3-VL-8B local off 1,024

`Qwen/Qwen3.5-122B-A10B`

Qwen3.5-122B-A10B local off, on 1,024 / 32,768 `Qwen/Qwen3.5-27B`

Qwen3.5-27B local off, on 1,024 / 32,768 `Qwen/Qwen3.5-2B`

Qwen3.5-2B local off 4,096 `Qwen/Qwen3.5-397B-A17B`

Qwen3.5-397B-A17B local off, on 1,024 / 32,768 `Qwen/Qwen3.5-9B`

Qwen3.5-9B local off, on 1,024 / 32,768 `Qwen/Qwen3.6-27B`

Qwen3.6-27B local off, on 1,024 / 32,768 `Qwen/Qwen3.6-35B-A3B`

Qwen3.6-35B-A3B local off, on 1,024 / 32,768 `Qwen/Qwen3.8-27B`

Qwen3.8-27B local off, on 1,024 / 32,768 `Skywork/Skywork-R1V2-38B`

Skywork-R1V2-38B \[73\] local always on 16,384

System prompt (all requests) You are an offline video assistant. Answer using the supplied frames and dialogue. Timestamps are relative to this video.

Frame header (physiology and states) \<{t} seconds\> before each frame

Heart rate You are given {n} frames sampled at {fps} frames per second from a {d}-second video showing a person’s face; each frame is preceded by its timestamp. Estimate the person’s average heart rate over the entire video clip using only visually observable information contained in the video. This is a video-based research estimate, not a medical measurement or diagnosis. Output only one valid JSON object matching this abstract schema: {"hr\_mean\_bpm": NUMBER} Requirements: - Replace NUMBER with a finite JSON number in beats per minute. - The word NUMBER is not an output value. - Return one estimate for the entire video clip. - Estimate the value independently from the current video. - Do not output a range, respiratory rate, SpO2, blood pressure, emotion, arousal, gaze, confidence, explanations, evidence, Markdown, or additional fields.

Respiration rate, SpO2: same template with "average respiratory rate" (resp\_rate\_per\_min, breaths per minute) or "average peripheral oxygen saturation" (spo2\_mean\_percent, a percentage).

Emotion (no timestamps) You are given {n} frames sampled from a video clip of a person.

Based only on visually observable information in

the video, select the single emotion that best

describes the person’s visible emotional

expression over the entire video clip.

Choose exactly ONE label from this list:

{options}

Do not infer personality, intention, internal

physiological state, or information that cannot

be directly observed from the video.

Output only one valid JSON object matching this

schema: {"emotion": "EMOTION\_LABEL"}

Gaze (one image) You are given one image showing a person’s face. Based only on the visually observable eye direction, head orientation, and facial orientation in the image, identify the single gaze region in which the person appears to look. Choose exactly ONE label from this list: {options} The direction labels refer to locations in the displayed image coordinate system, not the person’s anatomical left and right. Output only one valid JSON object matching this schema: {"dominant\_gaze\_region": "GAZE\_REGION"}

Eye state (one image) You are given one image showing a person’s face. Based only on visually observable information in the image, identify the person’s eye state. Choose exactly ONE label from this list: {options} Output only one valid JSON object matching this schema: {"eye\_state": "EYE\_STATE"}

State question (recent exercise, default phrasing) You are given {n} frames from a {d}-second video of one person; each frame is preceded by its timestamp in seconds. Based only on visually observable information in the video, decide whether the video was recorded before exercise or after exercise. Choose exactly ONE label from this list: {options} First state the visible evidence in one or two sentences. Then output one valid JSON object matching this schema: {"exercise\_phase": "LABEL"} Requirements: - LABEL must be exactly one label from the provided list. - Output the JSON object last, on a line of its

own. - Do not output confidence, Markdown around the JSON, or additional fields.

Reversed: the options in reverse order.

Direct: "Output only one valid JSON object ..." and "Do not output confidence, explanations, evidence, Markdown, or additional fields."

Other states change the decision sentence and key: "decide how alert the person looks." "decide whether the person is engaged in the current activity or distracted from it." "decide whether the driver’s attention is on the road or away from it."

Signal questions end with a task-specific

"Requirements" list as for heart rate.

**Figure 19 Prompt templates.** {n}: number of frames; {d}: clip length in seconds; {fps}:

{n}/{d}; {options}: the labels of the test set, one per line.

**Table 26 Signal perception of all 31 general VLMs.** Task means with 95% intervals, lite split. *𝑟*:

mean Pearson correlation over the test sets whose answers vary.§Thinking cannot be turned off.

HR MAE (*𝑟*) SpO2 MAE (*𝑟*) RR MAE (*𝑟*)

Model Emotion UAR Eye BA Gaze recall

0.469 ±0.022 0.741 ±0.023 0.186 ±0.018 16.81 ±2.11 (+0.04) 2.18 ±0.30 (+0.06) 5.67 ±1.07 (+0.10)

Seed-2.1-Pro 0.518 ±0.023 0.882 ±0.016 0.321 ±0.020 14.97 ±2.05 (+0.17) 2.12 ±0.30 (+0.14) 5.67 ±1.05 (+0.17)

Gemini-3.8-Flash 0.532 ±0.022 0.896 ±0.018 0.401 ±0.023 17.06 ±1.41 (+0.17) 2.21 ±0.20 (+0.05) 5.58 ±0.86 (+0.12)

Gemini-4-Argon 0.488 ±0.023 0.838 ±0.014 0.319 ±0.021 15.91 ±2.20 (+0.05) 2.09 ±0.23 (+0.05) 5.90 ±1.19 (+0.06)

Qwen3.8-Max

Kimi-K3.1-Pro§ 0.496 ±0.019 0.781 ±0.023 0.212 ±0.017 15.68 ±2.22 (+0.09) 2.09 ±0.26 (+0.02) 6.15 ±1.10 (+0.04) 0.374 ±0.018 0.725 ±0.016 0.153 ±0.016 20.00 ±2.34 (-0.03) 2.36 ±0.26 (-0.03) 6.73 ±1.15 (+0.02)

Qwen3-VL-2B 0.387 ±0.019 0.802 ±0.013 0.177 ±0.011 18.46 ±2.31 (+0.09) 2.28 ±0.19 (-0.05) 6.85 ±1.15 (const.)

Qwen3-VL-8B 0.430 ±0.021 0.791 ±0.013 0.181 ±0.015 17.00 ±2.23 (+0.00) 2.19 ±0.32 (const.) 6.68 ±1.11 (+0.10)

Qwen3-VL-30B-A3B 0.385 ±0.019 0.713 ±0.025 0.091 ±0.013 15.71 ±2.09 (+0.02) 3.89 ±0.79 (-0.04) 6.43 ±1.09 (-0.02)

Qwen3.5-2B 0.402 ±0.018 0.802 ±0.010 0.209 ±0.014 16.11 ±2.18 (+0.01) 2.30 ±0.33 (+0.00) 6.10 ±1.10 (+0.07)

Qwen3.5-9B 0.453 ±0.019 0.810 ±0.012 0.233 ±0.018 16.45 ±2.19 (+0.08) 2.18 ±0.32 (-0.02) 6.64 ±1.10 (+0.10)

Qwen3.5-27B 0.447 ±0.020 0.827 ±0.014 0.214 ±0.016 16.29 ±2.19 (+0.07) 2.10 ±0.24 (+0.05) 6.76 ±1.17 (+0.03)

Qwen3.5-122B-A10B 0.464 ±0.021 0.831 ±0.018 0.230 ±0.017 15.70 ±2.15 (+0.10) 1.97 ±0.21 (+0.11) 6.00 ±1.26 (+0.05)

Qwen3.5-397B-A17B 0.452 ±0.019 0.829 ±0.015 0.236 ±0.019 17.18 ±2.24 (+0.03) 2.12 ±0.25 (+0.04) 5.97 ±1.20 (+0.02)

Qwen3.6-27B 0.413 ±0.018 0.794 ±0.013 0.197 ±0.014 18.52 ±2.10 (+0.04) 2.16 ±0.22 (+0.02) 5.79 ±1.08 (+0.08)

Qwen3.6-35B-A3B 0.437 ±0.018 0.817 ±0.017 0.223 ±0.016 15.92 ±2.17 (+0.05) 2.04 ±0.21 (+0.11) 5.58 ±1.08 (+0.13)

Qwen3.8-27B 0.425 ±0.021 0.793 ±0.023 0.157 ±0.010 17.74 ±2.25 (+0.02) 2.54 ±0.20 (+0.02) 6.74 ±1.19 (-0.02)

InternVL3-8B 0.384 ±0.018 0.777 ±0.013 0.183 ±0.014 16.91 ±2.14 (+0.05) 2.29 ±0.18 (-0.00) 6.72 ±1.10 (+0.02)

InternVL3-14B 0.413 ±0.020 0.800 ±0.020 0.218 ±0.017 18.23 ±2.28 (+0.06) 2.22 ±0.19 (+0.07) 6.47 ±1.10 (+0.07)

InternVL3-38B 0.415 ±0.021 0.844 ±0.017 0.232 ±0.017 18.39 ±2.01 (+0.02) 2.39 ±0.24 (-0.01) 6.58 ±1.05 (+0.05)

InternVL3-78B 0.379 ±0.018 0.791 ±0.022 0.156 ±0.012 17.79 ±2.11 (+0.03) 2.48 ±0.22 (+0.01) 6.92 ±1.23 (+0.08)

InternVL3.5-8B 0.434 ±0.020 0.754 ±0.014 0.186 ±0.014 17.84 ±2.18 (+0.01) 2.43 ±0.22 (+0.04) 7.81 ±0.96 (-0.02)

InternVL3.5-14B 0.421 ±0.018 0.784 ±0.017 0.169 ±0.013 17.62 ±2.27 (-0.04) 2.43 ±0.21 (-0.02) 6.75 ±1.13 (+0.00)

InternVL3.5-30B-A3B

0.411 ±0.019 0.776 ±0.017 0.189 ±0.014 16.52 ±2.23 (+0.05) 2.26 ±0.22 (+0.01) 5.66 ±1.07 (-0.06)

InternVL3.5-38B 0.429 ±0.019 0.856 ±0.020 0.209 ±0.015 16.49 ±2.11 (+0.03) 2.07 ±0.15 (+0.08) 5.92 ±1.02 (-0.08)

InternVL3.5-241B-A28B

Keye-VL-2.0-30B-A3B§ 0.375 ±0.015 0.808 ±0.012 0.208 ±0.016 16.08 ±2.22 (+0.03) 2.18 ±0.32 (+0.01) 5.87 ±1.12 (-0.03) 0.380 ±0.016 0.806 ±0.021 0.177 ±0.011 20.09 ±2.41 (+0.04) 2.19 ±0.32 (const.) 10.06 ±1.23 (+0.04)

LLaVA-OneVision-2-8B 0.361 ±0.018 0.803 ±0.010 0.227 ±0.016 15.91 ±2.22 (const.) 2.10 ±0.27 (+0.03) 6.86 ±1.15 (-0.02)

Molmo2-8B 0.416 ±0.019 0.781 ±0.012 0.211 ±0.016 15.67 ±2.19 (+0.11) 2.15 ±0.24 (-0.01) 5.20 ±1.03 (+0.15)

MiniCPM-V-4.7-35B-A3B 0.418 ±0.018 0.798 ±0.015 0.217 ±0.018 16.07 ±2.19 (+0.00) 2.07 ±0.28 (+0.06) 6.51 ±1.20 (+0.03)

DeepSeek-V4.1-Flash

Skywork-R1V2-38B§ 0.316 ±0.018 0.760 ±0.027 0.168 ±0.014 15.93 ±2.20 (+0.08) 2.25 ±0.21 (-0.09) 6.09 ±1.11 (+0.02)

constant 0.138 0.500 0.125 16.23 1.93 5.69

**Table 27 State recognition of all 45 runs.** Balanced accuracy over three phrasings ± half the

95% subject-bootstrap interval, which is asymmetric. Underlined: lower end of the interval above

chance. †: thinking on.§: thinking always on. Official DAiSEE is a shortcut audit and not part of

Attention.

Recent DAiSEE

Attention Drowsiness exercise official

DAiSEE

Model DMD category UTA-RLDD DROZY category MMPD (audit) balanced

0.684 ±0.063 0.540 ±0.037 0.612 ±0.037 0.409 ±0.094 0.431 ±0.107 0.420 ±0.069 0.517 ±0.020 0.622 ±0.045

Seed-2.1-Pro 0.655 ±0.053 0.517 ±0.024 0.586 ±0.026 0.453 ±0.074 0.462 ±0.150 0.458 ±0.083 0.505 ±0.028 0.656 ±0.079

Qwen3.8-Max 0.553 ±0.068 0.506 ±0.031 0.530 ±0.031 0.387 ±0.065 0.388 ±0.093 0.387 ±0.058 0.453 ±0.029 0.532 ±0.038

Gemini-3.8-Flash 0.695 ±0.217 0.530 ±0.021 0.613 ±0.105 0.444 ±0.075 0.455 ±0.084 0.450 ±0.052 0.392 ±0.034 0.543 ±0.030

Gemini-4-Argon

Kimi-K3.1-Pro§ 0.810 ±0.070 0.511 ±0.035 0.661 ±0.036 0.391 ±0.060 0.321 ±0.065 0.356 ±0.042 0.468 ±0.021 0.592 ±0.074 0.606 ±0.050 0.530 ±0.046 0.568 ±0.033 0.410 ±0.067 0.346 ±0.100 0.378 ±0.058 0.465 ±0.021 0.637 ±0.066

DeepSeek-V4.1-Flash

DeepSeek-V4.1-Flash † 0.641 ±0.057 0.515 ±0.039 0.578 ±0.031 0.422 ±0.054 0.441 ±0.093 0.432 ±0.053 0.490 ±0.028 0.628 ±0.087 0.544 ±0.013 0.542 ±0.036 0.543 ±0.019 0.379 ±0.062 0.298 ±0.079 0.338 ±0.048 0.514 ±0.024 0.557 ±0.033

InternVL3-14B 0.507 ±0.007 0.545 ±0.043 0.526 ±0.022 0.402 ±0.074 0.394 ±0.088 0.398 ±0.057 0.515 ±0.028 0.655 ±0.063

InternVL3-38B 0.615 ±0.013 0.525 ±0.039 0.570 ±0.019 0.356 ±0.064 0.427 ±0.095 0.391 ±0.056 0.527 ±0.026 0.628 ±0.046

InternVL3-78B 0.556 ±0.021 0.496 ±0.040 0.526 ±0.022 0.409 ±0.081 0.389 ±0.067 0.399 ±0.054 0.505 ±0.013 0.557 ±0.042

InternVL3-8B 0.643 ±0.011 0.542 ±0.034 0.592 ±0.019 0.447 ±0.034 0.376 ±0.069 0.412 ±0.037 0.507 ±0.023 0.584 ±0.047

InternVL3.5-14B

InternVL3.5-14B † 0.658 ±0.031 0.506 ±0.024 0.582 ±0.016 0.424 ±0.038 0.417 ±0.061 0.420 ±0.036 0.491 ±0.017 0.575 ±0.057 0.605 ±0.021 0.523 ±0.043 0.564 ±0.026 0.454 ±0.090 0.386 ±0.084 0.420 ±0.064 0.506 ±0.009 0.611 ±0.061

InternVL3.5-241B-A28B

InternVL3.5-241B-A28B † 0.643 ±0.012 0.500 ±0.040 0.571 ±0.022 0.474 ±0.077 0.380 ±0.103 0.427 ±0.066 0.506 ±0.009 0.603 ±0.072 0.654 ±0.046 0.506 ±0.041 0.580 ±0.030 0.464 ±0.068 0.459 ±0.107 0.461 ±0.061 0.472 ±0.021 0.600 ±0.057

InternVL3.5-30B-A3B

InternVL3.5-30B-A3B † 0.741 ±0.058 0.521 ±0.033 0.631 ±0.028 0.440 ±0.049 0.420 ±0.082 0.430 ±0.049 0.494 ±0.018 0.572 ±0.046 0.597 ±0.045 0.508 ±0.051 0.552 ±0.031 0.388 ±0.053 0.464 ±0.075 0.426 ±0.046 0.490 ±0.020 0.621 ±0.060

InternVL3.5-38B

InternVL3.5-38B † 0.624 ±0.020 0.525 ±0.028 0.575 ±0.018 0.385 ±0.075 0.356 ±0.094 0.370 ±0.059 0.512 ±0.019 0.626 ±0.060 0.616 ±0.022 0.511 ±0.028 0.564 ±0.016 0.421 ±0.073 0.330 ±0.087 0.376 ±0.058 0.521 ±0.028 0.584 ±0.061

InternVL3.5-8B

InternVL3.5-8B † 0.654 ±0.030 0.511 ±0.040 0.582 ±0.023 0.414 ±0.060 0.390 ±0.110 0.402 ±0.061 0.521 ±0.024 0.573 ±0.048

Keye-VL-2.0-30B-A3B§ 0.567 ±0.026 0.511 ±0.052 0.539 ±0.029 0.486 ±0.080 0.400 ±0.103 0.443 ±0.068 0.489 ±0.035 0.605 ±0.045 0.568 ±0.007 0.515 ±0.031 0.542 ±0.016 0.398 ±0.058 0.377 ±0.068 0.387 ±0.044 0.478 ±0.027 0.558 ±0.032

LLaVA-OneVision-2-8B 0.586 ±0.029 0.509 ±0.050 0.548 ±0.027 0.485 ±0.077 0.426 ±0.127 0.455 ±0.074 0.502 ±0.020 0.629 ±0.082

MiniCPM-V-4.7-35B-A3B

MiniCPM-V-4.7-35B-A3B † 0.587 ±0.040 0.527 ±0.030 0.557 ±0.022 0.404 ±0.072 0.380 ±0.084 0.392 ±0.055 0.507 ±0.016 0.642 ±0.070 0.503 ±0.002 0.500 ±0.032 0.501 ±0.016 0.372 ±0.038 0.387 ±0.055 0.379 ±0.034 0.514 ±0.023 0.515 ±0.023

Molmo2-8B 0.576 ±0.022 0.491 ±0.044 0.533 ±0.025 0.407 ±0.069 0.373 ±0.108 0.390 ±0.062 0.525 ±0.022 0.560 ±0.043

Qwen3-VL-2B 0.547 ±0.013 0.534 ±0.041 0.541 ±0.022 0.464 ±0.085 0.333 ±0.106 0.398 ±0.068 0.476 ±0.031 0.635 ±0.050

Qwen3-VL-30B-A3B

0.583 ±0.038 0.509 ±0.009 0.546 ±0.018 0.409 ±0.064 0.416 ±0.079 0.413 ±0.051 0.506 ±0.021 0.539 ±0.042

Qwen3-VL-8B 0.657 ±0.038 0.504 ±0.022 0.580 ±0.020 0.433 ±0.055 0.436 ±0.110 0.435 ±0.063 0.515 ±0.017 0.567 ±0.033

Qwen3.5-122B-A10B

Qwen3.5-122B-A10B † 0.686 ±0.074 0.542 ±0.031 0.614 ±0.036 0.448 ±0.072 0.425 ±0.091 0.436 ±0.058 0.501 ±0.019 0.615 ±0.045 0.602 ±0.025 0.500 ±0.038 0.551 ±0.021 0.399 ±0.074 0.405 ±0.116 0.402 ±0.066 0.514 ±0.017 0.618 ±0.058

Qwen3.5-27B

Qwen3.5-27B † 0.583 ±0.027 0.519 ±0.031 0.551 ±0.019 0.493 ±0.085 0.379 ±0.114 0.436 ±0.069 0.505 ±0.018 0.631 ±0.068 0.492 ±0.005 0.386 ±0.036 0.439 ±0.018 0.245 ±0.038 0.182 ±0.094 0.214 ±0.051 0.261 ±0.023 0.506 ±0.041

Qwen3.5-2B 0.624 ±0.036 0.508 ±0.040 0.566 ±0.026 0.389 ±0.077 0.371 ±0.095 0.380 ±0.060 0.521 ±0.016 0.599 ±0.049

Qwen3.5-397B-A17B

Qwen3.5-397B-A17B † 0.629 ±0.050 0.511 ±0.028 0.570 ±0.027 0.498 ±0.098 0.397 ±0.113 0.448 ±0.076 0.498 ±0.028 0.601 ±0.063 0.628 ±0.015 0.511 ±0.024 0.570 ±0.014 0.460 ±0.055 0.342 ±0.096 0.401 ±0.055 0.509 ±0.021 0.594 ±0.064

Qwen3.5-9B

Qwen3.5-9B † 0.611 ±0.031 0.511 ±0.045 0.561 ±0.026 0.431 ±0.074 0.451 ±0.105 0.441 ±0.065 0.513 ±0.022 0.622 ±0.086 0.617 ±0.025 0.521 ±0.032 0.569 ±0.019 0.431 ±0.075 0.397 ±0.119 0.414 ±0.067 0.496 ±0.022 0.640 ±0.058

Qwen3.6-27B

Qwen3.6-27B † 0.635 ±0.050 0.517 ±0.040 0.576 ±0.030 0.412 ±0.065 0.457 ±0.101 0.435 ±0.060 0.511 ±0.027 0.677 ±0.084 0.623 ±0.030 0.523 ±0.035 0.573 ±0.021 0.378 ±0.077 0.387 ±0.093 0.383 ±0.059 0.515 ±0.020 0.592 ±0.056

Qwen3.6-35B-A3B

Qwen3.6-35B-A3B † 0.599 ±0.042 0.511 ±0.047 0.555 ±0.029 0.437 ±0.065 0.442 ±0.068 0.440 ±0.047 0.517 ±0.020 0.610 ±0.053 0.609 ±0.007 0.528 ±0.023 0.569 ±0.012 0.390 ±0.047 0.358 ±0.069 0.374 ±0.041 0.514 ±0.022 0.600 ±0.042

Qwen3.8-27B

Qwen3.8-27B † 0.538 ±0.013 0.527 ±0.048 0.532 ±0.025 0.533 ±0.088 0.458 ±0.103 0.495 ±0.068 0.506 ±0.018 0.673 ±0.071

Skywork-R1V2-38B§ 0.568 ±0.024 0.513 ±0.026 0.541 ±0.016 0.406 ±0.054 0.399 ±0.138 0.402 ±0.076 0.465 ±0.029 0.569 ±0.046

chance 0.500 0.500 0.500 0.333 0.333 0.333 0.500 0.500

majority class 0.878 0.500 0.357 0.417 0.800 0.951

clips / subjects 1,314 / 3 176 / 16 56 / 18 36 / 14 660 / 33 1,784 / 21
