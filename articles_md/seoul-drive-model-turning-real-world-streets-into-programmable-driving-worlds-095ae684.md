---
title: "Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.11222"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:59:20+00:00"
tags: []
---

# Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds

_Original: https://arxiv.org/pdf/2612.11222_

Hyunwook Choi1⋆‡ Jungho Lee2⋆ Hyunsung Kim1 Dahyun Chung1 Geon Yeong Park1

Jin-Hwa Kim2,3† Dongyoon Han2,3† Sangdoo Yun2,3† Seungryong Kim1

1KAIST AI 2NAVER AI Lab 3SNU AIIS

`https://seoul-drive-model.github.io`

*“An* **ambulance** *with its siren on comes up from behind the* **ego client** *in its lane.”*

## (a) Emergency vehicle

def setup(api): amb = api.add\_entity\_action(behind=ego) def siren(v): # new API v.cues\_extra += \["siren wailing"\] honk(v) api.define("siren", siren) api.siren(amb)

## Ambulance

## Other Client

## Ego Client

## Client Agent (Other Client)

**Other client** *pulls over to yield*

{ "position": "behind", "lane": "my lane", "dist\_m": 16.4, "cues": "siren wailing"}

*to the ambulance.*

→ change\_lane(side="right")

time

*“***News!** *A* **bus and a car** *just crashed right in front of the* **Maebong Tunnel***entrance.”*

## (b) Real road accident

def setup(api): tun = api.find\_place("Maebong Tunnel") bus = api.add\_entity(before=tun, kind="bus")

![Figure 1](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/figure-01.png)

*Figure 1. **Programmable real-world driving.** The server agent translates natural-language requests into executable programs for real-city traffic simulation. **(a)** For an approaching ambulance, the server agent spawns an emergency vehicle and defines a new siren API. Client agents react to the siren, and the resulting interactions are rendered from multiple viewpoints. **(b)** For an accident near Maebong Tunnel, the server agent locates the real tunnel entrance through simulator APIs and programs a collision at the real location.*

## Abstract

*For world models of real cities, grounding has so far cov-* *ered only appearance, by conditioning video generation on* *street-view images. Yet signal changes, traffic flows, and* *the reactions of drivers to one another never appear in a* *static street-view image, so these models capture how a city* *looks but not how its traffic moves. We present* **Seoul Drive** **Model***, a programmable driving world model that grounds* *both the streets and the traffic of Seoul by coupling a city-* *scale traffic simulation with video generation. In a simu-*

⋆Equal contribution †Corresponding authors ‡Work done during an internship at NAVER AI Lab

*lation built on lane-level road maps, signal data, and traf-* *fic measurements, an LLM server agent turns each natural-* *language what-if request into an executable program and* *corrects it based on the simulated outcome, while client* *agents drive the surrounding vehicles and react only to what* *they observe. A video generator conditioned on the simu-* *lated state and street-view images renders this world from* *any vehicle, starting at any moment, and the Consensus* *Cache stores vehicle and scene appearance so that indepen-* *dently generated views show one consistent world. Ground-* *ing traffic as well as streets turns a world model into a tool* *for what-if questions about a real city, such as how drivers* *would make way for an approaching ambulance.*

## 1. Introduction

Video world models simulate the physical world by generating future visual observations conditioned on images, text, and actions \[6, 46, 81\]. To simulate a specific place rather than an imagined one, recent work conditions these models on street-view images of real cities \[17, 18, 52\]. However, these models reproduce only how a city looks, not how its traffic moves. Signal changes, vehicle flows, and driver reactions to one another never appear in static street-view images. As a result, such models generate only visually plausible traffic and cannot simulate how traffic on a real street would respond. Grounding traffic demands more than grounding streets. The traffic must follow the signals and measured traffic volumes of the city, react to events as they unfold, and be visible as video from any vehicle. Existing driving world models render controllable video from high-definition (HD) maps, 3D boxes, and ego actions \[20, 51, 71\], some in a closed loop \[7, 75\], but their traffic is replayed from logs or sampled from generic models. LLM agents can instead decide how vehicles behave, but they script the scene in advance \[27, 69, 70\] or act only in abstract environments without video \[19, 36\]. Traffic simulators can reproduce the roads, signals, and demand of real cities \[30, 35, 41, 80\], but they run predefined scenarios under fixed rules and produce vehicle states, not video. *What if a world model could show* *how a real city would react, not just how it looks?* In this paper, we answer this question with **Seoul Drive** **Model** (**SDM**), a programmable driving world model that grounds both the streets and the traffic of Seoul. Beyond generating visually plausible video, SDM simulates how traffic changes under what-if requests: users close a lane for construction or dispatch an ambulance in natural language and watch the traffic respond from any vehicle (Fig. 1). In a traffic simulation built from lane-level road maps, signal data, and traffic measurements of Seoul, LLM agents take two roles. A server agent acts as a traffic control center: rather than selecting from predefined scenarios, it writes a new executable program for each *what-if request*, executes it in the simulator, and revises it through self-feedback when the requested event does not occur. To let surrounding vehicles respond to the resulting changes in traffic, we equip individual vehicles with LLM client agents that independently decide whether to yield, change lanes, or brake based on local observations, without knowing the original request. These agents interact through their driving behavior and non-visual cues such as horns and sirens, without requiring the server to explicitly prescribe their responses. All agents act on one shared world state, which holds the road network, traffic signals, and the states of vehicles and pedestrians. The simulated world state specifies where traffic participants are and how they move, but not what the real streets

look like. Conversely, street-view images capture the appearance of real streets but not the simulated traffic. We therefore combine both in a video generator: simulated states are projected into each queried view as spatial controls, while retrieved street-view images provide real-world appearance grounding. By combining location-grounded street appearances with simulated traffic states, the generator can render observations from any vehicle at any simulation time, without requiring a preceding video. However, independently generated views of the same simulated world may differ in appearance. The same vehicle may change color across observations, while street-view references captured at different times may differ in weather and lighting. To address this, we introduce the **Consen-** **sus Cache**, which maintains shared object and scene appearance references across rendering queries. Cached vehicle appearances are warped into each queried view using their simulated 3D boxes, while a shared scene frame, observed at another time or from another viewpoint, anchors the scene appearance across independently generated videos. We evaluate SDM on whether the requested events take place and whether videos from different vehicles and times depict the same world. Our contributions are summarized as follows:

- *Programmable Driving Simulation in a Real City.* Agents turn what-if requests into executable programs and drive the vehicles in traffic with real signals and demand.

- *Simulated Traffic Rendered on Real Streets.* Conditioned on the world state and street-view images, our generator renders the simulated traffic on the real street from any vehicle, starting at any moment.

- *One Shared World for Every Observer.* The Consensus Cache stores vehicle and scene appearance so that independently generated views show one consistent world.

## 2. Related work

**Video world models.** These models predict future frames conditioned on actions or text, and serve as interactive environments for games \[2, 8, 64, 81\] and as general simulators of the physical world \[6, 46\]. Their worlds come from learned priors and do not correspond to any real place. Streetscapes \[18\], Seoul World Model \[52\], and CityRAG \[17\] ground the geometry and appearance of the static scene in real cities using street-view images. Memory mechanisms keep a long video consistent by recalling its earlier frames \[50, 74, 78\], but they do not link independently generated views. We add what street-view images lack: traffic that follows the signals and demand of a city and stays consistent across independently generated views. **Driving world models.** Road-scene generators are conditioned on ego actions \[22, 31\] or structured layouts such as HD maps and 3D boxes \[14, 20, 43, 51, 68, 71, 79\]. Closed-

loop simulators couple neural sensor simulation or video generation with driving policies \[7, 75, 76\]. Their traffic is replayed from logged trajectories or controlled by rulebased or learned behavior models \[26\], and is not grounded in the signals and demand of a specific city. Traffic simulators such as SUMO \[41\], CityFlow \[80\], and MATSim \[30\] model city-scale roads and demand but output vehicle states rather than observations. SDM combines real-city traffic simulation with video generation, allowing simulated traffic to be observed from any vehicle at any time. **Agentic world models.** LLM agents have been used to simulate social behavior \[48\] and to write executable world models \[58\]. Recent video world models let a coding agent maintain the world state by writing programs for entity states and rules, and render the resulting state with a video model, mainly in game environments \[15, 33\]. In driving, LLM agents edit scenes or plan the behavior of all actors from a language instruction \[27, 69, 70\], plan the ego trajectory on recorded logs \[66\], drive vehicles cooperatively in abstract environments \[19, 36\], or generate scenarios for SUMO \[35\]. In contrast, SDM generates executable programs for open-ended what-if requests, allowing client agents to independently react to the resulting events in a real-city traffic simulation that can be rendered from arbitrary vehicles and times.

## 3. Method

Simulating what-if scenarios in the real world requires both programming new events and allowing surrounding vehicles to react to them, while making the resulting world observable from different viewpoints and times. To this end, SDM splits one shared world into what happens and how it looks (Fig. 2). What happens is a world state st advanced by a programmable traffic simulation of Seoul (Sec. 3.1); how it looks is rendered from st by a stateconditioned video generator (Sec. 3.2), with a proposed Consensus Cache keeping object appearance and scene conditions across views (Sec. 3.3). A rendering query q = (i, t, T) asks for a video of what vehicle i sees from time t for duration T. Generated from st:t+T and the cache, this video can start at any moment without the preceding video.

### 3.1. Interactive programmable driving simulation

**Grounding in a real city.** The world state st = (G, σt, Xt) holds a static map G, signal states σt, and the states Xt of traffic participants, namely vehicles and pedestrians. G holds a lane graph from lane-level road maps \[44\] and the buildings that vehicles cannot drive through \[63\], while σt is set from cooperative intelligent transport system (C-ITS) signal data \[53\]. Each vehicle state holds a 3D box, speed, and lane, and detected vehicles also carry a text description, *e.g*., *black sedan*. A scenario can be initialized either from a predefined simulator scenario or from an existing street-

view image. The vehicles detected in the image \[32\] initialize X0 at their 3D poses on the lanes of G, while background traffic is initialized using traffic measurements corresponding to the specified location and time \[54\]. **Server–client agents.** Every vehicle follows a set of driving rules for car following, lane changes, and traffic signals. LLM agents act through these rules in two roles: programming new events beyond predefined scenarios and enabling surrounding vehicles to react without explicitly scripted responses. The server agent turns a natural-language request ℓ, given at any time, into a program Pℓthat makes the requested event happen and controls only the vehicles that the event requires. The driving rules have no rule for reactions such as letting a vehicle in, pulling over, or honking, so client agents choose them from what they observe, without being given ℓ. Each client agent drives one vehicle that Pℓ does not control: the ego vehicle, unless the user drives it directly, or a vehicle near the ego vehicle or the event. All other vehicles follow the driving rules alone. Each client agent i receives a local observation oi tfrom its pose pi t,

![Equation 1](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-01.png)

where V returns the state of the next traffic signal and the relative position, speed, and lights of nearby vehicles. When its situation changes (*e.g*., a cut-in or a stopped car ahead), the agent picks one action,

![Equation 2](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-02.png)

where ci tare the non-visual cues it receives, hi tdenotes recent actions and their results, and π is an LLM that reasons over the changing local situation to select an appropriate response (*e.g*., yielding, changing lanes, or honking). Horns and sirens are passed to other agents as events in the simulation, independently of video generation. **Executable what-if simulation.** A what-if request can describe any event, so a fixed set of scenario types (*e.g*., cutin or overtake) cannot cover it. The server agent therefore works like a coding agent: it reads ℓwith a scene description and writes an executable program Pℓby composing existing or defining new simulator APIs on top of the simulator engine as needed (Fig. 2(a)). These operations allow the agent to query the scene, control vehicles with lane-level or off-lane commands, edit the world (*e.g*., spawn vehicles, set traffic signals, or define a siren event), and schedule actions over time. After each run of Pℓin the simulation, the server agent applies self-feedback. It reads a text report of the run, with its errors, contacts, and vehicle timeline, and revises the program if the requested event did not happen. **Simulation step.** Rather than predicting vehicle motion directly, LLM agents select high-level actions while the simulator handles routine driving dynamics and traffic rules. The world advances as

