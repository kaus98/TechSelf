---
title: "Innata-0: A Native Embodied World System with Model-Agent Co-Design"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.30254"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:36:49+00:00"
tags: []
---

# Innata-0: A Native Embodied World System with Model-Agent Co-Design

_Original: https://arxiv.org/pdf/2611.30254_

*November 2026*

## Innata Team

Beijing Academy of Artificial Intelligence

`https://baai-eai.github.io/innata-0`

## Abstract

The physical world is open-ended, dynamic, and partially observable. While foundation models have advanced embodied intelligence, standalone models struggle with long-horizon execution, and simply integrating models with agents may lead to inconsistencies between planning and physical control. To support reliable and adaptive behaviors in the physical world, we introduce **Innata-0**, a native embodied world system. Innata-0 jointly designs an embodied world-action model and an agent to combine their complementary strengths. The model, **Innata-0-WAM**, adopts a tri-tower Mixture-of-Transformers architecture that integrates understanding, prediction, and action generation. The agent, **Innata-0-Agent**, coordinates long-horizon execution through memory, verification, and recovery. A co-design protocol is further proposed to align model training with agent execution and leverage validated experiences to support subsequent adaptation and model improvement. Extensive evaluations demonstrate strong embodied capabilities across understanding, world prediction, and robotic manipulation. Innata-0 represents our first step toward physical intelligence, and we see it as the beginning of a much longer journey.

## Plan

## Recover

Accomplish long-horizon tasks by coordinating model execution across subtasks.

Recover from unexpected failures during real-world execution.

Native Embodied World System

**Innata-0-WAM**

## Co-design protocol

Physical execution foundation

Model capabilities shape how the agent delegates tasks

## Evolve

Adapt to new environments and scenarios through accumulated experience.

**Innata-0-Agent**

System coordinator

![Figure 1](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-01.png)

***Figure 1: Native model–agent co-design in Innata-0.** The embodied model and agent play complementary roles in realizing Plan, Recover, and Evolve. A shared interaction protocol aligns model capabilities with agent requirements. Successful rollout segments support subsequent policy training, while verified interactions and experiences are consolidated into reusable skills.*

Innata-0 Technical Report

## Contents

## 1 Native Model-Agent Co-Design

## 2 Embodied Data Construction

2.1 Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.2 Unified Information Extraction and Annotation . . . . . . . . . . . . . . . . . . . . . . . . . 2.3 Data for Embodied Vision–Language Understanding . . . . . . . . . . . . . . . . . . . . . . . 2.4 Data for Video Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.5 Data for Action Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.6 Data for Tactile Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 3 World Action Model

3.1 World Model Architecture . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Infrastructure . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 Training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Embodied Agent System

4.1 Task Structure and Execution . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Verification and Adaptive Recovery . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3 Experience-Driven Evolution . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 Agent Infrastructure . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Evaluation

5.1 Understanding Evaluation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Video Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Policy Evaluation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.4 Policy Evaluation with Tactile Feedback . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 Limitations and Future Directions

## 7 Contributions and Acknowledgments

## References

## A Unified Annotation Records

## B Understanding Training Details

## C Dexterous Hands

## D Tactile Sensing

## E Infrastructure Details

F**Innata-0-Agent Details**

Innata-0 Technical Report

## 1. Native Model-Agent Co-Design

The physical world is open-ended, partially observable, and dynamically evolving, where actions have

uncertain consequences and failures may incur irreversible costs. While foundation models have substantially

advanced embodied intelligence, standalone foundation models still struggle to sustain reliable behavior over

long horizons, particularly when execution requires self-correction and adaptation. Extending their capability

boundaries therefore requires coupling native model capabilities with persistent agentic reasoning \[1, 2\],

memory \[3, 4\], and interaction \[5–7\]. However, simply integrating models and agents may not fully realize

their combined potential. Inconsistencies between planning and control may lead to unreliable physical

execution and limited adaptation from accumulated experience. This motivates a shift from a *standalone*

*embodied model* toward a *native embodied world system*.

To this end, we characterize *native* through three core capabilities: *Plan* lays the foundation for the system to

accomplish long-horizon tasks by coordinating model execution across subtasks; *Recover* further bolsters the

system, enabling it to handle uncertainties and recover from unexpected failures during real-world execution;

and *Evolve* extends the system to continuously adapt to new environments and scenarios through accumulated

experience. To jointly realize these capabilities, we introduce **Innata-0**, a model-agent co-designed system

that advances *native embodied intelligence*. As illustrated in Figure 1, our co-design establishes complementary

roles for the embodied model and agent, allowing the model to fully leverage its native capabilities while

the agent extends its effective operating scope.

On the model side, **Innata-0-WAM** serves as the physical execution foundation of the system. We adopt a

tri-tower Mixture-of-Transformers architecture \[8\], which provides understanding, prediction, and action

generation capabilities. The model is conditioned on the complete instruction, active subtask, and verified

task history. By incorporating current- and history-plan annotations during training, Innata-0-WAM aligns

its learned conditioning interface with the agent’s evolving representation of task progress.

On the agent side, **Innata-0-Agent** serves as the system coordinator, supporting long-horizon planning,

failure recovery, and continual evolution. It orchestrates model execution across subtasks while maintaining

hierarchical memory. Grounded in observations and execution feedback, the agent verifies against intended

physical outcomes and invokes tool-based recovery upon deviations. Verified interactions and experiences

are consolidated into reusable skills that refine subsequent decisions and recovery strategies. Innata-0-Agent

aligns its execution logic with the model’s capabilities, enabling coordinated execution, outcome verification,

and experience-driven adaptation.

Realizing *Plan*, *Recover*, and *Evolve* requires the model and agent to work together and play complementary

roles. We therefore establish a co-design protocol that enables them to operate in concert, leveraging their

respective strengths while guiding their subsequent design. Crucially, this protocol operates in both directions:

the model’s execution capabilities shape how the agent organizes and delegates tasks, while the agent’s

requirements for planning, recovery, and adaptation guide model design and training. Our protocol aligns

the model’s training data with the agent’s task instructions, subtask plans, and recovery commands, allowing

complex tasks to be carried out through coordinated execution. The agent, in turn, validates execution

outcomes and consolidates experiences to refine its task commands and reusable recovery strategies. It also

feeds successful rollout segments, including corrective actions and post-recovery continuations, into the

shared data pipeline for subsequent policy training. These principles guide our data construction, model

training, and agent design, laying the foundation of *native embodied intelligence*.

We evaluate the physical capabilities underlying Innata-0 and their use in closed-loop task execution. Among

the compared models, the understanding tower ranks first on nine benchmarks and within the top two on

fourteen. On WorldArena 2.0 Track 1 \[9\], Innata-0 achieves an EWM score of 67.63, the highest among the

open-source models. Policy evaluations on RoboCasa365 \[10\] and RoboDojo-Sim \[11\] examine manipulation

and task completion. On RoboCasa365, Innata-0 achieves 60.2% overall success and ranks first on Atomic-

Seen tasks with an 88.4% success rate. These evaluations characterize the model’s grounding, prediction,

Innata-0 Technical Report

and control capabilities, as well as its use within an agent-guided execution loop.

To conclude, we propose **Innata-0**, a native embodied world system that extends physical intelligence beyond

individual task execution. Our approach jointly designs the embodied model and agent to leverage their

complementary strengths. A shared interaction protocol aligns model capabilities with agent requirements

and guides data construction, model training, and agent design. Together, these designs enable long-horizon

planning, failure recovery, and continual evolution. Our system co-design establishes a basis for studying

how aligned task context, physical-outcome verification, and validated experience contribute to reliable

open-world interaction.

## 2. Embodied Data Construction

### 2.1. Overview

Raw visual, linguistic, action, and tactile data contain rich knowledge about objects, interactions, and

physical processes, yet their existing annotations make only part of this knowledge explicit. Following the

co-design protocol, we make task goals, subtask relationships, and completion evidence explicit, while

preserving the links between corrective behavior and subsequent task execution. We therefore develop

*Task-Oriented Knowledge Refinement*, a unified data construction pipeline that extracts shared annotations

from heterogeneous sources and prepares supervision tailored to each learning objective and training stage.

Each source can support multiple training tasks wherever the necessary observations and annotations are

available. The resulting task annotations align the model’s training context with the agent’s subtask objectives

for *Plan*. Corrective trajectories and task continuations provide supervision for *Recover*, while validated rollout

segments enter the same pipeline for subsequent policy training, supporting *Evolve* through experience reuse.

We assemble our initial source pool mainly from open-source datasets and web-accessible corpora, including

image–text pairs and other vision–language corpora, general videos, egocentric human videos, real-robot

recordings, and robot simulation data. Video provides the main source of physical experience, complemented

by image–text supervision, native state and action channels, and tactile observations. Together, these sources

cover diverse scenes, objects, embodiments, and manipulation tasks.

**The knowledge available in a source can exceed the supervision made explicit by its original anno-**

**tations.** A video may record objects, spatial relationships, intermediate goals, and state changes while its

caption names only the overall activity. Relevant evidence may also occupy only a brief interval within a longer

recording. Each learning objective requires a different view of this information. For example, the same video

of putting a cup into a cabinet can support a grounding question about the cup, an instruction-conditioned

prediction of its placement, and an action-learning example when corresponding recorded or reconstructed

trajectories are available. When synchronized tactile observations are available, the same interaction can

also support prediction of contact and loading during grasping or placement. Constructing these views

requires us to locate the event, identify its participants and task structure, and align the context and target

at the appropriate granularity. A frame may suffice for a spatial question, whereas visual prediction requires

a coherent transition and action prediction additionally requires aligned motion supervision. **We therefore**

**make the relevant knowledge explicit in the form each objective needs**, while retaining the context

needed to interpret it. This lets one experience contribute to several learning tasks, with each example

focusing on a specific capability.

Figure 2 summarizes *Task-Oriented Knowledge Refinement* in three stages: source acquisition, unified anno-

tation, and task-specific data preparation. The unified annotation stage performs semantic interpretation

once per sample to create a shared record of hierarchical task labels, event boundaries, and scene and action

descriptions. It preserves the original observations and available state, action, and tactile streams, together

with spatial, contact, and quality information, without filtering samples.

![Figure 2](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-02.png)

**Figure 2: Task-oriented knowledge refinement.** Heterogeneous sources undergo unified annotation without sample

filtering. Task-specific pipelines reuse the shared annotations to prepare supervision for vision–language understanding,

video generation, policy training, and tactile generation, applying their own quality criteria. A source may support

multiple tasks according to its available observations and annotations.

The vision–language pipeline uses shared spatial and task annotations to select observations and construct

instruction–target pairs through task-specific rewriting, followed by validation and distribution balancing.

Existing public QA is validated and reformatted without regeneration. The video-generation pipeline

uses shared temporal annotations for clip construction, applies frame- and clip-level quality criteria for

each training stage, and assembles descriptive or instructional prompts from shared scene and action

descriptions. The policy pipeline pairs native or reconstructed motion with shared instructions and task

intervals, unifies action semantics, and uses task, outcome, and quality annotations for trajectory filtering and

multi-view assembly. For eligible human videos, this includes hand reconstruction and camera-aware motion

alignment. The tactile pipeline combines sensor observations with shared contact, coverage, and validity

records, followed by sensor-to-MANO alignment, regional proxy construction, and temporal alignment with

visual and motion streams. One source can thus yield multiple training forms, depending on its available

observations and supervision.

### 2.2. Unified Information Extraction and Annotation

We attach a shared annotation record to each source, preserving its original timestamps, camera views, source

metadata, native state and action channels, and tactile observations where available. The record combines

source-level context with frame-level and interval-level annotations. We prompt Qwen3.8-Flash-Next \[12\]

once per sample to produce the applicable semantic, relational, temporal, and perceptual-quality fields

in a single structured response. Specialized perception models add dense masks to this record, alongside

source-provided depth and camera calibration. Thus, one VLM pass supplies a broad description of the

experience, while dedicated visual modules recover spatial measurements and available tactile observations

provide contact evidence for downstream tasks.

**Spatial and Geometric Annotation.** We combine specialized perception models with source-provided depth

and camera calibration to obtain object localization and spatial information.

Innata-0 Technical Report

• **Detection, segmentation, and tracking.** We use Grounding DINO \[13\] for object detection and SAM 3.1 \[14, 15\] for instance segmentation and video tracking. VLMs provide additional object detection and localization for data requiring further annotation. We retain boxes, masks, prediction scores where available, and cross-frame object identities linked to the shared entity record.

• **Depth and 3D structure.** We use source-provided depth-camera measurements, together with available camera intrinsics and extrinsics, to obtain spatial inputs and supervision signals.

**Semantic and Temporal Annotation.** The shared VLM response describes scenes, interactions, and task

structure through the following groups.

• **Scene and entity context.** We annotate scene categories, activity settings, workspace types, and viewpoint tags, including egocentric, external, and robot-mounted views. Entity records identify participating humans or robots, relevant objects and tools, observable object attributes, and their initial states. Scene tags describe the environment at multiple levels, such as an indoor setting, a kitchen, and a countertop workspace. We retain both categorical tags and concise natural-language descriptions.

• **Object relations and interaction states.** The shared VLM response explicitly annotates object–object and actor–object relationships, complementing localized entities with language-grounded spatial descriptions \[16\]. These include directional relations such as left/right, above/below, and in front of/behind; topological relations such as inside, on, and supported by; and visible interaction states such as approaching, holding, touching, or releasing. Each relation identifies its participants and the frame or interval in which it holds. We also record changes in these relations, such as an object moving from a supporting surface into a container, and retain the viewpoint or coordinate context of each spatial description.

• **Hierarchical tasks and verifiable subgoals.** We annotate activity families, overall tasks, subtasks, and atomic goals at the granularity supported by each recording. Each subtask identifies the acting entity, relevant objects, and intended state change, together with a concise instruction and an observable condition for judging completion. Links to the parent task and temporal ordering preserve its role in the overall activity. These annotations provide explicit, actor-centered units for execution and progress assessment.

• **Temporal boundaries and execution stages.** We annotate the start and end of tasks, subtasks, and atomic intervals, together with their ordering and execution stages. For selected robot demonstrations and egocentric recordings, the shared pass groups movements that serve one manipulation goal and marks a new interval when that goal changes. Stage labels describe preparation, approach, interaction, and completion or termination where these phases are visible. We also identify pauses, repeated attempts, and transitions between goals, and associate observed state changes with the corresponding intervals.

• **Action types and motion characteristics.** We assign action-type labels such as reaching, grasping, lifting, transporting, placing, pushing, pulling, rotating, inserting, opening, closing, pouring, and releasing. Task labels describe the intended goal; action labels describe the motion or interaction used to pursue it. For each interval, we annotate the active hand or end effector, single-arm or bimanual execution, motion direction, and apparent motion magnitude. Magnitude tags describe qualitative amplitude, such as small, moderate, or large motion, separately for the manipulator and the manipulated object. We distinguish these visual assessments from metric displacement or joint-motion measurements available in native trajectories, and describe camera or viewpoint motion separately.

• **Task outcomes, failures, and recovery.** We annotate task and subtask outcomes with the visible state changes supporting them, recording partial completion or an undetermined result when the footage is incomplete. For recovery events, we link the preceding unsuccessful attempt to its corrective interval and describe the corrective behavior, such as regrasping a slipped object, realigning an insertion, or retrying an opening motion. We record whether the correction restores the state needed to continue the original task and, where visible, identify the subtask pursued afterward. The outcomes of the initial attempt, recovery, and subsequent execution remain distinct. Native success flags are retained alongside

Innata-0 Technical Report

video-based assessments.

**Static and Dynamic Description Cards.** We organize the scene and action descriptions from the same

structured response into *static* and *dynamic cards*. When a recording stays in one setting, its clips share a

static card describing the workspace, lighting, and objects that remain in place; when the setting varies, we

retain a scene description for each clip. Each clip has a dynamic card containing a brief action summary and a

detailed description of its participants, movement, and state changes. For continuous actions, the description

follows the movement; for discrete changes, it records the initial state, action, and visible outcome. In

egocentric footage, we distinguish viewpoint changes from hand and object motion. The dynamic card also

includes an instruction when a manipulation is visible. Figure A.1 in the appendix shows how three clips

from one recording share a static card while retaining distinct action descriptions.

**Visual Quality, Visibility, and Temporal Integrity.** We retain technical attributes and perceptual assessments

in separate groups.

• **Recording attributes.** We extract resolution, aspect ratio, frame rate, duration, codec, and bitrate from source metadata. We retain the correspondence between derived clips and original frame timestamps.

• **Perceptual quality and temporal continuity.** The shared VLM response assesses defocus and motion blur, exposure, lighting, compression artifacts, camera shake, and jitter. It also identifies shot changes, apparent freezes or interruptions, abrupt viewpoint changes, and discontinuities in the visible action. We associate localized quality issues with their affected intervals.

• **Embodiment and object visibility.** We explicitly annotate whether the robot or human body, arms, hands or grippers, manipulated objects, and interaction regions remain visible. The record distinguishes partial cropping, complete departure from the frame, and occlusion by another entity, with entry or exit intervals where observable. We track body visibility separately from the visibility of the active manipulator and target object: a robot base outside the frame can coexist with a fully visible manipulation. These fields capture whether the evidence required for understanding an action or reconstructing its motion is present.

**Tactile Observations and Contact Evidence.** Tactile observations provide local contact and force information

for understanding physical interactions. The reliability of these observations, however, depends on signal

quality and sensing coverage, which vary across sensing technologies and sensor configurations \[17, 18\].

We therefore apply source-specific baseline correction and denoising to suppress spurious responses caused

by sensor noise and baseline drift. For complex sensor layouts with incomplete coverage, we record coverage

and measurement validity separately from contact labels, so that missing or unreliable readings are not

treated as evidence of no contact. The shared record retains these observations and annotations together

with their source timestamps and correspondence to visual and motion streams.

We populate fields according to the source modalities: images provide scene and spatial annotations, videos

additionally provide temporal and motion evidence, and robotics records can supply native state and action

channels, tactile observations, calibration, and outcome information. Each preparation branch applies its

own quality requirements to these attributes.

**From Shared Annotations to Focused Supervision.** The resulting annotations support non-exclusive

routing into four preparation branches. The VLM branch constructs task-specific questions and targets from

entity locations, spatial relations, task hierarchies, execution stages, and outcomes. The video-generation

branch prepares captioned sequences using shared scene context, interval-level action descriptions, and

stage-dependent quality filtering. The action branch combines the relevant intervals and instructions with

native trajectories or reconstructed motion, then performs alignment, retargeting, trajectory filtering, and

multi-view assembly as required. The tactile branch combines tactile observations with contact annotations

and validity information to construct aligned tactile targets in a common representation. A source may

contribute to several branches, with each selecting the observations, annotations, and supervision appropriate

![Figure 3](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-03.png)

**Figure 3: The embodied understanding data pipeline.** Shared public sources and source-level annotations support

task-conditioned screening, observation–target construction, and quality control. Existing public QA follows a separate

validation and format-conversion path. The resulting corpus combines constructed task-focused supervision, public

embodied data, and general multimodal data.

to its learning objective.

### 2.3. Data for Embodied Vision–Language Understanding

The VLM branch converts the shared source annotations into task-focused supervision for embodied perception

and reasoning. As illustrated in Figure 3, it selects task-compatible observations, constructs questions and

targets grounded in the available evidence, and combines the resulting examples with public multimodal

training corpora.

**Task Coverage and Specification.** We organize supervision around object grounding, spatial reasoning, and

temporal task understanding, including subtask identification and execution-stage recognition. Temporal

segmentation and future-event or state prediction are included when sufficient evidence is available. Each

task defines its observation requirements, relevant entities or events, and target format (e.g., text, discrete

choices, spatial coordinates, or temporal intervals), guiding source selection and annotation.

**Task-Conditioned Source Selection.** We draw from general videos, egocentric human videos, real-robot

recordings, simulation data, and public vision–language corpora. Shared spatial, semantic, temporal, and

quality annotations support task-conditioned screening for observable entities, interactions, and sufficient

context. Selection criteria vary by task: a clip unsuitable for precise localization may still support semantic

recognition, while one source may serve multiple tasks.

**Observation and Supervision Construction.** For each selected source–task pair, we assemble an image,

multi-view image set, or video segment and construct an instruction–target pair. Supervision comes directly

from reliable annotations or through task-specific rewriting and model-assisted labeling. We preserve

observation–annotation correspondence and standardize target formats and coordinate conventions. For

future prediction, targets may derive from subsequent observations, but model inputs exclude the future

information being predicted.

Innata-0 Technical Report

**Quality Assurance and Distribution Control.** We verify media availability, instruction–target consistency,

annotation support, and task-specific formatting, while retaining source provenance for deduplication

and benchmark-overlap audits. To reduce distributional shortcuts, we inspect task coverage and answer

distributions, downsample overrepresented binary or directional answers, and rebalance eligible multiple-

choice options while preserving their semantics and grounding. These measures complement annotation

validity checks.

**Integration with Public Multimodal Corpora.** Constructed examples are combined with public embodied

datasets and general-purpose multimodal corpora. Existing question–answer data enter through validation

and format conversion without regeneration. Public corpora provide broad visual and semantic coverage,

while task-focused examples strengthen embodied supervision.

**Data Sources and Coverage.** We assemble a heterogeneous corpus covering general multimodal under-

standing, spatial perception, multi-view and video reasoning, language-conditioned grounding, affordance

understanding, and robot-centric question answering. General-purpose data from Cambrian and LLaVA-

OneVision provide broad visual and instruction-following supervision. Embodied data supply complementary

supervision for spatial relations, metric estimation, viewpoint changes, object localization, and interaction-

relevant regions. Table B.1 in Appendix B summarizes the public datasets and our task-focused constructed

collection represented in the understanding-tower training mixtures.

### 2.4. Data for Video Generation

The video-generation branch builds the visual dynamics foundation of the WAM from general videos,

egocentric human videos, and robot videos. It prepares temporally coherent training sequences, generates

captions matched to their content and temporal extent, and applies quality criteria appropriate to each

training stage. General videos provide broad visual and motion coverage, while human and robot interaction

videos focus learning on embodied events.

**Clip construction.** We screen recordings before decoding, checking duration, frame dimensions, and frame

rate against criteria suited to each data source. We extract each selected interval once from its designated

camera view and store the clip in a common video encoding. Quality scoring, captioning, and latent encoding

then read the same clip file, reducing the need for format-specific preprocessing.

**Frame- and clip-level scoring.** On sampled frames, we measure brightness, saturation, and sharpness with

classical image processing methods on the CPU. Brightness and saturation help flag poor exposure or loss of

color. Gamma \[19\] rates perceptual quality, the LAION aesthetic predictor \[20\] scores visual appeal, and

PaddleOCR \[21, 22\] locates text. We average LAION scores over the sampled frames of each clip. For OCR,

we compare text locations across frames to flag fixed corner overlays. Persistence alone does not disqualify a

clip: a product label may stay visible throughout an action.

Models that score a clip as a whole include DOVER \[23\] for technical and aesthetic quality and VTSS \[24\]

for suitability for video training. We retain each score with its clip and use stricter quality criteria to select

the quality-tuning subset from the continued-pretraining pool.

**Prompt assembly.** In each epoch of continued pretraining, we sample one prompt template compatible with

each clip’s annotation fields. Descriptive prompts pair the scene with the observed action; instructions can

appear with or without the scene. The same clip can thus be paired with a description in one epoch and an

instruction in another, as illustrated in Figure A.2.

### 2.5. Data for Action Generation

The policy data pipeline prepares paired visual and motion supervision for Innata-0-WAM from public

real-robot and simulation trajectories, together with motion reconstructed and retargeted from eligible

Innata-0 Technical Report

human videos. Shared task and temporal annotations associate each trajectory segment with its execution

objective. For caption variants that represent task progress, we pair the complete instruction with the active

subtask and previously completed tasks, matching the task context supplied by the agent under the co-design

protocol.

Preparation unifies action semantics, refines trajectory quality, and assembles synchronized camera views.

Trajectories collected during system rollouts follow the same annotation and preparation procedures. Suc-

cessful execution segments, including corrective actions and post-recovery continuations, are retained for

subsequent policy training, allowing validated system experience to contribute supervision through the

shared pipeline.

#### 2.5.1. Gripper Manipulation Data

Gripper demonstrations span robot embodiments, tools, and control interfaces, so identical vector shapes

can encode different physical quantities. A pose may describe the wrist flange or grasp center, and an action

field may contain a controller command or a subsequent measured state. We unify supervision around its

physical meaning, enabling demonstrations from different embodiments to provide compatible learning

targets while retaining their kinematic differences. Preparation therefore proceeds in two stages: **semantic**

**unification followed by trajectory quality filtering**. The first establishes what each channel represents and

when it applies; the second evaluates the reliability of the resulting trajectories.

**Stage 1: Unifying Action Semantics.** For each embodiment, we first determine what each field in the

source data means and then match each observation to its action target. These pairs form the basis for two

representations of robot motion: one in a predefined unified end-effector (EEF) space and the other in joint

space.

**Canonical end-effector geometry and motion.** We define a fixed tool center point (TCP) at the center

of the effective finger-pad grasp region in the closed reference configuration. Its +Z axis points from the

palm toward the fingertips, +X follows the opening direction toward a specified finger, and +Y completes

a right-handed frame. Matched tool and mounting transforms map source poses to this TCP; forward

kinematics provides poses when measured joints are available but direct poses are unsuitable. Canonical

geometry without historical calibration defines an explicitly identified virtual TCP.

EEF State records the current TCP pose in a declared reference frame, such as a camera frame or robot

base/body frame \[25\]. Both arms of a bimanual embodiment share a reference. **We derive the pose**

**component of EEF Action from consecutive measured states, expressing the current-to-next TCP**

**transform in the current TCP frame.** The current TCP defines both the origin and axes of this increment.

The canonical pose and local increment are

*𝑇𝐵* TCP*,𝑡*= *𝑇𝐵* *𝐹,𝑡𝐻𝐹* TCP*,*

(1) −1  *𝑇𝐵* *𝑇𝐵* TCP*,𝑡*+1*.*

Δ*𝑇𝑡*=

TCP*,𝑡*

Here, *𝐹*denotes the recorded end-effector frame, *𝐻𝐹* TCPis the fixed pose of the canonical TCP frame relative

to *𝐹*, including the tool mounting transform, and *𝐵*denotes a common reference frame over the transition.

We compute relative rotation before encoding it, rather than subtracting rotation encodings \[26\]. Both poses

must share a common reference over the transition. We compensate for camera or body motion when the

necessary information is available and document any stationary-reference assumption.

Each arm contributes ten channels. State contains three TCP position components, six absolute-rotation

components, and measured gripper opening. Action contains three local translation components, six relative-

rotation components, and an absolute gripper target. The 6D rotation encoding concatenates the first two

columns of the corresponding rotation matrix \[27\].

Innata-0 Technical Report

**Joint states and targets.** We order joints by name within each embodiment, using radians for revolute

positions and meters for prismatic positions. For ordinary joint-position channels, State contains current

measured positions and Action contains the next measured absolute positions, independently of the native

controller interface. Available head, torso, and other joints remain represented, while mobile-base channels

retain their declared pose or displacement semantics.

**Gripper opening and control signals.** We normalize observed gripper opening to a scale from 0 (fully

closed) to 1 (fully open), using the limits specified in the URDF or manufacturer documentation. Some

sources provide separate observation and control signals, with commands sometimes encoded as discrete

values such as {−1*,* 0*,* 1}. We prioritize observed gripper states during pretraining, then use control signals

during supervised fine-tuning to match the target robot’s control interface.

**Layouts and storage.** Joint uses a fixed 128-channel layout covering arms, grippers, hands, head, torso,

mobile base, legs, and extensions. EEF uses a separate 20-channel layout, with ten channels per arm.

Single-arm data only use the first ten. Unavailable channels are zero-filled and masked, with independent

State and Action validity masks. LeRobot v3 episodes \[28\] retain source timestamps, row mappings, per-view

video offsets, and task references. Explicit timestamp mappings establish observation–target alignment;

normalization remains separate from semantic unification. Original values, transformation metadata, proxies,

and assumptions remain traceable.

**Stage 2: Trajectory Quality Filtering.** We validate the standardized trajectories for non-finite active values,

missing observations, invalid masks or rotations, and inconsistent episode or media boundaries. Motion

diagnostics examine displacement, angular change, velocity, acceleration, jerk, local trend residuals, and

oscillation where the timebase and reference frames support them. Thresholds depend on embodiment,

representation, field, and sampling regime. Command–state checks use only independent, semantically

comparable commands; state-derived targets cannot independently validate their source states.

We combine these diagnostics with shared task, subtask, outcome, and visual-quality annotations to reject

defective trajectories or intervals. Trajectory validity is assessed separately from task outcome: successful

corrective segments remain eligible even when earlier attempts failed, with their links to the failed attempt

and subsequent task continuation preserved. When source outcome labels are reliable, they take prece-

dence over model assessments. Low motion or high jerk alone does not establish corruption: task context

distinguishes redundant idling from informative holding, contact, recovery, and waiting.

Removing an interval splits a trajectory into continuous episodes. We synchronize cuts across camera views

and paired Joint/EEF representations, retain complete subtask descriptions with adjusted timestamps, and

recompute or invalidate derived targets at boundaries. Targets never cross resets or removed gaps; terminal

observations can remain without valid next-step targets. Paired representations count as one physical

demonstration.

Selective smoothing applies only to validated noise candidates. It operates on continuous position or joint

sequences and treats rotations in rotation space, protecting contact events, gripper transitions, and task

boundaries. We recompute observation-derived targets, preserve native commands, and retain a correction

only if consistency and event-preservation checks pass.

#### 2.5.2. Dexterous Manipulation Data

Dexterous demonstrations capture coordinated finger articulation for grasp adaptation and in-hand ma-

nipulation, extending the opening-and-closing supervision provided by gripper data. Differences in hand

mechanisms, joint encodings, and EEF frames make this supervision difficult to combine across embodiments.

We inherit the two-stage pipeline described for gripper data in Section 2.5.1, reusing its visual processing,

semantic annotations, and general trajectory checks. Here we detail the adaptations needed to align

articulated hands and their motion. Table C.6 in Appendix C.2.3 lists the action-learning sources, including

complementary instrumented and robot demonstrations.

Innata-0 Technical Report

**Unified hand representation.** Robot hands differ in joint counts, axes, and link arrangements, so their

native coordinates do not provide a common articulation standard. Despite these structural differences,

hands exploit common object affordances to accomplish similar goals, such as grasping a handle or turning a

lid. These shared interactions motivate aligning hand motion by its functional role, allowing demonstrations

from different embodiments to be related to common task semantics and contact evidence. We therefore

design Hand32 around human-hand anatomy, following the functional alignment principle of FAAS \[29\].

Each coordinate identifies a finger, joint level, and motion function: flexion, abduction, or twist. The thumb

contributes seven angular coordinates and each other finger six, yielding 31 shared coordinates and one

reserved for a declared embodiment-specific extension. Robot and human demonstrations thus share an

articulation interface while retaining the motions supported by each hand.

**Mapping diverse hand mechanisms.** The human-hand reference does not imply a one-to-one joint

correspondence: mechanical joints can occupy different locations, several axes can realize one finger function,

and a single motor can drive several joints. Mapping therefore accounts for both the intended motion and the

mechanism that produces it. We first identify corresponding finger functions from the source kinematic chain

and reconcile joint axes, neutral positions, and units. Where direct correspondence is insufficient, inverse

kinematics matches aligned finger endpoints to support mappings between multiple source and reference

degrees of freedom. Three- or four-finger hands use explicit functional finger correspondences, with missing

digits and motions masked. Known mimic relations remain coupling constraints, while whole-finger drive

values use declared equivalent-angle conversions. Measured and derived articulation retain their distinction,

and independent control availability is recorded separately from observation and target validity.

**Joint and end-effector alignment.** As with gripper data, we organize dexterous motion into Joint and

EEF representations. Joint data describe the arm configuration together with Hand32 articulation, while

EEF data describe the hand’s position and orientation, with finger articulation recorded separately when

available. Table C.4 lists the hand-local Hand32 indices, and Table C.5 summarizes the device mappings.

The recorded end-effector pose may refer to a flange, palm, or tracking device, each with a different origin

and orientation. Using matched mounting transforms and kinematic models, we express these poses at a

canonical wrist whose origin is the wrist joint of the reference hand. With palms down and fingers forward

in the neutral configuration, its +*𝑋*, +*𝑌*, and +*𝑍*axes point right, down, and forward, respectively, for both

hands. This frame follows rigid wrist motion throughout the trajectory. Trajectory review also considers

finger articulation and task context: a stationary wrist can accompany grasp adjustment, while a stable hand

can represent an informative hold.

**Instrumented glove data.** Instrumented glove data, including PaXini’s OmniSharing recordings \[30\],

provide articulation from joint sensors and known mechanical linkages, without requiring image-based

hand-pose reconstruction. We process these recordings as a special dexterous embodiment, mapping glove

kinematics into Hand32 with the same functional rules. For PaXini’s non-thumb fingers, the two distal glove

hinges are summed into the corresponding distal-flexion coordinate. Where tracked hand-root poses are

available, a source-to-wrist calibration also places them in the canonical wrist frame for EEF supervision.

Finger articulation and hand placement therefore enter the shared representation through separate, matched

transformations, retaining their correspondence to visual and available tactile observations.

#### 2.5.3. Egocentric Human Data

To learn from egocentric human videos, we adapt the two-stage pipeline in Section 2.5.1 to reconstructed

hand motion. We retain Hand32 and the canonical wrist convention introduced for dexterous data. In

Stage 1, we recover and represent hand and camera motion separately to account for changes in viewpoint.

In Stage 2, we filter trajectories based on reconstruction reliability and adjust their temporal scale to match

the pace of robot trajectories.

Innata-0 Technical Report

**Hand Reconstruction and Functional Alignment.** We train a hand reconstruction model on 13 datasets

with complementary joint and MANO supervision, using features from Wan2.2-Fun-5B-Control \[31, 32\]

and the decoder architecture of ACE-Ego-Hand \[33\]. We apply this model to egocentric videos to estimate

hand skeletons, MANO parameters \[34\], and hand existence and visibility scores. For long recordings, we

fuse overlapping predictions, estimate a shared shape for each hand within each continuous sequence, and

refine hand placement with the shape fixed. We convert the reconstructed articulation to Hand32 functional

angles and apply a fixed source-root-to-wrist transform to align the hand with the canonical wrist. Forward

kinematics under the shared shape then maintains consistency between the articulation and reconstructed

geometry. The resulting canonical wrist poses and Hand32 articulations serve as inputs to the camera-aware

motion representation in Stage 1. Appendix C.1.4 provides further details.

**Stage 1: Camera-Aware Motion Representation.** We standardize units, handedness, MANO conventions,

and optical camera coordinates across sources. When head-tracker poses are available, we apply a fixed

tracker-to-camera transform to obtain the corresponding camera poses.

*𝑡*= *𝑊𝑇𝐸ℎ*

Let *𝐺𝑡*=*𝑊𝑇𝐶𝑡*denote the main camera pose in a common metric world frame *𝑊*, and *𝑃ℎ* *𝑡*the canonical

wrist pose for hand *ℎ*∈{*𝐿, 𝑅*}. A transform*𝐴𝑇𝐵*maps column-vector coordinates from *𝐵*to *𝐴*, with optical

camera axes pointing right, down, and forward. We anchor each continuous tracking segment at its first

valid camera pose, *𝐴*=*𝑊𝑇𝐶*0, and reuse this anchor across all episodes extracted from the segment.

We synchronize camera poses with their source frames and smooth wrist positions in world space using

confidence-weighted splines and wrist rotations using sign-continuous quaternion splines \[35\], separately

within each valid continuous interval. Wrist Actions *𝐷ℎ* *𝑡*follow the local-increment definition in Equation 1,

computed from consecutive world-space canonical wrist poses. We additionally define camera-relative wrist

states, anchored camera states, and local camera-motion actions as

*𝑡*= *𝐺*−1

*𝑋ℎ* *𝑃ℎ* *𝑡,* *𝑡*

(2) *𝑡*= *𝐴*−1*𝐺𝑡,* *𝑡*= *𝐺*−1

*𝑆𝐶* *𝐷𝐶* *𝐺𝑡*+1*.* *𝑡*

Here *𝑋ℎ* *𝑡*is the camera-frame wrist State, *𝑆𝐶* *𝑡*the anchored camera State, and *𝐷𝐶* *𝑡*the local camera-motion

Action. Together with the world-frame wrist actions, these quantities distinguish hand motion from camera

motion while preserving camera-relative wrist states.

The resulting 128-channel representation, Ego128 (Table C.7 in Appendix C.2.3), combines both wrists,

both Hand32 articulations, and the main camera. Translations are expressed in meters, and rotations use

the 6D representation formed by the first two columns of the rotation matrix, as in Section 2.5.1. Hand

articulation uses *𝑞ℎ* *𝑡*as its State and the absolute next-step articulation *𝑞ℎ* *𝑡*+1as its Action.

**Stage 2: Reconstruction Reliability and Temporal Alignment.** We assess reconstruction reliability using

hand existence, visibility, source confidence, valid duration, and temporal coverage, with source-specific

thresholds and joint- or hand-level reliability masks. We also apply image quality checks used for robot data.

We filter and segment the smoothed world-space wrist trajectories, removing abrupt motion discontinuities

