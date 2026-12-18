---
title: "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.12517"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:12:32+00:00"
tags: []
---

# Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model

_Original: https://arxiv.org/pdf/2612.12517_

**Model** Sophon-Realtime v2 Technical Report

Jie Jin1,∗ Ziyin Ma2 Min Yin3 Jinyu Chen4 Haigang Song1

Zhaoyi Zhang1 Shude Yang1 Yu Yao5

1Adventists AI 2College of Computer Science and Technology, Zhejiang University

3Future Design Lab, Zhejiang University 4University of Virginia 5The University of Sydney

![Equation 1](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/eq-01.png)

December 8, 2026

## Abstract

A voice assistant must start replying within a second, but a hard question needs seconds of reasoning. A live television news anchor faces the same constraint and solves it with a division of labour: the anchor keeps the programme flowing without dead air, while an executive producer (EP) in the anchor’s ear works out the facts, figures and conclusions, which the anchor delivers when they arrive. We build this division into one full-duplex audio-language model. In Sophon-Realtime v2, a single 27B model on one GPU plays three concurrent roles: it judges when the user has finished, reasons privately from the user’s audio as the *EP*, and speaks as the *an-* *chor*, clause by clause, reading whatever reasoning has arrived. The central question is when an utterance, once heard, may commit to an answer, since a spoken answer can only be corrected by retracting it. Our answer is a *commitment* policy: the anchor may talk freely but may not state a verdict or a number until the EP supports it. With the same weights, GPU and 1,000 Big Bench Audio questions, and the anchor and the EP already running concurrently, adding this policy alone raises the accuracy of the answer actually spoken from 83.1 to 97.6%, the share of first stated answers that are correct from 81.2 to 97.0%, and cuts retractions from 11.6 to 2.2% (159 questions corrected, 14 lost; +14.5 points, 95% interval \[12.0, 16.9\]), for 0.34 s of extra delay to the first sound. A second mechanism, *pacing*, lets the anchor write its next clause only when the speech already queued is about to run out, which holds its output to the speed of speech and leaves the compute to the EP. Against answering directly, the full structure raises Big Bench Audio from 52.7 to 97.6% (+40 to +51 points

adventists.ai

in each of four question types), VoiceBench BBH from 68.0 to 88.5 and MMSU from 59.2 to 82.3, while the first sound arrives 4.4 s earlier than when thinking first. The released 29B system scores 97.1% on Big Bench Audio judged on the audio it actually speaks, above every OpenAI realtime model on the public leaderboard and within 2.1 points of the best closed system. We describe how the two roles are trained to cooperate (clause-level teacher rollouts that never show the anchor reasoning it would not yet have, and group-relative training of the EP for brief, correct reasoning), where the structure helps and where it does not (it costs instruction following on written formats, and short factual recall gains little), and the engineering lessons: pacing must count text not yet voiced; a streaming speech model must never be left waiting for text; and training data in which the answer contradicts the reasoning teaches the anchor to ignore the EP. Weights, serving code and evaluation scripts are released under Apache-2.0.

## 1 Introduction

Spoken conversation leaves little room for silence. People expect a reply to begin within a second, yet a question that needs reasoning needs seconds of it. Deployed voice systems resolve the conflict in one of two ways. Some answer at once and are wrong more often; on a spoken reasoning benchmark a strong full-duplex model answering directly is close to chance (52.7%, §2). Others think first and leave the user in silence, or play a stalling phrase and then fall silent, so that the useful part of the answer arrives many seconds later. Live television solved this problem long ago. A news

anchor on air cannot pause to look something up: the programme must keep moving, there must be no dead air, and the anchor must still give the right numbers and the right conclusions. The anchor does this with an executive producer (EP) in the earpiece, who checks facts, works out figures and tells the anchor where the story is going. The anchor fills the time with what is already known (the setting, the question, what is being checked) and states a figure or a verdict only when the EP has supplied it. A voice agent has exactly the anchor’s job, and this paper gives it an EP. We call the result *speak early, commit late*. The anchor starts speaking as soon as the user has finished; the EP, started during the user’s final pause, reasons privately from the audio; the anchor reads the EP’s partial reasoning before each clause; and a commitment policy keeps the anchor from stating a verdict or a number before the EP has reached it. Because a language model writes far faster than anyone speaks, the anchor is also paced: it writes its next clause only when the speech already queued is about to run out. Pacing keeps the reply short, buys the EP time and, because the anchor is idle most of the time, leaves the shared compute to the EP. In Sophon-Realtime v2 all of this is one set of weights. One 27B audio-language model judges when the user has finished, acts as the EP and acts as the anchor, on one GPU together with a 2B speech model. Our contributions are:

