---
title: "TailSteer: Trajectory-Tail Steering for Drift-Resistant Multi-turn Image Editing"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.06741"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:38:47+00:00"
tags: []
---

# TailSteer: Trajectory-Tail Steering for Drift-Resistant Multi-turn Image Editing

_Original: https://arxiv.org/pdf/2611.06741_

**Ruikang Li**1 **Zixuan Chen**1 **Jiarui Wu**1 **Mingde Yao**1 **Yiyuan Zhang**1

**Yujin Wang**3 **Hanming Deng**2 **Lewei Lu**2 **Tianfan Xue**1

1MMLab, CUHK 2SenseTime Research 3Shanghai Artificial Intelligence Laboratory

## 1 Single-input with multi-turn editing

## Precise Local-editing

Base model

... Initial image Turn 1 Turn N

Base model after TailSteer

Turn 7 Turn 14 Turn 20 Turn 6 Turn 14 Turn 20

Source image

## Identity Preserving

Base model

Recolor,

Base model after TailSteer

![Figure 1](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-01.png)

*Figure 1: **Single- and multi-input multi-turn editing.** TailSteer substantially reduces cumulative drift over editing turns while retaining the base model’s (FLUX.2 \[klein\] Base 9B) editing capability.*

ABSTRACT

Strong single-turn editing performance does not guarantee reliable multi-turn interaction: as edited outputs are repeatedly reused, small unintended changes can accumulate into severe visual drift. This long-term drift is often mitigated through training on multi-turn data or cross-turn rollouts, potentially altering pretrained priors, or through specialized inference-time mechanisms that are difficult to scale to foundation models. We introduce **TailSteer**, a final-stage training framework that improves multi-turn robustness while retaining the generative and editing capabilities acquired through earlier training. TailSteer follows a simple principle: keep early denoising dynamics close to those of the base model and concentrate preservation corrections near the trajectory tail, where fine-grained deviations can be suppressed. These corrections are learned from the editor’s own on-policy denoising rollouts, using unchanged source content as a preservation reference without requiring curated ground-truth editing pairs. Experiments across the FLUX, SenseNova, and Qwen families show that TailSteer substantially reduces cumulative drift over 15–20 editing turns while largely preserving base-model performance on extensive text-to-image and single-image editing benchmarks. These results demonstrate that long-horizon editing robustness can be unlocked in foundation models after TailSteer, rather than by relearning their existing capabilities. **Project page:** `https://lyricccco.github.io/tailsteer/`

1 INTRODUCTION

Large-scale generative models have substantially advanced instruction-based image editing, achieving increasingly strong instruction following, visual fidelity, and content preservation in single-turn editing (OpenAI, 2025a;b; Black Forest Labs et al., 2025; Black Forest Labs, 2025a; Google, 2025). At the same time, image generation is increasingly embedded in interactive and conversational creative workflows. Recent systems, such as Nano Banana 2, ChatGPT Images, Reve, or Muse Image, allow users to repeatedly refine an image through natural-language feedback, visual references, and agentic interactions (Google, 2026; OpenAI, 2026; Reve, 2026; Meta, 2026). This interaction paradigm better matches how visual content is actually created: rather than specifying a complete target at once, users progressively develop an idea through a sequence of edits.

However, applying one-shot editors to iterative editing introduces a critical challenge: small errors in each edit can accumulate across successive turns. In a multi-turn workflow, each edited output becomes the next input, causing unintended changes to be repeatedly inherited by subsequent generations. As illustrated in Fig. 1, repeated editing can wash out fine textures, alter non-target object or facial details, distort background structures, and eventually produce visible artifacts. Thus, strong single-turn editing performance does not necessarily translate into robust long-horizon editing.

Existing approaches to improving multi-turn image editing can be broadly categorized into three families. i) *Adding auxiliary modules or constraints* to a pretrained model, by introducing spatial guidance (e.g., masks), specially trained LoRA adapters, or frequency corrections (Couairon et al., 2023; dx8152, 2026; Liao et al., 2026; Wang et al., 2026). These mechanisms improve preservation by sacrificing or constraining part of the large-scale generative prior learned by the pretrained model, and are therefore often limited to a relatively narrow range of localized edit types. ii) *Refining* *the representation space* to better support image editing. As reconstruction fidelity and generative capability are widely recognized as a latent-generative dilemma (Yao et al., 2025; Dieleman, 2025), Black Forest Labs specifically treats the VAE representation to obtain a more suitable editing space (Black Forest Labs, 2025b), while other approaches bypass the VAE and perform pixel-diffusion (Yu et al., 2026). Although these designs effectively alleviate errors within a single editing turn, they still suffer from noticeable degradation across repeated edits. iii) *Maintaining explicit memory* *across edits* within creative workflows, by caching latent states or previous visual context (Yu et al., 2025; Dalal et al., 2025; Kim et al., 2025a), or by leveraging reasoning models for agentic planning and iterative refinement in commercial generative systems (Meta, 2026; OpenAI, 2026). While these mechanisms help retain historical information across turns, they do not directly improve the underlying model itself. Consequently, long-horizon consistency remains bottlenecked by the base model’s own robustness under repeated editing, often with additional inference overhead.

Although these approaches can improve multi-turn consistency, they often require auxiliary modules, alternative representations, or dedicated models. We instead directly improve the foundation model, so that multi-turn robustness is built into the model. This will not introduce additional inference components and also remain complementary to existing agentic workflow-level solutions.

To improve the existing model, we first analyze why drifting happens in image editing, by inspecting the denoising trajectory. Prior studies show that diffusion sampling follows a coarse-to-fine progression: low-frequency structure is established early, whereas high-frequency details are mainly recovered near the trajectory tail (Qian et al., 2024). This is particularly relevant to multi-turn editing, where repeated edits progressively degrade high-frequency information (Liao et al., 2026). Moreover, because each inference state depends on preceding model predictions, prediction errors can propagate along the sampling trajectory (Ning et al., 2023; 2024; Li et al., 2024). Fig. 2 reveals that low-frequency similarity is already high before the final steps, whereas higher-frequency similarity rises sharply near the tail. Meanwhile, preservation error in unchanged regions continues to decrease but remains nonzero at the endpoint. These observations motivate refining the trajectory tail, where fine-grained details are finalized and residual preservation errors remain correctable.

Based on this insight, we introduce **TailSteer**, a final-stage training framework that improves multi-turn robustness by steering only the trajectory tail. Rather than broadly reshaping the foundation model’s learned prior, *TailSteer* *keeps early denoising dynamics close to those* *of the base model while progressively steering*

![Equation 1](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-01.png)

![Equation 2](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-02.png)

![Equation 3](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-03.png)

![Figure 2](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-02.png)

TailSteer’s tail-focused design offers three practical advantages. First, TailSteer improves long-horizon editing robustness while largely preserving the generative and editing capabilities acquired through earlier training. Extensive evaluations on text-to-image generation and single-turn editing benchmarks show performance close to the foundation models, alongside substantial reductions in cumulative drift. Second, TailSteer generalizes across model families and input settings by operating directly on denoising trajectories, without relying on a particular latent representation, attention mechanism, or model architecture. We validate this generality across FLUX (Black Forest Labs, 2026), SenseNova (Diao et al., 2026a), and Qwen (Qwen Team, 2026) backbones, including multi-image compositing and pose-guided editing. Finally, TailSteer constructs preservation supervision from source images and the base model’s own rollouts, without requiring curated ground-truth editing pairs or cross-turn training data. Our scaling experiments further show that larger and more diverse rollout datasets can improve drift resistance while retaining the base model’s editing capabilities.

*Figure 2: **Trajectory tail remains correctable.** Low-frequency content is recovered early, whereas higher-frequency details are primarily recovered near the tail (top), while preservation error in unchanged regions continues to decrease but remains non-zero at the endpoint (bottom).*

Our contributions are three-fold: (1) We identify the denoising trajectory tail as a key intervention point for multi-turn editing, where fine-grained details are finalized while residual preservation errors remain correctable without broadly altering earlier dynamics. (2) We introduce **TailSteer**, a final-stage training framework that learns from the model’s own on-policy rollouts, unlocking multi-turn robustness through trajectory-tail steering while largely preserving the base model’s learned priors. (3) We introduce **Add & Preserve** to separately evaluate cumulative drift and edit completion, alongside extensive evaluations on text-to-image generation, single-turn editing, and general multi-turn benchmarks. Results across FLUX, SenseNova, and Qwen demonstrate substantially enhanced model-native long-horizon preservation while largely retaining original capabilities, with preservation performance rivaling or even surpassing GPT-Image-2.5 Sunburst (via direct API calls).

2 RELATED WORK

Multi-turn degradation has also been observed in LLMs (Laban et al., 2026), despite their growing success in agentic workflows. For image generation, however, repeatedly reusing generated outputs can compound visual errors, making long-horizon editing robustness a critical bottleneck for agentic creation. Existing methods address this limitation from several directions. **Representation fidelity.** Prior work has explored the trade-off between reconstruction fidelity and generative learnability in latent representations, motivating improved representation designs (Dieleman, 2025; Yao et al., 2025; Black Forest Labs, 2025b). For iterative editing, other approaches mitigate accumulated reconstruction errors by reusing latent states across turns or improving stability under repeated encoding and decoding (Joseph et al., 2024; Almog et al., 2025). Alternatively, pixel-space generative models bypass the VAE bottleneck altogether (Li & He, 2026; Yu et al., 2026; Diao et al., 2026b). These approaches address representation-level limitations, whereas TailSteer improves long-horizon preservation by refining existing models’ denoising dynamics. **Inference-time guidance.** Prior work improves preservation through mask-guided constraints that localize edits (Avrahami et al., 2022; Couairon et al., 2023; Yin et al., 2025), and frequency-based corrections that mitigate content degradation across turns (Liao et al., 2026; Wang et al., 2026). Beyond these constraints, training-free methods guide inversion and sampling to balance editing and preservation (Zhou et al., 2025; Jiang et al., 2026; Kim et al., 2025b). While effective in specific settings, these specialized inference procedures may not readily generalize across foundation models and do not directly improve the underlying model’s robustness. **Feature reuse and visual memory.** Prior work improves editing consistency through feature reuse and cross-turn memory (Zhu et al., 2025; Kim et al., 2025a). Long-horizon video generation similarly leverages context retrieval and test-time memory (Yu et al., 2025; Dalal et al., 2025). Yet long-horizon consistency remains bottlenecked by the underlying generator’s per-step robustness. **Multi-turn-specific training.** Prior work trains multi-turn editors using video-derived sequences or cross-turn reinforcement learning (Qu et al., 2026; Huang et al., 2026), while others train consistency LoRAs (dx8152, 2026). In contrast, TailSteer unlocks base model’s multi-turn potential through trajectory-tail steering, without relearning editing behavior from cross-turn supervision.

3 METHOD

TailSteer follows a simple principle: preserve the base model’s early denoising dynamics while steering only its tail toward better preservation. We present the framework through three progressively connected parts. First, we construct preservation-aware supervision directly from the frozen editor’s own rollouts, forming a “data-free” training paradigm without manually curated ground-truth editing pairs. Second, we study a one-step terminal intervention with supervision applied only to the final sampling step, demonstrating that endpoint correction alone can reduce cumulative drift. Finally, we extend this single-step intervention to **TailSteer**, distributing preservation-oriented steering over multiple steps in the trajectory tail while retaining the original dynamics of the earlier steps.

3.1 PRESERVATION-AWARE TRAJECTORY ENDPOINT

To steer the trajectory tail, the first question is what the trajectory should be steered toward. This target should remain aligned with the model’s own editing trajectory while correcting only the unintended deviations accumulated during sampling. However, conventional manually curated source– target editing pairs are poorly suited to this purpose. Given the same source image and instruction, a generative editor may produce different yet valid outputs under different sampling seeds. For example, an instruction to add an apple may yield apples with different sizes, colors, or surface patterns. Our goal is not to force the model toward one particular edit realization, but to correct the rollout-induced errors while preserving the edit already chosen by the model.

Remarkably, the preservation target is already available in the source image: the content not requested to change. For example, when replacing an object in a local region, the surrounding subject and background should remain unchanged. Although modern editors exhibit strong instruction following to localize the requested edit, their denoising rollouts still introduce small deviations into such non-target content. These model-induced deviations therefore provide exactly the preservation errors that TailSteer aims to correct.

![Figure 3](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-03.png)

*Figure 3: **Data curation of preservation-aware trajectory endpoints.** We construct supervision from rollouts of the frozen base editor using two complementary edit types: (a) identity editing provides full-image preservation trajectories, while (b) local editing provides partial-preservation trajectories with spatially localized changes. Only samples that pass the corresponding sanity checks are retained and cached as training trajectories for subsequent TailSteer optimization.*

To obtain reliable supervision, we construct two complementary trajectory types in which the resulting edit is expected to preserve part of the source image, *identity editing* and *local editing*, as illustrated in Fig. 3. Identity editing requests no visual change and therefore provides full-image preservation supervision, whereas local editing confines the requested modification to a localized region, leaving the remaining content available for partial preservation supervision. We generate rollouts with the frozen base model and filter them using the corresponding identity or locality checks, retaining only trajectories with reliable preservation regions. For accepted edits, these regions are further converted into preservation masks, as described below.

For local editing, we further derive a binary preservation mask from the difference between the source image and the model’s generated result. The mask is not specified in advance as we do not require the generated edit to match a ground-truth target; instead, we only require the observed change in the masked regions to be sufficiently localized. Let xsrcdenote the source state, xbase the endpoint of the frozen base editor’s rollout, and M the resulting preservation mask, where M = 1 denotes regions that should remain unchanged. We construct preservation-aware target endpoint as

![Equation 4](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-04.png)

For identity editing, we simply set M = 1. Thus, xtgt restores the source content in preservation regions while retaining the edit realization produced by the base editor elsewhere.

For each accepted rollout, we cache the source state, selected intermediate states, the terminal state, the preservation mask, and the sampling seed for subsequent TailSteer training. Importantly, the two restricted prompt families are used only to obtain reliable preservation supervision; TailSteer itself learns a trajectory-level correction rather than an edit-specific behavior. We later show that this supervision generalizes beyond these training edits, improving multi-turn robustness for subject identity and multi-image-conditioned editing without sacrificing broader editing capabilities.

3.2 ONE-STEP TERMINAL INTERVENTION

We first test whether the curated preservation-aware endpoint can improve multi-turn stability through the smallest possible intervention: correcting only the final sampling step. To test this native solution, we initialize from the original base model and fine-tune it exclusively on the final sampling step: starting from the cached pre-terminal state, the model is supervised toward the preservation-aware endpoint, while the preceding timesteps receive no training objective (Fig. 4 (a)).

Let τ \< 1 denote the pre-terminal sampling time, with time increasing from noise at 0 to output at , the velocity toward the preservation-aware endpoint xtgt 1. Given the cached state xbase is

τ

![Equation 5](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-05.png)

## Inference

## model schedule

## Last sampling step

(i) Base model: all 50 steps

(our intervention)

...

"#$%

x!

(ii) Base model: steps 1-49 +

x)"#$%

Fine-tuned model: step 50

...

'(' denoising steps

x& x!

(iii) Fine-tuned model:

...

Last step fine-tuned trajectory Original base model trajectory

Start end

After 5 turns After 10 turns After 15 turns After 20 turns

all 50 steps

(a) Terminal–step fine–tuning (b) Multi-turn editing under different inference model schedules

*Figure 4: **One-step terminal intervention: benefits and limitations.** (a) We fine-tune FLUX.2- klein-9B with supervision only at the final sampling step, steering from the cached pre-terminal toward the preservation-aware target xtgt state 1. (b) The base model accumulates visible identity drift over repeated edits (top row). Applying the fine-tuned model only at the final step markedly improves long-horizon preservation (middle row), whereas using it throughout sampling causes desaturation and detail loss (bottom row). Therefore, it is necessary to preserve the earlier dynamics.*

![Equation 6](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-06.png)

We then use vτ as the supervision target only at the terminal update, encouraging the velocity pre-to endpoint xtgt dicted from 1:

![Equation 7](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-07.png)

![Equation 8](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-08.png)

where c denotes the editing condition. This confines the intervention to the final sampling update, directly examining how much multi-turn stability can be improved by modifying only the last step.

We evaluate this terminal intervention on FLUX.2 \[klein\] Base 9B with 50 sampling steps per edit (Fig. 4(b)). When the base model is used for all 50 steps, the base model exhibits visible facial degradation after five turns, which worsens with continued editing. In contrast, using the base model for the first 49 steps and the fine-tuned model only for the final update markedly reduces visible drift and better preserves subject identity, with visually stable results even after 20 turns. This demonstrates that the preservation-aware endpoint provides effective supervision for long-horizon multi-turn stability, even when correction is confined to a single sampling update.

However, applying the fine-tuned model to all 50 steps reveals a different trade-off. Although the outputs exhibit fewer conspicuous artifacts than those of the base model, they become desaturated and overly smooth, losing facial and scene details. Since the model’s parameters are shared across timesteps, terminal-only supervision can also disturb the model’s learned dynamics at earlier steps; preserving the original model prior therefore requires explicit model switching. Moreover, concentrating all correction in the final update leaves no opportunity for gradual adjustment. These limitations motivate our full TailSteer framework, which explicitly trains the model to preserve the model’s earlier dynamics while distributing the correction over the denoising trajectory tail, allowing a single trained model to perform the entire sampling process with improved multi-turn stability.

3.3 TAIL STEERING

The terminal intervention above leaves earlier predictions unconstrained and concentrates all correction in a single update. We therefore introduce **TailSteer**, an on-policy last-stage training framework that preserves the model’s learned dynamics over the earlier trajectory while progressively steering its tail toward the preservation-aware endpoint. Starting from the frozen base model, we initialize a trainable copy, denoted by vθ, as the *refined model*. Importantly, all supervision is constructed on states reached by the refined model’s own denoising rollouts, as illustrated in Fig. 5.

**Steering onset.** We extend the terminal correction to a trajectory tail by introducing a steering onset ks \< τ. This partitions the trajectory into a *prior region*, 0 ≤k ≤ks, and a *transition* *region*, ks \< k \< 1. Before ks, the refined model is trained to reproduce the original base model’s dynamics; after ks, the supervision gradually shifts toward the preservation endpoint.

**Cached trajectory anchors.** To obtain rollout states from the refined model without repeatedly replaying the full trajectory, we use cached base-model states as rollout anchors. In the prior region, states are cached at intervals of at most three sampling updates, including the onset state xbase . For

ks

![Figure 5](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-04.png)

