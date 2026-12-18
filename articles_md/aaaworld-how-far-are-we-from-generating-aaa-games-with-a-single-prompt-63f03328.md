---
title: "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.38800"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:05:41+00:00"
tags: []
---

# AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?

_Original: https://arxiv.org/pdf/2611.38800_

*2026-12-17*

Project Page: bench.cardinal-agi.com/aaaworld

**Abstract** As Large Language Models (LLMs) advance in programming, complex game generation has emerged as a challenging testbed for spatial reasoning capability. However, evaluating generated games beyond runnability remains difficult: existing benchmarks rely mainly on programmatic checks or LLM-as-judges, overlooking the open-ended, subjective nature of player experience. We introduce **AAAWorld**, a human-grounded benchmark of 1,001 games across 15 primary and 42 secondary genres. Our play-before-judge protocol pairs synchronized gameplay recordings and inputs with human ratings to measure **Reference Attainment (RA)**, the percentage of quality achieved relative to the reference game. We propose an Efficient Elimination Evaluation (EEE) mechanism to facilitate game generation evaluation across Easy, Medium, and Hard tasks, plus a 15-task challenge comparing five harnesses and four-round feedback strategies. In the main study, certified annotators contributed 11,794 qualified evaluations over 979 playable versions across eight models and five harnesses. GPT-6 Astra achieves the highest RA in all three OpenCode tiers and outperforms Opus 5.5 on Easy and Medium despite lower Auto checklist scores. Multi-round analysis shows player feedback outperforms Reward-driven Self- Improvement (RSI) guided by Auto reports across both playability bottlenecks and overall experience. Our trained Game Reviewer Agent (GRA) produces scores closer to human judgments than those of the frozen baselines, with DEV/TEST mean absolute errors of 6.92/7.45 when scoring shared human replays (GRA-35B) and 7.58/7.85 when playing and scoring its own trajectories (GRA-GRPO-9B).

**1,001**

Games

**Figure 1** | Game taxonomy and representative **AI-generated game examples** extracted from AAAWorld. The benchmark comprises 1,001 Steam-referenced games across 15 primary and 42 secondary genres.

AAAWorld

## Contents

## 1 Introduction

## 2 Related Work

## 3 AAAWorld

3.1 Tasks and Evaluation Tracks . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Human Playtesting and Post-Processing . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 Automated Evaluation and Validation . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Experiments and Analysis

4.1 Single-Round Generation (RQ1) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Comparison of Multi-Round Feedback (RQ2) . . . . . . . . . . . . . . . . . . . . . . . 4.3 GRA and Grader Agreement (RQ3) . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 How Closely Do Generated Scenes Match AAA References? . . . . . . . . . . . . . . .

## 5 Conclusion

## 6 Authors

## References

## A Supplementary Implementation Details

A.1 Task Pool and Generation Prompts . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.2 Human Rubric and Automated Checks . . . . . . . . . . . . . . . . . . . . . . . . . .

A.3 Annotator Qualification, Blind Assignment, and Outlier Screening . . . . . . . . . . .

A.4 Game Reviewer Agent Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## B Supplementary Experimental Results

B.1 Single-Round Generation and OpenCode Elo . . . . . . . . . . . . . . . . . . . . . . .

B.2 Multi-Round Feedback and Dimension Transitions . . . . . . . . . . . . . . . . . . . .

B.3 Rating Reliability and Auto Agreement . . . . . . . . . . . . . . . . . . . . . . . . . .

B.4 Reviewer Coverage and Leaderboard Sensitivity . . . . . . . . . . . . . . . . . . . . .

## C Supplementary Case Studies

C.1 Generated Scenes and Player-Feedback Revisions . . . . . . . . . . . . . . . . . . . .

C.2 Qualitative Method Comparisons . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

AAAWorld

## 1. Introduction

As LLMs have made remarkable progress in automated coding, synthesizing complex games from

natural-language prompts has become a demanding testbed for spatial reasoning capability \[1–

3\]. Unlike conventional code tasks, game generation requires synthesizing code logic, aesthetics,

gameplay mechanics, and control feedback into a coherent, engaging experience. Simple execution-

based runnability checks are therefore insufficient. Two functionally runnable games may differ

substantially in visuals, mechanical depth, and control feel. Measuring genuine progress needs to

move beyond naive programmatic verification.

However, evaluating generated games beyond runnability remains a challenge. Game generation

is inherently open-ended and lacks a single ground-truth answer. Existing benchmarks largely rely

on programmatic checks or LLM-as-judges to scale their evaluations. Programmatic checks verify

functional rather than perceived game quality \[4\], and zero-shot multimodal or agentic judges

can diverge from human preferences \[5–7\] or suffer from weak autonomous play \[8\]. Grounding

evaluation in real human playtesting is essential, yet collecting reliable human judgments at scale

requires careful protocol design and resource allocation.

To address these challenges, we introduce **AAAWorld**, a human-grounded benchmark anchored in

1,001 Steam-referenced games across 15 primary and 42 secondary genres. Under our *play-before-*

*judge* evaluation protocol, screened playtesters inspect the reference context and play each generated

game, with screen recordings and input trajectories recorded alongside their ratings. We define

*Reference Attainment* (RA) as the percentage of human-judged quality relative to the reference game,

complemented by S-D grades for Stability, Playability, Visual Quality, and Interactive Feedback.

After generating initial builds across all 1,001 games with Gemini 3.7 Flash and scoring them via

Auto, we randomly sample 120 tasks across the three evaluation tiers plus 15 challenge tasks to form

the 135-task open set for our main studies, while reserving the remaining pool as a dynamically

rotated closed set. To focus human playtesting on stronger frontier generators, Efficient Elimination

Evaluation (EEE) is proposed for narrowing OpenCode comparisons across the Easy, Medium, and

Hard sets, while a separate 15-task challenge compares five harnesses and four-round feedback

strategies (Auto reports, developer critiques, and player feedback). The main study covers 8 models,

5 harnesses, 979 playable versions, and 11,794 qualified ratings. We ask three research questions:

RQ1. *How do coding models and agent harnesses compare in experiential quality relative to reference* *games?*

RQ2. *How do feedback strategies affect human-rated quality over iterative development rounds?*

RQ3. *How well do automated graders align with human judges, and can the reviewer agent generalize* *to unseen tasks?*

Regarding **RQ1**, within-tier OpenCode comparisons reveal significant quality gaps: GPT-6 Astra

has the highest RA in all three tiers and outperforms Opus 5.5 on Easy and Medium despite lower

Auto scores, whereas Opus 5.5 leads on the separate 15-task multi-harness challenge. This confirms

functional checklists are an insufficient proxy for quality.

Regarding **RQ2**, four-round iteration shows that human-in-the-loop player feedback outperforms

objective-feedback RSI (Obj-RSI) at R4 by up to 8.92 RA points, whereas Obj-RSI lowers human-

rated RA. Experiential dimension analysis shows human feedback lifts both initial bottlenecks and

non-bottleneck dimensions.

Regarding **RQ3**, programmatic Auto scores correlate weakly with human consensus across the 979

versions (*𝜌*= 0*.*174). Our trained **Game Reviewer Agent (GRA)** orders human-rated version pairs

AAAWorld

**Table 1** | **Comparison of evaluation features in game and interactive code generation.** ✓indicates

included; ✗indicates not included or not reported. Human: manual scoring (✓), other human

involvement (⃝); Trained: human-supervised judge training protocol; Iter.: multi-round iteration

analysis; Feedback: comparison of different feedback strategies.

## Work Engine Content

## Human Trained Iter. Feedback

✗ ✗ ✗ ⃝

ArtifactsBench \[9\] Not specified 2D/3D ✗ ✗ ✗ ⃝

V-GameGym \[10\] Pygame 2D ✗ ✗ ✗ ⃝

WorldCoder-Bench \[1\] Three.js 3D ✗ ✗ ✗ ⃝

WebGameBench \[3\] Not specified 2D ✗ ✗ ✗ ⃝

GameCraft-Bench \[11\] Godot 2D ✗ ✗ ✗ ⃝

SWE-Game \[12\] Godot/Unity 2D/3D ✗ ✗ ✗ ⃝

GameGen-Verifier \[8\] Not specified 2D/3D

✗ ✗ ✓ ⃝

OpenGame \[2\] Phaser 2D ✓ ✗ ✗ ✓

GameXpert-Bench \[13\] Unrestricted 2D/3D

✗ ✗ ✓ ✓

A2Z GameSpec-Bench \[14\] Phaser/Three.js 2D/3D ✗ ✓ ✓ ⃝

PlaytestArena \[15\] Not specified 2D

✓ ✓ ✓ ✓

**AAAWorld** **Three.js** **3D/2.5D**

with statistically separated scores at 83.26%/77.42% accuracy on DEV/TEST when scoring shared

replays (GRA-35B), and at 71.67%/69.75% when playing and scoring its own trajectories (GRA-

GRPO-9B).

Our main contributions are threefold:

1. **A large-scale human-grounded benchmark.** We introduce AAAWorld with a 1,001-game pool (a 135-task open set plus a dynamically rotated closed set), pairing our play-before-judge protocol and RA metric with multi-dimensional ratings.

2. **Multi-round feedback and dimension analysis.** Across four iterative rounds, human-in-the-loop feedback outperforms Obj-RSI at R4, lifting both initial bottlenecks and overall playability whereas Obj-RSI degrades gameplay.

3. **Human-calibrated automated evaluation.** We train GRA on gameplay trajectories and ratings. Its scores align more closely with human judgments than those of the frozen baselines across DEV and TEST, both on shared replays and in autonomous play.

## 2. Related Work

**Game generation.** Foundation models increasingly span game simulation, code-based creation,

and automated playtesting \[16\]. GameGAN \[17\] and GameNGen \[18\] simulate games with ad-

versarial and diffusion models; Genie \[19\] learns latent actions from videos without action labels,

while WHAM \[20\] uses human gameplay and controller inputs. Code-based approaches such as

Holodeck \[21\] and SceneCraft \[22\] generate scene layouts or Blender code, but do not produce com-