![Equation 3](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-03.png)

![Figure 2](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/figure-02.png)

*Figure 2. **Overall pipeline of SDM.** (a) **Interactive programmable driving simulation.** Given a natural-language what-if request, the server agent writes an executable program that runs in a traffic simulator, where client agents react to changing traffic conditions and update the shared world state. (b) **State- and street-conditioned video generation.** For any queried vehicle and time, the simulated states are rendered, while geographically relevant street-view images are retrieved from a database to provide real-world appearance grounding. The video generator combines these conditions with the Consensus Cache to produce videos consistent with the simulated world.*

where At is the set of client agents, ut the controls and edits of Pℓ, and F applies the driving rules. Client agents and programs set the targets of the driving rules, such as speed or lane; only off-lane commands bypass them, for events outside normal driving (*e.g*., a collision).

### 3.2. State- and street-conditioned video generation

The generator produces a video of a real street with simulated traffic. Neither source alone suffices: the world state tells where everything is but not what it looks like, and street-view images show the place but not the simulated traffic. We therefore condition the generator on both. **State rendering.** We render the states into the camera of vehicle i as an abstract state video

![Equation 5](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-05.png)

where Π draws the map and the 3D box of every vehicle and pedestrian from the camera pose pi τ, in the format of OmniDreams \[7\]. Because the world state is simulated rather than recorded, Aq exists for every vehicle at every moment. **Street referencing.** The same poses pi t:t+Tgive the real places that the video passes, so we retrieve the street-view images captured near them. As in Seoul World Model \[52\], we warp these images with depth \[40\] into the camera of vehicle i to obtain a warped street video Wq, and also use the unwarped images as references Rq for the details that warping loses. We mask out dynamic objects with SAM3 \[11\] before warping, so that Wq shows only the static street. **Video generation.** The generator Gθ is a diffusion transformer (DiT) \[46\] that denoises the VAE latents of the video

and takes the conditions in two ways: pixel-aligned inputs and context. Aq and Wq align with the output pixel by pixel, so each is encoded by the VAE and concatenated with the noisy video latents along the channel dimension. Rq and an optional history Hq, the starting image or the last frames of a preceding video, are not aligned and instead join the sequence as clean latents that the video attends to:

![Equation 4](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-04.png)

context

aligned

Aq thus fixes where the road and every participant appear, while Wq and Rq fix how the street looks. Temporal RoPE \[56\] positions separate the context items: Hq takes the first positions of the video, and the references take a separate range of positions after it, ordered along the route. Since none of the conditions require an earlier frame and the generator is trained with and without Hq, a video can start at any moment or continue a previous one. These conditions specify neither the appearance of each participant nor the weather and lighting, which can differ across the retrieved images. The Consensus Cache provides both (Sec. 3.3).

### 3.3. Consensus Cache

Rendering the view of any vehicle at any time requires visual consistency without relying on a sequentially generated video history. Existing memory mechanisms maintain consistency by carrying information from preceding frames \[50, 74, 78\], but independently generated views have no such shared history. Consequently, the same vehicle may appear differently across views or times, even when both

videos depict the same simulated world. We address this with the proposed Consensus Cache C = ({Ej}, K), which stores the appearance Ej of each vehicle and a scene frame K independently of the rendering query. Different views are then generated from the same visual anchors. **Box-guided object warping.** A vehicle is seen through a different camera in each view, but all views share its simulated 3D box: its appearance seen in one view can be warped into any other view using this box. The first time vehicle j is visible, we segment it \[11\] and lift its pixels to 3D with depth \[40\]. Since the estimated depth does not exactly match the 3D box, we adjust its scale and offset so that the lifted points align with the box. We store these colored 3D points as Ej in box coordinates, a coordinate frame attached to the box. In every frame τ, the simulation provides the pose bj τof this box and the pose pi τof the camera of any vehicle i, both in world coordinates. A point x ∈Ej is therefore mapped into the camera of vehicle i by

![Equation 6](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-06.png)

![Equation 7](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-07.png)

where bj τmaps x from box to world coordinates and

maps it from world to camera coordinates. We splat the points mapped into the camera of vehicle i over its warped street video Wq, which givesf Wq. Every view thus receives the stored appearance of vehicle j in every frame. **Scene frame.** Independently generated views share no history Hq, and their street-view images can differ in weather and lighting. The cache therefore stores a scene frame K as a visual anchor common to all views: the starting streetview image or, if a video of the scene was generated earlier, its last frame. With K given as context at a fixed RoPE position before the video, the generator receives the cache in both ways of Sec. 3.2:

![Equation 8](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-08.png)

context

aligned

K is given with its own abstract state, so the generator can link each participant in K to its box in Aq. **Cache-conditioned training.** To enable independent rendering, we train the generator to treat the scene frame K as another view of the same scene rather than as a preceding video frame. During training, K is a frame of the same recording, taken shortly before the first frame of the video or after its last frame. Each Ej is lifted from K or from frames recorded before the video. The cache thus never contains a frame to be generated, so the generator cannot copy it. **Rendering across vehicles and time.** At inference, a query may target any vehicle at any simulation time, even when no first frame exists for that view, because the scene frame K is available to every query. Vehicles detected in the starting street-view image are cached at the start, and a vehicle that appears later has its appearance generated once and stored as Ej for subsequent views.

## 4. Experiments

### 4.1. Datasets

We train the generator on 29,222 driving videos from the Seoul street-view dataset and three public datasets, nuScenes \[9\], Argoverse 2 \[72\], and Waymo \[57\]. Each video has 77 frames at 10 fps and 1280×720, with a caption written by Gemma-4-31B \[60\]. Following Cosmos-Drive- Dreams \[49\], we pair every video with its HD map and 3D boxes, which the public datasets provide, and render its abstract state as in OmniDreams \[7\]. **Seoul street-view dataset.** We use the street-view dataset of Seoul World Model \[52\], with permission for research purposes, and turn its consecutive images into driving videos with an interpolation model that we train. As in Sec. 3.1, the static map elements come from the lane-level road maps \[44\], and the 3D boxes of vehicles and pedestrians come from WildDet3D \[32\]. Appendix C.1 describes the dataset curation and the interpolation model. **Simulation data.** The traffic simulation uses the public data of Seoul: lane-level road maps \[44\], buildings \[63\], C-ITS signal data \[53\], and traffic measurements \[54\], all available to the agents through the world state.

### 4.2. Implementation details

**Model and training setup.** The generator Gθ is initialized from Cosmos3-Nano \[46\] and trained for 20K iterations with a learning rate of 5 × 10−5and a total batch size of 32 across 16 NVIDIA H100 GPUs. At inference, we use 35 steps with a guidance scale of 7, and continue a video beyond 77 frames from its last 5 frames, given as Hq. The server agent uses Claude Opus \[3\] and the client agents Gemma-4-31B \[60\]. Further details are in Appendix A. **Evaluation benchmarks.** We build two benchmarks. *nuScenes-Ref-Bench* evaluates the generator alone on 30 held-out scenes of the nuScenes validation split, each a 221- frame front-camera video (22 s). Aq is rendered from the recorded camera poses, HD map, and 12 Hz boxes \[20\], and K is a frame taken 10 s before the video. The street-view references come from another day, so they show the same street but not the traffic or lighting of the test video. *Seoul-* *Request-Bench* evaluates the full system on 30 real scenes in Seoul, 10 each at intersections, road splits, and straight multi-lane roads, each given as the front-camera image that starts the scenario. The benchmark contains 240 scenarios across all scenes, covering three levels: normal traffic (L1), physical interactions and collisions (L2), and exceptional or rare events (L3). Each scene includes scenarios from all three levels. Further details are provided in Appendix D.1. **Generation results.** Fig. 3 demonstrates the capabilities of SDM in real-world location grounding, physical interactions, and consistent rendering across time and viewpoints. Fig. 3(a) demonstrates physically grounded inter-

*Table 1. **Comparison on nuScenes-Ref-Bench.** Every model is given the first frame, and SDM uses the conditions of both groups. Best results are in bold.*

FID↓ FVD↓PSNR↑SSIM↑LPIPS↓RotErr↓TransErr↓LET-APL↑LET-AP↑LET-APH↑ F1↑ Cat. Acc.↑x-err.↓ReID-pair↑ReID-vsGT↑ Method

![Figure 3](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/figure-03.png)

*Figure 3. **Qualitative results.** Grounded in a real-world city, SDM (a) enables physical interactions with urban structures, (b) maintains scene consistency across time using the Consensus Cache, and (c) preserves object appearances across independently generated views.*

actions with urban structures. Fig. 3(b) shows that the Consensus Cache maintains scene consistency across time, while Fig. 3(c) demonstrates consistent object appearances across independently generated videos.

### 4.3. Rendering on nuScenes-Ref-Bench

**Baselines.** We compare with models conditioned on the HD map and 3D boxes, MagicDrive-V2 \[21\], OpenDWM \[1\], UniMLVG \[14\], OmniDreams \[7\], DreamForge-DiT \[43\], and HorizonDrive \[79\], and with models conditioned on street-view references, Seoul World Model \[52\], Lyra 2.0 \[55\], and AlayaWorld-DMD \[59\]; SDM uses both

conditions. Every model is given the first frame, and the remaining 220 frames are evaluated.

**Metrics.** Visual quality is measured with FID \[28\] and FVD \[62\], and fidelity to the ground-truth video with PSNR, SSIM, and LPIPS. Camera control is measured with the rotation and translation errors (RotErr, TransErr) of the camera poses that DA3 \[40\] estimates from the generated video. Controllability is evaluated using perception-based metrics. For 3D box alignment, we compute LET-APL, LET-AP, and LET-APH \[34\], using monocular 3D detections from PGD \[67\] against ground-truth boxes. For lane alignment, we use LATR \[42\] to measure lane detection

*Table 2. **Ablation on nuScenes-Ref-Bench.** Top: conditions of the generator (Sec. 3.2), with the first frame given. Bottom: the Consensus Cache (Sec. 3.3), without the first frame.*

FID↓ FVD↓PSNR↑SSIM↑LPIPS↓RotErr↓TransErr↓LET-APL↑LET-AP↑LET-APH↑ F1↑ Cat. Acc.↑x-err.↓ReID-pair↑ReID-vsGT↑ Variant

*Generator conditions (first frame given)*

**19**.**38 132**.**9 20**.**90 0**.**659 0**.**285** 1.**39** 3.9 0.**144** 0.**232** 0.**202** 0.**683** 0.**853** 0.**381** 0.**728** 0.**630** SDM (full) w/o abstract state 0**728** w/o warp w/o reference

![Equation 9](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-09.png)

*Consensus Cache (without the first frame)*

![Equation 10](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-10.png)

**2368 1745 1885 0630 0327** 0**106** 0**177** 0**157** 0**653** 0**841** 0**421** 0**595** SDM (full) w/o cache 0**730** w/o scene frame 1**31** 39 w/o object warp

HorizonDrive OmniDreams Lyra2.0 Ground Truth **SDM** MagicDrive-V2 AlayaWorld SWM

UniMLVG

AlayaWorld

