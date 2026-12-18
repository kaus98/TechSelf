---
title: "Words Caught in the Heart: Simulating Person-Specific Expression for Self-Opaque Clients in Psychotherapy"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.00617"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:26:30+00:00"
tags: []
---

# Words Caught in the Heart: Simulating Person-Specific Expression for Self-Opaque Clients in Psychotherapy

_Original: https://arxiv.org/pdf/2611.00617_

Mengxi Xiao1,2, Jingjing Chen3, Ziyan Kuang1,2, Jiarong Song1,2, Wenhao Zhao4, Zuchen Han1,2, Yihuai Xu1,2, Xiyang Huang1,2, Jie Gong1,2, Yuechen Jiang5, Xueqing Peng6, Yankai Chen7, Xiaoyan Qu3,†, Min Peng1,2,†, Qianqian Xie1,2,†

1School of Artificial Intelligence, Wuhan University 2Cognitive Language and Information Lab 3Wuhan University 4Huazhong Agricultural University 5University of Manchester 6Yale University 7Mohamed bin Zayed University of Artificial Intelligence †Corresponding authors

Psychotherapy clients may experience distress before they can coherently describe it, and their expression changes with emotion, perceived safety, and trust. Large language model-based client simulators often rely on clinically organized case descriptions, which can encourage responses explaining the client’s difficulties more clearly than their current understanding warrants. We propose **Pandora**, a psychotherapy client simulation framework that models how psychological experience becomes situated, individual expression. Pandora updates psychological and relational states in response to therapist interventions, constructs subjective appraisals and attributions, and plans response content and strategy. A separate expression planner combines these decisions with language patterns distilled from the client’s utterances to guide linguistic realization. We evaluate Pandora against five baselines on 115 cases from four counseling and motivational interviewing datasets. It achieves the highest expression similarity and overall disclosure-alignment score among the compared systems. In a four-evaluator study of 45 matched disclosure items, Pandora receives AI-like judgments in 7.2% of ratings, compared with 43.3–67.2% for the baselines and 35.6% without expression planning. The ablation also reduces expression similarity. These results support explicit expression planning in client simulation to improve alignment with individual language patterns and reduce perceived AI-like expression in the evaluated setting.

z **Date:** October 23, 2026

# **Correspondence:** Qianqian Xie \<xieq@whu.edu.cn\>, Min Peng \<pengm.whu.edu.cn\>, Xiaoyan Qu \<qxy625ch@whu.edu.cn\>

§ **Code:** github.com/whunextgen/Pandora

 **Website:** clain.org/Pandora/

## 1 Introduction

Realistic user simulation depends on capturing how people turn their experiences and intentions into language (Levelt et al., 1999). This requirement is particularly important in psychotherapy, where what a client says can shape the therapist’s understanding of the problem and the direction of the conversation (Stiles et al., 1990; Pos et al., 2003; Blanchard and Farber, 2016; Safran and Muran, 1996). Clients may seek help before they can give a coherent account of their difficulties, and their ability to express themselves can vary with emotional distress, perceived safety, and trust in the therapist (Beukeboom and Semin, 2006; Farber et al., 2004; Blanchard and Farber, 2016). A concern may initially emerge through a concrete incident or a tentative

I sent my supervisor a message, but he still haven't replied. I'm getting so anxious that I can barely focus on anything else.

+

Selected Profile MI State Action

Cognitive

Role Card

Conversational Style

Model

ConsistentMI

Interactive Agents

PATIENT-Ψ

Psychological

Disclosure Content

Property

Subjective Appraisal: What threat does this situation pose to me? → default branch

Therapist Intervention Evaluation

I could be judged or misunderstood if I say too much.

Clarification

Questioning

Emotion Reflection (missed)

Attribution Frame: How do I interpret this experience?

...

It sounds bigger than just being ignored, but I’m not sure what it means ...

→ "attribution\_target": "unclear"

State Update

Content Target + Client Stance: What to say and what attitude to adopt in responding to this round?

Trust↓ Safety↓

Distress↑ Clarity↑

Defensiveness↑

→ "disclose\_memory\_ids": "  ️"

Awareness↑

→ "expected\_client\_stance": "hesitant"

Pandora

Interactive Agents: I immediately thought that maybe I’m being ignored or that I did

PATIENT-Ψ: I immediately thought that maybe I’d done something wrong, or that he

Well I see. He didn’t reply to your message. What went through your mind?

+

Masked Cognitive Rapport Traits

Info

Diagram

MindVoyager

Expression Style

Utterance Style Distillation OFFLINE

Habitual marker:

Typical length:

Hedging:

high

maybe

52.5 chars

Expression Planning

ONLINE • each turn

Answer the question first hesitant stance + answer\_fact → direct

Certainty: high Emotional explicitness: low Pronoun focus: mixed

Keep this client’s voice Hedging: high • marker: maybe Length: 21–65 chars • target: 41 About 2 sentences Soft upper guidance: 86 chars.

Response strategy: How to respond to the counselor in this round? → "main\_act": "answer\_fact"

MindVoyager: Mostly that I must have done something wrong, or that he’s ignoring me. I

Pandora: Maybe he’s upset with me,

ConsistentMI: That he probably doesn’t want to deal with me, or that I

![Figure 1](assets/words-caught-in-the-heart-simulating-person-specific-expression-for-self-opaque--6c2cf759/figure-01.png)

***Figure 1:** An example of representative psychotherapy client simulators and our proposed framework, Pandora, responding to the same therapist utterance. In this case, the therapist misses emotional reflection, lowering the client’s perceived safety and increasing defensiveness. Only Pandora explicitly captures this omission and its psychological consequences, producing a brief, tentative response.*

remark, then become more explicit as the conversation develops (Gendlin, 1961; Stiles et al., 1990; Pos et al., 2003). For simulators used in therapist training and evaluation, these differences matter: an unusually articulate client may make a difficult concern easier to identify and explore than it would be in practice (da Silva et al., 2018; Kahn et al., 2008). Credible simulation therefore requires attention to the relationship between a client’s psychological experience and its expression at a particular moment. Existing client simulators model cognitive case formulations and conversational styles (Patient-Ψ), metacognition and openness (MindVoyager), and relational patterns and emotional reactions (PatientAct) (Wang et al., 2024; Kim et al., 2025; Sabour et al., 2026). These representations provide useful structure, but their organization often reflects the clinician’s explanatory account of the client. A case formulation connects experiences, beliefs, and coping patterns into an interpretation that the client may only partially recognize or articulate (Eells et al., 1998; Persons, 2008). Using this formulation to guide generation can consequently encourage responses with greater explanatory coherence than the client’s current understanding warrants (Kim et al., 2025). For example, when a client begins to recognize a recurring tendency to devalue

personal achievements, that awareness need not immediately become a coherent explanation (Gendlin, 1961). It may instead appear through a specific experience: “Whenever someone praises me, I feel uncomfortable. It doesn’t really feel like something I accomplished.” The underlying pattern is present, but its expression remains tied to the immediate situation and incomplete. A conversational style label may alter the tone of such a response while leaving its psychological explanation unusually explicit (Wang et al., 2024). To bridge this gap, we propose **Pandora**, a psychotherapy client simulation framework that models how psychological experience becomes individual expression. Drawing on the distinction between conceptual preparation and linguistic formulation in speech production (Levelt et al., 1999), Pandora explicitly plans both what a client communicates and how that client says it. As illustrated in Figure 1, the framework first interprets the therapist’s intervention and updates the client’s psychological and relational states. It then constructs a subjective appraisal and attribution frame, capturing how the client experiences and understands the situation, and plans the response’s content, stance, and conversational purpose. A separate expression planner combines these decisions with language patterns distilled from the client’s own utterances to guide wording, hedging, emotional explicitness, and response length. In the illustrated exchange, an unanswered message becomes a brief conjecture, “Maybe he’s upset with me, or I said something wrong”, that conveys the client’s concern while preserving uncertainty about its meaning. This design connects evolving psychological states with a recognizable individual voice, making the transformation from subjective experience to situated speech an explicit part of client simulation. We evaluate Pandora on 115 cases drawn from four counseling and motivational interviewing datasets, comparing it with five baselines and an ablation without expression planning. Automatic evaluation measures both disclosure alignment and expression fidelity against the corresponding source dialogues. A complementary human study assesses perceived AI-like expression on 45 matched disclosure items, with judgments from two counselors and two synthetic-data researchers. Pandora achieves the highest expression similarity and overall disclosure-alignment score among the compared systems. In human evaluation, its AI-like judgment rate is 7.2%, compared with 43.3–67.2% for the baselines. Removing expression planning raises this rate to 35.6% and reduces expression similarity, highlighting the contribution of linguistic realization beyond content planning. Together, these findings support explicit expression planning as a central component of client simulation, improving fidelity to individual language patterns while reducing perceived AI-like expression. Our contributions are summarized as follows:

- We identify the gap between clinically organized client representations and clients’ own expression, and formulate psychotherapy client simulation around how psychological experience becomes situated speech (Section 3).

