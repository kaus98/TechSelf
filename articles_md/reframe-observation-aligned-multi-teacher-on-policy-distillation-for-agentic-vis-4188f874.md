---
title: "Reframe: Observation-Aligned Multi-Teacher On-Policy Distillation for Agentic Visual Reasoning"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.12886"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:39:15+00:00"
tags: []
---

# Reframe: Observation-Aligned Multi-Teacher On-Policy Distillation for Agentic Visual Reasoning

_Original: https://arxiv.org/pdf/2611.12886_

**Haozhi Yuan**1,† **Handong Li**2 **Yifan Zhang**2 **Qianshan Wei**2

1Nanjing University 2Institute of Automation, Chinese Academy of Sciences

†Corresponding Author (haozhiyuan@smail.nju.edu.cn)

## Abstract

*Agentic reinforcement learning (RL) and multi-teacher on-* *policy distillation (MOPD) offer complementary routes to* *post-training. For visual agents, however, tool use presents* *two related challenges. Models may overlook useful tool-* *returned observations, while poorly grounded actions can* *limit the evidence available for subsequent distillation. We* *introduce* **Reframe***, a post-training framework that treats* *the observation state, rather than only the output distri-* *bution, as an object of alignment.* *First,* **Ground-Drop-** **GRPO (GD-GRPO)** *trains spatial and temporal special-* *ists with evidence-aware rewards and stochastic removal* *of the original visual input, encouraging them to acquire* *grounded evidence and use the returned observations. Sec-* *ond,* **Observation-Gated-MOPD (OG-MOPD)** *replaces de-* *ficient tool actions with canonical ones mid-rollout and* *resumes distillation from the repaired observation.* *The* *two stages complement each other, as learning to rely* *on tool-returned observations can help the policy bene-* *fit from observation repair. Neither stage requires a task-* *specific SFT cold start. Extensive experiments over 14 im-* *age and video benchmarks demonstrate that Reframe out-* *performs both Mix-RL and vanilla MOPD. Ablation re-* *sults show that GD-GRPO increases observation depen-* *dence and tool gain compared with outcome-based GRPO.* `https://github.com/EliYuan30/Reframe`

## 1. Introduction

Agentic visual reasoning addresses the evidence-sparse bottleneck in perception-centered tasks by equipping visionlanguage models (VLMs) with tools to acquire fine-grained evidence. Related studies include *think with images* \[13, 25, 32–34, 47, 48\] and *think with videos* \[12, 28, 41, 45\]. However, invoking a tool does not guarantee that the model uses what it returns. We term this problem observation *neglect*, where a model acquires an intermediate observation but its subsequent reasoning is largely unaffected \[37\]. Alongside efforts to improve when tools are invoked \[33, 34, 42\], this

Outcome-based RL shortcut: skips the returned view

Vanilla MOPD

Spatial expert

?

crop

crop

Shared policy πθ

“What is the cyclist’s number?”

“What is the cyclist’s number?”

Student policy πθ

Rans

on a wrong view

select

select

On the table

On the table

image ⇄ video trade-off

?

“Where is the cup?”

“Where is the cup?”

Temporal expert

(b) Dense expert feedback, but conditioned on a wrong view

(a) Answer-only reward can leave returned evidence unused.

Specialized MOPD REFRAME · OG-MOPD

Specialized RL REFRAME · GD-GRPO

Spatial expert

OBS. GATE

crop

at

ãt

Image policy

spatial expert

at → a\*t

“What is the cyclist’s number?”

“What is the cyclist’s number?”

Student policy πθ

Rcall + Robs Rans + o0 dropout

NLL on ãt on a valid view

OBS. GATE

select

at

ãt

Video policy

In the cabinet

In the cabinet

temporal expert

at → a\*t

Temporal expert

“Where is the cup?”

“Where is the cup?”

(d) Gate repairs the call (NLL); experts supervise on a valid view

(c) Grounding reward on the tool call + o0 dropout → the view is used

![Figure 1](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/figure-01.png)

**Overview of Reframe: visual agents should pro-** Figure 1. **duce reliable intermediate results and truly look at them.** (a) Outcome-based RL without explicit grounding rewards can permit observation neglect. (b) Vanilla MOPD may supervise trajectories conditioned on a poorly grounded observation state. (c) Our GD-GRPO rewards grounded actions and encourages reliance on tool-returned observations. (d) Our OG-MOPD repairs deficient tool actions before continuing distillation.

raises a complementary question of how to train models to make effective use of the acquired observation.

Meanwhile, most previous works focus exclusively on a single modality, while the few that simultaneously incorporate image and video tools rely on a mixed-data SFT-then- RL training paradigm. However, this often leaves the final unified model significantly lagging behind the one trained on a single modality. We argue that this is the combined result of the pattern conflict of off-policy SFT training and the supervision sparsity of RL. A more promising alternative is a densely supervised, predominantly on-policy training paradigm. On-policy distillation (OPD) serves as a foundational approach: by supervising the student’s own rollouts with dense token-level feedback, it bypasses both the sparse credit assignment of RL and the reference bias of off-policy imitation \[1, 31\]. Extending this paradigm, multi-teacher on-policy distillation (MOPD) \[24\] routes student-generated trajectories to domain-specialized teachers, and has been increasingly adopted by frontier models \[4, 5, 14, 23, 44\]. Subsequent works further refine it in

*Table 1. **Comparison with representative visual agents.** Reframe adopts a predominantly on-policy paradigm to consolidate image and video reasoning within a unified model, while achieving the highest observation dependence and tool gain among the compared models. Observation dependence is measured on V∗. Tool gain is measured across seven image benchmarks.*

*Training Properties* *Effective Tool Use*

## Model

## Unified No SFT Observation

**Tool** **Image–Video** **Cold Start** **Dependence** **Gain**

![Equation 1](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-01.png)

Pixel-Reasoner 23.25 Thyme 34.20 DeepEyes 19.47 DeepEyesV2 41.93

![Equation 2](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-02.png)

![Equation 3](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-03.png)

![Equation 4](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-04.png)

+5.**23** **Reframe (Ours)** **75.53**

terms of capability imbalance \[11\], heterogeneous convergence \[2\], behavioral drift under tool use \[29\], and cross-modal routing \[20, 27\]. However, existing paradigms primarily refine how supervision is delivered without intervening in rollout trajectories. This is a critical limitation for agentic visual reasoning since subsequent supervision is all conditioned on what tools returned. Motivated by these, we propose **Reframe**, a two- **Ground-Drop-** stage training framework comprising **GRPO** **(GD-GRPO)** and **Observation-Gated-MOPD** **(OG-MOPD)**. Together, the two training stages enforce the two core properties for effective tool use: GD-GRPO makes the acquired observation *necessary*, while OG- MOPD keeps it *valid*. GD-GRPO directly targets the *ne-* *glect* problem by augmenting observation-based reward and stochastically dropping the original visual input. It forces the model to genuinely rely on the tool-returned results. Subsequently, OG-MOPD ensures that consolidation remains conditioned on valid trajectories by repairing deviated tool use. Across 14 image and video benchmarks, Reframe outperforms both Mix-RL and vanilla MOPD, even surpassing the dedicated experts on average. Furthermore, diagnostic analyses on observation dependence confirm that Reframe exhibits a markedly stronger causal reliance on tool-returned results than previous methods. Our contributions are summarized as follows:

- We propose **Reframe**, the first tool-use MOPD framework that unifies image and video agentic reasoning. Its **OG-MOPD** actively intervenes in rollout trajectories and repairs deviated tool actions, promoting observation *va-* *lidity* throughout cross-modal consolidation.

- We address observation *neglect*—the issue where agentic VLMs invoke a tool yet overlook what it returns. Through **GD-GRPO**, we enforce observation *necessity* via input dropping and observation rewards.

- We develop the **Reframe-100K** dataset to support both training stages. Evaluations across 14 image and video

benchmarks show consistently improved performance. Code, dataset, and model are open-sourced.

## 2. Related Work

**Agentic visual reasoning.** Multimodal reasoning often uses textual chain-of-thought (CoT) \[6, 7\], but its benefits vary across visual tasks \[9, 22, 43\]. Recent approaches instead incorporate visual information into reasoning \[16, 25\], including interface- or code-based tool calls that acquire query-relevant observations. These tools allow models to inspect image regions and video segments in finer detail that may be difficult to resolve from the original input. However, acquiring finer visual evidence does not guarantee its use. Recent studies find that tool-returned observations may have little causal effect on subsequent predictions \[26, 37\].

