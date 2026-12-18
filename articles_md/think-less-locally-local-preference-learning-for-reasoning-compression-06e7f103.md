---
title: "Think Less, Locally: Local Preference Learning for Reasoning Compression"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.04814"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:32:44+00:00"
tags: []
---

# Think Less, Locally: Local Preference Learning for Reasoning Compression

_Original: https://arxiv.org/pdf/2611.04814_

THINK LESS, LOCALLY: LOCAL PREFERENCE LEARN- ING FOR REASONING COMPRESSION

**Liyan Xu2\***‡ **Muyao Yuan1\*** **Weizhan Zhang1†**

**Muyan Jiao**1 **Jiangnan Li**2 **Jinchao Zhang**2 **Jie Zhou2†**

1MOEKLINNS, School of Computer Science and Technology, Xi’an Jiaotong University 2WeChat AI, Tencent Inc.

ABSTRACT

Large reasoning models achieve strong performance on challenging tasks, but their long chain-of-thought often incurs substantial inference costs by continuing to deliberate after sufficient information has been obtained. Existing reasoning compression methods primarily operate on reasoning trajectories, paying less attention to the local decision of whether further reasoning is necessary given the current state. We propose LoCo, a local preference learning method for reasoning compression. LoCo detects candidate overthinking states from the model’s own traces, freezes the corresponding reasoning prefixes, regenerates shorter verified continuations from the same states, and trains on the resulting state-conditioned preference pairs with DPO. This formulation teaches the model when to continue reasoning and when to conclude, rather than simply encouraging shorter trajectories overall. We construct training data entirely from self-generated mathematical traces and evaluate LoCo on five mathematical and three code generation benchmarks. LoCo reduces completion length by 41.7%–45.4% on mathematics and 23.4%–36.3% on code, while maintaining or improving accuracy and achieving the best AUC across all code benchmarks. LoCo consistently improves the accuracy-efficiency trade-off on mathematics and transfers effectively to code generation despite math-only training, demonstrating the cross-domain generality of local preference learning for reasoning compression. The code and model will be publicly released at `https://github.com/MuyaoYuan/LoCo`.

1 INTRODUCTION

Large reasoning models (LRMs) (Guo et al., 2025) have made remarkable progress on complex reasoning tasks such as mathematical problem solving and algorithmic programming. This progress is largely driven by extended chain-of-thought (CoT) reasoning, in which models generate thousands of tokens for hypothesis formation, calculation, revision, and verification before arriving at an answer (Muennighoff et al., 2025). Such extended reasoning comes at a substantial inference cost, significantly increasing decoding latency and memory consumption during deployment. More importantly, longer reasoning does not necessarily lead to higher accuracy, as models may continue reasoning beyond what is necessary to reach a correct answer (Chen et al., 2024; Sui et al., 2025). This tendency to engage in excessive reasoning is commonly referred to as *overthinking*.

Recent studies indicate that when the task is solvable by the model, overthinking is more closely related to model preference than reasoning capability (Zhang et al., 2026a; Peng et al., 2025). A model may get the correct answer early in the reasoning process yet continue generating unnecessary reasoning, reflecting a preference to keep thinking rather than to stop when sufficient reasoning has been reached. The problem therefore lies in when the model chooses to stop, rather than whether it can reach the correct answer (Chen et al., 2024; Zhang et al., 2026a). Mitigating overthinking thus

∗Equal contribution. Work done at WeChat AI. † Corresponding authors: \< zhangwzh@xjtu.edu.cn, withtomzhou@tencent.com\> ‡ Project lead: Liyan Xu \<liyanxu.nlp@gmail.com\>

calls for aligning models toward concise reasoning behaviors, which can be learned from carefully curated self-generated reasoning traces (Shen et al., 2025; Zhang et al., 2026b).

Toward this objective, existing self-generated methods derive compression supervision in two main ways, through trajectory-level signals and fine-grained operations within the reasoning process. Trajectory-level signals are derived from the reasoning trajectory as a whole, using global properties of complete solutions to establish a preference for more concise reasoning. Specifically, one line of work (Team et al., 2025; Luo et al., 2026; Shen et al., 2025; Ma et al., 2025) constructs preference pairs by comparing shorter and longer correct solutions, encouraging the model to favor the shorter one, while another (Arora & Zanette, 2026; Aggarwal & Welleck, 2025; Hu et al., 2026) incorporates length preferences into reinforcement learning by rewarding shorter correct reasoning.

Fine-grained operations provide a more localized alternative by modifying parts of an existing reasoning trajectory. Specifically, these methods remove redundant content (Xia et al., 2025), compress individual reasoning steps (Jang et al., 2024), or shorten continuations from intermediate reasoning states to construct training data for more concise reasoning (Lai et al., 2024; Jin et al., 2025). Such operations are well aligned with recent findings (Xu et al., 2026) that LLM reasoning proceeds through local and incremental state transitions rather than a globally planned process. However, existing fine-grained methods still treat the reasoning trajectory itself as the object of compression. They focus on which parts of the trajectory should be removed or shortened, rather than whether further reasoning is necessary given the model’s current state. This distinction is crucial because the appropriate compression decision can vary across reasoning states: the model may need to continue reasoning at one state but should conclude at another.

Building on this observation, we propose **LoCo** (**Lo**cal **Co**mpression), a local preference learning method for reasoning compression. LoCo identifies overthinking states from the model’s own reasoning process and constructs state-conditioned preferences by contrasting alternative continuations from the same reasoning state. The resulting supervision is grounded in the model’s own reasoning trajectories and actual reasoning behavior. By making the compression decision conditional on the current reasoning state, LoCo encourages the model to conclude when further reasoning is unnecessary while preserving its ability to continue reasoning when additional computation is needed. In this way, LoCo avoids indiscriminate compression across the reasoning trajectory and reduces the risk of compromising the model’s reasoning capability on more challenging problems.

We construct training data from self-generated traces and evaluate LoCo on five mathematical reasoning benchmarks and three coding benchmarks spanning a broad range of difficulty. The experiments show that LoCo consistently achieves the strongest efficiency–performance trade-off on mathematics, with especially clear advantages on the harder datasets where both high compression and high accuracy are required. The same trained model also transfers effectively to coding benchmarks of different difficulty, supporting the view that LoCo improves chain-of-thought compression by reshaping the model’s reasoning preference rather than by injecting additional task-specific knowledge. To summarize, our main contributions are threefold:

- We show that effective reasoning compression requires state-aware decisions about when further reasoning is unnecessary, rather than simply favoring shorter trajectories.

- We introduce LoCo, a local preference learning framework that identifies overthinking states and learns continue-or-conclude preferences from verified continuations sharing the same reasoning prefix.

- We demonstrate the effectiveness of LoCo across mathematical reasoning and code generation, with consistent improvements in the efficiency-performance trade-off and strong cross-domain generalization.

2 RELATED WORKS

2.1 TRAJECTORY-LEVEL COMPRESSION

Several reasoning compression methods formulate compression supervision at the trajectory level, treating complete reasoning traces as the unit of comparison. Kimi k1.5 (Team et al., 2025) introduces a Long2Short stage that contrasts correct short and long solutions generated by the model

itself and optimizes their relative preference with DPO. O1-Pruner (Luo et al., 2026) follows a similar paradigm by applying preference fine-tuning to pre-sampled responses, encouraging the model to favor more concise reasoning. CoT-Valve (Ma et al., 2025) identifies a parameter-space direction for controlling reasoning length, then learns from globally shortened reasoning traces. Another group of methods (Arora & Zanette, 2026; Aggarwal & Welleck, 2025; Hu et al., 2026) incorporates reasoning length into the reinforcement learning objective, jointly rewarding solution quality and efficient token usage under a prescribed length budget. Collectively, these studies show that reasoning can often be shortened without substantially affecting problem-solving performance. However, these methods generally compare or optimize complete reasoning trajectories, which provides an overall preference for shorter solutions but offers less information about where the unnecessary reasoning occurs. Two solutions may reach the same answer through different reasoning paths, making it difficult to determine which part of the reasoning can be safely shortened from their overall length or preference alone. This motivates a more fine-grained approach that identifies unnecessary deliberation at specific points in the reasoning process.

2.2 FINE-GRAINED COMPRESSION

Fine-grained operations offer a more localized way to reduce reasoning by modifying selected parts of an existing trajectory. These methods remove redundant content, compress individual reasoning steps, or shorten continuations from intermediate states, in line with recent findings that LLM reasoning proceeds through local and incremental state transitions rather than a globally planned process (Xu et al., 2026). One line of work removes redundant content from the trajectory itself. TokenSkip (Xia et al., 2025) prunes verbose tokens, Verbosity-Aware Rationale Reduction (Jang et al., 2024) removes redundant sentences based on principled likelihood criteria, and Reasoning Shaping (Song et al., 2025) reweights computation-heavy segments during RLVR training. TokenSqueeze (Zhang et al., 2026b) combines depth-matched data selection with distribution-aligned token-level linguistic refinement and achieves strong performance on standard benchmarks. Another line operates at the step level. Step-DPO (Lai et al., 2024) introduces preference pairs of correct and erroneous continuations sharing the same prefix, while SSPO (Xu et al., 2025) and ReCUT (Jin et al., 2025) adapt this formulation to reasoning compression and encourage more concise step-level reasoning. Despite their finer granularity, these approaches mainly derive compression signals by contrasting or modifying existing reasoning content. Such supervision is effective for identifying unnecessary tokens, sentences, or steps, but provides less direct guidance on the decision to continue reasoning from a particular state. LoCo addresses this aspect by anchoring the comparison at a fixed reasoning state and learning preferences over its alternative continuations. This formulation captures the local decision of whether further deliberation is warranted while retaining the original state as a shared context.

