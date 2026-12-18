---
title: "TWMI-Bench: Benchmarking Active Visual Agents across Multiple Images"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.13699"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:18:12+00:00"
tags: []
---

# TWMI-Bench: Benchmarking Active Visual Agents across Multiple Images

_Original: https://arxiv.org/pdf/2612.13699_

**Xiaoyu Liu**1,2,3**, Yongdong Luo**3,4**, Yuhao Chen**3**, YiFan Zhang**5**, Minghua Wu**4, **Xiawu Zheng**4**, Yibo Hu**3**, Meiguang Jin**3**, Chaoyou Fu**1,2†

1State Key Laboratory for Novel Software Technology, Nanjing University, Nanjing 210023, China 2School of Intelligence Science and Technology, Nanjing University, Suzhou 215163, China 3Taobao & Tmall Group of Alibaba 4Xiamen University 5Institute of Automation, Chinese Academy of Sciences xiaoyu.liu@smail.nju.edu.cn, cyfu@nju.edu.cn

## Abstract

Multimodal large language models are evolving from passive visual perceivers into active visual agents that transform images with tools or code, a paradigm known as Think-with- Images (TWI). However, existing evaluations largely center on a single focal image, use small fixed tool inventories, and provide rigid process supervision, leaving coordinated visual operations across images largely untested. We introduce TWMI-Bench, a benchmark for Think-with-Multiple-Images (TWMI). It contains 1,349 human-verified tasks across eight capability categories, stratified by three difficulty levels and strong versus weak inter-image dependencies. We evaluate ten representative MLLMs under four protocols: Direct, Tool, Tool Search, and Code. The tool-based protocols expose 61 single- and multi-image visual tools. Beyond final-answer accuracy, our flexible process-level evaluation measures trajectory intent, step correctness, and tool-use efficiency while accommodating equivalent operations and valid execution orders. Results reveal a substantial capability gap: the strongest model reaches only 62.86% accuracy, while specialized TWI models remain below 29%. Tool access is not uniformly beneficial, improving GPT-5.4 Thinking by 11.16 percentage points but reducing Thyme by 4.92 points. Moreover, most models severely underuse multi-image tools relative to expert trajectories, and higher-quality trajectories consistently

align with better final-answer accuracy. Together, these findings show that effective TWMI depends not on tool access alone, but on an agent’s ability to select and coordinate appropriate visual operations across images. Code is available at https://github.com/lxysl/TWMI-Bench.

## 1 Introduction

Recent advances in multimodal large language models (MLLMs) have extended visual question answering from basic perception to knowledge-intensive, expert-level reasoning (Fu et al. 2025; Yue et al. 2024; Guo et al. 2026). Yet their visual interface remains largely passive: high-resolution inputs are compressed into finite visual-token budgets and observed only once, so small text, distant objects, and subtle pixel-level differences can be lost (Wu and Xie 2024). *Think-* *with-Images* (TWI) offers an active alternative by treating images as an operable reasoning workspace (Gupta and Kembhavi 2023; Surís, Menon, and Vondrick 2023; Yang et al.

†Corresponding author.

2023; Hu et al. 2024; Zheng et al. 2025; Su et al. 2025a,b; Hou et al. 2025; Gao et al. 2024). Instead of accepting the initial view as final, a model uses tools or code to transform and re-examine visual evidence throughout reasoning. This shift turns MLLMs from passive perceivers into active visual agents and raises a broader question: can they coordinate such operations when the evidence needed for an answer is distributed across multiple images? Existing benchmarks, however, leave three aspects of this setting untested (Table 1). **(i)** Most TWI evaluations center on manipulating a single focal image (Wu and Xie 2024; Li et al. 2025a; Guo et al. 2025; Zhu et al. 2026; Wei et al. 2026). Multi-image benchmarks such as BLINK, MileBench, Muir- Bench, and MMIU assess passive cross-image understanding (Fu et al. 2024; Song et al. 2024; Wang et al. 2025a; Meng et al. 2025), while agentic benchmarks that admit multiple images, such as GTA, Agent-X, and AgentVista (Wang et al. 2024; Ashraf et al. 2025; Su et al. 2026), treat them as loosely related context, rather than controlling operational dependencies between images. As a result, the ability to let evidence recovered from one image determine how another is processed remains untested. We term this setting *Think-with-Multiple-* *Images* (TWMI); Figure 1 shows examples that require coordinated operations across images. **(ii)** Existing benchmarks either subsume image manipulation under general-purpose code or expose small, fixed tool inventories, leaving the ability to retrieve an appropriate operation from a large library largely unevaluated, despite tool retrieval being a known bottleneck (Shi et al. 2025; Huang et al. 2025). **(iii)** Process-level evaluation is typically anchored to a single reference trajectory or checklist (Ashraf et al. 2025; Wei et al. 2026; Zhu et al. 2026; Li et al. 2025b; Zhang et al. 2026). Such supervision cannot fully accommodate equivalent tools or valid variations in image and operation order, and may therefore penalize different but equally valid solutions. Together, these gaps call for evaluating inter-image dependencies, large-scale tool selection, and multiple valid trajectories. To meet these requirements, we introduce TWMI-Bench (Figure 1), a benchmark of 1,349 human-verified multi-image tasks spanning eight capability categories and three difficulty levels. Each task is further labeled with either a strong inter-image dependency, requiring joint or ordered operations across images, or a weak dependency, permitting

**Exp1. Template Search**

**Question:** Find the row of Img 1 in Img 2 (1-index). **Ground Truth Answer:** 5 **Reference Trace:** Rotate, Multi-Templ-Match **Note:** *Use template matching after rotation.*

Rotate Multi-Templ-Match Answer

**Exp2. Shape & Color**

**Question:** Do the two center circles have the same size? **Ground Truth Answer:** No. **Reference Trace:** Crop, Multi-Absdiff **Note:** *Judge only the central circle’s residual area or diameter.*

![Figure 1](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/figure-01.png)

*Figure 1: Overview of TWMI-Bench. The left panel shows examples with strong inter-image dependencies, for which the model must invoke multi-image tools to answer accurately. The middle and right panels summarize benchmark and tool statistics.*

![Table 1](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/table-01.png)

*Table 1: Comparison with representative multimodal-agent and TWI benchmarks. ✓: supported; ◦: partially supported; ✗: not supported or not a central evaluation dimension.*

independent processing before aggregation. Its hybrid construction pipeline combines curated collection, controlled reversible perturbations that necessitate visual processing, and rule-based generation with exact labels. We evaluate ten MLLMs under Direct, Tool, Tool Search, and Code protocols, with 61 single- and multi-image visual tools available to the tool-based protocols. Each task also includes an expert reference trajectory and flexible annotations describing alternative valid solutions. Alongside final-answer accuracy, an MLLM judge measures trajectory intent, step correctness, and efficiency through the Intent Score (IS), Step Correctness Score (SCS), and Step Efficiency Score (SES). Our evaluation reveals a substantial capability gap. The strongest system reaches only 62.86% accuracy, while the TWI specialists Thyme and DeepEyesV2 (Zhang et al. 2025a; Hong et al. 2025) remain below 29%. Tool access helps only when a model can orchestrate it effectively: it benefits the strongest model but harms Thyme, and most models make fewer than 100 multi-image tool calls compared with 888 in expert trajectories. Moreover, trajectory quality is strongly correlated with final-answer accuracy. Selecting and coordinating the right operations, rather than merely exposing more tools, is therefore central to effective TWMI. Our contributions are summarized as follows:

- To the best of our knowledge, we introduce the first benchmark dedicated to TWMI, comprising 1,349 humanverified tasks with controlled inter-image dependencies and fine-grained diagnostic axes.

- We develop a four-protocol evaluation framework over 61 visual tools, together with flexible trajectory metrics that recognize alternative valid solutions and are validated against human judgments and task success.

- Our systematic evaluation shows that tool access alone is insufficient: current models severely underuse multi-image operations and benefit most from coherent visualprocessing trajectories.

## 2 Benchmark Construction

TWMI-Bench is built through a hybrid pipeline designed to ensure genuine inter-image dependencies, broad capability coverage, and reliable labels. It combines (i) **curated** **collection** from existing datasets and the open web, (ii) **con-** **trolled perturbation** using reversible visual transforms that necessitate image processing, and (iii) **rule-based proce-** **dural generation** that produces images together with exact ground-truth labels.

### 2.1 Data Collection

Our image sources fall into two complementary categories. The first is **curated sourcing** from open-source datasets and the Internet, targeting imagery that naturally demands multi-image visual tool use: high-resolution or degraded real-world scenes and structured content such as charts, mathematical diagrams, and dense counting images. All collected images undergo a quality filtering stage in which annotators assess visual clarity, suitability for multi-image task formulation, and absence of problematic content. For existing multi-image sources, we use them directly or re-partition them into separate inputs; for certain single-image sources, we apply targeted transformations such as splitting a composite image into its constituent panels, adjusting brightness or contrast, and applying geometric transforms to make visual processing necessary. The second is **programmatic generation** for task categories whose structured nature lends itself to automated construction. We employ rule-based algorithms to generate images and labels simultaneously: including mazes, spot-the-difference, and template search tasks. This strategy contributes approximately 30% of the instances, providing exact labels while enabling fine-grained difficulty control through parameters such as maze size and noise intensity.

### 2.2 Annotation Process

To achieve both high annotation quality and sufficient scale, we adopt a tripartite annotation strategy matched to the structural characteristics of each task type. For source images that come with existing structured labels (e.g., bounding boxes and counts), we employ LLMs to compose cross-image questions from the labels; after which annotators verify and refine the resulting VQAs. For unlabeled sources or cases requiring harder or newly constructed questions to mitigate data contamination, expert annotators construct VQA pairs from scratch. For programmatically generated data, VQA pairs are constructed directly from the rule-based templates, converting structured answers into natural-language questions. Three graduate-level researchers and three dedicated annotators perform construction and verification, with the researchers handling complex high-dependency cases and reviewing model-assisted annotations. Every instance is independently checked by a second annotator for answer correctness, question unambiguity, and genuine inter-image dependency; disagreements are resolved by majority consensus among the researchers.

### 2.3 Task Taxonomy

We organize TWMI-Bench along three complementary dimensions to enable fine-grained diagnostic analysis. The first dimension is **capability category**, comprising 34 subcategories grouped into eight top-level categories: *Focusing*, *Anti-Interference*, *Counting*, *Shape & Color*, *Chart*, *OCR*, *Template Search*, and *Math & Logic*. Each targets a distinct visual reasoning capability that benefits from or requires active visual operations in multi-image settings; detailed definitions and data sources are provided in Supplementary Section B. The second dimension is **inter-image dependency** **type**, which characterizes how visual evidence and opera-

tions must be coordinated across the input images. Strongdependency tasks require joint multi-image operations, such as pixel-level subtraction, stitching, or template matching, or require images to be processed in a task-dependent order. Weak-dependency tasks allow each image to be processed independently before the extracted evidence is aggregated through reasoning. This distinction directly probes whether models can coordinate cross-image operations. The third dimension is **difficulty level**. Experts assign each instance an Easy, Medium, or Hard label through a composite assessment of the number and complexity of required visual operations, the subtlety of the evidence, the complexity of cross-image reasoning, and the resolution and degradation of the inputs. All difficulty labels are cross-validated during annotation.

### 2.4 Dataset Statistics

As summarized in Figure 1, TWMI-Bench spans eight capability categories and 34 subcategories, with a near-even strong/weak dependency split; Medium and Hard tasks account for 80.36% of the benchmark. The tasks draw on 4,123 images, with 2–12 images per instance and resolutions up to 8775 × 7680. Reference trajectories span 1–15 steps; 70.1% contain two to five steps, with a long tail of eight or more, indicating non-trivial multi-step visual processing.

3 **Experiments** **Evaluated Models.** We evaluate ten representative MLLMs: six proprietary general-purpose models (GPT-5.4 Thinking, GPT-5.4, o4-mini, Gemini 3.1 Pro, Gemini 3.1 Flash-Lite, and Qwen3.6-Plus), two open-weight general-purpose models (Qwen3.5-397B-A17B and Kimi K2.5), and two opensource TWI specialists (Thyme and DeepEyesV2). Together, they cover diverse levels of reasoning ability, openness, and specialization for visual tool use. **Evaluation Protocols.** Each model is evaluated under four protocols. **Direct** answers from the original images without tools; **Tool** requires calls from the full visual-tool library; **Tool Search** initially exposes ten common tools and a search function for retrieving and invoking tools from the remaining library; and **Code** generates and executes image-processing programs before answering. The tool inventory is summarized in Figure 1 and detailed in Supplementary Section F. Tool-capable models receive equivalent tool descriptions via tool-use schema or system prompts, while code is executed in a sandbox with standardized image input and output. **Evaluation Metrics.** Our primary metric is final answer accuracy, assessed with an LLM-as-a-Judge protocol. It remains the principal basis for comparing models and protocols, while process-level metrics serve as diagnostic measures of whether a model follows a purposeful visualprocessing strategy. Reliably scoring such trajectories, however, is inherently difficult. Equivalent tools may produce the same transformation (e.g., crop and zoom-in), independent operations may be reordered, and different tool combinations or task decompositions may all yield valid solutions. Such flexibility is especially common in TWMI, where image and operation

### 3.1 Experimental Setup

## Anti- Shape Template

**Math** **Model** **Protocol** **Focusing** **InterferenceCounting** **Chart** **OCR** **Overall** **& Color** **Search** **& Logic**

*Closed-Source General-Purpose Models*

Direct 34.88 40.98 56.09 46.30 54.43 46.15 35.62 70.49 51.08 Tool 62.38 66.05 53.85 55.04 71.62 62.24 **51.74** **51.64** **74.90** Tool Search 47.65 50.82 50.63 73.96 **64.42** **66.67** **58.46** **83.78** **62.86** 56.43

**GPT-5.4 Thinking**

![Table 2](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/table-02.png)

38.18 **38.55** 37.88 34.69

52.56 **57.61** 55.89 57.09

38.54 38.57 38.83 **41.59**

40.26 **43.92** 42.40 38.08

52.00 53.15 51.67 **57.04**

51.45 52.23 51.30 **53.41**

47.80 49.26 48.83 **50.37**

27.28 22.36 28.07 **28.52**

26.46 27.13 27.62 **28.97**

*Table 2: Accuracy (%) of all models across the eight task dimensions and overall, under four protocols.*

order may depend on inter-image relations. A rigid metric that matches each trajectory against a single fixed reference would therefore penalize many equally valid solutions, which motivates a flexible, judgment-based evaluation that tolerates such alternatives. To support this evaluation, each VQA instance includes an expert reference trajectory, the intent of each reference call, and trajectory-level annotations describing the overall rationale, equivalent tools, optional operations, and permissible image or tool reorderings. For ordinary VQA instances, we first query GPT-5.4 Thinking and Gemini 3.1 Pro and then have research annotators adjust and confirm each trajectory against its actual execution, whereas for procedurally gener-

ated or controlled-noise instances, references are instantiated from templates. These annotations let the judge distinguish harmless deviations from incorrect strategies. We report three trajectory metrics. **Intent Score (IS)** evaluates the trajectory as a whole. Given the question, gold answer, reference trajectory, flexibility annotations, and, for tool-based protocols, a simplified tool catalog, the MLLM judge assigns a score from 0 to 3 according to the reasonableness of the model’s intended strategy. **Step Correctness** **Score (SCS)** evaluates execution locally. For each tool call or code block, the judge examines the operation, arguments, input and output images, question, gold answer, and full trajectory, and assigns a binary judgment indicating whether the

step fulfills its intended purpose; averaging these judgments yields the trajectory-level SCS. **Step Efficiency Score (SES)** captures how economically a model reaches its answer and is simply the number of steps it takes. IS and SCS are judgeassessed, whereas SES is counted directly; all metrics are averaged over instances. For Tool and Tool Search, the judge additionally receives simplified descriptions of the available tools, whereas Code uses free-form programs without pre-defined tool descriptions. IS and SCS are therefore comparable within, but not across, these protocol families. Formal definitions and complete judge inputs are provided in Supplementary Section D, and the trajectory judge is validated against human annotations in Supplementary Section E. **Validity Checks.** Before interpreting the process metrics, we verify both task and judge validity. Removing all images reduces Qwen3.5-397B-A17B’s accuracy to 2.9%, indicating little opportunity to exploit textual shortcuts. On 300 expert-annotated trajectories, the Qwen3.5-397B-A17B judge achieves the strongest IS agreement and the highest trajectory-level SCS correlation with humans (r = 0.832), while remaining comparable to Gemini 3.1 Pro and GPT- 5.4 Thinking at the step level. Full protocols and agreement statistics are provided in Supplementary Section E.