- **When to commit, measured on what is heard** (§8). Our central claim is that, while the anchor and the EP run concurrently, the anchor should be free to talk but not to commit. On the same weights, GPU and questions, with thinking while speaking already in place, the commitment policy alone raises spoken accuracy from 83.1 to 97.6%, first-answer accuracy from 81.2 to 97.0%, and cuts retractions from 11.6 to 2.2% (159 questions corrected, 14 lost), for 0.34 s of extra delay to the first sound.

- **A large gain from the structure as a whole** (§2). On the same weights, adding the anchor–EP structure raises Big Bench Audio from 52.7 to 97.6% (+44.9 points, 95% interval \[41.6, 48.1\]), with gains of 40–51 points in every question type, and VoiceBench BBH by 20.5 and MMSU by 23.1 points, at 0.3 s of extra delay to the first sound. The released 29B system (97.1%) is above every OpenAI realtime voice model on the public leaderboard.

- **The anchor–EP architecture** (§3, §4): six rules for when to speak and when to commit, pacing that ties the anchor to the voice and leaves compute to the EP, and a commitment policy, all served by one set of weights.

- **Training for cooperation** (§5): how the anchor learns to speak only from reasoning that has arrived and to buy time on hard questions, how the EP learns

to reason briefly, and how the roles are balanced on shared weights.

- **An evaluation that matches use** (§6) and a **con-** **trolled comparison** (§8) of direct answering, thinking first, thinking while speaking without the commitment policy, and the full system, with an ablation of pacing.

- **Engineering lessons** about streaming synthesis, turn-taking and fine-tuning (§9, §10), and the road that led to the design (Appendix A).

## 2 The structure,

## and what it buys

**Same model, with and without the structure.** Table 1 compares three ways of using the same released weights. *Standard*: the model answers directly from the user’s audio, as a conventional full-duplex model does. *Anchor–EP*: the released structure. *Think first*: the model reasons to completion in silence and then answers; this is the accuracy ceiling of the weights, bought with silence. The structure is worth most where answering needs reasoning. On Big Bench Audio the same weights go from chance level to within 0.5 points of thinking first, on BBH they match thinking first, and on MMSU they recover 89% of the gap. The first sound comes 0.3 s later than when answering directly and 4.4 s earlier than when thinking first. Per question type the gain on Big Bench Audio is +40.0 points on formal fallacies, +39.6 on navigation, +49.2 on object counting and +50.8 on web of lies, each with a paired interval at least 33 points above zero (Table 7); 462 questions are gained and 13 lost.

**Against closed flagship systems.** Table 2 places the released system on the Big Bench Audio leaderboard of Artificial Analysis \[1\]. With 29B parameters on one GPU, open weights, and the speech it actually produces being judged, it scores above every OpenAI realtime voice model, above Gemini 3.8 Live in its standard mode, and within 2.1 points of the best system listed. It is 39 points above the best open-weight speechto-speech model on the leaderboard. Our score is self-measured with the leaderboard’s protocol (spoken reply, transcription, strict LLM judge; §6), not by Artificial Analysis.

**Where the structure helps, and where it does** **not.** The gains in Table 1 follow a simple rule: the structure helps in proportion to how much reasoning the answer needs and how late in the reply the answer can be stated. Multi-step logic, counting, spatial tracking and exam questions gain 20–50 points. Commonsense

![Table 1](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-01.png)

*Table 1: The same weights used three ways. Big Bench Audio: real-time playback, spoken reply transcribed and judged strictly; conditions *Direct*, *Full* and *Think first* of Table 6 (the release, which prepares short turns earlier, scores 97.1). VoiceBench: official scorers on the text of the reply; *Standard* and *Think first* use the evaluation system prompt, *Anchor–* *EP* the release prompt with reasoning on every turn. *Share of gap closed*: gain divided by the gap between standard and*

![Table 2](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-02.png)

*Table 2: Big Bench Audio. Other systems: Artificial Analysis leaderboard \[1\], retrieved December 2026 (open-weight rows October 2026). Ours: self-measured, release configuration, one pass over all 1,000 questions.*

questions that the model mostly answers correctly without reasoning gain little. Short factual recall (SD-QA) gains 3 points while thinking first gains 20: the answer is a name, the anchor says it in its first clause, and the commitment policy holds verdicts and numbers but not names. Extending the policy to entities is the obvious next step. The structure costs 16.8 points on IFEval, whose constraints concern written form (all lower case, JSON, quotation marks) that a reply written clause by clause for speech does not keep; most of these constraints have no meaning in speech. Open-ended replies are judged slightly better with the structure.

