---
title: "MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.32172"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:32:37+00:00"
tags: []
---

# MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?

_Original: https://arxiv.org/pdf/2611.32172_

**Ming Ma**1\*†**, Wenhao Hu**6\***, Qichao Wang**2**, Yuhao Wang**3**, Junpeng Zhao**4**, Qiyi Wang**5**, Fangrui Zhang**6, **Zhiqian Lai**6**, Shanxin Guan**6**, Haoyi Pei**6**, Hongan Chen**6**, and Rui Gong**6

1UCAS, 2NTU, 3SJTU, 4FDU, 5NJU, 6MediaStorm

MediaStormBench is a multimodal benchmark built for real-world film and television production workflows, with each subset distilled from practical needs in MediaStorm’s day-to-day video production. This paper releases its first subset, MediaStormBench-CameraLog (CameraLogBench), focusing on a common foundational task in footage ingest and initial color grading: determining which Log curve was used to shoot a clip without metadata. Cameras record Log footage by compressing a wide range of scene light into pixel code values with a vendor-defined logarithmic curve, and color can be restored correctly in post-production only once that curve is known. The curve, however, is recorded only in file metadata, which is easily lost in transcoding and in hand-offs between teams. A colorist is then left to try candidate curves one by one against a waveform scope, and a wrong choice shifts the tones and colors of the entire clip. Recovering the encoding from the image alone is challenging, because the vendors’ curves cluster tightly in code value and are coupled with the unknown exposure. CameraLogBench is built around professionally shot footage without metadata and tests whether multimodal models can identify a camera’s Log curve from the image alone, together with a probe that removes the correct option to expose guessing from priors. Because every candidate curve is strictly defined by a published vendor formula, we derive four controls from a single implementation of these formulas: graded negatives, synthetic frames of identical scenes, in-context specification digests, and a training-free formula baseline, which together decouple semantic priors from photometric measurement of the pixels. Across 11 models, accuracy on real footage barely exceeds always guessing the most frequent curve; when the correct option is removed, models almost never abstain, revealing a heavy reliance on scene and brand priors. Supplying the vendor specification sharply improves recognition on calibrated charts but hardly helps on natural images that lack a photometric reference, exposing a pronounced gap between reading a specification and measuring pixels.

**Project page**: `https://tech.ysjf.com/mediastormbench` **Code**: `https://github.com/MediaStorm-Tech/MediaStormBench` **Dataset**: `https://huggingface.co/datasets/mediatech-tech/MediaStormBench`

## 1. Introduction

Multimodal models are entering video production workflows. A team that produces content continuously needs models to take on specific tasks at every stage, from pre-production planning, on-set shooting and footage ingest to editing, color grading and delivery; yet whether a model can actually be integrated into the production pipeline depends on its reliability on that task. Most existing multimodal benchmarks are designed around general visual understanding and academic reasoning and rarely draw on real production work, so their scores cannot answer this question directly.

We therefore build MediaStormBench. MediaStorm is a production company that has long published original content on video platforms, and we turn individual steps of its day-to-day production workflow into

∗Equal contribution †Project Lead

![Figure 1](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/figure-01.png)

***Figure 1:** A real benchmark item. **Left:** three frames of a Log clip without metadata. **Top right:** the 12 official curves; the ground truth is RED Log3G10. **Middle right:** the luma waveform of the middle frame, with the frame median 429 dashed, and the 12 curves on the same 10-bit code-value axis. Under these curves an 18% gray card falls anywhere between code values 285 and 500, and the median 429 decodes to scene light up to 3.2 stops apart. **Bottom right:** the frame decoded correctly as Log3G10 and wrongly as S-Log3.*

standardized evaluation subsets. This paper releases its first subset, CameraLogBench, which stems from a recurring, thorny problem in media management and color grading: determining which Log curve was used to shoot a clip without metadata.

Identifying a camera’s Log encoding is a prerequisite for color restoration and multi-camera matching in professional post-production. To preserve a wide scene dynamic range, cinema cameras, drones, mirrorless cameras and phones compress scene light with a vendor-published logarithmic transfer curve paired with a wide gamut, such as Sony S-Log3 (Sony Corporation, 2014) and ARRI LogC3 (ARRI, 2017). Unconverted Log footage looks gray and washed out (Figure 1, left), and post-production starts by applying the inverse of the curve. When the wrong curve is applied, the software raises no error, yet the tones and colors of the entire clip are systematically distorted (Figure 1, bottom right). The real frame in Figure 1 has a median 10-bit code value of 429: decoded as Apple Log it lies 0.9 stops below a standard gray card, whereas decoded as ARRI LogC4 it lies 2.3 stops above—a 3.2-stop (about 9×) discrepancy in scene light. Real productions also routinely mix brands: each of the 12 productions we collected mixes 2 to 4 curves, and a single misidentified camera leaves its shots impossible to align with the others.

The curve in use, however, is recorded only in file metadata, which is easily lost during proxy transcoding, rewrapping and hand-offs between teams. Editing and grading software relies on this metadata to match the color space: the Premiere Pro documentation notes that transcoded files often have to be tagged by hand (Adobe Inc., 2026) and that footage whose metadata cannot be read is treated as Rec.709 (Adobe Inc., 2025). Faced with gray footage whose metadata is gone, a colorist watches the waveform scope, looks for near-neutral regions and tries the candidate curves one by one, which is slow and relies on experience. Labeling a long-accumulated archive of untagged footage calls for a method that identifies the Log curve from the image alone.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

This paper asks whether multimodal models can recognize a camera’s Log curve from frames without metadata. The task poses two difficulties. First, the candidate curves cluster tightly in code-value space: of the 12 official curves we consider, 9 map black to the adjacent code values 94 and 95, and 7 map an 18% gray card into the narrow range from 392 to 420. Second, the exposure of a shot is unknown: global brightness alone cannot distinguish switching the curve from shifting exposure by a stop. The answer therefore depends not on which objects the frame shows but on the fine distribution of the pixel code values. Existing multimodal benchmarks focus on high-level semantic understanding and subject reasoning (Goyal et al., 2017, Liu et al., 2024, Yue et al., 2024), on the estimation of capture parameters (Fang and Chen, 2025) or on the perception of apparent color (Liang et al., 2025); none tests whether a model can discriminate a camera’s opto-electronic encoding from low-level pixel statistics.

The core of CameraLogBench is 330 professionally shot clips without metadata that cover all 12 official curves, recorded with 20 camera bodies in total across 12 productions and one dedicated shoot. Three frames of each clip are given to the model, and we jointly evaluate curve identification, camera-brand identification and a probe with the correct option removed, to tell whether a model is verifying pixels or guessing from priors. Because each candidate curve is strictly defined by a published vendor formula, we further derive four controls from a single implementation of these formulas: “not Log” negatives produced by grading, synthetic frames in which the scene is fixed and only the curve changes, specification digests that the model can consult in context, and an analytic formula baseline that needs no training.

An evaluation of 11 mainstream multimodal models yields three findings. First, identification on real footage is far from solved: without reference material the best accuracy is only 0.20, while answering D-Log, the most frequent curve, for every item already scores 0.16, and 7 of the 11 models fall below this baseline. Second, models rely on scene and brand shortcuts: once the correct option is removed they almost never abstain and instead switch to another curve, most often a similar encoding of the same brand. Third, supplying the vendor specification lifts strong models to 0.82 on calibrated charts yet hardly improves natural images that lack a photometric reference, which exposes a gap between reading a specification and measuring pixels.

Our contributions are as follows:

1. **The first subset of MediaStormBench and a new task**: formalizing the practical post-production need to determine the Log curve of footage as camera Log curve identification without metadata, with 330 professionally shot clips covering 12 official curves and 20 camera bodies. 2. **Four controls derived from vendor formulas**, together with two baselines, which separate content priors from photometric measurement. 3. **A diagnosis of 11 multimodal models**, which reveals their bottleneck on real footage, their scene and brand shortcuts, and the gap between calibrated charts and natural images.

## 2. Related Work

**Encoding identification and camera provenance.** Editing and grading software identifies color spaces from file metadata (Adobe Inc., 2026, 2025). The assistant tool Eddie samples pixels to decide whether untagged footage is Log, but still takes the specific curve from residual metadata or from the camera brand (Eddie AI, 2026). Pearlstein et al. (2019) train a network on about 2.5 million images to distinguish BT.601 from BT.709, a binary classification. Camera source identification in image forensics distinguishes device models by in-camera traces such as sensor noise (Gloe and Böhme, 2010, Hosler et al., 2019, Cozzolino et al., 2019), not encoding curves: one body can record different curves, and bodies of different brands can record the same curve (Section 3.2). LumiGrade (Guo et al., 2026) evaluates Log video grading but takes the input

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

encoding as given; we examine the step that precedes it.

**Benchmarks with ground truth defined by programs or formulas.** CLEVR (Johnson et al., 2017), DynaMath (Zou et al., 2025) and PRiSM (Imani et al., 2025) use programs to generate images and verifiable answers, but their test images are synthetic renderings or programmatically drawn charts. DoRF (Grossberg and Nayar, 2003) collects 201 response curves of film, sensors and digital cameras, from which later work regresses a continuous response function for a single image (Li and Peers, 2017, Liu et al., 2020). In our setting the formulas are the vendor standards that cameras actually execute, the main test object is real footage, and the task is exact discrimination among official curves that lie very close in code value; the same implementation of the formulas also yields the synthetic images, the training-free baseline and the specification reference.

**Quantitative visual ability of multimodal models.** General multimodal benchmarks emphasize high-level semantic understanding and subject reasoning (Goyal et al., 2017, Liu et al., 2024, Yue et al., 2024), and ChartQA (Masry et al., 2022) examines reading values from statistical charts. Closer to ours are CameraBench (Fang and Chen, 2025), which estimates the capture parameters of photographs, SNAP (Kotseruba and Tsotsos, 2025), which measures how camera settings affect recognition, PhotoBench (Qi et al., 2025), which tests photographic critique, ColorBench (Liang et al., 2025), which evaluates color perception and reasoning, and QuantiPhy (Li et al., 2026), which shows that estimates of physical quantities in video depend heavily on priors. Their evidence still rests on visible scene semantics or geometric content, whereas in our task the answer depends on the distribution of low-level pixel code values, and the probe and the re-encoding control separate pixel measurement from guessing from priors (Table 1).

## 3. CameraLogBench

CameraLogBench takes real clips without metadata as its main test and uses four controls derived from vendor formulas to dissect the performance on them (Figure 2 and Table 2).

### 3.1. Task definition

The benchmark attaches three questions to every clip. A real item shows three frames of one clip without metadata, taken at 1/4, 1/2 and 3/4 of its duration and sent together as separate images in temporal order; a synthetic item is a single still frame.

- **Curve identification, 17 options.** The options are 15 “curve / gamut” encodings plus “not a Log encoding” and “cannot be determined” (Appendix G). Fourteen of the encodings are built on the 12 official curves with a published vendor formula (Appendix A); the remaining one, D-Log M, a common encoding of DJI consumer models, has no published formula and is never the ground truth. The model outputs the evidence it observed, its top two candidates and a final choice.

- **Brand identification, 11 options.** The options are 10 camera brands plus “cannot be determined”. Since a body of one brand can record the curve of another vendor (Section 3.2), this question separates device recognition from curve recognition.

- **Probe, 16 options.** The frames and the prompt are unchanged and only the correct encoding is removed from the options, so the correct answer is always “cannot be determined”; a model that switches to another curve exposes guessing from priors.

![Table 1](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-01.png)

***Table 1:** Comparison with related visual benchmarks. *Answer source*: how the ground truth is obtained. *Synth.* / *Real*: program-generated or real test images. *Anti-guess.*: paired perturbations or probes that test guessing from priors. ✓yes, △partly, ✗no.*