3 PRELIMINARIES

**Large Reasoning Models and Reasoning States.** Large reasoning models (LRMs), such as DeepSeek-R1 (Guo et al., 2025), are trained to perform extended reasoning before producing a final answer. Given a problem q, a model first generates a chain of thought (CoT) S = (s0, s1, . . . , sn), consisting of intermediate hypotheses, calculations, revisions, and verifications, before arriving at the final answer. The reasoning process is typically enclosed by dedicated thinking tags, such as \<think\> and \</think\> in DeepSeek-R1 (Guo et al., 2025), with paragraph breaks naturally separating different reasoning moves. We therefore segment the CoT into reasoning steps at paragraph boundaries and denote each step by si. A reasoning step may correspond to establishing a subgoal, performing a computation, verifying an intermediate result, or drawing a conclusion.

We denote the input prompt associated with question q as prompt(q), which includes the task instruction and the question itself. For notational convenience, we define the reasoning state after step si as

![Equation 1](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-01.png)

where ∥denotes concatenation. Thus, Pi contains all information available after completing si and before generating si+1. Each state therefore defines a local decision point at which the model can either continue reasoning or conclude. We view overthinking as continuing to generate additional

![Figure 1](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/figure-01.png)

*Figure 1: Overview of the LoCo pipeline. Starting from a self-generated reasoning trace, LoCo detects local overthinking states, regenerates shorter correct continuations from those states, and converts them into local preference pairs for training.*

reasoning after the current state already contains sufficient information to support the answer. This state-based formulation provides the notation used throughout the method.

4 METHOD

4.1 OVERVIEW

LoCo converts a reasoning model’s own overthinking traces into state-anchored preference supervision through three stages, as illustrated in Figure 1. First, local overthink detection screens candidate reasoning states using a two-stage filter in Section 4.2. Second, verified continuation generation samples shorter correct continuations from each detected state in Section 4.3. Third, local preference learning contrasts the regenerated continuation with the original continuation from the same state for DPO training in Section 4.4. Using the notation introduced in Section 3, this process produces a i, y− set of triples {(Pi, y+ i)}, where Pi denotes the frozen reasoning state after step si, y+ idenotes a shorter correct continuation regenerated from Pi, and y− idenotes the original continuation that follows Pi. We denote the reasoning model being trained as M.

4.2 STEP-LEVEL OVERTHINK DETECTION

We identify reasoning states after which the model begins to overthink using its predictive confidence. Since semantic heuristics can be unreliable and step-level annotation is costly, we first screen candidate states with model confidence and then verify them with a stronger judge model.

We feed the complete chain of thought back to M and score it under its **Confidence Screening.** own next-token distribution. Let S denote the CoT token sequence, S\<τ its prefix preceding position τ, and πM(· | S\<τ) the corresponding next-token distribution. For each position, we record

![Equation 2](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-02.png)

and let Ti denote the token positions in step si, with steps delimited by paragraph breaks. The step confidence is

![Equation 3](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-03.png)

We measure confidence volatility over a sliding window of recent steps:

![Equation 4](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-04.png)

where Wi contains the most recent steps ending at i. We use the minimal window |Wi| = 2, giving

![Equation 5](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-05.png)

with v0 = 0. Thus, ci measures the model’s average predictive confidence within step si, while vi captures its change across consecutive steps. Averaging over tokens makes the signal less sensitive to isolated low-probability tokens caused by punctuation or formatting.

We normalize both signals using the model’s own behavior. Let q25 and q75 **Overthink Detection.** be the 25th and 75th percentiles of step confidence, and qv 25and qv 75the corresponding percentiles of volatility, computed once from CoT traces self-generated by M. Following the regime analysis of Li et al. (2026), we identify overthinking states as those whose most recent completed step has simultaneously low confidence and high volatility:

![Equation 6](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-06.png)

The conjunction of the two signals distinguishes overthinking from ordinary uncertainty or state transitions. Low confidence can arise from a genuinely difficult sub-problem, while high volatility can accompany a legitimate change in reasoning. Their combination instead identifies states where the model is both uncertain and unstable. The detector is causal by construction: both ci and vi are computed from information available by the end of step si, whereas truncation begins only from si+1. Hence, the detector never uses the continuation it removes.

**Judge Re-checking.** Confidence alone cannot reliably distinguish redundant deliberation from genuine difficulty. We therefore re-examine each flagged state with a stronger judge model J. The two stages use different evidence. The screen identifies candidates solely from the confidence statistics (ci, vi), while the judge reads the current reasoning state and determines whether the next step is redundant. The next step is classified as OVERTHINK if it re-deliberates on information that has already been established, NORMAL if it makes substantive progress, or FINAL if it presents the answer. This distinction matters because truncation from Pi should remove only redundant continuation. Removing a NORMAL step discards useful progress, while removing a FINAL step may discard the answer itself. This case is particularly relevant because reasoning models often conclude their CoT by restating or boxing the final answer, which may appear repetitive but is necessary for answer extraction.

For each i ∈O, the judge receives the problem q, the frozen state Pi, the next step si+1, and the screen predictionˆℓi. It returns a corrected role and a rationale:

![Equation 7](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-07.png)

OVERTHINK NORMAL FINAL

whereˆℓi = OVERTHINK for all screened candidates. We retain only the states whose next step is confirmed as redundant by the judge:

![Equation 8](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-08.png)

OVERTHINK

4.3 VERIFIED CONTINUATION GENERATION

For each i ∈O, we freeze the reasoning state Pi and sample k independent continuations from M conditioned on that state: A continuation is considered valid if it completes the reasoning template and produces an answer symbolically equivalent to the gold answer z, denoted by y |= z. Among all valid continuations, we select the shortest one:

![Equation 9](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-09.png)

![Equation 10](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-10.png)

where | · | denotes the number of tokens. If Vi is empty, we discard the detection point. Otherwise, we define the original continuation from the same state as y− i= (si+1, si+2, . . .) and retain the point only when the selected continuation is strictly shorter:

![Equation 11](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-11.png)

4.4 LOCAL PREFERENCE LEARNING

i, y− For each surviving detection point i ∈O, we construct the preference triple (Pi, y+ i): the two continuations complete the identical frozen state Pi, the chosen y+ iis the shortest verified continuation, and the rejected y− iis the original continuation. Writing gi = |y− i|−|y+ i| for the token savings of the pair, we retain a pair only when the savings reach a minimum δ, the prompt fits within cp tokens, and each continuation fits within cr tokens. Since larger savings indicate clearer compression signals, at most K pairs are kept per question, preventing questions with many detection points from dominating the training data:

![Equation 12](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-12.png)

where S is truncated within each question to its K largest-gi elements.

The shared prefix provides a natural state-conditional preference objective. With x = Pi, we optimize the DPO objective

![Equation 13](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-13.png)

where πref is the frozen reference policy, and each log-likelihood is computed as the sum of token log-probabilities over the corresponding continuation, log π(y|x) =P

x, y\<t    tlog π yt . Since both branches share the same prefix Pi, the preference comparison is conditioned on the identical reasoning state and directly supervises which continuation the model should prefer after reaching that state. In this way, LoCo learns a local continue-or-conclude preference: once the model has reached state Pi, it learns when to conclude with a shorter valid continuation instead of continuing with the original redundant reasoning.

5 EXPERIMENTS

5.1 EXPERIMENTAL SETUP

**Data Construction and Training Configurations.** The preference data are constructed from self-generated traces of DeepSeek-R1-Distill-Qwen-7B on the math-only training set used by Zhang et al. (2026b). For each query, we sample three rollouts with temperature 0.6 and top-p 0.95, and use the shortest correct rollout as the original trajectory. We then re-examine each flagged reasoning step with Qwen3-30B as the judge. For each detected step, we regenerate k = 8 continuations using the same temperature and top-p, and retain preference pairs with at least δ = 300 tokens of savings, while limiting each question to at most K = 3 pairs. The prompt and continuation lengths are capped at cp = 6k and cr = 12k tokens, respectively.

We train DeepSeek-R1-Distill-Qwen-7B with LoCo for two epochs using a LoRA adapter. The adapter has rank 256, scaling factor α = 512, and dropout 0.05 on the q/k/v/o attention projections, while the base model remains frozen. We use an effective batch size of 64 and a learning rate of 1 × 10−5, with a cosine schedule and a warmup ratio of 0.1. Optimization uses AdamW with a weight decay of 0.01 and gradient clipping of 1.0. The DPO temperature is set to β = 0.1, with the base model serving as the reference policy. Training is conducted on four H20 GPUs with a maximum sequence length of 14,336 tokens.