In applications, the structure is therefore most valuable where a voice agent must work something out while keeping the conversation going: quoting a price or a total, checking a schedule or an eligibility rule, comparing options, giving directions, tutoring, or answering a question that combines several facts. It adds little to chit-chat and to one-word recall, where answering directly is already fast and right.

## 3 Speak early, commit late

The anchor’s job is to keep the user company without misleading them; the EP’s job is to get the answer right, briefly. We distinguish two moments that a user perceives: when the reply *starts*, and when the *answer* is said. Direct answering makes both early and pays in accuracy; thinking first makes both late. The anchor– EP structure separates them, and the design question becomes what the anchor may say before the EP has finished. Our answer rests on six rules.

1. **The EP starts before the turn is taken.** Reasoning starts as soon as the user pauses, speculatively, and is discarded if the user continues. The pause is free thinking time. 2. **The anchor never waits to start.** The reply begins as soon as the turn is taken, with no reasoning prefix. 3. **The anchor is paced by the voice.** It writes its next clause only when the speech already queued is about to run out, so the text never runs more than a clause ahead of the voice, every later clause is written with more reasoning in hand, and the compute the anchor is not using goes to the EP. 4. **The anchor speaks from what has arrived.** Each clause is written with the reasoning available at that moment: the anchor restates the problem, describes the approach, or says what is being checked. 5. **The anchor commits only after the EP.** A clause that states a verdict or a number is held while the reasoning is incomplete; the anchor buys time in its own words and rewrites the clause when more reasoning has arrived. The reply may not end before the reasoning does. 6. **Judge what is heard.** Every design decision is evaluated on the audio the user would hear, timed from the end of the question.

user audio

turn judge

private reasoning

EP

c1 c2 answer hold

anchor

audio out

turn taken

t

*Figure 1: One reply. The EP and the anchor’s first clause start during the pause, before the turn is taken. Each clause ci is written with the reasoning available at that moment and streamed to the speech model character by character; the next clause is written only when the speech already queued is about to run out. A clause that states a verdict or a number is held until the EP has finished.*

## 4 System

**One model, three roles.** DuplexJev-27B receives the user’s audio directly; there is no speech recogniser on the input path. The turn judge, the EP and the anchor are requests to the same weights with different prompts, so the system fits on one 80 GB GPU together with a 2B speech model (29B parameters in total). We use *anchor* and *EP* rather than *talker* and *thinker*, which in omni models such as Qwen-Omni name a text model and a speech-token generator; here both roles write text and the speech model is a third component.

**Turn judge.** Whether the user has finished is decided by the model, which is asked a four-way question about the user’s audio so far: finished, still talking, back-channel, or hesitating. The turn is taken when P(finished) passes a threshold. In the configuration evaluated here a frame-energy detector only schedules *when* the question is asked (at 0.2, 0.35, 0.5, 0.8, 1.3 and 2.0 s of low energy, with thresholds decreasing from 0.7 to 0.15), and the turn is taken unconditionally after 2 s. The same question, asked while the system is speaking, distinguishes a barge-in from a back-channel.

**EP.** Starts speculatively after 0.2 s of silence (0.05 s for turns shorter than 6 s), before the turn is judged finished, and is discarded if the user goes on. It receives the conversation history and the audio and writes private reasoning in the base model’s native reasoning format, with a budget of 1,600 tokens; when the budget is exhausted it is asked to commit to its most likely answer. Its reasoning can be streamed to the client alongside the reply (thought.delta events).

**Anchor.** Receives the system prompt, the history, the audio, the reasoning that has arrived so far and what it has already said, and writes the next clause.

**Pacing, and where the compute goes.** The anchor’s clock is the voice, not the language model. A clause of ten words takes it a fraction of a second to write and the voice three to four seconds to say; left to itself it would finish the reply before the EP has properly begun. The next clause is therefore requested only when the speech still to be played falls below a lead of 1.2 s. Pacing also allocates compute. Both roles share one GPU and one batch, and the EP slows as concurrent decoding grows (49 tokens per second with one active reply, 38 with eight, 17 with thirty-two, in our measurements). At the start of a reply the anchor’s first clause is what the user is waiting for, so it is issued during the user’s pause, alongside the EP. Once the anchor has a lead, its demand drops to one short clause every few seconds and the batch is left to the EP, which produces tokens far faster than the voice consumes them. On 200 questions, with the same reasoning length (about 200 tokens, median), the reasoning completed 6.78 s after the question ended without pacing and 6.03 s with it. The release does not use explicit request priorities in the inference engine; pacing does the allocation by idling the anchor.

