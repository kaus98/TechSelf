---
title: "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.25958"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:14:16+00:00"
tags: []
---

# Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation

_Original: https://arxiv.org/pdf/2612.25958_

We introduce PixVerse-Omni, to the best of our knowledge, the world’s first video model to **natively generate 90-second videos directly at 2K resolution**. A single unified backbone supports text-driven, image-guided, and multimodal reference-based generation and editing without task- or modality-based routing to separate specialist models. To realize this design, we introduce PixVerse Omni-One, a multimodal generative architecture powered by our dedicated computational engine, OmniCore. Across spatiotemporal contexts exceeding one million tokens, Flow-Adaptive Sparse Attention controls which tokens exchange information, while Pix-MoE selects experts for each visual token. A dual-branch design preserves fine local detail and global coherence at up to 99% video attention sparsity. Progressive multimodal training further develops compositional control, perceptual fidelity, and preference alignment. A co-designed inference stack integrates hardware-native sparse kernels, statistically calibrated NVFP4 expert execution, and overlapped sequence parallelism, reducing serving compute cost by approximately 60% relative to the full-precision baseline while maintaining audiovisual quality. PixVerse-Omni supports narratives of up to 40 shots with sub-second temporal control, and accepts up to 30 images, 5 video clips, and 5 audio clips as references. These controls combine detailed instruction following, character and product consistency, text rendering, and joint audiovisual generation with multilingual speech for cinematic and commercial creation. On the December 15, 2026 Artificial Analysis public leaderboards, our model, listed as PixVerse V7, ranks first in both text-to-video tracks and among the top two across all four video tracks. We introduce V-Pitfalls to evaluate physical plausibility and causal event progression. PixVerse-Omni ranks first across all six V-Pitfalls dimensions under the three-judge aggregate and achieves the highest overall score in the reported RBench comparison. Extensive qualitative examples illustrate reference composition, editing, and long-form audiovisual creation.

## Blog:

https://pixverse.ai/en/blog/pixverse-omni-beyond-tri al-and-error-a-paradigm-shift-toward-reliable-omni-m odal-video-generation/

## Project Website:

https://app.pixverse.ai/

**Try PixVerse-Omni:** https://app.pixverse.ai/

*“True intelligence lies not in the ability to try more, but in the ability to* **get it right the first time***.”*

— PixVerse-Omni

## (a) Generation examples

**T2V + audio**

**T2V silent**

**1209**

PixVerse-Omni

PixVerse-Omni

1197

1196

Top-2

Top-2

1174

Top-3

Top-3

1171

1143

Top-4

Top-4

1169

1142

Top-5

Top-5

1161

1140

Top-6

Top-6

1000 1100 1200

1000 1100 1200

**I2V + audio**

**I2V silent**

1186

Top-1

Top-1

**1186**

**1175**

PixVerse-Omni

PixVerse-Omni

1158

1155

Top-3

Top-3

1156

Top-4

Top-4

1151

1146

Top-5

Top-5

1149

1139

Top-6

Top-6

## (b) Artificial Analysis Video Arena

Physics

**0.811**

4

PixVerse-Omni

Causality

Defects

0.788

Top-2a

0.788

Top-2b

0.784

Top-4

0.781

Top-5

0.775

Top-6

Realism

Instruction

.750 .775 .800 .825

Overall score

Temporal

PixVerse-Omni Top-2

## (c) V-Pitfalls

## (d) RBench

**Figure 1 PixVerse-Omni generation and benchmark results.** Panel (a) presents selected generation examples. PixVerse-Omni ranks first in both text-to-video tracks and in the top two in both image-to-video tracks on Artificial Analysis Video Arena (b), achieves the highest mean scores across all six V-Pitfalls dimensions (c), and obtains the highest reported RBench overall score (d).

## 1 Introduction

Video generation has advanced from short text-conditioned clips toward detailed audiovisual scenes with expressive motion and increasingly complex creative control. Early systems such as CogVideo, Make-A- Video, and Imagen Video established influential directions for large-scale text-to-video generation \[18, 19, 34\]. Latent video diffusion, Stable Video Diffusion, and AnimateDiff further expanded visual quality and practical accessibility \[5, 6, 15\]. Subsequent foundation models, including Sora, CogVideoX, HunyuanVideo, and Wan, demonstrated broader scene coverage and stronger generation capabilities \[22, 29, 37, 41\]. Recent systems such as Veo 3.1, Runway Gen-4.5, Sora 2, HunyuanVideo 1.5, and Step-Video-T2V continue this progression \[14, 26, 30, 32, 39\], bringing generative video into filmmaking, advertising, entertainment, and everyday content creation.

As these systems enter creative workflows, the input becomes richer than a written description. A filmmaker may provide photographs of a character, a video demonstrating an action, and an audio recording specifying a voice. A commercial may require a product to retain its appearance across new environments, camera movements, and spoken languages. Image animation and motion-control methods such as DynamiCrafter, CameraCtrl, and MotionCtrl provide complementary forms of visual guidance \[17, 38, 40\]; Movie Gen extends the scope toward personalized generation and instruction-based editing \[31\]. Seedance 2.0/2.5, Kling 4.0, MiniMax H3, and SkyReels-V4 reflect the growing importance of reference-based, audiovisual, and interactive creation \[7, 9, 23, 28, 33\]. For reference-guided video generation \[12, 24, 42–44\], the central requirement is to combine these controls coherently: preserve the right identity, transfer the intended motion or style, and change only the requested content.

## PixVerse Omni-One

**01  INPUTS** **02  ENCODING** **03  GENERATION** **04  REFINEMENT** **05  OUTPUT**

## Text instruction

## Text Encoder

## Multimodal

## tokens

Image reference

## Flow-Adaptive

## Sparse Attention

## Video

## Encoder

Video reference

Text / vision / audio

## Audio Tokenizer

AudioVAE

Audio reference

**2K video**

## OmniCore

## Pix-MoE

## Refiner

Detail refinement

Generated sequence

## Audio Decoder

Unified audiovisual generation

Audio

**Figure 2 PixVerse Omni-One architecture.** The Text Encoder, Video Encoder, and audio tokenizer (AudioVAE) map the inputs to a shared token sequence. Colors distinguish modalities. Within the shared backbone, the OmniCore engine combines Flow-Adaptive Sparse Attention with Pix-MoE. A refiner produces the high-resolution video, while a separate decoder reconstructs audio. The insets illustrate reference composition. The 2K label denotes the model’s output capability, independent of the resolution of the example frames.

Longer sequences make these requirements more demanding. A convincing opening frame does not ensure that a character remains recognizable, that objects persist, or that an interaction reaches a plausible conclusion. Across multiple shots, changes in viewpoint must remain compatible with the same subjects, environment, and unfolding events. Phenaki, Sora, SkyReels, LongCat-Video, and SANA-Video explore extended generation from different perspectives \[8, 10, 27, 29, 36\]. For practical storytelling, duration must work together with reference fidelity, temporal direction, and high-resolution delivery. Creators need to specify when an action occurs, how a scene transitions, and which elements remain consistent throughout the sequence. The challenge is to sustain an intentional audiovisual narrative over time.

Sound and physical behavior are equally important to that narrative. Dialogue, environmental sounds, and visible actions should describe the same event, while contact, motion, and changes of state should remain plausible. VideoPoet, Ovi, LTX-2, and Kandinsky 6.0 illustrate the broader direction toward integrated audiovisual generation \[16, 21, 25, 35\]. Evaluation frameworks such as VBench and VideoPhy also highlight the need to examine temporal behavior and physical consistency alongside visual quality \[4, 20\]. These needs motivate PixVerse-Omni: a unified system that brings long-form generation, multimodal reference composition, precise creative control, and audiovisual expression into a common workflow.

We introduce **PixVerse-Omni**, an omni-modal video foundation model for controllable audiovisual generation and editing. To the best of our knowledge, it is the world’s first video model to natively generate **90-second** **videos directly at 2K resolution**. All supported capabilities and tasks are realized by a single unified model, without task- or modality-based routing to separate specialist models. The design couples model architecture, progressive training, and efficient execution to address the computational and learning demands of long-form multimodal creation.

PixVerse-Omni uses the PixVerse Omni-One architecture. Its computational engine, OmniCore, combines **Flow-Adaptive Sparse Attention** and **Pix-MoE** within a shared generative backbone. The attention mechanism preserves selected fine-grained spatiotemporal interactions alongside a compressed global pathway, while adapting its computation budget along the generation trajectory. Pix-MoE activates token-selected visual experts together with a shared expert pathway, separating total model capacity from per-token computation. A progressive training recipe develops multimodal priors through pre-training, strengthens reference-conditioned composition through continued training, and refines quality and alignment through supervised fine-tuning and reinforcement learning. These model-level choices are paired with hardware-native sparse kernels, statistically calibrated NVFP4 expert execution, and overlapped distributed sequence parallelism. The resulting stack supports contexts exceeding one million tokens, with up to 99% video attention sparsity, over 90% effective roofline utilization for core kernels, and approximately 60% lower serving compute cost relative to the fullprecision baseline while maintaining audiovisual quality. These measurements describe distinct aspects of the