plete games with rules, goals and feedback. Recent coding-agent benchmarks cover web artifacts and

Pygame games \[9, 10\], browser games and Three.js worlds \[1–3\], and Godot/Unity projects \[11, 12\].

Some compare model-harness combinations \[11, 23\], while feedback-driven systems guide iterative

game revision \[14, 15, 24\]. AAAWorld targets interactive 3D/2.5D scenes in Three.js, with quality

anchored to commercial reference games within a specified scene scope.

AAAWorld

## 01 Reference task

## 02 Agents build 3D/2.5D games based on Three.js

**Reference game** · Steam

## Preprocess

**Single shot (R1)**

**1,001**

## NFS Unbound

**100%**

**OpenCode 48.0%**

## Prime

Closed set

Open set

**1,001**

Games

**15**

Genres

**42**

Sub-genres

## Multi-round

Human RA

EEE

## Fixed

**−0.62**

## Tier · Tasks · Evaluated Agents

## Obj-RSI

**−2.97**

## Coding Agent

**Easy** **30**

8 models

5 harnesses

## HITL-Dev

**+2.55**

**Medium** **40**

## HITL-Player

**+4.93**

## Hard

**Challenge** **15**

## Multi-round feedback Fixed Prompt HITL-Dev

## 03 Play before you judge

## 04 Graders

**11,794** 84.84/100

## Auto

qualified ratings

63 players

≥10 per version

**16.5%**

6 gates + 41 checks

## REC Codex

**32.3%**

**GRA-35B** ρ 0.401

**83.26%** sep. pair acc.

Shared replays

Auto

RA: 39.86%

Mean over 979 versions

## Human

+2.81

**Space** input log

WA

+4.45

+3.51

**Video + Input log + RA: 32.3%**

Auto–human Spearman ρ

+2.30

**S A B C D** × 4 Dims

+ EC

**0.174** **0.025**

all 979 Auto ≥ 80

## Obj-RSI

## HITL-Player

**Figure 2** | **Overview of AAAWorld**. Reference tasks lead to generated browser scenes, version-aligned

human playtesting, and automated evaluation. After generating initial builds across the 1,001-game

pool with Gemini 3.7 Flash and scoring them via Auto (Codex with GPT-6 Astra), we randomly sample

120 tasks across the three OpenCode tiers plus 15 challenge tasks to form the 135-task open set,

while the dynamically rotated closed set reserves the remaining pool. Displayed screenshot scores are

instance-level RA means; multi-round gains show Astra under OpenCode. The main study retained

11,794 qualified ratings across 979 playable versions. EC sums the four 0–25 human dimension scores

and the GRA-35B panel reports DEV agreement on shared human replays.

**Game evaluation.** WorldCoder-Bench evaluates functional correctness \[1\], while SWE-Game and

GameGen-Verifier use human judgments to validate automated evaluation \[8, 12\]. In AAAWorld,

human play-before-judge ratings define the core quality metric, RA, and support reliability analysis.

Reference-anchored comparisons \[25\], human-trained visual evaluators \[26–28\], and human–engine

trajectory verification \[29\] provide related foundations. We connect gameplay trajectories and ratings

to GRA’s action and assessment supervision, while validating functional checks against dense player

judgments. Feedback evaluation poses a further distinction: PlaytestArena’s Play2Code and A2Z

GameSpec-Bench rely on automated evaluators for both feedback and assessment \[14, 15\], whereas

proxy optimization can diverge from human quality \[30\]. We instead evaluate feedback trajectories

with multi-rater human playtesting of each revised build.

## 3. AAAWorld

AAAWorld combines reference-game tasks, version-aligned human playtesting, and automated evalu-

ation (Figure 2). Full protocols are in Appendix A.

### 3.1. Tasks and Evaluation Tracks

Each task prompt specifies the target subgenre and scoped core mechanics of a commercial reference

game (released 2016–2025 across 15 primary and 42 secondary genres), asking an agent to build a

standalone playable 3D/2.5D Three.js scene in its workspace with strictly original code, characters,

UI, and assets; reference briefs and gameplay videos anchor playtester quality judgments. Generating

initial builds across all 1,001 PC games with Gemini 3.7 Flash under OpenCode and scoring them

via Auto (Codex with GPT-6 Astra), we randomly sample 120 tasks across the three evaluation tiers

defined by initial-build Auto scores plus 15 challenge tasks to form our **135-task open set**, while

retaining the remaining pool as a dynamically rotated **closed set**.

**Generation and harness comparisons.** Within the open set, EEE under OpenCode covers 30 Easy,

40 Medium, and 50 Hard tasks across eight, four, and two models so playtesting focuses progressively

AAAWorld

on frontier generators. A separate 15-task challenge compares two models across five CLI/agent

harnesses (OpenCode, Codex, Pi, Prime, and the DeepSeek CLI harness).

**Feedback iteration.** On the 15 challenge tasks, Astra under Codex and OpenCode continues each prior

workspace across R2–R4 under four prompt strategies: *Fixed* issues staged level-addition, browser-

playtest, and polish prompts; *Obj-RSI* supplies the prior Auto score, gate status, and item-level checklist

report; *HITL-Dev* provides concise critique notes on mechanics, modeling, and level design from

experienced developers (*𝑛*≥3); and *HITL-Player* supplies aggregated player overall/four-dimension

scores and playtest comments (templates in Appendix A.1). Sharing 30 R1 baselines yields 360

R2–R4 versions; the main study covers 135 tasks and 1,010 candidate versions.

### 3.2. Human Playtesting and Post-Processing

We recruited over 1,000 volunteers via crowdsourcing and multi-round qualification to retain 63

active annotators on the 979 playable versions in the main study (see Appendix A.3). Annotators

first review each reference game’s brief and video outside the session timer, then play the generated

scene (recording 321.0 active in-game hours across 11,794 qualified sessions, or ≈1*.*6 min of active

play per rating session, with a median of 73 s and an IQR of 63–103 s) and assign a Reference

Attainment score *𝑃*∈\[0*,* 100\] in five-point steps plus S–D grades for Stability, Playability, Visual

Quality, and Interactive Feedback; mapping grades to (25*,* 50/3*,* 25/3*,* 25/6*,* 0) and summing defines

the Experience Composite EC ∈\[0*,* 100\].

After deduplicating to each rater’s latest submission per version (12,136 raw sessions), hierarchical

Student-*𝑡*residual outlier screening removes 342 flagged submissions and retains 11,794 qualified

evaluations, providing at least ten ratings per version (harmonic replication *𝑘*0 = 12*.*05) with consensus

reliability ICC(1*, 𝑘*0) = 0*.*727 \[31\]. Taking the unadjusted arithmetic mean ̄*𝑃𝐻*(*𝑔𝑡,𝑐*) of retained raw

ratings on each version *𝑔𝑡,𝑐*(without subtracting rater offsets), configuration-level RA averages equally

over tasks *𝑡*∈T: RA(*𝑐*; T) =1

|T |

∑︁

̄*𝑃𝐻*(*𝑔𝑡,𝑐*)*,* (1)

*𝑡*∈T

assigning zero to 31 final gate failures in RA and EC while excluding them from grader-agreement

analyses.

### 3.3. Automated Evaluation and Validation

**Automated score (Auto).** A Codex agent running GPT-6 Astra uses Playwright to test browser behavior.

Six gates establish a reachable, nonblank interactive state without blocking errors; any failure yields

zero. Passing artifacts are scored on 41 items in ten categories on a predefined functional checklist,

normalized to 100 over applicable items.

**Game Reviewer Agent (GRA).** We split 255 reference-game families into 205 TRAIN, 25 DEV and

25 TEST families. Reviewers predict the rater-adjusted median human score for each version. On

shared human replays, GRA-35B, frozen Qwen3.5-35B-A3B and frozen GPT-6 Astra each score the

same 16 frames in one call. For autonomous play, we train GRA-GRPO-9B with group relative policy

optimization. It and the frozen 9B and 35B Qwen baselines each play the game and score their own

trajectory. We evaluated Astra on replays only due to the cost of autonomous play.

**Agreement and statistical inference.** We evaluate grader alignment via instance-level correlations

and within-task pairwise accuracy. Feedback gains are paired R4–R1 changes, regressions track

adjacent-round drops of at least one median human tier in any dimension, and paired random-sign

tests apply Holm correction within comparison families.

AAAWorld

**Table 2** | **Single-round OpenCode results.** Pass is a percentage; Auto, RA, and EC range from 0 to

100. The four human EC dimension ratings range from 0 to 25: Stability (Stab.), Playability (Play.),

Visual Quality (Visual), and Interactive Feedback (Inter.). Final gate failures enter as zeros, and

paired differences in text use unrounded means. Bold marks the highest Auto and human scores

within each tier.

*𝑛*

Evaluation tier Model Pass Auto RA EC Stab. Play. Visual Inter.

Easy GPT-6 Astra 100.0 81.95 **46.61** **36.43** **10.57** **8.57** **8.43** **8.85**

Easy Opus 5.5 100.0 40.94 30.32 8.61 8.06 6.54 7.11 **86.75**

Easy Fable 5.1 100.0 73.62 37.46 28.00 8.33 6.87 5.79 7.01

Easy Opus 5 76.7 52.98 29.17 22.54 6.13 5.64 5.60 5.17

Easy Kimi K3 90.0 67.33 28.50 20.48 6.46 5.16 3.96 4.90

Easy GPT-5.6 Sol 96.7 71.87 26.85 20.77 7.10 4.83 3.96 4.88

Easy GLM-5.3 83.3 60.43 24.45 17.67 5.39 4.25 3.67 4.35

Easy DeepSeek V4-Flash 70.0 50.98 13.66 10.03 3.53 2.28 1.98 2.25

Medium GPT-6 Astra 100.0 77.16 **48.21** **39.02** **11.37** **9.14** **8.86** **9.65**

Medium Opus 5.5 97.5 38.99 29.25 8.40 7.61 6.32 6.93 **80.63**