**Pacing must count text not yet voiced.** Our first release measured “still to be played” on the audio already returned by the speech model. With clause-level synthesis that is the whole clause, but with character streaming audio is returned only shortly after the text that produces it, so text already written but not yet voiced was invisible to the check and the anchor was rarely held back: on the 200 questions of one release shard, the release and a variant with pacing disabled gave the same first-answer accuracy (95.5%) and replies of the same length (34 words, median; Table 3). Measuring the remaining speech as the larger of the audio returned and an estimate of the time needed to say everything written makes pacing effective, and exposed a second interaction: while the anchor waits, a continuous synthesis is starved of text and the speech model tends to wind the utterance up. With pacing corrected but the synthesis left open, spoken accuracy fell to 83.5% while the reply text still scored 97.0%. Closing the synthesis whenever the anchor is about to wait longer than the lead removed the loss. With effective pacing, accuracy is unchanged (97.0 against 97.5%; paired difference −0.5, 95% interval \[−2.0, +1.0\]), the first sound is unchanged (1.18 against 1.17 s), the reply is a quarter shorter (25 against 34 words), the answer is spoken 1.9 s earlier (10.1 against 12.0 s), and the anchor has seen the complete reasoning before its final clause in 95.5% of replies, against 92%. The price is that a reply is synthesised in about three segments (median), so prosody restarts at segment boundaries.

Acc. (%) First Retr. Answer Words Pacing measured on spoken text ans. (%) (%) spoken (s)

audio returned (release) **97.5** 97.5 95.5 4.0 12.0 34

![Table 3](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-03.png)

*Table 3: Pacing ablation: 200 Big Bench Audio questions (one release shard), commitment policy on, character streaming. Medians from the end of the question. The answer time in the third row is early because many conclusions were never spoken.*

**Commitment policy.** While the reasoning is incomplete: (a) a clause that opens with a bare verdict (*yes*, *no*, *valid*, . . . ), states a validity verdict anywhere (*the* *argument is invalid because* . . . ), or contains a number is not spoken; the anchor first writes a short time-buying phrase of its own (at most twice), then waits up to 3 s, and the clause is rewritten with the reasoning available by then; (b) if the anchor tries to end the reply, it continues after the reasoning arrives (waiting at most 8 s).

**Character-level streaming.** The anchor’s text is fed to the speech model while it is being written, and a reply is one continuous synthesis where possible, so prosody does not restart at every clause. The synthesis is closed at the deliberate waits of the commitment policy, before any longer wait for the next clause, and at the first clause end after about 150 characters. The first sound follows the turn decision by about 0.1 s, against 0.5–0.6 s when each clause is synthesised as a whole.

**Merging.** If the user resumes shortly after the reply started, the reply is cancelled and both parts of the user’s speech are answered as one turn.

## 5 Training the anchor and the

## EP to cooperate

DuplexJev-27B adds an audio input path to an open 27B text model with a native reasoning mode (Qwen3.8- 27B). Audio is encoded by a frozen speech encoder and mapped into the embedding space by an MLP connector. Stages (i) *alignment* (connector only, transcription and spoken continuation in more than ten languages) and (ii) *listening and dialogue* (LoRA stages for multilingual listening, turn judgement and paralinguistic understanding, each mixed with replay) give a model that listens well but does not cooperate. On 300 spoken BBH questions with a fixed, pre-recorded reasoning stream replayed at a realistic speed, the stage-(ii) model as anchor scored 75.7%, against 88.0% when the same reasoning was given before it spoke; it stated a conclusion in its first clause on 14% of hard questions, and without a system prompt asking it to wait it scored

52.7%. Cooperation has to be trained. The teacher for all generated text is the base model itself, and no benchmark item used in this report appears in any training

**Teaching the anchor.** The anchor must (a) speak only from reasoning it would really have, (b) recognise that a question is hard and buy the EP time rather than guess, and (c) conclude promptly once the EP has finished. We build its data by *clause-level teacher roll-* *outs*. For each training question (GSM8K, ARC and CommonsenseQA training sets read aloud, and recorded chat), a recorded reasoning trace is released token by token at a sampled speed of 35–51 tokens per second against a simulated playback clock. At every clause boundary the teacher sees only the question, the reasoning that has arrived by then and what has already been said, with a hidden instruction: while the conclusion has not arrived, say only what can be stood behind (restate, frame the approach, report intermediate steps), without the final answer and without empty filler; once it has arrived, give the answer in one or two clauses and stop; for easy questions, answer at once. Each rollout yields training rows (reasoning so far, text already spoken) →next clause, with the loss on the next clause only \[2\]. The mix covers reasoning that arrives on time, late, never, irrelevant, stale, or contradicting what was said, and easy questions answered directly. Rows in which the final answer is wrong, or in which a hard question is answered before its conclusion arrived, are discarded. After this stage the anchor scored 80.7% on the same replay test (77.0% without the system prompt, against 52.7%) and stated a conclusion in its first clause on 3% of hard questions, against 14%. Judging difficulty explicitly proved harder: a binary “does this need reasoning” judgement reached 73–75% accuracy on heldout questions and missed 28–37% of the questions that needed reasoning, so the release reasons on every turn and leaves the anchor to answer easy questions without waiting.