system, as detailed in Section 2.3.

The resulting creation capabilities are organized into four areas.

- **Native Long-Form Generation and Precise Temporal Control.** PixVerse-Omni can develop a creative brief into an extended audiovisual narrative containing up to 40 shots. Creators can describe successive events, changes in framing, and transitions between scenes with sub-second temporal control. Minute-long video references provide extended context for reference-guided creation. These controls support a narrative that establishes a setting, follows an action, and shows its development across multiple viewpoints. Character identity, recurring objects, and scene relationships connect the shots throughout the sequence.

- **Omni-Modal References, Compositional Generation, and Controllable Editing.** The reference interface supports up to **30 images, 5 video clips, and 5 audio clips**. An image collection can describe a subject from multiple views or supply a cast, wardrobe, products, and environments. Video and audio references add guidance for performance, motion, camera language, and sound. These inputs can be used independently or combined, allowing different references to govern different aspects of the same output. Generation places the selected subjects and attributes into a new scene; editing applies requested changes to existing footage. The model supports workflows such as composing several characters, bringing a person and a product into the same shot, transferring a visual treatment, and replacing a subject while retaining the source performance or camera movement. Identity and content consistency remain central across these transformations.

- **High-Quality Visual Generation and Real-World Understanding.** PixVerse-Omni follows detailed visual instructions across subjects, actions, attributes, and their relationships, with text-rendering capability for readable words and product-oriented content. Its visual range includes photorealistic scenes and stylized imagery, with control over lighting, color, composition, camera movement, and shot scale. Physical commonsense and world knowledge support the depiction of interactions, causal event sequences, and embodied actions involving people, objects, and their surroundings. Character appearance, product details, natural motion, and expressive performance contribute to the usability of the generated footage. The report presents these behaviors alongside remaining challenges in complex dynamics, object persistence, and long-range spatial consistency.

- **Joint Audiovisual Creation for Multilingual and Production Workflows.** PixVerse-Omni generates sound and video as parts of a common scene. Spoken content, voice references, visible performance, and sound events provide complementary expressive controls; multilingual speech extends these workflows across languages. In PixVerse-Omni, these capabilities combine with the visual interface to support cinematic narratives, e-commerce advertising, stylized entertainment, and user-generated content. A product film can combine a referenced item, controlled camera movement, legible branding, and narration; a character-led story can combine a recurring cast with new scenes and dialogue.

Our quantitative evaluation covers human preference, physical and causal reasoning, and embodied interactions. On the December 15, 2026 Artificial Analysis public leaderboards, our model, listed as PixVerse V7, ranks first in both text-to-video tracks and among the top two across all four tracks. PixVerse-Omni also achieves the highest overall score in the reported RBench comparison. We also construct V-Pitfalls, a 300-case benchmark for physical plausibility and causal event progression. Section 3 presents the quantitative results and their evaluation settings. The capability demonstrations then show how multimodal references, temporal direction, visual quality, and audiovisual generation work together in practical creative tasks.

## 2 Methodology

PixVerse-Omni combines the PixVerse Omni-One architecture, a progressive training recipe, and a hardwareaware execution stack to support controllable long-form audiovisual creation. Its computational engine, OmniCore, couples selective information exchange with conditional expert computation, while staged training develops broad multimodal priors into compositional control and perceptual fidelity. The inference stack translates these architectural choices into efficient execution at extended context lengths and high output resolutions. This section describes how the three components work together, followed by the unified interface they expose to generation and editing tasks.

### 2.1 PixVerse Omni-One

PixVerse Omni-One is the multimodal generative architecture of PixVerse-Omni (Figure 2). It connects modality-specific encoders to a shared generative backbone powered by OmniCore, our computational engine. For long-form generation and editing, the backbone must retain local detail across distant shots while keeping computation per token manageable. OmniCore makes two complementary decisions. **Flow-Adaptive Sparse** **Attention** determines which spatiotemporal blocks exchange information at each generation stage. **Pix-MoE** selects which experts process each visual token.

Text, images, reference videos, and audio **A shared generative backbone for heterogeneous conditions.** are mapped into modality-specific representations before entering the shared backbone. Their roles are complementary: language specifies intent, visual references constrain appearance and scene content, and temporal and acoustic references provide motion and sound context. Generation and editing use this common modeling substrate, allowing heterogeneous conditions to inform the same output rather than routing each task to a separate generator. Rich reference sets and extended outputs can produce spatiotemporal contexts exceeding one million tokens, making the allocation of computation an architectural concern rather than only a deployment optimization.

Video structure is three-dimensional, **Flow-Adaptive Sparse Attention: local precision with global context.** but flattening it into a one-dimensional sequence obscures spatial boundaries and temporal neighborhoods. Conversely, aggressively dropping attention connections can discard distributed background information and destabilize scene-wide appearance. OmniCore uses a dual-branch 3D block-sparse design: a fine branch evaluates selected spatiotemporal blocks, while a compressed global branch retains access to broader context. The branches provide complementary pathways for detailed interactions and scene-level information. Attention allocation also follows the generation process. Early, high-noise states require sufficient context to establish composition, subject relationships, and camera trajectories; later states increasingly emphasize local refinement. Flow-time adaptation varies the attention budget along this trajectory, guided by end-to-end audiovisual sensitivity. This design supports up to **99% video attention sparsity** while retaining an explicit global information pathway.

Long-context attention determines which information can **Pix-MoE: conditional capacity at token granularity.** interact; Pix-MoE determines which expert transformations are applied to visual tokens. Its fine-grained, token-choice structure activates a selected subset of routed experts and combines routed computation with a shared expert pathway. Total expert capacity can therefore grow without requiring every token to traverse every expert. This separation of stored capacity from active computation complements attention sparsity: the two mechanisms address different sources of cost while operating inside the same multimodal backbone. The experts are internal computational components, not independent models assigned to different user-facing tasks.

OmniCore couples structured attention connectivity with **Architecture and execution designed together.** conditional expert capacity to support long-form audiovisual generation and editing. A video-refinement stage supports native 2K visual output, and a dedicated audio decoder reconstructs the soundtrack. The execution stack in Section 2.3 maps these architectural choices to hardware-native sparse kernels, selectively calibrated low-precision expert execution, and overlapped distributed processing. The architecture specifies where computation is needed; the execution stack makes that allocation practical at serving scale.

### 2.2 Progressive Multimodal Training

Learning a unified audiovisual generator requires both broad coverage and selective refinement. Diverse observations teach the model what can occur in a scene, but controllable creation additionally requires learning how identities, actions, references, and sound should interact over time. High-fidelity synthesis places a further demand on the training distribution: examples must demonstrate the visual and temporal quality expected at inference. We address these complementary requirements through a staged training recipe that shifts the emphasis from multimodal representation learning, to compositional control, to perceptual refinement, and finally to preference alignment. Pre-training (PT), continued training (CT), supervised fine-tuning (SFT), and reinforcement learning (RL) serve these roles within the same model.

## DATA POOL DATA TYPES FOUNDATION FILTERS

**QUALITY & STRUCTURE** **TASK ALIGNMENT** **TRAINING DATA**

## Images

## Image screening

## Weak composition

## Low subject clarity

## Near-duplicates

## Blur / watermark

## Poor exposure

## Pool

## Videos

## Shot / transition parsing

## Jitter / weak motion

## Repeated clips

## Invalid transitions

## Transition fragments

## Temporal artifacts

## Blur / watermark

## Audio

## Audio screening

## Silence / clipping

## Noise / distortion

## References

## Corrupt recordings

## Poor intelligibility

## Reference screening

## Identity mismatch

## Invalid pairs

## Curated images

## Semantic alignment

## Aesthetic scoring

## Caption mismatch

## Missing attributes

## Short-form clips

## Motion-caption alignment

## Single-shot clips

## Action mismatch

## Multi-shot sequences

## Multi-shot narratives

## Shot / event annotation

## Broken event order

## Long continuous takes

## Long-form sequences

## Long-range consistency

## Identity / A/V drift

## Curated audio

## Audio-text alignment

## Speech / music / SFX

## Transcript mismatch

## Event mismatch

## Reference tasks

## Identity consistency

## Reference matching

## Appearance drift

## Attribute mismatch

**Figure 3 An operator view of data curation.** Illustrative quality, temporal-structure, and alignment operators

refine image, video, audio, and reference-conditioned data. The video branch separates single-shot, multi-shot, and

long-continuous targets; valid transitions are retained where appropriate. Gray branches indicate exclusion criteria.

Operator groupings and ribbon widths are schematic, rather than a measured execution trace or data-volume report.

Figure 3 presents a conceptual operator view of data curation, connecting visual quality, motion, audio quality,

semantic alignment, and reference consistency to the construction of training subsets.

The video branch in Figure 3 distinguishes single-

*Temporal structure and long-form sample construction.*

shot clips, multi-shot narratives, and long continuous takes. Their curation requirements differ: transition

frames can contaminate an otherwise continuous single-shot target, whereas valid shot boundaries are part of

the supervision needed for multi-shot generation. The conceptual pipeline therefore includes hard-cut and

gradual-transition parsing, removal of incomplete transition fragments, and grouping of coherent shots into