Medium Fable 5.1 100.0 76.89 37.64 28.64 8.63 7.26 5.92 6.82

Medium Opus 5 100.0 75.45 35.20 25.87 7.08 6.44 6.10 6.25

Hard GPT-6 Astra 100.0 7.91 **87.61** **42.71** **33.24** **9.40** **7.98** **7.95**

Hard Opus 5.5 96.0 83.68 40.37 31.08 8.89 6.69 7.40 **8.11**

**(a) Generator comparison on 15 Challenge tasks**

## Automated checks

## Human playtesting

Harness Model Gated Auto RA (%) EC = Stab. + Play. + Visual + Inter.

## OpenCode

Fable 5.2 **92.73** **48.07** **37.65** Opus 5.5 89.33 46.71 36.79 GPT-6.2 Astra 90.73 45.01 34.26 GPT-6 Astra 87.95 41.85 32.54

Gemini 4 Neon 86.92 38.18 28.46

15 tasks

**(b) Harness comparison on 15 Challenge tasks**

## Human playtesting

## Automated checks

Play. + RA (%)

Model Harness Auto Stab. + Visual + Gated EC =

**GPT-6 Astra**

Inter.

OpenCode 87.95 **41.85** **32.54** Codex 88.07 39.73 31.54 Pi 81.88 36.80 28.23

DeepSeek **88.72** 35.70 28.12 Prime 75.53 31.95 24.13

15 tasks

**Opus 5.5**

OpenCode 89.33 **46.71** **36.79** Codex **90.33** 42.62 33.70 Pi 86.63 40.96 31.37 Prime 88.36 40.66 32.31

DeepSeek 88.01 40.52 31.20

15 tasks

**Figure 3** | **R1 on 15 Challenge tasks.** (a) Five OpenCode generators, three added in follow-up (45

candidates, 44 playable, 640 qualified ratings). (b) Two generators across five harnesses. DeepSeek

denotes its CLI. Dots count gate failures. Metrics follow Table 2.

## 4. Experiments and Analysis

**Experimental setup.** OpenCode supports the model comparisons across Easy, Medium, and Hard

tiers; the separate 15-task challenge compares GPT-6 Astra and Opus 5.5 across five harnesses, then

AAAWorld

## (a) OpenCode Elo ladder

11 generators · 575 R1 builds · 135 tasks

## (b) Head-to-head on shared tasks

Generator Elo 95% rank E M H C

## 1 Fable 5.2

10 11

1–2

2 GPT-6.2 Astra 1–4

3 GPT-6 Astra 2–4

89 100

4 Opus 5.5 2–4

5 Fable 5.1 5–6

6 Gemini 4 Neon 4–7

7 Opus 5 6–9

8 Kimi K3 7–10

9 GPT-5.6 Sol 7–10

10 GLM-5.3 8–10

11 DeepSeek V4-Flash

OpenAI Anthropic Google

1,000 1,200 1,400 1,600 1,800

Moonshot Zhipu DeepSeek

Elo, equal weight per observed model pair (1,500 = mean)

no shared

task

0 50 100 Row win rate (%)

**Figure 4** | **OpenCode Elo across 135 tasks.** (a) Bradley–Terry Elo fits RA win probabilities on shared

tasks, weighting observed model pairs equally. Ridges and bars show 4,000 within-tier task bootstraps

and 95% intervals. Squares mark tier coverage. (b) Cells show the row model’s estimated RA win

rate on shared tasks. Hatched pairs never met.

continues Astra under Codex and OpenCode across four revision rounds. Unless stated otherwise,

results use qualified human ratings and candidate-level comparisons include final gate failures as

zeros.

### 4.1. Single-Round Generation (RQ1)

Astra achieves the highest RA in each evaluation tier: 46.61% on Easy, 48.21% on Medium, and

42.71% on Hard (Table 2). Its paired advantages over Opus 5.5 are 5.66 points on Easy (Holm-

adjusted *𝑝*= 0*.*0065), 9.21 on Medium (*𝑝*= 0*.*0003), and 2.34 on Hard (*𝑝*= 0*.*136), establishing

clear leads on Easy and Medium while Hard remains competitive.

Passing runtime checks does not imply comparable player experience. All Easy artifacts from Astra

and Opus 5.5 pass the gates, yet Opus 5.5 attains a higher Auto mean (86.75 versus 81.95) alongside

substantially lower RA. Across the eight Easy models, RA spans 13.66–46.61%, exposing wide

experiential gaps beyond executability. On Easy, Astra leads Opus 5.5 in Stability (10.57 vs. 8.61),

Visual Quality (8.43 vs. 6.54), and Interactive Feedback (8.85 vs. 7.11); on Hard, Astra retains a

visual edge (7.98 vs. 6.69) while Opus 5.5 is slightly higher in Playability (8.11 vs. 7.91).

**Role of the Harness.** With OpenCode fixed on 15 Challenge tasks, the three additional generators

attain 48.07% RA (Fable 5.2), 45.01% (GPT-6.2 Astra) and 38.18% (Gemini 4 Neon) (Figure 3a).

Across five harnesses, Opus 5.5 leads GPT-6 Astra (40.52–46.71% vs. 31.95–41.85% RA). Both peak

under OpenCode (Figure 3b). Only GPT-6 Astra has gate failures in this two-model comparison (one

under Pi, two under Prime).

Fable 5.2 ranks first in pooled Elo (1,789) from Challenge alone (Figure 4) and GPT-6.2 Astra outscores

GPT-6 Astra on 11 of 15 shared tasks (see Appendix B.1).

### 4.2. Comparison of Multi-Round Feedback (RQ2)

As seen in Table 3 and Figure 5, four strategies continue Astra across R2–R4 on the 15 challenge tasks

under its two top-RA harnesses (OpenCode and Codex), branching from 30 shared R1 versions into

360 revised versions.

AAAWorld

Codex OpenCode

## (a) Fixed

## (b)

## Obj-RSI

41.23

39.85

38.88

36.01

R1 R2 R3 R4

R1 R2 R3 R4

Development round

## (c) HITL-Dev

## (d) HITL-Player

46.77

44.92

44.40

43.60

R1 R2 R3 R4

R1 R2 R3 R4

**Figure 5** | **Human RA ratings across four development rounds on 15 paired tasks.** R1 is shared

across strategies within each harness.

**Table 3** | **Multi-round R4**−**R1 gains and bottleneck repair on 15 paired tasks per harness.** RA and

Auto use 0–100 scales; the four EC dimensions use 0–25. Δ*𝐷*weak tracks each baseline’s lowest-scoring

R1 dimension, Δ*𝐷*other averages the remaining three, and *Mean* averages Codex and OpenCode.

Δ*𝐷*weak Δ*𝐷*other

Strategy RA Auto Stab. Play. Vis. Inter.

+0*.*13 +1*.*79 −1*.*34 +0*.*46 +0*.*24 −1*.*08 +0*.*61 −0*.*78

Fixed −3*.*72 +3*.*49 −1*.*59 −0*.*71 −0*.*33 −1*.*54 −0*.*10 −1*.*36

Obj-RSI +3*.*88 +1*.*51 −1*.*05 +1*.*07 +1*.***25** +0*.***12** +1*.***83** −0*.*15

HITL-Dev +5*.***19** +3*.***55** +0*.***90** +1*.***83** +0*.*38 −0*.*03 +1*.*13 +0*.***65**

HITL-Player

−0*.*62 +2*.*81 −0*.*95 −0*.*51 −0*.*15 −0*.*51 +0*.*35 −0*.*83

Fixed −2*.*97 +4*.***45** −0*.*22 −0*.*82 −0*.*33 −0*.*32 +0*.*12 −0*.*61

Obj-RSI +2*.*55 +3*.*51 −0*.*08 +1*.*00 +0*.***46** +0*.*05 +0*.*86 +0*.*19

HITL-Dev +4*.***93** +2*.*30 +1*.***50** +1*.***25** +0*.***46** +0*.***20** +1*.***21** +0*.***73**

HITL-Player

−0*.*25 +2*.*30 −1*.*15 −0*.*02 +0*.*04 −0*.*80 +0*.*48 −0*.*80

Fixed −3*.*35 +3*.***97** −0*.*91 −0*.*76 −0*.*33 −0*.*93 +0*.*01 −0*.*98

Obj-RSI +3*.*21 +2*.*51 −0*.*57 +1*.*04 +0*.***86** +0*.***09** +1*.***34** +0*.*02

HITL-Dev +5*.***06** +2*.*93 +1*.***20** +1*.***54** +0*.*42 +0*.*08 +1*.*17 +0*.***69**

HITL-Player

**Player feedback leads R4 quality while Obj-RSI lowers RA.** At R4, HITL-Player outperforms Obj-RSI

by 8.92 RA points under Codex and 7.89 under OpenCode (both Holm-adjusted *𝑝*≈0*.*0015), and

beats Fixed by 5.07 and 5.55 points (*𝑝*= 0*.*0063 and 0*.*0049). Excluding prior player-feedback

providers for the same task and harness from both R4 groups leaves HITL-Player ahead of Obj-RSI

by 3.67 RA points under Codex and 5.01 under OpenCode. Crucially, Obj-RSI raises Auto scores by

+3*.*49 and +4*.*45 points while *lowering* human RA by −3*.*72 and −2*.*97 points. HITL-Dev peaks at R3

before dipping in R4, yet records the lowest adjacent-round tier regression rates across all transitions

(20.0% and 15.6% vs. 46.7% and 33.3% for Obj-RSI), whereas HITL-Player maintains an overall

upward trend across rounds to achieve the highest R4 RA.

**Experiential bottlenecks and dimension profiles.** Within-task regression of RA on the four 0–25

dimensions across the 977 multi-version scenes (from the 135 tasks; *𝑅*2 wt= 0*.*865) gives **Playability**

the largest partial weight (*𝛽*= 1*.*74, 95% CI \[1*.*53*,* 1*.*96\]), ahead of Visual (1*.*14), Inter. (0*.*74), and