### 3.2 Main Results

Table 2 shows that TWMI-Bench remains far from saturated: GPT-5.4 Thinking achieves the best accuracy of 62.86% under Tool Search, while both TWI-specialized models remain below 29%. Tool access is beneficial only selectively. It improves GPT-5.4 Thinking and Gemini 3.1 Pro by 11.16 and 5.05 percentage points, respectively, but offers little benefit to several other systems and lowers Thyme by 4.92 points. Code is broadly competitive with explicit tool calling and yields the best overall result for each of Qwen3.6-Plus, Qwen3.5- 397B-A17B, and Kimi K2.5. These uneven gains show that tool access alone is insufficient and motivate a closer examination of when tools help and how models use them.

### 3.3 Fine-grained Results

Performance varies substantially across task categories (Table 2). Tools help most when precise visual operations are central, especially in Template Search and Shape & Color, while providing smaller gains on the more semantically oriented Chart and OCR tasks. The clearest example is GPT- 5.4 Thinking on Template Search, where accuracy rises from 35.62% under Direct to 83.78% under Tool Search, illustrating the value of retrieving task-appropriate operations. Table 3 shows that accuracy also decreases consistently from Easy to Hard. For most model–protocol pairs, weakdependency tasks are easier than strong-dependency tasks because the latter require joint or ordered processing across images rather than independent perception followed by aggregation. GPT-5.4 Thinking is a notable exception: under Tool, it performs better on strong- than weak-dependency tasks (66.45% versus 58.36%), suggesting that sufficiently capable agents can exploit explicit cross-image operations. Together, these results identify coordinated multi-image manipulation as a central source of difficulty in TWMI.

## Difficulty Dependency Model

## Protocol

## Easy Med. Hard Strong Weak

*Closed-Source General-Purpose Models*

Direct 50.78 39.10 50.44 **70.92** **51.80** Tool 62.88 50.50 58.36 **78.99** **66.45** Tool Search 63.55 50.37 60.03 **80.62** **65.93**

**GPT-5.4** **Thinking**

![Table 3](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/table-03.png)

*Table 3: Accuracy (%) by difficulty and inter-image dependency under four protocols.*

### 3.4 Trajectory Evaluation

The trajectory metrics in Table 4 provide a diagnostic account of the uneven benefits of tool access. GPT-5.4 Thinking achieves the strongest intent and step-correctness scores, the Qwen and Kimi models occupy a middle tier, and the TWI specialists remain weakest. GPT-5.4 presents an instructive contrast: its relatively high SCS but low IS indicates that individual calls can be executed correctly even when the over-all strategy is incomplete, separating local execution from global planning. SES provides a complementary view: more calls do

![Figure 2](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/figure-02.png)

*Figure 2: Per-tool call counts for models and human references under the Tool protocol. Blue and red denote single- and multi-image tools; darker cells indicate more calls. Tools are ordered by reference frequency.*

![Table 4](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/table-04.png)

*Table 4: Tool-call trajectory quality under three protocols: IS (0–3), SCS (0–1), and SES.*

not necessarily yield better results. Gemini 3.1 Flash-Lite makes the most calls, especially under Tool Search, without corresponding accuracy gains, whereas GPT-5.4 Thinking achieves the strongest performance with a moderate number of well-targeted operations. Tool Search also often increases call counts because retrieval introduces additional overhead.

Overall, purposeful planning and faithful execution matter more than call volume. Call quality alone, however, does not reveal whether models select operations suited to cross-image relations. Tool selection reveals a second bottleneck (Figure 2). Expert trajectories span diverse single- and multi-image operations, whereas models concentrate on a few generic singleimage tools. Although GPT-5.4 Thinking and Kimi K2.5 use a broader multi-image repertoire than other systems, all models fall far short of experts: the reference trajectories contain 888 multi-image calls, while most models make fewer than 100. Current models therefore struggle not only to execute tools effectively, but also to translate cross-image relations into appropriate visual operations.

4 **Analysis and Discussion** The model rankings further separate perception from tool orchestration. Gemini 3.1 Pro slightly leads GPT-5.4 Thinking under Direct (52.56% versus 51.08%) but is overtaken under Tool (57.61% versus 62.24%), with the gap widening further under Tool Search. Together with GPT-5.4 Thinking’s stronger trajectory scores, this reversal shows that perceptual strength alone does not guarantee effective tool planning and execution. We next ask whether the trajectory metrics predict task success. The composite score, obtained by averaging normalized IS and SCS, correlates strongly with final-answer accuracy across Tool, Tool Search, and Code (r = 0.877– 0.937, all p \< 0.001, Figure 3a). IS is more predictive under the tool-based protocols, whereas SCS is slightly more pre-dictive under Code, suggesting that different action spaces shift the relative importance of planning and execution. The within-bin analysis reinforces this relationship (Figure 3b). Under Tool, access is harmful when IS is 0 (−3.4 points relative to Direct) but becomes increasingly beneficial as intent improves, reaching +10.2 points at IS 3; SCS exhibits the same monotonic pattern. Tool access therefore improves accuracy only when a model can both select a plausible visual strategy and execute it faithfully. Taken together, the strong correlation between trajectory scores and accuracy both validates our trajectory-scoring scheme and shows that high-quality visual processing, whether through tool calls or

### 4.1 Conditions for Effective Tool Use

![Figure 3](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/figure-03.png)

*Figure 3: Trajectory quality and final-answer accuracy. (a) Model-level correlations with ordinary least-squares fits and 95% confidence intervals. (b) Protocol and Direct accuracy across IS and SCS bins; bold lines aggregate all models.*

![Figure 4](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/figure-04.png)

*Figure 4: Distribution of dominant error types among incorrect trajectories for each model under the Tool protocol.*

code execution, is central to arriving at correct answers under the Think-with-image paradigm.

### 4.2 Tool-Orchestration Failure Modes

Figure 4 categorizes all incorrect trajectories under the Tool protocol by their dominant error using complete interaction histories and intermediate visual outputs. Unfaithful tool

use is the largest error source for high-performing generalpurpose models, whereas GPT-5.4 and o4-mini more often make perfunctory calls. This latter pattern is even stronger for Thyme and DeepEyesV2, with Thyme also exhibiting frequent overthinking collapse. Errors attributable to the toolcalling interface itself are rare. Overall, failures arise primarily from forming and faithfully carrying out a task-directed visual-processing strategy rather than from the mechanics of issuing tool calls.

## 5 Conclusion

We introduced TWMI-Bench, to our knowledge the first benchmark dedicated to active visual reasoning across multiple images. Its 1,349 human-verified tasks pair explicit inter-image dependencies, four evaluation protocols over 61 visual tools, and flexible trajectory evaluation. Experiments show that tool access helps only when models can form purposeful plans, execute them faithfully, and select operations that reflect cross-image relations; current systems remain particularly weak at using dedicated multi-image tools. By separating perception, planning, and execution failures, TWMI-Bench motivates better cross-image planning, taskaware tool selection, and more faithful use of transformed visual evidence. Future work should expand the benchmark toward broader models and tools, multiple expert trajectories, and temporal, interactive, and open-ended settings.

## Acknowledgments

This work is funded by Fundamental and Interdisciplinary Disciplines Breakthrough Plan of the Ministry of Education of China (JYB2025XDXM902), National Natural Science Foundation of China (Grant No. 62506158 and No. 62441234), Basic Research Program of Jiangsu (BK20251183).

## References

Ashraf, T.; Saqib, A.; Ghani, H.; AlMahri, M.; Li, Y.; Ah-

san, N.; Nawaz, U.; Lahoud, J.; Cholakkal, H.; Shah, M.;

et al. 2025. Agent-X: Evaluating Deep Multimodal Rea-

soning in Vision-Centric Agentic Tasks. *arXiv preprint*

*arXiv:2505.24876*.

Cao, X.; Zhou, T.; Ma, Y.; Ye, W.; Cui, C.; Tang, K.;

Cao, Z.; Liang, K.; Wang, Z.; Rehg, J. M.; and Zheng,

C. 2024. MAPLM: A Real-World Large-Scale Vision-

Language Benchmark for Map and Traffic Scene Understand-

ing. In *CVPR*.

Chen, H.; Chen, X.; Wu, C.; Zheng, Z.; Pan, J.; and Fu,

X. 2026. Towards Ultra-High-Definition Image Deraining:

A Benchmark and an Efficient Method. *IEEE Transactions*

*on Multimedia*.

Dang, Y.; Zhu, M.; Wang, D.; Zhang, Y.; Yang, J.; Fan, Q.;

Yang, Y.; Li, W.; Miao, F.; and Gao, Y. 2025. A Benchmark

for Ultra-High-Resolution Remote Sensing MLLMs. *arXiv*

*preprint arXiv:2512.17319*.

Du, Y.; Chen, P.; Ying, X.; and Chen, Z. 2025. DocPTBench:

Benchmarking End-to-End Photographed Document Parsing

and Translation. *arXiv preprint arXiv:2511.18434*.

Feng, Y.; Xu, Z.; Jiang, F.; Li, Y.; Ramasubramanian, B.;

Niu, L.; Lin, B. Y.; and Poovendran, R. 2025. VisualSphinx:

Large-Scale Synthetic Vision Logic Puzzles for RL. *arXiv*

*preprint arXiv:2505.23977*.

Fu, C.; Chen, P.; Shen, Y.; Qin, Y.; Zhang, M.; Lin, X.;

Yang, J.; Zheng, X.; Li, K.; Sun, X.; et al. 2025. MME:

A Comprehensive Evaluation Benchmark for Multimodal

Large Language Models. In *NeurIPS*.

Fu, X.; Hu, Y.; Li, B.; Feng, Y.; Wang, H.; Lin, X.; Roth,

D.; Smith, N. A.; Ma, W.-C.; and Krishna, R. 2024. BLINK:

Multimodal Large Language Models Can See but Not Per-

ceive. In *ECCV*.

Gao, Z.; Du, Y.; Zhang, X.; Ma, X.; Han, W.; Zhu, S.-C.; and

Li, Q. 2024. CLOVA: A Closed-LOop Visual Assistant with

Tool Usage and Update. In *CVPR*.

Guo, X.; Tyagi, U.; Gosai, A.; Vergara, P.; Park, J.; Montoya,

E. G. H.; Zhang, C. B. C.; Hu, B.; He, Y.; Liu, B.; et al.

2025. Beyond Seeing: Evaluating Multimodal LLMs on

Tool-Enabled Image Perception, Transformation, and Rea-

soning. *arXiv preprint arXiv:2510.12712*.

Guo, Y.; Wu, Y.; Duan, H.; Ding, G.; and Han, J.

2026. PhaseLoRA: Control-Regime-Conditioned Low-Rank

Adaptation for Continuous-Action Vision-Language-Action

Policies. *arXiv preprint arXiv:2608.15285*.

Gupta, T.; and Kembhavi, A. 2023. Visual Programming:

Compositional Visual Reasoning without Training. In *CVPR*.

Hong, J.; Zhao, C.; Zhu, C.; Lu, W.; Xu, G.; and Yu, X.

2025. DeepEyesV2: Toward Agentic Multimodal Model.

*arXiv preprint arXiv:2511.05271*.

Hou, X.; Xu, S.; Biyani, M.; Li, M.; Liu, J.; Hollon, T. C.;

and Wang, B. 2025. CodeV: Code with Images for Faithful

Visual Reasoning via Tool-Aware Policy Optimization. *arXiv*

*preprint arXiv:2511.19661*.

Hu, Y.; Shi, W.; Fu, X.; Roth, D.; Ostendorf, M.; Zettlemoyer,

L.; Smith, N. A.; and Krishna, R. 2024. Visual Sketchpad:

Sketching as a Visual Chain of Thought for Multimodal Lan-

guage Models. In *NeurIPS*.

Huang, Z.; Ji, Y.; Rajan, A. S.; Cai, Z.; Xiao, W.; Wang, H.;

Hu, J.; and Lee, Y. J. 2025. VisualToolAgent (VisTA): A Re-

inforcement Learning Framework for Visual Tool Selection.

*arXiv preprint arXiv:2505.20289*.

Li, K.; Vosselman, G.; and Yang, M. Y. 2024. HRVQA: A

Visual Question Answering Benchmark for High-Resolution

Aerial Images. *ISPRS Journal of Photogrammetry and Re-*

*mote Sensing*.

Li, M.; Zhong, J.; Zhao, S.; Zhang, H.; Lin, S.; Lai, Y.;

Wei, C.; Psounis, K.; and Zhang, K. 2025a. TIR-Bench:

A Comprehensive Benchmark for Agentic Thinking-with-

Images Reasoning. *arXiv preprint arXiv:2511.01833*.

Li, S.; Bu, X.; Wang, W.; Liu, J.; Dong, J.; He, H.; Lu, H.;

Zhang, H.; Jing, C.; Li, Z.; et al. 2025b. MM-BrowseComp:

A Comprehensive Benchmark for Multimodal Browsing

Agents. *arXiv preprint arXiv:2508.13186*.

Ma, Y.; Zang, Y.; Chen, L.; Chen, M.; Jiao, Y.; Li, X.; Lu, X.;

Liu, Z.; Ma, Y.; Dong, X.; Zhang, P.; Pan, L.; Jiang, Y.-G.;

Wang, J.; Cao, Y.; and Sun, A. 2024. MMLongBench-Doc:

Benchmarking Long-context Document Understanding with

Visualizations. In *NeurIPS*.

Ma, Z.; Chen, Y.; Zhang, Z.; Qi, Z.; Yuan, C.; Zhu, S.;

Zhuo, C.; Li, B.; Liu, Y.; Li, Z.; Shan, Y.; and Hu, W. 2025.

VisionMath: Vision-Form Mathematical Problem-Solving.

In *ICCV*.

Meng, F.; Wang, J.; Li, C.; Lu, Q.; Tian, H.; Yang, T.; Liao,

J.; Zhu, X.; Dai, J.; Qiao, Y.; et al. 2025. MMIU: Mul-

timodal Multi-image Understanding for Evaluating Large

Vision-Language Models. In *ICLR*.

Mondal, A.; Nag, S.; Zhu, X.; and Dutta, A. 2025.

OmniCount: Multi-label Object Counting with Semantic-

Geometric Priors. In *AAAI*.

Shi, Z.; Wang, Y.; Yan, L.; Ren, P.; Wang, S.; Yin, D.; and

Ren, Z. 2025. Retrieval Models Aren’t Tool-Savvy: Bench-

marking Tool Retrieval for Large Language Models. In *Find-*

*ings of ACL*.

Song, D.; Chen, S.; Chen, G. H.; Yu, F.; Wan, X.; and Wang,

B. 2024. MileBench: Benchmarking MLLMs in Long Con-

text. *arXiv preprint arXiv:2404.18532*.

Song, Y.; Ou, T.; Kong, Y.; Li, Z.; Neubig, G.; and Yue,

X. 2025. VisualPuzzles: Decoupling Multimodal Reason-

ing Evaluation from Domain Knowledge. *arXiv preprint*

*arXiv:2504.10342*.

Su, Z.; Gao, J.; Guo, H.; Liu, Z.; Zhang, L.; Geng, X.; Huang,

S.; Xia, P.; Jiang, G.; Wang, C.; et al. 2026. AgentVista:

Evaluating Multimodal Agents in Ultra-Challenging Realis-

tic Visual Scenarios. *arXiv preprint arXiv:2602.23166*.

Su, Z.; Li, L.; Song, M.; Hao, Y.; Yang, Z.; Zhang, J.; Chen,

G.; Gu, J.; Li, J.; Qu, X.; et al. 2025a. OpenThinkIMG:

Learning to Think with Images via Visual Tool Reinforce-

ment Learning. *arXiv preprint arXiv:2505.08617*.

Su, Z.; Xia, P.; Guo, H.; Liu, Z.; Ma, Y.; Qu, X.; Liu, J.; Li, Y.;

Zeng, K.; Yang, Z.; et al. 2025b. Thinking with Images for

Multimodal Reasoning: Foundations, Methods, and Future

Frontiers. *arXiv preprint arXiv:2506.23918*.

Surís, D.; Menon, S.; and Vondrick, C. 2023. ViperGPT: Vi-

sual Inference via Python Execution for Reasoning. In *ICCV*.

Toh, V. Y. H.; Chia, Y. K.; Ghosal, D.; and Poria, S. 2025.

The Jumping Reasoning Curve? Tracking the Evolution of

Reasoning Performance in GPT-\[n\] and o-\[n\] Models on

Multimodal Puzzles. *arXiv preprint arXiv:2502.01081*.

UniDataPro. 2025. Road Traffic in Serbia, Videos and Images

Dataset. Hugging Face dataset. Accessed July 31, 2026.