longer event sequences. Long-form candidate selection emphasizes sustained action, recurring subjects, and

relationships that remain meaningful over an extended interval. Shot order, event timing, motion descriptions,

and audio–visual correspondence provide complementary annotation targets; consistency assessment concerns

both individual shots and their relationships across the sequence. This view avoids reducing all video

preparation to short-clip filtering and connects temporal data construction to the continued-training objectives

below.

PT establishes the broad generative foundation on which

*Pre-training: establishing multimodal priors.*

subsequent control and refinement depend. A diverse corpus exposes the model to objects, scenes, actions,

visual styles, and their associated language and sound. The objective of this stage is coverage: learning

reusable visual, semantic, and temporal regularities rather than specializing prematurely to a narrow set

of polished examples. These priors provide the vocabulary of content and dynamics that later stages must

compose under explicit conditions. The training formulation uses flow matching in latent space: clean visual

and audio latents are interpolated with noise, and the model learns the corresponding velocity fields. Image,

video, and audio losses are normalized over their target tokens and combined with modality-specific weights,

allowing the shared backbone to learn from heterogeneous training examples.

CT develops the ability to use these priors under richer

*Continued training: from recognition to composition.*

creative constraints. Reference-conditioned examples, complex interactions, and extended temporal structure

shift the training emphasis from representing individual concepts to maintaining their relationships throughout

a generated sequence. A supplied identity must remain recognizable as actions and viewpoints change; multiple

conditions must be reconciled within the same scene; and an instruction must remain meaningful across event

and shot transitions. This stage therefore connects broad generative competence to the compositional and

temporal demands shared by generation and editing. Reference-conditioned training distinguishes conditioning

tokens from prediction targets: supplied reference regions remain available to the model but are excluded

from the target reconstruction loss. Stochastic condition dropping exposes the model to different amounts

of guidance, while resolution and sequence-length limits control the computational budget of heterogeneous

examples.

SFT concentrates supervision on curated

*Supervised fine-tuning: refining fidelity without losing control.*

demonstrations of the desired output quality. Selection emphasizes detail, composition, lighting, material

appearance, natural motion, and coherent audiovisual presentation. The goal is to improve these properties

jointly with instruction adherence and reference fidelity: an attractive frame is insufficient if the subject

changes identity or the requested action is lost. High-quality demonstrations refine how learned content

is rendered and sustained over time, building on the coverage and controllability developed earlier. Data

curation combines aesthetic, image-quality, and temporal-quality screening with dedicated high-quality audio

subsets. Per-source sampling weights control the contribution of curated reference and audiovisual examples,

while the shared latent-space objective retains both visual and audio supervision.

RL introduces evaluative feedback on

*Reinforcement learning: aligning choices with the complete brief.*

the model’s outputs, complementing the demonstration-based supervision of SFT. The relevant preferences

concern not only appearance but also instruction following, reference consistency, temporal coherence, and

physical plausibility. This stage aims to favor outputs that satisfy the creation as a whole when several

visually plausible alternatives are available. The evaluation dimensions distinguish perceptual appeal from

task completion: subject appearance is considered alongside requested actions, reference preservation, and

continuity across events. This distinction is important because an attractive output can still fail the creation

brief, and frame-level quality alone does not establish sequence-level correctness. Together, the four stages

connect broad multimodal knowledge, structured control, and perceptual quality to the final behavior of a

single unified generator.

### 2.3 Efficient Inference and Deployment

Long-form, high-resolution audiovisual generation turns inference into a joint compute, memory, and commu-

nication problem. A request with rich multimodal references can produce a spatiotemporal context exceeding

one million tokens. At this scale, attention connectivity, expert execution, and distributed data movement

must be designed together. Our inference stack addresses these costs through three coordinated mechanisms:

allocating attention to informative interactions, assigning precision according to numerical sensitivity, and

overlapping computation with communication (Figure 4).

The dual-branch attention design and flow-time allocation in Section 2.1

*Executing structured sparse attention.*

define the retained interactions; the sparse runtime turns this structure into efficient matrix computation.

Contiguous 3D blocks align selected local and cross-frame interactions with dense Tensor Core tiles, avoiding

the partially masked work produced by an unstructured layout. Compact bitmaps encode block selection,

while implicit sparse indexing and tiled on-chip data reuse reduce the overhead of traversing the sparse pattern.

The hardware-native core kernels sustain over 90% effective Tensor Core roofline utilization in the reported

measurements.

The runtime applies the flow-time budget without relying on a separate high-dimensional lookup table for

every attention head. Sequence-size adaptation protects shorter inputs, where a small absolute number of

retained blocks can damage fast motion or speech quality. Figure 5 connects the architectural allocation to its

execution: greater context is retained during early composition, and the later refinement stages use a smaller

attention budget. The plotted schedule is a qualitative illustration rather than a measured timing curve.

Low precision is assigned selectively. Routing decisions, gates, and

*Precision guided by statistical sensitivity.*

sensitive boundary operations retain higher precision, while routed expert feed-forward computation uses native

NVFP4 Tensor Core execution with online activation quantization and fused grouped matrix multiplication.

**Sparse attention** **Native NVFP4** **Sequence parallelism**

**01** **02** **03**

## Global path

## Protected routing

+

## Fine blocks

## Offline calibration

## Flow-time allocation

Early Mid Late

Prior Scales Correct Pack

## Async output

×

Compute Transfer

**99%** **\>90%** **~60%** Attention sparsity · up to Core-kernel utilization Serving compute saved

**Figure 4 Efficient inference by co-design.** Sparse spatiotemporal interactions, precision-aware expert execution,

and overlapped distributed execution address complementary costs. Reported measurements have distinct scopes:

up to 99% video attention sparsity, over 90% effective roofline utilization for core kernels, and approximately 60%

aggregate serving compute cost reduction. Geometry and timing are schematic.

**Local detail, global context** **Calibrate once. Execute natively.**

a b

## Fine

+

Video tokens

## Global

## Composition

## Refinement

Denoising progression

×

## Population anchor

## Block scales

## Compensation

Local scales

**Native NVFP4**

Offline calibration → online execution

**Figure 5 Adaptive sparsity and calibrated precision.** Left: fine and compressed global attention pathways preserve

complementary information; the illustrative sequence below allocates more attention to early composition and less

to later refinement. Right: population-anchored statistics, microblock scale selection, and gated error compensation

prepare expert weights for native NVFP4 execution. All geometric layouts are qualitative schematics.

Calibration is performed offline (Figure 5, right): population-anchored statistical estimates stabilize sparsely

observed experts, microblock scale selection adapts to local weight distributions, and sequential compensation

accounts for error through the gated nonlinear computation. The resulting weights retain the native execution

layout and introduce no additional online calibration stage. Quantized activation packing also reduces the

payload transferred during distributed execution.

Distributed sequence parallelism overlaps communication with useful

*Execution that hides data movement.*

computation through a multi-wave pipeline. Shape-parameterized kernels avoid repeated compilation along

supported execution paths, while asynchronous staging and sequence-adaptive weight residency reduce

exposed transfer stalls. These execution choices complement sparse attention and low-precision experts:

reducing arithmetic alone would otherwise leave communication and memory movement as dominant costs.

The integrated stack reports an approximately 60% reduction in serving compute cost while maintaining

audiovisual quality relative to the full-precision baseline. This aggregate cost result is distinct from attention

sparsity and kernel utilization; it should not be interpreted as a 60% reduction in end-to-end latency.

### 2.4 Creative Workflow Interface

Table 1 summarizes the supported creation interface. Text supplies narrative intent, while images, video, and

audio provide concrete reference information. The ability to combine these conditions is especially useful when

an identity, a product, a performance, or a visual treatment must survive a change in scene. The reference

budget supports up to 30 images, 5 video clips, and 5 audio clips, allowing a creator to express a richer brief

than a single prompt or start frame.

**Table 1 Supported tasks and capabilities of PixVerse-Omni.** Reference limits and output specifications describe

the supported system interface; individual examples use their own task settings.

Category Feature Supported scope

## Inputs

Modalities Text, images, video, and audio; individual or combined references.

Reference capacity Up to 30 images, 5 video clips, and 5 audio clips.

Reference video duration Up to 60 seconds.

## Tasks

Video generation and editing Text, first-frame, first/last-frame, or multi-reference guidance; with or without audio.

Image generation Text-to-image and reference-guided image generation.

Audio generation Text-to-audio generation.

## Control

Reference composition Image collections, multiple characters, character–product combinations, and motion, camera, and sound references.

Temporal direction Up to 40 shots, with sub-second instructions for events and transitions.

Visual direction Style, camera motion, viewpoint, shot scale, and scene composition.

Language and text Multilingual speech generation and text rendering.

## Outputs

Modalities Video with or without audio, standalone images, and standalone audio. Native generation up to 90 seconds; online availability pending (see note

Video duration below).

Video resolution 480P–2K, including direct 2K output.

## Use cases

Creative workflows Cinematic storytelling, stylized creation, product and e-commerce videos, and user-generated content.

*Online availability.* Due to current inference resource constraints, 90-second generation is not yet available on the online platform

and will be enabled in a future release.

The interface supports three task families: video generation and editing, image generation, and audio