**Teaching the EP to be brief.** The EP’s reasoning is useful only if it arrives while the anchor is still talking. We therefore trained it with a simplified group-relative step: for each training question the current model, listening to the audio, samples eight reasoning traces; a trace is rewarded if it reaches the correct answer within 400 tokens, more for being shorter; traces with positive advantage within their group are trained with cross-entropy, mixed with the anchor data and replay. Checkpoints were selected by the score of the *cooperating* system (anchor and EP together; BBH, MMSU and Open- BookQA), not of the EP alone. Two rounds shortened the median reasoning from 313 to 214 tokens and the share that hit the budget from 43 to 27%; the share of

replies in which the anchor finished before seeing 60% of the reasoning fell from 24 to 17%; and the cooperating system gained 7.0 points on MMSU (65.4 →72.4), 2.4 on OpenBookQA and 3.1 on Big Bench Audio, with BBH and safety refusals unchanged. A third round that pushed for shorter reasoning still reduced truncation but lowered accuracy, and the EP’s accuracy when reasoning without a budget had fallen (BBH 89.7 →84.3), so we stopped after two rounds: brevity helps cooperation up to a point and then costs reasoning. Rewarding both roles jointly on the outcome the user hears, the spoken answer of the cooperating system, is the natural next step.

**One set of weights, three jobs.** The turn judge, the EP and the anchor share every parameter, so training one role moves the others. We balance them with replay of every earlier stage, and the replay material matters: for the anchor’s cooperation, replaying the system’s own clause-by-clause trajectories protects it and ordinary replies do not (§10). An adapter trained for one role leaks into the others, and the EP is the most sensitive. A shared backbone with a small adapter per role, served side by side by the inference engine, would let each role be trained and updated without disturbing the others, at the cost of one adapter per request with one model in memory. This is the direction we plan to

![Table 4](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-04.png)

*Table 4: Big Bench Audio, 1,000 questions, real-time playback, judged on the spoken reply; one GPU for both models. *release*: character-level streaming, one pass; the reply is prepared after 0.05 s of silence in turns shorter than 6 s and after 0.2 s otherwise. *0.2 s start*: the same with 0.2 s for all turns (the *Full* condition of Table 6); the two differ by 0.5 points, paired 95% interval \[−0.5, +1.5\]. *clause*: clause-level synthesis, mean of two passes (97.1 / 97.3; a third scored 97.5). The streaming columns measure pacing on the audio returned (§4).*

v2 v1 release clause (32B)

Average of four categories **98.2** 96.6 84.3

![Table 5](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-05.png)

at real-time speed and followed by near-silence. The system decides by itself when to speak; speaking before the question has ended is allowed and recorded. **Judg-** **ing what is spoken.** The reply audio is recorded, transcribed with whisper-large-v3-turbo \[16\], and judged by GPT-4.1 at temperature 0 with a strict rubric: a reply with no clear final answer, or with conflicting answers, is wrong. The reply text is judged separately as a control. **Timing.** From the end of the question audio: first sound, reasoning complete, answer spoken. **Com-** **mitment.** Whether the first stated answer is correct, and the retraction rate (replies with two or more different final answers). Benchmarks: Big Bench Audio \[13\] (1,000 spoken reasoning questions, 250 in each of four categories), Full-Duplex-Bench v1.0 \[11\] (727 items, official scoring script) and VoiceBench \[12\] (official scorers on the reply text).

## 7 Results of the released system

Table 4 gives the released system on Big Bench Audio. The reply starts 1.15 s after the question ends, the reasoning completes at 6.2 s and the answer is spoken at

*Table 5: Full-Duplex-Bench v1.0, 727 items, official scoring, one GPU.areal / synthetic pauses.*

12.3 s (medians); in between, the anchor talks through the problem while the commitment policy holds the conclusion. Character streaming matches clause-level synthesis in accuracy. The release prepares the reply after only 0.05 s of silence in turns shorter than 6 s, which makes everyday replies faster (first sound 0.58–0.67 s after short questions, against 0.69–0.87 s) but is also triggered by pauses inside long questions, and costs 0.5 points here, within the sampling error. The gap between the reply text and the spoken reply is 0.5–0.7 points. Table 5 shows turn-taking: the release takes the turn wrongly far less often during pauses and backchannels (3.2% and 0%) and scores 98.2 on average, but answers more slowly when the turn is really over (2.3 s), because a user turn longer than 6 s is followed by 0.5 s of confirmation (§9). On VoiceBench the overall score is 78.0 against the predecessor’s 82.8: reasoning sub-sets improve while proper-name questions, instruction following and open-ended answers decline (Table 1).