*Figure 5: **On-policy training of TailSteer.** At randomly sampled training states xk1 and xk2, the refined model receives region-dependent supervision. In the prior region, its prediction is matched to the frozen base model’s velocity vbase; in the transition region, the target v∗progressively blends vbasewith the preservation velocity vprestoward xtgt 1. To obtain these states on-policy, the refined model rolls out from the nearest preceding cached anchor in prior region, and from the fixed steeringonset state in transition region. The velocity target is then recomputed at the state actually reached by the refined model, with gradients applied only to its prediction at the sampled step.*

a sampled prior-region step, the refined model rolls out from the nearest strictly preceding cached state. In the transition region, all rollouts instead start from xbase , with no intermediate tail states ks used as restart anchors. This keeps early rollouts short while allowing the refined model to evolve along its own trajectory throughout the tail. We denote the state reached at the sampled step by xk.

At the state xk reached by the refined model, we evaluate the frozen base **Velocity blending.** model to obtain vbase = vbase(xk, k, c). We generalize the endpoint-directed velocity in Eq. 2 to k vpres = (xtgt −xk)/(1 −k), where 1 −k is the remaining sampling time. The supervision target k combines these velocities according to the trajectory region:

![Equation 9](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-09.png)

The weight λ(k) decreases from 1 at ks to 0 at τ, gradually shifting supervision from the base dynamics to endpoint correction. At the final update, the target has the same endpoint-directed form as in Sec. 3.2, now evaluated at the state reached by the refined model.

and vpres Crucially, both vbase are recomputed at the state xk actually reached **On-policy training.** by the refined model. The supervision therefore adapts to deviations along the current rollout instead of relying on targets precomputed on the frozen base trajectory. We optimize

k k

![Equation 10](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-10.png)

where the expectation is over cached examples and sampled training steps, and sg denotes stopgradient. The rollout itself is performed without gradient tracking, so gradients are backpropagated only through the refined model’s prediction at the sampled step, while all trainable parameters of the refined model are updated by this loss.

At inference, the refined model performs the entire sampling trajectory on its own. All auxiliary components—including the frozen base model, preservation targets, masks, and velocity blending— are used only during training TailSteer, requiring no model switching, external adapters, or additional consistency mechanisms at inference. TailSteer therefore improves multi-turn robustness as an intrinsic capability of the refined foundation model.

**Turn 8:** *Replace the pen with a brushed-metal fountain pen.* **Turn 9:** *Place the pen cap on the page.* **Turn 10:** *Slightly raise the viewpoint.* **Turn 11:** *Add a vase with chamomile.* **Turn 12:** *Add a cork coaster under the glass.* **Turn 13:** *Emboss a book icon on the cup.* **Turn 14:** *Dog-ear the page’s upper-right corner.*

**Turn 1:** *Add leaf latte art.* **Turn 2:** *Flute the cup vertically.* **Turn 3:** *Add a crescent cookie.* **Turn 4:** *Fill the glass with sparkling water.* **Turn 5:** *Add a lemon slice to the rim.* **Turn 6:** *Add a woven bookmark.* **Turn 7:** *Add a bookmark tassel.*

Source image

**Turn 15:** *Add round reading glasses.* **Turn 16:** *Add soft window-frame shadows.* **Turn 17:** *Add a cookie bite mark.* **Turn 18:** *Add three saucer crumbs.* **Turn 19:** *Extend left with matching wood grain.* **Turn 20:** *Add a “Reserved” card behind the vase.*

![Figure 6](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-05.png)

*Figure 6: **20-turn qualitative comparison.** While competing methods exhibit cumulative visual drift, TailSteer faithfully preserves the original tabletop color and previously established details, including the coffee cup, latte art, and cookie on the right, even after 20 successive editing turns.*

4 EXPERIMENTS

4.1 EXPERIMENTAL DETAILS

We evaluate TailSteer on four foundation models across three model families: FLUX.1 Kontext \[dev\] (30 steps) (Black Forest Labs et al., 2025), FLUX.2 \[klein\] Base 9B (50 steps) (Black Forest Labs, 2026), SenseNova-U1.5-8B-MoT (50 steps) (Diao et al., 2026a), and Qwen-Image- 2.1 (40 steps) (Qwen Team, 2026). We collect 11,947 candidate source images from Open Images (Kuznetsova et al., 2020) and MONET (Aubin et al., 2026), each paired with three independent local-edit instructions and one identity-edit instruction. Training trajectories are generated and filtered independently for each backbone. We train each model for 2,000 updates using BF16 precision and an effective batch size of 16 on eight NVIDIA H100 GPUs. We evaluate three steering onsets per backbone using the final checkpoints, with ks = 25, 46, 42, 30 selected for qualitative comparisons on Kontext, Klein, SenseNova, and Qwen, respectively. At inference, the refined model is applied throughout the denoising trajectory under the original sampling settings. The steering onset determines where preservation-oriented steering begins during training, rather than an inference-time model switch.

![Figure 7](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-06.png)

*Figure 7: **Multi-input multi-turn editing.** TailSteer retains base models’ multi-image editing capabilities while substantially reducing cumulative drift, preserving backgrounds during multi-person and multi-object compositing and the girl’s dress details across successive skeleton-guided edits.*

4.2 QUALITATIVE EVALUATION

Fig. 6 compares TailSteer with training-free MTC (Zhou et al., 2025), video-data-trained VIN- CIE (Qu et al., 2026), and inference-time preservation modules, including FreqEdit (Liao et al., 2026), VAE-LFA (Wang et al., 2026), and Consistency LoRA V2 (dx8152, 2026). We also evaluate GPT-Image-2.5 Sunburst (OpenAI, 2026) as a strong proprietary generator via direct API calls. MTC maintains scene coherence but loses source-specific details, while VINCIE exhibits severe degradation across turns. Although the preservation modules alleviate some drift, they noticeably alter the base models’ behavior and substantially degrade its single-turn editing performance, as shown in Table 1. In contrast, TailSteer directly strengthens the base model, preserving the original tabletop color and previously established details, including the coffee cup, latte art, and cookie, even after 20 turns. Notably, TailSteer preserves the tabletop color more faithfully than GPT-Image-2.5 in this example, demonstrating that a open-weight model after TailSteer can rival or even surpass strong proprietary generators in long-horizon tasks. This advantage extends to multi-input editing (as shown in Fig. 7), where TailSteer retains the base models’ compositing and skeleton-guided editing capabilities while better preserving backgrounds and the girl’s dress details across pose changes.

4.3 QUANTITATIVE EVALUATION

**Single-turn capability retention.** We evaluate text-to-image generation on Qwen-Image- Bench (Li et al., 2026a) and BizGenEval (Li et al., 2026b), and single-turn editing on GEdit- Bench (Liu et al., 2025), RISEBench (Zhao et al., 2025), and ImgEdit-Bench (Ye et al., 2025). Table 1 shows that TailSteer largely retains pretrained capabilities across all four backbones and reported steering onsets. Text-to-image performance remains close to base model, as do GEdit and ImgEdit scores. In contrast, models with FreqEdit or ConsLoRA exhibit substantially larger declines in GEdit performance. These results support TailSteer’s ability to improve multi-turn robustness without broadly compromising the base model’s capabilities acquired through earlier training.

**General multi-turn editing.** While the preceding single-turn benchmarks assess the retention of pretrained generative and editing capabilities, we further evaluate their reliability across successive edits. MSE-Bench (Qu et al., 2026) measures instruction following and consistency over five editing turns, while EdiVal-Bench (Chen et al., 2026) employs agentic, object-centric evaluation to assess editing reliability as visual context evolves. As shown in Table 2, TailSteer consistently improves EdiVal content consistency across all settings and achieves higher MSE-Bench success rates at selected steering onsets, although instruction-following gains remain less consistent. However, aggregate multi-turn success cannot fully distinguish inherent editing limitations from accumulated drift: for example, a failed edit in a later turn may reflect either an instruction the base model already struggles with or visual degradation inherited from earlier turns. This motivates a more controlled evaluation that directly measures cumulative visual drift alongside edit completion.

*Table 1: **Single-turn capability retention.** Text-to-image generation and single-turn editing performance across base models. Teal ↑and orange ↓indicate improvement/degradation from each base model. **Bold number** marks the best non-base score per backbone and metric, including ties.*

![Table 2](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/table-01.png)

*Table 2: **Multi-turn editing and drift evaluation.** MSE-Bench, EdiVal assess general multi-turn editing, while Add & Preserve measures Cumulative Object Accuracy (COA) and outside-box drift.*

## MSE-Bench EdiVal Add & Preserve

Backbone Baseline

![Equation 11](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-11.png)

SR@5 (%) ↑ PF@5 ↑ Cons.@5 ↑IF@3 (%) ↑CC@3 (%) ↑COA (%) ↑PSNR@10 ↑SSIM@10 ↑LPIPS@10 ↓

Base model – 16.00 1.69 2.08 17.31 87.46 34.77 18.64 0.585 0.388

**92.68** ↑5.22 **36.82** ↑2.04 W/ FreqEdit – 10.00 ↓6.00 1.02 ↓0.67 1.09 ↓0.99 11.54 ↓5.77 17.20 ↓1.44 0.519 ↓0.066 0.278 ↓0.110 W/ VAE-LFA – 10.00 ↓6.00 1.00 ↓0.69 1.10 ↓0.98 16.78 ↓0.52 86.39 ↓1.07 35.07 ↑0.30 19.65 ↑1.01 0.602 ↑0.017 0.363 ↓0.025

FLUX.1 Kontext \[dev\]

13.00 ↓3.00 1.43 ↓0.26 1.68 ↓0.40 16.26 ↓1.05 89.31 ↑1.85 35.03 ↑0.26 20.60 ↑1.96 0.671 ↑0.086 0.268 ↓0.121 **17.00** ↑1.00 **1.60** ↓0.09 **1.74** ↓0.34 **16.96** ↓0.35 **21.02** ↑2.38 **0.672** ↑0.087 **0.257** ↓0.131 After TailSteer 89.08 ↑1.62 34.84 ↑0.07 16.00=0.00 1.51 ↓0.18 1.72 ↓0.36 16.78 ↓0.52 88.70 ↑1.24 34.58 ↓0.19 20.10 ↑1.46 0.646 ↑0.061 0.297 ↓0.092

Base model – 40.00 3.91 4.03 32.69 85.24 31.02 13.85 0.289 0.524

**35.94** ↑4.91 W/ FreqEdit – 33.00 ↓7.00 3.69 ↓0.22 4.11 ↑0.08 27.97 ↓4.72 87.84 ↑2.60 13.80 ↓0.05 0.318 ↑0.030 0.405 ↓0.119 **31.47** ↓1.22 W/ VAE-LFA – 33.00 ↓7.00 3.38 ↓0.53 3.56 ↓0.47 85.93 ↑0.68 31.03 ↑0.01 16.47 ↑2.61 0.434 ↑0.146 0.375 ↓0.149 **4.47** ↑0.44 **91.19** ↑5.95 W/ ConsLoRA – 39.00 ↓1.00 3.94 ↑0.03 26.05 ↓6.64 32.87 ↑1.85 14.63 ↑0.77 0.446 ↑0.158 0.442 ↓0.082

FLUX.2 \[Klein\] Base 9B

32.00 ↓8.00 3.26 ↓0.65 3.47 ↓0.56 30.94 ↓1.75 87.38 ↑2.14 30.92 ↓0.10 19.76 ↑5.91 0.616 ↑0.328 0.295 ↓0.229 **19.96** ↑6.11 **0.621** ↑0.333 **0.290** ↓0.235 After TailSteer 33.00 ↓7.00 3.23 ↓0.68 3.32 ↓0.71 30.24 ↓2.45 87.57 ↑2.32 31.84 ↑0.81 **41.00** ↑1.00 **4.05** ↑0.14 4.32 ↑0.29 29.72 ↓2.97 86.61 ↑1.37 31.61 ↑0.59 19.56 ↑5.71 0.594 ↑0.305 0.317 ↓0.207

Base model – 50.00 4.88 5.30 40.21 71.59 94.93 11.23 0.166 0.607

SenseNova U1.5-8B

**5.57** ↑0.69 **5.83** ↑0.53 **77.16** ↑5.57 **18.22** ↑6.99 **0.493** ↑0.327 **0.415** ↓0.192 54.00 ↑4.00 39.51 ↓0.70 93.67 ↓1.26 **55.00** ↑5.00 **42.31** ↑2.10 **18.22** ↑6.99 After TailSteer 5.40 ↑0.52 5.64 ↑0.34 77.03 ↑5.44 94.78 ↓0.15 0.489 ↑0.323 0.417 ↓0.190 **55.00** ↑5.00 **95.39** ↑0.46 5.34 ↑0.46 5.63 ↑0.33 39.16 ↓1.05 76.36 ↑4.77 17.47 ↑6.24 0.452 ↑0.286 0.444 ↓0.163

MoT

Base model – 42.00 4.41 4.53 26.22 89.02 67.36 16.93 0.438 0.270

Qwen Image-2.1

**18.38** ↑1.45 **0.524** ↑0.086 **0.233** ↓0.037 38.00 ↓4.00 3.93 ↓0.48 4.19 ↓0.34 24.13 ↓2.10 89.66 ↑0.64 66.31 ↓1.05 **44.00** ↑2.00 **4.67** ↑0.26 **5.04** ↑0.51 **24.83** ↓1.40 **89.70** ↑0.68 **66.94** ↓0.43 After TailSteer 18.15 ↑1.22 0.513 ↑0.075 0.239 ↓0.031 38.00 ↓4.00 3.92 ↓0.49 4.39 ↓0.14 23.95 ↓2.27 89.31 ↑0.29 65.68 ↓1.68 17.74 ↑0.82 0.493 ↑0.056 0.249 ↓0.021

– 48.45 4.52 4.67 41.10 88.80 98.29 18.55 0.540 0.378 GPT-Image-2.5-Sunburst (API)

**Multi-turn drift evaluation.** To measure cumulative visual drift more directly, here we introduce **Add & Preserve**, a controlled benchmark of 100 detail-rich natural images. For each image, we randomly place a white region enclosed by a red box and apply 10 successive instructions to add or remove objects within it (Fig. 9). Each edited output becomes the next input, while the surrounding content should remain unchanged. We track cumulative drift outside the box using PSNR, SSIM, and LPIPS against the original image, while Cumulative Object Accuracy (COA) evaluates whether the objects inside the box match the editing history. This design separately measures drift and edit completion, distinguishing genuine preservation gains from simply suppressing requested edits.

Despite training only on single-edit denoising rollouts, TailSteer substantially slows cumulative drift across turns (Fig. 8). Notably, the best preservation occurs at earlier or intermediate steering onsets rather than the latest ones, highlighting the benefit of steering before the final few steps. Table 2 confirms consistent gains across all backbones and steering onsets, with COA near base-model levels. TailSteer-Klein even surpasses GPT-Image-2.5 Sunburst on all three preservation metrics, while TailSteer-SenseNova reduces drift with nearly unchanged COA, demonstrating that TailSteer unlocks long-horizon robustness while largely retaining the base models’ generative capabilities.

![Figure 8](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-07.png)

*Figure 8: **Cumulative drift across turns.** Outside-box metrics on Add & Preserve over 10 turns. TailSteer reduces drift across all backbones, approaching or surpassing GPT-Image-2.5-Sunburst in preservation. Dashed curves show further gains from bypassing inter-turn VAE for TailSteer-Klein.*

![Figure 9](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-08.png)

*Figure 9: **Qualitative comparison after 10 editing turns.** TailSteer substantially reduces background drift while retaining the requested object edits across different backbones. For Klein, bypassing inter-turn VAE conversions further preserves the original background colors and details.*

The turn-10 examples in Fig. 9 further illustrate TailSteer’s improved anti-drift capability, particularly for SenseNova and Klein. However, residual color shifts in VAE-based editors suggest another potential source of drift: repeated VAE reconstruction between turns. Inspired by prior work (Joseph et al., 2024; Almog et al., 2025), we evaluate Klein with latent feedback to bypass repeated VAE conversions between turns (note that all other experiments use standard image-feedback). In Fig. 8, latent feedback alone offers limited improvement, but combining it with TailSteer achieves turn-10 PSNR comparable to standard feedback at turn 5, with less color distortion (Fig. 9), suggesting that latent reuse or improved VAE fidelity can further complement TailSteer’s trajectory-tail steering.

4.4 ABLATION STUDY

**Training strategy.** We compare different training strategies using the same cached preservation data on FLUX.2 \[klein\] Base 9B (Table 3). Standard SFT reduces visual drift but weakens instruction following, as illustrated by its failure to remove objects in Fig. 10 (turns 3, 6). Training only the trajectory tail achieves slightly higher PSNR but substantially degrades editing capability, while last-step-only training performs even worse under full-trajectory inference. Without on-policy training, preservation remains competitive, but spatial reasoning suffers: the model fails to arrange the cheese into the requested triangle at turn 8, consistent with its lower RISE score. In contrast, full TailSteer better preserves the cheese and cutting board at turn 6 while correctly executing the subsequent spatial rearrangement. Highlighting that preservation data alone is insufficient, retaining early dynamics and steering from on-policy states are key to retaining model’s prior with drift resistance.

**Turn 1:** Give the cutting board’s outer rim a darker walnut tone. **Turn 2:** Add one identical cracker on top of the right-hand cracker. **Turn 3:** Remove the knife from the cutting board. **Turn 4:** Give the scene a soft golden-hour glow.

**Turn 6:** Remove only the crackers in the board’s bottom-right corner. **Turn 7:** Switch to a directly overhead view of the cutting board. **Turn 8:** Arrange the remaining cheese pieces in a neat triangle at the board’s center. **Turn 9:** Add three small green olives beside the centered cheese arrangement.

![Figure 10](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/figure-09.png)

*Figure 10: **Ablation of training strategies.** With the same training data, full TailSteer better balances preserving the base model’s editing capabilities with enhancing multi-turn drift resistance.*

*Table 3: **Training-strategy ablation.** All variants share same training data and full-steps sampling.*

![Table 4](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/table-02.png)

*Table 4: **Data scale and trajectory-type ablation.** All variants are trained for nearly one epoch.*

Ablative training data scale Cached **Single-turn image editing** **Add & Preserve**

Trajectories (Use FLUX.2 \[klein\] Base 9B as backbone) GEdit-EN ↑ GEdit-ZH ↑ COA (%) ↑ PSNR@10 ↑ SSIM@10 ↑ LPIPS@10 ↓