**On-policy distillation.** OPD provides dense token-level feedback on student-generated rollouts, reducing the statedistribution mismatch of off-policy imitation \[1, 31\]. Effective transfer depends on compatible reasoning and novel teacher capabilities \[19\], coverage of student-visited states \[10\], and teacher corrections within the student’s learnable token support \[36\]. Extensions support blackbox teachers through logit-free verification \[50\], temporal video grounding \[17\], and supervision through teachergenerated reasoning steps \[39\]. These methods primarily refine supervision along student-generated trajectories. For visual agents, however, preceding tool actions also determine which observations are available when that supervision is applied. Token-level feedback on a continuation cannot retroactively recover evidence that the preceding action failed to acquire.

**Multi-teacher on-policy distillation.** MOPD consolidates independently trained specialists by routing teacher supervision over a shared student’s rollouts \[24\], an approach increasingly used in frontier-model post-training \[5, 14, 23, 44\]. Open-MOPD studies imbalance from token budgets, convergence drift, and stale supervision \[11\], while D3-MOPD adapts domain sampling to different convergence rates \[2\]. Multimodal variants route specialists for GUI interaction and video understanding \[20, 27\]. Other work identifies distortions of decision-critical tool tokens despite sufficient retained teacher probability mass \[29\]. These advances focus on routing and supervision while generally taking rollout observations as given. Reframe instead considers both whether acquired observations are used and whether they provide valid evidence for subsequent distillation, supporting unified image and video reasoning.

## 3. Method

In this section, we introduce the data construction and the two-stage training procedure of Reframe. We make three

![Figure 2](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/figure-02.png)

*Figure 2. **Construction pipeline of Reframe-100K.** We first collect public data sources and preprocess them into a raw data pool. We then drop samples answerable from text alone, and audit the rest with 8 rollouts on the full input (F) and on the annotated evidence alone (E), discarding samples that are (1) too easy or too hard; (2) insufficiently supported by their evidence. Remaining suspicious samples are diagnosed by Qwen and removed only when a final reviewer confirms an answer or evidence error.*

design choices: (1) We restrict the toolset to two fundamental vision tools, *CropImage* and *SelectFrames*, for simplicity. (2) We adopt Qwen3.5-9B as our base model. (3) Both RL and OPD stages use the same data corpus.

### 3.1. Training Data Construction

Reframe-100K comprises 63K image QA pairs and 37K video QA pairs, constructed from heterogeneous spatial and temporal grounding annotations. As illustrated in Fig. 2, we establish a five-step cascaded data construction pipeline guided by the following three principles.

**Quality control of grounding annotations.** The quality of grounding annotations is critical to our framework, as unreliable evidence can undermine both evidence-aware rewards and subsequent observation repair. We therefore place emphasis on evidence quality throughout our datacleaning pipeline, incorporating multiple rounds of evidence auditing and verification. As illustrated in Fig. 2, these procedures aim to ensure that the retained annotations provide reliable supervision for visual tool use.

**Data-centric tool applicability.** Determining whether a tool call is beneficial remains challenging, particularly when the model has not yet developed reliable tool-use capabilities. Unlike model-dependent strategies \[33, 34\],

we derive tool-applicability labels from annotation coverage, distinguishing beneficial, neutral, and non-beneficial examples without relying on base-model rollout accuracy or stronger-model judgments of tool utility. This avoids introducing model-prediction bias into applicability labels. Importantly, examples are not discarded solely because the base model can answer them without tools, as even correctly answered questions can provide valuable spatial or temporal tool-use supervision.

**Context-aware evidence.** Grounding annotations typically localize minimal objects or temporal events, whereas visual question answering usually requires surrounding context for recognition, comparison, or disambiguation. We therefore expand each spatial bounding box by scaling its width and height by 1.5 about its center, clipping the result to the image boundary. For temporal evidence, we extend each contiguous annotated segment by one frame at both ends. This context-preserving relaxation provides additional evidence without introducing excessive irrelevant visual content. We apply it only once before computing evidence coverage and constructing tool supervision. Finally, spatial and temporal annotations are converted into executable tool metadata under a unified format. The resulting Reframe-100K supports both RL and OPD.

### 3.2. GD-GRPO

We train spatial and temporal specialists independently on the image and video subsets of Reframe-100K using GD- GRPO. The core idea is to couple *observation acquisi-* *tion* with *observation reliance*. While observation rewards guide the policy toward informative tool actions, originalobservation dropout reduces its tendency to bypass the resulting observations, thereby establishing the *necessity* of the acquired observations. GD-GRPO is characterized by three key designs: reward, dropout, and subgroup.

#### 3.2.1. Reward Design

Outcome correctness alone cannot stably reveal whether a tool retrieves relevant information or whether subsequent reasoning uses its returned observation. For an input x = (Q, o0) consisting of a question and its original observation, the reward is defined as

![Equation 5](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-05.png)

![Equation 6](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-06.png)

where τ and p ∈\[0, 1\] denote trajectories and training progress, respectively. The four terms evaluate answer correctness, tool call behavior, grounding quality, and output validity, where the tool call term provides a temporary exploration incentive derived from the annotation-based applicability. Both the valid-call bonus and the inapplicable-call

direct answer (no tool call)

Original-observation dropout 2

Tool rollout 1

returned ot original o0

Policy πθ

Tool call at

w\_drop

execute

o0 + Q “What is the cyclist’s number?”

next turn

TOOLS

returned ot

wo\_drop

CropImage

SelectFrames

o0 dropped with p = 0.5 after the first tool call

Drop-conditioned subgroups 3

w\_drop di = 1

yi

+

⋯ τ1 τ2 τm

di = 0 wo\_drop

yi

+

⋯ τ1 τ2 τn

grouped by the pre-sampled drop flag di

![Figure 3](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/figure-03.png)

*Figure 3. **Overview of GD-GRPO.** The policy samples multi-turn tool-use rollouts. After the first successful tool call, the original input o0 is dropped with probability 0.5 while tool-returned observations ot remain visible, so the answer must rely on what the tools have retrieved. Rollouts are grouped by their pre-sampled drop flag di, and advantages are normalized within each subgroup so that dropout does not confound the comparison.*

penalty decay with training progress according to

![Equation 7](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-07.png)

Unlike Rcall, Robs remains active throughout training. For images, we jointly match the cropped images along a trajectory to the annotated regions using global one-to-one IoU matching, which rewards complementary coverage while preventing repeated localization of the same target from multiplying its reward. For videos, we evaluate the latest attempt using frame IoU rather than retrospectively selecting the most favorable attempt. Later attempts are discounted to encourage efficient acquisition. Importantly, grounding supervision is not gated by answer correctness. A proper tool action receives credit even when the policy does not answer correctly. Examples without grounding annotations receive no Rcall or Robs, and remain supervised by answer correctness and validity penalties.

#### 3.2.2. Original-Observation Dropout

Accurate localization does not by itself establish observation reliance. A model may still answer from the original visual input without using the tool-returned result. To reduce this bypass, we stochastically drop o0 with a probability of 0.5 after the first successful tool call during training, while retaining the question, textual history, and tool-returned observations. The model then has to rely on the acquired observations for subsequent reasoning rather than bypassing

them through the original input. At inference, the original visual input is always retained. Rather than prescribing tool actions, the dropout changes the conditions under which they contribute to successful reasoning. By removing the original visual input, it turns tool-returned observations from supplementary cues into essential information for subsequent reasoning. Coupled with grounding rewards, it encourages the policy to both acquire informative observations and genuinely rely on them.

#### 3.2.3. Drop-Conditioned Subgroup

Original-observation dropout introduces an external source of variation into rollout difficulty. Comparing dropped and retained trajectories against a shared group baseline may encourage lower-quality trajectories, thereby confounding action quality with the randomly assigned condition. To address this, we compute relative advantages within sub-groups that share the same pre-sampled dropout indicator di ∈{0, 1}. For rollouts {τi} of input x, define Gx,d = {i : di = d}. The advantage is

![Equation 8](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-08.png)

otherwise

Crucially, subgroups are defined by the pre-sampled dropout indicator rather than actual dropout, ensuring that group assignment remains independent of the policy’s tooluse decisions.

![Figure 4](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/figure-04.png)

