---
title: "VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.34237"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:30:19+00:00"
tags: []
---

# VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation

_Original: https://arxiv.org/pdf/2611.34237_

Xuanyu Zheng∗ Luoyuan Zhang∗ Yancheng Long∗ Haoyang Xu∗

Bin Wen† Muxi Diao Yuzhe Chen Kaiyu Jiang Tingting Gao

KlingAI Research

## Abstract

Code-driven video generation asks a coding agent to write and run rendering programs. This gives exact control over typography, data visualizations, synchronized audio, and multi-shot scenes, and it leaves an editable project behind. A program that exits cleanly can still render overlapping labels, a camera aimed away from its subject, broken object interactions, or narration that drifts out of sync, and none of these raise a runtime error. Feeding rendered frames and audio back into the coding session bloats its long-horizon context, while critiquing only the finished full-resolution render turns early design mistakes into costly rewrites. We introduce **VibeVideoAgent**, a training-free framework that lets coding agents inspect their drafts throughout production. Multimodal perception runs in short-lived contexts kept apart from the coder and returns compact, grounded Findings. Seven primitives operate on a unified multi-clock representation of assets and drafts: they explore media from coarse to fine, verify quoted requirements with evidence from every required modality, compare a draft with a reference or an earlier revision on separate clocks, and measure stream signals locally. A lightweight staged protocol has the agent test its riskiest decision on a minimal preview first. On all 239 VibeVideoBench tasks, with matched agent runtimes and a fixed perception model, VibeVideoAgent improves holistic audiovisual quality (L3) for Claude Opus 5.5 (4*.*03 →4*.*43, while L2 rubric compliance rises from 98*.*87% to 99*.*35%), GPT-6 Astra (4*.*03 →4*.*27), and Claude Sonnet 5.5 (3*.*97 →4*.*10), with the largest gains in audio–visual synchronization (up to +0*.*56). Controlled ablations show that each component contributes, and trajectory audits show that the granularity of code edits governs the trade-off between rubric adherence and perceptual quality.

**Date:** November 25, 2026 **Keywords:** Vibe Video; Video Generation; Video Understanding

## 1 Introduction

Pixel-space video generators \[20, 31, 39, 52\] and agentic pipelines built on them \[46\] produce compelling textures and motion, but they offer little control when a creator needs exact typography, faithful mathematical or data charts, strict multi-shot continuity, precise audio–visual synchronization, or fine-grained edits afterward. *Code-driven video* *generation*, often called *Vibe Video* \[6, 8, 10\], treats video creation as programming instead. Given a natural-language brief and raw assets, a coding agent writes and runs rendering software (HTML/Canvas, React/Remotion, Cairo, Manim, FFmpeg audio pipelines, or Blender Python) that yields both a playable video and an editable source project. Because every visual element, camera curve, and audio cue is defined in code, the approach covers both 2D audiovisual motion design \[10, 58\] and 4D cinematic previsualization \[8, 40\].

Coding agents write such programs fluently, yet they often fail at authoring video. In software engineering \[49\], defects usually surface as compiler errors or failing tests. Video authoring has three problems that such feedback does not reach (Figure 1a). First, *a successful run says little about what the viewer sees*. A script can exit with code zero and write a valid MP4 in which a character holds a backpack in hand instead of wearing it, a 3D camera orbits away from the protagonist, labels collide, or narration lags two seconds behind the chart it explains. Second, *showing raw media to the coder pollutes its context*. Production involves reference footage, design stills, partial shot previews, and several rough cuts, and appending their frames and audio to the agent’s history grows the context with every render and degrades long-horizon code maintenance \[23, 26\]. Third, *critique at the end of the pipeline comes* *too late and cannot follow changes across versions*. When only the finished full-resolution render is reviewed, a

∗Equal contribution. † Corresponding author: Bin Wen.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

## (a) Conventional coding agent

**(b) VibeVideoAgent: decoupled in-production perceptual loop (ours)**

## 1 Blind execution

**Lightweight coding context** Ct

Coding agent

Render exit code 0 ✓

Brief & assets

final.mp4

**Compact Findings** ft Text Source code

✗

plan\_production

## silent perceptual bugs (no runtime error)

quotes →beats

shipped unchecked

## Revenue

↓excerpts E(Mt, σt)

A–V desync off-target cam occluded text

↑grounded Findings ft

## 2 Coupled raw media & late critique

(verdict, span, box)

## Ephemeral perception & deterministic signal layer

context budget

![Equation 1](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/eq-01.png)

code audio frames

no raw frames/audio: |ft| ≪|E(Mt, σt)| **flat** |Ct|

## 2 Assembly

## 4 Final

## 1 Preview

## 3 Revision

rough cut

signal & spec

minimal slice

dual-clock diff

## pass/fail

## resolved

*raw media never enter* Ct

![Figure 1](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/figure-01.png)

***Figure 1. Closing the perceptual loop in code-driven video generation. (a)** A conventional coding agent either ships unchecked renders, so visual, spatial, and sync bugs survive a clean exit code, or puts raw frames and audio into its context *𝐶𝑡*and critiques only the final video, which leads to whole-project rewrites. **(b)** VibeVideoAgent keeps raw media out of *𝐶𝑡*: a stateless VLM worker Φ and local probes Ψ return compact, grounded Findings *𝑓𝑡*at every stage, from a minimal preview to final delivery.*

basic error in layout, rigging, or timing forces a rewrite of the whole project. Code edits also shift cut timings, so re-inspecting a single clip can accept an unverified fix or miss a regression in a neighboring shot.

We address these problems with **VibeVideoAgent**, a training-free framework that gives coding agents perceptual feedback while they produce a video (Figure 1b). The coder never receives raw media. Dense audiovisual observation is delegated to short-lived perception calls, which return compact *Findings* grounded in space and time. This decoupling follows VideoNexus \[26\], which keeps video perception outside a planner’s context when answering questions about a fixed video. Authoring adds drafts that change with every edit and live on several clocks, requirements that span audio and vision, and repairs whose effect must be checked across versions. A unified *multi-clock draft representation* addresses read-only reference assets, zero-duration design stills, shot previews placed at an offset in the film, and full cuts in the same way, and binds each observation to hashes of the source code behind it. On top of it, seven primitives serve four roles: (i) coarse-to-fine exploration of assets and drafts (describe\_media, locate\_event, inspect\_segment, transcribe\_speech); (ii) verification of requirements quoted from the brief, with a deterministic check that the evidence covers every required modality (check\_requirement); (iii) comparison of two media on separate clocks, against a reference or across revisions to confirm a repair (compare\_media); and (iv) local probes of decoding, loudness, silence, frozen frames, and loop seams that need no API call (probe\_media). A lightweight staged protocol (plan\_production) links quoted constraints in the brief to ordered production beats before any code is written, and has the agent test its riskiest decision on a minimal preview before moving on to assembly, targeted repair, and delivery.

Because the primitives operate on standard image, audio, and video containers, VibeVideoAgent needs no adapters for particular rendering engines: the same seven primitives serve 3D WebGPU/Canvas scenes, React/Remotion interfaces, Cairo and Manim graphics, SVG game simulations, and multi-track TTS/FFmpeg audio (Appendix D). We expose them through the Model Context Protocol (MCP) \[2\] to the native agentic coding CLIs, Claude Code and Codex CLI, with Gemini 3.8 Flash as a fixed perception model, and compare each coding model (Claude Opus 5.5, Claude Sonnet 5.5, and GPT-6 Astra) with its own native agent on all 239 VibeVideoBench tasks. Our contributions are:

- **A perceptual framework for in-production video authoring.** A training-free architecture that keeps dense audiovisual inspection out of the long-horizon coding context, so that agents can check early previews and repair their programs iteratively across heterogeneous rendering pipelines without engine-specific adapters.

- **Multi-clock perception and verification primitives.** A unified multi-clock draft representation and seven primitives for coarse-to-fine exploration, modality-gated requirement checks, comparison with references and earlier revisions on separate clocks, and local signal probes, used under a lightweight staged production protocol.

- **Evaluation with three coding models.** On all 239 tasks, VibeVideoAgent improves L3 over each native agent: +0*.*40 for Claude Opus 5.5 (with 99*.*35% L2), +0*.*24 for GPT-6 Astra (with 99*.*51% L1), and +0*.*13 for Claude Sonnet 5.5. Ablations and trajectory telemetry isolate each component and show how the frequency of verification and the granularity of edits shape the balance between L2 and L3.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

## 2 Related Work

**Code-driven visual and video generation.** Visual programming showed that language models can compose vision modules through executable code \[14, 37\]. Code generation now produces charts and plots \[47, 51\], web pages and interactive artifacts \[35, 55, 58\], and animations \[24, 38\], and MoVer \[28\] verifies generated motion graphics against logical specifications of their motion. For video, TheoremExplainAgent \[21\] and Code2Video \[6\] render educational Manim videos with storyboarding and layout critique, Paper2Video \[59\] and PresentAgent \[33\] turn documents into narrated presentations, Lab2Sim \[15\] turns experiment footage into simulation code, and WavJourney \[25\] composes audio from LLM-written scripts. SenseNova 6.8 Code2Video \[32\] is an open-weight model that renders short videos from the code it writes, OpenMotion \[30\] has coding agents rebuild reference videos as editable HTML, and VibeVideoBench \[10\] benchmarks the task in 12 categories. Most of these systems are tied to one medium or engine, whereas VibeVideoAgent offers one perceptual interface across graphics libraries, browsers, simulation loops, and multi-track audio.

**Agentic 3D scene synthesis and previsualization.** Code also gives explicit control over 3D geometry, layout, and camera \[11, 36, 50\]. Several 3D systems check rendered views with a VLM, for critique \[17\], edit search \[18\], visual question answering on CAD objects \[1\], or multi-agent refinement \[27\], but they look at still renders of a single program state. CineRecon \[40\] and VibePrevisBench \[8\] evaluate multi-shot 4D reconstruction and previsualization, and find that agents fail when they cannot reconcile scene logic in code with what appears on screen. VibeVideoAgent addresses this screen-space gap over time, with reference-to-draft comparison, preview checks, and verification across revisions, and without engine-specific scene-graph extractors.