Identity-edit data 7.05 ↓0.47 6.82 ↓0.56 30.27 ↓1.57 14.15 ↓5.81 0.482 ↓0.139 0.400 ↑0.110 1,000 Local-edit data 7.40 ↓0.12 7.35 ↓0.04 30.31 ↓1.52 17.61 ↓2.35 0.557 ↓0.064 0.330 ↑0.041 Identity-edit + Local-edit data 7.28 ↓0.24 7.26 ↓0.13 30.42 ↓1.41 16.88 ↓3.08 0.538 ↓0.083 0.349 ↑0.059

Identity-edit data 6.92 ↓0.59 6.97 ↓0.42 31.23 ↓0.61 16.61 ↓3.35 0.540 ↓0.081 0.353 ↑0.063 5,000 Local-edit data 7.26 ↓0.26 7.27 ↓0.12 31.11 ↓0.72 18.85 ↓1.11 0.614 ↓0.007 0.278 ↓0.012 Identity-edit + Local-edit data 7.35 ↓0.17 7.24 ↓0.15 31.19 ↓0.64 19.01 ↓0.95 0.619 ↓0.003 0.270 ↓0.019 Identity-edit data 7.05 ↓0.47 7.05 ↓0.33 30.63 ↓1.21 18.00 ↓1.96 0.559 ↓0.062 0.337 ↑0.047 10,000 Local-edit data 7.32 ↓0.20 7.30 ↓0.08 30.98 ↓0.85 18.79 ↓1.17 0.630 ↑0.009 0.268 ↓0.022 Identity-edit + Local-edit data 7.30 ↓0.22 7.17 ↓0.22 31.96 ↑0.12 18.94 ↓1.02 0.616 ↓0.005 0.280 ↓0.010 Full data (main setting) 38,540 7.52 7.39 31.84 19.96 0.621 0.290

**Data scale and trajectory types.** We investigate how training data scale and trajectory type affect TailSteer, training each configuration for approximately one epoch (Table 4). At smaller scales, local-edit trajectories provide substantially stronger preservation than identity-edit trajectories, but this gap narrows as the dataset grows. Larger datasets generally improve drift resistance, while mixing both trajectory types offers a better balance between preservation and editing capability. Our main setting combines local-edit and identity-edit training data at a 3:1 ratio, highlighting the potential of scaling diverse self-generated preservation endpoints rollouts for robust multi-turn editing.

5 CONCLUSION

We presented **TailSteer**, a final-stage training framework that unlocks the multi-turn editing potential of foundation models without relearning their existing capabilities. By concentrating preservation corrections near the denoising trajectory tail while retaining earlier dynamics, TailSteer sub-stantially reduces cumulative drift across successive edits. Extensive experiments across FLUX, SenseNova, and Qwen demonstrate stronger long-horizon preservation while largely retaining the base models’ generative capabilities. Our findings suggest that robust multi-turn editing need not be learned anew, but can be unlocked by refining how foundation models complete each edit.

REFERENCES

Gal Almog, Ariel Shamir, and Ohad Fried. REED-VAE: RE-Encode decode training for iterative image editing with diffusion models. *Computer Graphics Forum*, 44(2):e70020, 2025. doi: 10. 1111/cgf.70020.

Benjamin Aubin, Gonzalo Iñaki Quintana, Onur Tasar, Sanjeev Sreetharan, Urszula Czerwinska, Damien Henry, and Clément Chadebec. Monet: A massive, open, non-redundant and enriched text-to-image dataset. *arXiv preprint arXiv:2605.21272*, 2026.

Omri Avrahami, Dani Lischinski, and Ohad Fried. Blended diffusion for text-driven editing of natural images. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pp. 18208–18218, 2022.

Black Forest Labs. FLUX.2: Frontier visual intelligence. Technical blog post, November 2025a. URL `https://bfl.ai/blog/flux-2`.

Black Forest Labs. FLUX.2: Analyzing and enhancing the latent space of FLUX—representation URL `https://bfl.ai/research/` comparison. Technical report, November 2025b. representation-comparison.

Black Forest Labs. FLUX.2 \[klein\] Base 9B. Hugging Face model card, 2026. URL https: //huggingface.co/black-forest-labs/FLUX.2-klein-base-9B.

Black Forest Labs, Stephen Batifol, Andreas Blattmann, Frederic Boesel, Saksham Consul, Cyril Diagne, Tim Dockhorn, Jack English, et al. FLUX.1 Kontext: Flow matching for in-context image generation and editing in latent space. *arXiv preprint arXiv:2506.15742*, 2025.

Tianyu Chen, Yasi Zhang, Zhi Zhang, Peiyu Yu, Shu Wang, Zhendong Wang, Kevin Lin, Xiaofei Wang, Zhengyuan Yang, Linjie Li, et al. EdiVal-Agent: An object-centric framework for automated, fine-grained evaluation of multi-turn editing. In *International Conference on Learning* *Representations*, 2026.

Guillaume Couairon, Jakob Verbeek, Holger Schwenk, and Matthieu Cord. DiffEdit: Diffusionbased semantic image editing with mask guidance. In *International Conference on Learning* *Representations*, 2023.

Karan Dalal, Daniel Koceja, Jiarui Xu, Yue Zhao, Shihao Han, Ka Chun Cheung, Jan Kautz, Yejin Choi, Yu Sun, and Xiaolong Wang. One-minute video generation with test-time training. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pp. 17702–17711, 2025.

Haiwen Diao, Jiahao Wang, Chenjing Ding, Hanming Deng, Jiangnan Chen, Ruixi Zhang, Ruohui Wang, Wenwen Tong, Xiangyu Fan, Yubo Wang, et al. Sensenova-u1. 5: Towards native unified visual intelligence. *arXiv preprint arXiv:2609.11929*, 2026a.

Haiwen Diao, Penghao Wu, Hanming Deng, Jiahao Wang, Shihao Bai, Silei Wu, Weichen Fan, Wenjie Ye, Wenwen Tong, Xiangyu Fan, et al. Sensenova-u1: Unifying multimodal understanding and generation with neo-unify architecture. *arXiv preprint arXiv:2605.12500*, 2026b.

Sander Dieleman. Generative modelling in latent space. Technical blog post, April 2025. URL `https://sander.ai/2025/04/15/latents.html`.

URL https: dx8152. Flux2-Klein-9B-Consistency. Hugging Face model repository, 2026. //huggingface.co/dx8152/Flux2-Klein-9B-Consistency. Version 2, released April 17, 2026.

Google. Image editing in Gemini just got a major upgrade. Google product announcement, August 2025. URL `https://blog.google/products-and-platforms/products/` `gemini/updated-image-editing-model/`.

Google. Nano Banana 2: Combining pro capabilities with lightning-fast speed. Google product announcement, February 2026. URL `https://blog.google/innovation-and-ai/` `technology/ai/nano-banana-2/`.

Jiahui Huang, Yasi Zhang, Tianyu Chen, Shu Wang, Jianwen Xie, Oscar Leong, Mingyuan Zhou, Nanzhu Wang, and Ying Nian Wu. MT-EditFlow: Reinforcement learning for multi-turn image editing with flow matching. *arXiv preprint arXiv:2606.01985*, 2026.

Yilei Jiang, Zhen Wang, Yanghao Wang, Jun Yu, Yueting Zhuang, Jun Xiao, and Long Chen. In *Proceedings of the* FlowDC: Flow-based decoupling-decay for complex image editing. *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pp. 25757–25766, 2026.

K. J. Joseph, Prateksha Udhayanan, Tripti Shukla, Aishwarya Agarwal, Srikrishna Karanam, Koustava Goswami, and Balaji Vasan Srinivasan. Iterative multi-granular image editing using diffusion models. In *Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision* *(WACV)*, pp. 8107–8116, 2024.

Daneul Kim, Jaeah Lee, and Jaesik Park. Improving editability in image generation with layerwise memory. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pp. 7889–7898, 2025a.

Jimyeong Kim, Jungwon Park, Yeji Song, Nojun Kwak, and Wonjong Rhee. ReFlex: Text-guided editing of real images in rectified flow via mid-step feature extraction and attention adaptation. In *Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)*, pp. 15939– 15948, 2025b.

Alina Kuznetsova, Hassan Rom, Neil Alldrin, Jasper Uijlings, Ivan Krasin, Jordi Pont-Tuset, Shahab Kamali, Stefan Popov, et al. The Open Images dataset V4: Unified image classification, object detection, and visual relationship detection at scale. *International Journal of Computer Vision*, 128(7):1956–1981, 2020. doi: 10.1007/s11263-020-01316-z.

Philippe Laban, Hiroaki Hayashi, Yingbo Zhou, and Jennifer Neville. LLMs get lost in multi-turn conversation. In *International Conference on Learning Representations*, pp. 54738–54778, 2026.

Mingxiao Li, Tingyu Qu, Ruicong Yao, Wei Sun, and Marie-Francine Moens. Alleviating exposure bias in diffusion models through sampling with shifted time steps. In *International Conference* *on Learning Representations*, pp. 16816–16838, 2024.

Niantong Li, Guangzheng Hu, Weixu Qiao, Ying Ba, Qichen Hong, Shijun Shen, Jinlin Wang, Fan Zhou, Jianye Kang, Xin Shang, et al. Qwen-image-bench: From generation to creation in textto-image evaluation. In *Proceedings of the 2026 Conference on Empirical Methods in Natural* *Language Processing*, pp. 22760–22787, 2026a.

Tianhong Li and Kaiming He. Back to basics: Let denoising generative models denoise. In *Pro-* *ceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pp. 36115–36125, 2026.

Yan Li, Zezi Zeng, Ziwei Zhou, Xin Gao, Muzhao Tian, Yifan Yang, Mingxi Cheng, Qi Dai, Yuqing Yang, Lili Qiu, Zhendong Wang, Zhengyuan Yang, Xue Yang, Lijuan Wang, Ji Li, and Chong Luo. BizGenEval: A systematic benchmark for commercial visual content generation. *arXiv* *preprint arXiv:2603.25732*, 2026b.

Yucheng Liao, Jiajun Liang, Kaiqian Cui, Baoquan Zhao, Haoran Xie, Wei Liu, Qing Li, and Xudong Mao. FreqEdit: Preserving high-frequency features for robust multi-turn image editing. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pp. 43525–43535, 2026.

Shiyu Liu, Yucheng Han, Peng Xing, Fukun Yin, Rui Wang, Wei Cheng, Jiaqi Liao, Yingming Wang, Honghao Fu, Chunrui Han, Guopeng Li, Yuang Peng, Quan Sun, Jingwei Wu, Yan *arXiv preprint* Cai, et al. Step1X-Edit: A practical framework for general image editing. *arXiv:2504.17761*, 2025.

Meta. Introducing Muse Image and Muse Video. Meta AI research announcement, July 2026. URL `https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/`.

Mang Ning, Enver Sangineto, Angelo Porrello, Simone Calderara, and Rita Cucchiara. Input perturbation reduces exposure bias in diffusion models. In *Proceedings of the 40th International* *Conference on Machine Learning*, volume 202 of *Proceedings of Machine Learning Research*, pp. 26245–26265. PMLR, 2023.

Mang Ning, Mingxiao Li, Jianlin Su, Albert Ali Salah, and Itir Onal Ertugrul. Elucidating the exposure bias in diffusion models. In *International Conference on Learning Representations*, pp. 15167–15189, 2024.

OpenAI. Introducing our latest image generation model in the API. OpenAI product release, April 2025a. URL `https://openai.com/index/image-generation-api/`.

OpenAI. The new ChatGPT Images is here. OpenAI product release, December 2025b. URL `https://openai.com/index/new-chatgpt-images-is-here/`.

OpenAI. Introducing ChatGPT Images 2.5. OpenAI product release, September 2026. URL `https://openai.com/index/introducing-chatgpt-images-2-5/`.

Nobuyuki Otsu. A threshold selection method from gray-level histograms. *IEEE Transactions on* *Systems, Man, and Cybernetics*, 9(1):62–66, 1979. doi: 10.1109/TSMC.1979.4310076.

Yurui Qian, Qi Cai, Yingwei Pan, Yehao Li, Ting Yao, Qibin Sun, and Tao Mei. Boosting diffusion models with moving average sampling in frequency domain. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, pp. 8911–8920, 2024.

Leigang Qu, Feng Cheng, Ziyan Yang, Qi Zhao, Shanchuan Lin, Yichun Shi, Yicong Li, Wenjie Wang, Tat-Seng Chua, and Lu Jiang. VINCIE: Unlocking in-context image editing from video. In *International Conference on Learning Representations*, pp. 114873–114918, 2026.

URL https:// Qwen Team. Qwen-Image-2.1. Hugging Face model card, 2026. `huggingface.co/Qwen/Qwen-Image-2.1`.

Reve. Launching Reve 2.1. Reve product announcement, July 2026. URL `https://blog.` `reve.com/posts/launching-reve-2.1/`.

Xiaoce Wang, Sifan Zhou, Kaifei Wang, Leli Xu, Xuerui Qiu, Tao He, and Ming Li. Why do DiT editors drift? plug-and-play low frequency alignment in VAE latent space. *arXiv preprint* *arXiv:2605.08250*, 2026.

Jingfeng Yao, Bin Yang, and Xinggang Wang. Reconstruction vs. generation: Taming optimization dilemma in latent diffusion models. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pp. 15703–15712, 2025.

Yang Ye, Xianyi He, Zongjian Li, Bin Lin, Shenghai Yuan, Zhiyuan Yan, Bohan Hou, and Li Yuan. ImgEdit: A unified image editing dataset and benchmark. In *Advances in Neural Information* *Processing Systems*, volume 38. Curran Associates, Inc., 2025. doi: 10.52202/085713-4387.

Zixin Yin, Ling-Hao Chen, Lionel Ni, and Xili Dai. ConsistEdit: Highly consistent and precise training-free visual editing. In *Proceedings of the SIGGRAPH Asia 2025 Conference Papers*, pp. 1–11. Association for Computing Machinery, 2025. doi: 10.1145/3757377.3763909.

Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as memory: Scene-consistent interactive long video generation with memory retrieval. In *Proceedings of the SIGGRAPH Asia 2025 Conference Papers*, pp. 1–11. Association for Computing Machinery, 2025. doi: 10.1145/3757377.3763833.

Yongsheng Yu, Wei Xiong, Yichen Sheng, Shiqiu Liu, and Jiebo Luo. PixelDiT2: Representationgrounded pixel diffusion transformers. In *Conference on Neural Information Processing Systems* *(NeurIPS)*, 2026.

Xiangyu Zhao, Peiyuan Zhang, Kexian Tang, Xiaorong Zhu, Hao Li, Wenhao Chai, Zicheng Zhang, Renqiu Xia, Guangtao Zhai, et al. Envisioning beyond the pixels: Benchmarking reasoninginformed visual editing. In *Advances in Neural Information Processing Systems*, volume 38. Curran Associates, Inc., 2025. doi: 10.52202/085713-5791.

Zijun Zhou, Yingying Deng, Xiangyu He, Weiming Dong, and Fan Tang. Multi-turn consistent image editing. In *Proceedings of the IEEE/CVF International Conference on Computer Vision* *(ICCV)*, pp. 15792–15801, 2025.

Tianrui Zhu, Shiyi Zhang, Jiawei Shao, and Yansong Tang. KV-Edit: Training-free image editing for precise background preservation. In *Proceedings of the IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pp. 16607–16617, 2025.

APPENDIX

OVERVIEW

**A. Training Dataset Construction** ↗We describe how to construct TailSteer’s training data, from selecting source images (Fig. S1) and generating editing instructions (Fig. S2) to applying automated locality and identity checks and building preservation masks (Fig. S3). Rejected examples illustrate the purpose of these checks (Fig. S4).

**B. Training Details and Algorithm** ↗For readers looking to reproduce TailSteer, we provide the training configurations for each base model (Tab. S2) and the full training algorithm (Alg. S1). We explain how on-policy rollouts, step sampling, and velocity blending work together to preserve earlier dynamics while steering the tail.

**C. Practical Training Insights and Analysis** ↗For readers adapting TailSteer to their own base models, we share practical insights on which parameters to update (Fig. S5), how to choose a learning rate (Fig. S6), and how to configure step sampling (Fig. S7) and velocity blending (Fig. S8). We also discuss numerical precision and explore which parts of the base models change during training and how much they change (Tab. S7).

**D. Evaluation Protocols** ↗We detail inference settings and scoring protocols and explain why editing capability and drift resistance should be evaluated separately. Examples from MSE- Bench (Fig. S9) show how earlier drift may make later edits easier or failures harder to detect. We introduce the design and metrics of Add & Preserve, which measures cumulative drift and object retention separately, with the evaluation prompt in Fig. S10.

**E. Additional Quantitative Results** ↗For a closer look at the main paper’s quantitative results, we provide detailed scores for two text-to-image and three single-turn editing benchmarks (Tab. S8, S9, S10 and S11).

**F. Additional Qualitative Results** ↗To see how TailSteer retains the base models’ T2I generative priors, readers can compare the matched text-to-image samples (Figs. S11, S12, and S13). Our single-turn comparisons show how TailSteer preserves challenging non-local editing capabilities while improving pixel-level fidelity in local edits, with RGB error maps and masked PSNR (Figs. S14, S15, and S16). For single-input multi-turn editing, we organize the Klein comparisons into three types: local edits (Figs. S17, S18, and S19), identity-preserving edits (Figs. S20 and S21), and general edits (Figs. S22, S23, and S24). We show how TailSteer reduces drift over ten turns with SenseNova and twenty turns with Qwen (Figs. S25 and S26). For readers interested in editing with visual references, our multi-input experiments (Sec. F.4) cover multi-object compositing and skeleton-guided editing (Figs. S27, S28, and S29). Finally, seven simulated creative workflows (Sec. F.5) show how TailSteer supports iterative creation with recurring people and products over ten or twenty turns (Figs. S30, S31, and S32).

**G. Limitations and Future Directions** ↗We discuss why TailSteer’s multi-turn capabilities still depend on the base model (Fig. S33) and outline two directions toward truly persistent editing: improving representation fidelity between turns and learning stable tail corrections from the model’s own multi-turn trajectories.

Open Images Natural photographs 2,000 MONET Photographs 1,977

MONET Anime and cartoons 1,998 MONET Illustrations and paintings 1,982

MONET 3D renders 1,990 MONET Graphic designs 2,000

Figure S1: **Source images used for instruction generation.** Counts give the number of source images in each group before filtering.

A TRAINING DATASET CONSTRUCTION

A.1 SOURCE IMAGES AND INSTRUCTION GENERATION