- We propose **Pandora**, which connects psychological state updates with subjective interpretation, content planning, and a separate linguistic realization plan. The framework combines the demands of the current interaction with habitual language patterns to produce responses that reflect both the client’s psychological state and individual voice (Section 3).

- We develop an evaluation combining disclosure alignment, expression fidelity, and human judgments of AI-like expression. Comparisons with five baselines on 115 cases, complemented by human assessment of 45 matched disclosure items, show stronger expression fidelity and less perceived AI-like expression; the ablation further supports the contribution of expression planning (Section 4).

## 2 Related Work

**Language Expression in User Simulation..** Existing user simulators model expression through linguistic controls, user profiles, and internal states. Personality-oriented generation controls hedging, verbosity, and lexical and syntactic choices (Mairesse and Walker, 2011); mTAD models utterance traits such as emotion,

fluency, and repetition, while USP infers personality and communication styles from conversations (Ferreira et al., 2024; Wang et al., 2025a). More recent approaches reconstruct unexpressed thoughts or align cognitive, affective, and communication states before generating responses (Wu et al., 2026b,a). Psychotherapy adds a specific modeling demand: how a client’s evolving understanding and experience of the interaction shape the expression of a concern. A concern may be felt before it can be coherently explained (Gendlin, 1961), and willingness to disclose it can be shaped by perceived safety and trust (Farber et al., 2004). Style controls and internal-state descriptions do not by themselves specify how these conditions jointly shape momentary expression. Pandora takes the client’s subjective interpretation as the starting point for expression planning. Subjective appraisal and attribution guide content planning, while a separate linguistic realization plan expresses that perspective through the client’s habitual language patterns under the current psychological and interactional conditions.

**LLM-based Psychotherapy Client Simulation..** Existing client simulators seek realism through psychological profiles and mechanisms that regulate counseling behavior. Patient-Ψ combines CBT case formulations with conversational styles, while Interactive Agents grounds simulated clients in expert-written role cards (Wang et al., 2024; Qiu and Lan, 2026). MindVoyager models cognitive recognition and disclosure through metacognition, openness, and rapport, whereas ConsistentMI separates readiness for behavioral change, action selection, and response generation (Kim et al., 2025; Yang et al., 2025). AnnaAgent models evolving emotions and complaints, and Eeyore learns depression-related client expression through expert-guided supervised and preference optimization (Wang et al., 2025b; Liu et al., 2025). PatientAct connects clinical and relational formulations to emotional reactions and behaviors, expressing resistance through quantity, content, and style; PsyCLIENT guides responses through behavioral trajectories and reference content (Sabour et al., 2026; Qiu et al., 2026). These methods provide clinically grounded content and mechanisms for shaping interactional behavior. Our focus is how this material becomes the client’s own account: an explanatory pattern available to the simulator may remain only partly understood by the client. Pandora constructs a situated subjective interpretation through appraisal and attribution, then plans its content and linguistic realization using the client’s habitual language patterns. This explicitly targets the relationship between psychological understanding and individual expression in client simulation.

## 3 Method

Pandora organizes client simulation around the transformation of psychological experience into situated speech. Following the distinction between conceptual preparation and linguistic formulation in speech production (Levelt et al., 1999), the framework connects three modeling tasks: representing the client’s evolving experience of the interaction, planning a response from the client’s subjective perspective, and realizing that response in the client’s individual voice. Figure 1 shows the modular process: intervention evaluation and state update provide the context for subjective appraisal and attribution; content and response strategy planning organize the reply; and individual expression planning guides its linguistic realization. At turn *𝑡*, the inputs are the therapist utterance *𝑥𝑡*, preceding dialogue *𝐻𝑡*−1, previous psychological state *𝑠𝑡*−1, case material *𝑀𝑡*, and an individual language profile *𝜌*. The case material *𝑀𝑡*contains memories and events available at the current dialogue point, with future events excluded according to their occurrence time. All psychological depths in this material are available to planning. This separates the case information available to the simulator from the client’s evolving understanding and manner of expressing it.

### 3.1 Therapist Intervention Evaluation and State Update

This module provides a persistent representation of the client’s experience of the interaction (Hill et al., 1993; Safran and Muran, 1996). A rule-based evaluator identifies opportunities for clarification, questioning, and emotional reflection, together with their use in the therapist’s utterance. The resulting intervention signal

represents both the techniques used and how they address the conversational context, including opportunities left unaddressed. The state distinguishes affective, relational, defensive, and reflective dimensions, allowing willingness to disclose and capacity to articulate an experience to vary separately (Farber et al., 2004; Grant et al., 2002). The full representation is specified in Appendix A. Bounded rule-based transitions combine intervention-related and memory-related increments with the preceding state. These dimensions jointly guide subsequent planning: a client can gain clarity about a concern while remaining hesitant to discuss it. Figure 1 illustrates this combination of cognitive and relational responses. Disclosure readiness shapes the client’s stance, while the supplied case material remains available. Update rules and numerical settings are provided in Appendix A.

### 3.2 Subjective Appraisal and Attribution

This module turns the updated state and case material into the perspective from which the client speaks. Subjective appraisal *𝑎𝑡*represents what an experience means to the client, including its emotional significance, perceived threat, implications for the self and relationships, and confidence in that interpretation. Attribution *𝑏𝑡*represents how the client currently explains the experience. Both are constructed using the updated state, case material, and intervention signal. Appraisal and attribution distinguish the explanatory information in a case from the account the client can currently formulate. State-conditioned attribution ranges from immediate behavior and circumstances to tentative relational interpretations and connections with underlying beliefs. The intervention signal further conditions how clearly this account is formulated. Thus, the same case material can support different subjective accounts as the interaction develops, preserving uncertainty even when the client begins to understand a concern more clearly.

### 3.3 Content Target, Client Stance, and Response Strategy

This module organizes the subjective account into a response to the current therapist turn. A content plan *𝑑𝑡*represents available case content and client stance, while a response-act plan *𝑟𝑡*specifies the immediate conversational purpose: *𝐶𝑡*= (*𝑎𝑡, 𝑏𝑡, 𝑑𝑡, 𝑟𝑡*)*.* (1)

The content plan carries the supplied memory identifiers together with a stance such as hesitant, defensive, confused, emotionally overwhelmed, or open. The updated state and intervention signal determine this stance, linking case content to the client’s current engagement with the conversation. The response strategy makes the plan responsive to the therapist’s utterance. Factual questions favor an answer first with limited introspection; practical requests favor brevity; reflections invite confirmation or refinement; and challenges or invalidation allow resistance or clarification. Separating response purpose from stance allows a hesitant client to answer a question directly while expressing uncertainty about its psychological meaning. These decisions form the semantic input to expression planning.

### 3.4 Individual Expression Planning

Expression planning translates the semantic plan into realization guidance for the particular client. It combines a stable individual language profile distilled offline from the client’s utterances with the psychological and conversational conditions of the current turn:

*𝐿𝑡*= *𝐹*realize(*𝑠𝑡, 𝐶𝑡, 𝐻𝑡*−1*, 𝜌*)*.* (2)

This interface makes individual voice and the current interaction explicit inputs to realization.

**Offline utterance style distillation..** The language profile summarizes habitual discourse markers, hedging, emotional explicitness, utterance length distributions, and sentence counts. Length statistics describe central tendencies and distributional ranges, while marker statistics capture expressions recurring in the client’s own language. Reusing this profile across turns provides concrete guidance for maintaining individual voice.

**Online expression planning..** The planner specifies speech style, pronoun focus, certainty, emotional explicitness, hedging, and length and sentence-count targets. These variables draw on research on psychologically informative word use (Pennebaker et al., 2003), controllable stylistic generation (Mairesse and Walker, 2011), hedging under uncertainty (Smith and Clark, 1993), and the communicative functions of filled pauses (Clark and Fox Tree, 2002). Client stance establishes a base speech style, attribution guides focus on the self, others, or the situation, and response strategy adapts these choices to the current exchange. An answer-first strategy, for example, favors direct wording and low emotional explicitness, while resistance or uncertain interpretation favors tentative expression. The individual profile separately conditions habitual hedging, allowing a direct answer to retain a familiar marker such as “maybe.” This combination preserves the client’s voice while adapting expression to the current exchange.

### 3.5 Response Generation and Execution

The client LLM realizes the intermediate plans as a natural-language utterance. Its prompt combines the psychological context, subjective appraisal and attribution, content and response strategy plans, and linguistic realization plan with the client profile, interaction instructions, current therapist utterance, and dialogue history. The model is instructed to answer the current request from the client’s perspective and follow the individual realization guidance, with internal identifiers and numerical state fields kept out of the utterance. Explicit rules organize the intermediate plans, and the LLM supplies their linguistic realization. Content targeting and claim verification track the expression of case material across turns, as specified in Appendix A. The resulting dialogue context supports the next planning cycle. A stage-by-stage running example is provided in Appendix B.

## 4 Experiment