and intervals where both hands are untracked to retain usable interaction segments \[36\]. Task and temporal

annotations from Section 2.2 further guide the selection of complete manipulation subtasks.

Finally, we align human trajectories with the robot training data using a global slowdown factor of 2 and a

30 Hz training timebase \[37–39\]. We jointly resample wrist and camera poses and hand articulation, using

continuous interpolation for translations and valid joint-angle trajectories, and spherical interpolation for

rotations.

### 2.6. Data for Tactile Generation

Tactile observations provide direct evidence of contact and loading that visual observations alone may not

resolve. Their form, however, varies with the sensing principle: resistive, magnetic, and optical sensors can

![Figure 4](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-04.png)

**Figure 4: Unified tactile data preparation.** Heterogeneous tactile observations undergo source preparation, alignment

to a unified MANO hand surface, and regional proxy construction. The resulting presence–proxy pairs are temporally

aligned with visual and motion observations, with sensor coverage and feature validity recorded separately.

produce pressure readings, directional force arrays, or images of surface deformation, with different physical

observability \[18\]. Sensor density, coverage, and placement also vary across embodiments, from isolated

fingertip pads to arrays over fingers and palms. After source preparation, we align these heterogeneous

observations through a common geometric reference and a unified tactile proxy for contact geometry and

loading. Figure 4 outlines the preparation pipeline.

**Sensor-to-MANO alignment.** We use MANO \[34\] as a unified hand surface. To accommodate differences

in hand structure and sensor mounting, we develop a sensor-to-MANO calibration tool. Guided by the

functional alignment principle of FAAS \[29\], it aligns each sensor’s footprint and local directions with a

corresponding MANO region, such as the index fingertip for a single gripper pad. Calibration produces a

fixed correspondence for each sensor layout, reused across recordings to place its measurements consistently

on the hand surface. A fixed regional UV chart provides two-dimensional coordinates for describing contact

location and shape on the hand surface. The mapped sensor footprint identifies which part of that surface is

observable, so unsensed areas remain masked.

**Unified tactile proxies.** To accommodate different signal dimensions and spatial densities, we aggregate

the aligned contact field into regional tactile proxies describing macroscopic contact and distribution

statistics. Where sensor calibration supports absolute force, measurements are converted to newtons;

pressure is integrated over its physical support area, and directional forces are expressed in the common

local frame. Surface integrals of traction (force per unit area) give the resultant force and its moment about

the load-weighted contact center, forming a six-dimensional wrench. Uncalibrated sources retain their

relative-response semantics and component-validity masks.

We compute contact area and moment arms from three-dimensional surface geometry, and describe con-

tact centers and footprint shape in the regional UV coordinates established above. The stored surface

correspondence anchors these UV features back to the MANO hand. The regional proxy is

Innata-0 Technical Report

p*𝑟* c*𝑟* *𝑡*;  ̄c*𝑟* *𝑡*; F*𝑟* *𝑡*; *𝝉𝑟* *𝑡*; *𝐴𝑟* *𝑡*; b*𝑟* *𝑡*;  *𝑡*=

(3) ∈R28*.* peak*,𝑡*; u*𝑟*

symvec(C*𝑟* *𝑡*); symvec(S*𝑟* *𝑡*); t*𝑟*  peak*,𝑡*

The first group describes the macroscopic contact: geometric and load-weighted UV centers c and  ̄c, resultant

F, moment *𝝉*, contact area *𝐴*, and bounding-box scale, anisotropy, and orientation b. The remaining fields

retain finer distribution information: the six independent entries of traction covariance C, the three entries

of load-weighted UV covariance S, a three-dimensional peak traction vector tpeak, and its two-dimensional

location upeak. Here symvec packs the independent entries of a symmetric matrix. These statistics describe

load variation, spatial concentration, and local peaks without tying the representation to a fixed taxel count.

Each proxy is paired with a contact-presence label at the same MANO region and timestamp, forming syn-

chronized pairs (*𝑧𝑟* *𝑡,* p*𝑟* *𝑡*). Sensor coverage and feature validity remain separate from this label, distinguishing

missing observations from measured absence of contact. Source-specific normalization preserves the shared

scales of coupled directional components. The pairs remain aligned with visual and motion observations on

a shared time axis across sampling rates, supplying tactile inputs and prediction targets.

## 3. World Action Model

We develop Innata-0-WAM as a unified World Action Model (WAM) that connects vision–language under-

standing, prediction, and embodied control. Under the co-design protocol, WAM generates action chunks

conditioned on observations and the task context maintained by the agent. Its execution capabilities, in

turn, guide how the agent organizes and delegates tasks. Training on this shared task context provides

the execution foundation for *Plan*, while corrective trajectories teach the model to address deviations and

continue task execution for *Recover*. Validated experience contributes to *Evolve* through the agent’s refinement

of task context and the reuse of curated rollouts in subsequent policy training.

Visual observations provide *semantic evidence* for grounding language in scenes, objects, and their rela-

tionships. They also serve as *predictive context* for learning temporal dynamics through video pretraining,

including observable action consequences when actions are supplied. For policy learning, observation history

provides *control context* for interpreting the current situation and generating executable action sequences.

We integrate these roles within a Mixture-of-Transformers (MoT) architecture that jointly models actions,

visual dynamics, and tactile feedback. We support this architecture with a distributed training and inference

framework for variable-length multimodal sequences. After adapting the understanding tower to embodied

tasks, we train the world prediction tower through video generation and action-conditioned prediction. Policy

pretraining then introduces action generation, followed by robot-state conditioning and joint action–tactile

learning.

### 3.1. World Model Architecture

#### 3.1.1. World Understanding Tower

The understanding tower adopts a decoder-only vision–language architecture initialized from Qwen3-VL-

8B \[16\]. It consists of a vision encoder, a vision–language merger, and an autoregressive language model.

The vision encoder extracts visual representations from images and video frames, which are projected

into the language model’s embedding space through the merger. Given visual observations and language

instructions, the model produces natural-language responses and structured spatial predictions, such as

points and bounding boxes.

Innata-0 Technical Report

#### 3.1.2. World Prediction Tower

The world prediction tower uses the 8B backbone of Cosmos 3 Nano \[40\], with 36 Transformer layers and a

hidden width of 4096. A video variational autoencoder (VAE) encodes observations into spatiotemporal

latents, which are patchified and projected into video tokens. Conditioned on language and available

visual context, the tower predicts target video latents; when a time-aligned action trajectory is also sup-

plied, it predicts the corresponding visual changes. Video generation serves as a pretraining objective for

learning temporal dynamics, with an emphasis on spatial displacement and object interactions relevant to

manipulation.

We train the tower with conditional flow matching in video latent space. Gaussian noise is interpolated with

clean target latents, and the tower predicts the velocity along this path, conditioned on the noise level. The

loss applies to target video latents; observed conditioning frames remain clean and are excluded from the loss.

This formulation accommodates both prediction from visual and language context and action-conditioned

world modeling.

#### 3.1.3. Action and Tactile Generation Tower

The action and tactile generation tower is a separately parameterized Transformer with approximately 1B

parameters. It retains the 36-layer depth of the two 8B towers while reducing the hidden width to 1280 and

the feed-forward width to 3840. Each layer uses 32 query heads, 8 key/value heads, and a head dimension

of 128, preserving compatibility with the larger towers’ attention interfaces. These compatible attention

dimensions allow the towers to exchange information despite their different hidden widths.

**Cross-tower interaction.** Video and action generation tokens, together with tactile tokens when present,

interact through full attention within each example, while the understanding tower supplies conditioning

features to the generation streams. Attention among generation tokens is bidirectional, enabling joint

prediction across modalities. Observed frames, together with available robot states and tactile observations,

remain clean conditioning inputs; future video, action, and tactile tokens are prediction targets. Each

generation stream is conditioned on its own noise level. This shared computation connects action generation

with predictions of the accompanying visual changes and contact feedback.

**Domain-aware projections.** We use domain-aware affine maps at the input and output of the action tower

to connect heterogeneous control spaces to a shared Transformer. For projection domain *𝑑*, each map takes

the form (4) *𝑓𝑑*(*𝑥*) = *𝑥𝑊𝑑*+ *𝑏𝑑,*

with a separate matrix and bias for each domain. The input map projects normalized, padded 128-dimensional

state or action representations into the 1280-dimensional hidden space; the output map returns 128-

dimensional action-space flow velocities. EEF states and action targets use separate projections because

absolute observations and relative motion targets have different semantics. A separate shared pair serves

EEF-containing dexterous-hand and egocentric representations, including wrist motion and hand articulation.

Joint-space representations use embodiment-specific or shared projection families according to their control

semantics and joint layouts. Table 1 summarizes these families and their implementation identifiers.

**Action supervision.** We apply conditional flow matching directly to continuous action chunks. Let *𝑎*denote

a clean normalized action chunk, *𝜖𝑎*∼N (0*, 𝐼*) independent Gaussian noise, and *𝜎𝑎*∈\[0*,* 1\] its noise level,

with larger values denoting noisier inputs. We define

*𝑣★*

*𝑎𝜎𝑎*= (1 −*𝜎𝑎*)*𝑎*+ *𝜎𝑎𝜖𝑎,* (5) *𝑎*= *𝜖𝑎*−*𝑎.*

Let *𝑐*collect clean conditioning inputs, including visual history, language conditioning, and available robot

states and tactile observations. The language input contains the task instruction and, for the corresponding

![Table 1](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/table-01.png)

**Table 1: Domain-aware projection interfaces.** The implementation provides 64 projection slots. Compatible sources

may share an interface. Projection IDs select input/output maps and are separate from the source identifiers used to

select normalization statistics.

Projection family State ID Action ID

Standard EEF representations

Shared EEF-containing dexterous-hand and egocentric representations

Joint-space representations By embodiment or registered family

caption variants, the active subtask and completed-subtask history (Section 3.1.4). Let e*𝑧𝑣*and e*𝑧𝜏*denote the

video and tactile streams at their respective noise levels, when present. The action objective is

2 *𝜃*(*𝑎𝜎𝑎, 𝜎𝑎*| *𝑐,*e*𝑧𝑣,*e*𝑧𝜏*) −*𝑣★*

*𝑀𝑎*⊙ ˆ*𝑣𝑎* *𝑎* Í *𝑀𝑎*



Laction = E



(6)

*,*

where *𝑀𝑎*selects valid target action entries, excluding conditioning states and padded dimensions. At

inference, integrating the predicted velocity field from the noisy endpoint toward the clean endpoint

produces an action chunk.

Within the agent loop, successive action chunks pursue the active subtask using updated observations. A

subtask may span multiple chunks; the agent verifies its physical outcome before activating the next subtask.

Once recovery is verified as successful, WAM resumes execution from the repaired state under the updated

task context.

**Tactile generation and supervision.** Manipulation actions affect objects through contact, whose occurrence

and loading determine how robot motion is transmitted to the environment. Tactile observations provide

direct feedback on these interactions. Predicting them alongside actions therefore gives the action tower

supervision of both the motion and its contact consequences. Contacts are sparse and can appear or disappear

abruptly; we therefore pair each regional proxy p from Section 2.6 with a presence state *𝑧*, modeling both

contact occurrence and the attributes of an active contact. For each future pair, both components follow

the action flow path, *𝑥𝜎*= (1 −*𝜎*)*𝑥*+ *𝜎𝜖𝑥*, with independent Gaussian noise *𝜖𝑥*. Separate input projections

combine p*𝜎*and *𝑧𝜎*into one token per region and timestamp, which the shared action tower processes jointly

with action tokens. Two output projections predict their flow velocities. As these velocities update the pair,

the evolving presence state is encoded again at the next denoising step, allowing proxy prediction to use the

model’s current estimate of contact occurrence. To train the pair within the same continuous generation

process, we apply a velocity MSE loss to each branch. Presence also defines a discrete contact decision at

abrupt transitions, so we add a small BCE term on its reconstructed clean estimate. The prediction objective

is

MSE*𝑀𝑝*(ˆ*𝑣𝑝, 𝑣★* *𝑝*) + *𝜆𝑧*MSE*𝑀𝑧*(ˆ*𝑣𝑧, 𝑣★* *𝑧*)

Lpred tactile=

1 + *𝜆𝑧* (7)

+ *𝜆*BCE BCE*𝑀𝑧*(ˆ*𝑞𝜎, 𝑦*)*,*

where *𝑣★* *𝑥*= *𝜖𝑥*−*𝑥*, *𝑦*is the binary contact label, and ˆ*𝑞𝜎*= sigmoid(2\[*𝑧𝜎*−*𝜎*ˆ*𝑣𝑧*\]) reconstructs the clean contact

probability at the sampled noise level. Each term is averaged over its valid target entries. Since contact

location and shape are undefined without contact, *𝑀𝑝*selects valid proxy features at contact targets; *𝑀𝑧*

also includes valid no-contact labels, preserving supervision of contact absence while excluding missing

measurements. At inference, integrating the predicted velocities from Gaussian noise yields the future pair

(ˆp*,* ˆ*𝑧*). For tactile readout, we compute ˆ*𝑞*out = sigmoid(2ˆ*𝑧*) and return ep = 1\[ˆ*𝑞*out ≥0*.*5\]ˆp, retaining contact

attributes only where the model predicts contact.

Innata-0 Technical Report

#### 3.1.4. Multimodal Conditioning and Alignment

We condition the model on camera observations and structured task instructions, with recent state and

tactile histories when available. Video, action, and tactile tokens share a physical time axis, while spatial

coordinates distinguish camera views and tactile regions.

**Single- and multi-view observations.** The policy accepts single-camera or synchronized multi-camera

observations. For multiple cameras, we decode frames on a common temporal grid and resize them into one

composite canvas before VAE encoding. Two views are stacked vertically. With three views, the primary view

occupies the upper region, and the remaining views occupy the lower-left and lower-right regions. Thin

black separators distinguish neighboring camera regions. Camera assignments remain consistent throughout

each sampled clip. Views captured at the same timestamp share a temporal position and occupy distinct

spatial regions of the video token grid.

**Structured task conditioning.** Language conditioning provides the shared task interface through which the

co-design protocol connects agent decisions to model execution. Caption variants that represent task progress

pair the complete instruction with the active subtask and a history of completed subtasks. The complete

instruction preserves the overall goal, the active subtask specifies the immediate execution objective, and the

history records completed stages. The history records completed stages. Training annotations populate these

fields; during execution, the agent maintains the same task representation and updates subtask progress

according to verified physical outcomes.

This interface lets the agent organize long-horizon tasks into objectives suited to the model’s execution

capabilities, while the corresponding training supervision teaches WAM to act on those objectives in context.

Validated experience can further refine the task commands supplied in subsequent executions through the

same interface, without an immediate change to model parameters.

Structured captions also retain the task title, embodiment identity, clip duration, video FPS, action frequency,

canvas resolution, and aspect ratio. For multi-view observations, they specify each camera’s semantic role,

canvas location, and region dimensions. These fields make the sampling rates and camera layout explicit

in the conditioning text; the positional encoding below represents their temporal and spatial organization

numerically.

**FPS-aligned rotary positions.** We use three-axis multimodal RoPE with temporal, height, and width

coordinates. Text tokens advance along all three axes, while video tokens follow a spatial patch grid and a

temporal coordinate determined by physical time. With reference FPS *𝑓*ref = 24 and reference VAE temporal

compression *𝑐*ref = 4, a token at time *𝜏*seconds receives the temporal coordinate

*𝑝𝑡*(*𝜏*) = *𝑏*+*𝑓*ref

*𝜏*= *𝑏*+ 6*𝜏,* (8)

*𝑐*ref

where *𝑏*is the shared temporal origin of the associated video, action, and tactile streams. On a regular

video latent grid, index *𝑘*corresponds to *𝜏*= *𝑘𝑐𝑣*/ *𝑓𝑣*, with video FPS *𝑓𝑣*and VAE temporal compression

*𝑐𝑣*. Action tokens are temporally uncompressed: their coordinates follow the action sampling rate and

sequence alignment offset, or explicit timestamps when supplied. The 128-dimensional state/action pathway

uses explicit timestamps, allowing the current state and first action to share a temporal coordinate when

they correspond to the same time. Floating-point position IDs preserve fractional offsets. Equal elapsed

times therefore receive equal temporal displacements across streams with different sampling rates. These

physical-time coordinates are separate from the noise levels used for flow matching.

**Spatial positions for stitched views.** Spatial coordinates reset for each video segment. For multi-view

canvases, we express vertical position relative to the seam between the upper and lower camera regions:

(9)

*𝑝ℎ*= *𝑠*−*ℎ,*

Innata-0 Technical Report

where *ℎ*is the patch-row coordinate and *𝑠*is the seam location in patch units, computed from the actual

camera-layout geometry. The seam location may be fractional. Width coordinates retain their canvas

positions, distinguishing the two lower views in the three-camera layout. Single-view observations retain the

ordinary spatial grid. This transformation leaves temporal coordinates unchanged and preserves physical-time

alignment across modalities.

**Tactile alignment.** A no-contact reading can occur both before first touch and after release, leaving the

stage of an interaction ambiguous from a single observation. Recent tactile and state histories help resolve

this ambiguity by recording preceding contacts and the motion that led to the current state. We retain these

histories as clean conditioning for joint generation of future tactile, action, and video tokens, with losses

applied only to future targets. To preserve when contact changes occur relative to motion, tactile mRoPE

uses actual timestamps on the shared temporal axis of (8). Tactile samples remain temporally uncompressed,

and all regions at the same instant share a temporal coordinate, preserving their timing relative to action

and video across sampling rates. The two spatial axes encode the canonical functional region and hand side,

so each region keeps the same anatomical coordinates across time and embodiments; contact position within

the region remains part of the predicted proxy. Because these coordinates identify fixed anatomical slots,

observed state embeddings additionally provide their pose context: historical tokens use the corresponding

observed states, while future queries use the current observed state.

### 3.2. Infrastructure

We extend NVIDIA’s cosmos-framework and Cosmos 3 execution stack \[40, 41\] to train the world model

described in Section 3.1. Variable-length video, action, and tactile sequences constrain device memory,

graph reuse, and input supply. Our training framework addresses these constraints through hybrid sharding,

fixed-capacity execution, and shared data preparation, then exports weights and preprocessing state for

inference. The measurements below use historical workloads without tactile (*𝑇*= 0); Appendix E.1 identifies

their configurations and scope.

Figure 5 shows the execution contract: understanding tokens (U) use the World Understanding Tower, video

tokens (V) use the World Prediction Tower, and action tokens (A) followed by tactile tokens (T) use the

shared Action and Tactile Generation Tower. Tower-specific projections and FFNs surround joint attention;

masks isolate packed samples and exclude padding from supervision. Clean conditioning and prediction

targets use separate validity and loss masks.

#### 3.2.1. Training Framework

Training on variable-length multimodal examples requires fitting model state and token batches in GPU

memory while keeping the devices supplied with data. We address these needs through distributed sharding,

fixed-capacity token buffers, and a data loader that overlaps batch delivery with computation.

**Distributed execution.** Fully sharded data parallelism (FSDP2) partitions parameters, gradients, and

optimizer state; hybrid sharding (HSDP) synchronizes corresponding shards across replicas \[42, 43\]. On 128

GPUs, shard8 × replica16 confines parameter collectives to eight-GPU nodes. In our target production recipe,

shard8 could not fit the 96K video-token budget. Shard16 × replica8 halves persistent state per device from

*𝑀*/8 to *𝑀*/16 for total unsharded state *𝑀*, at the cost of cross-node parameter communication. With two

gradient-accumulation steps (GA2), BF16, full recomputation, and static compilation, the resulting text-

to-video (T2V) recipe supports U3,072/V98,304 tokens per microbatch. The historical 64K-to-96K offline

transition reports **8.9%** higher sample throughput; this is a configuration-level comparison. Appendix E.1

separates that recipe from the later shard8/96K kernel benchmark.

**Compute optimization.** Fixed U, V, and shared A+T token buffers separate physical capacity from logical

sample length. Positions and masks retain variable-length semantics; dynamic preparation stays outside

![Figure 5](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-05.png)

**Figure 5: Four token types, three towers.** Violet U, ochre V, green A, and blue T denote understanding, video, action,

and tactile tokens, respectively. The World Prediction Tower processes video tokens. Each sample illustrates two U, three

V, two A, and two T tokens; A precedes T within the shared Action and Tactile Generation Tower. U attention is causal;

V/A/T queries attend to all valid same-sample tokens. Packed samples remain isolated; token counts are schematic.

compiled decoder blocks, allowing graph reuse \[44\]. In the DROID Action ablation in Figure 6, packing

raises throughput from 9.64 to 22.39 samples/s. Fixed shapes and compilation reach 36.76 samples/s,

**64.2% above packing alone**; additional workers reach 39.09 samples/s, or **4.06**× **the initial short-window**

**baseline**. The global batch size is fixed at 32. Startup and compilation are excluded.

![Figure 6](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-06.png)

**Figure 6: Static token buffers and training throughput.** (a) U and V fill the World Understanding and World

Prediction buffers. A and T share a buffer of capacity *𝐵𝐴*+*𝑇*in the Action and Tactile Generation Tower. Padding is

excluded from attention and supervision. (b) Historical DROID Action ablation without tactile (*𝑇*= 0):

width\_only\_1b, without state conditioning, frozen World Understanding Tower, eight GPUs, BF16, online VAE, full

time and ranges invert observed extrema. Table E.2 specifies each configuration.

recomputation, and a global batch size of 32. Three runs/configuration, updates 11–40; points invert median run-mean

For T2V, offline latents remove repeated decoding, preprocessing, and frozen VAE encoding while preserving

frame selection and temporal context. Noise and targets remain constructed online. A four-GPU profile

records 1.069 s of online VAE work per captured rank-0 update and no VAE work in the offline trace; different

catalogs prevent a matched end-to-end speedup estimate. Preprocessing and latent storage are separate

costs.

We extend FlashAttention-3 \[45\] to select the attention mask per segment. A single dispatch then applies

causal attention to understanding queries and full attention to video, action, and tactile queries within each

Innata-0 Technical Report

sample. In the T2V trace, grouping halves main-kernel launches with little change in update time. Operator

checks pass; full-update numerical acceptance remains unresolved. Appendix E.2 gives the kernel design,

communication and scheduling experiments, and compute/memory tradeoffs.

**Data loading.** We separate source identity, sampling order, and recoverable cursors from physical workers

(Figure 7). A shared pool prepares batches under a rank-wide credit budget *𝐾*: delivery returns a credit,

while consumption commits recoverable progress. *𝐾*bounds submitted-but-undelivered tasks, not bytes;

active batches and media caches have separate budgets, and ordered delivery can still stall.

## (a)  Logical sample construction

Catalog Distributor Processor Batcher Collator

Source identity · cursor / RNG · time window · task contract

![Figure 7](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-07.png)

**Figure 7: Logical construction and physical preparation.** Packing preserves U/V/A/T order, with A/T routed to the

Action and Tactile Generation Tower. Per-rank budget *𝐾*bounds submitted-but-undelivered tasks across workers,

transport, optional pinning, and ordered readiness. Delivery returns a credit; consumption commits recoverable

progress. Active batches and media caches have separate budgets.

The per-source loader baseline uses 23 workers per rank with a prefetch factor of 2. The shared pool uses four

workers per rank with a rank-wide credit budget of *𝐾*= 16. In the compiled comparison, node host memory

falls from **695.13 to 334.57 GiB (**−51*.*9%) at similar measured throughput (Figure 8(a)). Independent

repeats save approximately 52% memory, with throughput changes of +2*.*73% and −0*.*21%. These compare

complete loader/resource configurations; the short compiled replay covers nine of 23 sources.

![Figure 8](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-08.png)

**Figure 8: Eight GPUs, 23 sources.** (a) Compiled: four warmup/eight timed updates, one run/arm. (b) Two

independent repeats: 4/12 updates each; all-column control: 2/6, reading complete episode tables. Each uses its own

per-source baseline. (c) Fixed 23 workers per rank and *𝐾*= 8, 2/6 updates, one run/arm. Input wait is the six-update

rank-0 sum. In (b,c), decoder and ahead-of-time VAE compilation are disabled. Memory is whole-run node

anon+shmem maximum, sampled every two seconds, excluding file cache.

Background IPC reception, deserialization, and optional pinning overlap delivery with compute. With 23

Innata-0 Technical Report

workers per rank, *𝐾*= 8, and memory pinned in both arms, rank-0 input wait over six updates falls from

**4.923 to 0.016 s**. Throughput rises from 31.10 to 31.96 k tokens/s, and host memory rises from 244.92 to

265.91 GiB.

Fingerprint-indexed metadata also reduces 58-source data initialization from 643.39 to 14.59 s with cache

hits. The comparison leaves the OS file cache in place and excludes model loading and compilation.

Appendix E.3 reports controls and longer input-wait measurements.

**Other optimizations.** Selective recomputation trades activation memory for less repeated computation \[46\];

precision and VAE compilation studies appear in Table E.5. On-Demand Communication \[47\] removes

layerwise rendezvous, and cost-aware reassignment reduces predicted attention imbalance \[48–50\], but

neither establishes an end-to-end gain in the tested workloads (Appendix E.2).

For recovery, Distributed Checkpoint \[51\] saves model/optimizer state together with logical data-shard

identities, consumed cursors, and RNG state. Offline ownership remapping supports 160 →144**-GPU**

**continuation**: all 11,136 logical states are retained and each rank passes its first ten microbatch sequence

checks (Table E.10). Global batch composition may change; saved-state restoration does not establish

numerical continuation equivalence (Appendix E.5).

**Training efficiency.** Table 2 lists historical configurations on 80 GB GPUs. Model FLOPs utilization (MFU)

**excludes activation recomputation and padding** \[46, 52\]. The 128-GPU online T2V audit yields **31.04%**

including the required forward pass through the frozen VAE, or **25.28%** for the Transformer alone. These

are rank-0 analytical estimates over 677 complete updates, not an all-rank average. Full inter-update time

retains input and synchronization stalls; Appendix E.4 provides the FLOP numerator and dense BF16 peak

convention.

**Table 2: Historical diagnostic configurations.** These exclude tactile tokens (*𝑇*= 0) and differ from the curricula in

Section 3.3. Token capacities are per GPU microbatch. Only the first row has a reconstructed useful-work MFU.

## Workload Parallelism

## Physical tokens; useful-work MFU

T2V, online encoding (audited) 128 GPUs, GA4 U 5,958; V 59,578; **31.04%**, including VAE forward shard8 × replica16

128 GPUs, GA2 U 11,776; V 62,592; A 2,944; MFU not audited

Three-tower Action, online encoding shard16 × replica8

T2V, offline encoding 128 GPUs, GA2 U 3,072; V 98,304; MFU not audited shard16 × replica8

#### 3.2.2. Inference

Exported weights, preprocessing assets, and normalization state initialize resident inference. The policy

and serving results come from separate tests of historical three-tower models without state or tactile inputs

(Appendix E.1).

• **Video generation kernels.** Forward attention accounted for 34.0% of cumulative compute-kernel time on rank 0 in 50-step text-to-video inference. To address this bottleneck, we optimized the attention computation using the FlagGems attention operator \[53\] from FlagOS, achieving a 1.39–1.41× kernellevel speedup on BF16 tensor shapes extracted from the actual inference trace (Table E.7).

• **Condition reuse.** Caching timestep-invariant states and key/value tensors from the World Understanding Tower for each request and classifier-free guidance (CFG) branch saves 72–73 ms on one GPU and 45–47 ms with two-GPU CFG parallelism. Outputs match in the tested cases. This cache is already enabled in the CFG parallelism baseline.

Innata-0 Technical Report

• **Two-GPU CFG parallelism.** Concurrent conditional/unconditional branches \[54\] on two GPUs reduce action-only latency 2*.*004 →1*.*054 **s (**1*.*90×) at 960 × 640, 41 frames/40 actions, and five sampling steps. Allocated GPU-s/request rises from 2.004 to 2.108.

• **World Prediction Tower FFN reuse.** Similar outputs at adjacent steps motivate caching selected FFN outputs \[55, 56\]. Skipping 20% of calls reduces prepared-execution latency by approximately **10%**, with a 2.42 GiB cache. Mean rotation-6D RMSE rises 3.42%; worst individual gripper-opening MAE rises 21.03%. This approximation is disabled by default.

• **Bounded queues.** Each replica serves one request, queues two in FIFO order, rejects overflow, and skips expired requests. With an eight-second deadline, timely goodput rises **22.20%** at 0.5 requests/s/GPU and falls **57.13%** at 0.75.

Offline hand reconstruction combines mixed precision, compilation by input shape, and overlapped window

processing (Appendix C.1.4).

#### 3.2.3. Evaluation Infrastructure

![Figure 9](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-09.png)

**Figure 9: Service-based evaluation infrastructure.** Vision–language benchmarks submit batched requests, while

simulation clients query policy services as they advance each episode. Each benchmark retains its own scoring

procedure.

Our evaluation system supports vision–language benchmarks and closed-loop simulation across multiple

environments, including several simulation benchmarks (Fig. 9). Evaluation clients execute benchmarks and

communicate with independently deployed model services through request–response interfaces, allowing

data preparation, simulation, and inference to run on separate resources.

For VLM evaluation, benchmark adapters prepare task-specific prompts, media inputs, and generation

settings. A batch execution pipeline groups requests and distributes them to model services, then associates

returned predictions with the corresponding examples. The framework supports native benchmarks and

integrations with VLMEvalKit and lmms-eval, preserving task-specific prompt construction and scoring

procedures.

Simulation clients maintain environment state, observation history, and action buffers, requesting policy

inference when a new action chunk is needed. Returned actions are executed locally, and subsequent requests

incorporate updated observations. A request scheduler dispatches inference requests from concurrent

environments to available model replicas. Policy state is maintained separately for each environment, and

Innata-0 Technical Report

responses are routed to the corresponding episode. This separation supports parallel simulation without

embedding model inference in each environment process.

Scoring follows each benchmark’s protocol, either during execution or in a separate postprocessing stage.

VLM benchmarks requiring dataset-level evaluation receive the collected predictions for scoring. Simulation

evaluation records task completion and, where defined, partial task progress. Reports retain benchmark-

specific summary metrics and individual evaluation cases.

The VLM backend saves questions, predictions, scores, and run manifests with model and benchmark

configurations, execution settings, and source-version information. These records support inspection,

resuming interrupted runs, and deferred scoring. The simulation framework retains inference requests and

responses, episode traces, and rollout videos for analyzing policy behavior in relation to the corresponding

observations and actions. For system rollout collection, the same execution interfaces retain the observations,

commands, actions, and outcomes needed to prepare trajectories for policy training.

### 3.3. Training

Training proceeds in two major stages: *video generation pretraining*, which develops visual prediction through

video generation and action-conditioned world modeling (ACWM), followed by *policy model pretraining*,

which introduces action generation and subsequently joint action–tactile generation. The understanding

tower is adapted for embodied understanding before these stages.

The raw source pool contains approximately 100,000 hours of data before filtering; stage-specific training

mixtures are constructed from this pool. When both end-effector (EEF) and joint-space representations are

available, we use both representations of the same experience: EEF targets describe end-effector motion,

while joint-space targets retain embodiment-specific articulation. This expands the available supervision

without increasing the underlying recorded duration.

#### 3.3.1. World Understanding Training

Within the MoT architecture, the understanding tower is designed to develop spatial representations

relevant to robotic manipulation, with an emphasis on 3D spatial grounding, object localization, and spatial

relationships. Rather than pursuing general-purpose visual understanding alone, we prioritize capabilities

that are potentially useful for action generation, providing a perceptual and spatial foundation for downstream

robotic decision-making \[57, 58\]. We fine-tune the understanding tower to strengthen these capabilities,

with details of the training data and fine-tuning procedure provided in Appendix B.

#### 3.3.2. Video Generation Pretraining

Video pretraining teaches the World Prediction Tower to predict how a manipulation scene evolves from an

observed state. We adapt a general-purpose video generator to embodied interactions, then add examples

that link a supplied action trajectory to the resulting video.

**From general video priors to embodied dynamics.** Adapting a pretrained video generator to robotic

manipulation scenarios requires alignment in both domain and conditioning: the T2V-centered priors

inherited from Cosmos 3 Nano cover broad visual content, whereas downstream manipulation tasks require

modeling embodied interactions from a specific observed state.

We therefore continue pretraining the model on a 10M-clip mixture of general videos, real-robot demon-

strations, and egocentric human interactions, shifting the emphasis toward embodied dynamics and text-

and-image-to-video (TI2V) prediction. Each clip is paired with an action description or instruction, and

training is predominantly single-view, modeling how the scene evolves from one viewpoint. We retain the

original text-only T2V supervision alongside TI2V tasks, preserving text-driven general generation ability

![Table 3](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/table-02.png)

**Table 3: Video-generation pretraining settings.** The adapted understanding tower is frozen, while the generation

parameters and their input/output projections are updated. Token capacities are packing limits for variable-length

examples.

Setting Video-generation pretraining

Optimizer AdamW 10−4

Video-tower learning rate

Learning-rate schedule 50-step warmup, then constant

AdamW coefficients (*𝛽*1*, 𝛽*2) = (0*.*9*,* 0*.*95) 10−6

AdamW *𝜖*

Weight decay

Gradient accumulation

Gradient-norm clipping 0*.*1

Understanding-token capacity per device 2*,*176

Video-token capacity per device 65*,*536

Video noise-level sampler Waver

while developing prediction grounded in observed scenes. All settings use the conditional flow-matching

objective. The understanding tower remains frozen as the conditioning backbone throughout this stage.

Later in this stage, we increase the sampling emphasis on visually reliable examples according to the quality

scores in Section 2.4, while maintaining coverage across sources.

**Combining video generation with action-conditioned prediction.** The final phase of video pretraining

combines video generation with ACWM. An ACWM example provides an initial observation, a language

instruction, and a time-aligned action trajectory; the prediction target is the resulting future video. The

supplied actions remain clean conditioning inputs. Video-generation examples without future action annota-

tions continue to contribute visual prediction supervision, combining broad visual coverage with explicit

action–outcome learning.

**Training configuration.** We update the video-generation parameters and their input/output projections

using AdamW \[59\] with a learning rate of 10−4. A 50-step warmup is followed by a constant learning rate.

Video noise levels are sampled using Waver. Training uses BF16 precision, sharded data parallelism, full

activation checkpointing, and separate packing budgets for understanding and video tokens. Table 3 lists

the optimizer and packing settings.

#### 3.3.3. Policy Model Pretraining

Building on video pretraining, we train the policy to generate actions from observations and task instructions.

The curriculum uses broad interaction data to learn everyday manipulation behaviors before emphasizing

the state and contact information available in robot demonstrations.

**A three-phase curriculum.** Starting from the pretrained world model, policy learning progresses through

broad action learning, state-conditioned action learning, and joint action–tactile learning. Action supervision

remains active throughout, and tactile supervision enters in the final phase. Figure 10 illustrates how

the curriculum shifts from egocentric experience toward robot demonstrations, with pick-and-place and

household tasks accounting for most of the final mixture.

**Phase 1: broad action learning.** We initially train action generation without explicit robot-state conditioning

or tactile prediction. Egocentric demonstrations provide broad coverage of everyday interactions, while robot

tasks follow the source distribution. This phase emphasizes language-conditioned motion and visual cues to

object interaction and task progress across diverse scenes.

![Figure 10](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-10.png)

**Figure 10: Illustrative three-phase policy-training mixtures.** Band heights show estimated shares based on source

weights and task annotations. Egocentric experience forms one group. Robot demonstrations, including those performed

with dexterous hands, are grouped by task.

**Phase 2: state-conditioned action learning.** We introduce observed robot state as clean conditioning and

reduce the share of egocentric demonstrations. State conditioning supplies explicit robot-state information

that may be ambiguous from images alone. We also rebalance the remaining sources to increase coverage

of task families such as precision and tool use, storage and cleaning, textiles and deformables, and func-

tional cooperation. Both EEF and joint-space targets remain in the mixture where available and use the

corresponding domain-aware projections.

**Phase 3: joint action and tactile learning.** The final phase retains action supervision and adds tactile

prediction for demonstrations with aligned tactile observations. The action and tactile streams share the

action-generation tower and use the joint supervision described in the architecture section. Examples without

tactile measurements continue to contribute action supervision; tactile losses apply only to valid targets.

Egocentric data are removed in this phase, and the mixture focuses on robot demonstrations, particularly

pick-and-place and household and kitchen tasks. Tactile-label availability is recorded separately from task

category, allowing tactile supervision to contribute across categories.

**Recovery supervision and rollout reuse.** Curated system rollouts contribute to policy pretraining and

selected supervised fine-tuning settings. These rollouts often contain recovery processes, supplementing

demonstrations with corrective behavior from states reached during system execution. The shared annotations

in Section 2.2 link each recovery segment to the preceding unsuccessful attempt and, where available, the

subsequent task continuation. We assign higher sampling weights to validated subtask trajectories containing

recovery behavior, supervising corrective actions and continued execution with the same action objective

used for other demonstrations.

Before reuse, rollout trajectories pass through the shared annotation and policy data preparation pipeline.

Successful task and recovery segments are then incorporated into training. This reuse complements the

agent’s refinement of task context by incorporating validated interaction experience into model training.

**From interaction coverage to embodiment alignment.** This curriculum gradually shifts emphasis from