We begin with 2,000 natural photographs from Open Images (Kuznetsova et al., 2020) and 9,947 images from MONET (Aubin et al., 2026). MONET subset spans five visual categories: photographs, anime and cartoons, illustrations and paintings, 3D renders, and graphic designs. Fig. S1 shows four examples from each category after center cropping.

## Visual review

First identify a clearly referable main subject of sufficient visible size in THIS crop. Then assess that subject’s suitability for local editing BEFORE inventing any instructions. **Instruction generation** Produce exactly three independent English instructions, each applied to this SAME original image, NOT a sequence. *\[...\]* Each instruction expresses one main local change, clearly names its target, and may preserve everything else.

**Response format** Return ONLY a JSON object with accepted (boolean), rejection\_category (null if accepted), and edits (array).

Figure S2: **Excerpts from the annotation prompt.** Bold headings separate the prompt components for readability.

To generate editing instructions, we use gpt-6-sol via its API to annotate each 1024 × 1024 center crop. Given the image and an annotation prompt (Fig. S2), the model first checks whether the crop contains a clearly identifiable subject suitable for local editing. If accepted, it generates three independent English instructions, each requesting a single change to the original image. We additionally include an identity instruction, *Keep the image exactly unchanged*, to provide examples of full-image preservation. Applying all four instructions independently to each source image with each frozen backbone yields 35,841 local-edit requests and 11,947 identity requests per base model.

A.2 AUTOMATED IDENTITY AND LOCALITY CHECKS

Not every editing results from a frozen base model is suitable for preservation training, and manually screening the outputs of each base model would be costly at the scale of our experiments. We therefore adopt conservative automated checks with stringent thresholds to approximate careful human screening, prioritizing reliable samples over higher acceptance rates. Although manual review might further improve data quality, this automated approach has already yielded strong results in our all experiments.

Difference map D

Source image

Edited result

(i) Change

(a) localediting

area

Difference map D

Source image

Edited result

(b) Identity-

(i) Mean SSIM

editing

## Local-edit checks

Training mask M

(ii) Bounding

(iii) Dominant component

(iv) Mean

(v) Unchanged

## Accept

box

SSIM

patch

## Reject

Training mask M

## Identity-edit checks

(ii) Mean RGB error

(iii) High-difference fraction

## Accept

Figure S3: **Automated results screening and mask construction.** Local and identity edits undergo separate checks, detailed in Sec. A.2. Accepted results produce training masks, where white regions are preserved from the source and black regions retain the edited result.

To screen each rollout, we compare its decoded output with the source crop (Fig. S3). Both images are resized to 512×512, with RGB values normalized to \[0, 1\]. At each pixel, we compute the mean absolute RGB difference E after Gaussian blurring and the channel-averaged local SSIM S. We then combine color error and structural dissimilarity into a smoothed difference map

![Equation 12](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-12.png)

where G1.5 is a Gaussian kernel (σ = 1.5 pixels).

(S1)

**Local edits.** For local edits, we seek a coherent change confined to a limited region, with sufficient unchanged content for preservation training. We first detect changed regions by thresholding D using Otsu’s method (Otsu, 1979), closing small gaps, and removing small components. We then apply five checks: (i) *changed area*, requiring the detected components to cover 0.2–20% of the image, (ii) *bounding box*, limited to 35% of the image, (iii) *dominant component*, accounting for at least 65% of the detected area, and (iv) *mean SSIM*, which must be at least 0.72. Finally, (v) *unchanged patch* requires at least one fully preserved 256×256-pixel square aligned with the backbone’s spatial grid, after expanding the detected region by a margin equivalent to 48 pixels in the original crop.

**Identity edits.** For identity edits, the entire image should remain unchanged. We therefore apply three checks: (i) *mean SSIM* of at least 0.82, (ii) *mean RGB error* of at most 0.065, and (iii) *high-* *difference fraction*, allowing at most 10% of pixels with D ≥0.22. The first two measure overall similarity by averaging S and E, while the third limits the extent of pronounced changes.

A.3 PRESERVATION MASK CONSTRUCTION

For accepted local edits, we reuse the detected change components to construct the preservation mask. We expand these components by only five pixels in the original 1024×1024 crop, rather than the wider 48-pixel margin used for screening. This narrower margin allows preservation supervision closer to the edit boundary. On the base model’s spatial grid (64 × 64 for FLUX.2 Klein), a cell receives M = 1 only if every pixel it covers lies outside the expanded region, and M = 0 otherwise.

The training target takes the source state wherever M = 1 and the frozen rollout endpoint wherever M = 0. As illustrated in Fig. S3, the black cells retain the edited shirt from the rollout, while the surrounding white cells use the source states. For accepted identity edits, we set M = 1 everywhere, yielding the all-white mask.

A.4 FILTERING STATISTICS AND DATASET COMPOSITION

We apply the same 47,788 editing requests to each base model and screen their results using the checks described in Sec. A.2. The number of retained trajectories are shown in Tab. S1. To illustrate how the checks filter out unsuitable rollouts, Fig. S4 presents rejection examples from FLUX.2 Klein. The calendar example shows why bounding-box coverage matters: although only 14.2% of pixels are changed, their bounding box spans 68.1% of the image. Conversely, the sneaker edit

Local edits

Changed area · too small 0.12% \< 0.2%

Add a small hollow to the tree trunk. Source

Result

Detected change

Mean SSIM 0.698 \< 0.72

Recolor the rainbow bands emerald green. Source

Rollout

SSIM loss

Identity edits

Mean SSIM 0.714 \< 0.82

Source

Result

SSIM loss

Changed area · too large 28.4% \> 20%

Recolor the suitcase turquoise. Source

Result

Detected change

Unchanged patch 128 px \< 256 px

Recolor the bezel rose gold. Also fails bounding box (43.5%). Source

Result

Largest clear square

High-difference fraction 16.0% \> 10%

Result

Result

Pixels with D ≥ 0.22

Figure S4: **Examples of rejected rollouts from FLUX.2 Klein.** Local edits illustrate failures across different locality checks, while identity edits highlight structural and spatial inconsistencies. Each example shows the diagnostic visualization with the failed criterion.

Table S1: **Retained trajectories by different base models.** Counts are followed by acceptance rates. Each backbone starts with 35,841 local and 11,947 identity requests.

Base model Local edits Identity edits Total retained

FLUX.1 Kontext 17,936 (50.0%) 9,698 (81.2%) 27,634 (57.8%) FLUX.2 Klein 28,444 (79.4%) 11,916 (99.7%) 40,360 (84.5%) SenseNova-U1.5 22,393 (62.5%) 10,033 (84.0%) 32,426 (67.9%) Qwen-Image-2.1 24,276 (67.7%) 9,942 (83.2%) 34,218 (71.6%)

remains spatially confined, but its largest connected component accounts for only 34.5% of the detected area. These cases illustrate how different checks capture distinct forms of unsuitable changes.

Identity edits show a different rejection pattern. Of the 31 rejected FLUX.2 Klein identity rollouts, 29 fall below the SSIM threshold and 12 exceed the high-difference fraction limit, with 10 failing both. Notably, all 11,947 identity rollouts satisfy the mean RGB error threshold, highlighting the importance of structural and spatial checks beyond average color differences.

After identity and locality checks, we split the retained trajectories by source image, reserving approximately 5% of sources for validation and keeping all edits associated with the same image in the same split.

B TRAINING DETAILS AND ALGORITHM

B.1 BASE MODELS AND TRAINING CONFIGURATIONS

For each base model, we initialize a trainable refined model and a frozen base model from the same checkpoint, as listed in Tab. S2. For FLUX.1 Kontext \[dev\] (Black Forest Labs et al., 2025), FLUX.2 \[klein\] Base 9B (Black Forest Labs, 2026), and Qwen-Image-2.1 (Qwen Team, 2026), we update the denoising transformer while keeping the VAEs and conditioning encoders frozen. SenseNova- U1.5-8B-MoT (Diao et al., 2026a) uses a mixture-of-transformers (MoT) architecture, for which we also allow gradients to flow through the conditioning path.

Table S2: **Training configurations for the four base models.** Each steering onset corresponds to a separate training run. Bold onsets identify the checkpoints used for the qualitative comparisons in the main paper.

**Setting** **FLUX.1 Kontext \[dev\] FLUX.2 \[klein\] Base 9B SenseNova-U1.5-8B-MoT** **Qwen-Image-2.1**

*Settings by base model* Trainable modules Full denoiser Full denoiser Full MoT Full denoiser Trainable parameters 11.90B 9.08B 17.53B 7.12B Denoising state Unpacked VAE latent Unpacked VAE latent Packed RGB patches Normalized VAE latent Guidance scale Embedded, 2.5 Text CFG, 4 Text 4, image 1 True CFG, 1 Timestep shift Resolution-dependent Resolution-dependent Fixed, 3 Resolution-dependent Denoising steps per edit Forward indices Steering onset ks (step) Peak learning rate

![Equation 13](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-13.png)

Final-step loss weight 0.1

*Shared settings* Local and identity edits on 1024 × 1024 center crops (retained counts in Tab. S1) Training examples Data split and seed Approximately 95% training and 5% validation, grouped by source image. Training and split seed 42. AdamW, β1 = 0.9, β2 = 0.999, ϵ = 10−8, weight decay 0.01, gradient norm clipped to 1.0 Optimizer Training schedule 2,000 optimizer updates. Linear warmup for 100 updates, cosine decay on a 10,000-update horizon. Training loss Mean squared velocity error over the full state. Unit weight before the final forward pass. 16 trajectories per update (1 per GPU × 8 GPUs × 2 gradient accumulation steps) Effective batch size Hardware and sharding 8 NVIDIA H100 GPUs per run, fully sharded data parallelism (FSDP2) Precision BF16 trainable weights and forward passes. FP32 velocity targets, loss, and gradient reduction. One forward step per edit, sampled over native time intervals with ρ = 0.8 and β = 3 (Eq. (S2)) Step sampling Preservation endpoint Source state in preserved regions, frozen rollout endpoint in edited regions (Sec. A.3) Frozen base velocity through ks, then blend toward the preservation velocity with odds ratio r = 1 (Eq. (S3)) Velocity target

We retain each base model’s native guidance configuration during training. Kontext uses a guidance embedding, while Klein employs CFG with an empty negative prompt. SenseNova applies separate text and image guidance scales without guidance normalization, whereas Qwen uses only the conditional prediction at a guidance scale of 1.

B.2 ON-POLICY TRAINING

Each training example consists of a source image, an editing instruction, and a preservation-aware endpoint xtgt constructed as described in Sec. A.3. While the target endpoint remains fixed for each example, the intermediate states encountered by the refined model change as training progresses. To account for this evolving state distribution, we let the refined model perform several denoising steps before supervising its prediction at a sampled step. These self-rollouts take place entirely within a single editing turn, without requiring rollouts across successive edits.

**Algorithm S1. TailSteer training with on-policy rollouts**

Algorithm S1 summarizes the training procedure using the denoising coordinate k defined in the main paper, which equals one minus the scheduled noise level and increases from 0 (noise) to 1 (output). In the prior region (k ≤ks), each self-rollout starts from the nearest strictly preceding cached base-model state, at most three sampling steps earlier. In the transition region (k \> ks), all self-rollouts instead start from the fixed steering-onset state xbase , allowing the refined model to determine the subsequent trajectory without intermediate restarts from the base model. At the resulting state xk, we recompute the frozen base model’s velocity and the preservation velocity to construct the supervision target. Gradients flow only through the refined model’s prediction at the sampled step, while the preceding self-rollout remains gradient-free.

## Full model

Gen. attention

Gen. MLP Cond. attention

Cond. MLP

## Generation only

Gen. attention

Gen. MLP Cond. attention

Cond. MLP

Weight change (%)

0.0 0.1 0.2 0.3 0.4

17.53B trainable

8.17B trainable

Frozen

Transformer block

Figure S5: **Layerwise parameter changes under different training scopes.** Full-model training yields larger changes in conditioning MLPs but smaller changes in generation MLPs, suggesting the importance of adapting the conditioning pathway. Each cell shows relative weight change in a SenseNova block. Both runs share the same initialization, with hatching indicating frozen modules.

B.3 TRAINING-STEP SAMPLING STRATEGY

During training, we supervise one denoising step per sampled edit. Steps before the steering onset are trained to retain the base model’s earlier dynamics, while later steps learn preservation corrections. To emphasize these corrections without neglecting earlier dynamics, we sample steps throughout the trajectory with a bias toward its tail. Specifically, we use a mixture of a uniform distribution and a distribution concentrated near the clean endpoint:

![Equation 14](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-14.png)

(S2)

Here ρ controls the fraction of uniform sampling, while β \> 1 determines how strongly the remaining probability mass favors later steps. We set ρ = 0.8 and β = 3. Since each base model follows a nonuniform denoising schedule, we convert this continuous density into discrete sampling probabilities by integrating over the interval between each forward pass and the next, with the final interval ending at k = 1. We further examine the effects of different sampling strategies in Sec. C.3.

B.4 VELOCITY BLENDING

While the sampling strategy determines which steps receive supervision, velocity blending controls the balance between preserving the base model’s editing dynamics and correcting drift at each sampled step. Up to the steering onset ks, we set λ(k) = 1 to match the frozen base model’s velocity. Beyond ks, we progressively shift supervision toward the preservation velocity, which directs the current state toward the target endpoint xtgt 1. Let τ denote the final denoising step before reaching the clean endpoint. We define the base velocity weight in the tail as

![Equation 15](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-15.png)

(S3)

where r \> 0 controls the shape of the transition. With our default r = 1, λ(k) decreases linearly from 1 at ks to 0 at τ. A larger r retains more of the base model’s editing velocity, while a smaller r introduces stronger preservation supervision earlier in the tail. Regardless of r, the final step uses only the preservation velocity vpres , evaluated at the refined model’s own on-policy state. For example, with the FLUX.2 \[klein\] Base 9B steering onset at step 46, steps 47–49 receive preservation supervision, with step 49 relying on it exclusively. We analyze the effects of steering onset and blending schedules in Sec. C.4.

Table S3: **Effect of trainable parameter selection in SenseNova.** RISE Bench accuracy and cumulative object accuracy (COA) are percentages. COA is averaged over all ten turns. PSNR (dB), SSIM, and LPIPS are measured outside the edit box at turn 10.

RISE Add & Preserve

Acc.↑ COA↑ PSNR↑ SSIM↑ LPIPS↓ Trainable scope

**18.34** Generation only 26.94 92.63 0.470 0.455 **29.44** **94.78** **0.489** **0.417** Full model 18.22

## (a)  GEdit-Bench

**(b)  Add & Preserve Bench, at turn 10**

Add one object per turn inside the red box.

“Restore and colorize the image.”

Source image

Source image

10−6

2 × 10−6

10−5

10−6

10−5

Figure S6: **Excessive learning rates can suppress editing in Qwen-Image-2.1.** (a) Under fixedstep sampling, lower-rate checkpoints successfully colorize the portrait, while 10−5leaves it nearly unchanged. (b) With time-mixture sampling (Sec. C.3), the 10−5checkpoint loses previously added objects, including the pear, by turn 10. All uses identical sources, instructions, and inference seeds.

C PRACTICAL TRAINING INSIGHTS AND ANALYSIS

The preceding section describes TailSteer’s training procedure and the configurations used in our experiments. Here, we examine the training choices behind these settings and draw practical insights for adapting TailSteer to other base models. We assess both single-turn editing capability and cumulative drift resistance when comparing training strategies. Unless otherwise noted, all comparisons use checkpoints after 2,000 updates.

C.1 TRAINABLE PARAMETER SELECTION

We first investigate whether updating the generation branch alone is sufficient, or whether the conditioning pathway should also adapt. In SenseNova-U1.5-8B-MoT, the vision–language branch encodes the source image and editing instruction into conditioning tokens, which the generation branch attends to when predicting velocities for noisy image patches. At ks = 42, we compare generationonly training, including its input and output modules (8.17B parameters), with full-model training (17.53B parameters). The latter also allows preservation supervision to update the source representations used by the denoiser. Both runs share the same initialization, data, and training schedule.

As shown in Tab. S3, full-model training improves RISEBench accuracy by 2.50 percentage points, while GEdit-Bench scores in both languages and the ImgEdit-Bench Basic score each change by less than 0.05 points. It also improves COA and exterior SSIM and LPIPS, with only a slight decrease in PSNR. These results suggest that jointly updating the conditioning and generation branches achieves a better balance between editing capability and preservation than updating generation branch alone.

The layerwise analysis in Fig. S5 suggests that effective preservation refinement benefits from adapting how source-image information interacts with noisy image features, rather than updating the generation branch alone. Freezing the conditioning pathway may limit this adaptation, leaving residual preservation errors that accumulate across editing turns. For models with separate conditioning and generation branches, we therefore recommend exploring joint training, although the contribution of individual modules remains unclear.

C.2 LEARNING RATE SELECTION

Although on-policy training and cached rollouts help preserve the base model’s early denoising dynamics, overly strong updates in the trajectory tail may still suppress edits established earlier in sampling. The learning rate must therefore be chosen carefully to improve preservation without disrupting the base model’s learned editing priors.

Table S4: **Effect of peak learning rate after 2,000 updates.** Higher rates can improve preservation at the cost of editing capability. Add & Preserve metrics are evaluated at turn 10. Bold indicates selected learning rates and best scores.

Single-turn Add & Preserve

GEdit↑ RISE↑ COA↑ PSNR↑ SSIM↑ LPIPS↓ Model Peak LR

![Equation 16](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-16.png)

**7.47** Klein 11.67 11.0 16.33 0.506 0.356 **10**5 **13.33** **11.4** **19.50** **0.610** **0.293** 7.36

**10**−6 **8.00** **19.72** Qwen 61.6 18.31 0.522 0.236 **63.8** 7.77 15.56 19.03 0.542 0.270 **21.32** **0.679** **0.219** 6.62 12.22 37.9

![Equation 17](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-17.png)

Native noise level *σ* Tail step

1.00 0.88 0.65 0.13

Fixed, 75% in tail Fixed, 25% in tail Time mixture (*ρ* = 0.8, *β* = 3)

25

20

0 10 20 30 40 49 Denoising step

50.9%

43.5%

37.0%**39.9%**

*β* = 2 *β* = 3 *β* = 2 *β* = 3

*ρ* = 0.5 *ρ* = 0.8

(a) Step probabilities on FLUX.2 \[klein\] (b) Probability in the last three steps