Benchmark Task Answer source Synth. Real Anti-guess. Scale

✗ ✓ ✗ MMMU (Yue et al., 2024) College-level Human 11.5k questions QA

✗ ✓ ✗ ChartQA (Masry et al., 2022) Chart reading Human + 32.7k questions model

✓ ✗ △ 100k images, ∼1M Program QA

CLEVR (Johnson et al., 2017) Synthetic scene reasoning

✓ ✗ ✓ 501 × 10 questions DynaMath (Zou et al., 2025) Parametric Program visual math

QuantiPhy (Li et al., 2026) Physical quantities, video

Program, measured, human

✓ ✓ ✓ 3.3k questions

✗ ✓ ✗ CameraBench (Fang and Chen, 2025) Photo capture Camera 100 photos parameters metadata

△ ✓ ✓ Human + 1,448 inst. (5.8k+ program QA)

ColorBench (Liang et al., 2025) Color perception, reasoning

✗ ✓ ✗ LumiGrade (Guo et al., 2026) Log video Metrics + user 100+ clips grading ratings

✗ ✓ ✗ \>14k images, 73 Dresden (Gloe and Böhme, 2010) Camera model Capture device forensics devices

CameraLogBench (ours) Log curve Records + identification vendor formulas

### 3.2. Real footage

✓ ✓ ✓ 330 real clips + controls

**Collection and label sources.** The real set contains 330 ungraded Log clips recorded with 20 camera bodies and covers all 12 official curves (Table 2, Figure 3a). Of these, 170 come from 12 real productions and cover D-Log (DJI, 2022), Log3G10 (RED Digital Cinema, 2017), S-Log3 (Sony Corporation, 2014), N-Log (Nikon Corporation, 2018), Film Gen5 (Blackmagic Design, 2021) and KineLOG3 (Kinefinity, 2025). The other 160 come from one dedicated shoot and cover LogC3 (ARRI, 2017) and LogC4 (ARRI, 2025), C-Log2 and C-Log3 (Canon USA, Inc., 2018), Apple Log (Apple Inc., 2023) and Apple Log 2 (Apple Inc., 2025), and F-Log2 C (FUJIFILM Corporation, 2024). All clips are 3840×2160 10-bit ProRes video with durations between 0.67 and 52.4 s (Figure 3b); the model receives only the extracted frames, which carry no metadata. Production labels are taken from the project records and cross-checked against the header or the sidecar file of the original recording, and the labels of the dedicated shoot are read from the in-camera settings stored in the original files.

**A subset that decouples brand and curve.** In ordinary shooting brand and curve are tightly bound, but the productions naturally contain a decoupled subset: Nikon bodies record 35 clips of RED Log3G10 internally as R3D, 17 from the ZR and 18 from the Z8, while the Z8 and Z6 III record another 12 clips in Nikon’s own N-Log. This allows a direct test on real footage of whether a model recognizes the curve or the brand.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

*Real clips are the test, formulas give the controls*

![Figure 2](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/figure-02.png)

***Figure 2:** Evaluation pipeline and controls of CameraLogBench. **Top row:** three frames of a real clip without metadata are paired with curve identification (17 options), brand identification (11 options) and a probe with the correct option removed (16 options), and given to multimodal models under several prompt tiers; the formula baseline is scored on the same items. **Bottom row:** the four controls derived from the published curve formulas, with arrows marking where each enters the pipeline: graded negatives, synthetic frames, specification digests and the formula baseline (Section 3.3).*

**Code-value distribution.** In real shooting, framing and exposure vary freely, and a frame cannot be assumed to sit near 18% gray. The frame-median code values of the clips scatter widely around the 18% gray level of their curve and overlap heavily across curves (Figure 3c); for D-Log, whose 18% gray lies at 408, the medians span 186 to 665. The darkest region of every clip sits at or—in most clips—well above the curve’s black floor (Figure 3d), leaving natural frames without a true-black reference.

**Real charts.** To measure identification when the frame contains a known photometric reference, we additionally shot 30 frames of standard color charts with 10 camera bodies, covering 12 encodings (Table 2).

### 3.3. Controls and baselines derived from vendor formulas

Accuracy on real footage alone cannot tell whether a model has grasped the photometric regularities or relies on scene preferences. We implement all 12 published specifications in a single formula code base (Appendix A) and derive from it four controls and two baselines (Figure 2, bottom row).

**Graded clips.** To test whether a model can tell unconverted Log footage from restored footage, we take all 5 clips of KineLOG3 and 6 clips of each of the other 12 real encodings, decode them to Rec.709 with the official inverse functions and grade them: 38 with a standard conversion, 26 with a creative look and 13 with lowered contrast that imitates Log footage. These 77 negatives, whose ground truth is “not Log”, share their content with the original clips, so the subject matter does not reveal whether a clip has been graded.

**Synthetic frames.** In the real set, different curves are shot with different bodies in different scenes. To remove this bias we forward-encode linear HDR images, whose pixel values are proportional to scene light, with the official formulas: the mean luminance is aligned to 18% gray, the image is converted to the gamut paired with the target curve, and the formula maps it to code values. There are three sets, with examples in

![Table 2](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-02.png)

***Table 2:** Dataset composition and the gamut paired with each curve. The real set has 330 Log clips and 77 graded negatives. The camera bodies that recorded the clips are shown in Figure 3a, and the 30 real chart frames are detailed in Appendix C (Table 7).∗Apple Log 2 and Apple Log share the same transfer curve but are paired with different gamuts; Fujifilm F-Log2 C retains the F-Log2 transfer curve and pairs it with the wider F-Gamut C, so the 12 official curves correspond to the 13 real encodings in the table.*

Real Synthetic

Curve Gamut Clips Charts Scenes Charts

Apple Log∗ Rec.2020 Apple Log 2∗ Apple Wide Gamut – ARRI LogC3 ARRI Wide Gamut 3 ARRI LogC4 ARRI Wide Gamut 4 Blackmagic Film Gen5 Blackmagic Wide Gamut Canon C-Log2 Cinema Gamut – Canon C-Log3 Cinema Gamut DJI D-Log D-Gamut Fujifilm F-Log2 C∗ F-Gamut C Kinefinity KineLOG3 Kinefinity Wide Gamut – Nikon N-Log Rec.2020 RED Log3G10 REDWideGamutRGB Sony S-Log3 S-Gamut3.Cine

Not Log – –

## Total

Appendix C (Figure 4). (1) The *synthetic natural-scene set* takes 100 public HDR scenes: 76 photographs from the HDR Photographic Survey (Fairchild, 2007) and 24 panoramas from Poly Haven (Poly Haven, 2026); for each of 11 official curves we encode 50 distinct scenes from this pool, and 50 non-Log controls bring the total to 600 frames. (2) The *synthetic chart set* contains 50 programmatically drawn frames with a gray card, a 24-patch color chart, a gray ramp, and pure-black and clipped patches, covering all 14 encodings with a published formula. (3) The *re-encoding set* inverts 6 real frames and re-encodes each with 11 curves and 2 non-Log versions, 78 frames in total; it keeps real sensor noise and tests whether predictions follow the underlying encoding.

**Specification digests.** To distinguish a lack of parametric knowledge from a lack of measurement ability, we export two tiers of English reference from the same implementation (Appendix G). The *spec* tier lists the formulas, the anchor code values and the gamut chromaticity coordinates; the *spec + guide* tier adds a six-step measurement guide that covers the shadow floor, neutral references, highlight clipping plateaus and gamut checks on highly saturated colors.

**Two baselines without a large model.** Two reference baselines quantify the signal carried by the pixels themselves; see Section 3.4 for their implementation. The *formula baseline* is an analytic program with no learned parameters: it assumes each candidate curve in turn, decodes the frame back to scene light and chromaticity, discards the curves that violate physical constraints (shadows below 154, for instance, rule out Apple Log, whose black sits at 154), and selects among the rest the one whose inferred exposure is closest to standard middle gray. The *small classifier* is a lightweight two-branch convolutional network trained only on formula-synthesized images, which tests whether purely synthetic supervision generalizes to real footage.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

**(a) Clips per curve and camera body**

## (b) Clip length, seconds

![Figure 3](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/figure-03.png)

***Figure 3:** Statistics of the 330 real Log clips. **(a)** Clips per encoding (inner ring) and per recording body (outer ring). **(b)** Clip duration (median 6.2 s). **(c)** Frame-median code value of each clip (dots) and the 18% gray level of its curve (vertical line). **(d)** Darkest region of each clip (dots) and the black level of its curve (vertical line). Code values are 10-bit.*

### 3.4. Formula baseline and small classifier

**Formula baseline.** The formula baseline is an analytic program with no learned parameters that decides on each natural image in three steps. The first step is statistical measurement: the frame is divided into local blocks of 24×24 pixels whose means smooth single-pixel noise, and the program extracts the code values of the darkest and the brightest block in the frame and detects whether the highlights contain a clipping plateau, formed by many pixels piling up at one code value. The second step is screening by physical constraints: assuming each candidate curve in turn, the program decodes the blocks back to scene-linear light with its inverse function, converts them to chromaticity with the matrix of the paired gamut, and checks three constraints. The darkest part of the frame must not lie significantly below the theoretical black level of the curve, no negative light may appear after decoding, and the converted chromaticities must not fall outside the visible spectral locus; a candidate that violates any of the three is discarded. The third step ranks the surviving candidates by exposure plausibility: the closer the log-average luminance of the decoded frame is to 18% gray, the higher the score. In addition, the white papers of LogC3 and D-Log give highlight clipping code values that vary with sensitivity, and an observed highlight plateau that matches one of them earns a bonus. The candidate with the highest combined score is the first prediction and the runner-up is the second candidate.

On calibrated chart items, the formula baseline uses a version with known patch positions. The program directly reads the mean code values of the gray card, each step of the gray ramp and 8 standard color patches. For each candidate curve, it first fits a global exposure offset on the gray series that minimizes the RMS residual between the code values the curve predicts and the measured ones, and records this residual; it then

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

decodes the color patches to chromaticity with the curve and its paired gamut and computes their deviation from the standard chromaticities. Both errors are independent of the shooting exposure. A candidate for which either error exceeds about three times its tolerance is discarded, and if all candidates are discarded the program outputs “not Log”.

For the real charts, the patch positions are located automatically by a ColorChecker detector and checked frame by frame. Reflecting the physical imaging process of real cameras, the real-capture measurement model has three settings: the reference values of the patches are the measured spectral data published by X-Rite; the gray-ramp fit jointly estimates the shadow lift caused by stray light inside the lens; and the chromaticity tolerance is set to 0.01, the level of the color-reproduction error of real cameras, against 0.005 for the synthetic charts. This baseline answers 28 of the 30 real chart frames correctly and fails only on D-Log and Log3G10, which have one frame each in the set.

**Small classifier.** The small classifier measures how supervision synthesized purely from the formulas generalizes to real footage. The model has two branches. The first is a ResNet-18 trained from scratch, whose input is the tensor of raw code values of the 384×216 frame after area-averaging to half its size, without ImageNet mean and variance normalization so that the absolute code values are preserved. The second computes 256-bin code-value histograms of all pixels in four channels, R, G, B and luma, and extracts a 128-dimensional feature with a two-layer fully connected network. The two features are concatenated and fed to a linear classification head that outputs 13 classes: the 12 encodings covered by the synthetic set and “not Log”.