diverse interaction experience to supervision aligned with robot control. Egocentric sources provide broad

coverage of objects, scenes, and motion, whereas robot demonstrations provide action and state supervision

![Figure 11](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-11.png)

**Figure 11: Embodiment composition of the joint-space source pool.** Proportions are measured by source duration

before filtering. The 14 largest groups are shown separately, with the remainder aggregated as Others. Corresponding

real and simulated variants and end-effector variants are grouped according to the source legend. EEF and human

egocentric representations are excluded. These proportions describe source-pool coverage, rather than the

training-mixture shares in Figure 10.

**Table 4: Settings for the state-conditioned policy configuration.** Video and action learning rates are assigned

separately. Token capacities describe sequence-packing limits, so the number of examples per batch depends on

sequence lengths.

Setting State-conditioned policy training

10−5

Video-tower learning rate

10−4

Action-tower learning rate

Learning-rate warmup 100 optimizer steps

Gradient accumulation

Understanding-token capacity per device 11*,*776

Generation-token capacity per device 62*,*592

Reserved action-token capacity 2*,*944, within generation capacity

Video / action loss weights 1*.*0 / 1*.*0

Video / action noise-level sampler Shifted uniform, shift 3; sampled independently

in robot-specific control spaces, together with contact observations where available. This progression is

motivated by related approaches that combine broad manipulation experience with subsequent control

learning: VPP2 uses manipulation-video pretraining before action learning \[60\], GR00T 2 transfers from

human and handheld demonstrations to robot embodiments \[3\], and Xiaomi-Robotics-1 follows broad

pretraining on handheld manipulation trajectories with embodiment and instruction alignment \[61\]. Our

curriculum progressively reduces the egocentric contribution as robot-specific state and contact supervision

are introduced.

**Embodiment coverage.** Figure 11 describes the joint-space source pool, complementing the training-mixture

view. AgiBot G1 (21.0%), ARX Lift2 (11.6%), AgileX Split ALOHA (11.5%), and Franka Panda (10.4%) are

the largest embodiment groups, alongside mobile manipulators and dexterous platforms. Domain-aware

projections accommodate their distinct control representations within the shared action Transformer.

**Noise-level sampling.** Noise realizations and noise levels are sampled independently across video, and

action targets when present. For video and action in policy training, we independently draw *𝑢𝑚*∼U(0*,* 1)

Innata-0 Technical Report

and apply a shift of 3:

3*𝑢𝑚* (10)

*𝜎𝑚*= *,* *𝑚*∈{*𝑣, 𝑎*}*.* 1 + 2*𝑢𝑚*

This shifted-uniform distribution emphasizes higher noise levels while retaining low-noise coverage. The

emphasis on noisy action inputs is motivated by the timestep-sampling analysis in *𝜋*0 \[62\] and the high-noise

distributions studied in FLUX 3 Action \[63\]. In Phase 3, tactile targets share the action stream’s RF timestep,

with independently sampled Gaussian noise for each modality.

**Hyperparameters.** During policy pretraining, the video and action towers use fixed learning rates of 10−5

and 10−4, respectively. Training uses BF16 precision, full activation checkpointing, and packed multimodal

sequences. The state-conditioned configuration uses a 100-step warmup. Additional settings are listed in

Table 4. Token budgets constrain packed sequence lengths, so the number of examples per batch varies with

their lengths.

## 4. Embodied Agent System

![Figure 12](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-12.png)

**Figure 12: Innata-0 agent runtime.** The agent grounds a long-horizon goal in hierarchical memory and maintains an

updated task structure. Periodic stage reviews evaluate causal visual transitions and update task progress, while WAM

predicts action chunks for execution in the robot or simulator. With the task-level verify skills, the verifier compares

observed physical effects with the expected task progression using a general embodied tool set shared with recovery.

When a deviation is verified, adaptive recovery performs iterative reasoning, bounded tool invocation, and outcome

verification. Rollout and recovery evidence is subsequently synthesized and validated to refine task-level skills and

provide reusable priors for future episodes.

Innata-0-WAM provides the physical capabilities for understanding, prediction, and action generation.

Extending these capabilities to long-horizon tasks requires coordination beyond individual model executions.

We therefore develop **Innata-0-Agent** to support *Plan*, *Recover*, and *Evolve*, following our co-design protocol.

For *Plan*, the agent decomposes complex instructions into task structure based on the model’s capabilities

and coordinates their execution. It maintains the complete instruction, active subtask, and verified task

history, providing structured task context aligned with the model’s training. For *Recover*, the agent verifies

execution outcomes and identifies deviations from the intended task progress. When failures occur, it invokes

recovery tools to restore valid execution conditions and coordinates subsequent execution to complete

Innata-0 Technical Report

the remaining task. For *Evolve*, the agent accumulates validated interaction experiences and consolidates

them into reusable skills to improve future decisions and recovery strategies. Successful rollout segments,

including corrective actions and post-recovery continuations, are further collected through the shared data

pipeline for subsequent policy training. The overview of the Innata-0-Agent runtime is shown in Figure 12.

To support these capabilities within a unified execution framework, we develop an *Agent Infrastructure* that

connects task structure, model execution, and tool-using. It organizes execution through composable task

graphs, provides unified access to models and tools, and integrates physical feedback and safety mechanisms.

Task isolation and resource reuse further support reliable and efficient system operation.

### 4.1. Task Structure and Execution

To support *Plan*, Innata-0-Agent coordinates model execution across interdependent subtasks to accomplish

long-horizon tasks. Given a user instruction, the agent organizes the task based on the model’s execution

capabilities and retrieves relevant hierarchical memory to construct the current task context and WAM

command. WAM then executes the assigned subtask through action chunks in the robot or simulator.

During execution, the agent periodically reviews task progress and updates the active subtask and WAM

command based on observed outcomes. This forms a closed loop of task planning, physical execution, and

progress-driven adaptation.

#### 4.1.1. Hierarchical Memory Architecture

Long-horizon interaction requires the system to maintain an evolving task state rather than repeatedly

reasoning from the original instruction \[64\]. We therefore introduce a *hierarchical memory architecture*

that progressively organizes physical interaction evidence into task-relevant state and reusable knowledge.

Together, these memories provide a shared state substrate for task decomposition, planning, verification,

recovery, and model execution.

**Task Memory.** During execution, the agent continuously compresses the interaction history into a task-

centric state that summarizes current progress, completed subtasks, unresolved dependencies, relevant

object states, detected anomalies, and recovery outcomes. This evolving summary provides the primary

context for long-horizon reasoning, avoiding the need to reconstruct the task state repeatedly from the full

execution history. At fixed intervals, the agent reviews the current task stage using the latest observations

and execution evidence, and updates the task memory accordingly.

**Physical State Memory.** Physical state memory maintains a shared account of the evolving physical world

through complementary spatial and tactile components. The spatial component maintains persistent object

locations, scene structure, and spatial relations beyond the current field of view. It provides stable grounding

for task-state tracking and allows planning and recovery to reason about objects or regions that are temporarily

occluded or no longer directly observed \[65, 66\]. The tactile component contributes sparse but interaction-

rich evidence about local contact, particularly when interactions are visually ambiguous \[67, 68\]. The agent

interprets this feedback together with visual and proprioceptive observations to retain verified interaction

states, such as whether an object remains held or has been released. Together, the two components ground

the task state in both the spatial arrangement of the scene and ongoing physical interactions.

**Causal Interaction Memory.** At the highest abstraction level, validated interaction experience is consolidated

into reusable knowledge about how actions transform physical states. Causal memory represents action-

centered preconditions and effects over structured object states and relations \[69\]:

Precondition →Action →Effect*.* (11)

This abstraction allows experience obtained from previous interactions to be grounded to the current state

and reused for action selection, forward prediction, backward reasoning, and recovery without requiring

Innata-0 Technical Report

immediate model updates. The memory hierarchy therefore supports a bidirectional information flow.

During execution, spatial and tactile evidence updates the agent-summarized task state, while validated

state transitions are progressively consolidated into causal knowledge. During decision making, relevant

causal experience is grounded back into the current task and physical state to guide planning, execution,

and recovery.

#### 4.1.2. Grounded Perception and Execution

Building on hierarchical memory, the agent decomposes a long-horizon objective into causally ordered

subtasks and dispatches them to WAM for grounded execution. We further introduce a periodic stage-

review mechanism to automatically govern when the active subtask should be maintained or advanced.

At each review, the agent samples earlier keyframes and recent observations to analyze the visible state

transition after the robot or simulator executes an action chunk produced by WAM. This temporal evidence

is interpreted together with the within-episode task memory, available spatial and tactile memory, and the

subtask dependencies and temporal knowledge retrieved from long-term hierarchical memory.

The reviewer then determines whether the expected physical effect of the current subtask is visually supported,

classifying its status as *completed*, *in progress*, or *uncertain*. A subtask transition is accepted only when

completion is supported by sufficient evidence; the completed stage is then added to the task history, and

the next subtask and corresponding WAM command are activated. Otherwise, WAM continues executing the

current command while subsequent reviews accumulate additional evidence. This process couples high-level

task progression with grounded execution without requiring WAM itself to infer the global task structure or

decide when to switch subtasks.

Every review is recorded, including the environment step, the stage index before and after the review,

whether the transition was accepted, and the complete structured decision returned by the model. These

records make the evolution of the task structure auditable and provide reusable execution evidence for

subsequent analysis and system improvement. The overall execution process therefore alternates between

WAM action generation and conservative, evidence-grounded stage review, enabling long-horizon tasks

to progress without relying on privileged simulator state or allowing the model to advance the plan from

unsupported assumptions.

### 4.2. Verification and Adaptive Recovery

To support *Recover*, Innata-0-Agent handles uncertainties and unexpected failures during real-world execution

through physical outcome verification and adaptive recovery. Physical actions may produce unintended

outcomes due to partial observability, contact uncertainty, or changes in the environment. To address these

challenges, the agent continuously monitors execution progress through environmental feedback and verifies

whether the intended physical outcomes have been achieved \[70, 71\]. When deviations occur, the agent

analyzes their causes and selects appropriate recovery strategies \[71, 72\]. It then invokes complementary

embodied tools and skills to restore valid execution conditions. Depending on the recovery outcome,

subsequent execution proceeds through either WAM or agent-controlled tools to complete the remaining

task. This closed-loop process connects physical outcome verification with adaptive recovery, allowing the

system to sustain task progress under uncertainty.

#### 4.2.1. Execution Monitoring and Intervention

During nominal execution, WAM repeatedly predicts and executes action chunks, while the agent evaluates

task progress at scheduled verification checkpoints. Each verification constructs a compact temporal evidence

bundle from sampled historical keyframes and recent observations, allowing the agent to compare the

observed state transition with the physical effect expected under the current task context. The resulting

decision describes whether an anomaly should be triggered, the corresponding failure type, the supporting

Innata-0 Technical Report

evidence, and the discrepancy between the observed and expected physical changes. Slow progress or visual

ambiguity alone is not treated as failure; intervention is initiated only when positive temporal evidence

indicates that execution has deviated from the intended task progression.

In addition to periodic verification, the system adaptively increases the review frequency around potentially

high-risk interactions, such as changes in gripper state during grasping or object transport. This event-driven

scheduling concentrates reasoning on contact-sensitive phases without continuously querying the reasoning

model. Temporal cooldowns suppress repeated triggers caused by the same persistent visual symptom,

preventing redundant interventions. Once an anomaly has been verified, WAM execution is suspended and

control is transferred to the agent. This handoff occurs directly in the current live environment. The agent

inherits the same scene instance, object configuration, robot joint and gripper states, environment step, and

remaining execution budget.

#### 4.2.2. Tool-based Verification and Recovery

To support recovery across different tasks and anomaly modes, we collect a general and extensible tool set.

Rather than directly generating low-level control code, the recovery agent selects tools, instantiates their

bounded parameters, and composes them into short closed-loop intervention sequences.

The tool set is organized into four functional layers. *Observation* tools expose task information, robot

state, synchronized visual observations, camera calibration, and previously discovered scene entities without

changing the environment. *Perception* tools convert these observations into actionable semantic and geometric

representations, including target segmentation, three-dimensional measurement, and transformations

between image and world coordinates. *Motion adaptation* tools provide parameterized geometric adjustments

that allow the agent to retarget the end-effector, execute contact-aware arc motions, or reposition the mobile

base according to the current scene. Finally, *atomic skills* encapsulate bounded and repeatedly physical

operations, such as actuating the gripper, returning the arm to a safe configuration, maintaining a pose, or

performing a geometry-conditioned rim grasp.

These layers support different stages of the closed-loop workflow. During verification, the agent primarily

uses observation and perception tools to inspect the evolving scene, ground task-relevant entities, and

determine whether the intended physical effect has occurred. Utilizing these tools, the agent can gather

additional evidence and reduce semantic or geometric uncertainty. Their outputs supplement the temporal

evidence used to distinguish normal progress, ambiguous observations, and verified anomalies.

Once an anomaly has been verified, the same observation and perception interface provides the grounded

diagnosis and geometric targets required for recovery. The agent can then introduce motion-adaptation tools

and atomic skills to modify the live physical state. Candidate motions may first be checked for feasibility

before a bounded physical primitive is executed through the native robot or simulator interface. Verification

and recovery therefore share a consistent representation of objects, geometry, and robot state, avoiding a

separate perception pipeline at the point of intervention.

Tool use follows an iterative observe–reason–act–verify process. The agent acquires evidence, selects a tool

according to the current task or diagnosed failure, executes the tool, and incorporates its result into the next

decision. Fresh observations are collected after physical intervention to determine whether the intended

local change has occurred. Unsuccessful actions, geometric constraints, and tool-level failure feedback

are retained in the interaction history, enabling the agent to revise parameters, select a different tool, or

terminate an ineffective strategy rather than repeatedly issuing the same intervention.

### 4.3. Experience-Driven Evolution

*Evolve* preserves and builds on experience from earlier runs so that the agent can recognize similar failures

and respond to them in later episodes. Execution records can help diagnose failures and guide corrective

Innata-0 Technical Report

actions \[72, 73\], while skill libraries allow agents to retain successful behaviors for later use \[74\]. In Innata-0,

the WAM generates actions for the current subtask. From the resulting observations, the agent learns which

visual transitions indicate genuine failures. When the agent intervenes, the physical effects of its tool calls

reveal effective tool compositions for that task. A *verify skill* captures observable signs of failure, while a

*recover skill* describes which tool combinations work and when to use them. The agent maintains the two

skills as versioned artifacts for each task. During *experience accumulation*, the agent diagnoses failures and

can replay them to test candidate interventions. It uses new evidence to refine the existing skill pair and

validates each revision before promotion. During *deployment*, it uses the latest validated pair for online

verification and live recovery and keeps that version fixed throughout the run. Finally, selected rollout

segments also provide supervision for subsequent WAM training.

**Experience accumulation and initial skill synthesis.** Experience accumulation is performed on held-out

task instances and scene configurations. Each rollout records synchronized observations, WAM actions,

verification decisions, tool calls, physical interventions, and final outcomes. Generation zero begins without

task-specific verify or recover experience. The system executes tasks with native WAM, producing an initial

collection of successful and failed trajectories. Failed episodes are then analyzed retrospectively to identify

the earliest causally observable divergence, the physical mechanism underlying the failure, and a state

at which intervention remains feasible. Although the final episode outcome can be used during hindsight

diagnosis, the resulting failure signature must be expressible using only observations available at the proposed

verification point. This ensures that knowledge derived retrospectively remains valid for causal online use.

During experience accumulation, failed trajectories may be replayed to reconstruct the diagnosed state and

test candidate recovery strategies. The diagnostic agent can vary tool selection, geometric targets, motion

parameters, and intervention timing while observing their physical effects. A candidate strategy is retained

only when it executes valid physical actions and produces the intended task-consistent outcome. Failed

recovery attempts are also preserved because they reveal unsuitable tools, unreachable geometries, unsafe

intervention points, and conditions under which a strategy should not be applied.

The resulting evidence is consolidated into the initial task-level skill pair. Repeated failure observations are

summarized into a compact verify skill, while validated intervention traces and their applicability conditions

form the corresponding recover skill. Seed-specific coordinates and object instances are replaced with

semantic references, relative geometry, and observable preconditions so that the resulting skills can transfer

to new scene configurations.

**Generational skill evolution.** After the initial skill synthesis, evolution proceeds in generations. At each

generation, the verify and recover skills from the preceding generation are consolidated and used on new task

instances. The verify skill guides online anomaly identification, while the recover skill provides task-specific

references for selecting and composing tools when an anomaly is confirmed. The system therefore evaluates

not only whether an existing skill can reproduce a previously successful intervention, but also whether it

generalizes to new object configurations, robot states, and failure variations.

New rollouts produce additional evidence. Successful executions refine the range of nominal state transitions

and reduce false interventions, while failed verification and recovery attempts expose missing signatures,

incorrect applicability conditions, or insufficient recovery strategies. During this accumulation phase, newly

failed episodes may again be diagnosed and replayed to develop candidate revisions. At the end of each

generation, the existing task-level verify and recover skills are consolidated with two sources of newly

validated experience: evidence collected during closed-loop online execution and diagnostic or recovery

experience obtained through failure replay. The resulting revisions form the candidate skill set for the next

generation, subject to validation on fresh task configurations.

Consolidation does not simply append complete trajectories. It extracts the minimal reusable knowledge

needed by the runtime agent, merges equivalent failure signatures and tool flows, records both positive and

negative applicability evidence, and preserves links to the supporting episodes for audit. Each skill revision

Innata-0 Technical Report

is versioned and evaluated on fresh held-out configurations before promotion. Once an evaluation instance

contributes to skill revision, it becomes development experience and is not reused as held-out evidence for

the next generation.

Through successive generations, verify skills become more precise about when an apparent deviation warrants

intervention, while recover skills acquire a broader repertoire of strategies and clearer conditions for selecting

among them. Skill evolution therefore expands task-level competence without requiring every contingency

to be absorbed into the WAM policy parameters.

**Deployment with accumulated skills.** Deployment follows a stricter protocol than experience accumulation.

For the current task, the agent retrieves only the latest validated verify and recover skills and keeps them

frozen throughout execution. The verify skill is conditioned on the current task state and causal observation

history to identify whether the physical execution has deviated from expectation. When sufficient evidence

supports an anomaly, the corresponding recover skill is provided to the recovery agent as task-specific

guidance for composing the general embodied tools.

Recovery during deployment operates directly on the current live environment state. Failed episodes are not

reset or replayed, and alternative recovery strategies cannot be tested by reconstructing an earlier state. This

constraint ensures genuinely online intervention rather than repeated offline search. Deployment trajectories

are still recorded and can later enter a new experience-accumulation cycle, but they do not modify the

active skills within the current evaluation generation. This separation prevents unvalidated episode-specific

changes from altering runtime behavior while preserving a clear path for subsequent skill evolution.

### 4.4. Agent Infrastructure

As robot actions change the environment, the agent must use their observed effects to decide how to proceed.

We organize this feedback loop as a task graph (Figure 13), following the interleaving of reasoning and action

in ReAct \[1\] and Inner Monologue \[70\]. The graph specifies how planning, action generation, execution,

observation, and verification depend on one another. For *Plan*, the agent selects the current subtask and

sends the corresponding command to WAM. Physical interfaces pass the actions WAM generates to the robot

or simulator and return observations to the agent. The agent verifies the physical outcome and pauses WAM

to intervene with recovery tools if it confirms an anomaly (*Recover*). The graph uses the verification result

to choose the next step, and the runtime retains the full execution record to support later skill revisions

(*Evolve*). Our design keeps task logic in the graph so the same workflow can run with different models, skills,

and robot platforms through compatible interfaces.

**Task graphs.** We borrow LangGraph’s organization of workflows through shared state, nodes, and conditional

transitions \[75\], using our own runtime for embodied execution. Nodes represent operations such as planning,

action generation, and verification. Their connections specify which results must be available and where

different outcomes lead. The compiler resolves the graph definition, and the scheduler runs nodes according

to these dependencies. Task context retains the overall goal, current progress, and intermediate results so

that subsequent decisions can build on earlier execution. A complex step can be expanded into a subgraph,

for example by separating observation analysis from goal checking during verification. Each subgraph

receives its own inputs, can access the overall task context, and keeps its internal results separate. The

parent uses the subgraph’s defined output rather than its internal node results. A verification procedure can

therefore gain an additional check without changing how the parent calls it or uses its judgment.

**Tools and memory.** The graph determines when a capability is needed and how its result affects the task;

the tool runtime provides access to that capability. Planning and verification can invoke the same reasoning

model with different inputs and criteria, while an action node can use a policy or an existing skill. Replacing

that policy does not change the node’s role in the workflow, provided the replacement preserves the expected

inputs and outputs. Memory participates through the same tool interface. Task context holds information

![Figure 13](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-13.png)

**Figure 13: Agent infrastructure and execution flow.** The coordinator dispatches tasks to workers. Within a worker,

the example graph connects planning, action generation, execution, observation, and verification; feedback determines

subsequent decisions. Nodes invoke models, memory, and skills through the tool runtime. The environment supplies

observations, while the body executes actions through the physical integration. Shared inference services allow workers

to reuse model resources. Safety monitoring affects both graph progression and action execution, and execution records

feed the web portal and reports. Solid arrows show the indicated execution, data, or service interactions; dashed paths

carry safety signals and telemetry. Platform photographs illustrate simulator and robot categories.

needed during the current execution, whereas persistent memory retains information across tasks. Following

the use of retrieved experience in memory-augmented agents \[76\], a node can retrieve relevant information

for its current decision. Storage, selection, and summarization remain part of the memory implementation.

The task graph specifies when this information is needed and how it is used, without embedding the memory

procedure in every calling node.

**Physical feedback and safety.** Once an action is generated, the body executes it and reports its status,

while the environment supplies observations of the resulting scene. Verification combines these two sources

because command completion and task success are different events. A gripper command may finish even

though the object has not been grasped; the next observation is needed to determine whether to continue or

attempt recovery. Verification returns this judgment to the graph, which selects the next step. Body and

environment interfaces expose these interactions consistently across simulators and robots, with platform

adapters handling coordinate frames, sensor formats, and action semantics. Safety monitoring acts on both

graph execution and body control through a shared safety state. Body control can stop an ongoing action,

and the graph can change the subsequent path in response to the same condition, so that task progression

accounts for the interruption.

**Runtime and shared resources.** The coordinator dispatches configured tasks to workers. Each worker

maintains its own task context and interaction session with the environment or robot, while models, skills,

and memory services can remain resident for later tasks. This separates the lifetime of a task from the

resources it uses: ending one task need not unload a model that the next task still requires. Concurrent

Innata-0 Technical Report

workers can also use shared model services, which queue and batch compatible inference requests \[77, 78\].

The infrastructure maintains the association between requests and tasks, while the model service handles

inference scheduling. Results return to the requesting workers, each of which continues according to its own

observations and feedback. Checkpoints, traces, metrics, results, and video record this execution process.

A visualization web interface provides access to these records for inspecting task progress and relating

decisions to their execution outcomes.

## 5. Evaluation

We evaluate Innata-0’s embodied capabilities and its performance in task execution. Understanding bench-

marks assess semantic and spatial grounding, while WorldArena 2.0 \[9\] evaluates action-conditioned video

prediction. On RoboCasa365 \[10\] and RoboDojo-Sim \[11\], we evaluate AGENT+WAM configurations in

closed-loop tasks, examining how task context, physical-outcome verification, and validated experience

guide execution and recovery. UniVTAC \[79\] and Bench2Dex \[80\] further assess tactile-conditioned control

in gripper manipulation and multi-stage dexterous tasks.

### 5.1. Understanding Evaluation

We report results on 18 benchmarks spanning general visual understanding, embodied reasoning, and

spatial grounding. Table 5 compares the understanding tower with seven reference models. Across the 18

reported benchmarks, our model ranks first on nine and within the top two on fourteen among the models

listed. It achieves 69.08 on SPARBench, 84.42 on EmbSpatial-Bench, and 48.50 on ERQA. Relative to the

Qwen3-VL-8B \[16\] initialization, it improves performance on 16 of the 18 benchmarks, including gains of

29.79 points on SPARBench, 22.30 points on RoboAfford, and 6.14 points on VSI-Bench. Improvements also

extend to general visual tasks, including CountBenchQA, RealWorldQA, and V-Star Bench.

### 5.2. Video Generation

We evaluate video prediction on WorldArena 2.0 Track 1 \[9\]. The public test set contains 1,000 robot

manipulation episodes drawn from RoboTwin 2.0 \[102\] trajectories. Each episode provides an initial RGB

frame, a language instruction, and a robot action trajectory. The task is to predict the video that follows the

initial frame.

**Evaluation metrics.** We report 15 normalized metrics across six categories: visual quality, motion quality,

content consistency, physics adherence, 3D accuracy, and controllability. Scores range from 0 to 100; higher

is better. For the models we evaluate, we cap Dynamic Degree, Flow Score, and Motion Smoothness at their

respective ground-truth values for each episode before aggregating across episodes. We compute the overall

EWM score as the unweighted mean of the 15 component scores.

**Baselines and inference protocol.** We evaluate our model and the released RoboTwin 2.0 post-trained

checkpoints of ABot-PhysWorld \[103\], FlowWAM \[104\], and BWM \[105\] with the same official Track 1

evaluation code. For all four models, we use Real-ESRGAN \[106\] to upscale the initial frame to 640 × 480.

Our model conditions on the action trajectory; each baseline uses the inputs supported by its released

checkpoint. For models whose evaluated checkpoints are closed or unreleased, Table 6 lists the scores from

the original papers without recomputing them.

**Results.** Our model achieves an EWM score of 67.63, ranking first among the open-source models and

models with publicly reported results included in our comparison (Table 6). It exceeds BWM, FlowWAM,

and ABot-PhysWorld by 1.48, 1.77, and 6.44 points, respectively. Relative to the best local baseline on each

metric, the largest gains are in Image Quality (67.49, +13*.*18) and Aesthetic Quality (51.02, +9*.*17). Our

![Table 5](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/table-03.png)

**Table 5: Understanding performance across 18 benchmarks.** We compare our model with seven reference models.

Bold and underlined values indicate the best and second-best scores in each row, respectively. All scores are reported on

a 0–100 scale, with higher being better.

Gemma 4 Qwen3-VL Embodied-R1.5 MiMo-Embodied RoboBrain 2.5 RynnBrain Cosmos 3 Nano **Ours**

Benchmark

E4B \[81\] 8B \[16\] 8B \[82\] 7B \[83\] 8B \[84\] 8B \[85\] 8B \[40\] **8B**

*General visual understanding*

BlinkDepth \[86\] 71.77 83.87 86.29 78.23 83.06 91.13 89.52 **93.55**

BlinkSpatial \[86\] 77.62 83.22 75.52 76.92 78.32 81.12 79.02 **86.01**

CausalVQA \[87\] 43.00 65.00 56.00 54.00 48.00 46.00 63.00 **69.00**

85.01

CountBenchQA \[88\] 55.65 90.35 77.21 79.47 89.12 90.55 **92.81**

RealWorldQA \[89\] 49.02 71.11 69.02 63.27 73.20 70.33 72.55 **73.86**

RefCOCO \[90\] 72.09 75.01 78.91 78.23 83.34 84.02 86.14 **87.79**

V-Star Bench \[91\] 23.56 82.72 81.68 48.17 57.59 85.34 86.91 **89.53**

CV-Bench \[92\] 52.91 82.34 86.95 77.12 86.06 88.15 87.96 **89.18**

*Embodied understanding and grounding*

3DSRBench \[93\] 49.01 56.60 56.25 54.36 49.48 56.14 55.05 **58.38**

EmbSpatial-Bench \[94\] 62.75 77.94 75.16 76.07 77.72 79.20 81.59 **84.42**

ERQA \[7\] 38.25 43.00 42.00 38.25 44.75 27.75 48.00 **48.50**

MindCube \[95\] 38.36 29.70 34.48 44.80 27.74 40.45 50.92 **57.63**

MMSI-Bench \[96\] 27.70 31.40 29.80 25.90 28.90 36.10 34.70 **39.30**

MMSI-Video-Bench \[97\] 22.33 29.93 28.12 29.66 30.02 26.40 30.47 **30.56**

RoboAfford \[98\] 30.78 51.67 72.57 62.02 76.04 70.67 73.97 **77.17**

SPARBench \[99\] 26.44 39.29 40.33 16.27 42.34 49.47 55.02 **69.08**

SWITCH \[100\] 24.87 23.27 21.93 26.33 21.93 20.80 26.47 **26.53**

VSI-Bench \[101\] 31.65 55.46 56.15 46.70 43.77 55.00 61.60 **62.98**

model also leads this group in Photometric Consistency (44.73) and Perspectivity (95.68). Its Trajectory

Accuracy of 62.81 is 3.54 points above BWM and 1.25 below FlowWAM. Background Consistency and

Instruction Following remain below the strongest baselines on those metrics.

**Table 6: WorldArena 2.0 Track 1 video prediction.** We evaluated our model and the released RoboTwin 2.0

post-trained checkpoints (†); scores marked ‡ come from the original papers. Bold and underline mark the best and

second-best EWM among the four models we evaluated.

Visual Motion Content Physics 3D Controllability

Quality Quality Consistency Adherence Accuracy

Model EWM

IQ AQ JS DD FS MS SC BC PC IN TA DA PV IF SA

*Evaluated in this work*

ABot-PhysWorld†\[103\] 61.19 54.31 40.66 89.95 22.44 12.02 67.10 83.28 89.48 18.65 70.20 29.35 81.70 93.66 75.92 89.20

FlowWAM†\[104\] 65.86 48.95 40.84 97.31 21.89 11.77 66.77 79.51 86.85 29.60 73.70 64.06 98.98 94.74 83.06 89.92

BWM†\[105\] 66.15 52.08 41.85 97.77 22.28 11.52 67.30 76.47 82.88 40.55 74.70 59.27 97.82 94.78 83.12 89.91

67.49 51.02 95.37 22.01 11.48 65.18 76.35 81.14 44.73 72.28 62.81 98.29 95.68 80.80 89.88

**Ours** **67.63**

*Reported in the original papers*

DreamX-Phi 1‡\[107\] 60.65 63.25 43.38 92.93 22.90 5.81 63.26 71.93 84.52 14.29 57.36 57.15 98.55 82.24 61.62 90.53

CtrlWAM‡\[108\] 61.75 39.40 37.10 96.30 21.20 10.90 66.00 73.70 78.50 47.40 66.80 41.20 95.50 88.70 73.80 89.90

Ropedia W0‡\[109\] 66.92 53.57 41.04 96.00 25.48 15.75 67.55 79.51 84.17 27.98 77.42 63.78 98.56 97.72 85.50 89.73

*Metric abbreviations.* IQ: Image Quality; AQ: Aesthetic Quality; JS: JEPA Similarity; DD: Dynamic Degree; FS: Flow Score; MS: Motion

Smoothness; SC: Subject Consistency; BC: Background Consistency; PC: Photometric Consistency; IN: Interaction Quality; TA: Trajectory

Accuracy; DA: Depth Accuracy; PV: Perspectivity; IF: Instruction Following; SA: Semantic Alignment.

Innata-0 Technical Report

### 5.3. Policy Evaluation

We adapt our pretrained model to RoboCasa365 \[10\] and RoboDojo-Sim \[11\] through benchmark-specific

supervised fine-tuning (SFT) and evaluate the resulting policies in closed-loop simulation.

**SFT setting.** For RoboCasa365, we fine-tune on Human300 demonstrations, rebalancing task sampling

according to the number of available training windows per task: tasks with more windows are downweighted,

while those with fewer are upweighted. This increases the relative exposure to atomic tasks, complementing

the subtask decomposition and conditioning used during pretraining. To support both standalone execution

and integration with a planning system using the same policy, we mix 70% command-only examples with

30% examples augmented by current\_plan (string) and history\_plan (list), derived from VLM subtask

segmentation and annotation. We train for 26k steps with a global batch size of 1,848, conditioning on the

current multi-view RGB observation and robot state (H1).

For RoboDojo, we initialize from our pretrained WAM checkpoint and fine-tune on RoboDojo-Sim demonstra-

tions. To reduce task imbalance, we first sample uniformly from 35 task groups and then sample trajectories

within each group. Each example contains the original task command together with current\_plan and

history\_plan. The policy conditions on H5 recent multi-view RGB observations, as well as the current

robot state. For Memory tasks, the oldest observation is replaced by the episode-initial observation. The

model predicts 16 future video frames and corresponding 14D joint-control targets at 25 Hz. We train for

24k steps with a global batch size of 1,680. Table 7 summarizes the training settings.

**Table 7: Policy SFT settings.** RoboCasa365 uses Human300 demonstrations only, excluding MG60, Target Human50,

and other RoboCasa365 demonstration collections. JPEG quality refers to stored training images.

Setting RoboCasa365 RoboDojo

SFT data Human300 RoboDojo-Sim trajectories

Initialization Pretrained model Pretrained model

Training steps / global batch 26k / 1,848 24k / 1,680

size

Conditioning Language, multi-view RGB, robot state Language, multi-view RGB, robot state

Image storage JPEG, quality 95 JPEG, quality 95

Multi-view processing Views composed into one RGB canvas Views composed into one RGB canvas

Observation history H1: current images and robot state H5: multi-view RGB at five recent time points and current robot state; oldest observation for Memory tasks

Prediction horizon

observation replaced by the episode-initial

16 future actions and corresponding video 16 future actions and corresponding video

Action interface 12D control commands; masked 128D 14D joint targets; masked 128D internal internal representation representation

Conditioning loss mask

Observed images and robot state excluded Observed images and robot state excluded

10−5/ 10−4 10−5/ 10−4

Video / action learning rate

LR decay Cosine Constant through 10k steps, followed by linear decay

EMA Full MoT network; momentum 0*.*995 Full MoT network; momentum 0*.*995

Video timestep sampling Waver; resolution-dependent shift Uniform shifted distribution; shift 5

Action timestep sampling Uniform base distribution; shift 3, Shared with the video timestep independent of video

Training objective Video and action flow matching Video and action flow matching

Text dropout 0*.*1 0*.*0

Innata-0 Technical Report

**Evaluation setting.** On RoboCasa365, we evaluate the 26k-step EMA checkpoint on 50 tasks with 50

fixed initial conditions per task, totaling 2,500 episodes: 900 Atomic-Seen, 800 Composite-Seen, and 800

Composite-Unseen. The policy receives a detailed task command expanded using the initial observation;

neither current\_plan nor history\_plan is supplied, and no online planner updates the guidance during

execution. Each camera image undergoes JPEG quality-95 encoding and decoding before view composition.

Inference uses 30 denoising steps, CFG 2, and timestep shift 5, with independent video and action noise and

an updated sampling seed at each decision. The policy executes 16 actions at 20 Hz before receiving the

next observation. Success is checked at every control step, with task-specific episode horizons.

On RoboDojo-Sim, we evaluate a VLM + WAM system on 42 official tasks represented by 54 evaluation

entries. A VLM first generates an ordered sequence of subtask plans from the initial observation and task

instruction. During execution, a second VLM assesses whether the current subtask has been completed,

allowing the system to advance by at most one plan per check; it does not generate, rewrite, or reorder the

plans. The WAM receives the original command, current plan, completed-plan history, H5 multi-view RGB

observations, and the current robot state. Images undergo JPEG quality-95 encoding and decoding before

view composition. Inference predicts 16 actions and executes 8 at 25 Hz, using 30 UniPC \[110\] denoising

steps, guidance scale 1, timestep shift 5, and a new sampling seed for each action chunk. We report Score

and success rate, averaging each metric equally across the five capability dimensions.

For full-system evaluation (AGENT+WAM), we collect skills through four generations of development-

time interaction on both RoboCasa365 and RoboDojo-Sim. For each task, we randomly sample five scene

initializations per generation, identified by seed or (seed*,* layout). The layouts, object placements, and other

randomized scene properties are instantiated according to the benchmarks from these identifiers. Note that

these scenes are disjoint from those formal deployment ones. After all episodes in a generation terminate,

their successful executions, observable failure patterns, hindsight diagnoses, and recovery outcomes are

consolidated into a new pair of task-level verify and recover skills. Deployment uses the validated skill pair

from the final generation. Following the RoboDojo benchmark, we exclude those episodes from both score

and success rate due to simulation instability or scene initialization failures.

**Table 8: RoboCasa365 success rates (%).** Reference scores follow their published protocols and are taken from the

public leaderboard (November 18, 2026), except the GR00T 2 results, from Table 19 of its report \[3\]. The shaded row

(†) uses the WAM as the default executor for 23 of 50 tasks and ASPIRE-generated programs for the remaining 27, with

code-as-policy recovery available in both cases.

Model Type Overall Atomic-Seen Composite-Seen Composite-Unseen

GR00T 2–SFT \[3\] WAM 87.4 38.2 **67.2** **73.6**

Awomo-0.5V \[111\] WAM 62.5 85.0 60.4 **39.4**

Axiom-0 \[112\] VLA 61.6 86.5 59.4 35.8

RPent \[113\] AGENT+VLA 59.2 87.8 43.8 42.5

WorldDreamer v5 \[114\] WAM 57.5 82.0 56.0 31.3

Xiaomi-Robotics-1 \[61\] VLA 57.4 80.2 57.1 32.1

Meituan-Robotics-0 \[115\] VLA 55.0 77.3 57.8 27.1