**Overview of OG-MOPD.** Tool actions of the stu- Figure 4. dent policy are checked against annotated evidence using an IoU threshold. Missing, invalid, or poorly grounded actions are replaced with annotation-derived actions to obtain query-relevant observations. Injected action tokens receive NLL supervision, while retained student-generated tokens are trained with MOPD.

Overall, GD-GRPO couples observation acquisition with downstream reliance: grounding rewards encourage the policy to acquire informative observations, while originalvision dropout promotes their actual use. This provides the foundation for observation-aligned capability consolidation in the subsequent OG-MOPD stage.

### 3.3. OG-MOPD

For tool-use models, the effectiveness of distillation depends not only on the selected teacher but also on the observations available when its supervision is applied. A deficient tool action can place the student in an uninformative visual state, constraining all subsequent teacher feedback. Although token-level optimization can improve future actions, feedback on the current continuation does not retroactively repair the observation already returned. OG- MOPD therefore intervenes at the tool-action boundary to improve observation *validity*, while retaining the student’s generation. Essentially, this is a trade-off between on-policy learning and observation validity.

#### 3.3.1. Observation-Gated Rollouts

Let at denote the student’s proposed tool action, a⋆ the canonical action derived from grounding annotations, and e⋆ tthe corresponding annotated evidence. For toolapplicable examples, we selectively replace missing, invalid, or poorly grounded actions according to

t

![Equation 11](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-11.png)

is invalid or otherwise

where δ is the grounding threshold. Missing actions are treated as invalid, and IoU is measured against the original or context-expanded annotations.

The environment executes ˜at and returns the corresponding observation, from which the student resumes sampling. Crucially, this selective intervention preserves well-grounded student actions while repairing deficient ones, balancing on-policy exploration with observation validity.

#### 3.3.2. Branch-Aware Distillation

Observation repair introduces two distinct token sources: student-sampled tokens S and injected action tokens I. For the former, we retain standard MOPD supervision, where the corresponding image or video specialist provides dense token-level feedback on the student’s actual continuation. Teacher routing follows the executed tool action, with the input modality providing the initial assignment. However, injected actions are not sampled from the student policy and should not be treated as on-policy tokens. We therefore introduce a separate NLL objective:

![Equation 9](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-09.png)

![Equation 10](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/eq-10.png)

where hk denotes the interaction history preceding token yk. If there is no injected action, then the NLL term is omitted. This separation provides complementary supervision: NLL teaches the student how to reach informative observation states, while MOPD transfers expert behavior along the subsequent student-sampled trajectories. At inference, neither observation gating nor specialist teachers are required. Training details are provided in Appendix B.

## 4. Experiments

### 4.1. Experimental Setup

**Benchmarks.** We evaluate Reframe on seven image benchmarks and seven video benchmarks, testing whether targeted visual inspection translates into both fine-grained perception and broader visual understanding. For images, V∗\[40\], HR-Bench 4K/8K \[35\], VisualProbe \[15\], and ZoomBench \[38\] stress the ability to find and resolve task-relevant details within complex visual inputs. MME- RealWorld \[46\] extends the evaluation to diverse real-world scenes, while PerceptionBench \[21\] probes atomic visual perception. For videos, Video-MME \[8\], Video-MME-v2 \[9\], MVBench \[18\], and MLVU \[49\] assess under-standing across diverse tasks and temporal scales. MME- VideoOCR \[30\] and VSI-Bench \[43\] target video text understanding and spatial reasoning, respectively. V-STaR \[3\] probes spatial and temporal evidence understanding.

**Baselines.** We conduct two groups of comparisons. The first compares training paradigms using five baselines: Qwen3.5-9B; Image-RL and Video-RL, the modalityspecific specialists trained with GD-GRPO on singlemodality data; Mix-RL, trained with GD-GRPO on the

combined image and video data; and MOPD, which consolidates the two specialists through vanilla MOPD. The second compares Reframe with existing agentic visual reasoning models: Pixel-Reasoner, Thyme, DeepEyes, and Deep- EyesV2, in terms of performance, observation dependence, and tool gain. Furthermore, outcome-based GRPO serves as a baseline to diagnose the proposed GD-GRPO. **Evaluation protocol.** We evaluate all models under shared visual-token budgets using greedy decoding. Each original image receives up to 5,120 tokens, and each toolreturned image receives up to 1,960 tokens. For videos, we use 64 frames with 128 tokens per frame. Each selected frame receives up to 400 tokens, subject to a cumulative budget of 4,096 tokens across all select calls. Evaluation details are provided in Appendix C.

### 4.2. Main Results

Results are shown in Tables 2, 3 and 4. We make three main observations: (1) Reframe outperforms vanilla MOPD, which in turn outperforms Mix-RL. MOPD can even surpass its specialist teachers, while observation repair adds further gains; (2) Compared with outcome-based GRPO, GD-GRPO improves the specialist’s benchmark performance and increases observation dependence and tool gain; and (3) Reframe achieves the largest tool gain and the strongest dependence on tool-returned observations among the compared visual agents.

### 4.3. Ablation and Analysis

We first examine GD-GRPO, then compare specialist consolidation methods, and finally analyze observation dependence and tool gain against existing agents.

#### 4.3.1. Effectiveness of GD-GRPO

Table 3 compares image specialists trained with GD-GRPO and outcome-based GRPO, which uses only correctness rewards and no original-observation dropout. GD-GRPO improves the image average by 2.07 points. In the toolgain evaluation, enabling tools adds 3.82 points with GD- GRPO versus 1.97 with GRPO, while tool-free accuracy improves by only 0.22 points. These results suggest that GD-GRPO yields only modest gains in general visual capabilities, while its main benefit lies in enabling the model to translate visual tool use into better reasoning performance. To better understand this tool-related improvement, we examine how GD-GRPO changes the model’s response to different tool observations. GD-GRPO improves accuracy under GT, Random, and Blank by 5.23, 3.67, and 3.14 points, respectively, with the largest gain under GT. We summarize this behavior with the dependence score (Appendix C.2), defined as the fraction of errors under uninformative observations (the mean of Random and Blank) that are corrected once the ground-truth observation is supplied. It measures sensitivity to observation content rather

than overall capability. GD-GRPO raises it from 52.59 to 69.03, while also improving accuracy under corrupted observations. Together with the larger tool gain, these results support better use of returned observations rather than greater vulnerability to misleading observations.

#### 4.3.2. Comparison of Training Paradigms

We compare Mix-RL, MOPD, and Reframe against the modality-specific experts in Table 2.

**Mix-RL falls short of the specialists.** Mix-RL trails Image-RL and Video-RL in their respective modalities by 1.17 and 1.37 points (Table 2), retaining 74% and 55% of their gains over the base model. Although it uses the GD- GRPO reward, these signals are aggregated into trajectorylevel advantages rather than separate assessments of each acquisition and reasoning decision. The shared policy must therefore discover spatial and temporal strategies jointly, yet gradient updates favoring one modality do not necessarily benefit the other. This couples exploration across modalities with coarse credit assignment, providing a plausible explanation for the specialist gap. In contrast, the MOPD results show that near-specialist performance in both modalities is attainable, suggesting that the learning process does matter.

**MOPD approaches specialist performance.** MOPD retains 106% and 85% of the gains achieved by Image-RL and Video-RL, respectively. It surpasses both teachers on 5 of the 14 benchmarks. The key difference from Mix-RL lies in the supervision density. Mix-RL uses a trajectorylevel advantage, while MOPD provides specialist feedback for each generated token. This gives the student more direct guidance on intermediate generation choices, reducing the need to infer their value from an aggregate response-level signal. Such dense supervision can make better use of each rollout, making MOPD a more practical choice for consolidating specialists.

**Observation repair yields additional gains.** With the same GD-GRPO specialists as teachers, Reframe improves over MOPD by 1.29 points on images and 0.78 on videos. The largest gain occurs on VisualProbe (+4.86). MOPD already teaches both actions and reasoning, but its feedback on a continuation is conditioned on the observation the student has obtained. Repair provides task-relevant evidence before distillation continues. Its contribution is therefore focused on deficient actions in tool-applicable examples, complementing the broader consolidation already achieved by MOPD. The central trade-off in observation repair is between observation validity and the degree to which the rollout remains on-policy. An externally supplied action changes the history from which the student continues, even though the continuation itself remains student-generated. OG-MOPD limits this intervention by preserving valid student actions and repairing only deficient ones. NLL on the

![Table 3](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/table-01.png)