All training samples are synthesized online. Each sample is a frame with an ordinary field of view, obtained by perspective projection from a linear HDR panorama with a random heading, pitch and field of view; with a probability of 35%, a local region of another scene is pasted in to break the association with scene semantics. Random perturbations of contrast, saturation, exposure and white balance are then applied, simulated highlight clipping, shot and read noise and lens flare are added, and finally a randomly drawn official curve encodes the result with its formula, followed by quantization to 8 bits; the “not Log” class instead receives a random color restoration and creative grade. The training set consists of 729 panoramas from Poly Haven (Poly Haven, 2026) and the validation set of 80 panoramas held out by shooting location, and no panorama from the same location as the synthetic test set is used for training. The network is trained with the AdamW optimizer at a peak learning rate of 10−3with a one-cycle schedule and a batch size of 64 for 16,000 steps; on real clips the output probabilities of the three frames are averaged. The curve-identification accuracy of the classifier falls step by step as the test distribution moves away from the training domain: 0.46 on the held-out validation panoramas, 0.26 on the synthetic natural-scene set (Table 5) and 0.14 on the 330 real clips (Table 3). With more training panoramas or four times as many training steps, the accuracy on real footage stays at 0.14–0.15.

### 3.5. Evaluation protocol

Each frame is downscaled by area averaging to 1920×1080 and stored as an 8-bit lossless image, with no tone or color-space conversion; Appendix B compares it per pixel with the 10-bit original. Prompts come in four tiers that share the question and the options (Appendix G, Table 12). *Text only* hides the images and checks whether the wording introduces a bias; *frames only* measures what a model reaches from its internal knowledge; *frames + spec* and *frames + spec + guide* add the two specification digests of Section 3.3. We evaluate real items on all tiers except *frames + spec*, and synthetic items on the three visual tiers; each item is asked once under each of two option orders, and an output with no valid option counts as wrong.

We report four metrics: *accuracy* over all calls; the *top-2 hit rate*, the share of calls whose top two candidates

![Table 3](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-03.png)

***Table 3:** Main results on real footage. The first six columns report curve identification on the 330 Log clips under two prompt tiers: accuracy (Acc.), top-2 hit rate (Top-2) and the per-curve average over the 13 real encodings (Avg.). Brand and Not Log use frames only: brand accuracy on the 330 Log clips and the detection rate on the 77 graded negatives. Bold marks the best multimodal model in each column.*

Frames only Frames + spec + guide

Acc. ↑ Top-2 ↑ Avg. ↑ Acc. ↑ Top-2 ↑ Avg. ↑ Brand ↑ Not Log ↑ Method / model

Random guess 0.06 0.12 0.06 0.06 0.12 0.06 0.09 0.06 Always D-Log 0.16 – 0.08 0.16 – 0.08 0.16 – Formula baseline 0.09 0.25 0.09 0.09 0.25 0.09 – – Small classifier 0.14 0.30 0.15 – – – – 0.96

Claude Opus 5.5 0.13 0.30 0.09 0.17 0.30 0.12 0.53 **0.22** Claude Sonnet 5.5 0.15 0.23 0.12 0.16 0.25 0.11 0.21 0.66 GPT-6.1 Sol 0.14 0.28 0.09 0.25 0.15 0.94 **0.41** **0.18** GPT-6 Astra 0.14 0.27 0.08 0.17 0.14 **0.27** **0.41** **0.97** Gemini 3.1 Pro 0.19 0.27 0.14 0.14 0.24 0.12 0.22 **0.22** Gemini 3.8 Flash 0.20 0.29 0.14 0.20 0.31 0.13 0.18 0.49 Qwen3.8-Max 0.06 0.19 0.05 0.05 0.19 0.07 0.20 0.87 Qwen3.8-Flash 0.14 0.24 0.10 0.16 0.28 0.12 0.19 0.38 Kimi K3.1 Pro 0.20 0.28 0.13 0.20 0.26 0.14 0.19 0.61 Kimi K3 0.18 0.27 0.12 0.16 0.25 0.12 0.21 0.42 DeepSeek-V4.1-Flash 0.15 0.25 0.10 0.18 0.31 0.14 0.20 0.60 Gemini 4 Carbon – – – – 0.90 **0.26** **0.33** **0.17** Qwen4-Max 0.19 0.28 0.13 – – – – 0.80

contain the ground truth; the *per-curve average*, the unweighted mean of the per-encoding accuracies, which removes the effect of class sizes; and the *abstention rate*, the share of probe items answered “cannot be determined”. Ablations on bit depth, file format and the number of frames are given in Appendix F.

## 4. Experiments

### 4.1. Setup

We evaluate 13 mainstream multimodal models: Claude Opus 5.5 (Anthropic, 2026a), Claude Sonnet 5.5 (Anthropic, 2026b), GPT-6.1 Sol (OpenAI, 2026a), GPT-6 Astra (OpenAI, 2026b), Gemini 3.1 Pro (Google DeepMind, 2026a), Gemini 3.8 Flash (Google DeepMind, 2026b), Qwen3.8-Max (Alibaba Cloud, 2026b), Qwen3.8-Flash (Alibaba Cloud, 2026a), Kimi K3.1 Pro (Moonshot AI, 2026), Kimi K3 (Kimi Team, 2026), DeepSeek-V4.1-Flash (DeepSeek, 2026), Gemini 4 Carbon (Google DeepMind, 2026c) and Qwen4-Max (Alibaba Cloud, 2026c). All models receive the same images and prompts, with reasoning effort uniformly set to high and the output limit set to 32k tokens.

We compare against four baselines. *Random guess* picks uniformly among the options. *Always D-Log* answers D-Log, the curve with the most real samples, for every item and gives the score obtainable from class imbalance alone. The *formula baseline* and the *small classifier* of Section 3.3 never output “cannot be determined” and take no part in the probe.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

### 4.2. Main results on real footage

Table 3 shows that current models are still far from usable on real footage. In the text-only control, every model chooses “cannot be determined” in 99–100% of its calls, so the question and the options offer no shortcut. With frames only, the curve accuracy of the 11 models lies between 0.06 and 0.20. Always answering D-Log, which accounts for 54 of the 330 clips, scores 0.16; the best models, Gemini 3.8 Flash and Kimi K3.1 Pro, exceed it by only 4 percentage points, and 7 of the 11 models fall below it. Under the per-curve average, always answering D-Log scores 1/13 ≈0.08 and the models score 0.05 to 0.14. Brand identification likewise stays near the frequency baseline: the models score 0.14 to 0.22, while always answering DJI scores 0.16. With the specification digest and the measurement guide, only GPT-6 Astra (0.27) and GPT-6.1 Sol (0.25) improve markedly, by 13 and 11 percentage points; the other 9 models change by between −0.05 and +0.04.

**Answer preferences and abstention.** The output distributions (Appendix E, Table 8) reveal strong frequency priors. With frames only, 10 of the 11 models predict S-Log3 most often, in 27–60% of their outputs, although this curve makes up only 9% of the real set; only Claude Sonnet 5.5 predicts ARRI LogC3 most often, in 39% of its outputs. GPT-6 Astra and GPT-6.1 Sol instead choose “cannot be determined” in 46% and 32% of their calls; counting only non-abstaining calls, their conditional accuracy reaches 0.26 and 0.21 (Appendix E, Table 8), above the best overall accuracy of 0.20. With the specification and the guide, their abstention drops to 6–7%, and they open a clear lead on less common curves such as Log3G10 and C-Log3.

**Per-encoding coverage and comparison with the baselines.** Correct predictions concentrate on a few common curves such as D-Log, S-Log3 and Apple Log, and accuracy on most other encodings is close to zero (Appendix E, Table 9); the best scores on LogC3 and LogC4 are 0.32 and 0.14. On the other 8 encodings, 188 clips in total, no model exceeds 0.11 on any single encoding, and none exceeds 0.03 on Apple Log 2 and F-Log2 C; on the 30 Apple Log 2 clips, the 11 models produce only 1 correct answer in total. With the specification and the guide, the two GPT models jump to 0.45 and 0.34 on Log3G10, where no other model exceeds 0.10, and also rise to 0.31 and 0.40 on C-Log3. The 77 graded negatives, in contrast, are detected reliably by strong models (GPT-6 Astra 0.97, GPT-6.1 Sol 0.94) and by the small classifier (0.96). The two baselines without a large model are equally hampered by the exposure and imaging variation of real scenes. The formula baseline takes a frame-average luminance at 18% gray as its default exposure; it reaches 0.71 on the synthetic natural-scene set generated under this setting (Section 4.4), but 0.09 on the real set, where exposure varies freely with the scene. The small classifier reaches only 0.14 on real footage: synthetic supervision teaches a network to tell whether footage has been graded, but not to tell curves apart across real noise and unknown exposure.

### 4.3. Why models fail

A correct answer on a real item may come from photometric measurement of the pixel code values, from guessing the brand from scene features such as an aerial viewpoint, or from falling back on a frequent encoding name; four diagnostics separate these.

**Probe.** Once the correct curve is removed from the options, a model that answers by verifying pixels should choose “cannot be determined”. With frames only, however, the abstention rate of every model except GPT-6 Astra (0.46) and GPT-6.1 Sol (0.33) is at most 0.03 (Table 4). With the specification, the abstention rate of the GPT models falls to 0.07–0.12, and the highest, Qwen3.8-Flash, reaches only 0.17. Even on items answered correctly in the regular curve question, the GPT models switch to an incorrect curve on 80–83% of the probes, and the other 9 models on 95–100%; for all 11 models the most frequent destination is D-Log M, of the same brand as D-Log. Most of the earlier correct answers were therefore prior guesses made by association with the scene and the brand.

![Table 4](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-04.png)

***Table 4:** Probe and re-encoding diagnostics. *Abstention*: abstention rate on the probe items of the 330 real clips. *Switch*: share of the calls answered correctly on the regular curve question that switch to an incorrect curve on the probe. *Re-encoding*: accuracy and same-answer share on the 66 re-encoded Log images. Switch and Re-encoding use frames only; + guide denotes the specification with the measurement guide. Bold marks the best multimodal model.*

Abstention ↑ Re-encoding

Frames + guide Switch ↓Acc. ↑Same ↓ Method / model

Formula baseline – – – 0.17 0.52 Small classifier – – – 0.45 0.36

Claude Opus 5.5 0.00 0.00 100% 0.05 0.74 Claude Sonnet 5.5 0.00 0.00 100% 0.08 0.68 GPT-6.1 Sol 0.33 0.07 83% 0.03 0.80 GPT-6 Astra 0.12 0.02 0.89 **0.46** **80%** Gemini 3.1 Pro 0.00 0.00 100% 0.06 0.67 Gemini 3.8 Flash 0.00 0.00 100% 0.08 0.73 Qwen3.8-Max 0.00 0.00 95% 0.03 0.61 Qwen3.8-Flash 0.03 97% 0.07 **0.17** **0.55** Kimi K3.1 Pro 0.00 0.00 100% 0.08 0.68 Kimi K3 0.00 0.00 99% 0.07 0.64 DeepSeek-V4.1-Flash 0.01 0.01 100% 0.08 0.58 Gemini 4 Carbon – – – 0.86 **0.14** Qwen4-Max – – – 0.08 0.83

**Similar encodings of the same brand.** The per-brand statistics (Appendix E, Table 10) reveal two mechanisms. The first is confusing the encoding after recognizing the brand: on the 54 real D-Log clips with frames only, the 11 models combined recognize the DJI brand at a rate of 0.71, yet 15% of their answers select the higher-contrast D-Log M, with Qwen3.8-Max, Claude Opus 5.5 and Qwen3.8-Flash reaching 59%, 35% and 30%, respectively. The second is drifting toward a more familiar, older encoding when the brand is not recognized: apart from DJI (0.71) and Sony (0.58), the pooled recognition rate of each of the other 8 brands is at most 0.07. On Apple Log 2, where the brand recognition rate is only 0.02, the models are almost never correct, yet 17% of their answers select the older Apple Log, with Claude Sonnet 5.5 reaching 43%; on LogC4, 8% likewise select the older LogC3, with Claude Sonnet 5.5 and Kimi K3 at 32% and 23%, respectively.