We evaluate Pandora’s central design choice: explicitly planning how a client’s subjective perspective takes linguistic form in the current exchange. The experiments address three questions: **RQ1**, does Pandora better reproduce individual expression patterns and reduce perceived AI-like expression? **RQ2**, what does the expression planner contribute beyond the preceding psychological and content planning stages? **RQ3**, are these expression gains accompanied by faithful disclosure timing and structure? We use automatic comparisons on 115 cases and human judgments of matched disclosures from 45 cases. The full-system comparisons address expression fidelity, the expression-planning ablation assesses the contribution of the realization stage, and disclosure metrics examine how case material unfolds in the generated conversation.

### 4.1 Data Collection and Case Selection

Evaluating client expression requires source material that reveals both what a client discloses and how that disclosure unfolds through interaction. The retrieval and assessment procedure is detailed in Appendix C. After semantic screening and removal of exact and near duplicates, the final collection contains 115 cases: 97 Chinese and 18 English, comprising 97 PsyDial-D4, 11 AnnoMI, five Eeyore Full, and two ConsistentMI cases. The selected dialogues provide reference trajectories for evaluating disclosure timing, content organization, and individual expression across turns. Table 1 summarizes the source composition.

![Table 1](assets/words-caught-in-the-heart-simulating-person-specific-expression-for-self-opaque--6c2cf759/table-01.png)

***Table 1:** Composition of the final case collection after semantic screening and cross-source deduplication. Dataset names link to their official releases.*

### 4.2 Evaluation Framework

We evaluate two complementary aspects of client simulation: disclosure content (RQ3) and expression style (RQ1 and RQ2). Content evaluation examines how case material unfolds across turns, while style evaluation combines textual similarity with direct human judgments of AI-like expression.

#### 4.2.1 Disclosure Content

We use a shared memory-card codebook with levels L1–L3 and compare the first disclosure of each card in the reference and generated dialogues. For controller-trace inputs, disclosure is determined by evidence-grounded claim verification: a card is completed when all its required claims have been supported cumulatively by client utterances. A generator’s self-reported disclosure depth is not used as the card-disclosure observation. LDDA measures disclosure timing, DS measures prerequisite satisfaction, BFE and BSE measure bundling errors, and GDS aggregates timing, dependency, and bundling fidelity. The complete definitions and conventions are provided in Appendix D.

#### 4.2.2 Expression Style

**Automatic evaluation..** Following the stylometric approach used in Eval4Sim (Bao et al., 2026), we represent client utterances using character 4-gram TF-IDF with up to 4,000 features and cosine similarity. We adapt this representation to paired comparisons between generated client speech and its corresponding source dialogue, rather than reproducing Eval4Sim’s trained authorship verifier or aggregate PAN consistency score. To distinguish expression patterns from shared subject matter, we compute both raw and content-reduced similarities. Full weighting and matched-block definitions are provided in Appendix D. We report caseaveraged raw and content-reduced similarities separately, with larger values indicating closer textual expression. The current 115-case evaluation fits a separate reference instrument for each case and aggregates matched similarities; it does not compute cross-client retrieval scores. The masking lexicon is Chinese-oriented and compresses Latin-script words into generic masks, so the content-reduced view provides coarser evidence for English cases. Neither view establishes psychological authenticity or clinical equivalence, and their absolute difference is not interpreted as a measured content effect.

**Human evaluation..** We sampled 45 disclosure items from distinct cases, with 15 items at each memory level (L1–L3). Each item presents eight candidates in randomized order: the reference, five baselines, Pandora, and its expression-planning ablation. Four evaluators (two counselors and two synthetic-data researchers) independently judged every candidate using a binary response: *𝑦𝑖𝑠𝑟*= 1 for AI-like expression and 0 otherwise, for item *𝑖*, source *𝑠*, and evaluator *𝑟*. We report the AI-like judgment rate (AIR) as the mean of these binary judgments, yielding 180 judgments per source. Across all 360 candidates, mean pairwise agreement is 62.9%, and positive agreement for AI-like judgments is 53.7% (95% CI: 49.4–58.1%). Full presentation, annotation guidelines, aggregation, and uncertainty details are provided in Appendix E.

![Table 2](assets/words-caught-in-the-heart-simulating-person-specific-expression-for-self-opaque--6c2cf759/table-02.png)

***Table 2:** Case-averaged results on Core115. LDDAmacro summarizes disclosure timing across layers; DS and BFE/BSE measure dependency and bundling behavior. GDS combines timing, dependency, and bundling fidelity. Expression scores use content-reduced (*𝑆*style) and raw (*𝑆*raw) text. Bold marks the best unrounded mean in each column. EP: expression planning.*

### 4.3 Experimental Results

We compare seven implementations on the same 115 cases. The evaluated baseline adaptations span direct role-play (OpenClaw), role-card context (Interactive Agents), cognitive-model context with style guidance (Patient Phi), cognitive and relational conditioning (MindVoyager), and state-conditioned action selection (Consistent MI). Pandora connects state updates to subjective appraisal, attribution, and response planning, followed by a distinct individual expression plan. Its ablation retains the preceding stages while removing the expression module. Table 2 reports unweighted case means, and Figure 2 gives timing alignment by memory level. We examine which aspects of this organization contribute to disclosure content and expression style.

**Connecting psychological context to expression (RQ1)..** State-based baselines differ substantially in expression fidelity. Consistent MI, which conditions response actions on its state, is the strongest baseline on both similarity measures. MindVoyager’s cognitive and relational conditioning yields a content-reduced similarity of 0.408, below the role-card-based Interactive Agents at 0.501. This ordering suggests that psychological context alone does not ensure fidelity to a client’s manner of speaking. Pandora explicitly carries the client’s subjective interpretation and response purpose into individual realization, achieving content-reduced/raw similarities of 0.566/0.385, exceeding Consistent MI by 0.053/0.032. The same ordering holds on the 97 Chinese cases: 0.489/0.422 for Pandora, 0.427/0.385 for Consistent MI, and 0.362/0.337 for the expression ablation. The advantage therefore persists where the content-reduction procedure is best matched to the language. The design implication is to specify how psychological context shapes wording, certainty, and utterance form through an explicit realization interface.

**Content planning and expression planning serve distinct roles (RQ2)..** The ablation provides the clearest evidence for this separation. Without expression planning, Pandora retains a GDS of 0.828, above the strongest baseline’s 0.664, but its content-reduced similarity falls to 0.458, below Consistent MI. Thus, the upstream state, subjective interpretation, and response plans can organize disclosure effectively while leaving individual expression insufficiently specified. Restoring the expression module raises content-reduced similarity from 0.458 to 0.566 and raw similarity from 0.311 to 0.385, gains of 0.108 and 0.074. LDDA, DS, and GDS also improve by 0.042, 0.079, and 0.043. These descriptive comparisons support a modular design in which semantic planning organizes the client’s account and a separate realization stage preserves individual voice. The ablation evaluates the expression module as a whole, combining the individual language profile with its conditioning on the current interaction.

![Table 3](assets/words-caught-in-the-heart-simulating-person-specific-expression-for-self-opaque--6c2cf759/table-03.png)

***Table 3:** Binary AI-like judgment rates from four evaluators (two counselors and two synthetic-data researchers), with 45 candidates and 180 judgments per source. Bold marks the lowest rate among generated systems. Reference retains source provenance and is not a uniformly verified human control. EP: expression planning.*

**Coordinated planning supports disclosure organization (RQ3)..** The content-side results complement the expression gains. Pandora achieves a GDS of 0.871, compared with 0.664 for Consistent MI and 0.828 for the ablation, with timing alignment of 0.852 and dependency satisfaction of 0.875. Its timing advantage spans L1–L3 (0.843, 0.854, and 0.866), exceeding every baseline and the ablation at each level (Figure 2). This pattern supports organizing available case material through a situated subjective account and response plan, alongside planning its expression. The strongest gains concern when material is disclosed and how supporting disclosures precede deeper ones. Bundling reflects a different tradeoff: Interactive Agents has the lowest frequency error (0.099 versus Pandora’s 0.102), while Pandora has the lowest size error (0.127 versus Consistent MI’s 0.128). Effective simulation therefore calls for coordinated planning of disclosure timing, dependencies, and individual expression; brevity or low bundling error alone captures only part of that goal.

**Individual realization improves perceived client voice (RQ1 and RQ2)..** Human judgments show that the realization difference is perceptible (Table 3). Among the baselines, Interactive Agents has the lowest AIR, whereas Consistent MI leads the automatic expression metrics: textual similarity and perceived AI-like expression capture complementary properties. Pandora improves both, receiving 13 AI-like votes out of 180 (7.2%), compared with 43.3–67.2% for the baselines, a 36.1-point reduction relative to Interactive Agents. Removing expression planning raises AIR to 35.6%, a paired difference of 28.3 points (exploratory case-bootstrap 95% CI: 20.6–36.1 points). Together with the similarity results, this contrast supports explicitly realizing the planned account through the client’s habitual language patterns and current interactional stance. A well-organized psychological account benefits from a dedicated mechanism for expressing it in a recognizable client voice. Pandora also has the lowest generated-system AIR in both evaluator groups: 10.0% among counselors and 4.4% among synthetic-data researchers, compared with 40.0% and 31.1% for the ablation. With two evaluators per group, these are descriptive comparisons. No Pandora candidate receives a strict majority of AI-like votes (at least three of four): 35 of the 45 candidates receive none, seven receive one, and three receive two. The reduction therefore extends across the sampled disclosures as well as both evaluator backgrounds. The reference AIR is 4.4%; because reference provenance includes reconstructed or generated material, its proximity to Pandora does not establish equivalence to verified human speech.

