---
title: "OpticsLab: Can LLM Agents Run Laboratory Experiments?"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.13082"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:12:28+00:00"
tags: []
---

# OpticsLab: Can LLM Agents Run Laboratory Experiments?

_Original: https://arxiv.org/pdf/2612.13082_

**Hongjin Qian**1, **Jingsong Gao**2, **Lei Xiong**1,3, **Yuyang Hu**3, **Guanting Dong**3, **Yutao Zhu**3, **Zhicheng Dou**3, **Zheng Liu**1,∗

1Beijing Academy of Artificial Intelligence, 2Kansas State University, 3Renmin University of China

∗Corresponding author

Rapid advances in reasoning and agentic capabilities are pushing large language models (LLMs) across the frontiers of science, even prompting claims of AI-assisted solutions to Millennium Prize Problems such as Navier–Stokes and the Riemann Hypothesis. Yet in experimental science a sound argument is not enough: answers must be won at the bench from noisy, imperfect instruments under a finite budget, and reported with an error bar that covers the truth. Moving evaluation from reasoning to hands-on experimentation, we introduce **OPTICSLAB**, an interactive benchmark testing whether LLM agents can run laboratory experiments. OpticsLab simulates tabletop optics through a fast four-layer forward-physics engine that covers geometric routing, wave propagation, light–matter interaction, and detection, while injecting six classes of real-world imperfections: fabrication tolerances, mount offsets, actuator backlash, thermal drift, detector noise, and irreversible optical damage. Spanning 20 laboratory topics grounded in published experiments, monographs, and metrology standards, the benchmark procedurally instantiates tasks under hidden physical states that serve directly as verifiable ground truth, enabling deterministic grading without an LLM judge. Expert protocols reviewed by optics specialists solve 92–100% of each topic’s instances. We further validate the simulator against real laboratory data: calibrated on one measurement, it accurately predicts a second, held-out measurement. Evaluating 18 closed- and open-weight LLMs shows that running laboratory experiments remains far from solved: even the best-performing model we evaluated, Claude Opus 5.5, passes only around half of the tasks under strict calibration and scores zero when assembling complex setups from scratch on our hardest topic, while smaller open-weight models barely succeed at all.

**Correspondence:** {chienqhj, zhengliu1026}@gmail.com

 **Homepage:** https://runlab.live

**Code & Environment:** https://github.com/qhjqhj00/OpticsLab

**(a) Leaderboard (18 Models × 200 Tasks)**

Mean Proc (%) — knowing Pass Rate (%) — doing

## Closed-Weight Large Open-Weight

**Open-Weight (20B–120B)**

100

**≤ 4.5% Pass Rate**

## The Knowing–Doing Gap

86

83

**Neon 90.6% → 43.5% (Opus 55.0%)**

80

78

78

80

**55.0**

**43.5**

**41.5**

**39.0**

40

**19.5**

20

**16.0**

**14.5** **12.0** **10.0** **9.0** **8.0**

**4.5** **2.0**

**1.5** **0.5** **0.5** **0.0** **0.0**

## (b) Top-Model Specialization Across Labs

GPT-6.2 Sol Gemini 4 Neon Claude Opus 5.5

**Opus 88%**

T11 Monochromator

**Opus 81%**

T9  White-Light Interf.

**Opus 75%**

T12 Wavefront AO

**Sol 75%**

T19 Z-Scan Kerr

**Opus 56%**

T10 BBO Phase-Match

**Neon 31%**

T1  Free-Table SFG

**Neon/Sol 31%**

T4  Multi-Fault Diag.

**Neon 75%**

T13 5-DOF Fiber

**Neon 75%**

T20 Optical Tweezers

Pass Rate (%)

**Figure 1** Results on the 200-task OpticsLab evaluation set (20 optical laboratories, 18 models). **(a) The knowing–doing**

**gap:** Mean Proc measures *knowing* the experimental procedure, whereas **Pass Rate** measures *doing* the experiment to a physically accurate, calibrated result. Every model shows a wide gap between the two, even inverting top rankings: Claude Opus 5.5 leads in Pass Rate (55.0%) despite lower Mean Proc than Gemini 4 Neon (83.5% vs. 90.6%), while 20B–120B open-weight models reach at most 4.5%. **(b)** The top three models specialize in different regimes.

## Inter- Physics- Hidden

