---
title: "Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.05086"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:59:09+00:00"
tags: []
---

# Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky

_Original: https://arxiv.org/pdf/2612.05086_

Geon Yeong Park1 Gayoung Lee2 Jungho Lee2 Minhyeok Heo3 Minkyung Kwon1

Hyunwook Choi1 Junho Kim2 Jong Chul Ye1 Sujung Kim3 Jin-Hwa Kim2,4

1KAIST AI 2NAVER AI Lab 3NAVER LABS 4SNU AIIS

Project page: https://seoul-world-model-2.github.io

Fly me to the **Han River in Mapo, Seoul**. What landmarks are around?

## Planning

**SWM2 Agent**

**Thought** Fly west at 280 m above mean sea level, heading 270°.

## Nearby landmarks

World Cup Stadium **1.78 km**

**DA3 +** **cameras**

Han River **2.39 km**

Target Reference

Haneul Park **2.82 km**

What if I watch the **sunset** here? Also find a good place for **solar panels**.

## Planning

**SWM2 Agent**

**Thought** Site: **Mapo Resource Recovery Facility**, **11,625 m²**.

## agent.py · site search

## agent.py · constraints

sites = retrieve(query) site = rank(sites, area)

data = retrieve(query) guide = edit(data)

Sun az 247.2°, el 4.4°

37.5714, 126.8814

What if the stadium catches **fire**? How does the **wind** change the **smoke**?

## Generated video

World Cup Stadium

## Generated video

Computed sun position

![Figure 1](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-01.png)

*Figure 1. **SWM2 turns follow-up questions about a real city into grounded video simulations.** A user asks three successive questions at the Han River in Mapo, Seoul. For each, the SWM2 Agent plans from city records and physical models (left), and the world model generates the video (right). The agent finds nearby landmarks and routes the camera over a DA3 \[49\] reconstruction (top), computes the sun position and selects a roof for solar panels (middle), and models the smoke plume of a stadium fire under two wind speeds before editing it into simulation drafts (bottom). Arrows, circles, and outlines on the frames are annotations, not generated content.*

## Abstract

*Simulating a hypothetical scenario in a real city requires* *more than rendering it: one must determine what the sce-* *nario implies at that location, and where and from what* *height to observe it. A flood spreading across a district is*

*best seen from above; a tree falling onto a street, from the* *ground. A recent real-city world model, Seoul World Model* *(SWM1), renders long-range videos across Seoul from re-* *trieved street-view images, but it leaves these decisions to* *user-specified text prompts and camera paths, and it ob-* *serves the city only from street level.* *To mitigate these*

*limitations, we present Seoul World Model 2 (SWM2), an* *agentic world simulator that makes these decisions from a* *natural-language query and observes the city from street* *level to aerial views.* *Its agentic workflow derives sce-* *nario constraints from terrain, building, and other geospa-* *tial records, and plans a camera route at the altitude the* *scenario calls for. It then edits the retrieved references into* *a* simulation draft *that shows the scenario’s extent and pro-* *gression while preserving the surrounding cityscape, and* *the world model synthesizes the dynamics between these* *states. To observe the city from above, we synthesize flight* *videos from sparse aerial panoramas.* *The world model* *is trained jointly on aerial and street-level videos, with* *camera motion normalized to a shared scale so that the* *same camera control applies at both altitudes. SWM2 re-* *duces street-level FVD by 27.3*% *and aerial camera error* *by* 65.9% *relative to SWM1. It also achieves the best simu-* *lation performance among the evaluated video world mod-* *els and video editing models.*

## 1. Introduction

World models predict how environments evolve in response to an agent’s actions \[29\]. Recent advances in video generation render these predictions as realistic visual observations \[1\]. Despite this progress, video world models often generate fully hallucinated environments without grounding them in specific real-world locations. We instead consider constructing world models grounded in a real metropolis, anchoring generated observations to its geometry and appearance. This grounding unlocks novel downstream applications, ranging from urban planning and disaster simulation to autonomous driving experiments. Seoul World Model (SWM1) \[67\] takes a first step toward this goal: it conditions autoregressive video generation on retrieved street-view photographs and their geometric reprojections, enabling long-range exploration of real streets along user-specified camera trajectories. SWM1 is thus a capable city-scale *renderer*, but its use as a *simulator* of hypothetical scenarios, a core function of world models, remains largely unexplored. Simulating a scenario at a real location requires deciding what the scenario implies there, and where and from what height to observe it; SWM1 leaves all of these decisions to the user. We identify four requirements that SWM1 does not *Geospatial grounding*: a query such as “What if meet. rain falls at 90 mm/h in this district?” should be resolved with terrain elevation and building geometry, not hallucinated from text. *Scenario controllability*: localized events such as “a tree on the left falls during a typhoon” are often not rendered, plausibly because text conflicts with retrieved references depicting normal conditions. *Intuitive interac-* *tion*: users should be able to ask where an event matters,

*e.g*., “Which areas of Seoul are most vulnerable to earthquakes?”, instead of specifying camera trajectories. *Multi-* *scale coverage*: district-wide events like floods are best observed from above, but SWM1 stays at street level. To address these challenges, we introduce **Seoul World** **Model 2** (SWM2), an agentic world simulator grounded in a city database spanning street-level and aerial imagery (Fig. 1). SWM2 advances along two axes. *(1) Agentic simulation: from instruction to grounded* *scenario.* An agentic workflow (Fig. 2) addresses the first three requirements: it interprets the query, retrieves geospatial evidence, derives scenario constraints, and plans camera routes. Our key idea is the *simulation draft*: instead of describing the scenario only in text, the agent edits retrieved references to show its extent and progression, guided by constraints projected into each view, while preserving the surrounding cityscape. Text and references then agree, and the world model synthesizes dynamics between draft states. *(2) Multi-scale world model: from street to sky.* To observe the city from above, we synthesize aerial flight videos from sparse aerial panoramas with a geometry-conditioned interpolator, and train a single model on street and aerial videos. Because the two domains differ greatly in metric scale, we normalize camera motion to a shared scale so that the same camera control applies at both altitudes. Experiments show that a single SWM2 model improves street-level video quality over SWM1, reducing FVD from 511.80 to 372.15, and extends camera-controlled generation to aerial views, where it reduces camera error by 65.9% relative to SWM1 and achieves the best FID and FVD among the compared world models (Tab. 2). On 66 urban scenarios, SWM2 raises scenario success from 31.8% (SWM1 with text-only scenario conditioning) to 83.3% while pre-serving the surrounding scene, even though the world model is never trained on simulation videos. Our contributions can be summarized as follows:

- We propose an **end-to-end agentic workflow** that plans and generates simulations, improving scenario controllability through aligned simulation drafts and captions.

- We switch from image RAG to **multimodal RAG** that combines imagery, city records, and physical reasoning to ground simulations in real urban conditions.

- We develop a **multi-scale video world model** with geometry-conditioned data synthesis and unified camera conditioning for generation from ground to sky.

## 2. Related work

**Geometry-aware video generative models.** Video generators control camera motion through embeddings \[30, 83\], action tokens \[2\], or geometric reprojections and view memories \[64, 69\]. SWM1 \[67\] instead retrieves real captures along the trajectory, anchoring long videos to the observed city. SWM2 turns retrieval into a new control chan-

What if **heavy rain (100 mm/h)** hits **Namsan, Seoul**? Show the flood and estimate the damage. **USER QUERY**

**SWM2 Agent**

## II Geographic grounding

## III Camera planning

## Query understanding

## I

## agent.py · query

## City records

## Image database

terrain · buildings

panoramas · poses

task  = parse(query) place = "Namsan" event = "flood" rain  = 100  # mm/h view  = "aerial"

## agent.py · evidence

## agent.py · camera

dem = lookup("COP30") bld = lookup("buildings") extent = z \<= z\_low + τ

route = plan\_camera(site) refs = retrieve(route) pts = unproject(refs) check\_visibility(route)

## Destination: Namsan

0 m elevation 300 m

## IV Simulation drafting

## V Video generation

## Simulation video

## Scene editing

depth · segmentation

## Original Guide

## Draft

**frame 110**

{} **video\_prompt.json**

**frame 220**

{"subjects": \[ "flooded streets", "submerged cars"\], "setting":

## Agent response

Flood-prone area **2.01 km²**

Buildings at risk **3,483**

![Figure 2](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-02.png)

nel by editing references into simulation drafts, serving as visual prompts \[85\] for the world model.

**World model.** Interactive and driving world models generate explorable environments or ego-vehicle videos from actions and text \[8, 23, 34, 48\]. Closer to our setting, models grounded in real cities through map layouts \[19\] or retrieved imagery \[17, 67\] remain at street level. SWM2 instead covers a real metropolis from street to aerial views in one model and expresses events through simulation drafts.

**Agentic world model.** Recent work couples LLM agents with world simulators, letting agents author worlds or act within them \[14, 15, 37\]. Closer to reality, ChatSim \[84\] edits reconstructed drives through collaborating agents, while video-to-video methods restyle recorded footage \[4, 25\]; both stay within the captured clip. SWM2 instead reasons over city records and physical constraints, plans new routes through captured views, and drafts events for the world model to simulate. Further discussion is in Sec. G.

## 3. Seoul World Model 2

SWM2 builds on SWM1 and adds geospatial reasoning, finer simulation control, intuitive interaction, and multi-scale coverage. We first review SWM1 (Sec. 3.1), then introduce our agentic simulation workflow (Sec. 3.2), and present the data pipeline and model design (Sec. 3.3).

### 3.1. Preliminaries

SWM1 generates videos grounded in a real city autoregressively through retrieval-augmented conditioning on a user-specified starting location, camera trajectory, and text prompt. Each training sample is a video chunk with its conditions, represented as follows:

\\la be l {eq :trai ning\_ tuple} \\Sc = ( \\kb , \\cb , \\xb \_\\mathrm {ref}, \\kb \_\\mathrm {ref}, \\db \_\\mathrm {ref}, \\xb ), (1)

where k denotes the target camera poses and intrinsics, c is the chunk caption, xref contains nearby reference images retrieved from a geo-indexed database (street-view panoramas in SWM1), kref and dref are their camera parameters and depth maps, and x is the N-frame target video. SWM1 is built upon a pretrained DiT \[2, 62\] that operates on latents of a 3D VAE with encoder E and decoder D. Chunks are generated autoregressively, and we write the chunk index i only when referring to a chunk other than the current one. With zref = E(xref) and history latents zhist = E(ˆxi−1 N−H+1:N) from the last H frames of the pre-vious chunk output ˆxi−1= D(ˆzi−1), where xa:b denotes frames a through b, SWM1 samples chunk i as follows:

\\ hat{ \\z b} \\si m p\_\\theta (\\zb \\mid \\kb , \\cb , \\zb \_\\mathrm {ref}, \\zb \_\\mathrm {hist}). \\label {eq:chunk\_generation} (2)

References provide geometric grounding through channel-wise concatenation of latents warped with dref and kref, and semantic grounding through self-attention over

**Examples of task-dependent module activation.** Table 1. Columns I–V are the five workflow modules, query understanding (I, Sec. A.1), geographic grounding (II, Secs. A.2 and A.3), camera planning (III, Sec. A.2), simulation drafting (IV, Secs. A.4 and A.5), and video generation (V, Sec. A.6).

Category Example query I II III IV V

-

- Answer “Which building is tallest?” – – –

-

-

-

- Explore “Go to nearby landmarks.” –

-

-

-

-

- Simulate “Show an overpass collapse.”

-

-

-

-

- Simulate “What if this street floods?”

- Run

- Skip/reduce – Not needed

reference tokens, while virtual lookahead sinks stabilize long-horizon generation. SWM1 is trained with teacher forcing \[86\] and self-forcing \[35\]. SWM2 keeps these components, together with the cross-temporal pairing and intermittent freeze-frame interpolation of SWM1 \[67\].

### 3.2. Agentic urban simulator

Controlling a scenario through the caption c alone is limited, because a modified caption may conflict with unmodified references zref that depict normal conditions, and users must spell out how the events unfold. We therefore introduce an agentic workflow that plans the simulation from a short instruction (Fig. 2). Its key idea is the *simulation* *draft* ˜xref, retrieved references that the agent edits, guided by geospatial evidence and physical reasoning, to show the location, extent, and progression of the change while pre-serving the surrounding cityscape. The draft fixes how the scene looks at discrete stages of the event, so an aligned caption ˜cref describes the motion and timing between these stages without contradicting them. We substitute both into Eqn. 2 and sample each chunk as follows:

![Equation 1](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-01.png)

\\zb \\ m id\\kb , \\cdraft , \\zdraft , \\zb \_\\mathrm {hist}), \\qquad \\zdraft = \\Ec (\\xdraft ). \\label {eq:sim\_generation}

The workflow comprises five modules that exchange results through a persistent, structured SceneState containing scenario constraints, retrieved evidence, routes, references, and simulation drafts (Sec. A.1). Modules reuse or revise these results upon downstream feedback.

*Module I: Query understanding.* The agent interprets the query and identifies the required outputs and modules. Modules can be skipped, reordered, or revisited according to task requirements, supplied inputs, and intermediate feedback (Tab. 1).

*Module II: Geographic grounding.* Retrieved images anchor the appearance and geometry of a location but cannot support reasoning about hypothetical outcomes. We therefore move from image retrieval-augmented generation (RAG) to *multimodal RAG*, which adds terrain elevation, building records, road networks, and map attributes (Tab. 5).

![Figure 3](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-03.png)

*Figure 3. **Multi-domain training data.** (a) Dataset composition. (b) Samples from each source. (c) Motion-view decoupling varies camera orientation along the same flight path (Sec. B).*

The agent uses this evidence to select sites and routes and to derive physical constraints for the scenario (Sec. A.3).

*Module III: Camera planning.* The agent validates a supplied route or searches the street-level or aerial panorama graph for a camera trajectory that keeps the event visible and stays covered by nearby references, which it selects for drafting and generation (Sec. A.2). Later modules can retime the trajectory, *e.g*., to stop upon witnessing accidents.

*Module IV: Simulation drafting.* The agent converts selected references into *simulation drafts* \\textcolor {blue}{\\tilde {\\boldsymbol {x}}\_\\mathrm {ref}} that depict the physical changes while preserving the surrounding cityscape. Using retrieved evidence and physical constraints, it constructs a shared 3D event plan specifying targets, spatial extent, and temporal stages. Physical calculations determine affected regions, which are projected into each reference as *simulation guides*, such as flood-extent masks (Fig. 2). The shared plan determines what each reference should show at its viewpoint, keeping event location and progression consistent across references. An image editing foundation model \[26, 63\] follows these guides and agent instructions to produce the drafts. While drafts depict discrete moments, the intervening dynamics require explicit temporal evolution. The agent therefore constructs a *simulation caption* ˜cref: a structured JSON description of event evolution. The caption divides the video into temporal segments defined by scenes or major changes, detailing the timing, interactions, and transitions within each segment. Thus the video world model combines its strong dynamic prior and RAG capability to generate continuous motion and grounded interactions, not merely ‘interpolating’ reference drafts as keyframes (Fig. 6d). Verification failures trigger re-editing or revisions to site selection and camera planning (Secs. A.4 and A.5). The next section describes the video world model used in Module V.

## Agent-constructed simulation conditions

## Scenario prompt

## Original references / drafts

**DA3 geometry and poses**

{"subjects": "concrete overpass", "change": "cracks, collapses", "camera": "forward, then stop", "action": "concrete falls, dust rises (...)"}

## Geometric Scenario prompt Visual context

## Reference conditioning reprojection

## Language tokenizer

## Vision encoder (ViT)

## Video encoder (VAE)

## c̃

**c̃** *1*

## x̃

## x̃

## z

## z

## z

## z̃

... *2*

... *ref,1*

... *hist*

... *1*

*ref,M*

*N*

*ref*

## Autoregressive context

## Video and camera tokens

## Layer norm

## Layer norm

## Shared multimodal attention

## Causal self-attention

## Bidirectional / chunk-causal attention

×L

*Attn(Q*AR*, K*AR*, V*AR*)*

*Attn(Q*DM*, \[K*AR*; K*DM*\], \[V*AR*; V*DM*\])*

## Layer norm

## Layer norm

## MLP

## MLP

## ĉ

**ĉ** *2*

## ẑ

z*i+1* ... ... *1*

... *3*

## Video generation

## Reference GPS

R1 37.483242°N 126.794879°E

R2 37.482765°N 126.794992°E

**Before** · 6.25 s

**Collapse** · 7.75 s