Figure S7: **Balancing early- and tail-step supervision.** (a) Sampling probabilities on FLUX.2 \[klein\] Base 9B, with the shaded region marking the three steps after ks = 46. The 25% fixed split is shown for comparison. (b) Tail probabilities under different time-mixture parameters. Our setting (ρ = 0.8, β = 3) allocates 39.9% of samples to the tail while retaining broader early-step coverage.

As shown in Tab. S4, higher learning rates improve preservation but affect editing capability differently across base models. Klein tolerates stronger updates, whereas Qwen-Image-2.1 is more sensitive. At learning rate 10−5, Qwen leaves the grayscale portrait nearly unchanged and loses pre-viously added objects despite better exterior preservation (Fig. S6), a trend that persists under alternative step sampling (Sec. C.3). This sensitivity may partly stem from Qwen’s timestep-independent image-conditioning features, which remain fixed throughout denoising rather than adapting to each step. Such conditioning may make aggressive tail updates more likely to suppress intended edits.

We therefore recommend starting at a peak learning rate of 10−6and increasing it gradually while monitoring both editing capability and preservation. Updates that are too small may leave drift insufficiently corrected, while overly large updates risk suppressing the base model’s editing prior. The goal is to find a suitable correction strength that improves long-term preservation without compromising the model’s original capabilities. Accordingly, we select 10−5for Klein and 10−6for Qwen (Tab. S2).

C.3 TRAINING-STEP SAMPLING STRATEGIES

After choosing how strongly to update the model, we examine how to distribute supervision across denoising steps. As described in Sec. B.3, TailSteer learns preservation corrections near the trajectory tail while matching the base model’s earlier dynamics to retain its editing priors. Allocating more samples to the tail may strengthen preservation, but could also leave earlier steps insufficiently supervised. To study this trade-off, we compare our time mixture with a deliberately tail-heavy fixed split that assigns 75% of samples to the tail. For Klein, this concentrates most training updates on just three of its 50 denoising steps (Fig. S7).

The results in Tab. S5 show that stronger tail emphasis does not consistently improve performance. The time mixture improves cumulative object retention across all three base models while largely maintaining single-turn editing capability, although other metrics show mixed results. One possible explanation is that excessive tail sampling leaves too little supervision to keep the refined model’s earlier dynamics aligned with those of the frozen base model, potentially weakening its learned editing priors. These observations suggest that effective training requires sufficient supervision for both early-dynamics matching and tail refinement. In practice, we recommend adjusting this balance according to each base model’s native noise schedule.

Table S5: **Effect of training-step sampling after 2,000 updates.** The time mixture redistributes supervision toward earlier steps, with model-dependent effects on editing and preservation. Tail denotes the percentage of samples drawn after the steering onset.

Text-to-image Single-turn editing Multi-turn editing Add & Preserve

Tail (%) Qwen-IB↑BizGen↑GEdit↑RISE↑ImgEdit↑SR@5↑CC@3↑COA↑LPIPS↓ Model Peak LR Sampler

![Equation 18](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-18.png)

**49.72** **87.65** **0.285** Klein Fixed split 75.0 9.34 7.27 11.67 4.17 30.77 **10.97** **7.52** **13.61** **4.19** **31.84** Time mixture 39.9 49.42 87.57 0.290

SenseNova 10−5 **47.98** **8.28** **0.414** Fixed split 75.0 51.69 28.89 4.41 76.81 94.05 **52.24** **29.44** **77.03** **94.78** Time mixture 43.9 45.73 8.27 4.41 0.417

![Equation 19](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-19.png)

**53.25** **19.72** **0.236** Qwen Fixed split 75.0 56.85 8.00 4.42 87.35 65.85 **57.38** **8.04** **89.70** **66.94** Time mixture 42.3 53.06 18.06 4.42 0.239

Table S6: **Velocity-blending trade-offs on FLUX.2 \[klein\] Base 9B.** All runs use 2,000 updates, varying only r. COA1:10 averages over all turns and sequences, while COA10 measures final-turn retention of all ten requested objects.

Pres. weight (%) Single-turn editing Add & Preserve

Step 47 Step 48 GEdit-EN↑GEdit-ZH↑RISE↑ImgEdit↑COA1:10 ↑COA10 ↑PSNR↑SSIM↑LPIPS↓ r

**12.1** **19.98** **0.623** **0.284** 0.01 97.4 99.3 7.48 7.40 10.28 4.19 31.30 **7.53** **7.49** **13.89** 0.1 78.8 93.7 4.23 32.01 11.7 19.90 0.615 0.297 1 (default) 27.1 59.7 7.52 7.39 13.61 4.19 31.84 12.0 19.96 0.621 0.290 **4.24** 3.6 12.9 7.51 7.41 13.61 31.96 11.4 19.73 0.608 0.301 **32.38** 0.4 1.5 7.32 7.37 12.22 4.18 11.7 19.77 0.607 0.304

49 (*τ*) 46 (*ks*) 47 48

Step 49 (*τ*) Step 48 Output

tgt Preservation target *x* 1

Shift at step 49

*r* Shift

0.01 41.6% 0.1 39.3% 25.0% 5.4% 0.6%

Base endpoint *x*base

(a) Velocity blending along the denoising tail (b) Final two target updates from a shared step-48 state

Figure S8: **Controlling the timing of tail-preservation corrections.** (a) Smaller r increases the preservation-velocity weight earlier in the tail, while larger r delays the correction. (b) From the same step-48 state, different blending schedules produce different shifts toward preservation at step 49, despite sharing the same final target. These paths illustrate supervision targets, not actual refinedmodel trajectories.

C.4 VELOCITY BLENDING

While step sampling determines where supervision is applied, velocity blending controls how the model transitions from its original editing dynamics toward preservation. As defined in Eq. (S3), the odds ratio r adjusts the balance between the frozen base model’s velocity and the preservation velocity after the steering onset. Smaller r introduces stronger preservation corrections earlier in the tail, whereas larger r keeps supervision closer to the base model’s editing dynamics for longer, with both ultimately converging to full preservation supervision at the final step.

Figure S8 illustrates this effect. Starting from the same step-48 state, smaller r shifts the target update further toward preservation before the final step. Although all blending schedules ultimately point to the same preservation endpoint, they guide the model through different tail trajectories. The refined model learns to approximate these targets on its own states, so the timing of correction can affect how well it preserves both image details and the intended edits.

The results in Tab. S6 show that correction timing affects preservation and editing capability in different ways. Very early corrections (r = 0.01) achieve the strongest exterior preservation but weaken instruction following, suggesting that excessive preservation pressure may interfere with intended edits. Moderate values improve single-turn performance while maintaining strong preservation. Delaying corrections further offers no consistent benefit: although r = 100 achieves the highest average COA across turns, its final-turn retention and single-turn performance are weaker. We therefore adopt r = 1 as a balanced linear default and recommend adjusting the correction timing according to the model’s preservation and editing performance.

Table S7: **Parameter changes across three base models after TailSteer training.** Count and Share report the number and percentage of BF16 weights changed after 2,000 updates, while ∆= 100∥W −W0∥F /∥W0∥F measures relative change within each parameter group. Darker cells indicate larger changes on a shared scale. Dashes denote absent modules.

**FLUX.2 \[klein\] Base 9B** **Qwen-Image-2.1** **SenseNova-U1.5-8B-MoT** 9.08B denoiser weights, ks = 46 7.12B denoiser weights, ks = 30 17.53B MoT weights, ks = 42

∆(%) ∆(%) ∆(%) Parameter group Count Share (%) Count Share (%) Count Share (%)

Timestep embedding 4.02M 22.55 2.386 2.23M 12.52 1.982 2.05M 11.51 0.889 Block modulation 57.5M 22.83 0.758 2.95M 4.39 0.333 — Noise-scale embedding — — 1.93M 10.84 0.974 Image input 97.4k 18.58 0.184 4.12k 1.57 0.027 2.71M 7.71 0.248 Text input 5.73M 11.38 0.510 302.1k 0.90 0.038 5.26M 0.84 0.077 Denoiser output 25.7M 75.48 1.252 1.23M 7.21 0.301 1.20M 12.12 0.238 Language output head — — Denoiser attention 49.9M 9.30 0.295 23.0M 1.07 0.075 60.4M 3.43 0.118 Conditioning attention 46.6M 8.67 0.225 — 108.0M 6.13 0.130 Denoiser MLP 116.4M 9.63 0.344 48.6M 1.01 0.076 206.8M 3.26 0.118 Conditioning MLP 115.4M 9.55 0.243 — 471.3M 7.43 0.179 0.595 — — Fused attention and MLP 529.6M 10.12 Transformer norms 0.01 0.0002 1.85k 0.26 0.003

## All trainable weights

950.9M 10.47 0.498 78.3M 1.10 0.078 859.6M 4.90 0.134 Net update norm ∥W −W0∥F 10.42 2.90 11.05

C.5 NUMERICAL PRECISION AND TRAINING STABILITY

We recommend using BF16 trainable weights for TailSteer, which proved sufficient and more reliable in our experiments. In a FLUX.2 \[klein\] Base 9B pilot with BF16 forward passes, FP32 master weights produced overly smooth outputs with reduced fine detail, suggesting greater sensitivity to parameter updates. One possible explanation is that FP32 retains small updates that BF16 would otherwise round away, potentially disrupting the base model’s learned editing priors. While FP32 may work with careful tuning, we recommend BF16 as a more stable starting point for preservation refinement.

C.6 HOW TAILSTEER CHANGES THE BASE MODEL

Having examined the training choices, we next investigate how much TailSteer actually changes the base models. As shown in Tab. S7, only 1.10–10.47% of BF16 weights differ from initialization across Klein, Qwen, and SenseNova, with overall relative changes below 0.5%. These modest parameter changes accompany substantial improvements in long-term preservation, while singleturn editing capability and cumulative object retention remain largely intact.

More importantly, the changes are not evenly distributed. Time-related embeddings and modulation modules show some of the largest relative changes, while most attention and MLP weights remain close to their initialization. In SenseNova, conditioning MLPs also exhibit a higher proportion of changed weights than generation MLPs, consistent with the benefits of joint training observed in Sec. C.1. This suggests that adapting how the model responds to denoising time and source-image conditioning may be particularly important for preservation refinement.

Together, these observations suggest that TailSteer improves preservation through modest, nonuniform parameter updates, particularly in time-related and conditioning modules. These changes may refine how the model uses denoising time and source-image information to predict velocities, enabling more targeted corrections near the trajectory tail while largely retaining its learned editing priors. By reducing residual preservation errors within each edit, such refinements may prevent errors from accumulating across turns, helping explain the substantial gains in long-term preservation despite limited changes to the base model.

D EVALUATION PROTOCOLS

D.1 INFERENCE AND BASELINE IMPLEMENTATIONS

For a controlled comparison, we evaluate each base model and its TailSteer-refined counterpart using identical prompts, source images, and generation seeds. TailSteer uses the refined model’s weights at every denoising step, with step counts and guidance scales following Tab. S2. We use seed 42 for text-to-image generation and a base seed of 0 for the five public editing benchmarks, while Add & Preserve specifies a seed for each image and turn.

For comparison methods, we retain their respective inference settings. FreqEdit (Liao et al., 2026) follows its native noise schedule, which is also used for the FLUX.1 Kontext \[dev\] base-model control on Add & Preserve. VAE-LFA (Wang et al., 2026) applies momentum correction starting from the second turn, while Consistency LoRA V2 (dx8152, 2026) runs on FLUX.2 \[klein\] 9B with guidance 1. For qualitative comparisons, MTC (Zhou et al., 2025) follows its inversion and editing procedure, and VINCIE (Qu et al., 2026) conditions on the image and instruction history. We evaluate GPT-Image-2.5 Sunburst (OpenAI, 2026) through its API calls.

D.2 TEXT-TO-IMAGE AND SINGLE-TURN EVALUATION

For Qwen-Image-Bench (Li et al., 2026a), we generate one 1024 × **Text-to-image generation.** 1024 image for each of 1,000 English and 1,000 Chinese prompts. We evaluate the outputs locally using Q-Judger and the benchmark’s checklists. The scoring script first averages applicable criteria within each dimension, then aggregates the scores across dimensions and prompts separately for each language. BizGenEval (Li et al., 2026b) contains 400 prompts spanning five commercial design domains. We follow the requested aspect ratios on a 32-pixel grid with a 1,024-pixel long edge, defaulting to a square canvas when no ratio is specified. We use Gemini-3-Flash-Preview to answer the benchmark’s checklist questions covering attributes, layout, text, and knowledge. For each image, the Error Score is max(0, 1 −0.1e), where e is the number of incorrect answers. We report the mean score across images as a percentage.

**Single-turn editing.** For GEdit-Bench (Liu et al., 2025), we edit the same 606 source cases once in English and once in Chinese. GPT-4.1 evaluates semantic consistency and perceptual quality, and the official Overall score is computed by taking their geometric mean per image, then averaging the 11 edit-type means within each language. RISEBench (Zhao et al., 2025) uses GPT-4.1 to assess reasoning and task-specific visual criteria. Accuracy is measured as the fraction of all 360 edits receiving full marks on every required criterion. For the Basic split of ImgEdit-Bench (Ye et al., 2025), GPT-4o evaluates 737 edits using the official task-specific rubrics. Our parser requires a numeric score for every requested field, after which we average scores within each of the nine edit types and weight the types equally.

D.3 GENERAL MULTI-TURN EVALUATION

Unlike single-turn evaluation, multi-turn benchmarks assess models as they repeatedly edit their own outputs. Each sequence begins with the benchmark source image, and each method uses its preceding output as input to the next turn. Multi-input qualitative examples additionally provide a pose or object reference at the specified turn. In the FLUX.2 latent-feedback ablation, we pass the final latent state directly to the next turn and decode each result for evaluation. All other comparisons use image feedback.

MSE-Bench (Qu et al., 2026) consists of 100 five-turn sequences. At each turn, GPT-5-nano evaluates the latest edit using the full prompt and image history, scoring prompt following and consistency with the input image from 0 to 10. Both scores must exceed 6 to pass. Upon failure, the evaluator retains the current scores but zeros all subsequent turns. Accordingly, SR@5 measures the fraction of sequences passing all five turns, while PF@5 and Cons.@5 average fifth-turn scores, including those zeroed after earlier failures.

EdiVal-Bench (Chen et al., 2026) consists of 572 three-turn sequences. Its multi-pass evaluator uses Grounding DINO and Qwen2-VL-7B-Instruct to assess instruction following. IF@3 measures the fraction of sequences passing all three turns. For CC@3, we separately average third-turn DINOv3

## Base model history

**Turn 1** Add a rainbow across the mist of the waterfall.

## Base model

## Source image

**Pass   10 / 10**

**Turn 2** Remove the bushy foliage from the foreground.

**Base model** **Pass   7 / 9** **After TailSteer** **Fail   3 / 7** Judge: “foreground vegetation remains visible” Judge: “small foreground plantings remain”

## TailSteer history

**Turn 1** Add a rainbow across the mist of the waterfall.

## After TailSteer

## Source image

**Pass   9 / 9**

**Turn 2** Remove the bushy foliage from the foreground.

**Base model** **Fail   7 / 5** Judge: “it also eliminates the rainbow”

**After TailSteer** **Fail   6 / 8** Judge: “the foreground foliage removal is only partial”

Figure S9: **Higher MSE-Bench scores do not necessarily indicate a better multi-turn model.** In sequence 6, the base model smooths away foliage when adding a rainbow, whereas TailSteer preserves more detail. At turn 2, both models edit each first-turn output with the same instruction and seed. On the smoothed base-model history (left), the judge accepts the base model’s removal (7/9) despite residual foliage, but rejects TailSteer’s nearly identical output (3/7), where the remaining plants are clearer. On TailSteer’s history (right), the base model also removes the rainbow (7/5), while TailSteer retains it but leaves some foliage (6/8). Earlier drift may thus simplify later edits or conceal failures from the evaluator. Scores indicate prompt following/consistency, both of which must exceed 6 to pass.

similarity for unchanged objects and the background over their respective eligible cases, then weight the two means equally. Unlike instruction-following success, CC@3 includes all eligible cases regardless of whether the requested edits succeed.

**Separating editing capability from drift resistance.** Reliable multi-turn editing requires both strong single-turn editing capability and resistance to cumulative visual drift. While the preceding single-turn benchmarks assess the former, sequence-success metrics such as MSE-Bench’s SR@5 and EdiVal-Bench’s IF@3 combine both abilities, making it difficult to evaluate drift resistance independently. More importantly, detail lost in earlier edits may make subsequent instructions easier to execute, even when preservation is worse. For instance, FLUX.2 \[klein\] Base 9B completes all five turns on 40 of 100 MSE-Bench sequences, compared with 33 for TailSteer (ks = 46), despite TailSteer’s stronger preservation performance. This seemingly counterintuitive result becomes clearer when we look beyond the scores to the editing histories behind them.

Figure S9 illustrates how earlier preservation can affect both subsequent editing and its evaluation. At turn 1, both models add a rainbow, but the base model smooths away surrounding foliage that TailSteer better preserves. When the next instruction asks to remove this foliage while keeping the rainbow, we test both models on each first-turn output using the same instruction and seed. On the base model’s smoothed history (left), the two outputs are nearly identical (RGB SSIM of 0.979), yet the judge accepts the base model’s removal (7/9) and rejects TailSteer’s (3/7), where residual foliage is more discernible. On TailSteer’s more detailed history (right), the base model removes the rainbow along with the foliage (7/5), while TailSteer retains the rainbow but leaves some plants (6/8). Thus, an earlier loss of detail may make subsequent edits easier or their failures less apparent, without indicating stronger preservation.

This example reveals a counterintuitive problem: greater drift in an earlier edit may make subsequent instructions easier to execute, or their failures harder for the evaluator to detect. Conversely, better preservation does not guarantee successful editing, which remains limited by the model’s original capabilities. MSE-Bench further assigns zero to subsequent scores after an earlier failure, regardless of actual preservation quality. Thus, sequence success alone is not a reliable measure of drift resistance. **Since the preceding single-turn benchmarks already assess editing capability, we** **evaluate cumulative preservation separately, while checking whether requested edits remain** **intact.**

D.4 ADD & PRESERVE BENCHMARK CONSTRUCTION

To evaluate cumulative drift independently of instruction success, we introduce Add & Preserve, which confines successive object additions to a fixed region while using the surrounding scene as a preservation reference. The benchmark consists of 100 detail-rich natural images from Open Images Kuznetsova et al. (2020) and MONET Aubin et al. (2026), each paired with ten successive object additions. For each image, we place a rectangle spanning half its width and height, manually checking its position to ensure sufficient detail remains outside. We fill the rectangle with white and draw a 12-pixel red border inside its perimeter. The resulting image serves as both the first-turn input and the fixed reference for later evaluation.