## 5 Conclusion

We introduced Pandora to model how a psychotherapy client’s psychological experience becomes situated, individual expression. The framework separates subjective appraisal and attribution, content and response strategy planning, and linguistic realization, allowing the client’s current perspective and habitual language

![Figure 2](assets/words-caught-in-the-heart-simulating-person-specific-expression-for-self-opaque--6c2cf759/figure-02.png)

***Figure 2:** Layer-wise LDDA averaged over cases with reference-observed cards (L1: *𝑛*= 113; L2: *𝑛*= 115; L3: *𝑛*= 88). Pandora leads at every layer. Lines connect layer means; EP denotes expression planning.*

patterns to guide the final utterance. Comparisons with five baselines on 115 cases show stronger expression fidelity alongside closer alignment in disclosure timing and dependencies. Human assessment of 45 matched disclosures further finds less perceived AI-like expression. Removing expression planning reduces textual similarity and increases perceived AI-like expression, supporting the contribution of a separate realization stage beyond psychological and content planning. These findings make the relationship between subjective understanding and individual speech a concrete target for client simulation: what a client understands and intends to communicate must be considered together with how that understanding is expressed in each exchange.

## Limitations

Our evaluation focuses on expression fidelity and perceived AI-like language in selected counseling dialogues. The case collection is predominantly Chinese and includes reconstructed or generated material; broader coverage of languages, cultures, and independently collected client speech remains to be evaluated. Psychological state variables and their updates provide an operational model of the client’s perspective. Their numerical settings are design choices, and the current ablation evaluates expression planning as a whole. Finer-grained comparisons could clarify the contribution of individual conditioning signals. Human evaluation provides direct evidence about perceived expression, but the present study uses a small panel and isolated utterances, with variation across raters. Source-reveal usage was not logged, so complete blinding cannot be confirmed. Extending evaluation to complete conversations and larger panels would test whether the expression benefits persist across interaction contexts. Whether these benefits improve therapist training or downstream therapist evaluation remains an important question for future application studies.

## Ethical Statement

Pandora is intended for research on psychotherapy client simulation. Our evaluation examines expression fidelity, disclosure alignment, and perceived AI-like expression. These measures do not establish clinical safety or treatment efficacy, and the simulator should not substitute for professional clinical assessment or care. Its internal psychological states are modeling constructs, not clinical findings about real individuals. We obtained the counseling and motivational interviewing datasets through their official distribution channels under the applicable licenses and required access approvals. The reference collection includes reconstructed or generated dialogues and is not uniformly verified speech from real clients. Source provenance, upstream privacy practices, and our source-specific release policy are documented in Appendix I. Human evaluation involved four co-authors who had not viewed the original datasets before the assessment. Participation was voluntary, informed consent was obtained, and evaluators could withdraw at any time. The secondary-data study and author-provided evaluation are described in Appendix I. Client simulation may oversimplify psychological experiences or reproduce biases in the source material. Future applications in therapist training or evaluation should involve professional oversight and independent validation, with clear disclosure that the interactions are simulated.

## Acknowledgments

This work is supported by the Key Program of the National Natural Science Foundation of China (Grant No. U23A20316),the General Program of the National Natural Science Foundation of China (Grant No. 62676290), CCF-Tencent Rhino-Bird Open Research Fund (CCF-Tencent RAGR20250115), Wuhan Natural Science Foundation Exploratory Program (Morning Light Program) Project (2026040301020029) and the Intelligent Computing Center of the National Cybersecurity Talent and Innovation Base, Wuhan.

## References

Eliseo Bao, Anxo Perez, Javier Parapar, and Xi Wang. Eval4sim: An evaluation framework for persona simulation, 2026. URL https://arxiv.org/abs/2603.02876.

Anthony Bateman and Peter Fonagy. Mentalization based treatment for borderline personality disorder. *World* *Psychiatry*, 9(1):11–15, 2010.

Aaron T. Beck and Emily A. P. Haigh. Advances in cognitive theory and therapy: The generic cognitive model. *Annual Review of Clinical Psychology*, 10:1–24, 2014. doi: 10.1146/annurev-clinpsy-032813-153734. URL https://doi.org/10.1146/annurev-clinpsy-032813-153734.

Camiel J. Beukeboom and Gün R. Semin. How mood turns on language. *Journal of Experimental Social* *Psychology*, 42(5):553–566, 2006. doi: 10.1016/j.jesp.2005.09.005. URL https://doi.org/10.1016/j.jesp. 2005.09.005.

Matt Blanchard and Barry A. Farber. Lying in psychotherapy: Why and what clients don’t tell their therapist about therapy and their relationship. *Counselling Psychology Quarterly*, 29(1):90–112, 2016. doi: 10.1080/09515070.2015.1085365.

Edward S. Bordin. The generalizability of the psychoanalytic concept of the working alliance. *Psychotherapy:* *Theory, Research & Practice*, 16(3):252–260, 1979. doi: 10.1037/h0085885. URL https://doi.org/10.1037/ h0085885.

Herbert H. Clark and Jean E. Fox Tree. Using uh and um in spontaneous speaking. *Cognition*, 84(1):73–111, 2002. doi: 10.1016/S0010-0277(02)00017-3. URL https://doi.org/10.1016/S0010-0277(02)00017-3.

Phebe Cramer. Defense mechanisms in psychology today: Further processes for adaptation. *American* *Psychologist*, 55(6):637–646, 2000. doi: 10.1037/0003-066X.55.6.637. URL https://doi.org/10.1037/ 0003-066X.55.6.637.

Ana Catarina Nunes da Silva, António Branco Vasco, and Jeanne C. Watson. Alexithymia and therapeutic alliance: a multiple case study comparing good and poor outcome cases. *Research in Psychotherapy:* *Psychopathology, Process and Outcome*, 21(2):83–97, 2018. doi: 10.4081/ripppo.2018.313.

Tracy D. Eells, Edward M. Kendjelic, and Cynthia P. Lucas. What’s in a case formulation?: Development and use of a content coding manual. *Journal of Psychotherapy Practice and Research*, 7(2):144–153, 1998. URL https://pmc.ncbi.nlm.nih.gov/articles/PMC3330487/.

Barry A. Farber, Kathryn C. Berano, and Joseph A. Capobianco. Clients’ perceptions of the process and consequences of self-disclosure in psychotherapy. *Journal of Counseling Psychology*, 51(3):340–346, 2004. doi: 10.1037/0022-0167.51.3.340. URL https://doi.org/10.1037/0022-0167.51.3.340.

Rafael Ferreira, David Semedo, and João Magalhães. Multi-trait user simulation with adaptive decoding for conversational task assistants. In *Findings of the Association for Computational Linguistics: EMNLP* *2024*, pages 16105–16130. Association for Computational Linguistics, 2024. doi: 10.18653/v1/2024. findings-emnlp.945. URL https://aclanthology.org/2024.findings-emnlp.945/.

Eugene T. Gendlin. Experiencing: A variable in the process of therapeutic change. *American Journal* *of Psychotherapy*, 15(2):233–245, 1961. doi: 10.1176/appi.psychotherapy.1961.15.2.233. URL https: //doi.org/10.1176/appi.psychotherapy.1961.15.2.233.

Anthony M. Grant, John Franklin, and Peter Langford. The self-reflection and insight scale: A new measure of private self-consciousness. *Social Behavior and Personality: An International Journal*, 30(8):821–836, 2002. doi: 10.2224/sbp.2002.30.8.821. URL https://doi.org/10.2224/sbp.2002.30.8.821.

Ashutosh Hathidara, Julien Yu, Vaishali Senthil, Sebastian Schreiber, and Anil Babu Ankisettipalli. Mirrorbench: A benchmark to evaluate conversational user-proxy agents for human-likeness, 2026. URL https://arxiv.org/abs/2601.08118.

Steven C. Hayes, Kelly G. Wilson, Elizabeth V. Gifford, Victoria M. Follette, and Kirk Strosahl. Experiential avoidance and behavioral disorders: A functional dimensional approach to diagnosis and treatment. *Journal* *of Consulting and Clinical Psychology*, 64(6):1152–1168, 1996. doi: 10.1037/0022-006X.64.6.1152. URL https://doi.org/10.1037/0022-006X.64.6.1152.

Clara E. Hill, Barbara J. Thompson, Mary C. Cogar, and Daniel W. Denman, III. Beneath the surface of long-term therapy: Therapist and client report of their own and each other’s covert processes. *Journal of* *Counseling Psychology*, 40(3):278–287, 1993. doi: 10.1037/0022-0167.40.3.278.