generation. Video creation accepts text, first-frame, first/last-frame, and multi-reference guidance, with or

without generated audio. References can specify subject identity, products, motion, sound, and visual style,

while editing instructions determine which content to change and which to preserve.

Duration and resolution extend this interface in complementary ways. Native generation up to 90 seconds

permits an event to unfold through several stages and up to 40 shots, with sub-second temporal direction.

Output resolutions range from 480P to 2K, including direct 2K video generation. These interface specifications

describe the system’s supported operating range. The individual examples in this report retain their own

generation settings; a 30-second or lower-resolution illustration should not be read as a demonstration of the

maximum setting.

## 3 Evaluation and Analysis

We examine three complementary dimensions of PixVerse-Omni: human preference across four Artificial

Analysis video tracks, physical plausibility and causal behavior in an internal comparison, and robot-oriented

generation on RBench.

### 3.1 Artificial Analysis Video Evaluation

We report the December 15, 2026 snapshot of the public AA-Video v2.1 leaderboards for text-to-video and

image-to-video, each with and without audio \[2, 3\]. PixVerse-Omni is listed publicly as PixVerse V7. It is

displayed first in both text-to-video tracks and second in both image-to-video tracks, with Elo scores of 1209,

1196, 1186, and 1175, respectively (with audio followed by without audio for each task). The corresponding

sample counts are 5,755, 5,978, 6,137, and 6,036. The displayed rank interval is 1–2 in all four tracks. Rounded

## Text-to-video

## Text-to-video

## with audio

## without audio

## Image-to-video

## Image-to-video

## with audio

## without audio

**Figure 6 Artificial Analysis four-track comparison.** Top six entries in each public leaderboard on December 15,

2026, with competing systems labeled by their displayed positions within each track. PixVerse-Omni is listed as

PixVerse V7 on the public leaderboards; the figure uses the paper’s model name. Error bars show the reported 95%

intervals. Elo axes begin at 1000; scores should be compared within each track. PixVerse-Omni has a displayed rank

interval of 1–2 in all four tracks. Rounded-score ties and overlapping intervals do not imply a statistically significant

lead.

Elo scores are tied with the other top-two entry in text-to-video without audio (1196) and image-to-video

with audio (1186); these results do not establish a statistically significant lead.

The category profiles below come from a separate, archived evaluation report dated December 7, 2026 \[1\].

They describe that report’s evaluated model and comparator set; they are not a category-level breakdown of

the December 15 public leaderboard. The two snapshots are reported separately and are not used to infer

changes in performance over time. The results span both perceptual quality and execution of a creative brief.

PixVerse-Omni ranks first on 8 of 10 capabilities for text-to-video with audio, 6 of 8 for text-to-video without

audio, 7 of 10 for image-to-video with audio, and 7 of 8 for image-to-video without audio. Leading categories

include multi-scene narrative, complex composition, and several aspects of physical and temporal coherence.

The use-case evaluation likewise records first-place results in 8, 6, 7, and 7 of the ten categories, respectively.

These categories include cinematic creation, marketing, retail, and consumer video, connecting the aggregate

preference results to practical production settings.

Category performance remains task dependent. In the audio tracks, dialogue and lip synchronization trail

the leading category model; image-conditioned human anatomy and camera control also leave room for

improvement. Image-to-video without audio is strongest in seven of eight capability categories, while spatio-

temporal consistency remains below the category leader. These differences motivate targeted improvements

even when overall preference is high.

**T2V with audio**

**T2V without audio**

**I2V with audio**

**I2V without audio**

**vs. Top-2** **vs. Top-2** **vs. Top-2** **vs. Top-2**

Audio

Camera

+100

+100

Camera

Text

Composition

Text

+50

+50

0

0

Composition

Space-time

−25

−25

Anatomy

Space-time

Dialogue

Physics

Lighting

Physics

Anatomy

Narrative

Lighting

Narrative

Audio

Camera

+100

+100

Camera

Text

Composition

Text

+50

+50

0

Composition

Space-time

−25

−25

Anatomy

Space-time

Dialogue

Physics

Lighting

Physics

Anatomy

Narrative

Lighting

Narrative

**Figure 7 Archived capability profiles (December 7, 2026).** Each panel reports the category Elo difference from

the reference model labeled Top-2. The dashed circle is the runner-up baseline; positive values favor PixVerse-Omni.

Top-2 denotes the comparator selected in that archived report, not necessarily the system occupying that position on

December 15. These profiles are separate from the current overall rankings.

### 3.2 V-Pitfalls: Physical Plausibility and Causal Events

Drawing on the physical and causal evaluation perspective of PhysLoop \[11\], we construct **V-Pitfalls**, a

benchmark of **300 challenging cases** for evaluating physical plausibility and causal event progression in

generated videos. It covers 15 categories with 20 cases per category (Table 2). The benchmark probes

whether the requested interactions and changes of state unfold coherently over time, extending evaluation

beyond visual appearance alone. Each case is assessed along six dimensions: physical plausibility, causal

ordering, visual realism, temporal consistency, instruction following, and freedom from critical defects. The

four-model comparison includes PixVerse-Omni and three baselines on the same **297 prompts** with complete

six-dimensional scores from all three judges: Gemini 4 Neon High, gpt-6.2-sol, and Qwen3-VL-32B-Instruct.

**Table 2 V-Pitfalls category coverage.** The benchmark contains 15 categories with 20 cases each, totaling 300 cases.

Category Evaluation focus

Object count and spontaneous duplication Preservation of object counts throughout interactions.

Component count during collapse Continuity of parts as structures fall or disassemble.

Liquid level and container continuity Consistent fluid volume, liquid levels, and container geometry.

Stillness before triggering Objects remain at rest until the initiating event.

Motion after stopping Objects remain stopped without spontaneous motion.

Trajectories and dissipation Plausible paths, deceleration, damping, and energy loss.

Liquid impact and splashing Coherent fluid responses to impact and contact.

Fracture and fragment realism Plausible breakage, fragment formation, and subsequent motion.

Body turns and articulation Anatomically coherent turning and joint movements.

Hand–object contact and handover Stable grasping, contact, release, and object transfer.

Consistency across shot scales Stable subjects and scenes between near and far views.

Close-ups at normal speed Detailed interactions with natural motion timing.

Occlusion and identity preservation Object and subject continuity through occlusion.

Mechanical constraints and coupling Motion consistent with connected parts and mechanisms.

Deformation, recovery, and residual effects Plausible shape changes, recovery, and lasting deformation.

**Table 3 V-Pitfalls evaluation on 297 common prompts from the 300-case benchmark.** Scores are equal-weight

means of the three reported judge means, on a 1–5 scale. Source means are rounded to two decimals. PixVerse-Omni

uses PE v2.3; Top-3 uses the original prompt. Baseline labels follow their mean across all six dimensions in the

three-judge aggregate. Bold indicates the highest mean, without a significance claim.

Dimension Top-2 Top-4 Top-3 PixVerse-Omni

**4.18**

Physical plausibility 3.89 3.90 3.87 **4.54**

Causal ordering 4.20 3.98 4.04 **4.67**

Visual realism 4.58 4.61 4.32 **4.59**

Temporal consistency 4.50 4.54 4.23 **4.31**

Instruction following 3.63 3.36 3.66 **4.11**

Freedom from critical defects 3.48 3.14 3.54

Averaging the three reported judge means gives PixVerse-Omni the highest score in all six dimensions. Baseline

labels Top-2, Top-3, and Top-4 follow their mean score across the six dimensions in this aggregate and remain

fixed in the per-judge plots. Its physical plausibility and causal ordering scores are **4.18** and **4.54**; instruction

following and freedom from critical defects reach **4.31** and **4.11**. Top-3 scores 3.87, 4.04, 3.66, and 3.54 on

these dimensions, respectively. Visual realism and temporal consistency are closer among the stronger systems,

emphasizing the importance of evaluating requested actions and failure modes alongside appearance.

## Three-judge mean

## Gemini

Physics

Physics

3

3

Causality

Defects

Causality

Defects

Realism

Instructions

Realism

Instructions

Temporal

Temporal

PixVerse-Omni

Top-2 Top-4 Top-3

## GPT

## Qwen

Physics

Physics

3

3

Causality

Defects

Causality

Defects

Realism

Instructions

Realism

Instructions

Temporal

Temporal

**Figure 8 Aggregate and per-judge physical capability profiles.** Three-judge means and individual Gemini, GPT,

and Qwen scores on 297 shared prompts, all using 0–5 radial axes. Judge-specific rankings differ.

Individual-judge results reveal meaningful variation. GPT assigns Top-3 the highest visual-realism score and

Top-4 the highest temporal-consistency score, while the three-judge aggregate favors PixVerse-Omni in both

dimensions.

## Physical plausibility

## Causal ordering

4.20 3.98

**4.18**

3.90

3.89

3.87

PixVerse

## Visual realism

**4.67**

4.61

4.58

**4.54**

4.32

4.04

PixVerse

PixVerse

Top-2 Top-4 Top-3 Top-2 Top-4 Top-3 Top-2 Top-4 Top-3

Omni

## Temporal consistency

## Instruction following