For each image, we sample ten distinct objects without replacement using a fixed dataset seed of 42. At each turn, the instruction asks the model to add one small object in the remaining white space while preserving earlier additions, the border, and the surrounding scene. For example, a sequence may begin with a strawberry followed by a pink eraser, both of which must remain visible at turn two. Each output then becomes the input to the next turn, allowing drift to accumulate while keeping the editing region and preservation reference fixed.

D.5 ADD & PRESERVE EVALUATION METRICS

**Preservation outside the box.** To measure cumulative non-target drift, we compare each output with the initial marked image using a fixed binary mask covering the exterior pixels, excluding the border. This provides a consistent reference across turns, regardless of whether the requested additions succeed. Since viewpoint changes or zooming would disrupt pixel correspondence, this evaluation is restricted to the localized additions in Add & Preserve.

We compute PSNR from mean squared RGB error over the masked pixels, with intensities in \[0, 1\]. For SSIM and LPIPS, we first replace the box interior and border in each output with the reference pixels, preventing requested edits from affecting neighborhoods across the boundary. We then average each spatial score map over the exterior pixels, using an 11 × 11 Gaussian window (σ = 1.5) for SSIM and AlexNet v0.1 for LPIPS. We report the mean across images at each turn, with turn-10 results in the main table.

**Object retention inside the box.** To complement exterior preservation, Cumulative Object Accuracy (COA) measures how many objects requested up to each turn remain visible. We crop the editing region just inside its red border and provide the judge with this crop and the cumulative object list (Fig. S10). At turn r, COA is the fraction of the r requested objects receiving a *yes* verdict, with *no* and *unsure* receiving zero credit. For example, if only the eraser remains at turn two, the score is 1/2. We first average the ten turn scores within each complete sequence, then across sequences, giving each turn equal weight despite the increasing number of requested objects. Final score is reported as a percentage.

## System prompt

This is a crop of the allowed editing area. For each requested object, check whether a recognizable instance with the specified color/material is visibly present and its body is fully inside the crop. Ignore size, shadows and background quality. Answer yes, no, or unsure, with brief visual evidence. Return only JSON: {"items":\[{"id":"o01","verdict":"yes|no|unsure","evidence":"brief evidence"}\]}. Include every requested ID once. **User message (example, turn 1)** Requested objects: \[{"id":"o01", "object":"a strawberry"}\]

Figure S10: **Object-presence evaluation prompt for Add & Preserve.** The judge receives the current-turn crop and the cumulative list of requested objects, illustrated here for turn one.

Table S8: **Qwen-Image-Bench results by language and criterion.** Each language includes 1,000 prompts. Criterion scores average over applicable prompts; Overall averages applicable criteria within each prompt, then weights all prompts equally.

**FLUX.2 \[klein\] Base 9B** **SenseNova-U1.5-8B-MoT** **Qwen-Image-2.1**

![Equation 20](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-20.png)

Criterion

*English prompts* Quality 49.51 49.94 50.06 49.93 51.31 50.54 50.13 50.50 54.41 54.11 54.30 54.09 Aesthetics 52.26 52.58 52.35 53.12 55.50 54.45 54.14 54.49 54.20 55.01 54.17 54.57 Alignment 50.58 50.28 50.66 51.18 54.91 53.85 53.94 53.83 53.65 52.94 52.84 52.88 Real-world fidelity 44.68 44.96 43.20 44.19 48.86 48.39 48.17 48.42 51.11 51.95 51.03 51.58 Creative generation 44.91 46.35 45.75 45.11 54.26 53.27 52.63 53.68 52.20 52.07 51.42 52.66

### 53.32 Chinese prompts

**Overall** **49.27** **49.68** **49.42** **49.74 53.43** **52.45** **52.24** **52.55 53.39** **53.49** **53.06** Quality 49.75 49.69 49.91 49.85 51.68 51.45 50.95 51.24 54.03 53.75 54.12 53.65 Aesthetics 52.08 52.00 52.12 52.06 54.58 53.47 54.23 54.55 54.25 53.35 54.00 53.91 Alignment 50.45 50.83 50.92 51.04 54.89 54.55 54.19 54.77 53.54 53.52 53.61 53.12 Real-world fidelity 43.22 44.09 43.49 44.06 48.96 48.77 47.86 48.23 49.94 49.22 49.75 49.37 Creative generation 44.88 46.19 44.91 45.03 53.93 53.89 53.48 54.07 53.06 52.57 52.30 53.47

**Overall** **49.16** **49.48** **49.37** **49.46 53.25** **52.78** **52.58** **53.02 53.34** **52.86** **53.20** **53.06**

Table S9: **BizGenEval results by design domain and prompt dimension.** The same 400 prompts are grouped by domain (80 each) and dimension (100 each). Entries report mean image-level Error Scores (%, higher is better).

**FLUX.2 \[klein\] Base 9B** **SenseNova-U1.5-8B-MoT** **Qwen-Image-2.1**

![Equation 21](assets/tailsteer-trajectory-tail-steering-for-drift-resistant-multi-turn-image-editing-ce452933/eq-21.png)

Subset

*Design domain* Charts 5.38 3.25 4.25 3.00 39.75 34.12 35.25 39.62 36.25 34.12 33.88 35.75 Posters 11.75 12.25 15.62 13.50 47.62 47.50 49.50 49.00 61.88 60.00 58.75 59.12 Scientific figures 1.00 1.62 2.37 1.62 47.50 49.50 49.12 50.00 59.00 61.75 62.12 60.38 Slides 15.75 11.62 15.38 14.88 44.88 38.50 43.88 43.50 62.38 61.38 63.75 61.50 Webpages 15.50 12.75 17.25 13.87 49.50 49.12 50.88 48.75 65.62 64.00 68.38 66.62 *Prompt dimension* Attribute 7.50 4.60 7.50 6.50 66.40 61.00 64.90 67.40 67.30 68.60 69.50 67.80 Layout 30.00 25.90 34.50 28.90 76.00 75.00 79.00 78.10 77.40 76.70 74.90 77.50 Text 1.70 2.00 1.90 2.00 35.40 35.10 34.50 35.30 77.60 77.90 80.00 78.60

Knowledge 0.30 0.70 0.00 0.10 5.60 3.90 4.50 3.90 5.80 1.80 5.10 2.80

**Overall** **9.87** **8.30** **10.97** **9.37 45.85** **43.75** **45.73** **46.17 57.03** **56.25** **57.38** **56.67**

E ADDITIONAL QUANTITATIVE RESULTS

The following tables compare each base model with TailSteer at three steering onsets ks, using the protocols in Sec. D.2. The single-turn editing tables also include FreqEdit and ConsLoRA for FLUX.2 \[klein\] Base 9B.

The text-to-image breakdowns in Tabs. S8 and S9 show that overall performance remains broadly close to the base models, with gains and losses across individual criteria and design tasks. The editing results in Tabs. S10 to S12 reveal similar task-specific variation. These breakdowns clarify where capabilities remain stable and where aggregate scores can obscure task-specific changes.

Table S10: **GEdit-Bench results by edit type and language.** Each language includes 606 edits, scored by the geometric mean of semantic consistency and perceptual quality (0–10). Overall weights the 11 edit types equally.

**FLUX.2 \[klein\] Base 9B** **SenseNova-U1.5-8B-MoT** **Qwen-Image-2.1**

Base FreqEdit ConsLoRA ks=43 ks=46 ks=48 Base ks=37 ks=42 ks=47 Base ks=24 ks=30 ks=35 Edit type

*English prompts* Subject addition 8.31 8.16 8.17 8.35 8.33 8.32 8.61 8.86 8.71 8.84 8.95 8.83 8.94 8.89 Subject removal 7.48 6.98 6.25 7.50 7.58 7.34 8.51 8.51 8.60 8.47 7.03 6.82 6.87 6.84 Subject replacement 7.47 7.34 6.29 7.81 7.79 7.81 8.44 8.31 8.42 8.42 8.48 8.47 8.53 8.52 Background change 7.91 7.72 6.03 7.63 7.50 7.41 8.47 8.22 8.31 8.25 8.39 8.26 8.36 8.20 Color change 8.51 8.15 8.46 8.06 8.19 8.26 8.10 8.02 7.77 7.99 8.05 8.04 8.05 8.20 Material change 7.33 7.09 6.22 6.93 7.21 7.23 7.94 7.83 7.78 7.78 7.82 7.66 7.56 7.64 Motion change 8.09 7.56 6.15 7.92 7.95 7.77 8.68 8.67 8.50 8.47 8.37 8.36 8.23 8.27 Human editing 5.57 5.79 5.48 5.64 5.82 5.81 8.19 8.08 8.17 8.15 7.18 6.62 7.33 7.04 Style change 6.95 7.04 5.38 7.00 7.18 6.96 7.57 7.56 7.51 7.63 7.32 7.08 7.10 7.21 Text change 7.03 5.88 5.60 7.04 7.40 7.26 8.91 8.64 8.86 8.90 8.95 8.91 8.88 8.80 Tone transfer 7.53 7.45 8.34 7.80 7.74 7.32 8.27 8.56 8.39 8.39 8.63 8.49 8.62 8.57

### 8.02 Chinese prompts

**Overall** **7.47** **7.20** **6.58** **7.43** **7.52** **7.41 8.33** **8.30** **8.27** **8.30 8.11** **7.96** **8.04** Subject addition 8.36 8.38 7.84 8.30 8.19 8.25 9.04 8.97 9.00 8.92 8.62 8.72 8.76 8.64 Subject removal 7.17 6.22 5.30 6.74 7.43 7.48 8.48 8.53 8.47 8.52 5.44 5.48 5.38 5.38 Subject replacement 7.92 7.52 5.91 8.01 7.97 8.04 8.20 8.27 8.27 8.10 7.58 7.69 7.71 7.80 Background change 7.60 7.33 5.16 7.54 7.52 7.31 8.32 7.99 8.13 8.07 7.61 7.53 7.67 7.62 Color change 8.07 7.86 8.65 7.47 7.42 7.56 8.03 8.12 8.15 7.92 8.12 8.00 7.98 8.01 Material change 7.25 7.37 6.68 7.06 7.23 7.00 7.75 7.61 8.04 7.65 7.94 8.14 7.96 7.80 Motion change 7.49 7.68 6.05 7.73 7.76 8.18 8.49 8.61 8.37 8.48 8.51 8.25 8.37 8.36 Human editing 6.14 5.88 5.59 5.96 5.97 6.15 8.27 8.23 8.29 8.24 7.23 6.66 6.59 6.88 Style change 6.81 7.21 5.32 7.12 7.12 7.01 7.58 7.55 7.41 7.66 7.33 7.27 7.17 7.10 Text change 7.18 5.75 5.72 7.24 6.96 7.04 8.74 8.73 8.79 8.83 8.60 8.73 8.62 8.84 Tone transfer 7.67 7.72 8.54 7.71 7.68 7.78 8.41 8.46 8.46 8.37 8.86 8.55 8.67 8.82

**Overall** **7.42** **7.18** **6.43** **7.35** **7.39** **7.44 8.30** **8.28** **8.31** **8.25 7.80** **7.73** **7.72** **7.75**

Table S11: **RISEBench results by reasoning type.** Accuracy (%) requires full marks on all applicable criteria, with sample counts in parentheses. Overall pools all 360 edits; the final three rows report mean rubric scores (1–5).

**FLUX.2 \[klein\] Base 9B** **SenseNova-U1.5-8B-MoT** **Qwen-Image-2.1**

Base FreqEdit ConsLoRA ks=43 ks=46 ks=48 Base ks=37 ks=42 ks=47 Base ks=24 ks=30 ks=35 Measure

*Accuracy (%)* Temporal (85) 8.24 5.88 7.06 7.06 8.24 8.24 24.71 29.41 22.35 24.71 14.12 11.76 10.59 10.59 Causal (90) 14.44 10.00 8.89 14.44 17.78 13.33 36.67 41.11 37.78 40.00 27.78 26.67 23.33 23.33 Spatial (100) 28.00 23.00 16.00 27.00 23.00 21.00 46.00 43.00 43.00 44.00 30.00 27.00 29.00 31.00

Logical (85) 3.53 3.53 4.71 2.35 3.53 1.18 15.29 10.59 11.76 15.29 8.24 5.88 7.06 7.06

### 18.61 Rubric scores (1–5)

**Overall** **14.17** **11.11** **9.44** **13.33** **13.61** **11.39 31.39** **31.67** **29.44** **31.67 20.56** **18.33** **18.06** Instruction reasoning 2.58 2.44 2.20 2.55 2.59 2.51 3.39 3.39 3.33 3.34 2.67 2.62 2.59 2.60 Appearance consistency 3.68 4.04 4.28 3.65 3.78 3.76 4.54 4.53 4.56 4.57 4.45 4.45 4.42 4.46 Visual plausibility 4.71 4.63 4.78 4.67 4.69 4.67 4.56 4.51 4.54 4.56 4.73 4.71 4.73 4.72

Table S12: **ImgEdit-Bench Basic results by edit type.** Grouped into nine types, each reported as a mean score on a 1–5 scale.

**FLUX.2 \[klein\] Base 9B** **SenseNova-U1.5-8B-MoT** **Qwen-Image-2.1**

Base FreqEdit ConsLoRA ks=43 ks=46 ks=48 Base ks=37 ks=42 ks=47 Base ks=24 ks=30 ks=35 Edit type

Add 4.53 4.47 4.57 4.56 4.54 4.53 4.49 4.52 4.55 4.54 4.76 4.74 4.67 4.67 Remove 4.12 3.76 3.08 4.07 3.98 4.34 4.39 4.10 4.35 4.13 4.55 4.52 4.57 4.59 Replace 4.51 4.44 3.76 4.55 4.54 4.56 4.84 4.72 4.73 4.69 4.67 4.70 4.71 4.68 Extract 2.54 2.34 1.93 2.29 2.49 2.42 4.11 4.18 4.08 4.06 3.61 3.53 3.48 3.53 Adjust 4.38 4.18 4.64 4.18 4.32 4.46 4.53 4.59 4.54 4.60 4.59 4.68 4.65 4.65 Background 4.37 4.34 4.28 4.32 4.30 4.31 4.50 4.32 4.36 4.36 4.56 4.41 4.49 4.46 Style 4.75 4.83 3.97 4.82 4.77 4.80 4.77 4.86 4.82 4.86 4.81 4.72 4.79 4.82 Compose 3.80 3.67 3.77 3.85 3.84 3.82 3.77 3.74 3.65 3.74 3.87 3.61 4.10 3.87 Action 4.82 4.75 4.73 4.91 4.89 4.89 4.49 4.44 4.60 4.50 4.21 4.32 4.33 4.24

**Overall** **4.20** **4.09** **3.86** **4.17** **4.19** **4.24 4.43** **4.39** **4.41** **4.39 4.40** **4.36** **4.42** **4.39**

F ADDITIONAL QUALITATIVE RESULTS

F.1 TEXT-TO-IMAGE GENERATION

To examine whether TailSteer affects the base models’ generative capabilities, we compare their outputs before and after training using eleven English prompts per model, with identical seeds, sampling schedules, and image dimensions. As shown in Figs. S11 to S13, the refined models closely retain the original compositions, colors, and styles, occasionally producing even finer local details. Together with the quantitative results in Tabs. S8 and S9, these examples show that TailSteer’s preservation gains come with little disruption to the base models’ learned generative priors.

F.2 SINGLE-TURN IMAGE EDITING

We further examine whether TailSteer retains single-turn editing capabilities using matched GEdit- Bench (Liu et al., 2025) inputs, instructions, and seeds (Figs. S14 to S16). Across challenging non-local edits, TailSteer closely matches the base models’ editing behavior, sometimes rendering finer details, whereas FreqEdit and ConsLoRA struggle with several edits on Klein. For local edits, RGB error maps reveal substantially fewer unintended changes, with higher preservation PSNR in every example shown. Together with Tab. S10, these results show that TailSteer retains learned editing priors while improving pixel-level fidelity, laying the foundation for drift-resistant multi-turn editing.

F.3 SINGLE-INPUT MULTI-TURN EDITING

We first compare FLUX.2 \[klein\] Base 9B before and after TailSteer with six baselines across eight ten-turn sequences, grouped into three types of editing tasks: (i) *local edits*, which require precise modifications while preserving surrounding details (Figs. S17 to S19); (ii) *identity-preserving ed-* *its*, which test subject consistency across non-rigid pose changes and camera reframing (Figs. S20 and S21); and (iii) *general edits*, which combine local and non-local transformations involving content, appearance, lighting, actions, and viewpoint (Figs. S22 to S24). All methods follow the same sequence of instructions, using their own previous outputs as inputs. Across all three task types, TailSteer retains the base model’s learned editing priors while substantially reducing cumulative drift, enabling successive edits with high visual fidelity even at turn 10.

We further compare SenseNova-U1.5-8B-MoT and Qwen-Image-2.1 before and after TailSteer with GPT-Image-2.5 Sunburst. In the SenseNova railway sequence, TailSteer preserves the photographic textures of the trees and skyline over ten turns (Fig. S25). The Qwen examples extend to twenty turns, with TailSteer maintaining facial identity and fine details through changes to clothing, objects, and surroundings (Fig. S26). Across these scenarios, TailSteer substantially reduces cumulative drift, often matching or surpassing Sunburst in content preservation while retaining the base models’ learned editing priors.

F.4 MULTI-INPUT MULTI-TURN EDITING

Multi-input editing further tests whether models can incorporate new visual references while pre-serving content established in earlier turns. In Figs. S27 to S29, each method receives the same instructions, visual references, and seeds, while editing its own previous output. For multi-object compositing, TailSteer retains previously added elements as new ones are introduced. For example, in the atrium sequence, the guitar and lamp added at turn 1 remain present as the tablet and violin are introduced at turn 5.

Pose-guided editing presents a related challenge: models must follow changing skeleton references while preserving the subject’s appearance and surrounding scene. In the Klein dance and SenseNova snowman sequences, the base models gradually introduce unwanted background textures, whereas TailSteer keeps the backgrounds closer to the source while following the pose changes. The Qwen examples further test precise pose control by moving one arm while preserving the other. Together, these examples illustrate how TailSteer maintains the base models’ ability to follow diverse visual guidance while reducing drift across successive edits.

F.5 SIMULATED CREATIVE WORKFLOWS