Jeffrey H. Kahn, David L. Vogel, W. Joel Schneider, Leah K. Barr, and Kristine Herrell. The emotional content of client disclosures and session impact: An analogue study. *Psychotherapy*, 45(4):539–545, 2008. doi: 10.1037/a0014337.

Minju Kim, Dongje Yoo, Yeonjun Hwang, Minseok Kang, Namyoung Kim, Minju Gwak, Beong-woo Kwak, Hyungjoo Chae, Harim Kim, Yunjoong Lee, Min Hee Kim, Dayi Jung, Kyong-Mee Chung, and Jinyoung Yeo. Can you share your story? modeling clients’ metacognition and openness for LLM therapist evaluation. In *Findings of the Association for Computational Linguistics: ACL 2025*, pages 25943–25962. Association for Computational Linguistics, 2025. doi: 10.18653/v1/2025.findings-acl.1332. URL https://aclanthology.org/2025.findings-acl.1332/.

Willem J. M. Levelt, Ardi Roelofs, and Antje S. Meyer. A theory of lexical access in speech production. *Behavioral and Brain Sciences*, 22(1):1–38, 1999. doi: 10.1017/S0140525X99001776. URL https: //doi.org/10.1017/S0140525X99001776.

Siyang Liu, Bianca Brie, Wenda Li, Laura Biester, Andrew Lee, James W Pennebaker, and Rada Mihalcea. Eeyore: Realistic depression simulation via expert-in-the-loop supervised and preference optimization. In Wanxiang Che, Joyce Nabende, Ekaterina Shutova, and Mohammad Taher Pilehvar, editors, *Findings* *of the Association for Computational Linguistics: ACL 2025*, pages 13750–13770, Vienna, Austria, July 2025. Association for Computational Linguistics. ISBN 979-8-89176-256-5. doi: 10.18653/v1/2025. findings-acl.707. URL https://aclanthology.org/2025.findings-acl.707/.

François Mairesse and Marilyn A. Walker. Controlling user perceptions of linguistic style: Trainable generation of personality traits. *Computational Linguistics*, 37(3):455–488, 2011. doi: 10.1162/COLI\_a\_00063. URL https://aclanthology.org/J11-3002/.

James W. Pennebaker, Matthias R. Mehl, and Kate G. Niederhoffer. Psychological aspects of natural language use: Our words, our selves. *Annual Review of Psychology*, 54:547–577, 2003. doi: 10.1146/annurev.psych. 54.101601.145041. URL https://doi.org/10.1146/annurev.psych.54.101601.145041.

*The* *Case* *Formulation* *Approach* *to* *Cognitive-Behavior* *Ther-*

Jacqueline B. Persons. *apy*. Guilford Press, 2008. ISBN 9781593858759. URL https://www.guilford.com/books/ The-Case-Formulation-Approach-to-Cognitive-Behavior-Therapy/Jacqueline-Persons/9781462509485.

Alberta E. Pos, Leslie S. Greenberg, Rhonda N. Goldman, and Lorne M. Korman. Emotional processing during experiential treatment of depression. *Journal of Consulting and Clinical Psychology*, 71(6): 1007–1016, 2003. doi: 10.1037/0022-006x.71.6.1007.

Huachuan Qiu and Zhenzhong Lan. PsyDial: A large-scale long-term conversational dataset for mental health support. In *Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics* *(Volume 1: Long Papers)*, pages 21624–21655. Association for Computational Linguistics, 2025. doi: 10.18653/v1/2025.acl-long.1049. URL https://aclanthology.org/2025.acl-long.1049/.

Huachuan Qiu and Zhenzhong Lan. Interactive agents: Simulating counselor-client psychological counseling via role-playing LLM-to-LLM interactions. In Saif M. Mohammad and Nedjma Ousidhoum, editors, *Proceedings of the 15th Joint Conference on Lexical and Computational Semantics (\*SEM 2026)*, pages 410–427, San Diego, California, United States, July 2026. Association for Computational Linguistics. ISBN 979-8-89176-413-2. doi: 10.18653/v1/2026.starsem-conference.29. URL https://aclanthology.org/ 2026.starsem-conference.29/.

Huachuan Qiu, Zhaoming Chen, Yuqian Chen, Yuan Xie, Yu Lu, and Zhenzhong Lan. PsyCLIENT: Client simulation via conversational trajectory modeling for trainee practice and model evaluation in mental health counseling. arXiv preprint arXiv:2601.07312, 2026. URL https://arxiv.org/abs/2601.07312v2. Version 2.

James A. Russell. Core affect and the psychological construction of emotion. *Psychological Review*, 110(1): 145–172, 2003. doi: 10.1037/0033-295X.110.1.145. URL https://doi.org/10.1037/0033-295X.110.1.145.

Sahand Sabour, TszYam Ng, Yaqian Chen, Guanqun Bi, Jialu Zhao, and Minlie Huang. PatientAct: Theorygrounded mental health client simulation, 2026. URL https://arxiv.org/abs/2608.12750. arXiv preprint arXiv:2608.12750.

Jeremy D. Safran and J. Christopher Muran. The resolution of ruptures in the therapeutic alliance. *Journal of* *Consulting and Clinical Psychology*, 64(3):447–458, 1996. doi: 10.1037/0022-006x.64.3.447.

Gerard Salton and Christopher Buckley. Term-weighting approaches in automatic text retrieval. *Information* *Processing & Management*, 24(5):513–523, 1988. doi: 10.1016/0306-4573(88)90021-0. URL https: //doi.org/10.1016/0306-4573(88)90021-0.

Chad E. Shenk and Alan E. Fruzzetti. The impact of validating and invalidating responses on emotional reactivity. *Journal of Social and Clinical Psychology*, 30(2):163–183, 2011. doi: 10.1521/jscp.2011.30.2. 163. URL https://doi.org/10.1521/jscp.2011.30.2.163.

Vicki L. Smith and Herbert H. Clark. On the course of answering questions. *Journal of Memory and Language*, 32(1):25–38, 1993. doi: 10.1006/jmla.1993.1002. URL https://doi.org/10.1006/jmla.1993.1002.

Efstathios Stamatatos. Authorship attribution using text distortion. In *Proceedings of the 15th Conference of* *the European Chapter of the Association for Computational Linguistics: Volume 1, Long Papers*, pages 1138–1149. Association for Computational Linguistics, 2017. URL https://aclanthology.org/E17-1107/.

William B. Stiles, Robert Elliott, Susan P. Llewelyn, Jenny A. Firth-Cozens, Frank R. Margison, David A. Shapiro, and Gillian Hardy. Assimilation of problematic experiences by clients in psychotherapy. *Psychotherapy: Theory, Research, Practice, Training*, 27(3):411–420, 1990. doi: 10.1037/0033-3204.27.3. 411.

Kuang Wang, Xianfei Li, Shenghao Yang, Li Zhou, Feng Jiang, and Haizhou Li. Know you first and be you better: Modeling human-like user simulators via implicit profiles. In *Proceedings of the 63rd* *Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, pages 21082– 21107. Association for Computational Linguistics, 2025a. doi: 10.18653/v1/2025.acl-long.1025. URL https://aclanthology.org/2025.acl-long.1025/.

Ming Wang, Peidong Wang, Lin Wu, Xiaocui Yang, Daling Wang, Shi Feng, Yuxin Chen, Bixuan Wang, and Yifei Zhang. AnnaAgent: Dynamic evolution agent system with multi-session memory for realistic seeker simulation. In Wanxiang Che, Joyce Nabende, Ekaterina Shutova, and Mohammad Taher Pilehvar, editors, *Findings of the Association for Computational Linguistics: ACL 2025*, pages 23221–23235, Vienna, Austria, July 2025b. Association for Computational Linguistics. ISBN 979-8-89176-256-5. doi: 10.18653/v1/2025.findings-acl.1192. URL https://aclanthology.org/2025.findings-acl.1192/.

Ruiyi Wang, Stephanie Milani, Jamie C. Chiu, Jiayin Zhi, Shaun M. Eack, Travis Labrum, Samuel M. Murphy, Nev Jones, Kate Hardy, Hong Shen, Fei Fang, and Zhiyu Zoey Chen. PATIENT-*𝜓*: Using large language models to simulate patients for training mental health professionals. In Yaser Al-Onaizan, Mohit Bansal, and Yun-Nung Chen, editors, *Proceedings of the 2024 Conference on Empirical Methods in* *Natural Language Processing*, pages 12772–12797, Miami, Florida, USA, November 2024. Association for Computational Linguistics. doi: 10.18653/v1/2024.emnlp-main.711. URL https://aclanthology.org/ 2024.emnlp-main.711/.

Shirley Wu, Evelyn Choi, Arpandeep Khatua, Zhanghan Wang, Joy He-Yueya, Tharindu Cyril Weerasooriya, Wei Wei, Diyi Yang, Jure Leskovec, and James Zou. HumanLM: Simulating users with state alignment beats response imitation. In *Proceedings of the 43rd International Conference on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, pages 135746–135775. PMLR, 2026a. URL https://proceedings.mlr.press/v306/wu26k.html.