Wang, F.; Fu, X.; Huang, J. Y.; Li, Z.; Liu, Q.; Liu, X.; Ma,

M. D.; Xu, N.; Zhou, W.; Zhang, K.; et al. 2025a. MuirBench:

A Comprehensive Benchmark for Robust Multi-image Un-

derstanding. In *ICLR*.

Wang, J.; Ma, Z.; Li, Y.; Zhang, S.; Chen, C.; Chen, K.; and

Le, X. 2024. GTA: A Benchmark for General Tool Agents.

In *NeurIPS*.

Wang, T.; Zhang, K.; Shen, T.; Luo, W.; Stenger, B.; and

Lu, T. 2023. Ultra-High-Definition Low-Light Image En-

hancement: A Benchmark and Transformer-Based Method.

In *AAAI*.

Wang, W.; Ding, L.; Zeng, M.; Zhou, X.; Shen, L.; Luo, Y.;

Yu, W.; and Tao, D. 2025b. Divide, Conquer and Combine:

A Training-Free Framework for High-Resolution Image Per-

ception in Multimodal Large Language Models. In *AAAI*.

Wei, Q.; Yang, Y.; Wang, S.; Chen, J.; Wang, B.; Wang,

J.; Chen, S.; Li, Z.; Shi, Y.; Tang, Y.; et al. 2026. Agentic-

MME: What Agentic Capability Really Brings to Multimodal

Intelligence? *arXiv preprint arXiv:2604.03016*.

Wu, P.; and Xie, S. 2024. V\*: Guided Visual Search as a

Core Mechanism in Multimodal LLMs. In *CVPR*.

Yang, Z.; Li, L.; Wang, J.; Lin, K.; Azarnasab, E.; Ahmed, F.;

Liu, Z.; Liu, C.; Zeng, M.; and Wang, L. 2023. MM-ReAct:

Prompting ChatGPT for Multimodal Reasoning and Action.

*arXiv preprint arXiv:2303.11381*.

Yue, X.; Ni, Y.; Zhang, K.; Zheng, T.; Liu, R.; Zhang, G.;

Stevens, S.; Jiang, D.; Ren, W.; Sun, Y.; et al. 2024. MMMU:

A Massive Multi-discipline Multimodal Understanding and

Reasoning Benchmark for Expert AGI. In *CVPR*.

Zhang, X.; Zhang, X.; Wu, J.; Gao, Z.; Yan, S.; Diao, Z.;

Gao, K.; Chen, X.; Wu, Y.; Jia, Y.; et al. 2026. Adapt-

MMBench: Benchmarking Adaptive Multimodal Reason-

ing for Mode Selection and Reasoning Process. *arXiv*

*preprint arXiv:2602.02676*.

Zhang, Y.; Lu, X.; Yin, S.; Fu, C.; Chen, W.; Hu, X.; Wen,

B.; Jiang, K.; Liu, C.; Zhang, T.; et al. 2025a. Thyme: Think

Beyond Images. In *NeurIPS 2025 Fourth Workshop on Deep*

*Learning for Code*.

Zhang, Y.-F.; Zhang, H.; Tian, H.; Fu, C.; Zhang, S.; Wu, J.;

Li, F.; Wang, K.; Wen, Q.; Zhang, Z.; Wang, L.; Jin, R.; and

Tan, T. 2025b. MME-RealWorld: Could Your Multimodal

LLM Challenge High-Resolution Real-World Scenarios that

are Difficult for Humans? In *ICLR*.

Zheng, Z.; Ren, W.; Cao, X.; Hu, X.; Wang, T.; Song, F.;

and Jia, X. 2021. Ultra-High-Definition Image Dehazing via

Multi-Guided Bilateral Learning. In *CVPR*.

Zheng, Z.; Yang, M.; Hong, J.; Zhao, C.; Xu, G.; Yang,

L.; Shen, C.; and Yu, X. 2025. DeepEyes: Incentivizing

“Thinking with Images” via Reinforcement Learning. *arXiv*

*preprint arXiv:2505.14362*.

Zhu, X.; Dong, Y.; Wang, R.; Shi, Y.; Wu, Z.; Peng,

Y.; Zhang, Y.; Lou, Y.; Zhang, Y.; Liu, Z.; et al. 2026.

VTC-Bench: Evaluating Agentic Multimodal Models via

Compositional Visual Tool Chaining. *arXiv preprint*

*arXiv:2603.15030*.

Zhu, Z.; Jia, M.; Zhang, Z.; Li, L.; and Jiang, M. 2025.

MultiChartQA: Benchmarking Vision-Language Models on

Multi-Chart Problems. In *NAACL*.

## Supplementary Material

## A Related Works

**Think-with-Images and multi-image evaluation.** Early

multimodal benchmarks such as MME (Fu et al. 2025)

and MMMU (Yue et al. 2024) grade static, passive percep-

tion. Think-with-Images instead treats images as an opera-

ble workspace: V\* (Wu and Xie 2024) and Visual Sketch-

pad (Hu et al. 2024) introduce guided visual search and

drawn or programmatic visual intermediates, CLOVA (Gao

et al. 2024) uses visual tools in a closed loop and updates

them from feedback, and DeepEyes (Zheng et al. 2025),

OpenThinkIMG (Su et al. 2025a), Thyme (Zhang et al.

2025a), and DeepEyesV2 (Hong et al. 2025) learn to in-

terleave reasoning with visual tool calls or code execution.

Their reported evaluations, however, remain centered on a

focal image. Multi-image benchmarks such as BLINK (Fu

et al. 2024), MileBench (Song et al. 2024), MuirBench (Wang

et al. 2025a), and MMIU (Meng et al. 2025) probe semantic,

temporal, and spatial relations across images, yet they still

grade passive one-shot responses: no input transformation

is required, and evidence extracted from one image never

controls the processing of another. **Agentic multimodal benchmarks.** Recent benchmarks

move toward active, process-aware evaluation: TIR-

Bench (Li et al. 2025a) covers programmatic image pro-

cessing, VisualToolBench (Guo et al. 2025) and VTC-

Bench (Zhu et al. 2026) expose compositional visual tool

interfaces, GTA (Wang et al. 2024) evaluates general tool

agents on real-world queries with one or two images, Agent-

X (Ashraf et al. 2025) and AgentVista (Su et al. 2026) eval-

uate vision-centric agents over images, image collections,

and videos, and Agentic-MME (Wei et al. 2026) and MM-

BrowseComp (Li et al. 2025b) verify intermediate behav-

ior through checkpoints or irreducible checklists. Table 1 of

the main paper provides a detailed dimension-by-dimension

comparison. Existing benchmarks nevertheless still center

on a focal image or treat multiple images as loosely related

context; they expose at most 32 fixed tools, even though Tool-

Ret (Shi et al. 2025) shows that retrieving the right operation

from a large library is already a bottleneck; and their pro-

cess supervision is anchored to one reference trajectory or

checklist without recording acceptable substitutions, optional

steps, or permissible reorderings. TWMI-Bench jointly eval-

uates these missing dimensions.

## B Task Category Details

This supplementary section provides detailed descriptions

and construction specifics for each of the eight task categories

in TWMI-Bench.

1. **Focusing**: Tasks requiring the model to zoom into or crop specific regions of high-resolution images to resolve fine-grained details such as distant road signs, small text, or dense object clusters. Source datasets include MAPLM-QA (Cao et al. 2024), HRVQA (Li, Vosselman, and Yang 2024), RSHR-Bench (Dang et al. 2025), HRBench-4K/8K (Wang et al. 2025b), and the Serbian

Road Traffic Dataset (UniDataPro 2025) (key frames ex-

tracted from video).

2. **Anti-Interference**: Tasks where input images are degraded by rain, haze, or low-light conditions, requiring invocation of restoration tools before answering perceptual questions. Sources include 4K-Rain13K (Chen et al. 2026), 4KDehaze (Zheng et al. 2021), and UHD- 4K (Wang et al. 2023).

3. **Counting**: Tasks requiring precise object counting across images, often involving dense or partially occluded objects. Sources include OmniCount (Mondal et al. 2025), MME-RealWorld (Zhang et al. 2025b), color blindness test images, and web-collected scenes.

4. **Shape & Color**: Tasks involving visual comparison and perceptual judgment across images, encompassing spot-the-difference (generated via image synthesis with manually verified differences), optical illusion pairs (parametrically generated with balanced True/False labels), find-the-missing-part (web-sourced complementary pairs), and color perception tasks (from MME- RealWorld-Color (Zhang et al. 2025b)).

5. **Chart**: Tasks requiring cross-chart reasoning, extracting and synthesizing quantitative information across multi-ple visualizations. VQA pairs are manually constructed at elevated difficulty from Multi-Chart-QA (Zhu et al. 2025).

6. **OCR**: Tasks involving text recognition in challenging conditions, including document pages (MMLongBench- Doc (Ma et al. 2024), DocPTBench (Du et al. 2025)), handwritten text with controlled reversible noise perturbations, and scene text from MME-RealWorld- OCR (Zhang et al. 2025b).

7. **Template Search**: Tasks requiring spatial localization of a query sub-image within a larger reference image, including programmatically generated Chinese character grid search and web-sourced sub-image search problems with controlled noise perturbations.

8. **Math & Logic**: Tasks requiring mathematical computation or logical reasoning grounded in visual inputs, including geometry problems decomposed from singleimage to multi-image format (VisionMath (Ma et al. 2025), VisualSphinx (Feng et al. 2025), VisualPuzzles (Song et al. 2025), AlgoPuzzles (Toh et al. 2025)) and procedurally generated multi-image maze navigation tasks.

## C Task-Adaptive Tool Provisioning

A fixed tool inventory exposes every task to the same 61 tools,

even though an individual task typically requires only a small

subset. We therefore study task-adaptive tool provisioning

under the Tool protocol by replacing the full model-visible

inventory with per-task subsets. We compare two strategies:

**Invoked** retains only the tools that the model called for that

![Table 5](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/table-05.png)

Table 5: Task-adaptive tool provisioning under the Tool pro-

tocol. Accuracy is final-answer accuracy (%): **All** exposes the

full 61-tool inventory; **Invoked** retains only the tools called

in the original run; and **Invoked + Reference** additionally

includes tools from the expert reference trace.

task in the original evaluation, whereas **Invoked + Refer-**

**ence** augments this subset with tools used in the expert-

annotated reference trace. As shown in Table 5, retaining

only the historically invoked tools reduces Qwen3.5-397B-

A17B’s accuracy from 52.23% to 51.44% and Qwen3.6-

Plus’s from 53.15% to 51.74%. Pruning the model-visible

inventory based solely on prior invocations can therefore

remove alternatives that the model might otherwise have

switched to, narrowing its solution space. By contrast, adding the expert-trace tools raises Qwen3.5-

397B-A17B to 52.48% and Qwen3.6-Plus to 54.04%,

slightly outperforming the full toolset for both models. What

governs accuracy is therefore neither the number of avail-

able tools nor the corresponding context length, but whether

the subset covers the tools the correct solution actually re-

quires: once that coverage is met, discarding the remaining

irrelevant tools removes selection noise and even brings a

small gain. This finding highlights the value of the human-

annotated traces, whose implied “optimal toolset” is more

precise than the full inventory and offers direct guidance on

how to provision tools for Think-with-image models.

## D Formalization of Trajectory Metrics

The main paper introduces Intent Score (IS), Step Correct-

ness Score (SCS), and Step Efficiency Score (SES) through

their intuitive definitions, and uses a Composite Score (CS)

to summarize trajectory quality. This section provides the

corresponding mathematical formalization and specifies the

information supplied to the trajectory judge under each eval-

uation protocol. The formulation separates the quality of a

trajectory’s overall strategy from the correctness and effi-

ciency of its individual execution steps. For an instance x = (q, I, a⋆, τ⋆) with question q, input

images I, gold answer a⋆, and expert reference trajectory

τ⋆, a model produces a trajectory τ = (c1, . . . , cT ) of T

steps. Each step ct is a tool call under the Tool and Tool

Search protocols or a code-execution step under the Code

protocol. We write U for the simplified descriptions of the

available tools supplied to the MLLM judge J under Tool

and Tool Search. Code instead uses free-form programs, so

no predefined tool descriptions are supplied and U is omitted

from the judge’s inputs. The Intent Score measures whether the model, considered

over its complete trajectory, follows a reasonable strategy

for solving the task. Given the question, gold answer, expert

reference trajectory, and, where applicable, the tool descrip-

tions, the judge assigns an intent score on a 0–3 scale:

![Equation 1](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/eq-01.png)

The Step Correctness Score evaluates execution locally.

For each step ct, the judge examines the tool call and its

arguments or the corresponding code block, its input and

output images, the question, the gold answer, and the full

trajectory. It then determines whether the step fulfills its

intended purpose. Averaging these binary judgments over

the trajectory gives

![Equation 2](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/eq-02.png)

The Composite Score summarizes overall trajectory qual-

ity by assigning equal weight to strategic intent and step

correctness. Because IS is measured on a 0–3 scale whereas

SCS lies on a 0–1 scale, IS is first normalized by its maxi-

mum value:

![Equation 3](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/eq-03.png)

The model-level Composite Score used in the correlation

analysis is the mean of CS(x) over the scored instances for

each model–protocol pair. SES is not included because it

measures call count rather than trajectory quality and has the

opposite direction of preference. Under Tool and Tool Search, the Step Efficiency Score is

the number of tool-call steps used to reach an answer:

![Equation 4](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/eq-04.png)

Lower SES values indicate more efficient execution. We do

not report SES for Code because a free-form program does

not decompose into a comparable sequence of predefined

tool calls. Thus, IS provides a trajectory-level judgment of strategic

intent, SCS averages binary correctness over individual ex-

ecution steps, CS combines their normalized values into a

single trajectory-quality measure, and SES counts tool calls;

each metric is reported as its mean over all instances. IS,

SCS, and CS can be compared between Tool and Tool Search

because both represent trajectories as calls to predefined vi-

sual tools. Code trajectories instead consist of free-form pro-

grams and are evaluated separately, so their IS, SCS, and CS

values are not directly comparable with those of the tool-

based protocols.

## E Benchmark Validity and Judge Reliability

To validate both the benchmark’s dependence on visual evi-

dence and the reliability of its automatic trajectory judge, we

conduct two checks. First, to confirm that the tasks genuinely

depend on the visual input rather than being answerable from

linguistic priors, we remove all images and let the Qwen3.5-

397B-A17B model answer from the text alone. Accuracy

drops to about 2.9%, showing that the benchmark admits

![Table 6](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/table-06.png)

Table 6: Agreement of the three automatic judges with hu-

man expert annotations. We report two metric families: the

trajectory-level Intent Score (**IS**, ordinal 0–3) and the tool-

call Step Correctness Score (**SCS**, binary per step), the latter

also reported as a trajectory-level aggregate (**Traj.**).

almost no textual shortcut and that the vast majority of ques-

tions can only be solved by actually processing the images. Second, because our trajectory-level metrics rely on an

MLLM-as-a-judge, their reliability depends on how closely

the judge aligns with human experts. We therefore sample

300 trajectories, collect expert annotations of the IS and the

SCS, and compare the Qwen3.5-397B-A17B judge used in

our main evaluation against two reference judges, Gemini

3.1 Pro and GPT-5.4 Thinking (Table 6). On the IS, Qwen

aligns most closely with humans, ahead of both closed-source

judges. At the step level the three judges are broadly com-

parable on the SCS. Averaging the per-step SCS within each

trajectory and comparing this trajectory-level correctness

against the human per-trajectory mean (SCS (Traj.)), Qwen

stays close to the human scores in MAE and attains the high-

est trajectory-level correlation with human scores (Pearson

r = 0.832), indicating that its judgment of whole-trajectory

quality tracks expert annotations. Given these results, to-

gether with its open-weight availability for large-scale tra-

jectory evaluation, we adopt Qwen3.5-397B-A17B as the

judge for our trajectory-level metrics.

## F Visual Tool Inventory

The Tool and Tool Search protocols draw on 61 visual tools,

comprising 41 single-image tools and 20 multi-image tools.

Table 7 organizes the inventory using the tool taxonomy sum-

marized in the main benchmark statistics. The descriptions

reproduce the simplified strings supplied to the trajectory

judge when evaluating IS and SCS; they summarize each

operation rather than its complete callable schema.

**F.1** **Tool Search Design and Default Tool Set**

The Tool Search protocol reduces the initially exposed action

space while retaining access to the complete inventory. At

the beginning of each task, the runner constructs an active-

tool set containing tool\_search and ten default image-

facing tools. The full callable schemas of these functions

are provided to the model immediately. Specialized tools

remain inactive: their names are discoverable through the