Building on the multi-input editing experiments, we explore how TailSteer supports iterative creation in more realistic settings. We script sevenphoto shoots featuring recurring people and products (Figs. S30 to S32). At each turn, an art director’s brief specifies changes to props or styling, sometimes revisiting earlier decisions, such as returning a beret to its owner or uncovering a label. These workflows require models to accommodate evolving creative directions while maintaining visual consistency across turns.

For each shoot, the base model and the refined model start from the same photograph and edit their own previous outputs, using identical prompts, seeds, and different references images at every turn. Klein and Qwen receive three external references per turn, while SenseNova receives one or two.

G LIMITATIONS AND FUTURE DIRECTIONS

G.1 DEPENDENCE ON BASE MODEL CAPABILITIES.

TailSteer aims to unlock the multi-turn editing potential of a base model while retaining its learned generative and editing priors. Its effectiveness therefore depends in part on the capabilities already present in the base model, including preservation-related abilities such as identity consistency. As illustrated in Fig. S33, TailSteer improves the facial consistency of FLUX.2 \[klein\] across successive edits, but still falls short of GPT-Image-2.5 Sunburst in this example, where base model itself struggles to preserve facial identity.

This limitation reflects a deliberate choice in our training philosophy. Although extensive multi-turn post-training may strengthen specific capabilities, training toward a narrow set of editing tasks risks compromising the general-purpose abilities acquired through pre-training, mid-training, and subsequent post-training stages, including RL and OPD. We believe that capabilities missing from the base model should primarily be developed during these earlier stages. Multi-turn robustness should then serve as a final training stage that makes the learned capabilities more persistent across successive edits. TailSteer follows this principle, focusing on reducing cumulative drift while retaining the versatility of the base model.

G.2 TOWARDS TRULY PERSISTENT EDITING.

While TailSteer substantially reduces cumulative drift across different base models and compares favorably with existing methods, residual errors can still accumulate over successive edits. As shown in Fig. 8, TailSteer substantially slows the decline in PSNR and SSIM and the increase in LPIPS, but these curves have yet to stabilize. Ultimately, truly persistent editing should maintain high visual fidelity regardless of the number of editing turns, with preservation metrics approaching stable values.

One direction toward this goal is to improve representation fidelity between editing turns. Repeated VAE reconstruction introduces additional errors beyond those arising from the denoising trajectory itself. Our latent-feedback experiments demonstrate that addressing this source of degradation can substantially complement TailSteer’s trajectory-tail refinement. Further improvements in VAE fidelity or latent reuse could therefore bring existing base models closer to persistent editing.

Another promising direction is to improve the long-term stability of trajectory-tail corrections. Although TailSteer substantially narrows the trajectory-level train–test gap, even small residual errors can grow exponentially if repeatedly amplified across 100 editing turns. An interesting extension is to learn an approximately idempotent preservation correction at the trajectory tail, such that repeated refinement of already preserved content introduces no further unintended changes. This could be explored through an iterative self-training process, in which the model learns from its own multi-turn editing trajectories and progressively refines its tail behavior. Such a process may bring us closer to persistent editing while retaining the base model’s learned generative and editing priors.

## Base model

## After TailSteer

FLUX.2 \[klein\] Base 9B

Figure S11: **Preserving text-to-image capabilities after TailSteer.** FLUX.2 \[klein\] Base 9B (top) and TailSteer (ks = 46, bottom) generate images using identical prompts, seeds, and sampling settings. Across diverse photographic and illustrative styles, TailSteer largely retains the base model’s compositions and visual characteristics, with some results showing finer details, such as reflections in the glass cube, the teapot, and the intricate horse print and dessert garnish.

## Base model

## After TailSteer

SenseNova-U1.5-8B-MoT

Figure S12: **Preserving text-to-image capabilities after TailSteer.** SenseNova-U1.5-8B-MoT (top) and TailSteer (ks = 42, bottom) generate images with identical prompts, seeds, and sampling settings. TailSteer closely retains the base model’s compositions and visual styles, while often rendering finer details, including the winged sculpture and its shadow, ice-wall textures, crystalline structures, facial features, earthen architecture, and the pomegranate plate and tabletop.

## Base model

## After TailSteer

Qwen-Image-2.1

Figure S13: **Preserving text-to-image capabilities after TailSteer.** Qwen-Image-2.1 (top) and TailSteer (ks = 30, bottom) generate images with identical prompts, seeds, and sampling settings. TailSteer closely preserves the base model’s compositions and visual styles, with some results showing richer fine-grained details, particularly in the flowing dress, water ripples, floral textures, and facial features.

**FLUX.2 \[klein\] Base 9B** RGB error (8-bit)

120+ **Diverse and challenging edits**

Outside mask

Source image W/ FreqEdit W/ ConsLoRA Base model **After TailSteer** Source image W/ FreqEdit W/ ConsLoRA Base model **After TailSteer**

Convert it into a graffiti style.

Replace the image style with fantasy art.

## Local edits

Turn this image into a steampunk aesthetic.

Change the background of this image to Tiananmen Square.

Source image W/ FreqEdit W/ ConsLoRA Base model **After TailSteer** Source image W/ FreqEdit W/ ConsLoRA Base model **After TailSteer**

Mask 81.2%

30.97 dB

26.31 dB

29.86 dB

35.41 dB change the color of bird to tan

Mask 96.3%

28.72 dB

29.49 dB

28.66 dB

30.65 dB Change the text '23' to '45'

Mask 90.2%

31.56 dB

30.74 dB

33.47 dB

39.24 dB Add a water bottle on the table.

Mask 83.6%

31.03 dB

26.72 dB

30.24 dB

37.76 dB Add a guitar to the girl’s hands and adjust her hand and arm positions to fit the guitar.

Mask 92.7%

27.33 dB

32.81 dB

34.61 dB

40.47 dB add a candle on top of the cake

Mask 75.3%

32.99 dB

30.06 dB

24.48 dB

36.00 dB Replace the toilet with a bathtub.

Figure S14: **Preserving single-turn editing capabilities with improved fidelity after TailSteer.** On GEdit-Bench (English), TailSteer (ks = 46) closely matches FLUX.2 \[klein\] Base 9B on challenging style transformations and semantic edits (top), sometimes rendering richer details. In contrast, FreqEdit and ConsLoRA often produce incomplete or incorrect edits, compromising the base model’s learned capabilities. For local edits (bottom), RGB error maps reveal substantially fewer unintended changes in non-target regions. TailSteer achieves the highest preservation PSNR across all six examples, exceeding 40 dB while faithfully executing the requested edits.

**SenseNova-U1.5-8B-MoT** RGB error (8-bit)

120+ **Diverse and challenging edits**

Outside mask

Source image Base model **After TailSteer** Source image Base model **After TailSteer** Source image Base model **After TailSteer**

change the weather to snowstorm

Transform into a Japanese

anime visual style.

## Local edits

Generate an ink wash painting-style image.

Source image Base model **After TailSteer** Source image Base model **After TailSteer** Source image Base model **After TailSteer**

Mask 62.4%

30.36 dB

35.73 dB Replace the computer's casing with bamboo fiber composite.

Mask 81.6%

23.03 dB

25.34 dB Remove the bystanders;

the background is cacti.

Mask 81.2%

26.30 dB

29.80 dB Add a painting to the easel.

Source image Base model **After TailSteer** Source image Base model **After TailSteer** Source image Base model **After TailSteer**

Mask 54.8%

32.16 dB

37.29 dB change the action of the horses to galloping

Mask 70.5%

29.29 dB Keep the person in the image but

Mask 92.8%

31.27 dB

35.00 dB Swap the two grapefruit slices for VR goggles.

25.62 dB

Figure S15: **Preserving single-turn editing capabilities with improved fidelity after TailSteer.** On GEdit-Bench (English), TailSteer (ks = 42) closely retains SenseNova-U1.5-8B-MoT’s editing behavior across challenging style and weather transformations (top), maintaining its learned editing priors and visual quality. For local edits (bottom), TailSteer faithfully executes the requested changes while substantially reducing RGB errors in non-target regions. All six examples achieve higher preservation PSNR than the base model, reaching 37 dB, with finer details retained in subjects and surrounding scenes.

**Qwen-Image-2.1** RGB error (8-bit)

## Diverse and challenging edits

Outside mask

120+

Source image Base model **After TailSteer** Source image Base model **After TailSteer** Source image Base model **After TailSteer**

Transform the buildings in the image into a colorful, cute, anime-style landscape full of blooming flowers.

in the image to daytime. **Local edits**

Change the nighttime scene

Generate a collage-style artwork.

Source image Base model **After TailSteer** Source image Base model **After TailSteer** Source image Base model **After TailSteer**

Mask 73.3%

17.93 dB

18.38 dB Craft the outerwear from full-grain calfskin leather.

Mask 76.5%

11.58 dB

12.77 dB change the color of fire hydrant to lavender

Mask 80.5%

26.99 dB

27.50 dB Change her curly hair to straight hair

Source image Base model **After TailSteer** Source image Base model **After TailSteer** Source image Base model **After TailSteer**

Mask 79.6%

13.73 dB

14.31 dB Make the two main subjects in the image hug.

Mask 33.5%

24.75 dB

25.75 dB Replace the cat with a squirrel.

Mask 92.0%

34.09 dB

35.19 dB Change the text 'FAIRGROUNDS' to 'PARKWAY'

Figure S16: **Preserving single-turn editing capabilities with improved fidelity after TailSteer.** On GEdit-Bench (English), TailSteer (ks = 30) closely retains Qwen-Image-2.1’s editing behavior across challenging style transformations, collage generation, and lighting changes (top). For local edits (bottom), TailSteer faithfully executes the requested changes while reducing RGB errors in non-target regions, better preserving facial details, background textures, and scene structures. All six examples achieve higher PSNR in the preservation region than the base model.

**01** Paint the cab door deep teal, leaving its window clear. **06** Give the front bumper a brushed-silver finish. **02** Paint a broad orange band along the top edge of the cargo body. **07** Add two navy chevrons to the white panel behind the cab. **03** Mount a single amber beacon on the cab roof. **08** Hang a black rubber mudflap behind the rearmost wheel. **04** Paint the front wheel rim yellow, leaving the tire black. **09** Replace the cone near the front wheel with a blue one. **05** Place an orange traffic cone on the ground near the front wheel. **10** Add a second blue traffic cone on the ground.

Source image

MTC

VINCIE

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **FreqEdit**

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S17: **Unlocking drift-resistant multi-turn editing after TailSteer: Local edits.** TailSteer faithfully executes all ten editing instructions while retaining the base model’s fine-grained editing capabilities. During the initial recoloring, FreqEdit smooths away details on the truck body, whereas TailSteer closely matches the detailed result of the base model. Even after ten successive edits, TailSteer preserves the truck cab, distant houses, sky, trees, and pavement with remarkable fidelity, demonstrating substantially reduced cumulative drift without compromising editing quality.

**01** Hang a burgundy curtain inside the tall central window. **06** Set a narrow wooden bench beneath the central window. **02** Place a blue ceramic planter below the far-left window. **07** Plant white flowers in the planter below the far-left window. **03** Frame the round attic window with a bronze ring. **08** Paint the far-left window frame dark green. **04** Mount a brass wall lantern between the two leftmost windows. **09** Remove the striped awning from the far-right window. **05** Hang a green striped awning over the far-right window. **10** Fit a sun-shaped stained-glass pane in the round attic window.

Source image

MTC

VINCIE

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **FreqEdit**

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S18: **Unlocking drift-resistant multi-turn editing after TailSteer: Local edits.** Across ten successive edits, TailSteer retains the base model’s editing capabilities while preserving the original sky tones, weathered stone textures, and fine architectural details. Compared with the baselines, it exhibits substantially less color drift and texture degradation, keeping previously added elements, including the lantern, flower-filled blue planter, and wooden bench, clearly defined. The final two edits successfully remove the striped awning and introduce the sun-shaped stained-glass pane without compromising the overall fidelity of the scene.

**01** Replace the gray bedspread with a deep teal quilt. **06** Clip a red strap onto the acoustic guitar on the left. **02** Put a mustard-yellow cushion on the wooden armchair. **07** Lay a folded cream throw across the foot of the bed. **03** Change the pink lampshade on the dresser to ivory. **08** Place a small potted fern on the wire table in front of the armchair. **04** Show a yellow sun on a navy background on the desk monitor. **09** Replace the yellow armchair cushion with a rust-orange one. **05** Paint the green desk chair terracotta. **10** Hang cream curtains on either side of the gray window blind.

Source image

MTC

VINCIE

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **FreqEdit**

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S19: **Unlocking drift-resistant multi-turn editing after TailSteer: Local edits.** TailSteer follows the successive editing instructions while retaining the room’s original color palette, ambient lighting, intricate rug patterns, wall photographs, and small furnishings. In contrast, several baselines introduce severe texture degradation, color shifts, or misplaced content, such as FreqEdit transferring the sun motif from the monitor to the armchair. Even at turn 10, TailSteer naturally integrates the newly added objects and decorative elements into the original scene, maintaining both editing quality and fine-grained visual fidelity.

**01** Widen the black-and-white portrait to show both ends of the accordion. **06** Add a small white star to the panel at the right end of the accordion. **02** Wrap a pale ribbon around the base of the tall hat. **07** Pin a white fabric rosette to the dark coat. **03** Have the musician lean a little toward the camera. **08** Reframe the musician in the left third, leaving brickwork on the right. **04** Open the accordion bellows wider, with both hands on the instrument. **09** Draw the two ends of the accordion partway together. **05** Have the musician move half a step toward frame right. **10** Move in for a chest-up portrait with the hat and piano keys in view.

Source image

MTC

VINCIE

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **FreqEdit**

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S20: **Unlocking drift-resistant multi-turn editing after TailSteer: Identity-preserving** **edits.** Across ten turns combining local edits, non-rigid pose changes, and camera reframing, Tail- Steer preserves the musician’s facial features, the accordion, and the fine textures of the brick wall. In contrast, several baselines introduce unintended poses or lose the instrument by turn 8. Such accumulated drift can also disrupt subsequent edits, as illustrated by FreqEdit’s erroneous final close-up with a piano keyboard in the background. TailSteer successfully performs the requested zoom-in at turn 10, retaining clear facial features and instrument details without compromising fidelity.

**01** Have him uncross his arms and lower his hands. **06** Have him turn his shoulders slightly toward frame right, keeping his feet in place. **02** Tuck a rust-red pocket square into his blazer's breast pocket. **07** Have him point over his shoulder toward the unfinished upper floor. **03** Move in for a chest-up portrait with the building corner in view. **08** Turn his head slightly toward frame left. **04** Have him angle his shoulders slightly toward frame left. **09** Reframe him in the left third, with scaffolding visible on the right. **05** Pull back to a waist-up shot with the barriers in view. **10** Have him button his blazer with both hands.

Source image

MTC

VINCIE

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **FreqEdit**

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S21: **Unlocking drift-resistant multi-turn editing after TailSteer: Identity-preserving** **edits.** Across ten turns combining local edits, non-rigid pose changes, and camera reframing, Tail- Steer preserves the man’s facial features, natural skin tones, and fine architectural details. In contrast, several baselines introduce unintended poses, reddish skin tones, painterly artifacts, and progressive degradation of the building and scaffolding. TailSteer maintains the original photographic appearance while faithfully following the requested edits, from pointing toward the unfinished upper floor to buttoning the blazer at turn 10, demonstrating strong identity and scene preservation without compromising editing capabilities.

**01** Paint the lower body panels of the food cart teal. **06** Warm the sunlight to late afternoon. **02** Hang a yellow serving towel over the counter. **07** Stand a chalkboard menu beside the gray bin. **03** Step the camera back to show the cart and the queue. **08** Lower the camera to counter height, keeping the cart and menu in view. **04** Have the customer in the light shirt raise one hand to order. **09** Have the vendor pass a paper cup across the counter. **05** Fit a cream-and-red striped valance above the serving window. **10** Switch on a row of warm bulbs above the serving window.

Source image

MTC

VINCIE

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **FreqEdit**

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S22: **Unlocking drift-resistant multi-turn editing after TailSteer: General edits.** Across ten challenging edits involving local modifications, lighting changes, human actions, and camera movements, TailSteer retains the base model’s editing capabilities while preserving the food cart’s structure, decorative details, and surrounding scene. As drift accumulates, several baselines exhibit progressive texture degradation and increasingly implausible edits, such as the obstructing foreground counter introduced by VINCIE. In contrast, TailSteer naturally integrates the striped awning, chalkboard, and warm lighting into the scene, maintaining fine-grained details and visual coherence through turn 10 despite substantial changes in appearance and viewpoint.

**01** Place a small orange carrot on the mat in the lower-left corner. **06** Let soft late-afternoon light fall across the scene. **02** Have the rabbit lift its head a little. **07** Tie a wide cream ribbon around the red box on the right, with a bow on its front. **03** Lay a yellow daisy on the mat in front of the rabbit. **08** Raise the viewpoint slightly to look down on the rabbit and the container. **04** Pull back slightly to show more of the mat and the container. **09** Tip one of the rabbit's ears gently forward. **05** Turn the rabbit's head toward the container. **10** Have the rabbit look back toward the camera.

Source image

MTC

VINCIE

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **FreqEdit**

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S23: **Unlocking drift-resistant multi-turn editing after TailSteer: General edits.** Across ten challenging edits involving object additions, non-rigid pose changes, lighting adjustments, and camera movements, TailSteer retains the base model’s editing capabilities while preserving the rabbit’s distinctive appearance and the fine textures of the woven mat. In contrast, several baselines progressively distort the rabbit’s features and introduce unnatural colors and textures into the surrounding scene. Even after substantial changes in pose and viewpoint, TailSteer maintains a natural photographic appearance and visual fidelity, with the previously added daisy and cream ribbon remaining clearly visible at turn 10.

**01** Tie a red bow to the silver railing just right of the woman in white. **06** Change the bulbs around the round mirrors from warm white to blue. **02** Have her raise the drink she is holding to chest height. **07** Lower the viewpoint, keeping both decks in view. **03** Pull back slightly to show more of the carousel canopy. **08** Give only the front railing a muted champagne-gold finish. **09**Warm the bulbs along the outer rim of the carousel canopy to warm white. **04** Paint the mane of the white horse just left of her mint green. **10**Hang a burgundy velvet rope. **05** Have her point up at the upper deck with her free hand.

Source image

MTC

VINCIE

FLUX.2 \[klein\]

Base 9B

FLUX.2 \[klein\]

Base 9B W/ **FreqEdit**

FLUX.2 \[klein\]

Base 9B W/ **VAE-LFA**

FLUX.2 \[klein\]

Base 9B W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\]