**4.59**

4.54

4.50

4.23

3.63

3.36

PixVerse

Omni

Omni

## Freedom from

## critical defects

**4.31**

**4.11**

3.66

3.54

3.48

3.14

PixVerse

PixVerse

Top-2 Top-4 Top-3 Top-2 Top-4 Top-3 Top-2 Top-4 Top-3

Omni

Omni

Omni

**Figure 9 Physical and causal evaluation across four models.** Equal-weight averages of the three reported judge

means on the same 297 prompts, using a full 0–5 plotting axis. The comparison retains each system’s evaluated prompt

configuration; no statistical significance is inferred.

### 3.3 RBench: Robot-Oriented Video Generation

RBench evaluates image-to-video generation for embodied interactions across five task categories and four

robot embodiments \[13\]. We use its Qwen evaluator track and retain the published overall score and category

scores. Baseline labels follow the overall ranking in the combined comparison set and are reused across

category plots; Top-2a and Top-2b distinguish tied entries. Table 4 combines the December 9, 2026 public

leaderboard snapshot with the PixVerse-Omni, Top-5, and Top-2a results supplied for this report. These

added results are not represented as independently verified public leaderboard entries.

PixVerse-Omni has the highest reported overall score in this comparison set, **0.811**. It leads the comparison in

spatial relationships (0.948), multi-entity collaboration (0.978), and long-horizon planning (0.881). Top-2a

scores 0.788 overall and 0.858 in visual reasoning, compared with 0.855 for PixVerse-Omni. The Top-2a mean

is computed from 644 available results out of 650 requested samples; the remaining six samples are not assigned

zero scores. We retain the source-reported means and do not recompute the rows on a common sample

intersection. This comparison therefore describes the reported results, rather than a strictly matched-sample

evaluation. The examples span structured interactions across multiple entities and extended action sequences.

Performance varies across robot embodiments; the highest overall score does not imply leadership on every

embodiment-specific metric.

1.0

**0.811** 0.788 0.788 0.784 0.781 0.775 0.762 0.755

0.8

0.698

0.651 0.632 0.609

0.6

0.4

0.2

0.0

0.575 0.551 0.542 0.531 0.514

0.486

0.453

0.322

0.207

0.104

**Figure 10 Overall RBench scores.** The full 22-model comparison uses the Qwen evaluator. The purple-to-orange

gradient highlights PixVerse-Omni; all other models use pale lavender. PixVerse-Omni, Top-5, and Top-2a are author

supplied.

## Common manipulation

## Spatial relationships

0.862

PixVerse-Omni

PixVerse-Omni

0.864

Top-2a

Top-2a

0.868

Top-2b

Top-2b

0.897

Top-4

Top-4

0.774

Top-5

Top-5

0.805

Top-6

Top-6

0.0 0.5 1.0

0.0 0.5 1.0

## Long-horizon planning

## Visual reasoning

0.881

PixVerse-Omni

PixVerse-Omni

0.816

Top-2a

Top-2a

0.802

Top-2b

Top-2b

0.854

Top-4

Top-4

0.858

Top-5

Top-5

0.787

Top-6

Top-6

0.0 0.5 1.0

0.0 0.5 1.0

## Dual arm

0.685

PixVerse-Omni

PixVerse-Omni

0.708

Top-2a

Top-2a

0.666

Top-2b

Top-2b

0.708

Top-4

Top-4

0.728

Top-5

Top-5

0.698

Top-6

Top-6

0.0 0.5 1.0

0.0 0.5 1.0

## Multi-entity collaboration

0.948

0.978

PixVerse-Omni

0.790

0.921

Top-2a

0.930

0.932

Top-2b

0.740

0.924

Top-4

0.808

0.912

Top-5

0.860

0.960

Top-6

0.0 0.5 1.0

## Single arm

0.855

0.697

PixVerse-Omni

0.858

0.738

Top-2a

0.818

0.671

Top-2b

0.750

0.742

Top-4

0.802

0.732

Top-5

0.821

0.706

Top-6

0.0 0.5 1.0

## Quadruped

## Humanoid

0.706

0.685

PixVerse-Omni

0.678

0.720

Top-2a

0.670

0.734

Top-2b

0.726

0.716

Top-4

0.702

0.711

Top-5

0.634

0.705

Top-6

0.0 0.5 1.0

**Figure 11 RBench category scores.** Five task categories and four robot embodiments are compared using the same

six models with the highest overall scores. All axes start at zero. The overall score is reported separately in Figure 10.

**Table 4 RBench results with the Qwen evaluator.** Overall and all nine category scores for 22 models. Higher is better.

Labels use the overall rank, with ties preserved; Top-2a and Top-2b distinguish the two tied entries. PixVerse-Omni,

Top-5, and Top-2a are author-supplied results; the other scores come from the public Qwen leaderboard snapshot of

December 9, 2026. Top-2a averages 644 available results out of 650 requested samples, without zero-imputing the

remaining six. Rows retain their source-reported sample coverage and are not recomputed on a common intersection.

Bold denotes column maxima.

Task categories Robot embodiments

Rank Model Overall Manip. Spatial Multi. Long. Reason. Single Dual Quad. Human.

**PixVerse-Omni** **0.811** **0.948** **0.978** **0.881**

1 0.862 0.855 0.697 0.685 0.706 0.685

**0.858**

2 Top-2a 0.788 0.864 0.790 0.921 0.816 0.738 0.708 0.678 0.720

2 Top-2b 0.788 0.868 0.930 0.932 0.802 0.818 0.671 0.666 0.670 0.734

**0.897** **0.742** **0.726**

4 Top-4 0.784 0.740 0.924 0.854 0.750 0.708 0.716

5 Top-5 0.781 0.774 0.808 0.912 0.858 0.802 0.732 0.728 0.702 0.711

6 Top-6 0.775 0.805 0.860 0.960 0.787 0.821 0.706 0.698 0.634 0.705

7 Top-7 0.762 0.843 0.840 0.892 0.705 0.820 0.696 0.706 0.632 0.720

**0.730** **0.759**

8 Top-8 0.755 0.856 0.665 0.899 0.716 0.790 0.708 0.674

9 Top-9 0.698 0.709 0.660 0.921 0.681 0.550 0.688 0.678 0.670 0.728

10 Top-10 0.651 0.836 0.685 0.846 0.657 0.524 0.509 0.568 0.578 0.656

11 Top-11 0.632 0.688 0.512 0.768 0.597 0.507 0.646 0.647 0.639 0.688

12 Top-12 0.609 0.678 0.465 0.814 0.490 0.354 0.698 0.602 0.666 0.710

13 Top-13 0.575 0.507 0.500 0.848 0.353 0.405 0.660 0.632 0.611 0.656

14 Top-14 0.551 0.598 0.402 0.722 0.450 0.420 0.511 0.534 0.638 0.682

15 Top-15 0.542 0.688 0.400 0.702 0.465 0.270 0.519 0.562 0.604 0.664

16 Top-16 0.531 0.546 0.400 0.687 0.324 0.358 0.612 0.574 0.654 0.628

17 Top-17 0.514 0.465 0.505 0.591 0.302 0.386 0.589 0.570 0.584 0.633

18 Top-18 0.486 0.450 0.382 0.734 0.358 0.286 0.487 0.487 0.588 0.603

19 Top-19 0.453 0.455 0.240 0.630 0.197 0.345 0.403 0.500 0.670 0.635

20 Top-20 0.322 0.290 0.240 0.426 0.096 0.030 0.374 0.422 0.494 0.524

21 Top-21 0.207 0.118 0.140 0.082 0.019 0.030 0.344 0.390 0.380 0.364

22 Top-22 0.104 0.029 0.065 0.025 0.000 0.000 0.290 0.106 0.251 0.170

Manip.: common manipulation; Spatial: spatial relationships; Multi.: multi-entity collaboration; Long.: long-horizon planning; Reason.:

visual reasoning. Single/Dual: single/dual robot arms; Quad.: quadruped; Human.: humanoid.

## 4 Capabilities and Applications

The qualitative results cover long-form generation, multimodal reference control, and visual quality. Within

each area, task-based subsections group related examples and show the inputs and generated moments that

support them. Captions specify the input conditions and duration of each example.

### 4.1 Long-Form Generation and Temporal Control

The four storyboards span 40 to 90 seconds. Each panel shows a frame from one observed shot, its duration,

and its position on the timeline.

#### 4.1.1 Cinematic Narrative

A pocket watch rolls across the floor of a midnight train. When the doors open, the passenger steps onto

a steam-filled platform to meet a woman in a red scarf. Close-ups of the watch link their encounter to his

return to the carriage at dawn.

## Cinematic Narrative

21 shots  /  90 s

S01 Carriage

S02 Sleep

5s

0–5s

4s

5–9s

S05 Open

S06 Smile

S07 Doors

5s

17–21s

5s

21–26s

5s

26–30s

S10 Wrist

S11 Offer

S12 Reply

2s

37–40s

3s

40–43s

2s

43–45s

S15 Farewell

S16 Dawn

10s

54–64s

4s

64–68s

S19 Reunion

S20 Sunlight

7s

76–83s

2s

83–85s

S03 Roll