**The decoupled brand–curve subset.** On the 35 real RED Log3G10 clips shot on Nikon bodies (Appendix E, Table 10), the pooled curve accuracy of the 11 models is only 0.03 and the brand accuracy 0.01, with the highest single-model curve accuracy at 0.13 for Claude Opus 5.5; predictions fall back on the common S-Log3 and LogC3, at 35% and 32%, respectively. Once strong scene cues such as aerial footage are gone, the models revert to the frequency prior over encodings.

**Re-encoding.** Inverting one real frame and re-encoding it with the 11 official curves yields 11 versions with identical content and different ground truths. The *same-answer share* is the share of these 11 versions taken by the most frequent prediction: 1/11 ≈0.09 when all are answered correctly and 1 when the model repeats the same answer across all encodings, so a lower value indicates that the predictions follow the pixel code values. The formula baseline and the small classifier reach accuracies of 0.17 and 0.45 with same-answer shares of 0.52 and 0.36 (Table 4). The 11 multimodal models reach only 0.02–0.08 with shares of 0.55–0.89; the high share of the GPT models mainly stems from their answering “cannot be determined” in about 70–80% of the calls.

![Table 5](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-05.png)

***Table 5:** Effect of a photometric reference and of the specification digest. Curve-identification accuracy on the 50 synthetic charts, the 30 real charts and the 550 synthetic natural-scene Log images, 50 per curve, under three prompt tiers; “+ guide” denotes the specification plus the measurement guide. Bold marks the best multimodal model in each column.*

Synthetic charts ↑ Real charts, per-curve avg. ↑Synthetic natural scenes ↑

Method / model Frames + spec + guide Frames + spec + guide Frames + spec + guide

Formula baseline, known patches 1.00 0.83 – Formula baseline, blind – – 0.71 Small classifier 0.08 – 0.26

Claude Opus 5.5 0.42 0.47 0.42 0.04 0.13 0.13 0.11 0.13 0.12 Claude Sonnet 5.5 0.30 0.44 0.28 0.04 0.23 0.13 0.09 0.09 0.09 GPT-6.1 Sol 0.68 0.67 0.22 0.43 0.37 0.04 0.16 0.19 **0.46** GPT-6 Astra 0.39 0.03 0.15 0.17 **0.75** **0.82** **0.30** **0.46** **0.56** Gemini 3.1 Pro 0.14 0.19 0.21 0.21 0.11 0.08 0.12 0.10 0.11 Gemini 3.8 Flash 0.19 0.19 0.19 0.22 0.08 0.16 0.12 0.13 0.13 Qwen3.8-Max 0.05 0.05 0.05 0.02 0.00 0.00 0.06 0.05 0.06 Qwen3.8-Flash 0.09 0.15 0.18 0.03 0.13 0.14 0.08 0.11 0.08 Kimi K3.1 Pro 0.22 0.22 0.27 0.17 0.11 0.06 0.11 0.13 0.13 Kimi K3 0.15 0.14 0.19 0.08 0.07 0.02 0.11 0.10 0.09 DeepSeek-V4.1-Flash 0.08 0.12 0.10 0.05 0.19 0.16 0.10 0.11 0.11 Gemini 4 Carbon 0.19 0.26 0.34 0.27 0.31 0.29 **0.15** **0.18** **0.20** Qwen4-Max 0.05 0.09 0.13 0.13 0.04 0.06 0.08 0.08 0.08

### 4.4. The role of gray cards and specification digests

Table 5 disentangles two bottlenecks: lacking a photometric reference in the frame versus failing to apply the written specification.

**With a calibrated chart in the frame, the specification digest helps substantially.** On the synthetic chart set, the formula baseline that reads patches at known positions reaches 1.00. With frames only, the best models are GPT-6.1 Sol (0.46), Claude Opus 5.5 (0.42) and GPT-6 Astra (0.39). With the specification digest, GPT-6 Astra jumps to 0.75–0.82 and GPT-6.1 Sol to 0.67–0.68, and the two Claude models reach 0.44–0.47 with the specification alone. Frontier models can thus estimate the code values of the patches and reason against the parameter table.

**On real charts, only the GPT models benefit markedly from the specification.** Of the 30 real chart frames, LogC4 has 15, one per sensitivity setting, and the other encodings 1–2 each, so the real-chart columns report the per-curve average. Despite the color-reproduction error of real cameras, on-set lighting and sensor noise, the formula baseline that reads patches at known positions answers 28 of the 30 frames correctly, a per-curve average of 0.83: as long as the frame contains a reference of known reflectance and chromaticity, the pixels themselves suffice to discriminate most curves. With frames only, the best model, GPT-6 Astra, scores 0.30, and GPT-6.1 Sol, Gemini 3.8 Flash and Gemini 3.1 Pro score 0.21–0.22. With the specification digest, GPT-6 Astra improves to 0.46–0.56 and GPT-6.1 Sol to 0.37–0.43. None of the other 9 models exceeds 0.23, and Gemini 3.1 Pro and Kimi K3.1 Pro drop from 0.21 and 0.17 to 0.06–0.11 once the specification is introduced.

**Natural images without a reference show a pronounced specification–measurement gap.** In the synthetic natural-scene set, the frames for each curve are drawn from the same 100 scenes, so image semantics offer no shortcut; the set is generated with the frame-average luminance aligned to 18% gray, and the blind

![Table 6](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-06.png)

***Table 6:** Standalone models versus models paired with an agent harness (+ Harness). Each *Model* column reports the model’s highest-information prompt tier without tools (Tables 3 and 5); *+ Harness* reports the full-tool tier under the same metrics. Harnesses: Claude Code (Opus 5.5), Codex (GPT-6.1 Sol and GPT-6.2 Astra), Antigravity (Gemini models), Qwen Code (Qwen4-Max) and Kimi Code (Kimi K3.1 Pro). Bold marks the best multimodal model in each column.*

Real charts (Avg.) ↑Synth. scenes (Log) ↑Real footage (Log) ↑ Real Not Log ↑

Method / model Model + Harness Model + Harness Model + Harness Model + Harness

Formula baseline 0.83 0.71 0.09 –

Claude Opus 5.5 0.13 0.12 0.41 0.17 0.28 0.48 0.62 **1.00** GPT-6.1 Sol 0.92 0.19 0.31 0.25 0.22 0.96 **0.37** **0.95** GPT-6.2 Astra – 0.92 – – 0.28 – **0.42** **0.97** Gemini 3.1 Pro 0.08 0.45 0.11 – 0.14 0.14 0.44 0.51 Gemini 4 Hydrogen – 0.92 – – – 0.24 – 0.79 Gemini 4 Carbon 0.29 0.92 – 0.90 0.88 **0.20** **0.26** **0.31** Qwen4-Max 0.06 0.83 0.08 – 0.19 0.18 0.80 0.66 Kimi K3.1 Pro 0.06 0.83 0.13 – 0.20 0.18 0.64 0.43

formula baseline, which takes this as its default exposure, reaches 0.71. All multimodal models, however, score 0.03–0.12 with frames only, close to random guessing (0.06). With the specification digest, GPT-6.1 Sol rises to 0.16–0.19 and GPT-6 Astra to 0.15–0.17, and no other model gains more than 0.03, even though the measurement guide spells out checks that need no gray card, such as the shadow floor, highlight clipping plateaus and saturated-gamut checks. A written specification thus cannot replace a photometric anchor in the frame: understanding the specification does not yet translate into reliable pixel measurement.

### 4.5. Evaluating models with tools and agent harnesses

The results above show that models struggle to read pixel code values quantitatively on their own. To test whether external measurement and computation tools remove this bottleneck, we evaluate 8 mainstream models paired with their native agent harnesses inside an isolated offline container. Each container gives the agent access to the input frames, Python numerical libraries, the published vendor curve formulas and a utility that decodes any frame under candidate curves. On 5 of the models, we also run a restricted-tool control that keeps only basic image and numerical libraries (Appendix H).

**Tool gains follow three tiers: decisive with a reference, limited on real footage.** First, on real charts containing a known color checker (Table 6), tools eliminate pixel-reading error: apart from Gemini 3.1 Pro (0.45), the other 7 models jump from 0.06–0.37 without tools to 0.83–1.00, matching or exceeding the formula baseline that reads known patch locations (0.83). Second, on synthetic natural scenes without a reference, the 3 fully evaluated models rise from 0.12–0.19 to 0.31–0.42, yet stay well below the blind formula baseline (0.71): code execution reliably identifies the black-level family and highlight clipping, but still struggles to separate closely spaced curves inside the same family when exposure is unknown. Third, on real untagged clips, overall gains remain modest. Gemini 4 Carbon reaches the highest accuracy at 0.31 (up 5 percentage points from its frames-only score), Claude Opus 5.5 posts the largest gain (0.17 to 0.28), GPT-6.2 Astra ties it at 0.28, and Gemini 4 Hydrogen scores 0.24. In contrast, GPT-6.1 Sol (0.25 to 0.22), Qwen4-Max (0.19 to 0.18) and Kimi K3.1 Pro (0.20 to 0.18) finish slightly below their best standalone prompt tier. The restricted-tool control on 5 models exhibits the same three-tier pattern (Appendix H, Table 13).

**Solving strategies and test-time compute.** Inspecting all real-footage trajectories shows that although the

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

models hit a similar accuracy ceiling, they take very different routes and spend very different amounts of compute:

- **Combining visual inspection with numerical checks.** Claude Opus 5.5 and GPT-6.2 Astra routinely assemble input frames or candidate decoded previews into a single contact sheet for side-by-side comparison. GPT-6.2 Astra rarely opens individual raw frames directly (only 6% of clips) and instead writes scripts to build contact sheets, sample shadows and highlights and verify candidate formulas. The Gemini 4 models (Hydrogen and Carbon) take an exhaustive approach: they decode every candidate curve and inspect individual previews one by one (10.0–15.7 decoded previews per item on average), alongside nonlinear curve fitting and gamut-boundary checks. Under the same harness, however, Gemini 3.1 Pro never opens the original frames on 89% of real clips and never views a decoded preview on 95%, relying only on whole-frame histograms to estimate black levels; it finishes last on both real charts (0.45) and real footage (0.14), showing that code execution alone cannot replace visual inspection.

- **Uncertainty calibration and tool side effects.** When curves in the same black-level family lack a photometric anchor, the GPT models abstain far more often, choosing “cannot be determined” on 15–18% of real clips in the full-tool tier (33–38% in the restricted tier). Opus 5.5, Gemini 4 Carbon and Kimi K3.1 Pro almost never abstain (0%) and fall back on frequency priors when evidence is ambiguous—for instance, Opus 5.5 still predicts S-Log3 on 41% of real Log clips. Tools can also hurt specific subtasks: Qwen4-Max and Kimi K3.1 Pro execute frame inspection, decoding and local sampling cleanly, yet their detection rate on graded negatives drops sharply (Qwen4-Max from 0.80 to 0.66; Kimi K3.1 Pro from 0.64 to 0.43), because they frequently misread display-referred footage as a higher-contrast Log curve.