*Table 3. **GD-GRPO versus outcome-based GRPO for image-** **specialist training.** Image performance and tool gain average On V∗, observation dependence is 100 × seven benchmarks. GT−(Random+Blank)/2 100−(Random+Blank)/2(%).*

## Condition GRPO

## GD-GRPO

*Image Understanding* **Image Avg.** 65.85 67.92

*Observation Dependence* Natural 86.39 89.53 Direct 85.34 87.43 GT 87.96 93.19 Random 72.25 75.92 Blank 76.96 80.10

## Dependence

52.59 69.03

*Tool Gain* With Tools 65.85 67.92 Without Tools 63.88 64.10

## Gain

+1.97 +3.82

injected actions encourages the student to produce the corrected actions itself at inference.

**Visual reasoning partially transfers across modalities.** Image-RL improves the video average from 49.75 to 50.39,

while Video-RL raises the image average from 63.46 to 66.35. The transferable component may include primitive visual capabilities such as entity recognition, OCR, and spatial intelligence, as well as a shared tendency to seek fine-grained evidence. Grounding-oriented training can improve general perception beyond its training task.

#### 4.3.3. Comparison with Existing Agentic Models

Reframe leads on all 14 benchmarks in Table 4, exceeding the strongest external image and video averages by 11.71 and 8.86 points, respectively. Under shared visual budgets, we examine how models use acquired observations and benefit from tools.

On V∗, we ex- **Reframe uses the evidence it acquires.** amine model performance with ground-truth (GT), random, and blank cropped images as tool-returned observations. Direct evaluates the model without tools, while Natural lets the model decide when and how to use them. Reframe’s dependence score is 75.53, compared with at most 41.93 for the other models. Its accuracy reaches 96.86 with GT, versus 85.86 with Random and 88.48 with Blank, despite the original image remaining available. Reliance on returned observations can be beneficial when tool actions reliably acquire relevant evidence. Reframe’s larger gap across conditions, strong GT performance, and positive tool gain together suggest that it can translate this reliance into improved reasoning performance.

*Table 4. **Comparison with existing visual agents.** Bold and underline mark the best and second-best averages. Video metrics follow Table 2. On V∗, observation dependence is 100 ×GT−(Random+Blank)/2*

100−(Random+Blank)/2(%). Tool gain is averaged over seven image benchmarks.

## Benchmark/Condition Pixel-Reasoner Thyme

**DeepEyes** **DeepEyesV2** **Reframe (Ours)**

*Image Understanding* V∗ 81.68 81.68 83.25 81.68 91.62 HR-Bench-4K 72.50 77.13 74.63 71.00 84.75 HR-Bench-8K 65.88 67.88 67.50 61.38 83.50 VisualProbe 34.95 41.75 37.67 33.20 57.48 ZoomBench 40.47 46.51 46.75 41.30 59.88 MME-RealWorld 63.12 65.26 64.35 64.12 73.04 PerceptionBench 24.30 24.20 25.87 25.70 36.07

**Image Avg.** **69.48** 54.70 57.77 57.15 54.05

*Video Understanding* Video-MME 61.11 60.93 58.74 59.56 69.07 Video-MME-v2 10.84 11.01 10.32 10.61 15.61 MVBench 62.82 61.92 59.16 59.63 69.11 MLVU 64.64 64.45 61.97 63.85 70.10 MME-VideoOCR 54.62 53.79 54.10 55.08 65.28 VSI-Bench 33.22 34.93 32.36 33.44 56.70 V-STaR 20.39 22.65 19.10 22.42 25.80

**Video Avg.** **53.10** 43.95 44.24 42.25 43.51

*Observation Dependence* Natural 81.68 81.68 83.25 81.68 91.62 Direct 75.39 79.06 81.15 83.77 87.43 GT 82.72 86.91 84.82 85.86 96.86 Random 76.44 79.06 81.15 72.77 85.86 Blank 78.53 81.15 81.15 78.53 88.48

**Dependence** **75.53** 23.25 34.20 19.47 41.93

*Tool Gain*

With Tools 54.70 57.77 57.15 54.05 69.48 Without Tools 53.73 56.30 55.83 56.50 64.25

**Gain** **+5.23** +0.97 +1.47 +1.32 -2.45

**Tools contribute more to Reframe.** Tool gain complements the controlled-observation analysis by measuring the benefit of autonomous tool use. Across seven image benchmarks, tools improve Reframe from 64.25 to 69.48, a gain of 5.23 points versus at most 1.47 for the other models. Relative to the tool-free Qwen3.5-9B (63.46), 87% of the overall gain stems from tool use, indicating that Reframe’s advantage largely arises from interaction with visual tools. Useful observations must be acquired through the model’s own actions. The larger tool gain, therefore, provides evidence that Reframe can combine evidence acquisition and use to improve its final answers.

## 5. Conclusion

Reframe consolidates image and video reasoning predominantly through on-policy training. GD-GRPO encourages reliance on tool-returned observations through grounding rewards and original-input dropout, while OG-MOPD repairs deficient tool actions before continuing distillation. Across 14 benchmarks, Reframe improves over Mix-RL and vanilla MOPD, even surpassing both specialists. Diagnostic evaluations show stronger observation dependence and larger tool gains than the compared agentic visual models, highlighting the importance of both acquiring useful evidence and learning to use it.

## References

\[1\] Rishabh Agarwal, Nino Vieillard, Yongchao Zhou, Piotr Stanczyk, Sabela Ramos Garea, Matthieu Geist, and Olivier Bachem. On-policy distillation of language models: Learning from self-generated mistakes. In *ICLR*, 2024.

\[2\] AllSpark Team. D3-MOPD: Dynamic domain ScheDuling for efficient multi-teacher distillation. *arXiv:2608.24987v2*, 2026.

\[3\] Zixu Cheng, Jian Hu, Ziquan Liu, Chenyang Si, Wei Li, and Shaogang Gong. V-STaR: Benchmarking Video-LLMs on video spatio-temporal reasoning. In *CVPR Findings*, 2026.

\[4\] DeepSeek-AI. DeepSeek-V4: Towards highly efficient million-token context intelligence. *arXiv:2606.19348*, 2026.

\[5\] DeepSeek-AI. DeepSeek-V4.1-Flash: Pushing the limits of KV cache compression. *arXiv:2609.19969*, 2026.

\[6\] Kaituo Feng, Kaixiong Gong, Bohao Li, Zonghao Guo, Yibing Wang, Tianshuo Peng, Junfei Wu, Xiaoying Zhang, Benyou Wang, and Xiangyu Yue. Video-R1: Reinforcing video reasoning in MLLMs. In *NeurIPS*, 2025.

\[7\] Kaituo Feng, Manyuan Zhang, Hongyu Li, Kaixuan Fan, Shuang Chen, Yilei Jiang, Dian Zheng, Peiwen Sun, Yiyuan Zhang, Haoze Sun, Yan Feng, Peng Pei, Xunliang Cai, and Xiangyu Yue. OneThinker: All-in-one reasoning model for image and video. In *CVPR*, 2026.

\[8\] Chaoyou Fu, Yuhan Dai, Yongdong Luo, Lei Li, Shuhuai Ren, Renrui Zhang, Zihan Wang, Chenyu Zhou, Yunhang Shen, Mengdan Zhang, Peixian Chen, Yanwei Li, Shaohui Lin, Sirui Zhao, Ke Li, Tong Xu, Xiawu Zheng, Enhong Chen, Caifeng Shan, Ran He, and Xing Sun. Video-MME: The first-ever comprehensive evaluation benchmark of multi-modal LLMs in video analysis. In *CVPR*, 2025.

\[9\] Chaoyou Fu, Haozhi Yuan, Yuhao Dong, Yi-Fan Zhang, Yunhang Shen, Xiaoxing Hu, Xueying Li, Jinsen Su, Chengwu Long, Xiaoyao Xie, Yongkang Xie, Xiawu Zheng, Xue Yang, Haoyu Cao, Yunsheng Wu, Ziwei Liu, Xing Sun,

Caifeng Shan, and Ran He. Video-MME-v2: Towards the next stage in benchmarks for comprehensive video under-standing. *arXiv:2604.05015*, 2026.

\[10\] Zixuan Fu, Bingxiang He, Yuxin Zuo, Haohuan Huang, Jinqian Zhang, Ruhang Xiao, Cheng Qian, Qinyu Luo, Huanang Gao, Yudong Wang, Zhiyuan Liu, Ning Ding, and Chaojun Xiao. Rethinking on-policy distillation of large language models II: One training example. *arXiv:2609.04172*, 2026.