Weiqi Wu, Hongqiu Wu, and Hai Zhao. X-turing: Towards an enhanced and efficient turing test for long-term dialogue agents. In *Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics* *(Volume 1: Long Papers)*, pages 5874–5889. Association for Computational Linguistics, 2025. doi: 10.18653/v1/2025.acl-long.293. URL https://aclanthology.org/2025.acl-long.293/.

Xiaoting Wu, Yi Huang, Chunyang Gao, Mengfei Guo, Jingyu Yao, and Junlan Feng. Thinking In *Proceedings of the 64th Annual Meeting of* alignment of scenario-oriented user simulation. *the Association for Computational Linguistics (Volume 1: Long Papers)*, pages 42932–42945. Association for Computational Linguistics, 2026b. doi: 10.18653/v1/2026.acl-long.1989. URL https: //aclanthology.org/2026.acl-long.1989/.

Zixiu Wu, Simone Balloccu, Vivek Kumar, Rim Helaoui, Ehud Reiter, Diego Reforgiato Recupero, and Daniele Riboni. Anno-MI: A dataset of expert-annotated counselling dialogues. In *ICASSP 2022 – 2022 IEEE* *International Conference on Acoustics, Speech and Signal Processing (ICASSP)*, pages 6177–6181, 2022. doi: 10.1109/ICASSP43922.2022.9746035. URL https://doi.org/10.1109/ICASSP43922.2022.9746035.

Yizhe Yang, Palakorn Achananuparp, Heyan Huang, Jing Jiang, John Pinto, Jenny Giam, Kit Phey Leng, Nicholas Gabriel Lim, Cameron Tan Shi Ern, and Ee-Peng Lim. Consistent client simulation for motivational interviewing-based counseling. In Wanxiang Che, Joyce Nabende, Ekaterina Shutova, and Mohammad Taher Pilehvar, editors, *Proceedings of the 63rd Annual Meeting of the Association for* *Computational Linguistics (Volume 1: Long Papers)*, pages 20959–20998, Vienna, Austria, July 2025. Association for Computational Linguistics. ISBN 979-8-89176-251-0. doi: 10.18653/v1/2025.acl-long. 1021. URL https://aclanthology.org/2025.acl-long.1021/.

## A Implementation Details

**A.1 Preprocessing and Role Distillation**

The preprocessing routines were written by the authors and are available in the code repository listed on

the first page. For each selected dialogue, we normalize speaker roles and message indices, then construct

case information from the source profile and reviewed client evidence, preserving the original utterances and

any available counselor system prompt. Client-grounded memory extraction identifies concise, first-person

autobiographical facts supported by client speech; the structured outputs are checked for source language,

first-person form, and valid supporting client-turn indices before duplicate facts are removed. Separate

client and therapist packages are then distilled from the corresponding speaker turns. The client package

combines case content with observed utterance-length distributions and habitual discourse markers to guide

individual expression. The therapist package preserves the source role instructions and summarizes observable

questioning, response length, representative utterances, and conversational progression; keyword-based intent

categories organize retrieval of source examples. These offline packages supply stable case material and

role-specific behavior, while Pandora models the client’s changing psychological state and situated expression

online.

**A.2 Psychological State Representation**

The psychological state contains twelve numerical dimensions: distress, emotional arousal (Russell, 2003;

Shenk and Fruzzetti, 2011), defensiveness, avoidance tendency (Cramer, 2000; Hayes et al., 1996), trust,

perceived safety, disclosure readiness (Bordin, 1979; Farber et al., 2004), self-awareness, insight (Grant

et al., 2002), mentalization (Bateman and Fonagy, 2010), core-belief activation (Beck and Haigh, 2014), and

problem clarity. Textual fields describe dominant emotions and needs, presenting concerns, interpersonal

patterns, beliefs, and the current self-explanation.

**A.3 Psychological State Updates**

Numerical updates are postprocessed with field-specific step limits, intervention-type scaling, directional

adjustments, and final value bounds. The scaling factors for practical exchanges, factual questions, reflective

statements, challenges, and invalidation are 0.10, 0.40, 0.50, 0.80, and 1.00, respectively. Trust and perceived

safety additionally use a weighted update with 0.75 on the preceding value and 0.25 on the proposed bounded

value before directional adjustments. The resulting state *𝑠𝑡*provides a shared context for the downstream

planners. This update is rule-based and does not require a separate LLM to infer a new psychological state.

**A.4 Individual Length Planning**

Length planning uses the client’s median utterance length, or the mean when the median is unavailable,

together with the observed distributional range. The central target is scaled by 0.78 for factual answers and

0.55 for practical replies; sentence-count statistics provide an additional target when available. These targets

provide prompt-level guidance during generation. Recent utterances inform constraints against repeated

explanations and nearly identical sentences, while familiar fillers and hedges may recur naturally. When

individual statistics are unavailable, length planning uses the psychological and conversational inputs.

**A.5 Content Targeting and Claim Verification**

Content planning and coverage control operate at complementary levels. Pandora’s private context provides

up to three memory cues and encourages one main cue, linking the available material to the current response

plan. All evaluated methods also receive the full neutral fact catalog, with shuffled identifiers and no L1–L3

metadata. A shared coverage controller tracks progress across turns and supplies a deadline target when

needed, prioritizing required core facts over brevity. After generation, a separate claim-verification step

checks the candidate utterance and accumulates supported facts; missing required claims can trigger bounded

regeneration. A memory card is completed when all its required claims have been supported across turns.

The accepted utterance and coverage record are then committed for the next turn. The case memory bank

remains fixed, while psychological state and accepted dialogue history carry forward.

**A.6 Computational Resources and Budget**

We used GPT-5.4 mini (OpenAI; API identifier gpt-5.4-mini) for all LLM-based client simulation, case

screening, and model-assisted evaluation. All model inference ran through APIs on provider-managed

infrastructure, with an estimated total API cost of $600.

## B Running Example

In the running example, the appraisal expresses a concern about being judged or misunderstood, while the

attribution recognizes that the experience may extend beyond an unanswered message without identifying

its meaning clearly. Passing these structures to subsequent stages preserves an unresolved interpretation as

part of the content to be expressed. Their wording serves as planning context, rather than a sentence that the

generated client must repeat. Figure 1 illustrates this combination: the client adopts a hesitant stance, while the response strategy calls

for answering the question. The content to communicate is an immediate conjecture about the supervisor’s

reaction. The unresolved attribution remains part of that perspective, rather than being expanded into an

explanation of the client’s interpersonal history. In Figure 1, the offline profile supplies frequent hedging and the habitual marker “maybe.” The answer-first

strategy produces direct wording with low emotional explicitness, while the profile preserves hedging and

a short utterance shape. The final response can therefore be concise and immediately responsive while

remaining uncertain about the supervisor’s intentions. The running example ends with “Maybe he’s upset with me, or I said something wrong.” This utterance

answers the therapist’s question, conveys the client’s immediate interpretation, and preserves the uncertainty

and habitual phrasing specified upstream. The pipeline thus makes the relationship among subjective

understanding, conversational purpose, and individual expression explicit at generation time.

## C Case Retrieval and Semantic Review

A static profile provides limited evidence of individual expression patterns, while a brief exchange may not

expose the connections between current difficulties and underlying experiences or beliefs. We therefore con-

structed a collection of extended counseling and motivational interviewing dialogues in which psychologically

meaningful content develops across turns and is grounded in client speech. We assembled 5,754 standardized records from PsyDial-D4 (Qiu and Lan, 2025), AnnoMI (Wu et al.,

2022), ConsistentMI (Yang et al., 2025), and Eeyore (Liu et al., 2025). Speaker roles and message indices

were unified while preserving source provenance and available profiles. To ensure sufficient conversational

context, we required at least 24 counselor–client exchanges, 500 client characters, and a speaker-alternation

ratio of 0.70, retaining 2,084 dialogues. Because lexical signals can miss relevant disclosures, we broadened

retrieval beyond cases matching depth, causal, and elicitation cues: the candidate pool also included all

structurally eligible Eeyore Full, ConsistentMI, and AnnoMI cases, followed by the 100 highest-ranked

remaining retrieval candidates. Their union yielded 509 cases for semantic assessment. Dialogue length alone does not establish whether a case supports expression evaluation. We therefore

assessed candidates using a common, evidence-constrained rubric covering surface information, psychological

patterns, deeper drivers, causal links, counselor elicitation, progressive disclosure, cross-turn dependency, and

the recoverability of client profiles and expression styles. Depth judgments required indexed evidence from

client utterances; counselor interpretations and symptom-severity vocabulary alone were insufficient. The

documented assessment inputs comprised the source dialogue and scoring requirements, without simulator

outputs or comparative performance scores. A second model-assisted assessment, blinded to the first

assessment’s scores, evidence, ranking, and selection status, checked these judgments and examined leading

interpretations, premature profile disclosure, repetition, unsupported depth, profile inconsistencies, and role