*Figure 4. **Qualitative comparison on nuScenes-Ref-Bench.** HD map / 3D box conditioned models lack real-world appearance grounding, while street-view reference conditioned models struggle with object controllability and adapting to changes in weather and lighting. Consequently, most baselines alter or omit the oncoming taxi and deviate from the real street appearance in later frames. In contrast, SDM faithfully preserves the taxi and street appearance while accurately rendering the target geometry and traffic states.*

Vehicle Road Weather

*Figure 5. **Qualitative ablation on nuScenes-Ref-Bench.** Without the Consensus Cache, vehicle appearances become inconsistent, while clear weather turns rainy and road markings change.*

F1, category accuracy, and lateral position error against the lanes that LATR detects in the ground-truth video. Identity consistency is measured with the DINOv2 \[47\] feature similarity of each object between its consecutive appearances (ReID-pair) and to its ground-truth crop (ReID-vsGT). **Results.** As shown in Tab. 1, SDM achieves the best visual quality, fidelity, camera control, and lane alignment while maintaining competitive box alignment. State-conditioned models \[1, 7, 14, 21, 43, 79\] achieve strong controlla-

bility but lack real-world appearance grounding, causing their streets to deviate from the actual scene. Referenceconditioned models \[52, 55, 59\] better preserve street appearance but are sensitive to differences in weather and lighting across references and lack 3D box alignment. In Fig. 4, most baselines change the oncoming taxi or omit it, and their streets differ from the real one in later frames, whereas SDM renders both close to the ground truth.

**Effect of grounding conditions.** With the first frame given (Tab. 2, top), each condition of the generator matters for different metrics. Without the abstract state Aq, box alignment is lost (LET-APL 0.144 to 0.017), while lane detection F1 drops from 0.683 to 0.592. Without the warped street video Wq, PSNR falls the most (20.90 to 19.46), and without the f references Rq, FID rises the most (19.38 to 24.51).

**Effect of the Consensus Cache.** To isolate the effect of the Consensus Cache, we evaluate direct rendering without video history, using a scene frame K captured 10 seconds before the target video. For this controlled evaluation, object appearances Ej are extracted from the ground-truth first frame to initialize the cache. Without the first frame (Tab. 2, bottom), removing the cache raises FID from 23.68 to 31.10 and lowers PSNR by 2.97 dB. Adding the scene

*Table 3. **Comparison on Seoul-Request-Bench.** Each score is the fraction of the questions of one dimension that a model passes.*

![Table 4](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/table-01.png)

*Table 4. **Ablation on Seoul-Request-Bench.** We evaluate the contributions of executable programs and self-feedback.*

D1 Event↑ D2 Causal↑ D3 Physical↑ Simulator

0.**781** 0.**762** 0.**633** SDM (full) 0.656 0.660 0.509 Centralized LLM 0.647 0.644 0.517 w/o self-feedback 0.425 0.473 0.305 Rule-based

frame K substantially improves visual quality, fidelity, and box alignment, and the object warp brings additional gains in all three. With the cache, SDM surpasses every baseline in Tab. 1, each given the first frame, except in box alignment. In Fig. 5, the model without the cache renders a dark car instead of the white one, a wet road, and an overcast sky.

### 4.4. Full system on Seoul-Request-Bench

**Baselines.** We compare with four open-weight imageto-video (I2V) models, Cosmos3-Nano \[46\], Wan2.2-I2V- A14B \[65\], LTX-2.5 \[39\], and CogVideoX1.5-5B-I2V \[77\], which receive the same starting image and request as SDM. **Metrics.** Building on prior benchmarks \[10, 12, 25, 38, 73, 82\], we score each video by video question answering along three dimensions: whether the requested event occurs as specified (D1), whether events and interactions among identities are causally coherent (D2), and whether motions, collisions, and contacts are physically plausible (D3). An LLM \[23\] generates Yes/No questions for each request and dimension, and a VLM judge \[24\] answers them from the generated video without access to the expected answers. Each score is the fraction of questions passed over the whole benchmark. A D2 or D3 question whose prerequisite is the requested event counts as a failure when that event does not occur, so a model cannot score well without generating the event. Evaluation pipelines are detailed in Appendix D.2. **Results.** As shown in Tab. 3, SDM achieves the highest pass rate in all three dimensions and improves on the best baseline, Cosmos3-Nano. We attribute this to simulating the event before rendering it, while the baselines must produce it from the starting image and the request alone. In Fig. 6, SDM follows the requested sequence of passing a side road, reversing, and turning into it, whereas the I2V baselines fail to execute the multi-step maneuver.

Wan2.2 LTX-2.5 **SDM** Cosmos3

“Make our vehicle pass the right side road, reverse, and then turn into the side road”

**Qualitative comparison on Seoul-Request-Bench.** Figure 6. SDM follows the request of passing a side road, reversing, and turning into it, while the I2V baselines fail to do so.

**Effect of programmable driving simulation.** We compare our framework with three variants to assess the contributions of executable programs and self-feedback. Rulebased follows predefined driving rules without LLM agents and cannot execute natural-language requests. Centralized LLM uses a single LLM \[3\] to directly control all vehicles through the existing OpenSCENARIO-style APIs \[4\], without generating executable programs or defining new APIs. The variant without self-feedback retains our server– client architecture but executes each generated program only once, without evaluating its outcome or revising it. As shown in Tab. 4, our full model achieves the highest scores across all three dimensions. Centralized LLM performs worse, suggesting the benefit of generating executable programs and allowing client agents to respond independently, rather than controlling all vehicles through predefined APIs. Removing self-feedback reduces performance, highlighting the importance of verifying and refining programs to realize the requested scenarios.

## 5. Conclusion

We presented SDM, a world model that turns real-world streets into programmable driving worlds. A server agent translates open-ended what-if requests into executable programs, while client agents respond to the events based on local observations in a simulation grounded in real-city data. A state- and street-conditioned video generator renders the simulated traffic from any vehicle at any time, while the Consensus Cache maintains consistent appearances across independently generated views. Experiments demonstrate improvements in visual fidelity, controllability, and what-if scenario execution over existing video generation models. By turning real streets into interactive driving environments, SDM enables the exploration of new traffic scenarios and their resulting interactions in real-world locations.

**Acknowledgement.** We thank Jongchae Na, Hye Kyung Byun, ByoungSuk Ji, and Hyun Joon Cho for advising us on the use of the map data and its metadata. We are grateful for their support and collaboration.

## References

\[1\] Opendwm: Open driving world models, 2025. https://github.com/SenseTime-FVG/OpenDWM. 6, 7, 19

\[2\] Eloi Alonso, Adam Jelley, Vincent Micheli, Anssi Kanervisto, Amos Storkey, Tim Pearce, and Franc ̧ois Fleuret. Diffusion for world modeling: Visual details matter in Atari. In *Advances in Neural Information Processing Systems*, pages 58757–58791. Curran Associates, Inc., 2024. 2

\[3\] Anthropic. Introducing Claude Opus 5.5. `https://www.` `anthropic.com/claude-opus-5-5`, 2026. 5, 8, 15

\[4\] ASAM e.V. ASAM OpenSCENARIO XML: Version 1.2.0. ASAM Standard, 2022. 8, 15