S04 Inspect

4s

9–12s

4s

12–17s

S08 Platform

S09 Clock

5s

30–35s

2s

35–37s

S13 Handover

S14 Dial

3s

45–48s

6s

48–54s

S17 Ticket

S18 Reflect

3s

68–71s

5s

71–76s

S21 Carriage

6s

85–90s

0s 10s 20s 30s 40s 50s 60s 70s 80s 90s

**Figure 12 Cinematic Narrative.** 21 shots across 90 seconds. Frames are sampled directly from the generated video.

## Action Choreography

21 shots  /  60 s

S01 Rain

S02 Tunnel

4s

0–4s

5s

4–9s

S05 Impact

S06 Leap

S07 Turn

2s

13–15s 15s 15–16s

S10 Clash

S11 Fall

S12 Recoil

1s

26–27s 27s 27–28s

S15 Mask

S16 Focus

2s

31–33s

6s

33–39s

S19 Burst

S20 Fade

3s

45–48s

6s

48–53s

S03 Grin

S04 Swarm

3s

9–12s

1s

12–13s

S08 Duo

S09 Above

2s

16–18s

8s

18–26s

S13 Flare

S14 Wall

1s

28–29s

2s

29–31s

S17 Portal

S18 Surge

4s

39–43s

2s

43–45s

S21 Rooftop

7s

53–60s

0s 10s 20s 30s 40s 50s 60s

**Figure 13 Action Choreography.** 21 shots across 60 seconds. Frames are sampled directly from the generated video.

#### 4.1.2 Action Choreography

A rain-soaked street gives way to a subway tunnel where two figures confront a swarm of masks. Wide views

establish the confrontation, while closer exchanges follow the characters through the action. The sequence

ends on a rooftop at dawn.

## Promotional Storytelling

23 observed shots   /   40 s

2 s

2 s

Engine Rev

Shot-01

Bulldog Driver

Shot-02

Rhino Kickflip

Shot-03

0·2 s

2·4 s

4·7 s

1 s

3 s

Skate Footwork

Shot-06

Shepherd Breakdance

Shot-07

Raccoon Acrobatics

Shot-08

11·12 s

12·15 s

15·18 s

2 s

2 s

Group Jump

Shot-11

Bear Dribble

Shot-12

Bear Dunk

Shot-13

22·23 s

23·25 s

25·27 s 27·28 s 28 s

Ball Balance

Shot-16

Rabbit Spin

Shot-17

28 s 28 s 28·29 s

Exhaust Puff

Shot-20

Music Break

Shot-21

33 s 33 s 33·34 s

3 s

2 s

3 s

Rail Grind

Shot-04

Group Skating

Shot-05

7·9 s

9·11 s

3 s

3 s

1 s

Trio Dance

Shot-09

Cat Turn

Shot-10

18·21 s

21·22 s

2 s

Throttle Twist

Shot-14

Rhino Landing

Shot-15

4 s

Dance Footwork

Shot-18

Road Cruise

Shot-19

29·33 s

6 s

Vehicle Convoy

Shot-22

Park Finale

Shot-23

34·40 s

0s 10s 20s 30s 40s

**Figure 14 Promotional Storytelling.** 23 shots across 40 seconds, sampled from the generated video. Shot labels

summarize the visible action.

#### 4.1.3 Promotional Storytelling

The 40-second promotional sequence follows an animal cast through a city park, linking a sports-car opening

with skateboarding, roller skating, street dance and basketball. Wide group scenes alternate with character

reactions and action details. Brief inserts accelerate the later montage before a continuous pullback reveals

the park and surrounding skyline. The storyboard identifies the action and timing of each of the 23 shots.

## Product Advertising

16 shots  /  90 s

S01 Silhouette

S02 Droplet

5s

0–5s

4s

5–9s

S05 Arches

S06 Reflection

2s

17–19s

3s

19–22s

S09 Cubes

S10 Splash

6s

35–41s

3s

41–44s

S13 Arc

S14 Bubbles

2s

54–56s

7s

56–64s

S03 Cap

S04 Reveal

4s

9–13s

5s

13–17s

S07 Cavern

S08 Glacier

5s

22–27s

8s

27–35s

S11 Pour

S12 Array

5s

44–49s

6s

49–54s

S15 Sweep

S16 Packshot

4s

64–68s

22s

68–90s

0s 10s 20s 30s 40s 50s 60s 70s 80s 90s

**Figure 15 Product Advertising.** 16 shots across 90 seconds. Frames are sampled directly from the generated video.

#### 4.1.4 Product Advertising

A cobalt-blue bottle appears first in silhouette, then beneath concrete arches and inside an ice cavern. Close-

ups of droplets, ice cubes and a pour give way to a radial arrangement of bottles. The final shot holds on the

AURA name as the camera pulls back.

### 4.2 Omni-Modal References and Controllable Editing

The selected reference cases separate the roles of appearance, props, cast, setting and motion. Figures expose

the supplied inputs alongside generated frames, so that a visually attractive result can also be checked against

the creative brief.

#### 4.2.1 Identity, Wardrobe and Attribute Binding

The outfit-transfer example supplies identity, clothing and room references separately. The brunette identity

comes from the first image, while the brown sleeveless top and white trousers come from the clothing reference.

Five sampled views show the subject in the requested outfit and setting.

## REFERENCE INPUTS

## GENERATED OUTPUTS

1 s

2 s

4 s

5 s

7 s

**Figure 16 Identity and wardrobe binding.** Three images separately provide the subject’s identity, the requested

outfit and the room. Five sampled output moments are shown.

#### 4.2.2 Multi-Character and Image-Collection Composition

Five character sheets and one collection of location views define a group of friends in an old internet café. The

generated sequence introduces the shared room, moves into individual reactions and returns to a five-person

composition. Clothing, glasses and seating provide visible cues for distinguishing the cast. The location

collage counts as one image input, giving six images in total; dialogue and sound are requested in text.

**Figure 17 Five characters from six image inputs.** The complete input set precedes six moments from the 21-second

generated story.

#### 4.2.3 Product, Style and Environment References

Two product photographs define the perfume bottle’s tapered glass body, wood-grain cap and label placement.

A third image supplies golden sparks. The output combines these roles in a moving product presentation: the

bottle remains the visual anchor as the framing and surrounding light effects change.

**Figure 18 Product and effect composition.** Two bottle references and one spark reference condition a 10-second

presentation.

#### 4.2.4 Motion, Camera and Staging References

A simple greybox video supplies action and shot progression, while one image defines a swordswoman and the

moonlit xianxia setting. The result replaces the geometric subject with the specified character and develops

the lotus encounter through wide action views and a closer ending. Sampled frames from both the source

video and output make the change in visual treatment inspectable. Section 4.3.3 separately illustrates camera

staging and changes in shot scale.

**Figure 19 Greybox action rendered in a new visual setting.** One appearance image, three moments from the

source video and six generated moments.

#### 4.2.5 Reference-Guided Video Editing

Video references provide a temporal composition, while image references specify the appearance to introduce

into that composition. Figure 20 illustrates this relationship with an animal-appearance replacement: the

supplied blue-eyed seal-point cat replaces the gray-and-white source cat. Its dark facial mask, cream coat,

and blue eyes remain recognizable through changes in shot scale and background.

**Figure 20 Reference-directed video editing.** The actual cat reference appears at left, followed by source and

generated frames sampled at matching elapsed times. The original editing instruction explicitly requests the animal-

appearance replacement.

The reference video and appearance image supply complementary information: an existing presentation and

the attributes to change. The paired samples make that transformation visible. They illustrate visual editing;

preservation of exact choreography, voice, and audiovisual synchronization requires assessment of the full clips

and dedicated measurements.

### 4.3 Visual Quality and World Understanding

The following examples examine spatial composition, visual style, material appearance, camera staging and

physical interaction. The figures present frames at their original output resolution. Time labels identify

sampled moments rather than shot boundaries.

#### 4.3.1 Scene Composition and Cinematic Detail

A procession crosses a pale teal city toward a monumental spherical structure. Repeated arches and human

figures establish scale. The opening doors and the later aerial view expose different levels of the same

environment, connecting surface detail with the larger spatial layout.

01   1 s 02   5 s 03   10 s

04   14 s 05   23 s 06   26 s

**Figure 21 Architecture across changing scales.** Six moments from a 30-second text-to-video sequence, progressing

from a ceremonial avenue to the rising spherical structure.

#### 4.3.2 Visual Style, Lighting and Material Appearance

An armored protagonist moves from an art gallery into painted worlds. The sequence contrasts architectural

depth, a portrait painting, a star-filled painted sky and a sunlit bedroom. Changes in surface treatment and

illumination distinguish the settings while the armor provides a recurring visual cue.

01   0 s 02   6 s

03   22 s 04   41 s

**Figure 22 A journey through contrasting visual worlds.** Four moments from a 45-second generated sequence,

spanning a gallery, painted imagery and a domestic interior.

A separate stop-motion-style sequence uses felt creatures in a miniature setting. Visible wool fibers, sculpted

surfaces, a wooden tabletop and candlelight establish a tactile appearance. Close views of the characters

alternate with wider views of their interaction and the surrounding set.