ABot-M0.5 \[116\] WAM 40.3 75.6 37.7 3.3

*𝜋*0*.*5 \[117\] VLA 16.9 39.6 7.1 1.2

GR00T 2†\[3\] AGENT+WAM 81.8 88.2 86.9 69.5

WAM 60.2 56.1 32.4

**Ours** **88.4**

AGENT+WAM 65.4 58.9

**Ours** **90.6** **43.6**

Stage review is triggered every 80 simulator steps during WAM execution. The agent verifies execution every

256 simulator steps during normal operation, every 128 steps within a critical window, and immediately after

an explicit high-risk event. For online recovery, the agent takes control of the current live simulator state

![Table 9](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/table-04.png)

**Table 9: Evaluation on RoboDojo-Sim.** Each entry reports Score / Success Rate (%) from the public leaderboard as of

November 18, 2026. The reported Average value is the equal-weight mean of the scores for Generalization, Precision,

Long-Horizon, Memory, and Open. The Cosmos3-Nano†result refers to the independently reproduced and fine-tuned

evaluation of Cosmos3-Nano \[40\] reported by the FluxVLA project \[118\]. Best results are shown in bold.

## Method Type Average

**Precision** **Long-Horizon** **Memory** **Open**

**Generalization**

## Model Track

InternW0-Δ \[119\] WAM **30.77** / 23.91 30.09 / 22.78 31.98 / 23.25 **46.29** / 29.33 34.67 / 34.00 10.84 / 10.17

Liber-0 Preview \[120\] VLM + WAM 30.74 / **25.52** 24.99 / 18.61 **38.28** / **33.17** 45.98 / **33.17** 37.77 / 37.33 6.68 / 5.33

Meituan-Robotics-0 \[115\] VLA 21.68 / 15.73 16.31 / 10.50 21.24 / 11.17 27.07 / 13.92 **39.52** / **39.22** 4.28 / 3.83

ME-Brain-1.0 \[121\] VLA + WAM 21.67 / 15.99 21.81 / 15.34 24.23 / 15.92 32.96 / 20.58 23.53 / 22.78 5.83 / 5.33

GalaxeaVLA (G0.5) \[122\] VLA 20.23 / 14.88 18.46 / 12.83 28.25 / 20.42 44.12 / 32.25 8.61 / 7.33 1.73 / 1.58

Xiaomi-Robotics-1 \[61\] VLA 20.07 / 13.93 23.54 / 17.00 26.69 / 18.83 38.39 / 23.67 7.81 / 6.56 3.94 / 3.58

MachEmbodied-U0 \[123\] WAM 17.78 / 11.51 16.07 / 8.78 24.20 / 16.67 36.66 / 22.25 8.16 / 6.67 3.78 / 3.17

Hy-Embodied-0.5-VLA \[124\] VLA 13.07 / 8.80 11.78 / 8.39 13.81 / 8.00 25.74 / 14.92 13.37 / 12.11 0.65 / 0.58

Cosmos3-Nano \[40\]† WAM 3.03 / 0.93 2.58 / 1.00 2.29 / 0.00 8.74 / 2.75 1.23 / 0.67 0.30 / 0.25

VLM + WAM 23.04 / 15.98 30.88 / 23.67 21.58 / 11.04 32.31 / 18.56 19.90 / 17.00 10.53 / 9.63

**Ours** AGENT + WAM 30.02 / 24.17 **39.01** / **33.20** 27.07 / 19.20 32.99 / 20.00 23.58 / 21.78 **27.46** / **26.66**

**Ours**

without replaying the preceding trajectory. It can interact for at most 20 reasoning–tool rounds. When calling

the tools, perception-only operations do not advance the simulator, whereas executed motion operations

consume control steps. Under our co-design protocol, WAM serves as the default executor in both settings.

The agent verifies execution and intervenes for recovery. We do not synthesize task-level coding-control to

serve as the default executor.

**Results Analysis.** On RoboCasa365 (Table 8), Innata-0-WAM achieves 60.2% overall success (1,504/2,500).

Success reaches 88.4% on Atomic-Seen, compared with 56.1% on Composite-Seen and 32.4% on Composite-

Unseen. The gap between atomic and composite tasks highlights the difficulty of translating individual

manipulation skills into reliable multi-stage execution, particularly for unseen task compositions.

With Innata-0-Agent, overall success increases to 65.4%, a gain of 5.2 percentage points. The largest im-

provement occurs on Composite-Unseen, where success rises from 32.4% to 43.6%, gaining 11.2 percentage

points. Both configurations use the same WAM checkpoint and full-task instructions. The agent verifies

physical outcomes and invokes tool-based recovery, using skills refined from validated interaction experience.

These results illustrate how outcome verification and experience-informed recovery jointly improve task

completion, extending the model’s effective operating scope through agent–model collaboration. GR00T 2’s

AGENT+WAM directly uses ASPIRE-generated programs as the default executor on 27 of 50 tasks, while

Code-as-Policy is additionally available for recovery \[3\]. Instead, in our system, WAM remains the nominal

action policy across tasks, whereas the agent provides task structuring, causal verification, and tool-composed

live recovery. We therefore mark this result as a reference under a different execution setting.

On RoboDojo-Sim (Table 9), our VLM + WAM system achieves an overall score of 23.04 and a success rate

of 15.98%. Its strongest results are obtained on tasks that require generalization. In the Generalization

dimension, it achieves 30.88 / 23.67%, exceeding InternW0-Δ by 0.79 score points and 0.89 percentage

points, respectively. It also reaches 10.53 / 9.63% on Open tasks. These results indicate that the WAM

provides a strong and transferable physical execution foundation, particularly when the task requires

adapting previously learned manipulation behaviors to unfamiliar objects, layouts, or instructions. With full

system involve, Innata-0-Agent can further enlarge the capabilities of Innata-0-WAM. Adding Innata-0-Agent

improves both score and success rate in all five dimensions. The average score rises from 23.04 to 30.02,

and the average success rate increases from 15.98% to 24.17% (+8.19 percentage points). In addition to

the substantial gains on Open tasks, Innata-0-Agent improves success rates in Generalization and Precision

to 33.20% and 19.20%, respectively.

**Visual Analysis.** We evaluate the recovery capability of our system by analyzing how agent intervention

changes episode outcomes across RoboCasa365 and RoboDojo. As shown in Figure 14, on RoboCasa365,

![Figure 14](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-14.png)

**Figure 14: Recovery capability analysis on RoboCasa365 and RoboDojo.** Each bar partitions episodes into four

mutually exclusive final outcomes: Innata-0-WAM success, completed by the Innata-0-WAM without recovery; Recovered

success, completed after a recovery intervention; Online-triggered, failed, where the online verification invoked recovery

but the episode remained unsuccessful; and Not triggered, failed, where no recovery was triggered.

recovery involvement increases with task difficulty. Atomic-Seen relies predominantly on Innata-0-WAM

execution, with 85.8% Innata-0-WAM success and the smallest recovery involved. This involvement increases

for Composite-Seen and is highest for Composite-Unseen, while Innata-0-WAM success decreases from 85.8%

to 50.6% and 26.3%, respectively. These results suggest that the system adaptively balances the faster but

less capable base model against the slower, more capable agent: straightforward episodes are completed by

Innata-0-WAM, whereas the agent participates more frequently as task complexity increases.

On RoboDojo, recovery contributes differently across task dimensions. Generalization accounts for the

largest number of recovered episodes, while Memory shows the largest relative gain over Innata-0-WAM

execution. Memory has the lowest Innata-0-WAM success rate (8.2%), but recovery adds 122 successful

episodes, raising the final success rate to 21.8%. One advantage of the agent is that it can check the current

scene against a task requirement established earlier in the episode, such as whether the object being picked

up matches the previously shown target. This check can surface a wrong-object grasp even when the grasp

itself appears successful.

The two cases shown in Figure 15 demonstrate online recovery across different benchmarks, task horizons,

and failure structures. In the RoboCasa365 searing task, the agent verifies an incorrect object–fixture relation:

the pan is not positioned on the active burner. It retargets the pan handle, establishes a new grasp, lifts the

pan, and transfers it to the correct heat source. In the RoboDojo memory task, the agent verifies that the

two T-shaped blocks do not match the required pose arrangement. It then grasps both blocks, exchanges

their positions, and releases them with the appropriate headings.

The resulting interventions are failure-specific: one corrects an object–fixture relation through regrasping and

transport, whereas the other performs coordinated bimanual rearrangement to restore a remembered spatial

configuration. These examples show how the recovery module complements WAM by converting verified

visual discrepancies into targeted, state-dependent action compositions that bring otherwise incomplete

executions to the official success states.

### 5.4. Policy Evaluation with Tactile Feedback

In this evaluation, we focus on how tactile feedback helps the WAM handle contact interactions that visual

observations alone may not resolve, from atomic manipulation skills to multi-stage execution within the

embodied system. To test the generality of our unified tactile representation, we choose two benchmarks

with different types of tactile sensors and manipulators. UniVTAC \[79\] provides eight gripper-based tasks

![Figure 15](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/figure-15.png)

**Figure 15: Successful online recovery cases in RoboCasa365 and RoboDojo.** After verifying task-state mismatches

during WAM execution, the agent intervenes directly in the live environment. In RoboCasa365, it regrasps a misplaced

pan and transfers it onto the active burner (top). In the RoboDojo memory task, it identifies an incorrect arrangement of

two T-shaped blocks, grasps both objects, swaps their positions, and releases them with the required headings (bottom).

Both recoveries ultimately satisfy the corresponding official success conditions.

for evaluating contact control and tactile perception. Bench2Dex \[80\] combines tactile feedback with

bimanual dexterous manipulation and long-horizon tasks, allowing us to assess contact handling and finger

coordination within the system’s multi-stage execution.

**SFT setting.** For both benchmarks, we initialize task-specific policies from the final WAM checkpoint after

joint action and tactile pretraining. We fine-tune for 20k steps on UniVTAC and 10k steps on Bench2Dex,

with a global batch size of 128. Each policy conditions on H9 synchronized RGB, robot-state, and tactile

observations, comprising the current observation and eight past observations. The model jointly predicts 16

future video frames together with the corresponding actions and tactile outputs. The objective combines

video and action flow matching with tactile presence and proxy supervision as defined in (7). Learning rates

are 10−5for video generation and 10−4for the action and tactile modules.

For UniVTAC, we fine-tune a separate policy for each of the eight tasks using 50 officially released demon-

strations per task (400 in total), conditioning on the task command without a plan. For Bench2Dex, we

use 50 expert demonstrations per selected task–embodiment setting and augment the task command with

current\_plan and history\_plan, derived from segmented expert demonstrations.

**Evaluation setting.** For both benchmarks, we execute all predicted actions before requesting the next chunk.

On UniVTAC, the WAM runs as a standalone closed-loop policy with tactile feedback over 100 official test

rollouts per task, without seed filtering or replacement. Simulation runs at 120 Hz, holding each action for

two physics steps (60 Hz control). Inference uses non-EMA checkpoints with 10-step Euler sampling, with

flow-time shift and guidance scale both set to 1.0. The causal H9 history is initialized by repeating the first

observation; tactile inputs comprise proxies and presence masks.

For Bench2Dex, we exclude tasks with recorded trajectories that contain no tactile feedback and select the

ten most challenging tasks among those retained. Each task is evaluated over 200 rollouts, with 50 for

each of the four official settings. We evaluate the WAM within the embodied system. The agent invokes

Innata-0 Technical Report

VLM-based progress checks using recent visual evidence, tactile-event summaries, and task context. Once

completion is confirmed, it updates the current plan and completed-subtask history supplied to the WAM.

We report composite Score, 0*.*45 SR + 0*.*45 LSCR + 10 Eff*.*, combining stable success rate, latched stage

completion rate, and success-conditioned efficiency. For the ten-task aggregate, SR and LSCR average all

selected tasks, while efficiency averages only tasks with successful rollouts.

**Table 10: UniVTAC task success rates (%).** Avg. is the unweighted mean across all eight tasks. ACT*Tac*uses the

![Table 11](assets/innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed/table-05.png)

**Table 11: Policy evaluation on ten Bench2Dex tasks using composite Score (higher is better).** T denotes the official

task ID; Overall recomputes Score across these ten tasks. Bold and underline denote the best and second-best scores; —

indicates undefined per-task efficiency. Tac denotes tactile input. Baseline results reflect the leaderboard as of

November 18, 2026.

Task Score ↑

Method Overall

T21 T24 T26 T32 T34 T43 T60 T64 T73 T79

ACT \[127\] 28.33 20.46 29.51 17.16 30.06 12.09 21.35 9.31 — 8.67 19.18

DP \[138\] 10.87 — — 12.81 — 10.29 10.33 8.98 — 9.42 11.63

*𝜋*0*.*5 \[117\] 30.86 — 32.13 40.06 31.02 25.00 22.24 32.49 — 19.40 25.67

GR00T N1.5 \[139\] 23.35 — 27.79 33.22 33.55 17.21 13.90 19.79 25.46 31.91 23.58

GR00T N1.5*Tac*\[139\] 22.15 — 30.30 34.54 31.85 19.17 14.74 21.14 23.43 28.93 23.60

GR00T N1.7 \[139\] 37.59 — 26.47 36.54 32.21 19.15 19.99 22.47 15.08 27.77 24.71

GR00T N1.7*Tac*\[139\] 41.37 24.67 30.20 30.70 42.29 20.10 29.72 22.72 21.88 33.90 29.76

Mora V0 \[140\] 52.55 28.28 49.24 49.31 39.79 24.66 37.85 33.13 25.31 24.36 36.45

MXI \[141\] 56.25 14.87 36.36 36.91 44.65 22.41 37.21 41.18 — 21.57 32.47

Phoenix-MWA \[142\] 65.83 44.26 38.83 48.64 76.35 71.20 37.43 — 13.09 46.18 **45.03**

PyRUA-Dex \[143\] 37.35 31.14 51.00 — 30.56 53.73 55.51 — 46.35 **65.35** **86.45**

GW-Policy-0.6 \[125\] 57.92 46.44 42.15 71.65 43.16 17.40 53.52 **84.12** **63.24** **77.59** **31.51**

77.86 20.89 61.51 76.12 39.56 26.10 53.17

**Ours** **51.76** **72.79** **58.45** **53.82**

**Results Analysis.** On UniVTAC (Table 10), the WAM achieves an average success rate of 86.1%. It reaches

50.0% on Insert HDMI and 99.0% on Lift Bottle, demonstrating its ability to handle both precise insertion

and stable grasp maintenance. These results suggest that the learned tactile representation retains contact

Innata-0 Technical Report

information useful for different forms of manipulation.

On Bench2Dex (Table 11), the same pretrained WAM achieves an overall score of 53.82 within the agent

system, outperforming all the compared methods on the selected ten-task subset. It ranks first on Baking

Tray Prep (T32), Breadbasket Fast-Food Loading (T60), and Sports Ball Cup Sort (T64), with scores of 51.76,

72.79, and 58.45, respectively. Performance across these two benchmarks suggests that the shared regional

representation provides a useful foundation for learning contact-rich control across different sensors and

embodiments. By bringing heterogeneous tactile data into a common format, tactile mid-training allows

task-specific fine-tuning to build on interaction experience collected from multiple sources.

Long-horizon tasks further illustrate the benefits of our model-agent co-design. Fridge Wine Interhand

Pour (T34) involves complex bimanual handovers that are difficult for existing coding agents to execute,

while Bimanual Piano Playing (T79) places demanding sequencing and timing requirements on standalone

WAM/VLA policies. The co-designed system achieves competitive results on both. The agent maintains the

task structure and updates the current subgoal, while the WAM generates the dexterous motions needed

to carry it out. These results support our co-design of task-level orchestration and learned manipulation,

combining their strengths to address tasks that challenge either component alone.

## 6. Limitations and Future Directions

While Innata-0 has demonstrated promising progress in embodied understanding, world prediction, and

robotic manipulation, challenges remain toward native embodied intelligence. Generalization across envi-

ronments, tasks, and robot embodiments warrants further exploration. More extensive real-world validation

is needed to assess system generalization across robot embodiments, diverse environments, and increasingly

complex tasks, as well as robustness to dynamic changes and unexpected failures during physical interaction.

Looking ahead, we see opportunities to advance both model and agent capabilities. On the model side, we

aim to improve generalization across tasks and robot embodiments, strengthen physical understanding and

prediction, and support more complex dexterous manipulation. This requires expanding the diversity, quality,

and coverage of embodied data, including egocentric videos, real-robot trajectories, tactile interactions,

and dexterous manipulation data. We also aim to leverage real-world execution and recovery experiences

for iterative model improvement and continual agent evolution toward more generalizable and reliable

native embodied world systems. On the agent side, we aim to advance multimodal reasoning with richer

visual, spatial, and tactile information. We also plan to explore in-context learning and experience retrieval

to improve adaptation to unfamiliar situations. Reducing token consumption and optimizing inference

efficiency will also be important for scalable, real-world deployment.

## 7. Contributions and Acknowledgments

All contributors are listed in alphabetical order by their last names.

**Core Contributors:** Yu Bai, Ziyi Bai, Yuxuan Cai, Chenrui He, Wenhao Li, Zhe Lin, Heng Wang, Hai Yuan,

Zhiwei Yu, Yuanhang Zhang

**Contributors:** Luyou Chen, Tiezhu Gao, Zheng Geng, Jinbang Guo, Dongxu Han, Diqi He, Börje F. Karlsson,

Jintao Li, Zhiyu Li, Xiongkun Linghu, Guang Liu, You Liu, Zhen Luo, Mengsi Lyu, Yufeng Lyu, Zheng Lyu,

Quanyue Ma, Chunlei Men, Ziqiang Ni, Tengfei Pan, Yijun Shen, Liang Sun, Shaoxuan Xie, Xiang Yang,

Guocai Yao, Hongjun Zhang, Yingli Zhao

**Project Lead:** Yonghua Lin, Zhongyuan WangB, Huan YangB

**Acknowledgments:** We sincerely thank Lightwheel for its contributions to egocentric data and PaXini for its

contributions to tactile data.

B Corresponding Authors: Zhongyuan Wang, Huan Yang (hyang@fastmail.com)

Innata-0 Technical Report

## References

\[1\] Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct: Synergizing reasoning and acting in language models. In *International Conference on Learning* *Representations*, 2023. URL `https://openreview.net/forum?id=WE_vluYUL-X`.

\[2\] Timo Schick, Jane Dwivedi-Yu, Roberto Dessi, Roberta Raileanu, Maria Lomeli, Eric Hambro, Luke Zettlemoyer, Nicola Cancedda, and Thomas Scialom. Toolformer: Language models can teach themselves to use tools. In *Advances in Neural Information Processing Systems*, volume 36, pages 68539–68551, 2023. doi: 10.52202/075280-2997. URL `https://proceedings.neurips.cc/p` `aper/2023/hash/d842425e4bf79ba039352da0f658a906-Abstract-Conference.html`.

\[3\] NVIDIA. GR00T 2: Scaling robot foundation models for generalization, dexterity, and adaptation. Whitepaper, NVIDIA, 2026. URL `https://research.nvidia.com/labs/gear/gr00t-2/`.

\[4\] Runyu Lu, Yubo Wu, Ethan Kou, Haotian Lin, Letian Fu, Wenli Xiao, Ajay Mandlekar, Yinzhen Xu, Guanya Shi, Ken Goldberg, Ang Chen, Mosharaf Chowdhury, Jan Kautz, Yuke Zhu, Linxi "Jim" Fan, and Guanzhi Wang. ASPIRE: Agentic /skills discovery for robotics. *arXiv preprint arXiv:2607.00272*, 2026.

\[5\] Brianna Zitkovich, Tianhe Yu, Sichun Xu, Peng Xu, Ted Xiao, Fei Xia, Jialin Wu, Paul Wohlhart, Stefan Welker, Ayzaan Wahid, Quan Vuong, Vincent Vanhoucke, Huong Tran, Radu Soricut, Anikait Singh, Jaspiar Singh, Pierre Sermanet, Pannag R. Sanketi, Grecia Salazar, Michael S. Ryoo, Krista Reymann, Kanishka Rao, Karl Pertsch, Igor Mordatch, Henryk Michalewski, Yao Lu, Sergey Levine, Lisa Lee, Tsang-Wei Edward Lee, Isabel Leal, Yuheng Kuang, Dmitry Kalashnikov, Ryan Julian, Nikhil J. Joshi, Alex Irpan, Brian Ichter, Jasmine Hsu, Alexander Herzog, Karol Hausman, Keerthana Gopalakrishnan, Chuyuan Fu, Pete Florence, Chelsea Finn, Kumar Avinava Dubey, Danny Driess, Tianli Ding, Krzysztof Marcin Choromanski, Xi Chen, Yevgen Chebotar, Justice Carbajal, Noah Brown, Anthony Brohan, Montserrat Gonzalez Arenas, and Kehang Han. RT-2: Vision-language-action models transfer web knowledge to robotic control. In Jie Tan, Marc Toussaint, and Kourosh Darvish, editors, *Proceedings of The 7th Conference on Robot Learning*, volume 229 of *Proceedings of Machine Learning* *Research*, pages 2165–2183. PMLR, 2023. URL `https://proceedings.mlr.press/v229/zit` kovich23a.html.

\[6\] Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna, Suraj Nair, Rafael Rafailov, Ethan P Foster, Pannag R Sanketi, Quan Vuong, Thomas Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa Sadigh, Sergey Levine, Percy Liang, and Chelsea Finn. OpenVLA: An open-source vision-language-action model. In Pulkit Agrawal, Oliver Kroemer, and Wolfram Burgard, editors, *Proceedings of The 8th Conference on Robot Learning*, volume 270 of *Proceedings of Machine Learning* *Research*, pages 2679–2713. PMLR, 2025. URL `https://proceedings.mlr.press/v270/kim` 25c.html.

Innata-0 Technical Report

\[7\] Gemini Robotics Team, Saminda Abeyruwan, Joshua Ainslie, Jean-Baptiste Alayrac, Montserrat Gonzalez Arenas, Travis Armstrong, Ashwin Balakrishna, Robert Baruch, Maria Bauza, Michiel Blokzijl, Steven Bohez, Konstantinos Bousmalis, Anthony Brohan, Thomas Buschmann, Arunkumar Byravan, Serkan Cabi, Ken Caluwaerts, Federico Casarini, Oscar Chang, Jose Enrique Chen, Xi Chen, Hao- Tien Lewis Chiang, Krzysztof Choromanski, David D’Ambrosio, Sudeep Dasari, Todor Davchev, Coline Devin, Norman Di Palo, Tianli Ding, Adil Dostmohamed, Danny Driess, Yilun Du, Debidatta Dwibedi, Michael Elabd, Claudio Fantacci, Cody Fong, Erik Frey, Chuyuan Fu, Marissa Giustina, Keerthana Gopalakrishnan, Laura Graesser, Leonard Hasenclever, Nicolas Heess, Brandon Hernaez, Alexander Herzog, R. Alex Hofer, Jan Humplik, Atil Iscen, Mithun George Jacob, Deepali Jain, Ryan Julian, Dmitry Kalashnikov, M. Emre Karagozler, Stefani Karp, Chase Kew, Jerad Kirkland, Sean Kirmani, Yuheng Kuang, Thomas Lampe, Antoine Laurens, Isabel Leal, Alex X. Lee, Tsang-Wei Edward Lee, Jacky Liang, Yixin Lin, Sharath Maddineni, Anirudha Majumdar, Assaf Hurwitz Michaely, Robert Moreno, Michael Neunert, Francesco Nori, Carolina Parada, Emilio Parisotto, Peter Pastor, Acorn Pooley, Kanishka Rao, Krista Reymann, Dorsa Sadigh, Stefano Saliceti, Pannag Sanketi, Pierre Sermanet, Dhruv Shah, Mohit Sharma, Kathryn Shea, Charles Shu, Vikas Sindhwani, Sumeet Singh, Radu Soricut, Jost Tobias Springenberg, Rachel Sterneck, Razvan Surdulescu, Jie Tan, Jonathan Tompson, Vincent Vanhoucke, Jake Varley, Grace Vesom, Giulia Vezzani, Oriol Vinyals, Ayzaan Wahid, Stefan Welker, Paul Wohlhart, Fei Xia, Ted Xiao, Annie Xie, Jinyu Xie, Peng Xu, Sichun Xu, Ying Xu, Zhuo Xu, Yuxiang Yang, Rui Yao, Sergey Yaroshenko, Wenhao Yu, Wentao Yuan, Jingwei Zhang, Tingnan Zhang, Allan Zhou, and Yuxiang Zhou. Gemini Robotics: Bringing AI into the physical world. *arXiv preprint arXiv:2503.20020*, 2025.

\[8\] Weixin Liang, Lili Yu, Liang Luo, Srinivasan Iyer, Ning Dong, Chunting Zhou, Gargi Ghosh, Mike Lewis, Wen tau Yih, Luke Zettlemoyer, and Xi Victoria Lin. Mixture-of-Transformers: A sparse and scalable architecture for multi-modal foundation models. *arXiv preprint arXiv: 2411.04996*, 2024.

\[9\] Zhuohang Li, Yiding Ma, Yu Shang, Lei Jin, Shengyuan Wang, Jianjie Fang, Zhaolu Wang, Xvyuan Liu, Yinzhou Tang, Xin Jin, Ziyou Wang, Weikang Su, Xin Zhang, Haisheng Su, Weizhen He, Wei Wu, Haoyi Duan, Gordon Wetzstein, Xihui Liu, Dhruv Shah, Zhaoxiang Zhang, Zhibo Chen, Jun Zhu, Yonghong Tian, Tat-Seng Chua, Xin Wang, Wenwu Zhu, Chen Gao, and Yong Li. WorldArena 2.0: Extending embodied world model benchmarking on modality, functionality and platform. *arXiv* *preprint arXiv:2605.17912*, 2026. URL `https://arxiv.org/abs/2605.17912`.

\[10\] Soroush Nasiriany, Sep Nasiriany, Abhiram Maddukuri, and Yuke Zhu. RoboCasa365: A large-scale simulation framework for training and benchmarking generalist robots. In *International Conference* *on Learning Representations*, volume 2026, pages 98643–98667, 2026. URL `https://proceeding` `s.iclr.cc/paper_files/paper/2026/hash/a05003fdb1e9562ab0c0a9719ea4de10-Abs` tract-Conference.html.

\[11\] Tianxing Chen, Yue Chen, Zixuan Li, Junyuan Tang, Kailun Su, Haoran Lu, Weijie Wan, Baijun Chen, Songling Liu, Haowen Yan, Honghao Su, Zhiyang Dou, Kaixuan Wang, Dandan Zhang, Yunze Liu, Yan Qin, Qiwei Liang, Qiwei Wu, Zijian Lin, Wenwei Lin, Yuran Wang, Minghua He, Tianshu Wu, Ruihai Wu, Jingquan Zhou, Kai-Chong Lei, Haibao Yu, Yuanfeng Ji, Weiyang Jin, Guanyu Lin, Xiaofan Li, Qi Xiong, Renjing Xu, Zhongyu Li, Wenhao Chai, Enze Xie, Ziwei Wang, Yao Mu, Hao Dong, Wojciech Matusik, Mingyu Ding, Wenbo Ding, Ping Luo, and Masayoshi Tomizuka. RoboDojo: A unified sim-and-real benchmark for comprehensive evaluation of generalist robot manipulation policies. *arXiv preprint arXiv:2607.04434*, 2026. URL `https://arxiv.org/abs/2607.04434`.

\[12\] Qwen Team. Qwen3.8-Flash-Next: A new architecture, towards ultimate cost-efficiency, August 2026. URL `https://qwen.ai/blog?id=qwen3.8-flash-next`.

Innata-0 Technical Report

\[13\] Shilong Liu, Zhaoyang Zeng, Tianhe Ren, Feng Li, Hao Zhang, Jie Yang, Qing Jiang, Chunyuan Li, Jianwei Yang, Hang Su, Jun Zhu, and Lei Zhang. Grounding DINO: Marrying DINO with grounded pre-training for open-set object detection. In *European Conference on Computer Vision (ECCV)*, 2024. URL `https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/6319_ECCV_2024_` paper.php.