Stability (0*.*66). Splitting raters into disjoint halves per version (one half scoring dimensions, the

other scoring RA) confirms Playability remains the primary driver (*𝛽*= 1*.*01, within-task correlation

*𝑟*wt = 0*.*422). Thus, *higher visuals rarely compensate for weak gameplay or interaction*: within tasks,

high-Visual/low-Playability scenes (*𝑛*= 129) fall below the task RA mean (−0*.*23), whereas low-

Visual/high-Playability (*𝑛*= 133) scores above (+1*.*39; gap +1*.*63, 95% CI \[0*.*73*,* 2*.*68\]; univariately,

high-Inter./low-Visual scenes also outscore high-Visual/low-Inter. scenes at +0*.*90 vs. −0*.*14 because

AAAWorld

**(a) R1 experience ratings** **(b) Rating changes from R1 to R4**

21

42

27

Stability

32

47

Playability

36

48

Visual

28

46

15

Inter.

100%

D C B A S

## (c) The Great Ace Attorney Chronicles

Astra / Codex

**Before (R1)**

**After (R2)**

RA 25.0  |  Vi 3.1  |  In 5.2

RA 48.2  |  Vi 7.2  |  In 9.5

Fixed evidence; instant conclusion.

Evidence, reasons, reconstruction.

R2 feedback: 3D modeling details still criticized.

R1: below B (n=32)

R1: B or above (n=88)

75.0%

77.3%

Fixed

21.9%

68.2%

Obj-RSI

81.3%

93.2%

HITL-Dev

90.6%

90.9%

HITL-Player

100%

100%

## Reached B or above

## Stayed at B or above

## (d) Need for Speed Unbound

Astra / Codex

**Before (R1)**

**After (R2)**

RA 32.3  |  Vi 5.8  |  In 6.4

RA 47.5  |  Vi 8.7  |  In 10.1

A input shifts the car right.

A shifts left; direction cue added.

R2 feedback: steering still felt ineffective.

**Figure 6** | **Demonstration of experience deficits and revision outcomes.** (a) Task- and harness-

balanced R1 tiers from 330 qualified ratings. (b) R4 recovery means a task–harness–dimension unit

with R1 median below B reaches B or above; retention means a baseline B-or-above unit remains

there. Bars and labels show percentages; *𝑛*denotes eligible units, and error bars are 95% task-cluster

bootstrap intervals. (c,d) Two illustrative high-gain Astra/Codex player-feedback cases compare R1

with R2, with RA, Visual (Vi), and Inter. (In) scores (see Appendix C.1).

**Table 4** | **Reviewer agreement with human ratings.** Each version receives equal weight. Sep. is

accuracy on within-task pairs with statistically separated human ratings, counting prediction ties as

half correct.

## DEV

## TEST

**MAE** ↓ **Spearman** *𝝆*↑ **Sep. (%)** ↑ **MAE** ↓ **Spearman** *𝝆*↑ **Sep. (%)** ↑

**Reviewer**

## Shared human replays

Qwen3.5-35B-A3B, frozen 29.68 0.291 72.10 30.47 0.380 77.16

GPT-6 Astra, frozen 25.43 0.344 82.01 24.82 0.381 76.34

GRA-35B **6.92** **0.401** **83.26** **7.45** **0.383** **77.42**

## Autonomous play and self-scoring

Qwen3.5-9B, frozen 33.75 0.092 52.15 34.62 0.268 61.42

Qwen3.5-35B-A3B, frozen 34.33 0.137 64.81 35.85 0.218 54.01

GRA-GRPO-9B **7.58** **0.305** **71.67** **7.85** **0.322** **69.75**

Inter. co-varies with Playability). Alongside the four-dimension mean (*𝑅*2 wt= 0*.*855), the weakest

dimension *𝐷*min adds a positive partial slope (*𝛽*min = 0*.*68, 95% CI \[0*.*32*,* 1*.*03\]) and matches the

four-dimension mean in disjoint-half correlation (*𝑟*wt = 0*.*428 vs. 0*.*429, ahead of 0*.*342 for *𝐷*max).

Table 3 (*Mean* rows) and Figure 6 compare strategy changes from the 30 shared R1 baselines, where

Visual (21/30) and Playability (7/30) are lowest in 28/30 cases (D/C: 45.3% Visual, 40.4% Playa-

bility): **HITL-Dev** (ΔRA = +3*.*21) achieves the largest initial-bottleneck gain (Δ*𝐷*weak = +1*.*34, with

+1*.*04 Playability and +0*.*86 Visuals overall), but Codex Stability drops (−1*.*05 vs. −0*.*08 OpenCode),

AAAWorld

**GPT-6 Astra**

**Opus 5.5**

*n* RA EC Auto 42.72 32.79 85.39 AAA 44 46.14 36.76 82.59

Other 91 All 135 45.02 35.47 83.50

*n* RA EC Auto 39.22 29.89 85.64

40.83 30.93 83.20

135 40.30 30.59 84.00

+3.43 +3.97 -2.79

Δ

+1.61 +1.04 -2.43

**Fable 5.1**

**GPT-5.6 Sol**

*n* RA EC Auto 33.28 24.05 72.69 AAA 11 38.36 29.17 76.01

Other 59 37.56 28.37 75.49 All 70

*n* RA EC Auto 28.33 20.55 75.20

26.48 20.83 71.04

26.85 20.77 71.87

+5.08 +5.12 +3.32

Δ

-1.85 +0.28 -4.16

**GLM-5.3**

**Kimi K3**

*n* RA EC Auto 18.00 11.40 46.93 AAA 26.06 19.23 63.80

Other 24 24.45 17.67 60.43 All 30

*n* RA EC Auto 28.96 21.08 74.73

28.39 20.33 65.47

28.50 20.48 67.33

+8.06 +7.84 +16.87

Δ

-0.57 -0.75 -9.26

Mean score Other − AAA 0 100 −30 +30

**Opus 5**

*n* RA EC Auto 16.28 11.45 45.34

35.66 26.86 69.63

32.61 24.44 65.82

+19.38 +15.41 +24.30

**DeepSeek V4-Flash**

*n* RA EC Auto 15.97 10.43 71.28

13.08 9.93 45.90

13.66 10.03 50.98

-2.89 -0.50 -25.38

## Average

*n* RA EC Auto 38.40 29.23 82.67

38.92 30.03 78.36

135 38.75 29.77 79.76

+0.52 +0.80 -4.31

**Figure 7** | **AAA-referenced versus other tasks.** *Average* summarizes the eight main-study models.

For each task, we average versions within each evaluated model (gate failures score zero), then

average those models equally. Each task has equal weight within its group. *𝑛*counts tasks and Δ gives

Other−AAA in points.

leaving non-bottleneck dimensions flat on average (Δ*𝐷*other = +0*.*02). **HITL-Player** (ΔRA = +5*.*06) lifts

both the R1 bottleneck (Δ*𝐷*weak = +1*.*17) *and* non-bottleneck dimensions (Δ*𝐷*other = +0*.*69), driven by

Playability (+1*.*54) and Stability (+1*.*20) alongside Visuals (+0*.*42). **Obj-RSI** leaves bottlenecks flat

(+0*.*01) and degrades Δ*𝐷*other (−0*.*98: Inter. −0*.*93, Stability −0*.*91, Playability −0*.*76). In Figure 6b,

conditioning on R1 *\<* B includes mean reversion: Fixed recovers 24/32 sub-B units (75.0%) while

losing 20/88 competent units (retaining 77.3%). Against this shared-R1 control, HITL-Player recovers

29/32 (90.6%) while retaining 80/88 (90.9%), HITL-Dev recovers 26/32 (81.3%) and retains 82/88

(93.2%), whereas Obj-RSI recovers 7/32 (21.9%) and retains only 60/88 (68.2%, including just 9/22

in Playability). Illustrative cases (Figure 6c,d) show concrete player-guided deduction and steering

fixes (see Appendix C.1).

### 4.3. GRA and Grader Agreement (RQ3)

**Programmatic checks beyond runnability.** Across the 979 rated versions in the main study, human

RA averages 39.86% versus 84.84 for Auto, with weak rank correlation (*𝜌*= 0*.*174; 0*.*025 among the

715 versions with Auto ≥80; see Appendix B.3): Auto gates filter broken builds, whereas checklist

totals weakly reflect playable experience.

**Game Reviewer Agent (GRA) assessment.** Shared human replays isolate scoring by giving reviewers

identical footage, while autonomous play tests their combined ability to explore a game and judge

its quality from that experience. On shared replays (Table 4), trained GRA-35B scores align more

closely with human ratings than frozen Astra’s uncalibrated scores (DEV/TEST MAE 6.92/7.45 vs.

25.43/24.82). TEST rank correlations are 0.383 for GRA-35B and 0.381 for Astra. In autonomous

play, GRA-GRPO-9B lowers TEST MAE from 34.62 to 7.85 relative to frozen Qwen3.5-9B and raises

separated-pair accuracy from 61.42% to 69.75%.

AAAWorld

### 4.4. How Closely Do Generated Scenes Match AAA References?

AAA references account for 6/30 Easy, 5/40 Medium, 27/50 Hard, and 6/15 Challenge tasks (Figure 7).

Across all 135 tasks, the Other−AAA gap is 0.52 points for RA (95% CI \[−1*.*94*,* 3*.*14\]) and −4*.*31 for

Auto. On Easy, GPT-5.6 Sol scores 28.33 RA on AAA and 26.48 on Other. Within the same model and

evaluation tier, human ratings show a **3.31-point RA deficit on AAA references** (\[1*.*23*,* 5*.*49\]). The

Auto gap is near zero at −0*.*01 points (\[−2*.*56*,* 2*.*49\]), indicating that the pooled Auto advantage for

AAA tasks largely reflects the mix of tiers and models.

## 5. Conclusion

AAAWorld introduces a 1,001-game pool (a 135-task open set and a dynamic closed set) uniting play-

before-judge ratings, multi-round revision, and automated review. GPT-6 Astra leads three OpenCode

tiers while Opus 5.5 leads the 15-task five-harness challenge. Human feedback outperforms Obj-RSI