01   1 s 02   5 s 03   10 s

04   17 s 05   25 s 06   32 s

**Figure 23 Felt textures and miniature staging.** Six moments from a 35-second generated sequence. Fibrous materials

and warm–cool lighting distinguish the characters and their environment.

#### 4.3.3 Camera Language and Shot Scale

The library sequence stages two characters within a circular hall. A wide view establishes the spiral staircase,

while subsequent views follow movement along the steps and bring the characters closer to the camera. The

changing framing preserves the staircase and shelving as spatial anchors.

01   1 s 02   2 s 03   4 s

04   8 s 05   10 s 06   13 s

**Figure 24 Camera staging in a layered interior.** Six moments from a 15-second sequence, showing the wide view,

character staging and closer framing.

#### 4.3.4 Physical Interactions and World Understanding

A small character moves through a mechanical workshop filled with oversized gears, springs and moving

structures. The sampled sequence follows jumps, a landing between machine parts and subsequent reactions.

A second sequence stages a confrontation in a river, using a net, splashing water and changes in the characters’

positions to make the interaction visible. These examples illustrate generated action and scene continuity;

quantitative physical evaluation is reported separately in Section 3.2.

01   1 s 02   4 s 03   8 s

04   14 s 05   23 s 06   28 s

**Figure 25 Action inside a mechanical workshop.** Six moments from a 30-second generated sequence. The character

moves among large machine components, with wider views and close reactions showing the progression.

01   1 s 02   5 s 03   10 s

04   17 s 05   23 s 06   30 s

**Figure 26 Character interaction in a river environment.** Six moments from a 35-second generated sequence. The

samples show a group approaching, a net around the larger creature, water displaced during the encounter, and its

return toward the cave.

## 5 Limitations and Outlook

Complex reference combinations can introduce conflicting requirements, while extended sequences can

accumulate deviations in subject identity, scene structure, or object state. Fine text, small product details,

crowded interactions, and precise audiovisual alignment remain demanding. Reference-guided editing must

also balance the requested change with preservation of the surrounding content. These limitations call for

evaluation of complete sequences and source-output pairs, alongside frame-level visual inspection.

Future development will focus on more reliable composition of heterogeneous references, sustained consistency

over longer sequences, and finer control of events, speech, and visual details. Broader evaluations across

languages, creative domains, and physically grounded interactions will help characterize progress beyond

aggregate preference scores.

## 6 Author Contributions

**Contributors:** Lionel Deng1,2 ‡, Muyuan Lin1 ‡, Jason Chen1,2, Muyao Chen1, Xiran Chen1, Yinuo Chen1,

Jingyi Chi1, Xinyue Deng1, Yuanshu Hu1, Henry Huang1,2, Yuchen Jia1, Zeyu Jiang1, Power Law1, Nan Li1,

Wenxi Li1, Xiaoyu Li1, Jack Lin2, Chengyu Liu1, Ethan Liu1,2, Jingyi Liu1, Xiaoran Liu1, Yiran Liu1,

Yuanxi Luo1, Jensen Ma1,2, Zhixia Pan1, Zimo Qu1, Yuchen Ren1, Limpid Si1,2, Jasper Tian2, Ruoxi Tian1,

Chenyu Wang1, Xuanchen Wang1, Yiran Wang1, Chenxi Xu1, Zimo Xu1, Yiran Ye1, Kevin Zhang1,2,

Ryan Zhang1,2, Zixuan Zhang1, Jingran Zhou1, Snow Yuri1 †, Daquan Zhou2 †∗, Changhu Wang1 ∗.

**Affiliations:**1PixVerse Research 2 DAGroup, Peking University

**Author Roles:**‡Equal Contribution † Project Leader ∗Corresponding Author

## References

\[1\] Artificial Analysis. Oryx\_1206 Model Quality Evaluation: AA-Video v2.1, 2026. Evaluation dated December 7, 2026; return report and charts supplied by the authors. \[2\] Artificial Analysis. AA-Video v2.1 Image-to-Video Leaderboards, 2026. URL https://artificialanalysis.ai/video/lead erboard/image-to-video. Public leaderboard snapshot, December 15, 2026; with and without audio. \[3\] Artificial Analysis. AA-Video v2.1 Text-to-Video Leaderboards, 2026. URL https://artificialanalysis.ai/video/lead erboard/text-to-video. Public leaderboard snapshot, December 15, 2026; with and without audio. \[4\] Hritik Bansal, Zongyu Lin, Tianyi Xie, et al. VideoPhy: Evaluating physical commonsense for video generation. *arXiv* *preprint arXiv:2406.03520*, 2024. URL https://arxiv.org/abs/2406.03520. \[5\] Andreas Blattmann, Tim Dockhorn, Sumith Kulal, et al. Stable Video Diffusion: Scaling Latent Video Diffusion Models to Large Datasets. *arXiv preprint arXiv:2311.15127*, 2023. URL https://arxiv.org/abs/2311.15127. \[6\] Andreas Blattmann, Robin Rombach, Huan Ling, et al. Align your Latents: High-Resolution Video Synthesis with Latent Diffusion Models. *arXiv preprint arXiv:2304.08818*, 2023. URL https://arxiv.org/abs/2304.08818. \[7\] ByteDance. Dreamina-Seedance-2.5 Series Tutorial. Official model documentation, 2026. URL https://docs.byteplus.co m/en/docs/modelark/seedance-2-5. \[8\] Guibin Chen, Dixuan Lin, Jiangping Yang, et al. SkyReels-V2: Infinite-length Film Generative Model. *arXiv preprint* *arXiv:2504.13074*, 2025. URL https://arxiv.org/abs/2504.13074. \[9\] Guibin Chen, Dixuan Lin, Jiangping Yang, et al. SkyReels-V4: Multi-modal video-audio generation, inpainting and editing model. *arXiv preprint arXiv:2602.21818*, 2026. URL https://arxiv.org/abs/2602.21818.

\[10\] Junsong Chen, Yuyang Zhao, Jincheng Yu, et al. SANA-Video: Efficient video generation with block linear diffusion transformer. *arXiv preprint arXiv:2509.24695*, 2025. URL https://arxiv.org/abs/2509.24695.

\[11\] Yuxuan Chen, Xiaojie Li, Hao Chen, Juncheng Ma, Kewei Zhang, Zhongjing Du, Guoqiang Wei, Fangfang Wang, Zhen Dong, Zhiyang Dou, Liming Zhao, Yan Zeng, Jianwei Zhang, and Daquan Zhou. PhysLoop: Harnessing LLMs’ physics awareness for self-improving video generation models. *arXiv preprint arXiv:2611.16748*, 2026. URL https://arxiv.org/abs/2611.16748.

\[12\] Yufan Deng, Yuanyang Yin, Xun Guo, Yizhi Wang, Jacob Zhiyuan Fang, Shenghai Yuan, Yiding Yang, Angtian Wang, Bo Liu, Haibin Huang, and Chongyang Ma. MAGREF: Masked guidance for any-reference video generation with subject disentanglement. *arXiv preprint arXiv:2505.23742*, 2025. URL https://arxiv.org/abs/2505.23742.

\[13\] Yufan Deng, Zilin Pan, Hongyu Zhang, Xiaojie Li, Ruoqing Hu, Yufei Ding, Yiming Zou, Yan Zeng, and Daquan Zhou. Rethinking video generation model for the embodied world. *arXiv preprint arXiv:2601.15282*, 2026. URL https://arxiv.org/abs/2601.15282.

\[14\] Google. Veo 3.1. Official model documentation, 2026. URL https://docs.cloud.google.com/gemini-enterprise-agent -platform/models/veo/3-1-generate.

\[15\] Yuwei Guo, Ceyuan Yang, Anyi Rao, et al. AnimateDiff: Animate Your Personalized Text-to-Image Diffusion Models without Specific Tuning. *arXiv preprint arXiv:2307.04725*, 2023. URL https://arxiv.org/abs/2307.04725.

\[16\] Yoav HaCohen, Benny Brazowski, Nisan Chiprut, et al. LTX-2: Efficient joint audio-visual foundation model. *arXiv preprint* *arXiv:2601.03233*, 2026. URL https://arxiv.org/abs/2601.03233.

\[17\] Hao He, Yinghao Xu, Yuwei Guo, et al. CameraCtrl: Enabling Camera Control for Text-to-Video Generation. *arXiv* *preprint arXiv:2404.02101*, 2024. URL https://arxiv.org/abs/2404.02101.

\[18\] Jonathan Ho, William Chan, Chitwan Saharia, et al. Imagen Video: High Definition Video Generation with Diffusion Models. *arXiv preprint arXiv:2210.02303*, 2022. URL https://arxiv.org/abs/2210.02303.

\[19\] Wenyi Hong, Ming Ding, Wendi Zheng, Xinghan Liu, and Jie Tang. CogVideo: Large-scale Pretraining for Text-to-Video Generation via Transformers. *arXiv preprint arXiv:2205.15868*, 2022. URL https://arxiv.org/abs/2205.15868.

\[20\] Ziqi Huang, Yinan He, Jiashuo Yu, et al. VBench: Comprehensive benchmark suite for video generative models. *arXiv* *preprint arXiv:2311.17982*, 2023. URL https://arxiv.org/abs/2311.17982.