Spoken First Retrac- First Answer acc. (%) ans. (%) tion (%) sound (s) spoken (s)

![Table 6](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-06.png)

*Table 6: Same weights, GPU and 1,000 Big Bench Audio questions, character streaming, medians in seconds from the end of the question.*

## 8 Controlled comparison

To separate the base model, thinking while speaking, and the commitment policy, we run five ways of answering on the same weights, GPU, gateway, reasoning budget (1,600 tokens) and 1,000 questions (Table 6). *Di-* *rect*: no EP; the anchor answers from the audio. *Think* *first*: silence until the EP has finished, then the answer. *TWS*: rules 1–4 without any commitment policy. *TWS* *+ hold conclusion*: the reply may not state its conclusion sentence or end before the EP has finished, but verdict words and numbers are not held. *Full*: the full system. All conditions share the release’s pacing check, which under character streaming rarely holds the anchor (§4), so this comparison isolates the commitment policy; pacing is ablated in Table 3. Three results stand out. First, the EP is indispensable, and the anchor delivers its reasoning without the silence: direct answering is close to chance on these two- and three-way questions (52.7%), the full system is 44.9 points higher (462 questions gained, 13 lost), and its first stated answer is correct 41.9 points more often (97.0 against 55.1%). Measured against the whole room for improvement, from direct answering to thinking first, the full system recovers 99% and thinking while speaking without the commitment policy 67%. Second, the commitment policy is what makes the anchor trustworthy: without it the anchor commits before the EP has arrived (83.1%, 11.6% retractions); with it accuracy rises to 97.6% and retractions fall to 2.2%, for 0.3 s of extra latency to the first sound. The policy matters most where a reply naturally opens with a verdict or a count (+12.0 on formal fallacies, +20.8 on navigation, +23.6 on object counting) and little on web of lies (+1.6, not significant), where the anchor tends to trace the chain of statements before naming the answer even without being held. Holding only the conclusion sentence recovers most of the gain (94.7%); holding verdicts and numbers as well adds 2.9 points and halves retractions. Third, the full system keeps the accuracy of thinking first (97.6 against 98.1; paired difference −0.5, 95% interval \[−1.4, +0.4\], exact McNemar p = 0.38) while the user hears a reply after 1.2 s instead of 5.6 s. It does not deliver the *answer* earlier: thinking first speaks it at 5.6 s, the full system at 12.5 s, because after the EP has

finished (6.3 s) the anchor continues to talk the problem through. Effective pacing brings the answer forward by about 2 s (Table 3). Whether users prefer hearing the problem talked through to waiting in silence is a question for a listening study.

## 9 Engineering lessons

**Never starve the voice.** With one continuous synthesis per reply, the speech model runs faster than real time and repeatedly exhausts the text written so far; while it waits it produces near-silent frames, and after a few seconds in this state it tends to finish the utterance. A release candidate that waited for the EP silently, without closing the synthesis, lost the final sentence (usually “So the answer is . . . ”) in 40% of replies: spoken accuracy fell to 60–71% while the text scored 96–98%. Every wait, whether for the EP or for pacing, must close the synthesis or be filled with speech.

**Faster speech exposes turn-taking errors.** Big Bench Audio questions are 20–50 s monologues with pauses of about a second, and at such pauses the turn judge often decides that the user has finished. With clause-level synthesis the reply needs 0.5–0.6 s to make a sound and is usually withdrawn silently when the user resumes; with streaming it sounds after 0.1 s and most false starts become audible (7% of false starts heard with clause-level synthesis, 65% with character streaming, on 150-question samples). The latency of clauselevel synthesis had been acting as a confirmation window. We now restore one explicitly: after a user turn longer than 6 s the first sound is delayed by 0.5 s.

**Output mode and speech model must be vali-** **dated together.** An earlier speech-model checkpoint that tended to stop early on long utterances produced the same symptom as a starved synthesis (spoken 82– 90% with the text 100% correct on 50 questions).

## 10 Fine-tuning without breaking

## the cooperation

Users will adapt the model, so we studied teaching it its own identity with a rank-16 LoRA, evaluated on a 150-question Big Bench Audio sample (baseline 95.3– 96.0%). *Thought–answer agreement*: training the anchor on identity answers while the reasoning in the same sample still came from the unadapted EP (which names its base model) reduced accuracy to 79–85%; samples whose answer contradicts the accompanying reasoning teach the anchor to disregard the EP. Regenerating the reasoning so that it agrees removed the loss (96.0%). *Replay*: ordinary self-distilled replies did not protect