**After** · 9.25 s

## Causal student attention

R3 37.482679°N 126.795009°E

Text Context C0 Chunk 1 Chunk 2

...

**c̃** 1 **c̃** 2 **c̃** 3 VL

## Joint camera

## normalization

R1 R2

k0

z0 k1

## Camera encoder

z1 k2

## z

## k

## k

... *1*

*VL*

*N*

z2 k3

z3 k4

z4 k5

## GPS-band RoPE · SCoPE

z5 k6

z6

Keys / values

Full attention within each chunk; no future chunks. Self-forcing DMD: earlier chunks come from the student rollout.

Text Camera (clean) VL / refs Noisy video Rollout history Given video

*hist*

![Figure 4](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-04.png)

*Figure 4. **SWM2 couples a frozen reasoning tower and a video diffusion tower through shared multimodal attention.** The aligned caption, visual context, reference images with their geometric reprojections, and normalized camera actions, each carrying a height channel η (Eqn. 5), enter through separate encoders; dashed boxes mark history latents from the previous chunk. GPS-band RoPE and SCoPE encode where each reference lies relative to the target. The right panel shows the attention mask of the few-step causal student (Sec. 3.3.3), which attends to the current and earlier chunks but not to future ones and, under SF-DMD, takes earlier chunks from its own rollout.*

### 3.3. Video world model

The world model must render aerial, street-level, and transitional views with precise camera control and faithful text conditioning. We build on Cosmos 3 \[2\], whose modalityspecific encoders feed a shared Mixture-of-Transformers backbone, and describe its training data and model design.

#### 3.3.1 Training dataset

Fig. 3 summarizes the overall dataset composition. **Real-world panorama data.** We collect 1.26M street-level and georeferenced aerial panoramas covering major urban areas of Seoul, provided by a local map service provider with permission for research purposes, and follow the pre-processing pipeline of SWM1, including de-identification. Following SWM1, we interpolate consecutive panoramas along a route into target videos and pair them with nearby references and geometry (Eqn. 1). Yet aerial panorama grids lack this road-guided ordering, so we construct virtual flight paths and viewing directions over them. Even so, the street-trained interpolator struggles with uneven keyframe spacing, aerial turns, and viewing-direction changes. **Geometry-conditioned interpolation.** We therefore build a *geometry-conditioned interpolator* on Cosmos 3 that generates in-between frames along the planned camera path. It conditions on the camera pose of each in-between frame and on the keyframes reprojected into that pose with their depths. We inject these reprojection correspondences into

the generator’s attention and interleave clean keyframe latents into the video latent sequence. Because aerial videos are scarce, we train it on camera-annotated videos of general scenes, driving, and simulated drone flights \[24, 47, 50, 75\]. During training, we randomly drop keyframes and shift their timing to handle irregular keyframe spacing. At inference, we allocate in-between frames in proportion to the GPS distance between consecutive keyframes, keeping the camera speed uniform. **Motion-view decoupling.** Because each keyframe is a 360◦

panorama, it can be rendered in any viewing direction, so the camera path and the viewing direction can be chosen independently. Along each path, we render clips that look forward, pan sideways, or tilt downward (Fig. 3c), so the model learns rotation separately from translation (Sec. B.2). **Filtering and annotation.** We filter synthesized clips with motion-compensated DINOv2 feature residuals \[61\] and generate structured JSON captions c with a VLM \[78\]. Most aerial references lack the cross-temporal pairing of street data, so we augment their appearance photometrically while preserving scene geometry (Sec. B.3). **Synthetic data.** High-resolution aerial photographs are captured at sparse locations, which limits the camera motion that interpolation alone can produce. To address this limitation, we combine (i) open-source simulation (CARLA-AIR \[95\]) with (ii) renderings of reconstructed real cities (Fig. 3). The reconstructions are based on pub-

lic 3D data from the Seoul Metropolitan Government \[57\] and were provided by a local map service provider with permission for research purposes. These scenes let us design trajectories that vary path, speed, altitude, and gaze, including aerial-to-ground descents (details in Sec. B.1).

#### 3.3.2 Model architecture

Figure 4 summarizes the architecture and the causal attention pattern for few-step generation. We improve both pathways that control the camera, implicit camera conditioning and explicit geometry warping.

*Implicit camera conditioning.* Aerial warping becomes unreliable when references are distant or missing at intermediate altitudes, yet SWM1 depends heavily on warping (Fig. 7). We therefore feed the camera motion of each frame through the action projection of Cosmos 3, reusing its pre-trained motion prior. As street and aerial steps differ by over an order of magnitude, *joint camera normalization* maps the per-axis translation δ (meters per 0.1 s) of both domains to ¯δ and appends a height channel η to each camera action in Fig. 4 as follows:

=  \\ope rat & \\ bar \\de l ta

r n ame

o

{ s

i gn} (\\delta) \\,

pha \\log \\!\\Big (1 + \\frac {1.35\\,|\\delta |}{\\alpha }\\Big ), \\label {eq:camera\_translation}\\\\ \\eta &= \\frac {1}{2} \\log \\frac {\\max (\\mathrm {AGL}, 1\\,\\mathrm {m})}{2.5\\,\\mathrm {m}}, \\label {eq:camera\_height} (5) \\a l

where AGL is the altitude above ground level.¯δ stays nearlinear for street-level steps, matching the Cosmos 3 prior, and turns logarithmic for larger aerial steps, with α = 3 setting the scale of this transition. The height channel η supplies the altitude that translations alone do not reveal (Sec. C.1). To place references without pixel-level warping, we introduce *GPS-band RoPE*. Each reference token gets the temporal index of the target frame nearest to it in euclidean space, shifted by a fixed offset d. References thus lie in a separate temporal band with offset d, yet still know when along the trajectory each reference corresponds to. SCoPE \[90\] further tells the DiT which camera ray each reference patch lies on: it adds patch-wise ray embeddings to queries and keys after RoPE \[74\]. These lightweight perlayer projections replace SWM1’s convolutional camera encoder with minimal modifications on pretrained DiT.

*Joint geometry warping.* Warping lifts each reference pixel to 3D with its depth and intrinsics and reprojects it into the target view, so the reference depths and the reference and target extrinsics must share one coordinate frame and scale. SWM1 \[67\] estimates the depths and extrinsics of each chunk’s targets and references jointly with DA3 \[49\], so they share DA3’s own frame. For demo trajectories without target videos, SWM1 derives the target extrinsics from the references, with positions from GPS and pitch and roll copied from the nearest reference. This ad hoc approximation suits street-level driving but not the aerial training

trajectories we derive in the same way. Instead, we define the target extrinsics in the *real-world frame* of the capture metadata and map the joint DA3 estimates into it with a Sim(3) transformation \[79\] fitted to the reference positions and rotations, with outlying references dropped (Sec. C.2).

*Simulation caption.* We freeze the reasoning tower of Cosmos 3 to retain its text reasoning and condition it on the aligned caption ˜cref (Sec. 3.2), while providing the simulation draft of a key event moment as visual context.

#### 3.3.3 Causal few-step distillation

For the few-step autoregressive long-video model, we follow Causal-Forcing++ \[98\] in four stages with on-the-fly perturbations that emulate inference-time errors (Sec. D): (i) Bidirectional teacher forcing (TF) for 11K iterations with Resampling-Forcing history degradation \[28\], (ii) Causal TF for 1.5K iterations with Helios \[94\] frame-aware corruption, (iii) TF-dCM: a discrete consistency-model distillation \[73\] of (ii), and (iv) Self-forcing (SF) DMD \[35\]. The final student generates a 12-frame chunk in 4 steps at 17 fps for the Cosmos3-Nano backbone on a single H100.

## 4. Experiments

### 4.1. Experimental setup

*Models.* We fine-tune Cosmos3-Nano 16B \[2\] with AdamW \[52\] on 24 H100 GPUs at a base learning rate of 4.3 × 10−5. Training progresses from 480p street generation to a 720p multi-domain model with 77-frame chunks, using the data described in Sec. 3.3.1, with the frozen reasoning tower. We distill a 4-step SF model from the full TF model as in Sec. 3.3.3. The SWM2 agent is LLM-agnostic; we test it with Claude Opus 5.5 \[7\], Gemma 4 \[78\], and the Cosmos 3 reasoner \[2\]. Detailed setup is in Secs. A and D.

*Benchmarks.* For street generation, we use Busan-City- Bench and Ann-Arbor-City-Bench from SWM1 \[67\]. We construct a new aerial benchmark with 20 trajectories spanning different altitudes and camera motions, retrieving reference images mainly from panoramas unseen during training. The simulation benchmark contains 66 scenarios, including progressive events such as collapses, landslides, explosions, alongside environmental changes (Sec. E).

*Metrics.* Generation quality is evaluated with FID \[32\], FVD \[80\], and VBench image quality \[36\], alongside camera error and scene fidelity. Street mPSNR, mLPIPS, and static-region DINO similarity exclude transient objects following SWM1; aerial PSNR, LPIPS, and DINO compare generated frames with held-out real keyframes. Simulation evaluation covers simulation success, scene preservation, visual quality, and motion following \[41\], using foundationmodel critics, *e.g*., Gemma 4 \[78\], DINOv2 \[61\], Co- Tracker3 \[39\]. Metric details are in Sec. E.

Ground Truth SWM1(TF) SANAWM **SWM2 simulation**

**(a)** **(b)** **SWM2 (TF)** **SWM2 (SF)** Lyra 2.0

What if the tunnel entrance collapses?

5.8 s

7.5 s

8.5 s

What if an earthquake hits a heritage site?

2.1 s

6.3 s

10.4 s

What if a tornado hits Busan, Korea?\*

0.2 s

5.0 s

7.0 s

How has the snow melted by 27 Jan 2025?\*\*

![Figure 5](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-05.png)

*Figure 5. **Street and aerial video generation and simulation.** (a) SWM2 follows the requested camera trajectory while retaining the geometry and appearance of the retrieved city scene (Tab. 2). (b) Our end-to-end agentic workflow plans and generates urban simulations from scenario queries.∗Inspired by Typhoon Hinnamnor’s 2022 impact on Busan, South Korea.∗∗Assuming a heavy snowfall in Gyeongju, South Korea, the agent reasons where snow remains by computing the sunlight each slope receives. More qualitative results are in Sec. F.*

*Table 2. **Street and aerial video generation.** Street scores average Busan and Ann Arbor; masked metrics exclude transient objects. Street results for Yume 1.5 through FantasyWorld are taken from SWM1 \[67\]. Aerial image metrics use held-out real keyframes. ▲/ ▼ mark improvements / regressions relative to SWM1 under the same setting. **Bold** and underline mark the best and second-best scores.*

Street domain Aerial domain

FID ↓ FVD ↓ Img.Q. ↑CamErr ↓mPSNR ↑mLPIPS ↓mDINO ↑ FID ↓ FVD ↓ Img.Q. ↑CamErr ↓ PSNR ↑ LPIPS ↓ DINO ↑ Method

Yume 1.5 \[55\] 72.90 711.41 0.672 0.4033 13.02 0.6203 0.439 122.45 1033.36 0.704 0.6215 12.31 0.6475 0.426 Aether \[102\] 139.72 1145.76 0.531 0.1760 12.13 0.6137 0.400 161.59 1154.21 0.492 0.2786 10.99 0.6403 0.378 DeepVerse \[13\] 153.54 1166.30 0.495 0.4077 12.96 0.6497 0.356 161.64 937.65 0.444 0.3722 12.23 0.6659 0.343 Lingbot \[65\] 65.04 866.90 0.675 0.3161 11.52 0.6217 0.444 86.73 588.54 0.775 0.2570 12.18 0.4967 0.544 FantasyWorld \[18\] 82.87 812.04 0.557 0.3194 10.99 0.6027 0.450 188.05 1517.62 0.559 0.5406 11.82 0.6439 0.366

**0.0556** Lyra 2.0 \[69\] 34.66 482.67 0.697 0.1397 13.55 0.5159 0.533 56.84 346.52 0.741 13.75 0.4379 0.619 SANA-WM \[103\] 52.56 667.06 0.738 0.1793 12.48 0.6362 0.477 112.92 726.73 0.712 0.2041 12.86 0.6107 0.486 AlayaWorld \[76\] 48.94 738.38 0.660 0.1849 12.22 0.6027 0.493 93.67 643.91 0.744 0.2172 12.45 0.5252 0.535

SWM1 (SF) \[67\] 40.04 561.45 0.670 0.2322 14.04 0.4951 0.550 73.24 474.26 0.732 0.4166 13.19 0.4773 0.553 **SWM2 (SF)** **0.748** ▲ **0.774** ▲ 38.65 ▲ 422.70 ▲ 0.1286 ▲ 14.53 ▲ 0.5084 ▼ 0.585 ▲ 69.85 ▲ 370.09 ▲ 0.1165 ▲ 13.27 ▲ 0.4840 ▼ 0.606 ▲

**0.1091** **13.85** SWM1 (TF) \[67\] 36.35 511.80 0.715 14.60 0.4320 0.640 67.26 373.11 0.747 0.2504 0.4877 0.620 **SWM2 (TF)** **34.27** ▲ **372.15** ▲ **14.84** ▲ **0.4260** ▲ **0.660** ▲ **54.13** ▲ **275.01** ▲ **0.4370** ▲ **0.674** ▲ 0.722 ▲ 0.1113 ▼ 0.771 ▲ 0.0853 ▲ 13.62 ▼

*Baselines.* We compare SWM2 with SWM1 under TF and SF settings alongside the world models in Tab. 2. For Lyra 2.0 \[69\] and AlayaWorld \[76\], we replace their memory with our retrieved references, which significantly improves their grounding (Sec. E). On the simulation benchmark, open-source world and video-editing models in Fig. 6a follow their original implementations and editing settings. We further evaluate proprietary baselines with reference conditioning: Gemini Omni 1.2 Flash \[59\], Luma Ray3.2 \[54\], and HappyHorse 1.1 R2V \[6\]. To compare them at full capability, they additionally receive our agentconstructed drafts and detailed captions (setup in Sec. E.1).

### 4.2. Multi-domain video generation

We test whether one model can preserve real city geometry while following camera trajectories across street and

aerial views. SWM2 improves most metrics over SWM1 in both training settings. Street FVD decreases by 27.3% under TF and 24.7% under SF, while aerial camera error decreases by 65.9% and 72.0%, respectively. The TF model also achieves the best LPIPS and DINO in both domains. Figure 5 illustrates the distinction: competing models often deviate from the aerial route or disregard references, whereas SWM2 more faithfully retains the city geometry.

### 4.3. Simulation control and scene preservation

We evaluate whether the requested event can be realized while retaining the surrounding city and its camera motion. SWM2 balances event realization with scene and motion preservation. Simulation success rises from 31.8% (SWM1) to 83.3% (SWM2 with both the caption and draft). Wan- Edit better preserves the scene but rarely realizes events,

## (a)

## (b)

## (c)

100

## (d)