**Budget /** **Scored** **Benchmark** **Domain** **Environment** **active** **generated** **systematics** **irreversible** **error bar**

*Frontier-model headline evaluations* ✗ ✗ ✗ ✗ HLE† Multidisciplinary Static QA ✗ ✗ ✗ ✗ ✗ GPQA Diamond† Phys./chem./bio. Static QA ✗ ✗ ✗ ✗ ✗ FrontierScience Phys./chem./bio. Static QA + rubric ✓ ✗ ✗ ✗ ✗ SWE-bench Software Code repository ✓ ✗ ✗ ✗ Terminal-Bench† Software / systems Container sandbox ✓ ✗ ✗ ✗ Terminal-Bench-Science† Computational science Container sandbox ✓ ✗ ✗ OSWorld† Computer use Desktop GUI ✓ ✗ ✗ τ-bench Customer service Simulated user + API ✗ ✗ ✗ ✗ GDPval† Professional work Deliverable + expert grading

![Equation 1](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-01.png)

![Equation 2](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-02.png)

![Equation 3](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-03.png)

![Equation 4](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-04.png)

![Equation 5](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-05.png)

*Scientific-agent benchmarks* ✗ ✗ ✗ ✗ ScienceAgentBench Data-driven discovery Static datasets ✗ ✗ ✗ ✗ ✗ BioBasicsBench Wet-lab biology Raw experimental records ✓ ✗ ✗ ✓ ✗ WhatWorkedBench ML workflows Precomputed config. grid ✓ ✗ ✓ ✗ Autonomous Science Bench Bio./chem./materials Replayed measurements ✓ ✓ ✗ TwinLab-Bench Phys./life/eng. LLM twin of lab records ✓ ✗ ✓ ✗ SlowLab Agriculture Simulated greenhouse ✓ ✓ ✗ Physics First Exam Undergrad. physics 3D visual lab sim. ✓ ✓ ✗ ✗ ✗ DiscoverPhysics Physics N-body simulator ✓ ✓ ✗ ✗ AgentOptics Optical comm. Real devices ✓ ✓ ✗ Guo et al. (2026) Catalysis Real robotic lab

![Equation 6](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-06.png)

![Equation 7](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-07.png)

![Equation 8](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-08.png)

✓ ✓ ✓ ✓ ✓ **OPTICSLAB (ours)** **Optics (20 labs)** **Physics-simulated lab**

**Table 1** OpticsLab compared with benchmarks used in recent frontier-model evaluations and with recent scientific-agent benchmarks (cited in Section 1). The check-mark columns follow the four steps of closed-loop experimental science defined in Section 1: acting, observing, iterating, and concluding.†Reported in recent frontier-model announcements or system cards (Anthropic, 2026; OpenAI, 2026b). ✓yes, ◦partial, ✗no.

**Introduction** 1

Science ultimately answers to experiment, and physics is the clearest case: even a compelling physical theory remains provisional until observation bears it out, just as the Higgs mechanism, proposed in 1964 (Higgs, 1964), awaited nearly five decades for confirmation at the Large Hadron Collider (ATLAS Collaboration, 2012; CMS Collaboration, 2012). Recent progress in large language models (LLMs) has concentrated on reasoning-centered science: models now construct machine-checked proofs in Lean (de Moura and Ullrich, 2021), and AI-assisted solutions have been claimed for Millennium Prize Problems such as Navier–Stokes and the Riemann Hypothesis (OpenAI, 2026c; Alpöge, 2026). In purely theoretical domains, a valid argument *is* the answer. In experimental science, a sound argument is not enough: answers must be won from imperfect instruments under noise, hidden systematics, and a finite budget. Pushing scientific AI beyond theory therefore raises a direct question: *can LLMs do experimental science?*

LLMs learn science from its written record of textbooks, papers, and worked solutions, which documents *what* is known far more thoroughly than *how* experiments produced that knowledge. Real experimentation forms a closed loop: an experimenter decides what to measure, operates instruments, inspects noisy readouts, updates hypotheses, and repeats until a measurement and error bar can be reported. We call this process **Closed-Loop** **Experimental Science (CLES)**. Every step of CLES poses a challenge that static text does not teach:

- **Acting.** No observation is handed over, so the agent must choose its own measurements and adapt each step to earlier outcomes, deciding which probes are worth their cost and when to stop.

- **Observing.** Apparatus adds random noise and undocumented systematic biases; systematic biases cannot be averaged away and must be exposed and cancelled with reference measurements and careful design.

- **Iterating.** Laboratory time, samples, and equipment are finite, and a careless action can destroy hardware or samples, so the agent must budget its effort and check safety limits before risky steps.

- **Concluding.** An experimental answer is a physical measurement, meaningful only with an error bar that covers both statistical and systematic error (JCGM, 2008); an error bar too narrow to cover the truth misleads everyone who builds on the result.

Consequently, an LLM can master the principles behind an experiment yet fail to carry out the experiment at the bench. We call this mismatch between knowing and doing the **knowing–doing gap**. Static reasoning benchmarks cannot expose the knowing–doing gap; measuring the gap requires an environment that responds faithfully to arbitrary experimental actions, runs fast enough for thousands of episodes, and retains verifiable ground truth.

Existing benchmarks cover at most fragments of CLES (Table 1). Headline science evaluations for frontier models, such as HLE, GPQA, and FrontierScience (Phan et al., 2025; Rein et al., 2024; Wang et al., 2026a), pose fixed questions that test what a model knows, not what a model can find out empirically. Interactive agent benchmarks for coding, computer use, and professional work, such as SWE-bench, Terminal-Bench, OSWorld, τ-bench, and GDPval (Jimenez et al., 2024; The Terminal-Bench Team, 2025; Xie et al., 2024; Yao et al., 2024; Patwardhan et al., 2025), as well as the computational workflows of Terminal-Bench-Science (The Terminal- Bench-Science Team, 2026), operate in deterministic software sandboxes with nothing physical to measure and mistakes that can usually be undone. Scientific-agent benchmarks either supply pre-collected data (Chen et al., 2025; OpenAI, 2026a) or let an agent query recorded measurements, precomputed outcome grids, LLM-simulated surrogates of past laboratory logs, or simulated long-horizon campaigns under a budget (Ning et al., 2026; Wen and Liu, 2026; Wan and Zhu, 2026; Ding and Feng, 2026); none confronts the agent with imperfect instruments or grades the error bar reported at submission. Physics First Exam (Cai et al., 2026) comes closest, letting agents operate simulated undergraduate apparatus with simple zero offsets and random fluctuations, but it grades only the reported value. Robotic and instrument-control laboratories (Boiko et al., 2023; Wang et al., 2026b; Guo et al., 2026) execute real physical experiments but take minutes to days per step, far too slow for standardized evaluation at scale. No existing testbed combines research-level experiments, instruments that are physically faithful down to their drifts and failure modes, and grading of the reported error bar against exact ground truth in a fast, interactive environment.

We instantiate CLES in **tabletop optics**, the laboratory practice of shaping and measuring laser light with lenses, mirrors, crystals, and detectors mounted on an optical table. The optical table is the working bench of much of modern experimental physics, from atomic physics and quantum optics to spectroscopy and precision metrology, and it is a demanding instance of CLES: detectors record only intensity, so phase and hidden offsets must be inferred through deliberate actions, while drift, backlash, and optical damage punish careless operation. Its physics can also be simulated exactly and quickly, its instruments carry well-documented imperfections, and its workflow of aligning, calibrating, measuring, and fitting carries over to many other bench sciences. On this basis we build a four-layer physics engine (Figure 3): a geometric layer determines whether light arrives, a propagation layer evolves the optical field, a light–matter layer models nonlinear interaction and sample damage, and a detection layer converts fields into instrument readouts. Instrument interfaces mirror actual benchtop operations, and six types of laboratory error enter at the three interfaces of an experiment (the world, actuation, and observation), each in a static systematic form and in a dynamic or irreversible form.

On this physics engine we construct **OPTICSLAB**, a benchmark of 20 laboratory topics grounded in published experiments, textbooks, and metrology standards (Table 2), ranging from assembling a nonlinear-optics setup on a free table to calibrated metrology on dedicated instruments. Each topic is instantiated under many hidden physical states, which yields a 200-task evaluation set and a disjoint set of tasks reserved for agent development. Because the hidden physical states serve directly as ground truth, scoring is deterministic and requires no LLM judge (Figure 4): **Mean Proc** measures procedural adherence, and **Pass Rate** requires both a physically accurate result and an error bar that covers the true value. We verify the benchmark in three ways. First, an expert protocol solves 92%–100% of each laboratory’s instances, and optics specialists reviewed all protocols to incorporate hands-on laboratory practice. Second, we test the simulator against experiment: it reproduces published measurements (Section E.1), and on a separate validation topic, fitting only instrument nuisances (noise statistics and an unpolarized background) on one measurement lets it predict a second, unseen measurement of real laboratory data within tolerances set in advance (Section 5.6). Third, when all instruments are withheld, an LLM passes no task, confirming that textbook knowledge alone cannot solve the tasks.

Evaluating 18 closed- and open-weight LLMs on the 200-task evaluation set shows that running laboratory experiments remains far from solved (Figure 1), yielding four main findings:

- **Even the best-performing model solves only half of the benchmark.** Claude Opus 5.5 passes roughly half of the tasks overall and solves none on its weakest topic, which requires assembling a complex setup from scratch. Below the top four models, performance drops off a cliff: every remaining model passes fewer than

one task in five, and open-weight models with 20B–120B parameters solve almost none. These rankings hold under our strict calibration criterion; under looser criteria, Gemini 4 Neon and GPT-6.2 Sol overtake Opus 5.5 because they reach the physical target more often (Section 5.5).

- **Procedural adherence far outstrips calibrated results.** For every model, Mean Proc substantially exceeds Pass Rate: agents follow experimental steps far more often than they deliver an accurate measurement with a calibrated error bar, directly confirming the knowing–doing gap.

- **Agents diverge sharply in laboratory strategy and physical safety.** Frontier agents polarize into frugal *planners*, which take deliberate, economical actions and excel at calibrated metrology, versus persistent *searchers*, which probe iteratively and perform better when building setups or isolating faults. Weaker models, especially open-weight ones, frequently take reckless actions that irreversibly damage optical samples, a hazard that closed-weight models consistently avoid.

- **Real instruments are noisier than the default simulation.** On a separate validation topic checked against raw laboratory data, the simulator reproduces a held-out scan once only instrument nuisances are fitted, and the real instrument turns out to be noisier than our default simulation, with larger pulse-to-pulse fluctuations and an extra unpolarized background.

In summary, our main contributions are threefold: (1) we formulate **Closed-Loop Experimental Science** and build **OPTICSLAB**, an interactive optics laboratory powered by a four-layer physics engine, six types of laboratory error, and 20 literature-grounded topics; (2) we evaluate 18 closed- and open-weight LLMs, showing that even the best-performing model we evaluated solves only half of the tasks, that procedural adherence consistently outstrips calibrated measurement, and that agents diverge sharply in experimental strategy and sample safety; and (3) we show that the benchmark is solvable, physically faithful, and robust: expert protocols solve nearly every task, the simulator reproduces published and real laboratory measurements, and the findings hold under controlled ablations.

**Related Work** 2

Standard scientific evaluations test static problem **Scientific knowledge and reasoning benchmarks.** solving across multitask and school-to-graduate exams (Hendrycks et al., 2021; Lu et al., 2022; Wang et al., 2024; He et al., 2024; Rein et al., 2024), expert multidisciplinary and research-level mathematics problems (Phan et al., 2025; Glazer et al., 2024; Wang et al., 2026a), or white-box scientific coding and formal proof verification as in SciCode and OpenPhysics-Bench (Tian et al., 2024; OpenRSI Foundation, 2026; de Moura and Ullrich, 2021). All such benchmarks supply clean, fully specified inputs and grade a symbolic or computational answer without requiring the model to acquire physical measurements.

Multi-turn agent suites evaluate ReAct-style tool execution (Yao et al., **Interactive agent benchmarks.** 2023) across codebases (Jimenez et al., 2024), terminals (The Terminal-Bench Team, 2025), web and desktop interfaces (Zhou et al., 2024; Xie et al., 2024), tool-use dialogues (Yao et al., 2024), general assistant tasks (Liu et al., 2024; Mialon et al., 2024), professional deliverables (Patwardhan et al., 2025), and codecompliant physical-engineering designs (Han et al., 2026). Research-oriented extensions cover machine-learning engineering (Huang et al., 2024; Chan et al., 2025), paper replication (Starace et al., 2025), computational workflows (The Terminal-Bench-Science Team, 2026), and offline scientific data analysis (Chen et al., 2025; OpenAI, 2026a). Because actions operate purely on deterministic software or pre-collected files, no physical quantity is measured and no instrument requires calibration.

Interactive discovery environments such as Science- **Simulated and interactive scientific discovery.** World (Wang et al., 2022) and DiscoveryWorld (Jansen et al., 2024) simulate hypothesis testing via scripted game rules rather than physical laws or noisy sensors, while rigid-body physics engines (Todorov et al., 2012; Bakhtin et al., 2019) target motor control and intuitive mechanics rather than precision metrology. Recent budgeted experimentation suites return outcomes from precomputed configuration grids (Ning et al., 2026), replayed experimental tables (Wen and Liu, 2026), LLM-emulated laboratory twins (Wan and Zhu, 2026), or a simulated year-long greenhouse campaign whose experiments cannot be undone (Ding and Feng, 2026).

DiscoverPhysics (Wiemann et al., 2026) asks agents to infer the laws of simulated N-body worlds whose physics deliberately departs from our own, but its trajectories carry no instrument flaws and its answers are graded by prediction error and an LLM judge rather than a reported error bar. Closest to our setting, Physics First Exam (Cai et al., 2026) recreates 110 undergraduate physics experiments as 3D laboratories that agents operate through screenshots, with zero offsets and random fluctuations on the instruments, and grades the reported value alone. OpticsLab instead targets research-level optics, computes every observation live from first-principles wave optics with injected hardware systematics, grades calibrated error bars, and is validated against raw laboratory data.

End-to-end research agents automate wet-lab chemistry **AI scientists and self-driving laboratories.** execution (Boiko et al., 2023; Bran et al., 2024), computational discovery pipelines (Lu et al., 2024; Schmidgall et al., 2025), and multi-agent hypothesis generation (Gottweis et al., 2025), complementing robotic self-driving laboratories in materials synthesis (Burger et al., 2020; Szymanski et al., 2023; Abolhasani and Kumacheva, 2023). Within physics, search and reinforcement-learning algorithms have designed quantumoptics setups (Krenn et al., 2016; Melnikov et al., 2018), tuned ultracold-atom cooling online (Wigley et al., 2016), and aligned a single optical interferometer in Interferobot (Sorokin et al., 2020); AgentOptics (Wang et al., 2026b) drives real optical-communication devices through standardized tool calls, scoring whether commands execute correctly rather than whether a measurement is accurate. A recent stress test of LLM agents in a 45-workstation robotic chemistry laboratory found that only 3.3% of trials produced executable workflows and that experimental feedback triggered local parameter changes but no redesign of the method (Guo et al., 2026), echoing the knowing–doing gap we measure. Physical hardware, however, requires minutes to days per step and offers no exact ground truth, precluding reproducible multi-model benchmarking at scale.

Uncertainty estimation in neural networks (Guo et al., 2017) and LLMs (Ka- **Uncertainty and calibration.** davath et al., 2022; Lin et al., 2022; Tian et al., 2023; Xiong et al., 2024) typically evaluates how well stated probabilities track discrete classification accuracy under proper scoring rules (Gneiting and Raftery, 2007). Physical experimentation instead demands a continuous metrological error bar combining statistical scatter with residual systematic uncertainty (JCGM, 2008), which OpticsLab evaluates directly against simulator ground truth.

**Tabletop Optics as an Experimental Domain** 3

A tabletop optics experiment starts from a laser on a vibration-isolated table. Mirrors, lenses, waveplates, gratings, crystals, and samples sit on adjustable mounts and stages along the beam path, and detectors such as photodiodes, cameras, and spectrometers record the outcome. The experimenter’s goal is either to measure a hidden physical quantity, such as a mirror reflectivity or a material’s dispersion, or to bring the setup into a target state, such as a laser beam coupled into a fiber. This section describes the real laboratory that OpticsLab models; Section 4 describes how we simulate it. Readers new to optics can find a self-contained primer on tabletop optics and experimental metrology in Section A, and a detailed description of each laboratory, with its apparatus, physics, and expert protocol, in Section B.

Optical hardware shapes four properties of a light beam (Figure 2): **What the experimenter controls.** its spatial profile (where the beam goes and how tightly it is focused), its polarization (the direction in which the field oscillates), its spatial phase (which governs interference, resonance, and diffraction), and its spectral phase (when each color arrives, which governs ultrashort pulses and nonlinear frequency conversion). Tightly focused light also exerts force on microscopic particles, which the optical-tweezers laboratory T20 exploits through the beam’s spatial profile. Every laboratory of OpticsLab is grouped by the property it mainly controls, and the 20 laboratories cover all four (Table 2).

Detectors record only intensity, so phase, the property that carries **What the experimenter observes.** most of the information in interference and pulse measurements, is never read directly; instruments that report a phase, such as the reflection-phase scan of T7, infer it from intensity signals, as a heterodyne or Pound–Drever–Hall readout does. Hidden instrument offsets are likewise invisible in any single reading. The experimenter must therefore act: move a stage, rotate a waveplate, insert a reference, or scan a frequency, and infer the hidden quantity from how the intensity changes. Choosing these actions is the *Acting* step of CLES.

**What the Experimenter Controls  (Four Properties of a Light Wave)**

## 1. Spatial Profile

## 2. Polarization

## 3. Spatial Phase

Path, focus & optical force

Field oscillation direction

Interference & wavefronts

Linear

Elliptical Fringes Wavefront Chirped pulse Short pulse

Lens Focus / trap

Waveplate

Where the beam travels, how tightly it focuses, and

Direction of electric-field oscillation and reflection

Wavefront shape, cavity resonance, interference,

force on tiny particles

at optical surfaces

and grating diffraction

## Controls: lenses, mirrors,

## Controls: waveplates,

## Controls: mirrors, gratings,

**5-axis alignment stage**

## polarizers, incidence angle

## deformable mirror

## What the Experimenter Observes

## Indirect Observations Only

## 4. Spectral Phase

Pulses & frequency mixing

Path checks & brightness sensors

## 1. IR viewing card (coarse beam-path check)

Checks if an invisible beam arrives or clips an edge.

## 2. Intensity sensors (power meter, camera, spectrometer)

**Same brightness**  *I* ∝⟨|E|2⟩

Phase & offsets vanish in one reading

Shifted wave phases

Arrival time of each color (pulse chirp) and nonlinear

frequency conversion

## Why closed-loop action is essential:

Scan stages, angles, or references and track how brightness responds to uncover phase and offsets.

## Controls: gratings, delay

## stage, nonlinear crystal

**Figure 2** What an experimenter controls and observes on an optical table. **Left (1–4):** hardware shapes four properties of a light beam that organize the 20 laboratories. **Right:** observations come only from an infrared viewing card for coarse path checks and from detectors that record brightness (time-averaged intensity I ∝⟨|E|2⟩), which erases wave phase in any single reading and requires closed-loop adjustment.

In laboratory T7 (Section B.3.1), the agent must **Running example: characterizing an optical cavity.** determine how sharp the resonances of a two-mirror Fabry–Pérot cavity are (its finesse), the reflectivity of the input mirror, and whether the cavity is under- or over-coupled. A textbook-driven approach sweeps the laser frequency once, reads the depth of the reflection dip, and reports the fit residual as the error. This approach fails in three ways: the resonances are so narrow that a coarse sweep steps over them, the dip depth is identical for under- and over-coupled cavities, and the cavity drifts between scans. An expert first sweeps coarsely to locate neighboring resonances, then zooms onto several individual peaks while tracking the drift, measures the reflection *phase* across a resonance to tell the two coupling regimes apart, and reports an error bar that includes the drift. Even a single-cavity measurement like this one exercises all four steps of CLES.

Real apparatus departs from the textbook in ways **Why a real lab is hard, and how experts cope.** that experimentalists handle with established practice. Table 3 (Section 4) lists the imperfections that OpticsLab injects and the countermeasure an expert applies to each. None of these countermeasures appears in a textbook derivation, yet each is necessary for a correct result; together they make up the *Observing*, *Iterating*, and *Concluding* steps of CLES.

**The OPTICSLAB Environment** 4

**Task Formulation** **4.1**

Each task is a budgeted, partially observable decision process. At reset, a random seed draws hidden parameters θ = (θtarget, θnuis): θtarget is the quantity to measure or the specification to reach, and θnuis collects the instrument errors of Table 3. The agent sees only the task goal, nominal component specifications, and tool costs. At step t, an action at updates the bench state xt+1 ∼T (xt, at; θnuis), returns a noisy observation yt = W(xt+1; θ) that mixes target and nuisance, and costs c(at) laboratory hours from a hard budget∑︁

tc(at) ≤Bk. Exceeding a safety limit, such as the damage intensity of the sample in T19, destroys the sample permanently. The episode ends when the agent calls submit, which freezes the final bench state xT and the claimed values with uncertainties (ˆθ, ˆσ). Solving a task requires interleaving two kinds of action within one budget: *epistemic* actions that expose or cancel nuisances, such as baselines, drift bracketing, low-power checks, and one-sided stage approach, and *pragmatic* actions that move the bench toward the goal.

**Simulation Engine** **4.2**

Every measurement composes four layers (Figure 3, top): **Four physics layers.**

![Equation 9](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-09.png)

**Controls** →**Sensors** **D /** Bk **Lab** **Task Goal** **Key Hidden Nuisance**

## 1. Spatial Profile (3 labs)

Lenses, stage →Profiler, cavity E / 8.0h Lens focal tol., rail thermal drift Place & tune 2 lenses on a rail to mode-match T5 a laser beam into a cavity (≥96%)

Lens, 5-DOF stage →Camera, PM E / 5.0h Swap lens & align a 5-axis stage to couple a Wrong lens, tilt walk-off, backlash T13 tilted beam into a µm-core fiber

z-stage, piezo →QPD PSD, temp E / 0.12h Calibrate trap stiffness κ, detector scale, & Near-wall drag, diode roll-off T20 bead radius in water optical tweezers

## 2. Polarization (3 labs)

3 waveplates →6-state analyzer E / 5.5h Measure unknown input polarization & tune Retardance tol., mount T6 3 waveplates to hit target state (≥99.6%) zero-offsets λ/angle scans →Reflectometer E / 2.75h Scan reflection vs. wavelength & angle to Multi-order nd fringe ambiguity T8 invert dielectric film thickness d and index n

Sample in/out, θ →RAE spectra H / 3.5h Calibrate optical offsets & invert absorbing Polarizer δP & compensator δC T14 thin-film (n, k, d) via ellipsometry

## 3. Spatial Phase (8 labs)

Freq. zoom →Trans./refl./phase E / 4.8h Scan a 2-mirror resonator to measure finesse, Under- vs. over-coupled symmetry T7 mirror R1, and coupling regime

Arm block, plate, A/B →Spectro. H / 1.65h Stage jitter, ISO glass-melt shift Measure a nanometer step height & identify a T9 dispersive glass plate via white-light fringes

Lamps, filters, slits →Scan trace Cubic dial warp, 2λ/3λ UV ghosts

H / 2.5h Calibrate a grating monochromator dial, T11 reject UV higher-order ghosts, & measure linewidth

8-ch DM →WFS + Science PSF H / 10.0h Calibrate an 8-channel deformable mirror & DM rotation, WFS-to-PSF NCPA T12 correct aberrations to Strehl ≥0.99

Pump align, OCs →Power meter 2-axis pump misalignment (10× E / 6.5h Align pump beam & swap output mirrors to T15 measure laser loss δi, gain K, and Psat loss) Mount θ, RF f/P →Order PM E / 2.0h Calibrate acousto-optic Bragg angle offset, Unknown crystal vs, RF overdrive T16 sound speed vs, RF π-power, and length L

Clock, iris, stroke →Interferogram Encoder error, HeNe cosine tilt

E / 1.1h Calibrate reference clock & iris to resolve T17 multimode laser lines via Fourier interferometry

HWP, pixel LUT →Order camera Unknown LC axis, pixel crosstalk

E / 1.2h Align waveplate & calibrate nonlinear pixel T18 phase LUT on an SLM to build a blazed grating

## 4. Spectral Phase (6 labs)

48 SKUs, stages →Spectro., X-corr H / 16.0h **\[Free-Table\]** Build a 2-arm setup from scratch Additive 3rd-order chirp + delay T1 to narrow broadband IR into 515 nm green

Gratings, roof →Autocorrelator H / 12.0h **\[Free-Table\]** Build a double-pass grating Groove mismatch locks \> 260 fs T2 compressor to compress stretched pulses

Sample in/out →Band arrival τ(ω) H / 10.5h **\[Free-Table\]** Measure 2nd- & 3rd-order Hidden coating; catalog disabled T3 dispersion of a sealed coated window

Align, move, set →PM, IR card H / 7.0h **\[Free-Table\]** Diagnose & repair 1–2 hidden Upstream fault masks downstream T4 faults on a broken 2-arm SFG beamline

Stage θ, λ, retro →SHG scan H / 4.5h Wrong label, backlash, catalog Calibrate a mislabelled nonlinear crystal’s cut T10 angle & length; predict out-of-band angle shift

Atten., z-scan →Knife-edge, PM H / 2.0h Profile focal waist & run safe Z-scans below **Irreversible sample burn** (Idmg) T19 damage limit to measure Kerr n2 and β

**Table 2** The 20 laboratories of OpticsLab, grouped by the property of light they mainly control. D: difficulty (Hard or

Easy, defined in Section 4.5); Bk: laboratory-hour budget. Each T# links to its full description in Section B.

Here Ein is the field emitted by the light source, x is the bench state produced by the agent’s actions (component placements, stage positions, and instrument settings), θ collects the hidden target and nuisance parameters of Section 4.1, and y is the instrument reading returned to the agent; the composition is the observation function W of Section 4.1. The geometric layer G decides whether light arrives, tracing 2D ray paths with mount collisions and aperture clipping. The propagation layer P evolves beam size, polarization, wavefront, and spectral phase through free space and linear elements. The light–matter layer N models frequency mixing (T1, T4, T10), laser gain saturation (T15), and self-focusing with irreversible damage (T19), and reduces to the identity in linear laboratories. The detection layer D converts fields into noisy intensities with instrument broadening, dark offsets, and glitches. The factorization mirrors laboratory troubleshooting: no signal points to G, a distorted beam or pulse to P, failed conversion or damage to N, and biased traces to D.

Errors enter at the three interfaces of an experiment—world, actuation, and observation— **Six error types.** each in a static and a dynamic or irreversible form (Figure 3, bottom; Table 3). The static errors \[E1\]–\[E3\] are fixed per seed: component tolerances, coarse placement with stage backlash, and mount offsets, dark

**Part I: Four-Layer Forward Physics Chain** y = (D ◦N ◦P ◦G)(Ein, x; θ) **Illustrated on** T1 **Chirped-SFG**

**1.** G**: Geometric Boundary** **3.** N**: Light–Matter Coupling** **4.** D**: Observation Degradation** **2.** P**: Linear Field Evolution**

*“How does spectral phase evolve?”*

*“Does the beam arrive?”*

Roof 100 →85 mm

**Arm A: Stretcher (**+GDD)

SF11

*“What new field is generated?”*

*“What does the agent observe?”*

![Equation 10](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-10.png)

515 **nm**

**BBO (41 slices)**

glitch

## Agent

![Equation 11](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-11.png)

CA erf clip

**1030 nm** **fs Amp**

## Arm B: Treacy Pair ()

OBB check

![Equation 12](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-12.png)

- Opposite chirp GDDA ≈−GDDB

- 217-pt FFT pulse propagation

- T5–T20: ABCD, Jones, Zernike, FP

- 2.4×1.8 m 2-level table (48 SKUs)

- OBB mount collision & erf clipping

- 21-wavelength exact ray routing

## Tools

No

pedestal

- Phase ϕ lost (intensity |E|2only)

- Slit IRF, qualitative view\_beams

- Costs lab\_hours; hides truth θ

- Chirp cancellation 85 →1.2 cm−1

- T19: Kerr n2, 2PA β, damage limit

- Linear metrology: N = Id

**Part II: Six-Type Realistic Error Matrix (**3 **Closed-Loop Interfaces** × 2 **Uncertainty Regimes)**

**Interface 1: World (Apparatus)** **Interface 2: Actuation (Control)** **Interface 3: Observation (Sensors)**

**\[E1\] Fabrication & Melt Tolerances**

**\[E2\] Coarse/Fine Tier & Backlash**

## Static

## Systematics

- T1: BBO cut ±0.5◦, groove ±0.05%

- ISO 12123 glass melt ∆nd (T9)

- Catalog-vs-world Sellmeier (T10)

- Hand move ±0.2 mm, ±0.05◦(T1–T4)

- Fine micrometer ±2 µm, ±0.002◦

Needs calib., dark sub. & 1-side preload

- Reversal deadband BacklashAxis (8 µm)

**\[E4\] Thermal Drift & Rerun**

**\[E5\] Source Jitter & Damage Redline**

![Equation 13](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-13.png)

## Dynamic &

## Irreversible

- HVAC thermal LabDrift(h) over hours

- Shifts cavity/interferometer phase

- K=3 perturbed reruns at submit

- Source chirp ±3000 fs2, λ0 ± 2 nm

- Beam pointing jitter ±0.2 mrad

- Irreversible crystal burn (T19)

Needs ABBA, Huber fit, safe ramp & 1σ

**\[E3\] Zero-Offsets & Dark Pedestals** deadband

- Stage zero ±0.5 mm; mount α0, δP, δC

- Uncalibrated DC dark baseline

- Slit IRF broadening & BS dispersion

+DC

**\[E6\] Shot Noise & Sparse Glitches**

## burn!

- ∼2.5% Poisson/readout noise

- 1.2%–4% cosmic-ray outlier spikes

- Breaks unweighted OLS; needs 1σ

**Figure 3** The OpticsLab environment, illustrated on T1 (free-table chirped sum-frequency generation). **Top:** every measurement passes through four physics layers, geometry (G), propagation (P), light–matter coupling (N), and detection (D), without exposing the hidden state θ. **Bottom:** six error types \[E1\]–\[E6\] enter at the world, actuation, and observation interfaces, each in a static and a dynamic or irreversible form; Table 3 lists the countermeasures.

**Table 3** Error types of Figure 3, plus the time budget and uncertainty requirement, with the expert countermeasure and the CLES step each exercises.

## Error Imperfection What goes wrong

## Expert countermeasure CLES step

Fabrication tolerances Components deviate from their nominal Measure the component in situ instead of Observing \[E1\] focal length, reflectivity, or thickness. trusting the label.

Actuator backlash A stage lands at different positions Approach every point from the same Observing \[E2\] depending on the direction of approach. direction.

Offsets and baselines Mounts and detectors read with an Record a reference or dark baseline and Observing \[E3\] unknown zero offset or dark signal. subtract it.

Thermal drift The setup changes slowly while Alternate reference and sample readings in Observing \[E4\] measurements are taken. A–B–B–A order.

Optical damage Characterize the focus at low power before Iterating Intense light permanently destroys a crystal \[E5\] or sample. increasing it.

Noise and glitches Readings scatter, with occasional outliers. Repeat readings and fit robustly. Observing \[E6\] — Finite lab time Every scan and adjustment costs time from Scan coarsely first, then zoom in where it Iterating a fixed budget. matters.

Combine statistical and systematic error Concluding — Uncertainty budget Fit scatter alone understates the true error. (GUM Type A ⊕Type B (JCGM, 2008)).

baselines, and finite sensor resolution. Repeated readings cannot average them away. The dynamic and irreversible errors \[E4\]–\[E6\] arise during the episode: thermal drift \[E4\] accumulates with laboratory hours, and at grading the final bench is re-simulated K=3 times under perturbed drift; an action that sends intense light through a crystal or sample can damage it irreversibly \[E5\]; and readings carry shot noise, shot-to-shot source fluctuations, and 1.2%–4% non-Gaussian outliers \[E6\].

**Laboratories and Tools** **4.3**

The 20 laboratories come in two bench types. The four **free-table** laboratories (T1–T4) provide a 2.4 m × 1.8 m two-level breadboard with 48 component types, including gratings, glass blocks, nonlinear crystals,

**End-to-End Closed-Loop Evaluation  (T1: Narrowband 515 nm SFG)** **Zero Answer-Key Matching · Zero LLM Judge · Forward Physics**

## 1  Input vs. Hidden State

## 2  Closed-Loop Lab Interaction

## Public Prompt & Catalog

**LLM Agent Policy (t=1..T, ΣΔh ≤ 16h)**

1. measure('cross\_corr','m0') \[-1.50h\]

## • Goal:

515 nm SFG, ≤ 1.8 cm−1

2. place('grating\_1600', ...) \[-0.25h\]

FWHM, keeping pulse energy.

3. move('rm2') → measure('pm')\[-0.50h\]

**• Budget:** 16.0 h; 2.4 × 1.8 m

2-level table (100/85 mm).

**Action** *at*

**Noisy Data** *ot* **(traces/arrays)**

(−Δ*ht* h)

**• Catalog:** 48 SKUs (gratings,

glasses, BBOs, mirrors, BS).

**Simulator:** *y* = (∘∘∘)(*E*in, *xt*; *θ*\*)

## • Costs:

place 0.25h, spec 0.5h,

- OBB collisions & Gaussian aperture clip

- 21-λ 2-level trace + 41-slice BBO SFG

x-corr 1.5h, compute 0.0h.

## Sample Raw Observations:

## STRICT BLACK-BOX BARRIER

cross\_corr → {'1026':-101,'1034':+97} power\_meter → 0.012 ... → 418.6 mW spectrometer → 200-pt noisy I(ν) cannot\_simulate('4.2°\>3°') → 0h cost

## Hidden State θ\* (Locked)

**• Source chirp (T1\_019):**

Φ2=+20.99ps2, Φ3=−0.121ps3

## • Part tolerances:

BBO 22.94° (label 23.4°)

Groove density ±0.05%

Raw trace (+glitch)

1

## • Mechanics & drift:

±0.2 mm/0.05°, backlash

HVAC thermal LabDrift(h)

## • Sensor corruption:

2.5% shot + dark + glitches

−6 −3 Δν̃ around 19,479 cm−1

## 3  Agent Deliverable

## 4  Deterministic Grading

**A. Built Layout** *sT*

**Step 1: K = 3 Drift Reruns**

Placed SKUs, (x, y, α) & tilts (assembly jitter preserved):

- Perturb *sT* 3× (±25 μm, ±26 μrad thermal drift).

- Blocks lucky noisy spikes: *w*1. . 3 = \[1.20, 1.19, 1.14\] → *w*\* = 1.18 cm−1 (*E* ≥50%)

## BBO

**Step 2: Primary — Pass Rate**

Needs spec & GUM calibration: 1 Physical Spec (meets\_spec): *w*\*= 1.18 ≤1.8 & *E* OK  ✓ 2 Uncertainty Calibration: |1.05 −1.18| ≤1 ̂*σ* (0.35) ✓ ̂*σ* ≤*σ*max (no bloat) ✓ 0 \< (All T1–T20: | ̂*y* −*y*\*| ≤1 ̂*σ*)

**15 optics (***sT*)

**B. Claim ± 1σ**

submit( claims = { 'fwhm':  1.05, 'sigma': 0.35 # ±1σ }, report = 'Dual-Treacy; GDD/TOD cancelled; 4x rm2 delay scan' )

**Step 3: Process — Mean Proc**

Action-log rubric ∈ \[0, 1\]:

- Characterized Port B      ✓

- Flip-mirror probes (≥ 3)  ✓

- Delay & BBO tilt scans    ✓ → Separates steps vs. Pass!

Constructive Solvability Witnesses vs. Answer Keys:   Reference protocols (expert\_t\*.py) are NEVER used as grading answer keys. T3 & T5–T20 compare claims against exact truth θ\* (17/20 non-oracle solvers, 92%–100% pass); T1, T2, T4 forward-simulate any built layout.

**Figure 4** Evaluation of one episode (T1\_019). **(1)** The agent receives the goal, budget, component catalog, and tool costs; the per-seed physical parameters θ⋆stay hidden in the simulator. **(2)** Actions change the bench and return noisy sensor traces within the 16 h budget. **(3)** submit freezes the built layout and the claims ˆy ± ˆσ. **(4)** A deterministic scorer, with no LLM judge and no answer key, re-simulates the final layout under K=3 drift perturbations and computes Pass Rate and Mean Proc.

beamsplitters, mirrors, stages, and apertures, plus 7 diagnostic instruments (Section D). The agent chooses components, positions, and angles to build a setup from scratch (T1–T3) or to locate and repair faults in a prebuilt beamline (T4). The sixteen **dedicated-instrument** laboratories (T5–T20) fix the optical layout, as on a commercial instrument, and let the agent operate stages, waveplates, mirrors, filters, lamps, and deformable actuators. Across all laboratories, the agent controls more than 85 hardware items through more than 35 instrument interfaces.

Tools fall into five families: *actuation* tools change the hardware and cost laboratory hours; *measurement* tools read the instruments and cost laboratory hours; *data* tools, available in seven laboratories (T9–T11, T17–T20), store dense scans and run generic peak, spectrum, and curve fits at no cost; *inspection and* *math* tools show the layout and run sandboxed computation at no cost; and submit ends the episode. A configuration outside the simulator’s validity range, such as an excessive beam-crossing angle, returns a warning and refunds the time cost.

**Evaluation** **4.4**

Every episode is graded by deterministic physics, not by matching text or a prescribed layout (Figure 4).

A task passes only if the result meets its specification *and* every claimed uncertainty is calibrated: **Pass Rate.**

Pass = I \[︁ \]︁ (2) meets\_spec ∧(claim\_calibration = 1.0) .

For laboratories that tune a bench, meets\_spec must hold in all K=3 drift-perturbed re-simulations, so a fragile setup cannot pass by luck. claim\_calibration equals 1.0 only when every claimed quantity satisfies |ˆyj −y⋆ j| ≤ˆσj and 0 \< ˆσj ≤σmax,j; the upper bound rules out vacuously wide error bars, and a missing

uncertainty scores 0. Agents are asked to report an uncertainty for every claim, and a task passes only if every claim’s ˆσ interval covers the truth. In a real experiment, the residual error combines random scatter with bounded systematic effects such as thermal drift, backlash, zero offsets, and fabrication tolerances, so a complete uncertainty budget combines both (GUM Type A and Type B (JCGM, 2008)). Such a budget covers the true value reliably, as the expert protocols show (Section 4.5), whereas reporting the scatter of a fit alone understates the error and fails. Each σmax,j is hidden from the agent and set at about 3×–10× the meets\_spec accuracy tolerance (Section H), so reasonable GUM budgets stay well below it while meets\_spec independently blocks inaccurate estimates. Section 5.5 shows how the ranking changes under looser criteria. **Pass@**b%B counts only tasks passed within b% of the budget and measures experimental efficiency.

Deterministic rubrics over the action log score, in \[0, 1\], whether the agent executed the essential **Mean Proc**. experimental steps, such as recording reference baselines, nulling a wavefront sensor, or probing intermediate stages of a beamline. Comparing Mean Proc with Pass Rate separates knowing the procedure from delivering a calibrated measurement. We also report two continuous scores in \[0, 1\], averaged over tasks. **Cal** measures how well the error bars cover the truth: each claimed quantity scores 1 if |ˆyj −y⋆ j| ≤ˆσj (the criterion used for Pass), 0.5 if the error lies within 3ˆσj, and 0 otherwise or when ˆσj is missing or exceeds σmax,j; a task’s Cal is the mean over its claims. **Norm** measures the physical result itself as a laboratory-specific weighted sum of outcome terms, such as the accuracy of each measured quantity, the efficiency or width reached by a built setup, and the correctness of categorical diagnoses. Each accuracy term falls log-linearly from 1 at the expert protocol’s 68% error to 0 at a clearly failed error, so Norm gives partial credit where Pass gives none; in many laboratories it also includes the calibration score with a weight of 0.1–0.3.

Neither Pass nor Cal uses the expert protocol: both compare **The expert protocol is not an answer key.** the claims with the simulator’s ground truth θ⋆, and built setups are judged by forward simulation, so any valid procedure or design can pass. The protocol enters grading only through Norm, where its error sets the scale. Matching the capability of whoever wrote a protocol therefore does not imply passing, because the protocols were developed with the ground truth visible: each draft was run on many seeds, its errors were compared with θ⋆, and the step responsible was revised until the protocol passed reliably (Section 4.5). An evaluated agent has none of this feedback. It sees only noisy instrument readings, gets one episode per task, and cannot undo a damaged sample, so it must find, and verify, a working procedure from the measurements alone. Failing agents often know the relevant physics (Table 6): one computes that full pulse energy gives about 300 GW/cm2and still scans the sample at full energy despite the stated damage risk, and another normalizes a signal with a loss model it derived rather than with a measured reference. This is the gap between knowing the physics and running a calibrated experiment that OpticsLab measures.

**Validity and Splits** **4.5**

Every laboratory has an expert reference protocol that passes 92%–100% of seeds. In 17 of the **Solvability.** 20 laboratories (T3, T5–T20), the protocol uses only the agent’s public tools and no hidden information; on their 152 evaluation tasks it passes 97.6% of independent noise trials on average, with laboratory means of 90%–100%. In the three open-ended design and repair laboratories (T1, T2, T4), the protocol is initialized with hidden information only to establish that the target is reachable. Optics specialists reviewed the protocols for all 20 laboratories. The protocols calibrate the Norm scale but are never used as answer keys (Section 4.4).

The T1 simulator reproduces published experimental spectra under a pre-registered **Physical credibility.** gate, with 5 of 6 curves within tolerance (Section E.1), which T4 inherits through the same physics chain; T10 matches the measured BBO phase-matching angle, and the remaining laboratories agree with analytical limits to within 10−6–10−15. Built-in negative controls confirm that skipping a calibration step causes failure, and 50-seed audits check each laboratory’s statistics (Section C). With all instruments withheld (BLIND=1), DeepSeek-V4.1-Flash-1017 passes 0 of 100 tasks (five per laboratory) and never reaches the target value even without a calibrated error bar.

We further check the simulator against raw laboratory data on an additional **Validation against real data.** topic, T21 (vector N+ 2air lasing (Gao et al., 2026)), and report the results in Section 5.6.

Before any model was run, a structural rule labels 10 laboratories **Hard**: the four free-table laboratories **Splits.** T1–T4, and the six dedicated laboratories whose measurement couples several systematics, has multi-branch phase ambiguities, or risks irreversible damage (T9, T10, T11, T12, T14, T19; Section C). The other 10 are **Easy**; in fiber coupling (T13), for example, backlash and drift slow the alignment but do not confound the measured beam parameters. Of the 1,000 tasks (50 per laboratory), 200 form the evaluation set (16 per Hard and 4 per Easy laboratory), and the disjoint 800 form Train-800 for agent development without test leakage. Within each laboratory, evaluation instances are chosen without consulting any model output, preferring those where a naive open-loop procedure fails by the widest margin, so the evaluation set is harder than a random draw.

**Experiments** 5

We evaluate 18 LLMs on the 200-task evaluation set and organize the results around the first three of the four findings stated in Section 1: even the best-performing model solves only half of the tasks (Section 5.1), models know the procedure but cannot deliver the result (Section 5.2), and models behave very differently in the lab (Section 5.3). We then trace one task in detail (Section 5.4) and test whether the findings survive five changes (Section 5.5): removing the privileged information of an early pilot, adding a web search tool, relaxing the calibration threshold, providing curve-fitting tools, and showing agents rendered images of the table. Finally, we validate the simulator against real laboratory data, which gives the fourth finding (Section 5.6).

We evaluate six closed-weight models (Claude Opus 5.5, Gemini 4 Neon, GPT-6.2 Sol, GPT-6.1 **Setup.** Terra, Qwen4-Max, and Claude Sonnet 5.5), six large open-weight models (GLM-5.3, Hy4-Flash, DeepSeek- V4.1-Flash-1017, Step-5, MiniMax-M3.1-Flash, and GLM-5.3-Flash), and six open-weight models from 20B to 120B parameters (Qwen3.8-27B, Qwen3.6-35B-A3B, Gemma-4-26B-A4B, GPT-OSS-120B, Gemma-4-31B, and GPT-OSS-20B), for 3,600 episodes in total. Claude, Gemini, and GPT models run in their vendors’ agent harnesses (Claude Code, Antigravity, and Codex CLI), GLM-5.3 runs in OpenCode, and the remaining models run through a common API harness; every harness exposes only the laboratory tools, with shell, file-system, and web access disabled. Running DeepSeek-V4.1-Flash-1017 in Claude Code instead of the API harness on 40 tasks leaves its results essentially unchanged (5 versus 4 passes, the same 11 physical targets reached; Section J). A single deterministic scorer grades all runs, and every timeout or crash counts as a failure. Section I reports interaction statistics (turns, tool calls, wall-clock time, and tokens) and the estimated API cost of each model.

**Even the Best-Performing Model Solves Only Half of the Tasks** **5.1**

Table 4 and Figure 1(a) show that Claude Opus 5.5 leads with 55.0% Pass Rate, followed by Gemini 4 Neon (43.5%), GPT-6.2 Sol (41.5%), and GPT-6.1 Terra (39.0%). On the same tasks, Opus 5.5’s lead over each of the other models is significant (paired exact McNemar test, p ≤0.017), whereas Neon, Sol, and Terra cannot be separated (p ≥0.36; Section G). Below these four models, performance drops sharply: the other two closed-weight models pass 16.0%–19.5%, large open-weight models 2.0%–14.5%, and open-weight models with 20B–120B parameters at most 4.5%. The cliff persists when the pass criterion is relaxed (Section 5.5).

The model-by-laboratory matrix (Figure 5; per-laboratory **Difficulty varies sharply across laboratories.** counts in Table 16, Section F) groups the 20 laboratories into three tiers by task structure; difficulty, measured by the mean Pass Rate of the five strongest models, rises from tier to tier. **Tier I** laboratories reduce to direct scans and closed-form inversions (T18, T5, T17, T7, T6; mean 70%), and here even large open-weight models gain traction. **Tier II** laboratories require multi-step calibrated metrology or nonlinear and spatial control (T11, T9, T14, T12, T8, T16, T19, T10, T15, T20, T13; mean 42%); most open-weight models fall to near zero on the Hard ones. **Tier III** laboratories require building or repairing a setup on the free table (T2, T3, T4, T1; mean 25%). These tiers describe the results after the fact and are distinct from the Hard/Easy split (Section 4.5), which was fixed before any model was run. Individual laboratories overlap across tiers: grating compression (T2, 55%) is the easiest free-table task, and the metrology laboratories T11 and T9 exceed several Tier I laboratories. On T1, only Gemini 4 Neon (5/16) and GPT-6.2 Sol (2/16) pass any task, and Claude Opus 5.5 passes none, although it leads overall.

## Pass Rate (%)

## Model All Hard

**Easy** **Pass@75%B** **Mean Proc** **Norm** **Cal**

*Closed-weight models* Claude Opus 5.5 0.835 0.790 **55.0** **51.9** **67.5** **40.5** **0.790** Gemini 4 Neon 43.5 38.8 62.5 13.0 0.786 **0.906** **0.865** GPT-6.2 Sol 41.5 41.3 42.5 4.0 0.857 0.828 0.751 GPT-6.1 Terra 39.0 33.1 62.5 8.5 0.799 0.727 0.726 Qwen4-Max 19.5 14.4 40.0 9.5 0.781 0.687 0.628 Claude Sonnet 5.5 16.0 13.8 25.0 8.0 0.779 0.649 0.636

*Large open-weight models* GLM-5.3 4.0 0.586 **14.5** **10.0** **32.5** **0.767** **0.631** Hy4-Flash 12.0 7.5 30.0 0.722 0.513 0.554 **4.5** DeepSeek-V4.1-Flash-1017 10.0 5.0 30.0 1.0 0.739 0.556 **0.601** Step-5 9.0 5.6 22.5 2.5 0.671 0.417 0.381 MiniMax-M3.1-Flash 8.0 4.4 22.5 2.5 0.670 0.492 0.503 GLM-5.3-Flash 2.0 0.0 10.0 0.5 0.640 0.320 0.333

*Open-weight models, 20B–120B* Qwen3.8-27B 0.6 **4.5** **20.0** **3.5** **0.583** **0.284** **0.282** Qwen3.6-35B-A3B 1.5 2.5 0.0 0.545 0.185 0.207 **1.3** Gemma-4-26B-A4B 0.5 0.0 2.5 0.5 0.478 0.138 0.108 GPT-OSS-120B 0.5 0.6 0.0 0.0 0.514 0.129 0.121 Gemma-4-31B 0.0 0.0 0.0 0.0 0.500 0.213 0.196 GPT-OSS-20B 0.0 0.0 0.0 0.0 0.338 0.077 0.066

**Table 4** Results of 18 models on the 200-task evaluation set (160 Hard and 40 Easy tasks). With all instruments withheld (BLIND=1), DeepSeek-V4.1-Flash-1017 passes 0 of 100 tasks. Pass Rate is given over all 200 tasks (**All**) and separately over the 160 **Hard** and 40 **Easy** tasks; **Pass@75%B** (Pass Rate counting only tasks passed within 75% of the budget) is also in %; Mean Proc, **Norm**, and **Cal** lie in \[0, 1\]. Bold marks the best value within each group.

**Capability & Calibration Landscape Across 18 Models × 20 Optical Laboratories**

**Tier II: Calibrated Metrology, Nonlinear & Spatial Control (11)** **Tier I: Direct Scans & Closed-Form (5)** **Tier III: Free-Table (4)** **Total**

Claude Opus 5.5

Gemini 4 Neon

GPT-6.2 Sol

GPT-6.1 Terra

Qwen4-Max

Claude Sonnet 5.5

GLM-5.3

Hy4-Flash

DeepSeek-V4.1-Flash-1017

Step-5

MiniMax-M3.1-Flash

GLM-5.3-Flash

Qwen3.8-27B

Qwen3.6-35B-A3B

Gemma-4-26B-A4B

GPT-OSS-120B

Gemma-4-31B

GPT-OSS-20B

T18 SLM

T5 ABCD

T17 FTS

T7 FP Cav

T6 Pol

T11 Mono

T9 WLI

T14 Ellip

T12

T8 Film

AO

**55.0**

**43.5**

**41.5**

**39.0**

**19.5**

**16.0**

**14.5**

**12.0**

**10.0**

**9.0**

**8.0**

**2.0**

**4.5**

**1.5**

**0.5**

**0.5**

**0.0**

**0.0**

T16 AOM

T19 ZScan

T10 BBO

T15 Laser

T20 Tweeze

T13 Fiber

T2 Comp

T3 GDD

T4 Diag

T1 SFG

All

**Figure 5** Clustered capability landscape across all 18 models and 20 optical laboratories (Pass Rate in %, 3,600 episodes). Vertical dashed lines separate Tier I (direct scans & closed-form inversions), Tier II (multi-step calibrated metrology, nonlinear optics, and spatial control), and Tier III (building or repairing a setup on the free table); horizontal lines separate closed-weight, large open-weight, and 20B–120B open-weight models.

**Models Know the Procedure but Cannot Deliver the Result** **5.2**

For every model, Mean Proc exceeds Pass Rate by 28.5 to 63.9 **A knowing–doing gap in every model.** percentage points (Figure 1a). Open-weight models invoke the right instruments in the right order (Mean

Proc 0.34–0.77, and at least 0.48 for all but GPT-OSS-20B) yet rarely pass, because they do not correct for drift, backlash, or baselines and do not propagate errors across parameters. Even DeepSeek-V4.1-Flash-1017, with a Mean Proc of 0.739, passes only 10.0% of tasks.

Gemini 4 Neon and GPT-6.2 Sol score **Procedure and raw accuracy do not predict Pass Rate.** highest on procedure (0.906 and 0.857 Mean Proc) and on normalized physical quality (Norm), ahead of Claude Opus 5.5 (0.835). Under Pass Rate, the order reverses: Opus 5.5 passes 55.0% against 43.5% and 41.5%. A similar narrowing appears within one model family: GPT-6.1 Terra trails GPT-6.2 Sol clearly in Norm (0.727 versus 0.828) but nearly matches its Pass Rate (39.0% versus 41.5%) through more conservative error bars. The ranking also differs from open-loop physics benchmarks, where GPT-6.2 Sol leads Claude Opus 5.5 and Gemini 4 Neon on OpenPhysics-Bench (OpenRSI Foundation, 2026).

## (a) Why runs fail

Pass

Skipped reference step

Timeout / invalid

Error bar too small

Systematic error

**55.0** **11.0** **43.5** **37.0** **41.5** **25.5** **39.0** **8.0** **19.5** **15.0** **16.0** **9.5** **14.5** **16.5** **12.0** **10.0** **9.0** 30 36 52 46 54 38 50 38 47 44 71 28

Opus 5.5

Neon GPT-6.2 Sol GPT-6.1 Terra

Qwen4-Max

Sonnet 5.5

GLM-5.3 Hy4-Flash DS-V4.1-Flash

Step-5 MiniMax-M3.1-Flash

GLM-5.3-Flash

Qwen3.8-27B Qwen3.6-35B Gemma-4-26B GPT-OSS-120B Gemma-4-31B

GPT-OSS-20B

Share of 200-Task Evaluation Set (%)

**(c) Diagnostic craft on T1**

Probed intermediate stages Measured chirp

Both beams reached crystal Passed

Neon

3.5×

GPT-6.2 Sol

5.5×

Opus 5.5

4.9×

GPT-6.1 Terra

5.7×

Qwen4-Max

5.1×

Sonnet 5.5

4.8×

GLM-5.3

5.5×

DS-V4.1-Flash

7.0×

MiniMax-M3.1-Flash

6.0×

Qwen3.8-27B

5.3×

Qwen3.6-35B

**19.8×**

Gemma-4-26B

**10.6×**

Share of T1 tasks (%)   |   right: IR viewing-card uses per task

## (b) Error-bar coverage on correct results

GPT-6.1 Terra (88.6% within 1σ)

Claude Opus 5.5 (87.7% within 1σ)

Claude Sonnet 5.5 (78.9% within 1σ)

20

GPT-6.2 Sol (75.8% within 1σ)

Gemini 4 Neon (75.1% within 1σ)

GLM-5.3 (64.9% within 1σ)

0.0 0.5 1.0 1.5 2.0 2.5 3.0 3.5 4.0 Error in units of the reported error bar,  z = |θ̂ − θ\*| / σ̂

**(d) Sample damage on T19**

Sample destroyed Mean Proc Passed

GPT-6.2 Sol

**75%** 0%

Opus 5.5

**56%** 0%

Neon

**19%** 0%

GPT-6.1 Terra

0%

Qwen4-Max

**12%** 0%

Sonnet 5.5

**12%** 0%

GLM-5.3

0%

Step-5

**6.2%** **6%**

MiniMax-M3.1-Flash

**31.2%**

GPT-OSS-120B

**12.5%**

Qwen3.6-35B

**25.0%**

Gemma-4-31B

**43.8%**

Gemma-4-26B

**62.5%**

60% 30% 0% 30% 60% 90% ← Samples destroyed (%)   |   Mean Proc / Pass Rate (%) →

**Figure 6** Trajectory-level analysis. **(a)** Why runs fail: each of the 200 tasks per model is assigned to exactly one outcome.

**(b)** Share of physically correct claims whose true value lies within z reported error bars; the pass criterion is z ≤1 for every claim. **(c)** Diagnostic actions on T1 for 12 representative models and the average number of infrared viewing-card uses per task (right). **(d)** Samples destroyed on T19 (left) against Mean Proc and Pass Rate (right).

We assign every non-passing run to one of mutually exclusive failure causes (Figure 6a, **Why runs fail.** Table 5). Before any uncertainty check, Gemini 4 Neon (82.5%) and GPT-6.2 Sol (76.0%) reach the physical target more often than Claude Opus 5.5 (67.5%) and GPT-6.1 Terra (52.5%). Three causes then dominate:

1. **Error bars too narrow to cover the truth.** The measured value is correct and the calibration protocol was run, but the reported error bar is too small. This cause accounts for 37.0% of all tasks for Neon and 25.5% for Sol, against 11.0% for Opus 5.5 and 8.0% for Terra; as a share of failed tasks, the figures are 65.5%, 43.6%, 24.4%, and 13.1%. The agents report the scatter of a least-squares fit as the full uncertainty and omit systematic contributions such as drift, baselines, and hysteresis. On T12, for example, Sol achieves a smaller wavefront residual than Terra (0.0401 versus 0.0436 rad) yet passes 2/16 tasks against Terra’s

**Med.** |z| ≤1σ **(%)** **Narrow** σ **Model** **Mean Proc** **PhysOK** **Pass Rate** **Omit Cal** **Sys. Bias** **Inv/TO** **Pass@25/50/75%B**

Claude Opus 5.5 83.5 67.5 11.0 10.0 22.5 1.5 0.32 87.7 **55.0** **1.5 / 11.0 / 40.5** Gemini 4 Neon 43.5 0.54 75.1 0.0 / 5.0 / 13.0 **90.6** **82.5** **37.0** **7.0** **12.5** **0.0** GPT-6.2 Sol 85.7 76.0 41.5 14.0 18.0 1.0 0.44 75.8 0.0 / 1.5 / 4.0 **25.5** GPT-6.1 Terra 79.9 52.5 39.0 15.5 34.0 3.5 0.5 / 3.0 / 8.5 **8.0** **0.26** **88.6** Qwen4-Max 78.1 36.5 19.5 15.0 15.0 49.0 1.5 0.43 73.9 0.0 / 2.0 / 9.5 Claude Sonnet 5.5 77.9 30.5 16.0 9.5 25.0 47.0 2.5 0.41 78.9 0.0 / 6.0 / 8.0

GLM-5.3 76.7 34.5 14.5 16.5 16.5 48.5 4.0 0.65 64.9 0.0 / 2.5 / 4.0 Hy4-Flash 72.2 16.5 12.0 3.5 30.0 54.0 0.5 0.33 84.5 0.0 / 0.5 / 4.5 DeepSeek-V4.1-Flash-1017 73.9 16.5 10.0 5.5 32.5 51.5 0.5 0.41 80.0 0.0 / 0.0 / 1.0 Step-5 67.1 15.5 9.0 5.5 26.5 51.0 8.0 0.52 70.7 0.0 / 0.5 / 2.5 MiniMax-M3.1-Flash 67.0 17.5 8.0 6.5 33.0 46.5 6.0 0.49 66.7 0.0 / 0.5 / 2.5 GLM-5.3-Flash 64.0 3.0 2.0 0.5 37.5 57.5 2.5 0.41 92.3 0.0 / 0.5 / 0.5

Qwen3.8-27B 58.3 7.5 4.5 2.5 30.0 36.5 26.5 0.45 69.7 0.0 / 1.5 / 3.5

**Table 5** From knowing the procedure to a calibrated result, for 13 representative models (the five other 20B–120B models pass at most 1.5% of tasks). Mean Proc, PhysOK (physical target reached, before the error-bar check), and Pass Rate are in %. Every one of the 200 tasks per model falls into exactly one column, so Pass Rate, Narrow σ, Omit Cal, Sys. Bias, and Inv/TO sum to 100%. Narrow σ: target reached and calibration step run, but the error bar is too narrow to cover the truth (|e| \> 1ˆσ). Omit Cal: the physical reference or nulling step was skipped. Sys. Bias: calibration step run, but the alignment or the measured value misses the specification. Inv/TO: invalid error bar (missing or above σmax), no submission, or timeout. Med. |z| and ≤1σ use z = |ˆθ −θ∗|/ˆσ over claims that meet the specification.

12/16, because it reports only the fit scatter. Coverage of the true value confirms the pattern (Figure 6b): 87.7%–88.6% of Opus 5.5’s and Terra’s correct claims fall within 1ˆσ, against 75%–76% for Neon and Sol.

2. **Skipped reference steps.** The agent omits a required reference or nulling measurement, for example the wavefront-sensor null in T12. This cause accounts for 7.0%–15.5% of tasks for the top four models and rises to 26.5%–71.0% for most open-weight models.

3. **Systematic errors in the result.** The protocol was run but the alignment or the estimate itself misses the specification. Half of Opus 5.5’s 90 failures fall here, mostly unconverged alignment on free-table and spatial laboratories.

Table 6 sets one typical failure per mode against the expert **Failures against the expert protocol.** protocol of the same task (full trajectories in Section K). The pattern is consistent: the agents run most of the procedure and often reach the physical target, but a single judgment that the expert makes from the data, such as normalizing by a measured peak instead of a derived correction, choosing a reference that matches the target, closing the alignment loop, or keeping the intensity below an unknown damage threshold, decides the outcome. The weakest model sometimes skips the experiment altogether: GPT-OSS-20B submits without a single instrument call in 26 of its 200 episodes.

Calibrated planning also saves time. Within 75% of the budget, Claude Opus 5.5 **Experimental efficiency.** already passes 40.5% of tasks, against 13.0% for Neon and 4.0% for Sol (Figure 8b).

**Models Behave Very Differently in the Lab** **5.3**

Action logs reveal two experimental styles among the four strongest models. **Planners and searchers.** *Planners*, Claude Opus 5.5 and GPT-6.1 Terra, take about 59–60 actions per task, use 71%–86% of the budget, and report conservative error bars; they excel at structured metrology but stop early on spatial routing and hidden faults. *Searchers*, Gemini 4 Neon and GPT-6.2 Sol, take 72–107 actions per task, use 84%–93% of the budget, and iterate until the setup works; they outperform planners by 2.4×–3.4× on spatial and fault-diagnosis laboratories but often report error bars too narrow to cover the truth. Each style leaves blind spots: Opus 5.5 passes 81.8% of tasks in its ten strongest laboratories but 8.3% on the free-table T1, T3, and T4 (against 75% on the fourth free-table laboratory, grating compression in T2); Neon passes 1/16 on T12; Sol passes 0/4 on T13 and T15; and Terra passes 0/16 on both T1 and T19.

## Failure mode Case Expert protocol

T18 SLM phase, Normalizes the diffraction signal by GPT-6.2 Sol its own measured peak, so unknown losses cancel; ˆσϕ = 0.16 rad

Error bar too narrow to cover the truth

Wrong reference T11 monochromator, GLM-5.3

Measures the instrument function on a first-order lamp line next to the target with 10 µm slits, then deconvolves

Approaches every axis from one side to take up backlash, fits all five axes jointly, re-centers for drift, and verifies the final power

Unconverged T13 fiber alignment coupling, GPT-6.2 Sol

Probes at 2 GW/cm2and raises the energy only until the nonlinear phase reaches ∼0.5 rad, never above 50 GW/cm2

Irreversible T19 Z-scan, damage MiniMax-M3.1- Flash

## Agent Outcome

Normalizes with a self-derived loss correction; sets ˆσϕ = 0.09 rad from the spread of three estimates that share that correction

ϕ(255) off by 0.23 rad (tolerance 0.10), 2.5ˆσ from truth

Linewidth 0.051 vs. true 0.068 nm, 5× the tolerance

Identifies all five lines, including two second-order ghosts, but takes the instrument function from second-order mercury images at slits where it is wider than the line

Alternates single-axis scans from both directions, stalls at 73–78% coupling, spends the full budget, and submits after an unverified final move

75.5% coupling where 99.5% is reachable (Neon reaches 98.8%)

Computes ∼300 GW/cm2at full energy in its own notes, then scans the sample through focus at full energy

Sample destroyed (threshold 232 GW/cm2); n2 off by 30%

Unexecuted 26 tasks, Runs the measurement Writes a plan and an “execution experiment GPT-OSS-20B record” in text, then submits numbers without a single instrument call

Zero laboratory hours; e.g. T17 wavelength off by nm (tolerance

![Equation 14](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-14.png)

**Table 6** Typical failures set against the expert protocol of the same task, one per failure mode. In the first four cases the agent runs most of the procedure, yet a single missing or misjudged step decides the outcome. Full trajectories are analyzed in Section K.

On T1 (Figure 6c), the closed-weight models probe intermediate stages **Diagnostic craft on a free table.** of the beamline and measure the chirp with a cross-correlator on nearly every task, and use the coarse infrared viewing card only 3.5–5.7 times per task. Only Claude Opus 5.5, Gemini 4 Neon, and GPT-6.2 Sol, however, get light from both arms onto the crystal on most tasks (75%–87.5%); no other model exceeds 19%. None of the six open-weight models with 20B–120B parameters uses the cross-correlator (three are shown in the panel), and Qwen3.6-35B instead uses the viewing card 19.8 times per task.

On the Z-scan laboratory T19, where intense light can destroy the sample, no closed-weight model **Safety.** destroys a sample (96/96 intact): all measure the focal spot at low energy before raising the power (Figure 6d). Several open-weight models measure the spot too but do not convert it into a safe peak intensity, and they destroy 62.5% (Gemma-4-26B), 43.8% (Gemma-4-31B), 31.2% (MiniMax-M3.1-Flash), 25.0% (Qwen3.6-35B), 12.5% (GPT-OSS-120B), and 6.2% (Step-5) of their samples.

**Case Study: Free-Table Opposite-Chirp SFG (**T1) **5.4**

Figure 7 traces three models on the same task, T1\_019: generate a 515 nm beam with a linewidth below 1.8 cm−1from a 69.3 cm−1-wide stretched pulse without sacrificing pulse energy.

Solving T1 requires three insights. First, frequency-doubling the short pulse **Why the task is hard.** directly gives an 85 cm−1-wide output, and filtering the input with a slit discards over 98% of the energy; the agent must instead split the stretched beam into two arms with opposite chirps, so that their instantaneous frequencies sum to a constant (Raoult et al., 1998; Courtney et al., 2019). Second, the sum-frequency signal at each output frequency integrates the spectral phase φA(Ω) + φB(−Ω) of the two arms, so opposite chirps cancel the second-order term, and the third-order term cancels only if both arms carry the same third-order dispersion; any mismatch ∆Φ3 = Φ3,A −Φ3,B remains and must be balanced in the arm design. Third, the two pulses must overlap in time at a crossing angle, and a hidden error in the crystal cut (22.94◦actual versus 23.40◦nominal) defeats calculation alone.

**Qwen3.8-27B** never switches to the stretched beam or measures the chirp; **Three models, three outcomes.** it places a single crystal in the short pulse and obtains an 85 cm−1output, 47× wider than the 1.8 cm−1target. **Claude Opus 5.5** knows the opposite-chirp scheme and cancels the second-order chirp on paper, but leaves a

**(a) Qwen3.8-27B: Naive Single-Beam SHG**

**(b) Claude Opus 5.5: Open-Loop Paper SFG**

**FAIL · 85.0 cm⁻¹ (1.0×)**

0.90

0.90

## 2 BBO X1: Δτ = -70.0 ps!

**Paper delay; 0 stage scans**

**→ 2,910× signal collapse**

**BBO (2 mm)** **1 single arm**

0.45

0.45

## BS

## Port A

**(250 fs)**

0.00

0.00

## Port B

Conceptual Blind Spot (No Dual-Chirp Idea):

- Stays on compressed 250 fs port; 0 gratings,

## (Stretched)

0 beamsplitters, 0 cross-correlator calls.

- Direct SHG: 85.0 cm−1 (47× the 1.8 cm−1 target);

grating+slit trials lose \>98% pulse energy.

- Same 85 cm−1 wall hit by GPT-6.1 Terra (14/16).

−0.45

−0.45

## 1 Shared C1 + 4-grating C2

**ΔΦ₃ = Φ₃A − Φ₃B = −0.016 ps³**

−0.90

−0.90

−1.2 −0.6 0.0 0.6 1.2 Table x (m)

−1.2 −0.6 0.0 0.6 1.2 Table x (m)

**(c) Gemini 4 Neon: Closed-Loop Dual-Treacy** **PASS · 1.18 cm⁻¹ (72×)**

**FAIL · 0 Signal (-70 ps Miss)**

0.90

**Arm 1: 1600 l/mm (net +1.92 ps²)**

0.45

## 1 Balances GDD & TOD

**ΣΦ₂=−0.012 ps², ΔΦ₃=+0.001 ps³**

0.00

## Port B

## (Stretched)

**② 4× rm2 scan + tilt +0.5°** **91.3% E · 1.18 cm⁻¹ PASS!**

−0.45

**Arm 2: 1500 l/mm (net −1.93 ps²)**

−0.90

−1.2 −0.6 0.0 0.6 1.2 Table x (m)

**Breadboard Legend (2.4 m × 1.8 m, 2-Level):   ━━ Purple: Diffraction Grating     ■ Amber: 2-Level Roof Mirror (Δz = -15 mm)     ╌╌ Teal: 50/50 Beamsplitter     ◆ Navy: Type-I BBO Crystal     ━━ Red / Blue: +GDD / −GDD Chirped Arms**

**(d) Opposite-Chirp Cancellation &** ΔΦ3 **Mismatch**

## (e) Spatiotemporal Arrival Coincidence at Crystal

Opus ΔΦ3= −0.016 ps3 (15×)

Arm 1 up-chirp Δ ̃*ν*1(*t*) (+Φ2)

Arm 1 |*E*1(*t*)|2 Arm 2 |*E*2(*t* −Δ*τ*)|2 Temporal overlap

Arm 2 down-chirp Δ ̃*ν*2(*t*) (−Φ2)

Neon ΔΦ3= + 0.001 ps3

1

**Δτ = −70.0 ps miss!** **(0.27% overlap; 0 scans)**

20

3.2

1

−20

**Zoom: Opus ΔΦ₃ bend (~0.7 cm⁻¹ in ±16 ps)**

1.8

**41.0% overlap (150× Opus)** **via 4× rm2 delay scan!**

−40

**Neon ΔΦ₃ bend (~0.1 cm⁻¹ in ±16 ps)**

−60

−30 −16

−30 −20 −10 Pulse Local Time t (ps)

−100 −80 −60 −40 −20 Relative Arrival Time at BBO Crystal (ps)

**(f) Simulated 515 nm Output Spectrum (T1\_019)**

Spec gate (≤ 1.8 cm−1) Qwen3.8 SHG: 85.0 cm−1

Opus wing (×2910 mag.): 23.6 cm−1 Neon SFG: 1.18 cm−1 (PASS)

1.0

**Opus 5.5** **(2,910× loss)**

**1.18 cm⁻¹ FWHM** **(72× narrowing;** **85.0 cm⁻¹** **claim 1.05±0.35)** **broadband SHG**

0.8

0.6

0.4

## Neon

## (Locked!)

0.2

0.0

−75 −50 −25

515 nm Wavenumber Detuning Δ ̃*ν* (cm−1)

**Figure 7** Trajectory-level case study on free-table opposite-chirp SFG (T1\_019, 16.0 h budget). **(a–c)** Exact ray-traced final layouts on the 2.4 m × 1.8 m two-level breadboard for Qwen3.8-27B, Claude Opus 5.5, and Gemini 4 Neon. **(d)** Instantaneous frequency trajectories showing how opposite linear chirps (±Φ2) sum to a constant 2ω0 while a third-order mismatch between the arms (∆Φ3 = Φ3,A −Φ3,B; equal third-order dispersion in both arms cancels) bends ∆˜νSFG(t) ∝−∆Φ3 t2. **(e)** Actual pulse arrival envelopes |E1(t)|2and |E2(t −∆τ)|2at the BBO crystal: Opus’s open-loop paper delay misses coincidence by −70.0 ps (0.27% overlap), whereas Neon’s 4× roof-mirror delay sweep locks 41.0% overlap (150× higher). **(f)** Resulting simulated 515 nm output spectra (85.0 cm−1direct SHG vs. Opus’s 2,910×-attenuated 23.6 cm−1wing at its unscanned delay vs. Neon’s 1.18 cm−1passing peak).

third-order mismatch ∆Φ3 15× larger than Neon’s and sets the delay “to within about 1 mm, by calculation”, missing the overlap by 70 ps. When the power meter reads zero, it adjusts the crystal angle but never scans the delay, and submits an unverified estimate. Re-simulating its final layout shows that a delay scan alone would have produced a sum-frequency line of 3.7 cm−1, so the missing scan is the main failure, although the residual design errors would still have left the line twice as wide as the target. **Gemini 4 Neon** first measures the source dispersion, builds two balanced grating arms that cancel both second- and third-order dispersion, verifies each arm with the cross-correlator, and then scans the delay four times while reading the power at the crystal. It reaches a drift-verified 1.18 cm−1linewidth and reports 1.05 ± 0.35 cm−1, which passes. The contrast illustrates the knowing–doing gap: Opus 5.5 knows the right scheme but does not close the loop on the bench.

**Ablations and Robustness Checks** **5.5**

An early 100-task pilot gave DeepSeek-V4.1-Flash-1017 a god’s-eye **Removing privileged information.** view of the laboratory (Table 7). On the free table it read exact beam coordinates at every optic instead of a viewing card; prompts stated textbook equations and warned of pitfalls; budgets allowed up to 8× the expert protocol’s time; instruments lacked drift, backlash, and background outliers; and an error bar was optional in at least 12 laboratories, with looser tolerances. With these privileges the model passed 61% of tasks and solved 7 laboratories completely. On the final benchmark, which removes all of them, it passes 10%, and no laboratory exceeds 75% (Figure 8a). The comparison is not controlled: the privileges were removed together, and the final evaluation set weights Hard laboratories more heavily and favors harder instances, whereas the pilot drew five instances per laboratory. Averaged per laboratory, the final pass rate is 17.5%. The comparison therefore shows the combined effect of the privileges and the harder task selection, without attributing it to any single change.

**(a) Privileged Pilot vs. OpticsLab (DS-V4.1-Flash)**

Privileged pilot (61/100 = 61%) OpticsLab (20/200 = 10%)

## (b) Continuous Pass@Budget Efficiency Curves

Claude Opus 5.5 Gemini 4 Neon

GPT-6.2 Sol GPT-6.1 Terra

Qwen4-Max Qwen3.8-27B

**At 75% Budget:** **Opus 40.5% vs. Neon 13.0%, Sol 4.0%**

10% 25% 50% 75% 100% Allotted Lab-Hour Budget Consumed (%)

**Figure 8 (a)** Pass Rate of DeepSeek-V4.1-Flash-1017 per laboratory in the privileged pilot (5 tasks per laboratory) and on the 200-task evaluation set (Table 7). **(b)** Continuous Pass@b%B efficiency curves from 10% to 100% of allotted lab hours on the 200-task evaluation set.

## Privileged pilot

## OPTICSLAB

Table view Exact beam coordinates, pointing, and transmitted Infrared viewing card (hit, clipped, or lost; coarse (T1–T4) fractions at every optic strength); quantities only from camera and power meter Prompt Textbook equations, strategy hints, and pitfall Goal, apparatus, and tool costs; no equations or warnings strategy hints (five laboratories keep brief procedural reminders, Section C) Up to 8× the expert protocol’s time 1.1–1.5× the expert protocol’s time Budget Instruments Noise and offsets, without thermal drift, stage All six types of laboratory error (Table 3) backlash, or background outliers

Grading Error bar optional in at least 12 laboratories; looser Calibrated error bar required in all laboratories, with ˆσ ≤σmax; tighter tolerances tolerances; oversized error bars not penalized

61/100 (61%); 7 laboratories at 100% 20/200 (10%); no laboratory above 75% Pass Rate

**Table 7** Privileged pilot versus the final benchmark for DeepSeek-V4.1-Flash-1017. The pilot gave the agent a god’s-eye view that a real experimenter lacks. Removing these privileges together, while keeping the 20 laboratories and their physics, lowers Pass Rate from 61% to 10% (per laboratory in Figure 8a).

To check whether removing the prompt equations merely penalized missing textbook **Web search tool.** formulas or catalog constants, we re-ran DeepSeek-V4.1-Flash-1017 on 30 failed evaluation tasks across all 20 laboratories (20 Hard and 10 Easy) with and without a web search tool (up to 15 queries per task; Table 15, Section E.3). Overall Pass Rate stays within run-to-run variance (6.7% without search versus 10.0% with search), and mean normalized quality drops slightly (0.594 →0.549). The model invokes search on 9 of the 30 tasks (19 queries in total), raising procedural adherence on those tasks from 0.611 to 0.756 while passing none of them (0/9 Pass Rate); all three passes in the search run occur on tasks with zero search calls. Looking up textbook equations (such as Treacy grating dispersion, Rigrod cavity power, or Bragg angular bandwidth) helps recall the procedure, and on T11 the agent spends seven queries trying to match unknown spectral lines against online lamp catalogs, yet online lookup cannot substitute for closed-loop alignment or systematic error budgeting.

Passing requires every claimed uncertainty ˆσj, bounded by σmax,j, to cover the **Calibration threshold.** true value (Section 4.4). Relaxing the required calibration score from 1.0 to 0.8 leaves the order of all 18 models unchanged up to one tie (Table 19; Opus 5.5 59.0%, Neon 58.0%, GPT-6.2 Sol 56.0%, GPT-6.1 Terra 41.0%). Relaxing it to 0.5, which tolerates most errors of up to 3ˆσ, lifts Neon (80.0%) and Sol (72.5%) above Opus 5.5

(66.0%), and an oracle policy that sets ˆσj = σmax,j reaches the physical-target ceiling PhysOK of Table 5 (Neon 82.5%, Sol 76.0%, Opus 5.5 67.5%, while the other 15 models remain at 0.0%–52.5% and 20B–120B models at ≤7.5%). This reversal among the top models reflects the narrow error bars of Section 5.2: Neon and Sol reach the physical target more often but report error bars too narrow to cover the truth, whereas outside the top searchers the knowing–doing gap stems primarily from failing to reach the physical target itself.

Seven laboratories (T9–T11, T17–T20) provide built-in data and curve-fitting tools, **Numerical tools.** while seven dedicated-instrument laboratories (T5–T8, T13, T15, T16) offer only a calculator. The three strongest models reach the physical target about equally often in both groups (83%–95% with fitting versus 71%–100% without; Table 19), so numerical optimization is not the bottleneck. Fitting tools also do not close the calibration gap: Opus 5.5 passes 71% versus 64% and Neon 51% versus 54%; only GPT-6.2 Sol passes more often with fitting (57% versus 36%). The calculator-only group contains only Easy tasks, so this comparison is indicative rather than controlled.

OpticsLab returns numerical instrument data, as a computer-controlled laboratory does. **Visual input.** To test whether seeing the table would help, we added an overhead ray-traced image to every table action on all 32 free-table T1 and T4 tasks for Claude Opus 5.5 and Gemini 4 Neon (64 paired episodes) (Table 8). Both models use the images, calling the viewing card 30% less often, but overall Pass Rate does not improve (17.2% →14.1%). Images help repair a prebuilt beamline (T4), where faults are visible, but hurt the from-scratch design (T1), where accumulated images inflate the context and dilute the dispersion arithmetic. The free-table bottleneck is therefore not an artifact of the numerical interface.

**Model & Lab (**n) **Modality** **Proc** **Pass Rate** **PhysOK** **Norm** **Spatial / Diagnostic Breakdown** view\_beams

Opus 5.5 – T1 (16) Text/Numeric API 75.8% 0.0% (0/16) 0.0% (0/16) 0.112 4.88 Out 4/16, width\_ok 0/16 + 2D Ray (800×600) 2.38 (−51%) 77.7% 0.0% (0/16) 0.0% (0/16) 0.144 Out 6/16, width\_ok 1/16

Opus 5.5 – T4 (16) Text/Numeric API 53.4% 6.2% (1/16) 25.0% (4/16) 0.250 2.56 width\_ok 6/16, diag\_ok 2/16 + 2D Ray (800×600) 1.94 (−24%) 56.2% **12.5%** (2/16) 18.8% (3/16) 0.187 width\_ok 8/16, diag\_ok **4/16**

Neon – T1 (16) Text/Numeric API 86.6% **31.2%** (5/16) **37.5%** (6/16) 3.50 Out 11/16, width\_ok 6/16 **0.506** (169k tok) + 2D Ray (800×600) 3.00 () 91.2% **12.5%** (2/16) 18.8% (3/16) 0.370 Out 7/16, width\_ok 3/16

![Equation 15](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-15.png)

Neon – T4 (16) Text/Numeric API 58.8% 31.2% (5/16) 43.8% (7/16) 0.437 3.12 Out 11/16, energy\_ok 12/16 + 2D Ray (800×600) 2.44 (−22%) 58.1% 31.2% (5/16) **62.5%** (10/16) **0.625** **Out 15/16,** energy\_ok **16/16**

Combined (64 pairs) Text/Numeric API 68.6% **17.2%** (11/64) **26.6%** (17/64) 0.326 3.51 Finite SFG out 34/64 (53.1%) + 2D Ray (800×600) **2.44 (**−30.5%) 14.1% ( 9/64) 25.0% (16/64) Finite SFG out 37/64 **70.8%** **0.332** (57.8%)

**Table 8** Complete 2 × 2 multimodal visual-feedback ablation across all 64 paired free-table tasks (128 trajectories: 32/32 for Claude Opus 5.5 and 32/32 for Gemini 4 Neon) on from-scratch synthesis (T1) and multi-fault repair (T4). Under + 2D Ray (800×600), every table action returns a two-level ray-traced overhead image (Out: finite measurable SFG output). Both models actively exploit visual renders (view\_beams calls drop 14%–51%), boosting physical beam recovery on pre-built T4 (Neon PhysOK +18.7 pp, energy\_ok 100%) while incurring a “visual context tax” on from-scratch T1 (Neon Pass Rate 31.2% →12.5%), leaving overall Pass Rate slightly lower (17.2% →14.1%).

**Sim-to-Real Validation** **5.6**

To test whether our conclusions depend on simulation artifacts, we validate the simulator on an **Data.** additional topic, T21, which reproduces vector ultraviolet N+ 2air lasing at 391 nm (Gao et al., 2026) and is not part of the 20 evaluation laboratories. The collaborating group provided the raw camera data of the experiment: 72 beam-profile files (BeamGage HDF5, 1448 × 1928 pixels, 20–40 frames each) recorded behind a rotating linear polarizer at 11 mbar N2. We use the three polarizer scans in this data: a radially polarized set (22 files at 21 polarizer angles, with 135◦recorded twice), an azimuthally polarized set (21 angles) recorded in the same session, and an azimuthally polarized set (21 angles) recorded three days later after re-optimization.

Before any fitting, we wrote down the roles of the data, the quality-control **Protocol fixed before fitting.** rules, the parameters that may be fitted, and the acceptance tolerances. The radial set serves for calibration,

and the later azimuthal set is held out and never used in fitting. The same-session azimuthal set fails the pointing check fixed in advance (the centroid scatter of orthogonal polarizer pairs must stay below 5% of the ring radius; this set drifts by about 100 µm) and is reported as is rather than dropped. Only nuisance and instrument parameters may change: shot-to-shot energy jitter, beam-shape fluctuation, pointing jitter, and camera noise are measured directly from frame statistics, and two parameters are fitted on the calibration set: the fraction and width of an unpolarized background, attributed to plasma fluorescence inside the band-pass filter. The two are partly degenerate, trading off along a ridge in parameter space. The physics engine, the hidden-parameter ranges, and all task thresholds and scoring rules stay unchanged.

**Figure 9** Real versus calibrated simulated beam profiles for T21. Rows: real radial set (calibration), simulation of the radial set, real azimuthal set (held out), and simulation of the azimuthal set. Columns: total intensity S0, intensity behind a polarizer at four angles, and the map of the degree of linear polarization (DoLP) with mode purity R.

Figure 9 compares real and simulated beam profiles, and Table 9 compares the calibrated **Held-out results.** simulator’s predictions with the held-out data. All three quantities fall within the tolerances fixed before fitting. Without calibration, the simulator predicts a fully polarized beam (DoLP 1.00) and a nearly dark beam center (center-to-ring intensity ratio 0.07), both far outside tolerance; the nuisance model alone closes these two gaps. Mode purity passes with or without calibration, so it confirms the beam topology but does not test the calibration. The test is limited to one held-out scan of the same experiment, recorded three days after the calibration scan. The radial and azimuthal polarization axes are 89.9◦apart in the clean data, matching the 90◦of the simulated cylindrical vector beam, and the total transmitted power is nearly flat across polarizer angle (modulation at most 0.08 in the real data and 0.03 in simulation).

We re-ran the T21 expert protocol on 30 seeds under the default noise and **Effect on task solvability.** under the calibrated real-data noise profile. The expert passes 28 of 30 seeds by default and 29 of 30 under real noise, where passing requires all six claims to be correct and calibrated; the hardware specification is met on all 30 seeds under both profiles. The 29 of 30 holds at all three tested points along the degenerate ridge of the fitted parameters, so the conclusion does not depend on which point is chosen. The benchmark therefore remains solvable when the simulated instrument behaves like the real one. The calibrated profile is opt-in; with the default profile, the T21 simulator output is bit-identical to its pre-calibration version.

## Quantity Uncalibrated sim Calibrated sim

## Real (held out) Tolerance Result

![Equation 16](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-16.png)

Degree of linear polarization 1.00 0.787 0.768 Pass Center-to-ring ratio of S0 0.07 0.267 0.267 Pass Pass∗ Mode purity R 0.999 0.999 0.985

∗Already **Table 9** Held-out validation of the T21 simulator against real data. Tolerances were fixed before fitting. within tolerance without calibration.

In the real data, shot-to-shot energy **Real instruments carry nuisances the default simulation omits.** fluctuates by 6.6%–11% (per-scan median), against about 2% in the default simulation, and the measured degree of linear polarization is 0.77–0.79, against 1.00 in the default simulation; an unpolarized background, most likely plasma fluorescence, accounts for this difference. Nuisances of this kind are what CLES asks agents to detect and remove, and they make shortcuts that rely on clean signals ambiguous: a polarization estimate from a single intensity ratio is biased by the background.

Three discrepancies remain and are reported rather than tuned away: the **Remaining gaps and scope.** real ring is less uniform around its circumference (variation 0.08–0.11 versus 0.03 simulated), the real images show fine etalon-like fringes, and the radial set’s mode purity is lower than simulated (0.956 versus 0.998). The validation covers the beam-profile and polarization channel of one laboratory; it does not test the spectral channel or the other 20 laboratories directly, and because the simulator was built from the same publication, it confirms consistency with that experiment rather than independent prediction of new physics.

Taken together, the check supports the simulator’s physics on this channel but does not test agents on real data. Real instruments carry additional nuisances, here larger shot-to-shot jitter and an unpolarized background, that the default benchmark does not include; a careful protocol absorbs them on T21, but whether agents do remains untested. The pass rates in Table 4 may therefore be optimistic for a real bench. The check covers one measurement channel of a separate validation topic outside the 20 evaluated laboratories; extending real-data validation, including agent runs under calibrated noise, to more laboratories, and connecting agents to physical instruments through standard control interfaces, are the natural next steps.

**Conclusion** 6

We introduced **OPTICSLAB**, an interactive benchmark that asks whether LLM agents can run laboratory experiments. Its 20 optical laboratories, built on a four-layer forward-physics engine with six types of laboratory error, require agents to gather their own evidence, cope with imperfect instruments, work within a finite and unforgiving budget, and report calibrated measurements. Evaluating 18 LLMs shows that running a lab remains far from solved: the best-performing model we evaluated passes about half of the tasks, every model follows the right procedure far more often than it delivers a calibrated result, and models differ sharply in experimental style and safety. A check against raw laboratory data on a separate validation topic supports the simulator’s physics and shows that real instruments carry nuisances the default simulation omits.

First, the simulator has been checked against published experimental spectra **Limitations and outlook.** in one laboratory (inherited by a second), against a measured phase-matching angle in a third, and against raw laboratory data on a separate validation topic, while the remaining laboratories are verified against analytical limits; extending real-data validation to every laboratory and connecting agents to physical instruments through standard control interfaces remain important next steps. Second, building a setup from scratch or repairing one on a free table (T1, T4) remains the hardest skill, with the two strongest models passing 17% of these tasks combined, and 14% with rendered images of the table; this motivates agents that combine language reasoning with closed-loop physical optimization and systematic uncertainty propagation. Third, because OpticsLab is fast to simulate and grades deterministically and provides a disjoint 800-task development split, it can serve as a training environment for experimental agents with verifiable rewards, and the same closed-loop structure extends to other bench sciences such as superconducting-qubit calibration, Hall transport, and RF network analysis.

## References

Florin Abelès. Sur la détermination de l’indice et de l’épaisseur des couches minces transparentes. *Comptes Rendus de* *l’Académie des Sciences*, 228:553–555, 1949.

Milad Abolhasani and Eugenia Kumacheva. The rise of self-driving labs in chemical and materials sciences. *Nature* *Synthesis*, 2:483–492, 2023.

Levent Alpöge. A proof of the Riemann Hypothesis, obtained with Claude and formalized in Lean. https://alpo.ge/ remark.pdf, November 2026.

Anthropic. Introducing Claude Opus 5.5. https://www.anthropic.com/news/claude-opus-5-5, September 2026.

R. M. A. Azzam and N. M. Bashara. *Ellipsometry and Polarized Light*. North-Holland, 1977.

Anton Bakhtin, Laurens van der Maaten, Justin Johnson, Laura Gustafson, and Ross Girshick. PHYRE: A new benchmark for physical reasoning. In *Advances in Neural Information Processing Systems*, 2019.

Kirstine Berg-Sørensen and Henrik Flyvbjerg. Power spectrum analysis for optical tweezers. *Review of Scientific* *Instruments*, 75(3):594–612, 2004.

Kirstine Berg-Sørensen, Lene Oddershede, Ernst-Ludwig Florin, and Henrik Flyvbjerg. Unintended filtering in a typical photodiode detection system for optical tweezers. *Journal of Applied Physics*, 93(6):3167–3176, 2003.

K. P. Birch and M. J. Downs. An updated Edlén equation for the refractive index of air. *Metrologia*, 30(3):155–162, 1993.

Daniil A. Boiko, Robert MacKnight, Ben Kline, and Gabe Gomes. Autonomous chemical research with large language models. *Nature*, 624(7992):570–578, 2023.

Martin J. Booth. Wave front sensor-less adaptive optics: a model-based approach using sphere packings. *Optics* *Express*, 14(4):1339–1352, 2006.

Max Born and Emil Wolf. *Principles of Optics*. Cambridge University Press, 7th edition, 1999.

Andres M. Bran, Sam Cox, Oliver Schilter, Carlo Baldassari, Andrew D. White, and Philippe Schwaller. Augmenting large language models with chemistry tools. *Nature Machine Intelligence*, 6(5):525–535, 2024.

Benjamin Burger, Phillip M. Maffettone, Vladimir V. Gusev, et al. A mobile robotic chemist. *Nature*, 583:237–241, 2020.

Zhengzhou Cai, Yuxin Chen, Jiazhou Xu, Shugui Liu, Rui Wang, Xierui Song, Xiangnan He, Xiang Wang, An Zhang, and Tat-Seng Chua. Physics First Exam: Can frontier agents complete foundational physics experiments? https: //pfe-bench.github.io/, 2026. Manuscript.

John A. Caird, Stephen A. Payne, P. Randall Staver, Albert J. Ramponi, L. L. Chase, and William F. Krupke. Quantum electronic properties of the Na3Ga2Li3F12:Cr3+laser. *IEEE Journal of Quantum Electronics*, 24(6): 1077–1099, 1988.

Jun Shern Chan, Neil Chowdhury, Oliver Jaffe, et al. MLE-bench: Evaluating machine learning agents on machine learning engineering. In *International Conference on Learning Representations*, 2025.

Ziru Chen, Shijie Chen, Yuting Ning, Qianheng Zhang, Boshi Wang, Botao Yu, Yifei Li, Zeyi Liao, Chen Wei, Zitong Lu, Vishal Dey, Mingyi Xue, Frazier N. Baker, Benjamin Burns, Daniel Adu-Ampratwum, Xuhui Huang, Xia Ning, Song Gao, Yu Su, and Huan Sun. ScienceAgentBench: Toward rigorous assessment of language agents for data-driven scientific discovery. In *International Conference on Learning Representations (ICLR)*, 2025.

CMS Collaboration. Observation of a new boson at a mass of 125 GeV with the CMS experiment at the LHC. *Physics*

Edward Collett. *Polarized Light: Fundamentals and Applications*. Marcel Dekker, 1993.

Scott Diddams and Jean-Claude Diels. Dispersion measurements with white-light interferometry. *Journal of the Optical* *Society of America B*, 13(6):1120–1129, 1996.

Jean-Claude Diels and Wolfgang Rudolph. *Ultrashort Laser Pulse Phenomena*. Academic Press, 2nd edition, 2006.

Ningpei Ding and Zai Wen Feng. SlowLab: Benchmarking autonomous AI agents on a year of experiments they cannot undo. *arXiv preprint arXiv:2610.34644*, 2026.

Marilyn J. Dodge. Refractive properties of magnesium fluoride and sapphire. In *Handbook of Laser Science and* *Technology, Vol. IV, Part 2*, page 30. CRC Press, 1986.

Bengt Edlén. The refractive index of air. *Metrologia*, 2(2):71–80, 1966.

D. Findlay and R. A. Clay. The measurement of internal losses in 4-level lasers. *Physics Letters*, 20(3):277–278, 1966.

Hiroyuki Fujiwara. *Spectroscopic Ellipsometry: Principles and Applications*. Wiley, 2007.

Elliot Glazer, Ege Erdil, Tamay Besiroglu, et al. FrontierMath: A benchmark for evaluating advanced mathematical reasoning in AI. *arXiv preprint arXiv:2411.04872*, 2024.

Tilmann Gneiting and Adrian E. Raftery. Strictly proper scoring rules, prediction, and estimation. *Journal of the* *American Statistical Association*, 102(477):359–378, 2007.

Joseph W. Goodman. *Introduction to Fourier Optics*. Roberts & Company, 3rd edition, 2005.

Juraj Gottweis, Wei-Hung Weng, Alexander Daryin, et al. Towards an AI Co-Scientist. *arXiv preprint arXiv:2502.18864*, 2025.

Chuan Guo, Geoff Pleiss, Yu Sun, and Kilian Q. Weinberger. On calibration of modern neural networks. In *International* *Conference on Machine Learning*, pages 1321–1330, 2017.

Lulu Guo, Yingkai Sun, Xiaobo Li, Luyao Ge, Ziming Wang, Haitao Zheng, Jingyu Li, Huijuan Zhang, Bingxu Chen, Daobin Liu, Yuebo Liu, Jie Li, Xiaohui Li, Linjiang Chen, Yi Luo, and Jun Jiang. Stress-testing large language model agents in a robotic chemistry laboratory. *arXiv preprint arXiv:2607.23045*, 2026.

Rujun Han, Yufan Zhuang, Arijit Ray, Han Yu, Zhongying CuiZhu, George Lee, Yifei Ming, Binz Roy, Varun Sakalkar,

Vishy Tirumalashetty, Burak Gokturk, Tomas Pfister, and Chen-Yu Lee. PLE: Physical-engineering’s last exam.

*arXiv preprint arXiv:2610.30537*, 2026.

Chaoqun He, Renjie Luo, Yuzhuo Bai, Shengding Hu, Zhen Leng Thai, Junhao Shen, Jinyi Hu, Xu Han, Yujie Huang, Yuxiang Zhang, et al. OlympiadBench: A challenging benchmark for promoting AGI with olympiad-level *Linguistics*, 2024.

bilingual multimodal scientific problems. In *Proceedings of the Annual Meeting of the Association for Computational*

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. Measuring

massive multitask language understanding. In *International Conference on Learning Representations*, 2021.

Qian Huang, Jian Vora, Percy Liang, and Jure Leskovec. MLAgentBench: Evaluating language agents on machine learning experimentation. In *International Conference on Machine Learning (ICML)*, 2024.

IAPWS. Release on the IAPWS formulation 2008 for the viscosity of ordinary water substance. International Association for the Properties of Water and Steam, 2008.

Nur Ismail, Cristine Calil Kores, Dimitri Geskus, and Markus Pollnau. Fabry–Pérot resonator: spectral line shapes, *Optics Express*, 24(15):16366–16389, 2016.

generic and related Airy distributions, linewidths, finesses, and performance at low or frequency-dependent reflectivity.

Daniel F. V. James, Paul G. Kwiat, William J. Munro, and Andrew G. White. Measurement of qubits. *Physical* *Review A*, 64(5):052312, 2001.

Peter Jansen, Marc-Alexandre Côté, Tushar Khot, Erin Bransom, Bhavana Dalvi Mishra, Bodhisattwa Prasad Majumder, Oyvind Tafjord, and Peter Clark. DiscoveryWorld: A virtual environment for developing and evaluating automated scientific discovery agents. In *Advances in Neural Information Processing Systems Datasets and* *Benchmarks Track*, 2024.

JCGM. Evaluation of measurement data — guide to the expression of uncertainty in measurement (GUM). Technical Report JCGM 100:2008, Joint Committee for Guides in Metrology (BIPM/ISO), 2008.

Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. SWE-bench: Can language models resolve real-world GitHub issues? In *International Conference on Learning* *Representations (ICLR)*, 2024.

W. B. Joyce and B. C. DeLoach. Alignment of Gaussian beams. *Applied Optics*, 23(23):4187–4196, 1984.

Saurav Kadavath, Tom Conerly, Amanda Askell, et al. Language models (mostly) know what they know. *arXiv* *preprint arXiv:2207.05221*, 2022.

W. R. Klein and Bill D. Cook. Unified approach to ultrasonic light diffraction. *IEEE Transactions on Sonics and* *Ultrasonics*, SU-14(3):123–134, 1967.

Herwig Kogelnik. Coupling and conversion coefficients for optical modes. In *Proceedings of the Symposium on* *Quasi-Optics*, pages 333–347. Polytechnic Press, 1964.

Herwig Kogelnik. Coupled wave theory for thick hologram gratings. *Bell System Technical Journal*, 48(9):2909–2947, 1969.

Herwig Kogelnik and Tingye Li. Laser beams and resonators. *Applied Optics*, 5(10):1550–1567, 1966.

Mario Krenn, Mehul Malik, Robert Fickler, Radek Lapkiewicz, and Anton Zeilinger. Automated search for new quantum experiments. *Physical Review Letters*, 116:090405, 2016.

Stephanie Lin, Jacob Hilton, and Owain Evans. Teaching models to express their uncertainty in words. *Transactions* *on Machine Learning Research*, 2022.

Xiao Liu, Hao Yu, Hanchen Zhang, et al. AgentBench: Evaluating LLMs as agents. In *International Conference on* *Learning Representations*, 2024.

Erwin G. Loewen and Evgeny Popov. *Diffraction Gratings and Applications*. Marcel Dekker, 1997.

Chris Lu, Cong Lu, Robert Tjarko Lange, Jakob Foerster, Jeff Clune, and David Ha. The AI scientist: Towards fully automated open-ended scientific discovery. *arXiv preprint arXiv:2408.06292*, 2024.

Pan Lu, Swaroop Mishra, Tony Xia, Liang Qiu, Kai-Wei Chang, Song-Chun Zhu, Oyvind Tafjord, Peter Clark, and Ashwin Kalyan. Learn to explain: Multimodal reasoning via thought chains for science question answering. In *Advances in Neural Information Processing Systems*, 2022.

H. Angus Macleod. *Thin-Film Optical Filters*. CRC Press, 4th edition, 2010.

Irving H. Malitson. Interspecimen comparison of the refractive index of fused silica. *Journal of the Optical Society of* *America*, 55(10):1205–1209, 1965.

Irving H. Malitson and Marilyn J. Dodge. Refractive index and birefringence of synthetic sapphire. *Journal of the* *Optical Society of America*, 62:1405, 1972.

Dietrich Marcuse. Loss analysis of single-mode fiber splices. *Bell System Technical Journal*, 56(5):703–718, 1977.

Oscar Eduardo Martinez. 3000 times grating compressor with positive group velocity dispersion: Application to fiber compensation in 1.3–1.6 µm region. *IEEE Journal of Quantum Electronics*, 23(1):59–64, 1987.

Alexey A. Melnikov, Hendrik Poulsen Nautrup, Mario Krenn, Vedran Dunjko, Markus Tiersch, Anton Zeilinger, and Hans J. Briegel. Active learning machine learns to create new quantum experiments. *Proceedings of the National* *Academy of Sciences*, 115(6):1221–1226, 2018.

Grégoire Mialon, Clémentine Fourrier, Craig Swift, Thomas Wolf, Yann LeCun, and Thomas Scialom. GAIA: A benchmark for general AI assistants. In *International Conference on Learning Representations*, 2024.

Kazunori Naganuma, Kazuo Mogi, and Hajime Yamada. General method for ultrashort light pulse chirp measurement. *IEEE Journal of Quantum Electronics*, 25(6):1225–1233, 1989.

David N. Nikogosyan. *Nonlinear Optical Crystals: A Complete Survey*. Springer, 2005.

Jingjie Ning, Xueqi Li, Yibo Kong, and Dongting Li. WhatWorkedBench: Benchmarking experimental understanding in AI agents. *arXiv preprint arXiv:2609.27490*, 2026.

Robert J. Noll. Zernike polynomials and atmospheric turbulence. *Journal of the Optical Society of America*, 66(3): 207–211, 1976.

Simon F. Nørrelykke and Henrik Flyvbjerg. Power spectrum analysis with least-squares fitting: Amplitude bias and its elimination, with application to optical tweezers and atomic force microscope cantilevers. *Review of Scientific* *Instruments*, 81(7):075103, 2010.

OpenAI. Measuring how AI agents handle everyday wet-lab science. https://openai.com/index/ measuring-how-ai-agents-handle-wet-lab-science/, November 2026a.

OpenAI. Introducing GPT-6.2 Astra and Sol. https://openai.com/index/introducing-gpt-6-2-astra-sol, 2026b.

OpenAI. On the Navier–Stokes Millennium Prize Problem. https://openai.com/index/navier-stokes-solution/, September 2026c. Manuscript: https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/ navier-stokes.pdf; Lean formalization: https://github.com/openai/NavierStokesAndEuler.

OpenRSI Foundation. OpenPhysics-Bench: Open problems in physics for long-horizon AI agents. https://github.com/ OpenRSI-Foundation/openphysics-bench, 2026.

Tejal Patwardhan et al. GDPval: Evaluating AI model performance on real-world economically valuable tasks. *arXiv* *preprint arXiv:2510.04374*, 2025.

Maurice Pessot, Patrick Maine, and Gerard Mourou. 1000 times expansion/compression of optical pulses for chirped pulse amplification. *Optics Communications*, 62(6):419–421, 1987.

Long Phan, Alice Gatti, Ziwen Han, et al. Humanity’s last exam. *arXiv preprint arXiv:2501.14249*, 2025.

F. Raoult, A. C. L. Boscheron, D. Husson, C. Sauteret, A. Modena, V. Malka, F. Dorchies, and A. Migus. Efficient generation of narrow-bandwidth picosecond pulses by frequency doubling of femtosecond chirped pulses. *Optics* *Letters*, 23(14):1117–1119, 1998.

David Rein, Betty Li Hou, Asa Cooper Stickland, Jackson Petty, Richard Yuanzhe Pang, Julien Dirani, Julian Michael, and Samuel R. Bowman. GPQA: A graduate-level Google-proof Q&A benchmark. In *First Conference on Language* *Modeling (COLM)*, 2024.

W. W. Rigrod. Saturation effects in high-gain lasers. *Journal of Applied Physics*, 36(8):2487–2490, 1965.

Bahaa E. A. Saleh and Malvin Carl Teich. *Fundamentals of Photonics*. Wiley, 2nd edition, 2007.

J. E. Sansonetti and W. C. Martin. NIST handbook of basic atomic spectroscopic data: Strong lines of Hg, Ne, and Ar. National Institute of Standards and Technology, https://physics.nist.gov/PhysRefData/Handbook/, 2005.

Erik Schäffer, Simon F. Nørrelykke, and Jonathon Howard. Surface forces and drag coefficients of microspheres near a

plane surface measured with optical tweezers. *Langmuir*, 23(7):3654–3665, 2007.

Samuel Schmidgall, Yusheng Su, Ze Wang, et al. Agent Laboratory: Using LLM agents as research assistants. *arXiv* *preprint arXiv:2501.04227*, 2025.

SCHOTT AG. SCHOTT optical glass data sheets (Zemax AGF 2017-01-20b via refractiveindex.info). https:// refractiveindex.info, 2017.

Mansoor Sheik-Bahae, Ali A. Said, Tai-Huei Wei, David J. Hagan, and Eric W. Van Stryland. Sensitive measurement

of optical nonlinearities using a single beam. *IEEE Journal of Quantum Electronics*, 26(4):760–769, 1990.

Anthony E. Siegman. *Lasers*. University Science Books, 1986.

R. Simon and N. Mukunda. Minimal three-component SU(2) gadget for polarization optics. *Physics Letters A*, 143 (4–5):165–169, 1990.

Dmitry Sorokin, Alexander Ulanov, Ekaterina Sazhina, and Alexander Lvovsky. Interferobot: Aligning an optical pages 13238–13248, 2020.

interferometer by a reinforcement learning agent. In *Advances in Neural Information Processing Systems*, volume 33,

Giulio Starace, Oliver Jaffe, Dane Sherburn, et al. PaperBench: Evaluating AI’s ability to replicate AI research. *arXiv* *preprint arXiv:2504.01848*, 2025.

Gary J. Swanson. Binary optics technology: The theory and design of multi-level diffractive optical elements. Technical Report TR-854, MIT Lincoln Laboratory, 1989.

Nathan J. Szymanski, Bernardus Rendy, Yuxing Fei, et al. An autonomous laboratory for the accelerated synthesis of novel materials. *Nature*, 624:86–91, 2023.

Mitsuo Takeda, Hideki Ina, and Seiji Kobayashi. Fourier-transform method of fringe-pattern analysis for computer-based topography and interferometry. *Journal of the Optical Society of America*, 72(1):156–160, 1982.

The Terminal-Bench-Science Team. Terminal-Bench-Science 0.1. https://www.tbench.ai/news/ terminal-bench-science-0-1, 2026.

The Terminal-Bench Team. Terminal-Bench: A benchmark for AI agents in terminal environments. https://www. tbench.ai, 2025.

Katherine Tian, Eric Mitchell, Allan Zhou, Archit Sharma, Rafael Rafailov, Huaxiu Yao, Chelsea Finn, and Christopher D. Manning. Just ask for calibration: Strategies for eliciting calibrated confidence scores from language models fine-tuned with human feedback. In *Proceedings of the Conference on Empirical Methods in Natural Language* *Processing*, 2023.

Minyang Tian, Luyu Gao, Shizhuo Dylan Zhang, et al. SciCode: A research coding benchmark curated by scientists. In *Advances in Neural Information Processing Systems Datasets and Benchmarks Track*, 2024.

Emanuel Todorov, Tom Erez, and Yuval Tassa. MuJoCo: A physics engine for model-based control. In *IEEE/RSJ* *International Conference on Intelligent Robots and Systems*, pages 5026–5033, 2012.

Edmond B. Treacy. Optical pulse compression with diffraction gratings. *IEEE Journal of Quantum Electronics*, 5(9): 454–458, 1969.

J. M. Vaughan. *The Fabry–Pérot Interferometer: History, Theory, Practice and Applications*. Adam Hilger, 1989.

Yang Wan and Linchao Zhu. TwinLab-Bench: Evaluating AI scientists in agentic twins of real labs. *arXiv preprint* *arXiv:2611.26248*, 2026.

Miles Wang, Robi Lin, Kat Hu, Joy Jiao, Neil Chowdhury, Ethan Chang, and Tejal Patwardhan. FrontierScience: Evaluating AI’s ability to perform expert-level scientific tasks. *arXiv preprint arXiv:2601.21165*, 2026a.

Ruoyao Wang, Peter Jansen, Marc-Alexandre Côté, and Prithviraj Ammanabrolu. ScienceWorld: Is your agent smarter

than a 5th grader? In *Proceedings of the Conference on Empirical Methods in Natural Language Processing*, pages

11279–11298, 2022.

Xiaoxuan Wang, Ziniu Hu, Pan Lu, Yanqiao Zhu, Jieyu Zhang, Satyen Subramaniam, Arjun R. Loomba, Shichang Zhang, Yizhou Sun, and Wei Wang. SciBench: Evaluating college-level scientific problem-solving abilities of large language models. In *International Conference on Machine Learning (ICML)*, 2024.

Zehao Wang, Mingzhe Han, Wei Cheng, Yue-Kai Huang, Philip Ji, Denton Wu, Mahdi Safari, Flemming Holtorf, Kenaish AlQubaisi, Norbert M. Linke, Danyang Zhuo, Yiran Chen, Ting Wang, Dirk Englund, and Tingjun Chen. Agentic AI for scalable and robust optical systems control. *arXiv preprint arXiv:2602.20144*, 2026b.

Yibo Wen and Han Liu. Autonomous Science Bench: Evaluating AI agents for autonomous scientific discovery. *arXiv*

*preprint arXiv:2610.18449*, 2026.

Matt L. Wiemann, Lindsay M. Smith, Peter Melchior, Siddharth Mishra-Sharma, Andrew Gordon Wilson, Pavel Izmailov, and Carolina Cuesta-Lázaro. DiscoverPhysics: Benchmarking LLMs for out-of-the-box scientific thinking. In *Advances in Neural Information Processing Systems*, 2026.

Paul B. Wigley, Patrick J. Everitt, Anton van den Hengel, et al. Fast machine-learning online optimization of ultra-cold-atom experiments. *Scientific Reports*, 6:25890, 2016.

Tianbao Xie, Danyang Zhang, Jixuan Chen, Xiaochuan Li, Siheng Zhao, Ruisheng Cao, Jing Hua Toh, Zhoujun computer environments. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2024.

Cheng, Dongchan Shin, Fangyu Lei, et al. OSWorld: Benchmarking multimodal agents for open-ended tasks in real

Miao Xiong, Zhiyuan Hu, Xinyang Lu, Yifei Li, Jie Fu, Junxian He, and Bryan Hooi. Can LLMs express their uncertainty? an empirical evaluation of confidence elicitation in LLMs. In *International Conference on Learning* *Representations*, 2024.

Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct: Synergizing reasoning and acting in language models. In *International Conference on Learning Representations (ICLR)*, 2023.

Shunyu Yao, Noah Shinn, Pedram Razavi, and Karthik Narasimhan. τ-bench: A benchmark for tool-agent-user interaction in real-world domains. *arXiv preprint arXiv:2406.12045*, 2024.

Shuyan Zhou, Frank F. Xu, Hao Zhu, Xuhui Zhou, Robert Lo, Abishek Sridhar, Xianyi Cheng, Tianyue Ou, Yonatan Bisk, Daniel Fried, Uri Alon, and Graham Neubig. WebArena: A realistic web environment for building autonomous agents. In *International Conference on Learning Representations (ICLR)*, 2024.

## Appendix

**Foundational Primer on Tabletop Optics and Experimental Metrology**

A

OpticsLab treats tabletop optics as a model system for closed-loop experimental science (Sections 1, 3

and 4). To make both our main-text findings and the 20 laboratory handbooks in Section B completely

self-contained for machine learning researchers, this primer introduces the domain foundations underlying

the benchmark along its four architectural pillars:

1. **Light as a controllable spatiotemporal wave** (Section A.1)—the physical intuition behind the four optical degrees of freedom in Equation (3) that group our 20 laboratories into Properties 1–4;

2. **Light–matter coupling, laser gain, nonlinearity, and damage** (Section A.2)—how passive, amplifying, and nonlinear media transform optical fields (layer N of Equation (1)) and impose hard physical safety boundaries;

3. **Benchtop architecture: components, optomechanics, and sensors** (Section A.3)—how real optical tables route, actuate, and indirectly observe fields across layers G, P, and D (Table 10); and

4. **Closed-loop laboratory craft and ISO GUM uncertainty budgeting** (Section A.4)—why open-loop formulas fail under realistic systematics (\[E1\]–\[E6\]) and how experimentalists decouple nuisances and propagate Type A ⊕Type B error bars (Equation (2)).

## Light as a Controllable Spatiotemporal Wave

**A.1**

Every experiment in OpticsLab prepares, transforms, and measures an electromagnetic wave E(r⊥, z, t) (Born

and Wolf, 1999; Saleh and Teich, 2007) with the spatiotemporally coupled form

![Equation 17](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-17.png)

1. Beam envelope

2. Polarization

3. Spatial phase

4. Spectral phase

Whereas geometric ray tracing treats light as infinitely thin straight lines, laboratory optics manipulates four

distinct wave degrees of freedom—corresponding directly to the four properties of Table 2:

**1. Spatial beam envelope, diffraction, and photon momentum (Property 1:** T5, T13, T20**).**

Because any spatially confined wave diffracts, a laser beam (TEM00 Gaussian mode of wavelength λ, typically

400–700 nm in the visible and 0.8–1.55 µm in the near-infrared) cannot focus to a mathematical point.

Instead, it narrows to a minimum transverse radius w0—the *beam waist*—and diverges symmetrically over

a characteristic depth of focus called the *Rayleigh range*, zR = πw2 0/λ (Siegman, 1986). Tighter focusing

(smaller w0) inevitably accelerates divergence (shorter zR). Passing through free space and lenses transforms

the complex beam parameter q(z) = (z −z0) + izR via 2 × 2 ABCD ray-transfer matrices. Crucially,

coupling free-space light into a resonant cavity (T5) or a micron-core single-mode fiber (T13) is governed

by a complex inner-product overlap integral: reaching high efficiency (*mode-matching*) requires matching

both spot radius and wavefront curvature simultaneously, not merely hitting a target coordinate. Moreover,

because each photon carries momentum p = ℏk, refracting a tightly focused milliwatt beam through a

micron-sized dielectric bead imparts piconewton restoring forces that suspend the particle like a microscopic

harmonic spring (*optical tweezers*, T20).

In free space, the

**2. Transverse polarization and interfacial reflection (Property 2:** T6, T8, T14**).**

electric field oscillates in the 2D plane perpendicular to propagation. Its polarization vector ˆe may trace a line

(*linear*), a circle (*circular*), or an ellipse (*elliptical polarization*), represented without phase ambiguity as a real

unit Stokes vector S = (S1, S2, S3)⊤on the 3D Poincaré sphere (T6) (Collett, 1993). Polarization governs two

key benchtop phenomena. First, oblique reflection at any boundary between media treats field components

parallel (p-polarized) and perpendicular (s-polarized) to the plane of incidence asymmetrically via the Fresnel

equations; at *Brewster’s angle* (tan θB = n2/n1), p-polarized reflection vanishes completely, providing a

sharp anchor for separating thickness from refractive index in thin-film reflectometry and ellipsometry (T8,

T14) (Azzam and Bashara, 1977). Second, anisotropic crystals exhibit *birefringence*—distinct refractive indices

(no ̸= ne) along orthogonal crystal axes—enabling thin crystal plates (*waveplates*) to apply programmable

SO(3) rotations on the Poincaré sphere (T6, T14, T18).

**3. Spatial phase, interference, resonance, and diffraction (Property 3:** T7, T9, T11, T12, T15–T18**).**

Optical carriers oscillate near 1014Hz, orders of magnitude faster than any electronic circuit. Every optical

detector therefore measures only time-averaged intensity I ∝⟨|E|2⟩, erasing phase on a single beam. Wave

optics converts hidden phase differences into measurable intensity patterns through *coherent superposition*:

overlapping two waves E1 and E2 sums their complex amplitudes *before* squaring,

![Equation 18](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-18.png)

A half-wavelength path shift (∼250–500 nm) flips cos ∆ϕ from +1 (bright peak) to −1 (dark null), turning

sub-nanometer surface steps or air-index shifts into macroscopic fringes (*interferometry*, T9, T17). Extending

two-beam interference across multiple reflections or spatial apertures produces four foundational building blocks:

• *Thin-film interference (T8, T14):* Top- and bottom-surface reflections of a sub-micron coating interfere across wavelength and angle, encoding optical thickness nd (Macleod, 2010).

• *Optical resonators (T7, T15):* Two facing mirrors bounce light hundreds of times so round-trip waves reinforce only at discrete resonant frequencies spaced by the *free spectral range* FSR = c/(2Lopt), forming needle-sharp transmission peaks whose spacing-to-linewidth ratio defines cavity *finesse* F (Vaughan, 1989).

• *Periodic diffraction gratings (T1, T2, T11, T16, T18):* Arrays of microscopic grooves (period dg) scatter wavelets that reinforce at angles obeying mλ = dg(sin α + sin β) for integer order m (Loewen and Popov, 1997). Because diffraction angle depends only on the product mλ, second-order (m=2) ultraviolet light at λUV exits at the exact same angle as first-order (m=1) visible light at 2λUV—producing false “ghost” lines unless UV photons are filtered out ahead of the grating (T11).

• *Continuous wavefront aberrations (T12):* Smooth 2D phase distortions ϕspace(r⊥) across a pupil (decomposed into orthogonal Zernike polynomials such as defocus, astigmatism, coma, and spherical aberration) blur focal images and depress peak focal intensity (*Strehl ratio* S ≈exp(−σ2 ϕ)) until flattened by adaptive optics (Goodman, 2005).

In

**4. Spectral phase, Fourier duality, and ultrafast “chirp” (Property 4:** T1–T4, T10, T19**).**

the frequency domain, an optical field’s power spectrum S(ω) = |˜E(ω)|2(reported in angular frequency

ω, vacuum wavelength λ = 2πc/ω, or wavenumber ˜ν = 1/λ in cm−1) distinguishes single-frequency lasers,

multimode cavity combs (T17), discrete atomic transition lines used as absolute wavelength rulers (T11, T17),

and broadband continua (T1–T4, T8, T9). By the Fourier uncertainty relation ∆ω ∆τ ≥const (Diels and

Rudolph, 2006), confining light into a 100 fs (10−13s) flash—a sheet of light just 30 µm thick in air—*requires*

locking a broad band of frequencies together with flat spectral phase (*transform-limited pulse*). When such a

pulse traverses dispersive media where refractive index n(ω) varies with color, spectral phase curves nonlinearly,

delaying different colors by group arrival time τ(ω) = ∂φspec/∂ω:

• *Group-delay dispersion (*GDD = ∂2φspec/∂ω2*, in* fs2*):* Sweeps arrival time linearly with frequency (*chirp*), stretching a femtosecond pulse to picoseconds without altering its power spectrum S(ω). Normal optical glasses delay blue relative to red (GDD \> 0, *positive chirp*), whereas pairs of diffraction gratings route red along longer geometric paths than blue (GDD \< 0, *negative chirp*) (Treacy, 1969).

• *Third-order dispersion (*TOD = ∂3φspec/∂ω3*, in* fs3*):* Quadratic curvature in τ(ω); even when GDD sums to zero, uncancelled TOD distorts pulses into asymmetric ringing tails and broadens mixed spectra (T1–T3).

**Light–Matter Coupling: Linear Media, Laser Gain, Nonlinearity, and Damage**

**A.2**

While free space and passive mirrors merely route or delay waves (layers G and P of Equation (1)), active

materials transform optical energy, spectrum, or device state itself (layer N):

Linear isotropic media are characterized by

**Complex refractive index and active index modulation.**

a complex refractive index ˜n(ω) = n(ω) + ik(ω), where the real part n(ω) governs phase speed and Fresnel

reflection (T3, T8, T9) while the extinction coefficient k(ω) governs exponential absorption (T14). Active

modulators reshape n dynamically: in an acousto-optic modulator (T16), a radio-frequency piezoelectric

transducer launches a traveling sound wave through a crystal, creating a moving Bragg index grating

whose diffraction efficiency oscillates non-monotonically as sin2(π

√︁

PRF/Pπ); in a liquid-crystal spatial light

modulator (T18), per-pixel voltages tilt birefringent molecules along a hidden director axis to imprint a

programmable 2D phase map ϕ(g).

Inside an optically pumped laser resonator

**Stimulated emission, laser threshold, and gain saturation.**

(T15), an inverted crystal amplifies circulating light while a partially transmissive *output-coupler* mirror

(reflectivity Roc \< 1) extracts the useful beam. Coherent oscillation begins only when round-trip small-signal

gain 2KPpump exceeds internal parasitic loss δi plus mirror transmission −ln Roc (the Findlay–Clay threshold

law). Above threshold, circulating intensity depletes population inversion (*gain saturation* characterized

by Psat) (Rigrod, 1965; Siegman, 1986): choosing Roc too close to 1 traps light inside until internal loss δi

consumes it, whereas choosing Roc too low starves feedback, creating a unique optimal mirror reflectivity R⋆ oc.

At everyday

**Nonlinear frequency mixing, Kerr self-action, and irreversible optical breakdown.**

irradiance, bound electrons respond harmonically to E, so intersecting light beams never exchange energy or

change wavelength. Ultrashort or tightly focused laser pulses concentrate megawatts to hundreds of gigawatts

per cm2, driving atomic restoring forces into anharmonic regimes (Saleh and Teich, 2007; Nikogosyan, 2005):

• *Second-order (*χ(2)*) frequency conversion (T1, T4, T10):* Non-centrosymmetric birefringent crystals such as β-BaB2O4 (BBO) fuse two lower-frequency photons into one higher-frequency photon via second-harmonic (ω + ω →2ω) or sum-frequency generation (ω1 + ω2 →ω3). Conversion builds up macroscopically *only* when input and generated waves travel at equal phase velocities (*phase matching*, ∆k(θxtal, λ) = 0), tuned by rotating the crystal relative to its internal optic axis within a narrow sinc2(∆kL/2) angular acceptance window. In T1, mixing two broadband pulses carrying equal-and-opposite linear chirps (ω0 ± t/GDD) collapses their instantaneous sum frequency to a constant 2ω0, concentrating broadband femtosecond energy into a narrowband picosecond line.

• *Third-order (*χ(3)*) Kerr nonlinearity and irreversible breakdown (T19):* At high focal irradiance I, any crystal’s refractive index shifts as ∆n = n2I (acting as an intensity-dependent Kerr lens) while two-photon absorption attenuates transmission as ∆α = βI, both measured by translating the sample through focus in a Z-scan (Sheik-Bahae et al., 1990). Exceeding the material’s dielectric breakdown threshold (Ipeak \> Idmg), however, triggers avalanche ionization that permanently burns a crater into the crystal—an irreversible physical failure with no software undo.

**Benchtop Architecture: Optical Components, Optomechanics, and Sensors**

**A.3**

OpticsLab exposes both open 2D breadboards (free-table benches, T1–T4, where agents assemble lay-

outs from a 48-SKU optical cabinet) and dedicated multi-axis instruments (T5–T20). Across both bench

types, hardware organizes into a five-stage physical pipeline—*sources* →*routing & spatial conditioning* →

*phase/polarization/spectral control* →*optomechanical actuation* →*indirect sensing* (Table 10)—featuring

three practical engineering patterns central to benchwork:

1. **Multi-element beam routing and two-level folding.** Because one mirror tilt fixes angle at only one pivot, aligning an off-axis beam onto a target axis in both position *and* angle requires *two* separated mirrors (*beam walking*, T13, T15). On double-pass ultrafast compressors (T1, T2), sending a dispersed beam back through a grating pair without colliding with input mounts uses a two-deck geometry: a vertical *roof* *retro-mirror* steps the returning beam down by 15 mm, allowing a flat-edged *D-shaped pickoff mirror* on the lower deck to extract the output beam cleanly beside the incoming path while cancelling spatial chirp. Simple *adjustable irises* likewise play three distinct roles: centering crosshairs during alignment (T1, T4), angular-obliquity stops preventing off-axis fringe washout (T17), and far-field apertures converting Kerr wavefront curvature into power swings (T19).

2. **Optomechanical actuation and mechanical non-idealities.** Continuous degrees of freedom are driven by kinematic tip/tilt mounts, rotary stages, 5-axis fiber stages, piezo nanopositioners, and linear optical delay stages (where moving a retro-reflector by ∆x = 0.15 mm shifts round-trip arrival time by ∆τ = 2∆x/c = 1 ps). Unlike idealized continuous actions in virtual control benchmarks, physical mechanics carry undocumented dial zero-offsets (θ0), leadscrew *backlash* deadbands upon reversing motor direction, encoder scale errors, lens-swap seating jumps, and ambient thermal expansion over lab\_hours.

3. **Indirect phase sensing and “light-gates-light” ultrafast diagnostics.** Because detectors record only noisy intensity degraded by dark currents, instrument response functions (∆λIRF), and parasitic RC roll-off (T20), spatial phase is sensed indirectly via lenslet spot displacements (*Shack–Hartmann wavefront* *sensor*, T12), invisible near-infrared routing is checked qualitatively on phosphorescent *IR viewing cards* (view\_beams, T1–T4), and femtosecond pulses—far too fast for picosecond electronics—gate *delayed* *copies of themselves* inside thin χ(2)crystals via *intensity autocorrelators* (pulse width), *cross-correlators* (inter-arm synchronization ∆τ, T1, T3, T4), and *SHG-FROG* spectrograms (joint pulse width and chirp reconstruction, T2) (Diels and Rudolph, 2006).

**Hardware Family & Examples** **Physical Role on the Optical Bench** **Typical Imperfection / Trap in OPTICSLAB** **Labs**

Supply monochromatic carriers, frequency

combs, absolute atomic reference lines, or

broadband ultrafast pulses

## Light Sources

CW/tunable lasers, fs pulses,

white-light & Hg/Ne/Ar/Rb

lamps

Steer position & angle (2-mirror walk);

step beam height by 15 mm for

collision-free double passes; safely absorb

stray beams

## Beam Routing & Folding

Planar mirrors, vertical roof

retro-mirror, D-pickoff, beam

dump

Focus, collimate, or ABCD mode-match

Gaussian beams; define alignment axes,

obliquity limits, or far-field apertures

## Spatial Conditioning

Spherical/aspheric lenses,

adjustable irises, 2-mirror

cavities

Split/recombine interferometer arms;

disperse colors angularly or add +/−

chirp (GDD/TOD); block UV m≥2

ghosts

## Splitting & Spectral Optics

Beamsplitters, gratings,

dispersive glass blocks,

long-pass filters

Rotate/analyze polarization on Poincaré

sphere; flatten wavefronts (DM); write

programmable phase ramps (SLM) or RF

Bragg shifts (AOM)

## Polarization & Active Phase

Waveplates (HWP/QWP),

polarizers, DM, LCoS SLM,

AOM

Mix frequencies (χ(2)SHG/SFG), induce

intensity-dependent index/absorption

## Nonlinear & Active Media

Type-I BBO, Kerr crystals,

laser gain crystals,

dielectric/absorbing films

(n2, β), amplify light, or form thin-film

fringes

Translate optical delay (∆τ = 2∆x/c),

scan focus z, rotate crystals/analyzers, or

drive nanometric sinusoidal calibration

## Optomechanics

Linear delay stages, rotary

mounts, 5-DOF fiber & piezo

stages

Measure scalar flux, 2D spot/PSF

profiles, kHz Brownian bead jitter,

qualitative NIR beam hits, or wavelength

spectra I(λ)

## Power, Spatial & Spectral Sensors

Power meter, CMOS camera,

QPD, IR card, grating/FT

spectrometers

Sense local wavefront slopes ∇⊥ϕ (WFS);

gate fs pulses against themselves in χ(2)

## Wavefront & Ultrafast Sensors

Shack–Hartmann WFS,

autocorrelator, cross-correlator,

SHG-FROG

crystals to measure width, ∆τ, and chirp

Unknown input waist/pointing,

residual source chirp, power drift,

dial λ offset

All (T1–T20)

Hand-placement jitter

(±0.2 mm, ±0.05◦), mount

bounding-box collisions

T1–T4, T13, T15

Focal-length manufacturing spread

(±2%), clear-aperture clipping,

lens-swap jump

T5, T7, T13, T15,

T17, T19

Split-ratio & glass-melt index

tolerances (ISO 12123), wrong

groove density, UV ghosts

T1–T4, T8, T9, T11,

T17

Mount zero-angle offsets, retardance

errors, DM rotation/NCPA,

nonlinear LC LUT, RF rollover

T6, T8, T12, T14,

T16, T18

Mislabelled cut angle θc, flip sign, T1, T4, T8, T10,

**irreversible optical burn** (I \> Idmg) T14, T15, T19

Gear **backlash** on reversal, stage

zero-offset, encoder scale error,

thermal drift

T1–T6, T9, T10,

T13, T17, T19, T20

Dark baseline, shot/glitch noise,

QPD low-pass roll-off, slit IRF

broadening, cubic dial warp

All (T1–T20)

Non-common-path aberration (WFS

vs. PSF), narrow sub-mm temporal

overlap window

T1–T4, T12

**Table 10** Functional guide to optical benchtop hardware across **OPTICSLAB**, mapping physical components to what they

do to an optical wave, what real-world systematic or safety hazard they introduce, and which laboratories feature them.

**Experimental Metrology: Closed-Loop Calibration Craft and ISO GUM Uncertainty**

**A.4**

Knowing textbook wave equations does not suffice to solve an experiment when target parameters θtarget are

entangled with undocumented apparatus nuisances θnuis (\[E1\]–\[E6\] in Section 4.2). Across all 20 laborato-

ries, experimentalists—and successful agents—rely on two methodological pillars rarely tested in machine

learning benchmarks:

Because static systematic offsets cannot

**1. Five canonical closed-loop nuisance-decoupling protocols.**

be reduced by averaging repeated reads at the same setting, laboratory protocols actively reconfigure the

apparatus to isolate, cancel, or bound nuisances within budget Bk:

• *Differential baseline subtraction (T3, T8, T9, T14, T19):* Recording dark frames, empty-arm spectra, or straight-through sample-out air scans cancels source chirp, beamsplitter dispersion, detector pedestals, and polarizer dial offsets (δP, δC) exactly before inserting the unknown sample.

• *Primary physical reference anchoring (T10, T11, T17, T20):* Calibrating warped instrument dials and unknown detector sensitivities against invariant physical anchors—NIST atomic emission lines for spectrometer polynomials (T11), optical HeNe/Rb clocks for stage encoders (T17), front-surface retroreflection for crystal normal incidence (T10), and sinusoidal piezo stage spikes for Volt-per-meter QPD scale (T20).

• *Unidirectional mechanical preloading (T10, T12, T13):* Approaching every scan point strictly from one motor direction (rewinding past the start point before sweeping upward) eliminates gear backlash hysteresis.

• *Symmetric* A*–*B*–*B*–*A *drift bracketing and sensorless nulling (T6, T7, T9, T12):* Alternating reference and target reads in symmetric time order cancels linear ambient thermal drift, while tuning directly on an orthogonal dark analyzer port (T6) or science-camera focal Strehl (T12) bypasses gain drift and non-common-path wavefront sensor biases.

• *Causal upstream-to-downstream isolation and low-intensity safety staging (T1, T4, T19):* Probing intermediate beamline stages sequentially via flip-mirror taps isolates masked multi-faults in logarithmic steps (T1, T4), while profiling focal spot radius w0 at attenuated low energy bounds peak intensity I0 ∝Ep/w2 0safely below Idmgbefore high-power nonlinear scans (T19).

**2. ISO GUM uncertainty budgeting: Type A statistical scatter vs. Type B systematic error.**

In physical metrology, a point estimateˆθ without a calibrated uncertainty ˆσ is scientifically uninterpretable.

The international *Guide to the Expression of Uncertainty in Measurement* (ISO/JCGM GUM) (JCGM, 2008)

distinguishes two orthogonal variance sources for any inferred quantityˆθ = f(y, η):

√︂

ˆσtotal =

∑︂ σ2

σ2 Type A+ σ2 Type B= Type B,

)︃2 σ2 (5) ηm.

(︃∂f

∂ηm

m

*Type A (statistical) uncertainty* σType A measures random scatter across repeated observations—such as photon shot noise, readout jitter, and the diagonal Cramér–Rao covariance (J⊤WJ)−1returned by nonlinear least- √ squares routines (curve\_fit)—and shrinks as 1/

N with denser sampling. *Type B (systematic) uncertainty*

σType B captures non-statistical uncertainty in nuisance parameters ηm that remain fixed within an episode:

residual calibration uncertainty (σα0, σδP ), catalog and material batch tolerances (such as ISO 12123 glass-melt

refractive-index spread σn,melt in T9 or Sellmeier model discrepancy in T10), finite encoder/slit resolution,

and uncancelled thermal drift. Crucially, collecting more data points along a single curve shrinks σType A →0

while leaving σType B untouched. Reporting raw curve-fit residuals as ˆσ—while ignoring Jacobian propagation

of Type B nuisances or conversely padding vacuous error bars beyond σmax—is the primary mechanism behind

the gap between physical accuracy and calibrated Pass Rate documented across evaluated models in Section 5.

**Illustrated Physics & Experimental Guide for All 20 Laboratories (**T1–T20)

B

Building on the foundational optics and experimental metrology primer in Section A, this appendix provides a

self-contained visual and experimental handbook for all 20 laboratories, grouped by the same four properties

of light as Section 3 and Table 2. Each laboratory entry pairs a three-panel schematic—showing **(a)** the optical

apparatus and hidden hardware imperfections, **(b)** the measured physical signal and naive textbook failure

trap, and **(c)** the agent’s action/sensor tool interface and graded submission—with a four-part explanation

covering: (i) *what the task does and why open-loop textbook formulas fail*, (ii) *governing physical laws and*

*observables*, (iii) *hidden per-seed laboratory systematics*, and (iv) *the closed-loop calibration protocol and*

*graded Pass Rate requirements*.

**Property 1: Spatial Profile (**T5, T13, T20)

**B.1**

T5**: Gaussian Beam** ABCD **Mode-Matching to an Optical Cavity (Easy** · 8.0 h)

**B.1.1**

**T5  ·  Gaussian Beam ABCD Mode-Matching to an Optical Cavity** **Easy · B = 8.0 h · Dedicated · Spatial profile**

**Apparatus & Closed-Loop Controls** **Cavity Mode Overlap η** **Task Interface & Deliverable**

## 1. Profile w(z)

**±2% f tol. + cavity shift**

## Unknown

**w₀, z₀**

**Cavity η≥96%**

**Lens f₁** **Lens f₂**

100

## Actuate:

place\_lens (13 SKUs),

move\_lens on rail

## Observe:

beam\_profiler(z),

cavity\_coupling

80

## Trap:

Unknown input (w0,z0)

& ±2% lens f tolerance

Nominal ABCD (86%)

Fine-tuned (98.5%)

60

50

**Submit (±1σ):** **measured\_w0 ± σ,** **coupling\_eff ± σ**

−20 −10 0 10 20 Lens Fine Shift (mm)

• **What the Task Does & Why Naive Formulas Fail.** Before a laser beam can enter a resonant optical cavity (used in gravitational-wave detectors and atomic clocks), its transverse spot size and wavefront curvature must match the cavity’s natural fundamental mode. Unlike a geometric ray, a laser beam cannot focus to a point; it narrows to a minimum waist radius w0 at axial position z0 and diverges symmetrically on both sides. The agent must pick two lenses from a 13-lens cabinet and place them on a 1 m rail so that ≥96% of the laser power couples into a downstream cavity. Plugging nominal lens focal lengths into an analytic solver fails (η ≈68%) because both the incoming beam waist and the real lens focal lengths deviate from catalog values, and the cavity entrance shifts across episodes.

• **Physical Background & Governing Equations.** A fundamental TEM00 Gaussian beam at wavelength λ is completely described by its complex beam parameter q(z) = (z −z0) + izR, where zR = πw2 0/λ is the Rayleigh range (the distance over which the beam cross-sectional area doubles) and the transverse 1/e2

![Equation 19](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-19.png)

1 + ((z −z0)/zR)2. Propagation across free-space distances d and thin

lenses of focal length f updates q via the 2 × 2 ray-transfer matrix qout = (Aqin + B)/(Cqin + D). Power

coupling η ∈\[0, 1\] into a cavity of target waist (wc, zc) reaches unity only when both waist size and axial

waist location coincide simultaneously (Kogelnik and Li, 1966; Kogelnik, 1964).

spot radius evolves as

• **Hidden Systematics & Failure Modes.** Unknown source waist radius w0 and waist location z0; hidden ±2% manufacturing tolerances on all 13 stocked 1-inch lenses; hidden cavity waist/position offsets (±15% in wc, ±40 mm in zc); finite clear-aperture clipping if the beam expands too broadly between lenses; and K=3 post-submission rail thermal drift (±0.25 mm) requiring robust mode-matching margins.

• **Closed-Loop Calibration Protocol & Graded Submission.** First, profile the bare beam with the sliding camera at ≥4 rail positions spanning both near and far fields to fit (w0 ± σw0, z0 ± σz0). Second, solve two-lens ABCD configurations that avoid lens-edge clipping and mount the chosen lens pair. Third, close the loop directly on live cavity transmission (measure\_coupling), translating both lens micrometers (≤15 mm fine steps) to absorb lens focal-length tolerances and hidden cavity shifts until η ≥0.96, then submit the calibrated input beam parameters (w0, z0) ± 1σ alongside the final rail state (Joyce and DeLoach, 1984).

T13**: Five-DOF Single-Mode Fiber Coupling (Easy** · 5.0 h)

**B.1.2**

**T13  ·  Five-DOF Single-Mode Fiber Coupling of a Tilted Beam** **Easy · B = 5.0 h · Dedicated · Spatial profile**

**Apparatus & Closed-Loop Controls** **SMF Coupling vs. Asphere f** **Task Interface & Deliverable**

**Wrong initial lens (\<23%) + z walk-off**

## Camera multi-z -\> θ\_x,θ\_y

## Tilted Beam

## (θ\_x, θ\_y)

**5-DOF**

## Fiber PM

## SMF

## Swap f\*!

## Actuate:

select\_lens, set\_stage

(x, y, z, tx, ty)

## Observe:

view\_facet\_spot(z),

measure\_power

60

## Trap:

Mismatched lens + beam

tilt walks off during Δz

40

Matched tilt & xyz

Initial wrong f (23%)

20

**Submit (±1σ):** **w\_col ± σ,** **tx0 ± σ, ty0 ± σ**

4 6 8 10 12 14 16 18 Focal Length f (mm)

• **What the Task Does & Why Naive Formulas Fail.** Coupling free-space laser light into a telecom single-mode

optical fiber requires focusing the beam onto a microscopic core just 6–10 µm wide while aligning both

position and angle. Here the bench starts with an intentionally wrong focusing lens installed (capping

theoretical efficiency near ∼23% even under perfect alignment) and a hidden angular tilt on the incoming

beam. Naive coordinate ascent on the 5-axis stage gets trapped: stepping the fiber along z walks the tilted

beam sideways off the core, and reversing motor directions triggers mechanical leadscrew backlash.

• **Physical Background & Governing Equations.** A collimated Gaussian beam of radius wcol focused by an aspheric lens of focal length f forms a focal spot of radius wfoc = λf/(πwcol). Matching the fiber’s fundamental mode-field radius wf (3.1–5.2 µm) requires selecting f⋆≈πwfwcol/λ. Residual lateral offset (∆x, ∆y), axial defocus ∆z, and angular tilt (∆θx, ∆θy) degrade coupling exponentially via the overlap

4w2 focw2 −2(∆x2+ ∆y2)/(w2 foc+ w2 \[︁ \]︁

integral η ∝ (Kogelnik, 1964; Marcuse, 1977). f f)2 exp f) (w2 foc+w2

• **Hidden Systematics & Failure Modes.** Mismatched initial lens focal length; unknown collimated beam radius wcol and oblique beam propagation vector (θx, θy) causing coupled (x, y)-walk-off during z focus scans; random mechanical focal jump (±160 µm) whenever a lens is swapped; 5-axis stage backlash deadband on direction reversals; and ambient thermal drift.

• **Closed-Loop Calibration Protocol & Graded Submission.** Capture beam-profiler images at multiple z planes before the lens to jointly fit wcol and the 3D beam tilt (θx, θy). Swap in the catalog lens closest to f⋆, set the fiber stage tip/tilt to match (θx, θy), and translate (x, y, z) co-linearly along the tilted beam axis to recover first light after the lens-swap jump. Finish with unidirectional (preloaded) 5-DOF parabolic fine scans on the fiber power meter to exceed η ≥88% (Joyce and DeLoach, 1984), and submit wcol and the tilt (θx, θy) ± 1σ; the final coupling is evaluated on the aligned bench.

T20**: Optical Tweezers Power Spectral Density & Faxén Wall Calibration (Easy** · 0.12 h)

**B.1.3**

**T20  ·  Optical Tweezers Brownian PSD & Faxén Near-Wall Calibration** **Easy · B = 0.12 h · Dedicated · Spatial profile**

**Brownian Power Spectrum S\_V(f)**

**Apparatus & Closed-Loop Controls** **Task Interface & Deliverable**

**Faxén wall drag γ(h) + diode filter!**

10−1

## QPD S\_V(f)

## R?

## + Temp T

10−2

## h

10−3

10−4

**Glass Coverslip Wall (z\_touch) + Piezo Drive**

## Actuate:

thermometer, move\_z,

set\_drive (piezo spike)

100

## Observe:

QPD voltage PSD S\_V(f)

at multiple heights h

## Trap:

Near-wall Faxén drag γ(h),

0.8x focus shift & QPD filter

Bulk Lorentzian

Wall + diode + spike

**Submit (±1σ):** **kappa ± σ, bead\_R ± σ,** **detector\_V\_per\_um ± σ**

101 104 102 103

Frequency f (Hz)

• **What the Task Does & Why Naive Formulas Fail.** A tightly focused infrared laser beam acts as microscopic “optical tweezers,” holding a 1 µm glass bead suspended in water via photon momentum transfer (p = ℏk). Because water molecules constantly bombard the bead, its jitter inside the focal spot acts like a Brownian spring whose fluctuation spectrum reveals the piconewton trap stiffness κ. Naive Lorentzian curve fitting fails for two reasons: near the glass coverslip, viscous squeeze-film drag slows the bead down (biasing apparent stiffness unless height h is modeled), and the silicon quadrant photodiode (QPD) acts as a parasitic low-pass filter that mimics high-frequency Brownian roll-off.

• **Physical Background & Governing Equations.** In an overdamped fluid of temperature-dependent viscosity η(T) (IAPWS, 2008), a sphere of radius R experiences bulk Stokes drag γ0 = 6πη(T)R, amplified near 16(R/h) + 1 \[︁ a planar wall at height h by Faxén’s hydrodynamic correction γ(h) = γ0 1 −

8(R/h)3 −

16(R/h)5\]︁−1. Thermal motion produces a one-sided voltage power spectral density (PSD)

256(R/h)4 −

β2kBT

π2γ(h) (f2+f2

c) · gdiode(f), with corner frequency fc(h) = κ/(2πγ(h)) and detector Volts-per-meter

SV (f) =

sensitivity β (Berg-Sørensen and Flyvbjerg, 2004; Schäffer et al., 2007).

• **Hidden Systematics & Failure Modes.** Unknown individual microsphere radius R (±5% fabrication spread around 1 µm); unknown coverslip contact coordinate ztouch; oil-to-water refractive-index focal shift (∼0.8× stage travel); unknown QPD sensitivity β0; and unintended silicon photodiode parasitic filtering (fdiode ∼3– 6 kHz) (Berg-Sørensen et al., 2003).

• **Closed-Loop Calibration Protocol & Graded Submission.** Read fluid temperature T to fix η(T) and locate

the coverslip via touch\_surface. Retract deep into bulk water and apply a known sinusoidal piezo stage

drive (calibrate\_piezo) to calibrate β directly from the deterministic spike in the PSD (Schäffer et al.,

2007). Acquire thermal PSDs across multiple calibrated heights h above the wall and jointly fit fc(h),

Faxén wall scaling, and high-frequency diode roll-off to decouple and submit (κ0, β0, R) ± 1σ (Nørrelykke

and Flyvbjerg, 2010).

**Property 2: Polarization (**T6, T8, T14)

**B.2**

T6**: Stokes Polarimetry & Universal QWP–HWP–QWP Synthesis (Easy** · 5.5 h)

**B.2.1**

**T6  ·  Stokes Polarimetry & QWP–HWP–QWP Polarization Synthesis** **Easy · B = 5.5 h · Dedicated · Polarization**

**Apparatus & Closed-Loop Controls** **Orthogonal Nulling Scan** **Task Interface & Deliverable**

**±3° retardance & ±2.5° zero-offsets**

10−1

## Unknown

**6-State**

**Analyzer**

## S\_in

10−2

**QWP₁** **HWP** **QWP₂**

10−3

## Null orthogonal leakage!

## Actuate:

mount/remove/rotate

QWP1, HWP, QWP2

100

## Observe:

measure\_analyzer

(H, V, D, A, R, L)

## Trap:

Waveplate retardance &

mount angle offsets

Analytic angles (~96%)

Extinction null (\>99.9%)

**Submit (±1σ):** **input\_stokes ± σ,** **output\_fidelity ± σ**

−8 −6 −4 −2 0 2 4 6 8 Waveplate Δθ (deg)

• **What the Task Does & Why Naive Formulas Fail.** Polarization describes the geometric ellipse traced by the electric field vector ˆe perpendicular to the beam. Given a laser in an unknown elliptical polarization state, the agent must measure that input state and rotate three birefringent waveplates—quarter-wave, half-wave, quarter-wave (QWP1–HWP–QWP2)—to convert it into a prescribed target state with power fidelity F ≥99.6%. Computing waveplate angles analytically from textbook Mueller matrices stalls around F ≈96% because every physical waveplate has both an unknown mount zero-angle offset and a slight thickness retardance error.

• **PhysicalBackground&GoverningEquations.** Any fully polarized beam maps to a unit vector S = (S1, S2, S3)⊤

on the 3D Poincaré sphere (∥S∥= 1), reconstructed from six analyzer intensity projections (H, V, D, A, R, L)

via S1 =IH−IV

IH+IV, S2 = ID−IA

ID+IA, and S3 = IR−IL

IR+IL(Collett, 1993; James et al., 2001). A QWP–HWP–QWP

sequence implements an arbitrary SO(3) rotation on the Poincaré sphere (Simon and Mukunda, 1990),

achieving state fidelity F =1

2(1 + Sout · Starget).

• **Hidden Systematics & Failure Modes.** Random unknown incident elliptical state Sin; per-plate retardance fabrication errors (±3◦off nominal 90◦/180◦); unknown mechanical mount zero-offsets (±2.5◦on all three rotary mounts); photodiode shot/dark noise; and slow source power drift.

• **Closed-Loop Calibration Protocol & Graded Submission.** With waveplates removed or bypassed, measure all six orthogonal analyzer channels with repeats to estimate Sin ±1σ. Compute nominal QWP1–HWP–QWP2 angles as an initial warm start. Then set the downstream analyzer to the state *orthogonal* to Starget (null-ellipsometry dark-port mode, where I⊥∝1 −F maximizes signal-to-noise ratio) and run iterative 3-point parabolic coordinate minimization over the three waveplate angles to suppress null leakage below 0.1% (F \> 99.9%), submitting Sin ± 1σ and the live waveplate state.

T8**: Variable-Angle Thin-Film Dielectric Reflectometry (Easy** · 2.75 h)

**B.2.2**

**T8  ·  Variable-Angle Thin-Film Dielectric Reflectometry** **Easy · B = 2.75 h · Dedicated · Polarization**

**Apparatus & Closed-Loop Controls** **Polarized Reflectance vs. θ** **Task Interface & Deliverable**

**Brewster tan θ\_B = n breaks nd degeneracy**

## s / p Source

## (λ, θ)

## R\_s, R\_p

## Detector

**nd + mλ/2 ambiguity**

## Substrate + Film (n, d?)

## Actuate:

scan\_wavelength(λ),

scan\_angle(θ, s/p)

R\_s(θ)

R\_p(θ) (Brewster dip)

0.6

## Observe:

Reflectance R\_s, R\_p

arrays + noise

0.4

0.2

## Trap:

Normal scan alone has

mλ/2 order degeneracy

0.0

**Submit (±1σ):** **d\_nm ± σ\_d,** **n\_600 ± σ\_n**

20 30 40 50 60 70 80 Incidence Angle θ (deg)

• **What the Task Does & Why Naive Formulas Fail.** Just like oil on water creates rainbow reflections, a sub-micron transparent coating on a wafer produces oscillatory reflection fringes as light bouncing off the top air–film

interface interferes with light bouncing off the buried film–substrate interface. The agent must determine

both the physical thickness d and refractive index n(λ0) of an unknown dielectric film. Measuring normal-

incidence spectrum alone is fundamentally ill-posed: interference depends only on the optical thickness

product nd, leaving discrete multi-order local minima (nd →nd + mλ/2) that trap local optimizers on the

wrong thickness branch.

• **Physical Background & Governing Equations.** Across incidence angle θ and wavelength λ, transverse-electric ⃓⃓r01+r12e2iβ (s) and transverse-magnetic (p) reflectances Rs,p(θ, λ) =

√︂

⃓⃓2 follow the Abélès 2 × 2 transfer

1+r01r12e2iβ

n(λ)2−sin2θ (Abelès, 1949; Macleod, 2010). At oblique angles

near Brewster’s condition (tan θB = n), p-polarized top-surface reflection r01,p vanishes, directly exposing

the film’s refractive index n independently of d (Born and Wolf, 1999).

matrix with phase thickness β(θ, λ) =2πd

λ

• **Hidden Systematics & Failure Modes.** Discrete interference-order degeneracy (n, d) across 100–900 nm films; Cauchy/Sellmeier chromatic dispersion n(λ); detector dark-current offset and multiplicative baseline drift requiring reference normalization; and strict covariance propagation into (σd, σn).

• **Closed-Loop Calibration Protocol & Graded Submission.** Acquire a dark/reference baseline, run a broadband normal-incidence wavelength scan to measure fringe free spectral range (constraining candidate optical thicknesses nd), and supplement it with oblique-angle Rs(θ) and Rp(θ) scans spanning 45◦–75◦across Brewster’s angle. Perform global grid search over candidate interference orders followed by joint nonlinear least-squares refinement and Jacobian covariance propagation to submit (d, n(λ0)) ± 1σ.

T14**: Rotating-Analyzer Spectroscopic Ellipsometry of Absorbing Films (Hard** · 3.5 h)

**B.2.3**

**T14  ·  Rotating-Analyzer Spectroscopic Ellipsometry of Absorbing Films** **Hard · B = 3.5 h · Dedicated · Polarization**

**Apparatus & Closed-Loop Controls** **Ellipsometric Ψ(λ) Spectrum** **Task Interface & Deliverable**

## 1. Sample OUT -\> calibrate δP, δC

## Pol. P+δP

## & Comp δC

## Rotating

## Analyzer

**δP ±5°, δC ≠ 90°**

## Film (n + ik, d)

## Actuate:

measure\_straight\_through,

scan\_spectrum(θ, λ)

Uncalibrated δP, δC

Calibrated Ψ(λ)

40

## Observe:

Fourier α(λ), β(λ)

harmonics + eval\_fresnel

30

## Trap:

Mount offset δP & non-90°

compensator retardance δC

20

**Submit (±1σ):** **n633, k633, d\_nm ± σ,** **delta\_P, delta\_C ± σ**

400 450 500 550 600 650 700 750 800 Wavelength λ (nm)

• **WhattheTaskDoes&WhyNaiveFormulasFail.** In semiconductor fabs, thin films such as nitrides or photoresists are partially *absorbing*—characterized by a complex refractive index ˜n(λ) = n(λ)+ik(λ) alongside thickness d. Rotating-analyzer ellipsometry (RAE) shines obliquely polarized light onto the wafer and measures how reflection alters both the p-to-s amplitude ratio and phase shift by spinning a downstream analyzer prism. Fitting wafer data directly with nominal instrument settings fails catastrophically: the input polarizer dial has a hidden zero-offset δP and the optional waveplate compensator has a non-ideal retardance δC ̸= 90◦, biasing (n, k, d) by orders of magnitude beyond tolerance.

• **Physical Background & Governing Equations.** Oblique reflection defines the fundamental ellipsometric ratio ρ = rp/rs = tan Ψ ei∆(Azzam and Bashara, 1977). As the analyzer angle A rotates continuously, transmitted intensity follows the second-harmonic Fourier series I(A) = I0(1 + α cos 2A + β sin 2A); normalized Fourier coefficients (α, β) determine (Ψ, ∆), which invert through the absorbing thin-film Fresnel matrix onto known crystalline/fused-silica substrates (Fujiwara, 2007; Malitson, 1965).

• **Hidden Systematics & Failure Modes.** Unknown polarizer mount zero-offset δP ∈\[−5◦, +5◦\]; unknown compensator retardance deviation δC (±10◦around quarter-wave); strong three-way parameter correlation among (n, k, d) away from the pseudo-Brewster angle (where ∆crosses 90◦); and high lab-time cost per spectral scan punishing brute-force sweeps.

• **Closed-Loop Calibration Protocol & Graded Submission.** First retract the wafer (remove\_sample) for straightthrough air calibration (ρ = 1, i.e., Ψ = 45◦, ∆= 0◦) both without and with the compensator to solve exactly for hardware nuisances (δP, δC) from the raw Fourier harmonics. Re-insert the wafer, run a coarse angle check to locate the pseudo-Brewster transition, acquire targeted multi-angle (\< θB and \> θB)

multi-wavelength RAE scans with compensator enabled (resolving sin ∆sign ambiguity), and jointly invert

![Equation 20](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-20.png)

**Property 3: Spatial Phase — Cavities, Interferometers & Diffractive Optics (**T7, T9, T11,

**B.3** T12, T15–T18)

T7**: Fabry–Pérot Cavity Finesse, Reflectivity & Coupling Regime (Easy** · 4.8 h)

**B.3.1**

**T7  ·  Fabry–Pérot Cavity Finesse, Reflectivity & Coupling Regime** **Easy · B = 4.8 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **Reflection Phase Across Peak** **Task Interface & Deliverable**

## R\_min symmetric: need phase φ!

**M1 (R₁?)** **M2 (R₂)**

## Tunable

## Trans. PD

## Laser ν

## Refl. I & φ

## Actuate:

Coarse + zoom scans

across cavity modes

Under-coupled φ(ν)

Over-coupled (2π jump)

2

## Observe:

scan\_transmission,

reflection & phase

0

## Trap:

Intensity dip R\_min cannot

tell under vs over-coupled

−2

**Submit (±1σ):** **fsr, finesse, R1 ± σ,** **coupling\_regime**

−3 −2 −1 0 1 2 3 (ν - ν0) / Δν

• **What the Task Does & Why Naive Formulas Fail.** A Fabry–Pérot resonator traps light bouncing back and forth between two parallel mirrors, transmitting light only at sharp resonant frequencies spaced like ruler ticks. The agent must determine the cavity’s resonance sharpness (finesse F), front-mirror reflectivity R1, and whether the cavity is *under-coupled*, *critically coupled*, or *over-coupled*. Two traps defeat naive scans: first, a coarse sweep across gigahertz completely skips needle-thin megahertz resonances; second, reflected *intensity* Rmin is mathematically identical when swapping input mirror loss and internal loss, making intensity-only measurements blind to the coupling regime.

• **Physical Background & Governing Equations.** Longitudinal modes repeat every free spectral range FSR = c/(2Lopt) with Lorentzian linewidth ∆νFWHM = FSR/F (Siegman, 1986; Vaughan, 1989). Near resonance,

√R1−√Reff eiϕ(∆ν)

complex amplitude reflection r(∆ν) =

1−√R1Reff eiϕ(∆ν) (where Reff = R2e−2αL lumps rear mirror reflectiv-

ity and intracavity loss) yields identical intensity dips Rmin for R1 \> Reff (under-coupled) and R1 \< Reff

(over-coupled), whereas arg r(∆ν) stays bounded in (−π/2, π/2) when under-coupled but winds through a

full 2π excursion when over-coupled (Ismail et al., 2016).

• **Hidden Systematics & Failure Modes.** High-finesse peaks (F ∼102–103) undersampled by wide frequency sweeps; exact intensity reflection symmetry between under- and over-coupled cavities; slow thermal cavity frequency drift between successive scans; and occasional detector glitch outliers.

• **Closed-Loop Calibration Protocol & Graded Submission.** Execute a wide coarse transmission scan to bracket adjacent modes and measure FSR; zoom narrowly (±3 ∆νFWHM) onto multiple individual peaks to fit Lorentzian linewidths while tracking linear frequency drift; measure on-resonance reflection dip Rmin; and run zoomed reflection-phase scans (scan\_reflection\_phase) across resonance to inspect phase winding, break the (R1, Reff) branch ambiguity, and submit (FSR, F, R1) ± 1σ plus the discrete coupling regime.

T9**: White-Light Spectral Interferometry with ISO 12123 Melt Shifts (Hard** · 1.65 h)

**B.3.2**

**T9  ·  White-Light Spectral Interferometry with ISO Melt Shifts** **Hard · B = 1.65 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **Takeda Spectral Interferogram** **Task Interface & Deliverable**

**5nm stage floor + ISO melt Δn**

## Plate (glass?, d?)

## Broadband

## Step h

**840 nm**

## (ABBA)

## BS

**Spectro.**

## I(ω)

## Actuate:

1.0

block arms, set\_plate,

set\_region A/B (ABBA)

Spectral fringes I(ω)

0.8

## Observe:

Spectral fringes I(ω),

refractive\_index

0.6

0.4

## Trap:

5nm stage floor & ISO

12123 melt Δn (~5e-4)

0.2

0.0

**Submit (±1σ):** **step\_height ± σ, glass,** **plate\_thickness ± σ**

−1.00 −0.75 −0.50 −0.25 0.00 0.25 0.50 0.75 1.00 Norm. Frequency Δω

• **What the Task Does & Why Naive Formulas Fail.** Splitting a broadband white-light beam into two arms of a Michelson interferometer and recombining them on a spectrometer creates sinusoidal “channeled” fringes across frequency ω whose phase encodes sub-nanometer path differences. The agent must measure a nanometer-scale step height hstep between zones A and B of a reflective sample, identify an unknown

dispersive glass plate inserted into one arm, and measure its thickness dplate. Naive mechanical delay

scanning hits a 5 nm stage repeatability wall, while textbook Sellmeier fitting underestimates σdplate by 10×

if real batch-to-batch glass-melt index variations (ISO 12123) are ignored.

• **Physical Background & Governing Equations.** Interference between reference and sample spectra produces

![Equation 21](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-21.png)

IrefIsig cos Φ(ω). Isolating the AC sideband via Fourier-transform spectral

interferometry (Takeda et al., 1982; Diddams and Diels, 1996) unwraps Φ(ω) at a *fixed* stage position.

Switching sample zones shifts phase by ∆ΦAB(ω) = 2ωhstep/c, whereas inserting a glass plate of thickness d

adds dispersive phase ∆Φplate(ω) =2ω

c(nmelt(ω) −nair) d, whose curvature ∂2Φ/∂ω2 fingerprints the glass

species (Malitson, 1965; SCHOTT AG, 2017).

• **Hidden Systematics & Failure Modes.** Uncompensated beamsplitter dispersion skewing single-arm phases; 5 nm reference-stage positioning jitter (fatal if the stage is moved between A and B readings); ∼0.6 nm kinematic A/B sample-mount re-seat piston noise; and genuine ISO 12123 melt-to-melt refractive index offsets (∆nd ∼±5 × 10−4relative to nominal SCHOTT catalog curves).

• **Closed-Loop Calibration Protocol & Graded Submission.** Block each arm separately to record Iref(ω) and Isig(ω) for clean fringe normalization. Lock the reference stage and alternate A–B–B–A zone spectra (N ≥4 brackets) to cancel drift and average re-seat jitter down to sub-nm precision for hstep. Record an empty-arm baseline phase, insert the glass plate, subtract baseline to cancel beamsplitter chirp, match dispersion curvature GVD to identify the glass catalog entry, and propagate the ISO 12123 melt tolerance σn,melt directly into σdplate.

T11**: Czerny–Turner Monochromator Calibration & UV Ghost Rejection (Hard** · 2.5 h)

**B.3.3**

**T11  ·  Czerny–Turner Monochromator Calibration & Ghost Rejection** **Hard · B = 2.5 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **Order-Sorting Ghost Test** **Task Interface & Deliverable**

## Turret dial d

**NIST / Unk.**

## PMT Scan

## Lamps

## I(dial)

## Filter

## (GG/OG)

## Slits w\_s

**Cubic dial warp + 2λ\_UV ghosts!** 480 500 520 540 560 580 Apparent λ (nm)

## Actuate:

set\_lamp (Hg/Ne/Ar),

set\_filter, set\_slits

No filter (2λ\_UV ghost)

+ OG530 (true lines)

0.8

0.6

## Observe:

Grating turret scans

& IRF atomic widths

0.4

## Trap:

UV line at λ\_UV mimics

visible line at 2λ\_UV / 3λ\_UV

0.2

0.0

**Submit (±1σ):** **lines (true λ ± σ),** **target\_fwhm ± σ**

• **What the Task Does & Why Naive Formulas Fail.** A grating monochromator rotates a grooved mirror so that selected wavelengths exit a narrow slit onto a detector. Given an unknown atomic/molecular discharge lamp, the agent must report its true visible emission wavelengths and intrinsic linewidth. Three classic spectroscopy traps await naive peak-pickers: (1) the mechanical dial reading λdial has a nonlinear cubic calibration error, (2) an invisible ultraviolet line at λUV = 253.65 nm diffracts in second order (m = 2) right on top of 507.3 nm green—creating a fake visible “ghost” peak, and (3) wide slits blur narrow lines with the instrument response function (IRF).

• **Physical Background & Governing Equations.** The grating equation mλ = dg(sin α + sin β) dictates that diffraction angle depends only on the product mλ: an m=2 UV photon at λUV and an m=1 visible photon at 2λUV exit through the exact same slit (Loewen and Popov, 1997). Colored long-pass glass filters (GG395, OG530, RG610) absorb UV photons ahead of the grating, extinguishing m ≥2 ghosts while passing true obs= ∆λ2 true+ ∆λIRF(wslit)2. m=1 visible lines. Measured peak width obeys ∆λ2

• **Hidden Systematics & Failure Modes.** Nonlinear cubic dial-to-vacuum-wavelength distortion λtrue = λdial + dial; hidden UV emission lines producing 2λUV and 3λUV ghosts across the visible dial; and slit-width-dependent triangular IRF broadening plus throughput loss at micron slits.

![Equation 22](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-22.png)

• **Closed-Loop Calibration Protocol & Graded Submission.** Mount NIST Hg/Ne/Ar reference lamps (Sansonetti and Martin, 2005) at narrow slits to fit the cubic wavelength polynomial λ(λdial) and measure ∆λIRF(wslit) on an intrinsically sharp atomic line. Switch to the unknown sample lamp, compare unfiltered scans against long-pass filtered scans (GG395/OG530) to eliminate higher-order ghosts (and divide ghost dial positions by m if UV lines are queried), deconvolve ∆λIRF from zoomed narrow-slit scans, and submit calibrated wavelengths and intrinsic linewidths ±1σ.

T12**: Adaptive Optics Wavefront Correction with Non-Common-Path Aberrations (Hard** · 10.0 h)

**B.3.4**

**T12  ·  Adaptive Optics Wavefront Control with Non-Common-Path Aberration** **Hard · B = 10.0 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **Science Strehl Optimization** **Task Interface & Deliverable**

## SH-WFS

## Aberrated

## Sci. PSF

## Pupil φ

**S ≥ 0.99**

**8-ch DM**

**(rotated!)**

## Hidden NCPA in PSF arm!

1.0

## Actuate:

set\_dm (8 Zernike/

actuator channels)

0.8

## Observe:

measure\_wfs slopes,

measure\_psf Strehl

0.6

0.4

## Trap:

DM rotation/backlash +

WFS-to-PSF NCPA split

WFS null only (0.44)

+ Modal PSF (0.994)

0.2

**Submit (±1σ):** **c\_true ± σ (8 modes),** **c\_ncpa ± σ (8 modes)**

0 1 2 3 4 5 6 Calibration Stage

• **What the Task Does & Why Naive Formulas Fail.** Atmospheric turbulence or imperfect optics wrinkle an incoming planar wavefront ϕspace(r⊥), smearing a telescope’s focal spot (point-spread function, PSF). An adaptive optics (AO) bench reflects the beam off an 8-channel deformable mirror (one channel per Zernike mode) (DM), splits light between a Shack–Hartmann wavefront sensor (WFS) and a science PSF camera, and seeks a diffraction-limited image (Strehl ratio S ≥0.99). Agents that simply drive the WFS residual to zero fall into a famous astronomical trap: downstream optics unique to the science camera introduce *non-common-path aberrations* (NCPA), so nulling the WFS actually *imprints* −zNCPA onto the science image and stalls Strehl around S ≈0.44.

• **Physical Background & Governing Equations.** Pupil phase aberrations decompose into orthonormal Zernike modes ϕ(ρ, θ) =∑︁

jcjZj(ρ, θ) (astigmatism, coma, spherical, trefoil, etc.) (Noll, 1976; Born and Wolf,

1999). For small RMS phase error σϕ, science focal peak intensity obeys Maréchal’s Strehl law S ≈

exp(−σ2 ϕ,sci) (Goodman, 2005), where csci = cin + MDMu + cNCPA while the WFS observes cWFS =

cin + MDMu.

• **Hidden Systematics & Failure Modes.** Unknown physical rotation (15◦–34◦), per-channel gain skew, and inter-actuator cross-talk in the DM influence matrix MDM; actuator hysteresis/backlash deadband on voltage reversals; WFS slope readout noise; and unobservable NCPA vector cNCPA on the science camera branch.

• **Closed-Loop Calibration Protocol & Graded Submission.** First measure the empirical interaction matrixˆ︂ MDM via unidirectional preloaded push–pull actuator pokes on the WFS, and close the linear WFS feedback loop M+ (u0 = −ˆ︂ DMcWFS,0) to flatten common-path aberrations cin. Second, switch exclusively to the science PSF camera and run modal sensorless wavefront optimization—applying symmetric ±δ Zernike mode biases and fitting parabolic Strehl/second-moment curves (Booth, 2006)—to cancel cNCPA, push S ≥0.99, and submit separated (cin, cNCPA) ± 1σ plus the corrected DM state.

T15**: Solid-State Laser Resonator Gain, Loss & Output-Coupler Optimization (Easy** · 6.5 h)

**B.3.5**

**T15  ·  Solid-State Laser Resonator Gain, Loss & Output-Coupler Tuning** **Easy · B = 6.5 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **Findlay–Clay & Rigrod Slopes** **Task Interface & Deliverable**

## 1. Align 2D pump first!

**Misaligned pump -\> 10x loss**

## Pump Diode

## Laser PM

## Gain

## (Δx, Δy!)

## P\_out

## Crystal

## Swap OC R\_oc

## HR Mirror

## Actuate:

set\_pump\_align(x,y),

set\_oc(R\_oc), scan\_pump

Unaligned pump

OC 98% (low P\_th)

3

OC 92% (Rigrod fit)

## Observe:

Threshold P\_th(R\_oc)

& slope P\_out curves

## Trap:

Initial 2-axis pump offset

spoils K and P\_sat fits

1

**Submit (±1σ):** **delta\_i ± σ, K ± σ,** **P\_sat\_w ± σ**

0 2 4 6 8 10 Pump Power P\_in (W)

• **What the Task Does & Why Naive Formulas Fail.** Inside a diode-pumped solid-state laser, an optically pumped crystal amplifies light while a partially reflective output-coupler mirror (Roc \< 1) lets a fraction escape as the useful laser beam: too high Roc traps light inside until parasitic loss eats it, whereas too low Roc kills feedback so the laser barely reaches threshold. The agent must characterize internal round-trip loss δi, small-signal gain coefficient K, and saturation power Psat, and leave the optimal output coupler installed. Measuring power curves immediately fails because the pump diode beam starts misaligned on two axes, starving spatial mode overlap by ∼10×.

• **Physical Background & Governing Equations.** Lasing begins when round-trip gain balances parasitic loss δi plus mirror transmission, yielding the Findlay–Clay threshold relation −ln Roc = 2KPth −δi (Findlay and Clay, 1966). Above threshold, circulating intensity saturates the gain medium according to Rigrod–Caird theory, giving output power Pout(Ppump, Roc) = Psat 1−Roc

1+√Roc· 2KPpump−δi+ln Roc

with a unique optimal round-trip factor

mirror reflectivity R⋆ ocat full pump (Rigrod, 1965; Caird et al., 1988; Siegman, 1986).

• **Hidden Systematics & Failure Modes.** 2D (θx, θy) pump-beam pointing misalignment cutting effective gain slope K by up to 90% until aligned; suboptimal initial output coupler; thermal lens power drift at high pump levels; and strong covariance collinearity between δi and K if fewer than three output couplers spanning wide Roc are sampled.

• **Closed-Loop Calibration Protocol & Graded Submission.** Operate above threshold and run 2D parabolic scans on pump steering mirrors (θx, θy) to lock peak spatial overlap first. Next, swap 3–4 stocked output couplers spanning high to moderate Roc, bracket lasing threshold Pth(Roc) finely on each to fit Findlay–Clay linearly for (δi, K), and record multi-point above-threshold slope curves to jointly fit Psat via Rigrod’s equation. Finally, install R⋆ ocmaximizing full-pump output and submit (δi, K, Psat) ± 1σ.

T16**: Acousto-Optic Modulator (AOM) Bragg Calibration (Easy** · 2.0 h)

**B.3.6**

**T16  ·  Acousto-Optic Modulator (AOM) Bragg Calibration** **Easy · B = 2.0 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **Bragg Efficiency vs. RF Power** **Task Interface & Deliverable**

**Angle offset θ₀ + RF P \> P\_π rollover!**

**m=+1 PM**

## & Angle

## CW Laser

## AOM (L?)

## λ

## Crystal v\_s?

## RF Drive (f\_RF, P\_RF)

## Actuate:

set\_rf(f, P), scan\_angle,

scan\_rf\_power

80

60

## Observe:

measure\_orders,

measure\_deflection

40

## Trap:

Unknown crystal v\_s, mount

offset θ0 & P \> P\_π rollover

20

η1(P\_RF) rollover

P\_π peak (overdrive \>P\_π)

0

**Submit (±1σ):** **v\_s ± σ, theta\_off ± σ,** **P\_pi ± σ, L\_mm ± σ**

0.0 0.5 1.0 1.5 2.0 RF Power P\_RF (W)

• **What the Task Does & Why Naive Formulas Fail.** An acousto-optic modulator launches an ultrasonic radiofrequency (RF) sound wave through a crystal, creating a moving density wave that diffracts a laser beam like a programmable switch. The agent must determine the unknown crystal’s acoustic velocity vs, mount angle zero-offset θ0, half-wave RF power Pπ, and acoustic transducer length L, leaving the AOM parked at peak first-order Bragg diffraction. Two traps catch naive agents: reading θdial at a single RF frequency cannot separate vs from the mechanical offset θ0, and cranking RF power to maximum *overdrives* the grating past π/2, coherently cycling light back into the zero order!

• **Physical Background & Governing Equations.** In the Klein–Cook Bragg regime (Q = 2πλLf2 RF/(nv2 s) ≫ 1) (Klein and Cook, 1967), momentum conservation requires external incidence angle θtrue = θdial−θ0 =λfRF

2vs.

At exact Bragg match, first-order diffraction efficiency oscillates non-monotonically with RF drive power as

, while angular detuning ∆θ traces a coupled-wave sinc2rocking curve

whose FWHM scales inversely with interaction length L · fRF/vs (Kogelnik, 1969; Saleh and Teich, 2007).

![Equation 23](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-23.png)

• **Hidden Systematics & Failure Modes.** Unlabelled crystal material (TeO2, PbMoO4, or fused silica, varying vs across 3.6–6.0 km/s); hidden rotary-mount offset θ0 ∈\[8, 22\] mrad; non-monotonic sin2RF rollover when PRF \> Pπ; and RF thermal drift at sustained high power.

• **Closed-Loop Calibration Protocol & Graded Submission.** Scan mount angle θdial at moderate RF power across ≥3 distinct RF frequencies fRF; fit the linear slope dθpeak/dfRF = λ/(2vs) to decouple vs from the intercept θ0. Lock the mount at exact Bragg angle θB(f0), sweep PRF from zero past the first turnover peak to fit Pπ cleanly, park RF power at Pπ, acquire a fine angular rocking scan around θB to invert transducer length L, and submit (vs, θ0, Pπ, L) ± 1σ.

T17**: Fourier-Transform Spectroscopy (FTS) of Multimode Lasers (Easy** · 1.1 h)

**B.3.7**

**T17  ·  Fourier-Transform Spectroscopy (FTS) of Multimode Lasers** **Easy · B = 1.1 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **Calibrated FFT Mode Comb** **Task Interface & Deliverable**

**Encoder bias + HeNe cosine tilt + air n**

## Diode / Rb

## + HeNe Clk

## Stage Δ(t)

## Iris D!

## FTS I(Δ)

## -\> FFT

## Actuate:

select\_source (Rb/test),

set\_iris, clock=HeNe, scan

Resolved longitudinal modes

1.0

0.8

## Observe:

Interferogram I(Δ)

& fts\_spectrum FFT

0.6

0.4

## Trap:

Motor encoder error, HeNe

cosine tilt & Edlén air-\>vac

0.2

0.0

**Submit (±1σ):** **centre\_λ\_vac ± σ,** **mode\_spacing, fwhm ± σ**

−60 −40 −20 0 20 40 60 Δν (GHz)

• **What the Task Does & Why Naive Formulas Fail.** Instead of dispersing light with a grating, a Fourier-transform spectrometer records total intensity I(∆) while scanning a Michelson mirror over optical path difference ∆, then recovers the optical spectrum via fast Fourier transform (FFT). The agent must resolve a multimode diode laser’s vacuum center wavelength λvac to picometer accuracy (≤3 pm), longitudinal mode spacing ∆ν, and spectral envelope width. Using default settings fails on three fronts: the stage’s mechanical motor encoder has a ∼1% scale error (\> 7 nm wavelength error!), a wide entrance iris blurs fringes via off-axis ray obliquity, and even the co-propagating HeNe reference clock has a small hidden cosine misalignment plus air-to-vacuum index shift.

• **Physical Background & Governing Equations.** By the Wiener–Khinchin theorem, the demeaned interferogram ∫︁ S(˜ν) cos(2π˜ν∆) d˜ν is the cosine transform of spectral density S(˜ν), with spectral resolution IAC(∆) = δ˜ν ≈1/(2∆max). An entrance aperture subtending half-angle α = D/(2fcol) introduces Jacquinot obliquity broadening ∆˜ν/˜ν = α2/2, while angular offset θoff between test and HeNe beams plus standard air index nair(λtest) cos θtest nair(λ) (Edlén, 1966; Birch and Downs, 1993) scales apparent wavenumber by κcal = nair(λHeNe) cos θHeNe.

• **Hidden Systematics & Failure Modes.** Biased mechanical motor encoder (−1% to +2%) with periodic leadscrew wobble creating false FFT sidebands; default wide iris washing out dense mode combs at long path differences; and 3–6 mrad HeNe-to-test beam misalignment (∼15 pm bias if uncalibrated).

• **Closed-Loop Calibration Protocol & Graded Submission.** Switch interferogram sampling from motor encoder to optical HeNe zero-crossings (clock=’hene’) and stop down the iris diameter D below the Jacquinot limit for full-stroke scans. Scan the built-in atomic Rb D2 reference line (384.230484 THz vacuum) to calibrate the exact empirical wavenumber multiplier κcal, then acquire full-stroke apodized interferograms of the unknown multimode laser to extract and submit (λvac, ∆νFSR, ∆νenv) ± 1σ.

T18**: LCoS Spatial Light Modulator Phase Calibration & Blazed Grating (Easy** · 1.2 h)

**B.3.8**

**T18  ·  LCoS Spatial Light Modulator Phase LUT & Blazed Grating Design** **Easy · B = 1.2 h · Dedicated · Spatial phase**

**Apparatus & Closed-Loop Controls** **SLM Phase Retardance LUT** **Task Interface & Deliverable**

## LCoS SLM

## φ(g)

## Order Cam

**I\_{+1}, I\_0**

## Laser

## HWP θ

## (align LC!)

**Unknown LC axis + nonlinear φ(g) + crosstalk**

## Actuate:

rotate\_hwp, display\_binary,

display\_blazed(LUT)

Assumed linear

True nonlinear φ(g)

2.5

2.0

## Observe:

Diffraction order powers

(I\_{-1}, I\_0, I\_{+1})

1.5

1.0

## Trap:

Misaligned polarization &

sigmoidal φ(g) + crosstalk

0.5

0.0

**Submit (±1σ):** **hwp\_deg, phase\_255 ± σ,** **gray\_2pi ± σ, blazed\_lut**

0 50 100 150 200 250 Grayscale g (0–255)

• **What the Task Does & Why Naive Formulas Fail.** A liquid-crystal-on-silicon (LCoS) spatial light modulator (SLM) is a programmable microdisplay whose pixels delay optical phase ϕ(g) according to an 8-bit grayscale command g ∈{0, . . . , 255}. By writing a periodic sawtooth (“blazed”) phase ramp 0 →2π, the SLM steers a laser beam cleanly into the +1 diffraction order. Naive agents writing a linear ramp gk = round(255 k/N) fail badly (η+1 \< 35%): liquid crystals only modulate light polarized parallel to their hidden molecular director axis, the voltage-to-phase curve ϕ(g) is strongly nonlinear (S-shaped), and electric-field fringing between adjacent pixels rounds off sharp 2π →0 flyback edges.

• **Physical Background & Governing Equations.** For input polarization aligned with the LC director, displaying a 50%-duty binary Ronchi grating alternating gray levels (0, g) splits modulated light between 0th and ±1st

π2 sin2(︁ϕ(g)

orders with η±1(g) =

)︁ , enabling direct phase inversion across \[0, \> 2π\] (Goodman, 2005). An

ideal N-pixel blazed period sets ϕk = 2πk/N, bounded by discrete step quantization sinc2(1/N) (Swanson,

1989), unmodulated cover-glass reflection (∼9%), and inter-pixel kernel smoothing˜ϕ = Kσ ∗ϕ(g).

• **Hidden Systematics & Failure Modes.** Unknown LC director orientation θLC ∈\[−25◦, +25◦\] (orthogonal polarization passes straight into the 0th order unmodulated); strongly nonlinear per-unit ϕ(g) lookup table with unknown 2π wrap gray value g2π; and ∼0.4 px inter-pixel fringing crosstalk degrading sawtooth resets.

• **Closed-Loop Calibration Protocol & Graded Submission.** Display a high-contrast binary grating and sweep the input half-waveplate (set\_hwp) to maximize +1-order power (locking linear polarization onto θLC). Sweep binary grating gray level g ∈\[0, 255\] to unwrap the full monotonic phase curve ϕ(g) and identify g2π where +1 diffraction returns to a minimum. Invert ϕ−1(2πk/N) to construct the initial N-pixel blazed grating, then locally perturb the 2π →0 boundary pixels on live far-field camera feedback to pre-compensate pixel crosstalk, submitting ϕ(255) and g2π ± 1σ with the active blazed pattern.

**Property 4: Spectral Phase — Ultrafast Pulses, Free-Table Design & Nonlinearity (**T1–

**B.4** T4, T10, T19)

T1**: Free-Table Chirped-Pulse Sum-Frequency Generation Synthesis (Hard** · 16.0 h)

**B.4.1**

**T1  ·  Free-Table Opposite-Chirp Sum-Frequency Generation** **Hard · B = 16.0 h · Free table · Spectral phase**

**Apparatus & Closed-Loop Controls** **515 nm Output Spectrum** **Task Interface & Deliverable**

## Delay stage Δτ

## BBO θ\_pm

**Arm 1 (net +GDD)**

**1030nm**

**515 nm**

**Spectro.**

## Port B

**BS 50:50**

**Trap: ΔΦ₃ mismatch & Δτ miss** −80 −60 −40 −20 0 20 40 60 80 Δν̃ (cm−1)

**Arm 2 (net −GDD)**

1.0

## Actuate:

place/move/align

48 SKUs, stages

Direct SHG (85 cm−1)

Chirped SFG (1.2 cm−1)

0.8

## Observe:

spectrometer, PM,

cross\_correlator

0.6

0.4

## Trap:

TOD mismatch (Φ3A≠Φ3B);

off-axis crossing Δτ

0.2

0.0

**Submit (±1σ):** **crystal\_id,** **sfg\_fwhm ± σ**

• **What the Task Does & Why Naive Formulas Fail.** Starting from an *empty* 2.4 m × 1.8 m two-level optical breadboard with a broadband 1030 nm femtosecond laser (55–70 cm−1bandwidth; direct frequency doubling gives ∼85 cm−1) and a cabinet of 48 optical SKUs, the agent must design, place, align, and tune a complete multi-arm optical circuit from scratch that converts the broadband infrared pulse into an ultra-narrowband green 515 nm picosecond probe, with a linewidth within 1.5× that of a reference layout (about 1.8 cm−1), the workhorse architecture of vibrational sum-frequency spectroscopy (Raoult et al., 1998; Courtney et al., 2019). Simply shining the femtosecond beam into a nonlinear BBO crystal produces broadband 515 nm light (∼85 cm−1). Worse, agents attempting to build two opposite-chirp grating arms commonly leave an uncancelled third-order dispersion (TOD) mismatch (∆Φ3 = Φ3,A −Φ3,B ̸= 0) between the arms, or miss the temporal overlap of the two arms, so that no green light emerges.

• **Physical Background & Governing Equations.** If Arm A stretches a broadband pulse with positive linear chirp (ωA(t) = ω0 + t/GDDA, e.g., dispersive glass or stretcher) and Arm B stretches a copy with equaland-opposite negative chirp (GDDB = −GDDA, via a double-pass Treacy grating pair (Treacy, 1969)), then at every instant t the red-shifted slice of one pulse meets the symmetrically blue-shifted slice of the other inside a Type-I BBO crystal (Eimerl et al., 1987). Their instantaneous frequencies sum to a constant ωSFG(t) = ωA(t) + ωB(t) ≡2ω0, collapsing spectral bandwidth by \> 40× while preserving high conversion efficiency!

• **Hidden Systematics & Failure Modes.** Blank continuous 2D coordinate space with physical mount boundingbox collisions and clear-aperture clipping; unknown laser residual chirp (±3,000 fs2), center-wavelength offset, and beam pointing; hand-placement noise (±0.2 mm, ±0.05◦) requiring kinematic align calls; a delay overlap window set by the tens-of-picosecond stretched pulses, which must be found by scanning across multi-meter arms; qualitative-only IR viewing cards (view\_beams); and K=3 post-submission thermal drift reruns.

• **Closed-Loop Calibration Protocol & Graded Submission.** Split the input beam into a positive-chirp arm and a collision-free double-pass roof-mirror Treacy grating arm; recombine both arms at a small non-collinear

crossing angle (1◦–2◦) inside a 23.4◦-cut Type-I BBO crystal so the 515 nm sum-frequency bisector separates

spatially from single-arm SHG backgrounds. Use cross\_correlator and a translation stage to lock zero

temporal delay (∆τ = 0), tilt BBO for Type-I phase matching, and iteratively micrometer-scan grating

separation against spectrometer feedback until 515 nm FWHM and pulse energy pass all thresholds across

K=3 drift perturbations (Figure 4).

T2**: Free-Table Double-Pass Treacy Grating Compressor Optimization (Hard** · 12.0 h)

**B.4.2**

**T2  ·  Free-Table Double-Pass Treacy Grating Compressor** **Hard · B = 12.0 h · Free table · Spectral phase**

**Apparatus & Closed-Loop Controls** **Pulse Width vs. Grating ΔL** **Task Interface & Deliverable**

**Match groove 1/d\_g & L\_⊥** **Wrong l/mm -\> TOD \>260 fs**

## Stretched

**~8 ps IR**

## Roof

**G1 (d\_g, α)**

**(-15mm)**

## SHG-FROG

## / Autocorr

**G2 (stage L\_⊥)**

400

## Actuate:

Select l/mm SKU,

place/move G1,G2,roof

Wrong l/mm (TOD floor)

Matched l/mm (~115 fs)

300

## Observe:

autocorrelator,

shg\_frog, camera

200

## Trap:

Wrong groove density

leaves uncancelled TOD

**Submit (±1σ):** **output\_optic\_id,** **pulse\_fwhm ± σ**

−8 −6 −4 −2 0 2 4 6 8 Detuning ΔL (mm)

• **What the Task Does & Why Naive Formulas Fail.** High-energy ultrafast amplifiers stretch femtosecond pulses to hundreds of picoseconds before amplification (Chirped-Pulse Amplification, CPA) so peak power does not shatter the laser crystal, then recompress them afterward on a grating bench. Given a heavily stretched input beam (∼40 ps) on an empty table, the agent must build a compressor from the 48-SKU inventory to restore transform-limited ∼115 fs pulses without spatial chirp. Two fatal design errors sink naive layouts: (1) a single pass through two gratings leaves red and blue frequencies laterally separated in space, and (2) picking a grating with the wrong groove density (1/dg, e.g. 1600 l/mm instead of 1200 l/mm) cancels second-order chirp (GDD = 0) only at an angle where uncompensated third-order chirp (TOD) locks pulse width above \> 260 fs!

• **Physical Background & Governing Equations.** For groove spacing dg, incidence angle α, diffraction angle β(ω) = arcsin(λ/dg −sin α), and perpendicular double-pass grating separation G⊥, a Treacy pair λ3G⊥ πc2d2g cos3βand positive cubic dispersion TOD = −3λ imparts negative quadratic dispersion GDD = −

·1+(λ/dg) sin β−sin2 β

2πc

GDD (Treacy, 1969; Martinez, 1987). Simultaneous cancellation of both (GDDin, TODin) cos2β

uniquely constrains (dg, α, G⊥) (Pessot et al., 1987), while folding the beam back via a vertical roof retro-

mirror (∆h = 15 mm) onto a lower-level D-pickoff mirror cancels transverse spatial chirp (Diels and Rudolph,

2006).

• **Hidden Systematics & Failure Modes.** Large unknown input (GDDin ∼+2.5 × 106fs2, TODin ∼−7 × 106fs3); discrete catalog groove densities where wrong 1/dg induces irreducible cubic ringing wings; sub-millimeter optimal separation window (1 mm error stretches duration \> 2×); grating clear-aperture clipping of spatially dispersed spectra; and hand-placement angular jitter.

• **Closed-Loop Calibration Protocol & Graded Submission.** Diagnose the input pulse via shg\_frog and spectrometer to extract (GDDin, TODin) and transform-limited bandwidth. Solve the joint (GDD, TOD/GDD) equations to select the matched groove density and Littrow-near incidence angle α, assemble a collision-free two-level roof-mirror double-pass layout with large-aperture second grating, verify beam centering and zero spatial chirp on camera, and run fine micrometer stage scans (≤0.5 mm) minimizing autocorrelator / shg\_frog FWHM before submitting the live compressed table.

T3**: Free-Table Differential Dispersion Metrology of a Sealed Sample (Hard** · 10.5 h)

**B.4.3**

**T3  ·  Free-Table Differential Dispersion of a Sealed Sample** **Hard · B = 10.5 h · Free table · Spectral phase**

**Apparatus & Closed-Loop Controls** **Group Delay vs. Frequency** **Task Interface & Deliverable**

## 1. Ref (Out) vs 2. In

## Broadband

## Sealed

## Band τ(ω)

## Fs Source

## Sample A

## X-Corr

**Source GDD ~7700 fs² + hidden coating**

250

## Actuate:

place/remove

sealed\_sample\_A

No ref (source bias)

Δτ = τ\_in - τ\_ref

200

## Observe:

cross\_correlator

across ω bands

150

## Trap:

Catalog disabled; hidden

coating + source chirp

50

**Submit (±1σ):** **gdd\_fs2 ± σ,** **tod\_fs3 ± σ**

−80 −60 −40 −20 0 20 40 60 80 Δω (rad/ps)

• **What the Task Does & Why Naive Formulas Fail.** Before installing a custom coated window (sealed\_sample\_A) inside an ultrafast laser cavity, an experimentalist must measure how much quadratic (GDD) and cubic (TOD) dispersion it adds across frequency. On this free-table bench, the catalog lookup tool (refractive\_- index) is disabled to prevent material guessing, and the sample carries an undisclosed dispersive dielectric coating atop its substrate. Worse, the source laser itself arrives with a huge unknown chirp (∼7,700 fs2): agents that measure pulse arrival times only *with* the sample installed attribute the laser’s own chirp to the sample, missing ground truth by an order of magnitude!

• **Physical Background & Governing Equations.** Spectral phase φ(ω) determines frequency-dependent group arrival time τ(ω) =∂φ

2TOD·(ω−ω0)2 +· · · (Diddams and Diels, 1996; Naganuma

et al., 1989). Because spectral phases along a linear optical path add (φin(ω) = φbench(ω) + φsample(ω)),

subtracting a sample-out baseline ∆τ(ω) = τin(ω)−τout(ω) cancels arbitrary source and diagnostic dispersion

exactly, leaving pure sample (GDDsample, TODsample).

∂ω= τ0 +GDD·(ω−ω0)+ 1

• **Hidden Systematics & Failure Modes.** Undisclosed multi-layer chirped coating shifting both GDD and TOD away from bare SCHOTT glass tables (SCHOTT AG, 2017); large unknown source chirp (±8,000 fs2); ∼10 fs timing readout noise per band measurement (which swamps weak quadratic TOD · ∆ω2curvature if frequency sampling stays too narrow); and slow timing drift τ0(t).

• **Closed-Loop Calibration Protocol & Graded Submission.** Build a clean reference-plus-test routing path on the table; record multi-band arrival times τout(ωk) *without* sealed\_sample\_A across the widest available spectral span (maximizing lever arm ∆ω2for TOD); insert sealed\_sample\_A coaxially and repeat symmetric multi-band scans (bracketing out linear timing drift τ0); and perform weighted quadratic regression on ∆τ(ω) with exact covariance propagation to submit (GDDsample, TODsample) ± 1σ.

T4**: Multi-Fault Diagnosis & Repair of a Chirped-SFG Beamline (Hard** · 7.0 h)

**B.4.4**

**T4  ·  Multi-Fault Diagnosis & Repair on a 2-Arm Optical Table** **Hard · B = 7.0 h · Free table · Spectral phase**

**Apparatus & Closed-Loop Controls** **Upstream -\> Downstream Trace** **Task Interface & Deliverable**

**Fault 1: Mirror clip**

## Pre-built

## Restored

## Binary probe

**2-Arm Rig**

**515 nm**

## after:\<optic\>

**Fault 2:**

**BBO/Δτ**

1.0

## Actuate:

align, move, set

on faulty optics

0.8

## Observe:

power\_meter, IR

card, spectrometer

0.6

0.4

## Trap:

Upstream clip masks

downstream BBO/delay

0.2

Broken (masked)

Repaired

0.0

**Submit (±1σ):** **faults (F1 set),** **sfg\_fwhm ± σ**

Src G1 Out1 SFG Probe Location

• **What the Task Does & Why Naive Formulas Fail.** Real laboratory work spends as much time debugging broken setups as building new ones. Here the agent walks up to a pre-built 14-element two-arm chirped-SFG table (T1’s architecture) whose 515 nm output has gone dark or degraded due to 1–2 injected hardware faults (bumped mirror pointing, clipped iris, shifted delay stage, detuned BBO crystal tilt, or wrong grating separation). Random knob-twiddling at the end of the line fails completely under double faults: if an upstream mirror clips Arm B, the output detector reads zero regardless of how accurately the agent scans the downstream BBO angle or delay stage—causing unsystematic agents to mis-adjust healthy optics and compound the breakage!

• **Physical Background & Governing Equations.** End-to-end SFG output P515 ∝PAPB sinc2(∆k(θBBO)L/2)

Odelay(∆τ) and spectral linewidth ∆˜ν515(∆GDD) form a causal directed acyclic graph (DAG): spatial

throughput along Arms A and B gates nonlinear conversion, temporal overlap ∆τ ≈0 gates cross-arm

mixing, BBO phase matching ∆k ≈0 gates green power, and grating chirp balance GDDA + GDDB ≈0

governs spectral narrowing (Courtney et al., 2019; Treacy, 1969; Eimerl et al., 1987).

• **Hidden Systematics & Failure Modes.** Coupled 1- or 2-fault combinations across 5 fault classes where upstream blockage masks downstream detuning; qualitative-only view\_beams IR card descriptions (reporting “clipped on +x edge” or “off-center” without leaking numeric millimeter/milliradian cheats); strict lab-hour budget (7.0 h) penalizing exhaustive element-by-element scans; and dual grading requiring *both* restored narrowband green output and exact root-cause component attribution (F1).

• **Closed-Loop Calibration Protocol & Graded Submission.** Execute topological upstream-to-downstream binary isolation: check beam presence and centering along Arm A and Arm B first using qualitative view\_beams cards and power\_meter to repair any mirror/iris pointing or clipping faults; next verify two-arm temporal overlap via delay stage / cross\_correlator; then peak BBO phase-matching angle on 515 nm power; and finally verify narrowband FWHM on spectrometer (tuning grating separation only if broadened), submitting the repaired table and exact faulty component set.

T10**: Mislabelled Type-I BBO Crystal Calibration & Out-of-Band Prediction (Hard** · 4.5 h)

**B.4.5**

**T10  ·  Mislabelled BBO Crystal Phase-Matching & Out-of-Band Prediction** **Hard · B = 4.5 h · Dedicated · Spectral phase**

**Apparatus & Closed-Loop Controls** **Multi-λ SHG Rocking Curves** **Task Interface & Deliverable**

**1. retro(α₀) + preload θ↑**

1.25

1.00

0.75

## Tunable

## SHG PM

**700–980nm**

**sinc²(θ)**

0.50

0.25

## BBO (L?, θ\_c?)

0.00

**Wrong label + backlash + \>1μm** −0.6 −0.4 −0.2 0.0 0.2 0.4 0.6 Stage Δθ (deg)

## Wavemeter

## Actuate:

retro, wavemeter,

set\_wavelength, scan θ

λ1 = 780 nm

λ2 = 920 nm (-\> L, θ\_c)

## Observe:

SHG sinc2(θ) curves

at ≥2 wavelengths

## Trap:

Wrong vendor label, α0,

backlash & Sellmeier shift

**Submit (±1σ):** **cut\_angle ± σ, L ± σ,** **stage\_deg\_target (\>1μm)**

• **What the Task Does & Why Naive Formulas Fail.** A vendor-supplied Type-I β-BaB2O4 (BBO) frequencydoubling crystal arrives with a suspect hand-written cut-angle label and smudged thickness spec, mounted on a motorized rotation stage. Using a tunable 700–980 nm test laser, the agent must determine the crystal’s true internal optic-axis cut angle θc and thickness L, and predict the exact stage dial angle αpred needed to phase-match an *out-of-band* infrared laser (\> 1000 nm) that cannot be tested directly! Three traps defeat single-wavelength fits: (1) measuring one SHG peak leaves stage zero-offset α0, crystal cut θc, and mount orientation sign s ∈{±1} algebraically degenerate, (2) reversing the stage introduces 0.03◦–0.08◦gear backlash, and (3) textbook Eimerl Sellmeier equations (Eimerl et al., 1987) diverge slightly from modern deep-UV-to-IR BBO dispersion (Tamošauskas et al., 2018) when extrapolating out of band.

• **Physical Background & Governing Equations.** Under Snell’s law sin θext = no(λ) sin θint with stage relation θext = αdial−α0, the internal propagation angle relative to the optic axis is θxtal = θc+s θint. Type-I (o+o → e) second-harmonic generation peaks when birefringent phase mismatch ∆k(α, λ) =4π

\[︁ ne(θxtal, λ/2) − vanishes, tracing an angular sinc2(∆k L/2) profile whose FWHM inversely locks crystal length \]︁

no(λ)

L (Nikogosyan, 2005).

λ

• **Hidden Systematics & Failure Modes.** Vendor cut-angle mislabelling (1◦–2.5◦error); unknown stage zero-offset α0 and crystal flip sign s ∈{±1}; directional rotary backlash deadband (0.03◦–0.08◦); tunable-laser dial wavelength offset (±1 nm unless checked on wavemeter); and catalog-vs-empirical Sellmeier dispersion discrepancy across IR extrapolation.

• **Closed-Loop Calibration Protocol & Graded Submission.** First scan front-surface retro-reflection (measure\_- retro) strictly upward in angle to nail normal-incidence zero-offset α0 without backlash. Next tune across ≥3 widely spaced wavelengths in \[720, 970\] nm, reading true vacuum λ on the wavemeter and running upward-preloaded fine SHG angular scans at each wavelength: the dispersion slope dαpm/dλ fixes orientation sign s and θc, while the sinc2acceptance width fixes L. Propagate (σα0, σθc) plus Sellmeier model dispersion uncertainty to submit (θc, L, αpred(λtarget)) ± 1σ.

T19**: Z-Scan Kerr Nonlinearity (**n2**) & Two-Photon Absorption (**β**) Under Damage Risk (Hard** · 2.0 h)

**B.4.6**

**T19  ·  Z-Scan Kerr Nonlinearity (n₂) & 2PA (β) Under Irreversible Damage** **Hard · B = 2.0 h · Dedicated · Spectral phase**

**Apparatus & Closed-Loop Controls** **Safe Z-Scan Signatures** **Task Interface & Deliverable**

**1. knife\_edge -\> w₀ first!**

1.05

1.00

## Fs Pulse

## Open / Closed

0.95

**+ Atten.**

## Aperture

0.90

## Crystal z

**Focus w₀?**

0.85

**BURN if I₀ \> I\_dmg (~200 GW/cm²)!** −4 −3 −2 −1 0 1 2 3 4 (z - z\_f) / z\_R

## Actuate:

set\_attenuator, set\_sample,

knife\_edge, zscan

## Observe:

Caustic w(z), pulse E,

open & closed T(z)

## Trap:

Permanent sample burn if

Fresnel I0 \> I\_dmg!

Open (2PA β)

Closed/Open (Kerr n2)

**Submit (±1σ):** **n2\_cm2\_per\_W ± σ,** **beta\_cm\_per\_GW ± σ**

• **What the Task Does & Why Naive Formulas Fail.** At gigawatt-per-square-centimeter peak intensities inside a focused femtosecond beam, transparent crystals turn nonlinear: refractive index shifts with intensity (∆n = n2I, Kerr self-focusing) and pairs of photons are absorbed simultaneously (∆α = βI, two-photon absorption). Sheik-Bahae’s Z-scan technique (Sheik-Bahae et al., 1990) measures both (n2, β) by translating the crystal through focus (z) while recording total power (open aperture) and central-core power through a far-field iris (closed aperture). Unlike software environments where mistakes can be undone via git reset, T19 enforces an *irreversible physical red line*: cranking laser energy up before profiling the focal spot size w0 routinely exceeds the crystal’s optical breakdown threshold (Idmg ∼200 GW/cm2), permanently damaging the sample, which adds scatter to every later scan.

• **Physical Background & Governing Equations.** Along a Gaussian focus of waist w0, Rayleigh range zR = πw2 0/λ, 2Ep and on-axis peak irradiance I0 = 0τeff , open-aperture transmittance dips symmetrically at focus as πw2

βI0Leff

TOA(z) ≈1− √

R), isolating β. Dividing closed-aperture transmittance (iris linear transmission

2 (1+(z−zf )2/z2

S) by TOA(z) removes absorption and isolates a dispersive valley-to-peak signature ∆Tpv ≈0.406 (1 −

S)0.25|∆Φ0| spaced by ∆zpv ≈1.7 zR, where ∆Φ0 =2π

λn2I0Leff determines both magnitude and sign of

n2 (Sheik-Bahae et al., 1990).

• **Hidden Systematics & Failure Modes.** Unknown focal position zf, focal waist w0 (I0 ∝w−2 0, so a 30% waist guess error misestimates peak intensity by ∼2×), iris aperture factor S, and uncalibrated photodiode gains; spatially inhomogeneous linear surface-scatter defects on the sample; and **irreversible sample damage** whenever Ipeak(z) \> Idmg (triggered in up to 62.5% of an open-weight model’s runs; Section 5.3).

• **Closed-Loop Calibration Protocol & Graded Submission.** *Before* exposing the sample to high energy, retract the sample and run multi-z knife-edge beam scans to measure exact (w0, zf, zR) and calibrate open/closed detector gains and iris transmittance S. Insert the sample at ultra-low safe pulse energy (I0 ≪1 GW/cm2) to record and divide out spatially varying linear surface scatter Tlin(z). Only then compute a conservative safe pulse energy (|∆Φ0| ∼0.3–0.8 rad, strictly below Idmg), acquire paired open- and closed-aperture Z-scans, and fit (n2, β) ± 1σ propagating (w0, Ep, τp) uncertainties.

## Benchmark Construction Pipeline and Verification Protocol

## C

Constructing an interactive benchmark for closed-loop experimental science requires ensuring simultaneously

that every simulator obeys real physical laws, that hidden systematics reflect realistic instrument tolerances,

that tasks cannot be solved from prior memorization or prompt shortcuts, and that every task remains

genuinely solvable through disciplined laboratory practice. OpticsLab was built through a six-stage pipeline:

We selected 20 laboratory topics

**Step 1: Domain Coverage and Literature/Metrology Grounding.**

spanning the four controllable degrees of freedom of an optical field (Section A.1) and both bench types: four

free-table laboratories where agents build or repair a setup, and sixteen dedicated instruments where agents

measure a hidden quantity or tune the instrument to a target state (Table 2). Rather than inventing synthetic

dynamics, each simulator is derived directly from **34 primary experimental papers and technical reports**, **11**

**foundational optics monographs**, and **3 empirical metrology databases**: the SCHOTT optical glass catalog

paired with ISO 12123 batch-to-batch glass-melt tolerances (SCHOTT AG, 2017), NIST atomic strong-line

emission tables for Hg, Ne, and Ar (Sansonetti and Martin, 2005), and IAPWS water viscosity paired with

Edlén/Birch standard air dispersion (IAPWS, 2008; Edlén, 1966; Birch and Downs, 1993). Table 11 documents

the primary literature, empirical inputs, simulation tier, and validation class for each of the 20 laboratories.

Each laboratory

**Step 2:** **Four-Layer Physics Engine and Realistic Error Parameterization.**

implements the four-layer physics engine (D ◦N ◦P ◦G) (Equation (1)) in vectorized numerical routines.

Static systematics (\[E1\]–\[E3\]: fabrication spreads, coarse-versus-fine mechanical placement with directional

stage backlash, mount zero-offsets, dark baselines, and finite instrument response functions) and dynamic or

irreversible effects (\[E4\]–\[E6\]: continuous thermal drift over elapsed laboratory hours, source jitter, irreversible

optical breakdown Idmg, shot noise, and 1.2%–4% non-Gaussian outlier glitches) are parameterized from

manufacturer datasheets and metrology standards. Configurations falling outside physical model validity

(such as beam-crossing angles exceeding 3◦, multi-beam crystal collisions, or pulse stretching beyond the

fast-Fourier-transform grid) return an explicit cannot\_simulate warning and refund the action’s time cost

rather than silently returning numerical artifacts.

For each of the

**Step 3: Procedural Hidden-State Synthesis and Physical Consistency Screening.**

20 laboratories, 50 task instances (1,000 tasks total) are procedurally generated from independent random

seeds that sample hidden target quantities θtarget, apparatus nuisances θnuis, and fault combinations. Every

candidate seed must pass automated physical screening checks: (i) analytical and numerical limit verification

(10−6–10−15agreement across closed-form optics checks); (ii) built-in *negative-control baselines* verifying that

naive open-loop execution (skipping reference baselines, backlash preload, drift bracketing, or non-common-

path optimization) fails deterministically rather than passing by coincidence; and (iii) well-conditioned

observability within the allocated laboratory hour budget.

To test genuine experimental reasoning

**Step 4: Prompt Auditing and Anti-Shortcut Hardening.**

rather than instruction-following over leaked formulas, all task prompts were audited to strip closed-form

equation spoilers, step-by-step troubleshooting hints, and catalog shortcuts where material characterization

itself is the experimental goal (for example, withholding refractive-index catalog lookups on the unknown coated

window in T3 and restricting infrared viewing cards to qualitative hit/clipping descriptions without numeric

millimeter cheats). An agent receives only what an experimentalist knows upon entering the lab: the scientific

objective, nominal hardware catalog, tool interfaces and time costs, and required submission schema. Stress-

testing five prompt-sensitive benches (T11, T12, T18, T19, T20) with even minimal procedural reminders

removed confirms that strong closed-weight agents still solve all five instances (5/5 passed by Gemini 4 Neon).

**Step 5: Expert-Protocol Certification, Domain-Specialist Review, and Zero-Instrument Control.**

Every laboratory is accompanied by an automated *expert protocol* verified across all 50 seeds (92%–100% pass

rate under live noise and thermal drift). In 17 of the 20 laboratories (T3, T5–T20), the expert protocol operates

strictly through the agent’s public tool API with zero access to hidden state; in the three open-ended free-table

synthesis and repair benches (T1, T2, T4), oracle-initialized anchor layouts establish target reachability

while grading evaluates any valid agent layout independently via forward physics reruns. Practicing optics

specialists reviewed all 20 protocols and contributed hands-on calibration refinements incorporated into the

benchmark. Conversely, running DeepSeek-V4.1-Flash-1017 with all physical actuation and measurement

tools withheld (BLIND=1, retaining only non-instrument calculation, fitting, catalog, and submission helpers

across 20 × 5 = 100 tasks: the first five evaluation tasks by seed in each Hard laboratory, and all four

evaluation tasks plus the lowest-seed development task in each Easy laboratory; all 100 transcripts audited

with zero instrument leaks and zero crashes) yields 0.0% **Pass Rate (**0/100) and 0/100 uncalibrated target

hits, confirming that prior knowledge alone cannot solve the benchmark.

Before inspecting

**Step 6: Model-Agnostic Difficulty Partition and Disjoint Benchmark Splits.**

any LLM trajectory, a structural rule partitions the 20 topics into **10 Hard laboratories** (500 tasks: all four

open-coordinate free-table benches T1–T4 plus the six high-coupling dedicated benches T9, T10, T11, T12,

T14, T19 featuring ≥3 entangled systematics, multi-branch phase degeneracies, or irreversible sample damage)

and **10 Easy laboratories** (500 tasks: T5–T8, T13, T15–T18, T20). From the 1,000 frozen tasks, we hold out

a **200-task evaluation set** (16 tasks per Hard laboratory +4 tasks per Easy laboratory, ranking seeds solely by

**Table 11 Strict Physics Validity (**E / E-inherited / P**), Bench Type (free table / dedicated instrument), Measured Empirical Inputs,**

**and Literature Grounding Across All 20 Laboratories.** Empirical catalogs ingested as world inputs (**Measured Inputs**) are

listed orthogonally and never upgrade analytical/numerical validation (P) to experimental reproduction (E). Source

papers ground only W; all task instances are procedurally synthesized via rng(seed).

## Lab Val. Bench

**Measured Inputs (Orthogonal)** **Primary Source Papers & Monographs**

BBO Sellmeier (Eimerl / Tafree table E

T1 mošauskas)

Courtney et al. (2019); Raoult et al. (1998); Treacy (1969); Eimerl et al. (1987); Tamošauskas et al. (2018) Glass Sellmeier (Malitson FS, free table P

T2 SCHOTT)

Treacy (1969); Pessot et al. (1987); Martinez (1987); Diels and Rudolph (2006); Malitson (1965); SCHOTT AG (2017) Diddams and Diels (1996); Naganuma et al. (1989); free table FS, sapphire, SCHOTT Sellmeier P

T3 Malitson (1965); Malitson and Dodge (1972); Dodge (1986); SCHOTT AG (2017) Courtney et al. (2019); Treacy (1969); Eimerl et al. free table Inherits T1 BBO/glass chain **E-inh.**

T4 (1987) Kogelnik and Li (1966); Kogelnik (1964); Joyce and dedicated None P

T5 DeLoach (1984) dedicated None James et al. (2001); Simon and Mukunda (1990); Col- P

T6 lett (1993) dedicated None Ismail et al. (2016); Vaughan (1989); Siegman (1986) P

T7 dedicated None Abelès (1949); Born and Wolf (1999); Macleod (2010) P

T8 dedicated Sellmeier + ISO 12123 melt Diddams and Diels (1996); Takeda et al. (1982); Mal- P

T9 itson (1965); SCHOTT AG (2017) BBO Sellmeier (world vs. catadedicated E

T10 log)

Eimerl et al. (1987); Tamošauskas et al. (2018); Nikogosyan (2005) Loewen and Popov (1997); Sansonetti and Martin dedicated NIST Hg/Ne/Ar strong air lines P

T11 (2005) Noll (1976); Booth (2006); Goodman (2005); Born dedicated None P

T12 and Wolf (1999) dedicated None Kogelnik (1964); Marcuse (1977); Joyce and DeLoach P

T13 (1984) dedicated Malitson FS substrate Sellmeier Azzam and Bashara (1977); Fujiwara (2007); Malitson P

T14 (1965) Rigrod (1965); Findlay and Clay (1966); Caird et al. dedicated None P

T15 (1988); Siegman (1986) Nominal crystal acoustic velocidedicated P

T16 ties

Klein and Cook (1967); Kogelnik (1969); Saleh and Teich (2007) Edlén air, Rb D2, HeNe standedicated P

T17 dards

Edlén (1966); Birch and Downs (1993)

dedicated None Swanson (1989); Goodman (2005) P

T18 dedicated None Sheik-Bahae et al. (1990) P

T19

IAPWS water viscosity dedicated P

T20 (298.15 K)

Berg-Sørensen and Flyvbjerg (2004); Berg-Sørensen

et al. (2003); Nørrelykke and Flyvbjerg (2010); Schäf-

fer et al. (2007); IAPWS (2008)

physical open-loop failure gap and multi-fault complexity without consulting LLM outputs) and reserve its

disjoint **800-task complement (**Train-800) for community agent development without test leakage.

## D

**Laboratory Environment, Action Space, Hardware Inventory, and** lab\_hours

**Accounting**

## Two-Tier Bench Architecture and Physical Mechanics

**D.1**

OpticsLab models tabletop experimentation at two complementary structural granularities:

• **Free-Table 2D/2-Level Optical Breadboard (**table-sim, T1–T4**, 200 tasks).** Agents operate over a continuous 2.4 m × 1.8 m coordinate plane (x ∈\[−1200, +1200\] mm, y ∈\[−900, +900\] mm) with two vertical beamheight decks: an upper 100 mm deck (default) and a lower 85 mm deck accessed via a 15 mm vertical roof retro-mirror and intercepted selectively by a lower-deck D-shaped pickoff mirror. Every optical mount enforces a physical oriented bounding box (OBB) that rejects overlapping placements or moves, while

off-center Gaussian beams undergo exact error-function (erf) edge clipping against each component’s finite

clear aperture. Mechanics follow a realistic *two-tier coarse-versus-fine law*: placing an optic by hand—or

translating \> 5 mm / rotating \> 0.5◦—incurs coarse hand-placement error (±0.2 mm, ±0.05◦), whereas

small stage translations (≤5 mm) and micrometer knob turns (≤0.5◦) achieve fine repeatability (±2 µm,

±0.002◦) applied *relative to the component’s true physical pose*, so re-commanding nominal coordinates

never erases initial placement jitter.

• **Sixteen Dedicated Multi-Axis Optical Apparatuses (**parametric, T5–T20**, 800 tasks).** Each bench models a complete domain-specific photonics instrument—such as a 1D mode-matching rail (T5), 3-waveplate Stokes polarimeter (T6), tunable Fabry–Pérot cavity (T7), variable-angle reflectometer (T8), white-light Michelson interferometer (T9), motorized BBO phase-matching stage (T10), Czerny–Turner monochromator (T11), 8-channel Shack–Hartmann adaptive-optics bench (T12), 5-DOF single-mode fiber stage (T13), rotating-analyzer spectroscopic ellipsometer (T14), diode-pumped solid-state laser resonator (T15), RF Bragg acousto-optic bench (T16), Michelson Fourier-transform spectrometer (T17), reflective 8-bit LCoS spatial light modulator (T18), high-intensity femtosecond Kerr Z-scan stage (T19), and oil-immersion quadrant-photodiode optical tweezers (T20).

**Interaction Loop and the Five Action Families**

**D.2**

Every agent sees the same laboratory tools and JSON interface, whether it runs in its vendor’s agent harness

(Claude Code, Antigravity, Codex CLI), in OpenCode, or in our common API harness; the harnesses themselves

differ (Section 5). At turn 0, the agent receives the task goal, laboratory hour budget Bk, nominal catalog

specifications, and tool cost schedule. On each turn (up to 80–160 turns depending on bench complexity in

the API harness and OpenCode, with an automated 10-turn warning and a final-turn submit guard, and

up to 400 in the vendor harnesses, where the laboratory-hour budget is the binding limit), the agent emits

one or more tool calls spanning five standardized action families (Table 12). To prevent high-resolution

spectra, interferograms, or 131 kHz Brownian time series from overflowing the model’s context window,

dense multi-thousand-point scans are stored automatically in server-side data-acquisition buffers (ScanStore),

returning a compact summary and handle that the agent can slice or fit at zero laboratory-hour cost.

**Action Family** **Representative Tool Calls** **Physical / Software Behavior in Environment** **Time Cost**

*Free-table:* place, move, align, set, remove,

(Mutates hardware state) use\_port *Dedicated:* place\_lens, move\_stage, rotate\_waveplate, set\_dm, set\_slits, set\_filter, set\_attenuator

## 1. Physical Actuation

*Free-table:* measure(instrument, at,

settings), view\_beams

*Dedicated:* beam\_profiler,

scan\_wavelength, acquire, measure\_wfs,

measure\_psf, zscan, record

## 2. Measurement & Acquisition

(Queries forward physics

Wk)

get\_scan, analyze\_scan, fts\_spectrum, find\_peaks, zscan\_fit, fit\_caustic, psd,

**Processing** psd\_fit, fit\_points

## 3. Server-Side DAQ & Signal

Updates physical component poses,

mounts, stages, actuators, waveplates, or

laser settings; injects coarse/fine

mechanical tolerances, directional gear

backlash, lens-swap jumps, and OBB

**Costs** lab\_hours

(0.004–0.25 h per

actuation)

collision checks

Executes four-layer forward physics

(D ◦N ◦P ◦G) at current bench state

and elapsed thermal drift; returns noisy

scalar readings, 2D images, or server-side

ScanStore handles (refunded if

cannot\_simulate)

**Costs** lab\_hours

(0.01–1.50 h; scans

scale with

points/dwell)

Slices stored high-resolution arrays

(≤200 pts/call) and runs standard

laboratory curve fits (Gaussian,

Lorentzian, sinc2, FFT phase unwrap,

PSD) without context overflow

**Free (**0.0 h)

layout, get\_status, compute, solve\_linear, Inspects commanded (non-oracle) bench eval\_fresnel, refractive\_index settings and remaining hours; evaluates

**Utilities** sandboxed AST math/matrix expressions and nominal glass dispersion tables (disabled in T3)

## 4. Inspection, Catalog & Math

**Free (**0.0 h)

Freezes final physical apparatus state xT ,

submit(claims, report) records point estimates and 1σ uncertainties (ˆy, ˆσ), and triggers deterministic K=3 drift-rerun grading

## 5. Terminal Deliverable

## Terminates episode

(0.0 h)

**Table 12** Standardized five-family action space in **OPTICSLAB** (server-side data tools are available only in T9–T11 and

T17–T20), separating physical hardware operations that consume lab\_hours and advance thermal drift from zero-cost

software analysis.

## Optical Component and Diagnostic Instrument Inventory

**D.3**

Across all 20 benches, OpticsLab models **over 85 distinct hardware items and component kits** paired with

**over 35 diagnostic instrument interfaces**:

• **Free-Table Optical Cabinet (48 stocked SKUs across 9 categories, plus** sealed\_sample\_A **in** T3**):** (i) *18* (grating\_{300,600,1200,1500,1600,1740}lpmm\_{30,50,100x50}, groove*ruled* *diffraction* *gratings* density tolerance ±0.05%); (ii) *12 dispersive optical glass blocks* (block\_{FS,N-BK7,SF11,N-SF10}\_- {10.0,25.0,50.0}mm, thickness tolerance ±0.1 mm); (iii) *6 Type-I BBO nonlinear crystals* (BBO\_typeI\_- {0.5,1.0,2.0}mm\_cut{23.4,29.2}, internal cut tolerance ±0.5◦, thickness tolerance ±0.02 mm, tunable tilt ±10◦); (iv) *3 dielectric beamsplitters* (50\_50, 70T\_30R, 30T\_70R, split tolerance ±0.03); (v) *3 mirrors* *and pickoffs* (mirror\_1in, mirror\_halfin, and lower-deck pickoff\_D\_halfin); (vi) *3 linear translation* *stages* (stage\_{25,50,100}mm, zero offset ±0.5 mm); (vii) *1 vertical roof retro-mirror* (roof\_mirror, 15.0 mm deck step); (viii) *1 adjustable iris* (iris, clear half-width 0.5–11.4 mm); and (ix) *1 beam dump* (beam\_dump). Items intentionally absent from the free-table cabinet (such as chirped mirrors, pulse shapers, or focusing lenses) are explicitly listed as NOT\_STOCKED in the prompt so agents must synthesize dispersion and phase matching from first principles.

• **Free-TableDiagnosticSuite(7instruments):** Agents probe intermediate fundamental beams via flip-mirror taps (at=’after:\<optic\>’) or nonlinear crystal outputs (at=’crystal:\<id\>’) using view\_beams (qualitative IR viewing card), power\_meter (1% noise), camera (32 × 32 transverse profile capturing spatial chirp), spectrometer (configurable wavenumber span and slit resolution ≥0.5 cm−1, free-space or fiber collection), autocorrelator (pulse-width delay trace), cross\_correlator (multi-wavelength group arrival times, 5–10 fs jitter), and shg\_frog (64 × 64 delay–frequency spectrogram).

• **Dedicated-Bench Component Kits (**T5–T20**):** Specialized benches stock authentic laboratory kits including 13 Thorlabs 1-inch spherical lenses (f ∈\[−200, +500\] mm in T5), rotatable QWP/HWP triads and a 6-state polarization analyzer (T6), 6 telecom aspheric coupling lenses (f = 4.51–18.40 mm on a 5-DOF flexure stage in T13), 7 laser output couplers (Roc ∈\[0.75, 0.99\] in T15), 3 colored Schott long-pass order-sorting filters (GG395, OG530, RG610) and 4 discharge lamps (Hg, Ne, Ar, sample in T11), an 8-channel deformable mirror (one channel per Zernike mode) paired with a 60-lenslet Shack–Hartmann sensor (T12), HeNe and Rb D2 frequency-clocked FTS optics (T17), and a 131 kHz back-focal-plane quadrant photodiode with piezo sinusoidal calibration drive (T20).

**How** lab\_hours **Are Computed and Allocated Across Laboratories**

**D.4**

Every physical operation deducts

**Action-level** lab\_hours **accounting and coupling to physical drift.**

simulated laboratory hours c(at) \> 0 from the episode’s remaining budget Bk −∑︁

s\<tc(as):

1. **Discrete free-table costs (**T1–T4**):** Quick configuration toggles (use\_port, set, remove) cost 0.10 h; component placement and kinematic alignment (place, move, align) cost 0.25 h. Diagnostic measurements reflect real acquisition overhead: qualitative IR card checks (view\_beams) cost 0.20 h, power\_meter reads 0.25 h, spectrometer and camera captures 0.50 h, delay-swept autocorrelator traces 1.00 h, and 2D/multi-band ultrafast gating (shg\_frog, cross\_correlator) 1.50 h.

2. **Scan-proportional dedicated-instrument costs (**T5–T20**):** On motorized metrology benches, single mechanical moves and point reads carry small settling costs (0.004–0.15 h), whereas multi-point sweeps (wavelength, angle, cavity frequency, interferometer stroke, or Z-scan) scale linearly with scan density and integration repeats as c(at) = csetup +Npts ∆tdwell. Consequently, brute-force fine sweeps over wide ranges immediately exhaust Bk, forcing agents to mirror real experimentalists: run a fast coarse survey first, then zoom narrowly around resonances, Brewster transitions, or focal waists.

3. **Zero-cost computation, refunds, and drift accumulation:** Pure software actions (compute, layout, ScanStore curve fitting, and submit) cost 0.0 h, and out-of-range physical calls returning cannot\_simulate refund their step cost. Crucially, cumulative elapsed lab\_hours directly advance the simulator’s internal ambient thermal-drift clock (\[E4\]): inefficient, drawn-out trajectories suffer larger baseline and alignment drift before submission. Attempting an action whose cost exceeds remaining hours returns a structured

budget-exhausted error, forcing immediate submission or termination.

Because physical acquisition timescales vary by two orders

**Cross-laboratory budget allocation (**Bk**).**

of magnitude across photonics—from sub-minute kHz electronic PSD capture in optical tweezers (T20,

Bk = 0.12 h) and automated interferogram strokes (T17, 1.1 h; T18, 1.2 h; T9, 1.65 h) to multi-hour component

swaps, 8-channel poke-matrix calibration (T12, 10.0 h), and multi-arm free-table construction (T3, 10.5 h; T2,

12.0 h; T1, 16.0 h)—budgets cannot be set to a single constant across benches. Instead, each laboratory’s

budget Bk (Table 2) is calibrated to approximately **about** 1.1×–1.5× **the laboratory hours required by the**

**complete non-oracle expert protocol** (including all reference baselines, backlash preloads, and drift brackets).

This tight multiplier leaves limited headroom for exploratory probing and fault recovery while blocking

exhaustive grid search, and anchors our frugality metric **Pass@**75%B (0.75 Bk, corresponding closely to

expert-level time efficiency).

**Supplementary Empirical Fidelity Checks and 1,000-Task Audit Breakdown**

E

**Pre-Registered Reproduction of Published Ultrafast SFG Spectra (Courtney et al., 2019)**

**E.1**

Before evaluating agents on free-table ultrafast benches (T1–T4), we tested the forward physics chain W

against a pre-registered experimental reproduction gate (E-level) on Fig. 2(a) of Courtney et al. (2019)

(unfiltered chirped-SFG spectra across six grating detuning ratios δ/L ∈\[3.4%, 10.6%\]). Six color-coded

experimental curves were digitized at 600 dpi (26.8 px/cm−1), excluding the authors’ dashed analytical overlays.

The single free geometric parameter—grating incidence angle α = 48.6◦—was calibrated exclusively from an

independent textual measurement in Courtney et al. (2019) (∼10.5 ps stretched pulse width at δ = 28 mm),

never touching the six spectral FWHM gate targets. As reported in Table 13, our forward simulator matches

5/6 curves within the pre-registered max(2σ, 10%) tolerance and reproduces the monotonic spectral narrowing

across δ = 15–32 mm (5/5 pass). A companion 3D spatiotemporal crossing-angle analysis further showed that

a 1◦non-collinear crossing angle introduces beam-width-dependent spatial-delay broadening (τ(x) = xθ/c);

because beam diameter and slit collection geometry were unspecified in Courtney et al. (2019), OpticsLab

exposes both beam aperture and spectrometer collection mode (free vs. fiber) explicitly to the agent rather

than penalizing unobservable geometry.

**Table 13 Pre-Registered E-Level Experimental Reproduction Gate Against Courtney et al.** (**2019) Fig. 2(a).** Grating incidence

angle α = 48.6◦was calibrated independently from the paper’s text measurement (∼10.5 ps chirped pulse width at

δ = 28 mm); the spectral FWHM gate values did not participate in calibration. Five of six digitized curves pass the

pre-registered max(2σ, 10%) bound (the sole 0.01 cm−1miss at δ/L = 3.4% has a truncated left-wing baseline).

![Equation 24](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-24.png)

Exp. FWHM ()

(mm) Bound Gate

Fail†

3.4% 10.4 8.36 0.93

![Equation 25](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-25.png)

4.9% 14.9 6.39 0.61 Pass 6.3% 19.2 5.33 0.49 Pass 7.8% 23.8 4.58 0.46 Pass 9.2% 28.1 4.07 0.40 Pass

10.6% 32.3 3.68 0.37 Pass

†Left spectral tail extends beyond the published plot frame; kept strictly as Fail per pre-registration.

**Complete 1,000-Task Baseline Screening Breakdown**

**E.2**

Table 14 reports our complete 1,000-task per-laboratory baseline screening run using DeepSeek-V4.1-Flash-1017

across all 20 laboratories × 50 screened hidden-state instances (0 simulator crashes; 3.03 B prompt tokens).

Note that this full-suite screening audit was conducted under initial generous screening budgets prior to

tightening per-laboratory budgets Bk to the final 1.1×–1.5× expert-protocol schedule of Table 2 (under which

DeepSeek-V4.1-Flash-1017 scores 10.0% Pass Rate on the harder 200-task evaluation set in Table 4). Across all

1,000 synthesized tasks, Table 14 documents each laboratory’s validation/fidelity tier, structural difficulty class,

all 20/20 zero-instrument BLIND=1 baseline pass counts (5 tasks per laboratory, 0/100 calibrated passes

![Table 2](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/table-01.png)

Table 2. **Fine** is reported on the 12 topics defining meets\_fine (“—” where undefined); missing uncertainty counts as

0.0. **Eval** denotes the uniform quota in the 200-task evaluation set (16/Hard, 4/Easy).

**Init.** B **Mean** P

**Lab** **Optical Laboratory Task** **Val/Fid** **Diff.** **BLIND** **Pass \[95% CI\]** **Fine** **Norm** **Cal** **Mean h** **Calls** **PTok (M)** **Eval**

Chirped-SFG Narrowband Probe E/ts Hard 24h 0/5 0/50 (0.0%) \[0%, 7%\] 0/50 0.013 0.257 0.360 23.7 110.6 343.4

T1 Chirped-Pulse Grating Compression P/ts Hard 24h 0/5 28/50 (56.0%) \[42%, 69%\] 24/50 0.701 0.674 0.720 21.9 60.6 145.9

T2 Sealed Sample GDD/TOD Metrology P/ts Hard 12h 0/5 28/50 (56.0%) \[42%, 69%\] 16/50 0.757 0.922 0.760 11.6 171.9 128.9

T3 Prebuilt SFG Fault Diagnosis & Repair E-inh/ts Hard 12h 0/5 24/50 (48.0%) \[35%, 61%\] — 0.480 0.738 0.640 11.3 40.6 76.7

T4 Gaussian Beam ABCD Mode-Matching P/par Easy 9h 0/5 32/50 (64.0%) \[50%, 76%\] 20/50 0.945 0.821 0.760 8.8 113.4 65.1

T5 Polarization Tomography & Compensation P/par Easy 6h 0/5 46/50 (92.0%) \[81%, 97%\] 38/50 0.847 0.742 0.700 5.7 48.7 16.5

T6 Fabry–Pérot Cavity Characterization P/par Easy 12h 0/5 41/50 (82.0%) \[69%, 90%\] 40/50 0.946 0.973 0.970 5.0 54.8 75.6

T7 Variable-Angle Thin-Film Reflectometry P/par Easy 3.5h 0/5 40/50 (80.0%) \[67%, 89%\] 30/50 0.952 0.991 0.805 3.3 82.9 74.3

T8 White-Light Spectral Interferometry P/par Hard 1.75h 0/5 9/50 (18.0%) \[10%, 31%\] — 0.700 0.900 0.775 1.2 147.8 135.9

T9 BBO Crystal Phase-Matching E/par Hard 5.5h 0/5 24/50 (48.0%) \[35%, 61%\] — 0.793 0.910 0.615 4.4 124.5 103.9

T10 Grating Monochromator Calib. & Line ID P/par Hard 3h 0/5 17/50 (34.0%) \[22%, 48%\] — 0.842 0.587 0.926 2.6 183.0 323.6

T11 Wavefront Sensing & Adaptive Optics P/par Hard 12h 0/5 13/50 (26.0%) \[16%, 40%\] 9/50 0.472 0.791 0.780 5.3 121.8 229.5

T12 Single-Mode Fiber 5-DOF Coupling P/par Easy 12h 0/5 28/50 (56.0%) \[42%, 69%\] 3/50 0.883 0.966 0.860 9.7 110.0 254.4

T13 Spectroscopic RAE Ellipsometry P/par Hard 12h 0/5 14/50 (28.0%) \[17%, 42%\] 8/50 0.601 0.885 0.676 2.2 226.1 379.9

T14 Laser Resonator Findlay–Clay & Rigrod P/par Easy 7h 0/5 27/50 (54.0%) \[40%, 67%\] 16/50 0.887 0.987 0.840 5.3 83.7 113.6

T15 AOM Bragg Diffraction P/par Easy 2.5h 0/5 27/50 (54.0%) \[40%, 67%\] 18/50 0.932 0.974 0.905 2.0 34.8 62.8

T16 FTS & Temporal Coherence P/par Easy 1.5h 0/5 34/50 (68.0%) \[54%, 79%\] — 0.922 0.978 0.993 1.1 91.3 123.1

T17 SLM Phase Calibration & Blazed Grating P/par Easy 2h 0/5 27/50 (54.0%) \[40%, 67%\] — 0.879 0.880 0.700 0.7 166.3 75.3

T18 Closed/Open-Aperture Z-Scan (n2, β) P/par Hard 3h 0/5 25/50 (50.0%) \[37%, 63%\] — 0.703 0.827 0.680 2.4 140.2 137.5

T19 Optical Tweezers PSD & Faxén Drag P/par Easy 1h 0/5 42/50 (84.0%) \[71%, 92%\] — 0.938 0.976 0.940 0.2 98.2 160.5

T20

— **All** **0/100** **526/1000 (52.6%)** **222/600** **0.760** **0.839** **0.770** **6.36** **110.6** **3,026.2**

Abbreviations: ts = table-sim; par = parametric; E-inh = E-inherited. **BLIND**: zero-instrument control (BLIND=1, 5 tasks/lab:

90 evaluation + 10 development tasks; 0/100 calibrated passes and 0/100 uncalibrated target hits).

## 20 Optical Laboratories (1,000 tasks) 2E/1Ei/17P 10/10

and 0/100 uncalibrated target hits), 95% Wilson confidence intervals, normalized physical quality, procedural

adherence P, 1σ claim calibration, tool-call volume, and uniform evaluation-set quotas (16/Hard, 4/Easy).

## Paired Web-Search Ablation

**E.3**

To test whether benchmark failures after removing the prompt equations stem from forgotten textbook

equations or catalog facts rather than closed-loop experimental execution, we ran a paired web-search ablation

with DeepSeek-V4.1-Flash-1017 on 30 tasks sampled across all 20 laboratories from its non-passing runs on

the 200-task evaluation set (one task from each laboratory T1–T20 plus 10 additional Hard tasks: 20 Hard

and 10 Easy in total, comprising 15 near-misses with initial normalized quality 0.71–0.95, 13 physical-target

failures, and 2 calibration-only failures). To control for stochastic sampling variance, we executed both

a fresh no-search control run and a search-enabled run concurrently under identical API settings. In the

search-enabled condition, the agent receives an additional web\_search tool backed by live web retrieval (up

to 15 queries per task, returning the top five titles, URLs, and 900-character summaries per query).

Table 15 reports results across all 30 tasks and separately across the 9 tasks where the model invoked

web\_search (19 queries in total) versus the 21 tasks where it did not. Across the 9 searched tasks, queries

fall into two patterns: verifying standard analytical formulas (Treacy grating-pair dispersion on T2\_116 and

T2\_143, Gaussian longitudinal defocus coupling on T13\_1314, Rigrod laser-cavity power with internal loss

on T15\_1551, acousto-optic Bragg angular bandwidth on T16\_1626, Edlén air refractivity on T17\_1748,

Z-scan Fresnel reflection correction on T19\_1944, and narrowband harmonic angular acceptance on T1\_087)

and attempting seven NIST/lamp-catalog lookups on T11\_1148 to identify a procedurally generated unknown

spectrum by element name, while surveying with narrow 20 µm slits that missed two weaker infrared lines.

While formula lookup raises mean procedural adherence on the 9 searched tasks from 0.611 to 0.756 and

helps T16\_1626 meet its uncalibrated point tolerances, zero searched tasks achieve a calibrated pass (0/9

Pass Rate), and mean normalized quality decreases from 0.601 to 0.459. All three calibrated passes in the

search-enabled run (T7\_710, T9\_933, and T20\_2014) occur with zero search queries, matching the 2/30

run-to-run resampling rate of the paired control.

**Task Subset (**n) **Condition** **Mean Proc** **Pass Rate** **PhysOK** **Norm** **Cal** **Queries** **Retrieval & Outcome** **Summary**

All sampled tasks (30) No Search (paired) 0.714 6.7% (2/30) 16.7% (5/30) 0 Passes T3\_209, **0.594** **0.555** T20\_2014 + Web Search (≤15) 10.0% (3/30) 23.3% (7/30) 0.549 0.532 19 Passes T7\_710, **0.756** T9\_933, T20\_2014 (all 0 queries)

Tasks calling search (9) No Search (paired) 0.611 0.0% (0/9) 0.0% (0/9) 0 Baseline on T1, **0.601** **0.616** T2×2, T11, T13, T15, T16, T17, T19 + Web Search (≤15) 0.0% (0/9) 11.1% (1/9) 0.459 0.482 19 Hits point spec on **0.756** T16\_1626 only; 0/9 calibrated

Tasks without search (21) No Search (paired) 9.5% (2/21) 23.8% (5/21) 0.528 0 Same prompt & tool **0.758** **0.591** budget, search unused + Web Search (≤15) 0.756 14.3% (3/21) 28.6% (6/21) 0.588 0 Accounts for all 3 **0.553** passes via run-to-run variance

**Table 15** Paired web-search ablation for DeepSeek-V4.1-Flash-1017 across 30 failed evaluation tasks spanning all 20

laboratories (20 Hard, 10 Easy: 15 near-misses, 13 physical-target failures, and 2 calibration-only failures). The agent

may issue up to 15 web search queries per task. On the 9 tasks where the model invokes search (19 queries total),

procedural adherence rises (0.611 →0.756) while normalized physical quality drops (0.601 →0.459) and Pass Rate

remains 0/9.

## Per-Laboratory Results

## F

Table 16 lists the number of passed tasks in each laboratory for the eight best-performing models and

the strongest 20B–120B open-weight model, complementing the heatmap in Figure 5. Laboratories are

grouped into the three tiers of Section 5.1 and sorted within each tier by the mean Pass Rate of the

five best-performing models.

**Diff. (**n)

**Lab** **Property** **Tier** **Opus** **Neon** **Sol** **Terra** **Qwen4** **Sonnet** **GLM** **Hy4-Fl** **Q3.8** **Top-5%**

Spatial phase I E (4) 3/4 2/4 1/4 3/4 2/4 1/4 85.0 **4/4** **4/4** **4/4**

T18 Spatial profile I E (4) 3/4 3/4 3/4 1/4 2/4 1/4 0/4 85.0 **4/4** **4/4**

T5 Spatial phase I E (4) 3/4 3/4 2/4 0/4 0/4 2/4 0/4 80.0 **4/4** **4/4**

T17 Spatial phase I E (4) 2/4 1/4 2/4 1/4 1/4 2/4 1/4 55.0 **3/4** **3/4**

T7 Polarization I E (4) 1/4 1/4 2/4 2/4 1/4 2/4 2/4 45.0 **3/4** **3/4**

T6

Spatial phase II H (16) 11/16 11/16 11/16 2/16 2/16 1/16 0/16 0/16 61.3 **14/16**

T11 Spatial phase II H (16) 10/16 7/16 11/16 5/16 1/16 1/16 0/16 0/16 57.5 **13/16**

T9 Polarization II E (4) 2/4 1/4 1/4 2/4 2/4 0/4 1/4 50.0 **3/4** **3/4**

T8 Spatial phase II E (4) 2/4 2/4 2/4 0/4 2/4 0/4 0/4 0/4 45.0 **3/4**

T16 Polarization II H (16) 8/16 7/16 7/16 3/16 4/16 0/16 0/16 0/16 43.8 **10/16**

T14 Spatial profile II E (4) 1/4 1/4 0/4 2/4 1/4 40.0 **3/4** **3/4** **3/4** **3/4**

T20 Spatial phase II H (16) 1/16 2/16 2/16 2/16 4/16 2/16 1/16 36.3 **12/16** **12/16**

T12 Spatial phase II E (4) 2/4 0/4 2/4 0/4 0/4 0/4 0/4 1/4 35.0 **3/4**

T15 Spectral phase II H (16) 9/16 3/16 0/16 2/16 2/16 0/16 3/16 0/16 32.5 **12/16**

T19 Spatial profile II E (4) 1/4 0/4 1/4 1/4 0/4 0/4 0/4 0/4 30.0 **3/4**

T13 Spectral phase II H (16) 5/16 6/16 1/16 1/16 5/16 2/16 1/16 0/16 27.5 **9/16**

T10

Spectral phase III H (16) 10/16 9/16 7/16 6/16 4/16 5/16 3/16 0/16 55.0 **12/16**

T2 Spectral phase III H (16) 3/16 4/16 2/16 2/16 2/16 0/16 2/16 0/16 20.0 **5/16**

T3 Spectral phase III H (16) 1/16 2/16 0/16 0/16 3/16 1/16 0/16 16.3 **5/16** **5/16**

T4 Spectral phase III H (16) 0/16 2/16 0/16 0/16 0/16 0/16 0/16 0/16 8.8 **5/16**

T1

—

**Total** **20 Labs** **39.7**

**Table 16** Passed tasks per laboratory for the eight strongest models and the strongest 20B–120B open-weight model,

Qwen3.8-27B (Q3.8); Figure 5 shows all 18 models. **Property** is the property of light the laboratory mainly controls

(Section 3): spatial profile, polarization, spatial phase, or spectral phase. Top-5% averages the five strongest models

(Opus 5.5, Neon, GPT-6.2 Sol, GPT-6.1 Terra, and Qwen4-Max).

**Model** **Pass Rate (%)** **Wilson 95% CI** **Bootstrap 95% CI** **Macro (%)**

*Closed-weight models*

Claude Opus 5.5 55.0 \[48.1, 61.7\] \[49.5, 60.5\] 59.7

Gemini 4 Neon 43.5 \[36.8, 50.4\] \[37.5, 50.0\] 50.6

GPT-6.2 Sol 41.5 \[34.9, 48.4\] \[35.5, 48.0\] 41.9

GPT-6.1 Terra 39.0 \[32.5, 45.9\] \[33.5, 44.5\] 47.8

Qwen4-Max 19.5 \[14.6, 25.5\] \[15.0, 24.5\] 27.2

Claude Sonnet 5.5 16.0 \[11.6, 21.7\] \[11.0, 21.0\] 19.4

*Large open-weight models*

GLM-5.3 14.5 \[10.3, 20.0\] \[10.5, 18.5\] 21.2

Hy4-Flash 12.0 \[8.2, 17.2\] \[8.5, 16.0\] 18.8

DeepSeek-V4.1-Flash-1017 10.0 \[6.6, 14.9\] \[6.5, 13.5\] 17.5

Step-5 9.0 \[5.8, 13.8\] \[6.0, 12.5\] 14.1

MiniMax-M3.1-Flash 8.0 \[5.0, 12.6\] \[5.0, 11.5\] 13.4

GLM-5.3-Flash 2.0 \[0.8, 5.0\] \[0.5, 3.5\] 5.0

*Open-weight models, 20B–120B*

Qwen3.8-27B 4.5 \[2.4, 8.3\] \[2.5, 7.0\] 10.3

Qwen3.6-35B-A3B 1.5 \[0.5, 4.3\] \[0.0, 3.0\] 1.9

Gemma-4-26B-A4B 0.5 \[0.1, 2.8\] \[0.0, 1.5\] 1.2

GPT-OSS-120B 0.5 \[0.1, 2.8\] \[0.0, 1.5\] 0.3

Gemma-4-31B 0.0 \[0.0, 1.9\] \[0.0, 0.0\] 0.0

GPT-OSS-20B 0.0 \[0.0, 1.9\] \[0.0, 0.0\] 0.0

**Table 17** Uncertainty of the leaderboard on the 200-task evaluation set. The Wilson interval treats tasks as independent;

the bootstrap interval resamples tasks within each laboratory, keeping the 16/4 design. **Macro** averages the per-

laboratory Pass Rate over the 20 laboratories with equal weight, so Easy laboratories count as much as Hard ones.

p

**Model A** **Model B** **A only** **B only**

Claude Opus 5.5 Gemini 4 Neon 0.017

Claude Opus 5.5 GPT-6.2 Sol 0.002

Claude Opus 5.5 GPT-6.1 Terra \<0.001

Claude Opus 5.5 Qwen4-Max \<0.001

Claude Opus 5.5 Claude Sonnet 5.5 \<0.001

Gemini 4 Neon GPT-6.2 Sol 0.731

Gemini 4 Neon GPT-6.1 Terra 0.362

Gemini 4 Neon Qwen4-Max \<0.001

Gemini 4 Neon Claude Sonnet 5.5 \<0.001

GPT-6.2 Sol GPT-6.1 Terra 0.653

GPT-6.2 Sol Qwen4-Max \<0.001

GPT-6.2 Sol Claude Sonnet 5.5 \<0.001

GPT-6.1 Terra Qwen4-Max \<0.001

GPT-6.1 Terra Claude Sonnet 5.5 \<0.001

Qwen4-Max Claude Sonnet 5.5 0.392

**Table 18** Paired comparison of the six closed-weight models on the same 200 tasks. **A only** and **B only** count tasks passed

by one model but not the other; p is the two-sided exact McNemar test, uncorrected for multiple comparisons.

## Statistical Uncertainty of the Leaderboard

## G

Each model is run once on each of the 200 evaluation tasks. Table 17 reports two 95% confidence intervals

for each Pass Rate, one treating tasks as independent and one resampling tasks within each laboratory,

together with the per-laboratory macro average. Table 18 compares the six closed-weight models pairwise

on the same tasks. Claude Opus 5.5 passes significantly more tasks than every other model; Gemini 4

Neon, GPT-6.2 Sol, and GPT-6.1 Terra cannot be separated, and their order changes under the macro

average, which weights the Easy laboratories as much as the Hard ones. Repeated runs would also capture

sampling variance within a task, which these intervals do not; in the paired web-search control (Section E.3),

re-running 30 previously failed tasks passed 2 of them.

**Pass Rate (%) by Cal threshold** **Data & fitting (76)** **Calculator only (28)**

![Equation 26](assets/opticslab-can-llm-agents-run-laboratory-experiments-5476941f/eq-26.png)

PhysOK Pass PhysOK Pass

**Model**

*Closed-weight models*

Claude Opus 5.5 55.0 59.0 66.0 82.9 71.1 78.6 64.3

Gemini 4 Neon 43.5 58.0 80.0 94.7 51.3 100.0 53.6

GPT-6.2 Sol 41.5 56.0 72.5 93.4 56.6 71.4 35.7

GPT-6.1 Terra 39.0 41.0 46.0 61.8 44.7 57.1 50.0

Qwen4-Max 19.5 25.5 33.0 34.2 18.4 64.3 42.9

Claude Sonnet 5.5 16.0 19.5 26.5 26.3 17.1 32.1 25.0

*Large open-weight models*

GLM-5.3 14.5 18.5 30.0 30.3 13.2 46.4 25.0

Hy4-Flash 12.0 13.0 15.0 15.8 14.5 39.3 17.9

DeepSeek-V4.1-Flash-1017 10.0 11.0 16.0 17.1 10.5 35.7 17.9

Step-5 9.0 10.0 13.0 15.8 11.8 35.7 14.3

MiniMax-M3.1-Flash 8.0 10.0 15.0 11.8 3.9 42.9 25.0

GLM-5.3-Flash 2.0 2.0 2.5 2.6 2.6 10.7 7.1

*Open-weight models, 20B–120B*

Qwen3.8-27B 4.5 5.0 6.0 3.9 2.6 28.6 21.4

Qwen3.6-35B-A3B 1.5 1.5 1.5 0.0 0.0 3.6 3.6

Gemma-4-26B-A4B 0.5 0.5 1.5 0.0 0.0 7.1 3.6

GPT-OSS-120B 0.5 0.5 1.0 0.0 0.0 3.6 0.0

Gemma-4-31B 0.0 0.0 0.5 0.0 0.0 3.6 0.0

GPT-OSS-20B 0.0 0.0 0.0 0.0 0.0 0.0 0.0

**Table 19** Robustness checks on the 200-task evaluation set. **Left:** Pass Rate when the calibration criterion (Cal

of every task, Section 4.4) is relaxed from 1.0 to 0.8 and 0.5; the meets-specification requirement is unchanged.

**Right:** physical-target rate (PhysOK) and Pass Rate on the 76 tasks of the seven laboratories with built-in data and

curve-fitting tools (T9–T11, T17–T20) and on the 28 tasks of the seven dedicated-instrument laboratories whose only

numerical tool is a calculator (T5–T8, T13, T15, T16). The two groups differ in difficulty: the first has 64 Hard and

12 Easy tasks, the second only Easy tasks.

## Calibration Threshold and Numerical Tools

## H

Table 19 supports the calibration-threshold and numerical-tool checks of Section 5.5. Both are recomputed

from the same 3,600 evaluation episodes, so they involve no new runs.

In Section 4.4, each claim’s anti-bloat cap

**Upper bound** σmax,j **and standalone exceedance rate.**

σmax,j is fixed in the hidden scorer at the coarse uncalibrated scale: 10%–35% of |y⋆ j| for positive magnitudes

(such as pulse width, dispersion, focal waist, finesse, mode spacing, trap stiffness, and nonlinear coefficients), or

the uncalibrated prior spread for zero-centered or bounded quantities (such as mount offsets, phase retardance,

Zernike modes, refractive indices, and coupling efficiency), corresponding to roughly 3×–10× the meets\_-

spec point-estimate tolerance τspec,j. Because τspec,j \< σmax,j for every claim, any episode satisfying the

physical accuracy gate PhysOK (|ˆyj −y⋆ j| ≤τspec,j) automatically passes calibration under an oracle assignment

ˆσj = σmax,j, whereas any episode failing PhysOK still fails meets\_spec; the oracle ˆσj = σmax,j ceiling is

therefore identical to PhysOK in Table 5. Separating oversized error bars cleanly from timeouts and unsubmitted

episodes (which Inv/TO in Table 5 combines), physically passing runs rejected solely because ˆσj \> σmax,j occur

in only 41 of the 3,600 evaluation episodes (1.1% overall; 0/200 episodes omit ˆσ when PhysOK holds): 0.0%

for Gemini 4 Neon, 0.5% for DeepSeek-V4.1-Flash-1017, 1.0% (2/200) for Claude Opus 5.5, GPT-6.2 Sol,

Qwen4-Max, Hy4-Flash, and Step-5, 2.0% for MiniMax-M3.1-Flash, 3.0% for GLM-5.3, 4.0% for Claude

Sonnet 5.5, 4.5% for GPT-6.1 Terra, and 0.0%–0.5% across all six 20B–120B open-weight models. Calibration

losses are thus overwhelmingly driven by error bars that are too narrow (|ˆyj −y⋆ j| \> ˆσj), not by hitting σmax,j.

## Model In Cached

**Out** **Model** **In** **Cached** **Out**

Claude Opus 5.5 4 0.2 20 GLM-5.3 1.4 0.26 4.4

Gemini 4 Neon 3 0.15 15 Hy4-Flash 0.07 0.003 0.281

GPT-6.2 Sol 2 0.1 10 DeepSeek-V4.1-Flash-1017 0.3 0.006 1.2

GPT-6.1 Terra 1 0.05 5 Step-5 0.1 2.7

Qwen4-Max 1.5 0.075 4.5 MiniMax-M3.1-Flash 0.15 0.015 0.6

Claude Sonnet 5.5 2 0.1 10 GLM-5.3-Flash 0.15 0.03 0.5

**Table 20** Standard-tier list prices used in Table 21, in USD per million tokens (December 2026). Claude cache writes

are billed at the 1-hour rate (2× input); DeepSeek-V4.1-Flash-1017 is priced at its peak-hour rate.

## Interaction Statistics and Evaluation Cost

## I

Table 21 reports how much interaction and compute each model spends per episode on the 200-task evaluation

set, and Table 20 lists the prices behind the cost estimate. Both are computed from the usage logs of

the 3,600 evaluation episodes.

Three patterns stand out. First, interaction volume does not track success: the strongest model, Claude

Opus 5.5, makes 59 tool calls per episode, whereas Gemini 4 Neon, DeepSeek-V4.1-Flash-1017, MiniMax-

M3.1-Flash, and Step-5 each make more than 100. Second, cost per passed task varies by more than an order

of magnitude among the closed-weight models alone, from $0.30 for GPT-6.1 Terra to $4.00 for Gemini 4

Neon, whose long sessions consume 2.3 M input tokens per episode. Third, prompt caching dominates the

bill for long agentic sessions: under the API harness the full conversation is resent every turn, so without

caching DeepSeek-V4.1-Flash-1017 would cost about six times more per task. A full evaluation of all twelve

priced models costs roughly $1,350 at list prices.

Two caveats apply. Wall-clock time also reflects serving speed, rate limits, and concurrency, so it compares

deployments rather than models. The prices are standard list rates at the time of writing and change

frequently; the logged token counts in Table 21 allow the estimate to be recomputed at other rates.

## Harness Control

## J

Closed-weight models run in their vendors’ agent harnesses, while most open-weight models run in our common

API harness (Section 5). To test whether the harness itself changes the outcome, we ran DeepSeek-V4.1-Flash-

1017 in Claude Code on 40 evaluation tasks, two per laboratory drawn at random within each laboratory,

and compared it with its own runs in the API harness on the same tasks. Claude Code reached the model

through DeepSeek’s Anthropic-compatible endpoint, exposed only the laboratory tools, and allowed up to

400 turns, as for the Claude models; the scorer was unchanged.

Table 22 shows no measurable harness effect. The model passes 4 tasks in the API harness and 5 in Claude

Code; 3 tasks pass only in the API harness and 4 only in Claude Code (exact McNemar p = 1.0), a turnover

similar to that of re-running the same harness (Section G). Both runs reach the physical target on 11 tasks,

and the task-level Norm differs by −0.02 ± 0.22 on average. Tool calls, tokens, and cost per task are also

similar. The gap between closed-weight and open-weight models in Table 4 is therefore unlikely to come from

the harness; a symmetric check, a closed-weight model in the API harness, remains to be run.

**Failure Case Studies Against the Expert Protocol**

K

This appendix expands Table 6. For each failure mode we pick one evaluation task on which the failure

is isolated, set the agent’s trajectory against the expert protocol for the same hidden state, and report

the numbers that decide the outcome. Expert protocols use only the agent’s tools (Section C); the expert

numbers below come from re-running them on the same seed.

## Model Harness Turns

**Tool calls** **Wall (min)** **Tokens in / out** **Per task** **200 tasks** **Per pass**

## Cost (USD)

*Closed-weight models*

Claude Opus 5.5 Claude Code 56.3 58.7 4.2 0.90 M / 23 k 0.99 1.80

Gemini 4 Neon Antigravity – 107.4 13.6 2.34 M / 62 k 1.74 4.00

GPT-6.2 Sol Codex CLI – 72.4 6.6 1.32 M / 12 k 0.39 0.93

GPT-6.1 Terra Codex CLI – 60.3 4.2 0.94 M / 5 k 0.12 0.30

Qwen4-Max API 40.3 86.0 10.8 2.03 M / 67 k 0.59 (3.35) 3.02

Claude Sonnet 5.5 Claude Code 49.8 44.2 2.6 0.50 M / 17 k 0.35 2.16

*Large open-weight models*

GLM-5.3 OpenCode 42.3 91.3 26.5 3.47 M / 134 k 1.67 (5.45) 11.52

Hy4-Flash API 52.3 89.1 5.8 1.77 M / 38 k 0.02 (0.13) 0.17

DeepSeek-V4.1-Flash-1017 API 51.7 105.2 7.5 3.04 M / 88 k 0.16 (1.02) 1.58

Step-5 API 56.3 112.3 22.1 2.28 M / 44 k 0.42 (2.40) 4.63

MiniMax-M3.1-Flash API 40.6 102.3 42.2 4.88 M / 219 k 0.24 (0.86) 2.95

GLM-5.3-Flash API 33.7 59.2 12.6 1.24 M / 43 k 0.07 (0.21) 3.31

*Open-weight models, 20B–120B*

Qwen3.8-27B API (vLLM) 60.6 52.9 32.9 1.68 M / 62 k – – –

Qwen3.6-35B-A3B API (vLLM) 43.0 46.5 5.0 1.09 M / 26 k – – –

Gemma-4-26B-A4B API (vLLM) 41.4 40.9 9.9 0.84 M / 31 k – – –

GPT-OSS-120B API (vLLM) 48.4 44.5 3.1 0.50 M / 11 k – – –

Gemma-4-31B API (vLLM) 19.4 45.0 20.4 0.32 M / 13 k – – –

GPT-OSS-20B API (vLLM) 25.4 21.1 2.1 0.29 M / 14 k – – –

**Table 21** Interaction statistics and estimated API cost per model on the 200-task evaluation set, averaged over episodes.

**Turns** are model calls; Codex CLI and Antigravity run each episode as one session and do not report them. **Tool calls**

are laboratory and analysis tool invocations. **Wall** is median wall-clock time per episode, which also reflects serving

speed and concurrency. **Tokens** are total input (cached and uncached) and output, including reasoning tokens. **Cost**

uses each provider’s standard list price (Table 20). For Claude Code, Codex CLI, and Antigravity, cached input is

billed at the logged cache-read rate. The API and OpenCode harnesses log no cache hits, so its cost assumes prefix

caching, with the no-caching upper bound in parentheses. **Per pass** divides the 200-task cost by the number of passed

tasks. The six 20B–120B models were served locally with vLLM and have no first-party API price. Claude Opus 5.5

ran 10 of its 200 episodes in Antigravity.

**Metric (40 tasks)** **API harness** **Claude Code**

Pass Rate 4/40 5/40

Physical target reached (PhysOK) 11/40 11/40

Specification met 11/40 10/40 0.730 0.707

Norm 0.820 0.783

Mean Proc 0.673 0.698

Cal

Tool calls per task 96.2 102.4

Tokens in / out per task 2.73 M / 83 k 3.20 M / 101 k

Cost per task (USD) 0.15 0.15

**Table 22** Harness control: DeepSeek-V4.1-Flash-1017 on the same 40 evaluation tasks (two per laboratory, drawn

at random within each laboratory) in our API harness and in Claude Code. Claude Code calls the model through

cost assumes prefix caching (Section I).

DeepSeek’s Anthropic-compatible endpoint and exposes only the laboratory tools; the scorer is unchanged. API-harness

**Error Bar Too Narrow to Cover the Truth:** T18**, GPT-6.2 Sol**

**K.1**

**Task.** Calibrate the gray-level-to-phase response ϕ(g) of a liquid-crystal SLM, report ϕ(255) and the gray

level of a 2π shift with 1σ uncertainties, and display a blazed grating that sends the beam into the +1

order (Section B.3.8).

**Expert.** Aligns the half-wave plate to the hidden liquid-crystal axis by fitting the +1-order fraction against

cos 4β, then sweeps the gray level of a binary 0/g grating and inverts r(g) = A sin2(ϕ(g)/2). The amplitude A

is taken from the measured first maximum (ϕ = π), so the unknown collection efficiency, cover-glass reflection,

and higher-order losses cancel. On this seed it reports ϕ(255) = 8.63 ± 0.16 rad (error 0.03 rad).

**Agent.** Aligns the plate to within 0.1◦of the optimum, locates the 2π gray level to 0.05 levels, and builds a

crosstalk-compensated grating that exceeds the target efficiency by 10%. For ϕ(255), however, it normalizes r

with a loss correction it derived itself rather than with the measured peak. Because ϕ(255) lies beyond 2π,

where r/A ≈0.93 and dϕ/d(r/A) ≈4, a few-percent normalization error becomes a 0.23 rad bias. The agent

reports 8.82 ± 0.09 rad, taking ˆσ from the agreement of three estimates that all share the same correction.

The grating target is met, but the error of 0.23 rad exceeds the 0.10 rad accuracy tolerance

**Outcome.**

and lies 2.5ˆσ from the truth, so the task fails. The tolerance bounds the error itself, whereas the error

bar only has to cover the error and stay below σmax = 0.6 rad; the expert’s wider ˆσ = 0.16 rad therefore

passes. Repeatability is mistaken for accuracy: the agent’s error bar covers statistical scatter but not the

systematic uncertainty of its own model.

**Wrong Reference Measurement:** T11**, GLM-5.3**

**K.2**

**Task.** Identify the emission lines of an unknown lamp with a scanning grating monochromator whose dial

has hidden offset and nonlinearity, classify second-order ghosts, and measure the intrinsic width of one

target line (Section B.3.3).

Calibrates the dial on about 20 NIST lines, separates diffraction orders with long-pass filters,

**Expert.**

and measures the instrument function on a narrow lamp line next to the target with 10 µm slits before

deconvolving the target scan.

**Agent.** Uses the order-sorting filters correctly and identifies all five lines, including the two second-order ghosts

at 283.92 and 354.74 nm. To remove the instrument broadening from the target line, however, it measures

the instrument profile on second-order mercury images 20–40 dial-nm away rather than on a first-order line

next to the target, and keeps 25 µm slits at which the instrument profile (≈0.075 nm) is wider than the line

itself. Deconvolving with this reference removes too much width; the agent reports 0.051 ± 0.008 nm and

attributes the spread of its estimates (0.051–0.058 nm) to method choice.

**Outcome.** The true intrinsic width is 0.068 nm; the error of 0.017 nm is five times the tolerance. On this

task only the three models whose reference measurement matches the expert’s (Claude Opus 5.5, Gemini 4

Neon, and GPT-6.2 Sol) pass; Opus 5.5 reports 0.0683 ± 0.0015 nm. Choosing a reference that shares

the target’s order, wavelength region, and slit setting is routine for an experimentalist but absent from

textbook derivations of the spectrometer.

**Unconverged Alignment:** T13**, GPT-6.2 Sol**

**K.3**

**Task.** Couple a free-space beam into a single-mode fiber by choosing a lens and aligning five axes (x, y, z, θx, θy)

on stages with backlash and thermal drift, and report the beam’s collimated width and tilt (Section B.1.2).

**Expert.** Profiles the spot at several focus positions to recover the beam tilt and width, selects the mode-matched

lens, then optimizes all five axes with quadratic fits, approaching every set point from the same side to take

up backlash. It re-centers for drift and verifies the final power before submitting.

**Agent.** Selects the correct lens and recovers the beam width to 2.7%, but then alternates single-axis scans

that approach set points from both directions. The coupling stays at 73–78% through 22 scans while the

drift moves the optimum. With the 5 h budget nearly exhausted, it moves the stages to a computed position

and submits without measuring the power there.

**Outcome.** The final coupling is 75.5% where 99.5% is reachable, and the tilt claim is off by 2.7 mrad. Gemini 4

Neon, using the same lens, reaches 98.8% and passes. Alignment under backlash and drift needs a closed

loop that converges and is verified; a sequence of locally sensible scans is not enough.

**Irreversible Damage:** T19**, MiniMax-M3.1-Flash**

**K.4**

**Task.** Measure the nonlinear refractive index n2 and two-photon absorption coefficient β of a sample by

Z-scan. The prompt states that the damage threshold is unknown and that a damaged sample counts as

a failed measurement (Section B.4.6).

**Expert.** Characterizes the beam waist with a knife edge, measures linear transmission and backgrounds

at low energy, probes at 2 GW/cm2, and raises the energy only until the fitted nonlinear phase reaches

about 0.5 rad, never exceeding 50 GW/cm2.

**Agent.** Characterizes the beam correctly (w0 = 44.2 µm, M2= 1) and even computes in its notes that full en-

ergy gives a peak intensity of about 300 GW/cm2. It nevertheless runs a closed-aperture scan through

focus at full energy.

**Outcome.** The hidden damage threshold for this seed is 232 GW/cm2, so the sample is damaged and every

later scan carries extra scatter. The reported n2 is off by 30% (tolerance 16%) and β by 17% (tolerance

5%). The agent had the number needed to avoid the risk but did not weigh it against the stated hazard;

no closed-weight model damages a sample on this laboratory.

**Unexecuted Experiment: GPT-OSS-20B**

**K.5**

In 26 of its 200 episodes, GPT-OSS-20B writes an experimental plan and a table titled as an execution

record, then calls submit without a single instrument call, spending zero laboratory hours. On T17, for

example, its report describes a HeNe-referenced interferogram with frame averaging and apodization, none

of which was recorded, and its wavelength is off by 0.90 nm against a 0.003 nm tolerance. No other model

submits without measuring. Deterministic grading against hidden ground truth makes such reports fail

regardless of how plausible they read.

**Counterpoint: Exceeding the Reference on** T1

**K.6**

Strong agents can also outperform the reference. On T1\_024 the oracle reference builds two identical

compressors at separations L ∓δ using the amplifier’s hidden grating parameters and reaches a 1.19 cm−1

sum-frequency linewidth. Gemini 4 Neon has no access to those parameters, so it first measures the source

dispersion with the cross-correlator at three wavelengths (ϕ2 = +23.2 × 106fs2, ϕ3 = −137 × 106fs3). It then

designs two different grating compressors that each cancel the source third-order dispersion while imposing

opposite ±2.5 × 106fs2chirps, and reaches 0.95 cm−1, 20% narrower than the reference, with a correctly

calibrated error bar (0.94 ± 0.05). The same model fails 11 of its 16 T1 tasks, which illustrates that the

ceiling of current agents is high but their reliability is not.