Base 9B **after TailSteer**

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S24: **Unlocking drift-resistant multi-turn editing after TailSteer: General edits.** Across ten challenging edits involving local modifications, pose changes, lighting, and camera movements, TailSteer retains the base model’s editing capabilities while reducing cumulative drift. At turn 7, TailSteer successfully lowers the viewpoint while retaining the woman and both carousel decks, whereas other methods either fail to achieve the requested viewpoint or lose the subject altogether. By preserving the intricate canopy structure, TailSteer also successfully changes the outer ring of lights to warm white at turn 9 while retaining the blue interior lighting. Even at turn 10, the woman’s facial appearance and clothing remain consistent, demonstrating strong preservation under multiple transformations.

GPT-Image-2.5

Sunburst

Source image

**01** Add pale driftwood **02** Cool to twilight hues **03** Move the couple right **04** Enlarge them by 20% **05** Add mist and cloud **06** Apply a vintage filter **07** Raise the viewpoint **08** Add two footprint trails **09** Add silver rim light **10** Extend the sand down

SenseNova-U1.5

(base model)

## After TailSteer

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

GPT-Image-2.5

Sunburst

Source image

**01** Cool the scene **02** Zoom in on the tracks **03** Extend both sides **04** Extend sky and ground **05** Add light rain **06** Zoom in on wet rails **07** Lower the viewpoint **08** Add a red signal **09** Reflect the signal **10** Cool the distant skyline

SenseNova-U1.5

(base model)

## After TailSteer

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

GPT-Image-2.5

Sunburst

SenseNova-U1.5

Source image

(base model)

## After TailSteer

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S25: **Drift-resistant multi-turn editing on a VAE-free pixel-space model.** Ten-turn sequences compare GPT-Image-2.5 Sunburst, SenseNova-U1.5-8B-MoT, and TailSteer, with results shown every two turns. Despite successive changes in lighting, viewpoint, and scene content, Tail- Steer substantially reduces the texture degradation and structural collapse seen in the base model, preserving the beach scene, railway details, and hotel architecture. These examples demonstrate that TailSteer also improves long-term preservation in VAE-free models, achieving visual consistency comparable to Sunburst.

**01** Crochet the neckline **02** Embroider a wave **03** Add a striped blanket **04** Add a wicker basket

**05** Tie a bow to the basket **06** Add bottled lemonade **07** Add two lemon slices **08** Add tortoiseshell frames

GPT-Image-2.5

Sunburst

Qwen-Image-2.1

base model

Source image

## After TailSteer

**09** Add a spiral seashell **10** Extend the coast left **11** Add binoculars **12** Loop their strap

**13** Add a distant sailboat **14** Give it a cream sail **15** Add a short wake **16** Extend the cove upward

**17** Add flowering sea pinks **18** Add knotted tassels **19** Add two picnic cups **20** Set drinks on a tray

**Turn 4** **Turn 8** **Turn 12** **Turn 16** **Turn 20**

**01** Add a woven border **02** Knot fringe along it **03** Add a crescent cushion **04** Give it corduroy texture

**05** Add a felt leaf **06** Attach a storage pocket **07** Slip a book inside **08** Add a ribbon bookmark

GPT-Image-2.5

Sunburst

Qwen-Image-2.1

base model

Source image

## After TailSteer

**09** Embroider sleeve vines **10** Add covered cuff buttons **11** Extend the canvas right **12** Add a folding stool

**13** Set a flask on the stool **14** Add a braided flask loop **15** Put linen under the flask **16** Clip a pouch to the bike

**17** Add a wooden toggle **18** Reinforce pocket seams **19** Add a fabric flower **20** Place a fern by the stool

**Turn 4** **Turn 8** **Turn 12** **Turn 16** **Turn 20**

**01** Pattern the scarf **02** Knot the scarf tassels **03** Add seams to the lapels

**05** Overlay the dress in lace **06** Add a wooden side table **07** Set a script on it

GPT-Image-2.5

Sunburst

Qwen-Image-2.1

Source image

## After TailSteer

**09** Add a ceramic mug **10** Emboss a star on it **11** Extend the wall left

**13** Add three arched panels **14** Hang a wooden mask **15** Add a picture light

**17** Add covered cuff buttons **18** Lay a pencil on the script **19** Lay down a table runner

**Turn 4** **Turn 8** **Turn 12** **Turn 16** **Turn 20**

Figure S26: **Drift-resistant 20-turn editing with stronger identity preservation.** Across three diverse editing sequences, TailSteer (ks = 30) substantially reduces the cumulative drift of Qwen- Image-2.1 while retaining its learned editing capabilities. Even after 20 successive edits, facial identities, fine details, and surrounding scenes remain remarkably consistent with the sources, showing stronger preservation than both the base model and GPT-Image-2.5 Sunburst in these examples.

## Background

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5**

Keep the timber barn and field in view.

Base model

**01**Add two women, a box and

a chair.

**02**Add flowers, a bear and

juice.

**03**Add a clock, a basket and a

## After

book.

## TailSteer

**04** Add a jar and a kettle.

**05** Add an apple and a toy car.

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5** **Turn 6** **Turn 7** **Turn 8** **Turn 9** **Turn 10**

Pose guide

Base model

Source image

## After

## TailSteer

**Turn 11** **Turn 12** **Turn 13** **Turn 14** **Turn 15** **Turn 16** **Turn 17** **Turn 18** **Turn 19** **Turn 20**

Pose guide

Match the full-body pose. Keep her face, outfit and backdrop.

Base model

## After

## TailSteer

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5** **Turn 6** **Turn 7** **Turn 8** **Turn 9** **Turn 10**

Source image

Pose guide

Base model

Move the bride’s arms to match the

## After

## TailSteer

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5** **Turn 6** **Turn 7** **Turn 8** **Turn 9** **Turn 10**

Source image

Pose guide

Base model

Match both toys’ arm positions. Keep

## After

## TailSteer

Figure S27: **Multi-input multi-turn editing with minimal cumulative drift.** FLUX.2 \[klein\] Base 9B before and after TailSteer is evaluated on five-turn multi-object compositing, twenty-turn dancer pose editing, and ten-turn skeleton-guided editing of a bride and two plush toys. TailSteer follows successive visual references while preserving previously added objects, subject identities, clothing, and background details. Compared with the base model, it substantially reduces the accumulation of unwanted textures and appearance distortions, particularly in the pose-guided sequences.

## Background

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5**

Place the objects on the dry floor beside the pool.

Base model

**01**Add a beanbag, guitar, lamp

and laptop.

**02**Add a radio, phone and

camera.

**03**Add headphones, a

## After

notebook and coffee maker.

## TailSteer

**04** Add a stapler and a book.

**05** Add a tablet and a violin.

**Turn 1** **Turn 2** **Turn 3** **Turn 4**

## Background

Keep faces visible as the group grows.

Base model

**01**Place three people across

the room.

**02** Add three people in front.

**03**Fill two gaps near the

center.

## After

**04** Add the man with a pipe.

## TailSteer

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5**

Pose guide

Base model

Source image

## After

## TailSteer

**Turn 6** **Turn 7** **Turn 8** **Turn 9** **Turn 10**

Pose guide

Follow the guide with both mittens. Keep the hat and snow base.

Base model

## After

## TailSteer

Figure S28: **Drift-resistant multi-input editing after TailSteer.** SenseNova-U1.5-8B-MoT is evaluated on five-turn object compositing, four-turn multi-person compositing, and ten-turn skeletonguided pose editing. TailSteer faithfully integrates new visual references while preserving earlier additions, facial details, and background consistency. Compared with the base model, it substantially reduces accumulated texture distortions in the composited scenes and keeps the snowman’s background clean throughout successive pose changes. These results suggest that trajectory-tail refinement also strengthens multi-input editing without compromising the base model’s learned capabilities.

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5**

## Background

Arrange the equipment on the empty ground.

Base model

**01**Add a bicycle, chair, stove

and lantern.

**02**Add a watering can, bucket

and helmet.

**03**Add a trowel, bag and

## After

scooter.

## TailSteer

**04** Add bottled water and a hat.

**05**Add half an orange and a

bowl.

## Background

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5**

Place the objects on the dry floor beside the pool.

Base model

**01**Add a beanbag, guitar, lamp

and laptop.

**02**Add a radio, phone and

camera.

**03**Add headphones, a

## After

notebook and coffee maker.

## TailSteer

**04** Add a stapler and a book.

**05** Add a tablet and a violin.

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5** **Turn 6** **Turn 7** **Turn 8** **Turn 9** **Turn 10**

Pose guide

Base model

Source image

## After

## TailSteer

**Turn 11** **Turn 12** **Turn 13** **Turn 14** **Turn 15** **Turn 16** **Turn 17** **Turn 18** **Turn 19** **Turn 20**

Move only the arm

Pose guide

on the left of the

image. Keep the

other arm still.

Base model

## After

## TailSteer

**Turn 1** **Turn 2** **Turn 3** **Turn 4** **Turn 5** **Turn 6** **Turn 7** **Turn 8** **Turn 9** **Turn 10**

Pose guide

Base model

Source image

## After

## TailSteer

**Turn 11** **Turn 12** **Turn 13** **Turn 14** **Turn 15** **Turn 16** **Turn 17** **Turn 18** **Turn 19** **Turn 20**

Move the arm with the watch. Keep the other arm pointing at

Pose guide

Base model

## After

## TailSteer

Figure S29: **Drift-resistant multi-input editing with Qwen-Image-2.1.** Five-turn object compositing with fourteen visual references, where TailSteer integrates new objects while preserving earlier additions and surrounding scene details. Twenty-turn skeleton-guided editing, where only the specified arm moves while the other remains unchanged. Across these settings, TailSteer retains the base model’s multi-input editing capabilities while reducing cumulative drift in subject appearance, clothing, and background details.

## Source image

Refs at every turn

**Turn 2**

Base model

## Edit instructions

**Ref.**

**01** Spread the striped linen

**02** Put lemons in the bowl

## TailSteer

**03** Dress the left owner

**04** Dress the right owner

**Turn 6**

**05** Add the fluted carafe

Base model

**06** Transfer one lemon

**07** Add the enamel mug

**08**Present the bowl on the

right

**09**Rest the bowl on the

## TailSteer

towel

**10** Group the carafe and mug

## Source image

Refs at every turn

**Turn 2**

Base model

## Edit instructions

**Ref.**

**01** Lay the mauve runner

**02** Add the watchmaker’s loupe

## TailSteer

**03** Add the winding key

**Turn 6**

Base model

## TailSteer

**Turn 4**

**Turn 10**

Base model

**Turn 8**

## TailSteer

**Turn 4**

**Turn 10**

Base model

**Turn 8**

## TailSteer

Figure S30: **Drift-resistant creative workflows after TailSteer.** We compare FLUX.2 \[klein\] Base 9B before and after TailSteer, using two fixed references and a turn-specific reference for each edit. In the ceramics shoot (top), TailSteer better preserves the owners’ facial features, natural skin tones, and the bowl’s distinctive design as the styling evolves, avoiding the exaggerated textures seen in the base model. In the clock shoot (bottom), TailSteer retains the original lighting and material details, along with the mauve runner and brass tray that disappear from the base model’s final output. The enlarged turn-10 results highlight TailSteer’s ability to maintain visual fidelity and earlier creative decisions throughout iterative creation.

## Source image

T1

T3

Input

refs

T2

T4

## Edit instructions

**01** Add the bicycle

**02** Fit basket and pannier

Base model

**03** Fill basket with daisies

**04** Move daisies to can

**05** Fit saddle and bell

**06** Roll the bicycle left

**07** Set pannier on crate

## TailSteer

**08** Load two red books

**09** Return the flowers

T5

T7

T9

T6

T8

T10

**10** Hang up the pannier **Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

## Source image

T1

T3

Input

refs

T2

T4

## Edit instructions

**01** Add the assistant

**02** Assign the aprons

Base model

**03** Add bowl and cloth

**04** Hand over the bowl

**05** Set bowl on wheel

**06** Add both lemons

**07** Swap the potters

## TailSteer

**08** Open the cloth

**09** Lift the bowl

T5

T7

T9

T6

T8

T10

**10** Separate the lemons **Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

## Source image

T1

T3

Input

T2

T4

## Edit instructions

Base model

## TailSteer

T5

T7

T9

T6

T8

T10

Figure S31: **Drift-resistant creative workflows after TailSteer.** We compare SenseNova-U1.5- 8B-MoT before and after TailSteer across three ten-turn creative workflows, with visual references shown above each pair of edits. In the bicycle and pottery shoots, TailSteer preserves the original wall and floor textures, natural facial features, and scene lighting while incorporating new props and rearranging subjects. In the camera shoot, it retains the metallic finish, leather texture, and product details through successive styling changes. In contrast, the base model accumulates pronounced texture artifacts and color distortions, highlighting TailSteer’s advantage in maintaining photographic fidelity throughout iterative creation.

## Source image

## Edit instructions

**Ref.**

**01** Dress the left artisan

**02** Dress the right artisan

Base model

**03** Pin the swallow

**04** Add the cobalt scarf

**05** Set down the felt pad

Refs at every turn

**06** Add the sample book

**07** Fit the teal beret

## TailSteer

**08** Lay out both gloves

**09** Tie the sample book

**10** Add the notions box

**Turn 11**

**11** Rest beret on book

**12** Transfer the brooch

**13** Fit the left apron

Base model

**14** Lay out the gingham

**15** Separate the gloves

**16** Drape the scarf

**17** Open the notions box

**18** Add white daisies

## TailSteer

**19** Tie the bouquet

**20** Return the beret

T3

## Source image

T1

T4

Input

## Edit instructions

refs

**01** Stage box and book **02** Add dish, beads, linen **03** Lift bottle and tie bow **04** Angle the bottle **05** Set bottle on box **06** Separate bow and beads

T2

T5

**Turn 2**

**Turn 5**

**Turn 8**

**Turn 14**

**Turn 17**

**Turn 20**

T6

T9

T12

T15

T18

T7

T10

T13

T16

T19

T8

T11

T14

T17

T20

Base model

## TailSteer

Figure S32: **Drift-resistant creative workflows after TailSteer.** We compare Qwen-Image-2.1 before and after TailSteer across two twenty-turn creative workflows. In the artisan shoot (top), TailSteer better preserves facial features, clothing details, and the handbag’s distinctive appearance as the styling evolves. At turn 20, it correctly returns the beret to the woman, whereas the base model leaves it on the table. In the product shoot (bottom), TailSteer maintains a more coherent composition through repeated changes in object placement and visibility, avoiding the unintended bottle duplication seen in the base model’s final output. These examples highlight TailSteer’s ability to maintain visual consistency while accommodating evolving creative directions over extended editing sequences.

**01** Pull back just slightly, keeping her and the near end of the bench in view. **06** Have her tuck a loose strand of hair behind one ear. **02** Add a small, plain burgundy pin to her coat lapel, keeping the framing fixed. **07** Put dark teal wool gloves on her hands. **03** Have her turn her shoulders slightly toward frame right, keeping her feet in place. **08** Reframe her in the left third with the river visible to her right. **04** Have her sit on that end of the bench. **09** Have her rest both hands in her lap. **05** Turn her head slightly toward frame left. **10** Move in for a chest-up portrait with the back of the bench in view.

Source image

MTC

FLUX.2 \[klein\] Base 9B

FLUX.2 \[klein\] Base 9B

W/ **VAE-LFA**

FLUX.2 \[klein\] Base 9B

W/ **ConsLoRA**

GPT-Image-2.5

Sunburst

FLUX.2 \[klein\] Base 9B

## after TailSteer

## (ours)

**Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

Figure S33: **Multi-turn editing inherits the limitations of the base model.** Across ten edits involving appearance, pose, and viewpoint changes, TailSteer better preserves the woman’s makeup, particularly her lipstick color, as well as her bangs and coat texture compared with the base model and other baselines. However, GPT-Image-2.5 Sunburst more faithfully retains her intrinsic facial features, including the shapes of her eyes and nose. Despite improved appearance consistency, the final TailSteer portrait still exhibits noticeable identity drift, giving the impression of a different person. This example illustrates that reducing cumulative drift does not necessarily overcome limitations in the base model’s learned identity-preserving capabilities.

## Footnotes

1 Sample a training example with editing condition c, cached base-model states, and target endpoint xtgt 1. Sample a denoising step k following Sec. B.3. 2 For k ≤ks, select the nearest preceding cached state (or the initial noise state for the first step). For k \> ks, select xbase ks. 3 Roll out the refined model from the selected state to xk without tracking gradients. = vbase(xk, k, c) and the preservation velocity 4 At xk, evaluate the frozen base model’s velocity vbase k vpres = (xtgt −xk)/(1 −k). k and vpres 5 Set v∗ k= vbase for k ≤ks; otherwise, blend vbase using λ(k) as defined in Sec. B.4. k k k 6 Backpropagate MSE(vθ(xk, k, c), sg\[v∗ k\]) with the loss weight specified in Tab. S2. 7 Accumulate gradients over two microbatches, clip gradients, and perform one AdamW update.

ks

τ

replace the cat with a dinosaur.

**01** Add the hotel slogan **02** Shift to cooler blues **03** Add a vintage taxi **04** Extend the skyline **05** Extend the street left **06** Zoom in on the entrance **07** Lower the viewpoint **08** Light the entry and signs **09** Add two luggage carts **10** Remove the right cart

**04** Stitch a mask patch

**08** Print “ACT II” on it

base model

**12** Add a folded screen

**16** Switch it on softly

**20** Stitch its diamond border

guide. Keep her gown and setting.

their clothes and

seated poses.

the air conditioner.

**04** Set the loupe on a book

**05** Put the key on the tray

**06** Slide the runner under the clock

**07** Add the bead bracelet

**08** Introduce a reflection

**09** Raise the loupe on a box

**10** Add a brass table lamp

refs

**01** Set camera on slate

**02** Add strap and film

**03** Cap the lens

**04** Park cap on felt

**05** Show the right side

**06** Mount the flash

**07** Place camera on map

**08** Set flash by the film

**09** Lift the camera

**10** Return to the map **Turn 2** **Turn 4** **Turn 6** **Turn 8** **Turn 10**

**07** Add glass reflection **08** Cover the label **09** Restage with label hidden **10** Reveal the label **11** Move bow and beads **12** Unfold the linen **13** Set bottle in dish **14** Lift bottle and turn box **15** Cover the label again **16** Move the props **17** Reveal the label again **18** Set bottle on book **19** Ring bottle with beads **20** Face bottle forward **Turn 2** **Turn 5** **Turn 8** **Turn 11** **Turn 14** **Turn 17** **Turn 20**