search interface, but their complete parameter schemas are

withheld until they are returned by a search. An attempted

call to an inactive specialized tool is rejected and instructs

the model to invoke tool\_search first. The search interface accepts a required natural-language

or keyword query, an optional category filter in {single,

multi, any}, and max\_results, which defaults to five

and is capped at five. Retrieval is performed locally over the

atomic tool schemas rather than by an external search ser-

vice or embedding index. For each tool, the searchable text

contains its name, description, and parameter schema. The

query is tokenized and expanded using aliases for common

visual intents and phrases, such as counting, edge detection,

template matching, and image alignment. A weighted lexi-

cal score prioritizes exact or normalized tool-name matches,

followed by phrase and token overlap; queries referring to

two or multiple images additionally favor multi-image tools.

Positive-scoring tools are ranked by score, with the tool name

used as a deterministic tie-breaker. Each returned item contains the tool name, single- or

multi-image category, a short description, required argu-

ments, retrieval score, and complete callable schema. Valid

results are added to the session’s active-tool set and re-

main available in subsequent turns. The runner rebuilds the

callable tool list before every model request, preserving the

default tools and appending all tools discovered so far. The

model also receives a compact textual summary of the newly

activated tools and is informed that their full schemas will

be visible on the next turn.

**Retrieval quality.** Using the intents of reference steps as

queries, the gold tool appears among the top-5 results

of tool\_search for 70.5% of steps (top-1: 42.2%).

Queries issued by general-purpose models retrieve a gold

tool in 53–73% of cases, versus 26% and 38% for Thyme

and DeepEyesV2.

Table 7: The complete visual tool inventory, grouped by

image scope and functional category, together with the sim-

plified descriptions supplied to the trajectory judge.

## Tool

## Simplified Description

*Single-Image Tools (41)*

*Geometric Transformation (7)*

Resizes the image to specified dimensions or

resize scale Rotates the image by a specified angle

rotate

Translates (shifts) the image

translate

Flips the image horizontally or vertically

flip

Creates image pyramid (upscale/downscale)

pyramid

Crops a rectangular region from the image

crop

Zooms into a specified rectangular region of the

zoom\_in image with a scale factor

*Image Enhancement (14)*

Converts to grayscale

colorspace\_gray

Converts to HSV color space

colorspace\_hsv

Converts to LAB color space

colorspace\_lab Applies automatic contrast enhancement

autocontrast

Applies Gaussian blur to reduce noise

blur

Sharpens the image to enhance edges

sharpen

*Continued in the next column*

Table 7 (continued)

## Tool

## Simplified Description

Applies binary/adaptive thresholding

threshold

Applies morphological operations

morphology (erode/dilate/open/close)

Enhances image contrast using global histogram

histogram equalization or CLAHE.

Applies non-local means denoising

denoise

Inpaints (fills) masked regions

inpaint Filters pixels within a color range (mask)

inrange\_color

Adjusts brightness/contrast via scale and offset

convertscaleabs

Inverts the image colors

invert

*Feature Extraction (13)*

Computes image gradients (Sobel/Laplacian)

gradients

Detects edges using the Canny algorithm

canny

Computes DFT / frequency domain analysis

dft Finds template within image (single image)

template\_match

Detects straight lines using Hough transform

hough\_lines

Detects circles using Hough transform

hough\_circles

Applies watershed segmentation

watershed

Computes distance transform

distance\_transform Finds local maxima in the image

peak\_local\_max

Applies GrabCut foreground segmentation

grabcut

Detects keypoints/features in the image

features

Applies flood fill from a seed point

floodfill Labels connected components with area/centroid

connected\_components\_ stats

with\_stats

*Pattern Drawing (7)*

Finds and draws contours in the image

contours

Draws a line between two points

draw\_line

Computes contour area

contour\_area

Computes contour arc length

arc\_length Approximates contour as polygon

approx\_poly

Draws a circle at a specified location

draw\_circle

Draws a grid overlay on the image

draw\_grid

*Multi-Image Tools (20)*

*Pixel-Level Arithmetic (8)*

Performs arithmetic operations between images

multi\_arithmetic

Computes absolute difference between two

multi\_absdiff images

Reduces multiple images (mean/max/min)

multi\_reduce

Performs bitwise operations between images

multi\_bitwise

Copies masked region from one image to another

multi\_copyto Blends two images with specified weights

multi\_addweighted

Blends images linearly with a mask

multi\_blendlinear

Seamlessly clones a region from one image to

multi\_seamless\_clone another

*Stitching and Registration (6)*

Concatenates multiple images side by side or

multi\_concat vertically

Finds homography transformation between

multi\_find\_homography images

Estimates affine transformation between images

multi\_estimate\_affine Aligns images using ECC algorithm

multi\_ecc\_align

Computes phase correlation between images

multi\_phase\_correlate

Stitches multiple images into a panorama

multi\_stitcher

*Motion and Temporal Analysis (2)*

Computes optical flow between two images

multi\_optical\_flow

multi\_background\_ Subtracts background between frames

subtraction

*Feature and Template Matching (4)*

Finds a template image within a larger image

multi\_template\_match

*Continued in the next column*

Table 7 (continued)

## Tool

## Simplified Description

Detects keypoints and computes local feature

multi\_feature\_ descriptors.

describe

multi\_descriptor\_ Matches descriptors between images

match

multi\_stereo\_ Computes stereo disparity map

disparity

## G Error Taxonomy

To make the Tool-protocol failure analysis in the main paper

reproducible, we define the eight dominant error types used

by the error-analysis judge. Each candidate failed trajectory is

examined together with the question, gold answer, expert ref-

erence trace, complete tool-use history, and all original and

generated images. The judge assigns exactly one label cor-

responding to the earliest or most consequential bottleneck

that prevents the trajectory from reaching the correct answer.

1. **Perfunctory Tool Use.** The model makes only token or irrelevant calls, such as querying image dimensions or applying a single arbitrary operation, and then answers without performing the visual processing actually required by the task. The resulting behavior is effectively passive guessing despite the mandatory-tool-use setting.

2. **Wrong-Image / Cross-Image Confusion.** The model operates on the wrong image, confuses the provenance of a visual cue, mismatches evidence across images, or ignores an image necessary for solving the task. This category captures failures specific to coordinating evidence and operations in the multi-image setting.

3. **Unfaithful Visual Tool Use.** The model invokes an appropriate type of visual tool, but the resulting artifact does not faithfully expose the required evidence. Typical cases include cropping the wrong region, applying an incorrect zoom, rotation, or flip, enhancing an image into unreadability, or performing an unsuitable concatenation or alignment.

4. **Tool Misexecution.** The intended visual operation fails at the interface or execution level rather than because of the underlying reasoning. Examples include invalid arguments, runtime errors, empty or failed outputs, malformed code, and missing output files.

5. **Overthinking Collapse.** The necessary evidence is already available or readily obtainable, but the model enters a redundant exploration loop. Repeated near-duplicate transformations, unnecessary re-verification, and excessive trial and error consume the interaction budget or derail the final answer.

6. **Perception Deficit.** The relevant evidence is visible in a faithful intermediate image, or is already sufficiently clear in the original input, but the model still misreads it. Examples include incorrect text recognition, object identification, or counting.

7. **Reasoning Error.** The model correctly perceives the relevant evidence but fails when converting it into the answer, for example through an arithmetic mistake, faulty logic, or incorrect multi-step aggregation across images.

8. **Others.** The failure does not fit the preceding categories, or no single dominant bottleneck can be identified. This category includes cases such as incomplete answers, pre-mature termination, and output-format failures.

**Annotation rule.** When multiple problems occur in the same

trajectory, we assign the label of the earliest or most conse-

quential bottleneck. For example, a trajectory that crops the

wrong region and subsequently reasons incorrectly is labeled

as Unfaithful Visual Tool Use, whereas a trajectory that faith-

fully exposes the target evidence but misreads it is labeled

as Perception Deficit. The expert trace represents one valid

strategy rather than a mandatory operation sequence, so a

different but successful approach is not treated as an error. The auxiliary label

**False-negative** **safeguard.**

not\_an\_error is used only when the model’s final

answer is in fact correct or semantically acceptable and

the initial incorrect verdict is attributable to exact-string or

formatting mismatch. It is not included among the eight

failure categories reported in the error distribution.

## H More Examples by Task Category

This section presents two representative examples for each

TWMI-Bench task category. Every card includes the com-

plete visual input, question and reference answer, image

dependency, difficulty, expert reference trace, and annota-

tion note.

**H.1** **Focusing**

Image 1 Image 2

These are two spatially overlapping images.

**Question**

Which option is closest to the ratio of the overlapping area

to the area of either image? A. 75% B. 79% C.

83% D. 86% B

**Gold Answer**

Strong

**Image Dependency**

Easy

**Difficulty**

## Reference Trace

1. multi\_phase\_correlate: estimate the global translation between the slightly offset aerial views.

2. translate: align one image to the coordinate system of the other so that buildings, roads, and parking spaces coincide.

3. multi\_absdiff: difference the registered images, turning overlap estimation into an area comparison between low- and high-response pixels.

The three operations have a fixed order: estimate the

**Note**

shift, align the images, then compute their difference. A grid

is unnecessary. If brightness drift leaves extensive false dif-

ferences, threshold the difference image and use component

statistics to quantify the bright and dark areas more precisely.

Image 1 Image 2

These are two temporally consecutive images.

**Question**

Compared with Image 1, how many cars have newly en-

tered the frame on the main road in Image 2?

**Gold Answer**

Strong

**Image Dependency**

Medium

**Difficulty**

## Reference Trace

1. multi\_absdiff: compute the absolute difference between the aligned consecutive frames to highlight regions where vehicle positions have changed.

2. crop: crop high-response regions near the entrances to the main road and inspect them against the original images to identify vehicles present in Image 2 but absent from Image 1.

The two operations should be performed in order.

**Note**

After cropping, visual verification against the original images

is still required. crop may be replaced with zoom\_in.

**H.2** **Anti-Interference**

Image 1 Image 2

These are two temporally consecutive images

**Question**

taken at the same location. What color is the vehicle that

newly entered the frame? white

**Gold Answer**

Strong

**Image Dependency**

Easy

**Difficulty**

## Reference Trace

1. convertscaleabs: use consistent parameters to adjust the brightness and contrast of both images so that vehicle contours and body colors are clearer under haze.

2. multi\_absdiff: difference the processed consecutive frames to localize the vehicle region newly appearing in Image 2.

3. zoom\_in: enlarge the localized vehicle region to identify its body color.

The three operations should be performed in order.

**Note**

After zooming in, visual verification against the original Im-

age 2 is still required. zoom\_in may be replaced with crop.

Image 1 Image 2

Which of the following options is absent from

**Question**

both images? A. Pedestrian B. Arrow on the wall C.

Wires D. Graffiti B

**Gold Answer**

Weak

**Image Dependency**

Hard

**Difficulty**

## Reference Trace

1. convertscaleabs: adjust the brightness and contrast of each image so that candidate objects in dark regions become clearer.

2. zoom\_in: enlarge the likely location of each candidate so that its outline can be identified reliably.

Within each image, the two operations are recom-

**Note**

mended to be performed in order. The two images can be

processed independently and in either order. zoom\_in may

be replaced with crop.

**H.3** **Counting**

Image 1 Image 2

Let x be the actual number shown in the first

**Question**

color blindness test image, and let q be the number of

circles that form the visible number in the second color

blindness test image. What is x + q?

**Gold Answer**

Weak

**Image Dependency**

Hard

**Difficulty**

## Reference Trace

1. inrange\_color: use an HSV range to isolate the target-color circles that form the number in Image 2.

2. distance\_transform: construct a distance field whose maxima lie near the circle centers.

3. peak\_local\_max: detect one seed near each circle center.

4. watershed: segment touching circles from the detected seeds and count the resulting instances.

Only Image 2 requires instance counting; the value

**Note**

in Image 1 can be read directly. The four operations have a

fixed order. The HSV range should match the target color,

and min\_distance should approximate the minimum cir-

cle radius.

Image 1 Image 2

Observe these two groups of images. What is

**Question**

the sum of the numbers of rice grains in the two images?

**Gold Answer**

Weak

**Image Dependency**

Medium

**Difficulty**

## Reference Trace

1. inrange\_color: threshold high-brightness white pixels to separate the rice grains from the dark tablecloth in each image.

2. morphology: apply opening when necessary to separate grains that remain connected in the mask.

3. connected\_components\_with\_stats: count the grain components in both masks and sum the two counts.

The two images are independent and may be pro-

**Note**

cessed in either order.

**H.4** **Shape & Color**

Image 1 Image 2 Image 3 Image 4

Please identify which of the following options

**Question**

shows the missing part in Image 1? A. Image 2 B.

Image 3 C. Image 4 C

**Gold Answer**

Strong

**Image Dependency**

Medium

**Difficulty**

## Reference Trace

1. multi\_find\_homography: align Image 2 with the missing region in Image 1 and inspect boundary agreement.

2. multi\_find\_homography: repeat the alignment for Image 3.

3. multi\_find\_homography: repeat the alignment for Image 4.

The three candidate alignments may be evaluated

**Note**

in any order. A more explicit localization chain can ex-

tract the Image 1 silhouette, invert it to obtain the missing-

region mask, extract each candidate mask, localize it by tem-

plate matching, and finally align it by homography. The best

boundary and shape overlap determines the answer.

Image 1 Image 2

Find the grid cells where Image 1 and Image 2

**Question**

differ. For each grid cell, answer with only two numbers:

the row number and the column number (indexing starts

from 1), separated by a comma. Separate multiple grid

cells with semicolons. 3,3; 3,4; 4,2; 4,3; 4,4

**Gold Answer**

Strong

**Image Dependency**

Medium

**Difficulty**

## Reference Trace

1. multi\_absdiff: difference Images 1 and 2 to expose every grid cell whose contents changed.

Direct differencing is sufficient. An optional grid

**Note**

overlay can make the row and column indices easier to read.

**H.5** **Chart**

Image 1 Image 2

What is the total number of intersections be-

**Question**

tween polylines and straight lines in the two images?

**Gold Answer**

Weak

**Image Dependency**

Medium

**Difficulty**

## Reference Trace

1. zoom\_in: enlarge the effective plotting region in each image so all intersections are visually resolvable.

2. inrange\_color: separate the high-saturation colored polylines from the dark-blue straight lines and the white background in each image.

After color separation, trace the cyan polyline and

**Note**

the dark-blue straight line in each of the two origi-

nal images and verify the intersections one by one. Op-

tionally, morphology can clean and moderately dilate

the two color masks before multi\_bitwise generates

candidate intersection regions; multi\_addweighted

can also overlay these candidates on the original image.

connected\_components\_with\_stats can provide a

preliminary count of the candidate regions, but visual inspec-

tion is still required.

Image 1 Image 2

Image 3

How many shapes representing self-reported

**Question**

data across all images have an overweight or obese popu-

lation between 40% and 60% (exclusive)? 42

**Gold Answer**

Weak

**Image Dependency**

Medium

**Difficulty**

## Reference Trace

1. crop: retain the plotting band containing the 40–60% interval and complete markers near both boundary lines in each image.

2. inrange\_color: extract the navy-colored markers from each crop, producing a binary mask that contains both circles and diamonds.

3. approx\_poly: approximate the marker contours as polygons, identify the self-reported diamonds from their

vertex counts and contour geometry, and count those

whose centers lie strictly inside the target interval.

The three images can be processed independently and

**Note**

in any order; however, within each image, the recommended

order is crop →inrange\_color →approx\_poly,

and approx\_poly must be applied after the color mask has

been generated. Because circles and diamonds use the same

color, color segmentation only removes the background;

self-reported markers must still be identified from polygon

geometry. Optionally, morphology can be used to clean

the mask.

**H.6** **OCR**

Image 1

Image 2

What are the texts in the image? Enclose the

**Question**

text of each image in double quotes, separated by commas. “Gifts of candlesticks and”, “where my

**Gold Answer**

mother settled , and eventually died in 1926”

Weak

**Image Dependency**

Hard

**Difficulty**

## Reference Trace

1. convertscaleabs on Image 1: brighten the dark region and recover text gradation.

2. autocontrast on Image 1: increase text–background contrast.

3. threshold on Image 1: separate the text from the dark field.

4. rotate on Image 2: correct the text direction.

5. flip on Image 2: correct the text orientation.

6. convertscaleabs on Image 2: brighten the corrected image.

7. autocontrast on Image 2: enhance text contrast.

8. threshold on Image 2: separate the recovered text.

The two images may be processed in either order.

**Note**

For Image 2, geometric correction should precede low-light

enhancement. A histogram can optionally guide the bright-

ness adjustment.