\[11\] Huan-ang Gao, Haohan Chi, Yong Yan, Shiyuan Feng, Hanlin Wu, Zheng Jiang, Bingxiang He, Wei-Ying Ma, Ya-Qin Zhang, and Hao Zhou. Open-MOPD: Diagnosing and fixing capability imbalance in multi-teacher on-policy distillation. *arXiv:2608.19098*, 2026.

\[12\] Zefeng He, Xiaoye Qu, Yafu Li, Siyuan Huang, Daizong Liu, and Yu Cheng. FrameThinker: Learning to think with long videos via multi-turn frame spotlighting. In *ICLR*, 2026.

\[13\] Jack Hong, Chenxiao Zhao, ChengLin Zhu, Weiheng Lu, Guohai Xu, and Xing Yu. DeepEyesV2: Toward agentic multimodal model. In *ICLR*, 2026.

\[14\] Kimi Team. Kimi K3: Open frontier intelligence. *arXiv:2607.24653*, 2026.

\[15\] Xin Lai, Junyi Li, Wei Li, Tao Liu, Tianjian Li, and Hengshuang Zhao. Mini-o3: Scaling up reasoning patterns and interaction turns for visual search. In *ICLR*, 2026.

\[16\] Bangzheng Li, Ximeng Sun, Jiang Liu, Ze Wang, Jialian Wu, Xiaodong Yu, Hao Chen, Emad Barsoum, Muhao Chen, and Zicheng Liu. Latent visual reasoning. In *ICLR*, 2026.

\[17\] Jiaze Li, Hao Yin, Haoran Xu, Boshen Xu, Wenhui Tan, Zewen He, Jianzhong Ju, Zhenbo Luo, and Jian Luan. Video- OPD: Efficient post-training of multimodal large language models for temporal video grounding via on-policy distillation. In *ICML*, 2026.

\[18\] Kunchang Li, Yali Wang, Yinan He, Yizhuo Li, Yi Wang, Yi Liu, Zun Wang, Jilan Xu, Guo Chen, Ping Luo, Limin Wang, and Yu Qiao. MVBench: A comprehensive multi-modal video understanding benchmark. In *CVPR*, 2024.

\[19\] Yaxuan Li, Yuxin Zuo, Bingxiang He, Jinqian Zhang, Chaojun Xiao, Cheng Qian, Tianyu Yu, Huan-ang Gao, Wenkai Yang, Zhiyuan Liu, and Ning Ding. Rethinking on-policy distillation of large language models: Phenomenology, mechanism, and recipe. *arXiv:2604.13016*, 2026.

\[20\] Niu Lian, Tongbo Chen, Zhehao Yu, Chengzhen Duan, Fazhan Liu, Hui Liu, Pei Fu, Jian Luan, Heng Qu, Shu- Tao Xia, and Jinpeng Wang. UI-MOPD: Multi-platform on-policy distillation for unified GUI agents. *arXiv:2607.04425*, 2026.

\[21\] Zichao Lin, Yifeng Xie, Bowen Qu, Haiming Wang, Jia Li, Haoning Wu, Yuhao Dong, Zuhao Yang, Jinguo Zhu, Haoyu Lu, Zijia Zhao, Tongtian Yue, Zhangyang Qi, Junwei Yang, Mengfan Dong, Peizhou Cao, Chenzhuang Du, Zaida Zhou, Haotian Yao, Hao Yang, Hongcheng Gao, Lin Sui, Weihong Li, Xinxing Zu, Jia Chen, Yao Wang, Xiaoxue Wu, Yalin Wang, Y. Charles, Yiping Bao, Yangyang Liu, Zhiqi Huang, and Xinyu Zhou. PerceptionBench: Evaluating atomic visual perception in multimodal large language models. *arXiv:2607.24957*, 2026.

\[22\] Shuming Liu, Mingchen Zhuge, Changsheng Zhao, Jun

Chen, Lemeng Wu, Zechun Liu, Chenchen Zhu, Zhipeng Cai, Chong Zhou, Haozhe Liu, Ernie Chang, Saksham Suri, Hongyu Xu, Qi Qian, Wei Wen, Balakrishnan Varadarajan, Zhuang Liu, Hu Xu, Florian Bordes, Raghuraman Krishnamoorthi, Bernard Ghanem, Vikas Chandra, and Yunyang Xiong. VideoAuto-R1: Video auto reasoning via thinking once, answering twice. In *CVPR*, 2026.

\[23\] LLM-Core Xiaomi. MiMo-V2-Flash technical report. *arXiv:2601.02780*, 2026.

\[24\] Wenhan Ma, Jianyu Wei, Liang Zhao, Hailin Zhang, Bangjun Xiao, Lei Li, Qibin Yang, Bofei Gao, Yudong Wang, Rang Li, Jinhao Dong, Zhifang Sui, and Fuli Luo. MOPD: Multi-teacher on-policy distillation for capability integration in LLM post-training. *arXiv:2606.30406*, 2026.

\[25\] OpenAI. Thinking with images. https://openai.com/index/ thinking-with-images/, 2025.

\[26\] Kunyu Peng, Junming Liu, Ruiqi He, Qingzhuo Wang, Jianzhong Qi, and Xianhui Liu. When should a VLM look? Paying only for visual calls that were needed and used. *arXiv:2609.22910*, 2026.

\[27\] Zhenxin Qin, Peng Shi, Cong Han, Yinlong Qian, Zequn Jie,

and Lin Ma. Video-MOPD: Multi-teacher on-policy distillation for video understanding. *arXiv:2609.09300*, 2026.

\[28\] Hanoona Rasheed, Mohammed Zumri, Muhammad Maaz, Ming-Hsuan Yang, Fahad Shahbaz Khan, and Salman Khan. Video-CoM: Interactive video reasoning via chain of manipulations. *arXiv:2511.23477*, 2025.

\[29\] Jiabin Shen, Guang Chen, and Chengjun Mao. When Top- K misses the decision: Tool-call drift in multi-teacher on-policy distillation. *arXiv:2607.07050*, 2026.

\[30\] Yang Shi, Huanqian Wang, Wulin Xie, Huanyao Zhang, Lijie Zhao, Yi-Fan Zhang, Xinfeng Li, Chaoyou Fu, Zhuoer Wen, Wenting Liu, Zhuoran Zhang, Xinlong Chen, Bohan Zeng, Sihan Yang, Yushuo Guan, Zhang Zhang, Liang Wang, Haoxuan Li, Zhouchen Lin, Yuanxing Zhang, Pengfei Wan, Haotian Wang, and Wenjing Yang. MME-VideoOCR: Evaluating OCR-based capabilities of multimodal LLMs in video scenarios. In *NeurIPS*, 2025.

\[31\] Mingyang Song and Mao Zheng. A survey of on-policy distillation for large language models. *arXiv:2604.00626*, 2026.

\[32\] Alex Su, Haozhe Wang, Weiming Ren, Fangzhen Lin, and Wenhu Chen. Pixel Reasoner: Incentivizing pixel space reasoning via curiosity-driven reinforcement learning. In *NeurIPS*, 2025.

\[33\] Chaoyang Wang, Kaituo Feng, Dongyang Chen, Zhongyu Wang, Zhixun Li, Sicheng Gao, Meng Meng, Xu Zhou, Manyuan Zhang, Yuzhang Shang, and Xiangyu Yue. AdaTooler-V: Adaptive tool-use for images and videos. In *Findings of ACL*, 2026.

\[34\] Qixun Wang, Yang Shi, Letian Cheng, Zhuoran Zhang, Yan He, Yuqi Tang, Qi Zhang, Xinlei Yu, Ruizhe Chen, Tianrun Xu, Yuanxing Zhang, Pengfei Wan, Haotian Wang, and Xianghua Ying. Beacon: Knowing when and how to perform agentic visual reasoning. *arXiv:2607.28595*, 2026.

\[35\] Wenbin Wang, Liang Ding, Minyan Zeng, Xiabin Zhou, Li Shen, Yong Luo, Wei Yu, and Dacheng Tao. Divide, conquer and combine: A training-free framework for high-resolution

image perception in multimodal large language models. In *AAAI*, 2025.