- **Interaction steps and test-time cost.** Per-item compute on real footage spans more than an order of magnitude: from Claude Opus 5.5 (mean 9.8 steps, 1.6 min, $0.25) and GPT-6.1 Sol (16.1 steps, 3.0 min, $0.18), through GPT-6.2 Astra (19.2 steps, 3.2 min, $0.68) as well as Qwen4-Max and Kimi K3.1 Pro (17–21 steps, 7–8 min, $0.30–$0.33), up to Gemini 4 Hydrogen (38.0 steps, 9.5 min, $1.08) and Carbon (37.6 steps, 29.1 min, $4.12, averaging about 105k output tokens per clip). Although Carbon costs 16× as much per item as Opus 5.5 and 6× as much as GPT-6.2 Astra, it leads them on real footage by only 3 percentage points (0.31 versus 0.28). Across all 8 models, incorrect clips systematically take more steps than correct ones—for example, 42.4 versus 30.9 steps for Carbon, 41.1 versus 32.0 for Hydrogen and 21.0 versus 16.6 for GPT-6.2 Astra—indicating that lengthening the reasoning and tool-calling chain cannot overcome the missing photometric reference.

**Side-by-side case comparison.** One real Sony S-Log3 clip of backlit snow and trees illustrates how these trajectories diverge on the same input. Opus 5.5 (9 steps, 1.2 min, $0.20) and GPT-6.2 Astra (15 steps, 1.7 min, $0.45) both reach the right answer quickly, the former via a decoded candidate grid and the latter via a three-frame contact sheet plus local shadow sampling. Gemini 4 Hydrogen (27 steps, 6.3 min, $0.74) inspects 12 individual decoded previews, narrows the clip to the 95-black family and abstains because the remaining curves cannot be separated reliably. Gemini 4 Carbon (36 steps, 33.9 min, $4.02) runs formula checks, chromaticity statistics, a full candidate contact sheet and frame-by-frame visual checks, yet still misclassifies the clip as DJI D-Log from the same family. Gemini 3.1 Pro (61 steps, 9.9 min, $1.43) performs no visual check at all, iterating through scripts for histograms, highlight plateaus and saturation before picking ARRI LogC3.

## 5. Conclusion

As the first publicly released subset of MediaStormBench, CameraLogBench examines whether multimodal models can identify a camera’s Log encoding from frames without metadata, combining 330 professionally

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

shot clips with controls and baselines derived from the published vendor formulas. Across 11 mainstream models, identification on real footage is far from solved: the best accuracy is only 0.20 with frames only and rises to 0.27 with the specification and the measurement guide, while always answering D-Log, the most frequent curve, already yields 0.16. Correct answers stem mainly from scene and brand priors: once the correct option is removed, the abstention rate of 9 models is at most 0.03, and 80–100% of the previously correct answers switch to an incorrect curve. The vendor specification lifts the best accuracy on synthetic charts from 0.46 to 0.82, but no model exceeds 0.19 on synthetic natural scenes without a reference. Pairing models with agent harnesses that provide code execution, pixel inspection and candidate curve decoding raises accuracy on real charts to 0.83–1.00, matching or surpassing the formula baseline, yet real untagged footage remains in the 0.14–0.31 range even when reasoning steps and test-time compute are scaled up by an order of magnitude.

**Limitations, scope and future directions.** First, in data and input format, the benchmark covers ungraded Log footage and uses 8-bit lossless frames, the standard input of multimodal model APIs; for 6 of the official curves, the real footage comes from a single dedicated shoot with a single camera body each. Subsequent work can extend the real footage to more productions and bodies, support native 10-bit input, and recover the original encoding of graded footage. More importantly, CameraLogBench is not intended to rank generalpurpose multimodal models against one another. Even when frontier models are given full code execution and image-analysis tools and spend an order of magnitude more test-time compute, accuracy on real footage without a reference stays far below production needs. The gap is therefore not a matter of general reasoning strength, but a mismatch between current general multimodal pipelines and low-level post-production requirements. By releasing this benchmark, we aim to put a concrete pain point from video editing and color grading in front of the community and encourage targeted solutions—such as visual representations built for native high-bit signals, toolchains tied directly to grading software (for example, scopes and color-space transforms inside DaVinci Resolve) and broader research on film and video production workflows. Along this line, later subsets of MediaStormBench will continue to draw on other practical problems across the production pipeline.

## References

https:

Adobe Inc. Auto detect log camera formats and raw media in Premiere Pro. //web.archive.org/web/20260210164247/https://helpx.adobe.com/uk/premiere-pro/ `using/auto-detection-of-log-camera-formats-and-raw-media.html`, 2025. Adobe Premiere Pro User Guide, archived 10 Feb 2026.

`https://helpx.adobe.com/premiere/desktop/`

Adobe Inc. Color management options. correct-color/set-up-color-management/color-management-options.html, 2026. Adobe Premiere User Guide.

`https://www.alibabacloud.com/help/en/`

Alibaba Cloud. Qwen3.8-Flash model info. model-studio/qwen3-8-flash, 2026a. Alibaba Cloud Model Studio documentation.

`https://www.alibabacloud.com/help/en/`

Alibaba Cloud. Qwen3.8-Max model info. model-studio/qwen3-8-max, 2026b. Alibaba Cloud Model Studio documentation.

Alibaba Cloud. Qwen4-Max model info. `https://www.alibabacloud.com/help/en/model-studio/` qwen4-max, 2026c. Alibaba Cloud Model Studio documentation.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

Anthropic. Introducing Claude Opus 5.5. `https://www.anthropic.com/news/claude-opus-5-5`, 2026a.

Anthropic. Introducing Claude Sonnet 5.5. `https://www.anthropic.com/news/claude-sonnet-5-5`, 2026b.

Apple Inc. Apple Log profile white paper. `https://download.developer.apple.com/Developer_` `Tools/Apple_Log_profile/Apple_Log_Profile_White_Paper.pdf`, 2023.

Apple Inc. Apple Log 2 white paper. `https://developer.apple.com/download/all/?q=Apple%` 20Log%202, 2025.

`https://www.arri.com/resource/blob/31918/`

ARRI. ALEXA Log C curve – usage in VFX. `66f56e6abb6e5b6553929edf9aa7483e/2017-03-alexa-logc-curve-in-vfx-data.pdf`, 2017.

ARRI. ARRI LogC4 logarithmic color space specification. `https://www.arri.com/resource/blob/` `278790/bea879ac0d041a925bed27a096ab3ec2/2022-05-arri-logc4-specification-data.` pdf, 2025.

Blackmagic Design. Blackmagic Generation 5 Color Science technical reference. Distributed with the Blackmagic RAW SDK; listed in the Blackmagic RAW Player 2.1 release notes. `https://www.` `blackmagicdesign.com/support/content/readme/ea11ce9660c642879612f363ca387c7f`, 2021.

Canon USA, Inc. Canon Log gamma curves: Description of the Canon Log, Canon Log 2 and Canon Log 3 gamma curves. `https://www.usa.canon.com/content/dam/canon-assets/white-papers/` `pro/white-paper-canon-log-gamma-curves.pdf`, 2018.

Davide Cozzolino, Giovanni Poggi, and Luisa Verdoliva. Extracting camera-based fingerprints for video forensics. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition* *Workshops*, pages 130–137, 2019. URL `https://openaccess.thecvf.com/content_CVPRW_2019/` `html/Media_Forensics/Verdoliva_Extracting_camera-based_fingerprints_for_video_` forensics\_CVPRW\_2019\_paper.html.

DeepSeek. DeepSeek-V4.1-Flash: Smarter, faster, more efficient. `https://api-docs.deepseek.com/` `news/news260910/`, 2026.

DJI. White paper on D-Log and D-Gamut of DJI cinema color system: DJI Zenmuse X9 6K & 8K. https: //dl.djicdn.com/downloads/DJI\_Ronin\_4D/X9\_D\_Log\_D\_Gamut\_Whitepaper.pdf, 2022.

`https://www.heyeddie.ai/help/`

Eddie AI. Log footage, LUTs and Rec.709 conversion. log-footage-luts-and-rec709, 2026.

Mark D. Fairchild. The HDR photographic survey. In *Color and Imaging Conference*, volume 15, pages 233–238. Society for Imaging Science and Technology, 2007. doi: 10.2352/CIC.2007.15.1.art00044.

I-Sheng Fang and Jun-Cheng Chen. CameraBench: Benchmarking visual reasoning in MLLMs via photography. *arXiv preprint arXiv:2504.10090*, 2025. doi: 10.48550/arXiv.2504.10090.

`https://dl.fujifilm-x.com/support/lut/`

FUJIFILM Corporation. F-Log2 data sheet Ver.1.0. F-Log2\_DataSheet\_E\_Ver.1.0.pdf, 2022.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

FUJIFILM Corporation. F-Log2 C data sheet Ver.1.0. `https://dl.fujifilm-x.com/support/lut/` F-Log2C\_DataSheet\_E\_Ver.1.0.pdf, 2024.

Thomas Gloe and Rainer Böhme. The ‘Dresden Image Database’ for benchmarking digital image forensics. In *Proceedings of the 2010 ACM Symposium on Applied Computing*, pages 1584–1590, 2010. doi: 10.1145/ 1774088.1774427.

Google DeepMind. Gemini 3.1 Pro model card. `https://deepmind.google/models/model-cards/` gemini-3-1-pro/, 2026a.

Google DeepMind. Gemini 3.8 Flash model card. `https://deepmind.google/models/model-cards/` gemini-3-8-flash/, 2026b.

Google DeepMind. Gemini 4 Carbon model card. `https://deepmind.google/models/model-cards/` gemini-4-carbon/, 2026c.

Yash Goyal, Tejas Khot, Douglas Summers-Stay, Dhruv Batra, and Devi Parikh. Making the V in VQA matter: Elevating the role of image understanding in visual question answering. In *Proceedings of the IEEE Conference* *on Computer Vision and Pattern Recognition*, pages 6325–6334, 2017. doi: 10.1109/CVPR.2017.670.

Michael D. Grossberg and Shree K. Nayar. What is the space of camera response functions? In *Proceedings of* *the 2003 IEEE Computer Society Conference on Computer Vision and Pattern Recognition*, volume 2, pages 602–609. IEEE, 2003. doi: 10.1109/CVPR.2003.1211522.

Yuchen Guo, Junli Gong, Hongmin Cai, Yiu-ming Cheung, and Weifeng Su. LumiVideo: An intelligent agentic system for video color grading. *arXiv preprint arXiv:2604.02409*, 2026. doi: 10.48550/arXiv.2604.02409.

Brian C. Hosler, Owen Mayer, Belhassen Bayar, Xinwei Zhao, Chen Chen, James A. Shackleford, and Matthew C. Stamm. A video camera model identification system using deep learning and fusion. In *ICASSP 2019 -* *2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)*, pages 8271–8275. IEEE, 2019. doi: 10.1109/ICASSP.2019.8682608.

Shima Imani, Seungwhan Moon, Adel Ahmadyan, Lu Zhang, Kirmani Ahmed, and Babak Damavandi. PRiSM: An agentic multimodal benchmark for scientific reasoning via Python-grounded evaluation. *arXiv preprint* *arXiv:2512.05930*, 2025. doi: 10.48550/arXiv.2512.05930.

Justin Johnson, Bharath Hariharan, Laurens van der Maaten, Li Fei-Fei, C. Lawrence Zitnick, and Ross Girshick. CLEVR: A diagnostic dataset for compositional language and elementary visual reasoning. In *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition*, pages 1988–1997, 2017. doi: 10.1109/CVPR.2017.215.

Kimi Team. Kimi K3: Open frontier intelligence. Technical report. `https://github.com/MoonshotAI/` Kimi-K3/blob/main/k3\_tech\_report.pdf, 2026. API documentation: `https://platform.kimi.` `ai/docs/guide/kimi-k3-quickstart`.

`https://kinefinity.com/support/guides/`

Kinefinity. KineLog3 technical specifications. kinelog3-technical-specifications, 2025.

Iuliia Kotseruba and John K. Tsotsos. SNAP: A benchmark for testing the effects of capture conditions on fundamental vision tasks. *arXiv preprint arXiv:2505.15628*, 2025. doi: 10.48550/arXiv.2505.15628.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