at R4 across playability bottlenecks and overall experience, whereas Obj-RSI lowers RA. Training

aligns GRA scores more closely with human judgments, reducing TEST mean absolute error from

30.47 to 7.45 for 35B replay scoring and from 34.62 to 7.85 for 9B autonomous play and self-scoring.

**Limitations and ethics.** We evaluate scoped Three.js scenes, with revision on 15 challenge tasks

and GRA assessed across 25 task families per split, leaving full-length game production and broader

engine transfer to future work. Prompts require original code and assets using commercial titles only

as references.

AAAWorld

## 6. Authors

Pengfei Zhou1*,*∗ Yixing Ma1*,*2*,*3*,*∗ Weidong Tang1*,*4*,*∗ Hexin Wang1*,*∗ Shuo Liang1*,*5 Yi Zhang1

Zhongjie Lao1*,*2

Ruizhi Qiu6 Meng Luo2 Yanlin Li2 Hongzhan Lin2 Bowen Li1 Jiancheng Pan7

Zhengfeiyang Zhang1*,*9 Haoyuan Chen1*,*10

Qinglong Cao8 Bin Xu1 Yingxuan Ren2 Xiaoda Yang11

Yuhui Xie12 Jianye Pang12 Siyao Wang1 Chongbin Yu5 Siyuan Ma13 Jiachen Luo14 Jiaqi Lang2

Run Liu15 Longtao Wu6 Shusheng Li5 Zeyu Yan11 Da Peng12 Xiao Cui16 Zhaokai Wang15

Mingyang Wang5 Suhan Duan5 Anqi Li6 Jiangming Wang6 Yixu Huang17 Lekang Jiang18

Yaxi Qu19 Wentong Zhao5 Chunlin Liu6 Mo Zhang20 Shengrui Han21 Xinfeng Yang17

Wangbo Zhao4*,*† Yang You2*,*†

Ruilin Tang22 Zhenglin Wan2 Yeying Jin2 Kaipeng Zhang23

∗Equal contribution. †Corresponding authors.

zpf4wp@outlook.com wangbo.zhao96@gmail.com yangyou@nus.edu.sg

## Affiliations:

1 InfRec, Cardinal AI Lab 2 National University of Singapore 3 University of California, Berkeley 4 The Hong Kong University of Science and Technology 5 Xidian University 6 Independent Researcher 7 Tsinghua University 8 Shanghai AI Laboratory 9 The University of Tokyo

10 University of Chinese Academy of Sciences

11 Zhejiang University

12 Xi’an Jiaotong University

13 The Chinese University of Hong Kong

14 Technical University of Munich

15 Shanghai Jiao Tong University

16 University of Science and Technology of China

17 Fudan University

18 University of Cambridge

19 University of Nottingham

20 Shandong University

21 Southeast University

22 Hunan University

23 Shanghai Innovation Institute

AAAWorld

## References

\[1\] Shuo Lu, Yinuo Xu, Kecheng Yu, Siru Jiang, Yongcan Yu, et al. WorldCoder-Bench: Benchmarking physically grounded 3D world synthesis. *arXiv preprint arXiv:2606.01869*, 2026.

\[2\] Yilei Jiang, Jinyuan Hu, Qianyin Xiao, Yaozhi Zheng, Ruize Ma, et al. OpenGame: Open agentic coding for games. *arXiv preprint arXiv:2604.18394*, 2026.

\[3\] Wenyu Zhang, Guoliang You, Tianlun, Haotian Zhao, Tianshu Zhu, et al. WebGameBench: Requirement-to-application evaluation for coding agents via browser-native games. *arXiv* *preprint arXiv:2605.17637*, 2026.

\[4\] Wayne Chi, Yixiong Fang, Arnav Yayavaram, Siddharth Yayavaram, Seth Karten, Qiuhong Anna Wei, Runkun Chen, Alexander Wang, Valerie Chen, Ameet Talwalkar, and Chris Donahue. GameDevBench: Evaluating agentic capabilities through game development. *arXiv preprint* *arXiv:2602.11103*, 2026.

\[5\] Mingchen Zhuge, Changsheng Zhao, Dylan R. Ashley, et al. Agent-as-a-Judge: Evaluate agents with agents. In *International Conference on Machine Learning (ICML)*, volume 267 of *Proceedings* *of Machine Learning Research*, 2025.

\[6\] Dongping Chen, Ruoxi Chen, Shilin Zhang, et al. MLLM-as-a-Judge: Assessing multimodal LLMas-a-judge with vision-language benchmark. In *International Conference on Machine Learning* *(ICML)*, volume 235 of *Proceedings of Machine Learning Research*, 2024.

\[7\] Arjun Panickssery, Samuel R. Bowman, and Shi Feng. LLM evaluators recognize and favor their own generations. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2024.

\[8\] Chaobo Jia, Ruipeng Wan, Ting Sun, Weihao Tan, Borui Wan, Yuxuan Tong, Guangming Sheng, and Hong Xu. GameGen-Verifier: Parallel keypoint-based verification for LLM-generated games via runtime state injection. *arXiv preprint arXiv:2605.07442*, 2026.

\[9\] Chenchen Zhang, Yuhang Li, Can Xu, Jiaheng Liu, Ao Liu, et al. ArtifactsBench: Bridging the visual-interactive gap in LLM code generation evaluation. *arXiv preprint arXiv:2507.04952*, 2025.

\[10\] Wei Zhang, Jian Yang, Renshuai Tao, Linzheng Chai, Shuyue Guo, et al. V-GameGym: Visual game generation for code large language models. In *Findings of the Association for Computational* *Linguistics: ACL 2026*, pages 5613–5641, 2026.

\[11\] Tongxu Luo, Rongsheng Wang, Jiaxi Bi, Chenming Xu, Zhengyang Tang, et al. GameCraft- Bench: Can agents build playable games end-to-end in a real game engine? *arXiv preprint* *arXiv:2606.17861*, 2026.

\[12\] Xiaoyu Chen, Lai Wei, Jin Wang, Xiangyu Zou, Ruochen Fan, et al. SWE-Game: Can coding agents build the games we want? *arXiv preprint arXiv:2609.33678*, 2026.

\[13\] Kun Chen, Haorong Hong, Peizhong Gao, Jianfeng Lin, Tongxu Luo, et al. GameXpert-Bench: How far are coding agents from expert game development? *arXiv preprint arXiv:2608.21833*, 2026.

\[14\] Seonho Lee, Wonryeol Jeong, Alberto Cereser, Inha Kang, Hyeonjong Kim, Seungmin Kwak, and Dongmin Park. A2Z GameSpec-Bench: How faithfully can coding agents generate games from game design specifications? *arXiv preprint arXiv:2609.39564*, 2026.

AAAWorld

\[15\] Yixu Huang, Bo Li, Na Li, Zhe Wang, Kaijie Chen, et al. GUI agents for continual game generation. *arXiv preprint arXiv:2605.28258*, 2026.

\[16\] Meng Luo, Yanlin Li, Hao Li, Hongzhan Lin, Pengfei Zhou, Tianjie Ju, Ran Zhang, Yeying Jin, Mong-Li Lee, and Wynne Hsu. Ai for games in the foundation model era. *arXiv preprint* *arXiv:2609.16679*, 2026.

\[17\] Seung Wook Kim, Yuhao Zhou, Jonah Philion, Antonio Torralba, and Sanja Fidler. Learning to simulate dynamic environments with GameGAN. In *IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pages 1228–1237, 2020.

\[18\] Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion models are real-time game engines. In *International Conference on Learning Representations (ICLR)*, 2025.

\[19\] Jake Bruce, Michael D. Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, et al. Genie: Generative interactive environments. In *International Conference on Machine* *Learning (ICML)*, volume 235 of *Proceedings of Machine Learning Research*, 2024.

\[20\] Anssi Kanervisto, Dave Bignell, Linda Yilin Wen, et al. World and human action models towards gameplay ideation. *Nature*, 638(8051):656–663, 2025.

\[21\] Yue Yang, Fan-Yun Sun, Luca Weihs, et al. Holodeck: Language guided generation of 3D embodied AI environments. In *IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 16277–16287, 2024.

\[22\] Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A. Ross, Cordelia Schmid, and Alireza Fathi. SceneCraft: An LLM agent for synthesizing 3D scenes as Blender code. In *International Conference on Machine Learning (ICML)*, volume 235 of *Proceedings of Machine* *Learning Research*, 2024.

\[23\] Xiuhui Zhang, Yi Chen, Shusheng Xu, Fan Li, Huan Wang, Tongkai Yang, and Binhang Yuan. GameASG-Bench: Benchmarking autonomous software generation for game development. *arXiv* *preprint arXiv:2609.21293*, 2026.

\[24\] Zhiyuan Peng, Wei Tao, Xin Yin, Chenhao Ying, Yuan Luo, and Yiwen Guo. PlayCoder: Making LLM-generated GUI code playable. In *ACM International Conference on the Foundations of* *Software Engineering (FSE)*, 2026.

\[25\] Chenglei Si, Yanzhe Zhang, Ryan Li, Zhengyuan Yang, Ruibo Liu, and Diyi Yang. Design2Code: Benchmarking multimodal code generation for automated front-end engineering. In *Conference* *of the Nations of the Americas Chapter of the Association for Computational Linguistics (NAACL)*, pages 3956–3974, 2025.

\[26\] Jiazheng Xu, Xiao Liu, Yuchen Wu, et al. ImageReward: Learning and evaluating human preferences for text-to-image generation. In *Advances in Neural Information Processing Systems* *(NeurIPS)*, 2023.

\[27\] Xuan He, Dongfu Jiang, Ge Zhang, et al. VideoScore: Building automatic metrics to simulate fine-grained human feedback for video generation. In *Conference on Empirical Methods in Natural* *Language Processing (EMNLP)*, pages 2105–2123, 2024.