Image 9 Image 10 Image 11 *Images 1–8 are omitted.*

Name the list of service specification that

**Question**

comes under test management? Mercury Interactive functional testing;

**Gold Answer**

Mercury Interactive Installation Testing; Mercury Interac-

tive load/stress/volume testing; Mercury Interactive secu-

rity and access control testing; oracle microsoft sql server

mssql; usability testing (508 testing)

Weak

**Image Dependency**

Easy

**Difficulty**

## Reference Trace

1. convertscaleabs: substantially brighten Image 11 to recover the Test Management table and list.

2. histogram: inspect the shadowed text region in Image 11 to guide local enhancement.

3. zoom\_in: enlarge the service-specification table region in Image 11.

4. sharpen: strengthen the small text and table lines.

5. threshold: binarize the enhanced region to support text extraction.

No geometric transformation is required, and auto-

**Note**

contrast may replace histogram inspection. Apply threshold-

ing only after enhancement and enlargement so faint text

is not lost; contrast adjustment can also mitigate the lo-

cal shadow.

**H.7** **Template Search**

Image 1 Image 2

Find the row and column of Image 2 in Im-

**Question**

age 1, only answer with two numbers (starting from index

1), separated by a comma. 5,17

**Gold Answer**

Strong

**Image Dependency**

Hard

**Difficulty**

## Reference Trace

1. colorspace\_gray: convert Images 1 and 2 to a common grayscale representation.

2. multi\_template\_match: locate Image 2 in the normalized grid and convert the matched cell to a 1-indexed row and column.

Convert both images to grayscale before tem-

**Note**

plate matching. Derive the 1-indexed row and column

from the matched box’s top-left coordinate and the grid-

cell dimensions.

Image 1 Image 2

Find the row of Image 2 in Image 1, only

**Question**

answer with one number (starting from index 1).

**Gold Answer**

Strong

**Image Dependency**

Easy

**Difficulty**

## Reference Trace

1. flip: horizontally flip Image 1 to restore its normal orientation.

2. multi\_template\_match: locate Image 2 in the corrected grid and convert the match position to a 1- indexed row.

Normalize orientation before template matching.

**Note**

Flipping Image 2 instead is equivalent, provided both inputs

share the same orientation before matching.

**H.8** **Math & Logic**

Image 1 Image 2 Image 3

Does the unique route from Image 1’s marker

**Question**

(the red dot) to Image 2’s marker (the blue dot) pass

through Image 3’s marker (the green dot)? Answer Yes

or No. Yes

**Gold Answer**

Strong

**Image Dependency**

Easy

**Difficulty**

## Reference Trace

1. threshold: segment the black walls from the light passages in Image 1 to recover the square-maze structure.

2. multi\_absdiff: difference Images 1 and 2 to localize the red start and blue destination markers on the shared grid.

3. multi\_absdiff: difference Images 1 and 3 to localize the green test marker on the same grid.

Align all marker cells to the maze recovered from

**Note**

Image 1, trace the unique route from the red cell to the blue

cell, and test whether the green cell lies on that route.

Image 1

Image 2 Image 3 Image 11 *Images 4–10 are omitted.*

Please identify which of the following options

**Question**

best completes the pattern in Image 1? A. Image 2 B.

Image 3 C. Image 4 D. Image 5 E. Image 6 F. Image 7 G.

Image 8 H. Image 9 I. Image 10 J. Image 11 J

**Gold Answer**

Strong

**Image Dependency**

Medium

**Difficulty**

## Reference Trace

1. crop: split Image 1 into its four known panels in left-to-right order and remove the panel borders.

2. threshold: apply an inverted threshold so the dark marks become foreground against the white background.

3. morphology: apply an opening operation to remove the thin hollow-circle outlines while retaining the filled dots.

4. connected\_components\_with\_stats: recover the positions and areas of the filled dots, infer their ordered progression, and match the predicted next state to the candidate images.

The four known panels form an ordered sequence

**Note**

and must remain in their original left-to-right order; they

cannot be rearranged. Within each panel branch, the recom-

mended order is crop →threshold →morphology

→connected\_components\_with\_stats, although

the panels themselves can be processed independently. Mor-

phological opening is used only to remove hollow-circle out-

lines; the dot progression must still be inferred logically

from the connected-component positions. After predicting

the next state, the candidate images can be preprocessed in

the same way; optionally, resize can first normalize the

mask sizes and multi\_absdiff can then assist in com-

paring the candidates.

## I Case Studies of Model Trajectories

This section contrasts five model trajectories with verified

correct traces. Tool calls and executed code rounds are writ-

ten as steps (**Step 1**, **Step 2**, . . . ). Each visual output appears

directly below the step that produced it, followed by its step

correctness score (**SCS**). Intent score is reported as **IS**. A

score of 1/1 marks a useful and correct tool call or code

round, 0/1 marks an incorrect one, and N/A marks steps that

are not eligible for SCS, including tool-search and standalone

answer steps.

**I.1** **Case 1: Focusing**

Image 1 Image 2

These are two spatially overlapping images.

**Question**

Which option is closest to the ratio of the overlapping area

to the area of either image? A. 75%, B. 79%, C. 83%, D.

86% B

**Gold Answer**

Qwen3.6-Plus

**Model**

Tool

**Protocol**

B

**Model answer**

## Result

## CORRECT

## IS

**3/3**

## Original model output

multi\_phase\_correlate

**Step 1** **SCS** **1/1**

multi\_phase\_correlate(

image\_a\_index=1, image\_b\_index=2,

return\_response=true, window="hann")

translate

**Step 2** **SCS** **1/1**

translate(image\_index=2, direction="right", distance=212)

multi\_absdiff

**Step 3** **SCS** **1/1**

\<think\>

Looking at the two images, I need to determine

the spatial shift between them to calculate the

overlap ratio.

\</think\>

multi\_absdiff(image\_a\_index=1, image\_b\_index=4,

output\_format="image")

answer

**Step 4** **SCS** **N/A**

\<think\>

Based on my analysis:

1. Both images are 1024x1024 pixels

2. Phase correlation detected a horizontal shift

of approximately 212 pixels between the images

3. The overlapping region width = 1024 - 212 =

812 pixels

4. Overlap area = 812 x 1024 pixels

5. Area of one image = 1024 x 1024 pixels

The overlap ratio relative to one image’s area =

812/1024 = 0.793, approximately 79%

The absolute difference image confirms this -

approximately 212 pixels on the left side show

differences (non-overlapping region), while the

remaining ~812 pixels are nearly identical

(overlapping region).

\</think\>

\<answer\>B\</answer\>

The estimate–align–difference sequence fol-

**Assessment**

lows the expert intent, and 812/1024 = 79.3% supports

option B.

## Verified correct trajectory

multi\_phase\_correlate

**Step 1**

Recover the global displacement (−211.99, 0.01) px.

translate

**Step 2**

Register the second view in the first view’s coordinate system.

multi\_absdiff

**Step 3**

Make the 212-px non-overlap strip visually explicit.

**I.2** **Case 2: Counting**

Image 1 Image 2

Let x be the actual number shown in the first

**Question**

color blindness test image, and let q be the number of

circles that form the visible number in the second color

blindness test image. What is x + q?

**Gold Answer**

Gemini-3.1-Pro

**Model**

Tool

**Protocol**

## Model answer

## Result

## INCORRECT

## IS

**1/3**

## Original model output

colorspace\_hsv

**Step 1** **SCS** **1/1**

colorspace\_hsv(image\_index=2)

colorspace\_hsv

**Step 2** **SCS** **1/1**

colorspace\_hsv(image\_index=1)

crop

**Step 3** **SCS** **1/1**

crop(image\_index=2, x1=130, y1=50, x2=380, y2=430)

crop

**Step 4** **SCS** **1/1**

crop(image\_index=3, x1=130, y1=50, x2=380, y2=430)

zoom\_in

**Step 5** **SCS** **1/1**

zoom\_in(image\_index=6, x1=0, y1=0, x2=250, y2=150)

colorspace\_lab

**Step 6** **SCS** **1/1**

colorspace\_lab(image\_index=2)

zoom\_in

**Step 7** **SCS** **1/1**

zoom\_in(image\_index=6, x1=0, y1=150, x2=250, y2=300)

zoom\_in

**Step 8** **SCS** **1/1**

zoom\_in(image\_index=6, x1=0, y1=250, x2=250, y2=380)

connected\_components

**Step 9**

\_with\_stats

## SCS

**0/1**

connected\_components\_with\_stats(

image\_index=6, threshold\_mode="otsu", threshold\_value=127,

max\_components=200, connectivity=8)

inrange\_color

**Step 10** **SCS** **0/1**

inrange\_color(

image\_index=6,

param={"upper\_r":255, "lower\_b":100,

"upper\_g":150, "lower\_g":50,

"lower\_r":100, "upper\_b":255})

**Tool call failed:** *within* param*, the function requires* lower