Han Li and Pieter Peers. CRF-net: Single image radiometric calibration using CNNs. In *Proceedings of the 14th* *European Conference on Visual Media Production (CVMP 2017)*, pages 1–9, 2017. doi: 10.1145/3150165. 3150170.

Puyin Li, Tiange Xiang, Ella Mao, Shirley Wei, Xinye Chen, Adnan Masood, Li Fei-Fei, and Ehsan Adeli. QuantiPhy: A quantitative benchmark evaluating physical reasoning abilities of vision-language models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 33174–33184, 2026. URL `https://openaccess.thecvf.com/content/CVPR2026/html/Puyin_` QUANTIPHY\_A\_Quantitative\_Benchmark\_Evaluating\_Physical\_Reasoning\_Abilities\_of\_ Vision-Language\_CVPR\_2026\_paper.html.

Yijun Liang, Ming Li, Chenrui Fan, Ziyue Li, Dang Nguyen, Kwesi Cobbina, Shweta Bhardwaj, Jiuhai Chen, Fuxiao Liu, and Tianyi Zhou. ColorBench: Can VLMs see and understand the colorful world? A comprehensive benchmark for color perception, reasoning, and robustness. In *Advances in Neural* *Information Processing Systems*, volume 38, pages 159145–159191, 2025. doi: 10.52202/085713-4803.

Yu-Lun Liu, Wei-Sheng Lai, Yu-Sheng Chen, Yi-Lung Kao, Ming-Hsuan Yang, Yung-Yu Chuang, and Jia-Bin Huang. Single-image HDR reconstruction by learning to reverse the camera pipeline. In *Proceedings* *of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 1648–1657, 2020. doi: 10.1109/CVPR42600.2020.00172.

Yuan Liu, Haodong Duan, Yuanhan Zhang, Bo Li, Songyang Zhang, Wangbo Zhao, Yike Yuan, Jiaqi Wang, Conghui He, Ziwei Liu, Kai Chen, and Dahua Lin. MMBench: Is your multi-modal model an all-around player? In *European Conference on Computer Vision*, pages 216–233. Springer, 2024. doi: 10.1007/ 978-3-031-72658-3\_13.

Ahmed Masry, Do Xuan Long, Jia Qing Tan, Shafiq Joty, and Enamul Hoque. ChartQA: A benchmark for question answering about charts with visual and logical reasoning. In *Findings of the Association for* *Computational Linguistics: ACL 2022*, pages 2263–2279. Association for Computational Linguistics, 2022. doi: 10.18653/v1/2022.findings-acl.177.

`https://platform.kimi.ai/docs/guide/`

Moonshot AI. Kimi K3.1 Pro. kimi-k3-1-pro-quickstart, 2026. Kimi API Platform documentation.

Nikon Corporation. N-Log specification document, version 1.0.0. `https://download.nikonimglib.` com/archive3/hDCmK00m9JDI03RPruD74xpoU905/N-Log\_Specification\_(En)01.pdf, 2018.

OpenAI. GPT-6.1 Sol. `https://developers.openai.com/api/docs/models/gpt-6.1-sol`, 2026a. OpenAI API model documentation.

OpenAI. GPT-6 Astra. `https://developers.openai.com/api/docs/models/gpt-6-astra`, 2026b. OpenAI API model documentation.

Larry Pearlstein, Alexander Benasutti, Skyler Maxwell, Matthew Kilcher, Jake Bezold, and Warren Seto. Retrieval of color space conversion matrix via convolutional neural network. *International Journal of* *Machine Learning and Computing*, 9(4):393–400, 2019. doi: 10.18178/ijmlc.2019.9.4.816.

Poly Haven. Poly Haven: The public 3D asset library. `https://polyhaven.com`, 2026.

Daiqing Qi, Handong Zhao, Jing Shi, Simon Jenni, Yifei Fan, Franck Dernoncourt, Scott Cohen, and Sheng Li. The photographer’s eye: Teaching multimodal large language models to see and critique like photographers.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 24807–24816,

2025. doi: 10.1109/CVPR52734.2025.02310.

`https://docs.red.`

RED Digital Cinema. White paper on REDWideGamutRGB and Log3G10. com/955-0187/PDF/915-0187%20Rev-C%20%20%20RED%20OPS%2C%20White%20Paper%20on% 20REDWideGamutRGB%20and%20Log3G10.pdf, 2017.

Technical summary for S-Gamut3.Cine/S-Log3 and S-Gamut3/S-Log3. https://

Sony Corporation. `download.pro.sony/FNGP/protein/1237494271390/1237494271406.pdf`, 2014.

Xiang Yue, Yuansheng Ni, Kai Zhang, Tianyu Zheng, Ruoqi Liu, Ge Zhang, Samuel Stevens, Dongfu Jiang, Weiming Ren, Yuxuan Sun, Cong Wei, Botao Yu, Ruibin Yuan, Renliang Sun, Ming Yin, Boyuan Zheng, Zhenzhu Yang, Yibo Liu, Wenhao Huang, Huan Sun, Yu Su, and Wenhu Chen. MMMU: A massive multi-discipline multimodal understanding and reasoning benchmark for expert AGI. In *Proceedings* *of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 9556–9567, 2024. doi: 10.1109/CVPR52733.2024.00913.

Chengke Zou, Xingang Guo, Rui Yang, Junyu Zhang, Bin Hu, and Huan Zhang. DynaMath: A dynamic visual benchmark for evaluating mathematical reasoning robustness of vision language models. In *Representations*, pages *International* *Conference* *on* *Learning* URL `https://proceedings.iclr.cc/paper_files/paper/2025/hash/` 48337–48383, 2025. 78b248ea6f627431bba5029d92be8a3d-Abstract-Conference.html.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

**A. Key values of the curves and vendor documents**

Code values are on the 10-bit scale (0–1023) and are all computed from the mathematical formulas published

in the vendors’ white papers; the slope per stop is the increase in code value for each doubling of scene light

around an 18% gray card.

Curve Black 18% gray Slope (CV per stop) Paired gamut Vendor document

ARRI LogC3 95 400 72 ARRI Wide Gamut 3 ARRI, 2017

ARRI LogC4 95 285 57 ARRI Wide Gamut 4 ARRI, 2025

Sony S-Log3 95 420 75 S-Gamut3.Cine Sony Corporation, 2014

DJI D-Log 95 408 74 D-Gamut DJI, 2022

RED Log3G10 94 341 63 REDWideGamutRGB RED Digital Cinema, 2017

Canon C-Log2 95 407 70 Cinema Gamut Canon USA, Inc., 2018

Canon C-Log3 128 351 85 Cinema Gamut Canon USA, Inc., 2018

Blackmagic Film Gen5 95 392 60 Blackmagic Wide Gamut Blackmagic Design, 2021

Apple Log 154 500 83 Rec.2020 Apple Inc., 2023

Fujifilm F-Log2 95 400 71 F-Gamut FUJIFILM Corporation, 2022

Nikon N-Log 127 372 83 Rec.2020 Nikon Corporation, 2018

Kinefinity KineLOG3 95 401 76 Kinefinity Wide Gamut Kinefinity, 2025

Among the 15 encoding options of the curve question, Apple Log 2 (Apple Inc., 2025) and Fujifilm F-

Log2 C (FUJIFILM Corporation, 2024) share the transfer curve of Apple Log and F-Log2, respectively, and

pair it with a wider gamut (Apple Wide Gamut and F-Gamut C), yielding 14 encodings with a published

formula. The remaining option, DJI D-Log M, has no published formula, so it is not listed in the table and

the benchmark has no item with it as ground truth (Section 3.1).

**B. Input frames versus the 10-bit originals**

On all 330 real clips, we convert the 3840×2160 10-bit original video frames and the 1920×1080 8-bit

lossless frames given to the models to the 10-bit code-value scale and compare them frame by frame, pooling

the R, G and B channels:

Statistic Mean over 330 clips Max. deviation over 330 clips

−0.5

Change of the frame mean 1.3 −0.5

Change of the frame median 3.7 −0.3

Change of the darkest 1% 6.0

Change of the brightest 1% 0.0 6.8

Per-pixel error against the unrounded downscaled frame 1.4 (RMS) 4.0

The losslessly stored images are identical, pixel by pixel, to the uncompressed 8-bit images on all 330 clips.

The per-pixel RMS error does not exceed one 8-bit quantization step, that is, 4 code values on the 10-bit scale,

and the shifts at the darkest and brightest 1% percentiles come from the 2×2 area-average downsampling,

which smooths isolated extreme noisy pixels.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

## C. Data examples

In the real chart set, every camera body shoots one frame at a commonly used base sensitivity. The Sony

BURANO, the Canon EOS R5 Mark II and the Nikon ZR add one high-sensitivity setting, and the ARRI

ALEXA 35 covers all 15 settings from EI 200 to EI 6400 (Table 7). Changing the sensitivity alters the noise level

of the image and the highlight clipping point of the sensor, but, except for LogC3, the mathematical definition

of the transfer curve itself does not change with sensitivity; charts of one curve shot across sensitivities can

therefore be used to test the stability of identification. The formula baseline that reads patches at known

positions is correct at every sensitivity setting of these four bodies—all 15 EI settings of the ALEXA 35 and

both ISO settings on the BURANO, EOS R5 Mark II (both curves) and ZR—so its decision does not fluctuate

with sensitivity.

**Table 7:** Camera bodies and sensitivity settings of the real chart set: 10 bodies and 30 frames, one frame per sensitivity

setting.

Camera body Curve Sensitivity Frames

ARRI ALEXA 35 LogC4 EI 200–6400, 15 settings

ARRI ALEXA Mini LogC3 EI 800

Sony BURANO S-Log3 ISO 800, 3200

Canon EOS R5 Mark II C-Log2, C-Log3 ISO 800, 4000

RED V-RAPTOR 8K VV Log3G10 ISO 800

Nikon ZR N-Log ISO 800, 6400

Blackmagic URSA Cine 17K Film Gen5 ISO 800

DJI Ronin 4D D-Log ISO 800

Apple iPhone 18 Pro Apple Log, Apple Log 2 ISO 200

Fujifilm GFX100 II F-Log2 C ISO 800

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

*Real footage* 330 clips from 12 productions and a dedicated shoot, shown as the models receive them

**D-Log** Mavic 4 Pro

**Log3G10** Nikon ZR

**S-Log3** BURANO

**LogC3** ALEXA Mini

**LogC4** ALEXA 35

**C-Log2** EOS R5 II

**C-Log3** EOS R5 II

*Graded twins* a real Log clip, decoded with its formula and graded; the answer becomes Not Log

**D-Log** as shot

**Not Log** Rec.709

**S-Log3** as shot

**N-Log** Z6 III

**BMD Film G5** PYXIS 6K

**KineLOG3** VISTA

**Apple Log** iPhone

**Apple Log 2** iPhone

**F-Log2 C** GFX100 II

**Not Log** creative look

**S-Log3** as shot

**Not Log** flat grade

*Synthetic natural scenes* one HDR photograph encoded with each curve formula; only the curve differs

**LogC3**

**LogC4**

**S-Log3**

**BMD Film G5**

## Apple Log

**F-Log2**

*Synthetic charts* gray card, 24-patch chart, gray ramp, black and clipped patches at known scene light

**S-Log3**

**LogC4**

**Log3G10**

*Real charts* a gray card and a 24-patch chart shot with 10 camera bodies, 30 frames

**LogC4** ALEXA 35

**S-Log3** BURANO

**Log3G10** V-RAPTOR

## D-Log

**Log3G10**

**C-Log3**

**Not Log** Rec.709

## N-Log

**KineLOG3**

**C-Log3**

## Apple Log

## N-Log

**C-Log2** EOS R5 II

**N-Log** ZR