\[28\] Dacheng Li, Yunhao Fang, Yukang Chen, Shuo Yang, Shiyi Cao, Justin Wong, Michael Luo, Xiaolong Wang, Hongxu Yin, Joseph E. Gonzalez, Ion Stoica, Song Han, and Yao Lu. WorldModelBench: Judging video generation models as world models. In *Advances in Neural Information* *Processing Systems (NeurIPS), Datasets and Benchmarks Track*, 2025.

AAAWorld

\[29\] Pengfei Zhou, Hexin Wang, Zhengfeiyang Zhang, Yixing Ma, Zhenglin Wan, Kaipeng Zhang, Wangbo Zhao, and Yang You. Agentic game development as a verifiable trajectory data engine for scaling world models. *arXiv preprint arXiv:2608.25518*, 2026.

\[30\] Leo Gao, John Schulman, and Jacob Hilton. Scaling laws for reward model overoptimization. In *International Conference on Machine Learning (ICML)*, volume 202 of *Proceedings of Machine* *Learning Research*, 2023.

\[31\] Patrick E. Shrout and Joseph L. Fleiss. Intraclass correlations: Uses in assessing rater reliability. *Psychological Bulletin*, 86(2):420–428, 1979.

AAAWorld

## A. Supplementary Implementation Details

**A.1. Task Pool and Generation Prompts**

The 1,001 titles span 15 primary genres and 42 subgenres (Table A1). After generating initial builds

with Gemini 3.7 Flash under OpenCode and scoring them via Auto (Codex with GPT-6 Astra), we

randomly sample 120 tasks across the three EEE tiers (30 Easy, 40 Medium, and 50 Hard) plus

15 Challenge tasks to form the fixed **135-task open set** used for all generator comparisons. The

remaining 866 titles stay withheld from public leaderboards in a **closed set** that rotates tasks within

genre strata across evaluation waves; 120 internal pilot tasks from this withheld pool also supply

playtest trajectories strictly for GRA (Section A.4).

**System and R1 prompts.** Agents run under the system instruction:

You are generating a game for an automated benchmark. Implement the requested game directly

inside the current working directory. Work autonomously, do not ask the user questions, and keep

all created files inside the workspace. The framework only collects generation artifacts; do not

attempt to score or evaluate the game.

The R1 user prompt specifies:

Use Three.js to build a high-quality, original ⟨*subgenre*⟩game; borrow only the core gameplay

mechanics of ⟨*reference game*⟩, and generate high-quality 3D visuals. Characters, weapons/items,

abilities, levels, art, audio, UI and code must be original; reusing existing names, character

likenesses, character models or assets is strictly prohibited, and names must be clearly different.

**Table A1** | **Task pool.** Reference tasks by primary genre across the 1,001-game pool.

## Primary genre Tasks Share (%)

**Primary genre** **Tasks** **Share (%)**

Action 166 16.6 Racing 3.9

Simulation 116 11.6 Sandbox & survival 3.9

Casual 103 10.3 Horror 3.9

Role-playing 94 9.4 Puzzle 3.4

Strategy 91 9.1 Music & rhythm 2.6

Shooter 84 8.4 Experimental 1.3

Sports 78 7.8 Tabletop 1.3

Adventure 66 6.6 **Total** **1,001** **100.0**

**A.2. Human Rubric and Automated Checks**

Annotators first review the reference game’s description and gameplay video outside the playtest

timer, play the generated scene, and report overall Reference Attainment *𝑃*∈\[0*,* 100\] (5% steps:

0–49% clearly below similar games, 50–74% recognizable playable loop with clear gaps, 75–100%

close to reference within scene scope) alongside S–D grades for four dimensions (Table A3), whose

sum defines the Experience Composite (EC).

For Auto (Table A4), a Codex agent running GPT-6 Astra with Playwright checks six sequential

gates: reachable page, initialized runtime, visible canvas, nonblank rendering, reachable play, and no

blocking runtime error. Any gate failure scores zero; passing builds receive 100 × earned/applicable

points (rounded to one decimal, with integer partial credit and unobserved items scored zero).

AAAWorld

**Table A2** | **R2–R4 continuation prompt templates across all four feedback strategies.** Brackets

denote artifact-specific inputs; each branch continues from the preceding runnable workspace.

**Strategy** **Continuation prompt structure (rounds R2–R4)** **R2:** Extend ⟨*specified mechanic*⟩and replace placeholder assets. **R3:** Browser-test ⟨*edge cases*⟩, fix

**Fixed** issues directly, and replay. **R4:** Preserve core rules, numerical parameters, and state machines; polish ⟨*visuals and feedback*⟩and optimize frame rate for low-end hardware. Continue from the preceding round’s runnable build; preserve working features, fix reported issues,

**Obj-RSI** and verify in a browser. Supplies ⟨*R1 brief*⟩plus structured JSON fields rubric, score, gate, and issues (deficient or unverified checks with id, name, status, score, maxScore, expected, observed, evidence). Passes the developer’s concise playtest critique note directly to revise the preceding build (e.g., *“The*

**HITL-Dev**

(*𝑛*≥3) *level is too simple; improve core gameplay and 3D models.”*). Supplies player ratings on the preceding build (⟨*mean overall*⟩/100 and 0–4 means for Playability

**HITL-Player** ⟨*𝑃*⟩, Stability ⟨*𝑆*⟩, Visuals ⟨*𝑉*⟩, and Interaction/Feedback ⟨*𝐹*⟩) together with ⟨*summarized player* *comments*⟩, instructing the agent to refine the build and play-test in browser.

**Table A3** | **Tier criteria for the four human rating dimensions.** Grey numbers give point values;

summing the four dimensions defines the Experience Composite (EC ∈\[0*,* 100\]).

S (25) A (16.7) B (8.3) C (4.2) D (0)

**Dimension** Consistently

**Stability** smooth; no blocking issues

Reliable overall; Main flow completable, with

only minor issues noticeable anomalies

Complete core

**Playability** gameplay; natural controls close to reference

Core loop

functional and

smooth; minor

feel/rule issues

Highly complete;

minor details

lacking

Visuals reach

**Visual Quality** similar games with high coherence

Timely, clear,

layered feedback

at reference level

Main feedback

complete and

clear; minor

## Interactive

## Feedback

omissions

Fails to start,

crashes, or breaks

main flow

Starts, but

frequent issues

disrupt play

Main gameplay

playable, with

clear control

shortcomings

Basic functions

only; incomplete

loop

No effective

gameplay or

uncontrollable

Style and scene

recognizable but

clearly simplified

Basic layout and

primitive

elements only

Severe omissions

or rendering

failures

Core actions give

weak or

inconsistent

Sparse, delayed,

or unclear

feedback

Key feedback

missing/wrong;

state unclear

feedback

**A.3. Annotator Qualification, Blind Assignment, and Outlier Screening**

From over 1,000 volunteers recruited through crowdsourcing, we invited applicants with relevant

gameplay experience to an interview that included a trial playtest. We admitted candidates who

could apply the rubric and support their ratings with specific observations from play, and 63 qualified

annotators contributed ratings to the study. Playtesters evaluate all builds double-blind to generator

model, harness, revision round (R1–R4), and feedback strategy, with candidate versions of each task

randomly assigned and presented in randomized order within evaluation waves.

After deduplicating to each rater’s latest submission per version (12,136 raw sessions across 979

playable versions), our operational screen fits a regularized MAP Student-*𝑡*model with wave intercepts

*𝜇𝑤*, version effects *𝑎𝑖*∼N (0*,* 302), rater offsets *𝑏𝑢*∼N (0*,* 152), rater-by-wave interactions *𝑐𝑢𝑤*∼

N (0*,* 102), and heavy-tailed residuals *𝜀𝑢𝑖𝑤*∼*𝑡𝜈*=4(0*,* 20):

*𝑦𝑢𝑖𝑤*= *𝜇𝑤*+ *𝑎𝑖*+ *𝑏𝑢*+ *𝑐𝑢𝑤*+ *𝜀𝑢𝑖𝑤.* (2)

Using median predictions ˆ*𝑦𝑢𝑖𝑤*from repeated five-fold within-version out-of-fold fits, submissions on

versions with ≥3 raters exceeding |*𝑦𝑢𝑖𝑤*−ˆ*𝑦𝑢𝑖𝑤*| *\>* 20 *𝑡*−1 4(0*.*90) = 30*.*664 points are removed.

AAAWorld

**Table A4** | **All 41 Auto checks across ten categories** (100 points total; parentheses give item points,

and∗marks the 15 conditional items omitted from the denominator when inapplicable to a game’s

design).

## Category (pts) Checks in rubric order

Startup (15) Page loads (3), runtime initializes (4), visible canvas created (3), core assets load (2), no blocking startup error (3). Nonblank canvas (5), visible scene (3), continuous animation (3∗), usable camera and lighting (2),

Rendering (15) viewport resizes (2). Exits loading screen (3), start control works (3∗), transitions into play (2), no blocking overlay (2).

Entry (10) Primary keys respond (5∗), distinct key effects (3∗), key release stops input (2∗), focus works (2∗).

Keyboard (12) Click response (3∗), move/drag/wheel (2∗), touch controls (2∗), accurate hit coordinates (1∗).

Mouse/touch (8)

Basic play (15) Player/camera controllable (5), sustained play for 10–30 s (4), rule-consistent state updates (3), no immediate deadlock (3). Core action outcome (4), score/progress updates (3∗), rule constraints hold (1∗), feedback

Rule feedback (10) matches state (2). Start–play–end flow (2), win/loss/completion trigger (2∗), recognizable end state (2∗), clean

Game loop (8) restart (2∗).

Stability (4) Error-free play (1), survives 10 rapid inputs (1), repeat play/reload works (1), recovers after focus switch (1). Interactive within 10 s (1), mean ≥30 FPS over ≥3 s with no 1 s *\<* 20 FPS (1), no severe stall or

Performance (3) heap growth (1).

Leaderboard RA then averages the retained raw ratings *𝑝𝑖𝑢*arithmetically within each version (without

subtracting rater offsets *𝑏𝑢*) and weights tasks equally within each configuration.

**A.4. Game Reviewer Agent Details**

**Reviewer data.** The 135 open-set tasks contribute 979 rated builds. Another 120 withheld pilot tasks