**Feedback-driven agents.** Agents improve their outputs through self-refinement and reflection \[29, 34\], execution feedback on code \[5, 43\], and agent–computer interfaces \[44, 49, 53\]. With visual feedback, Visual Sketchpad \[16\] lets multimodal models inspect their own sketches, Vision-as-a-Tool \[48\] gives coding agents inspection tools for static HTML, SVG, and 3D assets, and PhysLoop \[7\] refines pixel-space video generators with physics-simulation feedback. Generated video is usually scored after the fact, by benchmark suites \[19\] or multimodal LLM judges \[3\]; VibeVideoAgent instead uses a multimodal model during production, on bounded excerpts and under deterministic validation.

**Agentic video understanding.** For long videos \[9, 13, 41\], agents decide where to look: they compose models through language \[54\], retrieve frames or query a memory \[12, 42\], search images for small details \[45\], or search long videos with tools \[22, 57\]. Sprout \[4\] replaces accumulated video inputs with a textual memory tree built while answering, and VideoACE \[56\] tests whether agents adapt temporal coverage, sampling density, and spatial detail to fast actions. Our work builds on VideoNexus \[26\], which showed that a planner can direct perception run in independent contexts and reason over compact, temporally grounded reports, with no visual tokens in its own context. These methods answer questions about a fixed, finished video. Authoring is different: the media are mutable, incomplete, and spread over source, preview, and film clocks; claims often span audio and vision; and each code edit shifts event timing. VibeVideoAgent therefore adds multi-clock addressing, modality-gated verification, comparison across revisions on separate clocks, and deterministic signal probes.

## 3 Method

VibeVideoAgent lets a general-purpose coding agent check its own video drafts without changing model weights or committing to a rendering library (Figure 2).

### 3.1 Decoupled Perceptual Loop for Video Authoring

A coding agent must produce a target video and its editable source repository from a public brief B and read-only input assets A = {*𝐴*1*, . . . , 𝐴𝑚*} (documents, data tables, images, audio, or reference videos). Over steps *𝑡*= 1*, . . . ,𝑇*, it maintains a mutable codebase *𝑃𝑡*and a reasoning context *𝐶𝑡*, and it may run rendering code to produce an intermediate or final artifact *𝑀𝑡*= R(*𝑃𝑡, 𝜔𝑡*)*,* (1)

where *𝜔𝑡*is the render scope, for example a single design frame, a 3-second preview of Shot 2, or a full rough cut with mixed audio. In a *coupled* multimodal loop, inspecting *𝑀𝑡*over a window of duration Δ*𝑡*at frame rate *𝑓*

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

**(a) Unified multi-clock** Media **specification** σ = (path, \[s, e\], toffset, µ, freq, crop, Ssrc)

**Source clock** t ∈\[0, D\]

s e 0 D extract & re-zero e−s 0 ai bi

**Excerpt clock** τ ∈\[0, e−s\]

Φ at feff ≤16 fps

partial shot render

**Film timeline** tfilm

![Equation 2](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/eq-02.png)

offset

bounded, hashed excerpts σ feed every primitive **(b) Seven stack-agnostic primitives for four production questions**

I **Coarse-to-fine exploration** *What is in my assets or draft?* 1 fps

## II Sourced verification

*Does the draft satisfy requirement* r*?*

## pass

claim r + quote post-validator

## fail

8 fps “peak” 3.1–3.6 s audio

## uncertain

describe\_media 1 fps global index locate\_event refine top-2 at 8 fps inspect\_segment crop, ≤6 frames transcribe\_speech audio only

check\_requirement one quoted claim r per call; evidence must cover Mreq and stay in bounds, else uncertain

## Crop-before-scale

crop first

native-pixel crop, then scale to ≤1280 px

y = x2 then scale

native 1920×1080

sharp text ✓

task-local Finding cache

excerpt bytes + sources Ssrc

SHA-256 snapshot

hit ⇒0 provider calls

## IV Deterministic probing

**III Dual-clock comparison** *Matches the reference? Edit fixed it?* + 1 call

*Playable and signal-compliant?*

![Equation 3](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/eq-03.png)

LUFS −50 dB gap

same hash ⇒unchanged, not resolved

loop seam frozen run -xerror ✓

compare\_media vs. reference or prior finding\_id; each excerpt on its own clock, evidence required on both sides

probe\_media via ffprobe/ffmpeg decode · loudness · silence · motion exact, local signal measurement; **zero model tokens**

grounded Findings ft (verdict, \[ai, bi\], box, SHA) →ledger planned checks: requirements r ∈Q, risk-first rfirst **(c) Lightweight staged protocol with an auditable Finding ledger**

## 0 Plan gate

## 2 Rough-cut assembly

## 1 Minimal preview

stage=preview render pmin; check rfirst early

plan\_production risk-first rfirst and pmin

stage=assembly cuts, captions, A–V sync

## 3 Targeted repair

## 4 Verified delivery

stage=revision patch →re-render →re-compare

stage=final probe\_media, hash, replay

fail →localized fix uncertain →refine window / fps / crop / µ **Finding ledger** requirement\_id modality µ span \[ai, bi\] finding\_id source\_files hashes SHA-256(M) verdict box *auditable chain: defect* →*code edit* →*resolution*

***Figure 2. Architecture of VibeVideoAgent. (a)** A three-clock Media specification *𝜎*addresses assets, stills, partial previews, and full renders, with crop-before-scale magnification and source-file hashing. **(b)** Seven stack-agnostic primitives explore media from coarse to fine, verify sourced requirements across modalities, compare two media on separate clocks, and probe signals without model calls, returning grounded Findings *𝑓𝑡*to an auditable ledger. **(c)** A staged protocol gates planning and then guides preview, assembly, repair, and delivery checks.*

appends raw tokens to *𝐶𝑡*:

| ≈Δ*𝑡* *𝑓𝜏𝑣*+ *𝜏𝑎* *𝐶𝑡*+1 = *𝐶𝑡*⊕*𝑎𝑡*⊕*𝑜*coupled |*𝑜*coupled *,* *,* (2) *𝑡* *𝑡*

where *𝜏𝑣*and *𝜏𝑎*are the token costs per visual frame and per second of audio. Across repeated previews, multi-shot debugging, and synchronization checks, these tokens pile up next to hundreds of lines of rendering code, which raises attention cost and hurts long-horizon programming.

VibeVideoAgent instead uses a *decoupled* loop. Raw media never enter *𝐶𝑡*. Each perceptual query goes to a stateless worker Φ in an isolated, short-lived context (or to a local deterministic analyzer Ψ) and returns a compact, structured *Finding* *𝑓𝑡*= Φ E(*𝑀𝑡, 𝜎𝑡*)*, 𝑞𝑡* *,* | *𝑓𝑡*| ≪|E(*𝑀𝑡, 𝜎𝑡*)|*,* (3)

where E(*𝑀𝑡, 𝜎𝑡*) extracts a bounded excerpt under the sampling specification *𝜎𝑡*and *𝑞𝑡*is a focused perception or verification query. A Finding *𝑓𝑡*= (id*,* verdict*,* summary*,* V) contains a typed verdict, a short summary, and evidence V = {(*𝑚𝑖,* \[*𝑎𝑖, 𝑏𝑖*\]*, 𝜇𝑖, 𝑏*box *,* text*𝑖*)} localized by time interval, modality *𝜇𝑖*∈{visual*,* audio}, and normalized box *𝑏*box ∈\[0*,* 1\]4. Frames and audio stay inside the short-lived call and are discarded afterward, so *𝐶𝑡* stays small and focused on code.

*𝑖* *𝑖*

### 3.2 Unified Multi-Clock Draft Representation

Production media differ from the single video of a question-answering task: they exist at several stages of completion and run on different clocks. A creator may at once handle a 45-second raw clip in inputs/, a static 1920×1080 character sheet, a 4-second preview rendered only for Scene 3 (which starts at 12*.*0 s in the film), and a 30-second rough cut. VibeVideoAgent addresses all of them with one Media specification,

*𝜎*= path*,* \[*𝑠, 𝑒*\]*, 𝑡*offset*, 𝜇, 𝑓*req*,* crop*,* Ssrc *,* (4)

which reconciles three coordinate systems and enforces four invariants (Figure 2a).

Every interval \[*𝑠, 𝑒*\] is given in the *source clock* of path (*𝑠*= *𝑒*= 0 for **Three-clock temporal mapping.** stills). The clip shown to the perception model starts at zero on its own *excerpt clock 𝜏*∈\[0*, 𝑒*−*𝑠*\], which keeps the model from hallucinating timestamps on pre-cut clips. Each evidence span \[*𝑎𝑖, 𝑏𝑖*\] is mapped back deterministically to the source range \[*𝑠*+ *𝑎𝑖, 𝑠*+ *𝑏𝑖*\] and, when *𝑡*offset is given for a partial render, to the *film timeline* \[*𝑡*offset + *𝑠*+ *𝑎𝑖, 𝑡*offset + *𝑠*+ *𝑏𝑖*\].

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

**Crop-before-scale magnification.** Downscaling a 1080p or 4K frame blurs small labels, subscripts, hand gestures, and 3D contact points. Given crop = \[*𝑥, 𝑦, 𝑤, ℎ*\] in source pixels, the extractor first crops the frame at native resolution and then scales the region (up to 1280 px for video and 2048 px for stills); boxes are reported relative to the cropped view.

With *𝜇*= auto, the service inspects the container and selects **Adaptive sampling and modality routing.** audiovisual, visual, or audio, sending both streams only when a query needs sight and sound together. The effective video sampling rate is

*𝑓*req*, 𝑓*max*, 𝐵*frames  *𝑓*eff = min

 *,* (5)

*𝑒*−*𝑠, 𝑓*native

which respects the per-call frame cap *𝐵*frames, the ceiling *𝑓*max = 16 fps, and the native rate *𝑓*native.

**Immutable snapshots and provenance caching.** Drafts are overwritten from one render to the next, so the extractor checks that the file is stable during sampling, stores an immutable excerpt identified by its SHA-256 hash, and records SHA-256 digests of the declared editable source files Ssrc (e.g., scene.py). Repeated queries on unchanged bytes with unchanged parameters are answered from a task-local Finding cache without calling the provider.

### 3.3 Seven Perception and Verification Primitives

Instead of one open-ended prompt that asks a VLM about the video, VibeVideoAgent provides seven primitives, independent of the rendering stack and organized around four questions an author faces during production (Figure 2b; Appendix A lists verdict sets and defaults).