\[14\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoubhik Debnath, Ronghang Hu, Didac Suris Coll-Vinent, Chaitanya Ryali, Kalyan Vasudev Alwala, Haitham Khedr, Andrew Huang, Jie Lei, Tengyu Ma, Baishan Guo, Arpit Kalla, Markus Marks, Joseph Greer, Meng Wang, Peize Sun, Roman Rädle, Triantafyllos Afouras, Effrosyni Mavroudi, Katherine Xu, Tsung-Han Wu, Yu Zhou, Liliane Momeni, RISHI HAZRA, Shuangrui Ding, Sagar Vaze, Francois Porcher, Feng Li, Siyuan Li, Aishwarya Kamath, Ho Kei Cheng, Piotr Dollar, Nikhila Ravi, Kate Saenko, Pengchuan Zhang, and Christoph Feichtenhofer. SAM 3: Segment anything with concepts. In *International Conference on Learning Representations*, volume 2026, pages 138846–138923, 2026. URL `https://proceedings.iclr.cc/paper_file` `s/paper/2026/hash/e0982cbc81401df3430ee1ff780dc7a2-Abstract-Conference.ht` ml.

\[15\] Meta. SAM 3.1 release notes. Official software release documentation, March 2026. URL https: //github.com/facebookresearch/sam3/blob/main/RELEASE\_SAM3p1.md. Released March 27, 2026.

\[16\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, Wenbin Ge, Zhifang Guo, Qidong Huang, Jie Huang, Fei Huang, Binyuan Hui, Shutong Jiang, Zhaohai Li, Mingsheng Li, Mei Li, Kaixin Li, Zicheng Lin, Junyang Lin, Xuejing Liu, Jiawei Liu, Chenglong Liu, Yang Liu, Dayiheng Liu, Shixuan Liu, Dunjie Lu, Ruilin Luo, Chenxu Lv, Rui Men, Lingchen Meng, Xuancheng Ren, Xingzhang Ren, Sibo Song, Yuchong Sun, Jun Tang, Jianhong Tu, Jianqiang Wan, Peng Wang, Pengfei Wang, Qiuyue Wang, Yuxuan Wang, Tianbao Xie, Yiheng Xu, Haiyang Xu, Jin Xu, Zhibo Yang, Mingkun Yang, Jianxin Yang, An Yang, Bowen Yu, Fei Zhang, Hang Zhang, Xi Zhang, Bo Zheng, Humen Zhong, Jingren Zhou, Fan Zhou, Jing Zhou, Yuanzhi Zhu, and Ke Zhu. Qwen3-VL technical report. *arXiv preprint arXiv: 2511.21631*, 2025.

\[17\] Carolina Higuera, Akash Sharma, Chaithanya Krishna Bodduluri, Taosha Fan, Patrick Lancaster, Mrinal Kalakrishnan, Michael Kaess, Byron Boots, Mike Lambeta, Tingfan Wu, and Mustafa Mukadam. Sparsh: Self-supervised touch representations for vision-based tactile sensing. In Pulkit Agrawal, Oliver Kroemer, and Wolfram Burgard, editors, *Proceedings of The 8th Conference on Robot Learning*, volume 270 of *Proceedings of Machine Learning Research*, pages 885–915. PMLR, 2025. URL https: //proceedings.mlr.press/v270/higuera25a.html.

\[18\] Chengbo Yuan, Zicheng Zhang, Mingjie Zhou, Wendi Chen, Yi Wang, Zhuoyang Liu, Dantong Niu, Shuo Wang, Hui Zhang, Wenkang Zhang, Yingdong Hu, Yuanqing Gong, Wanli Xing, Chuan Wen, Cewu Lu, Kaifeng Zhang, and Yang Gao. FTP-1: A generalist foundation tactile policy across tactile sensors for contact-rich manipulation. *arXiv preprint arXiv:2606.13102*, 2026. URL https: //arxiv.org/abs/2606.13102.

\[19\] Hantao Zhou, Rui Yang, Longxiang Tang, Guanyi Qin, Runze Hu, and Xiu Li. Gamma: Toward generic image assessment with mixture of assessment experts. In *Proceedings of the 33rd ACM* *International Conference on Multimedia*, pages 8815–8824, 2025. doi: 10.1145/3746027.3755699. URL `https://doi.org/10.1145/3746027.3755699`.

\[20\] Christoph Schuhmann. CLIP+MLP aesthetic score predictor. `https://github.com/christoph` `schuhmann/improved-aesthetic-predictor`, 2022.

Innata-0 Technical Report

\[21\] Yuning Du, Chenxia Li, Ruoyu Guo, Xiaoting Yin, Weiwei Liu, Jun Zhou, Yifan Bai, Zilin Yu, Yehua Yang, Qingqing Dang, and Haoshuang Wang. PP-OCR: A practical ultra lightweight OCR system. *arXiv preprint arXiv:2009.09941*, 2020. doi: 10.48550/arXiv.2009.09941. URL `https://arxiv.` `org/abs/2009.09941`.

\[22\] PaddleOCR Developers. PP-OCRv4. PaddleOCR release 2.7.0. `https://github.com/PaddlePad` `dle/PaddleOCR/releases/tag/v2.7.0`, 2023.

\[23\] Haoning Wu, Erli Zhang, Liang Liao, Chaofeng Chen, Jingwen Hou, Annan Wang, Wenxiu Sun, Qiong Yan, and Weisi Lin. Exploring video quality assessment on user generated contents from aesthetic and technical perspectives. In *Proceedings of the IEEE/CVF International Conference on Computer Vision*, pages 20144–20154, 2023. URL `https://openaccess.thecvf.com/content/ICCV2023/htm` `l/Wu_Exploring_Video_Quality_Assessment_on_User_Generated_Contents_from_Ae` sthetic\_ICCV\_2023\_paper.html.

\[24\] Qiuheng Wang, Yukai Shi, Jiarong Ou, Rui Chen, Ke Lin, Jiahao Wang, Boyuan Jiang, Haotian Yang, Mingwu Zheng, Xin Tao, Fei Yang, Pengfei Wan, and Di Zhang. Koala-36M: A large-scale video dataset improving consistency between fine-grained conditions and video content. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 8428–8437, 2025. URL `https://openaccess.thecvf.com/content/CVPR2025/html/Wang_Koala-36M_A_Large` -scale\_Video\_Dataset\_Improving\_Consistency\_between\_Fine-grained\_Conditions\_ CVPR\_2025\_paper.html.

\[25\] Wim Meeussen. REP 105: Coordinate frames for mobile platforms, 2010. URL `https://reps.ope` `nrobotics.org/rep-0105/`.

\[26\] Kevin M. Lynch and Frank C. Park. *Modern Robotics: Mechanics, Planning, and Control*. Cambridge University Press, 2017. doi: 10.1017/9781316661239. URL `https://modernrobotics.org/`.

\[27\] Yi Zhou, Connelly Barnes, Jingwan Lu, Jimei Yang, and Hao Li. On the continuity of rotation representations in neural networks. In *Proceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition*, pages 5745–5753, 2019. URL `https://openaccess.thecvf.com/cont` `ent_CVPR_2019/html/Zhou_On_the_Continuity_of_Rotation_Representations_in_N` eural\_Networks\_CVPR\_2019\_paper.html.

\[28\] Hugging Face. LeRobotDataset v3.0, 2026. URL `https://huggingface.co/docs/lerobot/le` robot-dataset-v3. Accessed November 14, 2026.

\[29\] Gu Zhang, Qicheng Xu, Haozhe Zhang, Jianhan Ma, Long He, Yiming Bao, Zeyu Ping, Zhecheng Yuan, Chenhao Lu, Chengbo Yuan, Tianhai Liang, Xiaoyu Tian, Maanping Shao, Feihong Zhang, Mingyu Ding, Yang Gao, Hao Zhao, Hang Zhao, and Huazhe Xu. UniDex: A robot foundation suite for universal dexterous hand control from egocentric human videos. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 1841–1852, 2026. URL `https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_UniDex_A_Robot_F` oundation\_Suite\_for\_Universal\_Dexterous\_Hand\_Control\_CVPR\_2026\_paper.html.

\[30\] Jiacheng Fan, Zhiyue Zhao, Yiqian Zhang, Chao Chen, Peide Wang, Hengdi Zhang, and Zhengxue Cheng. RoboPaint: From human demonstration to any robot and any view. *arXiv preprint* *arXiv:2602.05325*, 2026. URL `https://arxiv.org/abs/2602.05325`.

\[31\] aigc apps. VideoX-Fun: A video generation pipeline for diffusion transformer, 2026. URL https: //github.com/aigc-apps/VideoX-Fun.

Innata-0 Technical Report

\[32\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang, Zhen Han, Zhi-Fan Wu, and Ziyu Liu. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025.

\[33\] Yufei Liu, Xixi Wang, Hao Li, Ganlong Zhao, Kaitong Cai, Chengkai Jin, Chunxiao Liu, Jianbo Liu, Siyuan Huang, Xingang Pan, and Hongsheng Li. ACE-Ego-Hand: Repurposing video diffusion models for occlusion-robust egocentric 3D hand motion recovery. *arXiv preprint arXiv:2608.20308*, 2026.

\[34\] Javier Romero, Dimitrios Tzionas, and Michael J. Black. Embodied hands: modeling and capturing hands and bodies together. *ACM Transactions on Graphics*, 36(6):1–17, 2017. doi: 10.1145/3130800. 3130883. URL `https://doi.org/10.1145/3130800.3130883`.

\[35\] Qixiu Li, Yu Deng, Yaobo Liang, Lin Luo, Lei Zhou, Chengtang Yao, Lingqi Zeng, Zhiyuan Feng, Huizhi Liang, Sicheng Xu, Yizhong Zhang, Xi Chen, Hao Chen, Lily Sun, Dong Chen, Jiaolong Yang, and Baining Guo. Scalable vision-language-action model pretraining for robotic manipulation with real-life human activity videos. In *2026 IEEE International Conference on Robotics and Automation* *(ICRA)*. IEEE, 2026. URL `https://microsoft.github.io/VITRA/`.

\[36\] Hongzhe Bi, Zihao Zhou, Yihang Tang, Jingrui Pang, Shuhe Huang, Haitian Liu, Runqing Wang, Shuai Huang, Yichen Wang, Yiming Cheng, Ruowen Zhao, Zhenghua Li, Hengkai Tan, Xiaolong Liu, Jinhui Wan, Jiabao Liu, Min Zhao, Fan Bao, and Jun Zhu. Motus2: A self-evolving general world model for dexterous manipulation. *arXiv preprint arXiv:2608.30237*, 2026.

\[37\] Chengbo Yuan, Rui Zhou, Mengzhen Liu, Yingdong Hu, Shengjie Wang, Li Yi, Chuan Wen, Shanghang Zhang, and Yang Gao. MotionTrans: Human VR data enable motion-level learning for robotic manipulation policies. In *2026 IEEE International Conference on Robotics and Automation (ICRA)*, pages 8731–8738, 2026. doi: 10.1109/icra57385.2026.11697199. URL `https://doi.org/10.1` `109/icra57385.2026.11697199`.

\[38\] Simar Kareer, Dhruv Patel, Ryan Punamiya, Pranay Mathur, Shuo Cheng, Chen Wang, Judy Hoffman, and Danfei Xu. EgoMimic: Scaling imitation learning via egocentric video. In *2025 IEEE International* *Conference on Robotics and Automation (ICRA)*, pages 13226–13233. IEEE, 2025. URL https: //ieeexplore.ieee.org/document/11127989.

\[39\] Ri-Zhao Qiu, Shiqi Yang, Xuxin Cheng, Chaitanya Chawla, Jialong Li, Tairan He, Ge Yan, David J. Yoon, Ryan Hoque, Lars Paulsen, Ge Yang, Jian Zhang, Sha Yi, Guanya Shi, and Xiaolong Wang. Humanoid policy human policy. In Joseph Lim, Shuran Song, and Hae-Won Park, editors, *Proceedings* *of The 9th Conference on Robot Learning*, volume 305 of *Proceedings of Machine Learning Research*, pages 2888–2906. PMLR, 2025. URL `https://proceedings.mlr.press/v305/qiu25a.html`.

\[40\] NVIDIA. Cosmos 3: Omnimodal world models for physical AI. *arXiv preprint arXiv:2606.02800*, 2026. URL `https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.` pdf.

\[41\] NVIDIA. Cosmos-Framework (GitHub: NVIDIA/cosmos-framework), 2026. URL `https://github` `.com/NVIDIA/cosmos-framework`.

Innata-0 Technical Report

\[42\] Samyam Rajbhandari, Jeff Rasley, Olatunji Ruwase, and Yuxiong He. ZeRO: Memory optimizations toward training trillion parameter models. In *SC20: International Conference for High Performance* *Computing, Networking, Storage and Analysis*, pages 1–16, 2020. URL `https://doi.org/10.110` `9/sc41405.2020.00024`.

\[43\] PyTorch Contributors. Getting started with fully sharded data parallel (FSDP2), 2026. URL https: //docs.pytorch.org/tutorials/intermediate/FSDP\_tutorial.html. documentation, accessed 2026-11-11.

\[44\] Jason Ansel, Edward Yang, Horace He, Natalia Gimelshein, Animesh Jain, Michael Voznesensky, Bin Bao, Peter Bell, David Berard, Evgeni Burovski, Geeta Chauhan, Anjali Chourdia, Will Constable, Alban Desmaison, Zachary DeVito, Elias Ellison, Will Feng, Jiong Gong, Michael Gschwind, Brian Hirsh, Sherlock Huang, Kshiteej Kalambarkar, Laurent Kirsch, Michael Lazos, Mario Lezcano, Yanbo Liang, Jason Liang, Yinghai Lu, C. K. Luk, Bert Maher, Yunjie Pan, Christian Puhrsch, Matthias Reso, Mark Saroufim, Marcos Yukio Siraichi, Helen Suk, Shunting Zhang, Michael Suo, Phil Tillet, Xu Zhao, Eikan Wang, Keren Zhou, Richard Zou, Xiaodong Wang, Ajit Mathews, William Wen, Gregory Chanan, Peng Wu, and Soumith Chintala. PyTorch 2: Faster machine learning through dynamic Python bytecode transformation and graph compilation. In *Proceedings of the 29th ACM International Conference on* *Architectural Support for Programming Languages and Operating Systems, Volume 2*, pages 929–947, 2024. URL `https://doi.org/10.1145/3620665.3640366`.

\[45\] Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani, and Tri Dao. FlashAttention- 3: Fast and accurate attention with asynchrony and low-precision. In *Advances in Neural Information* *Processing Systems*, volume 37, pages 68658–68685, 2024. doi: 10.52202/079017-2193. URL `https://proceedings.neurips.cc/paper/2024/hash/7ede97c3e082c6df10a8d6103a2` eebd2-Abstract-Conference.html.

\[46\] Vijay Anand Korthikanti, Jared Casper, Sangkug Lym, Lawrence McAfee, Michael Andersch, Mohammad Shoeybi, and Bryan Catanzaro. Reducing activation recomputation in large transformer models. In *Proceedings of Machine Learning and Systems*, volume 5, pages 341–353, 2023. URL `https://proceedings.mlsys.org/paper_files/paper/2023/hash/80083951326cf5b3` 5e5100260d64ed81-Abstract-mlsys2023.html.

\[47\] Xinyi Wan, Penghui Qi, Guangxing Huang, Chaoyi Ruan, Min Lin, and Jialin Li. Revisiting parameter server in LLM post-training. In *International Conference on Learning Representations*, 2026. URL `https://openreview.net/forum?id=iIEEgI6WsF`.

\[48\] Haoyang Li, Fangcheng Fu, Sheng Lin, Hao Ge, Xuanyu Wang, Jiawen Niu, Jinbao Xue, Yangyu Tao, Di Wang, Jie Jiang, and Bin Cui. Hydraulis: Balancing large transformer model training via co-designing parallel strategies and data assignment. *Proceedings of the ACM on Management of Data*, 3(6):1–30, 2025. URL `https://doi.org/10.1145/3769802`.

\[49\] Hao Ge, Junda Feng, Qi Huang, Fangcheng Fu, Xiaonan Nie, Lei Zuo, Haibin Lin, Bin Cui, and Xin Liu. ByteScale: Efficient scaling of LLM training with a 2048K context length on more than 12,000 GPUs. arXiv:2502.21231, 2025.

\[50\] Zili Zhang, Yinmin Zhong, Yimin Jiang, Hanpeng Hu, Jianjian Sun, Zheng Ge, Yibo Zhu, Daxin Jiang, and Xin Jin. DistTrain: Addressing model and data heterogeneity with disaggregated training for multimodal large language models. In *Proceedings of the ACM SIGCOMM 2025 Conference*, 2025. URL `https://doi.org/10.1145/3718958.3750472`.

\[51\] PyTorch Contributors. Asynchronous saving with distributed checkpoint (DCP), 2026. URL https: //docs.pytorch.org/tutorials/recipes/distributed\_async\_checkpoint\_recipe.h tml. documentation, accessed 2026-11-11.

Innata-0 Technical Report

\[52\] Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, Parker Schuh, Kensen Shi, Sasha Tsvyashchenko, Joshua Maynez, Abhishek Rao, Parker Barnes, Yi Tay, Noam Shazeer, Vinodkumar Prabhakaran, Emily Reif, Nan Du, Ben Hutchinson, Reiner Pope, James Bradbury, Jacob Austin, Michael Isard, Guy Gur-Ari, Pengcheng Yin, Toju Duke, Anselm Levskaya, Sanjay Ghemawat, Sunipa Dev, Henryk Michalewski, Xavier Garcia, Vedant Misra, Kevin Robinson, Liam Fedus, Denny Zhou, Daphne Ippolito, David Luan, Hyeontaek Lim, Barret Zoph, Alexander Spiridonov, Ryan Sepassi, David Dohan, Shivani Agrawal, Mark Omernick, Andrew M. Dai, Thanumalayan Sankaranarayana Pillai, Marie Pellat, Aitor Lewkowycz, Erica Moreira, Rewon Child, Oleksandr Polozov, Katherine Lee, Zongwei Zhou, Xuezhi Wang, Brennan Saeta, Mark Diaz, Orhan Firat, Michele Catasta, Jason Wei, Kathy Meier-Hellstern, Douglas Eck, Jeff Dean, Slav Petrov, and Noah Fiedel. PaLM: Scaling language modeling with pathways. *Journal of Machine Learning Research*, 24(240):1–113, 2023. URL `http://jmlr.org/papers/v24/22-1144.html`.

\[53\] The FlagOS Contributors. FlagOS/FlagGems: An operator library for large language models implemented in the Triton language, 2024. URL `https://github.com/flagos-ai/FlagGems`. FlagOS open-source community (`https://flagos.io/`).

\[54\] Jonathan Ho and Tim Salimans. Classifier-free diffusion guidance. arXiv:2207.12598, 2022.

\[55\] Xuanlei Zhao, Xiaolong Jin, Kai Wang, and Yang You. Real-time video generation with pyramid attention broadcast. In *International Conference on Learning Representations*, volume 2025, pages 3296–3319, 2025. URL `https://proceedings.iclr.cc/paper_files/paper/2025/hash/` 092c2d45005ea2db40fc24c470663416-Abstract-Conference.html.

\[56\] Feng Liu, Shiwei Zhang, Xiaofeng Wang, Yujie Wei, Haonan Qiu, Yuzhong Zhao, Yingya Zhang, Qixiang Ye, and Fang Wan. Timestep embedding tells: It’s time to cache for video diffusion model. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 7353–7363, 2025. URL `https://openaccess.thecvf.com/content/CVPR2025/html/Liu_Timestep_E` mbedding\_Tells\_Its\_Time\_to\_Cache\_for\_Video\_Diffusion\_CVPR\_2025\_paper.html.

\[57\] Jiarui Yuan, Yuxin Zuo, Xiaoyu Huang, Wenbo Zhang, Kwanyoung Park, Junlin Yang, Tianxiang Zhang, Ruoqu Chen, Yutao Ouyang, Bingxiang He, Xingtai Lv, Hongjin Wu, Jiajun Liu, Jiahao Zhao, Tianwei Luo, Haozhan Li, Cheng Qian, Jiaxin Ge, Huan ang Gao, Kaisen Yang, Jiaqi Deng, Qixin Xu, Siqiao Huang, Bowen Zhou, Mengdi Xu, Zhiyuan Liu, Pieter Abbeel, and Ning Ding. Democratizing robot-use agents: A unified harness with open models. *arXiv preprint arXiv: 2611.01560*, 2026.

\[58\] Gemini Robotics Team. Gemini Robotics 1.5: Pushing the frontier of generalist robots with advanced embodied reasoning, thinking, and motion transfer. Technical report, Google DeepMind, 2025. URL `https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robot` ics-1-5-Tech-Report.pdf.

\[59\] Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. In *International Conference* *on Learning Representations*, 2019. URL `https://openreview.net/forum?id=Bkg6RiCqY7`.

\[60\] Yanjiang Guo, Haodong Yan, Zhide Zhong, Zhongru Zhang, Qingyuan Yang, Qingzhou Lu, Xiaoyu Chen, Yen-Jen Wang, Shuying Deng, Chenghan Yang, Puzhen Yuan, Chenxin Liu, Tun Ban, Xiang Zhu, Yichen Liu, Kun Feng, Haoang Li, and Jianyu Chen. Video prediction policy 2: Predict better, act better. *arXiv preprint arXiv:2610.10270*, 2026. URL `https://arxiv.org/abs/2610.10270`.

\[61\] Xiaomi Robotics Team. Xiaomi-Robotics-1: Scaling vision-language-action models with over 100K hours of real-world trajectories. *arXiv preprint arXiv:2607.15330*, 2026. URL `https://arxiv.or` `g/abs/2607.15330`.

Innata-0 Technical Report

\[62\] Kevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Robert Equi, Chelsea Finn, Niccolo Fusai, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Lucy Xiaoyang Shi, Laura Smith, James Tanner, Quan Vuong, Anna Walling, Haohuan Wang, and Ury Zhilinsky. *𝜋*0: A vision-language-action flow model for general robot control. In *Proceedings of Robotics: Science* *and Systems*, Los Angeles, CA, USA, 2025. doi: 10.15607/RSS.2025.XXI.010. URL https: //www.roboticsproceedings.org/rss21/p010.html.

\[63\] Black Forest Labs. FLUX 3 Action: A 7B world action model for robot control. Technical blog, 2026. URL `https://bfl.ai/models/flux-3-action`.

\[64\] Diqi He, Jinbang Guo, Yijun Shen, Zhiwei Yu, Huan Yang, Dingwen Zhang, Junwei Han, and Zhongyuan Wang. MOST: Memory of object states and task progress for long-horizon mobile manipulation. *arXiv preprint arXiv:2611.00734*, 2026. URL `https://arxiv.org/abs/2611.007` 34.

\[65\] Chloe Su, Jiahan Li, Zhenting Qi, Chaoran Cheng, Haoyu Chen, Sejoon Jun, Weirui Ye, and Yilun Du. Multimodal filesystem memory for long-horizon embodied agents. *arXiv preprint arXiv:2610.22686*, 2026. URL `https://arxiv.org/abs/2610.22686`.

\[66\] Tianyidan Xie, Shenyi Wang, Qiang Tang, Mingjie Wang, Zhicheng Qiu, Xuanfu Li, Zhan Xu, Jian Yang, Lanjun Wang, and Zili Yi. Linguistic trajectory encoding for efficient long-horizon spatial memory in embodied agents. *arXiv preprint arXiv:2609.04802*, 2026. URL `https://arxiv.org/` `abs/2609.04802`. Accepted at NeurIPS 2026.

\[67\] Jianxin Bi, Kevin Yuchen Ma, Ce Hao, Mike Zheng Shou, and Harold Soh. VLA-Touch: Enhancing vision-language-action model with dual-level tactile feedback. *IEEE Robotics and Automation Letters*, 11(7):8487–8494, 2026. doi: 10.1109/LRA.2026.3692345. URL `https://doi.org/10.1109/LR` A.2026.3692345.

\[68\] Jianyi Zhou, Feiyang Hong, Yunhao Li, Yicheng Zhao, Yongjue Cen, Zirui Liu, Jiakang Huang, Zirui Chen, Ruiyang Zhang, Weizhuo Zhu, Xuhua Song, and Shuo Yang. TouchWorld: A predictive and reactive tactile foundation model for dexterous manipulation. *arXiv preprint arXiv:2607.07287*, 2026.

\[69\] Yijun Shen, Diqi He, Jinbang Guo, Wanyue Zhang, Jiaming Mi, Huan Yang, Zhongyuan Wang, Zhiwei Yu, and Kai Zhang. CausGround: Causal interaction grounding for adaptive embodied planning. *arXiv preprint arXiv:2610.29702*, 2026. URL `https://arxiv.org/abs/2610.29702`.

\[70\] Wenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, Pierre Sermanet, Tomas Jackson, Noah Brown, Linda Luu, Sergey Levine, Karol Hausman, and brian ichter. Inner monologue: Embodied reasoning through planning with language models. In Karen Liu, Dana Kulic, and Jeff Ichnowski, editors, *Proceedings of* *The 6th Conference on Robot Learning*, volume 205 of *Proceedings of Machine Learning Research*, pages 1769–1782. PMLR, 2023. URL `https://proceedings.mlr.press/v205/huang23c.html`.

\[71\] Christopher Agia, Rohan Sinha, Jingyun Yang, Ziang Cao, Rika Antonova, Marco Pavone, and Jeannette Bohg. Unpacking failure modes of generative policies: Runtime monitoring of consistency and progress. In Pulkit Agrawal, Oliver Kroemer, and Wolfram Burgard, editors, *Proceedings of The* *8th Conference on Robot Learning*, volume 270 of *Proceedings of Machine Learning Research*, pages 689–723. PMLR, 2025. URL `https://proceedings.mlr.press/v270/agia25a.html`.

\[72\] Zeyi Liu, Arpit Bahety, and Shuran Song. REFLECT: Summarizing robot experiences for failure explanation and correction. In Jie Tan, Marc Toussaint, and Kourosh Darvish, editors, *Proceedings of* *The 7th Conference on Robot Learning*, volume 229 of *Proceedings of Machine Learning Research*, pages 3468–3484. PMLR, 2023. URL `https://proceedings.mlr.press/v229/liu23g.html`.

Innata-0 Technical Report

\[73\] Xin Ding, Liang Mi, Mingzhe Huang, Zixuan Wang, Chao Zhang, Zixu Hao, Fu Chen, Xiangyu Li, Yikai Zheng, Yaoyu Guo, Weijun Wang, Kun Li, Hao Wu, Yunxin Liu, and Ting Cao. Zetta *𝜁*: An efficient closed-loop embodied harness for self-evolving physical intelligence. *arXiv preprint arXiv:2608.16590*, 2026.

\[74\] Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Voyager: An open-ended embodied agent with large language models. *Transactions on* *Machine Learning Research*, 2024. URL `https://voyager.minedojo.org/assets/document` `s/voyager.pdf`.

\[75\] LangChain. LangGraph: Graph API overview. `https://www.langchain.com/langgraph`, 2024. Accessed November 16, 2026.

\[76\] Joon Sung Park, Joseph O’Brien, Carrie Jun Cai, Meredith Ringel Morris, Percy Liang, and Michael S. Bernstein. Generative agents: Interactive simulacra of human behavior. In *Proceedings of the* *36th Annual ACM Symposium on User Interface Software and Technology*, pages 1–22, 2023. doi: 10.1145/3586183.3606763. URL `https://doi.org/10.1145/3586183.3606763`.

\[77\] Gyeong-In Yu, Joo Seong Jeong, Geon-Woo Kim, Soojeong Kim, and Byung-Gon Chun. Orca: A distributed serving system for transformer-based generative models. In *16th USENIX Symposium on* *Operating Systems Design and Implementation (OSDI 22)*, pages 521–538. USENIX Association, 2022. URL `https://www.usenix.org/conference/osdi22/presentation/yu`.

\[78\] Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph Gonzalez, Hao Zhang, and Ion Stoica. Efficient memory management for large language model serving with PagedAttention. In *Proceedings of the 29th Symposium on Operating Systems Principles*, pages 611–626, 2023. doi: 10.1145/3600006.3613165. URL `https://doi.org/10.1145/3600` 006.3613165.

\[79\] Baijun Chen, Weijie Wan, Tianxing Chen, Xianda Guo, Congsheng Xu, Yuanyang Qi, Haojie Zhang, Longyan Wu, Tianling Xu, Zixuan Li, Yizhe Wu, Rui Li, Xiaokang Yang, Ping Luo, Wei Sui, and Yao Mu. UniVTAC: A unified simulation platform for visuo-tactile manipulation data generation, learning, and benchmarking. *arXiv preprint arXiv:2602.10093*, 2026. doi: 10.48550/arXiv.2602.10093. URL `https://arxiv.org/abs/2602.10093`. Accepted at the Conference on Robot Learning (CoRL 2026).

\[80\] Zhenjie Yang, Yideng Zhang, Dongjie Zhang, Chenyu Jiang, Xianshuai Liu, Yufeng Li, Zuhao Ge, Xingyu Jiao, Zheng Zhang, Kaiyu He, He Wang, Yuwen Zhong, Yi Deng, Muyun Jiang, Xianliang Huang, Haisheng Su, Donghang Zhang, Jian Zhang, Xue Yang, Hongyang Li, Zuxuan Wu, Yu- Gang Jiang, Xiaosong Jia, and Junchi Yan. Bench2Dex: Benchmarking visuo-tactile bimanual dexterous manipulation across dexterous hands. *arXiv preprint arXiv:2609.15726*, 2026. doi: 10.48550/arXiv.2609.15726. URL `https://arxiv.org/abs/2609.15726`.

\[81\] Gemma Team, Sherif El Abd, Vaibhav Aggarwal, Robin Algayres, et al. Gemma 4 technical report. *arXiv preprint arXiv: 2607.02770*, 2026.

\[82\] Yifu Yuan, Yaoting Huang, Xianze Yao, Yutong Li, Shuoheng Zhang, Linqi Han, Pengyi Li, Jiangeng Sun, Wenting Jia, Zhao Zhang, Yuhao Liu, Ruihao Liao, Yucheng Hu, Qiyu Wu, Yuxiao Li, Zibin Dong, Fei Ni, Yan Zheng, Shuyang Gu, Yi Ma, Hongyao Tang, Han Hu, and Jianye Hao. Embodied-R1.5: Evolving physical intelligence via embodied foundation models. *arXiv preprint arXiv: 2606.11324*, 2026.

Innata-0 Technical Report

\[83\] Xiaoshuai Hao, Lei Zhou, Zhijian Huang, Zhiwen Hou, Yingbo Tang, Lingfeng Zhang, Guang Li, Zheng Lu, Shuhuai Ren, Xianhui Meng, Yuchen Zhang, Jing Wu, Jinghui Lu, Chenxu Dang, Jiayi Guan, Jianhua Wu, Zhiyi Hou, Hanbing Li, Shumeng Xia, Mingliang Zhou, Yinan Zheng, Zihao Yue, Shuhao Gu, Hao Tian, Yuannan Shen, Jianwei Cui, Wen Zhang, Shaoqing Xu, Bing Wang, Haiyang Sun, Zeyu Zhu, Yuncheng Jiang, Zibin Guo, Chuhong Gong, Chaofan Zhang, Wenbo Ding, Kun Ma, Guang Chen, Rui Cai, Diyun Xiang, Heng Qu, Fuli Luo, Hangjun Ye, and Long Chen. MiMo-Embodied: X-embodied foundation model technical report. *arXiv preprint arXiv: 2511.16518*, 2025.

\[84\] Huajie Tan, Enshen Zhou, Zhiyu Li, Yijie Xu, Yuheng Ji, Xiansheng Chen, Cheng Chi, Pengwei Wang, Huizhu Jia, Yulong Ao, Mingyu Cao, Sixiang Chen, Zhe Li, Mengzhen Liu, Zixiao Wang, Shanyu Rong, Yaoxu Lyu, Zhongxia Zhao, Peterson Co, Yibo Li, Yi Han, Shaoxuan Xie, Guocai Yao, Songjing Wang, Leiduo Zhang, Xi Yang, Yance Jiao, Donghai Shi, Kunchang Xie, Shaokai Nie, Chunlei Men, Yonghua Lin, Zhongyuan Wang, Tiejun Huang, and Shanghang Zhang. RoboBrain 2.5: Depth in sight, time in mind. *arXiv preprint arXiv: 2601.14352*, 2026.

\[85\] Ronghao Dang, Jiayan Guo, Bohan Hou, Sicong Leng, Kehan Li, Xin Li, Jiangpin Liu, Yunxuan Mao, Zhikai Wang, Yuqian Yuan, Minghao Zhu, Xiao Lin, Yang Bai, Qian Jiang, Yaxi Zhao, Minghua Zeng, Junlong Gao, Yuming Jiang, Jun Cen, Siteng Huang, Liuyi Wang, Wenqiao Zhang, Chengju Liu, Jianfei Yang, Shijian Lu, and Deli Zhao. RynnBrain: Open embodied foundation models. *arXiv* *preprint arXiv: 2602.14979*, 2026.

\[86\] Xingyu Fu, Yushi Hu, Bang-Zheng Li, Yu Feng, Haoyu Wang, Xudong Lin, Dan Roth, Noah A. Smith, Wei-Chiu Ma, and Ranjay Krishna. BLINK: Multimodal large language models can see but not perceive. *European Conference on Computer Vision*, 2024. doi: 10.48550/arXiv.2404.12390.

\[87\] Aaron Foss, Chloe Evans, Sasha Mitts, Koustuv Sinha, Ammar Rizvi, and Justine T. Kao. CausalVQA: A physically grounded causal reasoning benchmark for video models. *arXiv preprint arXiv: 2506.09943*, 2025.

\[88\] Lucas Beyer, Andreas Steiner, André Susano Pinto, Alexander Kolesnikov, Xiao Wang, Daniel Salz, Maxim Neumann, Ibrahim Alabdulmohsin, Michael Tschannen, Emanuele Bugliarello, Thomas Unterthiner, Daniel Keysers, Skanda Koppula, Fangyu Liu, Adam Grycner, Alexey Gritsenko, Neil Houlsby, Manoj Kumar, Keran Rong, Julian Eisenschlos, Rishabh Kabra, Matthias Bauer, Matko Bošnjak, Xi Chen, Matthias Minderer, Paul Voigtlaender, Ioana Bica, Ivana Balazevic, Joan Puigcerver, Pinelopi Papalampidi, Olivier Henaff, Xi Xiong, Radu Soricut, Jeremiah Harmsen, and Xiaohua Zhai. PaliGemma: A versatile 3B VLM for transfer. *arXiv preprint arXiv: 2407.07726*, 2024.

\[89\] xAI. Grok-1.5 Vision Preview. `https://x.ai/news/grok-1.5v`, April 2024. Introduces the RealWorldQA benchmark.

\[90\] Licheng Yu, Patrick Poirson, Shan Yang, Alexander C. Berg, and Tamara L. Berg. Modeling context in referring expressions. *arXiv preprint arXiv: 1608.00272*, 2016.

\[91\] Penghao Wu and Saining Xie. V\*: Guided visual search as a core mechanism in multimodal llms. *arXiv preprint arXiv: 2312.14135*, 2023.

\[92\] Shengbang Tong, Ellis Brown, Penghao Wu, Sanghyun Woo, Manoj Middepogu, Sai C. Akula, Jihan Yang, Shusheng Yang, Adithya Iyer, Xichen Pan, Austin Wang, Rob Fergus, Yann LeCun, and Saining Xie. Cambrian-1: A fully open, vision-centric exploration of multimodal LLMs. In *Advances in Neural* *Information Processing Systems*, volume 37, pages 87310–87356, 2024. doi: 10.52202/079017-2771. URL `https://proceedings.neurips.cc/paper_files/paper/2024/hash/9ee3a664ccf` eabc0da16ac6f1f1cfe59-Abstract-Conference.html.

\[93\] Wufei Ma, Haoyu Chen, Guofeng Zhang, Yu-Cheng Chou, Jieneng Chen, Celso de Melo, and Alan Yuille. 3DSRBench: A comprehensive 3D spatial reasoning benchmark. In *Proceedings of the IEEE/CVF* *International Conference on Computer Vision (ICCV)*, pages 6924–6934, October 2025.

Innata-0 Technical Report

\[94\] Mengfei Du, Binhao Wu, Zejun Li, Xuanjing Huang, and Zhongyu Wei. EmbSpatial-bench: Benchmarking spatial understanding for embodied tasks with large vision-language models. In Lun-Wei Ku, Andre Martins, and Vivek Srikumar, editors, *Proceedings of the 62nd Annual Meeting of the Association* *for Computational Linguistics (Volume 2: Short Papers)*, pages 346–355, Bangkok, Thailand, August 2024. Association for Computational Linguistics. doi: 10.18653/v1/2024.acl-short.33. URL `https://aclanthology.org/2024.acl-short.33/`.

\[95\] Qineng Wang, Baiqiao Yin, Pingyue Zhang, Jianshu Zhang, Kangrui Wang, Zihan Wang, Jieyu Zhang, Keshigeyan Chandrasegaran, Han Liu, Ranjay Krishna, Saining Xie, Jiajun Wu, Li Fei-Fei, and Manling Li. Spatial mental modeling from limited views. In *International Conference on Learning Representations*, volume 2026, pages 82559–82622, 2026. URL `https://proceedings.iclr.cc/paper_files/` `paper/2026/hash/858de961874816f894285ec02e50c7fe-Abstract-Conference.html`.

\[96\] Sihan Yang, Runsen Xu, Yiman Xie, Sizhe Yang, Mo Li, Jingli Lin, Chenming Zhu, Xiaochen Chen, Haodong Duan, Xiangyu Yue, Dahua Lin, Tai Wang, and Jiangmiao Pang. MMSI-Bench: A benchmark for multi-image spatial intelligence. *arXiv preprint arXiv: 2505.23764*, 2025.

\[97\] Jingli Lin, Runsen Xu, Shaohao Zhu, Sihan Yang, Peizhou Cao, Yunlong Ran, Miao Hu, Chenming Zhu, Yiman Xie, Yilin Long, Wenbo Hu, Dahua Lin, Tai Wang, and Jiangmiao Pang. MMSI-Video-Bench: A holistic benchmark for video-based spatial intelligence. *arXiv preprint arXiv: 2512.10863*, 2025.

\[98\] Xiaoshuai Hao, Yingbo Tang, Lingfeng Zhang, Yanbiao Ma, Yunfeng Diao, Ziyu Jia, Wenbo Ding, Hangjun Ye, and Long Chen. RoboAfford++: A generative AI-enhanced dataset for multimodal affordance learning in robotic manipulation and navigation. *arXiv preprint arXiv: 2511.12436*, 2025.

\[99\] Jiahui Zhang, Yurui Chen, Yueming Xu, Ze Huang, Jilin Mei, Chunhui Chen, Yanpeng Zhou, Yu-Jie Yuan, Xinyue Cai, Guowei Huang, Xingyue Quan, Hang Xu, and Li Zhang. From flatland to space: Teaching vision-language models to perceive and reason in 3D. In *Advances in Neural Information* *Processing Systems*, volume 38, 2025. doi: 10.52202/085713-5180. URL `https://proceedings.` `neurips.cc/paper_files/paper/2025/hash/e3a0db7c0a191854c176af1d20cdec80-A` bstract-Datasets\_and\_Benchmarks\_Track.html.

\[100\] Jieru Lin, Zhiwei Yu, and Börje F. Karlsson. SWITCH: Benchmarking modeling and handling of tangible interfaces in long-horizon embodied scenarios. *arXiv preprint arXiv: 2511.17649*, 2025.

\[101\] Jihan Yang, Shusheng Yang, Anjali W. Gupta, Rilyn Han, Li Fei-Fei, and Saining Xie. Thinking in space: How multimodal large language models see, remember, and recall spaces. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 10632–10643, June 2025.

\[102\] Tianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, Yiheng Ge, Zhenyu Gu, Weiliang Deng, Yubin Guo, Tian Nian, Xuanbing Xie, Qiangyu Chen, Kailun Su, Tianling Xu, Guodong Liu, Mengkang Hu, Huan-Ang Gao, Kaixuan Wang, Zhixuan Liang, Yusen Qin, Xiaokang Yang, Ping Luo, and Yao Mu. RoboTwin 2.0: A scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation. In Tong Zhang, Miroslav Dudik, Martin Jaggi, Alekh Agarwal, Sharon Li, Dale Schuurmans, Jerry Zhu, Felix Berkenkamp, Hanze Dong, and Alberto Bietti, editors, *Proceedings of the 43rd International Conference* *on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, pages 13673–13699. PMLR, 2026. URL `https://proceedings.mlr.press/v306/chen26j.html`.

\[103\] Yuzhi Chen, Ronghan Chen, Dongjie Huo, Yandan Yang, Dekang Qi, Haoyun Liu, Tong Lin, Shuang Zeng, Junjin Xiao, Xinyuan Chang, Feng Xiong, Xing Wei, Zhiheng Ma, and Mu Xu. ABot-PhysWorld: Interactive world foundation model for robotic manipulation with physics alignment. *arXiv preprint* *arXiv:2603.23376*, 2026. URL `https://arxiv.org/abs/2603.23376`.

Innata-0 Technical Report

\[104\] Yixiang Chen, Peiyan Li, Yuan Xu, Qisen Ma, Jiabing Yang, Kai Wang, Jianhua Yang, Dong An, He Guan, Gaoteng Liu, Jianlou Si, Jun Huang, Jing Liu, Nianfeng Liu, Yan Huang, and Liang Wang. FlowWAM: Optical flow as a unified action representation for world action models. *arXiv preprint* *arXiv:2607.13017*, 2026. URL `https://arxiv.org/abs/2607.13017`.

\[105\] BWM Team. BWM: A low-cost high-fidelity world simulator for robot learning. *arXiv preprint* *arXiv:2607.29302*, 2026. URL `https://arxiv.org/abs/2607.29302`.

\[106\] Xintao Wang, Liangbin Xie, Chao Dong, and Ying Shan. Real-ESRGAN: Training real-world blind super-resolution with pure synthetic data. In *Proceedings of the IEEE/CVF International Conference on* *Computer Vision*, pages 1905–1914, 2021. URL `https://openaccess.thecvf.com/content/` `ICCV2021W/AIM/html/Wang_Real-ESRGAN_Training_Real-World_Blind_Super-Resol` ution\_With\_Pure\_Synthetic\_Data\_ICCVW\_2021\_paper.html.

\[107\] DreamX Team, Rui Chen, Xiangxiang Chu, Geng Li, Jifan Li, Qingfeng Shi, Datao Tang, Jing Tang, Jun Wang, and Pengfei Zhang. DreamX-Phi 1.0: Action-conditioned video world model for robotic manipulation. *arXiv preprint arXiv:2608.13489*, 2026. URL `https://arxiv.org/abs/2608.134` 89.

\[108\] Chensheng Peng, Wenhao Ding, Ran Tian, Zewei Zhou, Jef Packer, Maximilian Igl, Peter Karkus, Yan Wang, Masayoshi Tomizuka, Boris Ivanovic, Marco Pavone, and Yuxiao Chen. CtrlWAM: Controllable world action models with aligned intent and foresight. *arXiv preprint arXiv:2610.00859*, 2026. URL `https://arxiv.org/abs/2610.00859`.

\[109\] Tianqi Liu, Hanfei Zhao, Qifeng Liang, Hui En Pang, Jiarui Xu, Sayang Mu, Penghao Qiu, YingSheng Zhang, Jun Wang, Ziang Cao, Mingze Sun, Yukang Cao, Fangzhou Hong, Zhaoxi Chen, and Ziwei Liu. Ropedia W0: Scaling loco-manipulation world models across embodiments with human experience. *arXiv preprint arXiv:2610.26855*, 2026. URL `https://arxiv.org/abs/2610.26855`.

\[110\] Wenliang Zhao, Lujia Bai, Yongming Rao, Jie Zhou, and Jiwen Lu. UniPC: A unified predictor-corrector framework for fast sampling of diffusion models. In *Advances in Neural Information Processing* *Systems*, volume 36, pages 49842–49869, 2023. doi: 10.52202/075280-2170. URL https: //proceedings.neurips.cc/paper\_files/paper/2023/hash/9c2aa1e456ea543997f69 27295196381-Abstract-Conference.html.

\[111\] Awomo-WAM Team. Awomo-0.5 technical report. Technical report, 2026. URL `https://github.c` `om/Awomo-WestlakeDI/Awomo-0.5/blob/main/Awomo_0_5.pdf`.

\[112\] Renbin Shu, Jing Yang, Xiangyuan You, Guolin Qiu, Yufei Xia, Yiming Zhu, Nanjun Dai, Fei Zhang, Feng Wu, and Keke Tang. Axiom-0: Hierarchical self-refinement for vision-language-action policies. *arXiv preprint arXiv:2610.14155*, 2026. URL `https://arxiv.org/abs/2610.14155`.

\[113\] Yixian Zhang, Huanming Zhang, Feng Gao, Xiao Li, Zhihao Liu, Chunyang Zhu, Jiaxing Qiu, Yuchen Yan, Jiyuan Liu, Wenhao Tang, Zhengru Fang, Yi Nie, Changxu Wei, Yu Wang, Wenbo Ding, and Chao Yu. Harness VLA: Steering frozen VLAs into reliable manipulation primitives via memory-guided agents. *arXiv preprint arXiv:2607.08448*, 2026. URL `https://arxiv.org/abs/2607.08448`.

\[114\] Guoning Wu, Zijian Cai, Yuhang Zhang, Ying Liu, and Yongbin Zheng. World Dreamer v5-lite: A multi-robot world action model with one dreamer. *arXiv preprint arXiv:2610.37518*, 2026. URL `https://arxiv.org/abs/2610.37518`.

\[115\] Meituan Robotics Team. Meituan-Robotics-0: A vision-language-action foundation model for desktop manipulation, 2026. URL `https://arxiv.org/abs/2611.08577`.

Innata-0 Technical Report

\[116\] Ronghan Chen, Yandan Yang, Zuojin Tang, Dongjie Huo, Tong Lin, Haoning Wu, Haoyun Liu, Yuzhi Chen, Lulu Zheng, Botai Yuan, Tianlun Li, Mingxin Wang, Dekang Qi, Bin Hu, Wei Mei, Yuze Xuan, Haolong Yang, Yanqing Zhu, Mu Xu, Zhiheng Ma, and Xinyuan Chang. ABot-M0.5: Unified mobility-and-manipulation world action model. *arXiv preprint arXiv:2607.00678*, 2026. URL `https://arxiv.org/abs/2607.00678`.

\[117\] Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Robert Equi, Chelsea Finn, Niccolo Fusai, Manuel Y. Galliker, Dibya Ghosh, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Devin LeBlanc, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Allen Z. Ren, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, James Tanner, Quan Vuong, Homer Walke, Anna Walling, Haohuan Wang, Lili Yu, and Ury Zhilinsky. *𝜋*0*.*5: a vision-language-action model with open-world generalization. In Joseph Lim, Shuran Song, and Hae-Won Park, editors, *Proceedings of* *The 9th Conference on Robot Learning*, volume 305 of *Proceedings of Machine Learning Research*, pages 17–40. PMLR, 2025. URL `https://proceedings.mlr.press/v305/black25a.html`.

\[118\] Yinhao Li, Weixin Mao, Zihan Lan, Jikun Rong, Qirui Hu, Yiming Zhang, Weipeng Deng, Bowen Shen, Minzhao Zhu, Yiming Mao, Yan Yang, Chenguang Cui, Hongyuan Chen, Xu Huang, Zheyi Zhao, Pinxi Shen, Bozhen He, Zhen Fu, Yifan Wang, Zexin Zhang, Ang Gao, Haoyu Chen, Chengqi Shi, Wenda Wu, and Hua Chen. FluxVLA Engine: A one-stop VLA engineering platform for embodied intelligence, 2026. URL `https://arxiv.org/abs/2609.17210`.

\[119\] Xingyu Miao, Zizun Li, Baole Fang, Kaiwen Song, Tenghui Wang, Hanxue Zhang, Yating Wang, Xudong Li, Yuping He, Xueyuan Wei, Chao Gao, Xijie Yang, Yingxiang Xu, Kerui Ren, Wenqi Guo, Jianjun Zhou, Xinzhe Wang, Weiguang Zhao, Ni Yang, Zetao Cai, Yufei Xue, Hengjie Li, Zeyu He, Yuanzhen Zhou, Rong Fu, Jianyang Zhang, Siwei Cui, Fuxian Huang, Yunsong Zhou, Xing Gao, Yifei Yao, Qiaojun Yu, Kailin Li, Ming Zhou, Mu Huang, Xinyue Li, Wenze Cui, Bingqi Jiang, Xueyue Zhu, Junting Dong, Haoyu Guo, Tao Lu, Mulin Yu, Bowen Zhou, Bin Zhao, Tianfan Xue, Weinan Zhang, and Chunhua Shen. InternW0-Δ: A world action model bridging predictive dynamics and actions with 20K+ hours of open data. *arXiv preprint arXiv:2609.31394*, 2026. URL `https://arxiv.org/abs/2609.31394`.

\[120\] LiberAI Team. Liber-0: Emergent zero-shot capabilities in multi-step manipulation from 2.2 millionhour human experience, 2026. URL `https://www.liberai.com/blog/liber0/`.

\[121\] Wei He, Hengtao Li, Chenfeng Wang, Zhongrui Yu, Xuhan Zhu, Maokui He, Zide Liu, Xiyue Zhang, Xianwei Mao, Chunpeng Zhou, Jia Shi, Yanze Xin, Jingwen Li, Jingxie Zheng, Sijie Zeng, Fan Lu, Zeyu Zhang, Shuai Guo, Hengxuan Zhang, Pengfei Yu, Jia Shi, Yu Liu, Kun Zhan, and Yan Xie. ME-Brain-1.0: Memory, cognition and action for evolving embodied intelligence. *arXiv preprint arXiv:* *2609.24271*, 2026.

\[122\] Yicheng Liu, Zibin Dong, Baijun Ye, Tianyuan Yuan, Tao Jiang, et al. G0.5: One autoregressive stream for robot reasoning and action. *arXiv preprint arXiv:2608.11739*, 2026. URL `https://arxiv.org/` `abs/2608.11739`.

\[123\] Haoran Wen, Wenfu Wang, Kunsong Shi, Jingke Wang, Wancheng Feng, Yiren Zhang, Yueran Zhao, Xuancheng Zhang, Nanfei Ye, Xingru Chen, Zhaohong Sun, Chengmin Yang, Zikang Yu, Penghao Bi, Jia Shi, Yu Liu, Kun Zhan, and Yan Xie. MachEmbodied-U0: Unified understanding and generation model for embodied intelligence. *arXiv preprint arXiv:2609.25627*, 2026. URL `https://arxiv.org/abs/2609.25627`.

\[124\] He Zhang, Lingzhu Xiang, Haitao Lin, Zeyu Huang, Minghui Wang, Dingyan Zhong, Yubo Dong, Yihao Wu, Yongming Rao, Dongsheng Zhang, Wanjia He, Ling Chen, Kai Huang, Jiahao Chen, Sichang Su, Xumin Yu, Ziyi Wang, Chengwei Zhu, Xiao Teng, Yuchun Guo, Yufeng Zhang, Yuandong Liu, Rui Wang, Zisheng Lu, Han Hu, and Zhengyou Zhang. Hy-Embodied-0.5-VLA: From vision-language-action models to a real-world robot learning stack. *arXiv preprint arXiv: 2606.14409*, 2026.

Innata-0 Technical Report

\[125\] Angen Ye, Boyuan Wang, Chaojun Ni, Guan Huang, Guosheng Zhao, Hao Li, Hengtao Li, Jie Li, Jindi Lv, Jingyu Liu, Min Cao, Peng Li, Qiuping Deng, Wenjun Mei, Xiaofeng Wang, Xinze Chen, Xinyu Zhou, Yang Wang, Yifan Chang, Yifan Li, Yukun Zhou, Yun Ye, Zhichao Liu, and Zheng Zhu. GigaWorld-Policy: An efficient action-centered world–action model. *arXiv preprint arXiv:2603.17240*, 2026. doi: 10.48550/arXiv.2603.17240. URL `https://arxiv.org/abs/2603.17240`.

\[126\] Lin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Luyao Zhang, Mingrui Yu, Zelin Gao, Nan Xue, Boyu Zhou, Xing Zhu, Mingyu Ding, Yujun Shen, and Yinghao Xu. Causal world modeling for robot control. In *Proceedings of Robotics: Science and Systems*, Sydney, Australia, 2026. doi: 10.156 07/RSS.2026.XXII.016. URL `https://www.roboticsproceedings.org/rss22/p016.html`.

\[127\] Tony Z. Zhao, Vikash Kumar, Sergey Levine, and Chelsea Finn. Learning fine-grained bimanual manipulation with low-cost hardware. In *Proceedings of Robotics: Science and Systems*, Daegu, Republic of Korea, 2023. doi: 10.15607/RSS.2023.XIX.016. URL `https://www.roboticsproceedings.` `org/rss19/p016.html`.

\[128\] Tianyuan Yuan, Zibin Dong, Yicheng Liu, and Hang Zhao. Fast-WAM: Do world action models need testtime future imagination? *arXiv preprint arXiv:2603.16666*, 2026. doi: 10.48550/arXiv.2603.16666. URL `https://arxiv.org/abs/2603.16666`.

\[129\] Rui Cai, Jun Guo, Xinze He, Piaopiao Jin, Jie Li, Bingxuan Lin, Futeng Liu, Wei Liu, Fei Ma, Kun Ma, Feng Qiu, Heng Qu, Yifei Su, Qiao Sun, Dong Wang, Donghao Wang, Yunhong Wang, Rujie Wu, Diyun Xiang, Yu Yang, Hangjun Ye, Yuan Zhang, and Quanyun Zhou. Xiaomi-Robotics-0: An open-sourced vision-language-action model with real-time execution. *arXiv preprint arXiv:2602.12684*, 2026. URL `https://arxiv.org/abs/2602.12684`.

\[130\] Jinhui Ye, Ning Gao, Senqiao Yang, Jinliang Zheng, Zixuan Wang, Yuxin Chen, Pengguang Chen, Yilun Chen, Shu Liu, and Jiaya Jia. StarVLA-*𝛼*: Reducing complexity in vision-language-action systems. In *European Conference on Computer Vision*, 2026. URL `https://github.com/starVLA/starV` LA-alpha.

\[131\] Junhao Cai, Zetao Cai, Jiafei Cao, Yilun Chen, Zeyu He, Lei Jiang, Hang Li, Hengjie Li, Yang Li, Yufei Liu, et al. InternVLA-A1: Unifying understanding, generation and action for robotic manipulation. *arXiv preprint arXiv:2601.02456*, 2026. URL `https://arxiv.org/abs/2601.02456`.

\[132\] Dantong Niu, Zhuoyang Liu, Zekai Wang, Boning Shao, Zhao-Heng Yin, Anirudh Pai, Yuvan Sharma, Stefano Saravalle, Ruijie Zheng, Jing Wang, Ryan Punamiya, Mengda Xu, Yuqi Xie, Yunfan Jiang, Letian Fu, Konstantinos Kallidromitis, Matteo Gioia, Junyi Zhang, Jiaxin Ge, Haiwen Feng, Fabio Galasso, Wei Zhan, David M. Chan, Yutong Bai, Roei Herzig, Jiahui Lei, Li Fei-Fei, Ken Goldberg, Jitendra Malik, Pieter Abbeel, Yuke Zhu, Danfei Xu, Linxi Fan, and Trevor Darrell. T-Rex: Tactilereactive dexterous manipulation. *arXiv preprint arXiv:2606.17055*, 2026. doi: 10.48550/arXiv.2606. 17055. URL `https://arxiv.org/abs/2606.17055`.

\[133\] Jiaming Liu, Xinghao Zhu, Yiming Zhang, Shanghang Zhang, Yinxi Wang, Yichu Yang, Zhuoyang Liu, Dantong Niu, Soha Pouya, Juekun Li, and Yan Chang. Physical words: A vocabulary for structuring latent reasoning in robot manipulation. *arXiv preprint arXiv:2610.26854*, 2026. doi: 10.48550/arXiv.2610.26854. URL `https://arxiv.org/abs/2610.26854`.

\[134\] Enyi Wang, Mingxin Wang, Quan Shi, Hetian Guo, Hongyu Wang, Xi Wang, Bin Qian, Yupeng Zheng, Wenxuan Song, Houde Liu, Yong Xu, Cheng Chi, Wenchao Ding, Yilun Chen, and Yan Wang. TacDyn-WAM: Learning implicit tactile dynamics in a heterogeneous visuo-tactile world action model. *arXiv preprint arXiv:2610.00638*, 2026. doi: 10.48550/arXiv.2610.00638. URL `https://arxiv.org/abs/2610.00638`.

Innata-0 Technical Report

\[135\] Xukun Li, Yu Sun, Lei Zhang, Bosheng Huang, Yibo Peng, Yuan Meng, Haojun Jiang, Shaoxuan Xie, Guocai Yao, Alois Knoll, Zhenshan Bing, Xinlong Wang, and Zhenguo Sun. DECO: Decoupled multimodal diffusion transformer for bimanual dexterous manipulation with a plugin tactile adapter. *arXiv preprint arXiv:2602.05513*, 2026. doi: 10.48550/arXiv.2602.05513. URL `https://arxiv.` `org/abs/2602.05513`.

\[136\] Haoran Yuan, Weigang Yi, Zhenyu Zhang, Wendi Chen, Yuchen Mo, Jiashi Yin, Xinzhuo Li, Yue Luo, Jialin Li, Xiangyu Zeng, Chuan Wen, Cewu Lu, Katherine Driggs-Campbell, and Ismini Lourentzou. VTAM: Efficient visuo-tactile world-action models for contact-rich manipulation without tactile pretraining. *arXiv preprint arXiv:2603.23481*, 2026. doi: 10.48550/arXiv.2603.23481. URL `https://arxiv.org/abs/2603.23481`.

\[137\] NeoteAI Team and Fudan TEAI Team. *𝑛*0-TWAM: Scaling tactile-native world-action model for contact-rich manipulation, 2026. URL `https://arxiv.org/abs/2607.23783`.

\[138\] Cheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau, Yilun Du, Benjamin Burchfiel, Russ Tedrake, and Shuran Song. Diffusion policy: Visuomotor policy learning via action diffusion. *The International* *Journal of Robotics Research*, 44(10-11):1684–1704, 2025. doi: 10.1177/02783649241273668. URL `https://doi.org/10.1177/02783649241273668`.

\[139\] NVIDIA, Johan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da, Runyu Ding, Linxi "Jim" Fan, Yu Fang, Dieter Fox, Fengyuan Hu, Spencer Huang, Joel Jang, Zhenyu Jiang, Jan Kautz, Kaushil Kundalia, Lawrence Lao, Zhiqi Li, Zongyu Lin, Kevin Lin, Guilin Liu, Edith Llontop, Loic Magne, Ajay Mandlekar, Avnish Narayan, Soroush Nasiriany, Scott Reed, You Liang Tan, Guanzhi Wang, Zu Wang, Jing Wang, Qi Wang, Jiannan Xiang, Yuqi Xie, Yinzhen Xu, Zhenjia Xu, Seonghyeon Ye, Zhiding Yu, Ao Zhang, Hao Zhang, Yizhou Zhao, Ruijie Zheng, and Yuke Zhu. GR00T N1: An open foundation model for generalist humanoid robots. *arXiv preprint arXiv:2503.14734*, 2025. doi: 10.48550/arXiv.2503.14734. URL `https://arxiv.org/abs/2503.14734`.

\[140\] Morphi Robot. Mora V0: Bench2Dex evaluation results. Official benchmark submission, 2026. URL

`https://github.com/Bench2Dex/Bench2Dex-Leaderboard/pull/4`.

\[141\] 1011.ai. MXI: Bench2Dex evaluation results. Official benchmark submission, 2026. URL https: //github.com/Bench2Dex/Bench2Dex-Leaderboard/pull/6.

\[142\] Anyverse Dynamics and OpenPhoenix Team. Phoenix-MWA: Bench2Dex evaluation results. Official benchmark submission, 2026. URL `https://github.com/Bench2Dex/Bench2Dex-Leaderboa` `rd/pull/5`.

\[143\] PKU DAGroup. PyRUA-Dex: Coding agents as policy learners for dexterous manipulation. Project page and benchmark results, 2026. URL `https://github.com/DAGroup-PKU/PyRUA-Lean/tr` `ee/dex`.

\[144\] Bo Li, Yuanhan Zhang, Dong Guo, Renrui Zhang, Feng Li, Hao Zhang, Kaichen Zhang, Peiyuan Zhang, Yanwei Li, Ziwei Liu, and Chunyuan Li. LLaVA-OneVision: Easy visual task transfer. *Transactions on* *Machine Learning Research*, 2025. URL `https://openreview.net/pdf/5f36c0c4436ea2615` 9310510d02dd062b913402d.pdf.

\[145\] Jianhui Liu, Haoze Sun, Wenbo Li, Yanbing Zhang, Rui Yang, Zhiliang Zhu, Yijun Yang, Shenghe Zheng, Nan Jiang, Jiaxiu Jiang, Haoyang Huang, Tien-Tsin Wong, Nan Duan, and Xiaojuan Qi. OpenSpatial: A principled data engine for empowering spatial intelligence. *arXiv preprint arXiv:* *2604.07296*, 2026.

Innata-0 Technical Report

\[146\] Yuanyuan Gao, Hao Li, Yifei Liu, Xinhao Ji, Yuning Gong, Yuanjun Liao, Fangfu Liu, Manyuan Zhang, Yuchen Yang, Dan Xu, Xue Yang, Huaxi Huang, Hongjie Zhang, Ziwei Liu, Xiao Sun, Dingwen Zhang, and Zhihang Zhong. Holi-Spatial: Evolving video streams into holistic 3D spatial intelligence. In Tong Zhang, Miroslav Dudik, Martin Jaggi, Alekh Agarwal, Sharon Li, Dale Schuurmans, Jerry Zhu, Felix Berkenkamp, Hanze Dong, and Alberto Bietti, editors, *Proceedings of the 43rd International Conference* *on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, pages 33300–33316. PMLR, 2026. URL `https://proceedings.mlr.press/v306/gao26o.html`.

\[147\] Rui Yang, Ziyu Zhu, Yanwei Li, Jingjia Huang, Shen Yan, Siyuan Zhou, Zhe Liu, Xiangtai Li, Shuangye Li, Wenqian Wang, Yi Lin, and Hengshuang Zhao. Visual spatial tuning. *arXiv preprint arXiv:* *2511.05491*, 2025.

\[148\] Xiongkun Linghu, Jiangyong Huang, Baoxiong Jia, and Siyuan Huang. 3D-RFT: Reinforcement fine-tuning for video-based 3D scene understanding. In Tong Zhang, Miroslav Dudik, Martin Jaggi, Alekh Agarwal, Sharon Li, Dale Schuurmans, Jerry Zhu, Felix Berkenkamp, Hanze Dong, and Alberto Bietti, editors, *Proceedings of the 43rd International Conference on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, pages 75240–75261. PMLR, 2026. URL `https://procee` `dings.mlr.press/v306/linghu26a.html`.

\[149\] Shusheng Yang, Jihan YANG, Pinzhi Huang, Ellis Brown, Zihao Yang, Yue Yu, Shengbang Tong, Zihan Zheng, Yifan Xu, Muhan Wang, Rob Fergus, Yann LeCun, Li Fei-Fei, and Saining Xie. Cambrian-S: Towards spatial supersensing in video. In *International Conference on Learning Representations*, volume 2026, pages 78185–78225, 2026. URL `https://proceedings.iclr.cc/paper_files/pape` `r/2026/hash/7e3dcf772fa2e8d9087b599c7c07d4cf-Abstract-Conference.html`.

\[150\] Zhongang Cai, Ruisi Wang, Chenyang Gu, Fanyi Pu, Junxiang Xu, Yubo Wang, Wanqi Yin, Zhitao Yang, Chen Wei, Tongxi Zhou, Qingping Sun, Hui En Pang, Jiaqi Li, Oscar Qian, Zhiqian Lin, Xuanke Shi, Kewang Deng, Xiaoyang Han, Zukai Chen, Xiangyu Fan, Hanming Deng, Lewei Lu, Liang Pan, Bo Li, Ziwei Liu, Quan Wang, Dahua Lin, and Lei Yang. Scaling spatial intelligence with multimodal foundation models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 7879–7890, 2026. URL `https://openaccess.thecvf.com/content/CVPR` `2026/html/Cai_Scaling_Spatial_Intelligence_with_Multimodal_Foundation_Mode` ls\_CVPR\_2026\_paper.html.

\[151\] Zhiwen Fan, Jian Zhang, Renjie Li, Junge Zhang, Runjin Chen, Hezhen Hu, Kevin Wang, Peihao Wang, Huaizhi Qu, Shijie Zhou, Dilin Wang, Zhicheng Yan, Hongyu Xu, Justin Theiss, Tianlong Chen, Jiachen Li, Zhengzhong Tu, Zhangyang Wang, and Rakesh Ranjan. VLM-3R: Vision-language models augmented with instruction-aligned 3D reconstruction. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, pages 31054–31065, 2026. URL `https://openaccess.t` `hecvf.com/content/CVPR2026/html/Fan_VLM-3R_Vision-Language_Models_Augment` ed\_with\_Instruction-Aligned\_3D\_Reconstruction\_CVPR\_2026\_paper.html.

\[152\] Mengfei Du, Binhao Wu, Zejun Li, Xuanjing Huang, and Zhongyu Wei. EmbSpatial-Bench: Benchmarking spatial understanding for embodied tasks with large vision-language models. In Lun-Wei Ku, Andre Martins, and Vivek Srikumar, editors, *Proceedings of the 62nd Annual Meeting of the Asso-* *ciation for Computational Linguistics (Volume 2: Short Papers)*, pages 346–355, Bangkok, Thailand, 2024. Association for Computational Linguistics. doi: 10.18653/v1/2024.acl-short.33. URL `https://aclanthology.org/2024.acl-short.33/`.

Innata-0 Technical Report

\[153\] Suchae Jeong, Jaehwi Song, Haeone Lee, Hanna Kim, Jian Kim, Dongjun Lee, Dong Kyu Shin, Changyeon Kim, Dongyoon Hahm, Woogyeol Jin, Juheon Choi, and Kimin Lee. Learning multi-view spatial reasoning from cross-view relations. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition*, pages 2570–2581, 2026. URL `https://openaccess.thecvf.co` `m/content/CVPR2026/html/Jeong_Learning_Multi-View_Spatial_Reasoning_from_C` ross-View\_Relations\_CVPR\_2026\_paper.html.

\[154\] Xiaoyu Zhan, Wenxuan Huang, Hao Sun, Xinyu Fu, Changfeng Ma, Shaosheng Cao, Bohan Jia, Shaohui Lin, Zhenfei Yin, LEI BAI, Wanli Ouyang, Yuanqi Li, Jie Guo, and Yanwen Guo. Actial: Activate spatial reasoning ability of multimodal large language models. In *Advances in Neural* *Information Processing Systems*, volume 38, pages 83946–83971, 2025. doi: 10.52202/085713-2813. URL `https://proceedings.neurips.cc/paper_files/paper/2025/hash/78e36c70d50` 51e9e271b00289624d709-Abstract-Conference.html.

\[155\] Enshen Zhou, Jingkun An, Cheng Chi, Yi Han, Shanyu Rong, Chi Zhang, Pengwei Wang, Zhongyuan Wang, Tiejun Huang, Lu Sheng, and Shanghang Zhang. RoboRefer: Towards spatial referring with reasoning in vision-language models for robotics. In *Advances in Neural Information Processing* *Systems*, volume 38, pages 28404–28481, 2025. doi: 10.52202/085713-0957. URL https: //proceedings.neurips.cc/paper\_files/paper/2025/hash/29416b66c2149872b9d14 15a3fd2c5e0-Abstract-Conference.html.

\[156\] Yingbo Tang, Lingfeng Zhang, Shuyi Zhang, Yinuo Zhao, and Xiaoshuai Hao. RoboAfford: A dataset and benchmark for enhancing object and spatial affordance learning in robot manipulation. In *Proceedings of the 33rd ACM International Conference on Multimedia*, pages 12706–12713, 2025. doi: 10.1145/3746027.3758209. URL `https://doi.org/10.1145/3746027.3758209`.

\[157\] Wentao Yuan, Jiafei Duan, Valts Blukis, Wilbert Pumacay, Ranjay Krishna, Adithyavairavan Murali, Arsalan Mousavian, and Dieter Fox. RoboPoint: A vision-language model for spatial affordance prediction in robotics. In Pulkit Agrawal, Oliver Kroemer, and Wolfram Burgard, editors, *Proceedings* *of The 8th Conference on Robot Learning*, volume 270 of *Proceedings of Machine Learning Research*, pages 4005–4020. PMLR, 2025. URL `https://proceedings.mlr.press/v270/yuan25c.html`.

\[158\] Haozhan Shen, Peng Liu, Jingcheng Li, Chunxin Fang, Yibo Ma, Jiajia Liao, Qiaoli Shen, Zilun Zhang, Kangjia Zhao, Qianqian Zhang, Ruochen Xu, and Tiancheng Zhao. VLM-R1: A stable and generalizable R1-style large vision-language model, 2025. URL `https://arxiv.org/abs/2504.07615`.

\[159\] Delin Qu, Haoming Song, Qizhi Chen, Zhaoqing Chen, Xianqiang Gao, Dong Wang, Xinyi Ye, Qi Lv, Modi Shi, Guanghui Ren, Cheng Ruan, Maoqing Yao, Haoran Yang, Jiacheng Bao, Bin Zhao, and Xuelong Li. EO-1: An open unified embodied foundation model for general robot control, 2026. URL `https://arxiv.org/abs/2508.21112`.

\[160\] Kaiyuan Eric Chen, Shuangyu Xie, Zehan Ma, Pannag Sanketi, and Ken Goldberg. Robo2VLM: Improving visual question answering using large-scale robot manipulation data. In *Advances in* *Neural Information Processing Systems*, volume 38, 2025. doi: 10.52202/085713-0733. URL `https://proceedings.neurips.cc/paper_files/paper/2025/hash/1f467c3e37abf9f` 86c78f44c6a27ee7c-Abstract-Datasets\_and\_Benchmarks\_Track.html.

\[161\] Yuheng Ji, Huajie Tan, Jiayu Shi, Xiaoshuai Hao, Yuan Zhang, Hengyuan Zhang, Pengwei Wang, Mengdi Zhao, Yao Mu, Pengju An, Xinda Xue, Qinghang Su, Huaihai Lyu, Xiaolong Zheng, Jiaming Liu, Zhongyuan Wang, and Shanghang Zhang. RoboBrain: A unified brain model for robotic manipulation from abstract to concrete. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 1724–1734, 2025. URL `https://openaccess.thecvf.com/content/CVPR` `2025/html/Ji_RoboBrain_A_Unified_Brain_Model_for_Robotic_Manipulation_from` \_Abstract\_CVPR\_2025\_paper.html.

Innata-0 Technical Report

\[162\] Yuan-Hong Liao, Sven Elflein, Liu He, Laura Leal-Taixé, Yejin Choi, Sanja Fidler, and David Acuna. LongPerceptualThoughts: Distilling system-2 reasoning for system-1 perception. In *Conference on* *Language Modeling*, 2025. URL `https://openreview.net/forum?id=SrKdi4MsUW`.

\[163\] Haochen Wang, Xiangtai Li, Zilong Huang, Anran Wang, Jiacong Wang, Tao Zhang, Jiani zheng, Sule Bai, Zijian Kang, Jiashi Feng, Zhuochen Wang, and Zhaoxiang Zhang. Traceable evidence enhanced visual grounded reasoning: Evaluation and method. In *International Conference on Learning* *Representations*, volume 2026, pages 148769–148794, 2026. URL `https://proceedings.iclr` `.cc/paper_files/paper/2026/hash/f09ab24aa37ae2664b3d923cdb0319b5-Abstrac` t-Conference.html.

\[164\] Yuhong Liu, Beichen Zhang, Yuhang Zang, Yuhang Cao, Long Xing, Xiaoyi Dong, Haodong Duan, Dahua Lin, and Jiaqi Wang. Spatial-SSRL: Enhancing spatial understanding via self-supervised reinforcement learning. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 9570–9581, 2026. URL `https://openaccess.thecvf.com/content/CVPR` `2026/html/Liu_Spatial-SSRL_Enhancing_Spatial_Understanding_via_Self-Super` vised\_Reinforcement\_Learning\_CVPR\_2026\_paper.html.

\[165\] Ryan Hoque, Peide Huang, David J. Yoon, Mouli Sivapurapu, and Jian Zhang. EgoDex: Learning dexterous manipulation from large-scale egocentric video. In *International Conference on Learning* *Representations*, 2026. URL `https://openreview.net/pdf/d4fea01944202c75aa13dc34757` e154478eb8df7.pdf.

\[166\] Zicong Fan, Omid Taheri, Dimitrios Tzionas, Muhammed Kocabas, Manuel Kaufmann, Michael J. Black, and Otmar Hilliges. ARCTIC: A dataset for dexterous bimanual hand-object manipulation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 12943– 12954, 2023. URL `https://openaccess.thecvf.com/content/CVPR2023/html/Fan_ARCT` IC\_A\_Dataset\_for\_Dexterous\_Bimanual\_Hand-Object\_Manipulation\_CVPR\_2023\_pap er.html.

\[167\] Prithviraj Banerjee, Sindi Shkodrani, Pierre Moulon, Shreyas Hampali, Shangchen Han, Fan Zhang, Linguang Zhang, Jade Fountain, Edward Miller, Selen Basol, Richard Newcombe, Robert Wang, Jakob Julian Engel, and Tomas Hodan. HOT3D: Hand and object tracking in 3D from egocentric multi-view videos. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 7061–7071, 2025. URL `https://openaccess.thecvf.com/content/CVPR2025/html/` Banerjee\_HOT3D\_Hand\_and\_Object\_Tracking\_in\_3D\_from\_Egocentric\_Multi-View\_ CVPR\_2025\_paper.html.

\[168\] Taein Kwon, Bugra Tekin, Jan Stühmer, Federica Bogo, and Marc Pollefeys. H2O: Two hands manipulating objects for first person interaction recognition. In *Proceedings of the IEEE/CVF International* *Conference on Computer Vision*, pages 10138–10148, 2021. URL `https://openaccess.thecvf.` `com/content/ICCV2021/html/Kwon_H2O_Two_Hands_Manipulating_Objects_for_Firs` t\_Person\_Interaction\_Recognition\_ICCV\_2021\_paper.html.

\[169\] Xinyu Zhan, Lixin Yang, Yifei Zhao, Kangrui Mao, Hanlin Xu, Zenan Lin, Kailin Li, and Cewu Lu. OAKINK2: A dataset of bimanual hands-object manipulation in complex task completion. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 445–456, 2024. URL `https://openaccess.thecvf.com/content/CVPR2024/html/Zhan_OAKINK2_A` \_Dataset\_of\_Bimanual\_Hands-Object\_Manipulation\_in\_Complex\_Task\_CVPR\_2024\_p aper.html.

Innata-0 Technical Report

\[170\] Shangchen Han, Po-Chen Wu, Yubo Zhang, Beibei Liu, Linguang Zhang, Zheng Wang, Weiguang Si, Peizhao Zhang, Yujun Cai, Tomas Hodan, Randi Cabezas, Luan Tran, Muzaffer Akbay, Tsz-Ho Yu, Cem Keskin, and Robert Wang. UmeTrack: Unified multi-view end-to-end hand tracking for VR. In *SIGGRAPH Asia 2022 Conference Papers*, pages 1–9, 2022. doi: 10.1145/3550469.3555378. URL `https://doi.org/10.1145/3550469.3555378`.

\[171\] Yihang Li, Xuelong Wei, Jingzhou Luo, Yingjing Xiao, Yibo Bai, Guangyuan Zhou, Teng Zou, Chenguang Gui, Jiajun Wen, He Zhang, Kangliang Chen, Xing Pan, Shuaiyan Liu, Daming Wang, Tao An, Jiayi Li, Shibo Jin, Wanwan Zhang, Tianyu Wang, Boren Wei, Zhixuan Huang, Fangsheng Liu, Ruodai Li, Hui Zhang, Anson Li, Yicheng Gong, Peng Cao, Jiaming Liang, and Liang Lin. EgoLive: A large-scale egocentric dataset from real-world human tasks. *arXiv preprint arXiv:2604.23570*, 2026.

\[172\] Patrick Rim, Kevin Harris, Braden Copple, Shangchen Han, Xu Xie, Ivan Shugurov, Sizhe An, He Wen, Alex Wong, Tomas Hodan, and Kun He. SHOW3D: Capturing scenes of 3D hands and objects in the wild. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 7111– 7120, 2026. URL `https://openaccess.thecvf.com/content/CVPR2026/html/Rim_SHOW` 3D\_Capturing\_Scenes\_of\_3D\_Hands\_and\_Objects\_in\_the\_CVPR\_2026\_paper.html.

\[173\] Lightwheel. EgoSuite-Open100K: A fully annotated open egocentric human dataset. https: //huggingface.co/collections/LightwheelAI/egosuite-open100k, August 2026. Dataset.

\[174\] Takehiko Ohkawa, Kun He, Fadime Sener, Tomas Hodan, Luan Tran, and Cem Keskin. AssemblyHands: Towards egocentric activity understanding via 3D hand pose estimation. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 12999–13008, 2023. URL `https://openaccess.thecvf.com/content/CVPR2023/html/Ohkawa_AssemblyHands_T` owards\_Egocentric\_Activity\_Understanding\_via\_3D\_Hand\_Pose\_Estimation\_CVPR\_ 2023\_paper.html.

\[175\] Gyeongsik Moon, Shunsuke Saito, Weipeng Xu, Rohan Joshi, Julia Buffalini, Harley Bellan, Nicholas Rosen, Jesse Richardson, Mallorie Mize, Philippe De Bree, Tomas Simon, Bo Peng, Shubham Garg, Kevyn McPhail, and Takaaki Shiratori. A dataset of relighted 3D interacting hands. In *Advances in* *Neural Information Processing Systems*, volume 36, pages 17689–17701, 2023. doi: 10.52202/07528 0-0776. URL `https://proceedings.neurips.cc/paper_files/paper/2023/hash/396be` afa6feba781a7114780e6837253-Abstract-Datasets\_and\_Benchmarks.html.

\[176\] Christian Zimmermann, Duygu Ceylan, Jimei Yang, Bryan Russell, Max Argus, and Thomas Brox. FreiHAND: A dataset for markerless capture of hand pose and shape from single RGB images. In *Proceedings of the IEEE/CVF International Conference on Computer Vision*, pages 813–822, 2019. URL `https://openaccess.thecvf.com/content_ICCV_2019/html/Zimmermann_FreiHAND_A` \_Dataset\_for\_Markerless\_Capture\_of\_Hand\_Pose\_and\_ICCV\_2019\_paper.html.

\[177\] Christian Zimmermann and Thomas Brox. Learning to estimate 3D hand pose from single RGB images. In *Proceedings of the IEEE International Conference on Computer Vision*, pages 4903–4911, 2017. URL `https://openaccess.thecvf.com/content_iccv_2017/html/Zimmermann_Le` arning\_to\_Estimate\_ICCV\_2017\_paper.html.

\[178\] Aiden Nibali, Zhen He, Stuart Morgan, and Luke Prendergast. Numerical coordinate regression with convolutional neural networks. *arXiv preprint arXiv:1801.07372*, 2018.

\[179\] Xiao Sun, Bin Xiao, Fangyin Wei, Shuang Liang, and Yichen Wei. Integral human pose regression. In *Proceedings of the European Conference on Computer Vision (ECCV)*, pages 529–545, 2018. URL `https://openaccess.thecvf.com/content_ECCV_2018/html/Xiao_Sun_Integral_Hum` an\_Pose\_ECCV\_2018\_paper.html.

Innata-0 Technical Report

\[180\] Ryan Punamiya, Simar Kareer, Zeyi Liu, Josh Citron, Ri-Zhao Qiu, Xiongyi Cai, Alexey Gavryushin, Jiaqi Chen, Davide Liconti, Lawrence Y Zhu, et al. EgoVerse: An egocentric human dataset for robot learning from around the world. *arXiv preprint arXiv:2604.07607*, 2026.

\[181\] Yan Qin, Yue Chen, Wenwei Lin, Shujia Liu, Chuqiao Lyu, Kailun Su, Weiyang Jin, Chenze Yu, Ping Luo, Wenbo Ding, et al. DexTouch-WM: Learning action-conditioned tactile world models from human touch for dexterous robot manipulation. *arXiv preprint arXiv:2609.20649*, 2026.

\[182\] PX OmniSharing DB. PX OmniSharing DB. `https://huggingface.co/datasets/paxini/Omn` isharing\_DB\_SampleData, 2026.

\[183\] PsiBot. SynData: A large-scale real-world multimodal dataset for embodied intelligence. https: //huggingface.co/datasets/PsiBotAI/SynData, 2026.

\[184\] Sharpa. SharpaDex v1.0: Large-scale bimanual dexterous manipulation demonstrations. https: //huggingface.co/datasets/Sharpa-Robotics/SharpaDex-v1.0, 2026.

\[185\] RoCo Task Board Assembly. RoCo task board assembly LeRobot dataset. `https://huggingface.` `co/datasets/SharpaIT/RoCo_TaskBoardAssembly`, 2026.

\[186\] Robotic Origami Challenge Fold Plane. Robotic origami challenge fold plane LeRobot dataset. `https://huggingface.co/datasets/SharpaIT/Robotic_Origami_Challenge`, 2026.

\[187\] Robotic Origami Challenge. The robotic origami challenge. `https://robotic-origami-chall` enge.github.io/, 2026.

\[188\] Jongbin Lim, Taeyun Ha, Mingi Choi, Jisoo Kim, Byungjun Kim, Subin Jeon, and Hanbyul Joo. HRDexDB: A paired human-robot dataset for cross-embodiment dexterous grasping. *arXiv preprint* *arXiv:2604.14944*, 2026.

\[189\] Dao-AILab. FlashAttention-3 variable-length attention interface. Dao-AILab/flash-attention, revision 0dc2cb48, 2026.

\[190\] NVIDIA. NVSHMEM: Using the programming interface, 2026. URL `https://docs.nvidia.com/` `nvshmem/api/latest/using.html`. documentation, accessed 2026-11-12.

Innata-0 Technical Report

## A. Unified Annotation Records

These examples illustrate the shared annotation layer in Section 2.2. One reusable record combines scene

descriptions, task goals, temporal intervals, execution outcomes, and quality attributes; captions are one

downstream use. It retains links to the original task text, native trajectory channels, and sensor timestamps.

Fields are populated only with source support: a video may support semantic event boundaries without

providing metric joint motion or tactile measurements.

**A.1. Shared Context and Interval-Level Descriptions**

**One scene, three actions.** The three clips in Figure A.1 share scene context and task-level annotations.

Dynamic cards describe separating the broom and dustpan, sweeping paper into the dustpan, and emptying

it into a bin. The sweeping description follows repeated broom strokes; the emptying description captures

a state change: the left arm tips the dustpan containing crumpled paper and a blue wrapper over the bin,

then lowers it empty. Consistent references to the left and right grippers, tools, paper, and bin connect

descriptions, task intervals, and visible relations, such as paper resting in the dustpan before being deposited

in the bin. When available, tracks, masks, or depth from spatial modules can be linked to the same entities

alongside their language descriptions.

**A.2. Semantic Subtasks, Execution Outcomes, and Evidence**

**A goal defines a subtask boundary.** For robot trajectories, the shared semantic pass produces a short

task\_title, an ordered task\_description, and timestamped subtask intervals. Each subtask groups

movements toward one manipulation goal: reaching, grasping, and lifting a piece of bread form one picking

subtask; placing and releasing it on a plate form the next. Repeated attempts at the same goal remain

in one subtask when followed by success, so two missed grasps and one successful grasp do not become

three unrelated tasks. Visible atomic actions or execution stages may be recorded within the parent interval

without becoming separate training episodes.

**Illustrative structured example.** Table A.1 illustrates the annotation protocol; it is not an additional

measured trajectory. The input goal is “Place the bread on the plate,” the duration is 11.4 s, and the sequence

is sampled at 1 FPS with explicit timestamps. The detailed description is: “Pick up the bread with the left

gripper after two missed attempts, place it on the plate, release it, and return the arm to its initial position

ready for the next task.” This describes the observed procedure, not a generic goal combined with object

names.

**Table A.1: Illustrative subtask intervals in one shared record.** Times are episode-local seconds. Each interval has one

behavior label and a separate idle flag. The terminal boundary follows the supplied duration, not the number of sampled

images.

## Interval (s) Subtask description Behavior

## Idle

0–5 Pick up the bread with the left gripper after two missed attempts. retry then success false

5–10 Place the bread on the plate with the left gripper and release it. success false

10–11.4 End: Return the arm to its initial position and prepare for the next task. end false

**Separate intent, execution, and visibility.** The record preserves the original goal alongside the corrected title

and detailed description. task\_alignment checks whether the text identifies the visible objects, operations,

and destinations; outcome assesses whether the applicable goal was achieved. A correct instruction may

accompany failure, while an incorrect object description may accompany successful execution of the visibly

supported task. Native success flags remain separate from video-based assessments. In the example,

alignment is consistent and the overall outcome is success, despite the initial missed grasps.

Each robot interval receives one behavior label from {normal, success, failure, retry then success,

Innata-0 Technical Report

## Shared task and scene

Galbot G1 · dual-arm robot

**Embodiment**

Household

**Task category**

Bimanual manipulation · Grasping and placing · Tool use · Cleaning

**Task tags**

Sweep up litter and empty the dustpan

**Task**

Hold the dustpan with the left gripper, separate the broom with the right gripper, sweep litter into the dustpan, and

**Description** tip the collected litter into the trash bin.

A clean tiled room with mint walls, a white pedestal table, and a black trash bin.

**Scene**

Light-blue broom and dustpan · crumpled paper · blue wrapper · black trash bin

**Objects**

Success — the litter is collected and emptied into the bin.

**Task outcome**

The workspace, tools, and active grippers are clearly visible.

**View quality**

## Separating the tools

## Sweeping up paper

5.57–11.33 s

## Dynamic card

## Dynamic card

## Summary

## Summary

A dual-armed robot uses its left gripper to

hold a light-blue dustpan and its right gripper

to grasp a matching broom, then separates

the two tools.

A dual-armed robot uses a broom in its right

gripper to sweep crumpled paper into a

dustpan held by its left gripper.

## Detailed action

... The right arm moves the broom in short,

repeated strokes, pushing the white paper

ball toward the dustpan held steady by the

left arm. ...

## Detailed action

... The right gripper closes around the broom

handle, then the right arm pulls the broom

upward and away from the dustpan,

separating the two tools. ...

## Subtask

Sweep the paper into the dustpan with the

## Subtask

Hold the dustpan with the left gripper and lift

the broom out with the right gripper.

right gripper while the left gripper holds it

steady.

## Execution

## Execution

Idle: False

Idle: False

Result: Success

Result: Success

## State change

Discrete change

## State change

Continuous process

Repeated broom strokes move the paper into the

dustpan.

## Initial

The left gripper holds the dustpan handle

with the broom resting inside the dustpan.

## Action

The right gripper grasps the broom handle

and lifts it out of the dustpan.

## Final

The broom is held separately by the right

gripper, clear of the dustpan held by the left

gripper.

## Emptying the dustpan

13.33–18.23 s

26.60–31.57 s

## Dynamic card

## Summary

A dual-armed robot tilts a light-blue dustpan

over a black trash bin to dump crumpled

paper and a blue wrapper into the bin.

## Detailed action

... The left arm lifts the dustpan and tilts it

progressively over the open mouth of the bin,

rotating the pan so its contents slide out and

fall into the bin. ...

## Subtask

Tilt the dustpan over the trash bin with the

left gripper to empty the litter.

## Execution

Idle: False

Result: Success

## State change

Discrete change

## Initial

The left arm holds the light-blue dustpan with

crumpled paper and a blue wrapper inside,

positioned above the floor near the black bin.

## Action

The left arm lifts and tilts the dustpan over

the bin, dumping the contents into it.

## Final

The dustpan is empty and lowered back

toward the floor, with the trash now inside

the bin.

**Figure A.1: Task-level and subtask-level annotations.** The shared card combines the Galbot G1 embodiment, task

category and tags, full task description, scene context, outcome, and visibility. Three timed clips illustrate subtasks,

execution results, and state changes. Display labels draw on the supplied frames and retained descriptions.

Innata-0 Technical Report

end}, together with is\_idle. A purposeful reset is an ending phase but is not idle. An ending segment

is optional: a recording may stop immediately after successful release, without a reset or pause. Overall

outcome also permits uncertain when missing context or visibility prevents assessment, distinct from a

visibly unfinished task or an annotation-processing failure.

**Timestamped input and output validation.** Inputs include source task text, actual duration, sampling rate,

camera identifiers, and sampled-image timestamps. Sampling rate is distinct from the original video frame

rate. With sparse sampling, boundaries reflect the evidence’s temporal resolution, not frame-exact contact

events. Multiple views show the same episode, not repeated attempts. Output validation checks the JSON

schema, label vocabulary, interval order, and bounds within the supplied duration. Recoverable formatting

errors can be corrected and recorded; unparseable responses are marked as annotation failures, not task

failures. Retained source-time offsets locate episode-local intervals within longer shared video files.

**Quality and numerical evidence accompany the semantics.** R2 Stage 1 retains a perceptual video-

quality score and its rationale alongside the semantic response. Scores range from 1 (task-critical content

unusable) to 5 (clear, stable, and adequately visible) and do not measure task success. Separate low-level

measurements characterize blur, exposure, frame changes, and decoding problems. For available native

trajectories, numerical checks collect motion, derivative, trend-residual, and stationarity evidence, with

applicability and calibration status. Sparse VLM observations cannot rule out brief freezes or high-frequency

jitter, and uncalibrated numerical rules cannot certify a trajectory as normal. These records support filtering

and review without requiring regeneration of semantic descriptions. Stage 1 extracts evidence; downstream

preparation decides whether to retain, split, exclude, or smooth a trajectory.

**A.3. Reusing One Record Across Preparation Branches**

**One clip, different prompts.** For the sweeping clip (13.33–18.23 s), two prompts from different epochs

share the same scene description, including the sentence “A black cylindrical trash bin sits against the back

wall near a white pedestal table with a round top.” One describes the action: “The broom sweeps the paper

into the dustpan’s tray, where it comes to rest.” The other instructs the robot to hold the dustpan upright

with its left arm and sweep the paper into it with the broom in its right gripper. A prompt for the later

emptying clip (26.60–31.57 s) uses an instruction without scene text (Figure A.2).

Figure A.2 shows how video generation uses the shared record, rather than a separate annotation pipeline.

Other branches select different fields from the same evidence:

• **Embodied understanding:** construct questions about the active gripper, object relations, subtask order, or the result of a retry, using only the observations available to the question.

• **Visual prediction:** combine static context with an interval-specific dynamic description or instruction, as shown in the figure.

• **Action prediction:** pair a selected subtask instruction and task context with the corresponding state/action interval and camera streams. Semantic boundaries guide selection but do not establish numerical synchronization or create control targets.

• **Tactile prediction:** link available contact observations and validity masks to the same event intervals. Visible holding or touching alone does not provide a measured tactile target.

The record retains the full task description, ordered plan, and local intervals. If filtering splits a trajectory,

each retained segment keeps its source-time correspondence and parent-plan reference. Removing an idle

interval neither erases the original task context nor connects actions across the resulting gap. Training

prompts select the appropriate context and local instruction; outcome, quality, idle, and processing-status

fields support selection and audit rather than being appended indiscriminately to every prompt.

Innata-0 Technical Report

## 01  Field bins

## 02  Select a template

## 03  Fill the slots

Fields from the clip’s static

and dynamic cards

One eligible template per

clip and epoch

Sweeping · 13.33–18.23 s

## Scene

## Action

static card

## Scene

## Scene

## Instruction

## Action

dynamic card

## description

Sampled this epoch

## Instruction

dynamic card

## Instruction

## Other sampled prompts

## Same clip, another epoch

**Emptying the dustpan** · 26.60–31.57 s Same scene text

**Action**

## Scene

... The broom sweeps the paper into the dustpan’s tray,

where it comes to rest. ...

## 04  Training prompt

Text read out for this epoch

## Scene

... A black cylindrical trash bin sits

against the back wall near a white

pedestal table with a round top. ...

## Instruction

... sweep the crumpled white paper ball

into the dustpan tray using the broom

held in the right arm

## Instruction

## Scene

## Instruction

... tilt the dustpan over the black trash bin using the left arm ...

Excerpts from sampled prompts; ... marks omitted text. Embodiment and media metadata are not shown.

**Figure A.2: Prompt assembly from reusable annotations.** Alternative templates combine scene and dynamic cards.

The lower panels link assembly to trajectory fields: detailed task text and subtask instructions provide conditioning,

boundaries select intervals, and outcome, idle, and quality fields support downstream selection and audit. These panels

specify how fields are used; they do not report additional predictions for the displayed clips.

## B. Understanding Training Details

We adapt the understanding tower through a staged supervised training pipeline that combines broad

spatial and embodied learning with task-focused refinement. Starting from Qwen3-VL-8B \[16\], the training

progressively emphasizes spatial understanding while retaining general-purpose visual supervision. Below,

we describe the data composition and training trajectory of the evaluated checkpoint, distinguishing the

available source inventory, the prepared training mixtures, and the supervised sample exposures actually

consumed.

For mid-training, our source inventory contains approximately 63.6M candidate records, of which 60.8M are

eligible after source-specific preprocessing and validation. The eligible inventory comprises approximately

11.7M general-purpose records and 49.2M embodied-oriented records, including internally assembled

collections. These figures describe source-pool records rather than globally deduplicated examples or actual

training exposure. From this inventory, we prepare a 20M-example mid-training mixture, with approximately

13.3% general-purpose and 86.7% embodied-oriented data by source category. Detailed datasets are shown

in Table B.1.

Training proceeds from broad mid-training to task-focused post-training. Mid-training emphasizes large

spatial and embodied datasets while retaining general-purpose supervision. Post-training first applies a

task-balanced multi-source mixture and then refines the model with the curated question–answer collection,

compact task-specific training sets, and general-purpose replay. The final refinement mixture contains

57,565 task-focused examples, 42,737 examples from compact task-specific sets, and 20,000 general-

purpose examples. The compact sets comprise EmbSpatial-SFT, MindCube, and the ERQA-related training

subsets of Embodied-R1.5.

We fine-tune both the language and visual components using AdamW with *𝛽*1 = 0*.*9, *𝛽*2 = 0*.*95, *𝜖*= 10−8,

and weight decay of 0*.*1. Training uses bfloat16 computation, fully sharded data parallelism, activation

checkpointing, and gradient-norm clipping at 1*.*0. The peak learning rate for the language model is 10−5

throughout training; the visual component uses 2 × 10−6during mid-training and 10−6during both multi-

source post-training and final refinement. These three stages use cosine learning-rate schedules with linear

Innata-0 Technical Report

**Table B.1: Data sources represented in the understanding-tower training mixtures.** M denotes mid-training and P

denotes post-training. Inclusion refers to selected subsets rather than use of an entire public release. Dataset release

families are listed for provenance and can share upstream media or annotations; they are not necessarily disjoint.

Internally assembled collections are separated from public releases.

Dataset / release family Supervision in the selected subsets Phase

*General multimodal understanding*

Cambrian \[92\] General visual instruction following M

LLaVA-OneVision \[144\] Image/video understanding and instruction following M

*Spatial perception and reasoning*

SPAR \[99\] Spatial relations, geometry, multi-view and video reasoning M, P

OpenSpatial \[145\] Video-based spatial understanding M

HoliSpatial-QA \[146\] Spatial question answering M

VST \[147\] Multi-view and video spatial understanding M, P

3D-RFT \[148\] Spatial reasoning and supervised reasoning traces M, P

VSI-590K \[149\] Video-based spatial and metric reasoning M, P

SenseNova-SI \[150\] Spatial understanding M, P

VLM3R-VSTI \[151\] Multi-view spatial reasoning M, P

EmbSpatial-SFT \[152\] Embodied spatial relations P

MindCube \[95\] Multi-view spatial reasoning P

XVR \[153\] Cross-view spatial relations P

Viewpoint-100K \[154\] Viewpoint-dependent spatial reasoning P

*Grounding and affordance understanding*

RefSpatial \[155\] Spatial referring and point localization M, P

RoboAfford \[156\] Functional grounding and affordance localization M, P

RoboPoint \[157\] Pointing, spatial grounding and placement M, P

HoliSpatial-3D-Grounding \[146\] 3D grounding with geometric context M

VLM-R1-RefCOCO \[158\] Referring-expression grounding M, P

*Embodied task understanding*

EO \[159\] Embodied perception and task understanding M, P

Robo2VLM \[160\] Robot-centric visual question answering M

ShareRobot \[161\] Affordance, trajectory and planning supervision M, P

Embodied-R1.5 \[82\] ERQA-related embodied question answering P

*Perceptual and grounded reasoning*

LongPerceptualThoughts \[162\] Visual perceptual reasoning P

TreeVGR \[163\] Grounded visual reasoning P

Spatial-SSRL \[164\] Spatial reasoning supervision P

*Our constructed data*

Innata-Understanding (ours) M, P Source-grounded QA for object grounding, spatial reasoning, and embodied task understanding

warm-up. The initial and minimum learning rates are set to 1% of their respective peak values.

The final checkpoint descends from a mid-training model with approximately 7.99M supervised sample

exposures, followed by approximately 0.20M exposures in multi-source post-training and 0.12M in final

refinement.

Innata-0 Technical Report

## C. Dexterous Hands

**C.1. Egocentric Hand Reconstruction Model**

This subsection describes the hand reconstruction model used to construct egocentric motion supervision in

Section 2.5.3. Its source training mixture contains ∼208 hours of video and 73*.*8k static images. We build

on ACE-Ego-Hand \[33\], with pinhole camera inputs, joint-distribution supervision, and sequence-level shape

and placement refinement. This training mixture is distinct from the action-learning corpus in Table C.6.

**C.1.1. Architecture and Camera Representation**

We follow the clean-latent encoder and bidirectional spatiotemporal decoder of ACE-Ego-Hand \[33\], using

Wan2.2-Fun-5B-Control features \[31, 32\]. To impose a consistent camera model across sources, we

rectify all inputs to a pinhole domain and update intrinsics after cropping and resizing. We then generate the

standard ray map r*𝐾*(*𝑢, 𝑣*) = *𝐾*−1\[*𝑢, 𝑣,* 1\]⊤analytically for ray encoding and geometric decoding, replacing

the freely predicted ray field. We use supplied calibration when available; otherwise, we additionally

predict pinhole parameters from the input features and generate rays through the same mapping. Table C.1

summarizes the model and training settings.

**Table C.1: Hand reconstruction configuration.** The configuration describes the model used in this work. Learning

rates distinguish the fully trained decoder and heads, LoRA parameters, and the trainable patch embedding.

## Component

## Configuration

Visual initialization Wan2.2-Fun-5B-Control, clean posterior-mean latents

Feature extraction Transformer block index 15, LoRA rank / scale 64/64

Spatiotemporal decoder 4 layers, width 384, 8 attention heads

Video input 81 RGB frames, corresponding to 21 temporal latent samples

Image input 5 repeated RGB frames, corresponding to 2 temporal latent samples

Training duration / global batch 80*,* 000 optimizer steps / 48 input examples AdamW, weight decay 10−2

Optimizer

Decoder / heads 2×10−4, LoRA 10−4, patch embedding 2×10−5

Learning rates

Learning-rate schedule 200-step linear warmup, followed by cosine decay

Heatmap target Gaussian, *𝜎*= 0*.*6 grid intervals, JS coefficient 0*.*1

Heatmap / camera loss ramp 500 optimizer steps

**C.1.2. Training Data**

Table C.2 reports training data and sampling probabilities. We draw EgoLive, Lightwheel, and EgoStandard

from larger pools by stratifying tasks and scenes, and reserve unseen scenes and workers for validation.

For UmeTrack, we use videos from the "real" subset’s cam1 and cam2, in which the hand is visible. We

deliberately exclude EgoDex \[165\] from the training mixture because the native ARKit annotations we

inspected have overly long skeletal bones and inconsistent 3D-to-image alignment. For action learning, we

instead re-estimate hand poses from EgoDex videos with our model, as described in Section 2.5.3. Figure C.1

illustrates the thirteen sources and the selected UmeTrack views.

**Preprocessing.** We remap fisheye inputs from HOT3D Aria, Re:InterHand, and UmeTrack to pinhole

canvases, and apply fixed photometric processing to Aria recordings (de-vignetting and color correction).

We standardize joints, units, handedness, and MANO conventions, using validity and existence/visibility

masks to represent each source’s annotation coverage.

**Crop and scale augmentation.** To vary apparent hand size and position, we sample coverage-aware crops

and apply one spatial transform throughout each sequence before VAE encoding. We update intrinsics, two-

dimensional targets, visibility, and rays together, preserving the camera-frame 3D geometry and articulation.

Innata-0 Technical Report

**Table C.2: Training data for hand reconstruction.** FreiHAND and RHD contribute static images; all other rows count

video frames. Duration excludes static images. Canvas dimensions are width × height, and sampling denotes source

selection probability. Validation data are excluded.

## Source Records Hours

## Canvas Sampling #Frames

ARCTIC \[166\] 184,373 1.71 672 × 480 8%

HOT3D Aria \[167\] 444,649 4.12 480 × 480 10%

H2O \[168\] 68,929 0.64 832 × 480 5%

OakInk2 \[169\] 935,260 8.66 832 × 480 8%

UmeTrack Real \[170\] 1,992 876,018 8.11 480 × 480 5%

EgoLive \[171\] 6,823 5,390,474 50.28 480 × 480 11%

Lightwheel 6,452 5,309,132 49.99 832 × 480 11%

SHOW3D \[172\] 3,162 3,026,568 28.02 384 × 480 10%

EgoStandard \[173\] 6,493 5,309,250 49.99 832 × 480 11%

AssemblyHands \[174\] 697,054 6.46 640 × 480 6%

Re:InterHand \[175\] 21,315 0.59 480 × 480 5%

FreiHAND \[176\] 32,560 32,560 — 224 × 224 5%

Rendered Handpose Dataset (RHD) \[177\] 41,258 41,258 — 320 × 320 5%

**100,640 22,263,022 frames** —

**Total** **+73,818 images 208.57** **100%**

## ARCTIC

**HOT3D Aria**

## UmeTrack Real

## EgoLive

cam1

cam2

## EgoStandard

## AssemblyHands

**H2O**

**OakInk2**

## Lightwheel

**SHOW3D**

## Re:InterHand

## FreiHAND

## RHD

**Figure C.1: Training-source diversity.** Our training set spans controlled capture, everyday manipulation, and synthetic

imagery. Overlaid hand skeletons are drawn from each dataset’s native annotations.

Innata-0 Technical Report

We use the base canvas for validation.

**C.1.3. Supervision and Optimization**

We supervise direct and MANO geometry, articulation, 2D joint localization and reprojection, hand existence

and visibility, and temporal smoothness. In particular, we fit MANO parameters for UmeTrack Real, Assem-

blyHands, Lightwheel and EgoStandard with episode-consistent shapes. We mask each objective by target

availability, average valid residuals per source, and combine sources using the probabilities in Table C.2.

Table C.3 lists the coefficients. We focus below on the additional distribution and camera supervision.

**Joint-distribution supervision.** A coordinate mean alone cannot distinguish a localized joint prediction

from diffuse or separated spatial support. We therefore supervise the attention-based joint distribution *𝑃*

with a Gaussian target *𝑄*centered on the annotated joint \[178, 179\]:

exp\[−*𝑑*2 *𝑖*/(2*𝜎*2)\] Ldist = JS(*𝑃, 𝑄*)*.* (C.1)

*𝑄𝑖*= *,* *𝑗*exp\[−*𝑑*2 *𝑗*/(2*𝜎*2)\] Í

Here *𝑑𝑖*measures distance from the target in grid intervals on the decoder’s endpoint grid, *𝜎*= 0*.*6, and JS

denotes Jensen–Shannon divergence. We apply this objective at native decoder times to joints with valid

image and geometry annotations, including reliably annotated occluded joints. We also supervise coordinate

means because boundary truncation can shift the Gaussian’s expectation.

**Geometry-aware camera supervision.** Equal calibration-parameter errors can produce different ray errors

across cameras. We therefore scale log-focal and normalized principal-point penalties by their bearing

sensitivities. For one axis, with normalized coordinates and bearing *𝑏*= (*𝑢*−*𝑐*)/ *𝑓*, we use

h D E i *𝑠𝑓𝜌*0*.*01(logb*𝑓*−log *𝑓★*) *𝑠𝑐𝜌*0*.*005(b*𝑐*−*𝑐★*) 3*.*8 + 4*.*1

Lcamera = *𝑟𝑛* *,*

*𝑢*−*𝑐★*

*𝑠𝑓*=

*𝑠𝑐*=1 *,*

ray cells

*𝑓★*

(C.2)

*𝑓★.*

We compute sensitivities from calibrated intrinsics and apply them outside SmoothL1, denoted by *𝜌𝛿*with

transition *𝛿*, then average over valid cameras and both axes. We also supervise the resulting unit rays with

cosine distance. RHD contributes only joint and image supervision. For both camera and distribution losses,

we use the ramp *𝑟𝑛*= min(1*,* (*𝑛*+ 1)/500) at zero-based optimizer step *𝑛*.

**Table C.3: Objective coefficients.** We average each component over its valid targets per source. The camera and

distribution terms use the 500-step ramp *𝑟𝑛*.

## Target Residual / branch

## Coefficient

Wrist-relative joints Direct / MANO mean absolute error 10/10

Camera-frame joints Direct / MANO mean absolute error 2*.*5/2*.*5

Camera-frame wrist Direct / MANO mean absolute error 1/1

MANO rotations Geodesic / rotation-matrix error 1/1

MANO shape / translation Parameter mean absolute error 0*.*1/1

Image joints / wrist / projection Normalized coordinate absolute error 1/0*.*5/1

Existence / visibility Binary cross-entropy 0*.*5/0*.*25

Temporal joints Valid-triple second difference 0*.*5

Unit-ray direction Cosine distance

Log focal / principal point Jacobian-scaled SmoothL1 3*.*8*𝑟𝑛*/4*.*1*𝑟𝑛*

Auxiliary translation Bearing-path *𝑋𝑌*absolute error

Out-of-sight orientation Global geodesic + matrix error 1/32

Joint readout distribution Gaussian-target JS divergence 0*.*1*𝑟𝑛*

Innata-0 Technical Report

We optimize LoRA, patch embedding, decoder, and heads with AdamW while keeping the VAE and base

backbone frozen. Table C.1 gives the optimization and loss-ramp schedules. During inference, to reduce

repeated computation in long recordings, we encode each video once and batch overlapping reconstruction

windows with a resident model. We use calibrated FP8 kernels for selected backbone and VAE operations

and FP16 for the VAE input, output, and latent projection.

**C.1.4. Sequence Reconstruction and Global Consistency**

Independent window estimates can introduce shape and scale drift as image support changes. We extend

ACE’s window-level shape prior to the full continuous segment, estimating one shape per hand and a shared

camera before regenerating geometry. We first fuse overlapping predictions at their source timestamps,

combining rotations in rotation space.

To reduce the influence of unreliable frames, we weight each shape estimate by hand existence *𝑒𝑡ℎ*, visibility

*𝑣𝑡ℎ*, and a gate *𝑔𝑡ℎ*for confidence, image support, and projection consistency. We then refine the shared

shape by Huber reweighting:

1*.*5 *𝑤*(*𝑘*)

*𝑤𝑡ℎ*= *𝑒*2 *𝑡ℎ𝑣*2 *𝑡ℎ𝑔𝑡ℎ,* *𝑡ℎ*= *𝑤𝑡ℎ* e

*𝑤*(*𝑘*)

Í *𝑡ℎ𝜷𝑡ℎ* *𝑡*e *.* *𝑤*(*𝑘*) Í *𝑡*e *𝑡ℎ*

*ℎ,*(*𝑘*+1) =

*𝜷*

*,*

max(1*.*5*, 𝑑*(*𝑘*) *𝑡ℎ*)

(C.3)

We initialize each parameter with its weighted median and standardize residuals using the fixed per-

parameter scale max(1*.*4826 MAD*,* 0*.*05), using weighted median absolute deviations from that initial

estimate. The distance *𝑑*(*𝑘*) *𝑡ℎ*is the root-mean-square standardized residual from the current shared shape. If

gating supplies no reliable frames, we use equal base weights in the same robust estimate.

For predicted cameras, we apply the same procedure to log focal lengths and normalized principal points on

the source canvas, using the maximum left/right hand weight per frame and respective scale floors of 0.01

and 0.002. We use supplied intrinsics for calibrated sequences.

**Geometry regeneration and translation refinement.** Updating shape and calibration changes the hand’s

image projection. We regenerate MANO geometry from the shared shape and refine translation against

two-dimensional anchors a*𝑡ℎ𝑗*, balancing image alignment with a prior around the original placement of

regenerated points Q*𝑡ℎ𝑗*:

 *𝜋𝐾*(Q*𝑡ℎ𝑗*+ t*𝑡ℎ*) −a*𝑡ℎ𝑗* +1

*𝜔𝑡ℎ𝑗𝜌*

∑︁

min

2

*𝑗*

t*𝑡ℎ*

t*𝑡ℎ*−tprior

(C.4)

Σ−1 *.*

2

*𝑡ℎ*

Here *𝜌*is Huber loss, *𝜔*combines anchor support and hand reliability, and Σ specifies lateral and depth prior

scales. We optimize translation while fixing articulation and rotation, enforce positive depth, and bound

wrist-depth changes. With insufficient anchors, we preserve the original projected wrist and depth.

We export timestamp-aligned joints, MANO parameters, intrinsics, and confidence scores for action-data

preparation in Section 2.5.3. Figure C.2 summarizes the refinement.

**C.1.5. Qualitative Examples**

Figure C.3(a) shows model reconstructions of bimanual manipulation in EgoStandard, EgoDex, and H2O.

Panels (b) and (c) compare the reconstructions with the released annotations. In the OakInk2 example, the

released joints project across the tabletop, away from the visible hands. In the EgoStandard example, the

released right-hand joints project below the partially occluded hand. In both cases, the reconstructed joints

align more closely with the visible hands. These examples motivate applying dataset-specific thresholds to

annotation–image agreement to flag and filter noisy supervision during data curation.

Innata-0 Technical Report

## Overlapping window estimates

Pose, shape, camera, anchors, confidence

## Shared left / right hand shape

Robust confidence-weighted aggregation

## Regenerate MANO

## Refine translation

Fixed shape

Per-frame articulation and rotation

Anchors and translation prior

Positive hand depth

## Shared camera

Known calibration or robust camera estimate

## Motion supervision

Consistent joints and wrist

World trajectories and Hand32

**Figure C.2: Sequence-level consistency.** We aggregate reliable window estimates into shared hand shapes and

calibration, regenerate geometry, and refine translation against image anchors.

## (a) Model reconstructions across datasets

EgoStandard

EgoDex

**(b) OakInk2: Released joints misaligned with the image**

RGB observation

Released annotation

H2O

Model reconstruction

**(c) EgoStandard: Right-hand annotation misaligned with the image**

RGB observation

Released annotation

Model reconstruction

**Figure C.3: Qualitative hand reconstruction across datasets.** (a) Model reconstructions on EgoStandard, EgoDex,

and H2O. (b,c) RGB observations, released joint annotations (cyan), and model reconstructions (pink), shown from left

to right for OakInk2 and EgoStandard, respectively. Joint overlays use the provided camera calibration.

Innata-0 Technical Report

**C.2. Dexterous State and Action Details**

**C.2.1.** Hand32 **Definition**

Following the functional alignment principle of FAAS \[29\], Hand32 assigns slots by finger, joint level, and

motion function. Different hands can therefore share an articulation format without identical mechanical

structures: index-finger flexion, for example, can occupy the same slot despite different mechanisms.

Table C.4 gives the slot definitions.

**Table C.4:** Hand32 **slot definitions.** Entries are zero-based slot indices; angles use radians. **FE** denotes

flexion/extension and **AA** abduction/adduction. **CMC**: carpometacarpal; **MCP**: metacarpophalangeal; **IP**:

interphalangeal; **PIP**/**DIP**: proximal/distal interphalangeal. Slot 31 is reserved for a declared embodiment-specific

extension.

Finger Joint FE AA Twist

CMC

Thumb MCP IP — —

MCP

Index PIP — DIP — —

MCP

Middle PIP — DIP — —

MCP

Ring PIP — DIP — —

MCP

Little PIP — DIP — —

**C.2.2. Mapping Dexterous Hands to** Hand32

We map each hand’s articulation to Hand32 by motion function rather than native joint numbering. Several

mechanical joints may contribute to one reference coordinate. Validity masks mark unsupported motions,

and special mappings retain motions specific to each hand. Table C.5 lists the device mappings.

**Table C.5:** Hand32 **mappings for representative dexterous hands.** Slot lists give State coverage; Shadow Action

additionally excludes slot 25. Special mappings apply only to the listed hand.

Hand Mapped slots Special mapping

Sharpa Wave 1–4, 6–9, 11–14, 16–19, 21–25, 31 31: little CMC

DexHand021 1–4, 6–9, 11–14, 16–19, 21–24 —

Allegro 1–4, 6–9, 11–14, 16–19 Four functional digits

Orca 1–4, 6–8, 11–13, 16–18, 21–23, 31 31: internal wrist

Revo2 2–4, 7–8, 12–13, 17–18, 22–23 —

RH56DFX 2–4, 7–8, 12–13, 17–18, 22–23, 26 26: extra thumb flexion

RH5DG2 2–4, 6–9, 11–14, 17–19, 22–24, 26 26: thumb DIP

Schunk 2–4, 6–9, 12–14, 16–19, 21–24, 26, 31 26: thumb hinge; 31: coupled palm-side motion

Shadow 1–4, 6–9, 11–14, 16–19, 21–25, 30–31 30/31: internal wrists

Wuji 1–4, 6–9, 11–14, 16–19, 21–24 —

Ability 2–3, 7–8, 12–13, 17–18, 22–23 Retain recorded mimic commands

LEAP 1–4, 6–9, 11–14, 16–19 Four functional digits

Innata-0 Technical Report

**C.2.3. Action-Learning Sources and the** Ego128 **Layout**

Table C.6 lists the data sources used for action learning in Section 2.5.2 and Section 2.5.3. Instrumented

human and glove recordings supply additional hand measurements and, where available, tactile observations.

**Table C.6: Human and dexterous hand demonstration sources for action learning.** "Before filtering" counts local

input episodes. "After filtering" counts retained training fragments in the indicated releases, including the effect of split

selection. Hours use the original recording timeline, counting synchronized views once. EgoVerse is restricted to human

recordings with a shorter side strictly above 480 pixels in our September 8, 2026 snapshot.

Before filtering After filtering

Source Episodes Hours Fragments Hours

*Egocentric human demonstrations*

EgoDex \[165\] 314,839 721.93 303,391 700.80

EgoLive \[171\] 971,045 1,675.46 915,403 1,592.18

EgoPro \[173\] 175,284 1,035.85 170,476 1,011.70

EgoStandard \[173\] 1,185,239 5,687.81 1,160,797 5,589.46

EgoVerse \[180\] 89,690 101.74 80,406 94.47

Lightwheel (in-house) 2,002,511 4,235.84 1,322,146 2,819.34

*Instrumented human and glove demonstrations*

Xspark-HumanTouch \[181\] 17,608 132.75 17,576 132.30

PaXini OmniSharing \[182\] 44,176 335.34 41,508 317.44

SynData (glove) \[183\] 36,780 145.46 35,303 120.39

*Dexterous robot demonstrations*

FTP-1 \[18\] 9,328 73.16 8,098 66.49

SharpaDex \[184\] 28,993 299.96 28,403 294.04

RoCo Task Board Assembly \[185\] 22.79 22.65

Robotic Origami Challenge \[186, 187\] 1,845 101.39 1,821 100.12

T-Rex \[132\] 5,464 50.68 5,254 48.53

HRDexDB (robot) \[188\] 1,630 9.20 1,592 8.15

Bench2Dex \[80\] 1,300 12.55 1,281 12.37

4,886,294 14,641.91 **4,094,026 12,930.43**

**Total**

**Table C.7: Ego128 State and Action.** Indices use zero-based, half-open intervals. Wrist and camera poses use the

nine-dimensional position–rotation encoding. Hand articulation targets are absolute angles at the next contiguous

observation.

**State at** *𝑡* **Action from** *𝑡*

**Channels** **Group**

pose9(*𝑋𝐿* pose9(*𝐷𝐿*

\[0*,* 9) Left wrist *𝑡*) *𝑡*)

pose9(*𝑋𝑅* pose9(*𝐷𝑅*

\[10*,* 19) Right wrist *𝑡*) *𝑡*)

*𝑞𝐿* *𝑞𝐿* *𝑡* *𝑡*+1

*𝑞𝑅* *𝑞𝑅* *𝑡* *𝑡*+1

\[20*,* 52) Left Hand32

\[52*,* 84) Right Hand32 pose9(*𝑆𝐶* pose9(*𝐷𝐶*

\[84*,* 93) Main camera *𝑡*) *𝑡*)

9, 19, \[93*,* 128) Reserved Zero, inactive mask Zero, inactive mask

The Ego128 State and Action layouts in Table C.7 use the camera-relative wrist and anchored camera

quantities defined in Equation 2; wrist targets *𝐷ℎ* *𝑡*follow the local-increment convention in Equation 1 at

the canonical wrist. Each pose is encoded as pose9(*𝑇*) = \[p; R:*,*1; R:*,*2\], with translation in meters; hand

Innata-0 Technical Report

articulation is in radians. State records current articulation and Action records absolute articulation at the

next contiguous observation.

## D. Tactile Sensing

**D.1. Tactile Data Processing Details**

**D.1.1. Surface Calibration and Source Preparation**

**Calibration tool.** The operator first aligns source geometry to neutral MANO by a whole-hand similarity

transform, then adjusts each sensor module’s position, orientation and geometric scale before surface

snapping. Review checks finger/phalanx identity, palmar/dorsal placement and local directions in neutral

and articulated poses. PaXini uses 15 modules and 1,005 samples/hand; HumanTouch uses 360 assigned

atlas samples/hand. Source pixels or taxels retain their original identifiers.

Each attachment stores a triangle *𝑓𝑖*, barycentric weights *𝜷𝑖*, and neutral contact frame *𝑄*0 *𝑖*. Posed locations

are

∑︁

∑︁ *𝛽𝑖𝑘𝑉𝑓𝑖,𝑘*(*𝑡*)*,*

*𝑘*=1

*𝑥𝑖*(*𝑡*) =

*𝛽𝑖𝑘*= 1*,* *𝛽𝑖𝑘*≥0*.* (D.1)

*𝑘*

0*𝑞*0

The tangent is transported as *𝐴𝑡𝐴*+ *𝑥*, using the neutral/posed triangle edge matrices, then orthogonalized

against the posed normal. The resulting *𝑄𝑖*has tangent-X, tangent-Y and normal-Z columns; local vectors

map as *𝑄𝑖𝑔𝑖*. Automated checks enforce unique IDs, valid triangles, barycentric reconstruction and *𝑄𝑖*∈*𝑆𝑂*(3).

Left/right bindings are reviewed separately. Geometry, topology and calibration hashes identify caches.

**Source preparation.** Table D.1 lists source-specific observations. Normal-only response *𝑎𝑖*forms *𝑎𝑖𝑛𝑖*along

its mapped normal. The Sharpa Step4f-v2 cache subtracts the first-frame baseline, retains positive residuals

of at least 8, requires 0.5% active area, and confirms contact after four frames with offline onset backfill;

release is immediate. These settings are specific to that cache version. Coverage, contact and feature validity

are stored separately; only covered no-contact regions supply negative presence labels.

**Table D.1: Representative tactile-source adapters and coverage rules.** Signal interpretation, surface correspondence,

and coverage are recorded independently.

Source / layout Mapped observation Coverage handling

Local directional array responses; calibrated

PaXini glove Separate left/right IDs; palm and finger bindsurface anchors ings retained 360 assigned samples/hand; padding ex-

HumanTouch atlas Relative normal response cluded

Sharpa FTP Optical fingertip response Thumb/index/middle; ring/little invalid Declared hand/finger tiles and mapping ver-

RoCo / Origami / T-Rex Source fingertip deformation streams sion

Bench2Dex Surface-aligned geometric contact signal \[80\] Hand-specific sensing surface and contact validity

Single tactile pad Source-supported pad observation Assigned index-region role Right thumb/index roles; other regions

UniVTac two-jaw layout Two separately mapped sensing faces masked

**D.1.2. Proxy Construction and Encoding**

For each region, freeze origin *𝑜𝑟*, right-handed basis *𝐵𝑟*and scale *ℓ𝑟\>* 0. Positions, UV coordinates and loads

are *𝑟𝑓𝑀* *𝑦𝑖*= *𝐵*⊤ *𝑢𝑖*= (*𝑦𝑖,𝑥, 𝑦𝑖,𝑦*)⊤/*ℓ𝑟,* *𝑓𝑖*= *𝐵*⊤ (D.2) *𝑟*(*𝑥𝑖*−*𝑜𝑟*)*,* *𝑖.*

Innata-0 Technical Report

UV is dimensionless; area and moment arms use three-dimensional geometry. Table D.2 gives the complete

layout.

**Table D.2: Regional proxy layout.** Index ranges are zero-based and half-open. Feature validity is recorded separately.

Indices Width Symbol Definition

\[0*,* 2) 2 Geometric UV center *𝑐*

\[2*,* 4) 2 ̄*𝑐* Load-weighted UV center

\[4*,* 7) 3 Local resultant load *𝐹*

\[7*,* 10) 3 Moment about the load-weighted 3D center *𝜏*

\[10*,* 11) 1 Active support area *𝐴*

\[11*,* 14) 3 Stable oriented extent and anisotropy encoding *𝑏*

\[14*,* 20) 6 symvec(*𝐶*) Traction covariance

\[20*,* 23) 3 symvec(*𝑆*) Load-weighted UV covariance

\[23*,* 26) 3 Peak traction vector *𝑡*peak

\[26*,* 28) 2 Peak UV location *𝑢*peak

For valid contact samples I, support areas *𝑎𝑖\>* 0, and *𝑤𝑖*= max(∥*𝑓𝑖*∥2*, 𝜖*), compute

*𝑐*=1

*𝑖𝑤𝑖𝑦𝑖* Í ̄*𝑐*= ( ̄*𝑦𝑥,*  ̄*𝑦𝑦*)⊤/*ℓ𝑟,* ̄*𝑦*= *,* *𝑢𝑖,* *𝑖𝑤𝑖* Í

*𝑖*

∑︁

|I|

∑︁

*𝐹*=

∑︁ *𝑓𝑖,* *𝜏*=

*𝑖*

∑︁ (*𝑦𝑖*− ̄*𝑦*) × *𝑓𝑖,* *𝐴*=

*𝑖*

(D.3) *𝑎𝑖.*

*𝑖*

Here *𝑓𝑖*is a sample load; calibrated pressure/traction is multiplied by physical support area first. Vertex

support can use one third of incident triangle areas, or calibrated native areas when available. Uncalibrated

inputs retain source-response units.

Principal UV axes give extents *𝐿*≥*𝑊*and angle *𝜃*modulo *𝜋*. The stable shape descriptor is

*𝑏*= \[*𝐿*+ *𝑊, 𝜂*cos(2*𝜃*)*, 𝜂*sin(2*𝜃*)\]*,* (D.4) *𝜂*= (*𝐿*−*𝑊*)/(*𝐿*+ *𝑊*)*.*

Singleton or zero-extent contacts use zero shape descriptors. With traction *𝑡𝑖*= *𝑓𝑖*/*𝑎𝑖*and *𝜇𝑡*=Í *𝑖𝑎𝑖𝑡𝑖*/*𝐴*,

*𝐶*= *𝐴*−1 ∑︁

*𝑎𝑖*(*𝑡𝑖*−*𝜇𝑡*)(*𝑡𝑖*−*𝜇𝑡*)⊤*,*

*𝑖*

*𝑤𝑖*)−1 ∑︁

∑︁

*𝑆*= (

*𝑖*

*𝑖*

(D.5)

*𝑤𝑖*(*𝑢𝑖*− ̄*𝑐*)(*𝑢𝑖*− ̄*𝑐*)⊤*.*

Packing orders are (*𝑥𝑥, 𝑦𝑦, 𝑧𝑧, 𝑥𝑦, 𝑥𝑧, 𝑦𝑧*) for *𝐶*and (*𝑢𝑢, 𝑢𝑣, 𝑣𝑣*) for *𝑆*. The peak is *𝑖*∗= arg max*𝑖*∥*𝑡𝑖*∥2, storing

(*𝑡𝑖*∗*, 𝑢𝑖*∗). Empty contacts use zero proxy storage and disabled contact-attribute losses.

**Numerical encoding.** Offline source normalization uses train-split statistics and shared scales for coupled

XYZ components. Proxy encoding additionally uses full-region sample count, spatial scale and support area

to scale resultant, moment and geometric fields. Normalizer identity and inverse parameters are recorded.

Proxies computed after dense-field clipping need not be affine-invertible to raw proxies, so both views are

retained. The training reader validates published values and timestamps without repeating calibration or

normalization fitting.

**D.2. Tactile Modeling Details**

**D.2.1. Inputs and Temporal Alignment**

The input combines independent proxy/presence projections with source and anatomical metadata:

*𝐻*(0)= *𝐸𝑝*(*𝑝𝜎*⊙*𝑀*in *𝑝*) + *𝑔𝑧𝐸𝑧*(*𝑧𝜎*⊙*𝑀𝑧*)

(D.6)

+ *𝑒*sensor + *𝑒*normalizer + *𝑒*part + *𝑒*role + *𝐸𝑠*(*𝑠, 𝑀𝑠*) + *𝑒*modality*.*

Innata-0 Technical Report

The learnable gain starts at *𝑔𝑧*= 0*.*1; role distinguishes history/target. Part IDs are *𝑟*+ 64*ℎ*, with *𝑟*= 0*, . . . ,* 4

from thumb to little finger and *ℎ*= 0*,* 1 for left/right. Projection routes and normalizer IDs are separate.

The configuration uses nine real observations per available modality and a 1.2-second target horizon. Target

rows follow a half-open interval; the anchor row can appear in both context and target under distinct roles.

Missing history is rejected and padded targets are invalid. Different native rates yield different history

durations. The loader uses Eq. (8) with floating-point timestamps and spatial rotary coordinates (*𝑟, ℎ*).

Historical pose context uses the corresponding State; target context uses current State.

**D.2.2. Loss Implementation**

Proxy and presence reduce over separate valid-element counts:

MSE*𝑀*(ˆ*𝑣, 𝑣*∗) =

*𝑗*)2 *𝑗𝑀𝑗*(ˆ*𝑣𝑗*−*𝑣*∗

Í

(D.7) *𝑗𝑀𝑗*) *.*

max(1*,*Í

Invalid entries remain zero before and after noise interpolation. The auxiliary BCE readout uses the presence

decoder with detached hidden states:

*ℓ𝜎*= 2 *𝑧𝜎*−*𝜎𝐷𝑧*(stopgrad(*𝐻𝜎*)) (D.8) *.*  

Thus, BCE updates that decoder, while flow losses train the ordinary encoder/Transformer/decoder paths.

In Eq. (7), *𝜆𝑧*= 0*.*25 and *𝜆*BCE = 0*.*02. An additional 0*.*05*𝐿*geo penalizes reconstructed UV centers:

*𝑗*∈U*𝑀𝑝,𝑗*\[max(|ˆ*𝑝*0*,𝑗*| −1*,* 0)\]2

Í

ˆ*𝑝*0 = *𝑝𝜎*−*𝜎*ˆ*𝑣𝑝,* U = {0*,* 1*,* 2*,* 3}*.* (D.9) *,*

max(1*,*Í *𝑗*∈U*𝑀𝑝,𝑗*)

*𝐿*geo =

The penalty is soft. The presence gate is applied once at final readout, with raw outputs retained for

diagnostics.

## E. Infrastructure Details

**E.1. Experimental Conditions**

The diagrams show four token types (U/V/A/T) across three towers. The Action and Tactile Generation

Tower places A before T. The historical measurements use no tactile tokens (*𝑇*= 0) and span different

workloads and implementation snapshots; their gains cannot be combined into a speedup for the released

model. Table E.1 lists the training comparisons, Table 2 the utilization configurations, and Table E.3 the

inference protocols. Throughput windows exclude startup and compilation; training time excludes offline

preprocessing and storage.

**96K configurations.** The production configuration uses shard16/replica8/GA2 on 128 GPUs. Historical

rank-0 summaries report roughly 18.5 samples/47 s for 64K offline and 15 samples/35 s for 96K offline:

approximately 0*.*394 →0*.*429 samples/s/GPU, or 8.9% higher throughput. These stage summaries are

rounded; exact averaging windows were not retained. The later FA3 benchmark adapts the 96K recipe to

eight GPUs, shard8/replica1, a read-only checkpointer, and the recorded kernel build. At the same U/V

capacity, peak allocated memory is 64.13–64.22 GiB; this is not a matched shard8/shard16 capacity ablation.

A separate compiler fix sets the reduction split size to 32: the failing tile needed 278,688 bytes, exceeding

the 232,448-byte shared-memory limit.

Innata-0 Technical Report

**Table E.1: Training studies and implementation scope.** All GPUs have 80 GB memory. Optional experiments do not

establish that these paths trained the released checkpoints. U/V/A/T denote understanding/video/action/tactile

capacities; T is zero in these historical studies.

## Study / role Workload and implementation

Static execution / Three-tower DROID, width\_only\_1b,

configured training path without state conditioning. Frozen World Understanding Tower; SDPA, routed projections; PyTorch 2.10/CUDA 13.0

Grouped FA3 / T2V, eight GPUs, shard8/replica1, GA2,

experiment U3,072/V98,304; PyTorch 2.10/Triton 3.6. Kernel source 6c9c171a. Tested revision f6447a5d

## Measurement scope

Eight GPUs, online VAE, BF16,

full recomputation, global batch size 32;

three runs/configuration,

updates 11–40; Table E.2

Same-fork split/grouped comparison,

one run each, ten warmup and thirty

timed updates; rank-0 kernel counts from two

separate profiled updates

ODC / experiment T2V, eight GPUs, shard8, GA2, online VAE, One 100-update run per arm; timing over 64K; snapshot 016ac4e6 51–94, traces over 96–98 across eight GPUs

Reassignment / T2V, eight GPUs, replica4/shard2, GA4, Four packs/rank/window, 0.2 s search budget; seventeen cohort-matched updates,

prototype offline VAE; U512/V32,768 three excluded

Shared loader / Action, eight GPUs, 23 sources, same i8800 weights/Wan2.2 VAE, seed42;

adopted in tested recipe 74,368-token budget, shard8/GA2

Complete updates; W&B and checkpoint

writes disabled. Compile, repeat, all-column

and background controls as in Figure 8

Offline latents / Four GPUs, shard4, BF16; Two captured rank-0 updates; shows VAE-path

T2V path U19,456/V25,600; online/offline catalogs removal, not a matched end-to-end speedup

**Table E.2: Static-execution ablation in Figure 6**. The global batch size is fixed at 32. Fixed-capacity rows use

U/V/A/T capacities of 512/2,688/128/0 tokens per pack. Times are the median and range of three run-mean

complete-update times. Workers are counted per rank. Prefetch is the factor per worker. The variant name does not

specify total model parameter count.

## Stage Pack GA

**Capacity** **Compile** **Workers / prefetch** **s/update \[range\]**

Baseline 1 4 Dynamic Off 8/2 3.320 \[3.305, 3.323\]

Packing 4 1 Dynamic Off 8/2 1.429 \[1.420, 1.429\]

+ Fixed 4 1 Fixed Off 8/2 1.042 \[1.037, 1.045\]

+ Compile 4 1 Fixed Static 8/2 0.871 \[0.866, 0.873\]

+ Workers 4 1 Fixed Static 18/2 0.819 \[0.811, 0.822\]

**Table E.3: Historical three-tower inference protocols.** These exclude state and tactile inputs and differ from the

baseline; GPU cost uses mean duration. Its twenty-observation, two-repeat quality check is separate from timing.

current Ray backend. The CFG parallelism study uses equally weighted input/block p50 summaries with an interpolated

## Study Inputs and execution

CFG 80 GB GPU; width\_only\_1b; 960 × 640, 41 frames/40 actions, 6,600 video tokens; five sampling steps at a CFG scale of 1.5; action-only

FFN reuse Three timing inputs; separate six-task quality set; one GPU, dual CFG branches, ten denoiser evaluations

Queue Four one-GPU replicas; 128 requests/configuration/rate; fixed-interval arrivals, client concurrency eight, eight-second deadline

## Timer / repetitions

From image preparation to action delivery on CPU;

three ABA blocks, two inputs, three warmup and

twenty timed requests per input/profile;

excludes startup/HTTP

Synchronous execution after preparation, excluding

pairs/input/session

preparation/HTTP; two sessions, twenty-four AB/BA

Timely responses per allocated GPU per wall time

from launch to final drain; one finite replay

per configuration/rate

Innata-0 Technical Report

**E.2. Execution Mechanisms and Tradeoffs**

**E.2.1. Grouped Attention**

The upstream FA3 variable-length interface takes separate cumulative query and key offsets and one causal

setting per call \[189\]. Causal and full attention therefore require separate calls. We retain the offsets and

pass a device-resident vector of causal flags, one per segment. U queries attend causally to U, and generation

queries attend to all valid context in the same sample. The descriptor packs *𝐺*= *𝑉*+ *𝐴*+ *𝑇*and keeps A

before T in the Action and Tactile Generation Tower. Mode-aware sorting changes tile dispatch order while

preserving segment identity (Figure E.1).

**(a) Packing and scheduling** **World Understanding** **World Prediction** **Action and Tactile Generation**

## Segment descriptor

Q K/V c\[b\]

## Q

U G = V + A + T

U U

G 0 U + G Q/K offsets

## K/V

U U V A T

Duplicate U K/V. A precedes T.

Tile dispatch (m, h, b)

## Mode-aware order

*keyb* =*NbBN* −*cbMbBM*

sorted v → physical b → c\[b\]

modified native

**(b) Mixed forward kernel · SM90**

## Producer: K/V loading

**causal · c\[b\] = 1** **full · c\[b\] = 0**

## m

## m

K/V tile n

K/V tile n

Prune future tiles All valid tiles

TMA → shared K/V buffers

Bounds depend on c\[b\]

## (c) Backward: flat API

## Mixed backward kernel

c\[b\] → m bounds + mask

Preprocess

row statistics

dQ / dK / dV

Separate tile scheduler

## Consumer: tile compute

**c\[b\]** → **mode-specialized MMA**

## Mask

GMMA

causal: bounds + triangle

full: bounds

*QKT*

K/V loop

GMMA · PV

Online softmax

O, LSE → unpack

## Unpack + sum

*dKU* = *dK*(*U*)

+ *dK*(*G*)

*U*

Postprocess

*U*

*dVU* = *dV*(*U*)

+ *dV*(*G*)

*U*

*U*

**Figure E.1: Grouped FA3 internals.** (a) U and G = V + A + T form causal and full-attention segments; A/T share the

Action and Tactile Generation Tower’s attention projections, with A first. Flag c\[b\] identifies physical segment b. Q/K

scheduler dispatches query tile m, head h, and segment b; one forward main kernel uses mode-specific bounds and

masks. (c) The all-gradient flat API uses a mixed backward main kernel and a separate scheduler. Pre/postprocessing

remain separate; framework autograd sums gradients for duplicated U keys and values. Tile grids are schematic.

offsets are retained during mode-aware sorting; *𝑀*/*𝑁*count query/key tiles, and *𝐵𝑀*/*𝐵𝑁*give tile sizes. (b) The persistent

The forward pass uses one main kernel with mode-specific tile bounds and masks. The backward pass uses a

separate mixed scheduler and accumulates gradients for duplicated U keys/values; packing, preparation,

and gradient conversion remain separate. In the historical T2V trace, forward main-kernel launches decrease

576 →288 and backward launches 288 →144. One unprofiled comparison reports median 41*.*410 →

41*.*311 s/update: long generation attention dominates runtime despite fewer dispatches.

**E.2.2. On-Demand Communication**

FSDP parameter all-gather requires peers to enter the same collective. We integrate On-Demand Communi-

cation (ODC) \[47\] with FSDP2 and synchronous gradient accumulation, allowing a ready worker to read

published shards without waiting for each owner’s model worker. Node-local CUDA IPC transfers still require

Innata-0 Technical Report

copy completion. Gradient senders write to inboxes and signal CPU helpers, which schedule accumulation

and acknowledge when buffers can be reused; NVSHMEM provides control signaling \[190\]. The optimizer

still waits for all expected contributions, replica reduction, and clipping (Figure E.2).

**(a)  Layer dependency: collective vs. published state**

Worker 0

layer *ℓ*

All-gather

rendezvous

Worker 1

layer *ℓ*

**(b)  Chunk handoff: tensors on GPU, service on host**

*W*(*k*)

Worker *r*

read layer *ℓ*

*i*

published

Owner worker

No layer match layer *ℓ*′

GPU 0 GPU 1

IPC read

*W*(*k*)

*W*(*k*)

Layer buffer

Copy completes FWD / BWD

*g*0→0

Write chunk *G*1 + *g*0→1 inbox\[0\]

*g*0→1

inbox\[0\]

Host Peer stream

control

wait ACK

ACK → reuse + proceed

**(c)  Update boundary: all layers × accumulation microbatches**

Publish *W*(*k*)

zero *G* / barrier

Read / compute

submit / ACK

Model *ℓ*′

GPU add

Request

## CPU helper

poll / enqueue / sync / count

Replica reduce / clip

Exchange counts

drain owner inboxes

update *W*(*k*+1)

*Ci* =∑

*rnr*→*i*

Fixed parameter version *k* Reduce only if replicated

**Figure E.2: ODC dependencies at two scales.** (a) A collective requires both workers at layer *ℓ*; a peer read requires

the owner’s published shard, not its worker at *ℓ*. (b) Same-node handoff separates GPU buffers from the CPU helper.

*𝑊*(*𝑘*) /*𝐺𝑖*are owner *𝑖*’s parameter/gradient shards; *𝑔𝑟*→*𝑖*is sender *𝑟*’s contribution. Local contributions use the same inbox

protocol (helper 0 omitted). Requests/ACKs carry control; solid arrows carry tensors. (c) Update *𝑘*holds *𝑊*(*𝑘*)fixed

across layers and GA microbatches; submitted counts *𝑛𝑟*→*𝑖*must match completed count *𝐶𝑖*before the optimizer.

Geometry is schematic.

*𝑖*

Table E.4 summarizes communication changes over updates 96–98. In a separate unprofiled window on

eight GPUs, shard8/GA2 with online VAE takes 25*.*21 →27*.*36 s/update over updates 51–94 (throughput

−7*.*84%; one run/arm). Inbox handling, requests, and completion add overhead; overlapping trace durations

cannot be subtracted from wall time to estimate net savings. ODC removes layerwise rendezvous, but this

workload runs slower and has not passed numerical acceptance (Appendix E.5).

**Table E.4: ODC communication changes.** Eight-GPU trace-event totals over updates 96–98. These counts describe

protocol changes, not saved critical-path time.

## Event Native FSDP

## ODC

Parameter all-gather 3,536

Shard reduce-scatter 1,776

All-reduce

NVSHMEM request / wait 0 / 0 41,856 / 41,856

Innata-0 Technical Report

**E.2.3. Workload Reassignment**

At fixed physical capacity, valid attention work depends on sample layout (Figure E.3). For sample *𝑝*, define

*𝐺𝑝*= *𝑉𝑝*+ *𝐴𝑝*+ *𝑇𝑝*; with causal U and full generation queries, the total number of visible query–key pairs is

*𝑈𝑝*(*𝑈𝑝*+ 1)

∑︁

A =

*𝑝*



+ *𝐺𝑝*(*𝑈𝑝*+ *𝐺𝑝*)

*.*

At fixed buffer size, dense projections and FFNs perform largely fixed work. Our prototype holds the HSDP *𝑝*, Í *𝐺*2

mesh fixed and fits stage costs fromÍ*𝑈*2 *𝑝*, and Í*𝑈𝑝𝐺𝑝*, complementing parallelism and scheduling

methods such as Hydraulis \[48\], ByteScale \[49\], and DistTrain \[50\].

## (a)  Equal capacity, different attention work

One sample Two samples

≠

*N* tokens *N* tokens

U V A T masked

## (c)  Bounded window: critical-pack swap

## Incumbent

*t*0 *t*1

*b*↔*c*

c a+b

*r*0

b a+c

*r*0

d e+f

*r*1

d e+f

*r*1

## (b)  Stage-critical shard model

Replica *r* × shard *s*

*s*0 *s*1

*r*0 *L*0

*r*1 *L*1

*sL U*

*Lr* =max

*sL G*

*r*,*s*+max

*r*,*s*

*G* = *V* + *A* + *T* · outlines: stage maxima

## Candidate

*L*′*t* \<∑

∑

*Lt*

*t*0 *t*1

*t*

*t*

Same occurrences

Valid capacities

Weight check

required

**Figure E.3: Cost-aware reassignment.** (a) Packs with equal capacity have different visible U/V/A/T attention areas, in

that sequence order. (b) Stage-cost model: each replica *𝑟*is limited by its slowest shard *𝑠*in each cost component;

*𝐺*= *𝑉*+ *𝐴*+ *𝑇*denotes generation work, not a separate attention operation. (c) Two replicas with one shard each:

columns are microbatches *𝑡*, rows are ranks, a–f are samples, and bars show predicted costs. Swapping b/c lowers the

sum of column maxima *𝐿𝑡*while preserving occurrences and capacities; red outlines mark maxima. Loss-weight

invariance requires a separate check. All geometry is schematic.

Starting from sequential packing, ranks all-gather complete Python sample objects and repeat a deterministic

swap search within a time limit. With microbatch *𝑡*, replica *𝑟*, and shard *𝑠*, the fitted variable-cost objective is ∑︁

h i *𝐿𝑈* *𝐿𝐺* max *𝑡,𝑟,𝑠*+ max *.*

max

*𝑡,𝑟,𝑠*

*𝑠* *𝑠*

*𝑟*

*𝑡*

Pack latency, summed replica load, and reordering distance break ties. Checks verify capacity and sample

occurrences; equivalent sample/loss weighting across ranks and GA remains unvalidated.

The T2V experiment uses *𝐴*= *𝑇*= 0, eight GPUs, replica4/shard2, GA4, offline VAE, and four packs per

rank in each window. Across seventeen cohort-matched updates, core time decreases 20*.*7519 →20*.*4973 s

(+1*.*24% throughput). Coordination takes 0.2104 s/window, leaving +0*.*18% complete-update throughput

(*𝑝*= 0*.*468; time-saving 95% CI \[−0*.*0685*,* 0*.*1426\] s). Three updates are excluded because their cohorts

differ; held-out cost prediction gives *𝑅*2= −0*.*097. Coordination overhead and assignment quality limit

adoption.

Innata-0 Technical Report

**E.2.4. Compute and Memory Policies**

Attention-only recomputation avoids repeated FFN computation but retains more activations \[46\]. Table E.5

reports this tradeoff alongside experimental FP8 computation in the World Prediction Tower MLPs and VAE

compilation. The studies use different workloads and timing windows; their gains are not cumulative, and

FP8 model-quality validation remains incomplete.

**Table E.5: Independent studies on eight GPUs.** Recomputation uses matched input/RNG fingerprints, ten warmup

and thirty timed updates per run. FP8 quality validation remains incomplete.

## Policy / measured workload Result

## Cost and scope

Attention-only recomputation / T2V 29*.*821 →25*.*979 s/update Peak allocated memory 47*.*30 →64*.*50 GiB; three runs/mode

FP8 MLP in World Prediction Tower / T2V 45*.*944 →42*.*964 s/update Allocated memory 64*.*28 →66*.*90 GiB; one run/mode

Ahead-of-time VAE compilation / Action 12*.*173 →11*.*007 s compute Four timed updates; excludes input, transfer, compilation

**E.3. Supplementary Measurements**

**Input supply.** The compiled loader comparison uses a per-source baseline with 23 workers per rank and

prefetch factor 2 (46 legacy credits per rank). The shared pool uses four workers per rank and a budget

of *𝐾*= 16. Throughput changes by +0*.*63%. Independent repeats reduce memory by 52.13%/51.94%,

with throughput changes of +2*.*73%/−0*.*21%. Reading all columns reduces memory by 27.71% at +2*.*74%

throughput. The background-delivery variants use 23 workers per rank and *𝐾*= 8. Both pin memory; the

newer 58-source recipe disables pinning to avoid locking the prepared window. Column projection, bounded

reads, seek-prefix reuse, and selective RGB conversion further limit materialization.

Figure E.4(a) extends the short loader comparisons. With twelve sources, the configurations with workers

per source and prefetch factor (1*,* 1), (2*,* 1), and (1*,* 2) average 21.7407, 20.9629, 20.9606 s/update, with

input-wait p95 of 3.0040, 0.0182, 0.0108 s, respectively. Large tail reductions accompany only about 3.6%

improvement in mean update time. These are three runs, not 600 independent repeats. Background-delivery

variants have matching input-trace hashes; their memory cost accompanies the main result.

**FFN policy and cost.** The World Prediction Tower caches FFN outputs in layers 1–18 and 31–36 at denoiser

evaluations 2/4/6 and reuses them at 3/5/7 (layers numbered 1–36, evaluations 0–9). Other layers and

evaluations 0/1/8/9 run exactly. This skips 144 of 720 dual-CFG FFN calls (20%). Attention and the Action

and Tactile Generation Tower still run. With separate BF16 buffers by layer and branch, each request uses

6*,*600 × 4*,*096 × 2 × 24 × 2 bytes of cache (2.42 GiB), excluding allocator overhead and other activations.

Figure E.4(b–d) and Table E.6 report timing, open-loop error, and queue effects separately. Their speedups

cannot be added.

**Table E.6: Inference resource and quality costs.** Quality intervals resample episodes within each fixed task, preserving

observation/seed dependence; only two episodes/task are available. Open-loop error does not establish task success.

## Quantity Baseline / population

## Alternative / change

CFG latency / GPU cost One GPU Two-GPU CFG parallelism 2.004 s, 2.004 allocated GPU-s/request 1.054 s, 2.108 allocated GPU-s/request

FFN expert-error change Equal-task mean; six-task Translation −0*.*51%; rotation +3*.*42% episode-cluster bootstrap \[2.98%, 3.87%\]; gripper opening +0*.*31%

FFN individual tail Seventy-two generation pairs/metric Gripper MAE: seven worsen \>10%; worst +21*.*03%

Innata-0 Technical Report

## (a)  Training input-wait tails

1.0

0.5

1 worker/source · prefetch 1

2 workers/source · prefetch 1

1 worker/source · prefetch 2

0.0 10−3 10−2 10−1

Input wait (s/update)

## (c)  FFN individual error changes

Translation

Rotation

Gripper

−15 −5 Expert-error change (%)

## (b)  FFN latency replication

Session 1 Session 2

10.0 10.5 11.0

9.5

p50 reduction (%)

## (d)  Queue benefit depends on load

Queue capacity 0 Queue capacity 2

0.4

0.2

0.0

0.25 0.50 0.75 Arrival rate (requests/s/GPU)

**Figure E.4: Supplementary evidence.** (a) Twelve-source, eight-GPU loader study: one run/configuration, twenty

warmup/200 timed updates. Wait is summed over GA2 microbatches per rank, then maximized across ranks. The

legend counts workers per source and gives the prefetch factor per worker. (b) FFN latency in Sessions 1 and 2, with

three identical inputs and twenty-four pairs per input per session. Intervals are 95% paired circular block-4 bootstrap

intervals. (c) Seventy-two paired generations/metric from six tasks, twelve episodes, three seeds; +10% is a task-level

reference. (d) Queue capacities of zero or two pending requests per replica, with four replicas and

128 requests/configuration/rate.

**Table E.7: FlagGems operator benchmarks on trace-derived shapes.** VLM denotes vision–language modeling and

T2V denotes text-to-video generation. In World Action Model (WAM) mode, the model generates action chunks.

Launches and time shares refer to compute kernels on rank 0 after warmup. Speedups are reference-to-FlagGems

latency ratios on the historical FlagTree/PyTorch 2.8.0a0 stack, with ranges across tested shapes where available. T2V

used four WorldArena prompts per GPU on four GPUs (736 × 544, 50 UniPC steps, CFG scale 5). Its attention count

includes 7,200 setup launches. Representative query and KV shapes were (55*,*131*,* 32*,* 128) and (66*,*503*,* 8*,* 128).

## Workload Operator Launches

## Time share Speedup Across shapes

VLM Mean reduction 4,640 3.443% 1.25× 1.23–1.27× Forward attention 1,296 0.244% 1.424× — Backward attention 1,620 0.554% 1.397× — Indexed write (index\_put\_) 1,125 0.048% 2.170× —

T2V Forward attention 14,400 34.043% 1.40× 1.39–1.41× Indexed write (index\_put\_) 0.112% 2.97× 2.95–3.00× Sum reduction *\<* 0*.*001% 1.44× 1.02–1.86× Scatter add 0.040% 1.007× —

WAM Forward attention 1,728 26.022% 1.425× 1.38–1.47× Fused RMSNorm (forward) 0.236% 1.03× 1.01–1.04× Chunk and concatenate (chunk\_cat) 0.052% 1.16× 1.06–1.26×

Innata-0 Technical Report

**Structured JSON generation for data captioning.** The FlagOS inference framework \[53\] batches grammar-

mask computation during speculative decoding and uses optimized mixture-of-experts kernels. Across the

evaluated platforms, it achieved 1.4–2.2 times the per-device throughput of the corresponding baselines.

**E.4. FLOP Accounting**

The audited T2V decoder has 36 layers, width 4,096, 32 query/8 KV heads, head width 128, and FFN width

12,288. For the audited online T2V run, useful FLOPs include decoder forward/backward passes on real

tokens and the required frozen VAE forward pass. Activation recomputation and padding are excluded.

Using rank-0 analytical FLOPs *𝐹𝑖*, complete-update time *𝑡𝑖*, and dense BF16 device peak *𝑃*= 989 × 1012

FLOP/s,

*𝑖𝐹𝑖,*useful Í

MFUuseful = *.* *𝑃*Í *𝑖𝑡𝑖*

Table E.8 reconstructs the result over updates 52–728. Only the last rank-0 microbatch is sampled and scaled

by GA4; this is neither an all-rank average nor exhaustive microbatch accounting. Backward FLOPs use the

analytical 2× forward approximation. The numerator includes the online VAE forward pass required within

the measured update; the Transformer-only result excludes it. Complete inter-update time includes data,

communication, and optimizer overhead.

**Table E.8: Useful-work MFU for the audited online T2V configuration in Table 2: 677 updates, 35,350.814 s.** Both

rows exclude recomputation and padding and are analytical estimates, not hardware-counter measurements.

**Required model work** **FLOPs per GPU over window** **MFU**

8*.*83882 × 1018

Real-token Transformer forward/backward 25.28% 1*.*08533 × 1019

Above + online frozen VAE forward **31.04%**

**E.5. Correctness and Recovery**

Table E.9 reports kernel and complete-update agreement. Table E.10 reports saved-state restoration and

numerical continuation. Candidate failures remain unresolved even when native repeats vary. Neither

grouped FA3 nor ODC has established long-run training quality in these studies.

**Table E.9: Numerical validation.** FA3 update audits sample layers 0/17/35 and input/output heads across all eight

FSDP shards, with matched inputs/RNG and sampled initial parameters; the reported norms do not cover the full model.

## Comparison Result

Grouped FA3 operator Real QKV replay: maximum output/source-gradient relative L2 0.002299, below 0.03

## Interpretation

Operator agreement passes for the tested

cases, including GQA, padding and

source-gradient restoration

FA3 native repeat Clipped-gradient / update relative L2: Baseline update variability 0.8798 / 0.6825 remains unresolved

FA3 split to grouped Clipped-gradient / update relative L2: 1.301271 / 0.838888

ODC / native Fixed-input gradient relative L2 1.2007%; native repeat 1.2847%; separate backend comparison 2.1583%

Update-level numerical acceptance not passed

Backend difference exceeds 2% threshold;

strict elementwise checks also fail

Resuming on fewer GPUs restores the saved boundary; work after that checkpoint may replay, and the

global batch or interleaving may change. Separate state-conditioning tests verify clean-input routing and

the distinction between input and loss masks; correcting this contract does not validate previously trained

weights.

Innata-0 Technical Report

**Table E.10: Recovery validation.** Saved cursors track consumed data, not completed prefetches. CP/TP/PP denote

context, tensor and pipeline parallelism.

## Boundary Evidence

Exact restoration 10,149 saved tensor/metadata items per rank and nine input/plan/RNG records match their reference

160 →144 GPUs 58 sources × 192 original logical shards = 11,136 states retained; each of 144 ranks passes its first ten microbatch sequence checks

## Scope

Validated at the saved-state boundary;

subsequent numerical equivalence

not established

Offline ownership remapping; CP/TP/PP=1,

unchanged fingerprints/processing.

Logical shards remain independent

of physical rank count

10−5threshold not met; in-memory rollback

Numerical continuation Three-update sampled FP32 maximum difference 1*.*24 × 10−5–2*.*40 × 10−5 also fails

**F. Innata-0-Agent Details**

**F.1. Implementation of the Embodied Tool Set**

We implement a general and extensible embodied tool set shared by verification and recovery. The tools

are organized into four functional groups according to their role in closed-loop interaction: *Observation*,

*Perception*, *Motion adjustment* and *Atomic skills*. Observation and perception tools do not advance the

environment, whereas motion-adjustment tools and atomic skills act through the native robot or simulator

interface and consume simulation steps. The full tool set is displayed in Table F.1.

Recovered success Model native success

**Composite Seen** **Composite Unseen**

**90%**

**80%**

**78%**

**76%**

**76%**

**70%**

**64%**

**62%**

**+20**

**54%**

**52%**

**48%**

**+12**

**+12**

**+24**

**34%**

**34%**

**30%**

**28%**

**+24**

**82%**

**74%**

**66%**

**66%**

**62%**

**+22**

**+42**

**56%**

**52%**

**+30**

**46%**

**+14**

**44%**

**38%**

**38%**

**38%**

**38%**

**+14**

**+36**

**+16**

**+30**

**24%**

**+26**

**18%**

**16%**

**+18**

**+12**

**6%**

**Figure F.1: Per-task recovery gains on the 32 RoboCasa365 composite tasks.** Each stacked bar reports the success

rate of Innata-0. Dark blue denotes episodes completed natively by the Innata-0-WAM, while light blue denotes

additional successes obtained through online recovery. Tasks are grouped into the Composite-Seen and

Composite-Unseen splits. Percentages above the bars indicate the final success rate after recovery, and values inside the

light-blue segments indicate the absolute percentage-point improvement contributed by recovery.

**F.2. Detailed Result Analysis**

**Per-task recovery analysis.** Figure F.1 shows that the benefits of recovery are strongly task-dependent

and concentrate on those challenging tasks for native Innata-0-WAM. In the Composite-Seen split, recovery

provides substantial gains on tasks such as *SearingMeat* and *SetUpCuttingStation*. The improvements are

even more pronounced on several Composite-Unseen tasks, including *BreadSelection*, *CategorizeCondiments*,

*PanTransfer*, *RecycleBottlesByType*, and *WashFruitColander*. In contrast, tasks with already strong native

performance, such as *PreSoakPan*, *ScrubCuttingBoard*, and *GarnishPancake*, require little or no recovery

intervention. These results suggest that recovery primarily compensates for WAM failures under difficult or

unfamiliar conditions, rather than uniformly altering otherwise successful executions.

Innata-0 Technical Report

**Table F.1: Embodied tool set.** The tools are shared by the simulators.

Tool

**Category** **Function**

Returns the task instruction, remaining execution budget, and current

task\_info task context. Reads the current arm, end-effector, and gripper states.

robot\_state Lists scene entities that have already been detected, localized, or

scene\_objects measured. Acquires the raw RGB image from a specified camera.

rgb\_view Acquires depth observations from a specified camera.

depth\_view Presents synchronized multiview observations to the agent, optionally

scene\_view with visual overlays. Returns camera intrinsics, extrinsics, and pose information.

camera\_info

Observation

Localizes and segments a target specified by a semantic name, image

target\_find point, or bounding box. Estimates the target’s three-dimensional center, spatial extent,

target\_judge orientation, and measurement uncertainty. Unprojects an image pixel into a three-dimensional point in the world

pixel\_unproject coordinate frame. Projects a three-dimensional world point onto a specified camera image

point\_project plane.

Perception

Moves the end-effector to a parameterized target pose.

pose\_move Executes a parameterized arc motion around a specified rotation center

arc\_move and axis. Maintains physical contact while pushing a control element along a

arc\_push constrained arc. Adjusts the position and orientation of the mobile base.

base\_move

Motion Adjustment

Opens or closes the gripper, or sets it to a specified opening width.

gripper\_set Returns the robot arm to a predefined safe configuration.

arm\_reset Maintains the current robot configuration for a bounded number of

motion\_hold control steps. Executes a specialized grasp using the estimated rim geometry of a

rim\_grasp container.

Atomic Skills