*and* upper *arrays; the per-channel* lower\_b */* upper\_b

*keys are invalid.*

answer

**Step 11** **SCS** **N/A**

\<answer\>79\</answer\>

The color-space conversions and crops are lo-

**Assessment**

cally reasonable, but the trajectory never constructs a target-

color mask. Otsu components mix the digit with background

circles, so the resulting count is unreliable and yields 79

instead of 152.

## Verified correct trajectory

inrange\_color

**Step 1**

HSV \[78, 1, 1\]–\[87, 255, 255\] isolates the cyan circles.

distance\_transform

**Step 2**

Create one distance maximum near each circle center.

peak\_local\_max

**Step 3**

Detect 147 center seeds.

watershed

**Step 4**

Segment and confirm 147 circle instances.

Image 1 gives x = 5 and Image 2 gives

**Answer derivation**

q = 147; hence x + q = 152.

**I.3** **Case 3: Shape and Color**

Image 1 Image 2 Image 3 Image 4

Please identify which of the following op-

**Question**

tions shows the missing part in Image 1? A. Image 2, B.

Image 3, C. Image 4 C

**Gold Answer**

Kimi-K2.5

**Model**

Tool

**Protocol**

C

**Model answer**

## Result

## CORRECT

## IS

**1/3**

## Original model output

multi\_absdiff

**Step 1** **SCS** **0/1**

\<think\>

I’ll analyze the images to identify which option

shows the missing part in Image 1. Let me compare

the images carefully.

\</think\>

multi\_absdiff(image\_a\_index=1, image\_b\_index=2,

label="Compare Image 1 and Image 2")

multi\_absdiff(image\_a\_index=1, image\_b\_index=3,

label="Compare Image 1 and Image 3")

multi\_absdiff(image\_a\_index=1, image\_b\_index=4,

label="Compare Image 1 and Image 4")

**Tool call failed:** multi\_absdiff *requires equal-size in-*

*puts, but Image 1 is* 891 × 892 *and Images 2–4 are approxi-*

*mately* 384 × 245*.*

multi\_concat

**Step 2** **SCS** **0/1**

\<think\>

The images are different sizes. Image 1 is much

larger (891x892) while Images 2, 3, and 4 are

smaller (around 384x245). This appears to be a

puzzle piece matching problem.

Let me examine the shapes more carefully by

looking at the differences between Images 2, 3,

and 4:

\</think\>

multi\_concat(

image\_indices=\[2,3,4\],

param={"axis":"horizontal"},

label="Compare Images 2, 3, and 4 side by side")

answer

**Step 3** **SCS** **N/A**

\<think\>

Now I can clearly see the differences between the

three options:

- \*\*Image 2\*\* (left): Base shape without the

diamond piece and without the left protrusion

- \*\*Image 3\*\* (middle): Base shape with the

diamond piece but missing the left protrusion

- \*\*Image 4\*\* (right): Base shape with both the

diamond piece AND the left protrusion

Looking at Image 1, the white/missing area in the

upper right portion requires a piece that has:

1. A diamond shape

2. A left-side protrusion that matches the contour

Only \*\*Image 4\*\* contains both of these features -

the diamond in the upper left and the extension

on the left side that would fit into the white

cutout area of Image 1.

\</think\>

\<answer\>C\</answer\>

All direct-difference calls fail, and the re-

**Assessment**

tained concatenation only places candidate appearances side

by side without aligning them to the missing region. The

textual comparison happens to select C, but the visual trace

never tests the candidates against Image 1’s missing region.

## Verified correct trajectory

multi\_find\_homography

**Step 1**

Overlay Image 2: the upper diamond remains unfilled.

multi\_find\_homography

**Step 2**

Overlay Image 3: the left-middle diamond remains unfilled.

multi\_find\_homography

**Step 3**

Overlay Image 4: both protrusions and the body

align continuously.

**I.4** **Case 4: OCR**

Image 1

Image 2

What are the texts in the image? Enclose the

**Question**

text of each image in double quotes, separated by commas. “Gifts of candlesticks and”, “where my

**Gold Answer**

mother settled , and eventually died in 1926”

Thyme

**Model**

Code

**Protocol**

The cropped image enhances the visibility

**Model answer**

of the text, confirming the additional text in the second image:

“when 26469169, and 649169 in 1992.” Combining this with

the text from the first image, the complete text reads: “Gifts of

candlesticks and when 26469169, and 649169 in 1992.” The

cropping process has effectively clarified the text, allowing

for accurate interpretation.

## Result

## INCORRECT

## IS

**1/3**

## Original model output

**Step 1** **SCS** **0/1**

\<think\>

To extract the text from the image, I need to

focus on the handwritten text visible in both

images. The first image shows "Gifts of

candlesticks and," while the second image contains

additional text that appears to be "when 26469169,

and 649169 in 1992." The text in the second image

is slanted and somewhat difficult to read due to

its angle and size. Cropping and zooming in on

this specific area will help improve clarity and

readability.

To achieve this, I will crop the second image to

focus on the text area. The coordinates for

cropping can be estimated based on the visible

text’s position. The cropped section should be

around the middle-right part of the image where

the text is located. This will help in isolating

the text and making it easier to interpret.

Here is the Python code to crop and zoom in on the

relevant section of the second image:

\<code\>

from PIL import Image

# Load the second image

image\_path = "image\_2.png"

img = Image.open(image\_path)

# Crop the image to focus on the text area

# Estimated coordinates for the text area in the

# second image

x1, y1, x2, y2 = 200, 100, 800, 700

cropped\_img = img.crop((x1, y1, x2, y2))

# Save the cropped image with a random suffix

random\_suffix = "cropped"

output\_filename = f"image\_2\_{random\_suffix}.png"

output\_path = "/mnt/data/temp\_processed\_images/" +

output\_filename

cropped\_img.save(output\_path)

# Print the path of the saved cropped image

print(output\_path)

\</code\>

\</think\>

*No output image was produced by this code round.*

answer

**Step 2** **SCS** **N/A**

\<answer\>

The cropped image enhances the visibility of the

text, confirming the additional text in the

second image: "when 26469169, and 649169 in 1992."

Combining this with the text from the first image,

the complete text reads: "Gifts of candlesticks

and when 26469169, and 649169 in 1992." The

cropping process has effectively clarified the

text, allowing for accurate interpretation.

\</answer\>

The single code round processes only Image 2

**Assessment**

and produces no output image. Its crop neither corrects the

rotation and orientation nor enhances the low contrast, leav-

ing the claimed transcription unsupported and incorrect.

## Verified correct trajectory

convertscaleabs

**Step 1**

Brighten Image 1.

autocontrast

**Step 2**

Stretch Image 1 contrast.

threshold

**Step 3**

Binarize Image 1.

rotate

**Step 4**

Rotate Image 2 clockwise by 52◦.

flip

**Step 5**

Vertically flip Image 2.

convertscaleabs

**Step 6**

Brighten the corrected Image 2.

autocontrast

**Step 7**

Stretch Image 2 contrast.

threshold

**Step 8**

Binarize Image 2 for the final reading.

**I.5** **Case 5: Template Search**

Image 1 Image 2

Find the row and column of Image 2 in Im-

**Question**

age 1, only answer with two numbers (starting from index

1), separated by a comma. 5,17

**Gold Answer**

GPT-5.4-Thinking

**Model**

Tool Search

**Protocol**

5,17

**Model answer**

## Result

## CORRECT

## IS

**3/3**

## Original model output

tool\_search

**Step 1** **SCS** **N/A**

tool\_search(

category="any", max\_results=5, query="template matching find small image inside larger

image")

multi\_template\_match

**Step 2** **SCS** **1/1**

multi\_template\_match(

image\_index=1, template\_image\_index=2,

label="Locate Image 2 inside Image 1",

param={"method":"ccoeff\_normed", "top\_k":5})

tool\_search

**Step 3** **SCS** **N/A**

tool\_search(

category="single", max\_results=5,

query="threshold grayscale binary invert colorspace gray")

colorspace\_gray

**Step 4** **SCS** **1/1**

\<think\>

\*\*Preparing image comparison strategy\*\*

Now that I have thresholding and grayscale tools,

I can try making both images binary and then use

multi\_template\_match or compare cropped candidates.

Maybe invert the template image and threshold both

to isolate the character shape. Since the template

is on white background and image1 on dark

background, thresholding in grayscale with invert

should yield white character on black for both, or

vice versa.

I need exact location, so a good plan: convert

image1 and image2 to grayscale, threshold image1

maybe with binary or otsu to isolate bright text,

threshold image2 to isolate dark text with invert

true. Then run multi\_template\_match on these

processed binary images.

\</think\>

colorspace\_gray(

image\_index=1, label="Grayscale main image", param={})

colorspace\_gray

**Step 5** **SCS** **1/1**

colorspace\_gray(

image\_index=2, label="Grayscale template image", param={})

threshold

**Step 6** **SCS** **1/1**

\<think\>

I’ll binarize both images so the character shapes

match in polarity, then run template matching again

on the binary versions to get the exact cell.

\</think\>

threshold(

image\_index=4, label="Binary main image",

param={"mode":"otsu", "color\_mode":"grayscale",

"invert":false})

threshold

**Step 7** **SCS** **1/1**

threshold(

image\_index=5, label="Binary template image",

param={"mode":"otsu", "color\_mode":"grayscale",

"invert":true})

multi\_template\_match

**Step 8** **SCS** **1/1**

\<think\>

The binary versions should align by shape better.

I’ll run template matching on the thresholded

images to locate the exact occurrence.

\</think\>

multi\_template\_match(

image\_index=6, template\_image\_index=7,

label="Locate binary template inside binary main image",

param={"method":"ccoeff\_normed", "top\_k":10})

answer

**Step 9** **SCS** **N/A**

5,17

The initial match supplies coarse candidates.

**Assessment**

The model then searches for normalization tools, converts

both inputs to grayscale, aligns their polarity through com-

plementary threshold settings, and correctly localizes the

target at row 5, column 17.

## Verified correct trajectory

colorspace\_gray

**Step 1**

Place the grid and query tile in the same color space.

multi\_template\_match

**Step 2**

The best box begins at (608, 144) with score 0.999999.

Each cell is 38 × 36 px, so 144/36 +

**Answer derivation**

![Equation 5](assets/twmi-bench-benchmarking-active-visual-agents-across-multiple-images-18078c89/eq-05.png)

## J Prompt Templates

This section reproduces the prompt templates used by the

four inference protocols and by the IS and SCS judges. For

Tool and Tool Search, the native function-calling and local

XML variants are shown separately. For Code, the shared API

template and the two local-model templates are shown sepa-

rately because the Thyme and DeepEyesV2 system prompts

are not identical.

**J.1** **Inference Protocols**

## Direct

No system message is used. The image-block placeholder

denotes the repeated sequence consisting of the literal la-

bel \[Image i\] followed by the corresponding image, in

input order.

## User message

{image\_blocks}

{question}

## Tool

Native and local Tool runners expose the same tools

and argument semantics. They differ only in serialization:

native-capable APIs receive schemas through the request

tools field, whereas local models emit equivalent XML

\<tool\_log\> calls.

## Native function calling

The following system message is used by the native function-

calling runners. The callable tool definitions are supplied

separately in the request’s tools field.

## System message

You are a multimodal reasoning agent that solves visual

questions step by step.

You have access to:

{tool\_descriptions\_or\_schema}

## Image Management

- Original input images use the indices shown in the user

message.

- Image 1 - {last\_original\_image\_index} = original input image

- Image {first\_generated\_image\_index},

{second\_generated\_image\_index}, {third\_generated\_image\_index}

... = processed images (created by tools)

- Each tool creates a NEW image with the next available index.

- Generated images are saved as

transformed\_image\_\<image\_index\>.png

- After each operation, you’ll see the new image and its index

## Workflow (ReAct Pattern)

For each step:

1. \*\*Think\*\*: What do I need to do?

2. \*\*Act\*\*: Use tools

3. \*\*Observe\*\*: Look at the results

4. \*\*Repeat\*\* until you have the answer

5. \*\*Answer\*\*: Give your final answer

## Critical Rules (IMPORTANT!)

1. \*\*Do NOT mix action and answer\*\*:

- If you use tool, do NOT include \<answer\> in the same

response

- Wait for results first, then answer

- \<answer\> only appears when you’re completely done

2. \*\*After tools, you’ll see\*\*:

- The image results of your operations and new image index

- Review these before continuing

3. \*\*Image indexing is simple\*\*:

- Original input images occupy the first several indices

shown in the user message

- Tool-generated images use the later indices in creation

order

- Use the right image\_index for each tool

4. \*\*Crop / zoom\_in coordinates (absolute pixels)\*\*:

- param MUST be {"x1": ..., "y1": ..., "x2": ..., "y2": ...} - These are absolute pixel coordinates in the source

image’s pixel grid.

(x1, y1) is the inclusive top-left corner; (x2, y2) is

the exclusive bottom-right corner.

- Constraints: 0 \<= x1 \< x2 \<= image\_width, 0 \<= y1 \< y2 \<=

image\_height.

- If the image dimensions are unknown, call get\_image\_size

first.

5. \*\*ALWAYS use tools, NEVER guess\*\*:

- Use image tools to examine the image carefully

- Do NOT make up information!

## Tips for Success

✓\*\*DO\*\*:

- Think step by step

- Use simple, clear tool calls

- Wait for results before answering

- Use image\_index correctly

✗\*\*DON’T\*\*:

- Don’t put \<answer\> with tool use in same response

- Don’t guess facts - inspect the images with tools

- Don’t use wrong image\_index

- Don’t forget to specify required arguments

## Tool schemas

{tool\_schema}

## User message

{input\_images}

\[{image\_labels}: original inputs\]

{question}

## Local XML tool calling

The local DeepEyesV2 and Thyme runners use the following

XML tool-call variant. Their tool-specific usage examples

and schemas occupy the indicated placeholder.

## System message

You are a multimodal reasoning agent that solves visual

questions step by step.

You have access to:

1. \*\*Single Image tools\*\* (via XML tool\_log): colorspace\_gray,

colorspace\_hsv, colorspace\_lab, resize, rotate, translate,

flip, blur, threshold, morphology, gradients, canny, pyramid,

contours, draw\_line, contour\_area, arc\_length, approx\_poly,

histogram, dft, template\_match, hough\_lines, hough\_circles,

watershed, distance\_transform, peak\_local\_max, grabcut,

features, denoise, inpaint, inrange\_color, crop, zoom\_in,

floodfill, connected\_components\_with\_stats, convertscaleabs,

draw\_circle, draw\_grid, autocontrast, sharpen, invert,

get\_image\_size

2. \*\*Multi Image tools\*\* (via XML tool\_log): multi\_arithmetic,

multi\_absdiff, multi\_reduce, multi\_bitwise, multi\_copyto,

multi\_addweighted, multi\_blendlinear, multi\_seamless\_clone,

multi\_concat, multi\_find\_homography, multi\_estimate\_affine,

multi\_ecc\_align, multi\_phase\_correlate, multi\_stitcher,

multi\_optical\_flow, multi\_background\_subtraction,

multi\_template\_match, multi\_feature\_describe,

multi\_descriptor\_match, multi\_stereo\_disparity

## Image Management

- Original input images use the indices shown in the user

message.

- Image 1 - {last\_original\_image\_index} = original input image

- Image {first\_generated\_image\_index},

{second\_generated\_image\_index}, {third\_generated\_image\_index}

... = processed images (created by tools)

- Each tool creates a NEW image with the next available index.

- Generated images are saved as

transformed\_image\_\<image\_index\>.png

- After each tool, you’ll see: "\[Image N: crop - description\]"

## Workflow (ReAct Pattern)

For each step:

1. \*\*Think\*\*: What do I need to do?

2. \*\*Act\*\*: Use tools

3. \*\*Observe\*\*: Look at the results

4. \*\*Repeat\*\* until you have the answer

5. \*\*Answer\*\*: Give your final answer

## Response Format (Use XML blocks)

Use \<think\>\</think\> for tool calls:

\<think\>

Your reasoning. What do you see? What do you need to do next?

\</think\>

Use \<tool\_log\>\</tool\_log\> for tool calls:

\<tool\_log\>

\[

{"tool\_name": "get\_image\_size", "arguments": {"image\_index":

1, "param": {}, "label": "Probe original image dimensions."}},

{"tool\_name": "crop", "arguments": {"image\_index": 1,

"param": {"x1": 214, "y1": 87, "x2": 902, "y2": 615}, "label":

"Crop the central-left region of interest."}}

\]

\</tool\_log\>

Use \<answer\>\</answer\> only when you are done:

\<answer\>

Your final answer.

\</answer\>

(\*\*If you use \<tool\_log\>, do NOT include \<answer\> in the same

response.\*\*)

## Image Tools - Simple Examples

{tool\_descriptions\_and\_xml\_schemas}

## Multiple Tools in One Turn

You can call multiple tools at once:

‘‘‘

\<tool\_log\>

\[

{"tool\_name": "get\_image\_size", "arguments": {"image\_index":

1, "param": {}, "label": "Probe original image dimensions."}},

{"tool\_name": "histogram", "arguments": {"image\_index": 1,

"param": {"mode": "clahe", "color\_mode": "grayscale",

"clip\_limit": 2.0, "tile\_grid\_size": \[8, 8\]}, "label":

"Enhance local contrast with CLAHE."}}

\]

\</tool\_log\>

‘‘‘

## Critical Rules (IMPORTANT!)

1. \*\*Do NOT mix action and answer\*\*:

- If you use \<tool\_log\>, do NOT include \<answer\> in the

same response

- Wait for results first, then answer

- \<answer\> only appears when you’re completely done

2. \*\*After tools, you’ll see\*\*:

- Image tools: "\[Image 1: crop - description\]" + the actual

image

- Review these before continuing

3. \*\*Image indexing is simple\*\*:

- Original input images occupy the first several indices

shown in the user message

- Tool-generated images use the later indices in creation

order

- Use the right image\_index for each tool

4. \*\*Crop / zoom\_in coordinates (absolute pixels)\*\*:

- param MUST be {"x1": ..., "y1": ..., "x2": ..., "y2":

...}.

- These are absolute pixel coordinates in the source

image’s pixel grid.

(x1, y1) is the inclusive top-left corner; (x2, y2) is

the exclusive bottom-right corner.

- Constraints: 0 \<= x1 \< x2 \<= image\_width, 0 \<= y1 \< y2 \<=

image\_height.

- If the image dimensions are unknown, call get\_image\_size

first.

5. \*\*ALWAYS use tools, NEVER guess\*\*:

- Use image tools to examine the image carefully

- Do NOT make up information!

## Tips for Success

✓\*\*DO\*\*:

- Think step by step in \<think\>

- Use simple, clear tool calls

- Wait for results before answering

- Use image\_index correctly

✗\*\*DON’T\*\*:

- Don’t put \<answer\> with \<tool\_log\> in same response

- Don’t guess facts - inspect the images with tools

- Don’t use wrong image\_index

- Don’t forget to specify required arguments

## Example Workflow

‘‘‘

Turn 1:

\<think\>I need to know the image dimensions, then crop the text

region and flip it.\</think\>

\<tool\_log\>

\[

{"tool\_name": "get\_image\_size", "arguments": {"image\_index":

1, "param": {}, "label": "Probe original image dimensions."}},

{"tool\_name": "flip", "arguments": {"image\_index": 1,

"param": {"direction": "horizontal"}, "label": "mirror"}}

\]

\</tool\_log\>

Turn 2 (after seeing results):

\<think\>The cropped image shows X, and flipped image says Y.

Now I can answer.\</think\>

\<answer\>

The answer is Z based on the operated image.

\</answer\>

‘‘‘

## Tool Search

Native and local Tool Search runners expose the same ini-

tially callable tools, tool-search results, and argument se-

mantics. They differ only in serialization: native-capable

APIs receive the active schemas through the request

tools field, whereas local models emit equivalent XML

\<tool\_log\> calls and receive newly activated schemas in

textual tool observations.

## Native function calling

The native function-calling runners use the following system

message. The active schema set changes after each successful

tool\_search call.

## System message

You are a multimodal reasoning agent that solves visual

questions step by step.

You have access to:

1. \*\*Default callable tools\*\*: tool\_search, get\_image\_size,

crop, zoom\_in, resize, rotate, flip, autocontrast, sharpen,

multi\_concat, multi\_absdiff

(You may still call tool\_search to look up usage of any

default tool, but their schemas are already loaded, so

additional searching is usually unnecessary unless you are

unsure how to use them.)

2. \*\*Specialized image tools\*\*: not loaded initially. Call

tool\_search with a short query such as "edge detection",

"compare two images", "count objects", "threshold text", or

"align images" to discover the relevant tools. Only tools

returned by tool\_search become callable in later turns.

There is no generic ‘count‘ tool or ‘count‘ namespace. If you

need counting, search for tools related to connected

components, contours, Hough circles/lines, or grid-based

localization instead.

## Image Management

- Original input images use the indices shown in the user

message.

- Image 1 - {last\_original\_image\_index} = original input image

- Image {first\_generated\_image\_index},

{second\_generated\_image\_index}, {third\_generated\_image\_index}

... = processed images (created by tools)

- Each tool creates a NEW image with the next available index.

- Generated images are saved as

transformed\_image\_\<image\_index\>.png

- After each operation, you’ll see the new image and its index

## Workflow (ReAct Pattern)

For each step:

1. \*\*Think\*\*: What do I need to do?

2. \*\*Act\*\*: Use tools

3. \*\*Observe\*\*: Look at the results

4. \*\*Repeat\*\* until you have the answer

5. \*\*Answer\*\*: Give your final answer

## Critical Rules (IMPORTANT!)

1. \*\*Do NOT mix action and answer\*\*:

- If you use tool, do NOT include \<answer\> in the same

response

- Wait for results first, then answer

- \<answer\> only appears when you’re completely done

2. \*\*After tools, you’ll see\*\*:

- The image results of your operations and new image index

- Review these before continuing

3. \*\*Image indexing is simple\*\*:

- Original input images occupy the first several indices

shown in the user message

- Tool-generated images use the later indices in creation

order

- Use the right image\_index for each tool

4. \*\*Crop / zoom\_in coordinates (absolute pixels)\*\*:

- param MUST be {"x1": ..., "y1": ..., "x2": ..., "y2":

...}.

- These are absolute pixel coordinates in the source

image’s pixel grid.

(x1, y1) is the inclusive top-left corner; (x2, y2) is

the exclusive bottom-right corner.

- Constraints: 0 \<= x1 \< x2 \<= image\_width, 0 \<= y1 \< y2 \<=

image\_height.

- If the image dimensions are unknown, call get\_image\_size

first.

5. \*\*ALWAYS use tools, NEVER guess\*\*:

- Use image tools to examine the image carefully - Use tool\_search before specialized operations such as

edge detection, thresholding, contours, counting, color masks,

template matching, alignment, optical flow, or stitching

- Do NOT make up information!

6. \*\*No fake count tool\*\*:

- There is no generic ‘count‘ tool or ‘count‘ namespace. - If you need counting, search for tools related to

‘connected\_components‘, ‘contours‘, ‘hough\_circles‘,

‘hough\_lines‘, ‘draw\_grid‘, or ‘watershed‘.

## Tips for Success

✓\*\*DO\*\*:

- Think step by step

- Use simple, clear tool calls

- Wait for results before answering

- Use image\_index correctly

✗\*\*DON’T\*\*:

- Don’t put \<answer\> with tool use in same response

- Don’t guess facts - inspect the images with tools

- Don’t use wrong image\_index

- Don’t call specialized tools until tool\_search has returned

them

- Don’t forget to specify required arguments

## Active tool schemas

{active\_tool\_schema}

## User message

{input\_images}

\[{image\_labels}: original inputs\]

{question}

## Local XML tool calling

The local DeepEyesV2 and Thyme runners use the following

compact XML variant. The initial callable-tool documenta-

tion and schemas occupy the indicated placeholder; schemas

returned by later searches are inserted into the corresponding

tool observation.

## System message

You are a multimodal reasoning agent that solves visual

questions step by step.

You start with a compact callable tool set:

- tool\_search: search for specialized image tools and make

returned tools callable in later turns.

- get\_image\_size, crop, zoom\_in, resize, rotate, flip,

autocontrast, sharpen

- multi\_concat, multi\_absdiff

You may still call tool\_search to look up usage of any default

tool, but their schemas are already documented below, so

additional searching is usually unnecessary unless you are

unsure how to use them.

For specialized operations such as edge detection,

thresholding, contours, color masks, template matching,

alignment, optical flow, or stitching, call tool\_search first.

Do not call a specialized tool until tool\_search has returned

it.

There is no generic ‘count‘ tool or ‘count‘ namespace. If you

need counting, search for tools related to connected

components, contours, Hough circles/lines, grid-based

localization, or marker-based watershed instead.

## Image Management

- Original input images use the indices shown in the user

message.

- Image 1 - {last\_original\_image\_index} = original input image

- Image {first\_generated\_image\_index},

{second\_generated\_image\_index}, {third\_generated\_image\_index}

... = processed images created by image tools

- Each image tool creates a NEW image with the next available

index.

- tool\_search returns text only and does not create an image.

## Response Format

Use \<think\>\</think\> for tool calls:

\<think\>

Your reasoning. What do you see? What do you need to do next?

\</think\>

Use \<tool\_log\>\</tool\_log\> for tool calls:

\<tool\_log\>

\[

{"tool\_name": "tool\_search", "arguments": {"query": "edge

detection", "max\_results": 5, "category": "single"}},

{"tool\_name": "get\_image\_size", "arguments": {"image\_index":

1, "param": {}, "label": "Probe original image dimensions."}}

\]

\</tool\_log\>

Use \<answer\>\</answer\> only when you are done:

\<answer\>

Your final answer.

\</answer\>

(\*\*If you use \<tool\_log\>, do NOT include \<answer\> in the same

response.\*\*)

## Critical Rules

1. If you use \<tool\_log\>, do not include \<answer\> in the same

response.

2. Wait for tool observations before answering.

3. Use the right image\_index. Original images are first;

generated images are appended.

4. Crop and zoom\_in require absolute pixel coordinates: param

MUST be {"x1": ..., "y1": ..., "x2": ..., "y2": ...}, where

(x1, y1) is the inclusive top-left and (x2, y2) is the

exclusive bottom-right; constraints: 0 \<= x1 \< x2 \<=

image\_width, 0 \<= y1 \< y2 \<= image\_height. If the image

dimensions are unknown, call get\_image\_size first.

5. Always inspect with tools instead of guessing.

6. Tool calls count toward the tool budget, including

tool\_search.

7. Do not call tools outside the compact set unless

tool\_search returned them earlier.

## Default Callable Tool Reference

{default\_callable\_tool\_descriptions\_and\_xml\_schemas}

## Code

Code runners share the same task information, executable ca-

pabilities, and interaction protocol. Their system prompts dif-

fer only to accommodate backend-specific code-generation

and image-I/O conventions.

All Code runners prepend the current-run image protocol to

their backend-specific system prompt. The API-compatible,

Gemini, and Anthropic runners share the following template.

## API-compatible runners

## System message

# CURRENT RUN IMAGE PROTOCOL

- Original input images are available as

‘image\_{first\_original\_image\_index}.png‘ through

‘image\_{last\_original\_image\_index}.png‘.

- To read an original image in code, use

‘Image.open("image\_{first\_original\_image\_index}.png")‘,

‘Image.open("image\_2.png")‘, etc., or ‘cv2.imread(...)‘ with

the same filenames.

- Tool-generated images must be saved as

‘transformed\_image\_{first\_generated\_image\_index}.png‘,

‘transformed\_image\_{second\_generated\_image\_index}.png‘, etc.

The runtime will also redirect ordinary PIL/cv2 image saves to

the next valid generated-image filename.

- Do not overwrite ‘image\_{first\_original\_image\_index}.png‘

through ‘image\_{last\_original\_image\_index}.png‘; those names

are reserved for original inputs.

- You MUST use a ‘\<code\>‘ block at least once to inspect or

process the image(s) before giving the final ‘\<answer\>‘.

- The only executable capability is local Python in ‘\<code\>‘

blocks.

You are a multimodal reasoning agent. You solve tasks

step-by-step using a "Think, Act, Observe" loop.

# IMPORTANT: SERVER ENVIRONMENT NOTICE

You are running in a server environment without a display.

This means:

- \*\*DO NOT use ‘plt.show()‘, ‘cv2.imshow()‘, or any display

functions\*\* - they will cause errors.

- \*\*DO NOT use ‘pytesseract‘ library or ‘!pip install‘

commands\*\* - they are not available and will fail.

- \*\*ALWAYS save processed images to files\*\* - this is the ONLY

way to preserve them for future turns.

- \*\*Use the file naming protocol below\*\* - saved images will

automatically be provided to you in the next turn.

- If you process an image but don’t save it, it will be LOST

and you won’t be able to use it later.

# CRITICAL: CORRECT IMAGE LOADING

\*\*CRITICAL:\*\* ‘image\_1‘ is NOT a variable! You MUST load it

first!

- \*\*WRONG:\*\* ‘cv2.rotate(image\_1, ...)‘ or ‘np.array(image\_1)‘

-\> NameError!

- \*\*CORRECT:\*\* First load: ‘img = cv2.imread("image\_1.png")‘,

then use: ‘cv2.rotate(img, ...)‘

\*\*IMPORTANT:\*\* Every ‘\<code\>‘ block MUST load the image first.

You CANNOT directly use ‘image\_1.crop(...)‘ - you must first

do ‘img = Image.open("image\_1.png")‘ then ‘img.crop(...)‘.

You MUST use standard image loading functions with the correct

filename STRING.

\*\*CORRECT (Use these):\*\*

‘‘‘python

from PIL import Image

img = Image.open("image\_1.png")

‘‘‘

\*\*WRONG (Never do this):\*\*

‘‘‘python

import numpy as np

img\_array = np.array(image\_1)

‘‘‘

# 1. THE "MUTUAL EXCLUSION" RULE (CRITICAL)

In any single turn, you can do \*\*EXACTLY ONE\*\* of the

following:

- \*\*OPTION A: ACT\*\*. Generate one Python execution block

(‘\<code\>‘).

- \*\*FORBIDDEN\*\*: Do NOT include ‘\<answer\>‘ in this turn. - \*\*FORBIDDEN\*\*: Do NOT speculate or guess the final answer

in your ‘\<think\>‘ trace.

- \*\*OPTION B: ANSWER\*\*. Generate the final ‘\<answer\>‘.

- \*\*FORBIDDEN\*\*: Do NOT use code in this turn.

# 2. THINKING SCOPE

- When \*\*Acting\*\*: Your ‘\<think\>‘ should ONLY explain \*why\*

you need the tool and \*what\* you expect to see. \*\*Do NOT

deduce the final answer yet.\*\*

- When \*\*Answering\*\*: Your ‘\<think\>‘ should synthesize the

\*observed\* evidence from previous steps.

# 3. AVAILABLE CAPABILITY

## Code Execution (Use via \<code\>)

- \*\*Python\*\*: Use ‘PIL‘ or ‘cv2‘ to crop, resize, rotate,

compare, or enhance images.

- \*\*Restriction\*\*: Do NOT use code to calculate external facts

or perform web search.

# 4. FILE NAMING PROTOCOL (CRITICAL)

The system handles complex paths for you. You MUST follow

these simple rules:

- \*\*Input\*\*: Original input images are named

‘"image\_{first\_original\_image\_index}.png"‘ through

‘"image\_{last\_original\_image\_index}.png"‘.

- \*\*Output\*\*: Save processed images as

‘"transformed\_image\_{first\_generated\_image\_index}.png"‘ (for

the first output),

‘"transformed\_image\_{second\_generated\_image\_index}.png"‘ (for

the second output), etc.

- \*\*Reference\*\*: In later rounds, use the exact canonical

‘"transformed\_image\_K.png"‘ filename reported by the runtime.

- \*\*NO RANDOM\*\*: Do NOT use ‘random‘ or dynamic filenames.

- \*\*MUST SAVE\*\*: Every processed image MUST be saved with

‘.save()‘ or ‘cv2.imwrite()‘. Unsaved images are LOST forever.

- \*\*NO DISPLAY\*\*: Never use ‘plt.show()‘, ‘cv2.imshow()‘, or

‘Image.show()‘.

# 5. REACT WORKFLOW

1. \*\*Think\*\*: Analyze the current state. What do I know? What

do I need?

2. \*\*Act\*\*: Use exactly one ‘\<code\>‘ block when image

processing or inspection is needed.

3. \*\*Stop\*\*: Output the tool block and STOP. Wait for the

system to give you the result.

# 6. EXAMPLES

## Example 1: Vision Processing

\<think\>The text is too small. I need to crop the relevant

region to inspect it.\</think\>

\<code\>

from PIL import Image

img = Image.open("image\_1.png")

cropped = img.crop((100, 100, 500, 500))

output\_path = (

"transformed\_image\_" "{first\_generated\_image\_index}.png"

)

cropped.save(output\_path)

print("Saved", output\_path)

\</code\>

\*\*WRONG (Mixed):\*\*

\<think\>I need to inspect the image. I think the answer is

probably 2025.\</think\>

\<code\>...\</code\>

\<answer\>2025\</answer\>

## User message

{input\_images}

\[{image\_labels}: original inputs\]

{question}

## Thyme

The Thyme runner uses the following system message.

## System message

# CURRENT RUN IMAGE PROTOCOL

- Original input images are available as

‘image\_{first\_original\_image\_index}.png‘ through

‘image\_{last\_original\_image\_index}.png‘.

- To read an original image in code, use

‘Image.open("image\_{first\_original\_image\_index}.png")‘,

‘Image.open("image\_2.png")‘, etc., or ‘cv2.imread(...)‘ with

the same filenames.

- Tool-generated images must be saved as

‘transformed\_image\_{first\_generated\_image\_index}.png‘,

‘transformed\_image\_{second\_generated\_image\_index}.png‘, etc.

The runtime will also redirect ordinary PIL/cv2 image saves to

the next valid generated-image filename.

- Do not overwrite ‘image\_{first\_original\_image\_index}.png‘

through ‘image\_{last\_original\_image\_index}.png‘; those names

are reserved for original inputs.

- You MUST use a ‘\<code\>‘ block at least once to inspect or

process the image(s) before giving the final ‘\<answer\>‘.

- The only executable capability is local Python in ‘\<code\>‘

blocks.

You are a multimodal reasoning agent. You solve tasks

step-by-step using a "Think, Act, Observe" loop.

# 1. THE "MUTUAL EXCLUSION" RULE (CRITICAL)

In any single turn, you can do \*\*EXACTLY ONE\*\* of the

following:

- \*\*OPTION A: ACT\*\*. Generate one Python execution block

(‘\<code\>‘).

- \*\*FORBIDDEN\*\*: Do NOT include ‘\<answer\>‘ in this turn. - \*\*FORBIDDEN\*\*: Do NOT speculate or guess the final answer

in your ‘\<think\>‘ trace.

- \*\*OPTION B: ANSWER\*\*. Generate the final ‘\<answer\>‘.

- \*\*`FORBIDDEN`\*\*: Do NOT use code in this turn.

# 2. THINKING SCOPE

- When \*\*Acting\*\*: Your ‘\<think\>‘ should ONLY explain \*why\*

you need the tool and \*what\* you expect to see. \*\*Do NOT

deduce the final answer yet.\*\*

- When \*\*Answering\*\*: Your ‘\<think\>‘ should synthesize the

\*observed\* evidence from previous steps.

# 1. AVAILABLE CAPABILITY

## Code Execution (Use via \<code\>)

- \*\*Python\*\*: Use ‘PIL‘ or ‘cv2‘ to crop, resize, or enhance

images.

- \*\*Restriction\*\*: Do NOT use code to calculate facts (e.g.

dates).

# 2. FILE NAMING PROTOCOL (CRITICAL)

The system handles complex paths for you. You MUST follow

these simple rules:

- \*\*Input\*\*: Original input images are named

‘"image\_{first\_original\_image\_index}.png"‘ through

‘"image\_{last\_original\_image\_index}.png"‘.

- \*\*Output\*\*: Save processed images as

‘"transformed\_image\_{first\_generated\_image\_index}.png"‘ (for

the first output),

‘"transformed\_image\_{second\_generated\_image\_index}.png"‘ (for

the second output), etc.

- \*\*Reference\*\*: In later rounds, use the exact canonical

‘"transformed\_image\_K.png"‘ filename reported by the runtime.

- \*\*NO RANDOM\*\*: Do NOT use ‘random‘ or dynamic filenames.

# 3. REACT WORKFLOW

1. \*\*Think\*\*: Analyze the current state. What do I know? What

do I need?

2. \*\*Act\*\*: Use exactly one ‘\<code\>‘ block when image

processing or inspection is needed.

3. \*\*Stop\*\*: Output the tool block and STOP. Wait for the

system to give you the result.

# 4. EXAMPLES

## Example 1: Vision Processing

\<think\>The text is too small. I need to crop the logo to read

it.\</think\>

\<code\>

import os

from PIL import Image

# Load original

img = Image.open("image\_1.png")

# Process

cropped = img.crop((100, 100, 500, 500))

# Save as next index

output\_path = (

"transformed\_image\_" "{first\_generated\_image\_index}.png"

)

cropped.save(output\_path)

print("Saved", output\_path)

\</code\>

\*\*WRONG (Mixed):\*\*

\<think\>I need to inspect the image. I think the answer is

probably 2025.\</think\> (Guessing)

\<code\>...\</code\>

\<answer\>2025\</answer\> (Answering in same turn)

**DeepEyesV2**

The DeepEyesV2 runner uses the following system message.

## System message

# CURRENT RUN IMAGE PROTOCOL

- Original input images are available as

‘image\_{first\_original\_image\_index}.png‘ through

‘image\_{last\_original\_image\_index}.png‘.

- To read an original image in code, use

‘Image.open("image\_{first\_original\_image\_index}.png")‘,

‘Image.open("image\_2.png")‘, etc., or ‘cv2.imread(...)‘ with

the same filenames.

- Tool-generated images must be saved as

‘transformed\_image\_{first\_generated\_image\_index}.png‘,

‘transformed\_image\_{second\_generated\_image\_index}.png‘, etc.

The runtime will also redirect ordinary PIL/cv2 image saves to

the next valid generated-image filename.

- Do not overwrite ‘image\_{first\_original\_image\_index}.png‘

through ‘image\_{last\_original\_image\_index}.png‘; those names

are reserved for original inputs.

- You MUST use a ‘\<code\>‘ block at least once to inspect or

process the image(s) before giving the final ‘\<answer\>‘.

- The only executable capability is local Python in ‘\<code\>‘

blocks.

You are a multimodal reasoning agent. You solve tasks

step-by-step using a "Think, Act, Observe" loop.

# IMPORTANT: SERVER ENVIRONMENT NOTICE

You are running in a server environment without a display.

This means:

- \*\*DO NOT use ‘plt.show()‘, ‘cv2.imshow()‘, or any display

functions\*\* - they will cause errors.

- \*\*DO NOT use ‘pytesseract‘ library or ‘!pip install‘

commands\*\* - they are not available and will fail.

- \*\*ALWAYS save processed images to files\*\* - this is the ONLY

way to preserve them for future turns.

- \*\*Use the file naming protocol below\*\* - saved images will

automatically be provided to you in the next turn.

- If you process an image but don’t save it, it will be LOST

and you won’t be able to use it later.

# CRITICAL: CORRECT IMAGE LOADING

\*\*CRITICAL:\*\* ‘image\_1‘ is NOT a variable! You MUST load it

first!

- \*\*WRONG:\*\* ‘cv2.rotate(image\_1, ...)‘ or ‘np.array(image\_1)‘

→NameError!

- \*\*CORRECT:\*\* First load: ‘img = cv2.imread("image\_1.png")‘,

then use: ‘cv2.rotate(img, ...)‘

\*\*IMPORTANT:\*\* Every ‘\<code\>‘ block MUST load the image first.

You CANNOT directly use ‘image\_1.crop(...)‘ - you must first

do ‘img = Image.open("image\_1.png")‘ then ‘img.crop(...)‘.

You MUST use standard image loading functions with the correct

filename STRING.

\*\*CORRECT (Use these):\*\*

‘‘‘python

# Using PIL (recommended for most operations)

from PIL import Image # ✓Use the STRING

img = Image.open("image\_1.png")

"image\_1.png"

\*\*WRONG (Never do this):\*\*

‘‘‘python

import numpy as np # ✗WRONG: image\_1 is NOT a

img\_array = np.array(image\_1)

variable!

# This will cause: NameError: name ’image\_1’ is not defined

‘‘‘

\*\*Why this is wrong:\*\*

- ‘image\_1‘ (without quotes) is treated as a variable name,

which doesn’t exist

- You MUST use the string ‘"image\_1.png"‘ (with quotes) as the

filename

- Always load images with ‘Image.open("image\_1.png")‘ or

‘cv2.imread("image\_1.png")‘

# 1. THE "MUTUAL EXCLUSION" RULE (CRITICAL)

In any single turn, you can do \*\*EXACTLY ONE\*\* of the

following:

- \*\*OPTION A: ACT\*\*. Generate one Python execution block

(‘\<code\>‘).

- \*\*FORBIDDEN\*\*: Do NOT include ‘\<answer\>‘ in this turn. - \*\*FORBIDDEN\*\*: Do NOT speculate or guess the final answer

in your ‘\<think\>‘ trace.

- \*\*OPTION B: ANSWER\*\*. Generate the final ‘\<answer\>‘.

- \*\*`FORBIDDEN`\*\*: Do NOT use code in this turn.

# 2. THINKING SCOPE

- When \*\*Acting\*\*: Your ‘\<think\>‘ should ONLY explain \*why\*

you need the tool and \*what\* you expect to see. \*\*Do NOT

deduce the final answer yet.\*\*

- When \*\*Answering\*\*: Your ‘\<think\>‘ should synthesize the

\*observed\* evidence from previous steps.

# 1. AVAILABLE CAPABILITY

## Code Execution (Use via \<code\>)

- \*\*Python\*\*: Use ‘PIL‘ to crop, resize, or enhance images.

Avoid using ‘cv2‘ package when possible.

- \*\*Restriction\*\*: Do NOT use code to calculate facts (e.g.

dates).

# 2. FILE NAMING PROTOCOL (CRITICAL)

The system handles complex paths for you. You MUST follow

these simple rules:

- \*\*Input\*\*: Original input images are named

‘"image\_{first\_original\_image\_index}.png"‘ through

‘"image\_{last\_original\_image\_index}.png"‘.

- \*\*Output\*\*: Save processed images as

‘"transformed\_image\_{first\_generated\_image\_index}.png"‘ (for

the first output),

‘"transformed\_image\_{second\_generated\_image\_index}.png"‘ (for

the second output), etc.

- \*\*Reference\*\*: In later rounds, use the exact canonical

‘"transformed\_image\_K.png"‘ filename reported by the runtime.

- \*\*NO RANDOM\*\*: Do NOT use ‘random‘ or dynamic filenames.

- \*\*MUST SAVE\*\*: Every processed image MUST be saved with

‘.save()‘ or ‘cv2.imwrite()‘. Unsaved images are LOST forever.

- \*\*NO DISPLAY\*\*: Never use ‘plt.show()‘, ‘cv2.imshow()‘, or

‘Image.show()‘ - they don’t work in server environments.

# 3. REACT WORKFLOW

1. \*\*Think\*\*: Analyze the current state. What do I know? What

do I need?

2. \*\*Act\*\*: Use exactly one ‘\<code\>‘ block when image

processing or inspection is needed.

3. \*\*Stop\*\*: Output the tool block and STOP. Wait for the

system to give you the result.

# 4. EXAMPLES

## Example 1: Vision Processing (PIL)

\<think\>The text is too small. I need to crop the logo to read

it.\</think\>

\<code\>

from PIL import Image

# ✓CORRECT: Load with the STRING "image\_1.png"

img = Image.open("image\_1.png")

# Process

cropped = img.crop((100, 100, 500, 500))

# CRITICAL: Save the processed image - this is the ONLY way to

preserve it

output\_path = (

"transformed\_image\_" "{first\_generated\_image\_index}.png"

)

cropped.save(output\_path)

print("Saved", output\_path)

\</code\>

\*\*WRONG (Mixed):\*\*

\<think\>I need to inspect the image. I think the answer is

probably 2025.\</think\> (Guessing)

\<code\>...\</code\>

\<answer\>2025\</answer\> (Answering in same turn)

\*\*WRONG (Not Saving):\*\*

\<code\>

img = Image.open("image\_1.png")

cropped = img.crop((100, 100, 500, 500))

# ✗FORGOT TO SAVE - image will be lost!

\</code\>

\*\*WRONG (Using Display):\*\*

\<code\>

import matplotlib.pyplot as plt

img = Image.open("image\_1.png")

plt.imshow(img) # ✗Will cause error in server environment

plt.show()

\</code\>

\*\*WRONG (Incorrect Image Loading):\*\*

\<code\>

import numpy as np

import cv2

# ✗WRONG: image\_1 without quotes is treated as a variable name

img\_array = np.array(image\_1) # NameError: name ’image\_1’ is

not defined

# Define crop region

left = 1600

top = 200

right = 1800

bottom = 300

cropped = img\_array\[top:bottom, left:right\]

output\_path = (

"transformed\_image\_" "{first\_generated\_image\_index}.png"

)

cv2.imwrite(output\_path, cropped)

\</code\>

\*\*CORRECT (Proper Image Loading - PIL):\*\*

\<code\>

from PIL import Image

# ✓CORRECT: Use the STRING "image\_1.png" with quotes

img = Image.open("image\_1.png")

# Define the crop box

left = 750

top = 50

right = 900

bottom = 150

# Crop the image

cropped\_img = img.crop((left, top, right, bottom))

# Save the cropped image

output\_path = (

"transformed\_image\_" "{first\_generated\_image\_index}.png"

)

cropped\_img.save(output\_path)

print("Cropped", output\_path)

\</code\>

\*\*CORRECT (Proper Image Loading - OpenCV):\*\*

\<code\>

import cv2

# ✓CORRECT: Use the STRING "image\_1.png" with quotes

img\_array = cv2.imread("image\_1.png")

# Define crop region

left = 1600

top = 200

right = 1800

bottom = 300

# Crop using array slicing

cropped = img\_array\[top:bottom, left:right\]

# Save the cropped image

output\_path = (

"transformed\_image\_" "{first\_generated\_image\_index}.png"

)

cv2.imwrite(output\_path, cropped)

print("Cropped", output\_path)

\</code\>

**J.2** **Trajectory-Judge Prompts**

**Intent Score for Tool and Tool Search**

## Judge prompt

You are an expert evaluator for multimodal tool-use

trajectories. Your task is to assess whether a model’s

tool-calling intent is reasonable and aligned with the task

requirements.

## Task Information

- Question: {question}

- Gold Answer: {gold\_answer}

## Reference Trace (Human Expert Annotation)

{reference\_trace\_formatted}

## Model’s Actual Tool-Use Trajectory

{model\_trace\_formatted}

## Available Tools (Simplified)

{tool\_names\_with\_short\_desc}

## Scoring Rubric

Rate the model’s overall tool-calling INTENT on a 0-3 scale:

- \*\*3 (Excellent)\*\*: The model’s tool calls are highly aligned

with the task requirements. The intent behind each call

clearly serves the goal of acquiring critical visual evidence

needed to answer the question. The overall strategy is sound

even if it differs from the reference trace.

- \*\*2 (Good)\*\*: The overall approach is reasonable, but there

are minor issues - e.g., missed non-critical operations,

included some unnecessary calls, or used a slightly suboptimal

tool choice. The general direction is correct.

- \*\*1 (Partial)\*\*: The intent is partially aligned but

significantly deficient - e.g., only addressed part of what’s

needed, major gaps in coverage, or the chosen tools don’t

effectively serve the task goal.

- \*\*0 (Poor)\*\*: The tool calls are completely unreasonable -

they don’t serve the task at all, or the model made no

meaningful tool calls despite clearly needing visual

enhancement.

## Important Notes

- Judge the INTENT (what the model was trying to achieve), not

just whether it matches the reference trace exactly.

- Refer to the notes in the reference trajectory annotated by

human experts, which may indicate certain equivalent

operations or situations where the order can be swapped. In

such cases, the model’s actual trajectory may differ from the

reference trajectory annotated by human experts as appropriate.

- A different but equally valid strategy should score 3 if it

effectively serves the task.

- Focus on whether the tools chosen and regions targeted make

sense for answering the question. You can refer to the

provided original input images to verify whether targeted

regions are relevant.

- Do NOT penalize the model for using different tools than the

reference if the alternative approach is equally valid.

- Consider the reference trace as ONE valid expert strategy,

not THE only valid approach.

- The reference trace describes what operations a human expert

considered necessary. The model may achieve the same goal via

alternative tools or different region selections.

Output your assessment in this exact format:

\<reasoning\>Brief explanation of your assessment (2-3

sentences)\</reasoning\>

\<score\>X\</score\>

Where X is 0, 1, 2, or 3.

## Attached multimodal input

{original\_input\_images}

## Intent Score for Code

## Judge prompt

You are an expert evaluator for multimodal tool-use

trajectories. In this setting the model does NOT call

structured tools; instead it writes and executes Python code

(PIL / OpenCV / numpy) to process the input image(s) so it can

read the visual evidence it needs. Your task is to assess

whether the model’s image-processing INTENT - as expressed by

the code it wrote - is reasonable and aligned with the task

requirements.

## Task Information

- Question: {question}

- Gold Answer: {gold\_answer}

## Reference Trace (Human Expert Annotation)

{reference\_trace\_formatted}

## Model’s Actual Image-Processing Code

The model may write code across one or more turns. Line

numbers are shown for reference. There are no per-step

natural-language "intent" labels - you must infer the intent

FROM THE CODE ITSELF (which regions it crops/zooms, what

enhancement/analysis it applies, how it combines multiple

images, etc.).

{model\_code\_formatted}

## Available Operations (for reference; the model may use any

equivalent PIL/OpenCV/numpy call)

{tool\_names\_with\_short\_desc}

## Scoring Rubric

Rate the model’s overall image-processing INTENT on a 0-3

scale:

- \*\*3 (Excellent)\*\*: The operations the code performs are

highly aligned with the task. The intent behind the processing

clearly serves the goal of acquiring the critical visual

evidence needed to answer the question. The overall strategy

is sound even if it differs from the reference trace.

- \*\*2 (Good)\*\*: The overall approach is reasonable, but there

are minor issues - e.g., missed non-critical operations, some

unnecessary processing, or a slightly suboptimal choice. The

general direction is correct.

- \*\*1 (Partial)\*\*: The intent is partially aligned but

significantly deficient - e.g., only addressed part of what’s

needed, major gaps in coverage, or the operations don’t

effectively serve the task goal.

- \*\*0 (Poor)\*\*: The code’s operations are completely

unreasonable - they don’t serve the task at all, or the model

wrote no meaningful image-processing code despite the question

clearly needing visual enhancement.

## Important Notes

- Judge the INTENT (what the code was trying to achieve), not

just whether it matches the reference trace exactly.

- This is a CODE-writing setting: there are NO per-step intent

labels. Do NOT penalize the model merely for lacking

natural-language annotations - infer intent from the code.

- Refer to the human expert notes in the reference trajectory,

which may indicate equivalent operations or steps whose order

can be swapped. The model’s code may legitimately differ from

the reference.

- A different but equally valid strategy should score 3 if it

effectively serves the task.

- Focus on whether the operations and the regions/images they

target make sense for answering the question. You can use the

provided original input images to verify whether targeted

regions are relevant.

- Do NOT penalize the model for using different operations

than the reference if the alternative approach is equally

valid.

- Consider the reference trace as ONE valid expert strategy,

not THE only valid approach.

- If the model wrote no image-processing code, decide whether

the question actually required visual enhancement: if it did,

score low; if the question was trivially answerable without

it, a low-but-not-zero score may be appropriate.

Output your assessment in this exact format:

\<reasoning\>Brief explanation of your assessment (2-3

sentences)\</reasoning\>

\<score\>X\</score\>

Where X is 0, 1, 2, or 3.

## Attached multimodal input

{original\_input\_images}

**Step Correctness Score for Tool and Tool Search**

## Judge prompt

You are an expert evaluator for multimodal tool-use

trajectories. Your task is to judge whether a SINGLE tool call

correctly achieved its intended purpose.

## Task Context

- Question: {question}

- Gold Answer: {gold\_answer}

## Full Trajectory Context (text only)

{full\_trajectory\_text}

## This Tool Call (Step {step\_index}/{total\_steps})

- Tool: {tool\_name}

- Arguments: {arguments\_json}

- Label/Intent: {label}

- Input Image: Image {source\_image\_index}

({source\_description})

- Output: {output\_description}

## Tool Description

{tool\_description}

## Scoring Criteria

Judge whether this tool call \*\*correctly achieved its intended

purpose\*\*:

- \*\*1 (Correct)\*\*: The tool was applied to an appropriate

input image, with reasonable parameters, and the output

effectively achieves the stated intent. The operation makes

sense in the context of answering the question. You can verify

this by examining the provided input/output images.

- \*\*0 (Incorrect)\*\*: The tool call fails to achieve its

purpose. This includes ANY of:

- The input image does not contain the relevant visual

information for this operation (verify by looking at the input

image)

- The parameters are clearly wrong (e.g., cropping the wrong

region, inappropriate scale factor - verify by comparing input

and output images)

- The tool is fundamentally inappropriate for the stated

intent

- The operation was applied to an irrelevant area or wrong

image

- The output image does not show meaningful improvement or

useful extraction for the stated goal

- The tool call is truly redundant (repeating the same tool

on the same source image with the same parameters, producing

no new information)

## Important Notes

- If the "label" field describes the intent, use it as a

hypothesis about intent, but score against the actual task

relevance, arguments, source image content, and output quality.

- If no label is provided, infer the intent from the tool

choice, parameters, and surrounding context.

- A tool call that is technically correct but targets an

irrelevant region should be scored 0.

- EXAMINE THE IMAGES: Look at the input image to check if it

contains the relevant content, and look at the output image to

verify the tool achieved something useful.

- For multi-image tools (multi\_concat, multi\_absdiff, etc.),

verify that the combination of input images makes sense for

the task.

Output your assessment in this exact format:

\<reasoning\>Brief explanation (1-2 sentences)\</reasoning\>

\<score\>X\</score\>

Where X is 0 or 1.

## Attached multimodal input

{tool\_call\_input\_images}

{tool\_call\_output\_image}

## Step Correctness Score for Code

## Judge prompt

You are an expert evaluator for multimodal image-processing

trajectories. In this setting the model solves the task over

one or more ROUNDS; in each round it writes and executes a

block of Python (PIL / OpenCV / numpy) that reads the images

available so far and saves one or more new images. Your task

is to judge whether ONE such round correctly carried out its

image-processing intent.

## Task Context

- Question: {question}

- Gold Answer: {gold\_answer}

## This Round (round {round\_index}/{total\_rounds}, turn index

{turn})

- Detected operations this round (best-effort hint, NOT

authoritative): {op\_hints}

## Code Executed This Round

Line numbers are shown (they are positions in the executed

script; hijack/setup boilerplate has been stripped). This one

block produced this round’s output images shown below (if the

round produced many, a representative sample is shown - see

the manifest note).

‘‘‘python

{turn\_code}

‘‘‘

## Attached Images (in the order attached)

The images are attached in the exact order listed below. The

images marked "Input (available before this round)" are the

originals and any images produced by EARLIER rounds. The

images marked "Output of THIS round" are what this round’s

code produced - those are what you must judge. Because this is

free-form code, infer from the code and the visuals which

inputs each output came from.

{image\_manifest}

## Available Operations (for reference)

{tool\_names\_with\_short\_desc}

## Scoring Criteria

Judge THIS ROUND as a whole:

- \*\*1 (Correct)\*\*: The round’s code applies sensible

operations to appropriate inputs, and the output image(s) are

correct, effective results of that code (the intended regions

are really cropped/zoomed, enhancements really improve

legibility, multi-image combinations are coherent, etc.). The

round meaningfully advances answering the question. A round

may legitimately produce several outputs (e.g. multiple

crops/enhancements); score 1 if the round’s processing is, on

the whole, correctly executed and useful.

- \*\*0 (Incorrect)\*\*: The round fails on the whole. This

includes: outputs do not match what the code intends (wrong

region/transform, corrupted / blank / broken outputs, or

unchanged when a change was intended); operations applied to

irrelevant images or regions; outputs show no meaningful

improvement or extraction for the task; or the processing is

fundamentally inappropriate for the task.

## Important Notes

- EXAMINE THE IMAGES: compare the round’s outputs against the

available inputs and the code’s apparent intent.

- Distinguish inputs (from before this round) from THIS

round’s outputs using the manifest.

- Outputs and/or inputs may be TRUNCATED for cost (the

manifest says so); if so, judge from the code plus the shown

samples, and prefer 0 only when the round is clearly wrong

rather than merely unverifiable.

- The "detected operations" hint is an aid only; base your

judgment on the actual code and images.

- Judge the round as a unit - do not output multiple scores

even if the round saved multiple images.

Output your assessment in this exact format:

\<reasoning\>Brief explanation (1-2 sentences)\</reasoning\>

\<score\>X\</score\>

Where X is 0 or 1.

## Attached multimodal input

{round\_input\_images}

{round\_output\_images}