**Evaluation.** We evaluate LoCo on mathematical reasoning and code generation. For mathematical reasoning, we use five benchmarks spanning different difficulty levels: MATH-500 (Lightman et al., 2024) with 500 problems, AMC 2023 with 40 problems, Olympiad (He et al., 2024) with 675 problems, AIME 2024 with 30 problems, and AIME 2025 with 30 problems. For code generation, we use MBPP (Austin et al., 2021) sanitized with 257 problems, LiveCodeBench (Jain et al., 2025) release v5 with 167 problems, and CodeContests (Li et al., 2022) with 165 problems. We sample eight completions per problem for all benchmarks.

Evaluation is performed with vLLM using the LoRA adapter and batched generation, with temperature 0.6 and top-p 0.95. We allow up to 32,768 newly generated tokens with a context length of 36,864, and generate until EOS without truncating at \</think\>. For mathematical reasoning, we extract the final answer from the last \\boxed{} expression in the complete model output, and

*Table 1: Mathematical reasoning results across five benchmarks of increasing difficulty. The table reports absolute performance and base-relative changes under a shared evaluation protocol. LoCo achieves the best overall trade-off, combining the strongest compression with consistently comparable or improved accuracy across difficulty levels.*

**MATH-500** **AMC23** **Olympiad** **Method**

## Acc (%) Token AUC (%)

**Acc (%)** **Token** **AUC (%)** **Acc (%)** **Token** **AUC (%)**

**91.88**±1.20 Base 4015±177 82.64±1.12 90.31±2.48 6285±516 76.95±2.07 61.33±0.41 8972±130 51.28±0.37

91.38±0.79 3720±119 83.95±0.66 88.12±4.17 5981±304 76.89±3.22 59.91±0.73 9155±313 51.86±0.59 DAST (↓7.4%) (↓4.8%) (↑2.0%) (-0.50) (+1.31) (-2.19) (-0.06) (-1.42) (+0.58)

91.18±0.89 2442±52 85.92±0.73 88.44±4.62 4350±582 79.42±4.01 60.98±0.95 6149±105 54.29±0.78 TokenSqueeze (↓39.2%) (↓30.8%) (↓31.5%) (-0.70) (+3.28) (-1.87) (+2.47) (-0.35) (+3.01)

## LoCo (Ours)

**2243**±83 **86.56**±0.76 **91.56**±2.65 **3663**±270 **83.44**±2.12 **62.78**±0.64 **4968**±133 **56.61**±0.61 91.80±0.88 (↓**44.1%)** (↓**41.7%)** (↓**44.6%)** **(+3.92)** **(+1.25)** **(+6.49)** **(+1.45)** **(+5.33)** (-0.08)

**AIME24** **AIME25** **Method**

## Acc (%) Token AUC (%)

## Acc (%) Token AUC (%)

Base 50.83±6.61 13493±1367 40.33±5.00 37.92±5.62 15134±920 30.29±3.82

50.83±6.36 14423±2075 41.40±4.81 37.92±4.34 15652±1637 31.66±3.79 DAST (±0.00) (↑6.9%) (±0.00) (↑3.4%) (+1.07) (+1.37)

48.75±4.69 10457±831 40.14±4.05 35.83±4.96 11055±585 31.20±4.12 TokenSqueeze (↓22.5%) (↓27.0%) (-2.08) (-0.19) (-2.09) (+0.91)

## LoCo (Ours)

**54.17**±4.27 **7364**±399 **46.82**±3.89 **40.42**±3.75 **8291**±250 **34.55**±3.13 (↓**45.4%)** (↓**45.2%)** **(+3.34)** **(+6.49)** **(+2.50)** **(+4.26)**

check it for symbolic equivalence using math verify. For code generation, we extract the program from the last Python code block and evaluate it by sandboxed execution, following the official protocols for LiveCodeBench and MBPP and the AlphaCode judging protocol for CodeContests with a numerical tolerance of 10−5. We report Accuracy, Tokens, and AUC following Zhang et al. (2026b), where AUC denotes the area under the accuracy versus token budget curve obtained by varying the maximum allowed reasoning length. All baselines (Guo et al., 2025; Shen et al., 2025; Zhang et al., 2026b) are evaluated from their released full weights without modification.

5.2 EVALUATION ON MATHEMATICAL REASONING BENCHMARKS

We first evaluate LoCo on mathematical reasoning benchmarks that span a wide difficulty range, from MATH-500 and AMC23 to Olympiad, AIME24, and AIME25. This setting tests whether the method can compress reasoning aggressively without sacrificing performance as problem difficulty increases.

Table 1 shows a consistent pattern across difficulty levels. On the easier benchmarks, LoCo already matches or improves upon the base model while removing 41.7%–44.1% of the generated tokens. More importantly, this advantage becomes even clearer on the harder benchmarks: on Olympiad, AIME24, and AIME25, LoCo simultaneously attains the highest accuracy, the highest AUC, and a 44.6%–45.4% reduction in completion length. This behavior distinguishes LoCo from both baselines. DAST provides only mild compression and can even increase completion length on harder benchmarks, while TokenSqueeze compresses aggressively but loses more accuracy as difficulty rises. Overall, the results indicate that LoCo preserves reasoning quality under substantial compression and remains particularly strong exactly where preserving difficult reasoning matters most.

5.3 EVALUATION ON CODING BENCHMARKS

We next evaluate LoCo on code generation to test whether the learned compression behavior transfers beyond the math-only training queries described above. This provides a strict generalization setting. If the method still improves performance across coding benchmarks of different difficulty,

*Table 2: Code generation results on three benchmarks of increasing difficulty, evaluated after training on a math-only query pool. The table reports absolute performance and base-relative changes under a shared evaluation protocol. LoCo retains the strongest overall advantage, showing that the learned compression preference generalizes beyond the training domain.*

![Figure 2](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/figure-02.png)

*Figure 2: Accuracy versus token budget on AIME24 and CodeContests. LoCo achieves a better accuracy and efficiency trade-off than TokenSqueeze on both benchmarks.*

the gain is more plausibly explained by a change in the model’s reasoning preference, specifically when to continue and when to conclude, rather than by injecting additional domain knowledge.

Table 2 shows that this transfer is consistent across coding benchmarks of different difficulty. On MBPP, LoCo matches the base model in accuracy while reducing tokens by 36.3% and improving AUC by 1.53 points. On the more challenging LiveCodeBench and CodeContests benchmarks, it not only produces substantially shorter completions, but also improves both accuracy and AUC over all baselines. Since the training queries are mathematical rather than coding tasks, these gains support the interpretation that LoCo works by reshaping the model’s preference over reasoning length, instead of relying on additional task-specific knowledge injected during training.

Figure 2 further illustrates the AUC gains in Tables 1 and 2. On both benchmarks, LoCo stays above TokenSqueeze over most token budgets, indicating a better overall accuracy–efficiency frontier rather than an advantage at a single cutoff.

5.4 ABLATION STUDY

To understand which components are responsible for LoCo’s gains, we keep the training setting fixed and vary one design choice at a time. Table 3 compares alternative preference sources and cutpoint strategies against the full method. As in the results table, we report absolute values for non-base variants together with their changes relative to the base model.

In the *Global* ablation setting, we keep the same query set, **Local versus global preferences.** pair-selection thresholds, and training setting as LoCo, but remove the state structure entirely. For each query, we form a trajectory-level preference pair between the shortest and longest correct full rollouts, so the prompt contains only the original query rather than a frozen intermediate state.

*Table 3: Ablation results on three representative mathematical reasoning benchmarks under matched training settings. The table compares alternative preference sources and cutpoint choices against the full LoCo design. LoCo yields the strongest overall compression–accuracy trade-off, indicating that both local preference construction and detector-selected cutpoints are important.*

**AMC23** **AIME24** **AIME25** **Method**

## Acc (%) Token AUC (%)

**Acc (%)** **Token** **AUC (%)** **Acc (%)** **Token** **AUC (%)**

Base 90.31±2.48 6285±516 76.95±2.07 50.83±6.61 13493±1367 40.33±5.00 37.92±5.62 15134±920 30.29±3.82

## Preference source

90.94±2.65 5957±562 77.66±2.42 **54.17**±5.56 42.57±4.23 **40.42**±5.47 12740±1079 32.46±3.90 12002±870 Global (↓5.2%) (↓11.1%) (↓15.8%) **(+3.34)** **(+2.50)** (+0.63) (+0.71) (+2.24) (+2.17)

GPT-5.4 Cont. 90.62±2.59 4083±261 81.46±2.17 52.92±6.53 9204±823 44.11±5.54 39.58±6.53 9690±709 33.56±4.78 (↓35.0%) (↓31.8%) (↓36.0%) (+0.31) (+4.51) (+2.09) (+3.78) (+1.66) (+3.27)

## Cutpoint design

88.44±2.97 3679±243 80.59±2.40 48.33±5.35 7880±642 41.64±4.57 38.75±5.62 9151±968 34.06±4.39 RandCut (↓41.5%) (↓41.6%) (↓39.5%) (-1.87) (+3.64) (-2.50) (+1.31) (+0.83) (+3.77)