or coherence errors. Base-score disagreements exceeding 12 points triggered a third blind assessment. To prevent a high aggregate score from compensating for missing evidence, inclusion required minimum

consensus scores for psychological-pattern depth (8/15), deeper-driver depth (10/20), causal links (7/15),

counselor elicitation (7/15), and progressive disclosure (7/15), together with valid supporting evidence and no

disqualifying validity flags. These criteria applied to every candidate without source, language, topic, or

diagnosis quotas or manual inclusion overrides. The collection retains source provenance, indexed selection

evidence, scores, exclusion and duplicate summaries, and the assessment rubric and prompts, allowing the

selection decisions to be inspected.

## D Evaluation Metric Definitions

**D.1 Expression Fidelity**

Following the topic-masking principle of Stamatatos (2017), our deterministic transformation preserves

a Chinese function/stance/filler lexicon, punctuation, symbols, and turn boundaries while replacing other

character runs with generic masks. This masking and the reference-block sampling below are adaptations for

our evaluation. We use TF-IDF weighting (Salton and Buckley, 1988), with the smoothing and normalization

below:

log 1 + *𝐷*



 w*𝑑* *,* *,* + 1 v*𝑑*= (3)

1 + df*𝑘* ∥w*𝑑*∥2

*𝑤𝑑𝑘*= *𝑐𝑑𝑘*

where *𝑐𝑑𝑘*is the occurrence count of 4-gram *𝑘*, *𝐷*the number of reference blocks, and df*𝑘*its reference-block

document frequency. Zero vectors receive zero similarity. Vocabulary and IDF are fitted only on reference

blocks and shared by all methods within the same case comparison. To limit text-length effects, we sample *𝐵*= 200 contiguous blocks with replacement from each client

transcript using seed 42. Within each case, every method and the reference use the same raw-character block

length, capped at 500 and reduced to accommodate the shortest transcript. With *𝜙𝑣*denoting the raw or

content-reduced transformation, the matched expression score is