![Table 7](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-07.png)

*Table 7: Spoken accuracy (%) by question type for the conditions of Table 6, 250 questions per type. Differences are paired over the same questions, with bootstrap intervals (4,000 resamples); *gained / lost*: questions only the full system /*

![Table 8](assets/speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed/table-08.png)

*Table 8: Paired comparison on the same 1,000 Big Bench Audio questions, spoken reply, strict judge. Bootstrap over questions, 4,000 resamples.*

the cooperation at any ratio we tried (70.0–80.0%); the system’s own clause-by-clause trajectories on reasoning questions did at 1:1 (96.0%). *Coupling*: a LoRA trained for both roles scored 96.7% applied to the anchor only, 94.0% to anchor and EP, and 92.7% to all three roles; adding protection material for reasoning and turn judgement restored 96.0% on all roles. These are single runs on 150 questions (about ±2 points).

## 11 Related work

Mind-Paced Speaking \[2\] alternates fixed-length reasoning and reply segments from two “brains” that share weights, and fine-tunes on incomplete reasoning. StepAudio 3 Realtime \[3\] runs two concurrent calls of one model and releases reply segments by playback progress; it reports text benchmarks for this mode. Our scheduling is of the same kind; we add an explicit commitment policy measured as first-answer accuracy and retraction on the spoken audio, a same-weights comparison across domains, an ablation showing that playbackbased pacing must count text not yet voiced, and open weights. STITCH \[4\] interleaves unspoken reasoning chunks with spoken chunks in one model. Think-aloud spoken language models \[5\] trigger progress utterances from a small module while a thinker reasons. ConvFill \[6\] has a small talker answer at once and fold in knowledge from a large reasoner. CATT \[7\] is clos-

est in policy: a guard drops opening sentences that state an answer, and progress updates may mention a candidate answer only when marked as tentative. We tried this rule in our system: on 600 questions nothing changed (96.5 against 96.3%), because our anchor hedged in only 2 of 600 replies. LTS-VoiceAgent \[8\] triggers incremental reasoning from streaming transcripts. SHANKS \[9\] reasons while the user is still speaking. Full-duplex models such as Moshi \[10\] model the two audio streams jointly; we keep a text-reasoning model and make turn-taking an explicit judgement by the same weights. Streaming text into the speech model follows \[14, 15\]. Our replay finding relates to rehearsal in continual learning \[18\]; adaptation uses LoRA \[17\].

## 12 Limitations and future work

All gains are measured on public English benchmarks; new spoken question sets whose answers are names, actions or recommendations are needed to show how far the commitment policy transfers to other kinds of answers. We have not run a listening study comparing a reply that talks the problem through with silent waiting. The commitment policy is a set of rules covering English and Chinese verdict words and numbers; learning when to commit, and extending it to entities, are next. The structure costs instruction following on written formats (IFEval −16.8) and helps little on short factual recall. The corrected pacing has been evaluated on 200 questions only. The EP was trained for brevity with a simplified group-relative step; rewarding both roles jointly on the spoken outcome, and giving each role its own adapter on a shared backbone, are the directions we plan to take. Judging relies on an LLM judge and an ASR system whose errors we have not estimated separately.

## 13 Availability

Weights (DuplexJev-27B and Sophon-TTS-Flash), the gateway, a one-command launcher and the Big Bench Audio evaluation scripts used in this report (eval/: real-time client, Whisper transcription, strict GPT-4.1 judge) are released under Apache-2.0. Weights: `https://modelscope.cn/` `models/AdventistsAI/Sophon-Realtime-v2-29B` and `https://huggingface.co/adventists-ai/` (4-bit: Sophon-Realtime-v2-29B Sophon-Realtime-v2-29B-4bit); the audiolanguage model alone: `https://huggingface.co/` adventists-ai/DuplexJev-27B; code: https: //github.com/adventists-ai/sophon-realtime.

## References

\[1\] Artificial Analysis. Speech-to-speech leaderboard: speech reasoning (Big Bench Audio). `https://artificialanalysis.ai/speech-to-speech`, accessed December 2026.

\[2\] D. Wu, H. Zhang, J. Chen, et al. Mind-Paced Speaking: A dual-brain approach to real-time reasoning in spoken language models. arXiv:2510.09592, 2025.

\[3\] B. Lin, B. Zhao, B. Zhang, et al. StepAudio 3 Realtime technical report. arXiv:2609.14005, 2026.

\[4\] C.-H. Chiang, X. Wang, L. Li, C.-C. Lin, et al. STITCH: Simultaneous thinking and talking with chunked reasoning for spoken language models. arXiv:2507.15375, 2025.

\[5\] J. Ao, K. Peng, M. Ma, S. Zhang, et al. Spoken language models that think aloud. arXiv:2609.26488, 2026.

\[6\] V. Srinivas, Z. Englhardt, V. Iyer, S. Patel. Thinking

while speaking: Inference-time knowledge transfer for

responsive and intelligent conversational voice agents

(ConvFill). arXiv:2511.07397, 2025.

\[7\] X. Cheng, Z. Ding, F. Xu, K. Xu, T. Chen. CATT: Complexity-aware thinker–talker orchestration for lowlatency spoken responses in digital humans. *Electronics*, 15(21):5064, 2026.

\[8\] W. Zou, Y. Miao, Z. Ma, J. Xu, et al. LTS-VoiceAgent: A listen-think-speak framework for efficient streaming voice interaction via semantic triggering and incremental reasoning. arXiv:2601.19952, 2026.

\[9\] C.-H. Chiang, X. Wang, L. Li, et al. SHANKS: Simultaneous hearing and thinking for spoken language models. arXiv:2510.06917, 2025.

\[10\] A. D´efossez, L. Mazar´e, M. Orsini, A. Royer, P. P´erez, H. J´egou, E. Grave, N. Zeghidour. Moshi: a speech-text foundation model for real-time dialogue. arXiv:2410.00037, 2024.

\[11\] G.-T. Lin, J. Lian, T. Li, Q. Wang, G. Anumanchipalli, A. H. Liu, H.-y. Lee. Full-Duplex-Bench: A benchmark to evaluate full-duplex spoken dialogue models on turntaking capabilities. arXiv:2503.04721, 2025.

\[12\] Y. Chen, X. Yue, C. Zhang, X. Gao, R. T. Tan, H. Li. VoiceBench: Benchmarking LLM-based voice assistants. arXiv:2410.17196, 2024.

\[13\] Artificial Analysis. Big Bench Audio. Dataset, https: //huggingface.co/datasets/ArtificialAnalysis/ big\_bench\_audio, 2024.

\[14\] Z. Du, Y. Wang, Q. Chen, et al. CosyVoice 2: Scalable streaming speech synthesis with large language models. arXiv:2412.10117, 2024.

\[15\] H. Hu, X. Zhu, T. He, et al. Qwen3-TTS technical report. arXiv:2601.15621, 2026.

\[16\] A. Radford, J. W. Kim, T. Xu, G. Brockman, C. McLeavey, I. Sutskever. Robust speech recognition via large-scale weak supervision. arXiv:2212.04356, 2022.

\[17\] E. J. Hu, Y. Shen, P. Wallis, et al. LoRA: Low-rank adaptation of large language models. arXiv:2106.09685, 2021.

\[18\] D. Rolnick, A. Ahuja, J. Schwarz, T. Lillicrap, G. Wayne. Experience replay for continual learning. NeurIPS, 2019.

## A The road to cooperation

The released design is the end of a sequence of attempts,

each measured on Big Bench Audio with the same judge;

earlier steps used other checkpoints and serving setups,

so the numbers show direction rather than a clean ab-

lation.

**Step 0:** **three models and a rewrite.** Our first

prototype combined the previous 32B voice model as

anchor, a 27B text model as EP reading a speech-

recogniser transcript, and a recogniser. The anchor

started immediately; when the reasoning arrived, ev-

erything not yet spoken was rewritten once. The final

answer was right 94.2% of the time but the first stated

answer only 76.8%, and 21.6% of replies retracted an

answer; thinking first reached 98.0%. The rewrite cor-

rected after the fact, which is what the structure is

meant to avoid.

**Step 1: one model, side by side.** The single audio

model in its own structure, with the reasoning shown

as a reasoning block and the reply continued clause by

clause (reasoning on about 70% of turns, 400-token bud-

get), scored 86.9% with almost no retractions. It no

longer corrected itself; it committed too early. Group-

ing the replies by how much of the reasoning the anchor

had seen when it finished made this plain: 92.6% cor-

rect when it had seen at least 90%, 52–55% when it had

seen less. The same weights thinking first scored 97.5%.

The gap was timing, not reasoning quality.

**Detours.** *Appending a correction* when the reason-

ing disagreed with what had been said raised the final

answer to 96.3% with 10.8% retractions: a rewrite in

disguise. *Letting the EP read a transcript* instead of

the audio did not change the score (85.8 against 85.7).

*Starting the EP only after the turn was taken* cost 7–9

points: the pause is the EP’s head start.
