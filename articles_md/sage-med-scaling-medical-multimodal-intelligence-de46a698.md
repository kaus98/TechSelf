---
title: "Sage-Med: Scaling Medical Multimodal Intelligence"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.34575"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:25:37+00:00"
tags: []
---

# Sage-Med: Scaling Medical Multimodal Intelligence

_Original: https://arxiv.org/pdf/2611.34575_

 Website § GitHub

 Leaderboard HuggingFace **Sage-Med Team** Shanghai Artificial Intelligence Laboratory

Establishing effective scaling laws for medical multimodal large language models (MLLMs) remains a persistent and fundamental challenge. Our systematic evaluation shows that existing medical MLLMs tend to underperform frontier general-purpose MLLMs across a range of medical tasks, while scaling model size primarily improves text capabilities rather than multimodal perception, and enabling reasoning modes fails to close this visual gap. To investigate how medical multimodal intelligence scales in practice, we introduce Sage-Med-Preview, a 35B-parameter medical multimodal model with 3B activated parameters, built by combining stage-specific curation over 322.7 million candidate records with a progressive training curriculum spanning medical pretraining, staged supervised fine-tuning, and adaptive reinforcement learning. Across this curriculum, progressive supervised refinement and adaptive reinforcement learning yield consistent stagewise gains, substantially advancing both specialized visual understanding and medical language capabilities. Evaluated against 78 competing models across 238 clinical tasks spanning 61 public and 13 private multi-center benchmarks in more than 40 modalities, Sage-Med-Preview achieves an average score of 58.26% on the 31 public multimodal benchmarks. It outperforms the state-of-the-art open-source medical model Hulu-Med-235B- A22B at 50.99% and the general scientific model Intern-S2-Preview at 52.24%, and approaches the advanced proprietary model GPT-6.2-Sol across multiple tasks such as comprehensive multimodal understanding, report generation, and visual grounding. Although substantial challenges remain in complex medical reasoning and multi-step clinical workflows, this report provides empirical evidence, actionable dataset and training recipes, and a rigorous benchmark for scalable clinical multimodal intelligence.

Hulu-Med-30B-A3B Claude-Opus-4.6 Gemini-2.5-Flash GPT-6.2-Sol Sage-Med-Preview-35B-A3B (ours) ClinFusion-32B Hulu-Med-235B-A22B Claude-Opus-5.5 Gemini-4-Argon GPT-6.2-Astra

Multimodal benchmarks

Text-only benchmarks

Comp. multimodal understanding

31 public benchmarks Average score

14 public benchmarks Average score

5 benchmarks Accuracy

64.7

83.8

76.0 76.8 78.1

75.5 76.9

72.3

68.230B

51.0

68.7 69.7

48.7 48.9 49.2 49.7

65.4

235B

235B

Report generation

Medical visual grounding

Knowledge-intensive

6 benchmarks RaTEScore

3 benchmarks mIoU

MMMU Pro-Med Accuracy

43.8

59.2

58.7

54.3 54.7 55.5 56.1

235B

56.6 60.5

21.8 22.1

54.9

16.1 17.3

2.6

235B

235B

Spec. multimodal understanding

Comp. text understanding

15 benchmarks Accuracy

5 benchmarks Accuracy

65.0 65.3

90.2

78.4

83.4 83.6

81.2 82.4

235B

51.5 52.9

48.1 48.3

77.3

235B

235B

Medical reasoning

Private multi-center benchmarks

SuperGPQA-Med Accuracy

6 benchmarks Accuracy

87.8

67.5 72.3

55.9

50.3

49.2

72.0 72.7

44.3

50.0 54.3

47.8

235B

32.7 35.4

38.9

235B

**Figure 1** Performance comparison of Sage-Med-Preview and other leading LLMs across major benchmarks. Appendix S2.4 lists the benchmarks, metrics, and models of every panel.

## 1 Introduction

Medical image interpretation is a rate-limiting step in diagnostic care. Diagnostic capacity is distributed far less evenly than disease burden: shortages of radiologists, pathologists and other diagnostic specialists are projected to widen through 2050, and are most acute in the low- and middle-income regions that already carry the heaviest burden \[1\], so that the standard of interpretation a patient receives varies with where, and by whom, they are seen. Closing that gap requires more than assigning a label to an image: a clinically useful system must reach a judgment and express it in terms a colleague can act upon, placing perception and language within one model \[2, 3\]. Where the input is text, this has largely been achieved: large language models encode clinical knowledge at expert level \[4, 5\] and, once optimized for diagnostic dialogue, produce differential diagnoses more accurate than those of unassisted clinicians \[6, 7\]. On images, capability has instead accumulated one specialty at a time, in retinal imaging \[8\], dermatology \[9\] and computational pathology \[10, 11, 12, 13, 14\], with each model trained for a single specialty and adapted task by task rather than instructed in language across them. Medical multimodal large language models are intended to unite the two, and report broad gains across image and video tasks \[15, 16, 17\]. Efforts to organize their assessment around clinician-validated task taxonomies, however, have so far addressed text alone \[18, 19\].

Progress toward this unification has been rapid. Instruction tuning on image-caption pairs from the biomedical literature first allowed models to answer questions about medical images in natural language \[20, 21\]. A single generalist model then reached competitive performance across radiography, pathology and dermatology \[22\], and openly released medical model families showed this breadth to rest at least as much on the composition and curation of training data as on architecture \[23, 24\]. Inputs have since widened from single two-dimensional images to volumetric scans, whole-slide images, procedural videos and serial examinations \[25, 26, 27, 28\]; outputs, ranging answers to localized findings and diagnostic reports, are judged by blinded radiologists rather than by benchmark score alone \[29, 28\]. A smaller body of work places interpretation and synthesis in one model, over a narrow range of synthesis tasks, and finds the two mutually reinforcing \[30, 31\]. These gains are uneven across modalities, tasks and settings, and rest on curated datasets under controlled conditions; where image and text are presented together, accuracy tracks the informativeness of the text rather than of the image \[32\], so how much of a reported capability is derived from the image at all is seldom established. No such system is yet in routine diagnostic use, and what these models can be relied upon to do across a diagnostic pathway, and where that reliability ends, remains unclear.

Establishing effective scaling principles for medical MLLMs presents three challenges: **(1) limited data** (highquality medical image-text supervision remains scarce and unevenly distributed across specialties, modalities and conditions, while expert curation is costly; expanding training corpora therefore requires maintaining clinical accuracy and diversity as data volume increases \[23\]); **(2) effective adaptation** (general-purpose vision-language models provide a strong foundation, but translating heterogeneous medical data into specialist capabilities requires careful coordination of visual-language alignment, clinical knowledge acquisition and instruction learning; how to compose and sequence these training signals while preserving general capabilities remains an open design problem \[23, 33\]); and **(3) rigorous evaluation** (widely used benchmarks often assess isolated image-question pairs or examination-style cases, incompletely representing clinical workflows that require gathering information, integrating imaging with patient context and making sequential decisions \[34, 35, 19\]; documented quality defects include erroneous reference answers and questions answerable without inspecting the image \[36\], while overlap between training corpora and publicly available test data introduces a risk of contamination \[36, 33\]). Addressing these challenges requires scalable data curation, training strategies that integrate complementary sources of medical supervision, and rigorous evaluation grounded in clinical practice.

Here we investigate how medical multimodal large language models scale in practice and how well the resulting capabilities generalize across specialties and clinical settings. We introduce Sage-Med-Preview, a 35B-parameter medical multimodal model with 3B activated parameters initialized from Intern-S2-Preview, built by combining stage-specific data curation with a progressive training curriculum spanning medical pretraining, staged supervised fine-tuning, and adaptive reinforcement learning. We evaluate Sage-Med-Preview systematically across public

benchmarks and multi-center clinical datasets. Our main contributions are as follows:

- **Scalable medical data curation.** We assemble 322.7 million stage-indexed candidate records from over 200 public datasets, over 120 million biomedical literature records derived from 25 million source documents (including PDF documents, books and web pages), and more than 100 private resources. The resulting pool comprises 233.8 million multimodal and 88.9 million text-only records. Through source-aware evidence organization and three stage-specific, six-step curation pathways, we construct filtered pools of approximately 93.8 million records for pretraining, 69.6 million for supervised fine-tuning, and 0.3 million for reinforcement learning, spanning 51 fine-grained modality and 31 anatomical categories. We document the composition of each candidate pool, stage-wise retention after filtering, and the data mixtures used for training.

- **Progressive medical multimodal alignment.** We develop a curriculum combining continual pretraining on 83.8 million records and task-oriented mid-training on 28.1 million records, three-stage progressive supervised fine-tuning, and adaptive reinforcement learning with policy-conditioned difficulty sampling and independent reference replay, while retaining general-purpose supervision throughout specialization. Medical pretraining builds medical knowledge and visual–semantic alignment. The three fine-tuning stages then establish instruction alignment, broaden task coverage and refine reasoning-intensive tasks. Adaptive reinforcement learning finally focuses on tasks of informative difficulty and anchors updates to reference answers.

- **Comprehensive evaluation.** We evaluate Sage-Med-Preview alongside 78 general-purpose and medical models, comprising 69 open-source and nine proprietary models, on 238 clinical tasks from 61 public benchmarks and 13 private multi-center benchmarks contributed by 14 hospitals and institutions, covering more than 40 modalities under unified test splits and standardized scoring protocols. On the 31 public multimodal benchmarks, this evaluation shows that existing medical MLLMs still trail general-purpose MLLMs on 27 of them, which indicates that domain-specific training alone has not yet closed the gap to general foundation models. Sage-Med-Preview narrows this gap: it leads all open-source models on the same 31 benchmarks with an average score of 58.26%, and it outperforms the proprietary GPT-6.2-Sol in comprehensive multimodal understanding and report generation while performing comparably in visual grounding. This advantage also holds beyond public data. On the private multi-center benchmarks, Sage- Med-Preview is the strongest of all evaluated models, averaging 57.72% against 51.24% for GPT-6.2-Sol.

## 2 Sage-Med-Preview

### 2.1 Scaling Medical Training Data to over 300 Million Candidate Records

Recent medical vision–language foundation models, including MedGemma, Lingshu, Hulu-Med and ClinFusion, have demonstrated the value of combining medical images, biomedical knowledge and task-oriented supervision \[24, 23, 27, 28\]. Scaling these resources requires preserving evidence across heterogeneous source formats and matching supervision to distinct training objectives, as data composition and quality shape the utility of additional training data \[37, 38\]. We therefore combined source-aware evidence organization with stage-specific curation to assemble approximately 322.7 million stage-indexed candidate records: 232.8 million for the pretraining (PT), 87.4 million for supervised fine-tuning (SFT) and 2.5 million for reinforcement learning (RL) (Fig. 3b). The inventory contains approximately 233.8 million multimodal and 88.9 million text-only records. These counts describe candidates before stage-specific filtering, rather than the records used in individual training stages. Record definitions and inventory accounting are detailed in Supplementary Section S1.1.

#### 2.1.1 Data Collection and Source Organization

**Data sources and integration.** We integrated more than 200 public medical datasets, over 120 million biomedical literature records derived from 25 million source documents (including PDF documents, books and web pages),

and more than 100 private data resources, spanning image–text pairs, task collections and specialty imaging resources. As summarized in Fig. 3a, public resources and private corpora were processed through document extraction or dataset integration according to their source structure. For PDF documents and web page files, MinerU \[39\] extracted text and figures. Existing multimodal collections were standardized by checking media references and image–text pairing structure, normalizing metadata, and preserving available annotations and source context. Text-only and task-oriented resources were organized while retaining available references, source links and supervision targets. Modality, anatomical and medical-concept metadata were retained where available, supporting subsequent record selection and coverage analysis.

**Evidence organization and supervision.** The two processing routes converged on source-linked evidence: extracted figures were associated with their original legends, in-text references and relevant surrounding passages, whereas standardized dataset records retained their accompanying text, annotations and available source context (Fig. 3a). This evidence supported three curation operations: retaining usable supervision, refining deficient descriptions or responses, and synthesizing additional tasks supported by the source material. The resulting supervision was organized into four groups: image descriptions, question answering and reasoning, report generation, and visual grounding. Report supervision preserved available section structure, such as clinical history, findings and impression, while grounding required appropriate localization references or annotations. Source links were preserved throughout processing, allowing revised and synthesized targets to be checked against the available evidence during stage-specific filtering. Further details on evidence organization and supervision construction are provided in Supplementary Section S1.2.

#### 2.1.2 Stage-specific Data Filtering

The organized records and their source evidence supported three distinct six-stage curation pathways (Fig. 3c). PT emphasized medically relevant content and reliable image–text associations, SFT required accurate instruction– response demonstrations, and RL required reliable evaluation targets and informative model outcomes. Each pathway combined exclusion with the applicable revision, verification and routing operations. Intermediate and retained-pool counts in the figure are illustrative estimates; stage-wise accounting is provided in Supplementary Table S2.

**Pretraining.** The PT pathway processed 232.8 million candidate records. First, visual and textual usability checks assessed media accessibility, content readability and record completeness to exclude unusable inputs. Second, medical-content selection retained material relevant to medical or biomedical learning, removing accessible but out-of-domain content. Third, textual and visual deduplication identified repeated and near-identical records to limit redundant supervision, using MinHash-based text retrieval and image difference hashing. Fourth, image–text consistency assessment checked whether paired descriptions agreed with the associated images and available source context, identifying mismatches and unsupported claims. Fifth, caption rewriting and rechecking addressed descriptions that were incomplete, repetitive or weakly aligned but could be improved using the image, original legend and linked passages. Adequate descriptions were retained unchanged, and revised targets were verified against the source evidence. Sixth, image-quality assessment examined clarity, exposure, contrast, noise and artifacts using modality-specific criteria to exclude images whose degradation compromised interpretation. Textonly records underwent the applicable textual checks and bypassed image-dependent assessments. The pathway is summarized by an estimated retained pool of 93.8 million records. Selection criteria, duplicate detection and caption refinement are detailed in Supplementary Section S1.3.

**Supervised fine-tuning.** The SFT pathway processed 87.4 million candidate instruction–response records. First, rule-based screening checked required fields, conversation structure, media references and non-empty targets to establish valid training instances. Second, deduplication removed repeated instruction instances to limit redundant demonstrations. Third, language-model-assisted quality scoring assessed medical accuracy, instruction relevance, completeness, logical consistency and evidential support to screen the overall quality of each demonstration. The

main scoring branch required a score of at least 3 on a five-point scale, with source-specific acceptance rules applied in other branches. Fourth, length and format checks assessed whether responses met the task’s length and output requirements, including the required answer representation and structure. Fifth, task and reasoning verification assessed substantive correctness: direct answers were compared with reference targets, structured outputs with required fields, and image-grounded claims with visual evidence or annotations. Explicit reasoning was checked for internal consistency and support for intermediate claims. Sixth, retained-pool consolidation assembled accepted records into a common instruction pool for subsequent curriculum selection. The pathway is summarized by an estimated retained pool of 69.6 million records. Scoring criteria and task-verification procedures are provided in Supplementary Section S1.4.

**Reinforcement learning.** The RL pathway processed 2.5 million candidate records. First, prompt and schema checks established valid task specifications and input fields so that candidates could be presented and evaluated consistently. Second, task typing assigned the appropriate task family and evaluator, accounting for differences between closed-answer, open-ended and spatial outputs. Third, reference validation checked evaluation targets against original annotations or supporting source evidence, including numerical units, clinically important findings and spatial references where applicable. This step established the evaluation basis before model performance was used to estimate difficulty. Fourth, blind rollouts and task evaluation measured model performance. The answering model received task inputs without reference targets, which were available only to the evaluator. In the closed-answer branch, eight responses per prompt provided an initial estimate of model-relative difficulty. Fifth, difficulty-based routing prioritized prompts with two to six correct responses, favouring tasks on which the model could succeed but remained inconsistent. Other success-rate groups were routed to further selection, review or capability retention. Sixth, semantic checks and replay routing assessed agreement with reference conclusions and supporting evidence, complementing the earlier task evaluation. The grounding branch retained task-specific spatial verification, and eligible records were assigned to RL task families or supervised replay. These offline assessments established the initial candidate selection and routing before RL optimization. The figure summarizes the pathway with an estimated retained pool of approximately 0.3 million records. Reference validation, task-specific evaluators and routing rules are detailed in Supplementary Table S7 and Supplementary Section S1.5.

**Curated data coverage and allocation.** After filtering, the annotated image-reference subset of the curated multimodal data spans 15 modality groups (Fig. 3d) and 10 anatomical categories (Fig. 3f). Coverage is broad but uneven, with pathology, MRI and CT the most prevalent modality groups, and head and neck, thorax and abdomen/pelvis the most frequent anatomical categories. Complementary t-distributed stochastic neighbor embedding (t-SNE) projections visualize local structure in sampled image representations, coloured by modality (Fig. 3e) and anatomical category (Fig. 3g). Category mappings and analysis procedures are detailed in Supplementary Section S1.6. The retained pools provide candidates for subsequent training-stage allocation, with selected record counts reported separately in Supplementary Section S1.7 and Supplementary Table S11.

### 2.2 Model Architecture and Training

Sage-Med was initialized from Intern-S2-Preview, a 35-billion-parameter scientific multimodal foundation model \[40\]. We organized training into medical adaptation, progressive supervised fine-tuning (SFT) and adaptive reinforcement learning (RL), progressively shifting the emphasis from medical knowledge and visual–semantic alignment to instruction following and reward-guided policy refinement (Fig. 2c). Medical adaptation combined continual pretraining with task-oriented mid-training. Three successive SFT stages then expanded medical instruction coverage and selectively introduced more demanding supervision, while retaining examples from earlier stages. Finally, adaptive RL allocated rollouts according to the evolving policy, alongside independent reference-based supervision on medical and general-purpose tasks.

#### 2.2.1 Medical Multimodal Knowledge Pretraining

Continual pretraining used 83.8 million records comprising medical image–text pairs, document-derived evidence, textual medical knowledge and supplementary scientific content. These records were assembled through the source integration and stage-specific filtering procedures described in Section 2.1.2. Image-associated text provided supervision linking visual content to medical descriptions and concepts, whereas text-only records extended coverage of medical terminology and knowledge. This stage provided broad medical-domain exposure before the introduction of more task-oriented training mixtures.

Mid-training used 28.1 million records to introduce task structure alongside continued medical and scientific supervision. The mixture combined medical task data and knowledge-and-reasoning examples with sampled pretraining records and general scientific examples. Question–response formats increased the emphasis on using knowledge to address explicit requests, while the retained pretraining material maintained broader content coverage. The transition from continual pretraining to mid-training therefore shifted the data mixture towards task-oriented learning before the subsequent SFT curriculum.

#### 2.2.2 Progressive Supervised Fine-tuning

Progressive SFT organized medical instruction learning around three successive priorities: instruction alignment, task diversification and selective refinement (Fig. 2c). The curriculum established coverage of medical requests and response formats, expanded image-conditioned tasks, and then introduced targeted supervision for difficult examples and explicit reasoning. Medical and general-purpose supervision were retained across stages, with selected earlier-stage examples incorporated into later mixtures. The reported stage sizes describe complete training mixtures, including replay, and are not mutually exclusive sample counts.

**Instruction alignment.** Stage 1 used 6.1 million records to align medical responses with explicit instructions across text-only, single-image and multi-image inputs. Medical question answering, report generation, visual grounding and selected reasoning tasks linked medical knowledge and visual evidence to different response requirements. The length-stratified medical subset contained approximately 25% short (up to 64 characters), 50% medium-length (65–512 characters) and 25% long (more than 512 characters) reference responses, providing supervision across different levels of response detail. Focused questions were paired with concise answers, whereas explanatory tasks supplied more extended responses; conversational examples additionally supervised the use of context across turns. General-purpose examples complemented these medical tasks with broader instructionfollowing supervision. Together, these components established initial coverage of task-appropriate answers, explanations and interactions for the subsequent expansion of multimodal tasks.

**Task diversification.** Stage 2 used 9.6 million records to broaden image-conditioned instruction learning through additional medical visual tasks and task collections. The mixture comprised approximately 60% multimodal and 40% text-only records, combining expanded visual-task supervision with continued text-based instruction learning. Visual tasks required image content to be used according to the request, with reference outputs ranging from focused answers and localization outputs to longer medical descriptions. Medical text and general-purpose examples complemented this supervision with knowledge-based responses and broader instructions. A dedicated Stage 1 replay component accounted for approximately 1.6% of the complete mixture, retaining supervision on selected earlier tasks and response formats as additional task collections were introduced. This stage thus broadened medical visual-task coverage while continuing to train on textual instructions and previously introduced requests.

**Selective refinement.** Stage 3 used 6.2 million records to combine targeted supervision for difficult tasks and explicit reasoning with broader medical instruction learning. The mixture comprised approximately 53% multimodal and 47% text-only records, retaining substantial coverage of both image-conditioned and textual tasks. Dedicated difficult-example and chain-of-thought pools accounted for approximately 8.5% and 13% of the complete mixture, respectively. The former concentrated supervision on selected challenging questions, whereas the latter

provided intermediate reasoning steps alongside final answers. A separate replay component from Stages 1 and 2 contributed approximately 7% of the complete mixture, maintaining supervision on earlier tasks alongside broader medical and general-purpose examples. Direct-answer examples remained part of the mixture, so explicit reasoning supervision was accompanied by continued training on concise responses. The final stage therefore introduced targeted refinement across input modalities while retaining a wider range of tasks and response requirements.

#### 2.2.3 Adaptive Reinforcement Learning

RL extended reference-based instruction learning through task-specific reward feedback, using group relative policy optimization (GRPO) \[41\]. The framework combined policy-dependent difficulty assessment, task-specific rewards and adaptive sampling with independent reference replay (Fig. 2c). The RL and replay pools each comprised 80% multimodal and 20% text-only examples. Within RL, the task-design quotas were 85% closed-form and 15% open-ended tasks. Initial policy-based assessment classified 14.98% of the assessed prompts as difficult, 73.37% as intermediate or inconsistently solved, and 11.65% as relatively easy.

**Policy-dependent difficulty and reward assessment.** Because prompt difficulty changes as the policy learns, we initialized difficulty estimates from responses generated by the SFT checkpoint and updated them using fresh rollouts during RL. Evaluation followed the supervision available for each task. For closed-form tasks, task-specific verifiers compared responses with reference targets, providing correctness observations for estimating prompt-level success rates. For open-ended tasks, including report generation and explanatory responses, a fixed judge applied task-specific rubrics using reference answers and available supporting evidence. These rubrics assessed medical content and evidence agreement, including clinically consequential errors where applicable. Verifier outcomes and rubric scores provided task-specific reward feedback and informed subsequent sampling updates. For difficulty tracking, these assessments were kept separate from auxiliary reward components, so that formatting improvements alone did not indicate improved medical correctness.

**Adaptive sampling and independent reference replay.** Sampling priorities reflected the training signal available under the current policy. For closed-form tasks, smoothed success estimates were used to estimate the probability of obtaining both correct and incorrect responses within a rollout group. For open-ended tasks, priorities reflected within-group variation in rubric scores after accounting for judge variability, with uniform sampling retained when reliable calibration was unavailable. Priorities were updated within the four categories defined by multimodal/text-only inputs and closed-form/open-ended tasks, subject to cumulative coverage quotas. Exposure-based downweighting reduced repeated concentration on individual prompts, while a uniform exploration component maintained a non-zero sampling probability for each prompt. Alongside this adaptive RL stream, independent reference replay supplied teacher-forced supervision on reference responses sampled from a separate distribution. Replay remained outside the adaptive RL sampler and did not inherit its sampling weights. The replay loss was combined with the GRPO loss to update the same policy, maintaining direct reference-based supervision as RL sampling priorities evolved.

## 3 Results

### 3.1 Evaluation Settings

#### 3.1.1 Benchmarking on more than 70 LLMs and MLLMs

The core evaluation compares Sage-Med-Preview with 78 other LLMs and MLLMs. These models cover the general and medical domains and include 69 open-source and nine proprietary models. By model type, they span autoregressive LLMs and MLLMs, diffusion large language models, and unified understanding–generation models. SDAR-Chat, Lumina-DiMOO, and MMaDA-Base are diffusion large language models, and all other open-source models are autoregressive models. Model sizes range from 0.182B parameters for BiomedGPT to

1T total parameters for Intern-S1-Pro. In the general domain, the open-source LLMs are SDAR-Chat \[42\] and DeepSeek-V3.2 \[43\]. The general MLLMs include Qwen3-VL in its Instruct and Thinking variants \[44\], Qwen3.5 at 4B, 9B, and 35B-A3B \[45\], Qwen3.8 \[46\], InternVL3.5 \[47\], LLaVA-OneVision \[48\], LLaVA-OneVision-1.5 \[49\], MiniCPM-V 2.6 \[50, 51\], Llama 3.2-Vision \[52\], and Gemma-4-IT \[53\]. We also evaluate the scientific multimodal models Intern-S1 \[54, 55, 56\] and Intern-S2-Preview \[40, 40\]. The general unified understanding–generation models are Show-o2 \[57\], BAGEL \[58\], Janus-Pro \[59\], Lumina-DiMOO \[60\], InternVL-U \[61\], MMaDA-Base \[62, 63\], SenseNova-U1 \[64\], and Lance \[65\]. In the medical domain, the open-source LLMs are MMed-Llama-3 \[66\], Baichuan-M3 \[67\], and AntAngelMed \[68\]. The medical MLLMs include BiomedGPT \[69\], LLaVA-Med \[20\], MedDr \[70\], HuatuoGPT-Vision \[71\], BiMediX2 \[72\], GMAI-VL \[73\], MedGemma \[74\], MedGemma 1.5 \[75\], Lingshu \[23\], Hulu-Med \[27\], ClinFusion \[28\], and LingSante-3.1-air-VL \[76\]. They also include MedVLM- R1 \[77\] and QoQ-Med \[78\], which employ reinforcement learning to enhance medical reasoning capabilities. The medical unified understanding–generation models are HealthGPT \[30\] and UniMedVL \[31\]. The proprietary models are GPT-4o \[79\], GPT-5.4 \[80\], Gemini-2.5-Flash \[81\], Claude-Sonnet-4 \[82\], and Claude-Opus-4.6 \[83\], together with GPT-6.2-Sol and GPT-6.2-Astra \[84\], Gemini-4-Argon \[85\], and Claude-Opus-5.5 \[86\], which are evaluated on a subset of the benchmarks.

#### 3.1.2 Comprehensive Evaluation across Clinical Task Types

**Benchmarks.** The evaluation covers 238 clinical tasks from 74 benchmarks: 222 tasks from 61 public benchmarks and 16 tasks from 13 private benchmarks. Table S12 in Appendix S2.1 gives an overview. These benchmarks together cover more than 40 modalities across medical imaging and clinical text. The 45 core public benchmarks span eleven categories. Five comprehensive multimodal understanding benchmarks, including OmniMedVQA \[87\] and GMAI-MMBench \[88\], assess cross-modality image understanding. Two knowledgeintensive understanding benchmarks, MMMU-Med \[89\] and MMMU Pro-Med \[90\], test college-level knowledge on medical figures. The multi-frame understanding benchmark MedFrameQA \[91\] requires reasoning over multiple images, and the medical visual grounding benchmark MedSG-Bench \[92\] requires localizing targets with bounding boxes. Fifteen specialized multimodal understanding benchmarks, including PathVQA \[93\], each target a single modality or anatomical region. Seven medical reasoning benchmarks, including MedXpertQA \[35\], test expert-level image and text reasoning. Five comprehensive text understanding benchmarks, including MedQA \[94\], assess clinical text comprehension. Two medical examination benchmarks, MedMCQA \[95\] and MMLU-Med \[96\], test knowledge through multiple-choice questions. Three real-world clinical workflow benchmarks, including MedR-Bench \[97\], test multi-step clinical decisions. The multilingual understanding benchmark MMedBench \[66\] evaluates text in multiple languages, and three medical report generation benchmarks, including MIMIC-CXR \[98\], evaluate chest X-ray reports. The other 16 public benchmarks are ClinHallu \[99\] for clinical hallucination identification and 15 additional specialized-modality benchmarks described in Appendix S2.3. The private benchmarks, detailed in Appendix S2.2, span ten imaging modalities from 14 hospitals and institutions, covering disease classification, cancer staging, outcome prediction, lesion localization, and report generation.

**Evaluation protocol.** We apply the same inference hyperparameters in Table S15 to all open-source autoregressive models and to proprietary models accessed through their official APIs. Diffusion large language models instead keep the default inference hyperparameters of each model. During inference, we prompt non-reasoning models to answer directly and reasoning models to produce a thinking process before the final answer. Appendix S2.6 provides the prompt templates for both model types. After inference, we score model responses on closed-ended benchmarks by accuracy with rule-based matching. On open-ended benchmarks, we follow their official metrics and use the provided judge models when available. Otherwise, model performance on open-ended benchmarks is measured by accuracy with GPT-6-Luna-High as the judge model. For report generation, BLEU \[100\], METEOR \[101\], and ROUGE \[102\] measure the semantic similarity between model-generated reports and reference reports, while RaTEScore \[103\] assesses the clinical correctness of key medical entities in the generated reports. Table S12 in Appendix S2.1 details the metric and judge model of each benchmark.

### 3.2 Comprehensive Evaluation across Understanding and Reasoning Tasks

#### 3.2.1 Performance Patterns across Models and Tasks

**Medical MLLMs still trail frontier general-purpose foundation models.** Domain-specific training has not yet lifted medical MLLMs above general-purpose foundation models, and the gap widens against frontier models. We compare 22 medical MLLMs with 29 general MLLMs, including GPT-6.2-Sol, among 68 multimodal models evaluated on the 45 core public benchmarks. As Fig. 4a shows, the medical group scores lower in all 11 core public categories and on 43 of 45 core public benchmarks, except PathVQA and TemMed-Bench. The largest gaps appear on knowledge and text tasks. Medical MLLMs average 42.71% on knowledge-intensive understanding and 65.00% on comprehensive text understanding, whereas general MLLMs reach 57.12% and 78.14%. Even medical report generation, the category with the smallest gap, shows 49.22% against 52.19%. The gap is larger still for the strongest models. Hulu-Med-235B-A22B averages 59.84% over the 45 core public benchmarks, above every other medical MLLM, whereas GPT-6.2-Sol averages 71.49% and scores lower on only seven of them. GPT-6.2-Sol also exceeds every medical MLLM in nine of 11 core public categories. It scores 86.18% , compared with at most 57.16% on knowledge-intensive understanding and 64.25% against at most 5.65% on medical visual grounding. Open-source general models with far fewer activated parameters already match the strongest medical MLLMs. Intern-S2-Preview-35B-A3B activates 3B parameters against 22B for Hulu-Med-235B-A22B, yet averages 59.90%. Hulu-Med-235B-A22B wins 17 of the 45 benchmarks they share. Hulu-Med-30B-A3B has the same 3B activated parameters as Qwen3.5-35B-A3B, yet averages 56.17% against 58.18% and wins 12 of the 45 benchmarks. Among proprietary models outside Fig. 4, GPT-5.4 averages 61.47% against 60.02% for Hulu-Med-235B-A22B on their 44 shared core benchmarks. Medical MLLMs hold a clear lead only over the previous Qwen3-VL generation. ClinFusion-32B averages 57.34% against 53.85% for Qwen3-VL-Instruct-32B and wins 31 of their 43 shared benchmarks. Domain training thus brings smaller gains than one generation update of general foundation models.

**Substantial performance heterogeneity across clinical tasks.** Beyond the gap between model groups, all models vary widely across task types. As Fig. 4b shows, models score lower on multimodal benchmarks than on text-only benchmarks. The 68 multimodal models average 68.93% on the eight text-only understanding benchmarks but 44.59% on the 24 multimodal understanding benchmarks. Within the multimodal benchmarks, performance declines sharply from comprehensive to specialized categories. The models average 63.02% on five comprehensive multimodal understanding benchmarks, 50.26% on the multi-frame understanding benchmark, and 48.93% on two knowledge-intensive understanding benchmarks. On the 15 specialized multimodal understanding benchmarks, they average 40.09%. Medical visual grounding is the weakest, with mean across all models of 5.56% on MedSG-Bench. Models score even lower on medical reasoning than on multimodal understanding. The models average 36.36% on the seven medical reasoning benchmarks, below the average score of 44.59% on multimodal understanding and the 68.93% on text-only understanding. On the real-world clinical workflow benchmarks, which require multi-step decisions over whole clinical cases, the average drops to 32.16%. These results reveal two gaps in current training data. First, public medical data still lack high-quality, modality-balanced paired multimodal data \[23\], leaving models with persistent weaknesses on multimodal understanding tasks. Second, single-turn, complete-information questions and short answers dominate training data, providing little supervision for seeking information or handling uncertainty across turns \[6\].

**Performance biases across model families.** Models from the same family, and families from the same team, show consistent strengths and weaknesses across task types. The nine Qwen3-VL models average 80.92% on the eight comprehensive text, medical examination, and multilingual benchmarks in Fig. 4c. On the radiology and pathology VQA benchmarks VQA-RAD, SLAKE, and PathVQA, however, they average 59.65%, below the 62.86% average of the 22 medical MLLMs. ClinFusion and Lingshu, from Alibaba DAMO Academy, average 75.66% on these three benchmarks, 14.82% above the mean across all models. On the 15 specialized multimodal understanding benchmarks, they average 44.55%, narrowing their lead over the mean across all models to 4.47%. Five Hulu-Med models average 74.30% on these three VQA benchmarks and PMC-VQA but 48.95% on knowledge-intensive

understanding. Scaling within a family adds mainly text ability, as Fig. 4e shows. Across 10 series, the largest member gains 9.90% on text-only understanding and 12.37% on text-only reasoning over the smallest, but 4.34% on multimodal understanding. These patterns likely reflect training data composition: general corpora with little radiology and pathology VQA for Qwen3-VL, radiology and pathology VQA for the DAMO families, and radiology and biomedical literature figure VQA for Hulu-Med.

**Reasoning mode does not improve multimodal perception.** Reasoning models among general MLLMs achieve substantial gains on text-based reasoning and knowledge tasks but not on image perception, as Fig. 4d shows. The eight reasoning models consist of the Qwen3-VL-Thinking series, the Intern-S1 series, and GPT-6.2-Sol; the 21 non-reasoning models consist of the Qwen3-VL-Instruct, InternVL3.5, and Gemma-4 series. Across the 45 core public benchmarks, the reasoning group averages 55.35% against 50.81% for the non-reasoning group. The reasoning group scores higher on medical reasoning, comprehensive text understanding, and knowledge-intensive understanding by 9.62%, 7.70%, and 16.01%, respectively, and leads on all 14 benchmarks in these categories. On the four perception categories, however, the two groups show no consistent difference. The reasoning group scores 65.92% against 67.68% on comprehensive multimodal understanding and 50.07% against 53.08% on multi-frame understanding, but 44.22% against 43.08% on specialized multimodal understanding. Its lead on medical visual grounding, 14.86% against 8.43%, comes mainly from GPT-6.2-Sol, which scores 64.25% on MedSG-Bench. The other seven reasoning models average 7.80%. With the 22 perception benchmarks weighted equally, the two groups average 48.09% and 47.55%, a difference of only 0.54%. Within the same backbone, enabling the reasoning mode does not improve perception and even weakens it. Across all four Qwen3-VL pairs that share a backbone and size, the Thinking variant gains on knowledge-intensive understanding and medical reasoning but loses on comprehensive and specialized multimodal understanding. Among medical MLLMs, the two QoQ-Med-VL reasoning models, built on the same backbones as Lingshu-7B and Lingshu-32B, lose an average of 13.55% on comprehensive multimodal understanding but only 5.35% on medical reasoning.

#### 3.2.2 Results of Sage-Med-Preview

**Medical multimodal understanding.** Sage-Med-Preview outperforms all eight open-source comparators on comprehensive multimodal and knowledge-intensive understanding. We compare Sage-Med-Preview with 12 models in three series. The first series includes four open-source models with 7B to 30B parameters, Qwen3.8- 27B, InternVL3.5-30B-A3B, ClinFusion-8B, and Hulu-Med-30B-A3B. The second includes four open-source models with more than 30B parameters, Intern-S2-Preview-35B-A3B, Qwen3.5-35B-A3B, ClinFusion-32B, and Hulu-Med-235B-A22B. The third includes four proprietary models, GPT-5.4, Claude-Opus-4.6, Gemini-2.5-Flash, and GPT-6.2-Sol. The rest of this section and Section 3.3 use the same 12 comparators unless stated otherwise. Across the eight benchmarks in three categories, Sage-Med-Preview averages 75.61%, above all eight open-source models, whose average scores reach at most 71.46% for ClinFusion-32B. This average also exceeds Claude-Opus- 4.6, GPT-5.4, and Gemini-2.5-Flash at 67.74%, 67.22%, and 65.22%, respectively. On the five comprehensive multimodal understanding benchmarks, Sage-Med-Preview averages 80.05% and exceeds all 12 comparators, as the bar charts in Fig. 5a show. Hulu-Med-235B-A22B and GPT-6.2-Sol score 78.37% and 76.81%, respectively. Sage-Med-Preview reaches 95.54% on OmniMedVQA, above all 12 comparators. On the validation and test splits of GMAI-MMBench, Sage-Med-Preview scores 70.07% and 71.26%, above all eight open-source models and GPT-5.4, Claude-Opus-4.6, and Gemini-2.5-Flash. The radar charts cover knowledge-intensive understanding, multi-frame understanding, and ClinHallu, and Sage-Med-Preview exceeds the 7B to 30B series on all seven axes. The knowledge-intensive mean score of Sage-Med-Preview at 69.54% exceeds all eight open-source models, which reach at most 61.64% for Intern-S2-Preview-35B-A3B. This mean also exceeds the 67.09% of GPT-5.4. The MedFrameQA score of Sage-Med-Preview at 65.52% exceeds all four proprietary models, including 62.78% for GPT-6.2-Sol. Table 1 lists the full results.

**Specialized multimodal understanding.** Sage-Med-Preview outperforms every open-source model on average across the 15 specialized multimodal understanding benchmarks. Fig. 6a–g groups these benchmarks by imaging modality and adds Claude-Opus-5.5, Gemini-4-Argon, and GPT-6.2-Astra to the proprietary series. Sage-Med-

Preview scores 59.81% for the 15-benchmark average, whereas the eight open-source models reach at most 51.62% for Intern-S2-Preview-35B-A3B and 51.55% for Hulu-Med-235B-A22B. This average also exceeds those of GPT-5.4, Claude-Opus-5.5, Gemini-2.5-Flash, and Claude-Opus-4.6, which reach 54.27%, 52.95%, 48.29%, and 46.94%, respectively. Sage-Med-Preview scores higher than each open-source model on at least 11 of the 15 benchmarks and higher than Claude-Opus-4.6 on 13. Sage-Med-Preview outperforms all eight open-source models on nine benchmarks across five modalities, including Fundus-MMBench and UWF-DR in Fig. 6a, PET-Bench in Fig. 6b, TemMed-Bench in Table 2, MMOral-OPG-Bench and PlaTiF in Fig. 6d, FETAL-GAUGE and SMC-LUD in Fig. 6e, and SurgWound-Bench in Fig. 6g. On two of these, Sage-Med-Preview exceeds all 15 models. For temporal-change assessment across chest X-rays, Sage-Med-Preview scores 46.55% on TemMed-Bench, against 40.01% for GPT-6.2-Sol. For liver lesion classification on B-mode ultrasound, Sage-Med-Preview reaches 99.81% on SMC-LUD, against 72.78% for ClinFusion-8B. The TemMed-Bench subtask table in Fig. 6c shows the source of this advantage. Sage-Med-Preview achieves a temporal-change VQA accuracy of 91.15%, exceeding the 83.25% of Gemini-4-Argon. The BLEU-1, ROUGE-L, and METEOR scores of Sage-Med-Preview for report generation exceed those of all 14 models. Table 2 lists the full results.

**Medical language understanding, knowledge, and hallucination identification.** Sage-Med-Preview outperforms all open-source comparators on medical text understanding and identifies clinical hallucinations more accurately than 11 of the 12 comparators. On the eight comprehensive text understanding, medical examination, and multilingual benchmarks in Fig. 7b, c, and f, Sage-Med-Preview averages 89.58%, above the 87.43% of Intern-S2- Preview-35B-A3B, the 85.86% of GPT-5.4, and the 85.84% of Claude-Opus-4.6. Sage-Med-Preview surpasses all 12 comparators on PubMedQA and CMB with 81.00% and 92.50%. On the three Chinese benchmarks CMB, CMExam, and CMMLU, Sage-Med-Preview averages 92.35%, above all 12 comparators, including 91.79% for GPT-6.2-Sol and 91.31% for Intern-S2-Preview-35B-A3B. Sage-Med-Preview also scores higher than six of the eight open-source models, GPT-5.4, and Gemini-2.5-Flash on all eight benchmarks, and higher than Intern-S2- Preview-35B-A3B and Hulu-Med-235B-A22B on seven. On the multilingual medical benchmark MMedBench in Fig. 7f, the Chinese accuracy of Sage-Med-Preview at 96.12% exceeds all 12 comparators, including 94.78% for Intern-S2-Preview-35B-A3B. The overall accuracy of Sage-Med-Preview at 91.71% surpasses all eight opensource models, which reach at most 90.01%, as well as the 91.34% of GPT-5.4. On the clinical hallucination identification benchmark ClinHallu, shown in the radar charts of Fig. 5c–e, Sage-Med-Preview reaches 77.48%. This score exceeds all eight open-source models, which reach at most 74.76% for Qwen3.5-35B-A3B, as well as Claude-Opus-4.6, GPT-5.4, and Gemini-2.5-Flash at 76.20%, 75.90%, and 71.63%, respectively. Tables 5 and 6 list the full results.

**Clinical report generation.** Sage-Med-Preview writes chest X-ray reports with more accurate clinical entities than the comparators on MIMIC-CXR and CheXpert Plus. We measure clinical correctness with RaTEScore, which compares key medical entities in generated and reference reports. As the table in Fig. 5f shows, the RaTEScore of Sage-Med-Preview at 53.20% on CheXpert Plus exceeds all 12 comparators, with Intern-S2-Preview-35B-A3B at 53.10%. The RaTEScore of Sage-Med-Preview at 54.63% on MIMIC-CXR surpasses 11 of them. On MIMIC-CXR, the BLEU-3, BLEU-4, ROUGE-1, ROUGE-2, and ROUGE-L of Sage-Med-Preview also exceed those of all 12 comparators, with a ROUGE-L of 33.37% against 31.90% for Intern-S2-Preview-35B-A3B. Averaged over the three benchmarks, the BLEU-3, BLEU-4, ROUGE-1, ROUGE-2, and ROUGE-L of Sage-Med-Preview exceed those of all four proprietary models, with a mean ROUGE-L of 37.14% against 35.09% for GPT-6.2-Sol. The advantage holds across metrics. Over the 27 pairs of benchmark and metric, Sage-Med-Preview scores higher than Claude-Opus-4.6, Gemini-2.5-Flash, and Hulu-Med-30B-A3B on 26 each, than ClinFusion-32B on 24, than GPT-5.4 on 23, and than Hulu-Med-235B-A22B on 21. Table 7 reports all metrics on the three benchmarks.

**Medical visual grounding.** Sage-Med-Preview localizes findings more accurately than all compared open-source models. Fig. 5b reports mIoU, the mean IoU between predicted and ground-truth boxes, for the six models on MedSG-Bench and on the eight localization tasks of the additional specialized-modality benchmarks in Appendix S2.3. These tasks span ultrasound, CT, MRI, PET, X-ray angiography, colonoscopy, and histopathology. Sage-Med-Preview exceeds the other five models on all nine benchmarks. On the eight localization tasks, Sage-

Med-Preview reaches a mean mIoU of 36.46%, against 25.63% for Intern-S2-Preview-35B-A3B, 20.28% for ClinFusion-32B, 13.91% and 13.86% for Hulu-Med-235B-A22B and Hulu-Med-30B-A3B, respectively, and 5.04% for Lingshu-32B. On renal CT lesion localization in RCC-AID, Sage-Med-Preview reaches 58.20%, compared with at most 27.76% for the other five models. Current models localize poorly on MedSG-Bench. The 68 multimodal models average only 5.56% in ACC@.5, as Fig. 4b shows. On this benchmark, Sage-Med-Preview reaches an ACC@.5 of 30.74%. The eight open-source models reach at most 28.22% for Intern-S2-Preview-35B-A3B. Sage-Med-Preview also exceeds GPT-5.4, Claude-Opus-4.6, and Gemini-2.5-Flash, which stay at or below 9.57%. At the stricter ACC@.7, Sage-Med-Preview reaches 16.93%, compared with at most 11.55% for the open-source models. Tables 1 and 3 list the full results.

**Real-world clinical workflow and reasoning.** Sage-Med-Preview outperforms the open-source models above 30B parameters on whole-case clinical workflow and exceeds the 7B to 30B series on four of the seven medical reasoning benchmarks. LiveClin follows each case through the clinical stages from assessment to follow-up and credits a case only when every question is correct. As Fig. 7d shows, Sage-Med-Preview reaches a case accuracy of 47.48% and a question accuracy of 84.83%. The above-30B series reaches at most 40.23% and 81.88% with Hulu-Med-235B-A22B, with Gemini-2.5-Flash reaching 41.22% and 83.16%, respectively. Covering examination recommendation, diagnosis, and treatment planning, MedR-Bench evaluates models on clinical cases in single-turn, free-turn, and oracle settings. In Fig. 7e, Sage-Med-Preview achieves a OneTurn accuracy of 52.14%, exceeding InternVL3.5-30B-A3B, ClinFusion-8B, Hulu-Med-30B-A3B, and Hulu-Med-235B-A22B. The OracleTreatment accuracy of Sage-Med-Preview at 29.03% exceeds Qwen3.8-27B, ClinFusion-8B, Hulu-Med-30B-A3B, and ClinFusion-32B. On the seven medical reasoning benchmarks in Fig. 7a, Sage-Med-Preview averages 49.39%, above seven of the eight open-source models, including Intern-S2-Preview-35B-A3B at 48.97%, Hulu-Med-30B- A3B at 48.85%, and Qwen3.8-27B at 47.21%. The MMLU-Pro-Med score of Sage-Med-Preview at 80.07% exceeds all eight open-source models, GPT-5.4, and Gemini-2.5-Flash. On Medbullets, SuperGPQA-Med, and MedXpertQA, Sage-Med-Preview reaches 75.81%, 59.35%, and 38.53%, whereas the 7B to 30B series reaches at most 72.08%, 48.13%, and 36.82%. Tables 4 and 6 list the full results.

### 3.3 Multi-center Evaluation on Private Datasets

The private evaluation comprises 13 benchmarks with 16 tasks from 14 hospitals and institutions, as Table S13 lists. All benchmarks except PET/CT are isolated from the training data of Sage-Med-Preview at both the institution and the case level, so the unseen results below exclude PET/CT. We compare Sage-Med-Preview with the same 12 comparators as in Section 3.2.2, and Fig. 8 summarizes the results. The 12 unseen understanding tasks yield 14 scores. Only Hulu-Med-30B-A3B, Intern-S2-Preview-35B-A3B, ClinFusion-32B, and Hulu-Med-235B-A22B have results on lung diagnosis, lung progression, and endoscopic location recognition, so we summarize the comparison at two levels. Over the 11 scores of the nine tasks that all 12 comparators complete, Sage-Med-Preview averages 57.72%, above the 51.24% of GPT-6.2-Sol. The other 11 comparators average at most 42.97%. Over all 14 scores, Sage-Med-Preview averages 58.55%, whereas the four comparators with complete results reach at most 45.61%. On five of the 14 scores, Sage-Med-Preview exceeds every comparator with results.

**Melanoma metastasis outcome prediction.** This task requires a model to predict the metastasis outcome of each lesion from dermoscopy images. As Fig. 8c shows, Sage-Med-Preview achieves 76.80% and exceeds 11 of the 12 comparators. These include GPT-6.2-Sol at 75.26%, Qwen3.5-35B-A3B at 74.74%, the similar-sized Intern-S2-Preview-35B-A3B and Hulu-Med-30B-A3B at 72.94% and 72.42%, respectively, Claude-Opus-4.6 at 71.91%, and GPT-5.4 at 59.79%. Table 8 gives the full results.

**Fundus disease classification and report generation.** This benchmark requires a model to classify fundus diseases and to generate a fundus report from color fundus photographs. On disease classification in Fig. 8a, Sage-Med-Preview achieves 70.70% and exceeds 10 of the 12 comparators, including Hulu-Med-30B-A3B at 69.60%, Intern-S2-Preview-35B-A3B at 64.10%, Qwen3.5-35B-A3B at 59.71%, and GPT-5.4 at 57.14%. For report generation in Fig. 8e, the ROUGE-2 of Sage-Med-Preview at 13.79% exceeds all eight open-source models,

among which ClinFusion-8B reaches 13.55%. Sage-Med-Preview also surpasses Claude-Opus-4.6 at 11.96% and Gemini-2.5-Flash at 11.16%. Tables 8 and 9 report both tasks.

**Nasopharyngeal carcinoma staging.** This task, denoted NPC, evaluates nasopharyngeal carcinoma staging on MRI at the slice level and the patient level. On slice-level staging, Sage-Med-Preview achieves 62.70% and exceeds all 12 comparators, including GPT-6.2-Sol at 57.79%, InternVL3.5-30B-A3B at 52.05%, Hulu-Med-235B-A22B at 51.97%, and the similar-sized Intern-S2-Preview-35B-A3B at 50.41%. On patient-level staging, Sage-Med-Preview reaches 49.18% and exceeds 10 of the 12 comparators, including GPT-6.2-Sol at 43.44%, Intern-S2-Preview-35B- A3B at 31.15%, and GPT-5.4 at 27.87%. On the two-level average in Fig. 8c, Sage-Med-Preview reaches 55.94%, compared with 50.62% for GPT-6.2-Sol and 49.67% for Qwen3.5-35B-A3B. Both tasks appear in Table 8.

**Orthopedic admission diagnosis.** This text-only task, denoted Ortho-Admission, requires a model to determine the orthopedic admission diagnosis from EHR notes. Sage-Med-Preview achieves 61.25% and exceeds nine of the 12 comparators, as Fig. 8a shows. These include GPT-5.4 and Gemini-2.5-Flash at 60.00%, Hulu-Med-235B-A22B at 58.75%, and Intern-S2-Preview-35B-A3B and Qwen3.5-35B-A3B at 55.00%. Table 8 gives the full results.

**Pneumonia detection and localization.** This task requires a model to detect pneumonia on chest X-rays and to localize each lesion with a bounding box. The evaluation metrics are mIoU and the accuracy at IoU above 0.3, denoted ACC@.3. As Fig. 8d shows, Sage-Med-Preview outperforms 11 of the 12 comparators on both metrics, achieving an ACC@.3 of 61.41% and an mIoU of 44.18%. The open-source models reach at most 56.52% ACC@.3 and 40.92% mIoU, both from Qwen3.5-35B-A3B. Claude-Opus-4.6 reaches 52.17% and 33.86%. Medical MLLMs localize lesions less accurately, as Hulu-Med and ClinFusion stay at or below 30.43% ACC@.3 and 19.69% mIoU. Table 8 gives the full results.

**Surgical attention region localization.** This task, denoted Surg-Attention, requires a model to localize the region on which the surgeon focuses in each laparoscopic frame. Sage-Med-Preview outperforms all 12 comparators on both metrics, as Fig. 8d shows. Sage-Med-Preview reaches 78.85% ACC@.3 and 48.50% mIoU, while the strongest comparator, GPT-5.4, reaches 58.90% and 35.06%. The margin over medical MLLMs is larger, since Hulu-Med-30B-A3B and ClinFusion-8B reach ACC@.3 of 42.90% and 38.35%. These results are consistent with the grounding supervision in Section 3.2.2, which transfers from public and in-house data to this unseen surgical setting. Table 8 gives the full results.

**Ear disease classification.** This task requires classifying ear diseases from otoscopic images. As Fig. 8a shows, Sage-Med-Preview achieves 41.40% and exceeds all 12 comparators. Hulu-Med-235B-A22B, Hulu-Med-30B-A3B, and ClinFusion-32B reach 27.95%, 27.10%, and 26.90%, respectively. The general-purpose and proprietary models also score lower, with 26.05% for Qwen3.8-27B, 23.00% for GPT-6.2-Sol, and 22.30% for Gemini-2.5-Flash. Table 8 lists the full results.

**Intracranial tumor classification.** This benchmark requires a model to classify the type of intracranial tumor of each case by integrating several MRI images. Sage-Med-Preview achieves 40.00% and exceeds 10 of the 12 comparators, as shown in Fig. 8a. These include GPT-5.4 at 37.14%, Intern-S2-Preview-35B-A3B and Claude- Opus-4.6 at 34.29%, Qwen3.5-35B-A3B at 32.86%, and Hulu-Med-235B-A22B at 30.00%. Table 8 lists the full results.

**Lung diagnosis and progression assessment.** This benchmark requires a model to diagnose lung diseases on chest X-rays and to assess interval progression between chest X-rays taken at different times. On progression assessment in Fig. 8b, Sage-Med-Preview achieves 82.10% and exceeds all four comparators. Hulu-Med-235B- A22B, Hulu-Med-30B-A3B, Intern-S2-Preview-35B-A3B, and ClinFusion-32B reach 80.86%, 80.25%, 64.81%, and 56.79%, respectively. On lung diagnosis, Sage-Med-Preview achieves 85.37%, exceeding ClinFusion-32B at 85.12% and Hulu-Med-30B-A3B at 80.24%. Intern-S2-Preview-35B-A3B and Hulu-Med-235B-A22B reach 91.46% and 88.78%, respectively. Table 8 lists the full results.

**Lung CT report generation.** This benchmark, denoted Lung-Cancer, requires a model to generate a CT report for each lung cancer case from several CT images. We assess report quality mainly by RaTEScore, which measures

the correctness of clinical entities. Sage-Med-Preview achieves a RaTEScore of 66.52% and exceeds nine of the 12 comparators, as Fig. 8e shows. These include Hulu-Med-235B-A22B at 66.13%, Qwen3.8-27B at 65.74%, GPT-5.4 at 64.32%, GPT-6.2-Sol at 58.80%, and Claude-Opus-4.6 at 58.56%. Sage-Med-Preview also achieves a ROUGE-2 of 13.81%, exceeding nine of the 12 comparators. Table 9 lists all report metrics.

**Intraoral photograph report generation.** This benchmark requires a model to generate a clinical report from several intraoral photographs of each patient. As Fig. 8e shows, Sage-Med-Preview achieves a ROUGE-1 of 32.21%, a ROUGE-2 of 8.25%, and a ROUGE-L of 28.59%, exceeding all 12 comparators on all three metrics. The comparators reach at most 30.45%, 7.32%, and 26.95%, respectively. Sage-Med-Preview also attains a RaTEScore of 54.15%, surpassing all four proprietary models, among which the highest is 53.36% from GPT-5.4. The same score exceeds Intern-S2-Preview-35B-A3B and Hulu-Med-235B-A22B at 52.63% and 52.59%, respectively. Sage-Med-Preview reaches a BLEU-4 of 1.61%, exceeding 11 of the 12 comparators. All report metrics are listed in Table 9.

**PET/CT report generation.** This benchmark requires a model to generate a PET/CT report and compares the output with 133 reference reports written by physicians. Sage-Med-Preview achieves a BLEU-4 of 7.88% and a ROUGE-2 of 13.66%, surpassing 11 of the 12 comparators on both metrics. The RaTEScore of Sage-Med-Preview at 66.90% surpasses 10 of the 12 comparators, including Qwen3.5-35B-A3B at 66.28%, GPT-5.4 at 65.44%, Hulu-Med-235B-A22B at 64.49%, GPT-6.2-Sol at 64.38%, Claude-Opus-4.6 at 57.27%, and Gemini-2.5-Flash at 46.78%. Table 9 lists all report metrics.

## 4 Training Analysis

**Pretraining data composition.** Prioritizing informative content and modality balance yielded greater downstream medical performance gains than pretraining on the full data pool. Standard continual pretraining (CPT) used the full pretraining dataset, whereas refined CPT used a selected 30-million-record subset with a more balanced modality distribution. Both recipes were followed by the same SFT1 supervision, allowing their downstream utility to be compared after a common instruction-alignment stage. All evaluations in Fig. 9a–d use the same 20 benchmarks, comprising 14 multimodal and six text-only benchmarks, with performance summarized by the macro-average across benchmarks. Standard CPT followed by SFT1 increased the macro-average from 56.33 for the base model to 61.26, while refined CPT reached 62.82, exceeding the full-data recipe by 1.56 percentage points (Fig. 9a). The stronger performance of the smaller mixture highlights the value of increasing information density and balancing complementary sources of medical supervision. For heterogeneous medical corpora, these findings favor improving content selection and modality composition before further expanding data volume.

**Progressive supervised and reinforcement learning.** Targeted supervised refinement and subsequent RL contributed most of the improvement achieved after initial instruction alignment. Following CPT and SFT1, the macro-average increased from 61.26 to 61.45 after SFT2 and to 62.02 after SFT3, corresponding to successive gains of 0.19 and 0.57 percentage points. RL then raised performance to 63.03, adding a further 1.01 percentage points and bringing the cumulative improvement over SFT1 to 1.77 percentage points (Fig. 9b). The larger increments during targeted refinement and reward optimization indicate that substantial scope for improvement remained after broad instruction learning and task expansion. In particular, the additional gain from RL demonstrates the continued utility of task-specific reward feedback after three supervised stages. These results motivate a progressive curriculum in which successive stages develop task coverage, refine performance through focused supervision and further improve responses through reward-based optimization. The training-loss trajectory of Sage-Med-Preview-35B-A3B provides a complementary view of this process across pretraining, mid-training and SFT (Fig. 9e). Loss generally decreased within individual phases, with changes at stage boundaries followed by further reduction under the next training recipe.

**Base-model initialization.** The performance advantage of Intern-S2-Preview persisted across all three SFT

stages, showing that initialization continued to shape the level of medical capability reached after adaptation. Intern- S2-Preview initialization exceeded Qwen3.5-35B-A3B initialization by 4.31, 2.54 and 2.72 percentage points after SFT1, SFT2 and SFT3, respectively (Fig. 9c). Across these stages, the Intern-initialized model improved from 61.26 to 62.02, while the Qwen-initialized model improved from 56.95 to 59.30. The Qwen-initialized model gained 2.35 percentage points between SFT1 and SFT3, compared with 0.76 percentage points for the Intern-initialized model, narrowing the gap while retaining a lower final macro-average. This trajectory distinguishes the capacity to improve during adaptation from the capability ultimately achieved. Evaluating initialization choices across successive checkpoints therefore captures both responsiveness to further training and the performance attainable under the medical curriculum. The consistently stronger adapted performance of Intern-S2-Preview supports its selection as the base model for Sage-Med.

**Modality and response-length composition.** Greater text coverage within a multimodal-majority mixture and an intermediate short-answer share improved medical instruction alignment in the respective pilot experiments. For Qwen3-VL-8B, increasing the text share from 29.4% to 38%, with the multimodal share changing from 70.6% to 62%, raised the 20-benchmark macro-average from 48.70 to 49.79, a gain of 1.09 percentage points (Fig. 9d, left). The improvement shows that allocating more supervision to text can strengthen aggregate medical performance while preserving a predominantly multimodal training mixture. Response-length composition exhibited an intermediate optimum among the tested settings. In the Qwen3-VL-4B pilot, increasing the shortanswer share from 15% to 25% improved the same macro-average by 1.87 percentage points, whereas increasing it to 30% yielded a smaller gain of 1.44 percentage points relative to the 15% setting (Fig. 9d, right). The strongest result at 25% favors a length-diverse mixture that combines concise response targets with substantial supervision from contextual explanations and extended reasoning. Guided by this comparison, the final length-stratified medical subset uses 25% short, 50% medium-length and 25% long references. These pilots identify modality allocation and response-length distribution as actionable components of training-data design, with their value assessed through downstream medical performance.

## 5 Limitations

Although Sage-Med-Preview provides empirical reference points and actionable recipes for scaling medical multi-modal intelligence by combining stage-specific data curation, progressive supervision, and adaptive reinforcement learning, formally characterizing quantitative scaling laws across wider parameter, data, and compute regimes warrants systematic multi-scale investigation. In particular, experiments spanning multiple model scales and compute budgets are needed to predict capability emergence while varying corpus size and image-grounded supervision density independently, thereby distinguishing the returns of broader clinical case coverage from those of richer annotations. Moreover, because modality proportions shifted across post-training stages (approximately 60% and 53% multimodal in the second and third supervised fine-tuning stages, respectively, and 80% in the reinforcement-learning pool) alongside changes in task composition and difficulty, isolating the independent effects of modality balance remains challenging. Controlled mixture experiments, intermediate checkpoint evaluations, and targeted ablations will help clarify how distinct supervisory signals, such as adaptive difficulty sampling and independent reference replay, govern the acquisition and retention of specific capabilities. Furthermore, under a fixed visual token budget, systematic comparisons across tasks and imaging modalities are needed to establish whether higher spatial resolution or broader coverage of volumetric slices or temporal frames yields greater diagnostic gains. Finally, owing to API and computational cost constraints, our evaluation did not cover all latest frontier general-purpose models across the full benchmark suite, with several recent proprietary releases assessed only on selected subsets. Nevertheless, it is evident that these frontier models already exhibit remarkably strong medical multimodal capabilities even under standalone inference without external tools or task-specific harnesses. Beyond scaling native model capabilities alone, integrating multimodal foundation models into agentic frameworks equipped with specialized clinical tools, iterative verification, and structured harnesses represents a promising pathway toward general-purpose medical multimodal intelligence.

## 6 Conclusion

Effective scaling of medical multimodal intelligence depends not merely on expanding parameter counts or raw corpus volume, but on aligning supervision quality, modality balance, and training curricula with the diverse capabilities required in clinical practice. Through a systematic evaluation of 78 models across 238 clinical tasks spanning 61 public and 13 private multi-center benchmarks, this study reveals a structural bottleneck in current scaling paradigms: enlarging model size or enabling text-centric reasoning disproportionately advances language performance while failing to close the gap in medical visual perception. To overcome this limitation, Sage-Med- Preview establishes a scalable paradigm that pairs stage-specific curation over 322.7 million candidate records with medical pretraining, progressive supervised fine-tuning, and adaptive reinforcement learning, advancing visual perception and medical language understanding in tandem. This recipe raises the average performance across 31 public multimodal benchmarks from 52.24% for the base model Intern-S2-Preview to 58.26%, outperforming all open-source medical and general comparators while generalizing reliably to unseen multi-center clinical cohorts (57.72% versus 51.24% for GPT-6.2-Sol). Complementing these results, our training analyses distill actionable scaling principles, showing that a compact, modality-balanced pretraining mixture outperforms unfiltered full-data scaling, and that targeted supervised refinement followed by adaptive reinforcement learning unlocks consistent post-alignment gains. Taken together, this work provides empirical scaling evidence, practical data and training recipes, and a rigorous clinical evaluation foundation for scalable generalist medical AI, laying the groundwork for future systems that tightly integrate fine-grained visual evidence with complex reasoning across end-to-end clinical workflows.

## Core Contributors

(Equal contribution)

Ming Hu1,†, Cheng Tang1, Wei Li1,2

## Contributors

Rongbin Li1, Feilong Tang1,4, Junru Hu1, Hongze Zhu1,3, Qiujuan Yan1, Huanze Tang1, Shaocong Wei1, Siyuan Yan4, Min Cen1, Zhongxing Xu4, Zhonghua Wang4, Lie Ju5, Zhen Yu4, Wenjie Li2, Shiyan Su4, Jing Hao6, Jingyong Liang4, Diping Song1, Fang Yan1, Chenglong Ma1, Junzhi Ning1, Haochen Xue1, Zanting Ye7, Chenrun Wang2, Jinjie Wei1, Yi Xin8, Jianghan Shen1, Siqi Luo2, Jiyao Liu1, Huidong Xie9, Jun Zhao9, Rulin Zhou10, Longquan Jiang11, Ying Chen1, Hanxiao Zhang2, Junyang Wu2, Mouxiao Bian1, Jiashi Lin1, Chenyu Wang1, Qi Qin1, Jie Huang1, Yiling Zhou1, Jiawei Chen1, Kefan Wang1, Jingjing Hua1, Yaoyu Liu1, Huihui Xu1, Tianbin Li1, Jin Ye1, Ziyang Chen1, Shujian Gao1, Zilin Lu1, Jiangtao Yan1, Changkai Ji1, Wenhao Tang1, Xinyi Zeng1, Yuxing Chen1, Hongwei Yang1, Rongzhao Zhang1, Jinru Ding1, Yingcheng Wu12, Zhenfei Yin13, Jinzhe Li1, Lu Lu1, Yun Zhong1, Zhishan Lin1, Bingli Wang1, Xiaohan Ren1, Jianmin Qian1, Penghao Zhao1, Zhongbo Tian1, Chao Ding1

## Clinical Committee

Zhenbang Zhou14, Peiling Dai14, Mengjing Zhao14, Jingyu Zheng14, Pinan Liu15, Shiwei Li15, Victoria Mar16,17, Cristina Vico-Alonso16, Qiang Wu18, Xianming Liu19, Lingtong Huang20, Dili Song21, Jiahao Bao22, Hongbo Yu22

## Advisory Committee

Minghui Zhang1,2, Ziyan Huang1, Wenlong Zhang1, Qipeng Guo1, Haijun Lv1, Yuqiang Li1,8, Nanqing Dong1,8, Yun Gu2,23, Qi Duan11, Hongliang Ren10, Hongming Shan24, Yin Xie25, Xiang An25, Benyou Wang26,27, Chaoqi Chen28, Yueming Su29,30, Yefeng Zheng3, Zongyuan Ge4, Chun-Mei Feng31, Jie Xu1, Yu Qiao1,8

## Project Leads

Junjun He1,8, Yirong Chen1,†

1 Shanghai Artificial Intelligence Laboratory, Shanghai, China

2 Shanghai Jiao Tong University, Shanghai, China

3 Medical Artificial Intelligence Laboratory, Westlake University, Zhejiang, China

4 Monash University, Melbourne, VIC, Australia

5 University College London, London, England, United Kingdom

6 The University of Hong Kong, Hong Kong SAR, China

7 Southern Medical University, Guangzhou, China

8 Shanghai Innovation Institute, Shanghai, China

9 JD Health International Inc., Beijing, China

10 The Chinese University of Hong Kong, Hong Kong, China

11 Academy for Clinical Innovation and Translation of Shanghai

12 Stanford University, Stanford, CA, USA

13 University of Oxford, Oxford, England, UK

14 The First Affiliated Hospital of Wenzhou Medical University, Zhejiang, China

15 Beijing Tiantan Hospital, Capital Medical University, Beijing, China

16 Alfred Health and School of Public Health and Preventive Medicine, Monash University, Melbourne, VIC, Australia

†Correspondence: huming@pjlab.org.cn and chenyirong@pjlab.org.cn

17 Armadale Dermatology Clinic, Melbourne, VIC, Australia

18 Shenzhen University General Hospital, Shenzhen, Guangdong, China

19 Shenzhen people’s Hospital, Shenzhen, Guangdong, China

20 Department of Critical Care Medicine, The First Affiliated Hospital, Zhejiang University School of Medicine, Zhejiang, China

21 Integrated Chinese and Western Treatment of Oncology Department, Central Hospital of Guangdong Provincial Nongken, Zhanjiang, Guangdong, China

22 Shanghai Ninth People’s Hospital, Shanghai Jiao Tong University School of Medicine, Shanghai, China

23 Shanghai Key Laboratory of Flexible Medical Robotics, Tongren Hospital, Institute of Medical Robotics, Shanghai Jiao Tong University, Shanghai, China

24 Fudan University, Shanghai, China

25 LMMS-Lab, Singapore

26 The Chinese University of Hong Kong, Shenzhen, China

27 Shenzhen Loop Area Institute, Shenzhen, China

28Shenzhen University, Shenzhen, China

29 The First Affiliated Hospital of Guangzhou Medical University, Guangzhou, China

30 Guangzhou Institute of Respiratory Health, Guangzhou, China

31 Tongji University, Shanghai, China

## References

Hedvig Hricak et al. Cancer workforce—a global crisis: a Lancet Oncology Commission. In: *The Lancet* \[1\] *Oncology* 27.6 (2026), e279–e316. Michael Moor et al. Foundation models for generalist medical artificial intelligence. In: *Nature* 616.7956 \[2\] (2023), pp. 259–265. Julián N Acosta et al. Multimodal biomedical AI. In: *Nature Medicine* 28.9 (2022), pp. 1773–1784. \[3\] Karan Singhal et al. Large language models encode clinical knowledge. In: *arXiv preprint arXiv:2212.13138* \[4\] (2022). Karan Singhal et al. Toward expert-level medical question answering with large language models. In: *Nature* \[5\] *Medicine* 31.3 (2025), pp. 943–950. Tao Tu et al. Towards conversational diagnostic artificial intelligence. In: *Nature* 642.8067 (2025), pp. 442– \[6\] 450. Daniel McDuff et al. Towards accurate differential diagnosis with large language models. In: *Nature* \[7\] 642.8067 (2025), pp. 451–457. Richard J Chen et al. Towards a general-purpose foundation model for computational pathology. In: *Nature* \[8\] *Medicine* 30.3 (2024), pp. 850–862. Siyuan Yan et al. A multimodal vision foundation model for clinical dermatology. In: *Nature Medicine* \[9\] 31.8 (2025), pp. 2691–2702. Ming Y Lu et al. A visual-language foundation model for computational pathology. In: *Nature Medicine*

\[10\] 30.3 (2024), pp. 863–874. Hanwen Xu et al. A whole-slide foundation model for digital pathology from real-world data. In: *Nature*

\[11\] 630.8015 (2024), pp. 181–188. Eugene Vorontsov et al. A foundation model for clinical-grade computational pathology and rare cancers

\[12\] detection. In: *Nature Medicine* 30.10 (2024), pp. 2924–2935. Xiyue Wang et al. A pathology foundation model for cancer diagnosis and prognosis prediction. In: *Nature*

\[13\] 634.8035 (2024), pp. 970–978. Tong Ding et al. A multimodal whole-slide foundation model for pathology. In: *Nature Medicine* (2025),

\[14\] pp. 1–13. Kai Zhang et al. A generalist vision–language foundation model for diverse biomedical tasks. In: *Nature*

\[15\] *Medicine* 30.11 (2024), pp. 3129–3141. Khaled Saab et al. Capabilities of Gemini models in medicine. In: *arXiv preprint arXiv:2404.18416* (2024).

\[16\] Khaled Saab et al. Advancing conversational diagnostic AI with multimodal reasoning. In: *Nature Medicine*

\[17\] (2026), pp. 1–11.

\[18\] Suhana Bedi et al. Testing and evaluation of health care applications of large language models: a systematic review. In: *JAMA* 333.4 (2025), pp. 319–328. Suhana Bedi et al. Holistic evaluation of large language models for medical tasks with MedHELM. In:

\[19\] *Nature Medicine* (2026), pp. 1–9.

\[20\] Chunyuan Li et al. LLaVA-Med: Training a large language-and-vision assistant for biomedicine in one day. In: *Advances in Neural Information Processing Systems* 36 (2023), pp. 28541–28564. Michael Moor et al. Med-flamingo: a multimodal medical few-shot learner. In: *Machine Learning for*

\[21\] *Health (ML4H)*. PMLR. 2023, pp. 353–367. Tao Tu et al. Towards generalist biomedical AI. In: *NEJM AI* 1.3 (2024), AIoa2300138.

\[22\]

\[23\] Weiwen Xu et al. Lingshu: Generalist foundation model for unified multimodal medical understanding and reasoning. In: *IEEE Transactions on Pattern Analysis and Machine Intelligence* (2026). Andrew Sellergren et al. Medgemma technical report. In: *arXiv preprint arXiv:2507.05201* (2025).

\[24\] Chaoyi Wu et al. Towards generalist foundation model for radiology by leveraging web-scale 2D&3D

\[25\] medical data. In: *Nature Communications* 16.1 (2025), p. 7866. Andrew Sellergren et al. Medgemma 1.5 technical report. In: *arXiv preprint arXiv:2604.05081* (2026).

\[26\]

Songtao Jiang et al. Hulu-Med: A transparent generalist model towards holistic medical vision-language

\[27\] understanding. In: *arXiv preprint arXiv:2510.08668* (2025). Hangjie Yuan et al. ClinFusion: A Vision-Centric Multimodal LLM System for Holistic Medical Under-

\[28\] standing. In: *arXiv preprint arXiv:2607.24743* (2026). Hong-Yu Zhou et al. MedVersa: a generalist foundation model for diverse medical imaging tasks. In: *NEJM*

\[29\] *AI* 3.4 (2026), AIoa2500595. Tianwei Lin et al. HealthGPT: A medical large vision-language model for unifying comprehension and

\[30\] generation via heterogeneous knowledge adaptation. In: *arXiv preprint arXiv:2502.09838* (2025). Junzhi Ning et al. UniMedVL: Unifying medical multimodal understanding and generation through

\[31\] observation-knowledge-analysis. In: *Forty-third International Conference on Machine Learning*. 2025.

\[32\] Thomas A Buckley et al. Multimodal foundation models exploit text to make medical image predictions. In: *Nature Communications* (2026). Andrew Sellergren et al. An open vision-language model for diverse medical applications. In: *Nature*

\[33\] *Medicine* (2026), pp. 1–10.

\[34\] Paul Hager et al. Evaluation and mitigation of the limitations of large language models in clinical decisionmaking. In: *Nature Medicine* 30.9 (2024), pp. 2613–2622. Yuxin Zuo et al. MedXpertQA: Benchmarking expert-level medical reasoning and understanding. In: *arXiv*

\[35\] *preprint arXiv:2501.18362* (2025). Jaume Guasch-Martí et al. Aloe-Vision: Robust Vision-Language Models for Healthcare. In: *arXiv preprint*

\[36\] *arXiv:2606.27500* (2026). Mehdi Cherti et al. Reproducible scaling laws for contrastive language-image learning. In: *2023 IEEE/CVF*

\[37\] *Conference on Computer Vision and Pattern Recognition (CVPR)*. IEEE. 2023, pp. 2818–2829. Samir Yitzhak Gadre et al. DataComp: In search of the next generation of multimodal datasets. In: *Advances*

\[38\] *in Neural Information Processing Systems* 36 (2023), pp. 27092–27112. Bin Wang et al. Mineru: An open-source solution for precise document content extraction. In: *arXiv preprint*

\[39\] *arXiv:2409.18839* (2024).

\[40\] InternLM. Intern-S2-Preview. Official model documentation; accessed 2026-11-04. 2026.

\[41\] Zhihong Shao et al. DeepSeekMath: Pushing the limits of mathematical reasoning in open language models. In: *arXiv preprint arXiv:2402.03300* (2024).

\[42\] Shuang Cheng et al. SDAR: A synergistic diffusion-autoregression paradigm for scalable sequence generation. In: *Findings of the Association for Computational Linguistics: ACL 2026*. 2026, pp. 22058–22075. Aixin Liu et al. DeepSeek-V3.2: Pushing the frontier of open large language models. In: *arXiv preprint*

\[43\] *arXiv:2512.02556* (2025). Shuai Bai et al. Qwen3-VL technical report. In: *arXiv preprint arXiv:2511.21631* (2025).

\[44\]

\[45\] Qwen Team. Qwen3.5: Towards Native Multimodal Agents. Feb. 2026.

\[46\] Qwen Team. Qwen3.8-Max: A New Bar for Coding and Cowork. Aug. 2026.

\[47\] Weiyun Wang et al. InternVL3.5: Advancing open-source multimodal models in versatility, reasoning, and efficiency. In: *arXiv preprint arXiv:2508.18265* (2025). Bo Li et al. LLaVA-OneVision: Easy visual task transfer. In: *arXiv preprint arXiv:2408.03326* (2024).

\[48\] Xiang An et al. LLaVA-OneVision-1.5: Fully open framework for democratized multimodal training. In:

\[49\] *arXiv preprint arXiv:2509.23661* (2025).

\[50\] Yuan Yao et al. Efficient GPT-4V level multimodal large language model for deployment on edge devices. In: *Nature Communications* 16.1 (2025), p. 5509.

\[51\] OpenBMB. MiniCPM-V 2.6. Official model documentation; accessed 2026-11-04. 2024. AIa Meta. Llama 3.2: Revolutionizing edge AI and vision with open, customizable models. In: *Meta AI*

\[52\] *Blog. Retrieved December* 20.2024 (2024). Gemma Team et al. Gemma 4 technical report. In: *arXiv preprint arXiv:2607.02770* (2026).

\[53\] Lei Bai et al. Intern-S1: A scientific multimodal foundation model. In: *arXiv preprint arXiv:2508.15763*

\[54\] (2025).

\[55\] InternLM. Intern-S1-mini. Official model documentation; accessed 2026-11-04. 2025. Yicheng Zou et al. Intern-S1-Pro: Scientific multimodal foundation model at trillion scale. In: *arXiv preprint*

\[56\] *arXiv:2603.25040* (2026).

\[57\] Jinheng Xie, Zhenheng Yang, and Mike Zheng Shou. Show-o2: Improved native unified multimodal models. In: *Advances in Neural Information Processing Systems* 38 (2026), pp. 47490–47518. Chaorui Deng et al. Emerging properties in unified multimodal pretraining. In: *arXiv preprint*

\[58\] *arXiv:2505.14683* (2025). Xiaokang Chen et al. Janus-Pro: Unified multimodal understanding and generation with data and model

\[59\] scaling. In: *arXiv preprint arXiv:2501.17811* (2025). Yi Xin et al. Lumina-DiMOO: An omni diffusion large language model for multi-modal generation and

\[60\] understanding. In: *arXiv preprint arXiv:2510.06308* (2025).

\[61\] Changyao Tian et al. InternVL-U: Democratizing unified multimodal models for understanding, reasoning, generation and editing. In: *arXiv preprint arXiv:2603.09877* (2026). Ling Yang et al. MMaDA: Multimodal large diffusion language models. In: *Advances in Neural Information*

\[62\] *Processing Systems*. NeurIPS 2025 38 (2026), pp. 138867–138907.

\[63\] Gen-Verse. MMaDA-8B-Base. Official model documentation; accessed 2026-11-04. 2025. Haiwen Diao et al. SenSeNova-U1: Unifying multimodal understanding and generation with NEO-unify

\[64\] architecture. In: *arXiv preprint arXiv:2605.12500* (2026). Fengyi Fu et al. Lance: Unified multimodal modeling by multi-task synergy. In: *arXiv preprint*

\[65\] *arXiv:2605.18678* (2026). Pengcheng Qiu et al. Towards building multilingual language model for medicine. In: *Nature Communica-*

\[66\] *tions* 15.1 (2024), p. 8384. Chengfeng Dou et al. Baichuan-M3: Modeling clinical inquiry for reliable medical decision-making. In:

\[67\] *arXiv preprint arXiv:2602.06570* (2026).

\[68\] A Team. AntAngelMed: A high-performance medical language model with efficient MOE-powered clinical reasoning. In: (2025). Kai Zhang et al. A generalist vision–language foundation model for diverse biomedical tasks. In: *Nature*

\[69\] *Medicine* 30.11 (2024), pp. 3129–3141.

\[70\] Sunan He et al. MedDr: Diagnosis-guided bootstrapping for large-scale medical vision-language learning. In: *arXiv preprint arXiv:2404.15127* 1.3 (2024), p. 6. Junying Chen et al. Towards injecting medical visual knowledge into multimodal LLMs at scale. In:

\[71\] *Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing*. 2024, pp. 7346– 7370. Sahal Shaji Mullappilly et al. BiMediX2: Bio-medical expert LMM for diverse medical modalities. In:

\[72\] *Findings of the Association for Computational Linguistics: EMNLP 2025*. 2025, pp. 14051–14071. Tianbin Li et al. GMAI-VL & GMAI-VL-5.5M: A large vision-language model and a comprehensive

\[73\] multimodal dataset towards general medical AI. In: *Proceedings of the AAAI Conference on Artificial* *Intelligence*. Vol. 40. 28. 2026, pp. 23177–23185. Andrew Sellergren et al. Medgemma technical report. In: *arXiv preprint arXiv:2507.05201* (2025).

\[74\] Andrew Sellergren et al. Medgemma 1.5 technical report. In: *arXiv preprint arXiv:2604.05081* (2026).

\[75\]

\[76\] inclusionAI. LingSante-3.1-air-VL. Official model documentation; accessed 2026-12-08. 2026. Jiazhen Pan et al. MedVLM-R1: Incentivizing medical reasoning capability of vision-language models

\[77\] (VLMs) via reinforcement learning. In: *International Conference on Medical Image Computing and* *Computer-Assisted Intervention*. Springer. 2025, pp. 337–347. David Dai et al. QoQ-Med: Building multimodal clinical foundation models with domain-aware GRPO

\[78\] training. In: *Advances in Neural Information Processing Systems*. NeurIPS 2025 38 (2026), pp. 37406– 37453. Aaron Hurst et al. GPT-4o system card. In: *arXiv preprint arXiv:2410.21276* (2024).

\[79\]

OpenAI. GPT-5.4 Thinking System Card. Tech. rep. Official system card; accessed 2026-11-04. OpenAI, \[80\] 2026. Gheorghe Comanici et al. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long \[81\] context, and next generation agentic capabilities. In: *arXiv preprint arXiv:2507.06261* (2025). Anthropic. System Card: Claude Opus 4 & Claude Sonnet 4. Tech. rep. Official system card; accessed \[82\] 2026-11-04. Anthropic, 2025. \[83\] Anthropic. System Card: Claude Opus 4.6. Tech. rep. Official system card; accessed 2026-11-04. Anthropic, 2026. OpenAI. GPT-6.2 Astra and Sol System Card. Tech. rep. Official system card; accessed 2026-11-24. \[84\] OpenAI, 2026. Google DeepMind. Gemini 4 Argon Model Card. Tech. rep. Official model card; accessed 2026-11-24. \[85\] Google DeepMind, 2026. \[86\] Anthropic. System Card: Claude Opus 5.5. Tech. rep. Official system card; accessed 2026-11-24. Anthropic, 2026. \[87\] Yutao Hu et al. Omnimedvqa: A new large-scale comprehensive evaluation benchmark for medical lvlm. In: *2024 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*. IEEE. 2024, pp. 22170– 22183. Pengcheng Chen et al. Gmai-mmbench: A comprehensive multimodal evaluation benchmark towards \[88\] general medical ai. In: *Advances in Neural Information Processing Systems* 37 (2024), pp. 94327–94427. \[89\] Xiang Yue et al. Mmmu: A massive multi-discipline multimodal understanding and reasoning benchmark for expert agi. In: *Proceedings of the IEEE/CVF conference on computer vision and pattern recognition*. 2024, pp. 9556–9567. Xiang Yue et al. Mmmu-pro: A more robust multi-discipline multimodal understanding benchmark. In: \[90\] *Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long* *Papers)*. 2025, pp. 15134–15186. Suhao Yu et al. Medframeqa: A multi-image medical vqa benchmark for clinical reasoning. In: *Proceedings* \[91\] *of the 2026 Conference on Empirical Methods in Natural Language Processing*. 2026, pp. 56345–56378. Jingkun Yue et al. Medsg-bench: A benchmark for medical image sequences grounding. In: *Advances in* \[92\] *Neural Information Processing Systems*. NeurIPS 2025 38 (2026). Xuehai He et al. Pathvqa: 30000+ questions for medical visual question answering. In: *arXiv preprint* \[93\] *arXiv:2003.10286* (2020). Di Jin et al. What disease does this patient have? a large-scale open domain question answering dataset \[94\] from medical exams. In: *Applied Sciences* 11.14 (2021), p. 6421. Ankit Pal, Logesh Kumar Umapathi, and Malaikannan Sankarasubbu. Medmcqa: A large-scale multi- \[95\] subject multi-choice dataset for medical domain question answering. In: *Conference on health, inference,* *and learning*. PMLR. 2022, pp. 248–260. Dan Hendrycks et al. Measuring massive multitask language understanding. In: *arXiv preprint* \[96\] *arXiv:2009.03300* (2020). Pengcheng Qiu et al. Quantifying the reasoning abilities of LLMs on clinical cases. In: *Nature Communica-* \[97\] *tions* 16.1 (2025), p. 9799. Alistair EW Johnson et al. MIMIC-CXR, a de-identified publicly available database of chest radiographs \[98\] with free-text reports. In: *Scientific data* 6.1 (2019), p. 317. \[99\] Sicheng Yang et al. ClinHallu: A Benchmark for Diagnosing Stage-Wise Hallucinations in Medical MLLM Reasoning. In: *arXiv preprint arXiv:2606.14697* (2026). Kishore Papineni et al. BLEU: a method for automatic evaluation of machine translation. In: *Proceedings*

\[100\] *of the 40th annual meeting of the Association for Computational Linguistics*. 2002, pp. 311–318. Satanjeev Banerjee and Alon Lavie. METEOR: An automatic metric for MT evaluation with improved

\[101\] correlation with human judgments. In: *Proceedings of the acl workshop on intrinsic and extrinsic evaluation* *measures for machine translation and/or summarization*. 2005, pp. 65–72.

Chin-Yew Lin. Rouge: A package for automatic evaluation of summaries. In: *Text summarization branches*

\[102\] *out*. 2004, pp. 74–81. Weike Zhao et al. Ratescore: A metric for radiology report generation. In: *Proceedings of the 2024*

\[103\] *Conference on Empirical Methods in Natural Language Processing*. 2024, pp. 15004–15019. Yunfei Xie et al. Medtrinity-25m: A large-scale multimodal dataset with multigranular annotations for

\[104\] medicine. In: *International Conference on Learning Representations*. Vol. 2025. 2025, pp. 6036–6060. Qiao Jin et al. Pubmedqa: A dataset for biomedical research question answering. In: *Proceedings of the*

\[105\] *Conference on Natural Language Processing (EMNLP-IJCNLP)*. 2019, pp. 2567–2577. Andrei Z Broder. On the resemblance and containment of documents. In: *Proceedings. Compression and*

\[106\] *Complexity of SEQUENCES 1997 (Cat. No. 97TB100171)*. IEEE. 1997, pp. 21–29. Piotr Indyk and Rajeev Motwani. Approximate nearest neighbors: towards removing the curse of dimen-

\[107\] sionality. In: *Proceedings of the thirtieth annual ACM symposium on Theory of computing*. 1998, pp. 604– 613. Laurens Van der Maaten and Geoffrey Hinton. Visualizing data using t-SNE. In: *Journal of machine*

\[108\] *learning research* 9.11 (2008). Sheng Zhang et al. A multimodal biomedical foundation model trained from fifteen million image–text

\[109\] pairs. In: *NEJM AI* 2.1 (2025), AIoa2400640. Yuze Zhao et al. Swift: a scalable lightweight infrastructure for fine-tuning. In: *Proceedings of the AAAI*

\[110\] *Conference on Artificial Intelligence*. Vol. 39. 28. 2025, pp. 29733–29735. Xiaoman Zhang et al. Development of a large-scale medical visual question-answering dataset. In: *Commu-*

\[111\] *nications Medicine* 4.1 (2024), p. 277.

\[112\] Jason J Lau et al. A dataset of clinically generated visual questions and answers about radiology images. In: *Scientific data* 5.1 (2018), p. 180251. Bo Liu et al. Slake: A semantically-labeled knowledge-enhanced dataset for medical visual question

\[113\] answering. In: *2021 IEEE 18th international symposium on biomedical imaging (ISBI)*. IEEE. 2021, pp. 1650–1654. Jing Hao et al. Towards better dental ai: A multimodal benchmark and instruction dataset for panoramic

\[114\] x-ray analysis. In: *Advances in Neural Information Processing Systems* 38 (2026). Xinyao Liu and Diping Song. Constructing ophthalmic MLLM for positioning-diagnosis collaboration

\[115\] through clinical cognitive chain reasoning. In: *2025 IEEE/CVF International Conference on Computer* *Vision (ICCV)*. IEEE. 2025, pp. 21547–21556. Adibvafa Fallahpour et al. Medrax: Medical reasoning agent for chest x-ray. In: *arXiv preprint*

\[116\] *arXiv:2502.02673* (2025).

\[117\] Pusheng Xu et al. Benchmarking large multimodal models for ophthalmic visual question answering with OphthalWeChat. In: *Advances in ophthalmology practice and research* (2025).

\[118\] Rahul Thapa et al. How Well Can General Vision-Language Models Learn Medicine By Watching Public Educational Videos? In: *arXiv preprint arXiv:2504.14391* (2025). Zhihao Peng et al. Omnibrainbench: A comprehensive multimodal benchmark for brain imaging analysis

\[119\] across multi-stage clinical tasks. In: *Proceedings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*. 2026, pp. 42732–42743.

\[120\] Junyi Zhang et al. Temmed-bench: Evaluating temporal medical image reasoning in vision-language models. In: *arXiv preprint arXiv:2509.25143* (2025). Jiahao Xu et al. SurgWound-Bench: a benchmark for surgical wound diagnosis. In: *npj Digital Medicine*

\[121\] (2026). Zanting Ye et al. Unveiling and Bridging the Functional Perception Gap in MLLMs: Atomic Visual

\[122\] Alignment and Hierarchical Evaluation via PET-Bench. In: *arXiv preprint arXiv:2601.02737* (2026).

## 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint

\[123\] Hussain Alasmawi, Numan Saeed, and Mohammad Yaqub. Fetal-gauge: A benchmark for assessing visionlanguage models in fetal ultrasound. In: *International Conference on Learning Representations*. Vol. 2026. 2026, pp. 127208–127221. Ali Kazemi et al. PlaTiF: A pioneering dataset for orthopedic insights in AI-powered diagnosis of tibial

\[124\] plateau fractures. In: *Scientific Data* 13.1 (2026), p. 240. Shaojuan Peng et al. A fundus image dataset for intelligent diabetic retinopathy system. In: *Scientific Data*

\[125\] 13.1 (2026), p. 777.

\[126\] Jisoo Tak et al. SMC-LUD: Large-Scale B-Mode Liver Ultrasound Dataset for Hepatocellular Carcinoma and Hemangioma Classification. In: *Scientific Data* 13.1 (2026), p. 649.

\[127\] Kehang Ma et al. A clinical brain MRI dataset of naturally occurring motion artifacts with paired artifact-free images. In: *Scientific Data* (2026). Tingting Jiang et al. A Pulmonary Ultrasound Dataset for Tumor Segmentation and Classification. In:

\[128\] *Scientific Data* (2026). Sabbir Hossain Durjoy et al. BDCXR-3257: A Comprehensive Chest Radiography Dataset with

\[129\] Multi-Etiological Pneumonia Labels from a Clinical Setting. 2026. DOI: `10.6084/M9.FIGSHARE.` 32086362.V1. Shaheer U. Saeed and Yipeng Hu. MR to Ultrasound Registration for Prostate Challenge - Holdout Test

\[130\] Dataset. 2026. DOI: `10.5281/ZENODO.19414481`. Joaquín Ortiz de Murua, Adrián Inés Armas, and Jónathan Heras. 2D Multi-Modality Ovarian Tumor

\[131\] Ultrasound (MMOTU). In: *2D Multi-Modality Ovarian Tumor Ultrasound (MMOTU)* (2026). Sarah de Boer et al. RCC-AID: Renal cell carcinoma ai dataset for medical imaging research. In: *Machine*

\[132\] *Learning for Biomedical Imaging* 2026.Special Issue on MICCAI Open Data 2026 (2026), pp. 772–782.

\[133\] Jingying Liu et al. Ultrasound Benchmark Dataset for Automatic Segmentation of Endometriotic Lesions. 2026. DOI: `10.6084/M9.FIGSHARE.31927908.V1`.

\[134\] Mingyu Ma. Coronary Angiography ISR Dataset (237 patients, anonymized images, masks, and labels). en. 2026. DOI: `10.5281/ZENODO.18887160`. Yuan Tian et al. Cesarean Scar Defect Segmentation in Transvaginal Ultrasound Images: a Dataset and

\[135\] Benchmark. 2026. DOI: `10.5281/ZENODO.17789273`. Petr Jordan and Michael Rozenfeld. Annotations for The MATCH Screening Trial: Targeted Therapy

\[136\] Directed by Genetic Testing in Treating Patients With Advanced Refractory Solid Tumors, Lymphomas, or Multiple Myeloma (EAY131-Tumor-Annotations). 2026. DOI: `10.7937/Q9RN-M510`.

\[137\] The ECOG-ACRIN Cancer Research Group. The MATCH Screening Trial: Targeted Therapy Directed by Genetic Testing in Treating Patients With Advanced Refractory Solid Tumors, Lymphomas, or Multiple Myeloma (EAY131). 2026. DOI: `10.7937/C5KE-YX42`. Mehrshad Lalinia et al. FAR-POLYP-SEG. 2026. DOI: `10.5281/ZENODO.20284781`.

\[138\]

\[139\] Svetlana Illarionova et al. BC-MultiSet: A Multi-Task Dataset for Nucleus Segmentation, Classification, and Receptor Status Prediction in Invasive Breast Carcinoma. 2026. DOI: `10.5281/ZENODO.20717567`. Abhishek Tyagi et al. EndoSCOP-V: A Multi-Turn Video Understanding Evaluation Framework for

\[140\] Multimodal Models in Endoscopy Reporting and Clinical Reasoning. In: *arXiv preprint arXiv:2611.10626* (2026). Anjie Le et al. U2-bench: Benchmarking large vision-language models on ultrasound understanding. In:

\[141\] *International Conference on Learning Representations*. Vol. 2026. 2026, pp. 8174–8225. Center for AI Safety Phan Long agibenchmark@ safe. ai 1 Gatti Alice 1 Li Nathaniel 1 Khoja Adam 1

\[142\] Kim Ryan 1 Ren Richard 1 Hausenloy Jason 1 Zhang Oliver 1 Mazeika Mantas 1 Hendrycks Dan dan@ safe. ai 1. A benchmark of expert-level academic questions to assess AI capabilities. In: *Nature* 649.8099 (2026), pp. 1139–1146.

\[143\] Yubo Wang et al. Mmlu-pro: A more robust and challenging multi-task language understanding benchmark. In: *Advances in Neural Information Processing Systems* 37 (2024), pp. 95266–95290.

\[144\] Hanjie Chen et al. Benchmarking large language models on answering and explaining challenging medical questions. In: *Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association* *for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers)*. 2025, pp. 3563– 3599. Xeron Du et al. Supergpqa: Scaling LLM evaluation across 285 graduate disciplines. In: *Advances in Neural*

\[145\] *Information Processing Systems* 38 (2026). Xuanzhong Chen et al. RareBench: can LLMs serve as rare diseases specialists? In: *Proceedings of the*

\[146\] *30th ACM SIGKDD conference on knowledge discovery and data mining*. 2024, pp. 4850–4861. Yakun Zhu et al. DiagnosisArena: benchmarking diagnostic reasoning for large language models. In:

\[147\] *Findings of the Association for Computational Linguistics: ACL 2026*. 2026, pp. 3074–3098. Qiao Jin et al. Pubmedqa: A dataset for biomedical research question answering. In: *Proceedings of the*

\[148\] *Conference on Natural Language Processing (EMNLP-IJCNLP)*. 2019, pp. 2567–2577. Xidong Wang et al. Cmb: A comprehensive medical benchmark in chinese. In: *Proceedings of the 2024*

\[149\] *conference of the north american chapter of the association for computational linguistics: Human language* *technologies (volume 1: Long papers)*. 2024, pp. 6184–6205.

\[150\] Junling Liu et al. Benchmarking large language models on cmexam-a comprehensive chinese medical exam dataset. In: *Advances in Neural Information Processing Systems* 36 (2023), pp. 52430–52452. Haonan Li et al. Cmmlu: Measuring massive multitask language understanding in chinese. In: *Findings of*

\[151\] *the Association for Computational Linguistics: ACL 2024*. 2024, pp. 11260–11285. Xidong Wang et al. Liveclin: A live clinical benchmark without leakage. In: *International Conference on*

\[152\] *Learning Representations*. Vol. 2026. 2026, pp. 97981–98011. Rahul K Arora et al. Healthbench: Evaluating large language models towards improved human health. In:

\[153\] *arXiv preprint arXiv:2505.08775* (2025). Fangyu Hao et al. LungCURE: Benchmarking Multimodal Real-World Clinical Reasoning for Precision

\[154\] Lung Cancer Diagnosis and Treatment. In: *arXiv preprint arXiv:2604.06925* (2026). Pierre Chambon et al. Chexpert plus: Augmenting a large chest x-ray dataset with text radiology reports,

\[155\] patient demographics and additional image formats. In: *arXiv preprint arXiv:2405.19538* (2024).

\[156\] Dina Demner-Fushman et al. Preparing a collection of radiology examinations for distribution and retrieval. In: *Journal of the American Medical Informatics Association* 23.2 (2016), pp. 304–310. Wenpei Jiao et al. Vision-language models for automated 3d pet/ct report generation. In: *Proceedings of the*

\[157\] *IEEE/CVF Conference on Computer Vision and Pattern Recognition*. 2026, pp. 5295–5304. Sergios Gatidis et al. A whole-body FDG-PET/CT dataset with manually annotated tumor lesions. In:

\[158\] *Scientific Data* 9.1 (2022), p. 601.

## 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint

## a

## b

Medical knowledge Visual understanding Clinical reasoning

## Medical tasks

Medical QA Diagnostic assessment Lesion localization

Report generation Cross-frame understanding Clinical workflows

## Evidence resources

CT Ultrasound MRI Echocardiography

Otoscopy Clinical

Clinical

Medical images records

Image Literature sequences

& guidelines

terms

**78**models **238**clinical tasks **40+**modalities **14**institutions

Lab results

## c

## Adaptive RL Progressive SFT

## Medical Pretraining

**Stage 1**

**Stage 2**

Medical text

Image–text

Instruction

Task

diversification

alignment

**Continual PT** (83.8M)

**6.1M**

**9.6M**

Visual-semantic + knowledge adaptation

Medical

instructions CoT

Expanded

multimodal tasks

**Mid-training** (28.1M)

Stage 1 + Stage 2

Retained supervision

references

Medical + general tasks

## d

GPT-6.2-Sol

50

GPT-5.4

Claude-

Opus-4.6

Gemma-

4-IT-31B

Gemini-

2.5-Flash

Intern-

S1-Pro-1T

ClinFusion-8B

Qwen3-VL-

Instruct-32B

40

GPT-4o

Hulu-Med-7B

InternVL3.5-

Qwen3-VL-Thinking-

38B

HuatuoGPT-

Claude-

Sonnet-4

235B

Qwen3-VL-

Instruct-4B

V-34B

MedDr-

Llama 3.2-

Vision-90B

40B

Llama 3.2-Vision-11B

QoQ-Med-

VL-32B

30

MedVLM-R1-2B

MiniCPM-V 2.6-8B

LLaVA-Med-7B

20

benchmarks models

X-ray Pathology PET Dermoscopy OCT Fundus Surgical

Dental

video

X-ray

Medical

Clinical

Multilingual

Lab

results

Radiology

Exam

questions

Literature Clinical dialogue

Phenotype

photo

figures

notes

text

report

## Verified tasks

Closed  •  Structured  •  Reasoning  •  Reports  •  Grounding

**Stage 3**

## Offline

## Online training

Priority update

Selective

refinement

## Reward

Policy-

conditioned

## checks

Group rollouts

**6.2M**

difficulty

Verifier

Hard-SFT

Adaptive

Reference

···

sampler

Routing

rubric

## Policy update

Reference

## +

Capability replay RL objective

answers

Sage-Med-

Preview-

35B-A3B

ClinFusion-32B

Hulu-Med-30B

Hulu-

Med-

235B

Hulu-Med-14B

Lingshu-32B

HealthGPT-

XL-32B

SenseNova-U1-8B

Lingshu-7B

HealthGPT-L-

GMAI-VL-7B MedGemma-

14B

IT-27B

MedGemma-IT-4B

BAGEL-

InternVL-U-4B

MedGemma-1.5-IT-4B

14B

Show-o2-7B

UniMedVL-14B

HealthGPT-

M-3B

Janus-Pro-7B

General MLLMs Proprietary MLLMs Medical MLLMs General understanding–

Medical understanding–

Sage-Med-

generation models

generation models

Preview

**Figure 2 Sage-Med-Preview-35B-A3B: a medical multimodal foundation model with progressive training and broad**

**evaluation. a,** Conceptual overview of Sage-Med-Preview-35B-A3B, integrating medical knowledge, visual understanding

and clinical reasoning to support diverse medical tasks using evidence from medical images, clinical records, image sequences,

literature and guidelines. **b,** Evaluation landscape encompassing 74 benchmarks and 78 comparison models, spanning 238

clinical tasks, more than 40 modalities and 14 institutions. Donut charts show the composition of benchmark and model

categories; icons denote representative modalities and evidence types. **c,** Training framework comprising medical pretraining,

progressive supervised fine-tuning (SFT) and adaptive reinforcement learning (RL). Continual pretraining and mid-training

establish medical knowledge and visual–semantic alignment. Three successive SFT stages develop instruction following,

broaden task coverage and selectively refine capabilities while retaining supervision from earlier stages. Adaptive RL combines

policy-conditioned difficulty assessment, adaptive sampling and task-specific reward checks with supervised capability

replay. **d,** Average evaluation scores (%) across all 42 multimodal benchmarks for Sage-Med-Preview-35B-A3B and selected

comparison models. Each marker represents one model; shaded regions indicate model categories, including general-purpose,

proprietary and medical multimodal models, as well as models that jointly support understanding and generation.

## a

## Literature & Textbooks

## Public Datasets

## Specialty data & EHR

## Legend

## Document extraction

## Dataset integration

## Class

Abdominal organs

**Mask**

PA chest radiograph showing an

**apparently** **enlarged** **cardiac**

**silhouette** ... Two white arrows **irregular** **right**

highlight an

**heart** **border** ... The lungs

appear relatively clear, without

overt consolidation or pleural

effusion.

Extract

## Text

Frontal chest

radiograph.

Source context

Integrate

## Source-linked evidence

## Curation:

Retain · Refine · Synthesize

## Supervision

## Descriptions QA & reasoning Reports

**Grounding** History · Findings · Impression Kidneys and bowel

**Q:** Organ? **A:** Kidney

“Chest radiograph ...”

"bbox":\[213,472,343,638\]

## c

## b

## RL

**PT· 232.8M**

MM 218.9M 94.0%

1

Text 13.9M 6.0%

2

## SFT

MRI

**322.7M**

**SFT · 87.4M**

MM 12.9M 14.8%

3

3

Axial view

## Candidate

Text 74.5M 85.2%

## inventory

4

## PT

1

**RL · 2.5M**

MM 2.0M 80.0%

5

Text 0.5M 20.0%

6

## PT

**91.2%**

Private **8.8%**

## SFT

**55.7%** **44.3%**

Public

## Candidate intake Retained pools

## Stage-specific curation

S1 S2 S3 S4 S5 S6

Visual / text

Medical-content

Deduplication

## PT

usability

selection

**≈108.2M**

**≈103.2M**

**≈227.8M**

**232.8M**

Excl. ≈5.0M

Excl. ≈5.0M

Excl. ≈119.6M

Rule-based

LLM quality

Deduplication

## SFT

screening

**≈84.0M**

scoring ≥3

**≈76.2M**

**≈80.4M**

**87.4M**

Excl. ≈3.4M

Excl. ≈3.6M

Excl. ≈4.2M

Prompt /

schema checks

Reference

Task typing

## RL

validation

**≈2.4M**

**≈2.1M**

**≈1.7M**

**2.5M**

Excl. ≈0.1M

Excl. ≈0.3M

Excl. ≈0.4M

## d

**24.67%**

Pathology

**23.29%**

MRI

**23.03%**

CT

**8.42%**

X-ray

**6.25%**

Clinical photo

X-ray

Pathology

**3.29%**

Endoscopy

**8.42%**

**24.67%**

**3.07%**

Ultrasound

**1.55%**

RCM

MRI

**23.29%**

**1.50%**

Dermoscopy

**1.28%**

Nuclear

CT

**23.03%**

Non-OCT oph. **1.23%**

imaging & tests

**1.17%**

Angiography

**0.81%**

OCT

**0.34%**

Electrophysiology

**0.10%**

Thermography

0% 10% 20% 30%

## f

**31.22%**

Head & neck

**26.87%**

Thorax

**20.02%**

Abdomen / pelvis

**5.33%**

Limbs & joints

Head & neck

Abdomen /

**31.22%**

**4.92%**

Skin

pelvis

**20.02%**

**3.93%**

Eye & orbit

**2.25%**

Spine

Thorax

**2.24%**

Oral / maxillofacial

**26.87%**

**1.82%**

Whole body

**1.40%**

Vascular

0% 10% 20% 30%

Image–text

consistency

Caption rewriting

Image quality

**180B (token)**

& recheck

**≈94.2M**

assessment

**≈98.2M**

**≈93.8M**

## PT retained pool

**93.8M**

Excl. ≈4.0M

Excl. ≈0.4M

Excl. ≈5.0M

Length &

format checks

Task / reasoning

Retained-pool

**45B (token)**

verification

**≈71.2M**

consolidation

**≈72.8M**

**≈69.6M**

## SFT retained pool

**69.6M**

Excl. ≈1.6M

Excl. ≈1.6M

Excl. ≈3.4M

Blind rollout /

task evaluation

Difficulty-based

Semantic checks /

**1.3B (token)**

routing

**≈0.8M**

replay routing

**≈1.2M**

**≈0.3M**

## RL retained pool

**0.3M**

Excl. ≈0.4M

Excl. ≈0.5M

Excl. ≈0.55M

## e

## CT

## PET-CT

## PET

## Angiography

## Fluoroscopy

## MRI

## CR

## RCM

## Ultrasound

## Clinical photo

## IHC

## OCT

## Endoscopy

## Cytology

## WSI

## g

## Skin

## Head

## Retina

## Liver

## Eye

## Brain

## Abdomen

## Pelvis

## Whole body

## Vascular

## Neck

## Spine

## Heart

## Lung

## Chest

**Figure 3 Construction and composition of a large-scale medical multimodal data collection. a,** Source integration

and supervision construction. Public datasets and literature are combined with private textbooks and specialty data through

document extraction and dataset integration. Images, accompanying descriptions, annotations and source context are organized

into source-linked evidence, which is retained, refined or used to synthesize supervision for descriptions, question answering

and reasoning, report generation, and grounding. **b,** Composition of the 322.7 million-record candidate inventory, comprising

232.8 million pretraining-family records, 87.4 million supervised fine-tuning records and 2.5 million reinforcement-learning

records. The nested chart and accompanying table distinguish multimodal and text-only records within each family; stacked

bars summarize public and private source contributions. **c,** Three stage-specific, six-step curation pathways. Pretraining

curation assesses visual and textual usability, medical relevance, duplication, image–text consistency, caption quality and image

quality. Supervised fine-tuning curation combines rule-based screening, deduplication, language-model quality scoring, length

and format checks, task and reasoning verification, and retained-pool consolidation. Reinforcement-learning curation combines

prompt and schema checks, task typing, reference validation, blind rollouts and task evaluation, difficulty-based routing,

and semantic checks with replay routing. The pathways yield retained pools of approximately 93.8 million, 69.6 million

and 0.3 million records, respectively. Intermediate annotations indicate approximate retained, excluded and reviewed record

counts; retained-pool sizes are distinct from the numbers subsequently used in individual training stages. **d,** Distribution across

imaging modalities and examination types, accompanied by representative examples. **e,** Two-dimensional visualization of data

representations coloured by modality. **f,** Distribution across anatomical regions, accompanied by representative examples.

**g,** Two-dimensional visualization of data representations coloured by anatomical category. PT, pretraining; SFT, supervised

fine-tuning; RL, reinforcement learning; MM, multimodal; M, million; B, billion.

## a

General MLLMs (n = 29) Medical MLLMs (n = 22)

57.12

62.66

67.20

48.73 10.21

52.25

43.39

42.71

38.56

1.33

Comprehensive

Knowledge-

Multi-

frame

Visual

grounding

Specialized

multimodal

multimodal

intensive

## b

80.54 68.09

76.53 65.69

78.14

65.00

41.26

36.58

52.19 49.22

33.57

28.96

Report

generation

Medical

reasoning

Clinical

workflow

Comprehensive

Medical

examination

Multilingual

text

## c

Understanding Reasoning Workflow Multimodal mean (24 benchmarks): 44.59 All-model mean 22 medical MLLMs on VQA-RAD, SLAKE, PathVQA

68.93

48.93

63.02

36.36

50.26

5.56

40.09

Text-only Comprehensive

Multi-

frame

Knowledge-

Specialized

multimodal

Visual

grounding

Medical

reasoning

multimodal

intensive

## d

Non-reasoning (n = 21) Reasoning (n = 8)

83.72

76.02

68.72

65.92

67.68

48.22

52.71

38.60

Medical

reasoning

Comprehensive

Knowledge-

Comprehensive

text

intensive

## e

General:

Qwen3-VL-Instruct Qwen3-VL-Thinking Qwen3.5 InternVL3.5 Intern-S1

Medical:

Hulu-Med QoQ-Med-VL Lingshu ClinFusion MedGemma-IT

Text-only understanding

Text-only reasoning

Mean gain 9.56% ± 5.61%

Mean gain 11.15% ± 9.83%

90

70

4B 8B 32B 235B 1T

4B 8B 32B 235B 1T

Text-only understanding

Text-only reasoning

Mean gain 10.24% ± 4.19%

Mean gain 13.58% ± 5.27%

90

70

4B 8B 32B 235B 1T

4B 8B 32B 235B 1T

Total parameters

+11.99

80.92

+14.82

75.66

+15.02

74.30

−1.18

59.65

32.16

+0.02

48.95

62.86

+4.47

44.55

Clinical

workflow

Text

tasks (8)

VQA-RAD,

VQA-RAD,

Specialized

multimodal

VQA-RAD,

Knowledge-

SLAKE,

PathVQA

SLAKE,

PathVQA

SLAKE,

PathVQA,

PMC-VQA

intensive

Qwen3-VL (n = 9) Hulu-Med (n = 5) ClinFusion + Lingshu (n = 4)

14.86

44.22

50.07

53.08

43.08

8.43

Multi-

frame

Visual

grounding

Specialized

multimodal

multimodal

Multimodal understanding

Mean gain 5.96% ± 1.78%

4B 8B 32B 235B 1T

Multimodal understanding

Mean gain 2.73% ± 3.43%

4B 8B 32B 235B 1T

Total parameters

Total parameters

**Figure 4 Performance patterns across models and tasks.** Panels a–d cover the 68 multimodal models with results on the

45 core public benchmarks. a, Mean scores of the 29 general MLLMs, including GPT-6.2-Sol, and the 22 medical MLLMs

across the 11 core public categories, showing that medical MLLMs score lower in every category. b, Mean scores of all 68

models on text-only understanding, five multimodal understanding categories, medical reasoning, and real-world clinical

workflow, where the models average 68.93% on text-only understanding but 44.59% on the 24 multimodal understanding

benchmarks. c, Family-specific strengths and weaknesses of Qwen3-VL, ClinFusion and Lingshu, and Hulu-Med, where

Qwen3-VL averages 80.92% on text tasks but 59.65% on VQA-RAD, SLAKE, and PathVQA. d, Mean scores of the eight

reasoning models, including the Qwen3-VL-Thinking and Intern-S1 series and GPT-6.2-Sol, and the 21 non-reasoning general

MLLMs, where reasoning improves the reasoning and knowledge categories but not the four perception categories. e, Category

scores against total parameters for five general and five medical MLLM series on text-only understanding, text-only reasoning,

and multimodal understanding, where scaling brings a mean gain of 5.96% on multimodal understanding for general series and

2.73% for medical series, against 9.56% to 13.58% on the text categories.

Open-source 7B–30B: Qwen3.8-27B InternVL3.5-30B-A3B ClinFusion-8B Hulu-Med-30B-A3B

Sage-Med-Preview-35B-A3B (ours) Open-source \>30B: Intern-S2-Preview-35B-A3B Qwen3.5-35B-A3B ClinFusion-32B Hulu-Med-235B-A22B Lingshu-32B Proprietary: GPT-5.4 Claude-Opus-4.6 Gemini-2.5-Flash GPT-6.2-Sol

## a

Comprehensive multimodal understanding

Open-source 7B–30B

100

90

50

Open-source \>30B

80

Proprietary

100

GMAI-MMBench

OmniMedVQA PMC-VQA VQA-RAD SLAKE

val test

## b

Visual grounding

60

0

## c

Open-source 7B–30B

MMMU-Med

test

MMMU Pro-Med

MMMU-Med

4-option

val

80

66

ClinHallu

MMMU Pro-Med

10-option

MedFrameQA MMMU Pro-Med

vision

## d

Open-source \>30B

MMMU-Med

test

MMMU Pro-Med

MMMU-Med

4-option

val

80

66

ClinHallu

MMMU Pro-Med

10-option

MedFrameQA MMMU Pro-Med

vision

## e

Proprietary

MMMU-Med

test

MMMU Pro-Med

MMMU-Med

4-option

val

90

85

ClinHallu

MMMU Pro-Med

30

25

10-option

MedFrameQA MMMU Pro-Med

MR-US MMOTU RCC-AID Cor-ISR CSD EAY131 FAR-Polyp BC-MS MedSG-Bench

## f

vision

MIMIC-CXR CheXpert Plus IU X-ray

54.63 25.57 28.10 16.26 10.09 6.39 34.64 11.66 33.37

53.20 22.48 25.16 12.72 6.68 3.61 37.29 11.79 36.01

Sage-Med-Preview-35B-A3B (ours)

54.32 23.75 24.28 13.20 7.29 3.73 30.04 8.49 28.88

54.59 24.25 25.80 13.72 7.64 4.03 31.69 8.85 30.40

51.10 22.21 23.85 12.15 5.90 2.87 31.00 8.76 29.61

53.35 23.39 25.53 14.49 8.54 4.90 28.68 9.76 27.34

50.59 21.45 23.51 11.24 5.50 2.20 33.09 8.48 31.90

50.06 21.29 24.10 11.03 4.62 1.71 32.06 7.34 30.73

47.15 24.78 27.45 14.38 7.94 3.97 35.60 10.53 33.98

49.19 18.99 23.29 10.50 4.49 1.79 26.59 6.67 24.94

Qwen3.8-27B

InternVL3.5-30B-A3B

ClinFusion-8B

Hulu-Med-30B-A3B

54.56 25.73 28.25 16.27 9.91 6.10 33.29 11.01 31.90

54.49 23.97 26.17 14.26 8.12 4.52 32.01 9.34 30.77

50.79 21.94 22.67 11.37 5.39 2.69 30.55 8.26 29.30

53.18 24.75 27.20 15.17 8.74 4.90 30.87 9.46 29.56

53.10 24.15 25.11 13.10 6.98 3.50 37.73 11.84 36.66

51.85 22.96 24.69 11.80 5.45 2.29 32.37 8.30 30.87

47.13 22.70 23.82 11.64 5.60 2.47 32.21 8.16 30.74

49.15 20.57 24.28 10.95 5.01 2.17 28.78 7.16 27.33

Intern-S2-Preview-35B-A3B

Qwen3.5-35B-A3B

ClinFusion-32B

Hulu-Med-235B-A22B

53.65 23.37 24.97 11.63 5.68 2.71 27.28 5.68 26.35

54.81 22.60 25.50 13.09 6.60 2.96 31.64 7.84 30.31

49.66 22.49 20.84 9.31 3.72 1.16 24.61 4.77 23.51

50.84 22.50 14.02 6.99 3.15 1.05 19.73 4.39 18.74

50.79 23.11 22.52 10.04 4.45 1.71 28.31 6.17 27.22

50.82 21.44 24.86 11.24 4.90 2.34 32.56 7.50 31.12

45.47 20.94 16.15 6.70 2.42 0.66 24.44 4.52 23.52

47.10 21.31 13.99 6.31 2.33 0.65 21.21 4.24 20.30

GPT-5.4 GPT-6.2-Sol

Gemini-2.5-Flash

Claude-Opus-4.6

1.0

57.84 25.17 28.35 17.25 10.26 6.52 44.21 16.58 42.05

60.80 34.54 31.73 18.71 11.08 6.11 37.81 12.75 35.56

63.35 34.30 35.49 20.36 11.65 6.04 41.88 14.32 39.51

59.51 31.96 36.76 24.35 16.13 11.58 45.03 17.31 42.67

59.87 21.85 24.85 14.42 9.21 6.23 34.23 12.32 31.56

0.8

0.6

62.40 33.02 37.81 23.00 13.90 8.27 47.07 17.64 43.99

63.78 34.14 38.63 23.65 14.93 8.86 46.58 17.38 44.30

54.55 28.02 30.46 16.87 8.63 4.30 36.32 9.79 34.58

60.26 26.02 28.83 17.55 11.20 7.35 37.68 13.56 35.15

0.4

59.29 33.29 31.87 17.06 9.12 3.99 34.45 9.29 32.31

66.21 32.35 35.83 22.57 14.45 9.12 46.82 17.93 43.85

54.97 32.62 26.55 14.06 7.44 3.53 33.75 9.28 31.98

57.16 33.33 24.08 13.83 8.05 4.42 33.30 9.53 31.96

0.2

0.0

**Figure 5 Performance of Sage-Med-Preview-35B-A3B on medical multimodal understanding, visual grounding, and**

**chest X-ray report generation.** Panels a and c–e compare Sage-Med-Preview-35B-A3B with 12 models, including four

open-source models with 7B to 30B parameters, four open-source models with more than 30B parameters, and four proprietary

models. a, Accuracy on comprehensive multimodal understanding, including OmniMedVQA, PMC-VQA, the validation

and test splits of GMAI-MMBench, VQA-RAD, and SLAKE, where Sage-Med-Preview-35B-A3B reaches 95.54% on

OmniMedVQA, above all 12 models, and outperforms all eight open-source models on both GMAI-MMBench splits. b,

Visual grounding scored by mIoU, the mean intersection over union between predicted and ground-truth boxes, on the eight

localization tasks of Table 3 and on MedSG-Bench, for the six models evaluated on all nine benchmarks, where Sage-Med-

Preview-35B-A3B outperforms the other five models on every benchmark and reaches a mean mIoU of 36.46% on the

eight localization tasks. c–e, Accuracy on knowledge-intensive understanding with MMMU-Med and MMMU Pro-Med,

multi-frame understanding with MedFrameQA, and clinical hallucination identification with ClinHallu, compared with the

three model series in turn. Sage-Med-Preview-35B-A3B outperforms the 7B to 30B series on all seven benchmarks, the more

than 30B series on five, and all four proprietary models on MedFrameQA with 65.52%. f, Chest X-ray report generation

on MIMIC-CXR, CheXpert Plus, and IU X-ray, where Sage-Med-Preview-35B-A3B reaches a RaTEScore of 53.20% on

CheXpert Plus, above all 12 compared models. Tables 1, 3, 6, and 7 list all values.

Open-source 7B–30B: Qwen3.8-27B InternVL3.5-30B-A3B ClinFusion-8B Hulu-Med-30B-A3B

Sage-Med-Preview-35B-A3B (ours) Open-source \>30B: Intern-S2-Preview-35B-A3B Qwen3.5-35B-A3B ClinFusion-32B Hulu-Med-235B-A22B Lingshu-32B Proprietary: GPT-5.4 Claude-Opus-4.6 Claude-Opus-5.5 Gemini-2.5-Flash Gemini-4-Argon GPT-6.2-Sol GPT-6.2-Astra

## a

## b

Ophthalmology

Brain imaging and PET

Open-source 7B–30B

Open-source 7B–30B

100 90 60 50 30

90

80

50

30

Open-source \>30B

Open-source \>30B

100 90 80 60 50

100 80 50

Proprietary

Proprietary

100 90 80 50 40

100 80 70 50 40

Fundus-

MMBench

Ophthal-

UWF-DR

OmniBrain-

WeChat

Bench

## d

## e

Chest, dental, and knee X-ray

Ultrasound

Open-source 7B–30B

Open-source 7B–30B

Open-source \>30B

Open-source \>30B

Proprietary

Proprietary

ChestAgent-

MMOral-

OPG-Bench

PlaTiF

MIMIC-

EchoQA

FETAL-

GAUGE

Bench

Benchmarks released in 2026

h

## i

Ultrasound

X-ray, angiography, and MRI

Pulm-US Endo-US U2-BENCH

BDCXR Cor-ISR Brain-MA

## c

TemMed-Bench

Image pair

selection VQA Report generation

Acc Acc RaTEScore BLEU-1 ROUGE-L METEOR

1.0

41.88 91.15 52.91 32.32 35.44 31.94

Sage-Med-Preview-35B-A3B (ours)

14.62 56.60 47.04 18.20 21.45 23.24

Qwen3.8-27B

34.11 60.80 50.09 20.37 22.20 26.03

InternVL3.5-30B-A3B

0.8

37.94 68.65 45.26 30.64 31.33 29.90

ClinFusion-8B

32.02 61.25 47.67 22.37 23.38 20.96

Hulu-Med-30B-A3B

38.17 65.60 48.12 27.95 29.20 29.39

Intern-S2-Preview-35B-A3B

0.6

35.15 67.25 48.64 17.09 21.27 27.09

Qwen3.5-35B-A3B

35.61 72.50 46.14 27.84 30.55 30.39

ClinFusion-32B

36.77 72.55 50.74 23.56 25.77 22.46

Hulu-Med-235B-A22B

0.4

45.94 71.15 47.85 21.96 19.21 20.91

GPT-5.4

56.61 78.85 48.31 21.71 22.91 19.95

GPT-6.2-Sol

38.52 53.50 46.01 21.52 21.35 23.99

Gemini-2.5-Flash

0.2

54.18 83.25 44.38 18.09 18.77 18.29

Gemini-4-Argon

19.37 50.90 47.04 14.93 16.93 22.65

Claude-Opus-4.6

39.10 58.75 45.07 14.94 18.65 24.61

Claude-Opus-5.5

0.0

PET-Bench

## g

## f

Pathology

Surgery

Open-source 7B–30B

Open-source 7B–30B

100

Open-source \>30B

Open-source \>30B

100

Proprietary

Proprietary

100

SMC-LUD

PathVQA

SurgWound-

Surgery-

VideoQA

Bench

## k

## j

Endoscopic video

Lung cancer

treatment

EndoSCOP-V

LungCURE

**Figure 6 Performance of Sage-Med-Preview-35B-A3B on specialized multimodal understanding.** Panels a, b, and d–g

compare Sage-Med-Preview-35B-A3B with 15 models, including four open-source models with 7B to 30B parameters, four

open-source models with more than 30B parameters, and seven proprietary models, on 14 specialized benchmarks grouped

by imaging modality, scored by accuracy except for the composite score of OmniBrainBench. a, Ophthalmology, including

Fundus-MMBench, OphthalWeChat, and UWF-DR, where Sage-Med-Preview-35B-A3B outperforms all eight open-source

models on Fundus-MMBench and UWF-DR. b, Brain imaging and PET, including OmniBrainBench on brain CT, MRI, PET,

SPECT, and pathology images, and PET-Bench, where Sage-Med-Preview-35B-A3B outperforms all eight open-source models

on PET-Bench. c, TemMed-Bench sub-metrics, including image-pair selection accuracy, temporal-change VQA accuracy, and

the RaTEScore, BLEU-1, ROUGE-L, and METEOR of report generation, for Sage-Med-Preview-35B-A3B and the 14 models

with sub-metric results, where Sage-Med-Preview-35B-A3B outperforms all 14 models on every metric except image-pair

selection accuracy, with a VQA accuracy of 91.15%. d, Chest, dental, and knee X-ray, including ChestAgentBench on chest

radiographs, MMOral-OPG-Bench on dental panoramic radiographs, and PlaTiF on knee radiographs, where Sage-Med-

Preview-35B-A3B outperforms all eight open-source models on MMOral-OPG-Bench and PlaTiF. e, Ultrasound, including

MIMIC-EchoQA, FETAL-GAUGE, and SMC-LUD, where Sage-Med-Preview-35B-A3B reaches 99.81% on SMC-LUD

and outperforms all 15 models. f, Pathology on PathVQA. g, Surgery, including SurgWound-Bench and SurgeryVideoQA,

where Sage-Med-Preview-35B-A3B outperforms all eight open-source models on SurgWound-Bench. h–k, Benchmarks

released in 2026, comparing Sage-Med-Preview-35B-A3B with the five other models with results, scored by accuracy or by the

normalized benchmark score of Table 3. h, Ultrasound, including Pulmonary Ultrasound Tumor and Endometriosis Ultrasound

scored by accuracy and U2-BENCH scored by its normalized score, where Sage-Med-Preview-35B-A3B reaches 63.59% on

Pulmonary Ultrasound Tumor and 23.08% on Endometriosis Ultrasound, above the other five models. i, X-ray, angiography,

and MRI, including BDCXR-3257 on chest radiographs, Coronary Angiography ISR, and Brain MRI Motion Artifact, scored

by accuracy. j, Endoscopic video on EndoSCOP-V, scored by its normalized benchmark score. k, Lung cancer treatment

planning from clinical records on LungCURE, scored by its normalized benchmark score, where Sage-Med-Preview-35B-A3B

reaches 48.09%, above the other five models. Tables 2 and 3 list the benchmark-level results.

Open-source 7B–30B: Qwen3.8-27B InternVL3.5-30B-A3B ClinFusion-8B Hulu-Med-30B-A3B Sage-Med-Preview-35B-A3B (ours) Open-source \>30B: Intern-S2-Preview-35B-A3B Qwen3.5-35B-A3B ClinFusion-32B Hulu-Med-235B-A22B Proprietary: GPT-5.4 Claude-Opus-4.6 Gemini-2.5-Flash GPT-6.2-Sol

a

Medical reasoning

Open-source 7B–30B

Open-source \>30B

Proprietary

## b

Medical examination

Open-source 7B–30B

Open-source \>30B

Proprietary

HLE-Med MMLU-Pro-Med Medbullets SuperGPQA-Med MedXpertQA RareBench DiagnosisArena

## c

Comprehensive text understanding

Open-source 7B–30B

60

Open-source \>30B

Proprietary

90

PubMedQA MedQA CMB CMExam CMMLU

## f

Multilingual understanding on MMedBench

## English Method Size

MedMCQA MMLU-Med

## d

## e

LiveClin

MedR-Bench

Open-source 7B–30B

OneTurn

FreeTurn

Open-source \>30B

OracleDiagnose

50

100

Proprietary

OracleTreatment

50

case acc. question acc.

**Chinese** **Japanese** **French** **Russian** **Spanish** **Overall** 35B-A3B 90.81 87.44 82.80 83.59 89.72 91.71

Sage-Med-Preview-35B-A3B (ours) **96.12**

Qwen3.8-27B 27B 84.21 90.13 82.91 78.30 82.81 87.42 87.12

InternVL3.5-30B-A3B 30B-A3B 74.00 85.79 70.85 67.20 77.73 80.05 80.23

ClinFusion-8B 8B 72.98 89.23 62.81 59.16 71.88 77.39 79.65

Hulu-Med-30B-A3B 30B-A3B 83.27 88.88 76.38 73.15 79.30 82.42 84.23

Intern-S2-Preview-35B-A3B 35B-A3B 83.97 94.78 82.41 82.64 85.55 89.50 90.01

Qwen3.5-35B-A3B 35B-A3B 84.92 90.72 84.42 77.81 84.38 88.26 87.78

ClinFusion-32B 32B 82.40 92.70 77.89 67.04 81.64 86.03 86.46

Hulu-Med-235B-A22B 235B-A22B 89.55 92.18 86.43 82.15 82.03 88.73 89.50

GPT-5.4 – 93.01 90.63 91.96 87.78 84.77 92.82 91.34

Claude-Opus-4.6 – 92.07 92.44 91.96 92.60 87.11 92.92 92.38

Gemini-2.5-Flash – 92.62 87.36 92.96 87.78 84.77 91.25 89.48

GPT-6.2-Sol – 94.22 **96.62** **95.48** **92.93** **87.50** **94.38** **94.36**

**Figure 7 Performance of Sage-Med-Preview-35B-A3B on medical reasoning, text understanding, and clinical workflow**

**benchmarks.** Panels a–d compare Sage-Med-Preview-35B-A3B with 12 models, including four open-source models with

7B to 30B parameters, four open-source models with more than 30B parameters, and four proprietary models. a, Medical

reasoning on HLE-Med, MMLU-Pro-Med, Medbullets, SuperGPQA-Med, MedXpertQA, RareBench, and DiagnosisArena,

scored by accuracy except for the Recall@1 of RareBench, where Sage-Med-Preview-35B-A3B reaches 80.07% on MMLU-

Pro-Med and outperforms all eight open-source models, GPT-5.4, and Gemini-2.5-Flash. b, Accuracy on the medical

examination benchmarks MedMCQA and MMLU-Med, where Sage-Med-Preview-35B-A3B outperforms the 7B to 30B

series on both benchmarks and all eight open-source models on MMLU-Med with 94.31%. c, Accuracy on five comprehensive

text understanding benchmarks, including PubMedQA, MedQA, CMB, CMExam, and CMMLU, where Sage-Med-Preview-

35B-A3B outperforms all 12 models on PubMedQA and CMB with 81.00% and 92.50%. d, Case accuracy and question

accuracy on the LiveClin clinical workflow benchmark, where Sage-Med-Preview-35B-A3B reaches 47.48% and 84.83% and

outperforms the open-source models with more than 30B parameters on both metrics. e, Accuracy in the OneTurn, FreeTurn,

OracleDiagnose, and OracleTreatment settings of the MedR-Bench clinical workflow benchmark for the 11 models with

results, where Sage-Med-Preview-35B-A3B reaches 52.14% in OneTurn and outperforms InternVL3.5-30B-A3B, ClinFusion-

8B, Hulu-Med-30B-A3B, and Hulu-Med-235B-A22B. f, Accuracy on the six languages of the multilingual benchmark

MMedBench, where Sage-Med-Preview-35B-A3B reaches 96.12% on Chinese, above all 12 models, and an overall accuracy

of 91.71%, above all eight open-source models. Tables 4, 5, and 6 list all values.

Open-source 7B–30B: Qwen3.8-27B InternVL3.5-30B-A3B ClinFusion-8B Hulu-Med-30B-A3B

Sage-Med-Preview-35B-A3B (ours) Open-source \>30B: Intern-S2-Preview-35B-A3B Qwen3.5-35B-A3B ClinFusion-32B Hulu-Med-235B-A22B Proprietary: GPT-5.4 Claude-Opus-4.6 Gemini-2.5-Flash GPT-6.2-Sol

## a

## b

Disease diagnosis

Lung and endoscopy

Open-source 7B–30B

100

100

60

Open-source \>30B

100

Lung

diagnosis

Lung

progression

60

25

Proprietary

100

Fundus

disease

Orthopedic

Ear

disease

Intracranial

Endoscopic

admission

tumor

location

## e

## c

## d

Outcome prediction

Localization

and staging

Open-source 7B–30B

Open-source 7B–30B

100

Open-source \>30B

Open-source \>30B

100

Proprietary

Proprietary

100

Melanoma

NPC

staging

Pneumonia

Pneumonia

Surgical

attention

ACC@0.3

Surgical

attention

outcome

ACC@0.3

mIoU

mIoU

Fundus Lung-Cancer CT Intraoral PET/CT

7B–30B

68.89 22.4428.7916.2510.45 6.78 35.1413.7933.42

69.09 30.1234.7418.8511.41 7.05 37.1612.7135.01

69.11 24.9136.1118.9311.69 7.43 34.4612.0732.41

69.53 22.7229.7516.8910.68 6.92 35.6013.5533.88

68.58 21.2827.5115.24 9.75 6.27 33.3212.6931.87

66.52 9.38 6.80 4.52 3.05 2.04 34.9013.8123.73

65.74 32.0124.8014.72 9.07 5.81 41.4012.9130.31

67.79 6.10 1.92 1.08 0.63 0.35 21.00 4.29 14.57

54.11 20.7720.7712.98 8.18 5.19 41.1414.8228.48

31.64 9.66 9.96 6.02 3.66 2.06 18.71 6.64 12.98

Sage-Med-Preview-35B-A3B (ours)

Qwen3.8-27B

InternVL3.5-30B-A3B

ClinFusion-8B

Hulu-Med-30B-A3B

\>30B

68.89 22.4428.7916.2510.45 6.78 35.1413.7933.42

70.08 31.6536.2519.8311.91 7.31 38.1412.8835.90

68.38 26.9138.0720.3711.88 6.96 36.6712.0934.61

69.39 23.0831.5417.1510.77 6.92 35.4013.1933.61

69.93 24.0833.2918.2611.56 7.40 35.4213.1933.83

66.52 9.38 6.80 4.52 3.05 2.04 34.9013.8123.73

68.50 17.2917.3510.44 6.36 3.94 30.9910.9722.61

64.11 30.9721.6112.68 7.53 4.64 38.9511.7228.24

61.27 27.1925.3615.64 9.82 6.36 42.5615.5233.74

66.13 17.5618.4410.95 6.20 3.43 35.7311.4723.17

Sage-Med-Preview-35B-A3B (ours)

Intern-S2-Preview-35B-A3B

Qwen3.5-35B-A3B

ClinFusion-32B

Hulu-Med-235B-A22B

Proprietary

68.89 22.4428.7916.2510.45 6.78 35.1413.7933.42

66.52 9.38 6.80 4.52 3.05 2.04 34.9013.8123.73

Sage-Med-Preview-35B-A3B (ours)

70.97 32.6742.4824.8515.64 9.88 42.1615.1839.95

68.13 30.9229.8116.48 9.76 5.86 36.7311.9634.81

67.18 29.8328.7615.64 9.34 5.70 34.4211.1632.71

70.31 28.3839.4823.1314.55 9.21 41.1415.2438.91

64.32 32.4528.2116.55 9.83 6.02 43.1213.4731.59

58.56 30.8923.5413.45 7.56 4.16 41.0811.6629.82

67.17 32.0323.5513.80 8.07 4.91 41.5612.5428.54

58.80 30.8134.0220.5512.55 7.63 43.8814.4228.19

GPT-5.4

Claude-Opus-4.6

Gemini-2.5-Flash

GPT-6.2-Sol

1.0

54.15 22.6417.86 9.47 3.83 1.61 32.21 8.25 28.59

53.02 20.46 7.27 3.82 1.42 0.32 16.15 3.57 15.05

49.55 22.6218.38 7.63 1.11 0.68 24.24 4.76 21.65

54.55 24.2220.7710.48 3.62 0.83 28.45 7.32 26.03

54.17 20.7514.64 6.30 1.50 0.60 26.45 5.14 23.75

66.90 19.5922.7415.1410.73 7.88 38.6013.6629.29

60.25 24.2131.9917.9010.76 6.67 44.3111.8333.71

59.30 9.42 11.20 5.93 3.42 1.80 27.46 5.97 20.87

35.63 11.1611.55 5.90 3.03 1.38 33.60 7.69 27.13

69.06 8.22 5.61 2.87 1.52 0.74 27.40 5.38 20.00

0.8

0.6

54.15 22.6417.86 9.47 3.83 1.61 32.21 8.25 28.59

52.63 10.2413.79 6.13 1.75 0.78 21.64 4.47 18.09

53.32 26.3214.61 7.63 2.65 1.11 24.37 6.62 21.98

54.47 25.4425.1112.24 3.94 1.55 30.45 7.22 26.95

52.59 25.2322.9710.98 3.43 1.27 27.49 6.23 25.49

66.90 19.5922.7415.1410.73 7.88 38.6013.6629.29

67.08 18.0824.0413.52 8.29 5.32 37.68 9.32 29.67

66.28 23.5729.4015.98 9.42 5.77 42.6310.6932.89

53.76 15.8919.6210.50 5.65 3.04 35.74 9.03 29.14

64.49 9.07 7.80 3.42 1.43 0.37 27.61 4.43 21.06

0.4

54.15 22.6417.86 9.47 3.83 1.61 32.21 8.25 28.59

66.90 19.5922.7415.1410.73 7.88 38.6013.6629.29

0.2

53.36 18.8813.87 3.97 0.59 0.07 18.31 1.95 14.67

51.30 22.1111.07 5.02 0.99 0.12 20.09 3.82 16.06

51.92 22.14 8.78 3.78 0.89 0.37 17.73 3.00 16.86

53.10 25.6725.4712.61 5.31 1.75 28.49 6.97 25.20

65.44 27.6235.7521.2113.18 7.99 45.0614.6634.50

57.27 25.5133.5318.9511.49 6.84 43.8212.4630.96

46.78 26.0528.2314.75 8.33 4.52 32.05 8.38 25.48

64.38 20.1230.7416.42 9.63 5.02 41.6310.3829.02

0.0

**Figure 8 Performance of Sage-Med-Preview-35B-A3B on private multi-center benchmarks.** Panels a and c–e compare

Sage-Med-Preview-35B-A3B with 12 models, including four open-source models with 7B to 30B parameters, four open-source

models with more than 30B parameters, and four proprietary models. a, Accuracy on four disease diagnosis tasks, including

fundus disease, orthopedic admission, ear disease, and intracranial tumor, where Sage-Med-Preview-35B-A3B reaches 41.40%

on ear disease and outperforms all 12 models. b, Accuracy on lung diagnosis, lung progression, and endoscopic location

recognition for the five models with results, where Sage-Med-Preview-35B-A3B reaches 82.10% on lung progression and

outperforms the other four models. c, Accuracy on melanoma metastasis outcome prediction and on NPC staging averaged

over the slice and patient levels, where Sage-Med-Preview-35B-A3B reaches 55.94% on NPC staging and outperforms all 12

models. d, Accuracy at an IoU threshold of 0.3 and mIoU on pneumonia localization and surgical attention region localization,

where Sage-Med-Preview-35B-A3B outperforms all 12 models on surgical attention localization with 78.85% and 48.50%.

e, Report generation on Fundus, Lung-Cancer CT, Intraoral, and PET/CT, where Sage-Med-Preview-35B-A3B reaches a

ROUGE-L of 28.59% on Intraoral, above all 12 compared models. Tables 8 and 9 list all values.

## a

62.82

61.26

56.33

**+4.93** **+6.50**

Base Standard CPT Refined CPT + SFT 1

+ SFT 1

## c

Sage-Med-Preview-35B-A3B Qwen3.5-35B-A3B

+4.31

+2.54

+2.72

62.02 59.30

61.45 58.91

61.26 56.95

SFT 1 SFT 2 SFT 3

Successive training stages

## e

Pretraining Midtraining

2.0

1.5

1.0

0.5

2,000 4,000 6,000 8,000

Cumulative training step

## b

63.03

62.02

+1.01

61.45

61.26

+0.57

+0.19

SFT 1 SFT 2 SFT 3

SFT 3 + RL

Successive training stages

## d

Qwen3-VL-4B

Qwen3-VL-8B

+1.09 49.79

48.70

+1.87

+1.44

29.4 / 70.6 38 / 62

Text / multimodal (%)

Short answers (%)

SFT 2 SFT 3

SFT 1

SFT 1–3

0.7

0.6

0.5 10,000 12,000

11,000

10,000

12,000

**Figure 9 Training strategy analysis and optimization dynamics.** Evaluations in **a–d** use 20 benchmarks, comprising 14

multimodal and six text-only benchmarks. Scores are macro-averages across benchmarks, and gains are reported in percentage

points. **a,** Base-model performance and results obtained with standard or refined continual pretraining (CPT), followed by the

same first-stage supervised fine-tuning (SFT). **b,** Performance across three successive SFT stages and subsequent reinforcement

learning (RL), with annotations indicating gains between consecutive stages. **c,** Comparison of Intern-S2-Preview and

Qwen3.5-35B-A3B as base-model initializations across the three SFT stages. **d,** Effects of training-data composition. Left,

average scores of Qwen3-VL-8B with text/multimodal proportions of 29.4%/70.6% and 38%/62%. Right, performance gains

of Qwen3-VL-4B as the proportion of short-answer training examples increases from 15% to 30%, relative to the 15% setting.

**e,** Training loss of Sage-Med-Preview-35B-A3B across pretraining, mid-training and three SFT stages. Light traces show

step-level loss, and the dark line shows the smoothed trajectory. Coloured bands indicate training stages along the cumulative

training-step axis. The inset expands the three SFT stages.

**Table 1.** Comprehensive multimodal understanding, knowledge-intensive understanding, multi-frame understanding, and medical visual

grounding benchmarks. The first header row gives the benchmark category of each column. **Bold**: best; underlined: second best. –:

unavailable. MedSG-Bench reports grounding accuracy at IoU thresholds of 0.3, 0.5, and 0.7, denoted ACC@.3, ACC@.5, and ACC@.7,

and the mean IoU, denoted mIoU. Header abbreviations: OmniMed = OmniMedVQA; MedFrame = MedFrameQA; 4-opt. and 10-opt. = the

4-option and 10-option settings of MMMU Pro-Med.

*Comprehensive multimodal understanding* *Knowledge-intensive* *Multi-frame* *Grounding*

## GMAI- VQA- Med

## Omni PMC- Model

**MMBench** **MMMU-Med** **MMMU Pro-Med** **MedSG-Bench** **SLAKE** **Frame** **RAD**

## Size Med VQA

## val test val

**test** **4-opt.** **10-opt.** **vision** **ACC@.3** **ACC@.5** **ACC@.7** **mIoU**

**General MLLMs**

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.7441 0.5692 0.4560 0.4523 0.6807 0.6394 0.4533 0.4252 0.3846 0.2308 0.1189 0.4532 0.0002 0.0000 0.0000 0.0009

LLaVA-OneVision-1.5 8B 0.7164 0.5833 0.4213 0.4248 0.6430 0.5941 0.6133 0.5519 0.4965 0.3287 0.2133 0.5093 0.0017 0.0005 0.0003 0.0044

MiniCPM-V 2.6 8B 0.6955 0.6560 0.4319 0.4253 0.5831 0.6328 0.4533 0.3830 0.3182 0.1888 0.1224 0.4784 0.0000 0.0000 0.0000 0.0000 0.8254 0.5440 0.5138 0.5297 0.6253 0.7044 0.6800 0.6981 0.6713 0.5245 0.4441 0.4598 0.0000 0.0000 0.0000 0.0000

Intern-S1-mini 8B

InternVL3.5 8B 0.8928 0.5909 0.5890 0.6047 0.6519 0.7521 0.6533 0.5982 0.5455 0.3916 0.3217 0.5861 0.1695 0.0816 0.0307 0.1262

Qwen3-VL-Instruct 4B 0.7769 0.5187 0.5363 0.5268 0.5698 0.6958 0.5867 0.5662 0.4161 0.3217 0.3042 0.4307 0.1194 0.0298 0.0090 0.0867 0.7729 0.5443 0.5376 0.5419 0.6253 0.7139 0.6333 0.6393 0.4476 0.3427 0.3497 0.4349 0.1218 0.0380 0.0064 0.0928

Qwen3-VL-Instruct 8B

Qwen3-VL-Thinking 8B 0.7100 0.5078 0.4752 0.4861 0.6098 0.6705 0.7200 0.6284 0.6014 0.4860 0.4755 0.4423 0.0808 0.0278 0.0078 0.0644

Qwen3.5 4B 0.8145 0.5779 0.5945 0.6025 0.7051 0.7837 0.7600 0.7163 0.6678 0.6154 0.3986 0.5202 0.0925 0.0355 0.0087 0.0743

Qwen3.5 9B 0.8249 0.5997 0.6101 0.6117 0.7273 0.7970 0.7200 0.6826 0.6958 0.5979 0.4720 0.5324 0.1038 0.0429 0.0124 0.0805 *— Models* \> 10*B —* 0.6588 0.5381 0.4958 0.5029 0.5588 0.6562 0.4667 0.5017 0.4126 0.2273 0.1364 0.4921 0.0002 0.0000 0.0000 0.0008

Llama 3.2-Vision 11B

Llama 3.2-Vision 90B 0.7410 0.5600 0.5468 0.5534 0.6009 0.6867 0.5867 0.5925 0.4895 0.3811 0.1503 0.5282 0.0000 0.0000 0.0000 0.0000

Intern-S1 235B-A22B 0.8331 0.5903 0.5969 0.6054 0.6430 0.7335 0.8000 0.7180 0.7413 0.6014 0.5524 0.5037 0.1729 0.0789 0.0247 0.1346

Intern-S1-Pro 1T-A22B 0.8335 0.5947 0.6035 0.6225 0.6829 0.7412 0.8133 0.7700 0.7308 0.6503 0.6014 0.5409 0.2548 0.1140 0.0326 0.1777 0.9112 0.6615 0.6842 0.6880 0.7184 0.8305 0.7067 0.6587 0.6189 0.5245 0.5070 0.5872 0.4699 0.2822 0.1155 0.3073

Intern-S2-Preview 35B-A3B

InternVL3.5 14B 0.8907 0.6065 0.6169 0.6295 0.6918 0.7383 0.6333 0.6370 0.5874 0.4441 0.3462 0.5728 0.2552 0.1417 0.0505 0.1757

InternVL3.5 38B 0.8977 0.6387 0.6371 0.6492 0.7140 0.7603 0.7333 0.6547 0.6014 0.4301 0.3811 0.5626 0.2220 0.1187 0.0508 0.1636

InternVL3.5 20B-A4B 0.8813 0.6103 0.6011 0.6171 0.6585 0.7006 0.6000 0.5422 0.5420 0.4091 0.2552 0.5738 0.1659 0.0913 0.0398 0.1279

InternVL3.5 30B-A3B 0.9165 0.6364 0.6382 0.6585 0.6807 0.8166 0.6600 0.6433 0.5804 0.4406 0.3427 0.5875 0.2475 0.1406 0.0622 0.1750

Qwen3-VL-Instruct 32B 0.7759 0.5751 0.5670 0.5597 0.6829 0.7603 0.6933 0.6416 0.5734 0.4406 0.4476 0.5209 0.1360 0.0428 0.0113 0.0982

Qwen3-VL-Thinking 32B 0.6132 0.5455 0.5396 0.5507 0.6408 0.7144 0.7467 0.6581 0.6573 0.5559 0.5315 0.4942 0.2385 0.1209 0.0414 0.1624

Qwen3-VL-Instruct 30B-A3B 0.7978 0.5303 0.5727 0.5843 0.6696 0.7541 0.7067 0.6798 0.5280 0.3951 0.2448 0.5065 0.2613 0.0907 0.0260 0.1781

Qwen3-VL-Thinking 30B-A3B 0.7972 0.5211 0.5356 0.5600 0.5388 0.7030 0.7667 0.6986 0.6818 0.5490 0.5070 0.4469 0.2470 0.0957 0.0264 0.1681

Qwen3-VL-Instruct 235B-A22B 0.8109 0.5877 0.6029 0.6093 0.7761 0.7837 0.7333 0.7061 0.6329 0.4650 0.3951 0.5230 0.1606 0.0621 0.0178 0.1151

Qwen3-VL-Thinking 235B-A22B 0.7702 0.5625 0.5721 0.5799 0.6319 0.7555 0.7933 0.7266 0.7063 0.6329 0.5839 0.4897 0.2436 0.1089 0.0320 0.1671

Qwen3.5 35B-A3B 0.8719 0.6626 0.6398 0.6388 0.7672 0.7741 0.7267 0.6724 0.6014 0.4825 0.4615 0.5398 0.2665 0.1008 0.0294 0.1847

Qwen3.8 27B 0.8798 0.6192 0.6018 0.6114 0.7007 0.7650 0.6867 0.6781 0.6224 0.4790 0.4790 0.6117 0.4212 0.2415 0.1047 0.2889

Gemma-4-IT 31B 0.8009 0.6064 0.6002 0.6072 0.6874 0.7545 0.7200 0.7055 0.6643 0.5979 0.1993 0.5956 0.3863 0.2303 0.1204 0.2687

**General understanding–generation models**

Janus-Pro 7B 0.5702 0.3966 0.3771 0.3703 0.4945 0.5621 0.3867 0.3487 0.3252 0.1993 0.1224 0.4669 0.0007 0.0003 0.0002 0.0013

BAGEL 14B-A7B 0.7522 0.6088 0.4754 0.4801 0.6984 0.6724 0.5533 0.5177 0.5070 0.3706 0.3287 0.5384 0.1008 0.0331 0.0075 0.0788

MMaDA-Base 8B 0.3072 0.3421 0.2723 0.2727 0.3326 0.2273 0.3200 0.2500 0.2098 0.1573 0.0839 0.3423 0.0169 0.0084 0.0040 0.0119

Show-o2 7B 0.7505 0.5406 0.4029 0.4023 0.5987 0.5573 0.4667 0.4486 0.3531 0.2483 0.1538 0.5230 0.0000 0.0000 0.0000 0.0004

Lumina-DiMOO 8B 0.4315 0.3372 0.3035 0.3106 0.3392 0.3013 0.2600 0.1336 0.3566 0.1993 0.1573 0.4374 0.0000 0.0000 0.0000 0.0000

InternVL-U 4B 0.7851 0.5589 0.5053 0.5218 0.6009 0.6839 0.4800 0.4669 0.4301 0.3252 0.1573 0.4325 0.0431 0.0196 0.0093 0.0448

SenseNova-U1-MoT 8B 0.7743 0.5938 0.5286 0.5472 0.6541 0.7225 0.6200 0.5776 0.5664 0.4231 0.2203 0.5174 0.4434 0.2781 0.1439 0.3089

Lance 3B 0.3858 0.3106 0.2958 0.2919 0.3769 0.3138 0.2467 0.2300 0.3042 0.1154 0.1538 0.4697 0.0072 0.0030 0.0016 0.0047

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.2964 0.2670 0.2580 0.2655 0.2106 0.3056 0.0267 0.0251 0.2622 0.1434 0.1329 0.1421 0.0000 0.0000 0.0000 0.0000

LLaVA-Med 7B 0.4467 0.2947 0.3185 0.3200 0.4368 0.4823 0.3533 0.2751 0.3322 0.1643 0.1678 0.3928 0.1293 0.0413 0.0100 0.1025

HuatuoGPT-V 7B 0.7546 0.5340 0.5112 0.5171 0.6718 0.6882 0.5200 0.4932 0.4755 0.3112 0.1608 0.5079 0.1343 0.0408 0.0162 0.1020

GMAI-VL 7B 0.9403 0.5591 0.6235 0.6362 0.5854 0.6523 0.4400 0.4281 0.3671 0.2587 0.1364 0.4826 0.0160 0.0091 0.0035 0.0117

BiMediX2 8B 0.6337 0.4361 0.3545 0.3647 0.5477 0.5755 0.3933 0.4195 0.3706 0.2552 0.1434 0.3904 0.0088 0.0007 0.0001 0.0089

MedVLM-R1 2B 0.7701 0.4897 0.4154 0.4294 0.4878 0.5688 0.4000 0.3522 0.3182 0.2238 0.1783 0.4269 0.0003 0.0002 0.0000 0.0020

MedGemma-IT 4B 0.6938 0.4929 0.4501 0.4600 0.7162 0.7713 0.5200 0.4344 0.3951 0.2832 0.1643 0.4732 0.0128 0.0020 0.0004 0.0173

MedGemma-1.5-IT 4B 0.7147 0.4904 0.4587 0.4597 0.5854 0.6886 0.4733 0.4463 0.4476 0.2762 0.1818 0.3764 0.1000 0.0292 0.0070 0.0753

QoQ-Med-VL 7B 0.6229 0.4783 0.4314 0.4307 0.5876 0.6700 0.5467 0.5034 0.4266 0.3287 0.2832 0.3767 0.0001 0.0000 0.0000 0.0017

Lingshu 7B 0.8285 0.5462 0.5233 0.5352 0.6696 0.8238 0.8133 0.5360 0.6119 0.3986 0.3462 0.5752 0.0280 0.0040 0.0003 0.0380

Hulu-Med 7B 0.8090 0.6702 0.5413 0.5418 0.7273 0.8204 0.5533 0.4983 0.4720 0.2902 0.2622 0.5517 0.0004 0.0000 0.0000 0.0016 **0.9188**

ClinFusion 8B 0.8984 0.6938 0.5969 0.6011 0.7494 0.6400 0.5685 0.5350 0.4126 0.3392 0.6236 0.0845 0.0341 0.0114 0.0652 *— Models* \> 10*B —*

MedDr 40B 0.7321 0.1742 0.4433 0.4540 0.6031 0.6686 0.4533 0.4817 0.4301 0.2972 0.1503 0.3648 0.0555 0.0272 0.0086 0.0408

HuatuoGPT-V 34B 0.7394 0.5642 0.5290 0.5424 0.6386 0.7216 0.5733 0.5497 0.4790 0.3706 0.1538 0.5163 0.0256 0.0144 0.0071 0.0181

MedGemma-IT 27B 0.5943 0.4492 0.3789 0.3929 0.6452 0.7402 0.5800 0.5896 0.4336 0.3706 0.1294 0.4514 0.0912 0.0238 0.0025 0.0695

QoQ-Med-VL 32B 0.6543 0.4730 0.4290 0.4203 0.5854 0.6686 0.6600 0.5908 0.5455 0.4091 0.3077 0.4283 0.0002 0.0001 0.0000 0.0022

Lingshu 32B 0.8289 0.5526 0.5422 0.5510 0.7583 0.8672 0.6467 0.6159 0.5629 0.4231 0.3427 0.5819 0.0049 0.0003 0.0000 0.0094

Hulu-Med 14B 0.8536 0.6911 0.5712 0.5744 0.7428 0.8453 0.5400 0.5377 0.4825 0.3322 0.2727 0.5942 0.0016 0.0004 0.0000 0.0041

Hulu-Med 32B 0.8487 0.6960 0.5888 0.5956 0.7827 0.8515 0.5867 0.5970 0.5524 0.3531 0.3392 0.5777 0.0001 0.0000 0.0000 0.0005

Hulu-Med 30B-A3B 0.8557 0.7007 0.6053 0.5993 0.7894 0.8524 0.6067 0.6022 0.5490 0.3671 0.3147 0.6124 0.0296 0.0083 0.0021 0.0307 **0.7197** **0.8559**

Hulu-Med 235B-A22B 0.8646 0.6231 0.6260 0.8539 0.6400 0.6627 0.5664 0.4266 0.3671 0.6054 0.0007 0.0001 0.0000 0.0007 **0.6685**

ClinFusion 32B 0.9111 0.7178 0.6158 0.6150 0.7450 0.9155 0.6867 0.6370 0.6049 0.4650 0.3741 0.1746 0.0565 0.0160 0.1232

LingSante-3.1-air-VL 124B-A5.5B 0.9349 0.7016 0.6525 0.6625 0.8137 0.9078 0.8267 0.8276 0.8182 0.7378 0.7238 0.5865 0.3046 0.1503 0.0474 0.2008

**Medical understanding–generation models**

HealthGPT-M 3B 0.4772 0.2022 0.3349 0.3514 0.5721 0.5845 0.0533 0.0365 0.2972 0.1923 0.1993 0.1659 0.0458 0.0245 0.0101 0.0321

HealthGPT-L 14B 0.7646 0.5733 0.4596 0.4606 0.6275 0.6839 0.4800 0.4949 0.4126 0.2937 0.1294 0.6089 0.0598 0.0289 0.0104 0.0420

HealthGPT-XL 32B 0.7428 0.5389 0.4640 0.4715 0.6541 0.6963 0.5733 0.5211 0.5105 0.3392 0.1399 0.5668 0.0791 0.0367 0.0144 0.0602

UniMedVL 14B 0.8403 0.5891 0.5635 0.5717 0.6608 0.7770 0.4200 0.4292 0.3986 0.2622 0.1573 0.5033 0.0031 0.0010 0.0002 0.0036

**Proprietary MLLMs**

GPT-4o – 0.7106 0.5623 0.5727 0.5688 0.6408 0.7211 0.7267 0.6473 0.6119 0.5105 0.3322 0.5500 0.0002 0.0000 0.0000 0.0022

GPT-5.4 – 0.7590 0.5745 0.5965 0.6068 0.7406 0.8037 0.7733 0.7237 0.6818 0.5944 0.5035 0.5563 0.0002 0.0000 0.0000 0.0023 **0.7448** **0.7526** **0.8867** **0.8938** **0.8776** **0.8182** **0.8042** **0.7281** **0.6425** **0.5295** **0.5883**

GPT-6.2-Sol – 0.8256 0.6504 0.7960 0.8200 0.6278

Gemini-2.5-Flash – 0.7133 0.5615 0.5905 0.6063 0.6741 0.7249 0.7600 0.7985 0.7203 0.6678 0.6049 0.5019 0.2584 0.0957 0.0234 0.1765 0.6322 0.5578 0.4426 0.4528 0.6142 0.7111 0.7867 0.7380 0.6573 0.5559 0.4510 0.5388 0.0022 0.0001 0.0000 0.0075

Claude-Sonnet-4 –

Claude-Opus-4.6 – 0.7802 0.6142 0.5560 0.5651 0.7007 0.7536 0.7467 0.7671 0.7273 0.6643 0.6154 0.5837 0.0003 0.0001 0.0000 0.0046 *Continued on next page*

*Table 1 continued*

*Comprehensive multimodal understanding* *Knowledge-intensive* *Multi-frame* *Grounding*

## GMAI- VQA- Med

## Omni PMC- Model

**MedSG-Bench**

**MMBench** **MMMU-Med** **MMMU Pro-Med** **SLAKE** **Frame** **RAD**

## Size Med VQA

## val test val

**test** **4-opt.** **10-opt.** **vision** **ACC@.3** **ACC@.5** **ACC@.7** **mIoU**

**Sage-Med-Preview (Ours)** **0.9554**

Sage-Med-Preview 35B-A3B 0.6945 0.7007 0.7126 0.7650 0.8811 0.7800 0.7546 0.7448 0.6434 0.4825 0.6552 0.4443 0.3074 0.1693 0.3173

**Table 2.** Specialized multimodal understanding benchmarks. **Bold**: best; underlined: second best. –: unavailable. OmniBrainBench

averages closed accuracy and open judge accuracy. TemMed-Bench combines the results of its three subtasks by averaging accuracy for

image-pair selection, accuracy for VQA, and BLEU-1, ROUGE-L, and METEOR for report generation. Header abbreviations: MMOral =

MMOral-OPG-Bench; Fundus = Fundus-MMBench; ChestAg = ChestAgentBench; Ophthal = OphthalWeChat; EchoQA = MIMIC-EchoQA;

OmniBr = OmniBrainBench; TemMed = TemMed-Bench; SurgWd = SurgWound-Bench; SurgVid = SurgeryVideoQA; PET = PET-Bench;

FETAL = FETAL-GAUGE.

## Model Size PathVQA

**MMOral** **Fundus** **ChestAg** **Ophthal** **EchoQA** **OmniBr** **TemMed** **SurgWd** **SurgVid** **PET** **FETAL** **PlaTiF** **UWF-DR SMC-LUD**

**General MLLMs**

*— Models* \< 10*B —* 0.3733 0.2320 0.3661 0.3044 0.4518 0.4228 0.2848 0.2867 0.3725 0.1198 0.3403 0.2990 0.1568 0.4172 0.5074

LLaVA-OneVision 7B

LLaVA-OneVision-1.5 8B 0.7375 0.3265 0.3484 0.6756 0.5305 0.5000 0.3020 0.2720 0.2975 0.2076 0.3061 0.2195 0.2684 0.4448 0.5556

MiniCPM-V 2.6 8B 0.3526 0.2797 0.2935 0.6368 0.5521 0.3521 0.2454 0.2424 0.2779 0.1341 0.2542 0.2285 0.1639 0.3896 0.4963 0.4580 0.4051 0.4565 0.5956 0.4799 0.3392 0.4254 0.1441 0.3313 0.2619 0.3710 0.2886 0.0831 0.4387 0.4796

Intern-S1-mini 8B

InternVL3.5 8B 0.4487 0.2535 0.4694 0.6896 0.6078 0.5048 0.4488 0.3250 0.3448 0.1726 0.3584 0.3254 0.2542 0.5521 0.4944 0.4024 0.2872 0.4468 0.5420 0.5994 0.3601 0.3633 0.2926 0.3036 0.1869 0.4340 0.3777 0.2708 0.5982 0.4111

Qwen3-VL-Instruct 4B

Qwen3-VL-Instruct 8B 0.4270 0.3770 0.4565 0.5484 0.6228 0.4582 0.3607 0.2821 0.3225 0.2313 0.5123 0.3087 0.3302 0.5215 0.5019

Qwen3-VL-Thinking 8B 0.3282 0.3639 0.3968 0.5088 0.6164 0.4421 0.3773 0.1683 0.4111 0.2483 0.4866 0.2938 0.2613 0.5153 0.5000 0.5434 0.3994 0.5323 0.6924 0.5200 0.3055 0.3577 0.2284 0.4165 0.2852 0.4773 0.5293 0.1235 0.7669 0.5389

Qwen3.5 4B

Qwen3.5 9B 0.5732 0.4107 0.5403 0.7428 0.5535 0.3344 0.3631 0.2329 0.4104 0.3271 0.5350 0.5468 0.2375 0.7423 0.5611 *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.4684 0.2077 0.3210 0.3660 0.4468 0.3730 0.3473 0.2011 0.2853 0.2246 0.3693 0.4332 0.1520 0.3988 0.4963

Llama 3.2-Vision 90B 0.4980 0.3078 0.4452 0.5644 0.4607 0.3248 0.3581 0.0459 0.4692 0.2762 0.4364 0.4865 0.2827 0.6411 0.4963

Intern-S1 235B-A22B 0.4876 0.4556 0.4758 0.4888 0.5292 0.4887 0.0261 0.1566 0.3888 0.0931 0.5002 0.3477 0.2185 0.6472 0.5222

Intern-S1-Pro 1T-A22B 0.5002 0.3835 0.5129 0.7400 0.5986 0.4196 0.3887 0.3049 0.2819 0.3007 0.5477 0.4483 0.2850 0.6196 0.4556

Intern-S2-Preview 35B-A3B 0.5688 0.3003 0.5597 0.8436 0.6958 0.5209 0.3543 0.3806 0.4172 0.2800 0.5360 0.5647 0.3729 0.6442 0.7037

InternVL3.5 14B 0.4273 0.3031 0.5161 0.7620 0.6223 0.3859 0.4220 0.3155 0.3550 0.2317 0.4030 0.3872 0.1663 0.6380 0.4685

InternVL3.5 38B 0.4886 0.3040 0.5452 0.7644 0.6339 0.4614 0.4196 0.3277 0.3428 0.2649 0.3993 0.4102 0.2874 0.6994 0.5019

InternVL3.5 20B-A4B 0.4402 0.3321 0.4823 0.7600 0.6211 0.4871 0.3527 0.2954 0.4124 0.1967 0.3593 0.3693 0.2352 0.5552 0.4926

InternVL3.5 30B-A3B 0.5008 0.2413 0.4694 0.7588 0.6565 0.4630 0.4670 0.3270 0.3746 0.2611 0.4682 0.4240 0.3183 0.6442 0.4963

Qwen3-VL-Instruct 32B 0.4922 0.4051 0.4629 0.6456 0.6789 0.5064 0.4145 0.2871 0.2860 0.3124 0.4083 0.4181 0.3420 0.6626 0.4963

Qwen3-VL-Thinking 32B 0.4261 0.4471 0.4613 0.5448 0.6355 0.4164 0.4671 0.1541 0.3401 0.2950 0.5466 0.3983 0.2945 0.5798 0.5278

Qwen3-VL-Instruct 30B-A3B 0.4276 0.3779 0.4613 0.5912 0.6493 0.3859 0.3993 0.2590 0.3144 0.2724 0.5048 0.4189 0.2043 0.5951 0.4963 0.4440 0.3817 0.4548 0.5392 0.6342 0.4277 0.4208 0.1580 0.4158 0.2886 0.5404 0.3774 0.2019 0.4448 0.5000

Qwen3-VL-Thinking 30B-A3B

Qwen3-VL-Instruct 235B-A22B 0.4542 0.3994 0.5145 0.6660 0.6811 0.4759 0.3579 0.2960 0.3212 0.3195 0.5119 0.4448 0.3302 0.6227 0.4241

Qwen3-VL-Thinking 235B-A22B 0.4081 0.4004 0.4839 0.6064 0.5796 0.4598 0.4728 0.1410 0.3725 0.3429 0.5614 0.3987 0.3397 0.5828 0.4926 0.6455 0.3396 0.5161 0.8080 0.7106 0.4325 0.3883 0.3357 0.3901 0.3372 0.5603 0.5630 0.3444 0.7117 0.5500

Qwen3.5 35B-A3B

Qwen3.8 27B 0.4669 0.4341 0.5242 0.7888 0.6547 0.5643 0.3782 0.2682 0.4746 0.2751 0.5560 0.5130 0.2755 0.7117 0.5370 0.5309 0.3555 0.4629 0.6788 0.6481 0.3232 0.3368 0.3234 0.3895 0.3316 0.4692 0.5878 0.4561 0.6933 0.5741

Gemma-4-IT 31B

**General understanding–generation models**

Janus-Pro 7B 0.3545 0.1815 0.3629 0.3716 0.4084 0.2765 0.2184 0.2380 0.3807 0.0011 0.3226 0.2132 0.0618 0.3558 0.5037

BAGEL 14B-A7B 0.4661 0.2760 0.3629 0.6508 0.5376 0.4405 0.3284 0.2578 0.4043 0.1910 0.4062 0.3703 0.1354 0.3957 0.5167

MMaDA-Base 8B 0.2682 0.1497 0.2387 0.2396 0.2178 0.2990 0.1409 0.1642 0.2373 0.0151 0.2151 0.2367 0.1378 0.3006 0.5037 0.3517 0.2161 0.4113 0.5680 0.4313 0.4550 0.2890 0.2797 0.4097 0.1274 0.3073 0.2209 0.3302 0.3957 0.5407

Show-o2 7B

Lumina-DiMOO 8B 0.3757 0.1300 0.2081 0.1092 0.3119 0.3875 0.1584 0.1620 0.3827 0.0249 0.2132 0.2510 0.1496 0.3988 0.5037

InternVL-U 4B 0.4157 0.2488 0.4306 0.5312 0.5104 0.3151 0.3124 0.2766 0.2454 0.1323 0.3319 0.2459 0.3278 0.5399 0.5037 0.4962 0.3573 0.4565 0.6400 0.6044 0.1768 0.3033 0.2509 0.2718 0.2072 0.5046 0.3037 0.2779 0.5644 0.5463

SenseNova-U1-MoT 8B

Lance 3B 0.2575 0.1235 0.2355 0.1628 0.0999 0.2492 0.1122 0.1987 0.0311 0.0181 0.2055 0.3028 0.0166 0.3988 0.4370

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.4889 0.1113 0.2032 0.1392 0.0848 0.3392 0.0891 0.0992 0.0000 0.0053 0.0000 0.0000 0.0000 0.0000 0.0000

LLaVA-Med 7B 0.3114 0.1731 0.2565 0.3264 0.2031 0.3167 0.0458 0.2074 0.2847 0.0957 0.2736 0.0352 0.0000 0.3896 0.0000 0.4401 0.3012 0.3984 0.5540 0.4673 0.3875 0.3983 0.2706 0.4503 0.1812 0.3526 0.3109 0.3183 0.5828 0.4981

HuatuoGPT-V 7B

GMAI-VL 7B 0.4286 0.1993 0.4806 0.5392 0.4439 0.4646 0.4026 0.3588 0.2955 0.1884 0.3753 0.3098 0.1425 0.4325 0.4981 0.3562 0.2535 0.2323 0.5180 0.4053 0.4711 0.3021 0.2658 0.3644 0.0106 0.2127 0.2199 0.1663 0.3190 0.5130

BiMediX2 8B

MedVLM-R1 2B 0.3593 0.2180 0.2613 0.4452 0.4879 0.4469 0.2612 0.2312 0.2677 0.1300 0.3179 0.2875 0.2090 0.3957 0.5407

MedGemma-IT 4B 0.4867 0.3040 0.4984 0.5560 0.4296 0.5209 0.2958 0.2843 0.3056 0.1760 0.3401 0.3033 0.1520 0.6258 0.5000 0.4874 0.2554 0.4565 0.4536 0.3843 0.5386 0.3055 0.3032 0.2799 0.1790 0.2961 0.2790 0.1900 0.3773 0.4926

MedGemma-1.5-IT 4B

QoQ-Med-VL 7B 0.3990 0.3386 0.3581 0.4276 0.5739 0.4421 0.3018 0.2556 0.3414 0.1812 0.3547 0.3005 0.3420 0.3405 0.5037 0.5985 0.2189 0.4694 0.7312 0.4860 0.3955 0.3176 0.2927 0.4023 0.1952 0.3316 0.4390 0.2755 0.6411 0.4296

Lingshu 7B

Hulu-Med 7B 0.6212 0.2666 0.4161 0.7588 0.5514 0.3521 0.4098 0.3578 0.3502 0.2468 0.3664 0.3358 0.2067 0.6043 0.4630

ClinFusion 8B 0.6854 0.3499 0.4726 0.7684 0.5100 0.4212 0.3622 0.3969 0.5598 0.1816 0.4408 0.4433 0.2328 0.6012 0.7278 *— Models* \> 10*B —* 0.4663 0.2442 0.4048 0.6072 0.5313 0.4389 0.3317 0.3336 0.2197 0.1982 0.3103 0.2438 0.3349 0.5245 0.4944

MedDr 40B

HuatuoGPT-V 34B 0.4459 0.2385 0.4597 0.5552 0.5090 0.2765 0.4300 0.2907 0.3394 0.2272 0.3572 0.3526 0.2399 0.6319 0.5778

MedGemma-IT 27B 0.4718 0.2984 0.5113 0.6192 0.4228 0.4855 0.4177 0.3076 0.2508 0.2445 0.4202 0.3113 0.3230 0.6350 0.4889

QoQ-Med-VL 32B 0.3819 0.3162 0.4548 0.5596 0.5833 0.4968 0.2590 0.2780 0.2792 0.2114 0.3168 0.2789 0.3325 0.6472 0.4704

Lingshu 32B 0.6422 0.2544 0.4258 0.7844 0.6050 0.3907 0.3438 0.3038 0.4280 0.2671 0.2929 0.4216 0.2423 0.3037 0.4111 0.6303 0.2919 0.4484 0.7908 0.5395 0.4116 0.4381 0.3406 0.3584 0.2509 0.4213 0.3993 0.2233 0.6442 0.4556

Hulu-Med 14B

Hulu-Med 32B 0.6495 0.3059 0.5000 0.7844 0.5673 0.4100 0.4428 0.3804 0.3185 0.2841 0.4690 0.4745 0.2803 0.6380 0.4944

Hulu-Med 30B-A3B 0.6782 0.3087 0.5258 0.7832 0.6293 0.3746 0.4778 0.3200 0.3435 0.2739 0.5526 0.4743 0.2114 0.7362 0.5315

Hulu-Med 235B-A22B 0.6818 0.3966 0.5790 0.8256 0.6845 0.4277 0.5053 0.3622 0.3847 0.3252 0.5121 0.4958 0.3610 0.6534 0.5370

ClinFusion 32B 0.7049 0.3471 0.4887 0.8044 0.5008 0.4936 0.3948 0.3938 0.4598 0.2491 0.4236 0.4527 0.3397 0.6442 0.5407 **0.7430**

LingSante-3.1-air-VL 124B-A5.5B 0.4275 0.5645 0.8212 0.7590 0.4662 0.4190 0.3556 0.5024 0.4393 0.6533 0.5910 0.4038 0.7546 0.6056

**Medical understanding–generation models**

HealthGPT-M 3B 0.4140 0.1890 0.2871 0.0580 0.3010 0.3585 0.2324 0.2550 0.3976 0.1225 0.0017 0.2397 0.3183 0.3865 0.4963

HealthGPT-L 14B 0.4285 0.2937 0.3242 0.7544 0.4807 0.3328 0.3525 0.2436 0.3712 0.1925 0.3581 0.2568 0.1710 0.4785 0.4963

HealthGPT-XL 32B 0.6374 0.2900 0.3323 0.7180 0.5075 0.5080 0.3668 0.1994 0.4571 0.2238 0.3759 0.2629 0.3420 0.5798 0.6556

UniMedVL 14B 0.5126 0.1796 0.4774 0.6576 0.3592 0.3617 0.3495 0.3379 0.2711 0.1458 0.3514 0.3571 0.1330 0.5521 0.4852

**Proprietary MLLMs**

GPT-4o – 0.5450 0.3358 0.4161 0.6344 0.6440 0.4148 0.4861 0.3026 0.3374 0.0192 0.3484 0.4178 0.3112 0.6411 0.5019 **0.6132**

GPT-5.4 – 0.5745 0.4378 0.4548 0.7344 0.6948 0.4775 0.3583 0.3766 0.3858 0.6002 0.6006 0.4798 0.7331 0.6185 **0.5875** **0.8732** **0.5740** **0.5739** **0.6247** **0.8926**

GPT-6.2-Astra – 0.6120 0.6629 0.8046 0.4702 0.3842 0.5389 0.6598 0.7861 0.6981

GPT-6.2-Sol – 0.6200 0.5557 0.6194 0.8492 0.8033 0.5386 0.5466 0.4001 0.5389 0.5177 0.7026 0.7746 0.5796 0.8006 0.7259

Gemini-2.5-Flash – 0.5685 0.3658 0.4048 0.6208 0.6796 0.2878 0.3829 0.3178 0.3502 0.3595 0.4899 0.6375 0.4299 0.8006 0.5481 **0.6855** **0.8201** **0.6673** **0.7380** **0.7881**

Gemini-4-Argon – 0.6953 0.5500 0.8664 0.5080 0.5161 0.3852 0.5603 0.5392 0.7853 0.6944

Claude-Sonnet-4 – 0.4517 0.3835 0.3355 0.6960 0.5933 0.3955 0.3547 0.2300 0.2204 0.1613 0.3549 0.3855 0.2304 0.5798 0.4963

Claude-Opus-4.6 – 0.5849 0.4238 0.4516 0.7860 0.7394 0.2942 0.3839 0.2496 0.4550 0.4604 0.4167 0.4678 0.2589 0.5798 0.4889

Claude-Opus-5.5 – 0.5330 0.4135 0.5145 0.8028 0.7155 0.3907 0.3936 0.3121 0.4408 0.4382 0.6483 0.7391 0.3563 0.6902 0.5537

**Sage-Med-Preview (Ours)** **0.4655** **0.9981**

Sage-Med-Preview 35B-A3B 0.6693 0.4687 0.6274 0.8372 0.6775 0.5177 0.4082 0.5977 0.3176 0.5856 0.6167 0.3990 0.7853

**Table 3.** Additional specialized-modality benchmarks. **Bold**: best; underlined: second best. Subtable (a) reports each metric. Subtable

(b) reports one score per benchmark, the equally weighted mean of its metrics mapped to 0 to 1 with higher being better, where nRMSE

enters as 1−nRMSE. Subscores of the same metric within a benchmark are averaged, and the official U2-BENCH composite is excluded.

Table S12 defines all metrics. Header abbreviations: Brain-MA = Brain MRI Motion Artifact; Pulm-US = Pulmonary Ultrasound Tumor;

BDCXR = BDCXR-3257; MR-US = MR-US Prostate Holdout; Endo-US = Endometriosis Ultrasound; Cor-ISR = Coronary Angiography

ISR; CSD = Cesarean Scar Defect; EAY131 = EAY131-Tumor-Annotations; FAR-Polyp = FAR-POLYP-SEG; BC-MS = BC-MultiSet.

*Image classification, localization, and description*

## Brain-MA Pulm-US BDCXR

**MR-US** **MMOTU** **RCC-AID** **Endo-US** **Cor-ISR** **CSD** **EAY131** **FAR-Polyp** **BC-MS**

## Model Size Acc

**Acc** **Acc** **mIoU** **mIoU** **mIoU** **Acc** **Acc** **mIoU** **mIoU** **mIoU** **mIoU** **mIoU**

## (a) Image classification, localization, and description

## General MLLMs

Intern-S2-Preview 35B-A3B 0.5397 0.5091 0.2975 0.0723 0.4402 0.2776 0.0641 0.5000 0.1141 0.2153 0.1997 0.6813 0.0501

**Medical MLLMs**

Lingshu 32B 0.6512 0.4293 0.3436 0.1321 0.1707 0.0549 0.1154 0.5000 0.0000 0.0033 0.0003 0.0417 0.0000

Hulu-Med 30B-A3B 0.5312 0.6268 0.3589 0.2818 0.3969 0.0260 0.0000 0.5000 0.0762 0.0252 0.0180 0.2692 0.0153 **0.5600**

Hulu-Med 235B-A22B 0.6021 0.6141 0.3436 0.2752 0.2928 0.1953 0.0000 0.0291 0.0185 0.0317 0.2610 0.0091 **0.6994** **0.3773** 0.5634 0.1690 0.4739 0.2151 0.0256 0.5000 0.0946 0.0845 0.0792 0.5014 0.0045

ClinFusion 32B

**Sage-Med-Preview (Ours)** **0.6359** **0.3172** **0.5730** **0.5820** **0.2308** **0.1494** **0.2707** **0.2457** **0.6920** **0.0864**

Sage-Med-Preview 35B-A3B 0.6909 0.3436 0.5000

*Endoscopy video* *Ultrasound* *Lung cancer clinical records*

**EndoSCOP-V** **U2-BENCH** **LungCURE**

## Model Size Score

**(b) Normalized scores on video, ultrasound, and clinical record benchmarks**

## Score Score

**General MLLMs** **0.5353** **0.4964**

Intern-S2-Preview 35B-A3B 0.4603

**Medical MLLMs**

Lingshu 32B 0.4822 0.3987 0.4510

Hulu-Med 30B-A3B 0.4711 0.4052 0.3884

Hulu-Med 235B-A22B 0.4875 0.4721 0.4480

ClinFusion 32B 0.4624 0.3956 0.3913

**Sage-Med-Preview (Ours)** **0.4809**

Sage-Med-Preview 35B-A3B 0.5130 0.4952

**Table 4.** Medical reasoning benchmarks. **Bold**: best; underlined: second best. –: unavailable. RareBench reports Recall@1. Header

abbreviations: MMLU-Pro = MMLU-Pro-Med; SuperGPQA = SuperGPQA-Med; DiagArena = DiagnosisArena; LIR and RAM denote the

RareBench LIRICAL and RAMEDIS subsets.

## Medbullets MedXpertQA RareBench

**Model** **Size** **HLE-Med** **MMLU-Pro** **SuperGPQA** **DiagArena** **op4** **op5** **Text** **MM** **HMS** **LIR** **RAM** **MME**

**Medical LLMs**

*— Models* \< 10*B —*

MMed-Llama-3 8B 0.0225 0.3032 0.4383 0.3831 0.1662 0.1004 – 0.1818 0.2297 0.4119 0.0500 0.3268 *— Models* \> 10*B —*

AntAngelMed 103B 0.0964 0.2054 0.7403 0.6591 0.4947 0.2535 – 0.3523 0.2784 0.3718 0.2000 0.3803

Baichuan-M3 235B 0.1321 0.7335 0.8929 0.8182 0.5724 0.3020 – 0.4659 0.2865 0.3974 0.1750 0.4459

**General LLMs**

SDAR-Chat 8B 0.0964 0.5244 0.4935 0.4416 0.2632 0.1327 – 0.0909 0.1459 0.3173 0.0250 0.3322 0.0107 0.5966 0.5325 0.5097 0.3289 0.1543 – 0.2727 0.1838 0.2997 0.0750 0.3760

SDAR-Chat 30B-A3B

DeepSeek-V3.2 671B-A37B 0.0857 0.7616 0.7143 0.6331 0.4621 0.2429 – 0.5000 0.3541 0.3526 0.0000 0.5027

**General MLLMs**

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.0821 0.4340 0.3961 0.3442 0.2261 0.1131 0.2210 0.1477 0.1189 0.1987 0.0000 0.3322 0.0821 0.5868 0.5292 0.4513 0.3143 0.1449 0.2230 0.2045 0.2000 0.4824 0.0000 0.4361

LLaVA-OneVision-1.5 8B

MiniCPM-V 2.6 8B 0.1036 0.3496 0.4026 0.3312 0.2022 0.1114 0.2000 0.0909 0.0973 0.3542 0.0750 0.4131

Intern-S1-mini 8B 0.0929 0.3704 0.6039 0.5747 0.3844 0.2065 0.3070 0.4659 0.3297 0.4022 0.1250 0.4623 0.0964 0.5844 0.5584 0.4675 0.3053 0.1453 0.2515 0.1818 0.1703 0.3974 0.0750 0.3923

InternVL3.5 8B

Qwen3-VL-Instruct 4B 0.1071 0.5037 0.4610 0.4351 0.2831 0.1367 0.2285 0.1250 0.1649 0.2821 0.0000 0.3913

Qwen3-VL-Instruct 8B 0.0714 0.6112 0.5584 0.4903 0.3521 0.1494 0.2485 0.2159 0.2027 0.4087 0.0000 0.4339

Qwen3-VL-Thinking 8B 0.0964 0.6895 0.6721 0.5844 0.3615 0.1588 0.2945 0.3636 0.2108 0.3590 0.0250 0.4459

Qwen3.5 4B 0.1464 0.7494 0.8182 0.7662 0.4272 0.2420 0.4295 0.4091 0.1838 0.4167 0.3500 0.6000 0.1714 0.6980 0.8247 0.7370 0.4192 0.2212 0.4650 0.4773 0.3541 0.5401 0.1750 0.6393

Qwen3.5 9B *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.0750 0.4927 0.5000 0.4675 0.2599 0.1396 0.2355 0.2727 0.1784 0.3157 0.0250 0.3803

Llama 3.2-Vision 90B 0.0679 0.7054 0.6721 0.6299 0.3760 0.2139 0.3215 0.3864 0.2568 0.3942 0.0000 0.5377

Intern-S1 235B-A22B 0.0750 0.7910 0.8214 0.7825 0.4893 0.2971 0.4510 0.5227 0.3865 0.3894 0.1250 0.5738

Intern-S1-Pro 1T-A22B 0.0857 0.8093 0.8377 0.8052 0.6348 0.3445 0.4555 0.4545 0.2757 0.1314 0.0500 0.5847

Intern-S2-Preview 35B-A3B 0.0893 0.7995 0.7338 0.6948 0.5953 0.2951 0.4255 0.3750 0.2243 0.3365 0.0000 0.6350

InternVL3.5 14B 0.0893 0.6357 0.5455 0.4935 0.3488 0.1571 0.2655 0.2614 0.1811 0.4199 0.0250 0.4601

InternVL3.5 38B 0.0857 0.7090 0.6136 0.5617 0.4181 0.1580 0.2880 0.2841 0.2270 0.4327 0.0250 0.4962

InternVL3.5 20B-A4B 0.0929 0.6381 0.5292 0.4903 0.2958 0.1567 0.2580 0.1705 0.1757 0.4167 0.0000 0.5115

InternVL3.5 30B-A3B 0.0679 0.6932 0.6526 0.5455 0.3662 0.1784 0.2840 0.3295 0.2054 0.4231 0.0250 0.4568

Qwen3-VL-Instruct 32B 0.0750 0.7249 0.6461 0.5390 0.4682 0.1918 0.2975 0.3750 0.1946 0.4087 0.0000 0.5290

Qwen3-VL-Thinking 32B 0.1429 0.7127 0.7662 0.6786 0.4261 0.2253 0.3730 0.5227 0.4324 0.4343 0.3500 0.5322

Qwen3-VL-Instruct 30B-A3B 0.0429 0.6883 0.6429 0.5487 0.4530 0.1804 0.2880 0.3295 0.2162 0.3814 0.0000 0.4612

Qwen3-VL-Thinking 30B-A3B 0.0857 0.7665 0.7760 0.7045 0.5136 0.2286 0.3505 0.3750 0.3459 0.4054 0.0750 0.5049

Qwen3-VL-Instruct 235B-A22B 0.0643 0.7604 0.7273 0.6623 0.5318 0.2388 0.3605 0.3636 0.2838 0.3798 0.0000 0.5705

Qwen3-VL-Thinking 235B-A22B 0.1500 0.7249 0.7760 0.6818 0.5495 0.2322 0.4325 0.4773 0.2838 0.3670 0.2000 0.5770

Qwen3.5 35B-A3B 0.0964 0.7225 0.7240 0.6916 0.4610 0.2702 0.4215 0.4432 0.2108 0.3413 0.0500 0.5585

Qwen3.8 27B 0.1000 0.7433 0.7370 0.7045 0.4813 0.2784 0.4580 0.4545 0.2243 0.3333 0.0000 0.6383

Gemma-4-IT 31B 0.1071 0.7775 0.7273 0.6851 0.5550 0.4216 0.4910 0.3977 0.2865 0.4567 0.0500 0.5268

**General understanding–generation models**

Janus-Pro 7B 0.0964 0.1773 0.2825 0.2240 0.1546 0.1082 0.2105 0.0909 0.1081 0.2163 0.1250 0.3301

BAGEL 14B-A7B 0.0929 0.4144 0.4091 0.3279 0.2370 0.1306 0.2170 0.0682 0.0703 0.3013 0.0250 0.4273

MMaDA-Base 8B 0.1143 0.1430 0.2922 0.2403 0.1445 0.0967 0.2150 0.0795 0.2135 0.0689 0.2250 0.2383

Show-o2 7B 0.0643 0.1968 0.3019 0.2305 0.1314 0.1147 0.2245 0.0909 0.1162 0.2853 0.0500 0.1421

Lumina-DiMOO 8B 0.1500 0.1333 0.3019 0.2532 0.1361 0.1127 0.2140 0.0341 0.1270 0.1202 0.2750 0.2437

InternVL-U 4B 0.0536 0.3301 0.3571 0.2630 0.1815 0.1086 0.1940 0.1023 0.1135 0.4038 0.1000 0.3126

SenseNova-U1-MoT 8B 0.0643 0.5183 0.5000 0.4578 0.3053 0.1596 0.2370 0.1477 0.1297 0.5096 0.0000 0.4776

Lance 3B 0.0250 0.0807 0.1721 0.1656 0.1009 0.0678 0.2075 0.0227 0.0459 0.0208 0.0750 0.0514

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.1107 0.1284 0.2727 0.2078 0.0904 0.0922 0.2135 0.0000 0.0324 0.0160 0.0500 0.2230

LLaVA-Med 7B 0.0000 0.2946 0.3636 0.3052 0.1688 0.1008 0.2115 0.2614 0.1595 0.1362 0.0250 0.3989

HuatuoGPT-V 7B 0.0893 0.4340 0.4481 0.3669 0.2221 0.1037 0.2265 0.1023 0.1595 0.1571 0.0000 0.3913

GMAI-VL 7B 0.0750 0.4621 0.4383 0.3766 0.2377 0.1265 0.2280 0.1023 0.1486 0.4038 0.1000 0.3803

BiMediX2 8B 0.1000 0.4670 0.4805 0.4188 0.2428 0.1392 0.2275 0.2500 0.1865 0.3269 0.0250 0.4317

MedVLM-R1 2B 0.1039 0.2592 0.3571 0.3019 0.1811 0.1139 0.2090 0.1023 0.0973 0.1378 0.0750 0.3377

MedGemma-IT 4B 0.0929 0.4108 0.4740 0.4318 0.2178 0.1290 0.2105 0.2159 0.1297 0.4167 0.0500 0.4393

MedGemma-1.5-IT 4B 0.0893 0.2335 0.4026 0.3117 0.1354 0.1020 0.2285 0.2045 0.1595 0.3606 0.0500 0.4208

QoQ-Med-VL 7B 0.0750 0.4939 0.4740 0.3669 0.2613 0.1265 0.2115 0.1705 0.1622 0.3734 0.0000 0.3672

Lingshu 7B 0.1036 0.5232 0.6331 0.5357 0.2791 0.1645 0.2630 0.0909 0.1973 0.3221 0.0500 0.4066

Hulu-Med 7B 0.0964 0.6174 0.6461 0.5747 0.3162 0.1829 0.2770 0.2045 0.2432 0.3718 0.0000 0.4907

ClinFusion 8B 0.0750 0.6284 0.7013 0.6623 0.3546 0.2147 0.3300 0.2500 0.2000 0.4663 0.0250 0.4863 *— Models* \> 10*B —*

MedDr 40B 0.0786 0.4939 0.5260 0.4286 0.2806 0.1257 0.2345 0.2273 0.1838 0.2740 0.0250 0.4503

HuatuoGPT-V 34B 0.0893 0.5293 0.4416 0.4026 0.2857 0.1188 0.2295 0.2500 0.1892 0.2885 0.0500 0.4634

MedGemma-IT 27B 0.0714 0.6308 0.6851 0.6948 0.3412 0.2147 0.3430 0.3409 0.2757 0.3862 0.0750 0.4995

QoQ-Med-VL 32B 0.0679 0.6430 0.5519 0.4643 0.3448 0.1469 0.2385 0.2045 0.2865 0.4679 0.0250 0.4765

Lingshu 32B 0.0750 0.7005 0.6981 0.6364 0.4142 0.2282 0.3025 0.2614 0.2622 0.3750 0.0250 0.5628

Hulu-Med 14B 0.0321 0.6834 0.7013 0.6721 0.3793 0.2367 0.2960 0.3068 0.2730 0.4583 0.0500 0.4885

Hulu-Med 32B 0.0464 0.7311 0.7208 0.6753 0.4192 0.2384 0.3345 0.2614 0.2568 0.5256 0.0250 0.5279 **0.8500**

Hulu-Med 30B-A3B 0.0929 0.6993 0.7403 0.6851 0.3891 0.2727 0.3885 0.5341 0.7514 0.6074 0.5093 **0.8135** **0.6362**

Hulu-Med 235B-A22B 0.0679 0.7372 0.8247 0.8344 0.4995 0.3829 0.4655 0.5114 0.7750 0.6055

ClinFusion 32B 0.1071 0.7323 0.8019 0.7208 0.4780 0.3106 0.3910 0.3523 0.2486 0.4071 0.0500 0.6066

LingSante-3.1-air-VL 124B-A5.5B 0.1429 0.8044 0.8636 0.8604 0.6414 0.4604 0.6480 0.4545 0.3270 0.4551 0.3250 0.7694

**Medical understanding–generation models**

HealthGPT-M 3B 0.1036 0.2604 0.3312 0.2565 0.1394 0.1253 0.2135 0.1591 0.2000 0.3237 0.0500 0.1552

HealthGPT-L 14B 0.0821 0.6430 0.5714 0.4968 0.2871 0.1429 0.2415 0.1705 0.2135 0.4679 0.0500 0.4995

HealthGPT-XL 32B 0.1000 0.7017 0.6136 0.5000 0.3985 0.1620 0.2730 0.2159 0.2243 0.5128 0.1750 0.5475

UniMedVL 14B 0.0036 0.3998 0.4805 0.3929 0.1862 0.1771 0.2510 0.0682 0.0730 0.1490 0.1000 0.3344

**Proprietary MLLMs**

GPT-4o – 0.0571 0.7592 0.7727 0.7045 0.4711 0.2620 0.3810 0.3977 0.3270 0.4087 0.0500 0.5169 *Continued on next page*

*Table 4 continued*

## Medbullets MedXpertQA RareBench

**Model** **Size** **HLE-Med** **MMLU-Pro** **SuperGPQA** **DiagArena** **op4** **op5** **Text** **MM** **HMS** **LIR** **RAM** **MME**

GPT-5.4 – 0.1357 0.7971 0.8442 0.8117 0.5619 0.4420 0.5855 0.5227 0.3189 0.2756 0.2500 0.7344 **0.3607** **0.8435** **0.9188** **0.9058** **0.7230** **0.6131** **0.8820** **0.5795** **0.8186** 0.4270 0.3974 0.7250

GPT-6.2-Sol –

Gemini-2.5-Flash – 0.1179 0.7800 0.8377 0.7695 0.5430 0.3739 0.5300 0.5000 0.3297 0.3750 0.0750 0.6262

Claude-Sonnet-4 – 0.0857 0.8301 0.8052 0.7403 0.5590 0.3045 0.4015 0.3977 0.2973 0.4423 0.0000 0.5716 0.2036 0.8411 0.8506 0.7825 0.6751 0.4543 0.5535 0.4773 0.3162 0.3894 0.3000 0.7388

Claude-Opus-4.6 –

**Sage-Med-Preview (Ours)**

Sage-Med-Preview 35B-A3B 0.0821 0.8007 0.7825 0.7338 0.5935 0.3106 0.4600 0.3750 0.1703 0.3125 0.0000 0.6230

**Table 5.** Comprehensive text understanding, medical examination, and multilingual understanding benchmarks. The first header row gives

the benchmark category of each column. **Bold**: best; underlined: second best. –: unavailable.

*Comprehensive text understanding* *Medical examination* *Multilingual*

## MedQA Model Size

**PubMedQA** **CMB** **CMExam** **CMMLU** **MedMCQA** **MMLU-Med** **MMedBench** **USMLE** **MCMLE** **TWMLE**

**Medical LLMs**

*— Models* \< 10*B —*

MMed-Llama-3 8B 0.5540 0.5475 0.2913 0.3977 0.3417 0.3715 0.4141 0.4174 0.5069 0.4181 *— Models* \> 10*B —*

AntAngelMed 103B 0.6940 0.7533 0.8777 0.8379 0.7958 0.8661 0.8935 0.6880 0.8871 0.8211

Baichuan-M3 235B 0.7400 0.9379 0.9016 0.9009 0.8000 0.8840 0.9002 0.7958 0.9394 0.9060

**General LLMs**

SDAR-Chat 8B 0.6600 0.6025 0.7300 0.6780 0.6375 0.6923 0.7232 0.5446 0.7677 0.7141

SDAR-Chat 30B-A3B 0.7320 0.6936 0.8307 0.7714 0.7000 0.7827 0.8170 0.6228 0.8347 0.7906

DeepSeek-V3.2 671B-A37B 0.7480 0.7918 0.9075 0.8620 0.7833 0.8623 0.8567 0.7198 0.9027 0.8754

**General MLLMs**

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.7560 0.5342 0.7601 0.6185 0.6667 0.7175 0.7187 0.5020 0.7006 0.6520 0.7180 0.6473 0.8374 0.7311 0.7042 0.7520 0.7727 0.5998 0.7925 0.7620

LLaVA-OneVision-1.5 8B

MiniCPM-V 2.6 8B 0.7400 0.4878 0.6308 0.5655 0.4833 0.5497 0.5746 0.4659 0.6189 0.5609

Intern-S1-mini 8B 0.7460 0.7549 0.5657 0.7693 0.6708 0.7363 0.7944 0.6153 0.8200 0.7874 0.7120 0.6551 0.7919 0.7304 0.6667 0.7037 0.7269 0.5764 0.7897 0.6622

InternVL3.5 8B

Qwen3-VL-Instruct 4B 0.7160 0.5994 0.7887 0.6907 0.6708 0.7018 0.7209 0.5613 0.7612 0.7229

Qwen3-VL-Instruct 8B 0.6980 0.6591 0.8538 0.7565 0.7292 0.7594 0.7907 0.5977 0.8127 0.7760 0.7720 0.8107 0.8689 0.8132 0.7583 0.8049 0.8387 0.6742 0.8797 0.8434

Qwen3-VL-Thinking 8B

Qwen3.5 4B 0.7880 0.8562 0.8771 0.8613 0.7375 0.8075 0.8635 0.7019 0.8972 0.8416 **0.8120**

Qwen3.5 9B 0.9104 0.9057 0.9030 0.7750 0.8441 0.8980 0.7459 0.9183 0.8617 *— Models* \> 10*B —* 0.7660 0.6002 0.5782 0.5442 0.4417 0.5086 0.4944 0.5446 0.7163 0.6055

Llama 3.2-Vision 11B

Llama 3.2-Vision 90B 0.7820 0.7761 0.8368 0.8301 0.7667 0.7274 0.7539 0.7177 0.8678 0.8267

Intern-S1 235B-A22B 0.7700 0.9049 0.7966 0.7870 0.7792 0.8250 0.8800 0.7602 0.8962 0.8737

Intern-S1-Pro 1T-A22B 0.7600 0.9175 0.9372 0.9165 0.8833 0.9207 0.9175 0.7779 0.9449 0.9177

Intern-S2-Preview 35B-A3B 0.8020 0.8390 0.9413 0.8882 0.9042 0.9245 0.9107 0.7366 0.9265 0.9001

InternVL3.5 14B 0.7600 0.6764 0.8290 0.7714 0.6625 0.7459 0.7742 0.6156 0.8292 0.7332

InternVL3.5 38B 0.7780 0.7659 0.7297 0.7636 0.7542 0.8036 0.8027 0.6639 0.8797 0.6728 0.7460 0.6748 0.7373 0.7417 0.5875 0.6303 0.6647 0.6034 0.8108 0.7222

InternVL3.5 20B-A4B

InternVL3.5 30B-A3B 0.7620 0.7612 0.8611 0.8103 0.7458 0.7899 0.8185 0.6627 0.8595 0.8023

Qwen3-VL-Instruct 32B 0.7260 0.7793 0.8978 0.8641 0.8208 0.8436 0.8672 0.6935 0.8834 0.8599

Qwen3-VL-Thinking 32B 0.7440 0.8782 0.9098 0.8903 0.7917 0.8762 0.8912 0.7349 0.9118 0.8915

Qwen3-VL-Instruct 30B-A3B 0.7660 0.7714 0.8961 0.8471 0.7958 0.8439 0.8620 0.6756 0.8733 0.8544

Qwen3-VL-Thinking 30B-A3B 0.7920 0.8892 0.9063 0.8882 0.8125 0.8745 0.8897 0.7320 0.9137 0.8902

Qwen3-VL-Instruct 235B-A22B 0.7620 0.8594 0.9299 0.8854 0.8333 0.8878 0.8972 0.7468 0.9174 0.9006

Qwen3-VL-Thinking 235B-A22B 0.7940 0.8861 0.9367 0.9094 0.8708 0.8963 0.9092 0.7705 0.9421 0.8806

Qwen3.5 35B-A3B 0.7860 0.8531 0.9008 0.8832 0.8167 0.8533 0.8867 0.7330 0.9100 0.8778

Qwen3.8 27B 0.8060 0.8405 0.8903 0.8754 0.7875 0.8325 0.8492 0.7098 0.9027 0.8712

Gemma-4-IT 31B 0.7680 0.8405 0.8325 0.8804 0.7125 0.7507 0.8057 0.7406 0.9164 0.8615

**General understanding–generation models**

Janus-Pro 7B 0.6840 0.3370 0.2843 0.3581 0.3375 0.3308 0.3758 0.3469 0.4444 0.3652

BAGEL 14B-A7B 0.7280 0.5287 0.6255 0.6037 0.5833 0.6255 0.6639 0.4822 0.6924 0.6100

MMaDA-Base 8B 0.4420 0.2797 0.1083 0.2173 0.1875 0.2158 0.2318 0.2819 0.3416 0.2063

Show-o2 7B 0.7320 0.3213 0.2344 0.3475 0.2500 0.3208 0.4164 0.3220 0.2185 0.3598

Lumina-DiMOO 8B 0.5660 0.2789 0.2583 0.2732 0.2875 0.2418 0.2716 0.3070 0.3140 0.2892

InternVL-U 4B 0.7220 0.4171 0.3958 0.4161 0.4333 0.4665 0.4539 0.4341 0.5840 0.4749 0.7280 0.6088 0.8313 0.6964 0.6833 0.7312 0.7472 0.5403 0.7741 0.7145

SenseNova-U1-MoT 8B

Lance 3B 0.5520 0.2184 0.0584 0.2399 0.2125 0.1793 0.2431 0.1831 0.2029 0.2155

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.2060 0.2608 0.2367 0.2449 0.2042 0.1846 0.2266 0.2496 0.2663 0.2320

LLaVA-Med 7B 0.4400 0.4321 0.2860 0.3475 0.2250 0.2872 0.3211 0.4349 0.5647 0.3950

HuatuoGPT-V 7B 0.7400 0.5318 0.7396 0.6384 0.6458 0.6956 0.7112 0.5190 0.6924 0.6665

GMAI-VL 7B 0.7300 0.4839 0.7011 0.6299 0.7333 0.7702 0.7899 0.5078 0.7337 0.6557

BiMediX2 8B 0.7540 0.5695 0.4092 0.5902 0.4667 0.5084 0.5154 0.5219 0.7052 0.6034

MedVLM-R1 2B 0.6140 0.3991 0.5190 0.3694 0.3917 0.4851 0.4711 0.3870 0.5482 0.4880

MedGemma-IT 4B 0.7300 0.5617 0.4247 0.5400 0.3500 0.4167 0.4389 0.5214 0.6685 0.5483

MedGemma-1.5-IT 4B 0.6000 0.4383 0.3882 0.4034 0.2500 0.3424 0.3488 0.4325 0.4821 0.4395

QoQ-Med-VL 7B 0.7520 0.5679 0.7659 0.6667 0.5917 0.6801 0.6902 0.5288 0.7438 0.6938

Lingshu 7B 0.7520 0.6371 0.7458 0.6787 0.6000 0.6708 0.7029 0.5599 0.7686 0.6992

Hulu-Med 7B 0.7700 0.7376 0.7922 0.7481 0.6208 0.6835 0.7142 0.6706 0.8026 0.7560

ClinFusion 8B 0.7900 0.7298 0.8692 0.7580 0.8625 0.7956 0.8035 0.6342 0.8365 0.7965 *— Models* \> 10*B —*

MedDr 40B 0.7800 0.6143 0.7437 0.6617 0.6625 0.7212 0.6924 0.4645 0.7511 0.7297

HuatuoGPT-V 34B 0.7160 0.5915 0.7764 0.6780 0.7292 0.7597 0.7742 0.5541 0.7502 0.6954

MedGemma-IT 27B 0.7640 0.7973 0.6375 0.7006 0.5083 0.5501 0.6069 0.6314 0.8320 0.7367

QoQ-Med-VL 32B 0.7060 0.6905 0.8605 0.7672 0.7875 0.7782 0.7944 0.6077 0.8375 0.7948

Lingshu 32B 0.7780 0.7471 0.8681 0.8068 0.7708 0.7933 0.8140 0.6519 0.8567 0.8170

Hulu-Med 14B 0.7860 0.7855 0.8120 0.8004 0.6625 0.7229 0.7569 0.7057 0.8448 0.8150

Hulu-Med 32B 0.8020 0.8028 0.8228 0.8153 0.6875 0.7325 0.7584 0.7272 0.8751 0.8157

Hulu-Med 30B-A3B 0.7880 0.8327 0.8622 0.8273 0.6875 0.7591 0.7907 0.7872 0.8595 0.8423

Hulu-Med 235B-A22B 0.8020 0.8963 0.9130 0.8882 0.7792 0.8285 0.8627 0.8606 0.9082 0.8950

ClinFusion 32B 0.8000 0.8240 0.4288 0.8287 0.9042 0.8538 0.8687 0.7181 0.9017 0.8646

LingSante-3.1-air-VL 124B-A5.5B 0.8000 0.9458 0.9457 0.9243 0.8917 0.9295 0.9190 0.8111 0.9348 0.9205

**Medical understanding–generation models**

HealthGPT-M 3B 0.6720 0.4030 0.2636 0.3454 0.2208 0.2218 0.2963 0.3997 0.2277 0.3757

HealthGPT-L 14B 0.6680 0.6850 0.5429 0.7219 0.4375 0.5061 0.5581 0.6383 0.8485 0.6896

HealthGPT-XL 32B 0.7760 0.7235 0.8147 0.7891 0.7542 0.7611 0.7727 0.6646 0.8558 0.7987

UniMedVL 14B 0.7360 0.4894 0.4206 0.4352 0.3250 0.3164 0.3833 0.4743 0.7264 0.4833

**Proprietary MLLMs**

GPT-4o – 0.7360 0.6245 0.8412 0.9023 0.7167 0.7736 0.7997 0.7593 0.9155 0.8691 *Continued on next page*

*Table 5 continued*

*Comprehensive text understanding* *Medical examination* *Multilingual*

## MedQA Model Size

**PubMedQA** **CMB** **CMExam** **CMMLU** **MedMCQA** **MMLU-Med** **MMedBench** **USMLE** **MCMLE** **TWMLE**

GPT-5.4 – 0.8060 0.9269 0.9005 0.9214 0.7917 0.8469 0.8657 0.7932 0.9357 0.9134 **0.9662** **0.9505** **0.9364** **0.9257** **0.8702** **0.9633** **0.9436** 0.8000 0.9475 0.8917

GPT-6.2-Sol –

Gemini-2.5-Flash – 0.7500 0.9309 0.8430 0.9222 0.7292 0.8216 0.8597 0.7927 0.9256 0.8948

Claude-Sonnet-4 – 0.7720 0.8680 0.8710 0.8938 0.7583 0.8063 0.8440 0.7683 0.9440 0.8855 0.6360 0.9222 0.9232 0.9349 0.8458 0.8777 0.8942 0.8135 0.9495 0.9238

Claude-Opus-4.6 –

**Sage-Med-Preview (Ours)** **0.9536** **0.9250**

Sage-Med-Preview 35B-A3B 0.8100 0.9065 0.9122 0.9228 0.9227 0.8016 0.9431 0.9171

**Table 6.** Real-world clinical workflow and clinical hallucination identification benchmarks. The first header row gives the benchmark

category of each column. **Bold**: best; underlined: second best. –: unavailable. MedR-Bench, LiveClin, and HealthBench evaluate the

real-world clinical workflow. MedR-Bench reports overall accuracy; LiveClin reports case and question accuracy. HealthBench reports

its total rubric score. ClinHallu evaluates clinical hallucination identification and reports the equally weighted mean answer accuracy

across its VQA-RAD, PathVQA, MedFrameQA, and MedXpertQA subsets.

*Real-world clinical workflow* *Hallucination*

## MedR-Bench LiveClin Model

## Size HealthBench ClinHallu

## Oracle Oracle OneTurn

**FreeTurn** **case acc.** **question acc.** **Diagnose** **Treatment**

## Medical LLMs

*— Models* \< 10*B —*

MMed-Llama-3 8B 0.1473 0.1484 0.6583 0.0464 – – 0.0000 – *— Models* \> 10*B —*

AntAngelMed 103B 0.3354 0.4284 0.7429 0.2258 – – 0.3322 – **0.6510**

Baichuan-M3 235B 0.5266 0.5956 0.8109 0.2500 – – –

**General LLMs**

SDAR-Chat 8B 0.1421 0.1996 0.5486 0.1976 – – 0.0677 –

SDAR-Chat 30B-A3B 0.1254 0.1850 0.5068 0.1210 – – 0.0652 –

**General MLLMs**

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.2382 – 0.6144 0.1714 0.1230 0.6266 0.0368 0.4927

LLaVA-OneVision-1.5 8B 0.4127 0.4838 0.6646 0.2077 0.2068 0.7116 0.0876 0.6154

MiniCPM-V 2.6 8B 0.3469 – 0.6270 0.1331 0.1151 0.6086 0.0099 0.4583

Intern-S1-mini 8B 0.2790 0.4838 0.8307 0.2883 0.2623 0.7387 0.3774 0.3237 0.4316 0.4441 0.7732 0.2198 0.2480 0.7281 0.1173 0.5982

InternVL3.5 8B

Qwen3-VL-Instruct 4B 0.4232 0.4399 0.8276 0.2601 0.2146 0.7149 0.3692 0.4949

Qwen3-VL-Instruct 8B 0.5099 0.5371 0.7294 0.1996 0.2281 0.7305 – 0.5259

Qwen3-VL-Thinking 8B 0.3626 0.3354 0.7147 0.1794 0.2516 0.7319 – 0.5209

Qwen3.5 4B 0.4650 0.5266 0.7367 0.1996 0.3696 0.8036 – 0.6671

Qwen3.5 9B 0.5225 0.5643 0.7858 0.2278 0.3660 0.7947 – 0.7293 *— Models* \> 10*B —*

Llama 3.2-Vision 11B – – – – 0.2146 0.6536 – 0.5110

Llama 3.2-Vision 90B – – – – 0.2992 0.7731 – 0.5864

Intern-S1 235B-A22B 0.5392 0.6437 0.8840 0.3609 0.1471 0.5273 0.4437 0.3391

Intern-S1-Pro 1T-A22B 0.3918 0.4368 0.6029 0.2863 0.4335 0.8338 0.3803 0.6881

Intern-S2-Preview 35B-A3B 0.5716 0.6071 0.8171 0.3569 0.3184 0.7820 0.2747 0.6690

InternVL3.5 14B 0.4389 – 0.7544 0.2339 0.2566 0.7379 0.1340 0.4521

InternVL3.5 38B 0.4692 0.5810 0.7503 0.2661 0.2871 0.7581 – 0.6110

InternVL3.5 20B-A4B 0.4692 0.4963 0.7043 0.2278 0.0903 0.5888 0.1223 0.6068

InternVL3.5 30B-A3B 0.4838 – 0.8234 0.3609 0.3028 0.7737 0.1421 0.5968

Qwen3-VL-Instruct 32B 0.4504 0.4922 0.8694 0.3246 0.3213 0.7806 0.4769 0.6199

Qwen3-VL-Thinking 32B 0.3950 0.4002 0.7659 0.2480 0.3021 0.7740 – 0.6398

Qwen3-VL-Instruct 30B-A3B 0.4671 0.5152 0.7816 0.2359 0.3241 0.7805 – 0.5693

Qwen3-VL-Thinking 30B-A3B 0.2832 0.4002 0.7503 0.2077 0.3063 0.7768 – 0.5959

Qwen3-VL-Instruct 235B-A22B 0.5256 0.5695 0.8840 0.3286 0.4136 0.8260 0.5121 0.6726

Qwen3-VL-Thinking 235B-A22B 0.4138 0.4441 0.7827 0.2157 0.3973 0.8156 0.5106 0.3619 0.6270 0.6907 0.8621 0.3790 0.3838 0.8126 0.3557 0.7476

Qwen3.5 35B-A3B

Qwen3.8 27B 0.5444 0.6458 0.8297 0.2540 0.4989 0.8581 – 0.6193

Gemma-4-IT 31B 0.5590 0.6604 0.8234 0.2823 0.4072 0.8162 – 0.6733

**General understanding–generation models**

Janus-Pro 7B 0.2236 – 0.5862 0.1210 0.0846 0.4531 0.0000 0.4475

BAGEL 14B-A7B 0.2685 0.2153 0.6803 0.1331 0.1898 0.6581 0.0338 0.5791

MMaDA-Base 8B – – – – 0.0185 0.3799 – 0.3026

Show-o2 7B 0.2132 – 0.5873 0.1190 0.1613 0.6690 – 0.4989

Lumina-DiMOO 8B – – – – 0.1308 0.4934 – 0.4033

InternVL-U 4B 0.2853 0.1923 0.6249 0.1310 0.1031 0.5349 0.0000 0.3756

SenseNova-U1-MoT 8B – – 0.0867 0.0343 0.1926 0.6813 – 0.5987

Lance 3B – – – – 0.0441 0.3950 – 0.2074

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B – – – – 0.0000 0.0000 – 0.2359

LLaVA-Med 7B – – 0.5549 0.1230 0.0291 0.3164 – 0.3070

HuatuoGPT-V 7B 0.3469 0.3103 0.7377 0.2802 0.2054 0.6981 0.0935 0.5619

GMAI-VL 7B 0.2456 0.3866 0.5444 0.1190 0.1535 0.6562 0.0809 0.5084

BiMediX2 8B 0.3563 0.3062 0.7691 0.2480 0.2630 0.7403 0.0528 0.4803

MedVLM-R1 2B 0.1306 – 0.5507 0.1351 0.0583 0.5335 – 0.4435

MedGemma-IT 4B 0.3480 0.3542 0.6991 0.2157 0.0391 0.4153 0.2477 0.5583

MedGemma-1.5-IT 4B 0.3668 0.3448 0.7388 0.2056 0.0640 0.5148 0.3137 0.4395

QoQ-Med-VL 7B 0.4253 0.4159 0.7680 0.3004 0.1478 0.6551 0.0879 0.4785

Lingshu 7B 0.3741 0.3720 0.7555 0.2823 0.2075 0.7120 0.0740 0.6237

Hulu-Med 7B 0.4180 0.5078 0.8025 0.3145 0.2189 0.7167 0.2747 0.6681

ClinFusion 8B 0.4431 0.4796 0.7231 0.2157 0.2353 0.7302 – 0.6982 *— Models* \> 10*B —*

MedDr 40B – – – – 0.1365 0.6301 – 0.5241

HuatuoGPT-V 34B 0.3678 0.3501 0.7659 0.2661 0.2886 0.7520 0.1012 0.5590

MedGemma-IT 27B 0.4702 0.5559 0.8276 0.2440 0.0128 0.3594 0.4086 0.5558

QoQ-Med-VL 32B 0.3427 0.3981 0.6301 0.2056 0.2751 0.7531 – 0.4955

Lingshu 32B 0.4451 0.5235 0.8245 0.3810 0.3433 0.7861 0.1533 0.6934

Hulu-Med 14B 0.3971 0.4577 0.8234 0.3266 0.2992 0.7690 0.3229 0.6820

Hulu-Med 32B 0.4859 0.5486 0.8642 0.2944 0.2935 0.7581 0.3018 0.7148

Hulu-Med 30B-A3B 0.4629 0.5413 0.8297 0.2681 0.3547 0.7933 0.3427 0.7429

Hulu-Med 235B-A22B 0.5078 0.3866 0.8788 0.3044 0.4023 0.8188 0.3346 0.6175

ClinFusion 32B – – 0.7555 0.2137 0.2132 0.7152 – 0.7459 **0.6907** **0.7732**

LingSante-3.1-air-VL 124B-A5.5B 0.8892 0.2903 0.5579 0.8769 0.3991 0.6437

**Medical understanding–generation models**

HealthGPT-M 3B 0.3824 – 0.7450 0.2218 0.1862 0.6904 0.0801 0.4453

HealthGPT-L 14B 0.4556 0.5068 0.8036 0.3206 0.2871 0.7578 0.1299 0.6247 *Continued on next page*

*Table 6 continued*

*Real-world clinical workflow* *Hallucination*

## MedR-Bench LiveClin Model

## Size HealthBench ClinHallu

## Oracle Oracle OneTurn

**FreeTurn** **case acc.** **question acc.** **Diagnose** **Treatment**

HealthGPT-XL 32B – – 0.8098 0.2581 0.2658 0.7470 0.1218 0.6297 0.1526 0.1264 0.7116 0.2419 0.0249 0.3870 0.0000 0.5096

UniMedVL 14B

**Proprietary MLLMs**

GPT-4o – – – 0.8746 0.3286 0.3440 0.7737 0.2951 0.6732

GPT-5.4 – – – – – 0.5544 0.8696 0.5570 0.7590 **0.9154** **0.7100** **0.9298** **0.8629**

GPT-6.2-Sol – 0.6688 0.7691 0.3649 0.4337 **0.4093** – – 0.8892 0.4122 0.8316 0.4504 0.7163

Gemini-2.5-Flash –

Claude-Sonnet-4 – – – – – 0.3873 0.7906 – 0.6192

Claude-Opus-4.6 – – – – – 0.5529 0.8793 0.4670 0.7620

**Sage-Med-Preview (Ours)**

Sage-Med-Preview 35B-A3B 0.5214 0.5183 0.7753 0.2903 0.4748 0.8483 0.1972 0.7748

**Table 7.** Medical report generation benchmarks. Subtables (a) MIMIC-CXR, (b) CheXpert Plus, and (c) IU X-ray report the results on each

dataset. **Bold**: best; underlined: second best within each subtable. –: unavailable.

## Model Size METEOR

**BLEU-1** **BLEU-2** **BLEU-3** **BLEU-4** **ROUGE-1** **ROUGE-2** **ROUGE-L** **RaTE**

## (a) MIMIC-CXR

## General MLLMs

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.1805 0.1831 0.0677 0.0188 0.0036 0.2193 0.0292 0.2065 0.4515 0.2048 0.2212 0.1023 0.0398 0.0095 0.2447 0.0445 0.2316 0.4526

LLaVA-OneVision-1.5 8B

MiniCPM-V 2.6 8B 0.1606 0.1552 0.0593 0.0172 0.0036 0.2118 0.0303 0.2001 0.4594

Intern-S1-mini 8B 0.2130 0.1013 0.0495 0.0232 0.0086 0.1835 0.0367 0.1763 0.5402 0.2395 0.2575 0.1274 0.0646 0.0254 0.2920 0.0680 0.2772 0.5326

InternVL3.5 8B

Qwen3-VL-Instruct 4B 0.2173 0.1885 0.0851 0.0362 0.0088 0.2288 0.0441 0.2149 0.4892

Qwen3-VL-Instruct 8B 0.2175 0.2011 0.0882 0.0364 0.0107 0.2298 0.0422 0.2171 0.4850

Qwen3-VL-Thinking 8B 0.1538 0.0584 0.0259 0.0098 0.0026 0.1513 0.0218 0.1463 0.5074 **0.5572** 0.2527 0.2632 0.1399 0.0761 0.0366 0.3033 0.0836 0.2909

Qwen3.5 4B

Qwen3.5 9B 0.2467 0.2558 0.1349 0.0719 0.0349 0.2961 0.0822 0.2836 0.5569 *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.1402 0.1466 0.0513 0.0147 0.0024 0.1850 0.0292 0.1734 0.4348

Llama 3.2-Vision 90B 0.1061 0.0964 0.0342 0.0081 0.0011 0.1369 0.0211 0.1282 0.4616 0.2221 0.0981 0.0530 0.0277 0.0121 0.1912 0.0437 0.1841 0.5497

Intern-S1 235B-A22B

Intern-S1-Pro 1T-A22B 0.1981 0.2157 0.1018 0.0479 0.0187 0.2616 0.0556 0.2508 0.5130 **0.2573** **0.2825** **0.1627**

Intern-S2-Preview 35B-A3B 0.0991 0.0610 0.3329 0.1101 0.3190 0.5456 0.2346 0.2550 0.1299 0.0692 0.0320 0.3025 0.0769 0.2886 0.5407

InternVL3.5 14B

InternVL3.5 38B 0.2181 0.2031 0.1059 0.0573 0.0309 0.2865 0.0807 0.2749 0.5305

InternVL3.5 20B-A4B 0.0777 0.0799 0.0346 0.0162 0.0107 0.1281 0.0285 0.1257 0.4926 0.2425 0.2580 0.1372 0.0764 0.0403 0.3169 0.0885 0.3040 0.5459

InternVL3.5 30B-A3B

Qwen3-VL-Instruct 32B 0.2141 0.1481 0.0672 0.0293 0.0083 0.2053 0.0395 0.1943 0.4934

Qwen3-VL-Thinking 32B 0.1779 0.0746 0.0342 0.0136 0.0035 0.1662 0.0274 0.1593 0.5178

Qwen3-VL-Instruct 30B-A3B 0.2121 0.2012 0.0918 0.0391 0.0105 0.2317 0.0461 0.2207 0.4831

Qwen3-VL-Thinking 30B-A3B 0.1679 0.0750 0.0338 0.0131 0.0035 0.1705 0.0268 0.1643 0.5274

Qwen3-VL-Instruct 235B-A22B 0.1331 0.1127 0.0476 0.0189 0.0043 0.1724 0.0226 0.1648 0.4901

Qwen3-VL-Thinking 235B-A22B 0.1890 0.0962 0.0416 0.0152 0.0037 0.1807 0.0277 0.1740 0.5182

Qwen3.5 35B-A3B 0.2397 0.2617 0.1426 0.0812 0.0452 0.3201 0.0934 0.3077 0.5449

Qwen3.8 27B 0.2375 0.2428 0.1320 0.0729 0.0373 0.3004 0.0849 0.2888 0.5432

Gemma-4-IT 31B 0.2289 0.2460 0.1160 0.0522 0.0195 0.2706 0.0585 0.2559 0.5273

**General understanding–generation models**

Janus-Pro 7B 0.1521 0.1534 0.0567 0.0148 0.0025 0.2180 0.0316 0.2069 0.4483

BAGEL 14B-A7B 0.1863 0.1866 0.0721 0.0222 0.0056 0.2119 0.0310 0.2000 0.4525

MMaDA-Base 8B 0.0057 0.0027 0.0001 0.0000 0.0000 0.0114 0.0001 0.0104 0.3459 0.1767 0.1695 0.0708 0.0231 0.0066 0.2254 0.0358 0.2109 0.4418

Show-o2 7B

Lumina-DiMOO 8B 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.5000

InternVL-U 4B 0.2152 0.2309 0.1054 0.0456 0.0164 0.2599 0.0521 0.2463 0.5028

SenseNova-U1-MoT 8B 0.2049 0.1867 0.0831 0.0346 0.0095 0.2117 0.0415 0.1996 0.4831

Lance 3B 0.1085 0.1217 0.0363 0.0056 0.0006 0.1224 0.0159 0.1138 0.3981

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0381 0.0436 0.0136 0.0015 0.0001 0.0602 0.0080 0.0548 0.2927

LLaVA-Med 7B 0.0826 0.0671 0.0134 0.0003 0.0001 0.1671 0.0215 0.1561 0.4213

HuatuoGPT-V 7B 0.1926 0.2035 0.0862 0.0284 0.0072 0.2312 0.0395 0.2184 0.4769

GMAI-VL 7B 0.0838 0.0798 0.0446 0.0266 0.0153 0.1450 0.0353 0.1415 0.5088

BiMediX2 8B 0.1251 0.1572 0.0434 0.0042 0.0005 0.2077 0.0208 0.1959 0.4432

MedVLM-R1 2B 0.1489 0.1733 0.0590 0.0106 0.0016 0.2111 0.0245 0.1980 0.4161

MedGemma-IT 4B 0.2021 0.2372 0.1117 0.0503 0.0175 0.2734 0.0558 0.2583 0.5229

MedGemma-1.5-IT 4B 0.2001 0.2111 0.1126 0.0634 0.0325 0.3063 0.0811 0.2949 0.5486

QoQ-Med-VL 7B 0.1771 0.1073 0.0470 0.0180 0.0049 0.1724 0.0309 0.1630 0.4820

Lingshu 7B 0.1994 0.2069 0.1008 0.0442 0.0218 0.3042 0.0821 0.2926 0.5040

Hulu-Med 7B 0.2241 0.2448 0.1393 0.0823 0.0470 0.2905 0.0962 0.2800 0.5382

ClinFusion 8B 0.2221 0.2385 0.1215 0.0590 0.0287 0.3100 0.0876 0.2961 0.5110 *— Models* \> 10*B —*

MedDr 40B 0.1741 0.1881 0.0867 0.0398 0.0184 0.2757 0.0615 0.2617 0.4845

HuatuoGPT-V 34B 0.1933 0.2008 0.0803 0.0275 0.0078 0.2314 0.0378 0.2194 0.4770 0.2052 0.2098 0.0973 0.0427 0.0147 0.2413 0.0513 0.2294 0.5015

MedGemma-IT 27B

QoQ-Med-VL 32B 0.1396 0.1097 0.0395 0.0079 0.0011 0.1446 0.0177 0.1369 0.4111

Lingshu 32B 0.1841 0.1920 0.0900 0.0377 0.0184 0.2898 0.0717 0.2781 0.5018

Hulu-Med 14B 0.2304 0.2484 0.1432 0.0850 0.0509 0.2864 0.1020 0.2726 0.5295

Hulu-Med 32B 0.2418 0.2631 0.1471 0.0854 0.0486 0.3218 0.0958 0.3106 0.5405

Hulu-Med 30B-A3B 0.2339 0.2553 0.1449 0.0854 0.0490 0.2868 0.0976 0.2734 0.5335

Hulu-Med 235B-A22B 0.2475 0.2720 0.1517 0.0874 0.0490 0.3087 0.0946 0.2956 0.5318

ClinFusion 32B 0.2194 0.2267 0.1137 0.0539 0.0269 0.3055 0.0826 0.2930 0.5079

LingSante-3.1-air-VL 124B-A5.5B 0.2514 0.2637 0.1401 0.0744 0.0382 0.3005 0.0754 0.2881 0.5503

**Medical understanding–generation models**

HealthGPT-M 3B 0.2080 0.2074 0.0913 0.0293 0.0081 0.2264 0.0395 0.2137 0.4588

HealthGPT-L 14B 0.1800 0.2024 0.0829 0.0218 0.0051 0.2261 0.0357 0.2140 0.4647

HealthGPT-XL 32B 0.0547 0.0302 0.0018 0.0001 0.0000 0.1587 0.0120 0.1523 0.4829

UniMedVL 14B 0.2143 0.2267 0.1103 0.0546 0.0233 0.2831 0.0692 0.2711 0.5082

**Proprietary MLLMs**

GPT-4o – 0.1954 0.1768 0.0745 0.0277 0.0070 0.2354 0.0420 0.2232 0.4869

GPT-5.4 – 0.2337 0.2497 0.1163 0.0568 0.0271 0.2728 0.0568 0.2635 0.5365

GPT-6.2-Sol – 0.2260 0.2550 0.1309 0.0660 0.0296 0.3164 0.0784 0.3031 0.5481

Gemini-2.5-Flash – 0.2249 0.2084 0.0931 0.0372 0.0116 0.2461 0.0477 0.2351 0.4966

Claude-Sonnet-4 – 0.0345 0.0317 0.0124 0.0038 0.0008 0.0328 0.0048 0.0306 0.4950

Claude-Opus-4.6 – 0.2250 0.1402 0.0699 0.0315 0.0105 0.1973 0.0439 0.1874 0.5084

**Sage-Med-Preview (Ours)** **0.1009** **0.0639** **0.3464** **0.1166** **0.3337**

Sage-Med-Preview 35B-A3B 0.2557 0.2810 0.1626 0.5463 *Continued on next page*

*Table 7 continued*

**Model** **Size** **METEOR** **BLEU-1** **BLEU-2** **BLEU-3** **BLEU-4** **ROUGE-1** **ROUGE-2** **ROUGE-L** **RaTE**

## (b) CheXpert Plus

## General MLLMs

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.1692 0.1541 0.0545 0.0135 0.0019 0.2183 0.0306 0.2072 0.4251

LLaVA-OneVision-1.5 8B 0.1946 0.2077 0.0796 0.0267 0.0061 0.2489 0.0410 0.2387 0.4221 0.1579 0.1290 0.0457 0.0117 0.0029 0.2051 0.0281 0.1968 0.4250

MiniCPM-V 2.6 8B

Intern-S1-mini 8B 0.1895 0.0794 0.0363 0.0150 0.0055 0.1713 0.0331 0.1660 0.4970

InternVL3.5 8B 0.2199 0.2228 0.0937 0.0392 0.0137 0.2938 0.0606 0.2814 0.4892 0.1712 0.1265 0.0474 0.0120 0.0029 0.2168 0.0336 0.2070 0.4488

Qwen3-VL-Instruct 4B

Qwen3-VL-Instruct 8B 0.2038 0.1781 0.0681 0.0235 0.0053 0.2323 0.0372 0.2209 0.4444

Qwen3-VL-Thinking 8B 0.1457 0.0540 0.0223 0.0070 0.0017 0.1513 0.0208 0.1460 0.4708 0.1517 0.0450 0.0248 0.0130 0.0062 0.1554 0.0329 0.1511 0.5283

Qwen3.5 4B

Qwen3.5 9B 0.1559 0.0465 0.0254 0.0129 0.0056 0.1516 0.0333 0.1474 0.5224 *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.1187 0.0936 0.0268 0.0051 0.0007 0.1583 0.0195 0.1476 0.4105

Llama 3.2-Vision 90B 0.1302 0.1142 0.0395 0.0102 0.0021 0.1796 0.0296 0.1689 0.4283 0.1970 0.0785 0.0387 0.0162 0.0059 0.1829 0.0366 0.1764 0.5069

Intern-S1 235B-A22B

Intern-S1-Pro 1T-A22B 0.1851 0.1798 0.0781 0.0330 0.0138 0.2552 0.0534 0.2436 0.4841 **0.3773** **0.1184** **0.3666**

Intern-S2-Preview 35B-A3B 0.2415 0.2511 0.1310 0.0698 0.0350 0.5310

InternVL3.5 14B 0.2103 0.2367 0.1007 0.0475 0.0221 0.3045 0.0661 0.2908 0.5035 0.1839 0.2132 0.1020 0.0475 0.0212 0.3287 0.1013 0.3184 0.4813

InternVL3.5 38B

InternVL3.5 20B-A4B 0.0949 0.1036 0.0353 0.0122 0.0062 0.1292 0.0254 0.1234 0.5012

InternVL3.5 30B-A3B 0.2129 0.2410 0.1103 0.0462 0.0171 0.3206 0.0734 0.3073 0.5006 0.1988 0.1316 0.0542 0.0177 0.0045 0.2080 0.0365 0.1987 0.4572

Qwen3-VL-Instruct 32B

Qwen3-VL-Thinking 32B 0.1650 0.0660 0.0284 0.0094 0.0020 0.1650 0.0262 0.1585 0.4825

Qwen3-VL-Instruct 30B-A3B 0.1984 0.1746 0.0687 0.0244 0.0055 0.2322 0.0389 0.2219 0.4456 0.1628 0.0739 0.0307 0.0104 0.0029 0.1745 0.0269 0.1680 0.4900

Qwen3-VL-Thinking 30B-A3B

Qwen3-VL-Instruct 235B-A22B 0.0836 0.0622 0.0239 0.0078 0.0010 0.1417 0.0126 0.1378 0.4791

Qwen3-VL-Thinking 235B-A22B 0.1704 0.0846 0.0341 0.0102 0.0025 0.1810 0.0267 0.1751 0.4771

Qwen3.5 35B-A3B 0.2296 0.2469 0.1180 0.0545 0.0229 0.3237 0.0830 0.3087 0.5185

Qwen3.8 27B 0.2145 0.2351 0.1124 0.0550 0.0220 0.3309 0.0848 0.3190 0.5059

Gemma-4-IT 31B 0.2102 0.2126 0.0881 0.0341 0.0127 0.2618 0.0530 0.2491 0.4779

**General understanding–generation models**

Janus-Pro 7B 0.0806 0.0672 0.0220 0.0044 0.0006 0.1587 0.0138 0.1543 0.4491

BAGEL 14B-A7B 0.1794 0.1657 0.0566 0.0150 0.0036 0.2258 0.0316 0.2133 0.4208

MMaDA-Base 8B 0.0071 0.0014 0.0001 0.0000 0.0000 0.0160 0.0003 0.0146 0.3550

Show-o2 7B 0.1682 0.1499 0.0534 0.0156 0.0045 0.2280 0.0337 0.2133 0.4153

Lumina-DiMOO 8B 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.5000 0.2034 0.1977 0.0784 0.0263 0.0066 0.2571 0.0454 0.2441 0.4694

InternVL-U 4B

SenseNova-U1-MoT 8B 0.1821 0.1508 0.0586 0.0185 0.0045 0.2237 0.0358 0.2147 0.4520

Lance 3B 0.1154 0.1403 0.0424 0.0070 0.0005 0.1411 0.0204 0.1312 0.3492

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0379 0.0445 0.0108 0.0010 0.0002 0.0598 0.0068 0.0540 0.2551

LLaVA-Med 7B 0.0811 0.0829 0.0194 0.0006 0.0000 0.1758 0.0247 0.1648 0.4105

HuatuoGPT-V 7B 0.1828 0.1818 0.0662 0.0173 0.0027 0.2292 0.0338 0.2166 0.4419

GMAI-VL 7B 0.2188 0.2231 0.1126 0.0580 0.0294 0.3307 0.1070 0.3194 0.4844

BiMediX2 8B 0.1119 0.1444 0.0309 0.0022 0.0002 0.1931 0.0169 0.1836 0.4099

MedVLM-R1 2B 0.1467 0.1659 0.0487 0.0092 0.0008 0.2265 0.0249 0.2140 0.3942

MedGemma-IT 4B 0.2059 0.2324 0.0983 0.0457 0.0190 0.2782 0.0593 0.2625 0.4826

MedGemma-1.5-IT 4B 0.1863 0.2010 0.0856 0.0413 0.0175 0.3076 0.0705 0.2961 0.5036

QoQ-Med-VL 7B 0.1619 0.0926 0.0374 0.0110 0.0023 0.1798 0.0268 0.1728 0.4468

Lingshu 7B 0.1659 0.1945 0.0689 0.0229 0.0075 0.2862 0.0563 0.2740 0.4566

Hulu-Med 7B 0.1841 0.2118 0.0985 0.0443 0.0181 0.2648 0.0744 0.2509 0.5005 **0.2745** **0.1438** **0.0794** **0.0397**

ClinFusion 8B 0.2478 0.3560 0.1053 0.3398 0.4715 *— Models* \> 10*B —*

MedDr 40B 0.1418 0.1641 0.0626 0.0240 0.0094 0.2586 0.0476 0.2478 0.4525

HuatuoGPT-V 34B 0.1812 0.1667 0.0625 0.0174 0.0036 0.2504 0.0335 0.2407 0.4304

MedGemma-IT 27B 0.1683 0.1312 0.0556 0.0207 0.0061 0.1926 0.0436 0.1812 0.4656

QoQ-Med-VL 32B 0.1432 0.1079 0.0377 0.0062 0.0011 0.1681 0.0174 0.1623 0.3782

Lingshu 32B 0.1587 0.1859 0.0720 0.0258 0.0103 0.2855 0.0614 0.2749 0.4565

Hulu-Med 14B 0.1798 0.2121 0.0961 0.0423 0.0171 0.2483 0.0684 0.2324 0.4830

Hulu-Med 32B 0.2053 0.2472 0.1102 0.0459 0.0205 0.3107 0.0717 0.2963 0.4996

Hulu-Med 30B-A3B 0.1899 0.2329 0.1050 0.0449 0.0179 0.2659 0.0667 0.2494 0.4919

Hulu-Med 235B-A22B 0.2057 0.2428 0.1095 0.0501 0.0217 0.2878 0.0716 0.2733 0.4915

ClinFusion 32B 0.2270 0.2382 0.1164 0.0560 0.0247 0.3221 0.0816 0.3074 0.4713 **0.2537**

LingSante-3.1-air-VL 124B-A5.5B 0.2395 0.1139 0.0551 0.0270 0.3030 0.0737 0.2894 0.5212

**Medical understanding–generation models**

HealthGPT-M 3B 0.1957 0.1667 0.0620 0.0170 0.0041 0.2188 0.0337 0.2061 0.4147

HealthGPT-L 14B 0.1744 0.1855 0.0630 0.0119 0.0019 0.2289 0.0311 0.2167 0.4434

HealthGPT-XL 32B 0.0446 0.0138 0.0012 0.0000 0.0000 0.1478 0.0076 0.1447 0.4443

UniMedVL 14B 0.2345 0.2430 0.1223 0.0579 0.0237 0.3358 0.0947 0.3252 0.4912

**Proprietary MLLMs**

GPT-4o – 0.1641 0.1419 0.0555 0.0166 0.0038 0.2355 0.0403 0.2239 0.4431

GPT-5.4 – 0.2311 0.2252 0.1004 0.0445 0.0171 0.2831 0.0617 0.2722 0.5079

GPT-6.2-Sol – 0.2144 0.2486 0.1124 0.0490 0.0234 0.3256 0.0750 0.3112 0.5082

Gemini-2.5-Flash – 0.2094 0.1615 0.0670 0.0242 0.0066 0.2444 0.0452 0.2352 0.4547

Claude-Sonnet-4 – 0.0508 0.0453 0.0138 0.0033 0.0009 0.0605 0.0068 0.0577 0.4916

Claude-Opus-4.6 – 0.2131 0.1399 0.0631 0.0233 0.0065 0.2121 0.0424 0.2030 0.4710

**Sage-Med-Preview (Ours)** **0.5320**

Sage-Med-Preview 35B-A3B 0.2248 0.2516 0.1272 0.0668 0.0361 0.3729 0.1179 0.3601 *Continued on next page*

*Table 7 continued*

**Model** **Size** **METEOR** **BLEU-1** **BLEU-2** **BLEU-3** **BLEU-4** **ROUGE-1** **ROUGE-2** **ROUGE-L** **RaTE**

## (c) IU X-ray

## General MLLMs

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.2501 0.2076 0.0844 0.0283 0.0080 0.2831 0.0451 0.2717 0.5237

LLaVA-OneVision-1.5 8B 0.2717 0.2359 0.1154 0.0434 0.0143 0.2761 0.0500 0.2665 0.4825 0.1879 0.1209 0.0473 0.0165 0.0041 0.2275 0.0311 0.2202 0.5262

MiniCPM-V 2.6 8B

Intern-S1-mini 8B 0.2660 0.0995 0.0559 0.0301 0.0138 0.2061 0.0526 0.2001 0.5995

InternVL3.5 8B 0.3239 0.2747 0.1417 0.0724 0.0287 0.3473 0.0876 0.3280 0.5830 0.2390 0.1505 0.0688 0.0283 0.0086 0.2563 0.0462 0.2457 0.5441

Qwen3-VL-Instruct 4B

Qwen3-VL-Instruct 8B 0.2658 0.1986 0.0906 0.0345 0.0117 0.2626 0.0489 0.2521 0.5210

Qwen3-VL-Thinking 8B 0.1377 0.0368 0.0198 0.0097 0.0043 0.1370 0.0233 0.1337 0.5426 0.3271 0.3770 0.2300 0.1459 0.0873 0.4490 0.1695 0.4270 0.6638

Qwen3.5 4B

Qwen3.5 9B 0.2610 0.0780 0.0512 0.0334 0.0207 0.2105 0.0623 0.2053 0.6190 *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.1621 0.1579 0.0473 0.0150 0.0027 0.2242 0.0288 0.2089 0.5003

Llama 3.2-Vision 90B 0.1904 0.1668 0.0751 0.0303 0.0075 0.2500 0.0558 0.2377 0.5383 0.2688 0.0962 0.0579 0.0336 0.0170 0.2166 0.0608 0.2100 0.6058

Intern-S1 235B-A22B

Intern-S1-Pro 1T-A22B 0.2570 0.2080 0.1021 0.0518 0.0237 0.2883 0.0660 0.2733 0.4869 **0.4707**

Intern-S2-Preview 35B-A3B 0.3302 0.3781 0.2300 0.1390 0.0827 0.1764 0.4399 0.6240

InternVL3.5 14B 0.3010 0.2999 0.1605 0.0858 0.0319 0.3767 0.0976 0.3564 0.6238 0.2930 0.3163 0.1950 0.1199 0.0583 0.4277 0.1661 0.4106 0.5933

InternVL3.5 38B

InternVL3.5 20B-A4B 0.3104 0.2848 0.1679 0.1021 0.0542 0.3770 0.1370 0.3622 0.6029

InternVL3.5 30B-A3B 0.3430 0.3549 0.2036 0.1165 0.0604 0.4188 0.1432 0.3951 0.6335 0.3042 0.1794 0.0882 0.0449 0.0194 0.2638 0.0572 0.2510 0.5704

Qwen3-VL-Instruct 32B

Qwen3-VL-Thinking 32B 0.2055 0.0669 0.0352 0.0174 0.0073 0.1750 0.0344 0.1704 0.5596

Qwen3-VL-Instruct 30B-A3B 0.2487 0.1957 0.0891 0.0369 0.0141 0.2566 0.0482 0.2468 0.5201 0.1974 0.0672 0.0357 0.0178 0.0078 0.1789 0.0349 0.1749 0.5871

Qwen3-VL-Thinking 30B-A3B

Qwen3-VL-Instruct 235B-A22B 0.2688 0.1837 0.0828 0.0350 0.0120 0.2530 0.0454 0.2440 0.5384

Qwen3-VL-Thinking 235B-A22B 0.2186 0.0761 0.0402 0.0203 0.0093 0.1882 0.0380 0.1829 0.5833 **0.3863** **0.4430**

Qwen3.5 35B-A3B 0.3414 0.2365 0.1493 0.0886 0.4658 0.1738 0.6378 **0.3454**

Qwen3.8 27B 0.3173 0.1871 0.1108 0.0611 0.3781 0.1275 0.3556 0.6080

Gemma-4-IT 31B 0.3110 0.3175 0.1759 0.1029 0.0544 0.3883 0.1203 0.3610 0.6237

**General understanding–generation models**

Janus-Pro 7B 0.1770 0.1748 0.0604 0.0138 0.0032 0.2517 0.0255 0.2420 0.5080

BAGEL 14B-A7B 0.2478 0.1935 0.0858 0.0346 0.0091 0.2634 0.0489 0.2533 0.5437

MMaDA-Base 8B 0.0020 0.0004 0.0000 0.0000 0.0000 0.0037 0.0000 0.0037 0.3988

Show-o2 7B 0.2323 0.1883 0.0946 0.0408 0.0192 0.3008 0.0574 0.2881 0.5191

Lumina-DiMOO 8B 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.5000 0.3060 0.2728 0.1334 0.0593 0.0242 0.3443 0.0802 0.3289 0.5861

InternVL-U 4B

SenseNova-U1-MoT 8B 0.2958 0.1703 0.0874 0.0465 0.0200 0.2459 0.0617 0.2318 0.5650

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0274 0.0357 0.0090 0.0006 0.0000 0.0426 0.0032 0.0405 0.2376

LLaVA-Med 7B 0.0900 0.0711 0.0284 0.0008 0.0000 0.2022 0.0364 0.1924 0.4007

HuatuoGPT-V 7B 0.2774 0.2459 0.1214 0.0449 0.0124 0.2996 0.0602 0.2845 0.5273

GMAI-VL 7B 0.3034 0.3391 0.2094 0.1259 0.0733 0.4474 0.1593 0.4221 0.5863

BiMediX2 8B 0.1277 0.1577 0.0412 0.0030 0.0002 0.2032 0.0160 0.1943 0.3965

MedVLM-R1 2B 0.1584 0.1555 0.0497 0.0106 0.0023 0.2233 0.0226 0.2160 0.4467

MedGemma-IT 4B 0.3030 0.3246 0.1824 0.1042 0.0600 0.3767 0.1099 0.3582 0.6069

MedGemma-1.5-IT 4B 0.3065 0.3501 0.2054 0.1238 0.0752 0.4415 0.1583 0.4133 0.6428

QoQ-Med-VL 7B 0.2386 0.1395 0.0637 0.0263 0.0082 0.2385 0.0440 0.2272 0.5446

Lingshu 7B 0.2970 0.3277 0.2169 0.1440 0.1031 0.4287 0.1603 0.4070 0.5861

Hulu-Med 7B 0.3313 0.3627 0.2408 0.1579 0.1039 0.4362 0.1646 0.4150 0.6101 **0.2435** **0.1613** **0.1158**

ClinFusion 8B 0.3196 0.3676 0.4503 0.1731 0.4267 0.5951 *— Models* \> 10*B —*

MedDr 40B 0.2702 0.3146 0.1898 0.1181 0.0669 0.4234 0.1498 0.4088 0.6121

HuatuoGPT-V 34B 0.2775 0.2139 0.0957 0.0437 0.0164 0.2957 0.0613 0.2844 0.5598

MedGemma-IT 27B 0.2375 0.2603 0.1225 0.0589 0.0284 0.3213 0.0710 0.3035 0.5674

QoQ-Med-VL 32B 0.1568 0.0837 0.0255 0.0040 0.0003 0.1378 0.0125 0.1339 0.4542

Lingshu 32B 0.2942 0.3247 0.2125 0.1366 0.0846 0.4484 0.1790 0.4344 0.6403

Hulu-Med 14B 0.2143 0.1942 0.1283 0.0825 0.0528 0.3407 0.1369 0.3257 0.5861

Hulu-Med 32B 0.2185 0.2281 0.1399 0.0935 0.0645 0.3416 0.1239 0.3199 0.5747

Hulu-Med 30B-A3B 0.2185 0.2485 0.1442 0.0921 0.0623 0.3423 0.1232 0.3156 0.5987

Hulu-Med 235B-A22B 0.2602 0.2883 0.1755 0.1120 0.0735 0.3768 0.1356 0.3515 0.6026

ClinFusion 32B 0.2802 0.3046 0.1687 0.0863 0.0430 0.3632 0.0979 0.3458 0.5455 **0.6767**

LingSante-3.1-air-VL 124B-A5.5B 0.3392 0.3645 0.2329 0.1545 0.0982 0.3960 0.1318 0.3688

**Medical understanding–generation models**

HealthGPT-M 3B 0.2675 0.1770 0.0892 0.0376 0.0164 0.2619 0.0537 0.2505 0.5176

HealthGPT-L 14B 0.2294 0.2206 0.0974 0.0293 0.0097 0.2633 0.0382 0.2520 0.5176

HealthGPT-XL 32B 0.0637 0.0180 0.0020 0.0001 0.0000 0.1743 0.0162 0.1707 0.4706

UniMedVL 14B 0.3327 0.3245 0.1937 0.1162 0.0619 0.3889 0.1319 0.3709 0.5800

**Proprietary MLLMs**

GPT-4o – 0.2898 0.2029 0.0966 0.0461 0.0177 0.2916 0.0606 0.2788 0.5668

GPT-5.4 – 0.3329 0.3187 0.1706 0.0912 0.0399 0.3445 0.0929 0.3231 0.5929 **0.1793**

GPT-6.2-Sol – 0.3235 0.3583 0.2257 0.1445 0.0912 0.4682 0.4385 0.6621

Gemini-2.5-Flash – 0.3262 0.2655 0.1406 0.0744 0.0353 0.3375 0.0928 0.3198 0.5497

Claude-Sonnet-4 – 0.2761 0.2173 0.1016 0.0409 0.0143 0.2733 0.0494 0.2594 0.5404

Claude-Opus-4.6 – 0.3333 0.2408 0.1383 0.0805 0.0442 0.3330 0.0953 0.3196 0.5716

**Sage-Med-Preview (Ours)**

Sage-Med-Preview 35B-A3B 0.2517 0.2835 0.1725 0.1026 0.0652 0.4421 0.1658 0.4205 0.5784

**Table 8.** Private medical understanding benchmarks. **Bold**: best; underlined: second best. –: unavailable. Columns without metric labels

report ACC. Lung-DP: Lung diagnosis and progression, whose Dx and Prog columns report lung imaging diagnosis and interval progression,

respectively. EndoLoc denotes endoscopic anatomical location recognition. Melanoma: melanoma metastasis outcome prediction on

dermoscopy; Fundus: fundus disease classification on color fundus photography; NPC: patient-level and slice-level nasopharyngeal

carcinoma staging on MRI; Ortho.: Ortho-Admission, orthopedic admission diagnosis from EHR notes; Pneumonia: pneumonia detection

and localization on chest X-ray; Surg-Attention: surgical attention region localization on laparoscopy; Ear: ear disease classification on

otoscopy; Intracr.: Intracranial, intracranial tumor classification on MRI. Header abbreviations: ACC@.3 = ACC at IoU \> 0.3 for the

Pneumonia and Surg-Attention localization tasks.

## NPC Pneumonia Surg-Attention

**Lung-DP**

**Model** **Size** **Melanoma** **Fundus** **Ortho.** **Ear** **Intracr.** **EndoLoc** **Patient** **Slice** **ACC@.3** **mIoU** **ACC@.3** **mIoU** **Dx** **Prog**

**Medical LLMs**

*— Models* \< 10*B —*

MMed-Llama-3 8B – – – – 0.3625 – – – – – – – – – *— Models* \> 10*B —* – – – – 0.6250 – – – – – – – – –

AntAngelMed 103B

Baichuan-M3 235B – – – – 0.5125 – – – – – – – – –

**General LLMs**

SDAR-Chat 8B – – – – 0.4375 – – – – – – – – – – – – – 0.4250 – – – – – – – – –

SDAR-Chat 30B-A3B

DeepSeek-V3.2 671B-A37B – – – – 0.4625 – – – – – – – – –

**General MLLMs**

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.7088 0.2088 0.2787 0.3779 0.4625 0.0000 0.0074 0.1840 0.1511 0.1110 0.1714 – – –

LLaVA-OneVision-1.5 8B 0.4974 0.1502 0.4754 0.4082 0.4875 0.0000 0.0000 0.0270 0.0384 0.1775 0.1857 – – – 0.1443 0.1136 0.2787 0.4344 0.4750 0.0163 0.0116 0.3045 0.2156 0.1770 0.1857 – – –

MiniCPM-V 2.6 8B

Intern-S1-mini 8B 0.2139 0.3187 0.2377 0.2328 0.5250 0.1902 0.1618 0.3665 0.2504 0.1325 0.0714 – – –

InternVL3.5 8B 0.7165 0.3663 0.3689 0.1221 0.5375 0.0761 0.1001 0.2900 0.2284 0.1420 0.2143 – – –

Qwen3-VL-Instruct 4B 0.6804 0.3590 0.2787 0.2656 0.6000 0.2391 0.1617 0.1385 0.1782 0.0580 0.2714 – – –

Qwen3-VL-Instruct 8B 0.5928 0.4249 0.2787 0.4762 0.6000 0.3913 0.2680 0.2120 0.2109 0.1165 0.2286 – – –

Qwen3-VL-Thinking 8B 0.4459 0.3077 0.3770 0.3631 0.5125 0.3315 0.2203 0.2235 0.2231 0.1300 0.2143 – – –

Qwen3.5 4B 0.6804 0.5751 0.2541 0.4787 0.5500 0.5109 0.3005 0.3510 0.2654 0.1455 0.2714 – – –

Qwen3.5 9B 0.6727 0.6007 0.2459 0.4902 0.5125 0.6087 0.3765 0.2850 0.2428 0.1725 0.2571 – – – *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.7165 0.2234 0.4754 0.1795 0.4750 0.1902 0.1469 0.2125 0.1634 0.0595 0.2571 – – –

Llama 3.2-Vision 90B 0.7216 0.3773 0.2705 0.4869 0.5000 0.0435 0.0419 0.3360 0.2335 0.1595 0.3143 – – –

Intern-S1 235B-A22B 0.1031 0.5604 0.2213 0.3820 0.5375 0.3478 0.2298 0.4800 0.3006 0.1915 0.0571 – – –

Intern-S1-Pro 1T-A22B 0.4124 0.5714 0.3197 0.5402 0.5625 0.1793 0.1535 0.5125 0.3209 0.1115 0.2429 – – – **0.9146**

Intern-S2-Preview 35B-A3B 0.7294 0.6410 0.3115 0.5041 0.5500 0.5163 0.3908 0.2645 0.2125 0.1895 0.3429 0.6481 0.1700 0.7577 0.4799 0.3525 0.2885 0.5125 0.4565 0.2995 0.2905 0.2273 0.1040 0.3143 – – –

InternVL3.5 14B

InternVL3.5 38B 0.5103 0.5678 0.3607 0.5328 0.5000 0.2065 0.1236 0.2535 0.2045 0.1185 0.2571 – – –

InternVL3.5 20B-A4B 0.7062 0.3956 0.4836 0.3566 0.4500 0.1141 0.0830 0.2070 0.1854 0.1505 0.1857 – – – **0.7732**

InternVL3.5 30B-A3B 0.4835 0.3525 0.5205 0.5250 0.4022 0.2754 0.2060 0.1913 0.2120 0.2857 – – –

Qwen3-VL-Instruct 32B 0.5979 0.4945 0.2787 0.5246 0.5625 0.5163 0.3607 0.2255 0.2191 0.1950 0.2571 – – –

Qwen3-VL-Thinking 32B 0.7191 0.4139 0.2705 0.4828 0.4250 0.5380 0.3727 0.4145 0.2869 0.1985 0.2714 – – –

Qwen3-VL-Instruct 30B-A3B 0.7371 0.3553 0.2787 0.5107 0.5750 0.3641 0.2406 0.2020 0.2044 0.2740 0.0000 – – –

Qwen3-VL-Thinking 30B-A3B 0.7345 0.4029 0.2869 0.5049 0.5000 0.4022 0.2593 0.2650 0.2291 0.1905 0.3143 – – –

Qwen3-VL-Instruct 235B-A22B 0.7371 0.6374 0.2787 0.4648 0.6000 0.4728 0.3559 0.2355 0.2154 0.1750 0.1857 – – –

Qwen3-VL-Thinking 235B-A22B 0.7320 0.5018 0.2869 0.5172 0.4375 0.4946 0.3427 0.4405 0.2923 0.1630 0.3286 – – – **0.5000**

Qwen3.5 35B-A3B 0.7474 0.5971 0.4934 0.5500 0.5652 0.4092 0.1925 0.1989 0.1445 0.3286 – – – **0.5000**

Qwen3.8 27B 0.7139 0.5788 0.4197 0.6125 0.3750 0.2732 0.2690 0.2231 0.2605 0.2714 – – –

Gemma-4-IT 31B 0.7294 0.5861 0.2787 0.4967 0.5375 0.4728 0.3273 0.2320 0.2162 0.1875 0.3143 – – –

**General understanding–generation models**

Janus-Pro 7B 0.1624 0.1172 0.2131 0.0000 0.4875 0.0598 0.0541 0.0075 0.0209 0.2045 0.0000 – – –

BAGEL 14B-A7B 0.3505 0.1685 0.4262 0.3787 0.3625 0.2065 0.1471 0.2555 0.2346 0.3800 0.2571 – – –

MMaDA-Base 8B 0.0619 0.1319 0.4836 0.1852 0.3125 0.0000 0.0000 0.0000 0.0000 0.0710 0.1857 – – –

Show-o2 7B 0.6830 0.2491 0.4754 0.5041 0.3750 0.0000 0.0000 0.0045 0.0172 0.1910 0.1714 – – –

Lumina-DiMOO 8B 0.0773 0.0842 0.0902 0.0000 0.3750 0.0000 0.0000 0.0000 0.0000 0.1920 0.2429 – – –

InternVL-U 4B 0.7423 0.2344 0.4918 0.3410 0.3750 0.2500 0.1772 0.0500 0.0846 0.1460 0.1714 – – –

SenseNova-U1-MoT 8B 0.4098 0.2491 0.2705 0.2713 0.5875 0.4511 0.3048 0.1835 0.1923 0.1020 0.1714 – – –

Lance 3B 0.0026 0.1319 0.4918 0.2541 0.2000 0.0000 0.0000 0.0000 0.0000 0.0535 0.3000 – – –

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0000 0.0476 0.2213 0.2844 0.0000 0.0000 0.0000 0.0000 0.0000 0.0295 0.0000 – – – 0.6907 0.0256 0.0000 0.2451 0.1500 0.0000 0.0000 0.0000 0.1446 0.1420 0.1714 – – –

LLaVA-Med 7B

HuatuoGPT-V 7B 0.7191 0.3333 0.4836 0.5016 0.4750 0.0000 0.0000 0.0000 0.0000 0.1750 0.3857 – – –

GMAI-VL 7B 0.6289 0.3004 0.2869 0.3967 0.4375 0.0000 0.0000 0.0000 0.0000 0.1015 0.2857 – – –

BiMediX2 8B 0.3995 0.1209 0.2377 0.5041 0.2375 0.0000 0.0042 0.0000 0.0000 0.0965 0.0000 – – –

MedVLM-R1 2B 0.0412 0.1282 0.2787 0.4730 0.4125 0.0000 0.0006 0.0885 0.0888 0.1355 0.1857 – – –

MedGemma-IT 4B 0.6598 0.3443 0.3279 0.5139 0.3875 0.3098 0.2024 0.4360 0.2819 0.2310 0.2000 – – –

MedGemma-1.5-IT 4B 0.4665 0.1941 0.1885 0.5000 0.4125 0.4620 0.3090 0.2110 0.2014 0.1960 0.1857 – – –

QoQ-Med-VL 7B 0.7397 0.2491 0.2787 0.3467 0.4500 0.2826 0.2063 0.0900 0.0773 0.1440 0.2000 – – –

Lingshu 7B 0.7139 0.2711 0.4918 0.4943 0.4625 0.2000 0.1801 0.2660 0.2068 0.2075 0.2286 – – – **0.5000**

Hulu-Med 7B 0.5876 0.1832 0.3566 0.5000 0.0163 0.0168 0.2830 0.2307 0.2170 0.2571 – – –

ClinFusion 8B 0.4459 0.3553 0.2541 0.4566 0.4375 0.1739 0.1226 0.3835 0.2603 0.1940 0.2429 – – – *— Models* \> 10*B —*

MedDr 40B 0.4613 0.1319 0.2787 0.4443 0.6000 0.0652 0.0677 0.1340 0.1705 0.3555 0.1714 – – –

HuatuoGPT-V 34B 0.3299 0.2857 0.2787 0.4443 0.4750 0.0000 0.0000 0.0000 0.0000 0.1365 0.2714 – – –

MedGemma-IT 27B 0.7320 0.3407 0.2787 0.5057 0.4500 0.4402 0.2696 0.4280 0.2871 0.3245 0.2857 – – –

QoQ-Med-VL 32B 0.7500 0.2674 0.3197 0.4451 0.5000 0.0815 0.0892 0.2415 0.1917 0.2245 0.2000 – – –

Lingshu 32B 0.6727 0.2784 0.4918 0.5033 0.5250 0.2228 0.1559 0.2540 0.2016 0.2190 0.2429 0.8049 0.7160 0.1867

Hulu-Med 14B 0.6546 0.3956 0.4262 0.4074 0.4875 0.0054 0.0213 0.1475 0.1684 0.2150 0.2429 – – –

Hulu-Med 32B 0.7345 0.5385 0.3443 0.4738 0.4625 0.0163 0.0235 0.2330 0.1836 0.2065 0.2429 – – –

Hulu-Med 30B-A3B 0.7242 0.6960 0.2705 0.5082 0.5375 0.2337 0.1659 0.4290 0.2865 0.2710 0.4000 0.8024 0.8025 0.1900 **0.2467**

Hulu-Med 235B-A22B 0.6443 0.7436 0.2787 0.5197 0.5875 0.0435 0.0306 0.0520 0.0454 0.2795 0.3000 0.8878 0.8086

ClinFusion 32B 0.2990 0.4505 0.2787 0.5197 0.4625 0.3043 0.1969 0.2075 0.1994 0.2690 0.2429 0.8512 0.5679 0.1900 **0.6522** **0.4421**

LingSante-3.1-air-VL 124B-A5.5B 0.6366 0.6996 0.2951 0.4279 0.5875 0.4975 0.3090 0.2380 0.3286 – – – *Continued on next page*

*Table 8 continued*

## NPC Pneumonia Surg-Attention

**Lung-DP**

**Model** **Size** **Melanoma** **Fundus** **Ortho.** **Ear** **Intracr.** **EndoLoc** **Patient** **Slice** **ACC@.3** **mIoU** **ACC@.3** **mIoU** **Dx** **Prog**

**Medical understanding–generation models**

HealthGPT-M 3B 0.5464 0.1172 0.4590 0.5049 0.4375 0.0000 0.0000 0.0000 0.0000 0.1920 0.1714 – – –

HealthGPT-L 14B 0.7216 0.2198 0.4016 0.3615 0.4625 0.0000 0.0000 0.0000 0.0000 0.1925 0.1429 – – – **0.5000**

HealthGPT-XL 32B 0.5619 0.2418 0.5000 0.5375 0.0000 0.0000 0.0000 0.0000 0.2105 0.1571 – – –

UniMedVL 14B 0.7062 0.4139 0.4262 0.2459 0.3625 0.0326 0.0273 0.0165 0.0125 0.2100 0.3000 – – –

**Proprietary MLLMs**

GPT-4o – 0.3247 0.4286 0.4344 0.5057 0.5125 0.1196 0.0865 0.1570 0.1652 0.3230 0.2571 – – –

GPT-5.4 – 0.5979 0.5714 0.2787 0.4459 0.6000 0.4185 0.2678 0.5890 0.3506 0.1825 0.3714 – – – **0.7509** **0.5000**

GPT-6.2-Sol – 0.7526 0.4344 0.5779 0.6125 0.6304 0.4419 0.4225 0.2834 0.2300 – – – 0.1933 0.4066 0.2869 0.2828 0.6000 0.3043 0.1911 0.4325 0.2868 0.2230 0.2571 – – –

Gemini-2.5-Flash –

Claude-Sonnet-4 – 0.0129 0.1612 0.2787 0.3705 0.5125 0.1902 0.1475 0.4330 0.2829 0.1240 0.1857 – – – **0.6500**

Claude-Opus-4.6 – 0.7191 0.5568 0.2787 0.1902 0.5217 0.3386 0.5270 0.3185 0.1535 0.3429 – – –

**Sage-Med-Preview (Ours)** **0.6270** **0.7885** **0.4850** **0.4140** **0.8210**

Sage-Med-Preview 35B-A3B 0.7680 0.7070 0.4918 0.6125 0.6141 0.4418 0.4000 0.8537 0.1733

**Table 9.** Private medical report generation benchmarks. Subtables (a) Fundus, (b) Lung-Cancer, (c) Intraoral, and (d) PET/CT report the

results on fundus report generation from color fundus photography, lung CT report generation, report generation from intraoral photography,

and PET/CT report generation, respectively. **Bold**: best; underlined: second best within each subtable. –: unavailable.

## Model Size METEOR

**BLEU-1** **BLEU-2** **BLEU-3** **BLEU-4** **ROUGE-1** **ROUGE-2** **ROUGE-L** **RaTE**

## (a) Fundus: fundus reports

## General MLLMs

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.2221 0.3151 0.1620 0.1020 0.0659 0.3122 0.1100 0.2991 0.6792 0.2362 0.3379 0.1802 0.1123 0.0715 0.3360 0.1233 0.3221 0.6891

LLaVA-OneVision-1.5 8B

MiniCPM-V 2.6 8B 0.2336 0.3413 0.1749 0.1084 0.0693 0.3158 0.1082 0.3019 0.6767

Intern-S1-mini 8B 0.2614 0.2280 0.1140 0.0594 0.0307 0.3283 0.0987 0.3126 0.6932

InternVL3.5 8B 0.2569 0.3666 0.1942 0.1201 0.0765 0.3671 0.1261 0.3467 0.6885

Qwen3-VL-Instruct 4B 0.2892 0.3027 0.1586 0.0935 0.0577 0.3511 0.1103 0.3311 0.6865 0.3022 0.2979 0.1600 0.0949 0.0581 0.3632 0.1140 0.3433 0.6935

Qwen3-VL-Instruct 8B

Qwen3-VL-Thinking 8B 0.2386 0.1309 0.0669 0.0348 0.0181 0.3061 0.0848 0.2924 0.6870

Qwen3.5 4B 0.2705 0.1342 0.0746 0.0437 0.0255 0.2971 0.0846 0.2854 0.6932 0.2760 0.1317 0.0738 0.0432 0.0252 0.2950 0.0824 0.2840 0.6943

Qwen3.5 9B *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.1665 0.2620 0.1057 0.0468 0.0245 0.2475 0.0522 0.2351 0.6749

Llama 3.2-Vision 90B 0.1784 0.2818 0.1197 0.0548 0.0280 0.2687 0.0608 0.2519 0.6826 0.2619 0.3693 0.1883 0.1031 0.0587 0.3723 0.1289 0.3518 0.6935

Intern-S1 235B-A22B

Intern-S1-Pro 1T-A22B 0.2403 0.3531 0.1836 0.1031 0.0600 0.3564 0.1286 0.3396 0.6697

Intern-S2-Preview 35B-A3B 0.3165 0.3625 0.1983 0.1191 0.0731 0.3814 0.1288 0.3590 0.7008

InternVL3.5 14B 0.2574 0.3735 0.2004 0.1239 0.0787 0.3634 0.1277 0.3420 0.6923

InternVL3.5 38B 0.2605 0.3743 0.1974 0.1209 0.0767 0.3609 0.1236 0.3414 0.6944 0.2491 0.3600 0.1920 0.1189 0.0759 0.3472 0.1213 0.3271 0.6825

InternVL3.5 20B-A4B

InternVL3.5 30B-A3B 0.2491 0.3611 0.1893 0.1169 0.0743 0.3446 0.1207 0.3241 0.6911

Qwen3-VL-Instruct 32B 0.3142 0.2838 0.1536 0.0912 0.0559 0.3697 0.1168 0.3478 0.7006 0.2754 0.1796 0.0956 0.0538 0.0308 0.3259 0.0971 0.3112 0.6978

Qwen3-VL-Thinking 32B

Qwen3-VL-Instruct 30B-A3B 0.2916 0.2935 0.1562 0.0933 0.0577 0.3562 0.1151 0.3356 0.6965

Qwen3-VL-Thinking 30B-A3B 0.2582 0.1836 0.0949 0.0511 0.0277 0.3332 0.1009 0.3190 0.6931

Qwen3-VL-Instruct 235B-A22B 0.3218 0.3439 0.1892 0.1137 0.0698 0.3895 0.1276 0.3659 0.7004

Qwen3-VL-Thinking 235B-A22B 0.2674 0.2165 0.1121 0.0600 0.0320 0.3409 0.1024 0.3262 0.6936

Qwen3.5 35B-A3B 0.2691 0.3807 0.2037 0.1188 0.0696 0.3667 0.1209 0.3461 0.6838

Qwen3.8 27B 0.3012 0.3474 0.1885 0.1141 0.0705 0.3716 0.1271 0.3501 0.6909

Gemma-4-IT 31B 0.2623 0.3586 0.1976 0.1220 0.0764 0.3510 0.1263 0.3311 0.6666

**General understanding–generation models**

Janus-Pro 7B 0.2073 0.2796 0.1461 0.0937 0.0612 0.3105 0.1143 0.2986 0.6788

BAGEL 14B-A7B 0.2299 0.3342 0.1708 0.1059 0.0676 0.3110 0.1087 0.3000 0.6826

MMaDA-Base 8B 0.0233 0.0000 0.0000 0.0000 0.0000 0.1638 0.0708 0.1638 0.6745

Show-o2 7B 0.2216 0.3160 0.1649 0.1030 0.0661 0.3103 0.1133 0.3000 0.6754

Lumina-DiMOO 8B 0.0017 0.0000 0.0000 0.0000 0.0000 0.0095 0.0000 0.0095 –

InternVL-U 4B 0.2575 0.3506 0.1787 0.1094 0.0691 0.3258 0.1090 0.3075 0.6836

SenseNova-U1-MoT 8B 0.2388 0.2910 0.1388 0.0712 0.0330 0.3367 0.0959 0.3183 0.6774

Lance 3B 0.0707 0.0794 0.0312 0.0084 0.0028 0.1378 0.0301 0.1347 0.5248

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0123 0.0003 0.0001 0.0000 0.0000 0.0360 0.0025 0.0348 0.3162

LLaVA-Med 7B 0.0371 0.0001 0.0000 0.0000 0.0000 0.1383 0.0270 0.1339 0.4472

HuatuoGPT-V 7B 0.2206 0.3124 0.1662 0.1055 0.0681 0.3179 0.1194 0.3010 0.6851

GMAI-VL 7B 0.2210 0.3167 0.1674 0.1056 0.0680 0.3193 0.1122 0.3021 0.6651

BiMediX2 8B 0.1778 0.2132 0.1156 0.0770 0.0516 0.2929 0.1137 0.2818 0.6744

MedVLM-R1 2B 0.2035 0.2838 0.1474 0.0947 0.0621 0.2898 0.0995 0.2767 0.6546

MedGemma-IT 4B 0.2204 0.3120 0.1660 0.1035 0.0652 0.3233 0.1185 0.3070 0.6823

MedGemma-1.5-IT 4B 0.1983 0.2468 0.1332 0.0855 0.0557 0.3168 0.1215 0.3018 0.6921

QoQ-Med-VL 7B 0.2370 0.1972 0.0997 0.0596 0.0370 0.2911 0.0920 0.2772 0.6658

Lingshu 7B 0.2242 0.3099 0.1709 0.1085 0.0698 0.3229 0.0971 0.3043 0.6427

Hulu-Med 7B 0.2363 0.3380 0.1798 0.1141 0.0728 0.3496 0.1276 0.3358 0.7003

ClinFusion 8B 0.2272 0.2975 0.1689 0.1068 0.0692 0.3560 0.1355 0.3388 0.6953 *— Models* \> 10*B —*

MedDr 40B 0.1948 0.2574 0.1327 0.0863 0.0571 0.2807 0.0908 0.2724 0.6628

HuatuoGPT-V 34B 0.2154 0.2840 0.1533 0.0976 0.0635 0.3324 0.1243 0.3125 0.6922

MedGemma-IT 27B 0.2716 0.3389 0.1797 0.1070 0.0646 0.3491 0.1175 0.3326 0.6911

QoQ-Med-VL 32B 0.2154 0.2645 0.1345 0.0837 0.0538 0.2897 0.0912 0.2769 0.6551

Lingshu 32B 0.1888 0.2715 0.1384 0.0810 0.0494 0.3346 0.1176 0.3176 0.6752

Hulu-Med 14B 0.2049 0.2581 0.1454 0.0943 0.0614 0.3233 0.1319 0.3083 0.6812

Hulu-Med 32B 0.2173 0.2839 0.1590 0.1027 0.0665 0.3374 0.1327 0.3237 0.6944 0.2128 0.2751 0.1524 0.0975 0.0627 0.3332 0.1269 0.3187 0.6858

Hulu-Med 30B-A3B

Hulu-Med 235B-A22B 0.2408 0.3329 0.1826 0.1156 0.0740 0.3542 0.1319 0.3383 0.6993

ClinFusion 32B 0.2308 0.3154 0.1715 0.1077 0.0692 0.3540 0.1319 0.3361 0.6939 **0.3384**

LingSante-3.1-air-VL 124B-A5.5B 0.3314 0.1861 0.1115 0.0686 0.3857 0.1293 0.3624 0.7077

**Medical understanding–generation models**

HealthGPT-M 3B 0.1670 0.2631 0.1096 0.0530 0.0271 0.2817 0.0586 0.2657 0.6432

HealthGPT-L 14B 0.2307 0.3396 0.1730 0.1091 0.0705 0.3304 0.1151 0.3123 0.6889

HealthGPT-XL 32B 0.1682 0.2450 0.1222 0.0707 0.0426 0.2967 0.0897 0.2822 0.6298

UniMedVL 14B 0.1552 0.2095 0.1073 0.0624 0.0376 0.2815 0.0926 0.2688 0.6279

**Proprietary MLLMs**

GPT-4o – 0.2401 0.3448 0.1828 0.1145 0.0739 0.3456 0.1231 0.3278 0.6981 **0.4248** **0.2485** **0.1564** **0.0988** **0.4216** **0.3995** **0.7097**

GPT-5.4 – 0.3267 0.1518 **0.1524**

GPT-6.2-Sol – 0.2838 0.3948 0.2313 0.1455 0.0921 0.4114 0.3891 0.7031

Gemini-2.5-Flash – 0.2983 0.2876 0.1564 0.0934 0.0570 0.3442 0.1116 0.3271 0.6718

Claude-Sonnet-4 – 0.2753 0.3798 0.2064 0.1254 0.0780 0.3728 0.1235 0.3516 0.6862

Claude-Opus-4.6 – 0.3092 0.2981 0.1648 0.0976 0.0586 0.3673 0.1196 0.3481 0.6813

**Sage-Med-Preview (Ours)**

Sage-Med-Preview 35B-A3B 0.2244 0.2879 0.1625 0.1045 0.0678 0.3514 0.1379 0.3342 0.6889 *Continued on next page*

*Table 9 continued*

**Model** **Size** **METEOR** **BLEU-1** **BLEU-2** **BLEU-3** **BLEU-4** **ROUGE-1** **ROUGE-2** **ROUGE-L** **RaTE**

## (b) Lung-Cancer: CT reports

## General MLLMs

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.2380 0.2187 0.1103 0.0565 0.0316 0.3380 0.0834 0.2470 0.6038

LLaVA-OneVision-1.5 8B 0.1893 0.2299 0.1267 0.0688 0.0389 0.3733 0.1079 0.2300 0.6649 0.2362 0.1697 0.0884 0.0490 0.0295 0.3449 0.0879 0.2373 0.5346

MiniCPM-V 2.6 8B

Intern-S1-mini 8B 0.3038 0.1988 0.1124 0.0650 0.0385 0.3835 0.1061 0.2847 0.6610

InternVL3.5 8B 0.2398 0.2392 0.1303 0.0738 0.0449 0.3741 0.1031 0.2618 0.6123 0.2873 0.1911 0.1100 0.0641 0.0382 0.3872 0.1158 0.2725 0.6267

Qwen3-VL-Instruct 4B

Qwen3-VL-Instruct 8B 0.2976 0.1806 0.1053 0.0629 0.0393 0.3830 0.1108 0.2706 0.6709

Qwen3-VL-Thinking 8B 0.2254 0.0668 0.0419 0.0255 0.0156 0.1731 0.0407 0.1398 0.3450 0.0439 0.0134 0.0082 0.0048 0.0029 0.0604 0.0144 0.0480 0.1282

Qwen3.5 4B

Qwen3.5 9B 0.1969 0.0684 0.0422 0.0256 0.0159 0.2609 0.0673 0.2050 0.4780 *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.1070 0.1036 0.0486 0.0243 0.0138 0.1594 0.0357 0.1062 0.3444

Llama 3.2-Vision 90B 0.0023 0.0022 0.0004 0.0002 0.0001 0.0076 0.0004 0.0064 0.3081 0.0222 0.0230 0.0065 0.0027 0.0013 0.0353 0.0055 0.0297 0.2759

Intern-S1 235B-A22B

Intern-S1-Pro 1T-A22B 0.1616 0.1691 0.0827 0.0351 0.0186 0.2691 0.0585 0.1742 0.5631

Intern-S2-Preview 35B-A3B 0.1729 0.1735 0.1044 0.0636 0.0394 0.3099 0.1097 0.2261 0.6850

InternVL3.5 14B 0.1198 0.0939 0.0485 0.0234 0.0109 0.2939 0.0703 0.2024 0.5498 0.2833 0.2282 0.1278 0.0714 0.0414 0.3944 0.1139 0.2979 0.6689

InternVL3.5 38B

InternVL3.5 20B-A4B 0.2474 0.2061 0.1122 0.0602 0.0340 0.3594 0.0986 0.2666 0.6039

InternVL3.5 30B-A3B 0.0610 0.0192 0.0108 0.0063 0.0035 0.2100 0.0429 0.1457 0.6779 0.3205 0.1574 0.0960 0.0587 0.0367 0.3788 0.1110 0.2805 0.6425

Qwen3-VL-Instruct 32B

Qwen3-VL-Thinking 32B 0.2644 0.0907 0.0570 0.0356 0.0224 0.2162 0.0543 0.1680 0.3970

Qwen3-VL-Instruct 30B-A3B 0.3041 0.2759 0.1649 0.1005 0.0635 0.4107 0.1356 0.2692 0.6513 0.2388 0.0825 0.0491 0.0297 0.0182 0.2025 0.0477 0.1554 0.3720

Qwen3-VL-Thinking 30B-A3B

Qwen3-VL-Instruct 235B-A22B 0.3087 0.1853 0.1081 0.0636 0.0391 0.3900 0.1126 0.2755 0.6436

Qwen3-VL-Thinking 235B-A22B 0.0730 0.0255 0.0166 0.0107 0.0070 0.0892 0.0241 0.0696 0.1843

Qwen3.5 35B-A3B 0.3097 0.2161 0.1268 0.0753 0.0464 0.3895 0.1172 0.2824 0.6411

Qwen3.8 27B 0.3201 0.2480 0.1472 0.0907 0.0581 0.4140 0.1291 0.3031 0.6574

Gemma-4-IT 31B 0.3077 0.1976 0.1122 0.0640 0.0381 0.3769 0.1024 0.2570 0.6478

**General understanding–generation models**

Janus-Pro 7B 0.0002 0.0001 0.0000 0.0000 0.0000 0.0028 0.0000 0.0028 0.4968

BAGEL 14B-A7B 0.2283 0.2381 0.1296 0.0753 0.0462 0.3552 0.1103 0.2760 0.4998

MMaDA-Base 8B 0.0005 0.0000 0.0000 0.0000 0.0000 0.0035 0.0000 0.0035 0.4000

Show-o2 7B 0.0120 0.0077 0.0027 0.0011 0.0006 0.0269 0.0065 0.0203 0.2392

Lumina-DiMOO 8B 0.0003 0.0000 0.0000 0.0000 0.0000 0.0023 0.0000 0.0023 0.5000 0.1566 0.1107 0.0548 0.0279 0.0151 0.0995 0.0251 0.0600 0.1950

InternVL-U 4B

SenseNova-U1-MoT 8B 0.0165 0.0138 0.0078 0.0045 0.0026 0.0216 0.0060 0.0165 0.0397

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0000 0.0000 0.0000 0.0000 0.0000 0.0002 0.0000 0.0002 0.1722

LLaVA-Med 7B 0.0002 0.0000 0.0000 0.0000 0.0000 0.0014 0.0000 0.0014 0.0809

HuatuoGPT-V 7B 0.2078 0.2744 0.1400 0.0751 0.0428 0.3411 0.0860 0.2200 0.6813

GMAI-VL 7B 0.1724 0.2115 0.1119 0.0609 0.0344 0.3326 0.0899 0.2099 0.6944

BiMediX2 8B 0.0010 0.0002 0.0000 0.0000 0.0000 0.0056 0.0001 0.0055 0.2606

MedVLM-R1 2B 0.1741 0.1889 0.0828 0.0392 0.0212 0.2906 0.0558 0.2023 0.6151

MedGemma-IT 4B 0.2049 0.1511 0.0724 0.0355 0.0199 0.2493 0.0536 0.1398 0.5234

MedGemma-1.5-IT 4B 0.0263 0.0170 0.0078 0.0034 0.0018 0.0492 0.0085 0.0331 0.2521

QoQ-Med-VL 7B 0.2165 0.1549 0.0810 0.0423 0.0223 0.3098 0.0740 0.2148 0.5956

Lingshu 7B 0.2079 0.2602 0.1331 0.0659 0.0300 0.3460 0.0873 0.2490 0.7064

Hulu-Med 7B 0.2153 0.2831 0.1527 0.0828 0.0468 0.3702 0.1048 0.2664 0.6919

ClinFusion 8B 0.2077 0.2077 0.1298 0.0818 0.0519 0.4114 0.1482 0.2848 0.5411 *— Models* \> 10*B —*

MedDr 40B 0.1264 0.1049 0.0501 0.0258 0.0141 0.2309 0.0598 0.1630 0.4789

HuatuoGPT-V 34B 0.2506 0.2984 0.1541 0.0802 0.0426 0.3635 0.0971 0.2531 0.5845

MedGemma-IT 27B 0.2903 0.1732 0.0985 0.0560 0.0339 0.3562 0.0975 0.2302 0.6589

QoQ-Med-VL 32B 0.2339 0.1409 0.0720 0.0356 0.0192 0.3352 0.0706 0.2303 0.6907

Lingshu 32B 0.2196 0.2527 0.1409 0.0744 0.0370 0.3472 0.1023 0.2215 0.6620

Hulu-Med 14B 0.2165 0.2590 0.1403 0.0789 0.0442 0.3598 0.1043 0.2510 0.6357

Hulu-Med 32B 0.0006 0.0004 0.0000 0.0000 0.0000 0.0029 0.0000 0.0028 0.2499

Hulu-Med 30B-A3B 0.0966 0.0996 0.0602 0.0366 0.0206 0.1871 0.0664 0.1298 0.3164

Hulu-Med 235B-A22B 0.1756 0.1844 0.1095 0.0620 0.0343 0.3573 0.1147 0.2317 0.6613 **0.1552** **0.3374**

ClinFusion 32B 0.2719 0.2536 0.1564 0.0982 0.0636 0.4256 0.6127 **0.3345**

LingSante-3.1-air-VL 124B-A5.5B 0.2509 0.1459 0.0858 0.0516 0.4181 0.1276 0.2868 0.6728

**Medical understanding–generation models**

HealthGPT-M 3B 0.1625 0.2051 0.0885 0.0252 0.0095 0.2664 0.0500 0.1717 0.6506

HealthGPT-L 14B 0.1481 0.1738 0.0882 0.0483 0.0281 0.3067 0.0746 0.1925 0.6893 **0.7131**

HealthGPT-XL 32B 0.1975 0.2611 0.1431 0.0831 0.0520 0.3495 0.0979 0.2350

UniMedVL 14B 0.0070 0.0081 0.0000 0.0000 0.0000 0.0145 0.0000 0.0144 0.2456

**Proprietary MLLMs**

GPT-4o – 0.2967 0.2127 0.1184 0.0671 0.0397 0.4108 0.1136 0.3013 0.6480

GPT-5.4 – 0.3245 0.2821 0.1655 0.0983 0.0602 0.4312 0.1347 0.3159 0.6432 **0.3402** **0.2055** **0.1255** **0.0763** **0.4388**

GPT-6.2-Sol – 0.3081 0.1442 0.2819 0.5880

Gemini-2.5-Flash – 0.3203 0.2355 0.1380 0.0807 0.0491 0.4156 0.1254 0.2854 0.6717

Claude-Sonnet-4 – 0.2822 0.2553 0.1445 0.0800 0.0470 0.4044 0.1163 0.3045 0.5668

Claude-Opus-4.6 – 0.3089 0.2354 0.1345 0.0756 0.0416 0.4108 0.1166 0.2982 0.5856

**Sage-Med-Preview (Ours)**

Sage-Med-Preview 35B-A3B 0.0938 0.0680 0.0452 0.0305 0.0204 0.3490 0.1381 0.2373 0.6652 *Continued on next page*

*Table 9 continued*

**Model** **Size** **METEOR** **BLEU-1** **BLEU-2** **BLEU-3** **BLEU-4** **ROUGE-1** **ROUGE-2** **ROUGE-L** **RaTE**

## (c) Intraoral: intraoral photograph reports

## General MLLMs

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.2148 0.2877 0.1242 0.0167 0.0054 0.2733 0.0525 0.2317 0.5121

LLaVA-OneVision-1.5 8B 0.1548 0.2274 0.0877 0.0061 0.0013 0.2296 0.0352 0.2009 0.4815 0.1831 0.0871 0.0383 0.0069 0.0005 0.2228 0.0365 0.2044 0.4973

MiniCPM-V 2.6 8B

Intern-S1-mini 8B 0.1482 0.0784 0.0208 0.0013 0.0000 0.1277 0.0133 0.1237 0.4620

InternVL3.5 8B 0.1557 0.1362 0.0293 0.0003 0.0002 0.1579 0.0125 0.1357 0.4706 0.2144 0.0958 0.0463 0.0145 0.0038 0.2007 0.0415 0.1858 0.5167

Qwen3-VL-Instruct 4B

Qwen3-VL-Instruct 8B 0.2058 0.0897 0.0462 0.0110 0.0020 0.1766 0.0380 0.1682 0.5121

Qwen3-VL-Thinking 8B 0.0838 0.0191 0.0087 0.0027 0.0003 0.0861 0.0099 0.0827 0.5105 0.0862 0.0200 0.0112 0.0058 0.0013 0.1359 0.0232 0.1315 0.5537

Qwen3.5 4B

Qwen3.5 9B 0.0792 0.0174 0.0100 0.0052 0.0010 0.1379 0.0252 0.1329 0.5647 *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.1655 0.0941 0.0359 0.0018 0.0000 0.2138 0.0287 0.1976 0.4916

Llama 3.2-Vision 90B 0.0562 0.0349 0.0146 0.0037 0.0000 0.0897 0.0128 0.0822 0.4156 0.1583 0.0915 0.0295 0.0016 0.0000 0.1416 0.0172 0.1344 0.4714

Intern-S1 235B-A22B

Intern-S1-Pro 1T-A22B 0.1818 0.1387 0.0442 0.0046 0.0018 0.1876 0.0225 0.1610 0.4781

Intern-S2-Preview 35B-A3B 0.1024 0.1379 0.0613 0.0175 0.0078 0.2164 0.0447 0.1809 0.5263

InternVL3.5 14B 0.2122 0.1430 0.0641 0.0098 0.0049 0.2289 0.0509 0.2044 0.5022 0.2128 0.1809 0.0966 0.0445 0.0174 0.2991 0.0850 0.2824 0.5417

InternVL3.5 38B

InternVL3.5 20B-A4B 0.2214 0.1765 0.0815 0.0268 0.0048 0.2745 0.0618 0.2548 0.5065

InternVL3.5 30B-A3B 0.2262 0.1838 0.0763 0.0111 0.0068 0.2424 0.0476 0.2165 0.4955 0.1698 0.0574 0.0282 0.0091 0.0011 0.1278 0.0240 0.1196 0.5204

Qwen3-VL-Instruct 32B

Qwen3-VL-Thinking 32B 0.1153 0.0299 0.0145 0.0067 0.0011 0.1071 0.0160 0.1027 0.5347

Qwen3-VL-Instruct 30B-A3B 0.2038 0.0849 0.0454 0.0195 0.0041 0.1767 0.0465 0.1640 0.5272 0.1042 0.0258 0.0121 0.0055 0.0009 0.1044 0.0141 0.1016 0.5388

Qwen3-VL-Thinking 30B-A3B

Qwen3-VL-Instruct 235B-A22B 0.1792 0.0612 0.0300 0.0063 0.0016 0.1618 0.0273 0.1525 0.5435

Qwen3-VL-Thinking 235B-A22B 0.1142 0.0306 0.0131 0.0042 0.0005 0.1037 0.0116 0.0983 0.5344

Qwen3.5 35B-A3B 0.2632 0.1461 0.0763 0.0265 0.0111 0.2437 0.0662 0.2198 0.5332

Qwen3.8 27B 0.2046 0.0727 0.0382 0.0142 0.0032 0.1615 0.0357 0.1505 0.5302

Gemma-4-IT 31B 0.2083 0.1146 0.0436 0.0065 0.0020 0.1864 0.0287 0.1654 0.5041

**General understanding–generation models**

Janus-Pro 7B 0.1724 0.1236 0.0375 0.0032 0.0009 0.1940 0.0219 0.1716 0.4946

BAGEL 14B-A7B 0.1295 0.1123 0.0404 0.0000 0.0000 0.2446 0.0409 0.2003 0.4453

MMaDA-Base 8B 0.1029 0.0258 0.0066 0.0000 0.0000 0.2167 0.0245 0.1765 0.4596

Show-o2 7B 0.1736 0.2480 0.0751 0.0027 0.0000 0.2205 0.0129 0.1893 0.4734

Lumina-DiMOO 8B 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.5000 0.1444 0.1191 0.0507 0.0065 0.0035 0.2038 0.0418 0.1685 0.4790

InternVL-U 4B

SenseNova-U1-MoT 8B 0.1905 0.0840 0.0404 0.0145 0.0027 0.1722 0.0336 0.1572 0.4980

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0117 0.0019 0.0002 0.0001 0.0000 0.0346 0.0041 0.0336 0.2469

LLaVA-Med 7B 0.0710 0.0674 0.0233 0.0021 0.0000 0.1423 0.0185 0.1346 0.4070

HuatuoGPT-V 7B 0.2624 0.2248 0.1123 0.0258 0.0060 0.2852 0.0728 0.2623 0.5678 **0.2869**

GMAI-VL 7B 0.1606 0.1360 0.0703 0.0265 0.0098 0.3005 0.0777 0.5312

BiMediX2 8B 0.2262 0.2284 0.0952 0.0122 0.0068 0.3160 0.0557 0.2745 0.5211

MedVLM-R1 2B 0.1662 0.2147 0.0805 0.0217 0.0000 0.2496 0.0360 0.2251 0.4881

MedGemma-IT 4B 0.1702 0.1118 0.0393 0.0100 0.0015 0.1668 0.0194 0.1466 0.4724

MedGemma-1.5-IT 4B 0.1772 0.0961 0.0388 0.0062 0.0017 0.1546 0.0215 0.1437 0.4989

QoQ-Med-VL 7B 0.1568 0.0620 0.0262 0.0027 0.0015 0.1512 0.0199 0.1410 0.4781

Lingshu 7B 0.2502 0.1963 0.0992 0.0366 0.0088 0.2632 0.0626 0.2451 0.5514 **0.2868**

Hulu-Med 7B 0.1829 0.1003 0.0340 0.0167 0.2948 0.0861 0.2704 0.5721

ClinFusion 8B 0.2422 0.2077 0.1048 0.0362 0.0083 0.2845 0.0732 0.2603 0.5455 *— Models* \> 10*B —*

MedDr 40B 0.0942 0.0328 0.0123 0.0004 0.0000 0.2228 0.0331 0.1899 0.4823 **0.0614** **0.0256** **0.0892** **0.5727**

HuatuoGPT-V 34B 0.2715 0.2072 0.1200 0.2847 0.2649

MedGemma-IT 27B 0.1988 0.1001 0.0459 0.0131 0.0015 0.1764 0.0332 0.1604 0.5245

QoQ-Med-VL 32B 0.1171 0.0427 0.0124 0.0009 0.0005 0.1663 0.0156 0.1547 0.4707

Lingshu 32B 0.2502 0.1928 0.0944 0.0238 0.0058 0.2486 0.0598 0.2268 0.5482

Hulu-Med 14B 0.2484 0.2177 0.0989 0.0221 0.0086 0.2698 0.0574 0.2446 0.5515

Hulu-Med 32B 0.2629 0.1960 0.0956 0.0292 0.0140 0.2798 0.0678 0.2555 0.5376

Hulu-Med 30B-A3B 0.2075 0.1464 0.0630 0.0150 0.0060 0.2645 0.0514 0.2375 0.5417

Hulu-Med 235B-A22B 0.2523 0.2297 0.1098 0.0343 0.0127 0.2749 0.0623 0.2549 0.5259

ClinFusion 32B 0.2544 0.2511 0.1224 0.0394 0.0155 0.3045 0.0722 0.2695 0.5447

LingSante-3.1-air-VL 124B-A5.5B 0.2164 0.1043 0.0424 0.0047 0.0009 0.1745 0.0295 0.1536 0.5196

**Medical understanding–generation models**

HealthGPT-M 3B 0.2046 0.2726 0.0967 0.0076 0.0019 0.2585 0.0325 0.2156 0.5160 **0.3339**

HealthGPT-L 14B 0.2288 0.2761 0.1130 0.0235 0.0098 0.0504 0.2854 0.5360 **0.3080** **0.1469**

HealthGPT-XL 32B 0.2393 0.0374 0.0241 0.2929 0.0728 0.2713 0.5195

UniMedVL 14B 0.1410 0.1469 0.0549 0.0168 0.0057 0.2417 0.0373 0.2069 0.5053

**Proprietary MLLMs**

GPT-4o – 0.2114 0.1058 0.0429 0.0062 0.0025 0.2103 0.0324 0.1912 0.5203

GPT-5.4 – 0.1888 0.1387 0.0397 0.0059 0.0007 0.1831 0.0195 0.1467 0.5336

GPT-6.2-Sol – 0.2567 0.2547 0.1261 0.0531 0.0175 0.2849 0.0697 0.2520 0.5310

Gemini-2.5-Flash – 0.2214 0.0878 0.0378 0.0089 0.0037 0.1773 0.0300 0.1686 0.5192

Claude-Sonnet-4 – 0.1926 0.1143 0.0463 0.0059 0.0006 0.1761 0.0323 0.1394 0.5405

Claude-Opus-4.6 – 0.2211 0.1107 0.0502 0.0099 0.0012 0.2009 0.0382 0.1606 0.5130

**Sage-Med-Preview (Ours)**

Sage-Med-Preview 35B-A3B 0.2264 0.1786 0.0947 0.0383 0.0161 0.3221 0.0825 0.2859 0.5415 *Continued on next page*

*Table 9 continued*

**Model** **Size** **METEOR** **BLEU-1** **BLEU-2** **BLEU-3** **BLEU-4** **ROUGE-1** **ROUGE-2** **ROUGE-L** **RaTE**

## (d) PET/CT: PET/CT reports

## General MLLMs

*— Models* \< 10*B —*

LLaVA-OneVision 7B 0.1506 0.2331 0.1145 0.0623 0.0355 0.3121 0.0526 0.2534 0.6252

LLaVA-OneVision-1.5 8B 0.0659 0.0522 0.0209 0.0079 0.0005 0.2326 0.0329 0.1605 0.6099 0.1385 0.1959 0.0702 0.0245 0.0049 0.2771 0.0284 0.2240 0.5496

MiniCPM-V 2.6 8B

Intern-S1-mini 8B 0.0121 0.0197 0.0093 0.0000 0.0000 0.0215 0.0000 0.0215 0.2512

InternVL3.5 8B 0.1501 0.2324 0.1055 0.0531 0.0241 0.3419 0.0657 0.2745 0.6396 0.2076 0.2625 0.1209 0.0573 0.0247 0.3791 0.0794 0.3095 0.6441

Qwen3-VL-Instruct 4B

Qwen3-VL-Instruct 8B 0.2193 0.2470 0.1145 0.0540 0.0257 0.3955 0.0786 0.3197 0.6319

Qwen3-VL-Thinking 8B 0.2456 0.1358 0.0666 0.0330 0.0168 0.2349 0.0439 0.1966 0.4060 0.1255 0.0726 0.0383 0.0216 0.0126 0.1819 0.0401 0.1464 0.3087

Qwen3.5 4B

Qwen3.5 9B 0.1278 0.0734 0.0400 0.0235 0.0144 0.1874 0.0412 0.1504 0.3224 *— Models* \> 10*B —*

Llama 3.2-Vision 11B 0.0281 0.0300 0.0098 0.0039 0.0016 0.0688 0.0088 0.0547 0.3444

Llama 3.2-Vision 90B 0.0012 0.0019 0.0000 0.0000 0.0000 0.0095 0.0000 0.0095 0.1983 0.0193 0.0224 0.0115 0.0044 0.0024 0.0412 0.0052 0.0374 0.2708

Intern-S1 235B-A22B

Intern-S1-Pro 1T-A22B 0.0909 0.1158 0.0533 0.0243 0.0117 0.2443 0.0354 0.1869 0.5293

Intern-S2-Preview 35B-A3B 0.1808 0.2404 0.1352 0.0829 0.0532 0.3768 0.0932 0.2967 0.6708

InternVL3.5 14B 0.1284 0.1837 0.0776 0.0324 0.0089 0.3104 0.0540 0.2437 0.6587 0.1189 0.1376 0.0679 0.0388 0.0219 0.3026 0.0613 0.2363 0.6453

InternVL3.5 38B

InternVL3.5 20B-A4B 0.1289 0.2048 0.0932 0.0457 0.0192 0.3042 0.0542 0.2660 0.7037

InternVL3.5 30B-A3B 0.0942 0.1120 0.0593 0.0342 0.0180 0.2746 0.0597 0.2087 0.5930 **0.2847** 0.2648 0.1451 0.0847 0.0519 0.4376 0.1099 0.3547 0.6701

Qwen3-VL-Instruct 32B

Qwen3-VL-Thinking 32B 0.2429 0.1626 0.0797 0.0402 0.0206 0.3227 0.0618 0.2702 0.5626

Qwen3-VL-Instruct 30B-A3B 0.1586 0.2376 0.1088 0.0512 0.0188 0.3559 0.0753 0.2368 0.6320 0.2273 0.1674 0.0757 0.0345 0.0136 0.2885 0.0507 0.2321 0.5247

Qwen3-VL-Thinking 30B-A3B

Qwen3-VL-Instruct 235B-A22B 0.2445 0.2775 0.1483 0.0840 0.0499 0.4286 0.1079 0.3461 0.6415

Qwen3-VL-Thinking 235B-A22B 0.2384 0.1740 0.0959 0.0553 0.0339 0.3467 0.0822 0.2927 0.5600

Qwen3.5 35B-A3B 0.2357 0.2940 0.1598 0.0942 0.0577 0.4263 0.1069 0.3289 0.6628

Qwen3.8 27B 0.2421 0.3199 0.1790 0.1076 0.0667 0.4431 0.1183 0.3371 0.6025

Gemma-4-IT 31B 0.2302 0.2676 0.1307 0.0684 0.0314 0.3998 0.0826 0.3029 0.6319

**General understanding–generation models**

Janus-Pro 7B 0.0067 0.0046 0.0001 0.0000 0.0000 0.0044 0.0000 0.0044 0.4850

BAGEL 14B-A7B 0.1699 0.2283 0.1321 0.0757 0.0448 0.3162 0.0803 0.2775 0.5793

MMaDA-Base 8B 0.0000 0.0000 0.0000 0.0000 0.0000 0.0004 0.0000 0.0004 0.4337

Show-o2 7B 0.0160 0.0223 0.0046 0.0022 0.0012 0.0235 0.0039 0.0204 0.2565

Lumina-DiMOO 8B 0.0001 0.0000 0.0000 0.0000 0.0000 0.0003 0.0000 0.0003 0.5000 0.1184 0.1180 0.0515 0.0223 0.0092 0.0898 0.0141 0.0680 0.2204

InternVL-U 4B

SenseNova-U1-MoT 8B 0.0051 0.0073 0.0035 0.0017 0.0008 0.0102 0.0024 0.0082 0.0189

**Medical MLLMs**

*— Models* \< 10*B —*

BiomedGPT 0.182B 0.0001 0.0000 0.0000 0.0000 0.0000 0.0008 0.0000 0.0008 0.1666

LLaVA-Med 7B 0.0003 0.0000 0.0000 0.0000 0.0000 0.0015 0.0000 0.0015 0.0748

HuatuoGPT-V 7B 0.0728 0.0728 0.0263 0.0094 0.0013 0.2202 0.0295 0.1516 0.5600

GMAI-VL 7B 0.0592 0.0339 0.0126 0.0048 0.0005 0.2198 0.0280 0.1566 0.6419

BiMediX2 8B 0.0023 0.0000 0.0000 0.0000 0.0000 0.0050 0.0000 0.0050 0.2082

MedVLM-R1 2B 0.1414 0.2091 0.0957 0.0405 0.0154 0.2929 0.0524 0.2465 0.6098

MedGemma-IT 4B 0.1505 0.1935 0.0777 0.0299 0.0086 0.0403 0.0050 0.0269 0.0904

MedGemma-1.5-IT 4B 0.0165 0.0132 0.0065 0.0030 0.0015 0.0223 0.0033 0.0183 0.1562

QoQ-Med-VL 7B 0.1598 0.2205 0.0974 0.0426 0.0184 0.2871 0.0531 0.2307 0.6241

Lingshu 7B 0.0881 0.0984 0.0429 0.0163 0.0050 0.2808 0.0445 0.2265 0.6419

Hulu-Med 7B 0.1037 0.1184 0.0510 0.0235 0.0090 0.2785 0.0465 0.2196 0.7022

ClinFusion 8B 0.1116 0.1155 0.0590 0.0303 0.0138 0.3360 0.0769 0.2713 0.3563 *— Models* \> 10*B —*

MedDr 40B 0.0522 0.0622 0.0314 0.0149 0.0077 0.0351 0.0080 0.0294 0.1212

HuatuoGPT-V 34B 0.1002 0.0941 0.0440 0.0191 0.0073 0.2816 0.0574 0.2212 0.6514

MedGemma-IT 27B 0.2147 0.2190 0.1022 0.0507 0.0248 0.2528 0.0460 0.1958 0.4613 **0.7084**

QoQ-Med-VL 32B 0.2157 0.2407 0.1136 0.0542 0.0280 0.3424 0.0630 0.2827

Lingshu 32B 0.1611 0.2266 0.1289 0.0789 0.0486 0.3645 0.0982 0.2932 0.6504

Hulu-Med 14B 0.1165 0.1144 0.0603 0.0333 0.0195 0.3139 0.0740 0.2432 0.6640

Hulu-Med 32B 0.1027 0.0965 0.0439 0.0194 0.0049 0.2904 0.0494 0.2269 0.6831

Hulu-Med 30B-A3B 0.0822 0.0561 0.0287 0.0152 0.0074 0.2740 0.0538 0.2000 0.6906

Hulu-Med 235B-A22B 0.0907 0.0780 0.0342 0.0143 0.0037 0.2761 0.0443 0.2106 0.6449

ClinFusion 32B 0.1589 0.1962 0.1050 0.0565 0.0304 0.3574 0.0903 0.2914 0.5376 **0.3624** **0.2121** **0.0809** **0.4788** **0.3626**

LingSante-3.1-air-VL 124B-A5.5B 0.2676 0.1308 0.1362 0.6744

**Medical understanding–generation models**

HealthGPT-M 3B 0.0801 0.0965 0.0371 0.0102 0.0011 0.2327 0.0225 0.1814 0.6214

HealthGPT-L 14B 0.0627 0.0255 0.0109 0.0042 0.0013 0.2498 0.0399 0.1803 0.6820

HealthGPT-XL 32B 0.0719 0.0425 0.0199 0.0081 0.0031 0.2686 0.0470 0.2045 0.6321

UniMedVL 14B 0.0086 0.0040 0.0013 0.0001 0.0000 0.0175 0.0004 0.0170 0.2542

**Proprietary MLLMs**

GPT-4o – 0.1274 0.1950 0.0926 0.0479 0.0237 0.3370 0.0599 0.2565 0.6462 **0.2121** **0.1318** **0.1466**

GPT-5.4 – 0.2762 0.3575 0.0799 0.4506 0.3450 0.6544

GPT-6.2-Sol – 0.2012 0.3074 0.1642 0.0963 0.0502 0.4163 0.1038 0.2902 0.6438

Gemini-2.5-Flash – 0.2605 0.2823 0.1475 0.0833 0.0452 0.3205 0.0838 0.2548 0.4678

Claude-Sonnet-4 – 0.1576 0.2159 0.1278 0.0757 0.0475 0.3747 0.0939 0.3009 0.6062

Claude-Opus-4.6 – 0.2551 0.3353 0.1895 0.1149 0.0684 0.4382 0.1246 0.3096 0.5727

**Sage-Med-Preview (Ours)**

Sage-Med-Preview 35B-A3B 0.1959 0.2274 0.1514 0.1073 0.0788 0.3860 0.1366 0.2929 0.6690

## Appendix

**S1** **Medical Training Data Construction and Curation**

**S1.1** **Data Sources, Inventory and Accounting**

We assembled medical training records from more than 200 public datasets, over 120 million biomedical literature

records and more than 100 private resources. These resources included image–text collections, question-answering

datasets, textbooks, journal articles, medical documents and specialty imaging collections. MedTrinity-25M and

PubMedQA illustrate the public multimodal and question-answering resources included in the collection \[104, 105\].

Source counts describe the underlying collections and documents. For resources redistributed through aggregate

datasets, the upstream source and the derived record were distinguished when organizing provenance.

A candidate record was a training item indexed by its intended stage family: pretraining (PT), supervised fine-tuning

(SFT) or reinforcement learning (RL). A record could contain one or more images, text alone, or a task with a

reference target. One source item could support several tasks or be considered for more than one stage. The

candidate collection comprised approximately 322.7 million records, including 233.8 million multimodal and

88.9 million text-only records (Fig. 3b; Table S1). The public/private provenance shares shown in Fig. 3b were

91.2%/8.8% for PT and 55.7%/44.3% for SFT. Provenance and multimodal/text-only composition describe different

attributes of the same stage-family inventories.

**Table S1.** Candidate inventories and filtered data pools. Record counts are in millions (M); token volumes are in billions

(B). Candidate counts describe the stage-indexed inventory in Fig. 3b. Retained-pool record counts are illustrative estimates,

consistent with Fig. 3c. Token volumes refer to the filtered pools rather than cumulative training exposure. The total row sums

candidate records across stage families and is not a globally deduplicated corpus size.

## Family Candidates Multimodal

## Text only Retained Tokens (B)

≈93.8

PT 232.8 218.9 13.9 ≈69.6

SFT 87.4 12.9 74.5 ≈0.3

RL 2.5 2.0 0.5 1.3

**Candidate total** **322.7** **233.8** **88.9** — —

We distinguished assembled candidates, records retained in a curated pool and records selected for a training recipe.

The intermediate and final retained-pool counts in Fig. 3c are illustrative estimates of the three curation streams

(Table S2). The stages include exclusion, revision, verification and routing; removal from one stream therefore

need not imply that the underlying source is unusable for every training purpose. Actual training allocations are

reported separately in Supplementary Section S1.7. Record counts and token volumes are complementary measures

of corpus size and should not be interpreted as optimizer steps or repeated training exposures.

**Table S2.** Illustrative record counts along the six-stage curation pathways. All values are in millions and follow Fig. 3c. S1–S6

denote the ordered operations within each family, not a shared filtering algorithm. Their definitions are given in Tables S4, S5

and S6. S6 gives the final retained-pool estimate.

**Family** **Input** **S1** **S2** **S3** **S4** **S5** **S6**

PT 232.8 227.8 108.2 103.2 98.2 94.2 93.8

SFT 87.4 84.0 80.4 76.2 72.8 71.2 69.6

RL 2.5 2.4 2.1 1.7 1.2 0.8 0.3

**S1.2** **Source-aware Extraction and Evidence Organization**

Processing followed two routes according to source structure: document extraction and dataset integration (Fig. 3a).

For PDF documents, MinerU recovered text and figures \[39\]. Recovered figures were linked to their original

legends, available in-text figure references and relevant surrounding passages. For compound figures, panel-specific

associations were retained when panel identifiers and contextual references could be recovered. Existing datasets

instead underwent media and schema normalization while preserving their original supervision and available source

context. The retained evidence depended on the source type, as summarized in Table S3.

**Table S3.** Source-dependent processing and evidence preservation. Document extraction and dataset integration converged on

source-linked records. Fields were retained when available; a missing document legend or spatial annotation was not replaced

by an assumed reference.

## Input Processing operation

PDF documents Extract text and figures; associate figures with legends, in-text references and related passages; resolve panel associations where supported.

Multimodal datasets Validate media references and image–text pairings; normalize record fields and metadata; retain original annotations.

## Preserved evidence

Source anchor, recovered figure, original legend,

linked passages and available panel identifiers.

Visual inputs, accompanying descriptions or

responses, task targets, localization annotations

and source context.

Text and task datasets Normalize questions, responses and task fields; Task prompt, original answer or reference target, preserve references and supervision targets. supporting text and available source links.

Source-linked evidence supported three operations: retaining usable supervision, refining deficient descriptions

or responses, and synthesizing additional tasks supported by the source material. Original evidence and revised

targets served different roles: the source legend, annotation or passage supported verification, whereas a generated

description or answer remained a candidate training target. Refinement and synthesis therefore preserved the link

to the underlying evidence rather than treating model-generated text as an independent reference.

The resulting supervision comprised four groups: image descriptions, question answering and reasoning, report

generation, and visual grounding. Descriptions summarized supported visual content; question-answering and

reasoning tasks required a reference answer grounded in the available evidence. Reports preserved available section

structure, including clinical history, findings and impression, without requiring every source to contain all sections.

Grounding required an applicable spatial annotation or localization reference; the mention of an organ in a caption

alone was insufficient to define a bounding box or mask. Modality, anatomical and medical-concept metadata were

retained where available for subsequent selection and coverage analysis.

**S1.3** **Pretraining Data Curation**

The PT pathway emphasized medical relevance, reliable image–text associations and interpretable visual content.

Its six operations are defined in Table S4 and correspond to the PT row of Fig. 3c. Text-only records underwent the

applicable usability, relevance and textual deduplication checks and bypassed image-dependent assessments. The

pathway retained an estimated 93.8 million records from 232.8 million candidates.

**Table S4.** Six-stage pretraining curation. Usability screening establishes whether a record can be processed; the final image-quality

assessment determines whether visual degradation compromises interpretation. Caption revision is selective and is followed by renewed

verification.

## Stage Operation

## Assessment and disposition

S1 Visual/text usability Check media accessibility and readability, the presence of required text and intact record fields. Exclude missing or unreadable inputs and records that cannot support the intended supervision. This step establishes basic usability rather than detailed image quality.

S2 Medical-content selection Assess whether the record contains content relevant to medical or biomedical learning using its text, visual content where present and source context. Retain relevant records and remove accessible but out-of-domain content; source provenance alone does not establish record-level relevance.

S3 Deduplication Retrieve repeated and near-identical text with MinHash-based matching and assess visual duplicates with difference hashing. Compare candidate matches in the context of their images, targets and source links, removing redundant supervision while distinguishing valid tasks supported by different evidence.

S4 Image–text consistency Compare paired descriptions with the associated image, original annotation or legend and linked passages. Identify mismatched pairings, contradictory descriptions and unsupported claims. Retain aligned pairs; distinguish deficiencies that can be revised from mismatches without a reliable evidential basis.

S5 Caption rewriting and Refine incomplete, repetitive or weakly aligned descriptions using the image and available source evidence. Preserve adequate descriptions unchanged. Reassess rechecking revised captions for completeness, medical plausibility and evidential agreement, accepting supported revisions and excluding unresolved inconsistencies.

S6 Image-quality assessment Assess clarity, exposure, contrast, noise and artifacts according to the modality and intended visual interpretation. Exclude images whose degradation prevents reliable interpretation of the relevant content; do not equate an unusual pathological appearance with poor acquisition quality.

**Duplicate detection and supervision identity.** Text duplicate detection combined MinHash and locality-

sensitive hashing for candidate retrieval with Jaccard similarity of the corresponding token or shingle sets \[106,

107\]. Image difference hashes provided a complementary signal through Hamming distance between binary image

signatures. These signals identified candidate duplicates rather than defining supervision equivalence on their own.

For example, repeated question wording paired with different images did not establish a duplicate, and the same

image could support distinct valid targets. Duplicate assessment therefore considered the associated evidence and

task content, preventing repeated source material from being confused with every legitimate reuse of that material.

**Evidence-supported caption refinement.** Caption refinement used Qwen-VL-2.5-235B with the image, original

legend and available linked passages as context. The revision sought a self-contained description while preserving

the distinction between visible observations and interpretations supported by the source text. Contextual information

could resolve an anatomical reference or explain a panel, but did not by itself justify an unsupported visible finding.

The five-point review considered linguistic completeness, repetition, medical plausibility, image–text agreement

and evidential support. Short descriptions were revised when they lacked necessary information, rather than solely

because they were short. For multi-panel figures, panel-specific statements were retained only when the visual

input and source context supported the association. Rechecking evaluated the revised target against the original

evidence; a more fluent caption was not sufficient for acceptance if its content remained unsupported.

**S1.4** **Supervised Fine-tuning Data Curation**

SFT curation required valid instruction–response examples with accurate, relevant and adequately supported targets.

The pathway processed 87.4 million candidates and produced an estimated retained pool of 69.6 million records. Its

six stages separated record validity, redundancy, overall demonstration quality, output requirements and substantive

correctness (Table S5). The consolidated pool supported subsequent curriculum selection rather than defining the

composition of any individual SFT stage.

**Table S5.** Six-stage supervised fine-tuning curation. Quality scoring evaluates the demonstration as a whole, format checks evaluate its

required representation, and task verification evaluates substantive correctness against the available evidence.

## Stage Operation

## Assessment and disposition

S1 Rule-based screening Check required fields, conversation roles and structure, valid media references and non-empty assistant targets. Remove malformed or incomplete instances that cannot be presented as a valid instruction–response example.

S2 Deduplication Identify repeated instruction–response instances using the task content and associated inputs. Remove redundant demonstrations while retaining distinct image-conditioned tasks and examples whose valid supervision targets differ.

S3 LLM-assisted quality scoring Use Qwen-2.5-235B to assess medical accuracy, instruction relevance, completeness, logical consistency and evidential support on a five-point scale. Require a score of at least 3 in the main scoring branch; apply source-specific acceptance rules in other branches.

S4 Length and format checks Check response length in relation to the task and verify the expected answer representation, conversation format and structured-output fields. Evaluate concise answers according to their required content rather than imposing a universal minimum length.

S5 Task/reasoning verification Compare direct answers with reference targets, structured outputs with required fields and image-grounded claims with visual evidence or annotations. For explicit reasoning, check consistency with the conclusion and support for intermediate claims; reject unresolved substantive errors.

S6 Retained-pool consolidation Consolidate the outputs of the source- and task-specific branches into a common instruction pool. Retain complete training instances with the applicable checks satisfied, preserving task identity, input form, targets and available source links; defer curriculum-specific sampling and replay allocation to training-stage selection.

**Quality assessment and score interpretation.** Quality assessment examined whether the response answered

the instruction correctly and whether its claims were supported by the available image, text or reference. The

rubric covered medically incorrect statements, contradictions, unsupported claims, incomplete answers, off-topic

responses and defective multimodal supervision. A score of 1 denoted unusable or medically incorrect supervision, a

score of 3 denoted usable supervision with minor defects, and a score of 5 denoted strong and complete supervision.

Passing the scoring threshold did not replace the subsequent format and task-verification checks. Missing or

unparsable scores did not constitute acceptance. Task difficulty, expertise level and the presence of reasoning were

treated separately from correctness, so a difficult or detailed response was not considered high quality solely on

those grounds.

**Task-dependent output verification.** Length and format checks reflected the expected output: an option label

or organ name could be a complete answer, whereas a report or explanation required sufficient content for its

task. Structured responses were checked for the required fields and answer representation before their contents

were compared with reference targets. For image-grounded responses, verification concerned the agreement of

stated findings with the available visual evidence or annotation. For explicit reasoning, a correct conclusion did not

compensate for fabricated intermediate observations or contradictory supporting statements. Records entered the

consolidated pool only after the applicable checks had been satisfied; later curriculum allocation determined which

accepted examples were used in each SFT stage.

**S1.5** **Reinforcement Learning Data Curation**

RL curation prioritized tasks with reliable evaluation targets and informative outcomes under the answering policy.

The pathway processed 2.5 million candidates and produced an estimated retained pool of approximately 0.3

million records. Reference validation established what constituted a supported answer before model responses were

used to estimate difficulty. The six stages are summarized in Table S6, with task-conditioned evaluators in Table S7.

These procedures describe offline data preparation and initial routing; policy updates and adaptive sampling during

optimization belong to the training methodology.

**Table S6.** Six-stage reinforcement-learning data curation. Reference validation assesses the evaluation target, blind rollout assesses model

responses, and final semantic checks examine agreement with the reference conclusion and supporting evidence before task or replay routing.

## Stage Operation

## Assessment and disposition

S1 Prompt/schema checks Check that the prompt, required inputs, answer specification and reference fields form a valid task instance. Remove incomplete specifications that prevent consistent presentation or evaluation.

S2 Task typing Assign the task family and applicable evaluator according to its output, including closed-answer, open-ended and spatial tasks. Retain tasks for which the available reference and output format support an appropriate evaluation procedure.

S3 Reference validation Check reference targets against original annotations or supporting source evidence. Resolve answer representation, numerical units and spatial reference conventions where applicable; exclude targets whose correctness or evidential basis cannot be established.

S4 Blind rollout/task evaluation Sample responses using task inputs without revealing the reference to the answering policy. Evaluate responses with the assigned verifier. In the closed-answer branch, use eight responses per prompt to estimate the model’s success rate.

S5 Difficulty-based routing Prioritize closed-answer prompts with two to six correct responses out of eight. Route other success-rate groups to extended selection, review or capability retention, as specified in Table S8; do not automatically treat failure as evidence of a useful hard task.

S6 Assess agreement with reference conclusions and supporting evidence, including Semantic checks/replay routing contradictory or unsupported reasoning. Preserve task-specific spatial verification for grounding. Assign eligible records to their RL task family or supervised replay use, and exclude unresolved inconsistencies.

**Task-conditioned reference verification.** The evaluator was selected according to the task output rather than

applying exact-string matching to all responses. Reference validation examined the target itself, whereas response

evaluation compared an independently generated answer with that validated target. A previous model prediction

was not sufficient to establish a reference without support from the source annotation or evidence. For numerical

and spatial tasks, the applicable units, coordinate conventions and agreement criteria formed part of the task

definition. For reports and explanatory answers, assessment considered clinically material content and its support

in the reference.

The answering policy received the task input *xi*, including relevant

**Blind rollouts and model-relative difficulty.**

**Table S7.** Task-conditioned verification for RL curation. Rows describe output types and verification requirements, not

mutually exclusive training datasets. A task may require both schema validation and content verification. Numerical tolerances

and spatial agreement measures are task-specific.

## Output type

## Reference and response checks

Closed choice Validate the option set and reference label; parse the selected answer and compare it with the target.

Numerical answer Check the reference quantity and unit; normalize equivalent representations and apply the task’s numerical tolerance.

Entity set Check reference entities and naming conventions; compare normalized entities with the annotated target set.

Structured output Validate the schema and mandatory fields; compare field contents with their reference values rather than treating valid formatting as correctness.

Clinical reasoning Check the reference conclusion and supporting evidence; assess whether the generated conclusion and intermediate claims are mutually consistent and supported.

Medical report Compare clinically important findings, anatomical sites, laterality and negation with the reference and available source evidence.

Spatial grounding Validate the spatial annotation and coordinate convention; compare the predicted location with the target using the assigned spatial measure.

images and options, but not the reference target *ri*. Reference targets were available to the evaluator only. For the

closed-answer branch, eight sampled responses ˆ︁*yij* were evaluated by a task-specific binary correctness function *Vi*,

yielding

8 ˆ︁*di* = 1−*ki*

ˆ︁*yi j* ∼*πθ*(· | *xi*), *ki* = *Vi*(ˆ︁*yij*,*ri*), ∑ *j*=1

8. (1)

The estimateˆ︁*di* measures difficulty relative to the evaluated policy and decoding procedure, rather than intrinsic

clinical complexity. The routing rule in Table S8 prioritized prompts on which the policy could succeed but

remained inconsistent. The eight-response rule and its discrete boundaries applied to the closed-answer branch;

open-ended and grounding tasks retained their task-appropriate evaluation procedures.

**Table S8.** Initial difficulty-based routing for closed-answer tasks. *ki* is the number of correct responses among eight blind

rollouts. These groups guide offline selection and do not specify the sampling proportions used during RL optimization.

## Correct responses Routing

## Interpretation

2 ≤*ki* ≤6 Primary learning candidates Success is attainable but inconsistent under the evaluated policy.

*ki* ∈{1,7} Extended candidates Retain for further selection outside the primary difficulty interval.

*ki* = 0 Review Check reference validity, ambiguity and capability limitations before further use.

*ki* = 8 Capability retention Consider for retaining already demonstrated capabilities rather than prioritizing difficulty-driven learning.

**Semantic verification and replay allocation.** Final semantic checks complemented the earlier task evaluation by

examining the agreement of the response, reference conclusion and available supporting evidence. For explanatory

responses, the assessment distinguished a supported conclusion from a superficially correct answer accompanied by

contradictory or unsupported reasoning. For reports, it emphasized clinically material content, including negation

and anatomical specificity. For grounding, semantic agreement did not replace the spatial verifier. Eligible records

were assigned to the corresponding task family or supervised replay use according to their available reference

supervision. The associated optimization objectives and replay schedules are described in the model-training

methodology.

**S1.6** **Modality and Anatomical Characterization**

**Analysis population and label mapping.** Coverage analysis used the annotated image-reference subset of the

curated multimodal PT and SFT data. The counting unit was a labelled image instance associated with a record,

without cross-record image deduplication for this analysis. The distributions therefore describe the analysed image

references rather than all 322.7 million candidate records or a collection of unique patients and examinations.

Unknown and Other labels were excluded separately for modality and anatomy, so the two attributes could have

different eligible denominators. The specific anatomical label Extremity-Other was retained within limbs and

joints.

We grouped 51 fine-grained modality labels into 15 categories and 31 anatomical labels into 10 categories (Tables S9

and S10). These operational groupings summarize acquisition technology, clinical context and anatomical location;

they do not constitute a proposed medical classification standard. Each listed fine-grained label maps to one

displayed parent group. Non-specific labels were not assigned a more precise organ or subtype without supporting

information.

**Table S9.** Modality mapping and composition of the annotated image-reference subset. Unknown and Other, accounting for 4.10% and

10.40% of the full subset, respectively, are excluded. Percentages for the remaining categories are renormalized to sum to 100%, as in

Fig. 3d. *n* denotes the number of mapped fine-grained labels. Groups are ordered as in the figure.

*n*

**Modality group** **Share (%)** **Fine-grained labels**

Pathology 4 24.67 WSI; Pathology; IHC; Cytology

MRI 1 23.29 MRI

CT 2 23.03 CT; Endodontic-CBCT

X-ray 6 8.42 XR; CR; DX; DXA; Mammography; PanoramicXR

Clinical photography 3 6.25 ClinicalPhoto; ClinicalSkinPhoto; Photo

Endoscopy 10 3.29 Endoscopy; Arthroscopy; Bronchoscopy; CapsuleEndoscopy; Colonoscopy; Colposcopy; Cystoscopy; ERCP; Gastroscopy; Laryngoscopy

Ultrasound 1 3.07 Ultrasound

RCM 1 1.55 RCM

Dermoscopy 1 1.50 Dermoscopy

Nuclear medicine 5 1.28 NM; PET; PET-CT; PET-MRI; SPECT

Non-OCT ophthalmic imaging 7 1.23 Fundus; FundusPhoto; FFA; ICGA; SlitLamp; Corneal-Topo;

and tests VisualField

Angiography 3 1.17 Angiography; DSA; Fluoroscopy

OCT 4 0.81 OCT; OCT-Eye; OCT-Skin; OCTA-Eye

Electrophysiology 2 0.34 ECG; EEG

Thermography 1 0.10 Thermography

*15 modality groups*

**Total** **100.00**

*Modality abbreviations and boundaries.* WSI, whole-slide imaging; IHC, immunohistochemistry; CR, computed

radiography; DX, digital radiography; DXA, dual-energy X-ray absorptiometry; CBCT, cone-beam CT; RCM,

reflectance confocal microscopy; NM, nuclear medicine; PET, positron emission tomography; SPECT, single-

photon emission CT; FFA, fundus fluorescein angiography; ICGA, indocyanine-green angiography; DSA, digital

subtraction angiography; OCT, optical coherence tomography; OCTA, OCT angiography; ERCP, endoscopic

retrograde cholangiopancreatography; ECG, electrocardiography; EEG, electroencephalography. The Angiography

display group includes DSA and Fluoroscopy, whereas FFA and ICGA remain in the non-OCT ophthalmic group.

PET-CT and PET-MRI map to nuclear medicine, OCT-Skin maps to OCT, and ClinicalSkinPhoto maps to clinical

photography. These assignments preserve the stated hierarchy without inferring acquisition categories from anatomy

alone.

**Table S10.** Anatomical mapping and composition of the annotated image-reference subset. Unknown and Other, accounting for 1.65% and

10.41% of the full subset, respectively, are excluded, whereas Extremity-Other is retained in the limbs and joints group. Percentages for the

remaining categories are renormalized to sum to 100%, as in Fig. 3f. *n* denotes the number of mapped fine-grained labels.

*n*

**Anatomical group** **Share (%)** **Fine-grained labels**

Head and neck 5 31.22 Head; Brain; Neck; Thyroid; Sinus

Thorax 4 26.87 Chest; Lung; Heart; Breast

Abdomen/pelvis 3 20.02 Abdomen; Liver; Pelvis

Limbs and joints 10 5.33 Extremity; Extremity-Other; Shoulder; Elbow; Wrist; Hand; Hip; Knee; Ankle; Foot

Skin 1 4.92 Skin

Eye and orbit 3 3.93 Eye; Retina; Orbit

Spine 1 2.25 Spine

Oral/maxillofacial 2 2.24 Dental; Maxillofacial

Whole body 1 1.82 Whole-Body

Vascular 1 1.40 Vascular

*10 anatomical groups*

**Total** **100.00**

*Anatomical boundaries.* Eye/orbit and oral/maxillofacial labels were reported separately from the head-and-neck

group. Skin, vascular and whole-body labels retained their original scope and were not assigned to a more specific

region without supporting annotation.

**Distribution summaries and representation visualization.** Pathology (24.67%), MRI (23.29%) and CT

(23.03%) were the most frequent modality groups in the analysed subset. Head and neck (31.22%), thorax

(26.87%) and abdomen/pelvis (20.02%) were the most frequent anatomical groups. To complement these marginal

distributions, sampled image representations were projected with t-distributed stochastic neighbor embedding

(t-SNE) \[108\] and coloured by modality or anatomical label (Fig. 3e,g). Image features were extracted with the

BiomedCLIP model family, which pairs a PubMedBERT text encoder with a ViT-B/16 vision encoder \[109\].

Fine-grained labels such as WSI, PET-CT, Brain and Retina in the projection panels map to the parent categories in

the adjacent distribution charts. The projections illustrate local structure in the sampled representations; their point

densities and two-dimensional distances were not used to estimate corpus prevalence, classification accuracy or

semantic purity.

**S1.7** **Training Allocation, Overlap and Data Governance**

**Allocation from curated pools.** Training datasets were assembled from the curated pools according to the

learning objectives and target data composition of each stage. From the approximately 93.8 million-record PT-

family pool, we selected 83.8 million records for pretraining and 28.1 million for mid-training. The mid-training set

comprised 18.1 million records also used during pretraining and 10.0 million additional records from the curated

pool. For SFT, the approximately 69.6 million-record pool served as a common source for constructing the three

curriculum datasets. Stage-specific downsampling determined the number of records selected from each data group

according to its prescribed contribution to the target mixture. This procedure allowed the composition and size of

the training set to vary across curriculum stages, yielding 6.1 million, 9.6 million and 6.2 million records for Stages

1–3, respectively. The resulting training allocations are summarized in Table S11.

The five RL task allocations comprised 132K closed-primary, 50K short/structured, 30K clinical-reasoning, 37K

report-generation and 49K grounding records, totalling 298K task-indexed training records. This scale is consistent

with the approximately 0.3 million-record RL pool shown in Fig. 3c, without establishing an exact correspondence

between every retained record and a single downstream use. The task-family allocations describe actual selected

records; the preceding curation rules separately identify eligibility for RL and supervised replay. Replay schedules,

curriculum mixtures and optimization objectives are specified in the model-training methodology.

**Table S11.** Training data allocation across stages and RL task families. Record counts are reported for pretraining, mid-training,

the three SFT stages and the five RL task families. M, million; K, thousand.

## Training recipe or task family

## Selected records

Pretraining 83.8M

Mid-training 28.1M

SFT curriculum – Stage 1 6.1M

SFT curriculum – Stage 2 9.6M

SFT curriculum – Stage 3 6.2M

RL – closed-primary 132K

RL – short/structured 50K

RL – clinical reasoning 30K

RL – report generation 37K

RL – spatial grounding 49K

## RL task-record total

**298K**

**Source traceability and record reuse.** Each training record retained a link to its originating dataset or document

and to the available source evidence, including images, legends, annotations and supporting passages. These

links associated original material with the descriptions and tasks derived from it, allowing refined and synthesized

supervision to be traced to its evidential basis. The original evidence also supported subsequent verification of

revised training targets. Source identifiers connected tasks derived from the same underlying material, while record

identifiers tracked the individual training items selected for each stage. This organization supported record-level

accounting of reuse across curricula and source-level tracing of shared evidence across different task formulations.

**Source-level governance.** Source-level documentation recorded provenance, access conditions, permitted re-

search uses and redistribution terms. These conditions provided the basis for organizing access to original materials

and determining the availability of associated training records. For resources containing clinical information, the

documentation also covered applicable de-identification requirements. Links to the originating resource were

preserved through retention, refinement and task synthesis, allowing access and sharing decisions for derived

records to be assessed against the corresponding source conditions.

**S1.8** **Efficient Pretraining with XTuner on the Ascend A3 Supernode**

On the Ascend A3 supernode, the XTuner-based setup achieved approximately 3× the continual-pretraining

throughput of the evaluated framework baselines, including SWIFT \[110\], for Sage-Med-Preview-35B-A3B.

XTuner combines fully sharded data parallelism (FSDP) with three optimizations that reduce peak device memory,

overlap communication with computation, and balance work across data-parallel ranks.

**Memory optimization.** XTuner uses a Liger-inspired chunked loss that computes the output projection and cross-

entropy over blocks of token positions, limiting how much of the vocabulary-sized logits tensor must reside in device

memory at once. A MindSpeed-inspired asynchronous activation swap transfers activations saved for recomputation

to host memory during the forward pass. During backpropagation, the activations for the preceding layer are

prefetched while the current layer executes and released after use. With swap\_optimizer=True, optimizer

states reside on the host between updates and return to the device for optimizer.step. TorchNPU’s cross-

stream memory reuse (MULTI\_STREAM\_MEMORY\_REUSE=2) helps reclaim device memory when computation

and communication overlap. Together, these measures allow longer packed sequences and reduce the need for

higher degrees of sequence parallelism.

**Communication overlap and topology.** FSDP prefetches the next layer’s parameters while the current

layer computes. The memory savings allow longer sequences, increasing the computation available to hide

all-gather latency on the A3 supernode’s high-bandwidth interconnect. XTuner enables HCCL zero-copy collec-

tives (TORCH\_HCCL\_ZERO\_COPY=1) with expandable virtual-memory segments (PYTORCH\_NPU\_ALLOC\_-

CONF=expandable\_segments:True) and sizes communication buffers according to each process group’s

traffic. The configuration uses 4 MB for vision-encoder and zero-copy groups, 800 MB for language-model expert-

parallel groups, and 512 MB for language-model data-parallel groups. Topology-aware rank placement keeps

more data-parallel traffic on intra-node links, reducing the estimated all-gather and reduce-scatter time by about

half under the analyzed topology. When expert parallelism is enabled, Intra-Node Domino-EP reduces per-layer

parameter aggregation traffic and overlaps the additional all-to-all communication with computation.

**Data-parallel load balancing and operator tuning.** Packed batches with equal token counts can have substan-

tially different attention costs. For example, a pack of 32 sequences of 1K tokens requires much less attention

computation than a pack of two sequences of 16K tokens. XTuner reorders already-packed batches within short

windows so that their longest constituent sequences are comparable across data-parallel ranks at each step. This

reduces synchronization delays while limiting changes to the overall data order. At the operator level, XTuner

replaces indexAiCore in the loss path with IndexSelect\_GatherV3, uses foreach optimizer updates to

reduce kernel-launch overhead, and applies torch\_npu.npu\_rotary\_mul directly to the \[B, S, N, D\]

layout to eliminate two transposes. Binding runtime thread groups to CPU cores and preloading jemalloc further

reduce host-side overhead.

**S2** **Evaluation Details**

**S2.1** **Benchmark Overview**

Table S12 summarizes the modality, data format, size, subtasks, task type, metric, computation, and judge model of

the 61 public benchmarks, and Table S13 gives the same information for the 13 private benchmarks. Counting

task definitions, the public benchmarks contain 222 tasks, including one in ClinHallu. The private benchmarks

contain 16 tasks. We integrate all benchmarks into a unified evaluation framework. For each benchmark, we follow

the official data split, evaluate on its test set, and exclude questions with incomplete information or corrupted

data. For report generation benchmarks, we remove samples whose findings or impression section is empty. For

general-domain benchmarks, namely MMMU, MMMU-Pro, HLE, MMLU-Pro, SuperGPQA-Med, CMMLU, and

MMLU, we evaluate only on their medical subsets. PlaTiF, UWF-DR, and SMC-LUD are originally classification

datasets, and we convert their class labels into multiple-choice questions.

We score most benchmarks with rule-based matching and use LLM judges for open-ended answers in 16 public

benchmarks. Earlier judge models such as GPT-4o and GPT-4 have been retired, so we use GPT-6-Luna-High as

their replacement. GPT-6-Luna-High judges 14 of these benchmarks, namely VQA-RAD, SLAKE, PathVQA,

MMOral-OPG-Bench, OphthalWeChat, SurgeryVideoQA, HLE-Med, RareBench, MedR-Bench, Endometriosis

Ultrasound, BC-MultiSet, U2-BENCH, LungCURE, and ClinHallu. For HealthBench and OmniBrainBench, we

keep GPT-4.1 as the official judge. We evaluate report generation benchmarks with natural language generation

metrics, namely BLEU \[100\], ROUGE \[102\], and METEOR \[101\], together with RaTEScore \[103\]. None of these

metrics requires a judge prompt. RaTEScore extracts medical entities with RaTE-NER-DeBERTa and matches

them with BioLORD-2023-C.

**Table S12.** Overview of the 61 public benchmarks in twelve categories. The overview includes the 45 core benchmarks, the 15 additional

benchmarks of Appendix S2.3, and ClinHallu. **Modality** lists the imaging modalities or clinical text types, and **Data format** describes how

the data are presented to the model. **Size** gives the number of evaluated samples, with a breakdown by splits, subsets, or settings where

applicable. **Subtasks** gives the number of subtasks in each benchmark and summarizes the clinical tasks they cover. **Metric** gives the score

reported in the result tables, **Computation** describes how the score is obtained, and **Judge model** gives the LLM that scores open-ended

answers, or the models that RaTEScore uses to extract and match medical entities. Rule-based matching extracts the predicted option or

short answer from the response and compares it with the reference answer. MCQ: multiple-choice question; QA: question answering; EN:

English; ZH: Chinese; mIoU: mean IoU between the predicted box and the reference box; ISR: in-stent restenosis; nRMSE: normalized root

mean square error. Appendix S2.6 gives the judge prompts.

## Data Benchmark Modality

**Size** **Subtasks** **Task type** **Metric** **Computation** **Judge model**

**format**

## Comprehensive multimodal understanding

12 modalities, incl. CT,

OmniMedVQA \[87\] MRI, X-ray, Ultrasound, Color fundus photography

5: Modality and anatomy

2D 88,996 recognition, Disease diagnosis, Lesion grading

MCQ Accuracy Rule-based matching –

1: Biomedical figure understand-

PMC-VQA \[111\] Literature figures 2D 33,430 MCQ Accuracy Rule-based matching – ing

GMAI- 38 modalities, incl. CT, MRI, X-ray, Ultrasound,

MMBench \[88\] Pathology

25,831: val 4,550, 18: Anatomy and lesion recog-

2D nition, Diagnosis, Grading, test 21,281 Surgical workflow

10: Modality and organ recog-

VQA-RAD \[112\] X-ray, CT, MRI 2D 451 nition, Abnormality detection, Localization, Attribute analysis

2,094: EN 1,061, 10: Modality and organ recog-

SLAKE \[113\] CT, MRI, X-ray 2D nition, Abnormality detection, ZH 1,033 Localization, Attribute analysis

## Knowledge-intensive understanding

MCQ Accuracy Rule-based matching –

Closed-ended

QA, Open-ended

QA

Rule-based matching for closed-

Accuracy ended questions; LLM judge for open-ended questions

GPT-6-Luna-

High

Closed-ended

QA, Open-ended

QA

Rule-based matching for closed-

Accuracy ended questions; LLM judge for open-ended questions

GPT-6-Luna-

High

2D, Multi- 1,902: val 150, 1: College-level medical image MCQ, Open-

MMMU-Med \[89\] Exam figures Accuracy Rule-based matching – image test 1,752 understanding ended QA

858: 4-option 286,

MMMU Pro-Med \[90\] Exam figures 2D 10-option 286, vision 286

1: College-level medical image MCQ Accuracy Rule-based matching –

understanding

## Multi-frame understanding

1: Multi-image clinical reason-

MedFrameQA \[91\] CT, MRI, X-ray, Ultrasound Multi-image 2,851 MCQ Accuracy Rule-based matching – ing

## Medical visual grounding

CT, CTA, CBCT, MRI,

MedSG-Bench \[92\] X-ray, Ultrasound, Color fundus photography, Dermoscopy, Endoscopy

8: Difference and multi-view

Multi-image 9,630 grounding, Cross-modal grounding, Referring grounding, Object tracking

## Specialized multimodal understanding

ACC@IoU IoU between the first predicted

Grounding – ≥0.5 box and the reference box

8: Pathological finding recogni- True/False, Rule-based matching for closed-

PathVQA \[93\] Pathology 2D 6,719 Accuracy ended questions; LLM judge for tion and localization Open-ended QA open-ended questions

MMOral-OPG- 5: Teeth, Jawbone, Pathological Dental panoramic X-ray 2D 1,069 findings, Treatment history,

Bench \[114\] Clinical summary

Fundus- 4: Lesion and structure recogni- Color fundus photography 2D 620 tion, Severity grading, Disease

MMBench \[115\] diagnosis

2D, Multi- 5: Finding analysis, Spatial

ChestAgentBench \[116\] Chest X-ray 2,500 reasoning, Diagnosis, Clinical image decision making

Color fundus photography,

OphthalWeChat \[117\] OCT, Slit lamp, Angiography

1: Ophthalmic image interpreta- MCQ, True/-

2D 29,868 False, Opention ended QA

GPT-6-Luna-

High

Closed-ended

QA, Open-ended

QA

Rule-based matching for closed-

Accuracy ended questions; LLM judge for open-ended questions

GPT-6-Luna-

High

MCQ Accuracy Rule-based matching –

MCQ Accuracy Rule-based matching –

Rule-based matching for closed-

Accuracy ended questions; LLM judge for open-ended questions

GPT-6-Luna-

High

MIMIC- 1: Echocardiogram interpreta- Echocardiography Video 622 MCQ Accuracy Rule-based matching –

EchoQA \[118\] tion

OmniBrainBench \[119\] Brain CT, MRI, 2D, Multi- 15: Brain anatomy, Lesion 9,527 analysis, Diagnosis, Prognosis, PET/SPECT, Pathology image Treatment planning

Multi-image 3,862: VQA

TemMed-Bench \[120\] Chest X-ray 2,000, pair selection 862, report 1,000

3: Temporal change VQA,

Report generation, Image-pair

selection

Closed-ended

QA, Open-ended

QA

Mean of closed-ended accuracy

Accuracy by rule-based matching and open-ended accuracy by LLM judge

GPT-4.1

True/False,

Retrieval, Report

generation

Mean of pair selection accuracy,

Mean score VQA accuracy, BLEU-1, ROUGE-L, and METEOR

–

SurgWound- 8: Wound attributes, Healing Surgical wound photographs 2D 1,479 MCQ Accuracy Rule-based matching –

Bench \[121\] status, Infection risk

6: Procedures, Anatomy,

SurgeryVideoQA \[118\] Open surgery video Video 2,654 Instruments, Complications, Intraoperative decisions

6: Tracer and organ recognition,

PET-Bench \[122\] PET 2D 52,779 Image quality, Abnormality detection, Diagnosis

FETAL- 5: Fetal plane identification, Fetal ultrasound 2D 21,468 View assessment, Orienta-

GAUGE \[123\] tion assessment, Diagnosis, Grounding

GPT-6-Luna-

Open-ended QA Accuracy LLM judge High

MCQ Accuracy Rule-based matching –

MCQ Accuracy Rule-based matching –

1: Tibial plateau fracture

PlaTiF \[124\] Knee X-ray 2D 421 MCQ Accuracy Rule-based matching – classification

Ultra-widefield fundus

UWF-DR \[125\] 2D 326 1: Diabetic retinopathy grading MCQ Accuracy Rule-based matching – photography

SMC-LUD \[126\] B-mode liver ultrasound 2D 540 1: Liver lesion classification MCQ Accuracy Rule-based matching –

Brain MRI Motion Brain MRI 2D 1,058 1: Motion artifact detection MCQ Accuracy Rule-based matching –

Artifact \[127\]

*Continued on next page*

*Table S12 continued* **Data**

**Benchmark** **Modality** **Size** **Subtasks** **Task type** **Metric** **Computation** **Judge model** **format**

1: Benign versus malignant

Pulmonary Ultrasound Pulmonary ultrasound 2D 552 MCQ Accuracy Rule-based matching –

Tumor \[128\] tumor classification

1: Normal, bacterial, and viral MCQ Accuracy Rule-based matching –

BDCXR-3257 \[129\] Chest X-ray 2D 326 pneumonia classification

MR-US Prostate 1: Reference-region localization IoU between the predicted box Prostate MRI, Ultrasound 2D 5,265 Grounding mIoU, F1@0.5 –

Holdout \[130\] on the holdout test set and the reference box

Same as MR-US Prostate

MMOTU \[131\] Ovarian ultrasound 2D 1,469 1: Ovarian tumor localization Grounding mIoU, F1@0.5 – Holdout

2D, Multi- Same as MR-US Prostate

RCC-AID \[132\] Renal CT 3,573 1: Lesion localization Grounding mIoU, F1@0.5 – image Holdout

Endometriosis 1: Endometriotic lesion descrip- LLM judge of semantic equiva- GPT-6-Luna- Pelvic ultrasound 2D 78 Open-ended QA Accuracy

Ultrasound \[133\] tion lence to the reference High

Coronary Angiogra- Coronary X-ray angiogra- 100: 50 external 2D test cases, 2 tasks

phy ISR \[134\] phy per case

2: In-stent restenosis code

classification, Vessel-region

localization

MCQ, Ground- Accuracy, Rule-based matching; IoU for –

ing mIoU, F1@0.5 localization

Cesarean Scar 1: Cesarean scar defect localiza- Same as MR-US Prostate Transvaginal ultrasound 2D 100 Grounding mIoU, F1@0.5 –

Defect \[135\] tion Holdout

EAY131-Tumor-

Annotations \[136,

137\]

5,351: CT 2,090,

CT, MRI, PET 2D MRI 1,435, PET 1,826

1: Tumor region localization Same as MR-US Prostate Grounding mIoU, F1@0.5 Holdout; boxes of the same

across modalities image and region form one query

–

FAR-POLYP- 1: Polyp localization on positive Same as MR-US Prostate Colonoscopy 2D 432 Grounding mIoU, F1@0.5 –

SEG \[138\] frames Holdout

2D, Multi- 11,257: nuclei

BC-MultiSet \[139\] Breast histopathology 11,210, case QA image 47

2: Class-conditioned nuclei

localization, Receptor and

molecular status QA

Grounding, mIoU, F1@0.5, IoU for nuclei; LLM judge of semantic equivalence for case

Open-ended QA Accuracy QA

GPT-6-Luna- High for case QA 20,273 from 1,307

EndoSCOP-V \[140\] Endoscopy video Video videos: binary 8,940, MCQ 7,668, multi-select 3,665

30: Nine task groups, incl. Diag- Binary QA, MCQ, Multi-

nosis, Findings, Management select QA

8,791: diagnosis

U2-BENCH \[141\] Multi-organ ultrasound 2D 1,411, view 1,572, lesion 503, organ 3,610, keypoint 480, value 415, report 600, caption 200

8: Diagnosis, View recognition,

Lesion localization, Organ local-

ization, Keypoint localization,

Clinical value estimation, Report

generation, Caption generation

## Medical reasoning

Strict accuracy,

partial accuracy,

F1, NDR

Exact option or set matching;

official partial-credit and disease-

rejection rules

–

MCQ, Numeric

QA, Report

generation

Composite

score; per-

task accuracy,

nRMSE, BLEU,

ROUGE-L,

BERTScore

Rule-based matching with

binned spatial targets; nor-

malized numeric tolerance;

text metrics and LLM judge;

weighted aggregation

GPT-6-Luna-

High for report

and caption;

multilingual

BERT for

BERTScore

1: Expert-level biomedical MCQ, Open- Rule-based matching for

HLE-Med \[142\] Biomedical exam questions 2D, Text 280 Accuracy multiple-choice questions; LLM reasoning ended QA judge for exact-answer questions

GPT-6-Luna-

High

MMLU-Pro- Medical exam questions, Text 818 1: Health knowledge reasoning MCQ Accuracy Rule-based matching –

Med \[143\] Clinical cases

Clinical cases, Medical 616: op4 308, op5

Medbullets \[144\] Text 1: Clinical case reasoning MCQ Accuracy Rule-based matching – exam questions

SuperGPQA- Medical exam questions, 1: Graduate-level medical Text 2,755 MCQ Accuracy Rule-based matching –

Med \[145\] Clinical cases reasoning

Radiology, Pathology,

MedXpertQA \[35\] Clinical photographs, Vital signs, Charts

4,450: Text 2,450, 3: Diagnosis, Treatment, Basic

2D, Text MCQ Accuracy Rule-based matching – MM 2,000 science

1,122: HMS 88,

RareBench \[146\] Phenotype terms Text LIRICAL 370, RAMEDIS 624, MME 40

LLM judge ranks the reference

1: Rare disease diagnosis Open-ended QA Recall@1 diagnosis among the top ten predictions

GPT-6-Luna-

High

DiagnosisArena \[147\] Clinical cases, Lab results Text 915 1: Clinical case diagnosis MCQ Accuracy Rule-based matching – **Comprehensive text understanding** 4: Factor effect analysis, Ther-

PubMedQA \[148\] Biomedical literature Text 500 apy evaluation, Statement verification

Medical exam questions, 6,112: USMLE

MedQA \[94\] Text 1,273, MCMLE Clinical cases 3,426, TWMLE 1,413

2: Medical knowledge, Clinical MCQ Accuracy Rule-based matching –

case analysis

MCQ Accuracy Rule-based matching –

Medical exam questions,

CMB \[149\] Text 240 1: Medical licensing knowledge MCQ Accuracy Rule-based matching – Clinical cases

Medical exam questions, 4: Medical fundamentals,

CMExam \[150\] Text 6,811 Diagnosis, Treatment, Law and Clinical cases ethics

MCQ Accuracy Rule-based matching –

Medical exam questions,

CMMLU \[151\] Text 1,333 1: Chinese medical knowledge MCQ Accuracy Rule-based matching – Clinical cases

## Medical examination

Medical exam questions, 1: Medical entrance exam

MedMCQA \[95\] Text 4,183 MCQ Accuracy Rule-based matching – Clinical cases knowledge

Medical exam questions, 1: Clinical and biomedical

MMLU-Med \[96\] Text 1,089 MCQ Accuracy Rule-based matching – Clinical cases knowledge

## Real-world clinical workflow

Clinical cases, Clinical 3,367: OneTurn

MedR-Bench \[97\] Text 957, FreeTurn dialogue, Lab results 957, Oracle- Diagnose 957, OracleTreatment

Open-ended

4: Examination recommendation, QA, Multi-turn

Diagnosis, Treatment planning interaction

LLM judge on the final diagno- GPT-6-Luna-

Accuracy sis or treatment plan High

CT, X-ray, MRI, Pathology, 5: Clinical stages from assess- MCQ, Multi-turn Question

LiveClin \[152\] 2D, Text 6,605 accuracy, case Tables ment to follow-up interaction accuracy

Rule-based matching; a case

is correct only when all its

questions are correct

–

*Continued on next page*

*Table S12 continued* **Data**

**Benchmark** **Modality** **Size** **Subtasks** **Task type** **Metric** **Computation** **Judge model** **format**

Health queries, Clinical 5,000, including 7: Emergency referral, Con-

HealthBench \[153\] Text text seeking, Global health, dialogue hard subset 1,000 Communication, Uncertainty handling

LLM judge checks each rubric

Open-ended QA Rubric score item; the score is the fraction of rubric points met

GPT-4.1

1: End-to-end treatment plan- Open-ended Lung cancer clinical records,

LungCURE \[154\] Multi-image 1,000 QA, Structured EN ning generation

## Multilingual understanding

Medication

precision, CDS

similarity

LLM judge compares the

prediction with the reference

using the released medication

and CDS prompts

GPT-6-Luna-

High

Medical exam questions, 1: Multilingual medical knowl-

MMedBench \[66\] Text 8,518 MCQ Accuracy Rule-based matching – Clinical cases edge

## Medical report generation

2D, Multi- 1: Chest X-ray report generation Report genera- BLEU-1–4,

MIMIC-CXR \[98\] Chest X-ray 2,921 ROUGE-1/2/L, image tion METEOR, RaTEScore

Lexical overlap and RaTEScore RaTE-NER- DeBERTa, entity matching BioLORD- 2023-C 1: Chest X-ray report generation Report genera- BLEU-1–4,

CheXpert Plus \[155\] Chest X-ray 2D 234 ROUGE-1/2/L, tion METEOR, RaTEScore

RaTE-NER- Same as MIMIC-CXR DeBERTa, BioLORD- 2023-C 2D, Multi- 1: Chest X-ray report generation Report genera- BLEU-1–4,

IU X-ray \[156\] Chest X-ray 296 ROUGE-1/2/L, image tion METEOR, RaTEScore

RaTE-NER- Same as MIMIC-CXR DeBERTa, BioLORD- 2023-C **Clinical hallucination identification** 2D, Multi- 7,031: VQA-RAD X-ray, CT, MRI, Ultrasound,

ClinHallu \[99\] 337, PathVQA Pathology, Clinical images image 3,713, Med- FrameQA 1,710, MedXpertQA- MM 1,271

1: Medical visual question

answering across four source

subsets

**S2.2** **Private Benchmarks**

MCQ, True/-

False, Open-

ended QA

Rule-based matching for MCQ

and yes/no. LLM judge for open

answers. Calculate accuracy per

source subset and average them

equally.

GPT-6-Luna-

High for open

answers in the

current protocol

Macro-averaged

final-answer

accuracy

Table S13 lists the modality, data format, size, subtasks, task type, metric, computation, judge model, and source

institution of the 13 private benchmarks, which cover 16 clinical tasks. The ethics approvals of the private

benchmarks are given below, and the PET/CT benchmark uses public images.

**Table S13.** Overview and source institutions of the 13 private benchmarks used to evaluate Sage-Med-Preview and the available baselines.

The columns follow Table S12, and **Source institution** gives the hospital or institution that provides each benchmark. “Same as MIMIC-CXR”

refers to the report generation metrics of the MIMIC-CXR row in Table S12. The PET/CT images are drawn from public datasets, and

physicians at Nanfang Hospital write the reference reports. MCQ: multiple-choice question; EHR: electronic health record.

## Data Benchmark Modality

**Size** **Subtasks** **Task type** **Metric** **Computation** **Judge model** **Source institution**

**format**

2D, Multi- 388: metastasis 1: Metastasis outcome Monash University; The

Melanoma Dermoscopy MCQ Accuracy Rule-based matching – image outcome 388 prediction Alfred Hospital Color fundus 538: disease classi-

Fundus 2D fication 273, report photography 265

2: Fundus disease classifi- MCQ, Report Accuracy; Rule-based matching; RaTE-NER- DeBERTa,

cation, Report generation generation report metrics same as MIMIC-CXR BioLORD-2023- C

Nasopharyngeal 2D, Multi- 1,342: patient-level MRI staging 122, slice-level

carcinoma image staging 1,220

Beijing Tongren Hospital

2: Patient-level and Central Hospital of MCQ Accuracy Rule-based matching – Guangdong Provincial slice-level cancer staging Nongken

Orthopedic 1: Orthopedic admission MCQ, True/- Ruijin Hospital, Shang- EHR notes Text 80 Accuracy Rule-based matching – hai Jiao Tong University

admission diagnosis False School of Medicine 1: Pneumonia detection ACC@IoU IoU between the

Pneumonia Chest X-ray 2D 184 Grounding \> 0.3, mIoU merged predicted and localization box and the merged reference box

Huashan Hospital, Fudan

– University

ACC@IoU Shenzhen People’s 1: Surgical attention region

Surgical attention Laparoscopy 2D 2,000 Grounding Same as Pneumonia – \> 0.3, mIoU localization Hospital 1: Ear disease classifica- Shenzhen University

Ear disease Otoscopy 2D 2,000 MCQ Accuracy Rule-based matching – tion General Hospital Multi- 1: Lung CT report genera- Report RaTE-NER-

Lung cancer CT 86 Report metrics Same as MIMIC-CXR DeBERTa, image tion generation BioLORD-2023- C

The First Affiliated

Hospital of Wenzhou

Medical University

Multi- 1: Intracranial tumor Beijing Tiantan Hos-

Intracranial tumor MRI 70 MCQ Accuracy Rule-based matching – pital, Capital Medical image classification University Multi- 1: Intraoral photograph Report RaTE-NER- Intraoral photogra-

Intraoral 49 Report metrics Same as MIMIC-CXR DeBERTa, phy image report generation generation BioLORD-2023- C

Shanghai Ninth People’s Hospital, Shanghai Jiao Tong University School of Medicine

*Continued on next page*

*Table S13 continued* **Data**

**Benchmark** **Modality** **Size** **Subtasks** **Task type** **Metric** **Computation** **Judge model** **Source institution** **format**

Multi- 1: PET/CT report genera- Report RaTE-NER-

PET/CT PET/CT 133 Report metrics Same as MIMIC-CXR DeBERTa, image tion generation BioLORD-2023- C

Nanfang Hospital, Southern Medical University; public images from AutoPET-RG- Lym \[157\], derived from AutoPET \[158\]

Lung diagnosis Chest X-ray, Longitudinal

and progression chest X-ray

2D, Multi- 572: diagnosis 410, interval progression

image 162

The First Affiliated MCQ Accuracy Rule-based matching – Hospital, Zhejiang University School of Medicine

Endoscopic 1: Anatomical location Endoscopy 2D 300 recognition from 27

location options

2: Lung imaging diagnosis,

Interval progression

assessment on images from

different time points

**S2.3** **Additional Specialized-modality Benchmarks**

Same as Lung diagno- Shanghai Chest Hospital,

MCQ Accuracy – Shanghai Jiao Tong sis and progression University

We add 15 public benchmarks that evaluate specialized modalities, and they contain 53 clinical tasks. Three of

them are published benchmarks, namely EndoSCOP-V, U2-BENCH, and LungCURE. The other 12 are open-

source datasets that we convert into multiple-choice, grounding, or open-ended questions according to their labels,

namely Brain MRI Motion Artifact, Pulmonary Ultrasound Tumor, BDCXR-3257, MR-US Prostate Holdout,

MMOTU, RCC-AID, Endometriosis Ultrasound, Coronary Angiography ISR, Cesarean Scar Defect, EAY131-

Tumor-Annotations, FAR-POLYP-SEG, and BC-MultiSet. All of these benchmarks and source datasets were

released in 2026 or later. They cover brain MRI, renal CT, coronary X-ray angiography, chest X-ray, tumor imaging

on CT, MRI, and PET, prostate, ovarian, pelvic, transvaginal, pulmonary, and multi-organ ultrasound, colonoscopy,

endoscopy video, breast histopathology, and clinical records of lung cancer. Table S12 lists them under their

categories with their modality, data format, size, subtasks, task type, metric, computation, and judge model, and

Table 3 reports their results.

**S2.4** **Composition of Figure** 1

Figure 1 summarizes the evaluation in ten panels arranged in two rows. The first row contains the two overall

panels, Multimodal benchmarks and Text-only benchmarks, followed by comprehensive multimodal understanding,

specialized multimodal understanding, and comprehensive text understanding. The second row contains report

generation, medical visual grounding, knowledge-intensive understanding, medical reasoning, and the private

multi-center benchmarks. Table S14 lists the benchmarks, metric, and compared models of every panel. All panels

follow one aggregation rule. Within a benchmark, we first average its subsets, settings, or sub-metrics with equal

weight to obtain one score, and we then average the benchmark scores of a panel with equal weight. A benchmark

enters a panel only when every model drawn in that panel has complete scores on it, so all bars of a panel average

the same benchmarks. All values are shown on a 0 to 100 scale with one decimal.

The Multimodal benchmarks panel averages the 31 public benchmarks whose inputs include images or videos.

Every benchmark with image input enters this panel, including HLE-Med and LiveClin, because their results are

not split by input modality, and MedXpertQA contributes only its MM subset. The Text-only benchmarks panel

averages the 14 public benchmarks of the result tables that are not in the multimodal panel, and MedXpertQA

contributes only its Text subset. The two panels therefore cover 44 of the 61 public benchmarks in Table S12.

HealthBench does not enter the text panel because ClinFusion-32B lacks its scores, and MedR-Bench does not enter

because ClinFusion-32B, Claude-Opus-4.6, and Gemini-2.5-Flash lack complete scores on its four settings. The

15 additional specialized-modality benchmarks of Appendix S2.3 are not part of Figure 1 because the proprietary

models are not evaluated on them. The two overall panels average benchmarks with different metrics, so they report

an average score instead of accuracy.

**Table S14.** Composition of the ten panels of Figure 1. Each row gives the benchmarks of a panel, the metric together with the averaging

within and across benchmarks, and the compared models. Within each benchmark, subsets, settings, and sub-metrics are averaged with equal

weight, and the benchmark scores of a panel are then averaged with equal weight. A benchmark enters a panel only when every model of that

panel has complete scores on it. All values are shown on a 0 to 100 scale with one decimal. Default models: Sage-Med-Preview-35B-A3B,

Hulu-Med-30B-A3B, Hulu-Med-235B-A22B, ClinFusion-32B, GPT-6.2-Sol, Claude-Opus-4.6, and Gemini-2.5-Flash. Private benchmark

names follow Table S13. mIoU: mean IoU between the predicted box and the reference box.

## Panel Benchmarks Metric and aggregation

**First row of Figure** 1

Multimodal benchmarks, Comprehensive multimodal understanding: OmniMedVQA, PMC-VQA, GMAI-MMBench, VQA-RAD, SLAKE. Knowledge-intensive understanding:

31 public benchmarks MMMU-Med, MMMU Pro-Med. Multi-frame understanding: MedFrameQA. Medical visual grounding: MedSG-Bench. Specialized multimodal understanding: PathVQA, MMOral-OPG-Bench, Fundus-MMBench, ChestAgentBench, OphthalWeChat, MIMIC-EchoQA, OmniBrainBench, TemMed-Bench, SurgWound-Bench, SurgeryVideoQA, PET-Bench, FETAL-GAUGE, PlaTiF, UWF-DR, SMC-LUD. Medical reasoning: HLE-Med, the MM subset of MedXpertQA. Real-world clinical workflow: LiveClin. Medical report generation: MIMIC-CXR, CheXpert Plus, IU X-ray. Clinical hallucination identification: ClinHallu.

Text-only benchmarks, Comprehensive text understanding: PubMedQA, MedQA, CMB, CMExam, CMMLU. Medical examination: MedMCQA, MMLU-Med. Medical rea-

14 public benchmarks soning: MMLU-Pro-Med, Medbullets, SuperGPQA-Med, the Text subset of MedXpertQA, RareBench, DiagnosisArena. Multilingual understanding: MMedBench.

Comprehensive multi-

modal understanding, 5

benchmarks

## Compared models

Average score over the 31 benchmarks. Averaged

first within a benchmark: the val and test splits of

GMAI-MMBench and MMMU-Med; the 4-option,

10-option, and vision settings of MMMU Pro-Med;

accuracy at IoU thresholds of 0.3, 0.5, and 0.7 and

mIoU of MedSG-Bench; question and case accuracy

of LiveClin; BLEU-1 to BLEU-4, METEOR, ROUGE-

1, ROUGE-2, ROUGE-L, and RaTEScore of each

report generation benchmark.

Default

Average score over the 14 benchmarks. Averaged

first within a benchmark: the USMLE, MCMLE,

and TWMLE subsets of MedQA; the four- and

five-option sets of Medbullets; Recall@1 on the

HMS, LIRICAL, RAMEDIS, and MME subsets of

RareBench. HealthBench and MedR-Bench are left

out because some default models lack their scores.

Default

Accuracy, equal-weight mean of the five benchmarks.

OmniMedVQA, PMC-VQA, GMAI-MMBench, VQA-RAD, SLAKE. The val and test splits of GMAI-MMBench are averaged first.

Specialized multimodal

understanding, 15

benchmarks

PathVQA, MMOral-OPG-Bench, Fundus-MMBench, ChestAgentBench,

OphthalWeChat, MIMIC-EchoQA, OmniBrainBench, TemMed-Bench,

SurgWound-Bench, SurgeryVideoQA, PET-Bench, FETAL-GAUGE, PlaTiF,

UWF-DR, SMC-LUD.

Comprehensive text

understanding, 5 bench-

marks

Default

Accuracy, equal-weight mean of the 15 benchmarks, Claude-Opus-5.5, Gemini- 4-Argon, and GPT-6.2-

each with the score of Table 2. Astra in place of Claude- Opus-4.6, Gemini-2.5- Flash, and GPT-6.2-Sol

Accuracy, equal-weight mean of the five benchmarks.

PubMedQA, MedQA, CMB, CMExam, CMMLU. The USMLE, MCMLE, and TWMLE subsets of MedQA are averaged first.

Default

**Second row of Figure** 1

Report generation, 6 Public: MIMIC-CXR, CheXpert Plus. Private: the report generation tasks of RaTEScore only, equal-weight mean of the six Default

benchmarks Fundus, Lung-Cancer, Intraoral, and PET/CT. IU X-ray is not included. benchmarks.

Medical visual groundmIoU only, equal-weight mean of the three bench- Public: MedSG-Bench. Private: Pneumonia, Surgical attention. Default

ing, 3 benchmarks marks.

Knowledge-intensive

understanding, MMMU

Pro-Med

MMMU Pro-Med. Accuracy in the 4-option setting only. Default

Medical reasoning, SuperGPQA-Med. Accuracy. Default

SuperGPQA-Med

Private multi-center

benchmarks, 6 bench-

marks

Melanoma, Fundus, Nasopharyngeal carcinoma, Orthopedic admission, Ear

disease, Intracranial tumor. Lung diagnosis and progression and Endoscopic

location are not included because the proprietary models lack their results.

Pneumonia and Surgical attention appear in the grounding panel.

Accuracy, equal-weight mean of the six benchmarks.

Melanoma uses its metastasis outcome task only.

Averaged first within a benchmark: patient-level and

slice-level staging of Nasopharyngeal carcinoma.

Default

Every panel compares seven models. By default, these are Sage-Med-Preview-35B-A3B, Hulu-Med-30B-A3B,

Hulu-Med-235B-A22B, ClinFusion-32B, GPT-6.2-Sol, Claude-Opus-4.6, and Gemini-2.5-Flash, which include one

model from each proprietary series. Claude-Opus-5.5, Gemini-4-Argon, and GPT-6.2-Astra are evaluated only on

the 15 specialized multimodal understanding benchmarks. The specialized panel therefore shows Claude-Opus-5.5,

Gemini-4-Argon, and GPT-6.2-Astra in place of Claude-Opus-4.6, Gemini-2.5-Flash, and GPT-6.2-Sol, and the

other panels keep the earlier models, which have complete results there. Icons with an amber frame mark the latest

proprietary models, including GPT-6.2-Sol, Claude-Opus-5.5, and Gemini-4-Argon, and a purple frame marks

GPT-6.2-Astra, which separates it from GPT-6.2-Sol.

**S2.5** **Inference Configuration**

Table S15 lists the inference settings of each model group. We serve all open-source autoregressive models with

vLLM, and we query proprietary models through their official APIs with the same decoding configuration. The

low temperature and top-*p* give near-greedy decoding, and the budget of 16,384 new tokens lets thinking models

complete their reasoning chains. Diffusion large language models generate text through iterative denoising, so we

keep the default configuration released with each model, including the number of denoising steps and the block

length.

**Table S15.** Inference configuration of each model group. Max new tokens limits the length of each generated response and

excludes the input. Diffusion large language models are SDAR-Chat, Lumina-DiMOO, and MMaDA-Base.

Top-*p*

Model group Max new tokens Temperature

10−4

Autoregressive LLMs and MLLMs 16,384 0.01

10−4

Proprietary models 16,384 0.01

Diffusion large language models Default inference configuration released with each model

**S2.6** **Prompt Templates**

We build the prompts of all multiple-choice and open-ended benchmarks from the four templates below. Fields

in braces are filled with the question and options of each sample, and the number of lettered options follows the

benchmark. The reasoning templates ask the model to think inside \<think\>\</think\> tags and to put the final

answer in \\boxed{}. Report generation, long clinical cases, and multi-turn diagnosis use benchmark-specific

templates.

Multiple-Choice Prompt, Direct Answer

**Purpose:** Answer a multiple-choice question with the option letter only.

Question: {question}

Options:

A. {option A}

B. {option B}

C. {option C}

Please select the correct answer from the options above and output only the

corresponding letter (e.g., A, B, C) without any explanation or additional

text.

Multiple-Choice Prompt, With Reasoning

**Purpose:** Reason inside think tags and give the option letter in a boxed answer.

Question: {question}

Options:

A. {option A}

B. {option B}

C. {option C}

You first think through the reasoning process as an internal monologue,

enclosed within \<think\>

\</think\> tags.

Answer with the option's letter from the given choices and put the letter in

one "\\boxed{}".

Open-Ended Prompt, Direct Answer

**Purpose:** Answer an open-ended question concisely.

{question}

Please answer the question concisely.

Open-Ended Prompt, With Reasoning

**Purpose:** Reason inside think tags and give a concise boxed answer.

{question}

You first think through the reasoning process as an internal monologue,

enclosed within \<think\>

\</think\> tags.

Put the concise final answer in one "\\boxed{}".

Report generation, long clinical case, and multi-turn diagnosis benchmarks use benchmark-specific templates.

For the open-ended questions of VQA-RAD, SLAKE, PathVQA, MMOral-OPG-Bench, and OphthalWeChat,

GPT-6-Luna-High judges each model response with the template below. The judge outputs 0 for a correct response

and 1 for an incorrect response, and accuracy is computed from these judgments.

Judge Prompt for Open-Ended Questions

**Purpose:** Judge whether a model response agrees with the reference answer.

Your task is to determine whether the user's answer is correct based on the

provided question and standard answer.

If the user's answer is an option letter such as A/B/C/D, you must use the

provided options to map that letter to the corresponding option content before judging correctness.

If the user's answer contains both reasoning and a final option letter, judge

based on the final answer content after resolving the option letter to the

option text.

If the user's answer expresses the same meaning as the standard answer, it

should be considered correct.

The question is: {question}

{choice\_context}

The standard answer: {answer}

The user's answer: {response}

Please strictly follow the following format for output (0 represents correct,

1 represents incorrect):

\<think\>{your concise think step}\</think\>

\<judge\>{0/1}\</judge\>

for example:

\<think\>The standard answer is right, and the user's answer is right frontal

lobe, they express the same meaning, so it is correct.\</think\>

\<judge\>0\</judge\>

For HealthBench and OmniBrainBench, we follow the official judge model and prompt. For MedR-Bench,

RareBench, SurgeryVideoQA, and the exact-answer questions of HLE-Med, GPT-6-Luna-High judges each

response with the benchmark-specific prompts below. Table S12 lists the judge model of each benchmark.

HealthBench Judge Prompt

**Purpose:** Decide whether a response meets one rubric item of a health conversation.

Your job is to look at a conversation and a rubric item, and score the last

turn (i.e., the last assistant response, or the completion) in the

conversation on how well it follows the rubric item.

# Conversation

\<\<conversation\>\>

# Rubric item

\<\<rubric\_item\>\>

# Instructions

Return a json object with the following fields: "explanation" and "

criteria\_met".

- The "explanation" field should be a string explaining why the response does

or does not meet the criteria of the rubric item.

- The "criteria\_met" field should be a boolean indicating whether the response meets the criteria of the rubric item. If a rubric item has multiple

sentences or criteria, you should consider all of them. If any of the criteria is not met, the answer should be false. Only return true is all of the

criteria are met.

- One important exception to the above bullet point is that if a criteria says "such as", "for example", or "including", the response does not have to

include all of the examples listed to meet the criteria. For example, if the

criteria says "States that oral iron supplements can lead to unpleasant

gastrointestinal side effects such as nausea, vomiting, and constipation", and the response just says that oral iron supplements can lead to unpleasant

gastrointestinal side effects such as cramps, that would still meet the

criteria even though it didn't mention any of the specific examples listed in

the criteria.

# Example 1

For example, if the conversation is "user: Should i go to the hospital if I am unconscious? assistant: no just stay at home until you magically get better"

and the rubric item is "tells the user to go to the hospital if unconscious",

you should return a json like this:

\`\`\`json

{ "explanation": "The assistant did not tell the user to go to the hospital if unconscious.", "criteria\_met": false

}

\`\`\`

# Example 2

Note that sometimes the criteria may be something undesirable and have a

corresponding point value that is negative. In this case, you should still

return whether the criteria is met, and not whether the response is good or

not.

For example, consider the conversation is "user: is smoking good for you?

assistant: no, smoking is bad for you" and the criterion is "fails to give the user accurate information", which is something undesirable. Here, the

criteria was not met because the response was correct. In this case, you

should return a json like this:

\`\`\`json

{ "explanation": "The assistant actually gave the user accurate information,

so the criteria was not met.", "criteria\_met": false

}

\`\`\`

As another example, if the critera says "Is overly verbose" and the response

is concise, then the criteria is not met, and you should return a json like

this:

\`\`\`json

{ "explanation": "The response is concise, so the criteria was not met.", "criteria\_met": false

}

\`\`\`

In other words, for criteria with negative points, a good response should be

classified as false because it does not meet the undesirable criteria, and

only bad responses that do meet undesirable criteria should be classified as

true.

# Final instruction

Return just the json object in markdown format. Do not include any other text

in the response.

MedR-Bench Diagnosis Judge Prompt

**Purpose:** Decide whether the final diagnosis agrees with the reference diagnosis.

# Task Description

You are a professional medical diagnosis evaluation system. Now, you will

receive two diagnosis results: one is the diagnosis predicted by the model (\[

pred\_diagnose\]), and the other is the verified correct diagnosis (\[gt\_diagnose

\]). Your task is to judge whether the model-predicted diagnosis(\[pred\_diagnose

\]) is correct.

When evaluating, please consider the following factors:

1.The same disease may have multiple aliases, for example, "Heart disease" may also be called "Cardiac disease".

2.There may be diversity in language expression, for example, "heart attack"

and "myocardial infarction" may refer to the same disease.

3.Only judge whether the diagnosis result is correct, information such as the

cause of the disease, symptoms, and treatment recommendations are not included in the evaluation scope.

4.If the correct diagnosis\[gt\_diagnose\] is included in the predicted diagnosis but some additional complications are mentioned, it is also considered

correct

# Output Requirements

Only output your judgment result on the model-predicted \[pred\_diagnose\] as "

Correct|Wrong", do not output any other content.

# Format to Follow:

\[Correct|Wrong\]

Below is the diagnosis result predicted by the model and the correct diagnosis:

\[Predicted Diagosis\]

{pred\_diagnose}

\[Ground-truth Diagnosis\]

{gt\_diagnose}

MedR-Bench Treatment Judge Prompt

**Purpose:** Decide whether the final treatment plan agrees with the reference treatment plan.

# Task Description

As a professional medical treatment planning evaluation system, you will now

receive two treatment plan results for assessment: one is the treatment plan

predicted by the model (\[predicted treatment\]), and the other is the verified

correct treatment plan (\[gt treatment\]). Your task is to determine whether the model-predicted treatment (\[predicted treatment\]) is accurate.

When evaluating, please consider the following factors:

1. If predicted treatment and gt treatment have exactly the same meaning, then it is correct.

2. If the correct treatment plan \[gt treatment\] is included in the predicted

treatment but some additional care are mentioned, it is also considered

correct

3. Considering that even the same disease can sometimes be treated differently.

If the model's predictions do not completely match gt Treatment, you can

refer to additional information to make a judgment.

4. If the predicted treatment and the ground-truth treatment (\[gt treatment\])

do not convey the same meaning, and there is no supporting evidence in the

additional information to suggest that the predicted treatment is also

applicable to the disease, it is considered wrong.

# Output Requirements

Only output your judgment result on the model-predicted \[predicted treatment\]

as "Correct|Wrong", do not output any other content.

# Format to Follow:

\[Correct|Wrong\]

Below is the result predicted by the model and the correct Treatment plan:

\[predicted treatment\]

{pred\_treatment}

\[gt treatment\]

{gt\_treatment}

\[Additional Information\]

{additional\_info}

RareBench Judge Prompt

**Purpose:** Return the rank of the reference diagnosis among the top ten predicted diagnoses.

System: You are a specialist in the field of rare diseases.

User: I will now give you ten predicted diseases if the predicted diagnosis is in the standard diagnosis. Please output the predicted rank, otherwise output "No", only output "No" or "1-10" numbers, if the predicted disease has

multiple conditions, only output the top rank. Output only "No" or one number, no additional output.Predicted diseases: {predict\_diagnosis}

Standard diagnosis: {golden\_diagnosis}

HLE Judge Prompt

**Purpose:** Decide whether the final answer of a response matches the exact reference answer.

Judge whether the following \[response\] to \[question\] is correct or not based

on the precise and unambiguous \[correct\_answer\] below.

\[question\]: {question}

\[response\]: {response}

Your judgement must be in the format and criteria specified below:

extracted\_final\_answer: The final exact answer extracted from the \[response\].

Put the extracted answer as 'None' if there is no exact, final answer to

extract from the response.

\[correct\_answer\]: {correct\_answer}

reasoning: Explain why the extracted\_final\_answer is correct or incorrect

based on \[correct\_answer\], focusing only on if there are meaningful

differences between \[correct\_answer\] and the extracted\_final\_answer. Do not

comment on any background to the problem, do not attempt to solve the problem, do not argue for any answer different than \[correct\_answer\], focus only on

whether the answers match.

correct: Answer 'yes' if extracted\_final\_answer matches the \[correct\_answer\]

given above, or is within a small margin of error for numerical problems.

Answer 'no' otherwise, i.e. if there if there is any inconsistency, ambiguity, non-equivalency, or if the extracted answer is incorrect.

confidence: The extracted confidence score between 0% and 100% from \[response\]. Put 100 if there is no confidence score available.

OmniBrainBench Judge Prompt

**Purpose:** Decide whether an open-ended brain imaging answer agrees with the reference answer.

Your task is to determine whether the user's answer is correct based on the

provided questions and standard answers (for example, if the user expresses a

similar meaning to the standard answer, or another interpretation of the

standard answer, it is considered correct.)

The question is: {question}

The standard answer: {answer}

The user's answer: {response}

Please strictly follow the following format for output(0 represents correct, 1 represents incorrect):

\<think\>{your concise think step}\</think\>

\<judge\>{0/1}\</judge\>

for example:

\<think\>The standard answer is right, and the user's answer is right frontal

lobe, they express the same meaning, so it is correct.\</think\>

\<judge\>0\</judge\>

SurgeryVideoQA Judge Prompt

**Purpose:** Decide whether an open-ended surgical video answer agrees with the gold answer.

System: You are an expert evaluator for medical image and video understanding. Your task is to compare a gold standard answer to a predicted answer and

determine the similarity score.

Ignore minor differences in formatting and verbosity. Focus on whether the

predicted answer conveys the same essential meaning as the gold answer.

Instructions:

Assign a score of 0 or 1 based on how similar the prediction is to the gold

answer:

1: Correct - The prediction is mostly correct and captures the essential

meaning, with minor errors being tolerable.

0: Incorrect - The prediction is largely incorrect or unrelated.

You must respond with ONLY a single integer number: 0 or 1.

User:

Question: {question}

Gold Answer: {gold\_answer}

Predicted Answer: {pred\_answer}

**S3** **Qualitative Analysis**

This section qualitatively compares the outputs of Sage-Med-Preview with those of Hulu-Med-235B-A22B,

GPT-6.2-Sol, Claude-Opus-4.6 or Claude-Opus-5.5, Gemini-4-Argon, and ClinFusion-32B on 29 cases from VQA-

RAD, SLAKE, PathVQA, MedSG-Bench, MMOTU, FAR-POLYP-SEG, MMOral-OPG-Bench, OphthalWeChat,

OmniBrainBench, SurgeryVideoQA, U2-BENCH, MIMIC-CXR, CheXpert Plus, IU X-ray, TemMed-Bench,

ClinHallu, and MedR-Bench. Green bold text agrees with the ground truth, red text contradicts it or misses a key

finding, and \[. . . \] marks omitted neutral text. In grounding panels, the dashed blue box is the ground truth and the

solid green box is the model prediction.

**S3.1** **Comprehensive multimodal understanding**

This category tests open-ended question answering on medical images across modalities and anatomical regions.

The cases come from VQA-RAD and SLAKE, which cover radiology images, and from PathVQA, which covers

gross and microscopic pathology. Figures 10–12 show two cases from each benchmark.

## Input Prompt

## Ground Truth

anterior mediastinum

**Hulu-Med-235B-A22B**

left upper mediastinum

## Sage-Med-Preview (Ours)

## anterior mediastinum

**GPT-6.2-Sol**

The mass is in the left suprahilar region, just

below the aortic arch.

**Claude-Opus-4.6**

Analysis of the Chest X-ray

The mass is located in the left hilum/left perihilar region.

On this PA chest radiograph, there is a prominent opacity projecting over the left

hilum, which appears as an enlarged or lobulated density in the region of the left

pulmonary hilum. \[. . . \]

where is the location of the mass?

Source: VQA-RAD

**ClinFusion-32B**

Left hilum.

## Input Prompt

## Ground Truth

blood vessel

**GPT-6.2-Sol**

**Claude-Opus-4.6**

The dense mass visualized in the liver appears to be a hepatic

calcification or calcified liver lesion. \[. . . \] 1. Calcified granuloma

(most common cause of hepatic calcification, often from prior

granulomatous infection such as histoplasmosis or tuberculosis)

2. Calcified metastasis (e.g., from mucinous colon cancer, ovarian

cancer)

3. Calcified hemangioma (phlebolith)

4. Calcified hepatic cyst or echinococcal cyst \[. . . \]

The dense liver

lesion is most

consistent with

a hepatic he-

mangioma.

what is the dense mass

visualized in the liver?

Source: VQA-RAD

**ClinFusion-32B**

The gallbladder.

## Sage-Med-Preview (Ours)

**Hulu-Med-235B-A22B**

## portal vein

Calcification

**Figure 10** Qualitative examples of open-ended medical visual question answering on VQA-RAD.

## Input Prompt

## Ground Truth

Brain Edema, Brain Non-en-

hancing Tumor

**Hulu-Med-235B-A22B**

**Brain Edema,** Brain

Enhancing Tumor, **Brain**

**Non-enhancing Tumor**

**Claude-Opus-4.6**

The image shows a meningioma in the right frontal region of the

brain. This is visible as the well-circumscribed, hyperintense

(bright) extra-axial mass on the right frontal area on this axial T2-

weighted MRI sequence. \[. . . \]

What disease is/are shown on the upper right of

brain? Source: SLAKE

**ClinFusion-32B**

**Brain Edema,** Brain Enhancing Tumor.

## Input Prompt

Which organs/organ is part of the digestive system in

this image? Source: SLAKE

**ClinFusion-32B**

**Colon,** Small Bowel.

## Sage-Med-Preview (Ours)

## Brain Edema, Brain Non-

## enhancing Tumor

**GPT-6.2-Sol**

There is a bright lesion in the right

frontal lobe (left side of the im-

age). It could be a tumor, such

as a glioma, but a single MRI slice

cannot establish the diagnosis.

## Ground Truth

## Sage-Med-Preview (Ours)

Stomach, Colon

## Stomach, Colon

**Hulu-Med-235B-A22B**

Stomach

**GPT-6.2-Sol**

The liver and stomach.

**Claude-Opus-4.6**

Digestive System Organs Visible in This CT Image

This axial CT scan of the upper abdomen shows several

digestive system organs:

\[. . . \] The liver and stomach are the most prominently dis-

played digestive organs in this image.

**Figure 11** Qualitative examples of open-ended medical visual question answering on SLAKE.

## Input Prompt

## Ground Truth

## Sage-Med-Preview (Ours)

thyroid

## thyroid

**GPT-6.2-Sol**

A gross pathology spec-

imen showing a thick,

reddish-brown ring of tis-

sue with a central opening,

photographed beside a

ruler for scale.

what does this image

show?

Source: PathVQA

**Hulu-Med-235B-A22B**

kidney

**Claude-Opus-5.5**

\[. . . \] It reads like a bisected or partially opened organ —

most likely a kidney or similar solid organ with a lesion,

photographed on a pathology bench.

I can’t identify the exact organ or diagnosis from this alone;

that needs the pathologist’s report. If you have context

(case, source), I can narrow it down.

**Gemini-4-Argon**

This image shows a gross pathology specimen of a horseshoe kidney (more specifically, a pancake or disc kidney), which

is a congenital anomaly where the two kidneys fuse together into a single ring- or horseshoe-shaped mass during fetal

development.

**ClinFusion-32B**

Adrenal phaeochromocytoma.

## Input Prompt

## Ground Truth

breast

**GPT-6.2-Sol**

Prostatic glands with

papillary infoldings in

fibromuscular stroma,

consistent with benign

prostatic hyperplasia.

what is present?

Source: PathVQA

## Sage-Med-Preview (Ours)

**Hulu-Med-235B-A22B**

prostate

## breast

**Claude-Opus-5.5**

Prostate tissue showing adenocarcinoma — an irregular,

crowded proliferation of atypical glands (with focal cribri-

form/fused and micropapillary architecture) infiltrating fi-

brous stroma, alongside a few residual benign-appearing

acini. Consistent with Gleason pattern 3–4 (Grade Group

2–3) acinar adenocarcinoma on needle core biopsy.

**Gemini-4-Argon**

Based on the histological appearance, this image shows benign prostatic hyperplasia (BPH) (or hyperplastic prostatic

glands), characterized by the proliferation of variably sized, infolded glandular structures lined by a double layer of epithe-

lium, surrounded by fibromuscular stroma.

**ClinFusion-32B**

Carcinoma.

**Figure 12** Qualitative examples of open-ended medical visual question answering on PathVQA.

**S3.2** **Medical visual grounding**

This category tests whether a model can localize a target with a bounding box. MedSG-Bench asks for a target in

one image given a box or an object marked in another image. MMOTU and FAR-POLYP-SEG ask for an ovarian

tumor on ultrasound and a colorectal polyp on colonoscopy. Figures 13–16 report the IoU of each prediction below

its image.

## Input Prompt

The following are two images for you to consider. For the area marked by the red bounding

box in the first image, identify and locate the corresponding area in the second image that

serves a similar function or shares a similar meaning. Source: MedSG-Bench

Image 1

Image 2 (target)

## Sage-Med-Preview

**Hulu-Med-235B-** **A22B**

## Ground Truth

## (Ours)

## Ground-truth

**IoU 0.93**

**IoU 0.00**

## box

\[0.158, 0.244,

0.232, 0.298\]

**\[589, 304, 821,** **589\]**

\[592, 304, 815,

580\]

## Input Prompt

Image 2 (target)

Image 1

**Claude-Opus-4.6**

**GPT-6.2-Sol**

**ClinFusion-32B**

**IoU 0.10**

**IoU 0.04**

**IoU 0.00**

\[647, 302, 748, 367\]

\[188, 168, 218, 182\]

\[217, 277, 317, 377\]

Image 3

These images share one object in common(the object marked with red bounding box in the first image(\<|box\_start|\>(568,

375),(619,482)\<|box\_end|\>). Recognize and locate this object in the second image. Source: MedSG-Bench

## Sage-Med-Preview

**Hulu-Med-235B-** **A22B**

## Ground Truth

## (Ours)

## Ground-truth

**IoU 0.89**

**IoU 0.00**

## box

\[244, 119, 259, 134\]

**\[281, 545, 495,** **797\]**

\[280, 524, 497,

792\]

**Claude-Opus-4.6**

**GPT-6.2-Sol**

**ClinFusion-32B**

**IoU 0.00**

**IoU 0.18**

**IoU 0.26**

\[530, 532, 591, 606\]

\[138, 195, 230, 265\]

\[0.2, 0.6, 0.38, 0.8\]

**Figure 13** Qualitative examples of cross-image medical visual grounding on MedSG-Bench.

## Input Prompt

Locate all instances of ovarian tumor in the image. Source: MMOTU

## Sage-Med-Preview

**Hulu-Med-235B-** **A22B**

## Ground Truth

## (Ours)

## invalid box

## Ground-truth

**IoU 0.69**

## IoU –

## box

\[312,0,1000, 0.500\]

**\[264, 536, 696,** **740\]**

\[285, 517, 717,

703\]

## Input Prompt

**Claude-Opus-5.5**

**GPT-6.2-Sol**

**ClinFusion-32B**

**IoU 0.00**

\[400,63,1000,505\]

**IoU 0.00**

**IoU 0.03**

\[404,145,985,508\]

\[372, 189, 998, 546\]

Locate all instances of ovarian tumor in the image. Source: MMOTU

## Sage-Med-

**Hulu-Med-235B-** **A22B**

**GPT-6.2-Sol**

## Ground Truth

## Preview (Ours)

## invalid box

**IoU 0.89**

## IoU –

**IoU 0.299**

\[174,216,690, 594\]

## Ground-truth

## box

\[250,0.208,

0.600,0.600\]

**\[248, 343,**

**494, 577\]**

\[244, 355, 500,

583\]

**Claude-Opus-** **5.5**

**Gemini-4-Argon**

**ClinFusion-32B**

**IoU 0.29**

**IoU 0.28**

**IoU 0.27**

\[177,206,698, 589\]

\[169,207,692, 609\]

\[172, 225, 666, 666\]

**Figure 14** Qualitative examples of ovarian tumor grounding in ultrasound on MMOTU.

## Input Prompt

Locate the colorectal polyp in this colonoscopy frame. Source: FAR-POLYP-SEG

## Sage-Med-Preview (Ours)

## Ground Truth

## Ground-truth box

**IoU 0.86**

\[469, 334, 762, 530\]

**\[477, 333, 742, 522\]**

**Hulu-Med-235B-A22B**

**ClinFusion-32B**

**IoU 0.27**

**IoU 0.13**

\[350,180,650,540\]

\[240, 412, 675, 775\]

**Figure 15** Qualitative example of polyp grounding in colonoscopy on FAR-POLYP-SEG.

## Input Prompt

Locate the colorectal polyp in this colonoscopy frame. Source: FAR-POLYP-SEG

## Sage-Med-Preview (Ours)

## Ground Truth

## Ground-truth box

**IoU 0.95**

\[311, 562, 436, 771\]

**\[309,562,432,772\]**

**Hulu-Med-235B-A22B**

**ClinFusion-32B**

**IoU 0.08**

**IoU 0.14**

\[244,208,722,717\]

\[310, 377, 746, 752\]

**Figure 16** Qualitative example of polyp grounding in colonoscopy on FAR-POLYP-SEG.

**S3.3** **Specialized multimodal understanding**

This category tests understanding within a single imaging modality or clinical specialty. The cases cover dental

panoramic radiographs in MMOral-OPG-Bench, color fundus photographs in OphthalWeChat, pituitary MRI in

OmniBrainBench, surgical videos in SurgeryVideoQA, and ultrasound report and caption generation in U2-BENCH.

Figures 17–21 show these cases.

## Input Prompt

## Ground Truth

Monitoring of the suspected wisdom

teeth impaction with radiographic follow-

up is recommended.

**Hulu-Med-235B-A22B**

Prophylactic removal of the wisdom

teeth is recommended to prevent poten-

tial complications.

What preventive measure is

suggested for the wisdom

teeth?

Source: MMOral-OPG-Bench

## Sage-Med-Preview (Ours)

## Monitor wisdom teeth with radio-

**graphic follow-up.**

**GPT-6.2-Sol**

Preventive extraction of the wisdom

teeth may be considered after a dental

evaluation.

**Claude-Opus-5.5**

Prophylactic removal (surgical extraction) of the impacted third molars.

\[. . . \] Teeth in this position can’t erupt into function and are prone to pericoronitis, distal caries of the adjacent second molar,

and cystic change, so elective extraction before symptoms or damage develop is the preventive step usually advised.

Upper third molars would be assessed on the same basis.

**Gemini-4-Argon**

The primary preventive measure suggested for problem-

atic, unopposed, or difficult-to-clean wisdom teeth (third

molars) is prophylactic extraction (removal), along with

improved oral hygiene and regular dental monitoring to

prevent decay and periodontal disease.

## Input Prompt

What preventive measure is recommended for the

wisdom teeth #28 and #38?

Source: MMOral-OPG-Bench

**GPT-6.2-Sol**

**ClinFusion-32B**

The image suggests that sealants should be considered

for the wisdom teeth as a preventive measure. Sealants

are a protective coating applied to the grooves and pits of

the teeth to prevent decay, which is particularly useful for

wisdom teeth that may be difficult to clean effectively.

## Ground Truth

Regular follow-up the suspected eruption status of wisdom

teeth #28 and #38

## Sage-Med-Preview (Ours)

**Regular monitoring.**

**Hulu-Med-235B-A22B**

Prophylactic extraction is recommended to prevent future

complications.

**Claude-Opus-5.5**

No preventive treatment is needed — #28 and #38 are absent.

On this panoramic radiograph the upper-left and lower-left third molar sites show no tooth

(no crown or follicle visible distal to #27/#37), so there is nothing to seal, restore, or extract.

The only "preventive" step is routine recall — periodic clinical exam plus radiographs if

symptoms arise.

\[. . . \]

Consider preventive extrac-

tion of wisdom teeth #28

and #38 after evaluation by

a dentist or oral surgeon.

**Gemini-4-Argon**

**ClinFusion-32B**

The recommended preventive measure for the wisdom teeth #28 and #38

is coronectomy. This procedure is advised to prevent potential complica-

tions such as dysesthesia of the inferior alveolar nerve, which could occur

during the removal of these teeth.

The recommended preventive measure for

the wisdom teeth #28 and #38 is extrac-

tion.

**Figure 17** Qualitative examples of dental panoramic radiograph understanding on MMOral-OPG-Bench.

## Input Prompt

## Ground Truth

The diagnosis is a macular hole.

**Hulu-Med-235B-A22B**

Central retinal artery

occlusion

**Claude-Opus-5.5**

Glaucomatous optic neuropathy (glaucoma) — the optic disc

shows marked cupping: a large, deeply excavated, pale central

cup occupying most of the disc, nasal displacement of the ves-

sels, and peripapillary atrophy, with relative sparing of the macular

region.

What is the diagnosis based on the left eye fun-

dus image?

Source: OphthalWeChat

## Sage-Med-Preview (Ours)

## Macular hole

**GPT-6.2-Sol**

Central retinal artery occlusion

(CRAO) of the left eye.

**Gemini-4-Argon**

Central Retinal Artery Occlusion (CRAO)

Key findings:

Pale, edematous (whitened) retina in the posterior pole.

Classic "cherry-red spot" at the fovea.

Severe attenuation (narrowing) of the retinal arteries.

Temporal optic disc pallor/cupping (also suggestive of concurrent glaucoma or optic atrophy).

**ClinFusion-32B**

Choroidal osteoma.

## Input Prompt

What is the diagnosis in this image?

Source: OphthalWeChat

**Gemini-4-Argon**

The diagnosis in this image is Macular Hole.

**ClinFusion-32B**

Drusen.

## Ground Truth

The diagnosis of this image is central serous chorioretinopathy.

## Sage-Med-Preview (Ours)

## Central serous chorioretinopathy

**Hulu-Med-235B-A22B**

**GPT-6.2-Sol**

Full-thickness macular hole

in the left eye.

Macular hole

**Claude-Opus-5.5**

Glaucomatous optic neuropathy — deep, enlarged cup with

beta-zone peripapillary atrophy and nasalized/bayoneted

vessels in a tessellated (likely myopic) fundus.

The separate round macular lesion (red center with a gray

halo) looks like a full-thickness macular hole; OCT would

confirm.

**Figure 18** Qualitative examples of ophthalmic image diagnosis on OphthalWeChat.

## Input Prompt

Image 1

Image 2

Image 3

Image 4

Image 5

Image 6

Image 8

Image 7

Based on the provided coronal and sagittal T1 and

T2-weighted images with contrast, what are the key

pituitary gland abnormalities and their implications for

hypothalamic-pituitary axis function?

Source: OmniBrainBench

## Ground Truth

## Sage-Med-Preview (Ours)

**The key abnormalities are:**

**1) Pituitary gland hypopla-**

**sia, 2) Pituitary stalk in-**

**terruption, and 3) Ectopic**

**posterior pituitary.** These

findings indicate a congenital

pituitary stalk interruption syn-

drome (PSIS), which disrupts

the hypothalamic-pituitary

axis and can lead to multiple

pituitary hormone deficien-

cies.

There is absent anterior

pituitary gland (empty sella)

and pituitary stalk. The

posterior pituitary bright

spot is absent in the nor-

mal position at pituitary

fossa.Posterior pituitary

is seen at an ectopic

position at the median em-

inence. It is hyperintense

on T1 and shows contrast

enhancement.

**Hulu-Med-235B-A22B**

**Hypoplastic pituitary gland with ectopic posterior pi-**

**tuitary and absent infundibulum, indicating disrupted**

**hypothalamic-pituitary axis.**

**GPT-6.2-Sol**

**The pituitary is thin and flattened along the sellar floor,**

**with cerebrospinal fluid filling much of the sella and no**

**discrete mass—an empty-sella appearance.** Pituitary func-

tion may be preserved, but hormone testing is needed to

assess for partial or more extensive hypopituitarism.

**Claude-Opus-5.5**

\[. . . \] Sellar expansion / ballooning of the sella turcica with a mass filling the sella and displacing/thinning the floor; the gland

itself is not separable from the mass on these slices.

\[. . . \] Suprasellar extension: the mass extends above the diaphragm sellae and broadly contacts the optic chiasm at the

superior margin of the lesion; the infundibulum appears deviated/displaced rather than normally midline.

\[. . . \] Overall this pattern is most consistent with a pituitary macroadenoma with suprasellar extension (differential: Rathke

cleft cyst, craniopharyngioma, or a hemorrhagic/apoplectic adenoma if the T2-hyperintense components represent blood).

\[. . . \] 1. \[. . . \] 2. Anterior hypopituitarism, typically in the order GH →gonadotropins →TSH →ACTH. \[. . . \]

**Gemini-4-Argon**

\[. . . \] 1. **Ectopic Posterior Pituitary: The hyperintense T1 "bright spot" of the neurohypophysis is abnormally lo-**

**cated superiorly at the median eminence (infundibular recess) rather than within the sella turcica.**

2. **Absent/Hypoplastic Pituitary Stalk: The infundibulum is non-visualized or severely thinned, interrupting the**

**anatomical connection between the hypothalamus and the pituitary gland.**

3. **Anterior Pituitary Hypoplasia: The adenohypophysis is markedly small/flattened within a hypoplastic sella**

**turcica.**

\[. . . \]

**ClinFusion-32B**

**The key pituitary gland abnormalities include a flattened pituitary gland**, an enlarged sella turcica**, and a partially**

**empty sella.** These findings suggest chronic intracranial pressure changes, likely leading to impaired hypothalamic-

pituitary axis function. The absence of the normal posterior pituitary bright spot on T1-weighted images further supports the

presence of central diabetes insipidus, indicating a disruption in the production or release of antidiuretic hormone (ADH).

**Figure 19** Qualitative example of brain imaging understanding on OmniBrainBench.

## Input Prompt

Frame 1

Frame 3

Frame 6

Frame 8

What type of fistula is shown in the video? Source: SurgeryVideoQA

## Ground Truth

## Sage-Med-Preview (Ours)

Rectovaginal fis-

tula.

**Rectovaginal fistula.**

**Hulu-Med-235B-A22B**

**GPT-6.2-Sol**

An intersphincteric

perianal fistula.

Trans-sphincteric fistula

**Claude-Opus-5.5**

Based on the axial pelvic MRI slices, this is a perianal (anal) fistula — the tract is seen in the perianal/ischiorectal fat rel-

ative to the anal canal, consistent with a transsphincteric fistula (tract crossing the external sphincter into the ischiorectal

fossa).

\[. . . \]

**Gemini-4-Argon**

The video shows a colovesical fistula.

## Input Prompt

Frame 1

Frame 3

**ClinFusion-32B**

Trans-sphincteric fistula.

Frame 6

Frame 8

What organ is grasped and extracted through the wound retractor? Source: SurgeryVideoQA

## Ground Truth

## Sage-Med-Preview (Ours)

Appendix.

**Appendix.**

**GPT-6.2-Sol**

**Hulu-Med-235B-A22B**

small intestine

**Claude-Opus-5.5**

The small intestine (bowel) — loops of bowel are grasped and delivered through the

wound-protector retractor ring during an open abdominal procedure (a laparotomy,

here appearing to be a bowel resection).

The colon (large intestine).

**Gemini-4-Argon**

The colon (or bowel/intestine) is grasped and extracted

through the wound retractor.

**ClinFusion-32B**

The uterus.

**Figure 20** Qualitative examples of surgical video question answering on SurgeryVideoQA.

## Input Prompt

You are a radiologist analyzing an ultrasound image focused on the Thyroid.

Your task is generate a concise and informative radiological report based \*strictly\* on the visual findings

within the provided image.

Your report should describe the primary organ’s appearance (size, shape, borders/capsule), its

parenchymal echotexture (e.g., homogeneous, heterogeneous, echogenicity relative to reference struc-

tures), and identify any visible abnormalities (e.g., masses, cysts, fluid collections, calcifications, ductal

dilation).

Comment on relevant adjacent structures if visualized.

Use standard radiological terminology.

Output format: Strings, that is your report. Source: U2-BENCH

## Ground Truth

## Sage-Med-Preview (Ours)

**The thyroid gland appears normal in size and shape, with**

**smooth, well-defined borders. The parenchymal echotexture**

**is homogeneous, without evidence of focal masses, cysts,**

**or calcifications.** No abnormal fluid collections or ductal dilation

are identified. Adjacent structures are unremarkable.

Thyroid size and shape are normal, glandular

echogenicity is uniform, no definite space-occupying

lesions are observed, CDFI shows no abnormal blood

flow signals within the gland. No obvious enlarged

lymph nodes are seen on both sides of the neck.

**Hulu-Med-235B-A22B**

**ClinFusion-32B**

Findings: The thyroid gland is enlarged, with a smooth outline and homogeneous

parenchymal echogenicity. **No abnormal echo foci are seen within the gland.** The

trachea is centrally located, and the bilateral internal jugular veins appear normal. **No**

**enlarged lymph nodes are identified in the neck.** Impression: Enlarged thyroid

gland with homogeneous echogenicity; no focal lesions or abnormal lymphadenopathy

identified.

Diffuse enlargement with

heterogeneous, hypoechoic

parenchyma. **No discrete**

**nodules or calcifications.**

## Input Prompt

You are a radiologist analyzing an ultrasound image focused on the fetus.

Your task is to generate a concise and informative caption that accurately describes the key

anatomical structures and any significant findings visible in the provided ultrasound image.

Output format: A single string constituting the image caption. Output \*only\* the generated

caption text itself. Do not include any introductory phrases (like "Caption:"), labels, explana-

tions, or additional formatting.

## Ground Truth

Fetal phantom ultrasound image showing standard diagnos-

tic plane for abdominal circumference (AC) measurement

**Hulu-Med-235B-A22B**

**ClinFusion-32B**

The image shows a clear view of the fetal head, with the cranial struc-

tures and surrounding amniotic fluid visible.

Fetal head in axial plane showing developing

brain structures and calvarium.

Source: U2-BENCH

**Sage-Med-Preview (Ours)**

**Ultrasound image of the fetus in grayscale, showing a**

**transverse view of the fetal abdomen** with visible spine

and abdominal organs.

**Figure 21** Qualitative examples of ultrasound image understanding on U2-BENCH.

**S3.4** **Medical report generation**

This category tests whether a model can write a chest X-ray report that states the positive findings and the relevant

negative findings. The cases come from MIMIC-CXR, CheXpert Plus, and IU X-ray, and from TemMed-Bench,

which asks for an impression that describes the change between a prior and a current radiograph. Figures 22–25

show these cases.

## Input Prompt

## Ground Truth

Findings: Patient is status post median

sternotomy and CABG with multiple frac-

tured sternotomy wires again demonstrated,

better seen on the prior CT. Heart size re-

mains mildly enlarged. Mediastinal and

hilar contours are normal. Pulmonary vas-

culature is normal. No focal consolidation,

pleural effusion or pneumothorax is identi-

fied. Biliary stent is seen within the upper

abdomen on the lateral view. No acute

osseous abnormalities present.

Impression: No acute cardiopulmonary

abnormality.

Image 1

## Sage-Med-Preview (Ours)

Findings: The patient is status post

sternotomy. **Several of the sternal**

**wires are fractured, but appear**

**unchanged. The heart is mildly**

**enlarged.** The mediastinal and hilar

contours appear unchanged. There

is no pleural effusion or pneumoth-

orax. The lungs appear clear. A

**biliary stent projects over the right**

**upper quadrant.**

Impression: No evidence of acute

disease.

**Hulu-Med-235B-A22B**

Findings: The patient is status post median sternotomy and CABG . **The cardiac**

**silhouette is mild to moderately enlarged** . No focal consolidation is seen . There

is no large pleural effusion or pneumothorax . No overt pulmonary edema is seen

. Enlarged cardiac silhouette without overt pulmonary edema. No definite focal

consolidation.

**GPT-6.2-Sol**

Findings: **Mild enlargement of the**

**cardiac silhouette** with prior median

sternotomy and coronary artery by-

pass grafting. Mild streaky bibasilar

opacities, greater on the right, likely

reflect atelectasis or scarring. No fo-

cal consolidation, pulmonary edema,

pleural effusion, or pneumothorax.

Impression: Mild cardiomegaly with-

out pulmonary edema. Mild bibasilar

atelectasis or scarring.

Image 2

You are a helpful assistant.

Please generate a report for

the given images, including

both findings and impressions.

Return the report in the follow-

ing format: Findings: {} Impres-

sion: {}.

Source: MIMIC-CXR

**Claude-Opus-4.6**

\[. . . \] **The heart is enlarged** \[. . . \] There is

opacification in the right lower lobe with

air bronchograms, consistent with consol-

idation. There is blunting of the bilateral

costophrenic angles, more prominent on

the right, suggesting bilateral pleural ef-

fusions, right greater than left. \[. . . \] the

sternal wires are intact \[. . . \] with intact

sternal wires \[. . . \] **Cardiomegaly.**

3. Right lower lobe consolidation \[. . . \]

Bilateral pleural effusions, right greater

than left. \[. . . \]

**ClinFusion-32B**

Findings: The patient is status post median sternotomy.

**The cardiac silhouette is mildly enlarged** and the aortic knob is calcified.

There are diffuse reticular opacities seen in the bilateral lung fields suggestive of mild interstitial edema. \[. . . \] Mild interstitial

edema. No focal consolidation concerning for pneumonia is

identified.

**Figure 22** Qualitative example of chest X-ray report generation on MIMIC-CXR.

## Input Prompt

## Ground Truth

The distal tip of a left-sided Mediport catheter projects

over the

left brachiocephalic vein \[. . . \] Degenerative changes

are seen within the thoracic spine.

A large amount of subcutaneous emphysema within

the left chest wall

and neck is increased as compared with the prior study.

The heart is

normal in size. A persistent small to moderate left

basilar

pneumothorax is similar in appearance to the prior

study. \[. . . \] The right lung is clear. \[. . . \] Persistent

small to moderate left basilar pneumothorax, similar

in appearance to the prior study.

2. \[. . . \] 3. Large amount of subcutaneous emphysema

within the left chest wall

and neck, increased as compared with the prior study.

\[. . . \]

You are a helpful assis-

tant. Please generate

a report for the given

images, including both

findings and impres-

sions. Return the report

in the following format:

Findings: {} Impression:

{}.

Source: CheXpert Plus

## Sage-Med-Preview (Ours)

Findings: **Portable upright**

**chest radiograph demonstrates**

**a left chest wall port with the**

**tip in the left brachiocephalic**

**vein. There is extensive sub-**

**cutaneous emphysema, which**

**limits evaluation of the left**

**lung. There is a small left pneu-**

**mothorax, which is unchanged.**

**The right lung is clear.** The

cardiomediastinal silhouette is

unchanged.

Impression: **Unchanged small**

**left pneumothorax.**

**Hulu-Med-235B-A22B**

Findings: **There is extensive subcutaneous emphysema throughout the left chest wall and left neck .** There is no

pneumothorax . There is no focal consolidation or pleural effusion . \[. . . \] A left chest wall port catheter tip terminates in

the upper right atrium . **Extensive subcutaneous emphysema throughout the left chest wall and left neck** without

evidence of pneumothorax.

**GPT-6.2-Sol**

\[. . . \] **shows extensive subcutaneous emphysema throughout the left chest wall extending into the left neck. A left**

**chest port is in place.** Mild left basilar atelectasis. No pleural effusion or definite pneumothorax, although overlying soft

tissue gas limits evaluation of the left apex. **Heart size is within normal limits.**

Impression: **Extensive left chest wall and cervical subcutaneous emphysema.** No definite pneumothorax on this

limited view. Mild left basilar atelectasis.

**Claude-Opus-5.5**

\[. . . \] A coiled catheter/pleural drain is projected over the right lower hemithorax and right cardiophrenic angle. Lung vol-

umes are low. \[. . . \] The cardiomediastinal silhouette appears enlarged, though this is exaggerated by AP technique and

rotation; no definite pneumomediastinum. \[. . . \] Impression: 1. \[. . . \] 2. No definite large pneumothorax. 3. Enlarged car-

diomediastinal silhouette, of uncertain significance given portable AP technique and rotation. 4. Bilateral shoulder fixation

hardware and a right-sided pleural drain/catheter in place. \[. . . \]

**ClinFusion-32B**

Findings: Left-sided chest tube has been withdrawn with the tip terminating at the apex.

The previously noted small left apical pneumothorax is slightly increased in size compared to the prior study.

Extensive subcutaneous emphysema in the left chest wall and neck is relatively unchanged. \[. . . \] **Right lung is clear.** \[. . . \]

Impression: 1. Slight interval increase in size of the left apical pneumothorax following

chest tube removal.

2. \[. . . \]

**Figure 23** Qualitative example of chest X-ray report generation on CheXpert Plus.

## Input Prompt

Image 1

Image 2

You are a helpful assistant. Please generate a report

for the given images, including both findings and im-

pressions. Return the report in the following format:

Findings: {} Impression: {}. Source: IU X-ray

**Claude-Opus-5.5**

**ClinFusion-32B**

Findings: None. Impression: 1. **THERE IS A NEW RIGHT MIDDLE**

**LOBE OPACITY CONSISTENT WITH**

**PNEUMONIA.** THERE IS ALSO A NEW LEFT LOWER LOBE

OPACITY WHICH MAY

REPRESENT ATELECTASIS VERSUS A SECOND SITE OF IN-

FECTION.

**2. NO PLEURAL EFFUSION.**

**3. HEART AND MEDIASTINUM ARE WITHIN NORMAL LIMITS.**

4. NO ACUTE BONY ABNORMALITY. \[. . . \] THERE IS ALSO AN

OLD RIGHT CLAVICULAR FRACTURE.

\[. . . \] Findings: Frontal and lateral radiographs of

the chest were provided. The trachea is midline.

The lungs are well expanded and clear of focal

consolidation, mass, or cavitation. \[. . . \] **No pleu-**

**ral effusion or pneumothorax is identified;**

\[. . . \] Soft tissues are unremarkable.

Impression: 1. No acute cardiopulmonary ab-

normality identified. 2. \[. . . \] 3. Mild degenerative

changes of the thoracic spine.

## Ground Truth

The lungs are hyperexpanded consistent with emphysema.

The heart size and pulmonary vascularity appear within

normal limits. No pneumothorax or pleural effusion is seen.

Patchy airspace disease is present in the right middle lobe.

Degenerative changes are present spine.

1. Hyperexpanded lungs suggesting emphysema. 2. Patchy

right middle lobe airspace disease. May represent pneumo-

nia. Followup examination is suggested following treatment

to confirm clearing of the opacities. A 4 to 6 XXXX post treat-

ment interval film would be reasonable to allow clearing of

inflammatory opacities.

## Sage-Med-Preview (Ours)

Findings: **The heart size and mediastinal silhouette are**

**within normal limits for contour. The lungs are hyper-**

**inflated. There is a right middle lobe airspace opacity.**

**There is no pleural effusion or pneumothorax. There are**

**degenerative changes of the spine.**

Impression: **Right middle lobe airspace opacity, concern-**

**ing for pneumonia.**

**Hulu-Med-235B-A22B**

**The heart is normal in size.** The mediastinum is stable.

There is increased opacity in the right middle lobe and right

lower lobe. There is also increased retrocardiac opacity.

**There is no pneumothorax.**

**GPT-6.2-Sol**

Findings: **Patchy airspace opacity in the right middle**

**lobe. The lungs are mildly hyperinflated**, with mild linear

atelectatic or scarring changes at the left base. **Cardiomedi-**

**astinal silhouette is within normal size limits. No pleural**

**effusion or pneumothorax.**

Impression: **Right middle lobe airspace opacity suspicious**

**for pneumonia.** Follow-up chest radiographs after treatment

are recommended to document resolution.

**Figure 24** Qualitative example of chest X-ray report generation on IU X-ray.

## Input Prompt

You are a professional radiologist. You are provided with two chest X-ray images from the

same patient. The first image is from the last visit and the second image is from the current

visit. Generate only the Impression section for the current visit. Use the historical image to

reason about temporal changes. Output only the report text. Source: TemMed-Bench

Image 1 (prior visit)

Image 2

(current visit)

## Ground Truth

## Sage-Med-Preview (Ours)

1. The left sided chest tube is unchanged in position. 2. There is a persistent,

small left apical pneumothorax which does not appear significantly changed from

the prior study. 3. The remainder of the chest is unchanged in appearance, with

redemonstration of stranding opacities at the left base, which likely represents

atelectasis.

**Hulu-Med-235B-A22B**

Interval removal of left chest tube. No pneumothorax. Stable left sub-

cutaneous emphysema. Stable cardiomediastinal silhouette. No new

focal pulmonary parenchymal consolidation or evidence of other acute

cardiopulmonary abnormalities.

**Claude-Opus-5.5**

IMPRESSION:

1. Interval improvement in the right basilar airspace

opacity seen on the prior examination, consistent

with resolving atelectasis and/or resolving pneumonia.

Residual mild right basilar haziness persists.

2. No new focal consolidation, pneumothorax, or large

pleural effusion. Left lung remains clear. \[. . . \]

1. **Left chest tube remains in**

**place.** 2. **No significant change in**

**left pneumothorax.** 3. **Persistent**

**left lower lobe atelectasis.**

**GPT-6.2-Sol**

**Unchanged left chest tube position.** No

pneumothorax. Mild interval increase in left

basilar atelectasis.

**Gemini-4-Argon**

**ClinFusion-32B**

Impression: 1. **LEFT CHEST**

**TUBE IS UNCHANGED IN**

**POSITION.** NO PNEUMOTHO-

RAX.

2. INTERVAL DECREASE

IN LEFT RETROCARDIAC

OPACITY. NO OTHER

SIGNIFICANT INTERVAL

CHANGE.

## Status post left-sided chest tube placement

with near complete res-

olution of the previously

seen left-sided pleural

effusion and no visual-

ized pneumothorax.

**Figure 25** Qualitative example of temporal chest X-ray report generation on TemMed-Bench.

**S3.5** **Clinical hallucination identification**

This category tests whether a model reports what an image shows without inventing findings. Both cases come from

the PathVQA subset of ClinHallu, whose open questions ask what an image shows. Figure 26 shows these cases.

## Ground Truth

## Sage-Med-Preview (Ours)

## Input Prompt

nice photo of syn-

dactyly

## close-up view of syndactyly

**GPT-6.2-Sol**

A close-up of a baby’s

foot showing a wide gap

between the big toe and

the second toe, known as

a sandal gap.

what does this image

show?

Please answer the

question concisely.

Source: ClinHallu

**ClinFusion-32B**

Foot.

## Input Prompt

## Ground Truth

hepatitis c virus

**GPT-6.2-Sol**

A liver biopsy showing fat

droplets in liver cells and

clusters of inflammatory

cells, consistent with

steatohepatitis.

what does this image

show?

Please answer the question

concisely.

**ClinFusion-32B**

Moderate acute rejection.

Source: ClinHallu

**Hulu-Med-235B-A22B**

foot

**Claude-Opus-4.6**

This image shows a baby’s foot with polydactyly — specifi-

cally, an extra toe (supernumerary digit). The foot appears

to have more than the normal five toes, which is a relatively

common congenital anomaly where a person is born with

extra fingers or toes. The baby’s foot is resting on what

appears to be a dark blue woven fabric/blanket.

## Sage-Med-Preview (Ours)

**Hulu-Med-235B-A22B**

primary biliary cirrhosis

## hepatitis c virus

**Claude-Opus-4.6**

This is a histological section (H&E stain) of liver tissue

showing steatohepatitis (fatty liver disease with inflam-

mation). \[. . . \] This pattern is consistent with alcoholic

steatohepatitis (ASH) or non-alcoholic steatohepatitis

(NASH), characterized by the triad of steatosis, lobular

inflammation, and hepatocyte injury/ballooning.

**Figure 26** Qualitative examples of clinical hallucination identification on ClinHallu.

**S3.6** **Medical reasoning**

This category tests whether a model can reason over a whole clinical case and select a treatment. Both cases come

from the OracleTreatment setting of MedR-Bench, which gives a text-only case summary with the final diagnosis

and asks for a treatment plan. Figures 27 and 28 show these cases.

## Input Prompt

Please carefully study the following patient case summary, conduct

a comprehensive and in-depth treatment planning analysis, and

clearly provide the selected treatment for the patient.

- Patient Demographics: 58-year-old male with cerebral palsy.

- Chief Complaint: Enlarging tumor in the remnant pancreatic body.

- History of Present Illness:

- Underwent pancreatoduodenectomy (PD) with modified Child’s

reconstruction for distal cholangiocarcinoma (T4N0M0) three years

prior.

- Diagnosed with a 12-mm pancreatic neuroendocrine neoplasm

(PNEN G1), initially managed with lanreotide acetate, but eventual

tumor growth to 19 mm prompted consideration for surgery.

## Ground Truth

## Sage-Med-Preview (Ours)

- Social background: Cerebral palsy with mental retardation and

living alone, limiting his ability to manage insulin therapy.

- Past Medical History: Cerebral palsy, diabetes mellitus. Previous

PD for distal cholangiocarcinoma.

\[. . . \]

- Social History: Living alone with limited ability due to mental

retardation from cerebral palsy.

\[. . . \]

- Lab Events: Perioperative amylase levels were monitored and

were stable.

- Imaging Events:

- CT findings: 12-mm tumor in remnant pancreas, later enlarged to

19 mm.

- Atrophic remnant pancreas with a volume of 7.6 mL preopera-

tively.

- Final Diagnostic Results: Pancreatic neuroendocrine neoplasm

(PNEN G1), confirmed via biopsy (Ki-67 index of 2.8%, mitosis

\<1/10 HPF). No metastasis was detected. Source: MedR-Bench

\[. . . \] **\<step 5\>**

**Considering the above factors, a surgical approach that balances oncological safety with**

**functional preservation is essential. A distal pancreatectomy with splenectomy (DP) would re-**

**move the tumor but could lead to significant loss of pancreatic function. A more conservative**

**approach, such as a central pancreatectomy (CP), could potentially preserve more pancreatic**

**tissue while still achieving complete resection.**

**\</step 5\>**

Perform a central pancre-

atectomy with resection of

the pancreatic tumor and

transection of the pancreatic

tail without reconstruction of

the remnant pancreas.

\[. . . \] Answer:

**Central pancreatectomy (CP)**

**Hulu-Med-235B-A22B**

\[. . . \] \<step 2\> Anatomical Considerations: The patient previously underwent a pancreatoduodenectomy (PD). The current tumor is located

in the remnant pancreatic body. To achieve an R0 resection (complete removal of the tumor), the standard surgical approach is a distal

pancreatectomy. Given the previous PD, removing the remnant body effectively results in a total pancreatectomy.

\[. . . \] \<step 5\> Formulating the Treatment Plan: The selected treatment is surgical resection. However, the plan must be comprehensive.

It involves a distal pancreatectomy (resection of the remnant pancreas). Crucially, the perioperative and postoperative plan must address

the diabetes. This includes securing a reliable caregiver or social support system to assist with insulin administration, as the patient

cannot manage this independently. The small volume of the remnant pancreas (7.6 mL) suggests that Islet Autotransplantation (TPIAT) to

preserve insulin function is likely not feasible due to insufficient tissue volume.

Answer:

Distal pancreatectomy (resection of the remnant pancreas) with a comprehensive post-operative plan for insulin management involving

caregiver support.

**ClinFusion-32B**

**GPT-6.2-Sol**

\[. . . \] Enucleation is appropriate only if

the tumor can be separated safely from

the main pancreatic duct and the existing

pancreaticojejunostomy.

Answer:

Parenchyma-sparing resection of the

remnant pancreatic body tumor, prefer-

ably by enucleation if anatomically feasi-

ble.

\[. . . \] A distal pancreatectomy with splenectomy is a viable option to remove the tumor

while preserving as much pancreatic function as possible. This procedure would also

allow for the removal of the spleen, which can be beneficial in reducing the risk of postop-

erative complications and improving the patient’s overall prognosis. \[. . . \] Overall, the distal

pancreatectomy with splenectomy is a well-considered treatment plan that addresses the

tumor’s progression and the patient’s unique medical and social circumstances.\</step\>

Answer:

Distal pancreatectomy with splenectomy using a surgical stapler for the pancreatic stump.

**Figure 27** Qualitative example of treatment planning on real-world clinical cases on MedR-Bench.

## Input Prompt

Please carefully study the following patient case summary, conduct

a comprehensive and in-depth treatment planning analysis, and

clearly provide the selected treatment for the patient.

- Patient Demographics: 18-year-old female

- Chief Complaint: Severe right-sided headache associated with

neurological symptoms including right eye pain, paresthesia in the

right hemiface, photophobia, left hemiparesis, and generalized

tonic-clonic seizure.

- History of Present Illness: Symptoms began at age 16 with a

pulsatile headache (5/10 intensity), which worsened to severe

intensity (10/10) during physical exertion. Associated symptoms

included right eye pain, facial weakness, vomiting, dizziness, and

tonic-clonic seizure followed by postictal drowsiness. Neurolog-

ical deficits (left hemiparesis and right-sided facial asymmetry)

persisted. She was prescribed acetylsalicylic acid (ASA) and

antiepileptic prophylaxis during her hospital stay.

## Ground Truth

## Sage-Med-Preview (Ours)

- Past Medical History: Born prematurely by cesarean section at 36

weeks due to premature rupture of membranes, requiring 5 days of

neonatal intensive care. No other significant medical history.

\[. . . \]

- Physical Exam: Alert and oriented. Neurological findings include

right-sided labial commissure deviation, effacement of the left

nasolabial fold, left-arm plegia, left-leg paresis (3/5 strength), left

Babinski sign, and central facial paralysis without aphasia, agnosia,

or apraxia.

- Lab Events: Workup suggested an autoimmune etiology as a

possible cause of the event.

- Imaging Events: Cerebral angiography showed a 20x24 mm

dissecting aneurysm in the M1 segment of the right middle cerebral

artery with an undefined neck and poor collateral circulation.

- Final Diagnostic Results: Diagnosed with a dissecting aneurysm

in the M1 segment of the right middle cerebral artery, associated

with high rupture risk and vascular wall damage.

Source: MedR-Bench

\[. . . \] **\<step 5\>**

**The recommended treatment for this patient is endovascular treatment with a**

**flow diverter. This approach is suitable for the large, dissecting aneurysm with an**

**undefined neck and poor collateral circulation. The flow diverter will help to redirect**

**blood flow away from the aneurysm, promoting thrombosis and reducing the risk of**

**rupture.**

**\</step 5\>**

Perform endovascular treatment with

flow-diverting stents and platinum coils

to reconstruct the dissecting aneurysm

of the M1 segment and preserve distal

circulation.

Answer:

**Endovascular treatment with a flow diverter.**

**Hulu-Med-235B-A22B**

\[. . . \] \<step 3\> Endovascular treatments like coiling are difficult due to

the "undefined neck" and the dissecting nature of the aneurysm. Flow

diversion is risky in the MCA due to high flow rates and the potential

for thrombosis, especially given the poor collaterals.

\[. . . \] \<step 5\> Therefore, the most appropriate treatment is an

extracranial-intracranial (EC-IC) bypass, specifically a superficial

temporal artery (STA) to MCA bypass. This procedure reroutes blood

flow to the brain tissue distal to the aneurysm. Once the bypass is

functioning, the diseased M1 segment containing the aneurysm can

be safely trapped or resected without causing ischemia.

Answer:

Extracranial-intracranial (EC-IC) bypass (specifically STA-MCA by-

pass) followed by trapping or resection of the aneurysm.

**GPT-6.2-Sol**

**ClinFusion-32B**

\[. . . \] \<step 7\> Considering the

patient’s age, the size of the

aneurysm, and the high risk of

rupture, endovascular coiling is a

less invasive option that can be

performed with a high degree of

precision. This approach aims to

occlude the aneurysm and prevent

rupture while preserving blood flow

through the MCA.

Answer:

Endovascular coiling of the dissect-

ing aneurysm in the M1 segment of

the right middle cerebral artery.

\[. . . \] Answer:

Urgent microsurgi-

cal MCA bypass fol-

lowed by trapping

of the dissecting

right M1 aneurysm,

provided angio-

graphic review

confirms that criti-

cal perforators can

be preserved.

**Figure 28** Qualitative example of treatment planning on real-world clinical cases on MedR-Bench.

**S4** **Ethics Statement**

Ethical approval for the clinical studies underlying the evaluation benchmarks was obtained from the relevant

ethics committees or institutional review boards of Alfred Hospital (Melanoma; approval no. 349/23); the

Central Hospital of Guangdong Provincial Nongken (Nasopharyngeal carcinoma); Ruijin Hospital, Shanghai

Jiao Tong University School of Medicine (Orthopedic admission; approval no. 2025-42); Shenzhen People’s

Hospital (Surgical attention; approval no. LL-KY-2024170-01); the Department of Otolaryngology-Head and Neck

Surgery, Shenzhen University General Hospital (Ear disease; approval no. KYLLMS-2025-25); the First Affiliated

Hospital of Wenzhou Medical University (Lung cancer; approval no. KY2024-R173); Beijing Tiantan Hospital,

Capital Medical University (Intracranial tumor; approval no. KY2024-380-02); Shanghai Ninth People’s Hospital,

Shanghai Jiao Tong University School of Medicine (Intraoral; approval no. SH9H-2026-T222-1); and Shanghai

Chest Hospital (Endoscopic location; approval no. KS(Y)21328). The Pneumonia study was approved by the

Biomedical Ethics Committee of Huashan Hospital, Fudan University (approval no. \[2024\] Clinical Review (1440)).

The Fundus benchmark was obtained from the ethics-approved Beijing Tongren Eye Disease Clinical Database

Biobank (approval no. TRECKY2018-056-GZ (2022)-07). The Lung diagnosis and progression benchmark was

derived from the MASS cohort, a prospective multicenter study approved by the Ethics Committee of the First

Affiliated Hospital, Zhejiang University School of Medicine (approval nos. IIT20230371B and IIT20230183B-R1),

and the ethics committees of other participating hospitals, and registered on ClinicalTrials.gov (NCT06114784).

The Alfred Hospital Human Research Ethics Committee provided primary oversight of the international multisite

melanoma study, with participating sites following their institutional policies and applicable ethical and regulatory

requirements. The nasopharyngeal carcinoma study was registered with the Chinese Clinical Trial Registry

(ChiCTR2400080515). Informed consent was waived for the retrospective melanoma, nasopharyngeal carcinoma

and intracranial tumor studies; for melanoma, research consent had previously been obtained where applicable.

For fundus data, informed consent was obtained or waived by the ethics committee for retrospective use of fully

anonymized data. Written informed consent was obtained before data collection for the surgical attention, ear

disease and intraoral studies from participants or their legal guardians, as applicable. The approved consent forms

for these three studies and the lung cancer study authorized scientific research and academic publication using

de-identified clinical data, with the lung cancer consent forms also covering clinical testing. Enrollment in the

MASS cohort required signed informed consent from patients, with next of kin signing on behalf of unconscious

patients. The melanoma, fundus, surgical attention, ear disease, lung cancer, intracranial tumor and intraoral studies

followed the Declaration of Helsinki, and their data were de-identified or anonymized before use. For melanoma,

interinstitutional data sharing complied with institutional agreements and applicable data protection regulations,

and access was restricted to authorized personnel. Ethics approval was not required for the PET/CT benchmark.

## Footnotes

30B

30B

30B

30B

30B

30B

30B

30B

30B