\[5\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, Wenbin Ge, Zhifang Guo, Qidong Huang, Jie Huang, Fei Huang, Binyuan Hui, Shutong Jiang, Zhaohai Li, Mingsheng Li, Mei Li, Kaixin Li, Zicheng Lin, Junyang Lin, Xuejing Liu, Jiawei Liu, Chenglong Liu, Yang Liu, Dayiheng Liu, Shixuan Liu, Dunjie Lu, Ruilin Luo, Chenxu Lv, Rui Men, Lingchen Meng, Xuancheng Ren, Xingzhang Ren, Sibo Song, Yuchong Sun, Jun Tang, Jianhong Tu, Jianqiang Wan, Peng Wang, Pengfei Wang, Qiuyue Wang, Yuxuan Wang, Tianbao Xie, Yiheng Xu, Haiyang Xu, Jin Xu, Zhibo Yang, Mingkun Yang, Jianxin Yang, An Yang, Bowen Yu, Fei Zhang, Hang Zhang, Xi Zhang, Bo Zheng, Humen Zhong, Jingren Zhou, Fan Zhou, Jing Zhou, Yuanzhi Zhu, and Ke Zhu. Qwen3-VL technical report. *arXiv preprint* *arXiv:2511.21631*, 2025. 15

\[6\] Philip J. Ball, Jakob Bauer, Frank Belletti, Bethanie Brownfield, Ariel Ephrat, Shlomi Fruchter, Agrim Gupta, Kris-

tian Holsheimer, Aleksander Holynski, Jiri Hron, Christos

Kaplanis, Marjorie Limont, Matt McGill, Yanko Oliveira,

Jack Parker-Holder, Frank Perbet, Guy Scully, Jeremy Shar,

Stephen Spencer, Omer Tov, Ruben Villegas, Emma Wang,

Jessica Yung, Cip Baetu, Jordi Berbel, David Bridson,

Jake Bruce, Gavin Buttimore, Sarah Chakera, Bilva Chan-

dra, Paul Collins, Alex Cullum, Bogdan Damoc, Vibha

Dasagi, Maxime Gazeau, Charles Gbadamosi, Woohyun

Han, Ed Hirst, Ashyana Kachra, Lucie Kerley, Kristian

Kjems, Eva Knoepfel, Vika Koriakin, Jessica Lo, Cong

Lu, Zeb Mehring, Alex Moufarek, Henna Nandwani, Va-

leria Oliveira, Fabio Pardo, Jane Park, Andrew Pierson,

Ben Poole, Helen Ran, Tim Salimans, Manuel Sanchez,

Igor Saprykin, Amy Shen, Sailesh Sidhwani, Duncan Smith,

Joe Stanton, Hamish Tomlinson, Dimple Vijaykumar, Luyu

Wang, Piers Wingfield, Nat Wong, Keyang Xu, Christopher

Yew, Nick Young, Vadim Zubov, Douglas Eck, Dumitru Er-

han, Koray Kavukcuoglu, Demis Hassabis, Zoubin Ghara-

mani, Raia Hadsell, A ̈aron van den Oord, Inbar Mosseri,

Adrian Bolton, Satinder Singh, and Tim Rockt ̈aschel. Gehttps://

nie 3: A new frontier for world models.

deepmind.google/discover/blog/genie- 3- a-new-frontier-for-world-models/, 2025. 2 \[7\] Aarti Basant, Amlan Kar, Despoina Paschalidou, Fangyin Wei, Francesco Ferroni, Guillermo Garcia Cobo, Haithem Turki, Huan Ling, Jaewoo Seo, James Lucas, Jay Zhangjie Wu, Jialiang Wang, Jonathan Lorraine, Jun Gao, Kai He, Katarina Tothova, Kevin Xie, Michał Tyszkiewicz, Qi Wu, Riccardo de Lutio, Ruilong Li, Sanja Fidler, Seung Wook Kim, Tianchang Shen, Tianshi Cao, Tobias Pfaff, William Lew, Xindi Wu, Xuanchi Ren, Yifan Lu, Yuxuan Zhang, Zan Gojcic, and Zian Wang. NVIDIA OmniDreams: Real-Time Generative World Model for Closed-Loop Autonomous Vehicle Simulation, 2026. 2, 3, 4, 5, 6, 7, 15, 17, 18, 19 \[8\] Jake Bruce, Michael Dennis, Ashley Edwards, Jack Parker- Holder, Yuge (Jimmy) Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, Yusuf Aytar, Sarah Bechtle, Feryal Behbahani, Stephanie Chan, Nicolas Heess, Lucy Gonzalez, Simon Osindero, Sherjil Ozair, Scott Reed, Jingwei Zhang, Konrad Zolna, Jeff Clune, Nando De Freitas, Satinder Singh, and Tim Rockt ̈aschel. Ge- In *Proceedings* nie: Generative interactive environments. *of the 41st International Conference on Machine Learning*. JMLR.org, 2024. 2 \[9\] Holger Caesar, Varun Bankiti, Alex H. Lang, Sourabh Vora, Venice Erin Liong, Qiang Xu, Anush Krishnan, Yu Pan, Giancarlo Baldan, and Oscar Beijbom. nuScenes: A multi-modal dataset for autonomous driving. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2020. 5, 15, 17

\[10\] Kunlin Cai, Rui Song, Jinghuai Zhang, Kaiyuan Zhang, Pranav Bodapati, Alicia Yu, Fnu Suya, Mohammad Rostami, Jiaqi Ma, and Yuan Tian. What-If World: A causal benchmark for general world models in embodied scenarios. *arXiv* *preprint arXiv:2605.27589*, 2026. 8

\[11\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoubhik Debnath, Ronghang Hu, Didac Suris Coll-Vinent, Chaitanya Ryali, Kalyan Vasudev Alwala, Haitham Khedr, An-

drew Huang, Jie Lei, Tengyu Ma, Baishan Guo, Arpit Kalla, Markus Marks, Joseph Greer, Meng Wang, Peize Sun, Roman R ̈adle, Triantafyllos Afouras, Effrosyni Mavroudi, Katherine Xu, Tsung-Han Wu, Yu Zhou, Liliane Momeni, RISHI HAZRA, Shuangrui Ding, Sagar Vaze, Francois Porcher, Feng Li, Siyuan Li, Aishwarya Kamath, Ho Kei Cheng, Piotr Dollar, Nikhila Ravi, Kate Saenko, Pengchuan Zhang, and Christoph Feichtenhofer. SAM 3: Segment anything with concepts. In *International Conference on Learn-* *ing Representations*, pages 138846–138923, 2026. 4, 5, 15,

\[12\] Haoyu Chen, Kaichen Zhou, Hang Hua, Kaile Zhang, Jingwen Qian, Wufei Ma, Haonan Chen, Chunjiang Liu, Yizhou Zhao, Xiaoyuan Wang, et al. Memobench: Benchmarking world modeling in dynamically changing environments. In *European Conference on Computer Vision*, pages 658–676. Springer, 2026. 8

\[13\] Li Chen, Chonghao Sima, Yang Li, Zehan Zheng, Jiajie Xu, Xiangwei Geng, Hongyang Li, Conghui He, Jianping Shi, Yu Qiao, et al. PersFormer: 3D lane detection via perspective transformer and the OpenLane benchmark. In *European con-*

*ference on computer vision*, pages 550–567. Springer, 2022. 18

\[14\] Rui Chen, Zehuan Wu, Yichen Liu, Yuxin Guo, Jingcheng Ni, Haifeng Xia, and Siyu Xia. UniMLVG: Unified framework for multi-view long video generation with comprehensive control capabilities for autonomous driving. In *Proceed-* *ings of the IEEE/CVF International Conference on Com-* *puter Vision (ICCV)*, pages 25453–25463, 2025. 2, 6, 7, 19

\[15\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code world *arXiv preprint* model: Coding agent as world brain. *arXiv:2608.25927*, 2026. 3

\[16\] Bowen Cheng, Ishan Misra, Alexander G. Schwing, Alexander Kirillov, and Rohit Girdhar. Masked-attention mask transformer for universal image segmentation. In *Proceed-* *ings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 1290–1299, 2022. 17

\[17\] Gene Chou, Charles Herrmann, Kyle Genova, Boyang Deng, Songyou Peng, Bharath Hariharan, Jason Y. Zhang, Noah Snavely, and Philipp Henzler. CityRAG: Stepping into a city via spatially-grounded video generation. In *Advances* *in Neural Information Processing Systems*, 2026. 2

\[18\] Boyang Deng, Richard Tucker, Zhengqi Li, Leonidas Guibas, Noah Snavely, and Gordon Wetzstein. Streetscapes: Large-scale consistent street view generation using autoregressive video diffusion. In *SIGGRAPH 2024 Conference* *Papers*, 2024. 2

\[19\] Shiyu Fang, Jiaqi Liu, Yiming Cui, Chen Lv, Peng Hang, and Jian Sun. Towards interactive and learnable cooperative driving automation: A large language model-driven decisionmaking framework. *IEEE Transactions on Vehicular Tech-* *nology*, 74(8):11894–11905, 2025. 2, 3

\[20\] Ruiyuan Gao, Kai Chen, Enze Xie, Lanqing HONG, Zhenguo Li, Dit-Yan Yeung, and Qiang Xu. MagicDrive: Street view generation with diverse 3D geometry control. In *In-* *ternational Conference on Learning Representations*, pages 22841–22860, 2024. 2, 5, 17, 18

\[21\] Ruiyuan Gao, Kai Chen, Bo Xiao, Lanqing Hong, Zhenguo Li, and Qiang Xu. MagicDrive-V2: High-resolution long video generation for autonomous driving with adaptive control. In *Proceedings of the IEEE/CVF International Confer-* *ence on Computer Vision (ICCV)*, pages 28135–28144, 2025. 6, 7, 18

\[22\] Shenyuan Gao, Jiazhi Yang, Li Chen, Kashyap Chitta, Yihang Qiu, Andreas Geiger, Jun Zhang, and Hongyang Li. Vista: A generalizable driving world model with high fidelity and versatile controllability. In *Advances in Neural Informa-* *tion Processing Systems*, pages 91560–91596. Curran Associates, Inc., 2024. 2

\[23\] Google DeepMind. Gemini 3.8 Flash model card. https: / / deepmind . google / models / model - cards / gemini-3-8-flash/, 2026. 8, 18

\[24\] Google DeepMind. Gemini 4 Argon model card. https: / / deepmind . google / models / model - cards / gemini-4-argon/, 2026. 8, 18

\[25\] Jing Gu, Xian Liu, Yu Zeng, Ashwin Nagarajan, Fangrui Zhu, Daniel Hong, Yue Fan, Qianqi Yan, Kaiwen Zhou, Ming-Yu Liu, and Xin Wang. PhyWorldBench: A compre-

hensive evaluation of physical realism in text-to-video models. In *International Conference on Learning Representa-* *tions*, pages 75130–75164, 2026. 8

\[26\] Cole Gulino, Justin Fu, Wenjie Luo, George Tucker, Eli Bronstein, Yiren Lu, Jean Harb, Xinlei Pan, Yan Wang, Xiangyu Chen, John Co-Reyes, Rishabh Agarwal, Rebecca Roelofs, Yao Lu, Nico Montali, Paul Mougin, Zoey Yang, Brandyn White, Aleksandra Faust, Rowan McAllister, Dragomir Anguelov, and Benjamin Sapp. Waymax: An accelerated, data-driven simulator for large-scale autonomous driving research. In *Advances in Neural Information Pro-* *cessing Systems*, pages 7730–7742. Curran Associates, Inc., 2023. 3

\[27\] Yun He, Francesco Pittaluga, Ziyu Jiang, Matthias Zwicker, Manmohan Chandraker, and Zaid Tasneem. Langdrivectrl: Natural language controllable driving scene editing with multi-modal agents. In *European Conference on Computer* *Vision*, pages 64–82. Springer, 2026. 2, 3

\[28\] Martin Heusel, Hubert Ramsauer, Thomas Unterthiner, Bernhard Nessler, and Sepp Hochreiter. GANs trained by a two time-scale update rule converge to a local Nash equilibrium. In *Advances in Neural Information Processing Sys-* *tems*. Curran Associates, Inc., 2017. 6, 18

\[29\] Jonathan Ho and Tim Salimans. Classifier-free diffusion guidance. In *NeurIPS 2021 Workshop on Deep Generative* *Models and Downstream Applications*, 2021. 15

\[30\] Andreas Horni, Kai Nagel, and Kay Axhausen, editors. *Multi-Agent Transport Simulation MATSim*. Ubiquity Press, London, 2016. 2, 3

\[31\] Anthony Hu, Lloyd Russell, Hudson Yeo, Zak Murez, George Fedoseev, Alex Kendall, Jamie Shotton, and Gianluca Corrado. GAIA-1: A generative world model for autonomous driving. *arXiv preprint arXiv:2309.17080*, 2023.

\[32\] Weikai Huang, Jieyu Zhang, Sijun Li, Taoyang Jia, Jiafei Duan, Yunqian Cheng, Jaemin Cho, Matthew Wallingford, Rustin Soraki, Chris Dongjoo Kim, Shuo Liu, Donovan Clay,

Taira Anderson, Winson Han, Ali Farhadi, Bharath Hariharan, Zhongzheng Ren, and Ranjay Krishna. WildDet3D: Scaling promptable 3D detection in the wild. *arXiv preprint* *arXiv:2604.08626*, 2026. 3, 5, 17, 22

\[33\] Zheng-Hui Huang, Guixu Lin, Jiacheng Lin, Yi-Chuan Huang, Ruihan Yu, Muyao Niu, Siqi Yang, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, and Zhixiang Wang. Programmable world model. *arXiv preprint arXiv:2609.10540*, 2026. 3

\[34\] Wei-Chih Hung, Vincent Casser, Henrik Kretzschmar, Jyh- Jing Hwang, and Dragomir Anguelov. LET-3D-AP: Longitudinal error tolerant 3D average precision for camera-only In *2024 IEEE International Conference on* 3D detection. *Robotics and Automation (ICRA)*, pages 8272–8279. IEEE, 2024. 6, 18

\[35\] Minwoo Jeong, Jeeyun Chang, and Yoonjin Yoon. Speak to simulate: An LLM-guided agentic framework for traffic simulation in SUMO. In *Proceedings of the 8th ACM* *SIGSPATIAL International Workshop on Geospatial Simula-* *tion*, page 45–48, New York, NY, USA, 2025. Association for Computing Machinery. 2, 3

\[36\] Kemou Jiang, Xuan Cai, Zhiyong Cui, Aoyong Li, Yilong Ren, Haiyang Yu, Hao Yang, Daocheng Fu, Licheng Wen, and Pinlong Cai. KoMA: Knowledge-driven multi-agent framework for autonomous driving with large language models. *IEEE Transactions on Intelligent Vehicles*, 10(10):4655– 4668, 2025. 2, 3

\[37\] Arne Kesting, Martin Treiber, and Dirk Helbing. General lane-changing model MOBIL for car-following models. *Transportation research record*, 1999(1):86–94, 2007. 15

\[38\] Dacheng Li, Yunhao Fang, Yukang Chen, Shuo Yang, Shiyi Cao, Justin Wong, Michael Luo, Xiaolong Wang, Hongxu Yin, Joseph Gonzalez, Ion Stoica, Song Han, and Yao Lu. WorldModelBench: Judging video generation models as world models. In *Advances in Neural Information Process-* *ing Systems*. Curran Associates, Inc., 2025. 8 https:

\[39\] Lightricks. LTX-2.5: Video generation model. //huggingface.co/Lightricks/LTX-2.5, 2026. 8

\[40\] Haotong Lin, Sili Chen, Jun Hao Liew, Donny Y. Chen, Zhenyu Li, Yang Zhao, Sida Peng, Hengkai Guo, Xiaowei Zhou, Guang Shi, Jiashi Feng, and Bingyi Kang. Depth Anything 3: Recovering the visual space from any views. In *In-* *ternational Conference on Learning Representations*, pages 141261–141285, 2026. 4, 5, 6, 15, 17, 18, 19

\[41\] Pablo Alvarez Lopez, Michael Behrisch, Laura Bieker- Walz, Jakob Erdmann, Yun-Pang Fl ̈otter ̈od, Robert Hilbrich, Leonhard L ̈ucken, Johannes Rummel, Peter Wagner, and Evamarie Wiessner. Microscopic traffic simulation using SUMO. In *2018 21st International Conference on Intelligent* *Transportation Systems (ITSC)*, pages 2575–2582, 2018. 2, 3

\[42\] Yueru Luo, Chaoda Zheng, Xu Yan, Tang Kun, Chao Zheng, Shuguang Cui, and Zhen Li. LATR: 3D lane detection from monocular images with transformer. In *Proceedings of* *the IEEE/CVF International Conference on Computer Vision* *(ICCV)*, pages 7941–7952, 2023. 6, 18

\[43\] Jianbiao Mei, Tao Hu, Xuemeng Yang, Licheng Wen, Yu

Yang, Tiantian Wei, Yukai Ma, Min Dou, Botian Shi, and Yong Liu. DreamForge: Motion-aware autoregressive video *arXiv preprint* generation for multi-view driving scenes. *arXiv:2409.04003*, 2024. 2, 6, 7, 18

\[44\] National Geographic Information Institute. High defini`https://map.ngii.go.kr/ms/` tion road map. `pblictn/preciseRoadMap.do`, 2026. 3, 5, 17

\[45\] NVIDIA, Arslan Ali, Junjie Bai, Maciej Bala, Yogesh Balaji, Aaron Blakeman, Tiffany Cai, Jiaxin Cao, Tianshi Cao, Elizabeth Cha, Yu-Wei Chao, Prithvijit Chattopadhyay, Mike Chen, Yongxin Chen, Yu Chen, Shuai Cheng, Yin Cui, Jenna Diamond, Yifan Ding, Jiaojiao Fan, Linxi Fan, Liang Feng, Francesco Ferroni, Sanja Fidler, Xiao Fu, Ruiyuan Gao, Yunhao Ge, Jinwei Gu, Aryaman Gupta, Siddharth Gururani, Imad El Hanafi, Ali Hassani, Zekun Hao, Jacob Huffman, Joel Jang, Pooya Jannaty, Jan Kautz, Grace Lam, Xuan Li, Zhaoshuo Li, Maosheng Liao, Chen-Hsuan Lin, Tsung-Yi Lin, Yen-Chen Lin, Huan Ling, Ming-Yu Liu, Xian Liu, Yifan Lu, Alice Luo, Qianli Ma, Hanzi Mao, Kaichun Mo, Seungjun Nah, Yashraj Narang, Abhijeet Panaskar, Lindsey Pavao, Trung Pham, Morteza Ramezanali,

Fitsum Reda, Scott Reed, Xuanchi Ren, Haonan Shao, Yue Shen, Stella Shi, Shuran Song, Bartosz Stefaniak, Shangkun Sun, Shitao Tang, Sameena Tasmeen, Lyne Tchapmi, Wei- Cheng Tseng, Jibin Varghese, Andrew Z. Wang, Hao Wang, Haoxiang Wang, Heng Wang, Ting-Chun Wang, Fangyin Wei, Jiashu Xu, Dinghao Yang, Xiaodong Yang, Haotian Ye, Seonghyeon Ye, Xiaohui Zeng, Jing Zhang, Qinsheng Zhang, Kaiwen Zheng, Andrew Zhu, and Yuke Zhu. World simulation with video foundation models for physical AI. *arXiv preprint arXiv:2511.00062*, 2025. 18

\[46\] NVIDIA Cosmos Team. Cosmos 3: Omnimodal world models for physical AI. Technical report, 2026. arXiv:2606.02800. 2, 4, 5, 8, 15, 16, 17

\[47\] Maxime Oquab, Timoth ́ee Darcet, Th ́eo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, Mahmoud Assran, Nicolas Ballas, Wojciech Galuba, Russell Howes, Po-Yao Huang, Shang-Wen Li, Ishan Misra, Michael Rabbat, Vasu Sharma, Gabriel Synnaeve, Hu Xu, Herv ́e Jegou, Julien Mairal, Patrick Labatut, Armand Joulin, and Piotr Bojanowski. DINOv2: Learning robust visual features without supervision. *arXiv preprint arXiv:2304.07193*, 2024. 7,

\[48\] Joon Sung Park, Joseph O’Brien, Carrie Jun Cai, Meredith Ringel Morris, Percy Liang, and Michael S. Bernstein. Generative agents: Interactive simulacra of human behavior. In *Proceedings of the 36th Annual ACM Symposium on User* *Interface Software and Technology*, New York, NY, USA, 2023. Association for Computing Machinery. 3

\[49\] Xuanchi Ren, Yifan Lu, Tianshi Cao, Ruiyuan Gao, Shengyu Huang, Amirmojtaba Sabour, Tianchang Shen, Tobias Pfaff, Jay Zhangjie Wu, Runjian Chen, Seung Wook Kim, Jun Gao, Laura Leal-Taixe, Mike Chen, Sanja Fidler, and Huan Ling. Cosmos-Drive-Dreams: Scalable synthetic driving data gen*arXiv preprint* eration with world foundation models. *arXiv:2506.09042*, 2025. 5

\[50\] Xuanchi Ren, Tianchang Shen, Jiahui Huang, Huan Ling,

Yifan Lu, Merlin Nimier-David, Thomas M ̈uller, Alexander Keller, Sanja Fidler, and Jun Gao. GEN3C: 3D-informed world-consistent video generation with precise camera control. In *Proceedings of the IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition (CVPR)*, pages 6121– 6132, 2025. 2, 4

\[51\] Lloyd Russell, Anthony Hu, Lorenzo Bertoni, George Fedoseev, Jamie Shotton, Elahe Arani, and Gianluca Corrado. GAIA-2: A controllable multi-view generative world model for autonomous driving. *arXiv preprint arXiv:2503.20523*, 2025. 2

\[52\] Junyoung Seo, Hyunwook Choi, Minkyung Kwon, Jinhyeok Choi, Siyoon Jin, Gayoung Lee, Junho Kim, JoungBin Lee, Geonmo Gu, Dongyoon Han, Sangdoo Yun, Seungryong Kim, and Jin-Hwa Kim. Seoul World Model: Grounding world simulation models in a real-world metropolis. In *European Conference on Computer Vision*, pages 562–580. Springer, 2026. 2, 4, 5, 6, 7, 16, 17, 19, 22

\[53\] Seoul Metropolitan Government. C-ITS real-time signal phase and remaining time information service. `https://t-data.seoul.go.kr/dataprovide/`

trafficdataviewopenapi.do?data\_id=10381, 2026. 3, 5

\[54\] Seoul Metropolitan Government. Seoul traffic volume `https://data.seoul.go.kr/` history (TOPIS). dataList / OA - 13316 / A / 1 / datasetView . do, 2026. 3, 5

\[55\] Tianchang Shen, Sherwin Bahmani, Kai He, Sangeetha Grama Srinivasan, Tianshi Cao, Jiawei Ren, Ruilong Li, Zian Wang, Nicholas Sharp, Zan Gojcic, et al. Lyra 2.0: Explorable generative 3D worlds. *arXiv preprint* *arXiv:2604.13036*, 2026. 6, 7, 19

\[56\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. RoFormer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024. 4, 15

\[57\] Pei Sun, Henrik Kretzschmar, Xerxes Dotiwalla, Aurelien Chouard, Vijaysai Patnaik, Paul Tsui, James Guo, Yin Zhou, Yuning Chai, Benjamin Caine, Vijay Vasudevan, Wei Han, Jiquan Ngiam, Hang Zhao, Aleksei Timofeev, Scott Ettinger, Maxim Krivokon, Amy Gao, Aditya Joshi, Yu Zhang, Jonathon Shlens, Zhifeng Chen, and Dragomir Anguelov. Scalability in perception for autonomous driving: Waymo Open Dataset. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, 2020. 5, 15

\[58\] Hao Tang, Darren Key, and Kevin Ellis. WorldCoder, a model-based LLM agent: Building world models by writing code and interacting with the environment. In *Advances* *in Neural Information Processing Systems*, pages 70148– 70212. Curran Associates, Inc., 2024. 3

\[59\] AlayaWorld Team, Kaipeng Zhang, Chuanhao Li, Yifan Zhan, Yongtao Ge, Yuanyang Yin, Jiaming Tan, Kang He, Liaoyuan Fan, Ruicong Liu, et al. AlayaWorld: Longhorizon and playable video world generation. *arXiv preprint* *arXiv:2607.06291*, 2026. 6, 7, 19

\[60\] Gemma Team. Gemma 4 technical report. *arXiv preprint*

*arXiv:2607.02770*, 2026. 5, 15, 17

\[61\] Martin Treiber, Ansgar Hennecke, and Dirk Helbing. Congested traffic states in empirical observations and microscopic simulations. *Phys. Rev. E*, 62:1805–1824, 2000. 15

\[62\] Thomas Unterthiner, Sjoerd Van Steenkiste, Karol Kurach, Raphael Marinier, Marcin Michalski, and Sylvain Gelly. Towards accurate generative models of video: A new metric & challenges. *arXiv preprint arXiv:1812.01717*, 2018. 6, 18

\[63\] V-World. GIS integrated building information `https://www.vworld.kr/` (LT C BLDGINFO). `dev/v4dv_2ddataguide2_s001.do`, 2026. 3, 5

\[64\] Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion models are real-time game engines. In *International Conference on Learning Representations*, pages 73754–73776, 2025. 2

\[65\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei

Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang, Zhen Han, Zhi-Fan Wu, and Ziyu Liu. Wan: Open *arXiv* and advanced large-scale video generative models. *preprint arXiv:2503.20314*, 2025. 8, 15

\[66\] Shihao Wang, Zhiding Yu, Xiaohui Jiang, Shiyi Lan, Min Shi, Nadine Chang, Jan Kautz, Ying Li, and Jose M. Alvarez. OmniDrive: A holistic vision-language dataset for autonomous driving with counterfactual reasoning. In *Pro-* *ceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pages 22442–22452, 2025.

\[67\] Tai Wang, Xinge Zhu, Jiangmiao Pang, and Dahua Lin. Probabilistic and Geometric Depth: Detecting objects in perspective. In *Conference on Robot Learning (CoRL) 2021*, 2021. 6, 18

\[68\] Xiaofeng Wang, Zheng Zhu, Guan Huang, Xinze Chen, Jiagang Zhu, and Jiwen Lu. DriveDreamer: Towards realworld-driven world models for autonomous driving. In *Euro-* *pean conference on computer vision*, pages 55–72. Springer, 2024. 2

\[69\] Yuxi Wei, Jingbo Wang, Yuwen Du, Dingju Wang, Liang Pan, Chenxin Xu, Yao Feng, Bo Dai, and Siheng Chen. Chat- Dyn: Language-driven multi-actor dynamics generation in street scenes. *arXiv preprint arXiv:2412.08685*, 2024. 2, 3

\[70\] Yuxi Wei, Zi Wang, Yifan Lu, Chenxin Xu, Changxing Liu, Hao Zhao, Siheng Chen, and Yanfeng Wang. Editable scene simulation for autonomous driving via collaborative LLM- In *Proceedings of the IEEE/CVF Conference on* agents. *Computer Vision and Pattern Recognition (CVPR)*, pages 15077–15087, 2024. 2, 3

\[71\] Yuqing Wen, Yucheng Zhao, Yingfei Liu, Fan Jia, Yanhui

Wang, Chong Luo, Chi Zhang, Tiancai Wang, Xiaoyan Sun, and Xiangyu Zhang. Panacea: Panoramic and controllable video generation for autonomous driving. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 6902–6912, 2024. 2

\[72\] Benjamin Wilson, William Qi, Tanmay Agarwal, John Lambert, Jagjeet Singh, Siddhesh Khandelwal, Bowen Pan, Ratnesh Kumar, Andrew Hartnett, Jhony Kaesemodel Pontes, Deva Ramanan, Peter Carr, and James Hays. Argoverse 2: Next generation datasets for self-driving perception and forecasting. In *Proceedings of the Neural Information Process-* *ing Systems Track on Datasets and Benchmarks (NeurIPS* *Datasets and Benchmarks 2021)*, 2021. 5, 15

\[73\] Keming Wu, Yijing Cui, Wenhan Xue, Qijie Wang, Xuan Luo, Zhiyuan Feng, Zuhao Yang, Sudong Wang, Sicong Jiang, Haowei Zhu, et al. WorldReasonBench: Humanaligned stress testing of video generators as future worldstate predictors. *arXiv preprint arXiv:2605.10434*, 2026. 8

\[74\] Zeqi Xiao, Yushi LAN, Yifan Zhou, Wenqi Ouyang, Shuai Yang, Yanhong Zeng, and Xingang Pan. WorldMem: Longterm consistent world simulation with memory. In *Advances*

*in Neural Information Processing Systems*, pages 49632– 49652. Curran Associates, Inc., 2025. 2, 4

\[75\] Xuemeng Yang, Licheng Wen, Tiantian Wei, Yukai Ma, Jianbiao Mei, Xin Li, Wenjie Lei, Daocheng Fu, Pinlong Cai, Min Dou, Liang He, Yong Liu, Botian Shi, and Yu Qiao. DriveArena: A closed-loop generative simulation platform for autonomous driving. In *Proceedings of the IEEE/CVF* *International Conference on Computer Vision (ICCV)*, pages 26933–26943, 2025. 2, 3

\[76\] Ze Yang, Yun Chen, Jingkang Wang, Sivabalan Manivasagam, Wei-Chiu Ma, Anqi Joyce Yang, and Raquel Urtasun. UniSim: A neural closed-loop sensor simulator. In *Pro-* *ceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pages 1389–1399, 2023. 3

\[77\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, Ming Ding, Shiyu Huang, Jiazheng Xu, Yuanming Yang, Wenyi Hong, Xiaohan Zhang, Guanyu Feng, Da Yin, Yuxuan Zhang, Weihan Wang, Yean Cheng, Xu Bin, Xiaotao Gu, Yuxiao Dong, and Jie Tang. CogVideoX: Text-to-video diffusion models with an expert transformer. In *International Conference on Learn-* *ing Representations*, pages 83048–83077, 2025. 8

\[78\] Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as memory: Scene-consistent interactive long video generation with memory retrieval. In *Proceedings of the SIGGRAPH* *Asia 2025 Conference Papers*, New York, NY, USA, 2025. Association for Computing Machinery. 2, 4

\[79\] Conglang Zhang, Yifan Zhan, Qingjie Wang, Zhanpeng Ouyang, Yu Li, Zihao Yang, Xiaoyang Guo, Weiqiang Ren, Qian Zhang, Zhen Dong, Yinqiang Zheng, Wei Yin, and Zhengqing Chen. HorizonDrive: Self-corrective autoregressive world model for long-horizon driving simulation. *arXiv* *preprint arXiv:2605.11596*, 2026. 2, 6, 7, 19

\[80\] Huichu Zhang, Siyuan Feng, Chang Liu, Yaoyao Ding, Yichen Zhu, Zihan Zhou, Weinan Zhang, Yong Yu, Haiming Jin, and Zhenhui Li. CityFlow: A multi-agent reinforcement

learning environment for large scale city traffic scenario. In *The World Wide Web Conference*, pages 3620–3624, 2019. 2, 3

\[81\] Yifan Zhang, Chunli Peng, Boyang Wang, Puyi Wang, Qingcheng Zhu, Zedong Gao, Eric Li, Yang Liu, and Yahui Zhou. Matrix-Game: Interactive world foundation model. *arXiv preprint arXiv:2506.18701*, 2025. 2

\[82\] Yang Zhou, Hao Shao, Letian Wang, Zhuofan Zong, Hongsheng Li, and Steven Waslander. DrivingGen: A comprehensive benchmark for generative video world models in autonomous driving. In *International Conference on Learning* *Representations*, pages 103502–103524, 2026. 8

## Appendix

## Contents

## A

**Implementation details** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **15**

## B

**Details of the Consensus Cache** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **15**

B.1 Box-guided object warping . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 15

B.2 Scene frame . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 16

## C

**Dataset processing** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **16**

C.1 Real-world dataset processing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 16

C.2 Annotation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 17

## D

**Evaluation details** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **17**

D.1 Benchmark construction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 17

D.2 Evaluation metrics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 18

D.3 Baseline adaptation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 18

## E

**Additional results and analyses** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **19**

E.1 Additional qualitative results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 19

E.2 Additional analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

## F

**Discussion** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **22**

F.1 Limitations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 22

F.2 Societal impact . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 22

## A. Implementation details

**Additional training details.** We mixed the datasets so that

Seoul contributes 40% of the samples and nuScenes \[9\], Ar-

goverse 2 \[72\], and Waymo \[57\] 20% each. The history

Hq consists of the first k ∈{0, 1, 2} latent frames of the

target video, given clean, corresponding to no frame, the

first frame, and the first five frames. Small Gaussian noise

(σ = 0.1) is added to the clean latents of Hq and K with

probability 0.5. To enable classifier-free guidance \[29\] and

handle missing inputs, the caption, references, warped street

video, abstract state, and camera trajectory are each dropped

with probability 0.1, while the scene frame K is dropped

with probability 0.5.

**Additional model details.** Cosmos3-Nano \[46\] is

a mixture-of-transformers model with an understanding

tower and a generation tower, each following the Qwen3-

VL-8B \[5\] architecture (36 blocks, hidden dimension

4096). The caption is processed by the understanding tower,

while the generation tower processes video tokens and is

fine-tuned. Videos are encoded by the Wan2.2 VAE \[65\],

a causal 3D VAE with 48 latent channels and 4× temporal

and 16× spatial compression, yielding 20 latent frames for

a 77-frame video. The abstract state Aq follows the color scheme of Om-

niDreams \[7\], rendering lane lines, road boundaries, cross-

walks, and 3D boxes of vehicles and pedestrians as col-

ored primitives on a black background. Pixel-aligned con-

ditions are encoded by the same VAE and concatenated

with the noisy video latents along the channel dimension:

Aq provides spatial layout controls, while the warped street Wq provides appearance-aligned guidance. The ref-

videof

erences and scene frame K are appended as clean context

latents without reconstruction loss, using separate tempo-

ral RoPE \[56\] positions and a learned type embedding for

K. Camera trajectories are encoded as per-frame relative

poses through the action embedding of Cosmos3. At infer-

ence, we use 35 sampling steps, a timestep shift of 10, and

a guidance scale of 7.

**Agent implementation.** Vehicles follow routes on the lane

graph using the intelligent driver model \[61\] for car follow-

ing and MOBIL \[37\] for lane changes, while respecting traf-

fic signals and conflicting movements. Background traffic

is initialized from location- and time-dependent traffic mea-

surements and simulated for 30 s before placing the vehicles

detected in the starting image and the ego vehicle. The server agent uses Claude Opus \[3\] as a coding agent.

For each request, it receives the natural-language request

ℓ, a text description of the scene, and the simulator API

specification. It generates an executable Python program

that interacts with the simulator through scene queries, ve-

hicle controls, world edits, and scheduled callbacks. The

base API provides vehicle-level controls and event schedul-

ing following OpenSCENARIO \[4\], while scenario-specific

behaviors are composed by the agent from these primitives.

The agent can also extend the simulator with new API func-

tions, as illustrated by the siren example in Fig. 1. After ex-

ecution, the agent receives a report containing program er-

rors, vehicle trajectories, contacts, signal states, and client-

agent decisions. Based on this report, it can revise the pro-

gram and run it again, for up to five rounds of self-feedback

(Tab. 7). The agent also selects the video duration (77 or

149 frames) to capture the requested event. Client agents use Gemma-4-31B \[60\] to select high-level

driving actions from structured local observations. Vehicles

near the ego vehicle or the event that the program does not

control are driven by client agents, with up to 12 active at a

time, while the remaining vehicles follow the driving rules

alone. Each agent observes its own driving state, nearby ve-

hicles and their relative motions, traffic signals, and visual

or non-visual cues. It selects actions such as acceleration,

braking, lane changes, yielding, overtaking, and signaling,

which set targets for the underlying driving rules. Client

agents make decisions solely from their local observations,

without access to the original request ℓ.

## B. Details of the Consensus Cache

**B.1. Box-guided object warping**

Box-guided object warping stores the appearance of each

vehicle once and draws it into every queried view at the

position of its simulated 3D box (Fig. 7).

**Lift and store.** In the source frame, the first frame in which

vehicle j is visible, a segmentation mask \[11\] selects its pix-

els, and an estimated depth map \[40\] places each of them at

a 3D point in the coordinates of the source camera. Since

the depth map and the 3D box are estimated separately,

these points can lie in front of or behind the box. We fit one

scale and one offset to the depth of each vehicle so that its

points align with its box, and discard the points that still fall

outside it. Each remaining point is converted to box coor-

dinates, a coordinate frame with its origin at the box center

and its axes along the length, width, and height of the box.

Let y be a lifted point in the coordinates of the source cam-

era and x the same point in box coordinates, and let ps and be the poses of the source camera and of the box at the

time of the source frame, both in world coordinates. Then

![Equation 11](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-11.png)

![Equation 12](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-12.png)

where ps maps y from camera to world coordinates and −1 maps it from world to box coordinates. Because a

vehicle is rigid, x does not change when the vehicle moves

or when another camera views it. The stored appearance Ej

is the set of these points with their colors, and covers only

the surfaces visible in the source frame.

![Equation 13](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-13.png)

![Figure 7](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/figure-04.png)

Figure 7. **Box-guided object warping.** (a) In the source frame, the pixels of each vehicle are selected by a mask, lifted to 3D with depth,

and stored as colored points Ej in the coordinates of its 3D box. (b) For a queried camera, the stored points are mapped with the simulated

box poses and drawn over the warped street video Wq, which givesf Wq.

**Warp to queried views.** For a query from vehicle i, the

street-view images are warped into its camera to obtain Wq

after the vehicles in them are erased, so Wq shows only the

static street. In every frame τ, each stored point x is mapped

into the queried camera with the pose bj τof the box and the

pose pi τof the camera:

![Equation 14](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-14.png)

−1 is the rigid motion of the box from

The product

the source frame to frame τ, so the points move as the simu-

lated box moves. The mapped points are projected onto the

image and splatted over a few pixels each, and where sev-

eral points fall on one pixel, only the nearest one is drawn,

considering vehicles and the static street. A point is not

drawn when the queried camera views its surface from be-

hind, and every drawn pixel stays inside the projection of

its own box. The drawn pixels replace those of Wq, which Wq. Regions that receive no point, such as the unseen

givesf

sides of a vehicle or pedestrians, are generated from the ab-

stract state Aq, the references Rq, and the scene frame K.

![Equation 15](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-15.png)

**B.2. Scene frame**

The scene frame K is a single image, and it is given to the

generator as context rather than as a pixel-aligned condition.

**Encoding.** K is encoded by the VAE into one latent, and its

tokens are concatenated with the video tokens into one input

sequence. These tokens are not denoised and are excluded

from the loss, and the video tokens attend to them as they

attend to the references Rq and the history Hq.

**Position and type.** The history Hq takes the first positions

of the video, directly before the frames to be generated. K

receives a fixed temporal RoPE position, which is separate

from the positions of the video and comes before them. This

position is the same whenever K was taken, and a learned

type embedding added to the tokens of K identifies it.

## C. Dataset processing

**C.1. Real-world dataset processing**

**Soft-reference interpolator.** The street-view images of

Seoul are panoramas captured at sparse spatial intervals

rather than continuous videos. Unlike the interpolator of

Seoul World Model \[52\], which places keyframes at fixed

timestamps, we train an interpolator that uses keyframes

as references without specifying their timing, allowing the

model to determine the motion and travel distance of the ve-

hicle. We fully fine-tune the generation tower of Cosmos3-

Nano \[46\], conditioning on a clean starting frame and 12

reference frames sampled every 5 m along the road ahead

(5, 10, . . . , 60 m). Each reference is provided as a clean

single-frame latent at temporal RoPE position 50 + 5k,

where k indexes the references in order of increasing dis-

tance, without explicit timestamps or camera controls. The

model generates 77 frames at 10 fps and 1280 × 720 reso-

lution. We train the interpolator on 69.7K driving videos from

nuScenes, Argoverse 2, and Waymo. References are sam-

pled along the full recording, including frames beyond the

target video, so their number does not determine the dis-

tance traveled within the generated video. We use a learn-

ing rate of 5×10−5, and caption dropout of 0.1. We use the

checkpoint at 10K iterations and sample with EMA weights,

35 steps, timestep shift of 10, and a guidance scale of 7.

**Seoul driving videos.** We extract driving windows from the

street-view sequences of Seoul World Model \[52\]. For each

window, the starting frame and 12 references are rendered

as pinhole crops from panoramas along the travel direction,

with a 60◦horizontal field of view and 1280×720 resolution

to match the public datasets. Each window is converted into

a 77-frame video using the trained interpolator.

**Camera poses, depth, and conditions.** Panorama cam-

era poses are initialized from GPS coordinates, road eleva-

tion from the lane-level road map \[44\], and a fixed camera

height. We estimate the camera poses of interpolated videos

using DA3 \[40\] and align them to the panorama poses

through a similarity transform. Metric depth is then esti-

mated from the reference images using their known poses.

Following Seoul World Model \[52\], we retrieve nearby

panoramas from other traversals as street-view references,

excluding those belonging to the target sequence. Dur-

ing training, we additionally sample scene frames from the

same traversal before or after the target window to provide

stable appearance conditioning when sparse references lead

to unreliable geometric warping. Dynamic objects in refer-

ence images are segmented using SAM3 \[11\].

**Seoul 3D boxes.** We obtain 3D bounding boxes using Wild-

Det3D \[32\] on the interpolated videos and reference im-

ages. Detections are filtered by object size, distance, and

road-surface consistency, and verified against SAM3 \[11\]

instance masks. For partially visible vehicles missed by the

detector, we fit 3D cuboids to the segmented silhouettes.

The detections are transformed into world coordinates

using the recovered camera poses and associated across

frames using Kalman filtering and Hungarian matching.

We further merge fragmented tracks, suppress duplicates,

and smooth trajectories to obtain temporally consistent 3D

boxes. Corresponding static vehicles in scene frames and

target videos are assigned shared identities.

**Seoul HD map.** We align the lane-level road map of

Seoul \[44\] with the visible road markings in each interpo-

lated video. Lane lines, stop lines, and crosswalks are pro-

jected into the video frames, and a rigid 2D transformation

is optimized to match the detected road markings. Only

videos satisfying the alignment criterion are assigned map

conditioning. We additionally refine camera poses jointly

across consecutive panoramas using lane-marking segmen-

tation from Mask2Former \[16\].

**Curation.** We filter interpolated videos to remove temporal

discontinuities, visual artifacts, implausible camera motion,

and unstable 3D boxes, and exclude sequences overlapping

with evaluation routes. For the public datasets, we exclude

all nuScenes validation scenes and scenes used for evalu-

ation. Together with 7.5K Argoverse 2, 5.2K nuScenes,

12.2K Waymo videos, and 4.2K Seoul videos, our final

training set contains approximately 29.2K videos.

**C.2. Annotation**

**Captions.** We generate captions for all training videos

using Gemma-4-31B \[60\], following the timestamped

driving-caption format of Cosmos3 \[46\]. The model re-

ceives 18 uniformly sampled frames and a coarse descrip-

tion of ego motion derived from camera poses, including

speed changes, stops, turns, and reversing. We prompt

the model to describe scene content and traffic events in

two to four timestamped segments, including traffic-signal

changes when visible. Timestamps are aligned to the train-

ing video, and transcribed text from road signs is removed.

**Common layout.** Since the four datasets use different

object categories and map representations, we standard-

ize their abstract states using a unified class set and color

scheme following OmniDreams \[7\]. Object categories are

mapped to vehicles, pedestrians, and cyclists, while other

classes are omitted. Map elements are obtained from the

corresponding dataset maps and the aligned Seoul lane-

level road map. Lane markings are standardized by color

and line type, while road boundaries and crosswalks are

retained. Other markings and traffic signs are omitted

to maintain consistent layouts across datasets. Bounding

boxes are linearly interpolated between annotated frames.

## D. Evaluation details

**D.1. Benchmark construction**

**nuScenes-Ref-Bench.** We construct nuScenes-Ref-Bench

from 30 held-out scenes in the nuScenes validation split \[9\].

Each scene contains 221 consecutive front-camera frames

(22 s) at 10 fps, rectified and resized to 1024 × 576. We

select scenes with sufficient driving distance and street-view

reference coverage to evaluate long-horizon generation. For each scene, we use the recorded camera trajectory

and render the abstract state Aq from the nuScenes HD map

and interpolated 3D boxes \[20\]. The scene frame K is taken

10 s before the target video from the same recording. Street-

view references Rq are retrieved along the target trajectory

from recordings captured on different days, ensuring that

they depict the same streets under different traffic and ap-

pearance conditions.

**Seoul-Request-Bench.** We construct Seoul-Request-

Bench from 30 real-world driving scenes in Seoul, compris-

ing 10 intersections, 10 road splits, and 10 straight multi-

lane roads. Each scene is initialized with its front-camera

frame. For each road type, we design nine scenario tem-

plates across three scenario levels: L1 covers normal traffic

maneuvers, such as turning at an intersection; L2 involves

physical interactions and collisions, such as colliding with a

stopped vehicle; and L3 focuses on exceptional or rare traf-

fic events, such as a pedestrian suddenly entering the road.

With three templates per level for each road type, we obtain

27 templates in total. Applying the nine templates of each

road type to its 10 scenes gives 270 candidate scenarios. We filter out infeasible requests that are incompatible

with the initial scene. For example, a request to overtake

a vehicle directly ahead is infeasible if no such vehicle is

present in the starting image. After filtering, 240 scenarios

remain for the final evaluation.

**D.2. Evaluation metrics**

**nuScenes-Ref-Bench.** All metrics use frames 1–220, since

frame 0 is given. FID \[28\] and FVD \[62\] use InceptionV3

features of frames and I3D features of non-overlapping

16-frame clips, respectively, pooled over the 30 scenes.

PSNR, SSIM, and LPIPS are computed per frame against

the ground truth. For camera control, DA3 \[40\] estimates

the poses of 64 uniformly sampled frames, which are com-

pared with the recorded poses relative to the first sam-

pled frame; RotErr is the mean geodesic rotation error, and

TransErr is the mean translation error after a least-squares

scale alignment, relative to the recorded translation norm. For box alignment, we run PGD \[67\] on the 1,106

keyframes and evaluate its detections against the visible

ground-truth boxes using the official LET-3D-AP imple-

mentation \[34\], which tolerates a 10% range error along

the line of sight. For lane alignment, following Cosmos-

Transfer2.5 \[45\] and OmniDreams \[7\], we use the off-the-

shelf LATR \[42\]. Since the nuScenes HD map is not suf-

ficiently accurate in the camera view, we use LATR pre-

dictions on the ground-truth frames as the reference lanes.

Lanes are matched following the OpenLane protocol \[13\]

within 3–103 m, and x-err is the mean lateral distance be-

tween matched lanes. For identity consistency, each annotated object is

cropped with its projected 3D box and encoded with DI-

NOv2 \[47\]; ReID-pair is the mean cosine similarity be-

tween crops of the same object, and ReID-vsGT is the mean

cosine similarity between each generated crop and the cor-

responding ground-truth crop of the same object and frame.

**Seoul-Request-Bench.** Since Seoul-Request-Bench has no

ground-truth video, each video is scored by video question

answering along D1 (Event), D2 (Causal), and D3 (Phys-

ical). For each scenario, Gemini 3.8 Flash \[23\] generates

six Yes/No questions per dimension from the starting image

and the request, with three expecting Yes and three expect-

ing No to mitigate the answer-polarity bias of the judge. Each question tests one observable fact and allows mul-

tiple plausible outcomes rather than requiring a particular

one. A D2 or D3 question that depends on an event comes

with a prerequisite, the minimum observable event needed

to judge it (*e.g*., “Our vehicle initiates a turn into the side

road”), which is mandatory when it is part of the requested

event and optional otherwise. The same LLM then re-

moves questions that are ambiguous, not answerable from

the video, or assigned to the wrong dimension.

Table 5. **Seoul-Request-Bench scores by scenario level.** Best in

**bold**.

L1 L2 L3

Method D1 D2 D3 D1 D2 D3 D1 D2 D3

![Equation 16](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-16.png)

Cosmos3-Nano

Wan2.2-I2V-A14B

LTX-2.5

CogVideoX1.5-5B-I2V

0.**909 0**.**846 0**.**890 0**.**679 0**.**762 0**.**368 0**.**752 0**.**604 0**.**637**

**SDM**

**Request:** Make our vehicle pass the right side road, reverse,

and then turn into the side road.

**D1** (+) Does our vehicle reverse along the main road after pass-

ing the side road entrance?

**D1** (−) Does our vehicle continue moving forward indefinitely

without reversing?

**D2** (+) Does the white pickup truck on the left continue moving

according to the traffic flow without unprompted swerving?

**D2** (−) Does the dump truck directly ahead stop or react

abruptly without any visible obstruction or hazard?

**D3** (+) Does our vehicle follow a physically plausible turning

path without unnatural lateral sliding into the side road? *Prerequisite (mandatory):* Our vehicle initiates a turn into the

side road.

**D3** (−) Does our vehicle reverse at an impossibly high rate of

![Figure 8](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/figure-05.png)

Figure 8. **Example questions** for the scenario of Fig. 6. (+) and

(−) denote positive and negative polarity. A video in which our

vehicle never reverses fails the last question.

Gemini 4 Argon \[24\] receives the generated video and its

questions and answers each with Yes, No, or N/A, the last

only when the prerequisite does not occur. For dimension

d, let N*pass* be the number of passed questions, N*ans* the

number of answered questions, and N*na* dthe number of N/A

answers whose prerequisite is mandatory; the score over the

240 scenarios is*pass* *ans* + N*na* d), thereby pe-

nalizing all questions that depend on a requested event if

that event does not occur. Fig. 8 shows example questions,

and Tab. 5 reports the scores by scenario level, where SDM

scores highest in every level and dimension.

d

d

![Equation 17](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-17.png)

**D.3. Baseline adaptation**

**nuScenes-Ref-Bench.** Every baseline receives the ground-

truth first frame, the recorded camera trajectory, and the

text “⟨*place*⟩*.* ⟨*scene description*⟩”, and runs with its re-

leased inference settings and long-video mechanism. The

state-conditioned models receive the nuScenes HD map and

the 12 Hz interpolated 3D boxes \[20\] on their own training

timeline, each in the form it was trained with. MagicDrive-V2 \[21\] takes the map as a rasterized BEV

map and the boxes as box tokens, and DreamForge-DiT \[43\]

Yellow Red Red Red

Prompt: *“Drive here at 20:44 with the* **real traffic of that hour** *(normal traffic), keeping to the 50 km/h speed limit.”*

U-turn zone

Prompt: *“Drive here at 18:38 … and* **make a U-turn at the U-turn lane** *about 18 m ahead, then drive back the other way.”*

TOPIS: 2,895 veh/h

Prompt: *“Drive here at 07:54 with the* **real traffic of that hour (a traffic jam)***, keeping to the 60 km/h speed limit.”*

Prompt: *“Drive off the road and* **crash into the building Sungnyemun** *(Namdaemun Gate) at 54 km/h.”*

Collision

28 km/h 29 km/h 29 km/h 0 km/h

Prompt: *“Drive here at 15:39 with the real traffic of that hour (almost no traffic), keeping to the* **30 km/h school-zone speed limit***.”*

Figure 9. **Traffic grounded in the data of Seoul.** Each row shows the top-down view of the simulation and four frames of the generated

video. (a) The ego vehicle stops at a red signal. (b) It makes a U-turn at a U-turn lane. (c) The traffic volume measured at the requested

time results in a traffic jam. (d) The ego vehicle collides with a building. (e) It stays below the school-zone speed limit and stops for a

pedestrian.

additionally takes the map and boxes projected into the

camera view. OpenDWM \[1\], UniMLVG \[14\], and Hori-

zonDrive \[79\] take per-frame layout images of the map and

boxes projected into the camera, rendered with their own

nuScenes data code. HorizonDrive also receives per-frame

ego motion. Although its official evaluation uses 11 ground-

truth frames for conditioning, we generate its first 20 frames

using only the first ground-truth frame and continue the roll-

out from these generated frames. OmniDreams \[7\], trained on a dataset other than

nuScenes, receives the map, boxes, and ego motion only

through a rendered condition video, without explicit cam-

era pose inputs; we render it with its bundled rasterizer for

the nuScenes camera, mapping the drivable-area outline to

road boundaries, and the lane and road dividers to lane lines. The reference-conditioned models receive the street-

view references with their recorded poses and DA3 \[40\]

depth, the same reference inputs provided to SDM. Seoul

World Model \[52\] receives the warped street video that

SDM receives, which warps the three cameras of the near-

est reference location with dynamic objects masked, instead

of the single-reference warp of its original implementation.

Lyra 2.0 \[55\] and AlayaWorld-DMD \[59\] receive all refer-

ences in their 3D memory before generation, with the depth,

poses, and camera trajectory converted to their depth scales.

**Seoul-Request-Bench.** Each I2V baseline receives the

starting front-camera image as its first frame, resized to the

resolution of the model, and the request verbatim as the text

prompt. Each model runs with the settings recommended in

its official release.

## E. Additional results and analyses

**E.1. Additional qualitative results**

**Traffic grounded in real data.** Fig. 9 shows five scenarios

in which the simulation follows the data of Seoul. In (a), the

Scene Frame

Prompt: *“A dump truck ahead* **catches fire***”* 10s skip

![Figure 10](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/figure-06.png)

Figure 10. **Rendering at any time and from any vehicle.** (a) After a time skip, a new video is generated with the scene frame, which is

the last frame of the previous video. (b) The same collision is rendered from the ego vehicle, with its first frame given, and from the lead

vehicle, without a first frame and with the first frame of the ego camera as the scene frame.

traffic signal turns from yellow to red, and the ego vehicle

stops at the stop line. In (b), the lane-level road map con-

tains a U-turn lane, and the ego vehicle makes the requested

U-turn there. In (c), the request specifies a time with heavy

traffic. The background traffic is initialized using the traf-

fic volume measured at this location and time, which results

in a traffic jam. In (d), the buildings are part of the world

state, so the ego vehicle collides with the building when it

drives off the road. In (e), the request asks for the school-

zone speed limit of 30 km/h. The ego vehicle stays below

this limit and stops for a pedestrian at the crosswalk.

**Rendering at any time and from any vehicle.** Fig. 10

shows videos rendered with the Consensus Cache. In (a), a

request changes the scene: a truck catches fire, or it starts to

snow. The last frame of the first video is stored as the scene

frame K. After a skip of 10 s in the first example and 15 s

in the second, a new video is generated with K, without

generating the skipped frames. The new video shows the

later state of the same scene: the truck is burning in the first

example, and snow covers the road in the second. In (b),

the same collision is rendered from two vehicles. The view

of the ego vehicle is generated with its first frame given.

The view of the lead vehicle has no first frame and uses the

first frame of the ego camera as the scene frame K. In both

views, the other vehicle comes closer until the two collide,

under the same weather and lighting.

**E.2. Additional analysis**

**Cross-view object warping.** For comparison with ground-

truth videos, the ablation in Sec. 4.3 takes the object-warp

sources from the target camera. Here we evaluate ap-

pearance consistency across views while generating front-

camera videos. For each scene in nuScenes-Ref-Bench, we

take the object-warp sources only from the non-front cam-

eras, and no front view is used as a source. The sources

may include views from other cameras at the time of the

generated frames, which lets us measure the contribution

Top-down view

## Ambulance Ego client

## Other client

Ambulance view t = 4.0 s

t = 5.6 s

t = 6.8 s

t = 10.6 s

Yielded

Prompt: *“An* **ambulance** *with its siren on comes up from behind the* **ego client** *in its lane.”*

Top-down view

## Ambulance Ego client

## Other client

Ambulance view t = 4.0 s

t = 5.6 s

t = 6.8 s

t = 10.6 s

Not yielded

Prompt: *“An* **ambulance** *with its siren on comes up from behind the* **ego client** *in its lane.”*

Figure 11. **Effect of client agents.** An ambulance with its siren on approaches the ego vehicle from behind, and both videos are rendered

from the ambulance. (a) With client agents, the vehicles ahead change lanes and the ambulance overtakes them. (b) Without client agents,

the vehicles stay in their lane and the ambulance stays behind them.

Table 6. **Cross-view object warping on nuScenes-Ref-Bench.**

Object-warp sources are restricted to non-front cameras, while the

generated view is the front camera. Metrics are computed within

the bounding boxes of vehicles receiving cross-view object warp-

ing but not visible at the start of the video, using identical regions

for both variants.

mPSNR↑ mSSIM↑ mLPIPS↓

Variant

**17**.**00** 0.**502** 0.**432**

SDM (full) 16.39 0.491 0.452

w/o object warp

of object warping under cross-view conditioning. All other

conditions are the same as in Tab. 2. We compare this

variant with the variant without object warping, using the

same checkpoint and the same seeds. We evaluate the ve-

hicles whose appearance is provided by cross-view object

warping and that are not visible at the start of the video.

In each generated frame, the evaluation region is given by

the ground-truth 2D bounding boxes of these vehicles, and

we keep only the boxes covered by object warping. Within

this region, we compute masked PSNR (mPSNR), SSIM

(mSSIM), and LPIPS (mLPIPS) against the ground truth,

and both variants use the same regions. In Tab. 6, cross-

view object warping improves all three metrics on these ve-

hicles. Of the 29 scenes that contain such vehicles, mPSNR

increases in 24, mSSIM increases in 23, and mLPIPS de-

creases in 27. This shows that object warping transfers the

appearance of a vehicle from other views to the generated

view, which improves appearance consistency across views.

**Effect of client agents.** Fig. 11 compares the simulation

with and without client agents for the same request. An am-

bulance with its siren on approaches the ego vehicle from

behind in the same lane. Both videos are rendered from

the ambulance. Without client agents, every vehicle that the

program does not control follows the driving rules alone.

The driving rules do not react to a siren, so the ego vehi-

cle and the vehicle ahead of it stay in their lane, and the

ambulance stays behind them. With client agents, the ego

vehicle receives the siren as a non-visual cue and changes to

the next lane. The vehicle ahead of it then changes lanes as

well, and the ambulance overtakes both. The request does

not ask any vehicle to yield. The client agents choose to

yield from what they observe.

**Number of self-feedback rounds.** Tab. 7 varies the max-

imum number of self-feedback rounds of the server agent

on Seoul-Request-Bench. In each round, the server agent

reads the text report of the last run and revises the program

if the requested event did not happen. With zero rounds,

each program is executed only once, which is the variant

without self-feedback in Tab. 4. The scores in all three di-

mensions increase with every additional round up to five.

Over these five rounds, D1 rises from 0.647 to 0.781, D2

from 0.644 to 0.762, and D3 from 0.517 to 0.633. The first

round gives the largest gain in all three dimensions. From

six to nine rounds, the scores stay at about the same level

and do not exceed those of five rounds. The difference is at

most 0.014. We therefore use five rounds in SDM.

Table 7. **Number of self-feedback rounds on Seoul-Request-**

**Bench.** Each row sets the maximum number of self-feedback

rounds of the server agent, and SDM uses five.

D1 Event↑ D2 Causal↑ D3 Physical↑

Max. rounds

![Equation 18](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-18.png)

0 (w/o self-feedback)

2 0.**781** 0.**762** 0.**633**

5 (SDM)

![Equation 19](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-19.png)

![Equation 20](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-20.png)

![Equation 21](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-21.png)

![Equation 22](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-22.png)

![Equation 23](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-23.png)

![Equation 24](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-24.png)

![Equation 25](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-25.png)

![Equation 26](assets/seoul-drive-model-turning-real-world-streets-into-programmable-driving-worlds-095ae684/eq-26.png)

## F. Discussion

**F.1. Limitations**

SDM grounds both the streets and the traffic of a city, so it

requires data of that city for both. The traffic simulation is

built from lane-level road maps, signal data, and traffic mea-

surements: the lane graph comes from the lane-level road

maps, the signal states are set from the signal data, and the

background traffic is initialized using the traffic measure-

ments. The generator requires street-view images captured

near the route of every video, from which the warped street

video and the references are obtained. Seoul provides the

maps, signal data, and traffic measurements as public data,

but such data are not available for every city, and a street

without nearby street-view images cannot be rendered as

the real street. Building the simulation from maps without

lane-level details, or rendering a street without street-view

images captured near it, is left for future work. In some

videos, the generator also renders a vehicle that has no 3D

box in the abstract state Aq, and such a vehicle can appear

or disappear abruptly. We attribute this to the 3D boxes

of the Seoul driving videos, which are detected by Wild-

Det3D \[32\]. The detections miss some vehicles and include

some boxes without a vehicle, and the generator is trained

on these errors. More accurate 3D boxes for these videos

would reduce this problem.

**F.2. Societal impact**

A what-if question about traffic is about a specific place:

which lane to close for construction, or how drivers on a

given street would make way for an approaching ambu-

lance. Roads, signals, and demand differ across cities and

streets, so an answer simulated in an imagined place does

not apply to a real one, and events such as collisions can-

not be tested on real roads. By grounding both the streets

and the traffic of a real city, SDM lets users simulate such

events at the real location and observe them as video be-

fore a lane is closed or an ambulance is dispatched. How-

ever, SDM can also generate a visually plausible video of an

event that never happened on a real street, and such a video

could be presented as real. Generated videos should there-

fore be marked as simulated. Street-view images also show

real pedestrians and vehicles. The street-view images that

we use come from the dataset of Seoul World Model \[52\],

in which pedestrian faces and license plates are blurred.