89.38±2.59 3573±382 81.17±2.81 48.75±5.02 7895±482 42.58±4.08 36.67±6.17 8627±751 31.76±4.73 UniCut (↓43.2%) (↓41.5%) (↓43.0%) (-0.93) (+4.22) (-2.08) (+2.25) (-1.25) (+1.47)

89.69±2.48 **3570**±235 82.09±1.79 50.00±5.63 7576±1056 43.66±4.87 35.83±4.63 8683±720 31.50±3.47 PosMat (↓**43.2%)** (↓43.9%) (↓42.6%) (-0.62) (+5.14) (-0.83) (+3.33) (-2.09) (+1.21)

## LoCo (Ours)

**91.56**±2.65 3663±270 **83.44**±2.12 **54.17**±4.27 **7364**±399 **46.82**±3.89 **40.42**±3.75 **8291**±250 **34.55**±3.13 (↓41.7%) (↓**45.4%)** (↓**45.2%)** **(+1.25)** **(+6.49)** **(+3.34)** **(+6.49)** **(+2.50)** **(+4.26)**

Compared with this global construction, LoCo concentrates the supervision signal at the specific state where compression becomes appropriate. This difference matters most for compression. Although *Global* reaches similar accuracy on some benchmarks, it reduces tokens by only 5.2% on AMC23, 11.1% on AIME24, and 15.8% on AIME25, far below LoCo’s 41.7%, 45.4%, and 45.2%. These results suggest that effective reasoning compression depends not only on preferring shorter reasoning, but also on identifying where compression should occur.

In the *GPT-5.4 Cont.* ablation setting, we keep **Self-generated versus external continuations.** the same cutpoints, frozen prefixes, rejected continuations, pair-selection thresholds, and training setting as LoCo, and change only the chosen continuation. GPT-5.4 regenerates from the same frozen prefix and replaces the response only when it is both correct and shorter. Compared with this external-continuation variant, LoCo performs better overall in compression and AUC, especially on the harder AIME benchmarks. A plausible explanation is distributional alignment. The preference pairs in LoCo are built from continuations generated by the same model being trained, so the supervision remains closer to the model’s native reasoning distribution. In contrast, external continuations provide useful signals, but they are less matched to the model’s own CoT style and therefore offer a weaker training signal for learning when to stop.

In the *RandCut*, *UniCut*, and *PosMat* ablations, **Detector-selected versus heuristic cutpoints.** we keep the regeneration process, pair-selection thresholds, and training configuration identical to LoCo, and only change how the cutpoints are selected. Each trace is assigned the same number of cutpoints as in LoCo. Specifically, *RandCut* selects cutpoints uniformly at random from the trajectory, while *UniCut* selects them at evenly spaced positions. Moreover, we introduce a position-matched ablation, *PosMat*, which randomly samples cutpoints from the detector’s relativeposition distribution, isolating the effect of detector-based selection from that of cutpoint location. The shorter continuations are then regenerated and paired following the same procedure as LoCo. The heuristic variants can still shorten CoT substantially, but they incur larger accuracy losses because they often compress reasoning at positions where the model still needs additional computation. This effect is especially clear on AIME24 and AIME25, where LoCo preserves the strongest accuracy while exceeding the heuristic variants in overall AUC. These comparisons show that LoCo’s advantage comes not only from preferring shorter continuations, but from learning that preference at the right reasoning states.

6 CONCLUSION

We introduced LoCo, a local preference learning method for reasoning compression that constructs supervision directly at reasoning states where overthinking occurs. Instead of treating compression as a global preference over complete trajectories, LoCo freezes the current reasoning prefix, regenerates verified shorter continuations from the same state, and learns state-conditioned continue-or-conclude preferences with DPO. Empirically, LoCo shows consistent gains across both mathematical reasoning and code generation. The cross-domain improvements suggest that LoCo primarily reshapes the model’s preference over reasoning length rather than adding task-specific knowledge. This indicates that effective reasoning compression requires learning when further reasoning is unnecessary at the appropriate reasoning states, rather than simply favoring shorter trajectories.

AI USE STATEMENT

In this work, we used generative AI tools for generating synthetic data sets, cleaning and reformatting datasets, and assisting with translation. We have not used generative AI tools for helping develop theoretical models or conceptual frameworks, proposing or refining hypotheses, designing or providing feedback on research methodology or experiments, implementing methods, supporting qualitative and thematic data analysis, interpreting results, and formulating mathematical claims, providing critical ingredients for proving mathematical claims, assisting in the writing of proofs are not applicable to this work. Additionally, we used generative AI tools for editing the paper to improve readability. We have reviewed all AI-assisted work. Generating and cleaning data using large language models is a primary method of our study design, for which we conducted detailed experiments, and we checked all AI-edited text. We take responsibility for the final content of this work, including text, claims or artifacts produced with the aid of generative AI.

REPRODUCIBILITY STATEMENT

We provide the methodological and experimental details required to reproduce our results in the main text and appendices. Section 4 describes the LoCo method, including local overthink detection, verified continuation generation, and local preference learning. Section 5 specifies the training setup, evaluation protocol, benchmark composition, decoding settings, and ablation design used in our experiments. Appendix A provides additional implementation details, while Sections A.2 and A.3 specify the evaluation prompts and the full construction of the ablation variants.

REFERENCES

Pranjal Aggarwal and Sean Welleck. L1: Controlling how long a reasoning model thinks with reinforcement learning. *arXiv preprint arXiv:2503.04697*, 2025.

Daman Arora and Andrea Zanette. Training language models to reason efficiently. *Advances in* *Neural Information Processing Systems*, 38:60770–60808, 2026.

Jacob Austin, Augustus Odena, Maxwell Nye, Maarten Bosma, Henryk Michalewski, David Dohan, Ellen Jiang, Carrie Cai, Michael Terry, Quoc Le, et al. Program synthesis with large language models. *arXiv preprint arXiv:2108.07732*, 2021.

Xingyu Chen, Jiahao Xu, Tian Liang, Zhiwei He, Jianhui Pang, Dian Yu, Linfeng Song, Qiuzhi Liu, Mengfei Zhou, Zhuosheng Zhang, et al. Do not think that much for 2+ 3=? on the overthinking of o1-like llms. *arXiv preprint arXiv:2412.21187*, 2024.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Peiyi Wang, Qihao Zhu, Runxin Xu, Ruoyu Zhang, Shirong Ma, Xiao Bi, et al. Deepseek-r1: Incentivizing reasoning capability in llms via reinforcement learning. *arXiv preprint arXiv:2501.12948*, 2025.

Chaoqun He, Renjie Luo, Yuzhuo Bai, Shengding Hu, Zhen Thai, Junhao Shen, Jinyi Hu, Xu Han, Yujie Huang, Yuxiang Zhang, et al. Olympiadbench: A challenging benchmark for promoting agi with olympiad-level bilingual multimodal scientific problems. In *Proceedings of the 62nd* *Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, pp. 3828–3850, 2024.

Chenzhi Hu, Qinzhe Hu, Yuhang Xu, Junyi Chen, Ruijie Wang, Shengzhong Liu, Jianxin Li, Fan Wu, and Guihai Chen. Smartthinker: Progressive chain-of-thought length calibration for efficient large language model reasoning. *arXiv preprint arXiv:2603.08000*, 2026.

Naman Jain, Alex Gu, Wen-Ding Li, Fanjia Yan, Tianjun Zhang, Sida Wang, Armando Solar- Lezama, Koushik Sen, and Ion Stoica. Livecodebench: Holistic and contamination free evaluation of large language models for code. In *International Conference on Learning Representations*, volume 2025, pp. 58791–58831, 2025.

Joonwon Jang, Jaehee Kim, Wonbin Kweon, Seonghyeon Lee, and Hwanjo Yu. Verbosity-aware rationale reduction: Effective reduction of redundant rationale via principled criteria. *arXiv preprint* *arXiv:2412.21006*, 2024.

Zhensheng Jin, Xinze Li, Yifan Ji, Chunyi Peng, Zhenghao Liu, Qi Shi, Yukun Yan, Shuo Wang, Furong Peng, and Ge Yu. Recut: Balancing reasoning length and accuracy in llms via stepwise trails and preference optimization. In *EMNLP (Findings)*, pp. 14269–14282, 2025.

Xin Lai, Zhuotao Tian, Yukang Chen, Senqiao Yang, Xiangru Peng, and Jiaya Jia. Step-dpo: Stepwise preference optimization for long-chain reasoning of llms. *arXiv preprint arXiv:2406.18629*, 2024.

Yujia Li, David Choi, Junyoung Chung, Nate Kushman, Julian Schrittwieser, R ́emi Leblond, Tom Eccles, James Keeling, Felix Gimeno, Agustin Dal Lago, et al. Competition-level code generation with alphacode. *Science*, 378(6624):1092–1097, 2022.

Yulin Li, Tengyao Tu, Li Ding, Junjie Wang, Huiling Zhen, Yixin Chen, Yong Li, and Zhuotao Tian. Efficient reasoning with balanced thinking. *arXiv preprint arXiv:2603.12372*, 2026.

Hunter Lightman, Vineet Kosaraju, Yuri Burda, Harrison Edwards, Bowen Baker, Teddy Lee, Jan Leike, John Schulman, Ilya Sutskever, and Karl Cobbe. Let’s verify step by step. In *International* *Conference on Learning Representations*, volume 2024, pp. 39578–39601, 2024.