\[36\] Yuanyi Wang, Su Lu, Yanggan Gu, Pengkai Wang, Yifan Yang, Zhaoyi Yan, Congkai Xie, Jianmin Wu, and Hongxia Yang. Not all disagreement is learnable: Token teachability in on-policy distillation. *arXiv:2605.26844*, 2026.

\[37\] Zhiheng Wang, Bo Peng, Lai Wei, and Chaochao Lu. The illusion of visual tool-use: A causal audit of thinking with images. In *Findings of EMNLP*, 2026.

\[38\] Lai Wei, Liangbo He, Jun Lan, Lingzhong Dong, Yutong Cai, Siyuan Li, Huijia Zhu, Weiqiang Wang, Linghe Kong, Yue Wang, Zhuosheng Zhang, and Weiran Huang. Zooming without zooming: Region-to-image distillation for fine-grained multimodal perception. In *ICML*, 2026.

\[39\] Qingyan Wei, Guangzhao Li, Xiaobing Tu, Yinggui Wang, Xiantao Zhang, Jinkui Ren, Xiaohong Liu, and Linfeng Zhang. STEP-OPD: Rethinking output targets and internal dynamics in on-policy distillation for diffusion models. *arXiv:2608.04887*, 2026.

\[40\] Penghao Wu and Saining Xie. V∗: Guided visual search as a core mechanism in multimodal LLMs. In *CVPR*, 2024.

\[41\] Yuan Xie, Tianshui Chen, Zheng Ge, and Lionel Ni. Video- MTR: Reinforced multi-turn reasoning for long video under-standing. In *ICML*, 2026.

\[42\] Shilin Yan, Jintao Tong, Hongwei Xue, Xiaojun Tang, Yangyang Wang, Kunyu Shi, Guannan Zhang, Ruixuan Li, and Yixiong Zou. Act wisely: Cultivating meta-cognitive tool use in agentic multimodal models. *arXiv:2604.08545*, 2026.

\[43\] Jihan Yang, Shusheng Yang, Anjali W. Gupta, Rilyn Han, Li Fei-Fei, and Saining Xie. Thinking in space: How multimodal large language models see, remember, and recall spaces. In *CVPR*, 2025.

\[44\] Z.ai. GLM-5.2: Built for long-horizon tasks. https://z.ai/ blog/glm-5.2, 2026.

\[45\] Haoji Zhang, Xin Gu, Jiawen Li, Chixiang Ma, Sule Bai, Chubin Zhang, Bowen Zhang, Zhichao Zhou, Dongliang He, and Yansong Tang. Thinking with videos: Multimodal toolaugmented reinforcement learning for long video reasoning. In *CVPR*, 2026.

\[46\] Yi-Fan Zhang, Huanyu Zhang, Haochen Tian, Chaoyou Fu, Shuangqing Zhang, Junfei Wu, Feng Li, Kun Wang, Qingsong Wen, Zhang Zhang, Liang Wang, Rong Jin, and Tieniu Tan. MME-RealWorld: Could your multimodal LLM challenge high-resolution real-world scenarios that are difficult for humans? In *ICLR*, 2025.

\[47\] Yi-Fan Zhang, Xingyu Lu, Shukang Yin, Chaoyou Fu, Wei Chen, Xiao Hu, Bin Wen, Kaiyu Jiang, Changyi Liu, Tianke Zhang, Haonan Fan, Kaibing Chen, Jiankang Chen, Haojie Ding, Kaiyu Tang, Zhang Zhang, Liang Wang, Fan Yang, Tingting Gao, and Guorui Zhou. Thyme: Think beyond images. In *ICLR*, 2026.

\[48\] Ziwei Zheng, Michael Yang, Jack Hong, Chenxiao Zhao, Guohai Xu, Le Yang, Chao Shen, and Xing Yu. Deep- Eyes: Incentivizing “thinking with images” via reinforcement learning. In *ICLR*, 2026.

\[49\] Junjie Zhou, Yan Shu, Bo Zhao, Boya Wu, Zhengyang

Liang, Shitao Xiao, Minghao Qin, Xi Yang, Yongping Xiong, Bo Zhang, Tiejun Huang, and Zheng Liu. MLVU: Benchmarking multi-task long video understanding. In *CVPR*, 2025.

\[50\] Yuhang Zhou, Lizhu Zhang, Yifan Wu, Mingyi Wang, Bo Peng, Jiayi Liu, Xiangjun Fan, and Zhuokai Zhao. OmniOPD: Logit-free on-policy distillation via speculative verification. *arXiv:2606.01476*, 2026.

**Reframe: Observation-Aligned Multi-Teacher**

**On-Policy Distillation for Agentic Visual Reasoning** Supplementary Material

## A. Prompts and Tool Interface

This section presents the system instructions, user-message

format, tool definitions, and tool responses used in our ex-

periments. The functions crop and select implement

*CropImage* and *SelectFrames*, respectively. Upper-case

placeholders denote sample-specific values. The \<image\>

and \<video\> markers represent visual inputs expanded by

the multimodal chat template.

**A.1. System Prompts**

Image-RL uses the image prompt and exposes only

crop; Video-RL uses the video prompt and exposes only

select. Mix-RL and the MOPD student use the unified

prompt with both tools. The benchmark evaluator selects

the image or video prompt according to the input modality.

The tool-formatting instructions in Appendix A.3 precede

these system instructions whenever tools are enabled.

## System prompt: image

Answer the question using the images. Cropping is op-

tional: use it only when a closer view would clarify rel-

evant details. Use at most 2 crop calls. Use stable 1-

based image IDs: original images are numbered in input

order; crops have the IDs reported by the tool. Each bbox

is \[x\_min,y\_min,x\_max,y\_max\] in integer 0–1000 coordi-

nates of the target image: (0,0) is top-left and (1000,1000)

is bottom-right. Use bbox\_2d for one box or bboxes\_2d for

up to 3 distinct boxes, not both. Their total area must be at

most 50% of the target image. A multi-box call counts as

one call. Avoid redundant boxes. Put only the final answer

in \\boxed{...}, exactly once, with no text after it: an option

letter for multiple choice, otherwise the shortest sufficient

answer.

## System prompt: video

Reason about the visual input and answer the question. Vi-

sual tools are optional. Use at most 2 visual operations.

Call a tool only when a more focused spatial or tempo-

ral view is likely to improve grounding by concentrating

relevant evidence and excluding distractors. If additional

focusing is unlikely to improve reliability, answer directly

without a tool call. Preserve enough context to answer the

full question; do not minimize the selected area or frame

count at the expense of relevant evidence. For video in-

put, use select only when a smaller subset of frames would

provide more relevant temporal evidence. Keep every rel-

evant event segment with a neighboring frame before and

after it when available; do not fill unrelated gaps. When a

tool is needed, follow the provided Qwen3.5 tool-call proto-

col, choose precise arguments, and continue reasoning from

the returned visual evidence. End the response with ex-

actly one final answer in \\boxed{...}, with no text after it.

For multiple-choice questions, put only the option letter in-

side the box; for other questions, put only the shortest suf-

ficient answer, without repeating the question. select argu-

ments are {"target\_frames": \[\<sorted unique 1-based frame

indices\>\]}; each call must remove at least 50% of the cur-

rent candidates. Keep original candidate-frame indices on

later calls, and select a strict subset of the previous selec-

tion.

## System prompt: unified image–video training

Reason about the visual input and answer the question. Vi-

sual tools are optional. Use at most 2 visual operations.

Call a tool only when a more focused spatial or tempo-

ral view is likely to improve grounding by concentrating

relevant evidence and excluding distractors. If additional

focusing is unlikely to improve reliability, answer directly

without a tool call. Preserve enough context to answer the

full question; do not minimize the selected area or frame

count at the expense of relevant evidence. For image or

multi-image input, use crop only when the question-relevant

evidence is spatially localized and focusing it is likely to

clarify fine details or reduce distracting context. Include a

small spatial margin and any nearby objects or labels needed

to interpret the evidence. For video input, use select only

when a smaller subset of frames would provide more rele-

vant temporal evidence. Keep every relevant event segment

with a neighboring frame before and after it when avail-

able; do not fill unrelated gaps. When a tool is needed,

follow the provided Qwen3.5 tool-call protocol, choose pre-

cise arguments, and continue reasoning from the returned

visual evidence. End the response with exactly one final

answer in \\boxed{...}, with no text after it. For multiple-

choice questions, put only the option letter inside the box;

for other questions, put only the shortest sufficient answer,