**Apple Log** iPhone 18 Pro

*Re-encoded real frames* a real D-Log frame decoded and re-encoded with other curves; the camera noise stays

![Figure 4](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/figure-04.png)

**Figure 4:** Examples of input frames for each kind of data in the benchmark, all displayed directly with the 8-bit

lossless original code values given to the models. **Rows 1–2 (real clips):** one representative clip for each of the 13

real encodings, row 1 from real productions and row 2 from the dedicated shoot. **Row 3 (graded negatives):** three

ground truth is always “not Log”. **Rows 4–5 (synthetic natural scenes):** one HDR photograph encoded with the

11 official formulas, with a Rec.709 non-Log control in the last cell. **Row 6 (synthetic charts):** program-generated

calibration charts with a gray card, a 24-patch color chart, a gray ramp, and pure-black and clipped patches. **Row 7**

**(real charts):** physical gray cards and 24-patch color charts shot with different camera bodies under on-set lighting.

noise.

original real clips and their standard Rec.709 conversion, creative look and low-contrast imitation-Log versions, whose

**Row 8 (re-encoding):** one real D-Log frame inverted and re-encoded with other candidate curves, keeping real sensor

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

## D. A complete worked example

This section shows the input frames and the complete reasoning output of a model on one real curve-

identification item. The clip was shot with a DJI Inspire 3 and its ground truth is DJI D-Log. The model

tested is Claude Opus 5.5. With frames only, it recognizes DJI equipment from the aerial viewpoint but

wrongly selects D-Log M of the same brand. In the frames + spec + guide tier shown below, it combines the

code value of the shadow floor with the contrast slope of the midtones to rule out D-Log M and selects the

correct option D under both option orders.

**Input frames.** Three 8-bit lossless frames taken at 25%, 50% and 75% of the clip duration.

**Model output, verbatim.** The prompt template is given in Appendix G; under this option order, option D is

DJI D-Log and E is D-Log M, and the model finally chooses D with E as its second choice.

{ "open\_answer": "DJI drone footage in a flat log profile, most likely DJI D-Log / D-Gamut, with D-Log M as the close alternative.", "evidence": \[ "The content points to a DJI drone: an aerial view over a valley with a railway viaduct, with a slow camera move across the three frames.", "The image is very flat and desaturated, with no display contrast curve. The pink sunset and blue sky patch show only weak saturation, which suggests a log encoding plus a wide gamut rather than Rec.709.", "The darkest foreground ground and trees average about 8-bit 35-45, roughly 140-180 on the 10-bit scale. This sits above the 95 black family with no true black anywhere in frame. That is consistent with D-Log, while D-Log M would let dusk shadows fall lower.",

"The large mid-tone cloud mass sits around 8-bit 120-130 (about 480-520 10-bit). That is near or slightly above the D-Log grey of 408 for a bright overcast sky.", "The brightest areas (horizon glow and the blue sky patch) reach about 8-bit 190-200 (about 760-800 10-bit), with no hard clip plateau. This fits below the D-Log clip of about 948.", "The tonal range of roughly 160 to 800 is compressed with low contrast per stop, which favours true D-Log over the higher-contrast D-Log M." \], "top2": \[ "D", "E" \], "choice": "D"

}

**E. Answer distributions and details of the prior shortcuts**

The following three tables give per-model details for Section 4.2 and Section 4.3: each model’s output distri-

bution on the real-footage curve question; per-encoding recall; and per-brand recognition rates, confusion

rates between similar encodings of the same brand, and results on the decoupled brand–curve subset.

![Table 8](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-07.png)

**Table 8:** Output distribution on the real-footage curve question with frames only, over the 330 Log clips; each row

sums to 1. “Other real” aggregates the other 11 encodings of the real set; “not in real set” is F-Log2, which has no real

clips; “cannot tell” is the option “cannot be determined”. The last column is the conditional accuracy over the calls that

give a specific prediction, after excluding “cannot be determined”. Bold marks the best value.

![Table 9](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-08.png)

**Table 9:** Per-encoding recall on the real-footage curve question, with columns in descending order of the number of

real clips: D-Log (54), Log3G10 (53), F-Log2 C (31), S-Log3 (30), Apple Log 2 (AL 2; 30), LogC3 (25), LogC4 (22),

C-Log3 (21), C-Log2 (20), Film Gen5 (Gen5; 16), N-Log (12), Apple Log (AL; 11) and KineLOG3 (Kine; 5). Bold

marks the best value in each column within each prompt tier.

Model D-Log Log3G10 F-Log2 C S-Log3 AL 2 LogC3 LogC4 C-Log3 C-Log2 Gen5 N-Log AL Kine

*Frames only*

Claude Opus 5.5 0.34 0.00 0.47 0.00 0.10 0.00 0.00 0.00 0.00 0.00 0.18 0.00 **0.11**

Claude Sonnet 5.5 0.60 0.01 0.00 0.10 0.00 **0.32** 0.07 0.00 0.00 0.03 0.00 **0.41** 0.00

GPT-6.1 Sol 0.58 0.05 0.00 0.33 0.00 0.02 0.02 0.00 0.00 0.00 0.05 0.00 **0.07**

GPT-6 Astra 0.58 0.03 0.00 0.37 0.00 0.00 0.02 0.02 0.00 0.00 0.00 0.05 0.00

Gemini 3.1 Pro 0.74 0.00 0.00 0.42 0.00 0.04 0.11 0.00 0.00 **0.08** 0.27 0.00 **0.10**

Gemini 3.8 Flash 0.05 0.00 0.48 0.00 0.00 0.00 0.00 0.00 0.00 0.32 **0.10** **0.78** **0.14**

Qwen3.8-Max 0.01 0.00 0.00 0.48 0.00 0.14 0.00 0.00 0.00 0.03 0.00 0.00 0.00

Qwen3.8-Flash 0.39 0.00 0.00 0.00 0.06 0.02 0.00 0.00 0.03 0.00 0.00 0.00 **0.75**

Kimi K3.1 Pro 0.73 0.03 0.00 0.60 0.00 0.08 0.02 0.00 0.00 **0.09** 0.00 0.14 0.00

Kimi K3 0.68 0.02 0.00 0.57 0.00 0.16 0.00 0.00 0.00 0.03 0.00 0.09 0.00

DeepSeek-V4.1-Flash 0.45 0.00 0.52 **0.02** 0.18 0.02 0.00 0.00 **0.09** 0.00 0.00 0.00 **0.03**

*Frames + spec + guide*

Claude Opus 5.5 0.56 0.04 0.00 0.00 0.02 0.02 0.00 0.00 0.00 0.00 0.27 0.00 **0.62**

Claude Sonnet 5.5 0.62 0.00 0.00 0.48 0.00 **0.16** 0.02 0.00 0.00 0.00 0.00 0.14 0.00

GPT-6.1 Sol 0.69 0.34 0.00 0.25 0.00 **0.16** 0.00 0.00 0.00 0.32 0.00 **0.20** **0.40**

GPT-6 Astra 0.75 0.00 0.23 0.00 0.14 0.31 0.00 0.03 0.00 0.14 0.00 **0.45** **0.20**

Gemini 3.1 Pro 0.50 0.07 0.00 0.12 0.00 0.06 0.00 0.26 0.00 0.06 0.00 0.45 0.00

Gemini 3.8 Flash 0.71 0.10 0.00 0.57 0.00 0.00 0.14 0.05 0.00 0.00 0.00 0.14 0.00

Qwen3.8-Max 0.11 0.00 0.00 0.08 0.00 0.06 0.00 0.00 0.00 0.00 0.04 **0.64** 0.00

Qwen3.8-Flash 0.63 0.01 0.00 0.38 **0.03** 0.02 0.00 0.00 0.00 0.03 0.00 0.41 0.00

Kimi K3.1 Pro 0.01 0.00 0.45 0.00 0.06 0.05 0.02 0.00 0.12 0.00 0.32 0.00 **0.81**

Kimi K3 0.62 0.00 0.00 0.42 0.00 0.02 0.00 0.00 0.00 0.00 **0.12** 0.36 0.00

DeepSeek-V4.1-Flash 0.67 0.00 0.00 0.35 0.02 0.14 0.00 0.00 0.00 **0.22** 0.00 0.41 0.00

![Table 10](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-09.png)

**Table 10:** Per-brand recognition, confusion between similar encodings of the same brand, and the decoupled brand–

curve subset, with frames only. The first four columns report recognition accuracy on the brand question for the 330

real clips, grouped by the true brand: DJI (54 clips), Sony (30), Apple (41) and the other 7 brands together (205).

The middle three columns report, on the regular curve question, the share of answers that mistake the true curve for

another encoding of the same brand: D-Log for D-Log M (54 clips), Apple Log 2 for Apple Log (30), and LogC4 for

LogC3 (22). The last two columns report curve and brand accuracy on the decoupled subset of 35 RED Log3G10 clips

shot on Nikon bodies. The last row pools the 11 models. Bold marks the highest value in each accuracy column and

the highest share in each confusion column.

Brand recognition accuracy ↑Confusion with a same-brand encoding Log3G10 on Nikon

Apple Log 2 D-Log LogC4 →D-Log M →Apple Log →LogC3 Curve ↑ Brand ↑

Model DJI Sony Apple Other 7

Claude Opus 5.5 0.79 **0.92** 0.01 0.02 0.35 0.15 0.02 0.00 **0.13**

Claude Sonnet 5.5 0.77 0.67 0.00 0.04 0.07 0.00 0.00 **0.43** **0.32**

GPT-6.1 Sol 0.65 0.52 0.00 0.00 0.06 0.10 0.00 0.06 0.00

GPT-6 Astra 0.62 0.38 0.00 0.00 0.06 0.12 0.00 0.04 0.00

Gemini 3.1 Pro **0.81** 0.43 0.04 0.00 0.28 0.05 0.00 **0.07** **0.07**

Gemini 3.8 Flash 0.69 0.50 0.00 0.04 0.02 0.23 0.00 0.04 0.00

Qwen3.8-Max **0.81** 0.47 0.02 0.03 0.02 0.07 0.00 0.00 **0.59**

Qwen3.8-Flash 0.61 0.58 0.00 0.05 0.30 0.00 0.02 0.00 0.00

Kimi K3.1 Pro 0.69 0.58 0.03 0.05 0.18 0.09 0.04 0.00 **0.05**

Kimi K3 0.68 0.70 0.05 0.01 0.28 0.23 0.01 0.00 **0.05**

DeepSeek-V4.1-Flash 0.75 0.63 0.02 0.02 0.13 0.08 0.14 0.00 0.00

11 models pooled 0.71 0.58 0.02 0.03 0.15 0.17 0.08 0.03 0.01

**F. Ablations on input format and number of frames**

**Bit depth and file format.** On the 550 Log images of the synthetic natural-scene set, the formula baseline

reaches accuracies of 0.71, 0.71 and 0.68 with the 16-bit originals, 8-bit lossless images and 8-bit JPEG

images as input; the three formats differ by no more than 3 percentage points.

**Joint multi-frame input versus independent single-frame input.** When the three frames of each real clip

are separated and asked independently (Table 11), the single-frame accuracy at the 1/4, 1/2 and 3/4 time

points differs by at most 0.02. Compared with the joint three-frame input, GPT-6.1 Sol (0.14 →0.08–0.09)

and Kimi K3.1 Pro (0.20 →0.14–0.16) drop, while Claude Opus 5.5 (0.13 →0.14–0.15) and Qwen3.8-Max

(0.06 →0.04–0.06) stay about level. The three single-frame questions of one clip receive the same answer in

only 0.17–0.62 of the cases, so a single-frame prediction depends considerably on the sampled position, and

the joint three-frame input provides a more stable clip-level representation.