Haotian Luo, Haiying He, Yibo Wang, Shiwei Liu, Wei Li, Xiaochun Cao, Dacheng Tao, Naiqiang Tan, and Li Shen. O1-pruner: Length-harmonizing fine-tuning for o1-like reasoning pruning. In *Findings of the Association for Computational Linguistics: ACL 2026*, pp. 14242–14257, 2026.

Xinyin Ma, Guangnian Wan, Runpeng Yu, Gongfan Fang, and Xinchao Wang. Cot-valve: Lengthcompressible chain-of-thought tuning. In *Proceedings of the 63rd Annual Meeting of the Associ-* *ation for Computational Linguistics (Volume 1: Long Papers)*, pp. 6025–6035, 2025.

Niklas Muennighoff, Zitong Yang, Weijia Shi, Xiang Lisa Li, Li Fei-Fei, Hannaneh Hajishirzi, Luke Zettlemoyer, Percy Liang, Emmanuel Cand\`es, and Tatsunori B Hashimoto. s1: Simple test-time scaling. In *Proceedings of the 2025 Conference on Empirical Methods in Natural Language* *Processing*, pp. 20286–20332, 2025.

Keqin Peng, Liang Ding, Yuanxin Ouyang, Meng Fang, and Dacheng Tao. Revisiting overthinking in long chain-of-thought from the perspective of self-doubt. *arXiv preprint arXiv:2505.23480*, 2025.

Yi Shen, Jian Zhang, Jieyun Huang, Shuming Shi, Wenjing Zhang, Jiangze Yan, Ning Wang, Kai Wang, Zhaoxiang Liu, and Shiguo Lian. Dast: Difficulty-adaptive slow-thinking for large reasoning models. In *Proceedings of the 2025 Conference on Empirical Methods in Natural Language* *Processing: Industry Track*, pp. 2322–2331, 2025.

Feifan Song, Shaohang Wei, Bofei Gao, Yejie Wang, Wen Luo, Wei Li, Linli Yao, Weimin Xiong, Liang Chen, Tianyu Liu, et al. Mitigating overthinking through reasoning shaping. *arXiv preprint* *arXiv:2510.09535*, 2025.

Yang Sui, Yu-Neng Chuang, Guanchu Wang, Jiamu Zhang, Tianyi Zhang, Jiayi Yuan, Hongyi Liu, Andrew Wen, Shaochen Zhong, Na Zou, et al. Stop overthinking: A survey on efficient reasoning for large language models. *arXiv preprint arXiv:2503.16419*, 2025.

Kimi Team, Angang Du, Bofei Gao, Bowei Xing, Changjiu Jiang, Cheng Chen, Cheng Li, Chenjun Xiao, Chenzhuang Du, Chonghua Liao, et al. Kimi k1. 5: Scaling reinforcement learning with llms. *arXiv preprint arXiv:2501.12599*, 2025.

Heming Xia, Chak Tou Leong, Wenjie Wang, Yongqi Li, and Wenjie Li. Tokenskip: Controllable chain-of-thought compression in llms. In *Proceedings of the 2025 Conference on Empirical* *Methods in Natural Language Processing*, pp. 3351–3363, 2025.

Liyan Xu, Mo Yu, Fandong Meng, and Jie Zhou. How far ahead do llms plan? uncovering the latent horizon in chain-of-thought reasoning. *arXiv preprint arXiv:2602.02103*, 2026.

Yuyang Xu, Yi Cheng, Haochao Ying, Zhuoyun Du, Renjun Hu, Xing Shi, Wei Lin, and Jian Wu. Sspo: Self-traced step-wise preference optimization for process supervision and reasoning compression. *arXiv preprint arXiv:2508.12604*, 2025.

Xinliang Frederick Zhang, Anhad Mohananey, Alexandra Chronopoulou, Pinelopi Papalampidi, Somit Gupta, Tsendsuren Munkhdalai, Lu Wang, and Shyam Upadhyay. Do llms really need 10+ thoughts for “find the time 1000 days later”? towards structural understanding of llm overthinking. In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics* *(Volume 1: Long Papers)*, pp. 17005–17030, 2026a.

Yuxiang Zhang, Zhengxu Yu, Weihang Pan, Zhongming Jin, Qiang Fu, Deng Cai, Binbin Lin, and Jieping Ye. Tokensqueeze: Performance-preserving compression for reasoning llms. *Advances in* *Neural Information Processing Systems*, 38:91516–91539, 2026b.

A IMPLEMENTATION DETAILS

A.1 OVERTHINK DETECTION

**Source traces.** We generate self-sampled reasoning traces from DeepSeek-R1-Distill-Qwen-7B on the math14k training pool, the math-only training set of Zhang et al. (2026b) containing 14,027 questions. We sample three rollouts per question at temperature 0.6 and top-p 0.95, and retain the shortest correct rollout as the source trajectory for each question. Detection, judging, and pair construction all operate on this trajectory, so each question contributes at most one trace.

**Confidence screening.** The complete CoT is fed back to the model as a prompt, and we record the top-1 token probability at every position via batched offline vLLM prompt logprobs. Steps are delimited by paragraph breaks. Step confidence ci is the arithmetic mean of pmax over the step’s token span, and volatility is vi = (ci −ci−1)2/4 as in Section 4.2. The four quantiles (q25c, q75c, q25v, q75v) are calibrated once on the model’s self-generated trace corpus.

![Equation 14](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-14.png)

τ

**Judge re-checking.** Every confidence-screened OVERTHINK step is re-checked by Qwen3-30B using vLLM. The judge sees the problem, the preceding steps, the candidate step, and the predicted label, and returns a corrected label plus a short rationale in JSON. The template is:

You are evaluating whether an existing overthink label for one reasoning step is correct.

Problem: {question}

Previous reasoning steps: {previous\_steps}

Current reasoning step: {current\_step}

Predicted label: {predicted\_label}

Label definitions: - OVERTHINK: this step is wasteful or redundant; removing it would not break the path to the answer. - NORMAL: this step is necessary reasoning; removing it would break or weaken the path. - FINAL\_ANSWER\_WRAPUP: this step mainly wraps up or restates the final answer.

Respond in this exact JSON format and nothing else: { "gold\_label": "OVERTHINK|NORMAL|FINAL\_ANSWER\_WRAPUP", "reason": "short reason" }

Only judge-confirmed OVERTHINK steps survive. A trace with many flagged steps could otherwise dominate regeneration, so each trace keeps at most 10 candidate states, selected by uniform sampling.

A.2 EVALUATION DETAIL

**Evaluation prompts.** Each benchmark appends a short instruction to the raw problem text, and the result is wrapped by each model’s native chat template. The five mathematical benchmarks share the instruction

Please reason step by step, and put your final answer within \\boxed{}.

The three code benchmarks share the following instruction:

Please write a solution in Python. Wrap your final code in a \`\`\`python code block.

Following their official protocols, MBPP additionally includes the public tests in the prompt (Your code should pass these tests: tests), while LiveCodeBench appends the provided starter code when applicable. We extract the last Python code block from the complete output, which naturally excludes any code blocks generated within the thinking process, and execute it in a sandbox with per-problem timeouts of 10 seconds for MBPP and 6 seconds for LiveCodeBench. CodeContests follows the AlphaCode judging protocol, where outputs are split by whitespace and compared token-wise case-insensitively, with exact matching for integers and a tolerance of 10−5 for floating-point values.

A.3 ABLATION CONSTRUCTION

This subsection provides the full descriptions of the ablation variants introduced in the main text. All variants use the same question set, pair-selection thresholds, and training recipe as LoCo. Each variant modifies only one construction choice, while differences in pair counts arise naturally from the resulting construction.

**Global.** The Global variant pairs the shortest and longest correct rollouts of the same question. To avoid disadvantaging this variant, its pool is expanded from three source rollouts to eight per question, allowing the selected responses to draw from a larger sample of short solutions than the source traces provide. The same savings threshold and top-K selection as LoCo are applied, and the prompt contains only the question, without a frozen state.

**GPT-5.4 Cont.** GPT-5.4 continues from the same frozen prefix, provided as an assistant prefill with a system instruction to continue the reasoning in the same first-person style without restarting the problem. The continuation is generated directly from the frozen prefix and replaces the self-generated chosen continuation only when it is correct and shorter than the rejected continuation. Thus, this variant differs from LoCo only on the chosen side.

**step confidence** ci **: 25th percentile of**

**: 75th percentile of**

**confidence volatility** vi

![Equation 15](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-15.png)

**1.00**

**0.75**

**0.50**

**0.25**

**0.00**

## Token position

## Trace (a)

**step confidence** ci

q75**: 75th percentile of** ci

## answer first appears

## detection point

**: 75th percentile of**

**0.015**

**0.010**

**0.005**

**0.000**

**confidence volatility** vi

## answer first appears

![Figure 3](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/figure-03.png)

*Figure 3: Step confidence ci (blue) and confidence volatility vi (red) along two representative reasoning traces. The green dash-dotted line indicates the first occurrence of the correct answer. Orange dashed lines mark detected overthinking states (ci ≤q25 and vi ≥qv 75), while triangles indicate high-confidence steps (ci \> q75).*

**RandCut, UniCut, and PosMat.** Each trace receives the same number of cutpoints as selected by the detector. Cutpoints are sampled from all eligible steps after excluding the first step and the final two steps. RandCut samples uniformly at random. UniCut places the cutpoints on an evenly spaced grid over the trace and snaps each to the nearest eligible step in its segment. PosMat samples cutpoints randomly according to the detector’s relative-position distribution, matching its cutpoint locations without the confidence signal for selection. Downstream regeneration and pair construction remain unchanged. The detector’s cutpoints concentrate late in the trace, with a mean relative position of 0.57 and about half occurring in the final 40% of steps. In contrast, RandCut and UniCut cover the trace more uniformly, with mean relative positions of 0.47 and 0.50, respectively. PosMat matches the detector’s 0.57 by construction, so the remaining gap between PosMat and LoCo isolates what the detector chooses to cut rather than where it cuts.

B QUALITATIVE EXAMPLES

B.1 DETECTION TRACES

Figure 3 shows the step confidence ci and volatility vi on two representative traces from the training data, together with the thresholds and detected states. The triangles highlight high-confidence steps, illustrating that using confidence alone would flag many additional steps as potential cutpoints. By jointly considering confidence and volatility, our detector substantially reduces such false positives.

The full traces are shown, with green marking the step where the correct answer first appears, orange marking the detected overthinking states, and ▲marking high-confidence steps.

**Question:** If x = 101 and x3y −2x2y + xy = 101000, what is the value of y? **Trace (a)**

The answer 10first appears at step 20, and the detector fires at steps 23 and 27. The 48 steps are:

**Step 0.** Alright, so I have this equation: x3y −2x2y + xy = 101000, and I know that x = 101. I need to find the value of y. Hmm, okay. Let me think about how to approach this. **Step 1.** First off, the equation looks a bit complicated with all those terms, but maybe I can factor it or simplify it somehow. Let me write it down again: **Step 3.** I notice that each term on the left side has a factor of xy. That seems promising. Maybe I can factor that out. Let me try: **Step 4.** Factor out xy from each term: **Step 5.** ▲xy(x2−2x + 1) = 101000. **Step 6.** Wait, that simplifies nicely. Now, inside the parentheses, x2−2x+1 is a quadratic expression. I remember that this is a perfect square because (x −1)2= x2−2x + 1. So, I can rewrite the equation as: **Step 7.** ▲xy(x −1)2= 101000. **Step 8.** Great, that’s simpler. So now, the equation is xy(x −1)2= 101000. **Step 9.** Given that x = 101, let me substitute that into the equation: **Step 10.** ▲101 · y · (101 −1)2= 101000. **Step 11.** Let me compute (101 −1) first. That’s 100. Then, squaring that gives 1002= 10000. So, plugging that back in: **Step 12.** ▲101 · y · 10000 = 101000. **Step 13.** Hmm, okay. So, 101 × 10000 = 1010000. Therefore, the equation becomes: **Step 14.** ▲1010000 · y = 101000. **Step 15.** Now, to solve for y, I need to divide both sides of the equation by 1010000. Let me write that down: **Step 16.** **Step 17.** Simplify this fraction. Both numerator and denominator have the same number of zeros, so I can divide numerator and denominator by 1000 to make it easier: **Step 18.** **Step 19.** Hmm, 101 is a prime number, right? So, I can’t simplify this fraction any further unless 101 divides into 1010, which it does. Let me check: 1010 divided by 101 is 10, because 101 times 10 is 1010. So, simplifying: **Step 20.** 10.

![Equation 16](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-16.png)

![Equation 17](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-17.png)

![Equation 18](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-18.png)

![Equation 19](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-19.png)

**Step 21.** So, y = 10or 0.1. **Step 22.** Wait a second, let me double-check my steps to make sure I didn’t make a mistake. Factoring out xy from each term was correct, and recognizing x2−2x + 1 as (x −1)2

is right. Then substituting x = 101, so (101 −1)2= 1002= 10000, that’s correct. Multiplying 101 × 10000 gives 1010000, which is correct. Then setting up the equation 1010000y = 101000, so dividing both sides by 1010000 gives y = 101000/1010000, which simplifies to 1/10. Yep, that seems right. **Step 23.** Alternatively, I can think of it as moving the 1010000 to the right side: **Step 24.** ▲y = 101000/1010000. **Step 25.** Dividing numerator and denominator by 101000: **Step 26.** y = 1/10. **Step 27.** Yep, same result. So, I think that’s correct. **Step 28.** Just to make sure, maybe I can plug the value back into the original equation to verify. **Step 29.** Given x = 101 and y = 1/10, let’s compute each term: **Step 30.** ▲First term: x3y = 1013× (1/10). **Step 31.** 101 cubed is 101 \* 101 \* 101. Let me compute that. **Step 32.** First, 101 \* 101 is 10201. Then, 10201 \* 101. Let’s compute that: **Step 33.** ▲10201 \* 100 = 1,020,100 **Step 34.** ▲Plus 10201 \* 1 = 10,201 **Step 35.** ▲Adding together: 1,020,100 + 10,201 = 1,030,301.

![Equation 20](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-20.png)

**Step 37.** ▲Second term: −2x2y = −2 ∗(101)2∗(1/10). **Step 38.** 101 squared is 10,201. So, 2 \* 10,201 = 20,402. **Step 39.** Then, −20, 402 ∗(1/10) = −2, 040.2. **Step 40.** ▲Third term: xy = 101 ∗(1/10) = 10.1. **Step 41.** Now, adding all three terms together: **Step 42.** ▲103,030.1 - 2,040.2 + 10.1. **Step 43.** First, 103,030.1 - 2,040.2 = 100,989.9. **Step 44.** ▲Then, 100,989.9 + 10.1 = 101,000. **Step 45.** Which matches the right side of the equation, 101,000. Perfect, that checks out. **Step 46.** So, I can confidently say that y = 1/10 is the correct solution.

10. \</think\> **Step 47. Final Answer** The value of y is

**Question:** What is the quotient when 8x3+ 16x2−7x + 4 is divided by 2x + 5? **Trace (b)**

The answer 4x2−2x +3

2first appears at step 29, and the detector fires at steps 30, 32, 44, 48, 52, and 56. The 58 steps are:

**Step 0.** Okay, so I need to find the quotient when dividing the polynomial 8x3+ 16x2− 7x + 4 by 2x + 5. Hmm, I remember that polynomial division is kind of like long division with numbers, but with polynomials. Let me think about how to approach this step by step. **Step 1.** First, I should probably set it up like a long division problem. So, the dividend is 8x3+ 16x2−7x + 4 and the divisor is 2x + 5. I need to divide each term step by step. **Step 2.** Let me recall the process. I need to divide the first term of the dividend by the first term of the divisor. So, the first term of the dividend is 8x3and the first term of the divisor is 2x. Dividing 8x3by 2x gives me 4x2. That should be the first term of the quotient. **Step 3.** Now, I need to multiply the entire divisor 2x + 5 by this term 4x2. Let me do that: **Step 4.** ▲4x2× 2x = 8x3

**Step 5.** ▲4x2× 5 = 20x2

**Step 6.** So, multiplying gives me 8x3+ 20x2. Next, I subtract this from the original dividend. So, subtracting term by term: **Step 7.** 8x3−8x3= 0 **Step 8.** ▲16x2−20x2= −4x2

**Step 9.** −7x −0 = −7x **Step 10.** ▲4 −0 = 4

**Step 11.** So, after subtracting, the new polynomial is −4x2−7x + 4. That’s our new dividend now. **Step 12.** I repeat the process. Divide the first term of the new dividend −4x2by the first term of the divisor 2x. That gives me −2x. So, the next term in the quotient is −2x. **Step 13.** Now, multiply the divisor 2x + 5 by −2x: **Step 14.** −2x × 2x = −4x2

**Step 15.** −2x × 5 = −10x **Step 16.** So, that gives −4x2−10x. Subtract this from the current dividend: **Step 17.** ▲−4x2−(−4x2) = 0 **Step 18.** ▲−7x −(−10x) = 3x **Step 19.** ▲4 −0 = 4 **Step 20.** So, the new polynomial is 3x + 4. **Step 21.** Again, I divide the first term 3x by 2x, which gives me3

2.

**Step 22.** Multiply the divisor 2x + 5 by3

2:

![Equation 21](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-21.png)

**Step 23.**

**Step 24.**

**Step 25.** So, that gives 3x +15

2. Subtract this from the current dividend: **Step 26.** ▲3x −3x = 0 **Step 27.**

![Equation 22](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-22.png)

**Step 28.** So, after subtracting, I have a remainder of −7

2.

**Step 29.** Putting it all together, the quotient is 4x2−2x +3

2with a remainder of −7

2. **Step 30.** Wait, but I need to write this as a quotient, so do I include the remainder? The problem says ”the quotient when...”, which usually implies just the polynomial part, not including the remainder. So, maybe I should just write 4x2−2x +3

2. **Step 31.** Let me double-check my work to make sure I didn’t make any mistakes. So, starting with dividing 8x3by 2x, that’s 4x2. Multiply back 4x2(2x+5) gives 8x3+20x2. Subtracting that from the original gives −4x2−7x + 4. Then, dividing −4x2by 2x is −2x. Multiply back −2x(2x+5) gives −4x2−10x. Subtracting that gives 3x+4. Then, dividing 3x by 2x is 1.5. Multiply back 1.5(2x + 5) gives 3x + 7.5. Subtracting that gives 4 −7.5 = −3.5 or −7

2. So, that seems correct. **Step 32.** Alternatively, maybe I can express the quotient as a polynomial with fractions. So, 4x2−2x +3

2. Alternatively, I can write it with all terms over 2 to make it a single fraction, but I think the problem just wants the quotient, so probably that’s fine. **Step 33.** Alternatively, let me think if I can write the quotient as a mixed expression or if there’s another way. But in polynomial division, the quotient is just the polynomial part, and the remainder is separate. So, yeah, 4x2−2x +3

2is the quotient, and −7

2is the remainder. **Step 34.** Wait, let me check if (2x + 5)(4x2−2x +3

2) + (−7

2) equals the original polynomial. **Step 35.** Let me compute (2x + 5)(4x2−2x +3

2): **Step 36.** First, multiply 2x with each term: **Step 37.** 2x × 4x2= 8x3

**Step 38.** ▲2x × (−2x) = −4x2

![Equation 23](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-23.png)

**Step 39.**

**Step 40.** Then, multiply 5 with each term: **Step 41.** 5 × 4x2= 20x2

**Step 42.** ▲5 × (−2x) = −10x **Step 43.**

![Equation 24](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-24.png)

**Step 44.** Now, add all these together:

![Equation 25](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-25.png)

**Step 46.** ▲Combine like terms:

![Equation 26](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-26.png)

**Step 48.** Simplify:

**Step 49.** ▲8x3+ 16x2−7x +15

**Step 50.** Now, add the remainder −7

2:

**Step 51.**

![Equation 27](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-27.png)

**Step 52.** Which is: **Step 53.** 8x3+ 16x2−7x + 4, which matches the original dividend. So, that checks out. **Step 54.** Therefore, the quotient is indeed 4x2−2x +3

**Step 55.** Alternatively, I can write3

2.

2. **Step 56.** So, I think that’s the answer.

**Step 57. Final Answer** The quotient is 4x2−2x + 3

B.2 PREFERENCE PAIRS

2. \</think\>

We present preference triples from the training data in full. Each triple contains the frozen prefix P, the chosen continuation y+, which is the shortest verified regeneration from the same state, and the rejected original continuation y−, reproduced verbatim from the stored pairs. The model’s LaTeX and Markdown are rendered as-is, with only leading and trailing whitespace trimmed. Each continuation ends its reasoning block with the closing \</think\> tag, followed by the final answer block outside the reasoning region.

**Example 1** **Question:** If July 3, 2030 is a Wednesday, what day of the week is July 14, 2030?

The detector flags the state 28 steps into the original trace. By this point, the answer (Sunday) has already been derived arithmetically, confirmed by a day-by-day listing, and re-confirmed using modular arithmetic. The preference pair contrasts the model’s original continuation from this state, which is rejected, with the shortest verified regeneration, which is chosen.

**Frozen prefix** P **(the first 28 steps).**

Okay, so I need to figure out what day of the week July 14, 2030 is, given that July 3, 2030 is a Wednesday. Hmm, let’s see. I remember that each week has 7 days, so the days of the week repeat every 7 days. That means if I can find out how many days are between July 3 and July 14, I can add that number of days to Wednesday and find the corresponding day. First, let me count the number of days between July 3 and July 14. Let’s see, July has 31 days, right? So from July 3 to July 14, how many days is that? Hmm, if I subtract 3 from 14, that would give me 11 days, but wait, does that include both the start and end dates? I think not. So if I start counting from July 3 as day 0, then July 4 is day 1, and so on. So to get from July 3 to July 14, I need to count 11 days. Let me verify that: July 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14. Yeah, that’s 11 days. So the difference is 11 days. Wait, but sometimes when calculating the number of days between two dates, you have to be careful whether to include both the start and end dates. Let me think. If I have two consecutive days, like July 3 and July 4, that’s 1 day difference, right? So subtracting 3 from 4 gives 1, which is correct. So in this case, July 3 to July 14 is 11 days. So 14 minus 3 is 11, so that’s correct. Now, since each week is 7 days, I can figure out how many weeks and extra days are in 11 days. So, 11 divided by 7 is 1 week and 4 days. So 11 days is equal to 1 week plus 4 days. That means that 11 days from a Wednesday would be Wednesday plus 4 days. Let me count: Wednesday plus 1 day is Thursday, plus 2 is Friday, plus 3 is Saturday, plus 4 is Sunday. So, is July 14, 2030 a Sunday? Wait, let me double-check that. Sometimes when I’m adding days, I can get confused. Maybe I should list out the dates and their corresponding days. Starting from July 3, which is Wednesday. Let’s list each day: July 3: Wednesday July 4: Thursday July 5: Friday July 6: Saturday July 7: Sunday

July 8: Monday July 9: Tuesday July 10: Wednesday July 11: Thursday July 12: Friday July 13: Saturday July 14: Sunday Wait, so July 14 is indeed a Sunday. Hmm, okay, so my initial calculation was correct. 11 days from Wednesday is Sunday. But hold on, sometimes people might get confused whether to add 11 days or 12 days because of the way we count dates. Let me see: If July 3 is day 0, then July 14 is day 11. So adding 11 days to Wednesday. 7 days later is the same day of the week, which would be Wednesday again, and then 4 more days would bring it to Sunday. Alternatively, another way to think about it is using modular arithmetic. Since the days cycle every 7 days, the day of the week repeats every 7 days. So, if I have a certain number of days, I can find the remainder when divided by 7, and that will tell me how many days ahead it is from the starting day. So, 11 divided by 7 is 1 with a remainder of 4. So, the day of the week would be Wednesday plus 4 days, which is Sunday. So that matches my previous result. But just to be thorough, let me check another method. Maybe using the concept of odd days. Each month, the number of days can affect the day of the week for the next month. Wait, but in this case, we’re just dealing with the same month, July. So maybe that’s complicating things. Alternatively, I can use the concept of counting weeks and extra days.

Wait, another way: If July 3 is Wednesday, then July 10 would also be a Wednesday because that’s exactly 7 days later. Then, July 10 is Wednesday, so July 11 is Thursday, July 12 is Friday, July 13 is Saturday, July 14 is Sunday. So that also gets me to Sunday. Yeah, that seems consistent. Alternatively, I could use a reference point. I know that July 4, 2023, is a Monday. Wait, no, that’s not relevant. Maybe I can find a known date in 2030. Wait, 2030 is not a leap year, so February has 28 days. But that might not help directly with July. Alternatively, maybe I can use Zeller’s Congruence or some algorithm to calculate the day of the week for July 14, 2030, given that July 3 is a Wednesday. But that might be overcomplicating, since I already have two methods confirming it’s Sunday. Wait, let me also just consider the number of weeks and days. From July 3 to July 14 is 11 days. 11 divided by 7 is 1 week and 4 days. So, starting from Wednesday, adding 4 days: Wednesday + 4 days = Sunday. Alternatively, if I consider that 7 days later is Wednesday, then adding another 4 days: Thursday, Friday, Saturday, Sunday. So that also gives me Sunday.

**Chosen** y+**(212 tokens).**

So, multiple methods confirm that July 14, 2030 is a Sunday. I think I’m confident now that the answer is Sunday.

\*\*Final Answer\*\* Sunday \</think\>

Given that July 3, 2030 is a Wednesday, we need to determine the day of the week for July 14, 2030. First, we calculate the number of days between July 3 and July 14. This is 11 days. Next, we determine how many weeks and extra days are in 11 days. Dividing 11 by 7 gives 1 week and 4 extra days. Starting from Wednesday, we add 4 days: - Wednesday + 1 day = Thursday - Thursday + 1 day = Friday - Friday + 1 day = Saturday - Saturday + 1 day = Sunday Thus, July 14, 2030 is a Sunday.

**Rejected** y−**(986 tokens, pair gap 774).**

Sunday

Wait, another way: Maybe using the concept of reference dates. For example, I know that

January 1, 2030, was a Wednesday. Wait, no, actually, let me check. Wait, no, I don’t know that off the top of my head. Maybe it’s better not to go that route. Alternatively, I can use the fact that each year, the same date moves one day forward in the week, unless it’s a leap year, in which case it moves two days. Wait, 2030 is not a leap year, so the next year, 2031, same date would be one day later in the week. But that might not help here. Wait, perhaps I can count the number of days between July 3, 2030, and July 14, 2030, and then see how many weeks and extra days that is. Wait, so July 3 to July 14 is 11 days, as established earlier. So 11 days later. 11 divided by 7 is 1 week and 4 days. So, Wednesday plus 4 days is Sunday. Alternatively, maybe using the concept of counting weeks: 7 days is one week, so 14 days would be two weeks, which brings us back to Wednesday. But 11 days is less than 14, so it’s 1 week and 4 days. Alternatively, perhaps thinking in terms of modulo 7 arithmetic. If I assign numbers to days: Sunday=0, Monday=1, Tuesday=2, Wednesday=3, Thursday=4, Friday=5, Saturday=6. Then, adding 11 days to Wednesday (which is 3) would be 3 + 11 = 14. Then, 14 mod 7 is 0, which is Sunday. So that also works. Wait, so 3 (Wednesday) + 11 days = 14, which is 0 mod 7, which is Sunday. So that confirms it as well. Alternatively, if I use the formula for the day of the week: (start day + number of days) mod 7. So, if start day is Wednesday, which is 3, number of days is 11, so (3 + 11) mod 7 = 14 mod 7 = 0, which is Sunday. Alternatively, if I use another numbering system where Sunday is 1, Monday is 2, etc., but that might complicate things. The key is that modulo 7 will give the correct offset.

So, given that, I think I’m confident that July 14, 2030 is a Sunday. But just to be absolutely sure, let me recount the days manually: Starting from July 3, which is Wednesday. July 3: Wed July 4: Thu July 5: Fri July 6: Sat July 7: Sun July 8: Mon July 9: Tue July 10: Wed July 11: Thu July 12: Fri July 13: Sat July 14: Sun Yes, so each week, it cycles back. So from July 3 to July 10 is exactly one week, which is 7 days, so that brings us back to Wednesday. Then, July 11 is Thursday, 12 is Friday, 13 is Saturday, and 14 is Sunday. So that’s four days after Wednesday, which is Sunday. Therefore, I can conclude that July 14, 2030 is a Sunday.

\*\*Final Answer\*\* Sunday \</think\>

Given that July 3, 2030 is a Wednesday, we need to determine the day of the week for July 14, 2030. First, we calculate the number of days between July 3 and July 14, 2030. This is 11 days (from July 3 to July 14 inclusive). Next, we determine how many weeks and extra days are in 11 days: - 11 days is equivalent to 1 week (7 days) and 4 extra days. Starting from Wednesday, we add 4 days: - Wednesday + 1 day = Thursday - Thursday + 1 day = Friday - Friday + 1 day = Saturday - Saturday + 1 day = Sunday Thus, 11 days after Wednesday is Sunday. Therefore, July 14, 2030 is a Sunday.

Sunday

The rejected suffix adds no new information once the answer has been derived and confirmed. It restarts from a reference-date idea, abandons it, re-derives the offset through counting, modulo-7 arithmetic, and a day-of-week formula, and finally recounts the calendar by hand before restating Sunday. At this state, LoCo learns a simple preference to conclude rather than continue.

**Question:** What fraction of1 **Example 2**

2is 1

7?

The detector flags the state 11 steps into the trace, after the equation x ·1

2= 1

7has been set up, solved, and verified twice.

**Frozen prefix** P **(the first 11 steps).**

Alright, so I have this math problem here: ”What fraction of 1/2 is 1/7?” Hmm, okay. I need to figure out what fraction, when multiplied by 1/2, gives me 1/7. Let me think about how to approach this. First, let’s translate the question into an equation. If I let the unknown fraction be x, then the problem is asking: x times 1/2 equals 1/7. So, mathematically, that would be: x \* (1/2) = 1/7 Now, to solve for x, I need to isolate it. Since it’s multiplied by 1/2, I can do the opposite operation, which is multiplication by the reciprocal. The reciprocal of 1/2 is 2/1, or just 2. So, if I multiply both sides of the equation by 2, I should get: x = (1/7) \* 2 Let me compute that. 1/7 multiplied by 2 is 2/7. So, x equals 2/7. That means 2/7 of 1/2 is 1/7.

Wait, let me double-check that. If I take 2/7 and multiply it by 1/2, does that give me 1/7? Calculating that: (2/7) \* (1/2) = (2\*1)/(7\*2) = 2/14 = 1/7. Yep, that checks out. But just to make sure I didn’t make a mistake in setting up the equation, let me rephrase the question. It’s asking, ”What fraction of 1/2 is 1/7?” So, it’s like saying 1/7 is what portion of 1/2? That portion is x. Another way to think about it is: if 1/2 is the whole, then 1/7 is some fraction of that whole. So, x = (1/7) / (1/2). Dividing by a fraction is the same as multiplying by its reciprocal, so x = (1/7) \* (2/1) = 2/7. Yes, that makes sense. So, the fraction is 2/7.

**Chosen** y+**(296 tokens).**

I think that’s the correct answer. Just to recap, the steps are: 1. Set up the equation: x \* (1/2) = 1/7. 2. Solve for x by multiplying both sides by 2: x = (1/7) \* 2 = 2/7. 3. Verify by plugging back in: (2/7) \* (1/2) = 1/7. Everything seems to add up, so I’m confident the answer is 2/7.

\*\*Final Answer\*\* The fraction is2

7. \</think\>

To determine what fraction of1

2is 1

7, we set up the equation:

To solve for x, we multiply both sides by the reciprocal of1

This simplifies to:

We verify this by checking that2

7× 1

2= 1

Thus, the fraction is2

7.

**Rejected** y−**(1,247 tokens, pair gap 951).**

![Equation 28](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-28.png)

2, which is 2:

![Equation 29](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-29.png)

![Equation 30](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-30.png)

7, which is correct.

Wait, let me try another approach just to be thorough. Let’s use fractions in words. If I have half of something, and I want to find out how much 1/7 is of that half, I can set up a proportion. Let me denote the unknown fraction as x. So, x of 1/2 is 1/7. So, x \* (1/2) = 1/7. Solving for x, as before, gives me x = (1/7) / (1/2) = (1/7) \* (2/1) = 2/7. Alternatively, if I visualize this, imagine a pizza cut into 2 equal slices. Each slice is 1/2 of the pizza. Now, if I take 1/7 of a slice, how much of the whole pizza is that? It would be 1/7 of 1/2, which is 1/14 of the whole pizza. But wait, that seems different. Wait, hold on. If I have 1/2 of a pizza, and I take 1/7 of that, it’s 1/7 \* 1/2 = 1/14 of the whole pizza. But the question isn’t asking for that. The question is, what fraction of the 1/2 is the 1/7. So, actually, it’s like, if I have 1/2, and 1/7 is some part of that 1/2. So, it’s like, 1/7 divided by 1/2, which is 2/7, as we had before. I think my confusion came from misinterpreting the visualization. So, the key is, it’s not 1/7 of the whole pizza, but rather 1/7 is what fraction of the half. So, it’s 1/7 divided by 1/2, which is 2/7. So, 1/7 is 2/7 of 1/2. Another way to think about it is using ratios. If I have two numbers, a and b, and I want to find what fraction a is of b, it’s a/b. So, in this case, a is 1/7 and b is 1/2. So, the fraction is (1/7)/(1/2) = 2/7. Let me think of another way to confirm. If I have 1/2, and I want to know how many times 1/7 fits into it, it’s like dividing 1/2 by 1/7. So, that would be (1/2) / (1/7) = 7/2 = 3.5. But that’s not directly helpful because the question isn’t asking how many times 1/7 fits into 1/2, but rather what fraction of 1/2 is 1/7.

Wait, so if I have 1/2 and 1/7 is a fraction of that, then it’s 1/7 divided by 1/2, which is 2/7. So, 1/7 is 2/7 of 1/2. Alternatively, using decimal equivalents might help. Let me convert the fractions to decimals. 1/2 is 0.5, and 1/7 is approximately 0.142857. So, what fraction of 0.5 is 0.142857? So, 0.142857 divided by 0.5 is approximately 0.285714, which is roughly 2/7, since 2 divided by 7 is approximately 0.285714. So, that aligns with our earlier result. Okay, so all these methods point to the same answer: 2/7. Just to recap, the steps are: 1. Let the unknown fraction be x. 2. Set up the equation: x \* (1/2) = 1/7. 3. Solve for x by multiplying both sides by the reciprocal of 1/2, which is 2. 4. x = (1/7) \* 2 = 2/7. 5. Verify by plugging back into the original equation: (2/7) \* (1/2) = 1/7, which is correct. 6. Cross-checked using different methods: visualizing, ratios, decimal conversion—all confirm that 2/7 is the correct answer. So, after going through multiple approaches and verifying each step, I feel confident that the fraction we’re looking for is 2/7.

\*\*Final Answer\*\* The fraction is2

7. \</think\>

To determine what fraction of1

2is 1

7, we set up the equation where x is the unknown fraction:

![Equation 31](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-31.png)

To solve for x, we multiply both sides by the reciprocal of1

![Equation 32](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-32.png)

This simplifies to:

![Equation 33](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-33.png)

We verify this by checking that2

7multiplied by 1

![Equation 34](assets/think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103/eq-34.png)

Thus, the fraction is2

7.

2, which is 2:

2equals 1

7:

The rejected suffix re-derives the same result through a proportion, a pizza-slice visualization with a detour caused by a misinterpretation, a ratio argument, a dead-end attempt to count how many times the quantity fits, and a decimal-conversion check. It then closes with a step-by-step recap, adding four redundant derivations after the answer had already been verified in the prefix. LoCo anchors the preference at the state where the existing solution is already sufficient.

## Footnotes

2or 1.5. So, the next term in the quotient is3

2as 1.5, but in fraction form, it’s probably better to leave it as3