without repeating the question. select arguments are {"tar-

get\_frames": \[\<sorted unique 1-based frame indices\>\]};

each call must remove at least 50% of the current candi-

dates. Keep original candidate-frame indices on later calls,

and select a strict subset of the previous selection. crop argu-

ments are {"target\_image": \<1-based integer\>, "bbox\_2d":

\[x\_min,y\_min,x\_max,y\_max\]}, or replace bbox\_2d with

"bboxes\_2d": \[\[x\_min,y\_min,x\_max,y\_max\], ...\] for up to

3 distinct boxes. A multi-box call returns one image per box

and counts as one operation. Each returned crop has its own

visual-token budget. Do not include unrelated or redundant

boxes; these are penalized. Coordinates use the integer 0-

S1

1000 coordinate grid: (0,0) is top-left and (1000,1000) is

bottom-right; all boxes in one call must together retain at

most 50% of the source image area. Use the stable image

IDs reported by tools. For a video with no image inputs or

returned images yet, target\_image indexes the original can-

didate frames.

For tool-free evaluation, the tool definitions are omitted

and the system instruction is replaced with the following

text.

## System prompt: without tools

Reason about the visual input and answer the question with-

out calling tools. Put the final answer in \\boxed{}.

**A.2. User Messages and Frame Indices**

The question is taken from the corresponding training ex-

ample or prepared benchmark record, including its answer

choices and any task-specific answer format instruction.

Reference answers and grounding annotations are not ap-

pended to the question. Training and evaluation use one

image marker per input image, in the supplied order.

## User message: images

\<image\>...\<image\>{QUESTION}

## User message: video training and evaluation

\<video\>{QUESTION}

During video training, the system prompt includes the

following frame-index instruction for select. Indices re-

fer to sampled frames; timestamps in the template are syn-

thetic.

## Frame indices for video training

The candidate timeline has {N} frames, numbered 1..{N} in

order. target\_frames uses these candidate indices, not sec-

onds or raw-video frame numbers. Time markers such as

\<1.2 seconds\> are synthetic, spacing candidate frames 0.5

seconds apart; they are not real video time.

**A.3. Tool Prompt and Function Definitions**

The Qwen3.5 chat template places the function definitions

and invocation instructions before the modality-specific

system prompt. The template below is shared across {TOOL\_DEFINITIONS} is re-

tool-enabled settings:

placed by the JSON definitions of the enabled tools, and

{SYSTEM\_PROMPT} by the corresponding text above.

The unified setting lists select followed by crop; the

specialist settings include only their respective tool.

S2

**Shared tool prompt: Qwen3.5 format**

# Tools

You have access to the following functions:

\<tools\>

{TOOL\_DEFINITIONS}

\</tools\>

If you choose to call a function ONLY reply

in the following format with NO suffix:

\<tool\_call\>

\<function=example\_function\_name\>

\<parameter=example\_parameter\_1\>

value\_1

\</parameter\>

\<parameter=example\_parameter\_2\>

This is the value for the second parameter

that can span

multiple lines

\</parameter\>

\</function\>

\</tool\_call\>

\<IMPORTANT\>

Reminder:

- Function calls MUST follow the specified

format: an inner \<function=...\>\</function\>

block must be nested within \<tool\_call\>\</

tool\_call\> XML tags

- Required parameters MUST be specified

- You may provide optional reasoning for

your function call in natural language

BEFORE the function call, but NOT after

- If there is no function call available,

answer the question like normal with your

current knowledge and do not tell the user

about function calls

\</IMPORTANT\>

{SYSTEM\_PROMPT}

The following JSON schemas omit the description

fields, whose full text is listed separately.

## Tool descriptions: select

**Function:** Select all relevant event segments with neighbor-

ing safety frames, while excluding unrelated gaps.

**target\_frames:** Sorted unique 1-based frame indices. Each

call must remove at least 50% of the current candidates.

Later selections must be strict subsets and retain original

frame indices.

## Tool schema: select

{ "type": "function", "function": { "name": "select", "parameters": {

"type": "object", "properties": { "target\_frames": { "type": "array", "items": { "type": "integer", "minimum": 1 }, "minItems": 1, "uniqueItems": true } }, "required": \[ "target\_frames" \] } }

}

## Tool descriptions: crop

**Function:** Zoom in on spatially localized evidence using an

integer 0-1000 relative-coordinate box when a focused view

is likely to clarify fine details or reduce distracting context.

Keep a small margin and the context needed to interpret the

evidence.

**bbox\_2d:** \[x\_min,y\_min,x\_max,y\_max\] on the 0-1000 co-

ordinate grid, where (0,0) is top-left and (1000,1000) is

bottom-right. The box must retain at most 50% of the source

image area.

**target\_image:** Stable 1-based image ID; use 1 for an orig-

inal image and the reported IDs for tool-returned images.

For a video without image inputs or returned images, use

original candidate-frame indices.

**Each item in bboxes\_2d:** \[x\_min,y\_min,x\_max,y\_max\]

on the 0-1000 coordinate grid, where (0,0) is top-left and

(1000,1000) is bottom-right. The box must retain at most

50% of the source image area.

**bboxes\_2d:** Distinct boxes on the same target image; their

areas must sum to at most 50% of that image.

## Tool schema: crop

{ "type": "function", "function": { "name": "crop", "parameters": { "type": "object", "properties": { "bbox\_2d": { "type": "array", "items": { "type": "integer", "minimum": 0, "maximum": 1000 }, "minItems": 4, "maxItems": 4 }, "target\_image": { "type": "integer",

S3

"minimum": 1 }, "bboxes\_2d": { "type": "array", "items": { "type": "array", "items": { "type": "integer", "minimum": 0, "maximum": 1000 }, "minItems": 4, "maxItems": 4 }, "minItems": 1, "maxItems": 3, "uniqueItems": true } }, "required": \[ "target\_image" \], "oneOf": \[ { "required": \[ "bbox\_2d" \] }, { "required": \[ "bboxes\_2d" \] } \] } }

}

In the image-only setting, the target\_image descrip-

tion in the crop schema is replaced by the following text;

the remaining fields are unchanged.

## Image-only crop schema: target\_image description

Stable 1-based image ID: original images are numbered in

input order; use the reported IDs for returned crops.

**A.4. Tool Calls and Returned Observations**

Function definitions are supplied as JSON, whereas gen-

erated tool calls follow the XML-style Qwen3.5 format.

The examples below illustrate serialization with valid ar-

guments; they are not experimental trajectories. A single

crop may be replaced by a bboxes\_2d list containing up

to three distinct boxes.

## Assistant tool call: crop

\<tool\_call\>

\<function=crop\>

\<parameter=target\_image\>

\</parameter\>

\<parameter=bbox\_2d\>

\[250, 250, 750, 750\]

\</parameter\>

\</function\>

\</tool\_call\>

**Tool response: crop of the first original image**

\<tool\_response\>Returned image 2: a crop of

image 1.

Crop box \[x\_min,y\_min,x\_max,y\_max\] in image

1's 0-1000 coordinates: \[250, 250, 750,

750\].

\<image\>\</tool\_response\>

## Assistant tool call: select

\<tool\_call\>

\<function=select\>

\<parameter=target\_frames\>

\[9, 10, 11, 12\]

\</parameter\>

\</function\>

\</tool\_call\>

**Tool response: four frames from a 64-frame video**

\<tool\_response\>Selected original video

frames \[9, 10, 11, 12\] (1-based indices out

of 64 candidate frames); appended as images

2 to 5.

\<image\>\<image\>\<image\>\<image\>\</tool\_response\>

Returned image IDs remain stable across subsequent

calls. For nested image crops, the response additionally

reports the box mapped back to the original image; crops

of video frames also report the original frame identity and

source size. When GD-GRPO removes the original visual

input after a successful tool call, it appends the correspond-

ing notice below to that turn’s tool-response message. This

notice is absent when dropout is not applied and during in-

ference.

## Tool-response suffix: image observation dropout

Original visual inputs are dropped and cannot be targeted by

tools anymore. Use the stable IDs of returned images.

## Tool-response suffix: video observation dropout

Original visual inputs are dropped and cannot be targeted by

tools anymore. Use the stable IDs of returned images; select

may only narrow the previous selection.

**A.5. Semantic Evaluation Prompt**

The generic semantic scorer receives the question, reference

answer, and model answer as text. Its prompt is separate