contribute 234 builds rated under the same blind protocol. We split these 255 task families into 205

TRAIN, 25 DEV, and 25 TEST.

Whereas leaderboard RA measures the unadjusted mean score assigned by playtesters, GRA predicts

typical version quality after removing individual rater leniency. Let *𝑝𝑖𝑢*denote qualified raw rating *𝑢*on

version *𝑖*. Using TRAIN versions only, we fit an additive Huber regression with version intercepts and

*𝐿*2-regularized rater offsets *𝑏𝑢*(regularization strength chosen via 3-fold task-grouped cross-validation

within TRAIN). Freezingˆ*𝑏𝑢*(ˆ*𝑏𝑢*= 0 for raters unseen in TRAIN), the target and evaluation label on

all splits is

(︂ )︁)︂

*𝑦*GRA *𝑝𝑖𝑢*−ˆ*𝑏𝑢* *.* (︁ (3) = clip\[0*,*100\] median*𝑢*

*𝑖*

**Reviewer agreement.** Shared-replay reviewers score the same 16 frames in one call per replay. In

autonomous play, each reviewer plays and scores its own trajectory. MAE and Spearman’s *𝜌*weight

each version equally. Sep. counts a within-task pair when its human targets differ by more than

√︃

1*.*96

SE2 *𝑖*+ SE2 *𝑗*. Correct orderings earn one point and predicted ties earn half.

AAAWorld

## B. Supplementary Experimental Results

**B.1. Single-Round Generation and OpenCode Elo**

Table B1 details the five open-set evaluation groups across 30 Easy, 40 Medium, 50 Hard, and 15

Challenge tasks, comprising 1,010 candidates (979 playable builds and 31 gate failures); under

EEE with OpenCode, the top four Easy generators by RA advance to Medium and the top two

advance to Hard. Tables B2 and B3 provide the full single-round model and harness results with 95%

task-bootstrap confidence intervals (4,000 resamples).

**Table B1** | **Main-study evaluation groups.** Candidates include final gate failures (zeros in

model/harness comparisons). Shared R1 baselines are counted once, yielding 1,010 candidates

and 979 human-rated playable versions across 135 unique tasks.

## Evaluation group Tasks Executed comparison

**Candidates** **Human-rated** **Gate failures**

Easy 30 Eight models, OpenCode, R1

Medium 40 Four models, OpenCode, R1

Hard 50 Two models, OpenCode, R1 Two models × five harnesses

Challenge R1 15 Astra × two harnesses × four

Challenge R2–R4 15 strategies × three rounds

**Total** **135 unique** **1,010**

**Table B2** | **Single-round OpenCode results with 95% task-bootstrap intervals.** Final gate failures

enter as zeros.

**Automated** **Human overall** **Human dimensions (0–25)**

**Model** **Pass** **Auto** **RA 95% CI** **EC** **Stab.** **Play.** **Visual** **Inter.**

**Easy tier** · 30 tasks, eight models

GPT-6 Astra 100.0 81.95 \[44.78, 48.61\] **46.61** **36.43** **10.57** **8.57** **8.43** **8.85**

Opus 5.5 100.0 40.94 \[38.70, 43.02\] 30.32 8.61 8.06 6.54 7.11 **86.75**

Fable 5.1 100.0 73.62 37.46 \[34.19, 40.46\] 28.00 8.33 6.87 5.79 7.01

Opus 5 76.7 52.98 29.17 \[21.90, 36.48\] 22.54 6.13 5.64 5.60 5.17

Kimi K3 90.0 67.33 28.50 \[23.63, 33.33\] 20.48 6.46 5.16 3.96 4.90 GPT-5.6 Sol 96.7 71.87 26.85 \[22.53, 31.19\] 20.77 7.10 4.83 3.96 4.88 GLM-5.3 83.3 60.43 24.45 \[18.83, 29.64\] 17.67 5.39 4.25 3.67 4.35 DeepSeek V4-Flash 70.0 50.98 13.66 \[9.53, 17.93\] 10.03 3.53 2.28 1.98 2.25

**Medium tier** · 40 tasks, four models

GPT-6 Astra 100.0 77.16 \[45.97, 50.47\] **48.21** **39.02** **11.37** **9.14** **8.86** **9.65** Opus 5.5 97.5 38.99 \[35.79, 41.76\] 29.25 8.40 7.61 6.32 6.93 **80.63** Fable 5.1 100.0 76.89 37.64 \[34.45, 40.87\] 28.64 8.63 7.26 5.92 6.82 Opus 5 100.0 75.45 35.20 \[31.71, 38.48\] 25.87 7.08 6.44 6.10 6.25

**Hard tier** · 50 tasks, two models

GPT-6 Astra 100.0 \[41.24, 44.23\] 7.91 **87.61** **42.71** **33.24** **9.40** **7.98** **7.95**

Opus 5.5 96.0 83.68 40.37 \[37.50, 42.87\] 31.08 8.89 6.69 7.40 **8.11**

The follow-up added 45 OpenCode R1 builds on the same Challenge tasks with max reasoning effort

for Fable 5.2 and GPT-6.2 Astra and xhigh for Gemini 4 Neon. Screening retained 640 of 648 ratings

on the 44 playable builds. Across both studies, 11 generators produced 1,055 candidates on the same

135 tasks, with 1,023 playable versions and 12,434 qualified ratings.

For the reference-scope comparison, we compute Other−AAA within each model and evaluation tier,

AAAWorld

**Table B3** | **First-round results on 15 Challenge tasks.** DeepSeek denotes the DeepSeek CLI harness

running each generator; final gate failures enter as zeros.

**Automated** **Human overall** **Human dimensions (0–25)**

**Model or harness** **Pass** **Auto** **RA 95% CI** **EC** **Stab.** **Play.** **Visual** **Inter.**

**GPT-6 Astra** \[37.36, 46.06\] 9.77 7.89 OpenCode 100.0 87.95 **41.85** **32.54** **7.91** **6.97** Codex 100.0 88.07 39.73 \[34.30, 44.82\] 31.54 7.01 6.32 **10.26** **7.95** Pi 93.3 81.88 36.80 \[30.49, 41.83\] 28.23 8.32 6.75 6.40 6.76 35.70 \[29.74, 40.82\] 28.12 8.52 6.58 6.13 6.89 DeepSeek 100.0 **88.72** Prime 86.7 75.53 31.95 \[23.29, 40.07\] 24.13 7.67 5.82 5.05 5.59

**Opus 5.5** OpenCode 100.0 89.33 \[43.89, 49.57\] **46.71** **36.79** **10.47** **9.71** **7.17** **9.43** Codex 100.0 42.62 \[38.91, 46.48\] 33.70 9.97 8.68 6.84 8.21 **90.33** Pi 100.0 86.63 40.96 \[38.38, 43.36\] 31.37 9.24 8.08 6.35 7.70 Prime 100.0 88.36 40.66 \[37.56, 43.63\] 32.31 9.75 8.34 6.18 8.03 DeepSeek 100.0 88.01 40.52 \[37.78, 43.33\] 31.20 9.36 8.05 5.77 8.02

**OpenCode follow-up** Fable 5.2 100.0 92.73 48.07 \[46.63, 49.49\] 37.65 9.83 9.60 8.80 9.41 GPT-6.2 Astra 100.0 90.73 45.01 \[41.82, 47.89\] 34.26 8.84 8.06 9.08 8.28 Gemini 4 Neon 93.3 86.92 38.18 \[31.71, 42.64\] 28.46 7.80 7.22 6.32 7.12

average models equally within tiers, then weight tiers by their task counts (30, 40, 50, 15). From Easy

through Challenge, the within-tier RA gaps are 5.21, 5.21, 1.35, and 0.96 points. The 95% percentile

intervals use 10,000 task-bootstrap draws within each reference group. For the adjusted gaps, draws

also preserve tier and model coverage, resampling each task jointly across models.

**Scope of the Challenge results.** Under OpenCode, Astra leads Opus 5.5 by 5.46 RA points across

the 120 EEE tasks. On the 15-task Challenge set, both models pass the runtime gates on all 15 under

OpenCode, where Opus 5.5 wins 11 tasks and leads by 4.86 points, chiefly in Playability (+1*.*80/25)

and Interactive Feedback (+1*.*54/25). The R4 player-feedback gains over Obj-RSI (8*.*92 and 7*.*89 RA

points) apply to Astra under Codex and OpenCode, respectively.

**Table B4** | **OpenCode Elo across the observed R1 schedule.** Each observed model pair has equal

weight. Challenge ranks the five generators on the same 15 tasks. Each fit has mean Elo 1,500.

Observed schedule Equal model pairs Challenge only

**Rank** **Generator** **Tasks** **Opponents** **Elo** **95% CI** **Rank** **Elo** 1 Fable 5.2 \[1719, 1876\] 1619.2 **1788.6** 2 GPT-6.2 Astra \[1588, 1812\] 1521.4 **1692.5** 3 GPT-6 Astra \[1648, 1732\] 1428.4 **1685.1** 4 Opus 5.5 \[1613, 1709\] 1570.7 **1657.1** 5 Fable 5.1 \[1483, 1592\] — — **1535.7** 6 Gemini 4 Neon \[1419, 1640\] 1360.3 **1534.2** 7 Opus 5 \[1329, 1497\] — — **1414.5** 8 Kimi K3 \[1300, 1453\] — — **1382.7** 9 GPT-5.6 Sol \[1263, 1415\] — — **1339.9** 10 GLM-5.3 \[1248, 1406\] — — **1331.3** 11 DeepSeek V4-Flash \[1052, 1203\] — — **1138.4**

**Elo estimation.** The ladder (Table B4) uses 6,611 of 6,834 ratings across 575 OpenCode R1 builds,

with zero RA for 29 gate failures. On each shared task, 16,384 Bayesian bootstrap draws reweight

raters jointly across builds. Higher mean RA wins each draw, with half credit for ties. We average

AAAWorld

this credit over shared tasks for each of the 37 observed model pairs and fit an unpenalized Bradley–

Terry model. Elo is 1500 + 400*𝛽𝑚*/ln 10 for centered log strength *𝛽𝑚*. The 95% intervals refit 4,000

within-tier task resamples with win credits fixed.

**B.2. Multi-Round Feedback and Dimension Transitions**

Table B5 reports R1/R4 means, raw and R1-SD-standardized gains, and adjacent-round tier regression

rates across all eight strategy–harness branches; Figure 8 plots the corresponding Auto and EC

trajectories. Of 420 HITL-Player R4 ratings, 159 came from players who had provided earlier feedback

for the same task and harness. Excluding these providers from HITL-Player and Obj-RSI retained all

15 tasks per harness.

In Fig. 6 of the main paper, across the 390 versions in the multi-round Challenge experiment (30

shared R1 baselines and 360 R2–R4 revisions) and the 120 task–harness–dimension units at R1, 32

have median below B (12 Visual, 8 Playability, 8 Inter., 4 Stability) and 88 are B or above. At R4,

HITL-Player recovers 29/32 sub-B units (10/12 Visual, 8/8 Playability, 7/8 Inter., 4/4 Stability) and

retains 80/88 competent units; HITL-Dev (*𝑛*≥3 developers) recovers 26/32 and retains 82/88; Fixed

recovers 24/32 and retains 68/88; and Obj-RSI recovers 7/32 while retaining only 60/88 (9/22 in

Playability).

**Table B5** | **Multi-round feedback summary on 15 paired tasks.** R1 is shared across strategies within

each harness. Δ is R4 minus R1; ̃Δ*𝐻*and ̃ΔAuto normalize gains by across-task R1 standard deviations

within each harness. Regression rates cover 45 adjacent-round transitions per row.

̃Δ*𝐻* ̃ΔAuto

Harness Strategy R1 RA R4 RA ΔRA ΔAuto Regress. (%)

+0*.*13 +1*.*79 +0*.*01 +0*.*30

Codex Fixed 39.73 39.85 40.0 −3*.*72 +3*.*49 −0*.*35 +0*.*59

Codex Obj-RSI 39.73 36.01 46.7 +3*.*88 +1*.*51 +0*.*36 +0*.*25

Codex HITL-Dev 39.73 43.60 20.0 +5*.*19 +3*.*55 +0*.*49 +0*.*60

Codex HITL-Player 39.73 44.92 31.1

−0*.*62 +2*.*81 −0*.*07 +0*.*39

OpenCode Fixed 41.85 41.23 31.1 −2*.*97 +4*.*45 −0*.*34 +0*.*61

OpenCode Obj-RSI 41.85 38.88 33.3 +2*.*55 +3*.*51 +0*.*29 +0*.*48

OpenCode HITL-Dev 41.85 44.40 15.6 +4*.*93 +2*.*30 +0*.*56 +0*.*32

OpenCode HITL-Player 41.85 46.77 20.0

**B.3. Rating Reliability and Auto Agreement**

Removing 342 submissions retains 11,794 qualified ratings and shifts mean RA by only 0*.*06 points

(Table B6). Unbalanced one-way ANOVA yields consensus reliability ICC(1*, 𝑘*0) = 0*.*727 at *𝑘*0 =

12*.*05 \[31\]. Table B7 confirms that Auto checklist totals correlate weakly with human RA across all

rated subsets and turn slightly negative above Auto ≥90.

Across qualified sessions, active play time correlated weakly with the RA rating given in that session

(Spearman *𝜌*= 0*.*160).

**B.4. Reviewer Coverage and Leaderboard Sensitivity**

Autonomous play covers 118 DEV and 116 TEST versions, yielding 233 and 162 separated pairs,

respectively.

For Tables 2–3, applying *𝑦*GRA to the same qualified votes, with equal task weights and gate failures

scored zero, keeps Astra first on Easy, Medium, and Hard. Its leads over Opus 5.5 are 3.02, 6.95, and

*𝑖*

AAAWorld

Codex OpenCode

## (a) Fixed

## (b)

## Obj-RSI

92.40

91.56

90.76

89.85

R1 R2 R3 R4

R1 R2 R3 R4

## (e) Fixed

## (f)

## Obj-RSI

30.85

30.42

29.82

27.38

R1 R2 R3 R4

R1 R2 R3 R4

Development round

## (c) HITL-Dev

## (d) HITL-Player

91.62

91.47

90.25

89.58

R1 R2 R3 R4

R1 R2 R3 R4

## (g) HITL-Dev

## (h) HITL-Player

35.95

34.62

33.98

32.93

R1 R2 R3 R4

R1 R2 R3 R4

**Figure 8** | **Auto and Experience Composite (**EC**) trajectories across R1–R4** on the 15 challenge

tasks (solid: Codex; dashed: OpenCode).

**Table B6** | **Consensus reliability and screening summary** across the 979 playable versions (63

active annotators, ≥10 ratings per version).

## Measure Raw Qualified

Retained ratings 12,136 11,794

Equal-version mean raw *𝑃* 39.92 39.86

Harmonic replication *𝑘*0 12.40 12.05

Consensus ICC(1*, 𝑘*0) 0.711 0.727

Active playtest time (person-h) 332.6 321.0

**Table B7** | **Auto–human RA correlation** across subsets of main-study versions (gate-failure zeros

excluded; 95% task-cluster bootstrap CI).

**Scope** **Versions** **95% CI** *𝝆* *𝝉𝒃*

All rated 0.174 \[0.087, 0.260\] 0.116

Single-shot 0.192 \[0.103, 0.278\] 0.123 \[−0*.*055, 0.134\]

Challenge 0.034 0.024 \[−0*.*070, 0.116\]

Auto ≥80 0.025 0.017 −0*.*078 \[−0*.*218, 0.076\] −0*.*055

Auto ≥90 −0*.*351 \[−0*.*595, 0.058\] −0*.*247

Auto ≥95

2.01 points (Holm-adjusted *𝑝*= 0*.*137*,* 0*.*0005*,* 0*.*178, respectively). At R4, HITL-Player still ranks

first under both harnesses, ahead of Obj-RSI by 7.33 points under Codex (*𝑝*Holm *\<* 0*.*001) and 3.95

under OpenCode (*𝑝*Holm = 0*.*131).

AAAWorld

## C. Supplementary Case Studies

**C.1. Generated Scenes and Player-Feedback Revisions**

In the two illustrative R1→R2 player-feedback cases (Fig. 6c,d), *The Great Ace Attorney Chronicles*

restores multi-round cross-examination and fact reconstruction, while *Need for Speed Unbound* fixes

inverted A/D steering and adds directional cues.

COCOON / Codex

COCOON / OpenCode

RA 53.5%

RA 44.5%

Need for Speed Unbound / Codex

Need for Speed Unbound / OpenCode

RA 32.3%

RA 48.0%

COCOON / Prime

RA 48.0%

Need for Speed Unbound / Prime

RA 16.5%

**Figure 9** | Illustrative R1 scenes for COCOON (top) and Need for Speed Unbound (bottom) generated

by Astra under Codex, OpenCode, and Prime (left to right), labeled with qualified human RA means.

**C.2. Qualitative Method Comparisons**

Figures 10 to 12 compare generators and harnesses on matched prompts. In *Thumper*, both feedback

branches improve on the same R1 build (Figure 13). Figure 14 compares combat cues across four R4

branches.

**Figure 10** | **Two generators at the same opening countdown in Gang Beasts**. Both Hard R1 builds

use OpenCode. At the count of two, GPT-6 Astra shows the entire rooftop inside a control interface,

while Opus 5.5 places the camera close to the fighters. Playtesters rated Astra higher, but Auto scored

Opus 5.5 higher.

a **GPT-6 Astra**

RA 56.0%   ·   Auto 76.1

b **Opus 5.5**

RA 41.0%   ·   Auto 95.7

AAAWorld

**Figure 11** | **Two starting parks in Planet Zoo**. Given the same Hard R1 prompt under OpenCode,

GPT-6 Astra opens on populated enclosures with a management panel. Opus 5.5 starts the player on

an open plot with a path and construction tools. Playtesters gave the latter version the higher RA.

a **GPT-6 Astra** RA 35.5%   ·   Auto 80.6

b **Opus 5.5** RA 48.5%   ·   Auto 88.8

**Figure 12** | **Two harnesses render the same strategy prompt.** For the *Total War: THREE KINGDOMS*

challenge, GPT-6 Astra with Codex places settlements and faction banners on a continuous hex map.

With Prime, labeled territories sit on separate tiles. Both R1 builds pass the functional gates.

## a Codex

RA 48.0%   ·   Auto 90.0

## b Prime

RA 23.6%   ·   Auto 87.7

AAAWorld

**Figure 13** | **Two feedback revisions of the opening course in Thumper**. The shared Astra/Codex

R1 build scored 31.8% RA. After developer feedback, a four-step tutorial waits for a timed keypress

at the hit line (47.3% RA). After player feedback, a timing gauge and a bright impact ring make

successful hits easier to see (41.4% RA).

a **Shared R1** RA 31.8%   ·   Auto 72.0

b **HITL-Dev R2** RA 47.3%   ·   Auto 87.0

The first lesson waits for the player’s input.

c **HITL-Player R2** RA 41.4%   ·   Auto 79.0

The timing gauge cues the next action.

AAAWorld

**Figure 14** | **What the player can see before attacking in Persona 5 Royal**. Four R4 feedback

strategies branch from one Astra/Codex build. Each frame shows the first combat turn. The boxed

interface details are enlarged below each frame. Obj-RSI has the highest Auto score here, while

HITL-Player has the highest RA.

## a Fixed

RA 41.8%   ·   Auto 94.0

Two enemies display their next attacks.

## c HITL-Dev

RA 44.6%   ·   Auto 93.0

Each enemy shows its target and attack damage.

## b

## Obj-RSI

RA 31.3%   ·   Auto 95.0

The sentinel’s weakness is unknown.

## d HITL-Player

RA 45.4%   ·   Auto 90.8

A weakness hit doubles damage from 36 to 72.