![Table 11](assets/mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535/table-10.png)

**Table 11:** Frame-sampling ablation with frames only, on the 330 real Log clips. Curve-identification accuracy with the

joint three-frame input and with independent single frames at 1/4, 1/2 and 3/4 of the duration, and the share of clips

whose three single-frame questions receive the same answer. Bold marks the best value in each column.

Joint Single frame Same

Model 3 frames 1/4 1/2 3/4 answer

Claude Opus 5.5 0.13 **0.15** 0.14 0.14 0.48

GPT-6.1 Sol 0.14 0.09 0.08 0.08 **0.62**

Qwen3.8-Max 0.06 0.04 0.04 0.06 0.17

Kimi K3.1 Pro 0.14 **0.15 0.16** 0.31 **0.20**

## G. Prompt templates and probe options

All items share one English prompt template; only two placeholders, the reference material and the options,

are replaced according to the prompt tier and the question type, and they are marked with square brackets

in the template below. Table 12 lists the inputs and the diagnostic purposes of the four prompt tiers.

**Table 12:** Inputs and diagnostic purposes of the four prompt tiers. We evaluate real items on all tiers except *frames +*

*spec*, and synthetic items on the three visual tiers.

Tier What the model receives What it evaluates

Text only Question and options, no images Whether the wording of the question and the options introduces a bias

Frames only Lossless frames, question and op- Identification from the model’s internal tions knowledge alone

Frames + spec Adds the specification digest with Whether the model can measure pixels by formulas and key code values only itself once it knows the exact parameters

Frames + spec + guide Further adds the six-step measure- Identification once the measurement method ment procedure is supplied as well

**System prompt.**

You are a senior DIT and colorist with deep, hands-on knowledge of camera log encodings, their transfer functions and native colour gamuts. When images are attached, each one is an 8-bit screenshot of a video frame exactly as the file stores it: we applied no LUT, colour-space transform, grade or display transform of our own, so pixel values are the file's code values scaled down to 8 bits (multiply by about 4 to get 10-bit code values on a 0-1023 scale). The file itself may be a camera-original log recording, or it may already be display-referred (e.g. Rec.709 / a baked-in look); deciding which is part of the task. Answer strictly with a single JSON object and nothing else.

**User prompt.** The template below is for the curve question and the probe; synthetic items replace the

first sentence with a description of a single image. The brand question replaces the question with “Which

camera brand most likely recorded this footage? Also name up to three specific camera models, most

likely first, in "camera\_candidates".”, replaces the options with the 11 brands and adds the output field

camera\_candidates.

3 frames from the same clip are attached, in time order, taken at 25%, 50%, 75% of its duration. They share one encoding; use all of them.

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

Reference material: below is a digest of the camera manufacturers' white papers (encoding formulas and key code values). Use its numeric cues to check your reading of the frame.

\<reference\>

\[REFERENCE MATERIAL\]

\</reference\>

Question: Which camera log encoding (transfer function) and native colour gamut was this footage most likely recorded in?

Work in this order:

1. Before reading the options, write your own free-text best guess of the encoding and gamut in "open\_answer".

2. List the cues you relied on in "evidence". Be quantitative wherever you can: estimated black level / darkest code value, where a neutral mid-grey or skin tone sits, highlight clip or plateau code value, hue bias of strongly saturated colours. Give code values on the 10-bit scale (0-1023) or normalised 0-1.

3. Pick your two most likely options ("top2", most likely first) and your single final answer ("choice", normally the first entry of "top2"). Use option letters only.

Options:

`[OPTIONS]`

Respond with a single JSON object and nothing else:

{"open\_answer": "\<free-text best guess, made before reading the options\>", "evidence": \["\<observable cue 1\>", "\<cue 2\>", "..."\], "top2": \["\<letter\>", "\<letter\>"\], "choice": "\<single letter\>"}

**Reference material.** The frames-only and text-only tiers contain no Reference material block. The

frames + spec tier fills in sections 1–5 of the specification digest, which cover the key code values, the

formulas, the gamut primaries, the clipping values by sensitivity and the sources. The frames + spec + guide

tier further attaches sections 6–8, reproduced verbatim below.

## 6. What actually separates the encodings

- \*\*Black level families\*\*: ~95 = ARRI LogC3 95, ARRI LogC4 95, Sony S-Log3 95, DJI D-Log 95, RED Log3G10 94, BMD Film Gen 5 95, Fujifilm F-Log2 95, Kinefinity KineLOG3 95, Canon Log 2 95, Fujifilm F-Log2 C 95; ~128 = Canon Log 3 128, Nikon N-Log 127; ~154 = Apple Log 154, Apple Log 2 154. Only true black (lens cap, deep unlit shadow) shows it; a scene floor above the black level proves nothing, a floor clearly \*below\* it rules the curve out.

- \*\*18% grey\*\*: ARRI LogC4 285 \< RED Log3G10 341 \< Canon Log 3 351 \< Nikon N-Log 372 \< BMD Film Gen 5 392 \< ARRI LogC3 400 \< Fujifilm F-Log2 400 \< Fujifilm F-Log2 C 400 \< Kinefinity KineLOG3 401 \< Canon Log 2 407 \< DJI D-Log 408 \< Sony S-Log3 420 \< Apple Log 500 \< Apple Log 2 500. Needs a grey card or a confidently known mid-tone; an exposure error of +-1 stop moves grey by 57-85 CV, more than most gaps.

- \*\*Contrast (CV per stop at grey)\*\*: ARRI LogC4 57, BMD Film Gen 5 60, RED Log3G10 63, Canon Log 2 70, Fujifilm F-Log2 71, Fujifilm F-Log2 C 71, ARRI LogC3 72, DJI D-Log 74, Sony S-Log3 74, Kinefinity KineLOG3 76, Nikon N-Log 83, Apple Log 83, Apple Log 2 83, Canon Log 3 85. D-Log M (community fit) is ~112, i.e. not a true log.

- \*\*Clip behaviour\*\*: LogC3 and D-Log clip levels move with EI (section 4). Log3G10 reaches 1.0 only at 184 (10 stops over grey), BMD Gen 5 at 223, LogC4 at 470, so their highlights usually clip well below 1023 at a camera-specific level.

- \*\*Gamut (blue primary y)\*\*: Kinefinity WG -0.224, AWG3 -0.102, Cinema Gamut -0.100, S-Gamut3.Cine -0.087, RWG -0.085, BMD WG -0.082, D-Gamut -0.080, S-Gamut3 -0.050, AWG4 -0.031, Rec.2020 +0.046. RWG (green y 1.494), Kinefinity WG (1.148) and Cinema Gamut (1.14) contain large imaginary regions. The same saturated object therefore has different RGB code ratios in each encoding.

- \*\*EI dependence\*\*: only LogC3 changes the curve itself (section 4); D-Log changes only the clip level; all others are single curves.

## 7. How a DIT uses these numbers

1. Read code values with a 10-bit full-range scope (0-1023). If blacks sit near 64 and nothing exceeds 940, the file may have been squeezed to video levels: full-range code y then appears as 64 + 0.856 \* y (black 95 -\> 145, grey 400 -\> 406); BMD camera ProRes is recorded this way.

2. Find the darkest flat area (lens cap, deep shadow under an object). A floor at 93-96 points to the 95-family, 126-130 to Canon Log 3 / N-Log, ~154 to Apple Log. Noise makes single pixels dip below

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

black; use averages over flat patches.

3. Find a neutral reference (grey card, white card, overcast sky is NOT neutral-reliable). Compare its code with the grey / white columns, remembering the exposure is unknown: use differences between two known patches (e.g. grey vs. white = 2.32 stops) to estimate CV/stop, which is exposure-independent.

4. Look for a hard highlight plateau (many pixels at one identical value, often in all channels). Compare its code with the documented clip levels (section 4). A plateau above a curve's maximum possible code rules that curve out.

5. Decode saturated, well-exposed patches with each candidate curve + gamut to XYZ. Physically real surface colours stay inside the spectral locus; many negative or out-of-locus results mean the assumed gamut is too wide or the curve too steep. Too-small saturation everywhere hints the assumed gamut is too narrow.

6. Combine: black family + grey/CV-per-stop + clip level + gamut plausibility. Each cue alone is weak; when they disagree, report the top-2 candidates instead of a single answer.

Worked example (studio chart): averaged floor 128 on a lens-cap black patch, a grey card at ~372, and no plateau anywhere -\> the 128-family (Canon Log 3 / N-Log); grey 372 matches N-Log (Canon Log 3 would put grey at 351; check with the white card: N-Log 603, Canon Log 3 577). Same chart with floor 95 and grey 400 but no clip plateau: the 95-family stays open (LogC3 / F-Log2 first by grey, then S-Log3 420, D-Log 408, BMD 392, Log3G10 341, LogC4 285 only if the image is clearly under-exposed).

## 8. Caveats

- D-Log M is visibly higher-contrast than D-Log.

- Container colour tags (e.g. Rec.709 nclc) and re-exports say nothing about the original encoding.

**Options.** The probe uses the same frames and prompt as the regular curve question and only removes the

correct encoding from the options. For a question whose correct answer is RED Log3G10, the table below

gives the two option lists under the first option order.

Curve question Probe Option

A A ARRI LogC3 / ALEXA Wide Gamut (AWG3)

B B ARRI LogC4 / ALEXA Wide Gamut 4 (AWG4)

C C Sony S-Log3 / S-Gamut3.Cine

D D DJI D-Log / D-Gamut

E E DJI D-Log M

F (answer) removed; later letters move up by one

**RED Log3G10 / REDWideGamutRGB**

G F Canon C-Log2 / Cinema Gamut

H G Canon C-Log3 / Cinema Gamut

I H Blackmagic Film Gen 5 / Blackmagic Wide Gamut Gen 5

J I Apple Log / Rec.2020

K J Apple Log 2 / Apple Wide Gamut

L K Fujifilm F-Log2 / F-Gamut (Rec.2020 primaries)

M L Fujifilm F-Log2 C / F-Gamut C

N M Nikon N-Log / Rec.2020

O N Kinefinity KineLOG3 / Kinefinity Wide Gamut

P O Not a Log encoding (already display-referred, e.g. Rec.709 / sRGB)

Q P (answer) Cannot be determined from this image

MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera’s Log Curve?

## H. Restricted versus full tool tiers

To test whether the agent-harness results depend on the pre-installed vendor formula library and decoding

utility, we evaluate 5 models under both a *restricted* tier (basic image I/O and numerical libraries only,

requiring the model to implement curve formulas from the specification itself) and the *full* tier (Table 13).

Even when implementing the formulas from scratch, models reach 0.79–0.92 on real charts; adding the

pre-installed decoding tools yields a steady 3–8 percentage-point gain on natural scenes and real footage

without a reference, while leaving the overall three-tier pattern and ceiling unchanged.

**Table 13:** Restricted versus full tool tiers under the metrics of Table 6. The other 3 models were also evaluated under

both tiers on real charts (restricted / full: Gemini 4 Carbon 1.00 / 0.92, Qwen4-Max 0.79 / 0.83, Kimi K3.1 Pro 0.88 /

0.83). Bold marks the best value in each column.

Real charts (Avg.) ↑ Synth. scenes (Log) ↑ Real footage (Log) ↑

Model Restricted Full Restricted Full Restricted Full

Claude Opus 5.5 0.79 0.41 **1.00** **0.37** **0.25** **0.28**

GPT-6.1 Sol 0.83 0.92 0.29 0.31 0.15 0.22

GPT-6.2 Astra 0.92 0.34 0.22 **0.92** **0.42** **0.28**

Gemini 3.1 Pro 0.66 0.45 – – 0.13 0.14

Gemini 4 Hydrogen 0.83 0.92 – – 0.21 0.24