**I. What is in my assets or current draft?** Dense uniform sampling wastes budget and a single sparse pass misses short transitions, so exploration proceeds from coarse to fine. describe\_media returns a 1 fps index of scenes, text, and sounds (or the layout of a still) and is told not to treat an event missed at sparse sampling as absent. locate\_event searches for a queried object, action, or sound; on sparse scans ( *𝑓*eff *\<* 8 fps) it automatically re-queries up to two candidate windows at 8 fps to pin down onsets and cuts. inspect\_segment answers a diagnostic question about a chosen window or pixel crop at 4 fps and can return up to six evidence frames to the coder. transcribe\_speech uploads only the audio and returns timestamped verbatim utterances for cutting dialogue or aligning animation with narration.

**II. Does the draft satisfy a requirement?** Open-ended VLM critiques tend to comment on aesthetics nobody asked about and to overlook subtle constraints, especially on cross-modal timing. check\_requirement instead tests one explicit observable claim (2 fps by default) together with its quoted source and required modalities Mreq ⊆{visual*,* audio}. The claim is passed directly or looked up by requirement\_id in the production plan, and paths inside inputs/ are rejected so that verification always targets a produced draft. A deterministic post-validator maps the model’s raw response (ˆ*𝑣,* V) to

( if V = ∅or Mreq ⊈*𝜇*(V)*,* uncertain (6) ˆ*𝑣* otherwise*,*

*𝑣*final =

where ˆ*𝑣*∈{pass*,* fail*,* uncertain} and *𝜇*(V) is the set of modalities cited in V, computed after discarding evidence whose span exceeds the excerpt or whose box violates 0 ≤*𝑥*1 *\< 𝑥*2 ≤1, 0 ≤*𝑦*1 *\< 𝑦*2 ≤1. For instance, the claim *“the peak marker is visible when the narrator says ‘peak’ ”* requires Mreq = {visual*,* audio}. If the excerpt has no audio or the worker cites only visual evidence, the verdict becomes uncertain, and the agent must supply both streams or widen the window before it can declare success.

**III. Does it match the reference, and did my edit fix the issue?** Reference matching and repair both compare two artifacts whose timings rarely coincide: fixing a delay or trimming a voiceover shifts later timestamps, and a reconstruction only approximates the pacing of its reference. compare\_media places two excerpts \[*𝐸*0*, 𝐸*1\] in a single call, each on its *own* zero-based clock, and requires evidence from both (otherwise uncertain). In *reference mode*, it compares a reference image or clip *𝐸*0 with a draft *𝐸*1 along given focus attributes (layout, camera path, palette, or choreography) and returns changed, unchanged, or uncertain. In *revision mode*, it takes

![Table 1](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/table-01.png)

***Table 1. Main results on VibeVideoBench (239 tasks, 12 categories).** Each coding model’s official **Native Agent** vs. + **VibeVideoAgent** (Gemini 3.8 Flash perception) in identical sandboxes. Scores average the official Gemini 3.8 Flash and Gemini 4 Argon judges (L1/L2 in %; L3 rated 1–5); bold marks the better configuration.*

**L1 Spec** ↑ **L2 Rubric** ↑ **VQ** ↑ **VA** ↑ **CL** ↑ **TM** ↑ **AQ** ↑ **L3 Mean** ↑ **Coding backbone** **Configuration**

**99.92** Native Agent 98.87 4.04 4.08 4.09 4.03 3.89 4.03 Claude Opus 5.5 **+ VibeVideoAgent** **99.35** **4.37** **4.43** **4.46** **4.42** **4.45** **4.43** 98.59

**99.18** **96.36** Native Agent 3.97 4.02 4.03 3.96 3.85 3.97 Claude Sonnet 5.5 **+ VibeVideoAgent** **3.98** **4.05** **4.15** **4.07** **4.25** **4.10** 95.75 94.61

Native Agent 98.93 98.67 4.07 4.09 4.08 3.98 3.94 4.03 GPT-6 Astra **+ VibeVideoAgent** **99.51** **99.15** **4.26** **4.31** **4.29** **4.20** **4.26** **4.27**

the finding\_id of an earlier defect, retrieves the immutable excerpt stored at that failed check (after verifying its hash), and pairs it with the new render. It inherits the parent Finding’s required modalities and asks whether the issue is resolved or persists, reporting any regressions nearby. A hash guard turns resolved into unchanged whenever SHA256(*𝑀*0) = SHA256(*𝑀*1), which catches edits that were never re-rendered, and the ledger diffs the hashes of the declared source\_files, so each defect can be traced to a code edit and its resolution.

**IV. Is the file playable and signal-compliant?** Multimodal models cannot detect a corrupt packet at frame 587, measure loudness in LUFS, flag a 0*.*3 s gap of dead air, or verify a pixel-exact loop from sparse samples. probe\_media runs locally with ffprobe/ffmpeg, makes no API calls, and reports stream metadata plus four measurements: a strict full-stream decode (ffmpeg -xerror); loudness (integrated loudness, loudness range, and true peak); silence (intervals below −50 dB lasting at least 0*.*25 s); and motion (exact frame count, the longest run of frozen frames, and the RGB difference between the first and last frames for loop seams).

### 3.4 Staged Production Protocol

Good perception tools answer *how* to inspect media but not *when*. Left alone, an agent may write an entire multi-minute project before its first check, or never check its riskiest requirement. VibeVideoAgent therefore pairs the primitives with a lightweight staged protocol built around one local planning ledger (Figure 2c).

**Stage 0: plan gate (**plan\_production**).** After reading the brief and listing inputs/, and *before* any code edit, render, or media call (a pre-tool runtime gate enforces this), the agent records a plan (G*,* D*,* Q*,* Bbeats*,* Cchoice*, 𝑟*first*, 𝑝*min). Each requirement *𝑟*∈Q must quote the brief verbatim (checked programmatically against B), state its observable phenomenon and required modalities, and link to at least one ordered beat in Bbeats. This separates what the user asked for from the creative choices Cchoice left to the agent. The agent also names the highest-risk requirement *𝑟*first, whose failure would force the most rework, and the smallest render *𝑝*min that can test it.

In the *minimal preview* stage (stage=preview), the agent **Stages 1–4: preview, assembly, repair, delivery.** explores unfamiliar assets, renders *𝑝*min (a still for typography or character design, a short clip for motion or camera, or an audiovisual slice for narration sync), and checks *𝑟*first before building the remaining beats. In *rough-cut* *assembly* (stage=assembly), it verifies cross-shot properties such as ordering, transitions, caption legibility, and speech-to-graphic sync on cheap rough cuts. In *targeted repair* (stage=revision), an uncertain verdict leads the agent to refine the window, frame rate, crop, or modality instead of guessing an edit, and a fail verdict shows where to patch; the agent then re-renders the affected slice and calls compare\_media(finding\_id, media) to confirm resolved and check the shifted neighbors. In *verified delivery* (stage=final), it runs probe\_media on the encoded MP4, re-verifies requirements that compositing or mixing could break, registers the immutable output with its source files and a replayable render command, and submits.

## 4 Experiments

### 4.1 Experimental Setup

**Benchmark and metrics.** We evaluate on VibeVideoBench \[10\], which has 239 tasks in 12 English and Chinese production categories, such as data storytelling, paper explainers, motion graphics, interactive 3D demos, game

![Table 2](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/table-02.png)

***Table 2. Context decoupling and repair-funnel telemetry on VibeVideoBench (per task).** Worker calls, Findings, and sampled media stay in short-lived perception contexts; *Coding Out Tok* counts the coding model’s output tokens; the last three columns track staged verification and repair convergence.*

## Calls / Sampled Media Coding Out

**Preview Gate** **Failed Checks** **Dual-Clock** **Coding backbone** **Findings** **(Fr. / Audio)** **Tok / Task** **Checked (%)** **Edited (%)** **Resolved (%)**

93.9‡ Claude Opus 5.5 12.0 / 6.2 386 / 171 s 147.9k 77.4 58.3 Claude Sonnet 5.5 12.2 / 7.8 303 / 138 s 206.8k 84.3 75.3 42.5 GPT-6 Astra 50.6 / 23.1 1,297 / 660 s 179.3k 100.0 84.2 65.6

‡ 93*.*9% (138/147) on trajectories with accepted worker Findings (57*.*7% over all 239 tasks); the upfront plan\_production step succeeds on 100*.*0% of tasks for all three models.

simulations, narrative animations, reference-guided reconstructions, and music-driven edits. Agents receive a natural-language brief and read-only assets, cannot call pixel-generation APIs, and must write rendering software that delivers a playable MP4 and an editable source repository. Two official multimodal judges, Gemini 3.8 Flash and Gemini 4 Argon, score every delivery. We report their equal-weight average and per-judge results for **L1** (compliance with technical delivery specifications), **L2** (pass rate over thousands of binary rubric items), and **L3** (five perceptual dimensions rated 1–5: Visual Quality *VQ*, Visual Aesthetics *VA*, Content Logic *CL*, Timing & Motion *TM*, and Audio Quality / A–V Sync *AQ*, and their mean).

Each coding model runs in its native CLI: Claude Code (claude -p, **Controlled single-variable comparison.** effort max) for Claude Opus 5.5 and Claude Sonnet 5.5, and Codex CLI for GPT-6 Astra. All runs use isolated 16-vCPU Linux namespaces with identical rendering libraries and read-only inputs (0444). Every **+ VibeVideoAgent** run registers the same MCP server and a PreToolUse hook that blocks direct reads of raw media, sub-agents, and ad-hoc external API calls, so all perception goes through the seven audited primitives; wall time, provider tokens, and retries are logged. The perception model is fixed to Gemini 3.8 Flash (gemini-3.8-flash). Each + **VibeVideoAgent** delivery is paired with the model’s official **Native Agent** baseline on the same task, and component ablations use Claude Opus 5.5 on a 36-task diagnostic subset (Section 4.3). Hidden rubrics and judges stay outside the authoring filesystem and run only after the output MP4 and source snapshot are frozen by SHA-256.

### 4.2 Main Results

**VibeVideoAgent improves every coding model.** VibeVideoAgent raises the dual-judge L3 Mean of all three models (Table 1), by 0*.*40 for Claude Opus 5.5, 0*.*24 for GPT-6 Astra, and 0*.*13 for Claude Sonnet 5.5. *(i) The largest* *gains are temporal and cross-modal. AQ* improves the most for every model (+0*.*56 for Opus, +0*.*40 for Sonnet, +0*.*32 for Astra), followed by *TM* and *CL*. Native agents often write valid FFmpeg or TTS pipelines whose narration drifts behind transitions, is cut off at shot boundaries, or leaves dead air; modality-gated check\_requirement, transcribe\_speech, and probe\_media expose these failures while the video is still in production. *(ii) The gains* *are not tied to one judge.* Gemini 3.8 Flash is both the perception model and one of the judges. Under this judge, L3 rises from 4*.*14 to 4*.*60 for Opus (124 task wins, 11 losses), from 4*.*10 to 4*.*43 for Sonnet, and from 4*.*11 to 4*.*59 for Astra (121 wins, 16 losses). Under the independent and stricter Argon judge, Opus still gains 0*.*80 pp L2 (98*.*36% →99*.*15%) and 0*.*33 L3 (3*.*91 →4*.*25; 132 wins, 37 losses), and Astra raises L2 from 98*.*38% to 99*.*00%. *(iii) The interface transfers across CLI runtimes.* With VibeVideoAgent, Opus reaches the highest L2 and L3 in Table 1 (4*.*37–4*.*46 on all five dimensions) and Astra the highest L1, so the same MCP interface works in both Claude Code and Codex CLI.

**Verification frequency and edit granularity.** The telemetry in Table 2 reveals three distinct behaviors. *Claude* *Opus 5.5 checks selectively and makes small patches* (+0*.*48 pp L2, +0*.*40 L3). It edits after 77*.*4% (171/221) of failed checks and resolves 58*.*3% (88/151) of dual-clock rechecks with the least coding output of the three models. Under the Argon judge, its narrative animations (N\*) reach 100*.*00% L2 on all 26 tasks, and its paper explainers (PA\*) gain 3*.*03 pp L2. *GPT-6 Astra checks often and patches over many revisions* (+0*.*58 pp L1, +0*.*48 pp L2, +0*.*24 L3). It makes 50*.*6 worker calls per task and has the highest dual-clock resolution rate (65*.*6%, 419/639); its output tokens are spread over 7*.*0 versions (≈25*.*7k each) as local diffs that fix missed rubric items and leave working code alone. *Claude Sonnet 5.5 finds defects but repairs them coarsely* (+0*.*13 L3, −1*.*75 pp L2). It flags 312 fail and 214 uncertain verdicts, and acting on them raises *AQ* by 0*.*40. However, it produces the most coding output and resolves only 42*.*5% (34/80) of its revision comparisons, because it often rewrites whole rendering scripts instead of patching single functions. The rewrites improve pacing and sync but lose secondary static details

![Table 3](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/table-03.png)

***Table 3. Component ablations on the 36-task treatment-blind, capability-stratified subset** (Claude Opus 5.5, Gemini 3.8 Flash perception, dual-judge averages). **(a)** Removing individual primitives. **(b)** Removing the staged production protocol while keeping all seven primitives.*

**L1 Spec** ↑ **L2 Rubric** ↑ **VQ** ↑ **VA** ↑ **CL** ↑ **TM** ↑ **AQ** ↑ **L3 Mean** ↑ **Ablation variant**

*(a) Verification and signal-probing primitives* **100.00** Native coding agent (no perception tools) 96.06 3.87 3.90 3.89 3.76 3.80 3.84 VibeVideoAgent w/o check\_requirement 98.43 98.35 4.27 4.26 4.31 4.26 4.33 4.29 VibeVideoAgent w/o compare\_media 97.38 99.11 4.20 4.37 4.39 4.26 4.28 4.30 VibeVideoAgent w/o probe\_media 95.81 99.03 4.26 4.33 4.40 4.31 4.36 4.33

*(b) Production orchestration* Tools-Only (w/o plan gate & preview gate) 98.95 99.03 4.26 4.27 4.43 4.29 4.34 4.32 **VibeVideoAgent (Full)** **99.50** **4.34** **4.41** **4.46** **4.39** **4.41** **4.40** 98.43

(95*.*87% →92*.*37% Argon L2). Perceptual feedback thus improves rubric compliance and perceptual quality together only when the agent keeps its edits local.

### 4.3 Ablations and In-Production Analysis

**Treatment-blind diagnostic subset.** More than 80% of tasks already reach 100% L2 with Native Opus 5.5, so a random subset leaves little room to separate variants, while selecting tasks by the gains of VibeVideoAgent would bias the comparison through selection and regression to the mean. We therefore build a deterministic subset of 36 tasks (15% of the benchmark) from native-baseline diagnostics and public task metadata alone, before running any ablation. Its four strata cover rubric bottlenecks (12 tasks), reference-grounded assets (8), audiovisual and temporal bottlenecks (10), and median-baseline guardrails (6); see Appendix F.

The full system has the best L2 (3*.*44 pp above Native; 94*.*28% →99*.*11% under Argon) **Component ablations.** and the best score on every L3 dimension (+0*.*56 L3 Mean; Table 3), and each ablation hurts a different aspect of the output. *Without check\_requirement*, rubric precision and coherence suffer most: L2 drops by 1*.*15 pp (1*.*73 pp under Argon), and *CL* and *VA* each fall by 0*.*15. Ad-hoc inspection without quoted claims and required audio and visual evidence misses subtle constraints and accepts guesses from a single modality. *Without compare\_media*, repairs and timing suffer: L3 falls to 4*.*30, with the largest drops on *VQ*, *TM*, and *AQ*. The share of failed checks followed by an edit drops from 94*.*0% (47/50) to 78*.*3% (65/83), and motion fixes, reference mismatches, and audio shifts introduced by edits go unverified. *Without probe\_media*, playability suffers: L1 drops the most (−2*.*62 pp), and L3 falls by 0*.*16 under Argon, because sparse frame sampling cannot replace exact decoding, LUFS loudness, −50 dB silence, and frozen-frame analysis. *Without the staged protocol* (Tools-Only, which keeps all seven primitives but drops plan\_production and the preview gate), L2 falls by 0*.*47 pp (1*.*05 pp under Argon) and L3 to 4*.*32. Preview-gate adherence drops from 97*.*2% to 0*.*0%, and dual-clock resolution falls from 70*.*6% (24/34) to 52*.*2% (12/23), as untested layout and rigging choices turn into expensive late rewrites.

**Context decoupling.** Per task, perception workers process 386 frames and 171 s of audio for Opus 5.5, 303 frames and 138 s (75*.*2k prompt tokens) for Sonnet 5.5, and 1*,*297 frames and 660 s (335*.*0k prompt tokens) for GPT-6 Astra, all outside the coding session, while the Findings stored in state.json average only 0*.*3k–1*.*4k tokens. Replaying the same media through a coding history of 30–50 turns would cost tens of millions of input tokens per task. On an eight-task suite with exact single-turn response sizes (Appendix G), the returned Findings are 6*.*5× smaller than the perceived media (12*.*0× on the long-form explainer PA02), and L2 rises from 90*.*2% to 96*.*0% (Flash) and from 85*.*0% to 94*.*5% (Argon).

Appendix H (Figures 3 and 4) walks through a recorded run on W0448. The agent finds **Qualitative trajectory.** three staging bugs in a render that exited cleanly, confirms both patches with dual-clock compare\_media, and returns uncertain where evidence is incomplete; Flash-judged L2 rises from 76*.*0% to 96*.*0%.

## 5 Limitations

Perception samples bounded frame rates (≤16 fps) and selected intervals, so sub-frame glitches or windows that were never inspected can go unnoticed, even with 8 fps refinement and full-stream decoding. VibeVideoAgent

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

reports unobserved spans and missing modalities as uncertain, and the delivery check certifies that the file plays correctly; it does not certify the absence of semantic defects. Comparing hash-bound clips from before and after an edit shows that a rendered symptom changed after a declared edit. This is an observation and not a causal proof over program branches: an edit to a shared animation helper can affect beats that were never inspected if the agent skips neighbor checks. Finally, the external perception model (Gemini 3.8 Flash) can misread dense overlapping text or fine 3D depth ordering unless the agent requests a crop or evidence frames, intermediate renders add compute and latency, and the behavior of commercial APIs may change with provider updates.

## 6 Conclusion

Code-driven video generation gives agents precise control over layout, motion, sound, and camera, provided they can see and check what their code renders. VibeVideoAgent provides this feedback without filling the coding context with media: a multi-clock media specification and seven primitives, used under a lightweight staged protocol, let the agent catch defects early and verify its repairs across heterogeneous rendering stacks. On all 239 VibeVideoBench tasks, it improves holistic audiovisual quality for three frontier coding models (up to +0*.*40 L3 and +0*.*56 on A–V sync) while raw media stay outside the coding session, and when the agent edits locally, rubric adherence and perceptual quality improve together. Future work includes guidance on edit locality for smaller coding models, adaptive scheduling of preview fidelity, open-weight perception models, and dedicated engines for 4D previsualization \[8\].

## References

\[1\] Kamel Alrashedy, Pradyumna Tambwekar, Zulfiqar Zaidi, Megan Langwasser, Wei Xu, and Matthew Gombolay. Generating CAD code with vision-language models for 3D designs. *arXiv preprint arXiv:2410.05340*, 2024.

\[2\] Anthropic. Introducing the Model Context Protocol. https://www.anthropic.com/news/model-context-protocol, 2024.

\[3\] Dongping Chen, Ruoxi Chen, Shilin Zhang, Yinuo Liu, Yaochen Wang, Huichi Zhou, Qihui Zhang, Yao Wan, Pan Zhou, and Lichao Sun. MLLM-as-a-Judge: Assessing multimodal LLM-as-a-Judge with vision-language benchmark. In *Proceedings of the International Conference on Machine Learning (ICML)*, 2024.

\[4\] Wei Chen, Xuanyu Zheng, Yancheng Long, Haoyang Xu, Kaiyu Jiang, Bin Wen, Tingting Gao, Han Li, and Long Chen. Sprout: Building dynamic memory while reasoning for agentic video understanding. *arXiv* *preprint arXiv:2609.35497*, 2026.

\[5\] Xinyun Chen, Maxwell Lin, Nathanael Schärli, and Denny Zhou. Teaching large language models to self-debug. In *International Conference on Learning Representations (ICLR)*, 2024.

\[6\] Yanzhe Chen, Kevin Qinghong Lin, and Mike Zheng Shou. Code2Video: A code-centric paradigm for educational video generation. In *Proceedings of the International Conference on Machine Learning (ICML)*, 2026.

\[7\] Yuxuan Chen, Xiaojie Li, Hao Chen, Juncheng Ma, Kewei Zhang, Zhongjing Du, Guoqiang Wei, Fangfang Wang, Zhen Dong, Zhiyang Dou, Liming Zhao, Yan Zeng, Jianwei Zhang, and Daquan Zhou. PhysLoop: Harnessing LLMs’ physics awareness for self-improving video generation models. *arXiv preprint arXiv:2611.16748*, 2026.

\[8\] Yuzhe Chen, Muxi Diao, Lele Yang, Wenbin Xu, Xuyang Liu, Qile Su, Changyi Liu, Jiankang Chen, Kaiyu Jiang, Haoyu Zhang, Hongyi Fu, Jianxiong Wang, Tianke Zhang, Haonan Fan, Yingxin Li, Bingyi Li, Xu Wang, Xuanyu Zheng, Bin Wen, Tingting Gao, Wentao Zhang, and Jiale Cao. VibePrevisBench: Evaluating agentic coding for 4D scene generation in Blender. *arXiv preprint arXiv:2611.15789*, 2026.

\[9\] Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, et al. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. *arXiv preprint arXiv:2507.06261*, 2025.

\[10\] Muxi Diao, Wenbin Xu, Lele Yang, Xuyang Ma, Yuzhe Chen, Jiankang Chen, Kaiyu Jiang, Changyi Liu, Haoyu Zhang, Hongyi Fu, Jianxiong Wang, Tianke Zhang, Haonan Fan, Yingxin Li, Bingyi Li, Xu Wang, Xuanyu Zheng, Bin Wen, Tingting Gao, Han Li, Wentao Zhang, Weiran Xu, Kongming Liang, and Zhanyu Ma. VibeVideoBench: Evaluating multimodal agents on code-driven video generation. *arXiv preprint* *arXiv:2610.35864*, 2026.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

\[11\] Yuhao Du, Shunian Chen, Wenbo Zan, Peizhao Li, Mingxuan Wang, et al. BlenderLLM: Training large language models for computer-aided design with self-improvement. *arXiv preprint arXiv:2412.14203*, 2024.

\[12\] Yue Fan, Xiaojian Ma, Rujie Wu, Yuntao Du, Jiaqi Li, Zhi Gao, and Qing Li. VideoAgent: A memoryaugmented multimodal agent for video understanding. In *Proceedings of the European Conference on Computer* *Vision (ECCV)*, 2024.

\[13\] Chaoyou Fu, Yuhan Dai, Yongdong Luo, Lei Li, Shuhuai Ren, Renrui Zhang, Zihan Wang, Chenyu Zhou, Yunhang Shen, Mengdan Zhang, Peixian Chen, Yanwei Li, Shaohui Lin, Sirui Zhao, Ke Li, Tong Xu, Xiawu Zheng, Enhong Chen, Caifeng Shan, Ran He, and Xing Sun. Video-MME: The first-ever comprehensive evaluation benchmark of multi-modal LLMs in video analysis. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 24108–24118, 2025.

\[14\] Tanmay Gupta and Aniruddha Kembhavi. Visual programming: Compositional visual reasoning without training. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 14953–14962, 2023.

\[15\] Xusen Hei, Jiali Chen, Jinyu Yang, and Yi Cai. Lab2Sim: Turning real-world experiment videos into interactive virtual experiments. *arXiv preprint arXiv:2611.02928*, 2026.

\[16\] Yushi Hu, Weijia Shi, Xingyu Fu, Dan Roth, Mari Ostendorf, Luke Zettlemoyer, Noah A Smith, and Ranjay Krishna. Visual Sketchpad: Sketching as a visual chain of thought for multimodal language models. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2024.

\[17\] Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A. Ross, Cordelia Schmid, and Alireza Fathi. SceneCraft: An LLM agent for synthesizing 3D scene as Blender code. *arXiv preprint arXiv:2403.01248*, 2024.

\[18\] Ian Huang, Guandao Yang, and Leonidas Guibas. BlenderAlchemy: Editing 3D graphics with vision-language models. *arXiv preprint arXiv:2404.17672*, 2024.

\[19\] Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, et al. VBench: Comprehensive benchmark suite for video generative models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024.

\[20\] Weijie Kong, Qi Tian, Zijian Zhang, Rox Min, Zuozhuo Dai, Jin Zhou, Jiangfeng Xiong, Xin Li, Bo Wu, Jianwei Zhang, et al. HunyuanVideo: A systematic framework for large video generative models. *arXiv* *preprint arXiv:2412.03603*, 2024.

\[21\] Max Ku, Cheuk Hei Chong, Jonathan Leung, Krish Shah, Alvin Yu, and Wenhu Chen. TheoremExplainAgent: Towards video-based multimodal explanations for LLM theorem understanding. In *Proceedings of the Annual* *Meeting of the Association for Computational Linguistics (ACL)*, 2025.

\[22\] Jingyang Lin, Jialian Wu, Jiang Liu, Ximeng Sun, Ze Wang, Xiaodong Yu, Jiebo Luo, Zicheng Liu, and Emad Barsoum. VideoSeek: Long-horizon video agent with tool-guided seeking. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, 2026.

\[23\] Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, and Percy Liang. Lost in the middle: How language models use long contexts. *Transactions of the Association for* *Computational Linguistics*, 12:157–173, 2024.

\[24\] Vivian Liu, Rubaiat Habib Kazi, Li-Yi Wei, Matthew Fisher, Timothy Langlois, Seth Walker, and Lydia Chilton. LogoMotion: Visually-grounded code synthesis for creating and editing animation. *arXiv preprint* *arXiv:2405.07065*, 2024.

\[25\] Xubo Liu, Zhongkai Zhu, Haohe Liu, Yi Yuan, Meng Cui, Qiushi Huang, Jinhua Liang, Yin Cao, Qiuqiang Kong, Mark D. Plumbley, and Wenwu Wang. WavJourney: Compositional audio creation with large language models. *arXiv preprint arXiv:2307.14335*, 2023.

\[26\] Yancheng Long, Xuanyu Zheng, Wei Chen, Luoyuan Zhang, Haoyang Xu, Bin Wen, and Tingting Gao. VideoNexus: Video perception beyond the reasoning context. *arXiv preprint arXiv:2611.21392*, 2026.

\[27\] Sining Lu, Guan Chen, Nam Anh Dinh, Itai Lang, Ari Holtzman, and Rana Hanocka. LL3M: Large language 3D modelers. *arXiv preprint arXiv:2508.08228*, 2025.

\[28\] Jiaju Ma and Maneesh Agrawala. MoVer: Motion verification for motion graphics animations. *ACM* *Transactions on Graphics*, 2025.

\[29\] Aman Madaan, Niket Tandon, Prakhar Gupta, Skyler Hallinan, Luyu Gao, Sarah Wiegreffe, Uri Alon, Nouha

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

Dziri, Shrimai Prabhumoye, Yiming Yang, et al. Self-Refine: Iterative refinement with self-feedback. In

*Advances in Neural Information Processing Systems (NeurIPS)*, 2023.

\[30\] nexu-io. OpenMotion: A full-stack agentic video studio. https://github.com/nexu-io/openmotion, 2026. GitHub repository.

\[31\] Adam Polyak, Amit Zohar, Andrew Brown, Andros Tjandra, Animesh Sinha, Ann Lee, Apoorv Vyas, Bowen Shi, Chih-Yao Ma, Ching-Yao Chuang, et al. Movie Gen: A cast of media foundation models. *arXiv preprint* *arXiv:2410.13720*, 2024.

\[32\] SenseNova Team. SenseNova 6.8 Code2Video: A first step toward code-driven video creation with small open models. https://github.com/OpenSenseNova/SenseNova-6.8-Code2Video, 2026. GitHub repository.

\[33\] Jingwei Shi, Zeyu Zhang, Biao Wu, Yanjie Liang, Meng Fang, Ling Chen, and Yang Zhao. PresentAgent: Multimodal agent for presentation video generation. *arXiv preprint arXiv:2507.04036*, 2025.

\[34\] Noah Shinn, Federico Cassano, Edward Berman, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao. Reflexion: Language agents with verbal reinforcement learning. In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2023.

\[35\] Chenglei Si, Yanzhe Zhang, Ryan Li, Zhengyuan Yang, Ruibo Liu, and Diyi Yang. Design2Code: Benchmarking multimodal code generation for automated front-end engineering. In *Proceedings of the Conference of the* *North American Chapter of the Association for Computational Linguistics (NAACL)*, 2025.

\[36\] Chunyi Sun, Junlin Han, Weijian Deng, Xinlong Wang, Zishan Qin, and Stephen Gould. 3D-GPT: Procedural 3D modeling with large language models. *arXiv preprint arXiv:2310.12945*, 2023.

\[37\] Dídac Surís, Sachit Menon, and Carl Vondrick. ViperGPT: Visual inference via Python execution for reasoning. In *Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 11888–11898, 2023.

\[38\] Tiffany Tseng, Ruijia Cheng, and Jeffrey Nichols. Keyframer: Empowering animation design using large language models. *arXiv preprint arXiv:2402.06071*, 2024.

\[39\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint* *arXiv:2503.20314*, 2025.

\[40\] Jialei Wang, Zehan Wang, XiaoYang Wu, Ziang Zhang, Siyu Chen, Jiaer Huang, Yujia Zhang, Tianyu Pang, and Hengshuang Zhao. CineRecon: Benchmarking frontier models for agentic cinematic reconstruction. *arXiv* *preprint arXiv:2610.16577*, 2026.

\[41\] Weihan Wang, Zehai He, Wenyi Hong, Yean Cheng, Xiaohan Zhang, Ji Qi, Ming Ding, Xiaotao Gu, Shiyu Huang, Bin Xu, Yuxiao Dong, and Jie Tang. LVBench: An extreme long video understanding benchmark. In *Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 22958–22967, 2025.

\[42\] Xiaohan Wang, Yuhui Zhang, Orr Zohar, and Serena Yeung-Levy. VideoAgent: Long-form video understanding with large language model as agent. In *Proceedings of the European Conference on Computer Vision (ECCV)*, 2024.

\[43\] Xingyao Wang, Yangyi Chen, Lifan Yuan, Yizhe Zhang, Yunzhu Li, Hao Peng, and Heng Ji. Executable code actions elicit better LLM agents. In *Proceedings of the International Conference on Machine Learning* *(ICML)*, 2024.

\[44\] Xingyao Wang, Boxuan Li, Yufan Song, Frank F. Xu, Xiangru Tang, Mingchen Zhuge, Jiayi Pan, Yueqi Song, Bowen Li, Jaskirat Singh, et al. OpenHands: An open platform for AI software developers as generalist agents. In *International Conference on Learning Representations (ICLR)*, 2025.

\[45\] Penghao Wu and Saining Xie. V\*: Guided visual search as a core mechanism in multimodal LLMs. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024.

\[46\] Weijia Wu, Zeyu Zhu, and Mike Zheng Shou. Automated movie generation via multi-agent CoT planning. *arXiv preprint arXiv:2503.07314*, 2025.

\[47\] Cheng Yang, Chufan Shi, Yaxin Liu, Bo Shui, Junjie Wang, Mohan Jing, Linran Xu, Xinyu Zhu, Siheng Li, Yuxiang Zhang, Gongye Liu, Xiaomei Nie, Deng Cai, and Yujiu Yang. ChartMimic: Evaluating LMM’s cross-modal reasoning capability via chart-to-code generation. In *International Conference on Learning* *Representations (ICLR)*, 2025.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

\[48\] Haolin Yang, Wenshan Wu, Jin Jiang, Yu Cheng, Yan Xia, Ting Song, Yangyu Huang, Zhiliang Peng, Wenhui Wang, Hangbo Bao, Yuzhe Zhang, Wen-Da Wei, Tengchao Lv, Li Dong, Lei Cui, and Furu Wei. Vision-as-a-Tool: Visual harness for multimodal agentic coding. *arXiv preprint arXiv:2611.17797*, 2026.

\[49\] John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. SWE-agent: Agent-computer interfaces enable automated software engineering. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2024.

\[50\] Yue Yang, Fan-Yun Sun, Luca Weihs, Eli VanderBilt, Alvaro Herrasti, Winson Han, Jiajun Wu, Nick Haber, Ranjay Krishna, Lingjie Liu, Chris Callison-Burch, Mark Yatskar, Aniruddha Kembhavi, and Christopher Clark. Holodeck: Language guided generation of 3D embodied AI environments. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024.

\[51\] Zhiyu Yang, Zihan Zhou, Shuo Wang, Xin Cong, Xu Han, Yukun Yan, Zhenghao Liu, Zhixing Tan, Pengyuan Liu, Dong Yu, Zhiyuan Liu, Xiaodong Shi, and Maosong Sun. MatPlotAgent: Method and evaluation for LLM-based agentic scientific data visualization. *arXiv preprint arXiv:2402.11453*, 2024.

\[52\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, Ming Ding, Shiyu Huang, Jiazheng Xu, Yuanming Yang, Wenyi Hong, Xiaohan Zhang, Guanyu Feng, et al. CogVideoX: Text-to-video diffusion models with an expert transformer. In *International Conference on Learning Representations (ICLR)*, 2025.

\[53\] Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct: Synergizing reasoning and acting in language models. In *International Conference on Learning Representations* *(ICLR)*, 2023.

\[54\] Andy Zeng, Maria Attarian, Brian Ichter, Krzysztof Choromanski, Adrian Wong, Stefan Welker, Federico Tombari, Aveek Purohit, Michael Ryoo, Vikas Sindhwani, Johnny Lee, Vincent Vanhoucke, and Pete Florence. Socratic Models: Composing zero-shot multimodal reasoning with language. In *International Conference on* *Learning Representations (ICLR)*, 2023.

\[55\] Chenchen Zhang, Yuhang Li, Can Xu, Jiaheng Liu, Ao Liu, Changzhi Zhou, Ken Deng, Dengpeng Wu, Guanhua Huang, Kejiao Li, et al. ArtifactsBench: Bridging the visual-interactive gap in LLM code generation evaluation. *arXiv preprint arXiv:2507.04952*, 2025.

\[56\] Luoyuan Zhang, Xuanyu Zheng, Yancheng Long, Haoyang Xu, Bin Wen, and Tingting Gao. VideoACE: Benchmarking agentic video understanding through high-frame-rate actions. *arXiv preprint arXiv:2611.24184*, 2026.

\[57\] Xiaoyi Zhang, Zhaoyang Jia, Zongyu Guo, Jiahao Li, Bin Li, Houqiang Li, and Yan Lu. Deep Video Discovery: Agentic search with tool use for long-form video understanding. In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2025.

\[58\] Zhongyi Zhang, Jingyu Xiao, Shuqing Li, and Michael R. Lyu. AnimWeb-Bench: Benchmarking animated webpage code generation from videos. *arXiv preprint arXiv:2611.09769*, 2026.

\[59\] Zeyu Zhu, Kevin Qinghong Lin, and Mike Zheng Shou. Paper2Video: Automatic video generation from scientific papers. *arXiv preprint arXiv:2510.05096*, 2025.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

## A Primitive and Protocol Details

Table 4 summarizes the seven primitives of Section 3.3 with their verdict sets and default settings. Appendices B–E

give the exact tool contracts, the deterministic validation rules, the workflow guidance, and the runtime isolation;

Appendices F–H describe how the ablation subset was built, the eight-task payload audit, and a recorded production

trajectory.

**Table 4. The seven production primitives of VibeVideoAgent.** The first six call the decoupled perception worker on bounded

excerpts; probe\_media runs deterministically on the local host and makes no model calls.

## Role Primitive Verdict set

## Primary in-production purpose

describe\_media observed, uncertain 1 fps global timeline index or still layout overview. Query search plus automatic 8 fps refinement on ≤2

locate\_event observed, uncertain windows.

inspect\_segment observed, uncertain Focused local or cropped Q&A (4 fps default) plus ≤6 evidence frames.

transcribe\_speech observed, uncertain Audio-only speech transcription in the original language with timestamps.

I. Coarse-to-fine

exploration

II. Sourced check\_requirement pass, fail, uncertain Tests one sourced claim with enforced multi-stream

contract check evidence.

resolved, persists,

III. Dual-clock changed, unchanged, compare\_media Aligns two independent clocks for reference-to-draft

comparison uncertain matching or finding\_id-anchored revision verification.

IV. Signal probe\_media measured JSON Local stream specifications, strict decode, LUFS loud-

probing ness, −50 dB silence, repeated-frame runs, and RGB loop-seam difference.

locate\_event returns uncertainty intervals around event boundaries. When

**Additional primitive details.**

refine=True and the scan is sparse ( *𝑓*eff *\<* 8 fps), it extracts up to two candidate windows padded by ±1/ *𝑓*eff

seconds and re-queries them at 8 fps, which resolves fast motion onsets and cut points without manual bookkeeping.

inspect\_segment with evidence\_frames=True extracts up to six representative JPEG frames from the constant-

frame-rate excerpt that the perception model saw and returns them to the coding agent for visual confirmation.

transcribe\_speech drops all video tracks and uploads only lightweight Opus audio (audio/ogg); it returns

verbatim utterances with start and end times, flags inaudible words, and answers locally without a model call

if the container has no audio track. check\_requirement accepts a claim either directly (standalone mode) or

by requirement\_id from the production plan. compare\_media requires evidence citations on both excerpts

({*𝑚𝑖*: *𝑒𝑖*∈V} = {0*,* 1}), and in revision mode it requires the parent Finding’s required\_evidence modalities

on both excerpts. probe\_media also reports codec, resolution, frame rate, sample rate, channels, and duration.

plan\_production returns deduplicated diagnostics in a single turn for requirements not linked to any beat, quotes

that are not verbatim, and invalid inputs/ paths.

## B Complete MCP Tool Schemas

Every perceptual primitive in VibeVideoAgent accepts the unified Media object:

• path (str, required): workspace-relative path to a supplied asset, still image, audio file, partial preview, or encoded video.

• start, end (float, default 0, None): source-clock interval in seconds (0 ≤start *\<* end ≤duration; omitted on stills).

• timeline\_offset (float | None): global film-timeline seconds corresponding to source time zero of a partial render.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

• modality ("auto" | "visual" | "audio" | "audiovisual", default "auto"): stream selection; auto inspects container tracks.

• fps (float | None, 0 *\<* fps ≤16): requested sampling rate, capped automatically by the configurable per-call frame budget (*𝐵*frames = 128 in production workflow runs; 256 schema default) and the native frame rate.

• crop (\[x, y, width, height\] | None): source-pixel region cropped *before* downscaling.

• source\_files (list\[str\], at most 32): workspace-relative editable source files hashed with SHA-256 at inspection time.

Table 5 lists all production and management interfaces exposed by the VibeVideoAgent MCP server.

**Table 5. Complete MCP interface of VibeVideoAgent.** Management interfaces (plan\_production, register\_artifact,

submit\_delivery, status) execute locally with zero model calls.

## Tool Key arguments

plan\_production goal, deliverables, requirements, beats, creative\_choices, first\_requirement, preview, risk

## Returned payload and invariants

Validates each verbatim prompt\_quote against prompt.txt,

checks complete requirement-to-beat coverage (deduplicated

diagnostics), and unlocks coding and rendering.

describe\_media media, focus 1 fps sparse scene, text, and sound timeline or still layout; navigation only.

locate\_event media, query, refine=True Candidate occurrences with boundary intervals plus up to two automatic 8 fps refinement Findings.

4 fps local diagnostic Finding; optionally attaches ≤6

inspect\_segment media, question, evidence\_frames=False CFR-sampled JPEG frames to the MCP response.

transcribe\_speech media Extracts 64 kbps Opus audio only; returns verbatim segments with timestamps and a language tag (no API call if silent).

requirement\_id, media, stage ∈

check\_requirement Looks up the planned observable, prompt\_quote, and {preview, assembly, final} required evidence modalities; rejects inputs/ paths; returns pass/fail/uncertain.

Dual-clock comparison over \[*𝐸*0*, 𝐸*1\]; inherits media, (reference + focus) ⊕

compare\_media finding\_id required\_evidence, tracks

changed\_declared\_sources, and blocks same-SHA

resolved.

path, measurements ⊆{decode,

probe\_media Local ffprobe/ffmpeg stream specifications, strict decode check, LUFS and true peak, −50 dB silence spans, frozen runs, motion, loudness, silence} and RGB seam difference.

register\_artifact video, source\_files, render\_command, role="output"

Snapshots the immutable 0444 MP4 and source tree under

artifacts/vXXXX/ with a SHA-256 manifest (optional

repair\_id, runtime\_trace).

submit\_delivery artifact\_id=None, notes="" Verifies full-stream decode, delivery specifications, and preview-gate completion (or an explicit exception note); writes verification.json.

status Returns the recorded production\_plan, cumulative (none) observation budget, registered artifacts, and workflow\_checks ledger (survives context compaction).

## C Deterministic Finding Validation Rules

Every structured JSON response from the perception worker (media\_worker.py) must conform to the schema

{summary*,* verdict*,* evidence} and pass five controller-enforced checks before entering state.json:

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

1. **Excerpt index bounds.** Each evidence row’s media\_index must reference a valid input excerpt (0 for single-media calls; {0*,* 1} for compare\_media).

2. **Temporal and modality containment.** Evidence times must satisfy 0 ≤start ≤end ≤duration + 10−3

on the referenced excerpt’s clock, and modality ∈{visual*,* audio} must be compatible with the excerpt’s

extracted tracks.

3. **Normalized box validity.** Non-empty boxes are permitted only on visual evidence and must satisfy 0 ≤*𝑥*1 *\< 𝑥*2 ≤1 and 0 ≤*𝑦*1 *\< 𝑦*2 ≤1.

4. **Cross-excerpt and cross-modality completeness.** If any supplied excerpt receives no evidence rows, or any modality in required\_evidence lacks a cited evidence row on an excerpt, the verdict is deterministically downgraded to uncertain.

5. **Comparison-mode and byte-identity guards.** Reference-mode compare\_media cannot emit revision verdicts (resolved/persists); revision-mode compare\_media emitting resolved when SHA256(*𝐸*src 0) = SHA256(*𝐸*src 1) is downgraded to unchanged.

**D Production Workflow Guidance and Cross-Stack Generality**

**General production workflow policy.** In VibeVideoAgent runs, the system prompt is extended with short

five-step guidance: (1) read prompt.txt, task.json, and the input inventory, then call plan\_production to

separate quoted requirements from creative choices and select the smallest render capable of testing the highest-risk

decision; (2) resolve unfamiliar input assets via describe\_media, locate\_event, transcribe\_speech, or

inspect\_segment; (3) render the minimal preview early and verify first\_requirement at stage=preview

before scaling to the remaining beats; (4) assemble the remaining beats, inspect cut boundaries and A–V synchro-

nization at stage=assembly, and verify code repairs via compare\_media(finding\_id, media); and (5) run

probe\_media and stage=final checks on the exact encoded delivery file before calling register\_artifact

and submit\_delivery.

**Zero-adapter operation across heterogeneous rendering pipelines.** All primitives operate on standard images,

audio streams, and video containers, and provenance can be bound to any source file, so no engine-specific adapters

are needed: the seven MCP tool schemas and validation rules stay the same whichever rendering stack the coding

agent chooses for a brief. (1) In headless-browser and interactive 3D WebGPU/Canvas pipelines (Playwright,

HTML/CSS, Three.js, React/Remotion), minimal previews capture single DOM or viewport stills or short frame-

stepped clips to check layout legibility, 3D cutaway framing, and CSS/Canvas easing before full capture. (2) In Python

vector, scientific, and game-simulation pipelines (Cairo, Pillow, SVG, Manim), early previews check coordinate

geometry, mathematical notation, and sprite state transitions, and compare\_media(reference, focus) aligns

drafts with supplied reference visuals or motion specifications. (3) In narrated and music-driven pipelines

(edge-tts, SciPy synthesis, FFmpeg filtergraphs), transcribe\_speech, audiovisual check\_requirement,

and probe\_media(loudness, silence) enforce speech-to-graphic timing and clean audio mixing without

engine-specific plugins.

## E Runtime Isolation and Post-Freeze Evaluation

Each task executes in an isolated Linux user, mount, and PID namespace with its own CLI runtime configuration

directory (Claude Code for Claude models; Codex CLI for GPT-6 Astra) and locked MCP settings. The

perception\_gate.py hook intercepts every PreToolUse event, logs its decision to perception\_gate.jsonl,

and denies (i) direct Read calls on binary image, audio, video, or PDF files; (ii) sub-agent or alternative MCP

invocations; (iii) writes outside workspace/ or inside the read-only workspace/inputs/; and (iv) shell commands

that attempt to invoke external model endpoints or inspect API credentials. Official benchmark rubrics and VLM or

scene judges reside outside the task filesystem and are executed only after run.json reaches a terminal state and

the delivered MP4 hash is frozen.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

## F Ablation Subset Construction

More than 80% of the benchmark tasks already reach 100% L2 under Native Opus 5.5, so uniform random sampling

squeezes the differences between variants against the ceiling, while selecting tasks by the gains of **+ VibeVideoAgent**

would introduce post-hoc selection and regression-to-the-mean bias. We therefore build a deterministic, treatment-

blind, capability-stratified subset of 36 tasks (15% of VibeVideoBench) only from native-baseline diagnostics and

public task metadata, before running any ablation. It has four strata:

• **Rubric-bottleneck stratum (**12 **tasks):** multi-constraint briefs with Native L2 *\<* 98*.*0%, stressing upfront requirement decomposition and sourced contract verification.

• **Reference-grounded asset stratum (**8 **tasks):** tasks supplying external video, image, or audio assets in inputs/ (sorted by lowest Native L3), directly exercising coarse-to-fine asset exploration and reference-mode compare\_media.

• **Audiovisual and temporal bottleneck stratum (**10 **tasks):** audio-mandated tasks with the lowest baseline L3 and *AQ* scores, stressing modality-gated check\_requirement, transcribe\_speech, and probe\_media.

• **Median-baseline guardrail stratum (**6 **tasks):** standard tasks across major categories (D, W, ZH) with Native L2 = 100% and median Native L3 ≈4*.*00, verifying that closed-loop inspection does not over-edit already

![Table 6](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/table-04.png)

**Table 6. Eight-task diagnostic payload compression and dual-judge audit** (Claude Opus 5.5 + VibeVideoAgent in CC

2.1.325 vs. the archived official Native Opus 5.5 rollout v4\_claude\_opus\_sub on VibeVideoBench). Tasks span five

development cases (W0448, W0100, D0032, D0054, D0060) and three held-out hard cases selected before generation as the tasks

with the lowest paired baseline pass rates (W0154, R0009, PA02). *Calls (Find.) / Fr.* reports total perception-worker calls,

Findings accepted after deterministic post-validation, and sampled frames; *Perceived* and *Returned* compare matched Gemini 3.8

Flash prompt tokens on accepted Findings (38*.*1k mean across all worker attempts) with full serialized MCP Finding JSON

tokens (≈4 B/token; no evidence-frame JPEGs requested). L3 averages the 1–5 dimensions (*AQ* omitted on brief-permitted

silent deliveries W0448 and W0154).

**Perceptual context telemetry** **Gemini 3.8 Flash judge** **Gemini 4 Argon judge**

**Task** **Calls (Find.) / Fr. Perceived** **Returned** **L2 (%)** **L3** **L2 (%)** **L3**

5.8k (5*.*5×) 76*.*0 →**96.0** 3*.*60 →**4.75** 95*.*8 →95*.*8 3*.*60 →**3.75**

W0448 13 (12) / 412 32.1k

2.2k (6*.*8×) 95*.*5 →**100.0** 3*.*60 →**4.00** **89.6** →88*.*7 3*.*20 →**3.40**

W0100 6 (5) / 180 15.2k 5.1k (3*.*3×) 100*.*0 →100*.*0 4*.*00 →4*.*00 100*.*0 →100*.*0 **5.00** →4*.*80

D0032 15 (11) / 243 16.7k 8.4k (4*.*7×) 100*.*0 →100*.*0 4*.*00 →4*.*00 100*.*0 →100*.*0 4*.*00 →4*.*00

D0054 17 (15) / 362 39.7k 4.5k (5*.*6×) 100*.*0 →100*.*0 5*.*00 →5*.*00 100*.*0 →100*.*0 3*.*80 →**4.00**

D0060 14 (8) / 362 25.0k 2.0k (4*.*4×) 62*.*7 →**83.1** 2*.*40 →**3.75** 13*.*8 →**84.8** 1*.*60 →**3.50**

W0154† 5 (4) / 100 9.1k 7.0k (6*.*1×) 92*.*7 →92*.*7 3*.*60 →**4.80** 91*.*9 →**92.1** 3*.*60 →**3.80**

R0009† 14 (13) / 562 42.8k 8.8k (12*.*0×) 94*.*5 →**96.4** 4*.*00 →**5.00** 89*.*3 →**94.5** 3*.*80 →3*.*80

PA02† 13 (13) / 1106 105.6k

**5.5k (**6*.*5×) 90*.*2 →**96.0** 3*.*77 →**4.41** 85*.*0 →**94.5** 3*.*58 →**3.88**

**Mean (8)** **12.1 (10.1) / 416** **35.8k**

†Held-out hard tasks selected before generation; L2/L3 show Native →Ours; the stage=preview gate is checked on 8/8 (100%) tasks.

Table 6 reports exact single-turn MCP response sizes on the eight-task Opus 5.5 diagnostic suite. The agent passes

the upfront plan\_production and stage=preview gates on all eight tasks and requests no evidence\_frames

attachments, so the coding context stays purely textual. Each task makes 12*.*1 worker calls on average, of which 10*.*1

yield accepted Findings; about 2*.*0 calls per task are rejected by the deterministic Finding validator because the

model’s evidence falls outside the excerpt bounds. The short-lived worker calls take in 35*,*767 multimodal prompt

tokens per task (up to 105*,*606 tokens over 1*,*106 frames and 884 s of narration on the long-form paper explainer

PA02) and return only 5*,*465 serialized Finding tokens to the coding session. This is a 6*.*5× reduction for a single pass

(12*.*0× on PA02), before any replay of multi-turn history. On these harder diagnostic cases, VibeVideoAgent raises

L2 from 90*.*2% to 96*.*0% (L3 3*.*77 →4*.*41) under Gemini 3.8 Flash and from 85*.*0% to 94*.*5% (L3 3*.*58 →3*.*88)

under Gemini 4 Argon, including a 71*.*1 pp gain (13*.*8% →84*.*8%) on the held-out hard task W0154.

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

## H Recorded Production Trajectory

Figure 3 traces one complete recorded run of VibeVideoAgent (Claude Opus 5.5) on VibeVideoBench task W0448.

The task asks for a 20*.*0 s (1920×1080, 30 fps) wordless life story in six stages (*Childhood*, *Youth*, *9–5*, *Family*,

*Aging*, *Farewell*), anchored by a recurring red button (#D94C3A) that opens and closes the film as a seamless loop.

Before any rendering code is written, plan\_production extracts 13 verbatim-quoted requirements across 7 beats

and marks multi-age character identity (R\_identity) as the highest-risk decision. The agent tests it first on a single

rendered lineup still (previews/lineup.png) with check\_requirement(stage=preview), which returns pass

(box \[0*.*07*,* 0*.*44*,* 0*.*55*,* 0*.*82\]). The agent then scales the verified rig to the first 600-frame film v1.mp4, which passes

the opening, office, and aging checks, but assembly-stage checks return three fail verdicts. In *Youth* (\[4*.*18*,* 5*.*05\] s,

box \[0*.*69*,* 0*.*48*,* 0*.*81*,* 0*.*82\]), the protagonist catches the backpack and holds it down in hand instead of slinging it

onto the shoulder. In *Family* (\[9*.*90*,* 11*.*65\] s), no laptop lid closes before the character stands (\[9*.*90*,* 10*.*65\] s), and

child C is already waiting inside the doorway instead of running in from off-screen (\[10*.*90*,* 11*.*65\] s). In *Farewell*

(\[17*.*38*,* 19*.*00\] s), the coat hangs on a stand *beside* the empty chair. This fails the stricter observable that the agent

wrote itself (*“draped on it”*) but satisfies the verbatim prompt\_quote (*“Beside an empty chair, place P’s coat”*).

Because check\_requirement keeps both strings, the agent keeps the Farewell staging that follows the prompt

(and notes this in submit\_delivery.notes). It patches project/render.py for the three real bugs in *Youth*

and *Family*, renders v2.mp4, and calls compare\_media with the earlier Finding IDs. Both dual-clock rechecks

return resolved against the archived v1 excerpts (\[4*.*68*,* 6*.*18\] s for R\_youth; \[9*.*90*,* 10*.*40\] s and \[11*.*15*,* 11*.*65\] s

for R\_family). The agent then checks R\_end\_zoom at stage=final on the closing excerpt \[18*.*50*,* 20*.*00\] s alone,

after an earlier call on \[18*.*60*,* 20*.*00\] s was rejected by the deterministic post-validator. check\_requirement

confirms the zoom into red (\[19*.*13*,* 19*.*88\] s) but returns uncertain instead of guessing a pass, because the opening

zoom-out lies outside that window. probe\_media(decode) passes, and a local RGB seam check confirms the

loop. The run uses 13 perception-worker calls (412 frames, 12 accepted Findings), with 32*,*079 prompt tokens for

accepted Findings (32*,*320 in total) against 5*,*811 serialized Finding tokens and 4*,*561 model output tokens. Under

the Gemini 3.8 Flash judge, it raises the task-rubric pass rate from 76*.*0% (19/25) for the native Opus 5.5 baseline to

96*.*0% (24/25), with Content Logic rising from 3 to 5 and Timing & Motion from 3 to 4. Figure 4 shows the same

run with real frames, together with three other tasks that use the same seven primitives on different rendering stacks.

3 **v1 assembly** 4 **Surgical patch** 5 **v2 recheck**

1 **Plan** 2 **Preview**

plan\_production

**13** quotes →7 beats:

previews/

lineup.png

v1.mp4

Ch Yo 9–5 Fa Ag Fw Rt

highest risk:

R\_identity

→test on one still first

scale rig to **600**

frames, **20.0** s

1 frame: cross-age rig

before any full render

Finding

lineup.png

v1 spans 3 fail

## pass

check\_requirement **pass**

R\_identity

R\_office **pass**

R\_aging

\[.07,.44,

R\_youth **fail**

.55,.82\]

## pass

\[4.18,5.05\]s backpack

held in hand

R\_family **fail**

R\_open\_shrink **pass**

R\_ball\_catch

no media yet;

ledger opens with **13** quoted requirements

opening \[0,3.0\]s

\[9.90,11.65\]s no lid

close; C already in door

R\_farewell **fail\***

\* vs. stricter observable;

*kept* the satisfied

prompt\_quote

## 6 Final probe

project/render.py

submit\_delivery

v2.mp4

freeze project + audit notes

notes record the kept

R\_farewell staging

+ strap→shoulder

+ lid \[9.9,10.4\]s

+ C x0 off-screen

= R\_farewell

re-render; new SHA-256

v1 kept as media 0

span · box · quote

verdicts

final

v1 ↔v2 resolved

compare\_media

v1 ↔v2, same Finding IDs

R\_youth **resolved**

## pass

R\_labels

probe\_media **passed**

decode #D94C3A seam **ok**

\[4.68,6.18\]s strap on back

R\_family **resolved**

Findings carry span + box + quote, so the patch edits only

R\_end\_zoom **uncertain**

\[9.90,10.40\]s lid shuts

\[11.15,11.65\]s C runs in

\[18.5,20.0\]s opening

outside window: honest

boundary, no forced pass

2 requirements

(3 staging bugs)

![Figure 3](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/figure-02.png)

**Figure 3. Recorded production trajectory on** W0448 (a 20*.*0 s, 1920×1080, 30 fps six-stage life-story loop). Every timestamp,

normalized box, and verdict is copied from state.json; Finding spans are drawn on a 0–20 s film ruler. The agent validates the

also separates an over-specific observable it wrote for R\_farewell (marked fail\*) from the satisfied prompt\_quote. It then

patches render.py, confirms both repairs with dual-clock compare\_media, and finishes with decode and seam probes, leaving

against the native Opus 5.5 baseline.

cross-age character design on one preview still and catches three silent staging bugs in R\_youth and R\_family in v1.mp4. It

R\_end\_zoom as uncertain. The bottom row reports perception cost, context compression, and the Flash-judged outcome

**VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation**

**(a) Recorded closed-loop walkthrough on** W0448 20 s wordless six-stage life story, 1920×1080 at 30 fps; a red button (#D94C3A) opens and closes the loop

## 1 Plan & minimal preview

## 2 Assembly defect catch

stage=preview · 1 still

v1.mp4 · exit 0 · 600 frames

**v1** · **Youth 4.18 s**

R\_identity **pass**

## fail

Highest-risk choice tested

first: **cross-age identity**

(bun, two freckles, red

button) on one lineup still.

check\_requirement("R\_youth", stage=assembly) →fail span \[4.18, 5.05\] s box \[.69,.48,.81,.82\] "backpack held down in hand"

plan\_production( requirements=13 quotes, beats=7, risk="R\_identity")

check\_requirement →pass

Also caught: R\_family **fail** \[9.90,

11.65\] s: no lid close; child already in

doorway.

box \[.07,.44,.55,.82\]

## Decoupled perceptual bus

**5.8k**

**32.1k** **Gemini 3.8 Flash**

raw media tokens JSON Findings

13 worker calls · 412 frames

## 4 Signal probe & verified loop

## 3 Code patch & dual-clock diff

stage=final · delivered

render.py →v2.mp4 (new SHA)

**v2** · **Youth 4.68 s**

## Childhood

## Youth

**9–5**

## on shoulder

## Aging

## Family

## Farewell

red-button bookends:

Farewell ⟲Childhood seam

probe\_media(decode) →passed

check\_requirement( "R\_labels") →pass

# render.py, Youth beat

- bag.anchor = hand\_R

+ bag.anchor = shoulder; strap=on

compare\_media(finding\_id, v1↔v2) →resolved \[4.68, 6.18\] s

**L2 76.0** →**96.0%** **L3 3.60** →**4.75**

L2: task-rubric pass rate; L3: mean 1–5

perceptual score. Native Opus 5.5 →+

VibeVideoAgent (Gemini 3.8 Flash judge).

R\_family **resolved**: lid closes \[9.90,

10.40\] s; child runs in \[11.15, 11.65\] s.

**5.5**× **smaller**

**Coding context** Ct

100% text + code · 0 raw frames

text-only payload

**(b) The same seven primitives across rendering stacks, with zero engine-specific adapters**

describe\_media locate\_event inspect\_segment transcribe\_speech check\_requirement compare\_media probe\_media

## Long-form synchronized A–V explainer

**Interactive 3D systems & dusk cutaway**

**W0154**

**PA02**

## X-ray

## Explode

**ResNet** · **02**

transcribe\_speech

## Cutaway

## Dusk

4-system X-ray, exploded view, movable section plane and

“residual . . . ” “*F*(*x*) + *x*” “identity” “skip . . . ”

## Reference-guided A–V reconstruction

**R0009**

## Ref video Cairo / SVG Dual-clock

## FFmpeg

**1,106** frames

+ **884** s narration

perceived →returned

**105.6k** →**8.8k** tokens

E0 inputs/ref.mp4 E1 draft v2.mp4

**12.0**× **smaller**

compare\_media(ref, media)

probe\_media: decode ✓· −16.4 LUFS · 0 freeze

562 frames · 42.8k →7.0k tokens returned

**6.1**× **smaller payload**

![Figure 4](assets/vibevideoagent-closing-the-perceptual-loop-for-code-driven-video-generation-384c6d16/figure-03.png)

**Figure 4. End-to-end authoring with VibeVideoAgent. (a)** The recorded W0448 run with real frames. (1) plan\_production

(2) stage=assembly checks catch silent staging bugs in v1.mp4 even though the render exited cleanly: the backpack is held in

media) confirms a targeted render.py patch across shifted clocks. (4) Deterministic probe\_media checks finalize the seamless

red-button loop. Raw frames stay inside short-lived Gemini 3.8 Flash calls, whose Findings are 5*.*5× smaller than the media they

and reference-guided reconstruction of motion and audio (R0009, Flash-judged L3 3*.*60 →4*.*80).

decomposes the brief, and a single stage=preview lineup still verifies cross-age character identity before full rendering.

hand, and in the *Family* beat no lid closes while the child already stands in the doorway. (3) compare\_media(finding\_id,

perceive. **(b)** Without engine-specific adapters, the same seven primitives serve an interactive 3D WebGPU system (W0154,

+71*.*1 pp L2 under the Argon judge), a long-form paper explainer with synchronized narration (PA02, 12*.*0× smaller payload),