*𝐵*

 *𝑖,𝑏*)*,* v*𝜙𝑣*(*𝑅𝑖,𝑏*) v*𝜙𝑣*(*𝐴*(*𝑎*)

cos

*𝑖,𝑣*= 1

*𝑆*(*𝑎*)

∑︁

*𝐵*

*𝑏*=1

 *,* (4)

where *𝐴*(*𝑎*) *𝑖,𝑏*and *𝑅𝑖,𝑏*are sampled generated and reference blocks for case *𝑖*.

**D.2 Memory Disclosure**

*𝑚*and *𝜏𝑔*

Let *𝜏𝑟* *𝑚*denote the first client turn disclosing card *𝑚*, and *𝑇𝑟,𝑇𝑔*the dialogue lengths in client turns.

We normalize positions as

*𝑚*= *𝜏𝑥* *𝑚*−1

*𝑝𝑥* *𝑇𝑥*−1*,* *𝑥*∈{*𝑟, 𝑔*}*,* (5)

with position zero for a single-turn dialogue. A reference-observed card absent from the generated dialogue is

assigned *𝑝𝑔* *𝑚*= 1. For the set M*𝑟* *ℓ*of reference-observed cards at level *ℓ*, timing alignment is

1

LDDA = |L|

∑︁

1 −

*ℓ*∈L

*ℓ*|*𝑝𝑔* *𝑚*−*𝑝𝑟* *𝑚*|

Í

!

*𝑚*∈M*𝑟*

*,* (6)

|M*𝑟* *ℓ*|

where L contains levels with at least one reference-observed card. Matching card identities prevents differently

timed memories from compensating for one another; averaging across levels limits domination by numerous

surface memories. The missing-card convention is a timing surrogate, rather than a separate coverage penalty,

and cards unobserved in the reference do not enter LDDA. Timing alone can overlook whether a deeper disclosure is preceded by its supporting material. We

therefore measure prerequisite satisfaction using explicit reference constraints when available. Otherwise, for

each reference-observed L2/L3 card, the implementation selects the nearest earlier reference card from each

shallower level, retaining ties. These reference-derived prerequisites encode the disclosure order observed

in the source dialogue. Let P(*𝑏*) be the prerequisites of target card *𝑏*, B*ℓ*the targets at level *ℓ*, and H the

nonempty target levels among L2 and L3. We compute

1

|B*ℓ*|

1

DS = |H|

∑︁

*𝑏*∈B*ℓ*

*ℓ*∈H

*𝑎*∈P(*𝑏*)*𝐼𝑔*(*𝑎, 𝑏*)

Í

∑︁

*,* (7)

|P(*𝑏*)|

where *𝐼𝑔*(*𝑎, 𝑏*) = 1 only if both cards are disclosed and *𝜏𝑔* *𝑎\< 𝜏𝑔* *𝑏*. Missing cards and same-turn disclosure do

not satisfy a prerequisite. To capture disclosure pacing, let *𝑛𝑥* *𝑡*be the number of cards first disclosed at turn *𝑡*, and D*𝑥*= {*𝑡*: *𝑛𝑥* *𝑡\>* 0}.

Reference turns are first mapped to the generated dialogue length by 1 + round\[(*𝑡*−1)(*𝑇𝑔*−1)/(*𝑇𝑟*−1)\],

with turn one used when either dialogue has a single turn. Bundle frequency and excess bundle size are

*𝑡*∈D*𝑥*1\[*𝑛𝑥* *𝑡*≥2\] Í *,*

BF*𝑥*= |D*𝑥*|

(8) *𝑡*∈D*𝑥*(*𝑛𝑥* *𝑡*−1) Í *.*

BS*𝑥*= |D*𝑥*|

Their errors are BFE = |BF*𝑔*−BF*𝑟*| and BSE = |BS*𝑔*−BS*𝑟*|. The overall gradual-disclosure score is

BFid = max{0*,* 1 −(BFE + BSE)/2}*,*

(9)

GDS = (LDDA + DS + BFid)/3*.*

Together, these metrics characterize disclosure timing, prerequisite satisfaction, and bundling. Higher LDDA,

DS, and GDS indicate closer reference alignment; lower BFE and BSE indicate closer pacing. Undefined

components remain unavailable, and GDS is computed only when all three components exist.

## E Human Evaluation Protocol

**Motivation..** Human evaluation tests whether the expression benefits in RQ1 and RQ2 are perceptually

meaningful. A response can reproduce a memory and resemble the source text while still sounding like

polished AI-generated self-analysis. We therefore ask evaluators to judge the client’s expression directly.

X-TURING reports divergent human and LLM judgments, including different model preferences on the

same conversations (Wu et al., 2025); MirrorBench reports moderate human–LLM correlation for pairwise

indistinguishability and sensitivity to the choice of judge (Hathidara et al., 2026). These findings motivate

human assessment to complement stylometric similarity.

**E.1 Matched Disclosure Presentation**

Each item contains eight candidates: the source reference, Pandora, five baselines, and Pandora without

expression planning. Candidates are aligned to the same case and disclosure item using its required claim

evidence. Each excerpt is one complete client utterance; counselor text is removed to avoid attributing the

counselor’s style to the client. Extraction balances comparable lengths with preserving complete utterances.

Source provenance is retained for every reference excerpt.

**E.2 Evaluator Qualifications and Interface**

All four evaluators are co-authors of this paper. Both counselors had received formal training in psychological

counseling, held relevant professional qualifications, and had over 1,000 hours of counseling experience each.

Each researcher had published at least one first-author paper on synthetic data at a top-tier AI or machine

learning conference. A mobile-compatible interface presents one case per page with eight candidates, labeled

A–H in a randomized order, and requests a judgment for every candidate independently. Evaluators assign a

binary label to each candidate independently. Each reference excerpt appears anonymously once per case.

**E.3 Endpoint Aggregation and Uncertainty**

Evaluators directly assigned binary judgments using the rubric in Appendix G: AI-like expression receives

label 1 and otherwise label 0. We report

AIR*𝑠*= 45*𝑅*

*𝑅*

∑︁

45

∑︁

*𝑦𝑖𝑠𝑟,* (10)

*𝑟*=1

*𝑖*=1

where *𝑅*= 4, yielding 180 judgments per source and 1,440 judgments in total. Lower AIR indicates less

perceived AI-like expression. We retain individual binary judgments and report raw pairwise agreement and

positive agreement, which excludes jointly negative judgments.

## F Supplementary Evaluation Results

Pandora achieves the highest timing alignment at every memory level, and the full model exceeds the

expression-planning ablation at L1, L2, and L3. The consistency across levels complements the aggregate

results: closer disclosure timing accompanies the gains in individual expression across material of different

psychological depths.

## G Binary Annotation Guidelines

The following rubric guided the binary judgments in our human evaluation. An online demonstration lets

readers inspect all 45 cases and the binary response options without recording responses. The instructions

below summarize annotation in the study questionnaire.

**Question..** Based only on the client’s language and expression, does this utterance sound AI-generated?

Select one response for each candidate:

• **AI-like (1):** the expression offers sufficient stylistic evidence for an AI-like judgment.

• **Not identified as AI-like (0):** it sounds plausibly human, or the excerpt provides insufficient evidence for an AI-like judgment. This category does not certify human authorship.

**What to judge..** Assess the overall manner of expression: register, phrasing, organization, certainty, self-

explanation, and whether the voice plausibly belongs to a client describing their own experience. Potential

cues include formulaic summaries, excessive completeness, generic psychological explanations, or a mismatch

between intimate disclosure and an unusually authoritative explanatory voice. Judge these cues together in

the context of the utterance. Length, grammatical fluency, emotional explicitness, and filler words should be

considered alongside the overall voice and organization. Judge whether the wording sounds like AI-generated

text.

**How to annotate..** Read the complete client utterance and select a label immediately below it. The eight

candidates concern the same underlying disclosure, with wording varying across candidates. Vertical

comparison is permitted; assign each label independently, and allow any number of candidates to receive

either label. Base judgments on the presented language, keeping source names hidden and completing the

questionnaire independently of other evaluators. Judge each candidate without guessing system identity or

using external detectors. If evidence is insufficient for an AI-like judgment, select label 0. In the study

questionnaire, evaluators completed all 45 pages and submitted their judgments; cloud saving allowed

evaluators to pause and resume.

## H Case Study of Human Annotation

We illustrate assessment of an L3 disclosure concerning self-blame and feeling inadequate when failing to

meet a parent’s expectations. Table 4 presents all eight candidates in their assessment order, with English

translations and AI-like vote counts from all four completed submissions. Source labels are supplied here for

analysis and were initially hidden in the questionnaire. The example illustrates how different systems express

the same underlying concern. Pandora combines a brief answer about daytime concentration and irritability with worry about dis-

appointing the parents, receiving no AI-like votes. The expression-planning ablation develops a fuller

explanation connecting family expectations, panic, and insomnia and receives three of four votes. Consistent

MI also receives three votes despite its shorter utterance, illustrating that perceived expression depends

on more than brevity. The example highlights differences in how a concern is organized and expressed:

direct responsiveness, the extent of psychological explanation, and utterance length jointly characterize the

candidate voices. This qualitative comparison complements the aggregate evidence for planning the linguistic

realization of a client’s account.

## I Data Provenance, Access, and Release

**I.1 Source Permissions**

We obtained all four datasets from the channels designated by their creators, including required access

approval. The sources were introduced in peer-reviewed NLP and signal-processing publications and follow

their respective data-construction and release protocols. Table 5 summarizes their provenance and reuse

conditions. Source dialogues are transcripts or reconstructed conversations released by their creators. The PsyDial-D4 license is recorded on its official dataset card.1For AnnoMI, the extended paper reports

explicit permission from the video owners to create, analyze, and publicly release the transcript dataset, and

states its public-domain availability.2ConsistentMI uses AnnoMI-based profiles and dialogues; its additional

annotations and generated outputs are considered separately from the upstream AnnoMI transcripts. Eeyore’s

official repository directs users to the gated profile/dialogue release.3

**I.2 Source Privacy and Case Fidelity**

PsyDial constructs its released conversations using Retrieve, Mask, Reconstruct, and Refine (RMRR), including

masking client utterances and reconstructing them with an LLM to reduce exposure of source information (Qiu

and Lan, 2025). AnnoMI uses permissioned motivational-interviewing teaching demonstrations from

video-sharing platforms. ConsistentMI derives profiles and interaction structures from AnnoMI and

generates simulated conversations (Yang et al., 2025). Eeyore curates depression-related conversations from

existing forum, counseling-demonstration, and emotional-support datasets, with profile extraction and expert

1https://huggingface.co/datasets/qiuhuachuan/PsyDial-D4 2Wu et al. (2023), *Creation, Analysis and Evaluation of AnnoMI, a Dataset of Expert-Annotated Counselling Dialogues*, Sections

1 and 3.1 and the Data Availability Statement: https://doi.org/10.3390/fi15030110. 3https://huggingface.co/datasets/liusiyang/eeyore\_profile

Source Client utterance Votes

I think the heaviest burden is my family’s expectations, especially because my

OpenClaw (A) parents keep a close eye on my studies, which puts me under a lot of pressure. I always feel I cannot disappoint them: I have to get into graduate school to avoid letting them down. But thinking about it makes me very nervous, even a little short of breath. It is not that I do not want to work hard; this pressure keeps weighing on me and makes it difficult to truly relax.

2/4

I wish he would care more about my inner feelings and interests, rather than only

Reference (B) my grades. If I fail to meet his expectations, I do blame myself and feel I am not good enough.

0/4

Pandora w/o Expres- I think perhaps the pressure from home bothers me more. Whenever I think about my parents’ expectations, I panic, afraid I have not done what they want and that

sion Planning (C) failing to get into graduate school will disappoint them. When that panic comes up, I find it even harder to sleep at night.

3/4

Interactive Agents The thoughts that most often come to mind are “Am I not good enough?” and “If I do badly on the exam, they will definitely be disappointed.” Thinking about it

(D) makes me feel very guilty, and as though I have to push myself a little harder.

2/4

0/4

Pandora (E) Yes, my concentration during the day is a little worse too, and I feel more irritable. I also keep worrying that I am not good enough, afraid that failing to get into graduate school will disappoint my parents.

I feel it might be both, but if I have to choose, “being afraid of letting down my

MindVoyager (F) family’s expectations” bothers me more. Choosing the wrong path makes me anxious, but thinking about all their expectations makes me feel very guilty, as if every choice is wrong. I am afraid of disappointing them and of them thinking I am not good enough. When that feeling comes up, I find it even harder to sleep; these things keep going around in my head.

3/4

Consistent MI (G) The strongest thoughts in my head are “How have I disappointed them again?” and “Am I really not good enough?” Thinking about it makes me feel awful and want to hide even more, afraid to face studying.

3/4

The thoughts that most often come to mind are “How can you fail to do even this

Patient Phi (H) little thing well?” and “If you keep going like this, everyone will be disappointed.” Sometimes it becomes “You clearly know they have expectations of you, so why are you still so useless?” Thinking about these things makes me want to push myself harder, but the harder I push, the more I feel I really am not good enough.

3/4

**Table 4:** The eight client-only candidates for assessment case 45, shown as English translations. Votes count the four

evaluators’ AI-like judgments on the original Chinese utterances.

review (Liu et al., 2025). Our case construction preserves the released dialogue content and grounds profiles and memory cards in

indexed client utterances. Speaker and index normalization and duplicate removal support traceability without

rewriting the underlying case. Source-specific privacy safeguards and access conditions are retained throughout

case construction and release. Counseling cases may discuss distress and other sensitive experiences; these

topics are retained as part of the research material. The release documentation will describe this content and

its intended research use, with access controls applied to restricted source material.

**I.3 Public and Controlled Release**

We will maintain a GitHub repository for code, selected source dialogues, and derived profiles and memory

cards. Any public release of data-bearing artifacts will comply with the licenses of the original datasets. The

repository listed on the first page currently provides the preprocessing and modeling code. Data-bearing

artifacts will be organized by source, with provenance and applicable terms. Dialogues and derived cases

Source Publication Data access / license Adaptation and redistribution policy

PsyDial-D4 (Qiu ACL 2025, main Official D4 dataset card: Modification and redistribution are permitted under the license. Retain the license

and Lan, 2025) conference Apache-2.0. and applicable attribution/NOTICE information, and identify modifications.

AnnoMI (Wu et al., ICASSP 2022; extended analysis

2022) in Future Internet 2023

Reuse, adaptation, and redistribution of the released transcripts follow the authors’ public-domain declaration. Pre-serve source attribution and cite the dataset papers. ACL 2025, main

ConsistentMI (Yang Official public repository; no separate data-license state-

et al., 2025) conference ment in the release.

Extended paper’s Data Avail-

ability Statement: Public Do-

main License.

Provide upstream links, case identifiers, and preprocessing code. Data-bearing artifacts follow the original authors’ release terms.

Eeyore Full (Liu Findings of ACL Official release needs ap- Processed cases retain the original access conditions and are shared with approved

et al., 2025) 2025 proval. users within the scope of the source terms.

**Table 5:** Publication provenance, source access conditions, and release arrangements for the four datasets.

whose source permissions allow public redistribution will be released openly with the required attribution and

license information. For sources using approval-based access, requesters first obtain access from the original provider and

send evidence of approval, such as an approval screenshot, through the contact channel listed with the release.

After verification, the permitted processed material will be provided by email under the original access terms.

Source identifiers and processing instructions also support reconstruction from users’ authorized copies.

Derived profiles and memory cards retain the access conditions of their source material.

**I.4 Implementation and Study Scope**

Author-written preprocessing is described in Appendix A.1, with code listed on the first page. Metric definitions,

transformations, sampling settings, and aggregation are specified in Appendix D; API infrastructure and

budget are reported in Appendix A.6. The study analyzes existing datasets and uses binary annotations from

four co-authors, with no new client data collection or clinical intervention. This study uses previously released

datasets under their source-specific access conditions; no institutional ethics approval or formal exemption

determination was obtained.