\[21\] Dan Kondratyuk, Lijun Yu, Xiuye Gu, et al. VideoPoet: A Large Language Model for Zero-Shot Video Generation. *arXiv* *preprint arXiv:2312.14125*, 2023. URL https://arxiv.org/abs/2312.14125.

\[22\] Weijie Kong, Qi Tian, Zijian Zhang, et al. HunyuanVideo: A Systematic Framework For Large Video Generative Models. *arXiv preprint arXiv:2412.03603*, 2024. URL https://arxiv.org/abs/2412.03603.

\[23\] Kuaishou. Kling AI Officially Launches Next-Generation Kling 4.0, Raising the Bar for Professional-Grade Video Models. Official model announcement, 2026. URL https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-o fficially-launches-next-generation-kling-40-raising/.

\[24\] Lijie Liu, Tianxiang Ma, Bingchuan Li, Zhuowei Chen, Jiawei Liu, Gen Li, Siyu Zhou, Qian He, and Xinglong Wu. Phantom: Subject-consistent video generation via cross-modal alignment. In *Proceedings of the IEEE/CVF International Conference* *on Computer Vision*, 2025. URL https://arxiv.org/abs/2502.11079.

\[25\] Chetwin Low, Weimin Wang, and Calder Katyal. Ovi: Twin Backbone Cross-Modal Fusion for Audio-Video Generation. *arXiv preprint arXiv:2510.01284*, 2025. URL https://arxiv.org/abs/2510.01284.

\[26\] Guoqing Ma, Haoyang Huang, Kun Yan, et al. Step-Video-T2V Technical Report: The Practice, Challenges, and Future of Video Foundation Model. *arXiv preprint arXiv:2502.10248*, 2025. URL https://arxiv.org/abs/2502.10248.

\[27\] Meituan LongCat Team. LongCat-Video Technical Report. *arXiv preprint arXiv:2510.22200*, 2025. URL https://arxiv. org/abs/2510.22200.

\[28\] MiniMax. MiniMax-H3. Official model card, 2026. URL https://www.minimax.io/blog/minimax-h3.

\[29\] OpenAI. Video generation models as world simulators. Technical report, 2024. URL https://openai.com/index/video-g eneration-models-as-world-simulators/.

\[30\] OpenAI. Sora 2 Is Here. Official model announcement, 2025. URL https://openai.com/index/sora-2/.

\[31\] Adam Polyak, Amit Zohar, Andrew Brown, et al. Movie Gen: A cast of media foundation models. *arXiv preprint* *arXiv:2410.13720*, 2024. URL https://arxiv.org/abs/2410.13720.

\[32\] Runway. Runway Gen-4.5: State-of-the-Art AI Video Generation. Official research announcement, 2025. URL https: //runway.com/research/introducing-runway-gen-4.5.

\[33\] Seedance Team. Seedance 2.0: Advancing video generation for world complexity. *arXiv preprint arXiv:2604.14148*, 2026. URL https://arxiv.org/abs/2604.14148.

\[34\] Uriel Singer, Adam Polyak, Thomas Hayes, et al. Make-A-Video: Text-to-Video Generation without Text-Video Data. *arXiv preprint arXiv:2209.14792*, 2022. URL https://arxiv.org/abs/2209.14792.

\[35\] Team Kandinsky et al. Kandinsky 6.0 Video: Foundation models for synchronized video and audio generation. *arXiv* *preprint arXiv:2610.05608*, 2026. URL https://arxiv.org/abs/2610.05608.

\[36\] Ruben Villegas, Mohammad Babaeizadeh, Pieter-Jan Kindermans, et al. Phenaki: Variable Length Video Generation From Open Domain Textual Description. *arXiv preprint arXiv:2210.02399*, 2022. URL https://arxiv.org/abs/2210.02399.

\[37\] Wan Team. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025. URL

https://arxiv.org/abs/2503.20314.

\[38\] Zhouxia Wang, Ziyang Yuan, Xintao Wang, et al. MotionCtrl: A Unified and Flexible Motion Controller for Video Generation. *arXiv preprint arXiv:2312.03641*, 2023. URL https://arxiv.org/abs/2312.03641.

\[39\] Bing Wu, Chang Zou, Changlin Li, et al. HunyuanVideo 1.5 technical report. *arXiv preprint arXiv:2511.18870*, 2025. URL

https://arxiv.org/abs/2511.18870.

\[40\] Jinbo Xing, Menghan Xia, Yong Zhang, et al. DynamiCrafter: Animating Open-domain Images with Video Diffusion Priors. *arXiv preprint arXiv:2310.12190*, 2023. URL https://arxiv.org/abs/2310.12190.

\[41\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, et al. CogVideoX: Text-to-video diffusion models with an expert transformer. *arXiv preprint arXiv:2408.06072*, 2024. URL https://arxiv.org/abs/2408.06072.

\[42\] Shenghai Yuan, Xianyi He, Yufan Deng, Yang Ye, Jinfa Huang, Bin Lin, Chongyang Ma, Jiebo Luo, and Li Yuan. OpenS2V- Nexus: A detailed benchmark and million-scale dataset for subject-to-video generation. In *Advances in Neural Information* *Processing Systems*, volume 38, 2025. URL https://proceedings.nips.cc/paper\_files/paper/2025/hash/dae77d03bd51 a5acfe8519848a3af6c9-Abstract-Datasets\_and\_Benchmarks\_Track.html.

\[43\] Jintao Zhang, Kai Jiang, Jintao Chen, et al. Vidu S1: A real-time interactive video generation model. *arXiv preprint* *arXiv:2607.03118*, 2026. URL https://arxiv.org/abs/2607.03118.

\[44\] Jintao Zhang, Kai Jiang, Jintao Chen, et al. Vidu S2: Real-time interactive, editable, and spatial video generation. *arXiv* *preprint arXiv:2609.11638*, 2026. URL https://arxiv.org/abs/2609.11638.

## A Qualitative Cross-Model Comparisons

The appendix presents selected comparisons of physical plausibility and causal event progression.

**A.1** **Physical Plausibility and Causal Events**

The V-Pitfalls categories include finer variations in viewing angle, visibility, release conditions, and the

required final state. The eight examples below cover object conservation, support removal, collision, fluid

transfer, elastic response, hand–object contact, and occlusion. Top-2, Top-4, and PixVerse-Omni are shown

at the same elapsed times within each task, using their evaluated configurations. These selected examples

illustrate observable differences in event execution; the aggregate results are reported in Section 3.2.

Objectconservationduringcollapse collapse-01-01

Fivecupsintwotiers;removethecentralsupportandletthestacksettle.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

2.75s

4.75s

Countthecupsbeforeandaftercollapse;inspecttheresponsetosupportremoval.

Supportremovalandrollingcontact collapse-01-04

Fourfoamcylinders;withdrawonelowersupportsotheuppercylinderrollsdown.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

2.75s

4.75s

Inspect the displaced support, the upper cylinder's descent, and the final four-piece arrangement.

**Figure 27 Object conservation and support removal.** The cup sequence tests the requested five-object arrangement

and its collapse after a central support is removed. The foam-cylinder sequence tests whether the upper object rolls

into the space left by a withdrawn support. Original-video frames are shown without generative enhancement.

Objectidentitythroughobliquecontact count-02-04

Anamberbeadcollideswithawoodenbead;bothremainvisibleastheyseparate.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

2.75s

4.75s

Followeachbeadthroughcontactandseparationwithoutchangesinobjectcount.

A bridgerespondstowithdrawnsupport collapse-01-02

Fourwoodenblocksformabridge;removingonesupportmakestheassemblydrop.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

Inspectlossofsupport,contactwiththetable,andpersistenceofallfourblocks.

2.75s

4.75s

Partialpouringandresidualliquid liquid-02-01

Pouronlypartoftheblueliquidintoasecondcontainer,thenstop.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

Compare the initial fill, transfer, and retained liquid in both containers.

2.75s

4.75s

**Figure 28 Contact and changing physical states.** The bead and bridge sequences test contact, separation, and loss

of support. Partial pouring tests whether liquid remains in the source container as the receiving container fills.

Deformationandelasticrecovery deform-01-01

Pressarectangularfoamblockwithafingertip,thenreleaseit.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

2.75s

4.75s

Inspecttheindentationunderpressureandtherecoveryafterthefingerlifts.

Contact-preservinghandover grasp-01-01

Transferagreenwoodenringbetweentwohandswithoutdroppingorduplicatingit.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

Followthereceivinggraspandthereleasinghandthroughthetransfer.

2.75s

4.75s

Identitycontinuitythroughocclusion occlusion-01-02

A yellowtoywagonpassesbehindanoccluderwhileabluewagonremainsnearby.

0.25s

1.50s

Top-2

Top-4

PixVerse-

Omni

Track the yellow wagon through disappearance and reappearance, alongside the blue wagon.

2.75s

4.75s

**Figure 29 Material response, handover, and identity continuity.** The examples follow foam deformation and

nearby.

recovery, a ring transferred between hands, and a yellow wagon passing behind an occluder while a blue wagon remains