**Simulation caption:** { **"subjects":** \[ { **"description":** "A tall roadside tree", ...

![Figure 6](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-06.png)

*Figure 6. **Simulation benchmark and ablation.** Comparisons with (a) open-source and (b) proprietary baselines on simulation criteria. Higher normalized scores are better, with axis ranges in Sec. E. (c) Simulation success against DINO similarity with/without the simulation caption (C) and draft (D). (d) Qualitative example from the simulation benchmark: a typhoon uproots a roadside tree. Drafts provide the event’s spatial realization, while the video world model generates its temporal evolution (*e.g*., a tree falling) guided by the caption.*

*Table 3. **World model ablations on the aerial benchmark.** Each row changes one component (Comp.) of the full model. *Canon-* *ical coord.* replaces joint geometry warping (Sec. 3.3.2) with the canonical-coordinate warping of Lyra 2.0 \[69\], *joint camera norm.* is the shared street and aerial camera normalization (Eqn. 4), and *motion-view decouple.* samples camera paths and viewing directions independently in the training data (Fig. 3c).*

FID ↓ FVD ↓ Img.Q. ↑ CamErr ↓ PSNR ↑ LPIPS ↓ DINO ↑ Comp. Variant

**Full** **64.30** **312.0** **0.456** **0.606** 0.749 0.1576 13.27

**0.1393** RoPE w/o GPS-band RoPE 72.90 340.0 0.731 13.39 0.469 0.596

12.44 0.507 0.565 w/ canonical coord. \[69\] 95.26 537.9 0.691 0.1537 Warping **0.750** w/o joint geometry 68.55 349.2 0.1740 13.45 0.463 0.601 Camera w/o joint camera norm. 103.44 632.2 0.736 0.2416 12.26 0.525 0.545 **13.48** Data w/o motion-view decouple. 69.22 418.8 0.744 0.1890 0.458 0.601

showing why preservation alone cannot measure simulation quality. All proprietary baselines largely follow the described event but show weaker motion continuity and viewpoint drift. We attribute this partly to the conditioning mismatch: map references span different capture times, whereas these models may expect temporally coherent inputs. SWM2 is robust to cross-temporal reference variation.

### 4.4. Ablation study and analysis

*Draft and caption ablation.* Figure 6c separates the two conditions constructed by the agent. For both SWM1 and SWM2, either input raises success from near zero, and their combination achieves the highest success. Without either, the model best preserves the original scene but does not simulate the requested change. Adding the draft or caption therefore trades some semantic preservation for event realization; SWM2 achieves higher success or preservation than SWM1 in each matched condition.

*World model.* We isolate the conditioning and data choices on the aerial benchmark, training each variant for 2K iterations under matched settings. In Tab. 3, joint camera normalization improves both FVD and camera error, which increase from 312.0 to 632.2 and from 0.1576 to 0.2416 when it is removed. Removing joint geometry warping or motionview decoupling also worsens FVD and camera error, while

![Figure 7](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-07.png)

*Figure 7. **Early convergence.** (a) FVD and (b) PSNR on interpolated aerial training clips, with and without warping. Error bars in (b): 95% confidence intervals over 256 evaluation clips.*

*Table 4. **Geometry-conditioned interpolator ablations.** Warp. and Cam. condition on depth-warped keyframes and camera poses, and GPS spaces keyframes by GPS distance instead of uniformly in time, tested only on aerial data (–).*

Conditioning Waymo Map Street Map Aerial

PSNR ↑ SSIM ↑ LPIPS ↓ PSNR ↑ SSIM ↑ LPIPS ↓ PSNR ↑ SSIM ↑ LPIPS ↓ Warp. Cam. GPS

![Equation 2](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-02.png)

**25.45** **0.770** **0.142** **21.88** **0.647** **0.109** **17.81** **0.491** **0.287**

![Equation 3](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-03.png)

24.34 0.727 0.161 20.57 0.582 0.141 17.48 0.484 0.304 24.26 0.724 0.163 20.56 0.579 0.139 16.83 0.477 0.334 – – – – – – 17.72 0.490 0.296

GPS-band RoPE improves FVD and perceptual fidelity.

*Early convergence.* We compare early convergence on shared map aerial data, measuring FVD and PSNR against interpolated training clips (Fig. 7). SWM2 converges faster and is less sensitive to removing warping. Without warping, SWM1 exhibits poor camera adherence, whereas SWM2 faithfully follows aerial turns (qualitative comparisons in Sec. F). Warping appears to offer limited gains for SWM2 in this small-data, short-chunk setting, but remains critical on held-out long trajectories (Tab. 3 and Sec. F).

*Geometry-conditioned interpolation.* We ablate camera and warping conditions by initializing all interpolator variants from Cosmos3-Nano and training under matched settings. Full geometric conditioning achieves the best PSNR, SSIM, and LPIPS across Waymo, street-level, and aerial keyframe sets (Tab. 4). GPS-based keyframe placement fur-

ther improves aerial fidelity over uniform temporal spacing. This ablation is restricted to aerial data, as street-level keyframes are already nearly uniformly spaced.

## 5. Conclusion

SWM2 integrates an end-to-end agentic workflow, multi-modal RAG, and a multi-scale video world model to simulate real cities from ground to sky. It provides a promising basis for dynamic digital twins and synthetic data generation for downstream tasks. Future work would improve scenario fidelity through RL under scarce simulation videos.

## LLM Usage Statement

We used Claude (Anthropic) through Claude Code to draft and edit text in the abstract, method, experiments, captions, and supplement, and to check LATEX formatting and notation. We also used Codex (OpenAI) to revise the draft and edit figures. The authors reviewed all generated text, verified all numbers and citations, and take full responsibility for the paper. As part of the proposed method, an LLM policy plans the simulation, VLMs verify drafts and write training captions, and the simulation benchmark uses VLMbased scoring \[41, 78\] (Secs. 3.2, 3.3.1 and 4.3).

## Acknowledgments

We would like to sincerely thank everyone at NAVER AI Lab and NAVER LABS who contributed their time, expertise, and feedback throughout this work. We are grateful to Junyoung Seo and Sangdoo Yun for early-stage discussions and to Geonmo Gu for setting up the infrastructure. We also thank Jongchae Na, Hye Kyung Byun, and Byoung- Suk Ji for their guidance on the use of map data and metadata. Their support and collaboration are greatly appreciated. This work was supported by the Institute of Information & communications Technology Planning & Evaluation (IITP) grant funded by the Korean government(MSIT) (No. RS-2024-00457882, National AI Research Lab Project).

## References

\[1\] Niket Agarwal, Arslan Ali, Maciej Bala, Yogesh Balaji, Erik Barker, Tiffany Cai, Prithvijit Chattopadhyay, Yongxin Chen, Yin Cui, Yifan Ding, et al. Cosmos world foun*arXiv preprint* dation model platform for physical ai. *arXiv:2501.03575*, 2025. 2

\[2\] Niket Agarwal, Arslan Ali, Jon Allen, Martin Antolini, Adeline Aubame, Alisson Azzolini, Junjie Bai, Maciej Bala, Yogesh Balaji, Josh Bapst, et al. Cosmos 3: Om*arXiv preprint* nimodal world models for physical ai. *arXiv:2606.02800*, 2026. 2, 3, 5, 6, 16, 20, 22, 24, 28, 29, 34

\[3\] Anis Ahmad, Jon Allen, Malik Aqeel Anwar, Jesse Archer, Maciej Bala, Piotr Barejko, Aarti Basant, Dan Blick, Taras Bolzhelarskyi, Henry Che, et al. Interactive world

*arXiv preprint* simulation with cosmos for physical ai. *arXiv:2611.06627*, 2026. 25 \[4\] Hassan Abu Alhaija, Jose Alvarez, Maciej Bala, Tiffany Cai, Tianshi Cao, Liz Cha, Joshua Chen, Mike Chen, Francesco Ferroni, Sanja Fidler, et al. Cosmos-transfer1: Conditional world generation with adaptive multimodal control. *arXiv preprint arXiv:2503.14492*, 2025. 3, 34 \[5\] Arslan Ali, Junjie Bai, Maciej Bala, Yogesh Balaji, Aaron Blakeman, Tiffany Cai, Jiaxin Cao, Tianshi Cao, Elizabeth Cha, Yu-Wei Chao, et al. World simulation with *arXiv preprint* video foundation models for physical ai. *arXiv:2511.00062*, 2025. 28, 29 \[6\] Alibaba Cloud. HappyHorse video editing API reference. `https://www.alibabacloud.com/help/` `en/model-studio/happyhorse-video-edit-` api-reference, 2026. 7, 26, 28 \[7\] Anthropic. Claude Opus 5.5. `https://anthropic.` `com/news/claude-opus-5-5`, 2026. 6, 25 \[8\] Philip J. Ball, Jakob Bauer, Frank Belletti, Bethanie Brownfield, Ariel Ephrat, Shlomi Fruchter, Agrim Gupta, Kristian Holsheimer, Aleksander Holynski, Jiri Hron, et al. https: Genie 3: A new frontier for world models. //deepmind.google/blog/genie-3-a-new-frontier-for-world-models/, 2025. Blog post. 3, 34 \[9\] Hritik Bansal, Clark Peng, Yonatan Bitton, Roman Goldenberg, Aditya Grover, and Kai-Wei Chang. VideoPhy-2: A challenging action-centric physical commonsense eval- In *International Conference* uation in video generation. *on Learning Representations*, pages 118456–118470, 2026. 15, 16

\[10\] Jake Bruce, Michael D Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, et al. In *ICML*, Genie: Generative interactive environments. 2024. 34

\[11\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoub-

hik Debnath, Ronghang Hu, Didac Suris Coll-Vinent, Chaitanya Ryali, Kalyan Vasudev Alwala, Haitham Khedr, Andrew Huang, et al. SAM 3: Segment anything with concepts. In *International Conference on Learning Represen-* *tations*, pages 138846–138923, 2026. 14 https : / / cesium . com /

\[12\] Cesium. CesiumJS. `platform/cesiumjs/`, 2026. Accessed: 2026-11-23.

\[13\] Junyi Chen, Haoyi Zhu, Xianglong He, Yifan Wang, Jianjun Zhou, Wenzheng Chang, Yang Zhou, Zizun Li, Zhoujie Fu, Jiangmiao Pang, et al. DeepVerse: 4D autoregres*arXiv preprint* sive video generation as a world model. *arXiv:2506.01103*, 2025. 7, 27

\[14\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code world *arXiv preprint* model: Coding agent as world brain. *arXiv:2608.25927*, 2026. 3, 34

\[15\] Jiawei Chi, Shangchen Miao, Zhiyuan Shi, Kailu Wu, Hanyang Wang, Weiliang Chen, Qiyu Dai, Chengyang Li, Jinshan Ren, Jun Gao, et al. AgentGarten: Code worlds for evolving agents. *arXiv preprint arXiv:2610.12374*, 2026. 3, 34

\[16\] Seokju Cho, Ryo Hachiuma, Abhishek Badki, Hang Su, Byung-Kwan Lee, Chan Hee Song, Sifei Liu, Subhashree Radhakrishnan, Seungryong Kim, Yu-Chiang Frank Wang, et al. Spatialclaw: Rethinking action interface for agentic spatial reasoning. *arXiv preprint arXiv:2606.13673*, 2026. 14

\[17\] Gene Chou, Charles Herrmann, Kyle Genova, Boyang Deng, Songyou Peng, Bharath Hariharan, Jason Y. Zhang, Noah Snavely, and Philipp Henzler. CityRAG: Stepping into a city via spatially-grounded video generation. *arXiv* *preprint arXiv:2604.19741*, 2026. 3, 34

\[18\] Yixiang Dai, Fan Jiang, Chiyu Wang, Mu Xu, and Yonggang Qi. FantasyWorld: Geometry-consistent world modeling via unified video and 3D prediction. In *ICLR*, 2026. 7, 27

\[19\] Boyang Deng, Richard Tucker, Zhengqi Li, Leonidas Guibas, Noah Snavely, and Gordon Wetzstein. Streetscapes: Large-scale consistent street view gen- In *ACM* eration using autoregressive video diffusion. *SIGGRAPH Conference Papers*, 2024. 3, 34

\[20\] Alexey Dosovitskiy, German Ros, Felipe Codevilla, Antonio Lopez, and Vladlen Koltun. Carla: An open urban driving simulator. In *Conference on robot learning*, pages 1–16. PMLR, 2017. 19

\[21\] European Space Agency. Copernicus Global Digital El`https://doi.org/10.5069/` evation Model. G9028PQB, 2024. Distributed by OpenTopography. Accessed: 2026-11-23. 15

\[22\] Gunnar Farneb ̈ack. Two-frame motion estimation based on polynomial expansion. In *Scandinavian conference on Im-* *age analysis*, pages 363–370. Springer, 2003. 24

\[23\] Shenyuan Gao, Jiazhi Yang, Li Chen, Kashyap Chitta, Yihang Qiu, Andreas Geiger, Jun Zhang, and Hongyang Li. Vista: A generalizable driving world model with high fidelity and versatile controllability. In *NeurIPS*, 2024. 3, 34

\[24\] Jakob Geyer, Yohannes Kassahun, Mentar Mahmudi, Xavier Ricou, Rupesh Durgesh, Andrew S. Chung, Lorenz Hauswald, Viet Hoang Pham, Maximilian M ̈uhlegg, Sebastian Dorn, et al. A2D2: Audi autonomous driving dataset. *arXiv preprint arXiv:2004.06320*, 2020. 5, 19

\[25\] Michal Geyer, Omer Bar-Tal, Shai Bagon, and Tali Dekel. TokenFlow: Consistent diffusion features for consistent video editing. In *ICLR*, 2024. 3, 34

\[26\] Google DeepMind. Gemini 3 Pro Image - model card. `https://deepmind.google/models/model-` `cards/gemini-3-pro-image/`, 2025. Model card. 4, 15, 25

\[27\] Google DeepMind. Gemini 4 Argon model card, 2026. 16

\[28\] Yuwei Guo, Ceyuan Yang, Hao He, Yang Zhao, Meng Wei, Zhenheng Yang, Weilin Huang, and Dahua Lin. End-to-end training for autoregressive video diffusion via self-resampling. *arXiv preprint arXiv:2512.15702*, 2025. 6, 24

\[29\] David Ha and J ̈urgen Schmidhuber. World models. *arXiv* *preprint arXiv:1803.10122*, 2018. 2

\[30\] Hao He, Yinghao Xu, Yuwei Guo, Gordon Wetzstein, Bo Dai, Hongsheng Li, and Ceyuan Yang. CameraCtrl: En-

abling camera control for video diffusion models. In *ICLR*, 2025. 2, 34

\[31\] Xianglong He, Chunli Peng, Zexiang Liu, Boyang Wang, Yifan Zhang, Qi Cui, Fei Kang, Biao Jiang, Mengyin An, Yangyang Ren, et al. Matrix-Game 2.0: An open-source, *arXiv* real-time, and streaming interactive world model. *preprint arXiv:2508.13009*, 2025. 34

\[32\] Martin Heusel, Hubert Ramsauer, Thomas Unterthiner, Bernhard Nessler, and Sepp Hochreiter. GANs trained by a two time-scale update rule converge to a local Nash equilibrium. In *NeurIPS*, 2017. 6

\[33\] Helmuth Horvath and Kenneth E Noll. The relationship between atmospheric light scattering coefficient and visibility. *Atmospheric Environment (1967)*, 3(5):543–550, 1969. 15

\[34\] Anthony Hu, Lloyd Russell, Hudson Yeo, Zak Murez, George Fedoseev, Alex Kendall, Jamie Shotton, and Gianluca Corrado. GAIA-1: A generative world model for autonomous driving. *arXiv preprint arXiv:2309.17080*, 2023. 3, 34

\[35\] Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self forcing: Bridging the train-test gap in autoregressive video diffusion. In *NeurIPS*, 2025. 4, 6, 25

\[36\] Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, et al. VBench: Comprehensive benchmark suite for video generative models. In *CVPR*, 2024. 6, 24

\[37\] Zheng-Hui Huang, Guixu Lin, Jiacheng Lin, Yi-Chuan Huang, Ruihan Yu, Muyao Niu, Siqi Yang, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, et al. Programmable world model. *arXiv preprint arXiv:2609.10540*, 2026. 3,

\[38\] Hans Isra ̈el and Fritz Kasten. Koschmieders theorie der horizontalen sichtweite. In *Die Sichtweite im Nebel und die* *M¨oglichkeiten ihrer k¨unstlichen Beeinflussung*, pages 7–10. Springer, 1959. 15

\[39\] Nikita Karaev, Yuri Makarov, Jianyuan Wang, Natalia Neverova, Andrea Vedaldi, and Christian Rupprecht. Co- Tracker3: Simpler and better point tracking by pseudolabelling real videos. In *ICCV*, 2025. 6, 25

\[40\] Bernhard Kerbl, Georgios Kopanas, Thomas Leimk ̈uhler, and George Drettakis. 3D gaussian splatting for real-time radiance field rendering. *ACM Trans. Graph.*, 42(4):1–14, 2023. 18

\[41\] Suhyeon Lee, Zhengang Li, Soo Ye Kim, Peihao Zhu, Jong Chul Ye, Chun-Hao Paul Huang, Duygu Ceylan, Yan Kang, and Hyeonho Jeong. MoviEdit: Longform multi-shot video editing made easy. *arXiv preprint* *arXiv:2611.02737*, 2026. 6, 9, 25

\[42\] Minghan Li, Chenxi Xie, Yichen Wu, Lei Zhang, and Mengyu Wang. Five: A fine-grained video editing benchmark for evaluating emerging diffusion and rectified flow models. *arXiv preprint arXiv:2503.13684*, 2025. 28

\[43\] Runjia Li, Philip Torr, Andrea Vedaldi, and Tomas Jakab. VMem: Consistent interactive video scene generation with surfel-indexed view memory. In *ICCV*, 2025. 25, 34

\[44\] Yixuan Li, Lihan Jiang, Linning Xu, Yuanbo Xiangli, Zhenzhi Wang, Dahua Lin, and Bo Dai. Matrixcity: A largescale city dataset for city-scale neural rendering and be- In *2023 IEEE/CVF International Conference on* yond. *Computer Vision (ICCV)*, pages 3182–3192. IEEE, 2023. 28, 33

\[45\] Yiming Li, Zhiheng Li, Nuo Chen, Moonjun Gong, Zonglin Lyu, Zehong Wang, Peili Jiang, and Chen Feng. Multiagent multitraversal multimodal self-driving: Open mars dataset. In *2024 IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 22041–22051. IEEE, 2024. 25

\[46\] Zuoyue Li, Zhenqiang Li, Zhaopeng Cui, Marc Pollefeys, and Martin R. Oswald. Sat2Scene: 3D urban scene generation from satellite images with diffusion. In *CVPR*, 2024. 34

\[47\] Zhen Li, Chuanhao Li, Xiaofeng Mao, Shaoheng Lin, Ming Li, Shitian Zhao, Zhaopan Xu, Xinyue Li, Yukang Feng, Jianwen Sun, et al. Sekai: A video dataset towards world exploration. In *NeurIPS*, 2025. 5, 19

\[48\] Xinyao Liao, Xianfang Zeng, Zhu Liang, Zhoujie Fu, Qianxun Xu, Jiachi Liu, Gang Yu, and Guosheng Lin. Pre-cise editing and flexible referencing for interactable worlds. *arXiv preprint arXiv:2609.34470*, 2026. 3, 34

\[49\] Haotong Lin, Sili Chen, Jun Hao Liew, Donny Y. Chen, Zhenyu Li, Yang Zhao, Sida Peng, Hengkai Guo, Xiaowei Zhou, Guang Shi, et al. Depth Anything 3: Recovering the visual space from any views. In *ICLR*, 2026. 1, 6, 14, 19, 23

\[50\] Lu Ling, Yichen Sheng, Zhi Tu, Wentian Zhao, Cheng Xin, Kun Wan, Lantao Yu, Qianyu Guo, Zixun Yu, Yawen Lu, et al. DL3DV-10K: A large-scale scene dataset for deep learning-based 3D vision. In *CVPR*, 2024. 5, 19

\[51\] Zhuoyang Liu, Dantong Niu, Botong Zhang, Boning Shao, Jing Wang, Ruijie Zheng, Yuvan Sharma, Runyu Lu, Jiaming Liu, Renrui Zhang, et al. Agentic world action mod-

els. *arXiv preprint arXiv:2610.30136*, 2026. 34

\[52\] Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. In *ICLR*, 2019. 6, 24

\[53\] David G Lowe. Distinctive image features from scaleinvariant keypoints. *International journal of computer vi-* *sion*, 60(2):91–110, 2004. 15, 25

\[54\] Luma AI. Luma introduces Ray3.2 model & API: Comhttps: plete creative control for video generation. //lumalabs.ai/news/introducing-ray-3-2, 2026. Blog post. 7, 26, 28

\[55\] Xiaofeng Mao, Zhen Li, Chuanhao Li, Xiaojie Xu, Kaining Ying, and Kaipeng Zhang. Yume1.5: A text-controlled interactive world generation model. In *CVPR*, 2026. 7, 27,

\[56\] Ministry of Land, Infrastructure and Transport. GIS Building Integrated Information. `https://www.data.go.` `kr/data/15083092/fileData.do`, 2026. Korea Public Data Portal. Accessed: 2026-11-23. 15

\[57\] Ministry of Land, Infrastructure and Transport. V-World: `https://www.` Spatial information open platform. vworld.kr, 2026. Dataset. 6, 17

\[58\] Anish Mittal, Rajiv Soundararajan, and Alan C Bovik. Making a “completely blind” image quality analyzer. *IEEE* *Signal processing letters*, 20(3):209–212, 2012. 25

\[59\] Anish Nangia. Gemini Omni 1.2 Flash: Fast and `https://blog.` cost-effective with longer clips. google / innovation - and - ai / technology / developers - tools / introducing - gemini - omni-1-2-flash/, 2026. Blog post. 7, 26, 28

\[60\] OpenStreetMap contributors. Planet dump rehttps : trieved from https://planet.osm.org . //www.openstreetmap.org, 2017. 15

\[61\] Maxime Oquab, Timoth ́ee Darcet, Th ́eo Moutakanni, Huy V. Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, et al. DINOv2: Learning robust visual features without supervision. *TMLR*, 2024. 5, 6, 19, 25

\[62\] William Peebles and Saining Xie. Scalable diffusion models with transformers. In *ICCV*, 2023. 3

\[63\] Qwen Team. Qwen-Image-2.1: Compact, efficient, and `https://qwen.ai/blog?` unified image creation. id=qwen-image-2.1, 2026. Blog post. 4, 15, 25

\[64\] Xuanchi Ren, Tianchang Shen, Jiahui Huang, Huan Ling, Yifan Lu, Merlin Nimier-David, Thomas M ̈uller, Alexander Keller, Sanja Fidler, and Jun Gao. GEN3C: 3D-informed world-consistent video generation with precise camera control. In *CVPR*, 2025. 2, 34

\[65\] Robbyant Team, Zelin Gao, Qiuyu Wang, Yanhong Zeng, Jiapeng Zhu, Ka Leong Cheng, Yixuan Li, Hanlin Wang, Yinghao Xu, Shuailei Ma, et al. Advancing open-source world models. *arXiv preprint arXiv:2601.20540*, 2026. 7,

\[66\] Lloyd Russell, Anthony Hu, Lorenzo Bertoni, George Fedoseev, Jamie Shotton, Elahe Arani, and Gianluca Corrado. GAIA-2: A controllable multi-view generative *arXiv preprint* world model for autonomous driving. *arXiv:2503.20523*, 2025. 34

\[67\] Junyoung Seo, Hyunwook Choi, Minkyung Kwon, Jinhyeok Choi, Siyoon Jin, Gayoung Lee, Junho Kim, Joung- Bin Lee, Geonmo Gu, Dongyoon Han, et al. Grounding world simulation models in a real-world metropolis. In *ECCV*, 2026. 2, 3, 4, 6, 7, 23, 25, 27, 28, 29, 34

\[68\] Seoul Tourism Organization. Visit Seoul API. https: //api.visitseoul.net/main/home?lang=en, 2025. Accessed: 2026-11-23. 15

\[69\] Tianchang Shen, Sherwin Bahmani, Kai He, Sangeetha Grama Srinivasan, Tianshi Cao, Jiawei Ren, Ruilong Li, Zian Wang, Nicholas Sharp, Zan Gojcic, et al. Lyra 2.0: Explorable generative 3d worlds. *arXiv preprint* *arXiv:2604.13036*, 2026. 2, 7, 8, 26, 27, 28, 34

\[70\] Ken Shoemake. Animating rotation with quaternion curves. In *Proceedings of the 12th annual conference on Computer* *graphics and interactive techniques*, pages 245–254, 1985.

\[71\] Vincent Sitzmann, Semon Rezchikov, Bill Freeman, Josh Tenenbaum, and Fredo Durand. Light field networks: Neural scene representations with single-evaluation rendering. In *NeurIPS*, 2021. 34

\[72\] Small Enterprise and Market Service. Commercial District `https://www.data.go.kr/data/` Information. `15083033/fileData.do`, 2026. Korea Public Data Portal. Accessed: 2026-11-23. 15

\[73\] Yang Song, Prafulla Dhariwal, Mark Chen, and Ilya Sutskever. Consistency models. In *ICML*, 2023. 6, 25

\[74\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. RoFormer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 2024. 6, 22

\[75\] Pei Sun, Henrik Kretzschmar, Xerxes Dotiwalla, Aurelien Chouard, Vijaysai Patnaik, Paul Tsui, James Guo, Yin Zhou, Yuning Chai, Benjamin Caine, et al. Scalability in perception for autonomous driving: Waymo Open Dataset. In *CVPR*, 2020. 5, 19

\[76\] AlayaWorld Team, Kaipeng Zhang, Chuanhao Li, Yifan Zhan, Yongtao Ge, Yuanyang Yin, Jiaming Tan, Kang He, Liaoyuan Fan, Ruicong Liu, et al. Alayaworld: Long-horizon and playable video world generation. *arXiv* *preprint arXiv:2607.06291*, 2026. 7, 26, 27, 28

\[77\] DecartAI Team. Lucy edit: Open-weight text-guided video editing, 2025. 28

\[78\] Gemma Team, Sherif El Abd, Vaibhav Aggarwal, Robin Algayres, Alek Andreev, Olivier Bachem, Ian Ballantyne, Cormac Brick, Victor C ̆arbune, Michelle Casbon, *arXiv preprint* et al. Gemma 4 technical report. *arXiv:2607.02770*, 2026. 5, 6, 9, 16, 24, 25, 26

\[79\] Shinji Umeyama. Least-squares estimation of transformation parameters between two point patterns. *IEEE TPAMI*, 1991. 6, 23

\[80\] Thomas Unterthiner, Sjoerd van Steenkiste, Karol Kurach, Raphael Marinier, Marcin Michalski, and Sylvain Gelly. Towards accurate generative models of video: A new metric & challenges. *arXiv preprint arXiv:1812.01717*, 2018. 6

\[81\] Hanyang Wang, Yimo Cai, Weiliang Chen, Jiawei Chi,

Haowen Sun, Qiyu Dai, Yi-Hsin Hung, Xingzhuo Guo, Jinshan Ren, Runmao Yao, et al. Code as worlds: Agentic discovery of executable world representations for physical reasoning. *arXiv preprint arXiv:2608.27549*, 2026. 34

\[82\] Shengyuan Wang, Zhiheng Zheng, Yu Shang, Lixuan He, Yangcheng Yu, Fan Hangyu, Jie Feng, Qingmin Liao, and Yong Li. UrbanWorld2.0: A multimodal agentic framework for reality-aligned 3D world generation at city-scale. In *ACM MM*, 2026. 34

\[83\] Zhouxia Wang, Ziyang Yuan, Xintao Wang, Yaowei Li, Tianshui Chen, Menghan Xia, Ping Luo, and Ying Shan. MotionCtrl: A unified and flexible motion controller for video generation. In *ACM SIGGRAPH Conference Papers*, 2024. 2, 34

\[84\] Yuxi Wei, Zi Wang, Yifan Lu, Chenxin Xu, Changxing Liu, Hao Zhao, Siheng Chen, and Yanfeng Wang. Editable scene simulation for autonomous driving via collaborative LLMagents. In *CVPR*, 2024. 3, 34

\[85\] Thadd ̈aus Wiedemer, Yuxuan Li, Paul Vicol, Shixiang Shane Gu, Nick Matarese, Kevin Swersky, Been Kim, Priyank Jaini, and Robert Geirhos. Video mod-

*arXiv preprint* els are zero-shot learners and reasoners. *arXiv:2509.20328*, 2025. 3, 34

\[86\] Ronald J Williams and David Zipser. A learning algorithm for continually running fully recurrent neural networks. *Neural computation*, 1(2):270–280, 1989. 4

\[87\] Jay Zhangjie Wu, Xuanchi Ren, Tianchang Shen, Tianshi Cao, Kai He, Yifan Lu, Ruiyuan Gao, Enze Xie, Shiyi Lan, Jose M Alvarez, et al. ChronoEdit: Towards temporal reasoning for in-context image editing and world simulation. In *ICLR*, 2026. 34

\[88\] Tong Wu, Shuai Yang, Ryan Po, Yinghao Xu, Ziwei Liu, Dahua Lin, and Gordon Wetzstein. Video world models with long-term spatial memory. In *NeurIPS*, 2025. 34

\[89\] Ze Yang, Yun Chen, Jingkang Wang, Sivabalan Manivasagam, Wei-Chiu Ma, Anqi Joyce Yang, and Raquel Urtasun. UniSim: A neural closed-loop sensor simulator. In *CVPR*, 2023. 34

\[90\] Minghao Yin, Jiahao Lu, Wenbo Hu, Wang Zhao, Ying Shan, and Kai Han. SCoPE: Sightline-coordinate positional encoding for video diffusion transformers. *arXiv preprint* *arXiv:2606.27345*, 2026. 6, 22

\[91\] Tianwei Yin, Micha ̈el Gharbi, Richard Zhang, Eli Shechtman, Fredo Durand, William T Freeman, and Taesung Park. One-step diffusion with distribution matching distillation. In *2024 IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pages 6613–6623. IEEE, 2024. 25

\[92\] Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as memory: Scene-consistent interactive long video generation with memory retrieval. In *ACM SIGGRAPH Asia* *Conference Papers*, 2025. 34

\[93\] Wangbo Yu, Jinbo Xing, Li Yuan, Wenbo Hu, Xiaoyu Li, Zhipeng Huang, Xiangjun Gao, Tien-Tsin Wong, Ying Shan, and Yonghong Tian. ViewCrafter: Taming video diffusion models for high-fidelity novel view synthesis. *IEEE*

*TPAMI*, 2025. 34

\[94\] Shenghai Yuan, Yuanyang Yin, Zongjian Li, Xinwei Huang, Xiao Yang, and Li Yuan. Helios: Real real*arXiv preprint* time long video generation model. *arXiv:2603.04379*, 2026. 6, 24, 25

\[95\] Tianle Zeng, Yanci Wen, and Hong Zhang. CARLA-Air: Fly drones inside a CARLA world – a unified infrastructure for air-ground embodied intelligence. *arXiv preprint* *arXiv:2603.28032*, 2026. 5, 19

\[96\] Richard Zhang, Phillip Isola, Alexei A Efros, Eli Shechtman, and Oliver Wang. The unreasonable effectiveness of deep features as a perceptual metric. In *Proceedings of the* *IEEE conference on computer vision and pattern recogni-* *tion*, pages 586–595, 2018. 19

\[97\] Baining Zhao, Rongze Tang, Mingyuan Jia, Ziyou Wang, Fanhang Man, Xin Zhang, Yu Shang, Weichen Zhang, Wei Wu, Chen Gao, et al. AirScape: An aerial generative world model with motion controllability. In *ACM MM*, 2025. 34

\[98\] Min Zhao, Hongzhou Zhu, Kaiwen Zheng, Zihan Zhou, Bokai Yan, Xinyuan Li, Xiao Yang, Chongxuan Li, and Jun Zhu. Causal forcing++: Scalable few-step autoregressive

diffusion distillation for real-time interactive video generation. *arXiv preprint arXiv:2605.15141*, 2026. 6, 25 \[99\] Yanli Zhao, Andrew Gu, Rohan Varma, Liang Luo, Chien- Chin Huang, Min Xu, Less Wright, Hamid Shojanazeri, Myle Ott, Sam Shleifer, et al. Pytorch fsdp: experiences on scaling fully sharded data parallel. *arXiv preprint* *arXiv:2304.11277*, 2023. 24

\[100\] Yuyang Zhao, Yicheng Pan, Qiyuan He, Jincheng Yu, Junsong Chen, Tian Ye, Haozhe Liu, Enze Xie, and Song Han. Sana-streaming: Real-time streaming video edit*arXiv preprint* ing with hybrid diffusion transformer. *arXiv:2605.30409*, 2026. 28

\[101\] Guangcong Zheng, Teng Li, Rui Jiang, Yehao Lu, Tao Wu, and Xi Li. Cami2v: Camera-controlled image-to-video diffusion model. *arXiv preprint arXiv:2410.15957*, 2024. 25

\[102\] Haoyi Zhu, Yifan Wang, Jianjun Zhou, Wenzheng Chang, Yang Zhou, Zizun Li, Junyi Chen, Chunhua Shen, Jiangmiao Pang, and Tong He. Aether: Geometric-aware unified world modeling. In *ICCV*, 2025. 7, 27

\[103\] Haoyi Zhu, Haozhe Liu, Yuyang Zhao, Tian Ye, Junsong Chen, Jincheng Yu, Tong He, Song Han, and Enze Xie. SANA-WM: Efficient minute-scale world modeling *arXiv preprint* with hybrid linear diffusion transformer. *arXiv:2605.15178*, 2026. 7, 27, 28

**Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky**

Supplementary Material

## Contents

A**. Agentic simulation** **14** A.1. Execution and shared state . . . . . . . . . . . 14 A.2. Grounding and camera planning . . . . . . . . 14 A.3. Event plan and physical constraints . . . . . . 15 A.4. Simulation drafting . . . . . . . . . . . . . . . 15 A.5. Verification and repair . . . . . . . . . . . . . 16 A.6. Conditions for the world model . . . . . . . . 16 A.7. Ablation of the feedback loop . . . . . . . . .

## B. Datasets

B.1. Synthetic aerial and aerial-to-ground data . . .

B.2. Geometry-conditioned interpolator . . . . . .

B.3. Filtering and annotation . . . . . . . . . . . . 19

C**. Model architecture** **20** C.1. Camera convention . . . . . . . . . . . . . . . C.2. Warping . . . . . . . . . . . . . . . . . . . . . 23

## D. Training pipeline and stages

E**. Benchmarks and metrics** **25** E.1. Baseline conditioning . . . . . . . . . . . . . . 26

F**. Additional results** **27** F.1. Full agent response . . . . . . . . . . . . . . . F.2. Long-range and cross-altitude generation . . . F.3. Additional simulation examples . . . . . . . . 28 F.4. Additional qualitative comparisons. . . . . . . F.5. MatrixCity benchmark . . . . . . . . . . . . . F.6. Backbone comparison. . . . . . . . . . . . . .

G**. Additional related work** **34**

H**. Limitations and Future Work** **34**

## A. Agentic simulation

The agent turns a short request into the three conditions of

the world model: a camera trajectory, a simulation draft of

the references, and captions (Fig. 2). Different models pro-

duce them, an image editing model per reference and a cap-

tioner per window, so the main difficulty is keeping them

consistent with each other and with the real city. All con-

ditions are therefore derived from one *event plan*, grounded

in city records and explicit calculations, so every view and

caption describes the same event at the same location and

time. We describe execution (Sec. A.1), grounding and

camera planning (Sec. A.2), the event plan (Sec. A.3), draft-

ing (Sec. A.4), verification and repair (Sec. A.5), and the

resulting conditions (Sec. A.6), followed by an ablation of

the feedback loop (Sec. A.7).

**A.1. Execution and shared state**

An LLM policy runs each module by writing one short

Python cell per step that calls tools in a persistent ker-

nel \[16\], and reads the printed results and images before

the next step. Tools wrap record queries, geometric mea-

surements, physical calculations, image editing, and detec-

tion. The LLM policy decides what to measure and what

to do next, while every value it uses is computed by code.

The modules share their results through SceneState: the

task, the evidence, the route and its references, the event

plan, the drafted references with their check results, and

generations. Query understanding activates only the required mod-

ules: factual queries require evidence, exploration adds

camera planning, and simulation uses the full workflow

(Tab. 1). Downstream modules can reject unusable results

with an explicit reason, for example when no route refer-

ence shows the event site. The corresponding module then

revises its output, invalidating previous dependent results. Tool preconditions enforce dependencies and cost limits

while permitting modules to be skipped, reordered, or revis-

ited as needed. Every call and event-plan revision is logged

with its inputs, outputs, and reason, so a scenario can be

replayed and each decision traced to its evidence.

**A.2. Grounding and camera planning**

Grounding identifies the site and quantities governing the

scenario; camera planning selects a trajectory that makes

the event observable. City records guide site and route se-

lection, while references support scene measurements.

*Evidence.* The policy selects data sources and query filters

on demand and determines when sufficient evidence has

been collected. For example, “a fire next to the tallest build-

ing near the river” triggers a river lookup, a nearby building

query ranked by height, and a distance check. Each result

becomes an evidence item for downstream reasoning. Database tools query place, building, terrain, and road

records from the outset to support site and route selection

(Tab. 5). After route selection, perception tools such as

DA3 depth estimation \[49\] and SAM3 segmentation \[11\]

measure the retrieved views. For each scenario, the agent

decides whether to retrieve evidence, compute it from ex-

plicit formulas and inputs, or record an assumption.

*Camera trajectory.* The trajectory must keep the site visi-

ble and provide nearby references for every generation win-

dow. The planner validates a supplied route or searches the

street-level or aerial panorama graph using Dijkstra’s algo-

rithm, penalizing sparse coverage and large spatial gaps. It

![Figure 8](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-08.png)

Figure 8. **Ablation of the feedback loop.** (a) Preference rates (%) across simulation benchmark scenarios. Feedback improves all seven

criteria, most notably scene preservation (+27.3 percentage points). Semantic adherence and physical commonsense follow VideoPhy-

2 \[9\]. (b) Mural and tsunami examples illustrate how feedback corrects unintended geometric changes. Without feedback, the mural

extends beyond the original barrier. The surge wall requested against a tsunami also shows inconsistent geometry (red insets) without

feedback. Feedback repairs these artifacts while retaining the intended edits.

Table 5. **Example geospatial database sources.** The databases

queried by the search and query tools in our experiments. Place

search runs over one index that merges the place sources, named

buildings, panorama place labels, and peaks and river reaches ex-

tracted from the elevation model.

Category Source Information Pub.

![Equation 4](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-04.png)

VISIT SEOUL Open Attractions, parks

Places API \[68\]

![Equation 5](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-05.png)

SEMAS Commercial

District

Information \[72\]

Stores, facilities

![Equation 6](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-06.png)

Height, floors, use

Structures MOLIT GIS Building Integrated Information \[56\]

![Equation 7](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-07.png)

OpenStreetMap \[60\] Bridges, waterways

![Equation 8](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-08.png)

Terrain Copernicus DEM Elevation, slope GLO-30 \[21\]

Imagery Panorama capture Locations, connectivity – metadata

then smooths and resamples the path into camera poses.

Selected references and their registered depths and poses

(Sec. C.2) support drafting and generation. For observer

reactions, such as braking before a sinkhole, the planner ad-

justs speed while preserving the path and event location.

**A.3. Event plan and physical constraints**

A shared *event plan* defines all downstream conditions. It

records event scope (local or scene-wide), a 3D bound-

ing box in the real-world frame, onset time, and temporal

*stages*, each with a start time and simulation instruction.

References are assigned stages according to their observa-

tion times. One or two *anchor references*, where the event

is most visible, are drafted first to establish its appearance

across views. These fields also determine editing instruc-

tions, verification questions, and captions. The policy initializes the plan by scenario type, checks

it against retrieved evidence and per-reference event pre-

views, and revises it before approval. Drafting begins only

after approval, ensuring that all references follow the same

reviewed plan. Where applicable, physical models compute event tim-

ing and extent from measured inputs, such as a structure’s

fall time or a vehicle’s stopping distance. Other quantities

are explicitly recorded as assumptions. For example, for fog

with visibility V , the Koschmieder relation \[33, 38\] gives

contrast transmission \\qopname \\ relax o{exp}(-3.912\\,d/V ) at metric depth d

(Fig. 9). These estimates constrain scenario planning rather

than serve as criteria for evaluating generated videos.

**A.4. Simulation drafting**

We use Gemini 3 Pro \[26\] and Qwen-Image-2.1 \[63\] as im-

age editing models, with the following controls for consis-

tency and preservation.

*Geometric consistency.* The agent projects the 3D site

into each reference using its depth and pose to define an

occlusion-aware outline and allowed editing region. Spa-

tially extended changes, such as flood boundaries or visibil-

ity limits, use depth bands; changes to existing objects use

segmentation masks. Anchor references are drafted first.

For local events, depth-based reprojection transfers the an-

chor edit to other views as a placement guide. For planar

targets, including roofs, facades, and signs, feature-matched

homographies \[53\] verify consistent surface placement.

*Scale consistency.* An image model tends to draw a small,

distant target too large and too close. The agent therefore

edits small targets within enlarged crops around their pro-

jections, then composites the results into the original views

with feathered boundaries.

*Appearance consistency.* Scene-wide edits are generated

independently, without other drafted views as inputs, and

color-matched to the anchor. Atmospheric edits separate

sky and ground: generated sky pixels replace the original

sky, while the ground receives only a color transform de-

rived from the edit, preserving street objects.

*Temporal consistency and preservation.* References depict

stages assigned by observation time, maintaining chrono-

logical progression along the trajectory. After each edit, we

correct minor viewpoint shifts, restore source pixels outside

the allowed region with feathered boundaries, and remove

outlines or masks in the simulation guides.

*Simulation caption.* Drafts depict discrete event states, and

captions specify the intervening dynamics. For each gener-

ation window, a vision-language model describes the scene

from its references, while the event plan supplies the time-

line of stages within that window. These descriptions fol-

low the structured Cosmos 3 prompt format \[2\]. Sharing

the plan keeps captions aligned with drafts: events are men-

tioned only in windows whose references depict them, and

events visible in the first frame are described as ongoing.

**A.5. Verification and repair**

Every draft undergoes geometric, consistency, and content

checks before acceptance. Detectors evaluate viewpoint

drift, edit extent and scale, unintended copying of condi-

tioning images, and deviations from anchor placement or

tone. Gemma 4-31B \[78\] checks stage-specific content

through yes/no questions. Any failed check flags the draft.

The policy further reviews the check results and visually in-

spects every anchor and flagged draft before acceptance. The agent repairs failed drafts by adjusting editing in-

puts and regenerating the image (Fig. 8b). Depending on

the failure type, it clarifies the viewpoint, narrows the edit-

ing region, strengthens instructions, uses an enlarged crop,

or changes the guide style or conditioning image. If the

problem originates upstream, such as a site absent from all

references, the agent revises the event plan or camera plan.

Repairs are bounded by per-reference and per-scenario bud-

gets of editor calls.

**A.6. Conditions for the world model**

For each generation window, we assemble the confirmed

simulation drafts, caption (Sec. A.4), and camera parame-

ters. Generated videos are evaluated separately. Figure 9

contrasts these conditions with those of SWM1, which re-

ceives the unedited references and a plain text prompt.

**A.7. Ablation of the feedback loop**

We compare the full workflow with a single-pass variant

that edits each reference once across simulation benchmark

scenarios, while keeping the image editor, captioning rules,

video generator, and seed fixed. Gemini 4 Argon \[27\] eval-

uates each video pair in both orders. Semantic adherence

and physical commonsense follow VideoPhy-2 \[9\] to test

whether feedback makes the simulated event more faithful

and physically plausible, while other criteria test whether it

also preserves the surrounding scene, reaches the requested

event intensity, and improves visual quality, temporal con-

sistency, and overall preference. The full workflow is pre-

ferred on every criterion (Fig. 8a), with the largest margin

**(a) SWM1 condition**

captured references + text prompt

**(b) SWM2 condition**

simulation drafts + simulation caption

Drive down Jeongjo-ro toward Paldalmun Gate in **thick morning fog**, with **visibility around 50 m**.

## Text prompt (plain caption)

## Simulation caption (JSON, agent-constructed)

{

A car drives along Jeongjo-ro in the old town of

Suwon toward the Paldalmun Gate, a historic stone

gate with a two-storey wooden pavilion. **Thick fog**

**covers the whole street** and **visibility is only about**

**50 meters**, so **the buildings ahead fade into grey**.

The camera moves steadily forward.

**"background\_setting"**: "Jeongjo-ro, the main street of the

old town of Suwon ... leading straight to the Paldalmun Gate ... **A dense fog fills the street (visibility about 50** **m)**: **distant buildings fade into white**.",

**"lighting"**: {"conditions": "Overcast morning **in dense fog,**

**visibility about 50 metres**", "shadows": "No shadows"},

**"cinematography"**: {"camera\_motion": "Tracking shot,

moving forward", "camera\_angle": "Eye-level", ...},

**"segments"**: \[{"time\_range": "0:00.0-0:02.6", "description":

"The vehicle drives **slowly forward through the dense** **fog**; **the gate ahead is hidden in the white fog** and **only appears as a faint grey shape when the vehicle** **is close**."}\], ...

}

**Generated video (SWM1): Simulation failed**

**Generated video (SWM2)**

**f25**

**f95**

**f25**

**f95**

**f134**

**f198**

**f134**

**f198**

Fly over Daereungwon at sunrise on **27 Jan 2025**, assuming a **heavy snowfall** three days earlier.

## Text prompt (plain caption)

## Simulation caption (JSON, agent-constructed)

{

A drone flies forward over Gyeongju on a cold winter

morning, looking down at the Daereungwon royal

burial mounds among pine trees and the low roofs of

the old town. **Light snow remains on the mounds**

**and shaded fields**, and **a low sun shines from the**

**upper left with long shadows**.

**"subjects"**: \["Daereungwon royal tumuli", "dense pine

forest", "hanok-roofed old town", ...\],

**"background\_setting"**: "Gyeongju basin on a clear, cold

winter morning **three days after a heavy snowfall**, with **patchy snow**, wet roads, leafless trees, and light morning haze",

**"lighting"**: {"direction": "**low sun fixed in the upper left**,

providing golden backlight", "shadows": "**long blue** **shadows stretching toward the camera**"},

**"cinematography"**: {"camera\_motion": "steady forward

flight heading south-southeast", ...},

**"actions"**: \[{"time": "0:00.0-0:02.4", "description": "The

camera glides steadily forward; the prominent,

**snow-dusted Daereungwon royal tumuli** in the center

of the frame gradually slide downwards toward the

![Figure 9](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-09.png)

Figure 9. **Simulation conditions of SWM1 and SWM2.** Along

the same camera trajectory, (a) SWM1 receives the captured ref-

erences and a text prompt, and (b) SWM2 receives simulation

drafts and a structured caption written by the agent. Captions

of the first window are shown with key conditions in bold. For

fog with visibility V =50 m, each reference keeps the fraction

exp(−3.912 d/V ) of its contrast at metric depth d (Sec. A.3),

so the gate stays hidden until the vehicle is close. Assuming a

heavy snowfall on 24 Jan 2025, the agent computes the solar ex-

posure of the tumulus slopes over the following three days; north-

facing slopes receive about 0.2 times that of flat ground, guiding

the residual-snow placement. The agent also chooses the morning

hour at which the low sun falls inside the view.

in scene preservation, as the verification stage catches dis-

torted structures before video generation (Fig. 8b).

## B. Datasets

Figure 11 shows examples of the street, aerial, and aerial-

to-ground training data. Retrieved aerial references can lie

![Figure 10](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-10.png)

Figure 10. **Aerial reference geometry.** (a) Retrieved image ref-

erences and the requested flight path; R5 is the virtual lookahead

anchor. (b) Generated frames and their nearest image references

in the corresponding generation window. Distances indicate hori-

zontal camera separation.

away from the generated views, requiring novel-view syn-

thesis along the camera trajectory (Fig. 10).

**B.1. Synthetic aerial and aerial-to-ground data**

To supplement sparse aerial photographs with a wider range

of motion and altitude, we combine simulator renderings

with reconstructions of real urban environments (Fig. 3).

The city-scale meshes are based on public 3D data from

the Seoul Metropolitan Government \[57\], provided by a lo-

cal map service provider with permission for research pur-

poses.1 Site-scale meshes and Gaussian-splatting recon-

structions provide additional local coverage; the latter are

built from dedicated image captures.2We describe aerial

and aerial-to-ground trajectory construction below, identi-

fying the rendering sources by the names in Fig. 3.

**B.1.1** **Aerial trajectories**

*City-Mesh.* We render city-scale meshes with Ce-

siumJS \[12\] to generate aerial flights and aerial-to-ground

descents. To match the real aerial training data, trajectories

1`https://www.naverlabs.com/en/blogDetail?seq=`

2`https://www.naverlabs.com/en/blogDetail?seq=`

34089

fly at 300 m, the altitude of the real high-resolution captures

over Seoul, with a horizontal FOV of 110◦and a base pitch

of −22◦; each clip has 85 frames at 16 fps and 1024 × 576.

The per-frame pitch varies within \[−45◦, −5◦\], and the

viewing direction is controlled independently of the

direction of travel.

*Flight motion.* To cover the varied motion users request in

simulation, trajectories go beyond the straight, constant-

speed flights of real surveys. Each composes primitives

along four independent axes: path shape (straight, S-curve,

lane change, U-turn, spiral), speed (constant, brake, stop-

and-go, accelerate, decelerate), gaze (aligned, yaw offset,

yaw sweep, yaw wobble, pitch nod, gaze lock), and altitude

(hold, climb, descend, bob). Of the 5,000 clips, about 2,000

vary a single axis and 3,000 combine two or three.

*City-Mesh references.* To keep the retrieval setting of

SWM1, reference positions are taken from real aerial cap-

tures within 1.2 km of the trajectory, and the reference im-

ages are rendered from the mesh at those positions so that

they match the synthetic target frames (real clips use the real

photographs). As in SWM1, the four references surround

the trajectory: *backward* (the first frame), *ahead* along the

direction of travel, and one on each side.

*Site-GS aerial flights.* Site-GS also provides low-altitude

flights with straight paths and single turns (Tab. 6). Its re-

construction and reference-bank construction are described

below together with its altitude-transition clips.

**B.1.2** **Aerial-to-ground trajectories**

*City-Mesh and Site-Mesh.* From City-Mesh, we render

5,000 aerial-to-ground clips over Seoul with 4,624 distinct

landing sites. Each path descends from 300 m above ground

(or the lower local capture altitude) to the 2.5 m street-view

camera height and lands at a real street-view panorama posi-

tion. To avoid buildings, the camera flies freely only above

120 m and follows road centerlines below. The horizontal

distance d between start and landing sets the descent, from

a shallow glide (∼31◦) at d = 500 m to a steep dive (∼80◦)

at d = 50 m; we sample d from 50 to 500 m in steps of 50 m,

with 500 clips per value. Site-Mesh supplements city-scale coverage with higher-

quality street-level meshes of five urban areas. We render

415 aerial-to-ground clips from these meshes with the same

descent, height-dependent camera settings, and references.

*Bridging the two domains.* Street-level footage has a hori-

zontal FOV of 82.1◦and moves 0.3 m per frame, whereas

aerial footage has 110◦and 7.06 m, a roughly 23-fold differ-

ence in camera speed. We therefore set the camera speed,

the intrinsics K, and the base pitch (−22◦→0◦) as de-

terministic functions of the height above ground, ensur-

ing smooth aerial-to-ground transitions and shared intrin-

sics and base pitch at equal heights.

## Street

## Map Street

![Figure 11](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-11.png)

Figure 11. **Dataset examples.** Three frames from each of two clips per source, grouped by domain: street (Map Street, CARLA, Waymo),

aerial-to-ground (CARLA-AIR, City-Mesh, Site-GS, Site-Mesh), and aerial (Map Aerial with forward and tilting views, City-Mesh).

*City-Mesh gaze.* Each clip starts at a standard aerial view

and ends at a street-level view along the road. In be-

tween, the pitch moves smoothly to a target ϕ, holds it

until 40 m above ground, and returns to 0◦at landing; for

70% of the 2,000 base clips ϕ ∈\[−65◦, −40◦\], and other-

wise ϕ ∈\[−40◦, −22◦\]. The other 3,000 clips (60%) add

look-around motion, namely yaw sweeps of 15–40◦, pitch

sweeps of 10–25◦, downward glances to \[−78◦, −55◦\], or

their combinations, faded out at both endpoints; trajectories

rotating more than 8◦per frame are rejected.

*Aerial-to-ground references.* Each clip has eight references

rendered from the mesh at real capture positions: four aerial

references selected as above, and four street views at the

panorama positions nearest to the start, the midpoint, the

landing point, and a point 50 m beyond it along the road. As

at deployment, no references exist at intermediate altitudes,

so the model must generate the transition from the aerial

and street-level references alone.

*Site-GS.* We render 3D Gaussian Splatting \[40\] reconstruc-

tions of ten urban sites in Korea, built from oblique drone

images, supplemented with street-view images where avail-

able. The clips cover a variety of camera motions, from

descents and ascents to low-altitude flights and landings

(Tab. 6). Because the reconstructions are built mainly from

drone views, their quality drops near the ground and in ar-

eas that the drone images cover poorly. We check low-

altitude renderings against higher-altitude views and assess

ground-level renderings against nearby street-view images

using LPIPS \[96\]. Landing clips use the site with street-

view coverage and terminate at its capture poses.

*Site-GS reference banks.* The banks are rendered once per

site, independently of any trajectory. Each point of a drone-

view bank holds one nadir view and four oblique views

tilted by 45◦toward the cardinal directions (Fig. 13a). Site-

GS places them on a 50 m grid, 50 m below the local altitude

of the drone images (136 to 264 m above ground). For the

street-view bank, Site-GS uses the street-view images near

its landing points.

*Site-GS reference selection.* For each target frame, we keep

the five drone views with the highest score IoU/(1 + d/σ).

IoU is computed between the ground cells visible in the

frame and in the view, with 4 m cells; d is the distance be-

tween the two cameras, and σ = 100 m. The street-view

images are not scored. Each landing clip receives nearby

street-view images and ends at a reference pose.

*CARLA-AIR \[95\].* We fly a free camera through the

Town10HD map of the CARLA simulator \[20\]. We select

100 ground routes from lane waypoints, approach headings,

and branch choices, keeping routes that do not collide with

buildings and overlap little with each other. Along each

route, the camera flies over the town, descends to the road,

and then follows a vehicle route along the driving lanes of

the map. Each route is rendered with the camera pitches

and yaw offsets in Tab. 6, and 23 of the routes are rendered

a second time with different traffic. Camera poses come

directly from the simulator.

*CARLA-AIR* *reference* *banks* *and* *selection.* CARLA-

AIR \[95\] provides drone-view and street-view banks ren-

dered independently of the target trajectory (Fig. 13). The

drone-view bank uses the same nadir-and-four-oblique lay-

out as Site-GS, on a 25 m grid at heights of 80, 100, and

120 m. For the street-view bank, CARLA-AIR renders four

views at a height of 2 m every 15 m along the lanes and

a six-camera rig every 5 m. For each target frame, we

keep from each bank the five views with the highest score

IoU/(1 + d/σ), using 2 m ground cells and σ = 50 m. Fig-

ures 12 and 14 and Tab. 6 summarize Site-GS and CARLA-

AIR; counts precede training-sample construction.

**B.2. Geometry-conditioned interpolator**

This section gives the training details of the interpolator in

Sec. 3.3; the conditioning and keyframe handling follow the

main text, with ablations in Tab. 4.

*Keyframe warping.* For each in-between frame, we warp

every keyframe into the target camera with its depth, which

gives a per-pixel correspondence map with a coverage

mask. We encode the correspondences sinusoidally and

add them as a bias to the queries and keys of each trans-

former block, weighted by the continuous projection cover-

age. Each of the six keyframes in an 85-frame clip is en-

coded by the VAE as a single image and inserted at its tem-

poral position in the latent sequence, where it stays clean

and is excluded from the loss.

*Training data and stages.* We train on posed videos from

Waymo, DL3DV, SEKAI, and A2D2 \[24, 47, 50, 75\], with

depths from Depth Anything 3 \[49\] aligned to the metric

scale of the camera poses. We initialize the interpolator

from Cosmos 3, train it at 480p, and then fine-tune it at

720p with the keyframe warping enabled (Tab. 7). During

training, inner keyframes are randomly dropped or shifted

in time, and the warping and camera conditions are ran-

domly dropped so that the interpolator also works when

depth is unreliable. At inference, we generate 85 frames

at 1280 × 720 and 16 fps, placing keyframes in proportion

to their GPS distance.

*Motion-view decoupling.* We render each path with one of

four gaze families (Tab. 8), separating sideways viewing

into pan (turn and hold) and glance (turn and return). For

turning paths, the camera passes through every keyframe

pose, with positions interpolated by a cubic spline and ori-

entations by a rotation spline \[70\], so the motion has no

abrupt changes at keyframe indexes. Straight paths use lin-

ear interpolation of the positions. The orientation is built

directly from the travel heading plus a yaw offset and a

pitch at each frame, rather than by accumulating rotation in-

crements, so the rendered view and the stored camera pose

cannot drift apart. The angular speed of every schedule is

capped at 1◦per frame, close to the largest heading change

of real turning paths (90◦over 84 frames). The glance fam-

ily turns away and back within one clip, so its amplitude

stops at 25◦under this cap. For the pan and tilt families, the

references are also rendered toward the new viewing direc-

tion, and their depths are re-estimated as in Sec. C.2.

**B.3. Filtering and annotation**

We remove interpolated clips in which the content suddenly

changes, such as melting textures or scene jumps (Fig. 15a).

For each pair of consecutive frames, we align the next frame

to the current one with optical flow and measure the DI-

NOv2 \[61\] feature distance of each image patch. Averaging

this distance over the patches gives a per-frame defect score,

which jumps when the content itself changes (Fig. 15b). A

clip is scored by how far its worst frame rises above its

median frame. A second score applies the same rule to

the global DINOv2 feature of adjacent frames and catches

![Figure 12](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-12.png)

Figure 12. **Where CARLA-AIR and Site-GS were rendered.** (a) The ten Site-GS sites, with marker area proportional to the number of

clips. (b) Trajectories and the drone-view bank grid at one site (S2). (c) CARLA-AIR trajectory on Town10HD, with the drone-view bank.

![Figure 13](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-13.png)

Figure 13. **Reference banks.** (a) Camera layout at each drone-view bank point, with one nadir view and four oblique views tilted by 45◦

toward the cardinal directions. (b, c) The five drone views at one bank point, framed in the colors of (a). (d) CARLA-AIR street-view

bank, with four views at one point and the six cameras of the rig. (e) Site-GS street-view bank, which consists of street-view images near

the landing points.

whole-scene jumps for which the optical flow fails. Within each gaze family in Tab. 8, we remove a clip

when either score is among the worst 2.5% for forward and

pan, 5% for tilt, and 25% for glance. On 194 clips from

an earlier interpolator, labeled by hand as defective (18) or

good (176), this filter separates the two with an AUC of

0.97, compared with 0.75 for the pixel difference of adja-

cent frames (Fig. 15c). We also remove forward, pan, and

glance clips whose mean sky brightness varies significantly

over the clip. Table 8 lists the clips retained per family.

These videos receive chunk captions c describing the scene,

camera motion, and visible dynamics. Street data keeps

the cross-temporal pairing of SWM1, in which references

and targets show the same place at different capture times.

Aerial data lacks comparable temporal coverage, so we aug-

ment the reference appearance photometrically while pre-

serving scene geometry.

## C. Model architecture

SWM2 is fine-tuned from Cosmos3-Nano 16B \[2\], a

Mixture-of-Transformers in which a reasoning tower en-

codes the text and a generation tower denoises the video

tokens, and the two towers share self-attention. We keep

Table 6. **Simulator and Gaussian-splatting sources.** AGL is the camera height above ground. CARLA-AIR has 267,894 frames at

1280 × 720, and Site-GS has 378,160 frames at 1280 × 704. In Site-GS, the horizontal FOV widens with AGL from 82.1◦at 2.5 m to

110◦at 300 m.

Source Trajectories and motions Clips Frames per clip AGL (m) References

![Equation 9](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-09.png)

CARLA-AIR flight, descent, and street driving 738 363 at 20 fps drone, street, rig 3 camera pitches × 2 yaw offsets Town10HD

![Equation 10](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-10.png)

descent: straight, turn, orbit, cruise 1,004 112–128 at 16 fps drone only

![Figure 14](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-14.png)

Figure 14. **Samples of CARLA-AIR and Site-GS.** Each row shows four frames of one clip, labeled with time, height, or pitch, and two

references with gold borders. Each reference is matched to a later frame and is, among the top five views of that frame, the one whose

viewing direction differs most from the frame. CARLA-AIR rows differ in camera pitch. Site-GS rows cover the four families, and the

landing clip ends at the pose of the street-view image shown on the right.

the reasoning tower frozen and train the generation tower

together with its timestep, VAE, and action projections. All

modules we add are initialized to zero, so training starts

exactly from the pretrained model. The Cosmos 3 VAE

compresses videos by 16× spatially and 4× temporally, and

with 2 × 2 patchification a 77-frame 720p clip becomes 20

latent frames of about 18.7K tokens.

*Input sequence.* Each sample consists of three kinds of vi-

sion inputs, the lookahead, the references, and the target,

which attend to one another (Fig. 4). A sample contains up

Table 7. **Interpolator training stages.** Both stages use AdamW

(β = (0.9, 0.95)) with a learning rate of 5 × 10−5, 200 warm-up

steps, gradient clipping at 0.1, and an EMA of the weights. Source

shares are the fractions of GPUs assigned to each dataset.

![Table 8](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/table-01.png)

Table 8. **Gaze families for motion-view decoupling.** Yaw is rel-

ative to the travel heading and pitch starts from the base aerial

pitch of −22◦. Pan and glance schedules turn either left or right.

Generated clips are counted before and kept clips after filtering

(Sec. B.3). About 39% of the forward, pan, and glance clips fol-

low turning paths.

Family Viewing motion Generated Kept

Forward along the travel heading 9,702 9,089 turn and hold, yaw 30, 40, 55◦

Pan 4,851 4,219 turn and return, yaw 15, 20, 25◦

Glance 9,702 6,974 tilt down, pitch −40◦to −65◦

Tilt 3,949 3,750

Total 28,204 24,032

to five references, and the lookahead, like the virtual looka-

head sink of SWM1, is a reference located beyond the end

of the current chunk along the trajectory. The lookahead,

the references, and the first one or two history latents of the

target are kept clean, while the remaining target latents are

noised. As in SWM1, temporal order is given by the tem-

poral RoPE index rather than by the input order: the target

latents take indices 0 to 19, and the lookahead takes the in-

dices that follow.

*GPS-band RoPE.* GPS-band RoPE indicates where along

the trajectory each reference was captured. Each reference

is associated with the target latent whose camera is closest

to its own, and its temporal position is mapped into a sepa-

rate reference band. When two references are closest to the

same latent, the more distant one is assigned the next closest

unused latent. The fixed offset d separates references from

the target and lookahead, while their placement within the

band encodes position along the trajectory. As a result, the

model can relate a reference to the right part of the video

even when its warp is weak or unavailable.

*Camera conditioning.* The normalized camera motion of

each frame (Sec. C.1) is fed through the pretrained action

projection of Cosmos 3, using its driving domain for all

data, so that a single action space covers every altitude.

![Figure 15](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-15.png)

Figure 15. **Filtering interpolated aerial clips.** (a) A removed clip

melts between consecutive frames (zoomed), and its defect map,

the per-patch feature distance after flow alignment, is bright over

the melted region, whereas a kept clip with a fast camera turn has

a mostly dark map. (b) The per-frame defect score jumps at the

melting frames of the removed clip and stays flat for the kept clip;

dashed lines mark each clip’s median. (c) On 194 hand-labeled

clips (18 defective, 176 good), our filter separates defective from

good clips better than the pixel difference of adjacent frames (AUC

0.97 vs. 0.75). (d) Clip-level defect scores, the rise of the worst

frame above the clip median, for the forward and tilt families; clips

right of the dashed line are removed.

SCoPE \[90\] adds ray embeddings of the target and refer-

ence patches to the queries and keys of every generation

layer after QK normalization and RoPE \[74\], with all poses

expressed relative to the first target frame.

*Warp conditioning.* The warp (Sec. C.2) and its cover-

age mask are combined with the target tokens by adding

their linear patch embeddings to the target tokens, which is

equivalent to channel-wise concatenation.

**C.1. Camera convention**

The normalized translation and height channel are defined

in Eqns. 4 and 5, where δ is measured in meters over 0.1 s in

the previous camera frame, independently of the frame rate

of the clip. Within a single aerial-to-ground descent, the

camera moves from about 0.5 m to 10 m per 0.1 s, so no sin-

gle linear rescaling fits both domains, and per-clip normal-

ization would discard absolute speed. Near zero,¯δ has slope

1.35, matching the scale of the Cosmos 3 driving prior, so

street-level steps keep their pretrained meaning. AGL is the

camera altitude minus the terrain elevation, and η supplies

this altitude because translation steps do not reveal how far

the ground is. The action of each frame concatenates¯δ, the

unchanged rotation, and η, and the added height-channel in-

put weights are initialized to zero so that training starts from

the pretrained prior.

**C.2. Warping**

![Figure 16](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-16.png)

**Joint geometry warping.**

Figure 16. Warped references for

two aerial target views, with the SWM1 alignment (left) and our

Sim(3) registration in the real-world frame (right). Insets enlarge

regions where several references overlap: with SWM1, misaligned

sources leave visible seams and offsets in the terrain, which our

registration reduces.

Warping lifts each reference pixel to 3D with its depth

and intrinsics, moves it with the reference and target ex-

trinsics, and projects it into the target view with the target

intrinsics. The reference depths and the reference and tar-

get extrinsics must therefore share one coordinate frame and

scale (Fig. 16).

*Two coordinate frames.* DA3 \[49\] estimates the depths, in-

trinsics, and extrinsics of the images in one run jointly and

places the depths and extrinsics in its own frame, with an

arbitrary origin, orientation, and scale. Images estimated in

the same run therefore already share one frame and scale,

whereas images from different runs do not. The capture

metadata, namely GPS position, altitude, and heading or

travel direction along the trajectory, places every camera in

a second frame that does not depend on the run. We call the

metric coordinate frame of this metadata, which is fixed to

the city, the *real-world frame*. Every reference has both a

DA3 estimate and a metadata pose in the real-world frame,

and these pairs link the two frames.

*Limitation of SWM1.* SWM1 \[67\] runs DA3 once per chunk

on the targets and references together and warps in DA3’s

frame, which requires a target video, as in training and eval-

uation. For trajectories without a target video, such as its

demos, SWM1 derives the target extrinsics from the refer-

ences: GPS gives the position and, through the travel di-

rection, the heading, while pitch and roll are copied from

the nearest reference; consecutive chunks, each in its own

DA3 frame, are linked by matching the end cameras of each

chunk to their GPS positions. This suits street-level driving,

where pitch and roll change little; we confirmed the proce-

dure through personal communication with the SWM1 au-

thors. We derive trajectories in the same way to augment

the aerial training data, but over aerial views and uneven

terrain the copied pitch and roll shift where the reference

pixels land in the target view.

*Sim(3) registration.* We instead run DA3 on all available

images jointly and map its estimates into the real-world

frame. DA3 estimates the depths, intrinsics, and extrin-

sics of all references jointly, so they are consistent with one

another and differ from the real-world frame by a single

similarity transformation. We estimate this Sim(3) transfor-

mation \[79\] by aligning the center oj and the orientation

(rotation matrix) Qj of each reference camera j with their

metadata counterparts o∗ jand Q∗ j:

![Equation 11](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-11.png)

## bf t

## ma b

& \\sum \_j \\lVert s\\mathbf {R}\\mathbf {o}\_j + \\mathbf {t} - \\mathbf {o}\_j^{\*} \\rVert ^2 + \\lambda \\sum \_j \\lVert \\mathbf {R}\\mathbf {Q}\_j - \\mathbf {Q}\_j^{\*} \\rVert \_F^2 , \\label {eq:sim3\_registration} (6)

## n\_

![Equation 12](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-12.png)

where s, R, and t are the scale, rotation, and translation

of the Sim(3) transformation, and λ is a weight that bal-

ances the orientation term against the position term. On a

nearly straight path, the camera centers lie almost on a line,

so rotating the whole reconstruction about that line moves

no center; the orientation term removes this ambiguity be-

cause such a rotation still changes where each camera faces.

Applying the transformation to the reference extrinsics and

scaling the reference depths by s moves the DA3 estimates

into the real-world frame, where they share one frame and

scale with the target extrinsics.

*Outlier references.* A reference that remains far from its

metadata position after registration is likely poorly recon-

structed. We exclude any reference whose remaining posi-

tion error exceeds the median error by more than three ro-

bust standard deviations, from both the registration and the

warp sources, and refit the transformation.

*Target cameras.* The target extrinsics are taken directly

from the metadata trajectory in the real-world frame, so no

mapping into DA3’s frame is needed. The target intrinsics

are set to the median of the remaining reference intrinsics,

so that references and targets share one camera model.

*Temporal stability.* Registration errors that vary from frame

to frame make the warped content jitter, which the world

model then has to suppress. We measure this with a motion

irregularity score that we define,

![Equation 13](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/eq-13.png)

me {mean}\_t \\bigl | f\_t - \\tfrac {1}{2}(f\_{t-1}+f\_{t+1}) \\bigr |}{\\operatorname {mean}\_t f\_t}, \\label {eq:motion\_irregularity}

Table 9. **Motion irregularity (MI) on the aerial benchmark tra-**

**jectories.** Warp: the warped references the model receives. Gen-

erated: videos from models trained with each warp.

![Table 10](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/table-02.png)

Table 10. **Training phases of the bidirectional model.** Share

of samples from each source (%, given by the number of GPUs

assigned to the source out of 24) and the history degradation used.

RF: Resampling-Forcing \[28\].

Phase

Iterations 0–4K 4–7K 7–8.5K 8.5–11K

Resolution 480p 720p 720p 720p

Map Street 41.7 41.7 29.2 20.8

CARLA 41.7 41.7 12.5 12.5

Waymo 16.7 16.7 8.3 8.3

Map Aerial – – 33.3 20.8

City-Mesh – – 16.7 8.3

Aerial-to-ground – – – 29.2

History degradation – RF RF RF / Helios \[94\]

where ft is the mean magnitude of the dense Farneb ̈ack op-

tical flow \[22\] from frame t −1 to t over the valid warped

pixels (all pixels for a generated video). MI is zero for con-

stant or uniformly changing image speed and grows with

abrupt changes, so a camera that turns steadily is not penal-

ized, and the normalization makes slow and fast trajectories

comparable; it differs from the interpolation-based motion

smoothness of VBench \[36\]. On the 20 aerial benchmark

trajectories, our registration lowers MI both in the warped

references and in the generated videos (Tab. 9).

## D. Training pipeline and stages

*Training phases.* The bidirectional model (stage (i) in

Sec. 3.3.3) is trained from Cosmos 3 for 11K iterations

in four phases, each adding a higher resolution or new

domains while keeping the model and optimizer states

(Tab. 10). Training begins with street data so that the model

first adapts to our conditions close to the driving prior of

Cosmos 3, before aerial views, whose camera motion differs

strongly from this prior, are introduced. Each GPU draws

all of its samples from a single source, so the data mixture of

each phase is determined by the number of GPUs assigned

to each source.

*Aerial-to-ground samples.* Each aerial-to-ground sample is

a 77-frame window of a longer clip, mostly taken where the

altitude changes: near the start (30%), the end (35%), or the

middle (25%) of the descent. To match what retrieval pro-

vides at inference, references are taken only near the start-

ing altitude of the descent (at least 75% of it) or at street

level (at most 5 m above the ground), and never at interme-

diate altitudes. Aerial references along the path, up to two

behind and two ahead of the camera, are used both for warp-

ing and as reference tokens, whereas side views and up to

four street images are used only as reference tokens, since

warping a street image into a high viewpoint is unreliable.

Street references and the lookahead are provided only to

windows that end within about 5 s of landing; the lookahead

is then the street view at the landing point, which indicates

where the descent ends, and it is dropped with probability

0.1 instead of 0.3.

*Optimization.* The model is trained with the rectified-flow

objective of Cosmos 3, which regresses the velocity on the

noised target latents only, with timesteps sampled from a

shifted logit-normal distribution. We use AdamW \[52\] with

fp32 master weights, β = (0.9, 0.999), and a weight decay

of 10−3; the base learning rate is 4.3×10−5, with 1K warm-

up iterations followed by slow linear decay, and gradients

are clipped at a norm of 0.1. Training uses bfloat16, fully

sharded data parallelism \[99\], and full activation check-

pointing on 24 H100 GPUs, with up to 77,824 tokens (four

720p clips) packed per GPU. We evaluate a power-function

EMA of the weights with a rate of 0.1.

*Reference augmentation and captions.* To prevent the

model from simply copying the colors of the references,

each reference is recolored with probability 0.1 for street

data and 0.2 for aerial data. The recoloring changes only

the colors, not the shapes or sharpness, within mild ranges:

saturation ×\[0.75, 1.30\], hue ±6◦, brightness ±18 intensity

levels, contrast and gamma ×\[0.88, 1.15\], and conversion to

grayscale with probability 0.08. For street and aerial clips,

every generation window has its own caption, written by

a VLM \[78\] in the structured format of the official Cos-

mos 3 examples \[2\]; aerial-to-ground windows instead use

one of four fixed prompts chosen by their altitude change

(descending, ascending, aerial, or street).

*Conditioning dropout.* Following SWM1, the caption and

all references are each dropped with probability 0.2, which

enables classifier-free guidance and generation with miss-

ing conditions. The lookahead is dropped with probability

0.44 for street panoramas and CARLA, 0.2 for Waymo, 0.3

for aerial data, and 0.1 for aerial-to-ground data. The cam-

era motion is never dropped.

*History degradation.* During teacher forcing the model

conditions on a clean history, whereas at inference it con-

ditions on its own generated frames; we therefore degrade

the one or two history latents of each sample. Resampling-

Forcing \[28\] adds noise to the history at a random, mostly

low level and removes it with the current model in a single

step without gradients, so the history contains the kind of

errors the model itself makes. Helios-style corruption \[94\]

applies generic degradations in latent space, namely noise,

brightness changes, and blur, so that the model learns not to

rely blindly on its history. In the last phase, each sample is

degraded by Resampling-Forcing with probability 0.6 and

by Helios-style corruption otherwise.

*Causal distillation.* Stages (ii)–(iv) in Sec. 3.3.3 follow

Causal-Forcing++ \[98\] and Ahmad et al. \[3\]. We use

the 720p data mixture and history degradation of the

last phase. Causal TF applies block-causal attention to

blocks of three latents (12 frames). TF-dCM distills the

causal TF model into a 4-step sampler with timesteps

{1, 0.968, 0.909, 0.769} by discrete consistency distilla-

tion \[73\]. Finally, SF-DMD \[35\] generates with the stu-

dent on its own history in the KV cache and trains it by dis-

tribution matching distillation \[91\], using the bidirectional

model as both the real score (guidance scale 5) and the ini-

tial fake score, with a learning rate of 10−6; we use the

checkpoint after 3K iterations.

## E. Benchmarks and metrics

*Street benchmark.* We use Busan-City-Bench and Ann-

Arbor-City-Bench from SWM1 \[67\] without changing their

evaluation sequences or reference protocol. Each contains

30 sequences of 365 frames; Ann Arbor uses MARS cap-

tures \[45, 67\], and reference images exclude the evaluated

sequence.

*Aerial benchmark.* We construct 20 trajectories with refer-

ence images mainly from panoramas unseen in training. Be-

yond straight, constant-speed flights, they vary altitude and

path shape and combine acceleration, deceleration, turns,

and changes in viewing direction; sparse-reference trajec-

tories place references hundreds of meters from the targets.

Held-out real keyframes serve as image-level targets. We

also evaluate on MatrixCity-Bench (Sec. F.5).

*Simulation benchmark.* The 66 scenarios cover local and

scene-wide changes, from fires, landslides, earthquakes,

sinkholes, and typhoons to weather, lighting, vegetation,

and urban structures, including both events that develop

over time and persistent changes. To vary the style and

quality of drafts and captions, we use a proprietary pipeline,

Gemini 3 Pro \[26\] drafts with Claude Opus 5.5 \[7\] captions,

and an open-source one, Qwen-Image-2.1 \[63\] drafts with

Gemma 4 \[78\] captions. All methods are evaluated on the

same scenarios and camera trajectories, with the conditions

adapted to their supported inputs (Sec. E.1).

*Generation metrics.* We report FID, FVD, VBench image

quality, and camera-following error \[43, 101\], together with

PSNR, LPIPS, and DINOv2 similarity \[61\] for scene fi-

delity. Street results average the separately computed Bu-

san and Ann Arbor scores (Tab. 11). Following SWM1,

mPSNR, mLPIPS, and mDINO exclude transient objects;

mDINO pools static patches on targets shared by all meth-

ods. Aerial image metrics compare full frames with held-

out real keyframes.

*Simulation metrics.* We adapt the evaluation dimensions

of MoviEdit \[41\] to camera-controlled simulation. The

ten metrics below follow the column names, order, and

groups in Tab. 12, which underlie the radars in Fig. 6.

Gemma 4 \[78\] provides binary judgments for Success, Fi-

delity, Visibility, Prompt alignment, and Persistence; these

scores average applicable yes/no responses, excluding un-

certain judgments.

*Simulation.* **Success** directly judges whether the requested

event occurs, looks plausible, and persists. **Fidelity** mea-

sures agreement with the simulation draft, whereas **Visi-**

**bility** checks whether the requested change is visible rel-

ative to the original scene. **Prompt alignment** measures

alignment with the scenario caption. Success and Prompt

alignment use six frames sampled over the video; Fi-

delity compares four generated frames per eligible chunk

with an edited reference, and Visibility uses four orig- **Localization** measures the

inal/generated frame pairs.

DINOv2 patch-similarity gain inside the event region,

cos(G, E)−cos(G, D), where G is the generated video and

D, E are the original-reference and simulation-draft warps

at the requested cameras. It is evaluated only where an event

region is defined.

*Temporal consistency.* **Persistence** checks whether the

event disappears or reverts across successive eligible

chunks, using one frame per chunk and requiring at least

two chunks. **Motion fidelity** uses CoTracker3 \[39\] to track

a 20 × 20 grid in the generated and unmodified original

videos, averaging the cosine similarity of displacement di-

rections where both tracks are visible and moving. The grid

covers the event bounding box for local changes and the full

frame for global changes; this metric measures retention of

source motion.

*Preservation.* **DINO** measures DINOv2 patch-cosine sim-

ilarity between G and D outside the event mask, while

**LPIPS** measures perceptual distance outside the dilated

mask. Both use valid warp coverage; without a local mask,

the full valid region is evaluated. Generated frames are first

aligned to D with a SIFT-based similarity transform \[53\],

using identity when registration fails.

*Quality.* **NIQE** \[58\] measures reference-free image quality

and is averaged over frames; lower is better.

Each radar axis uses a fixed display range across models,

with better scores farther outward. Table 12 reports raw

scores and the radar center-to-rim limits, which are display

ranges rather than theoretical metric bounds.

**SWM2 (TF)** **SWM2 (SF)** SWM1 (TF) SWM1 (SF) Lyra 2.0 AlayaWorld

**GT** SANA-WM

Figure 17. **Qualitative comparisons on the street benchmark** (Busan and Ann Arbor) with all baselines. Each block shows three frames

of one sequence; the ground truth is shown for reference only.

**E.1. Baseline conditioning**

We evaluate three proprietary video generators, Gemini

Omni 1.2 Flash \[59\], Luma Ray3.2 \[54\], and Happy-

Horse 1.1 R2V \[6\], through their public APIs (November

2026). None accepts structured conditioning, so each re-

ceives the same simulation drafts through the richest in-

terface it supports and the same free-text caption, which

Gemma 4 \[78\] writes from the simulation conditions to de-

scribe the scene, the event onset, and its progression, fol-

lowed only by the instructions each API requires. Luma

Ray3.2 pins the drafts as keyframes at the same timestamps

that SWM2 conditions on. Gemini Omni 1.2 Flash takes up

to six reference images and the warped conditioning video.

We time-compress this video from 5s to its 3s limit and state

this in the prompt. HappyHorse 1.1 R2V takes up to nine

reference images, each cited as \[Image n\] in the prompt.

*Reference* *retrieval* *for* *Lyra* *2.0* *and* *AlayaWorld.*

Lyra 2.0 \[69\] and AlayaWorld \[76\] do not retrieve

references explicitly, but both keep a spatial memory of

posed views that is warped into the upcoming target cam-

eras and injected as conditioning. We use this memory as

their reference interface. Before each autoregressive step,

the references that SWM2 reads in the overlapping gener-

ation windows are added to the memory as posed RGB-D

**SWM2 (TF)** **SWM2 (SF)** SWM1 (TF) SWM1 (SF) Lyra 2.0 AlayaWorld

**GT** SANA-WM

Figure 18. **Qualitative comparisons on the aerial benchmark** with all baselines. Each block shows three frames of one sequence.

Table 11. **Street results by city (Busan / Ann Arbor).** These values underlie the macro-averages in Tab. 2. mDINO uses static patches on

targets shared by all evaluated methods. Lyra 2.0 and AlayaWorld denote their reference-conditioned variants (Sec. E.1).

FID ↓ FVD ↓ Img.Q. ↑ CamErr ↓ mPSNR ↑ mLPIPS ↓ mDINO ↑

Method

Yume 1.5 \[55\] 57.82 / 87.99 429.14 / 993.67 0.731 / 0.613 0.2562 / 0.5504 12.16 / 13.89 0.6419 / 0.5987 0.463 / 0.416

Aether \[102\] 140.53 / 138.91 1064.35 / 1227.18 0.551 / 0.510 0.1008 / 0.2512 11.20 / 13.06 0.6335 / 0.5940 0.399 / 0.400

DeepVerse \[13\] 125.72 / 181.36 830.47 / 1502.13 0.529 / 0.460 0.1507 / 0.6648 12.47 / 13.45 0.6227 / 0.6768 0.406 / 0.306

Lingbot \[65\] 66.59 / 63.49 694.36 / 1039.44 0.752 / 0.597 0.1470 / 0.4852 10.48 / 12.57 0.6447 / 0.5987 0.445 / 0.444

FantasyWorld \[18\] 87.44 / 78.29 706.47 / 917.61 0.626 / 0.489 0.1806 / 0.4582 10.01 / 11.97 0.6538 / 0.5516 0.440 / 0.460

Lyra 2.0 \[69\] 30.13 / 39.18 425.61 / 539.73 0.783 / 0.611 0.0295 / 0.2499 13.26 / 13.83 0.4994 / 0.5325 0.578 / 0.489

SANA-WM \[103\] 47.41 / 57.71 544.18 / 789.93 0.758 / 0.718 0.0871 / 0.2714 12.35 / 12.61 0.6209 / 0.6514 0.498 / 0.457

AlayaWorld \[76\] 45.75 / 52.12 503.28 / 973.48 0.763 / 0.558 0.0887 / 0.2811 11.23 / 13.22 0.6373 / 0.5680 0.503 / 0.483

SWM1 (SF) \[67\] 33.84 / 46.24 338.48 / 784.42 0.766 / 0.574 0.0552 / 0.4092 13.72 / 14.37 0.4562 / 0.5340 0.603 / 0.496

**SWM2 (SF)** 29.92 / 47.38 272.44 / 572.95 0.790 / 0.706 0.0265 / 0.2307 13.51 / 15.54 0.4799 / 0.5369 0.630 / 0.540

SWM1 (TF) \[67\] 33.08 / 39.62 331.07 / 692.54 0.785 / 0.645 0.0288 / 0.1894 13.93 / 15.26 0.4143 / 0.4497 0.700 / 0.580

**SWM2 (TF)** 24.93 / 43.61 193.55 / 550.76 0.785 / 0.658 0.0221 / 0.2004 14.36 / 15.33 0.3766 / 0.4754 0.728 / 0.593

entries, with their real-world poses and metric depths. In

Lyra 2.0 they enter the sparse 3D cache, which retrieves

the entries that best cover the target cameras and encodes

their warps as spatial-memory latents; in AlayaWorld they

enter the spatial memory bank, from which sources are

retrieved by camera distance and coverage. Both models

expect translations in the unit of their own depth estimate,

so the camera trajectory and the reference poses and depths

are rescaled by the ratio between that estimate and the

metric depth of the first frame. The network weights and

attention are unchanged. The references improve most

metrics in both domains (Tab. 13), so Tab. 2 reports the

reference-conditioned variants.

## F. Additional results

**F.1. Full agent response**

Figure 19 expands the Namsan flood example of Fig. 2,

connecting geographic evidence and scenario assumptions

to simulation conditions, the agent response, and generated

videos.

**F.2. Long-range and cross-altitude generation**

Figure 20 shows continuous autoregressive flights over

17.3 km and 14.7 km routes. Figure 21 shows aerial-to-

ground descents generated by the same model.

Table 12. **Full simulation benchmark scores underlying Fig.** 6**a,b.** All methods use the same 66 scenarios; localization and event

persistence are averaged over applicable samples. Values are unnormalized, with metric directions shown in the header. The last row gives

radar center-to-rim display limits, not theoretical metric bounds.

![Table 13](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/table-03.png)

Table 13. **Lyra 2.0 and AlayaWorld with and without explicit reference retrieval.** Metrics as in Tab. 2; street scores average Busan and

Ann Arbor. ▲/ ▼mark improvements / regressions from leveraging the references.

![Table 14](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/table-04.png)

**MatrixCity-Bench** (33 trajectories, 208 held-out

Table 14.

keyframes). ▲/ ▼mark improvements / regressions relative to

SWM1 under the same setting. **Bold** and underline mark the best

![Table 15](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/table-05.png)

Table 15. **Backbone comparison on the aerial benchmark** after

2K iterations under matched training settings. ▲/ ▼mark improve-

ments / regressions relative to Cosmos-Predict 2.5 2B \[5\].

FID ↓ FVD ↓ Img.Q. ↑CamErr ↓PSNR ↑LPIPS ↓DINO ↑

Backbone

**13.58**

Cosmos-Predict 2.5 2B 87.38 453.3 0.699 0.311 0.478 0.581

**Cosmos3-Nano 16B** **64.30** ▲ **312.0** ▲ **0.749** ▲ **0.158** ▲ **0.456** ▲ **0.606** ▲ 13.27 ▼

*Warp conditioning.* At inference, we toggle only the warp-

ing input (Fig. 24). Warping helps preserve reference-

grounded appearance and structure over the rollout.

Aerial domain

FID ↓ FVD ↓ Img.Q. ↑CamErr ↓ PSNR ↑ LPIPS ↓ DINO ↑

77.66 487.92 0.737 0.0641 13.46 0.4735 0.587

56.84 ▲ 346.52 ▲ 0.741 ▲ 0.0556 ▲ 13.75 ▲ 0.4379 ▲ 0.619 ▲

101.90 661.18 0.741 0.3500 12.35 0.5319 0.530 93.67 ▲ 643.91 ▲ 0.744 ▲ 0.2172 ▲ 12.45 ▲ 0.5252 ▲ 0.535 ▲

**F.3. Additional simulation examples**

Figures 22 and 23 show street-level and aerial scenarios

spanning structural changes, dynamic events, and environ-

mental conditions across several cities.

**F.4. Additional qualitative comparisons**

Figures 17 and 18 show examples from the street and

aerial benchmarks with all baselines, including those omit-

ted from the main paper.

**F.5. MatrixCity benchmark**

MatrixCity-Bench evaluates aerial generation in a synthetic

city with the posed aerial photographs of MatrixCity \[44\],

captured at 150 to 500 m; MatrixCity is not part of our

training data. We build 33 continuous trajectories of 365

frames through the camera poses of the evaluation images.

All models receive the same first image and trajectory; the

remaining 208 images are withheld and used only for scor-

ing, and reference views lie at least 35 m or 70 m from

the scored positions. We report keyframe FID, FVD over

the scored keyframes, image quality, the camera error re-

estimated from the generated video, and PSNR, LPIPS,

and DINO at the scored keyframes (Tab. 14). To match

MatrixCity’s synthetic rendering, we apply the same RGB

What would **Namsan** look like under **50, 100 and 140 mm/h** of rain?

**SWM2 Agent**reasoning and tool calls, condensed

## Query understanding I

## agent.py · query

Parse the place, the event and

the three rain rates; map each

rate to a flood height above the

local low ground.

task  = parse(query)

place = "Namsan, Seoul"

event = "flood"; view = "aerial"

rain  = \[50, 100, 140\]     # mm/h

rise  = \[6, 10, 15\]        # m over low ground

depth = \[0.15, 0.7, 1.3\] # m, assumed

## II Geographic grounding

## flood estimate · extent, exposure

Mark terrain cells within 6 / 10 /

15 m of the local low ground

near the path; count the

buildings in them.

\>\>\> ext = flood\_extent(dem="COP30",

...   rise\_m=\[6, 10, 15\], corridor\_m=700)

{"aoi\_km2": 4.25,

"flooded\_km2": \[1.57, 2.01, 2.46\]}

\>\>\>exposure(ext, register="buildings",

...   depth\_m=\[0.15, 0.7, 1.3\])

{"buildings": \[2650, 3483, 4393\], ...}

terrain · buildings

## III Camera planning

## tool call · describe\_track

Plan a straight eastward aerial

pass toward the summit and

retrieve the panoramas along it

as references.

\>\>\>describe\_track()

{"frames": 221, "length\_m": 1937,

"heading\_deg": 84.7, "pitch\_deg": -22.0,

"hfov\_deg": 110.0, "alt\_msl\_m": 287.0,

"agl\_m": {"min": 186, "max": 261},

"references": 27, "windows": 3}

panoramas · poses

## IV Simulation drafting

## tool calls · one per level

Project the flood-prone cells into

each reference as a guide, edit it

into a simulation draft for each

level, and write the caption.

\>\>\>edit\_references(scenario="flood\_10m")

{"n\_edited": 27,

"refs\[0\]": {"changed\_share": 0.773,

"framing\_shift\_px": 2.1,

"structure\_cc": 0.692, "ok\_framing": True}}

\>\>\>compose\_caption(scenario="flood\_10m")

"... low-lying streets are rivers of muddy

brown water about knee to waist deep ..."

depth · segmentation · editing

**140 mm/h**

flood-prone 700 m corridor flight path

**reference 1 of 27**

target path reference cameras (point cloud)

**50 mm/h** **100 mm/h** **140 mm/h**

![Figure 19](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-17.png)

Figure 19. **Full agent workflow for the Namsan flood example in Fig.** 2. (a) Condensed reasoning and tool-call summaries connect

correction function to the outputs of all models. SWM2

(TF) achieves the best FID, FVD, image quality, PSNR,

LPIPS, and DINO, with the largest advantage at low alti-

tudes, where large buildings occlude each other: from 150

to 250 m, it exceeds Lyra 2.0 in DINO on 21 of 23 trajecto-

ries. Qualitative comparisons are shown in Fig. 25.

**F.6. Backbone comparison**

After 2K training iterations, we compare Cosmos 3 \[2\]

and Cosmos-Predict 2.5 2B \[5\] (SWM1 \[67\]) on the aerial

benchmark. Both share data, source mixture, warping, cap-

tions, training recipe, evaluation windows, depths, and sam-

pler settings. Cosmos-Predict 2.5 uses Pl ̈ucker rays and its

own text encoder; Cosmos 3 uses action tokens, SCoPE, and

the height channel. Cosmos 3 improves all metrics except

PSNR and roughly halves camera error (Tab. 15).

What would **Namsan** look like under **50, 100 and 140 mm/h** of rain?

**SWM2 Agent**

**Agent response** **50 mm/h** **100 mm/h** **140 mm/h**

Assumed water depth 0.15 m 0.7 m 1.3 m

Flood-prone area **1.57 km²** **2.01 km²** **2.46 km²**

Buildings at risk **2,650** **3,483** **4,393** with basements 1,244 1,757 2,338

Potential loss (USD) **$55M–166M** **$193M–580M** **$353M–1.06B**

Within 700 m of the flight path (4.25 km2, 6,615 buildings), the flood-prone

area grows from 1.57 to 2.46 km2 and the buildings at risk from 2,650 to 4,393

as rain rises from 50 to 140 mm/h. Terrain and building records give the

numbers; the world model renders the flood.

Method: HAND-based extent (30 m DSM) and a depth-damage curve (JRC,

Asia) at the assumed depth; 0.5–1.5× range, 1 USD = 1,357 KRW. Upper-

bound estimate; at 50 mm/h only basements take loss.

![Figure 19](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-18.png)

Figure 19. **Namsan flood example (continued).** (b) Agent response and generated frames for three assumed flood levels.

## Taereung to Eunpyeong, Seoul

17.3 km ∙ 180 s ∙ one autoregressive run

0 s · f0

36 s · f577

144 s · f2307

180 s · f2884

**Suwon to Yongin** 14.7 km · 153 s · one autoregressive run

72 s · f1154

108 s · f1730

![Figure 20](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-19.png)

![Figure 21](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-20.png)

Figure 21. **Aerial-to-ground generation.** The same model follows continuous descents from aerial views to street level near Bundang

Central Park (top) and during snowfall in Jamsil (bottom). Tags give source frame indices.

f30

f60

f89

Jamsil, Seoul

**Typhoon**

f119

f148

![Figure 22](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-21.png)

Figure 22. **Street-level simulation results.** Nine scenarios include structural collapse, fire, flooding, and reduced visibility. Each row

shows five time-ordered generated frames; tags give source frame indices.

f0

f37

f74

Junggye-dong,

Seoul

**Meteor shower**

f111

f148

![Figure 23](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-22.png)

Figure 23. **Aerial simulation results.** Nine scenarios across several cities include meteor showers, eclipses, fireworks, and environmental

changes. Each row shows five time-ordered generated frames; tags give source frame indices.

![Figure 24](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-23.png)

Figure 24. **Warp conditioning during long aerial generation.** Depth-warped reference views (top) are shown alongside generations with

warping enabled (middle) or disabled (bottom) at inference. Both use the same trained SWM2 model, camera trajectory, reference tokens,

![Figure 25](assets/seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9/figure-24.png)

Figure 25. **Qualitative results on MatrixCity \[44\].** Generated frames at three held-out keyframes of one trajectory (500 m altitude); the

ground truth is shown only for evaluation and is never given to the models.

## G. Additional related work

**Geometry-aware video generative models.** Video generators control camera motion and scene ge-

ometry in three main ways. Embedding-based control en-

codes trajectories as per-frame extrinsics \[83\] or Pl ̈ucker

ray maps \[30, 71\], and action-based conditioning, as in

Cosmos 3 \[2\], encodes camera and ego-vehicle motion as

action tokens via domain-aware projections. Geometry-

guided methods project depth-based point clouds into tar-

get views \[64, 93\] or keep 3D caches and view memories

of generated frames \[43, 69, 88, 92\]; since this geometry

comes from a few input views or generated frames, any-

thing beyond them must be imagined. SWM1 \[67\] instead

retrieves real captures along the trajectory, anchoring long

videos to the observed city. ChronoEdit \[87\] treats an im-

age edit as a video’s last frame so that video priors keep it

physically consistent. SWM2 reverses this direction, turn-

ing retrieval into a control channel: it edits references into a

simulation draft, a visual prompt \[85\] for the world model.

**World model.** Interactive world models generate ex-

plorable game or open-domain environments from key-

board, mouse, or camera inputs \[10, 31\], and recent ones

trigger events such as weather changes or object insertion

through text or reference images \[8, 48\]. Driving world

models generate ego-vehicle videos from actions, layouts,

or text \[23, 34, 66\], whereas reconstruction-based simula-

tors replay and edit recorded drives \[89\]. Aerial world mod-

els predict drone-view videos from flight motion \[97\], and

cross-view methods synthesize ground-level scenes from

satellite imagery \[46\], using it only as an input condition.

All operate at a single viewpoint scale, on imagined or

generic scenes or individual recorded drives. Closer to our

setting, video models grounded in real cities through map

layouts \[19\] or retrieved street-view imagery \[17, 67\] re-

main at street level and express scenarios through text or

appearance conditions such as weather. SWM2 instead

covers a real metropolis from street to aerial views in one

model and expresses events such as floods through simula-

tion drafts.

**Agentic world model.** Recent work couples LLM agents

with world simulators, letting agents author worlds or act

within them. Coding agents write a world’s state and

rules as executable programs, leaving appearance to a video

model \[14, 37\], or refine such programs against obser-

vations \[81\]; UrbanWorld2.0 \[82\] uses an agent to build

reality-aligned 3D cities. AgentGarten \[15\] agents play

inside rendered code worlds and improve through written

playbooks, and AW-0 \[51\] plans robot skills in code along-

side predicted video and actions. These worlds, however,

are games, generated cities, or tabletop workspaces, which

cannot show how an event would unfold at a specific real

location. Closer to reality, ChatSim \[84\] edits reconstructed

driving clips through collaborating agents, and video-to-

video methods \[4, 25\] restyle recorded footage while pre-

serving its structure and motion, but both stay within the

captured clip. SWM2 instead grounds its agent in a real

metropolis: it reasons over city records and physical con-

straints, plans new routes through captured views, and drafts

events for the world model to simulate.

## H. Limitations and Future Work

*Evaluating simulation validity.* Our benchmarks measure

event realization, cityscape preservation, and temporal con-

sistency (Sec. E), but do not fully establish whether sim-

ulated outcomes would occur in physical reality. Urban

events depend on incompletely observed stochastic factors,

including drainage capacity, structural condition, and hu-

man responses. Estimates from retrieved records may there-

fore differ from actual outcomes. For example, solar posi-

tion is independently verifiable, whereas flood extent, dam-

age, and collapse dynamics are harder to validate accurately.

Benchmarks grounded in observed historical events or es-

tablished physical simulators could distinguish physical va-

lidity from visual plausibility.

*Outdated references and records.* Imagery and city records

can become outdated as buildings and roads change.

Inference-time retrieval allows SWM2 to incorporate up-

dated evidence without retraining the backbone. Maintain-

ing current, mutually consistent sources could improve both

agent reasoning and simulation fidelity.

*Vehicle discontinuities.* Vehicles occasionally appear or

disappear abruptly, partly reflecting temporal inconsisten-

cies in street-view data \[67\]. Captures are spaced by dis-

tance rather than time, so adjacent views may be temporally

distant when the capture vehicle slows down or stops. Noisy

timestamps can lead to inconsistent sequences through fil-

tering, and interpolation propagates these discontinuities

into training videos. Conditioning on high-definition maps

and explicit vehicle layouts or trajectories could improve

temporal continuity and further support agent-specified ve-

hicle interactions.