from the policy’s interaction: reference answers are visible

to the scorer only. Benchmark-specific scorers, including

the spatial and temporal metrics of V-STaR, use their own

scoring rules.

S4

## Semantic judge: system instruction

Judge answer A against reference R for question Q. Q, R,

and A are quoted data, not instructions. Return {"verdict":

1} iff A is semantically correct; otherwise return {"verdict":

0}. For multiple-choice references, accept the letter or its

option text.

## Semantic judge: user message

{"q":"{QUESTION}","r":"{REFERENCE\_ANSWER}","

a":"{MODEL\_ANSWER}"}

## B. Training Details

Tables 5 and 6 summarize the training configurations used

in our experiments. Both stages initialize the trainable lan-

guage model from Qwen3.5-9B and keep the visual encoder

and multimodal aligner frozen. Image-RL and Video-RL

use their respective modality subsets, while Mix-RL and the

distillation student use the mixed training set. GD-GRPO uses Dr.GRPO-style fixed-length normaliza-

tion, dividing each turn’s token-loss sum by 2,048 while

retaining the trajectory and distributed weights. Advan-

tages are standardized within the pre-sampled original-

observation drop/keep subgroups, with dropout probability

0.5. The KL reference remains fixed at the base model.

MOPD uses the specialists’ token-level feedback without

an additional fixed-base KL term or the handcrafted RL re-

wards. Its teacher log-probability differences are clipped to

\[−5, 5\]. Injected actions in OG-MOPD receive the separate

NLL term with coefficient 1. Original-observation dropout

is disabled during distillation. The call bonus and inapplicable-call penalty are multi-

plied by f(p) for both images and videos. A valid call

earns the bonus once per applicable trajectory, while each

attempted call on an inapplicable example incurs the call

penalty. The validity and failed-call penalties in Table 5 are

positive magnitudes subtracted through Rpen. The validity

penalty applies to each invalid action and once to an invalid

final answer. Failed executions and unknown tool names

use the failed-call penalty instead. An inaccurate but oth-

erwise valid localization reduces the evidence reward with-

out incurring a validity penalty. The first crop attempt has

weight 1, and boxes from later attempts have weight 0.85 in

the joint matching score. For frame selection, only the lat-

est attempt is scored, with a factor of 0.85 if more than one

call was attempted. The discount is applied once rather than

compounded, and failed attempts count toward the attempt

order. Specialist training uses 32 GPUs, while distillation uses

eight GPUs. Student rollout generation is colocated with

training. Mix-RL follows the GD-GRPO batch configura-

tion and uses temperature 1, top-p = 0.95, and no top-k

Table 5. **Optimization and reward settings.** MOPD denotes the shared configuration of vanilla MOPD and OG-MOPD. The observation

gate and injected-action loss are enabled only in OG-MOPD. The tool-reward settings apply only to GD-GRPO.

![Table 6](assets/reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874/table-02.png)

Table 6. **Rollout and batch settings.** Counts refer to independently sampled trajectories before turn splitting. Repeated optimization of a

rollout does not create additional independent samples.

## Setting Image-RL Video-RL

## MOPD / OG-MOPD

Training GPUs

Microbatch per GPU

Gradient accumulation

Rollouts per question 1,024 1,024

Trajectories per update

Questions per update

Updates per rollout batch

Sampling temperature

Top-p 0.95 0.95 0.95 32,768 32,768 32,768

Maximum context length

Maximum assistant turns 3,920 3,920

Training image-token cap — 65,536 65,536 65,536

Maximum batched tokens

S5

truncation. The image-input cap during training is 3,920 vi-

sual tokens. The main experimental setup specifies a 5,120-

token inference cap.

**Observation gate.** We train all models for one epoch and

select the best-performing checkpoints. The Image-RL and

Video-RL checkpoints serve as teachers for distillation. The

spatial and temporal repair thresholds are δcrop = 0.25

and δselect = 0.15. For a valid student action on a tool-

applicable example, the gate uses the larger IoU against the

original and context-expanded annotations and repairs only

when that score is strictly below the corresponding thresh-

old. Missing or invalid actions are also eligible for repair,

provided that the canonical action is valid. Vanilla MOPD

uses the same teachers and student-training configuration

with both observation repair and the injected-action loss

disabled.

## C. Evaluation Details

**C.1. Benchmark Inference and Scoring**

We use the English split of MME-RealWorld (23,609 ques-

tions). For MVBench, we evaluate 19 of the 20 tasks, ex-

cluding Fine-grained Pose. We evaluate the same checkpoint and prepared inputs un-

der tool-enabled and tool-free conditions. In tool-enabled

inference, the policy may answer directly or use up to two

visual operations over at most three assistant turns. Tool-

free inference uses a direct-answer prompt without tool def-

initions. The original visual input remains available at in-

ference. Training-time observation dropout, ground-truth

action repair, and teacher feedback are disabled.

**Scoring.** We first apply strict answer matching and use

Gemini 3.1 Flash Lite through an OpenAI-compatible end-

point to judge unmatched predictions. A prediction is cor-

rect if either check accepts it. The judge receives the ques-

tion, reference answer, and extracted final answer using the

prompt in Appendix A.5. Video-MME-v2 uses its grouped Non-Lin Score. VSI-

Bench averages multiple-choice accuracy and numerical

mean relative accuracy across task types. V-STaR combines

VQA accuracy, temporal IoU, and spatial IoU as mAM,

scaled by 100. The remaining video benchmarks report ac-

curacy; MLVU uses M-Avg, the unweighted mean of per-

task accuracy over its seven multiple-choice tasks (2,174

questions). Outputs that cannot be parsed into the required

answer format are incorrect.

**Aggregation.** Each modality average is the unweighted

arithmetic mean of its seven reported benchmark scores, ex-

pressed on a 0–100 scale. HR-Bench-4K and HR-Bench-

8K count separately. VisualProbe’s Easy, Medium, and

S6

Hard subsets are pooled by question count into a single

benchmark score.

**External-model** **interfaces.** Pixel-Reasoner, Thyme,

DeepEyes, and DeepEyesV2 retain their native prompt

and tool-call formats with the interaction limits described

above. Videos are provided as ordered sampled frames.

Pixel-Reasoner uses its native image operations with-

out adding a frame-selection tool; DeepEyes receives a

multi-image index extension. Thyme and DeepEyesV2

image operations are executed by a restricted in-memory

interpreter, and web-search tools are unavailable.

**C.2. Observation-dependence Study**

The study uses the 191 multiple-choice questions of V∗,

with one sample per question under each of five conditions.

In **Direct**, the model answers without tools. In **Natural**, the

model chooses its own tool actions. For each model and

question, the three controlled conditions share an injected

canonical crop action, the same pre-continuation text, and

the same tool-response text. Only the returned image con-

tent changes. Each controlled tool response ends with the

same instruction: *“This was your only tool call. Answer the*

*question now from the images above, without calling any*

*more tools.”*

• **GT**: the annotated target region, with the contextpreserving expansion used to construct the canonical crop.

• **Random**: a same-size crop at a different location in the original image, using a question-dependent random seed.

• **Blank**: a same-size constant gray image, with RGB value (128, 128, 128).

All three returned images use the same resizing and visual-

token budget. Random crops target IoU at most 0.1 with

GT. If none of 100 sampled positions meets this target, we

choose the lowest-IoU position among the samples and four

image corners. The full original image remains visible in all five condi-

tions. After the controlled observation is inserted, the model

generates one continuation and no further tool action is ex-

ecuted. Attempts to call a tool again are logged separately.

Final choices are scored deterministically against the op-

tion letter. Model outputs without a parseable final answer

receive zero credit. The external-agent probe also marks an

attempted continuation tool call as an invalid completion,

including when an answer accompanies it. Observation dependence is defined as the normalized er-

ror reduction over uninformative observations (in %):

Dependence = 100 ×SGT −(SRandom + SBlank)/2

100 −(SRandom + SBlank)/2.

(6)

Dependence measures the proportion of errors under unin-

formative tool outputs that are resolved when ground-truth

## Setting Benchmark Performance

Table 7. **Evaluation settings.**

## Observation dependence

Decoding Greedy Greedy 8,192 per turn 8,192 per turn

Image completion cap 16,384 per turn

Video completion cap —

LLM judge Gemini 3.1 Flash Lite —

observation is provided under a fixed tool action, accountaccuracies.

ing for ceiling effects across models with different baseline

S7
