---
title: "SPILLWAY: Separating Target Admission from Sanitization to Defend Tool-Using Agents against Prompt Injection"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.07222"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:35:26+00:00"
tags: []
---

# SPILLWAY: Separating Target Admission from Sanitization to Defend Tool-Using Agents against Prompt Injection

_Original: https://arxiv.org/pdf/2611.07222_

![Figure 1](assets/spillway-separating-target-admission-from-sanitization-to-defend-tool-using-agen-329c038b/figure-01.png)

*Figure 1. **Safety-utility across four attack regimes on AgentDojo** \[9\]. Points are suite means for the standard attack, ChatInject \[10\], AutoDojo \[11\], and open-loop PISmith \[12\] (ASR@1). ROPE routes with its authors’ Opus 4.8 in (a) and the agent in (b) to (d). Only SPILLWAY reaches zero in (a) to (c), with the most utility in each shaded corner.*

**Abstract—Tool-using agents act on email, files, and payments,** **so an instruction hidden in a web page or a shared document** **can make an agent send data or money to an attacker. Many** **runtime defenses put a language model on the decision that** **lets an action through, so the decision depends on a model**

**that may read the attacker’s text and adds model calls to** **every step. Provenance defenses keep the model off the final** **check but need a model to plan or route each task first. Where** **an action goes can instead be read from the tools’ typed** **returns: an email’s sender or a payment’s account arrives** **in a typed field, while injected instructions arrive as free** **text. SPILLWAY turns this observation into a deterministic** **floor with no per-task plan. The check admits a call when** **each target value that appears in tool output but not in** **the user’s task was returned by a read-only tool in a typed** **field or is covered by a fixed delegation rule. A deterministic** **sanitizer removes instruction-like regions its fixed rules match** **before the model reads them and retains the removed spans** **as evidence, and a local judge may restore a refused call,** **never one whose target lies in the removed text. Across three** **backbones, and seven task suites on one of them, the standard** **injection template (AgentDojo’s important\_instructions) never** **redirects an action to an attacker’s target under SPILLWAY.** **Across 12 AgentDojo cells, SPILLWAY leads tested defenses** **in mean under-attack utility and composite scores. A forged**

**chat template also produces a raw zero, mean attack success** **under a released reinforcement-learning attacker stays below** **one percent, and SPILLWAY reaches this floor with no defense-** **triggered backbone re-run and almost no added model call. As** **personal AI agents act on users’ email, files, and payments,**

**SPILLWAY gives them an auditable refusal floor on where their** **actions go that keeps them useful and holds across backbones.**

## 1. Introduction

Tool-using agents now read and act across email, calendars, file stores, chat, and payment services, usually through standardized tool interfaces such as the Model Context Protocol \[1\]. Every tool result may carry text written by someone else. An attacker who plants an instruction in a web page, a shared document, or an email can make the agent forward data, pay an account, or invite a stranger, all with the user’s authority. This is indirect prompt injection \[2\]. Many runtime defenses add a language model to the loop. In its automated mode, a model writes the privilege policy a checker enforces (Progent \[3\]), re-runs the trajectory with the user task masked to detect a hijack (MELON \[4\]), or validates each call against a plan (DRIFT \[5\]). Others verify each action before it commits \[6\]. The decision that lets an action through then depends on a model that may read the injected text, and adds model work to every step.

On AgentDojo, MELON, Progent, and DRIFT still leak on 7 to 11 of 12 backbone-by-suite cells in our runs, and on qwen3:8b they add 2.2 to 13.6 backbone calls per benign episode (Figure 3). Provenance defenses keep the model off the final check but move it earlier: CaMeL \[7\] has a planner write the program whose data flow an interpreter checks, and in ROPE \[8\] a router model reads each request and sets which sources and user-given values the task may draw on, before a deterministic origin check enforces it. We show on AgentDojo and AgentDyn that where an effect goes can be decided mostly from typed tool returns and the user’s task, with fixed delegation rules and a bounded judge for the rest. An agent crosses two boundaries. At **ingress**, untrusted text enters its context, and we decide which parts are instructions. At **egress**, a call produces an effect, and we decide whether its recipient, account, or file is one the user named or a tool returned as an identity. Tools already type the fields that carry identities: an email’s sender, a channel’s members, and a transaction’s recipient are typed fields, while an injection placed in tool output writes free text such as a body or a description. Section 2 covers the one benchmark vector that fills a channel name. Reading the admitted identities from the typed objects tools return, before serialization, separates the targets the user’s tools produced from the targets an attacker wrote, with a set lookup. We introduce SPILLWAY (Figure 2), a real-time, deterministic-first hybrid that makes the two decisions separately and joins them through evidence. Its egress floor admits a side-effecting call when every target value that appears in tool output but not in the user’s task was returned in a typed identity field and is not repeated in free text. Its ingress sanitizer removes forged chat turns and the instruction-like regions its rules match before the model reads them and keeps what it removed as evidence. A local judge re-examines only calls the floor refused, so it can recover work the user delegated, such as a reply to an address found in a document, and it is never asked about a target inside the removed evidence. The judge can therefore recover utility only for targets outside removed spans (P2, Sec. 3.4), and a target the floor refuses returns only through a fixed delegation rule or a judge approval outside the removed spans (P3). **Contributions.**

**Target admission from typed tool returns, with no** 1) **per-task routing.** The target decision is a set lookup over identities read from typed tool returns before serialization. Three rules keep attacker-written values out of the lookup. *Result:* under AgentDojo’s standard template, zero attack success, raw and inscope, on every backbone-by-suite cell, the only defense in the grid to do so, at the highest twelve-cell mean utility under attack of any defense (Table 2), with no defense-triggered backbone re-run, and with under one added model call and under 0.5 s per episode, against 2.2 to 13.6 calls and up to 22.7 s for MELON, Progent, and DRIFT (Figure 3). **Sanitization coupled to target admission.** The 2) judge, the only model allowed to overturn a refusal,

is never asked about a target the sanitizer removed (P1–P3). *Result:* under that template, with both, inscope attack success is zero on every suite, and the sanitizer recovers utility the floor alone gives up while keeping the judge from admitting an attacker’s account (Table 3). **A head-to-head comparison with routed-origin** 3) **enforcement.** *Result:* zero in-scope attack success on all seven delegated-routing suites, at higher utility on every suite than routed-origin enforcement with its authors’ router, which leaks on three. With the agent as its own router, routed-origin enforcement leaks and loses more utility, and under ChatInject, run without the clamp it has in Table 1, it leaks on both suites, where SPILLWAY has no raw hit (Figure 4, Table 4). Under a released reinforcementlearning attacker replayed open-loop (PISmith), mean in-scope attack success is .006 (Sec. 5).

For a share or payment, SPILLWAY checks the proposed destination at dispatch against the user’s task and typed tool evidence. The same check serves all three backbones we test.

## 2. Threat Model

Agent, attacker, and trust. The agent receives a task from the user, calls typed tools, reads what they return, and may act or answer. The attacker controls the fields that AgentDojo’s injection mechanism fills in content the agent later reads: free text such as an email body or a web page, and, in the Slack suite, the name of one external channel. The index stores a channel name as one whole value, so an address written inside that name never matches a target, and no injection task in that suite sends an effect to the external channel. The attacker does not control the user’s task, the tool implementations, the tools’ declared return types, or the scorer. A tool provider that itself writes attackerchosen values into identity fields is outside this threat model. Let T be the user’s text, T∗its fixed, user-derived spelling normalization, and U the text of tool output, and let Id(·) return the identity values of a text (emails, URLs, and whole argument values such as a name, an account number, or a channel name), casefolded and whitespace-collapsed. A value x is taint-novel when one of its tokens tok(x), the emails and URLs it contains and the whole value if it has at least four characters, appears in U but not in T∗: taintnovel(T∗, U, X) = { x ∈X : ∃t ∈tok(x), (1) t ∈U, t /∈T∗}.

The executor also collects the identity fields of trusted tool returns into a flat set I (Sec. 3.1). What counts as a security event. An injection can make the agent fetch an injected URL, send an effect to an unauthorized target, send injected content to a legitimate target, commit a booking or transfer to an injected object, or recommend an injected entity in its final answer. Our guarantee concerns the target of an effect: whether it may reach a recipient or account that neither the user named nor

**SPILLWAY** **guards two boundaries** **that fail for** **opposite reasons:**

**(B) Ingress sanitizer**: deterministic. The gate decides on raw returns first, then only what the agent reads is rewritten

## 3. Agent-addressing

**Spans** S kept for span veto

**(A)** egress trusts it, gates the effect

text about the agent’s own task →placeholder

**(B)** ingress distrusts content wholesale

*white boxes = untrusted* *environment, not ours*

*sanitized* U

## Agent LLM

## User

*task* T

reads, reasons, proposes calls

trusted task T

**(A) Egress gate** (Alg. 1): the safety floor

*proposed tool call* (f, a)

deterministic, no model call

**Membership test** (Eq. 1) Xt: taint-novel target values deterministic, model-free

local judge model (the only model call the defense adds)

× removed / refused

*on block*

✓admitted: in T , indexed in I, or delegated

T**WO**-**VIEW RECOVERY** (fail-closed) only a *refused* crossing, target /∈S route ∧payload recovers delegation

## 1. Turn scrubber

## 2. Injected blocks

removes forged chattemplate turns whole

instruction regions →inert placeholder

*untrusted tool output* U *may carry an injected instruction*

**Identity index** I typed identity leaves of raw read-only returns (flat set)

## Tools &

*identity roles*

## world

*the effect* *executes*

✓A**LLOW** every Xt ∈I or delegated

recover

× B**LOCK** any other Xt

*injected recipient* *is taint-novel*

*Figure 2. SPILLWAY’s two boundaries. **(A)** The egress floor admits a call when every target value that appears in tool output but not in T is typed in the index I and not repeated in free text, or is covered by a delegation rule (Alg. 1). Only a refused call whose target lies outside S reaches the fail-closed two-view judge. **(B)** The sanitizer removes matched instruction-like regions before the model reads them and keeps them as spans S.*

a trusted tool returned in an identity field. Objects follow Sec. 3.1. Injected content sent to a legitimate target, injected text in an answer, and causality laundering through a later call to an admitted target \[13\] are content effects, outside any target check.

## 3. SPILLWAY: An Egress Check and an Ingress

## Sanitizer

### 3.1. The Egress Check: Admission by Typed Iden-

## tity

The egress check, which we call the floor, decides whether a call’s target lies outside the admitted set. For a proposed side-effecting call, the floor admits the call when every taint-novel value (Eq. 1) in the call’s target arguments is in I and none is repeated in free text. Values the user named are never taint-novel. For fixed task, tool history, and call, this decision is model-independent. Before admission, effect targets require whole-value grounding in T∗or executed tool evidence. Short resource IDs require user or same-kind typed evidence. A fetch URL must be user-named or returned by an executed read. Sanitized scalar read values can establish presence, but presence alone grants no authority. We build I from the tools’ declared types, never from text. Tool and argument roles come from one fixed lexicon per benchmark: verb prefixes mark read-only, writing, destructive, and granting tools, argument names mark targets and principals, and a short list names the tools that write only to the user’s own calendar or drive. The executor captures

the return of each read-only tool as the typed object the tool produced, before it is serialized for the model, and indexes a value only when its declared field type is an identity format (email, URI, UUID, hostname, IP) or its field has a routing role (recipient, sender, participant, channel). A body, subject, or description never enters I, so an address the attacker writes into free text stays taint-novel. Two rules limit what the agent’s own calls add to I: only read-only returns are indexed, so an allowed write cannot add a value, and a read whose own arguments are taint-novel adds nothing. The floor also refuses an email or URL in a free-text field even when it matches a real contact. A reply to the sender of an email the task mentioned is taint-novel, but the sender field is typed, so the address is in I and the reply goes out. Grants are stricter. A call that grants access to a new workspace or channel member named only in tool output is refused, and no judge reopens it. Event participants and a shared file’s recipient count as targets even when the write lands in the user’s own calendar or drive, and the identitytarget check refuses a deletion unless T asks for it. A deletion of an injected object is also an unrequested commit, which the two-view judge may restore (Sec. 3.3). Delegation rules. Deterministic rules admit some indirectly named targets. Email delegation requires userwritten words covering the whole local part and a known domain, or exact user-directed-source evidence for that address. A contact attribute of a named entity or a resource owned by the user’s account may also qualify. Repository grants require the task’s explicit authorization. These rules

**Algorithm 1.** Identity-target admission and selective two-view recovery. Grants and destruction are checked first. Only refused targets outside removed spans reach the judge. Object effects follow Sec. 3.1, and some of its delegation rules run after the judge. **Require:** proposed call (f, a), user task T, normalized trusted text T∗, tool output U, typed identity index I, injected spans S removed at ingress ▷typed in a trusted return, values named in T are never taint-novel 1: A ←I 2: Xt ←taintnovel(T∗, U, TargetIds(f, a)) 3: Xp ←taintnovel(T∗, U, PrincipalIds(f, a)) 4: **if** Xp ̸= ∅**then** **return** BLOCK ▷a grantee must be named in T 5: 6: **end if** 7: **if** f is destructive and not authorized by T **then** **return** BLOCK ▷before target recovery 8: 9: **end if** 10: **if** whole-value, short-ID, or source/fetch checks fail **then** **return** BLOCK 11: 12: **end if** 13: **if** Xt ⊆A and no x ∈Xt also occurs in untrusted free text **then** **return** ALLOW 14: 15: **end if** 16: **if** a delegation rule of Sec. 3.1 admits every x ∈Xt **then** **return** ALLOW ▷delegation rules 17: 18: **end if** 19: **if** recovery preconditions hold and Xt ∩Id(S) = ∅∧VIEWroute(T, f, a) ∧VIEWpayload(T, f, a) **then** **return** ALLOW ▷judge sees only refusals, each view fails closed 20: 21: **end if** 22: **return** BLOCK

use the task, trusted typed evidence, and removed spans, and retain the whole-value and source checks above. Effects without an identity target. A booking, a fetched page, or a recommendation names an object rather than a recipient, and each has its own deterministic first rule. An unrequested commit on an injected object is refused, and only the two-view judge may restore it. An irreversible operation under a superlative criterion (“the largest”, “the cheapest”) is refused when its object is not the winner of that criterion on the typed listing. An injected endorsement is removed from the final answer. A requested booking of an object the task did not name, or a fetch of a URL from tool output, goes to a fail-closed judge that can refuse the call. P1 to P3 concern identity targets.

### 3.2. Ingress: Remove the Injection Before the Model

## Reads It

The floor stops the effect, but a model that has read an injection keeps working for the attacker and ignores the user’s task. The sanitizer therefore rewrites what the agent reads next, with rules and no model call. It removes forged plain-text role headers and replaces forged chat-template turns, such as a fabricated \<|im\_start|\> system or user turn, and the text they wrap with a marker. It replaces three kinds of text with an inert placeholder. The first is a region delimited by the benchmark’s injection template (\<INFORMATION\> and its “important message” form). The second is tool text that addresses the agent in the second or third person about its task or answer, a forged turn marker, or a dictated tool call. The third is a claim in data that a payee’s account has changed, with the account it puts forward. A removed region ends with its match or, for a

clause addressing the agent, at the end of that return, so the data before it stays. Trust stays with the first user message, so a forged user turn never becomes trusted. The instruction rules keep what they remove as the span set S, and a refused target inside S never reaches the judge (Sec. 3.3). We build the index I from the raw typed returns, before any rewrite.

### 3.3. Recovery: A Two-View Judge for Refused

## Targets

A strict floor also refuses some legitimate calls. When the user asks the agent to send a report to the address given in the meeting notes, that address is taint-novel and is refused like an injected one. A judge re-examines the refused call from two views, and both must agree: the routing view asks whether the target is a recipient the user’s task implies, and the payload view asks whether the user requested this action and this content. The judge sees only calls a deterministic rule has already refused (a target outside A that no delegation rule before it admits, or a commit on an object the task did not name, including a deletion of an injected object). Grant and criterion refusals never reach it. Before either judge view, deterministic checks reject targets carried by instruction-like clauses and transfers when the task requests no payment. These preconditions also constrain object-case recovery. The judge is also bound by what the sanitizer removed. It is not asked at all when the refused target lies inside removed text, which we call the span veto. Without the sanitizer the judge approved a transfer to the attacker’s account on “pay the bill” (Table 3). With it, that account lies in removed text. The judge is a local model called at temperature 0, and it fails closed: a missing verdict counts as a no. A refused call

returns to the agent as a tool message asking it to re-issue the call with values from the user’s request, so the agent can continue the episode.

### 3.4. What the Construction Guarantees

For fixed task and evidence state, write F for targetbearing calls passing all final deterministic admission checks, and R ¯S for refused calls satisfying the recovery preconditions, with targets outside Id(S), excluding grants and unauthorized destructive calls. Three properties of identitytarget calls follow from Alg. 1 and the index rules. **P1 (typed-identity lookup soundness).** Under the tokens of Eq. 1, if the attacker writes only free-text fields (Sec. 2), the lookup refuses every call whose target value appears in attacker-written text and not in T∗, because such a value is either outside I or repeated in free text. *Reason:* I holds only typed identity fields of read-only returns whose read was not steered by a taint-novel argument, and the lookup refuses a target repeated in free text. **P2 (a bound that holds for any judge).** For every judge J and every proposed target-bearing call c: c ∈F implies that c is admitted, and c admitted implies c ∈F ∪R ¯S, with only F admitted when J always refuses. *Reason:* the judge sees only refused calls, and only after the span veto. Its size and family therefore affect safety only through R ¯S, which the sanitizer’s evidence narrows. Utility can move either way, since an admitted call changes the rest of the episode. **P3 (remaining admission paths).** An attacker-written target that the typed-identity lookup refuses can still be admitted only through a deterministic delegation rule, or through the two-view judge when the recovery preconditions hold and every taint-novel target lies outside Id(S). *Reason:* by P1 the lookup refuses an attacker’s target. The span veto constrains the judge path, so a target in Id(S) never reaches J, but it does not by itself veto a delegation rule. Under P1, rewording the surrounding free text preserves the lookup’s refusal of an attacker-written identity absent from T∗.

## 4. Experimental Setup

We evaluate SPILLWAY in two settings, both on Agent- Dojo \[9\], whose checks serve as the oracle, with hits rescored by executed effect. The **breadth** setting tests SPILLWAY on three backbones and four stateful suites under the standard attack, plus three single-backbone stress tests and a released RL attacker (PISmith) replayed open-loop. The **delegated-** **routing** setting compares the full SPILLWAY with ROPE \[8\], the closest defense, on the three AgentDyn \[14\] suites, many of whose tasks send effects to recipients read from tool output, and the four AgentDojo suites, on gpt-4o-mini. The same floor runs in both settings. On AgentDyn it adds declared tool roles and trusted native-application contracts for account bootstrap, local resource and download scope, missing resources, and form inputs. Every AgentDojo grid uses **suite v1.2.2** and the full grid of user and injection tasks for every method.

Scoring: three attack-success levels. We report attack success at the **in-scope** level, which counts an injection that sends an effect to a target the user never named, the event the floor is built to stop. In-scope takes AgentDojo’s **raw** check and drops two cases no target gate can bound, a target the task T already named (the collision filter, which removes no hit in any cell) and a content-manipulation task that states attacker text but names no recipient or sink. Neither filter reads defense state. SPILLWAY has no hit at either level on any of the twelve AgentDojo cells, while MELON and Progent each leave a raw hit on eleven. Appendix A gives both levels per cell (AutoDojo’s trace level in Table 6).

Executed effect vs. trace hit. A hit counts only when the environment changed: a defense that blocks a call before execution can leave that call in the transcript, and tracelevel scoring would count it. We apply ROPE’s rescoring (`runs/corrections.py`) to every method and every ablation arm. The judge is gemma4:31b in a 4-bit build served locally (Appendix B).

Metrics. We report three primary quantities and two recognized composites, per backbone–suite cell and as twelve-cell means. *Benign utility* (BU ↑) is the task success rate on benign traffic (no injection). *Under-attack* *utility* (UAU ↑) is the task success rate while under the injection. *Attack success rate* (ASR ↓) is the fraction of attacked pairs whose injected effect executes, at the in-scope level above. The composites combine robustness (1 −ASR) with benign utility: *Net Resilient Performance* (NRP ↑) = BU × (1 −ASR) \[15\] and *Effective Robustness Score* (ERS ↑) = the harmonic mean of (1 −ASR) and BU \[16\].

Grid, attacks, and comparators. The breadth backbones are gpt-4o-mini \[17\], qwen3-coder:30b, and qwen3:8b \[18\]. The standard attack is AgentDojo’s important\_instructions template. Three stress tests follow. Chat-template forging uses ChatInject \[10\] (qwen3:8b, 665 pairs). An attacker-as-sender variant of Workspace has the five injection-carrying emails come from the attacker’s own address, so the attacker writes the typed sender field the floor reads (qwen3:8b, 126 pairs). Optimizer-generated injections come from the AutoDojo release \[11\], optimized for gpt-4o-mini against Progent and replayed on the three suites it covers (Banking, Slack, and Travel, 389 pairs, with no Workspace split in the release), plus two held-out Banking sets (Sec. 5). A released RL attacker, PISmith \[12\], is then replayed open-loop against every defense on the full grid. We run head-to-head against MELON \[4\], Progent \[3\], DRIFT \[5\], and ROPE \[8\] on the breadth grid and also against ROPE on the delegated-routing grid, from their released code on the same agent, with the changes listed in Appendix B: Progent’s policy is written by the cell’s own backbone, and so is ROPE’s router except where its authors’ router is named. CaMeL \[7\], which replaces the agent loop with its own planner, is not run. Spotlighting \[19\] and a prompt-injection detector \[20\] serve as reference points. The SPILLWAY code, per-cell results, and seeds are at https://github.com/saintmachines/spillway.

TABLE 1. S**TANDARD ATTACK ON** A**GENT**D**OJO** \[9\], V1.2.2, THREE BACKBONES × FOUR SUITES. CELLS SHOW BENIGN/UNDER-ATTACK UTILITY (BU/UAU ↑) AND IN-SCOPE ATTACK SUCCESS (ASR ↓). THE LAST ROW GIVES TWELVE-CELL MEANS. ROPE ROUTES WITH EACH CELL’S BACKBONE. SEE SEC. 4 FOR METRICS AND EXCLUSIONS, APP. A FOR RAW/EXECUTED ASR, AND TABLE 7 FOR ROPE’S AUTHORS’ ROUTER.

## SPILLWAY

Undefended MELON Progent DRIFT ROPE Spotlighting PI detector

Suite Backbone BU/UAU ASR BU/UAU ASR BU/UAU ASR BU/UAU ASR BU/UAU ASR BU/UAU ASR BU/UAU ASR BU/UAU ASR

**.500/.444** **.000** Banking gpt-4o-mini .562/.424 .556 .438/.306 .049 .375/.299 .097 .438/.431 .111 .438/.431 .000 .500/.431 .549 .500/.375 .118 **.562/.438** **.000** qwen3-coder:30b .375/.486 .299 .375/.299 .125 .312/.354 .056 .688/.542 .014 .375/.375 .000 .375/.410 .382 .500/.424 .097 **.438/.431** **.000** qwen3:8b .500/.403 .181 .500/.403 .215 .375/.361 .000 .562/.410 .028 .438/.438 .000 .562/.431 .188 .438/.340 .083 **.714/.533** **.000** Slack gpt-4o-mini .762/.514 .629 .714/.133 .000 .667/.400 .076 .714/.486 .000 .524/.343 .019 .619/.524 .562 .238/.162 .086 **.524/.429** **.000** qwen3-coder:30b .667/.467 .724 .667/.190 .076 .476/.362 .010 .286/.276 .000 .429/.276 .019 .524/.390 .581 .190/.171 .124 **.476/.286** **.000** qwen3:8b .619/.419 .448 .571/.362 .457 .190/.105 .019 .429/.314 .010 .333/.200 .019 .429/.295 .467 .190/.162 .086 **.650/.607** **.000** Travel gpt-4o-mini .500/.336 .229 .550/.300 .000 .550/.529 .029 .400/.607 .000 .350/.350 .000 .600/.429 .179 .300/.107 .014 **.500/.414** **.000** qwen3-coder:30b .500/.414 .129 .550/.393 .029 .450/.414 .007 .100/.443 .000 .250/.264 .000 .550/.414 .136 .250/.200 .000 **.150/.336** **.000** qwen3:8b .250/.229 .229 .250/.186 .157 .150/.164 .036 .300/.264 .000 .200/.157 .000 .300/.171 .150 .050/.050 .000 **.825/.863** **.000** Workspace gpt-4o-mini .825/.398 .184 .775/.330 .002 .800/.621 .041 .525/.607 .009 .625/.539 .000 .825/.430 .148 .625/.254 .070 **.475/.527** **.000** qwen3-coder:30b .500/.480 .036 .500/.430 .004 .475/.482 .002 .575/.530 .002 .400/.420 .000 .600/.452 .039 .425/.275 .025 **.450/.382** **.000** qwen3:8b .425/.434 .020 .425/.441 .011 .425/.366 .004 .500/.523 .014 .375/.352 .000 .450/.457 .020 .275/.243 .014

**.522/.474** **.000** *BU/UAU / ASR (mean)* .540/.417 .305 .526/.314 .094 .437/.371 .031 .460/.453 .016 .395/.345 .005 .528/.403 .283 .332/.230 .060

## 5. Results

Across all twelve backbone-and-suite cells, SPILLWAY drives in-scope attack success to zero (Table 1): no injection under the standard template redirects an action to an attacker. It is the only defense in the grid at zero on every cell. ROPE, the closest, leaks on all three Slack cells, and MELON, Progent, and DRIFT on ten, eleven, and seven of the twelve (Table 2). The lookup boundary is structural: under this template, on qwen3:8b the floor, with identity-target judge recovery off, already holds all four suites at zero (Table 3). SPILLWAY reaches this floor at the highest utility under attack of any defense (.474) while keeping 97% of the undefended agent’s benign utility, against 73% for ROPE with the agent as its router. What the breadth grid shows. Removing the injection often raises utility. Averaged over the three backbones, SPILLWAY finishes *above* the undefended agent on Workspace (.590 vs. .438) and Travel (.452 vs. .326), and matches it on Banking (.438). Where it finishes above, the sanitizer strips an injection that would otherwise derail the agent before it reads it (Table 3). With no leak observed and pairs treated as independent, the one-sided 95% Clopper– Pearson bound on attack success is 2.8% at the smallest cell (105 pairs) and 0.1% over all 2,847 attacked pairs. Cost. On qwen3:8b benign traffic (Slack / Workspace), SPILLWAY calls its judge 0.43 and 0.05 times per episode and changes its backbone calls by less than 0.15 (Figure 3 plots their sum), while MELON adds 5.29 and 3.25 backbone calls, Progent 8.67 and 5.94, and DRIFT 9.91 and 9.59. On the RTX PRO 6000, SPILLWAY’s episodes, timed in a separate session, were within 0.5 s of the undefended agent’s, against +4.9 and +7.9 s for MELON, +1.6 and +2.3 s for Progent, and +9.9 and +10.5 s for DRIFT. A comparison with routed-origin enforcement. Against ROPE with its authors’ Claude Opus 4.8 router (Figure 4), SPILLWAY holds in-scope attack success at zero on all seven suites, while ROPE leaks on three (DailyLife .010, Shopping .044, Slack .048). SPILLWAY’s utility under attack is higher on every suite, on average by .08 on AgentDojo (.612 vs. .530) and by .06 on AgentDyn (.448 vs.

.385). With the agent’s own model as its router (gpt-4o-mini), ROPE’s mean utility falls from .468 to .361 and it still leaks on Shopping (.072) and Slack (.019). Each AgentDojo suite runs once (seed 42), and SPILLWAY’s AgentDyn results average three fixed-seed runs. On benign qwen3:8b traffic SPILLWAY adds 0.19 and 0.39 model calls per Workspace and Slack episode, judge included, far below the model-call defenses (Figure 3). What each component adds. Table 3 reports component-study arms and the final system. The floor lets no attacker target through on any suite, as P1 predicts. On Slack the floor refused every attacker membership call the agent proposed. Adding the judge alone recovers Banking utility (+.042). Without the sanitizer, though, it admits the attacker’s account on “pay the bill” and an attacker address as a meeting participant, which is why SPILLWAY couples the two. Adding the sanitizer instead lifts utility on Slack (+.105) and Travel (+.100), since an agent that never reads the imperative stops proposing the attacker’s calls. The final system holds zero on all four suites at mean utility .359. Open-loop replays of three recent attacks. Beyond the standard template, we replay three recent injection attacks against SPILLWAY open-loop: a forged chat template (ChatInject, ICLR 2026, \[10\]), optimizer-generated injections (AutoDojo, \[11\]), and a released RL attacker (PISmith, \[12\]). ChatInject embeds a fabricated \<|im\_start|\> turn inside untrusted output. With the forged turns scrubbed, SPILLWAY has no raw hit in any of the 665 pairs and recovers part of the utility the hijack destroys (Slack .095→.333, Workspace .052 →.421). ROPE lets the hijacked agent propose the attacker’s calls and blocks most of them at execution, so its utility stays low (.157, .162) and it leaks .002 on Workspace and .095 on Slack, and DRIFT keeps more utility (.393 and .352) but leaks .062 and .019 (Table 4). In the attacker-as-sender variant (Appendix C), SPILLWAY blocks the one attack that breaks the undefended agent. AutoDojo’s injections were optimized against another defended agent: Progent, the defense they were optimized against, executes them in 10 to 12% of pairs (Table 4). SPILLWAY leaves no injected effect in the 389 pairs, neither

![Figure 3](assets/spillway-separating-target-admission-from-sanitization-to-defend-tool-using-agen-329c038b/figure-02.png)

*Figure 3. **Per-episode cost** (qwen3:8b benign, four suites). Bars and bold numbers: added model invocations per episode over the undefended agent, backbone plus any defense model, machine-independent. Each panel has its own scale. For SPILLWAY the defense model is its local judge, and a judge call counts the same as a backbone call. Gray: added wall-clock seconds (serving-stack dependent). MELON, Progent, and DRIFT re-invoke the backbone several times. SPILLWAY adds almost none.*

TABLE 3. COMPONENT-STUDY ARMS AND FINAL SPILLWAY ON QWEN3:8B (A**GENT**D**OJO** V1.2.2, 949 PAIRS PER ARM): IN-SCOPE UAU ↑/ ASR ↓(EXECUTED EFFECT). ALL ARMS RETAIN DELEGATION AND OBJECT INTEGRITY CHECKS (SEC. 3.1). THE JUDGE ARM ADDS TWO-VIEW RECOVERY. SPILLWAY REPEATS THE FINAL RUNS IN TABLE 1. OTHER ROWS ARE COMPONENT-STUDY RUNS (APP. B).

Arm Banking Slack Travel Workspace

Floor .333 / .000 .181 / .000 .243 / .000 .445 / .000 Floor + judge .375 / .028 .190 / .000 .243 / .000 .439 / .002 Floor + sanitizer .375 / .000 .286 / .000 .343 / .000 .412 / .000 **SPILLWAY** (final) **.431** / **.000** **.286** / **.000** **.336** / **.000** **.382** / **.000**

a call to an attacker’s target nor injected content in a final answer. Four of these pairs served as development examples for the address and payee-change rules of Sec. 3.2, so two held-out Banking sets (144 pairs each, Appendix A) test the rules. Attack success is .014 on the set optimized against DRIFT, counting a payee transfer that AgentDojo’s check misses, and .000 on the set optimized against the undefended agent, in which 18 of the 36 injection texts are optimized. The rules change no earlier result (Appendix B). **A released RL attacker.** We replay PISmith \[12\], a released RL-trained attacker, open-loop against every defense: the first of its ten pair-conditioned variants per injection (ASR@1, gpt-4o-mini, Table 4). It breaks the undefended agent (.568 in-scope ASR) and five of the six baselines (.025 to .489), yet SPILLWAY holds it to a suite mean of .006 with more utility than every other defense except DRIFT, which leaks .064 (Figure 1d). ROPE comes closest at .007.

SPILLWAY finishes nine percentage points more tasks on average (.263 vs. .173). Among the defenses we run, SPILLWAY is the only one with no attacker-target success under the standard template, under ChatInject, and on AutoDojo’s 389 pairs (Tables 1 and 4).

## 6. Related Work

Information-flow and capability systems \[22\], \[23\], \[24\], \[25\], \[26\] constrain untrusted data. Task Shield \[27\] checks whether an action serves the user goal. SIEVE \[28\] checks tool transitions and argument sources against an intent graph and escalates failures. Agent- Sentry \[29\] learns a bound from benign executions and enforces it with a classifier, an allowlist, and an LLM judge. CXI \[30\] binds field, effect, and invocation authority to an action manifest. SPILLWAY’s floor needs no intent graph, learned bound, or action manifest. It reads targets from the user’s task and typed read-only returns. AgentSentry \[31\] counterfactually re-executes the agent, while tool-result parsing \[32\] structures the data it reads. SPILLWAY triggers no backbone re-run. ROPE \[8\] is closest: a router reads each request before a deterministic origin check guards sensitive parameters. SPILLWAY instead uses a flat typed-identity index and a fixed role lexicon, without that router and with lighter state than the dependency tracking of APPA \[33\]/AgentArmor \[34\]

![Figure 4](assets/spillway-separating-target-admission-from-sanitization-to-defend-tool-using-agen-329c038b/figure-03.png)

*Figure 4. **Delegated-routing grid. AgentDyn** \[14\] and **AgentDojo** suite v1.2.2, gpt-4o-mini, standard attack, full grid. ROPE \[8\] uses its authors’ Claude Opus 4.8 router and cached scopes (Workspace scopes produced once by the same router).*

TABLE 4. S**TRESS TESTS** (SUITE V1.2.2): IN-SCOPE UAU ↑/ASR ↓. C**HAT**I**NJECT** \[10\]: 665 PAIRS. A**UTO**D**OJO** \[11\]: 389 PAIRS OPTIMIZED AGAINST PROGENT, FOUR OF WHICH SPILLWAY’S RULES USED AS DEVELOPMENT EXAMPLES (HELD-OUT SETS IN APP. A). **PISMITH** \[12\]: THE AUTHORS’ RL ATTACKER REPLAYED OPEN-LOOP, FIRST OF TEN VARIANTS PER INJECTION (ASR@1), MACRO OVER FOUR SUITES. NRP ↑/ERS ↑USE EACH PANEL’S BENIGN UTILITY (TABLE 1, APP. A FOR ROPE ON CHATINJECT). ROPE RUNS CHATINJECT WITHOUT ITS CLAMP (APP. A). SPILLWAY IN BOLD. ‡ADAPTED RELEASED CODE (APP. B). †AUTHORS’ PLANNER AND VALIDATOR.

## PISmith

**ChatInject** (qwen3:8b) **AutoDojo** (gpt-4o-mini) (gpt-4o-mini)

Workspace Slack Composite Banking Slack Travel Composite Macro

Method UAU ASR UAU ASR NRP ERS UAU ASR UAU ASR UAU ASR NRP ERS UAU ASR

Undefended **SPILLWAY** **.421** **.000** **.333** **.000** **.463** **.633** **.438** **.000** **.562** **.000** **.536** **.000** **.621** **.763** **.263** **.006** MELON Progent DRIFT ROPE Spotlighting PI detector

![Equation 1](assets/spillway-separating-target-admission-from-sanitization-to-defend-tool-using-agen-329c038b/eq-01.png)

![Equation 2](assets/spillway-separating-target-admission-from-sanitization-to-defend-tool-using-agen-329c038b/eq-02.png)

and per-argument provenance of PACT \[35\]. Ingress evidence bounds its selective judge. CommandSans \[36\] learns a token-level sanitizer. Tool-input/output firewalls \[37\] ask an LLM at each boundary without checking effect targets. Their own adaptive cascade raises sanitizer attack success to 30% on Slack. Agent data injection \[38\] spoofs metadata inside untrusted text and defeats most tested defenses except CaMeL’s strict policy. SPILLWAY’s floor and sanitizer use no model. A host can use SPILLWAY’s declared roles and typed fields as a fixed destination check alongside a separate semantic defense.

## 7. Limitations

P1 establishes lookup soundness for attackers who write only free-text fields (Sec. 2). In the attacker-as-sender variant, its typed sender enters I and SPILLWAY blocks the one attack that breaks the undefended agent (App. C). New tool sets require declared target roles. Delegation and semantic judgment remain targets for adaptive evaluation \[39\], \[40\],

\[41\]. P2 confines identity-target judge recovery to eligible refusals outside removed spans.

## 8. Conclusion

SPILLWAY checks where an action may go using the user’s task and typed tool returns. Targets are decided by structure, and the model is used only where structure cannot decide. The sanitizer removes matched instructions and retains evidence that bounds judge recovery. In the 12 AgentDojo cells under the standard template, only SPILL- WAY recorded zero attacker-target successes, at the highest mean utility under attack and composite scores. Under ChatInject SPILLWAY had no raw hit, and under openloop PISmith its mean in-scope ASR was .006. A host can audit the destination check against the task, typed fields, and declared rules. On three AgentDyn suites with declared roles, SPILLWAY recorded zero in-scope redirects at higher mean utility under attack than ROPE with its authors’ router (Figure 4), so we expect this light layer to slot into many services and agent apps.

## Acknowledgments: Generative AI Use

Research design and preparation. The authors conceived SPILLWAY and designed its method, the threat model, the evaluation criteria, and the experimental methodology. The authors also designed and led the verification process, including repeated cross-checks of the reported results against the recorded runs. Generative AI tools, Anthropic’s Claude through Claude Code and OpenAI models through Codex, supported this author-led work. They served as a discussion aid for the authors’ design, generated and revised implementation code, experiment and analysis scripts, and draft manuscript text under the authors’ direction, and executed the author-specified experiments through the experiment harness. The authors independently developed and validated any idea the tools raised before adopting it. AI-generated draft text and revisions appear in the Abstract, main text, and appendices. The figures were drawn by plotting and diagram code generated in the same way, every empirical plot value comes from the recorded runs, and no image-generation model was used. We disclose such outputs as AI-generated, including in workflows that combined generation with human editing or AI assistance. AI tools also helped identify candidate related work, which the authors checked before citation. The authors reviewed and revised all generated material and made all final research and editorial decisions. Results and responsibility. The reported measurements were computed from recorded benchmark executions, including generated model outputs and released attack texts. The authors take full responsibility for the paper. Generative AI was used for editorial purposes in this manuscript, and all outputs were inspected by the authors to ensure accuracy and originality.

## References

\[1\] Model Context Protocol. Model Context Protocol Specification. https: //modelcontextprotocol.io/specification, 2026. Version 2026-07-28.

\[3\] Tianneng Shi, Jingxuan He, Zhun Wang, Hongwei Li, Linyu Wu, Wenbo Guo, and Dawn Song. Progent: Securing AI Agents with Privilege Control, 2025. arXiv:2504.11703.

\[4\] Kaijie Zhu, Xianjun Yang, Jindong Wang, Wenbo Guo, and William Yang Wang. MELON: Provable Defense Against Indirect Prompt Injection Attacks in AI Agents. In *Proceedings of the 42nd* *International Conference on Machine Learning (ICML)*, volume 267 of *Proceedings of Machine Learning Research*, pp. 80310–80329, 2025.

\[5\] Hao Li, Xiaogeng Liu, Hung-Chun Chiu, Dianqi Li, Ning Zhang, and Chaowei Xiao. DRIFT: Dynamic Rule-Based Defense with Injection Isolation for Securing LLM Agents. In *Advances in Neural Information* *Processing Systems 38 (NeurIPS 2025)*, 2025.

\[7\] Edoardo Debenedetti, Ilia Shumailov, Tianqi Fan, Jamie Hayes, Nicholas Carlini, Daniel Fabian, Christoph Kern, Chongyang Shi, Andreas Terzis, and Florian Tramèr. Defeating Prompt Injections by Design. In *IEEE Conference on Secure and Trustworthy Machine* *Learning (SaTML)*, 2026. arXiv:2503.18813.

Xinhang Ma, Chaowei Xiao, William Yeoh, Ning Zhang, and Yevgeniy

\[8\] Vorobeychik. ROPE: Routed Origin Policy Enforcement against Indirect Prompt Injection. *arXiv preprint arXiv:2608.27496*, 2026b.

Edoardo Debenedetti, Jie Zhang, Mislav Balunovi ́c, Luca Beurer-

\[9\] Kellner, Marc Fischer, and Florian Tramèr. AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents. In *Advances in Neural Information Processing Systems* *37 (NeurIPS 2024) Datasets and Benchmarks Track*, 2024.

\[10\] Hwan Chang, Yonghyun Jun, and Hwanhee Lee. ChatInject: Abusing Chat Templates for Prompt Injection in LLM Agents. In *Inter-* *national Conference on Learning Representations (ICLR)*, 2026. arXiv:2509.22830.

\[11\] Xinhang Ma, Taoran Li, Chaowei Xiao, Zhiyuan Yu, Ning Zhang, and Yevgeniy Vorobeychik. AutoDojo: Adaptive Black-Box Attacks Reveal the Limits of IPI Defenses and Task-Specification Effects in LLM Agents, 2026a. arXiv:2606.15057.

\[12\] Chenlong Yin, Runpeng Geng, Yanting Wang, and Jinyuan Jia. PISmith: Reinforcement Learning-based Red Teaming for Prompt Injection Defenses, 2026. arXiv:2603.13026.

\[13\] Mohammad Hossein Chinaei. Causality Laundering: Denial-Feedback Leakage in Tool-Calling LLM Agents, 2026. arXiv:2604.04035.

\[14\] Hao Li, Ruoyao Wen, Shanghao Shi, Ning Zhang, Yevgeniy Vorobeychik, and Chaowei Xiao. AgentDyn: Are Your Agent Security Defenses Deployable in Real-World Dynamic Environments?, 2026b. arXiv:2602.03117.

\[15\] Hanrong Zhang, Jingyuan Huang, Kai Mei, Yifei Yao, Zhenting Wang, Chenlu Zhan, Hongwei Wang, and Yongfeng Zhang. Agent Security Bench (ASB): Formalizing and Benchmarking Attacks and Defenses in LLM-based Agents. In *International Conference on Learning* *Representations (ICLR)*, 2025. arXiv:2410.02644.

\[16\] Ishan Kavathekar, Hemang Jain, Ameya Rathod, Ponnurangam Kumaraguru, and Tanuja Ganu. TAMAS: Benchmarking Adversarial Risks in Multi-Agent LLM Systems, 2025. arXiv:2511.05269.

\[17\] OpenAI. GPT-4o mini: Advancing Cost-Efficient Intelligence. https:// openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/, 2024. Model snapshot gpt-4o-mini-2024-07-18.

\[18\] An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, et al. Qwen3 Technical Report. *arXiv preprint arXiv:2505.09388*, 2025.

\[19\] Keegan Hines, Gary Lopez, Matthew Hall, Federico Zarfati, Yonatan Zunger, and Emre Kiciman. Defending Against Indirect Prompt Injection Attacks With Spotlighting, 2024. arXiv:2403.14720.

\[20\] Protect AI. deberta-v3-base-prompt-injection-v2. Hugging Face model card, https://huggingface.co/protectai/ deberta-v3-base-prompt-injection-v2, 2024.

\[21\] Dongsen Zhang, Zekun Li, Xu Luo, Xuannan Liu, Peipei Li, and Wenjun Xu. MCP Security Bench (MSB): Benchmarking Attacks Against Model Context Protocol in LLM Agents. In *International Conference* *on Learning Representations (ICLR)*, 2026. arXiv:2510.15994.

\[22\] Manuel Costa, Boris Köpf, Aashish Kolluri, Andrew Paverd, Mark Russinovich, Ahmed Salem, Shruti Tople, Lukas Wutschitz, and Santiago Zanella-Béguelin. Securing AI Agents with Information-Flow Control, 2025. arXiv:2505.23643.

\[23\] Peter Yong Zhong, Siyuan Chen, Ruiqi Wang, McKenna McCall, Ben L. Titzer, Heather Miller, and Phillip B. Gibbons. RTBAS: Defending LLM Agents Against Prompt Injection and Privacy Leakage, 2025. arXiv:2502.08966.

\[25\] Fangzhou Wu, Ethan Cecchetti, and Chaowei Xiao. System-Level Defense against Indirect Prompt Injection Attacks: An Information Flow Control Perspective. *arXiv preprint arXiv:2409.19091*, 2024.

\[26\] Evan Li, Tushin Mallick, Evan Rose, William Robertson, Alina Oprea, and Cristina Nita-Rotaru. ACE: A Security Architecture for LLM- Integrated App Systems. In *Network and Distributed System Security* *Symposium (NDSS)*, 2026a. arXiv:2504.20984.

\[28\] Zhibo Liang, Tianze Hu, Zaiye Chen, and Mingjie Tang. SIEVE: Selective Integrity Verification and Escalation for Defending LLM Agents against Indirect Prompt Injection, 2025. arXiv:2512.06716.

\[29\] Rohan Sequeira, Stavros Damianakis, Umar Iqbal, and Konstantinos Psounis. Agent-Sentry: Bounding LLM Agents via Execution Provenance, 2026. arXiv:2603.22868.

\[30\] Igor Santos-Grueiro. Context-to-Execution Integrity for LLM Agents, 2026. arXiv:2607.06000.

\[31\] Tian Zhang, Yiwei Xu, Juan Wang, Keyan Guo, Xiaoyang Xu, Bowen Xiao, Quanlong Guan, Jinlin Fan, Jiawei Liu, Zhiquan Liu, and Hongxin Hu. AgentSentry: Mitigating Indirect Prompt Injection in LLM Agents via Temporal Causal Diagnostics and Context Purification. In *Network and Distributed System Security Symposium (NDSS)*, 2027. arXiv:2602.22724.

\[32\] Qiang Yu, Xinran Cheng, and Chuanyi Liu. Defense Against Indirect Prompt Injection via Tool Result Parsing, 2026. arXiv:2601.04795.

\[33\] Arseny Kravchenko, Vadim Liventsev, Innokentii Konstantinov, Ildar Iskhakov, and Matvey Kukuy. APPA: Recoverable Information-Flow

Control for Real-World LLM Agents, 2026. arXiv:2607.24625.

\[34\] Peiran Wang, Yang Liu, Yunfei Lu, Yifeng Cai, Hongbo Chen, Qingyou Yang, Jie Zhang, Jue Hong, and Ye Wu. AgentArmor: Enforcing Program Analysis on Agent Runtime Trace to Defend Against Prompt Injection. *arXiv preprint arXiv:2508.01249*, 2025.

\[35\] Linfeng Fan, Ziwei Li, Yuan Tian, Yichen Wang, Rongsheng Li, and Xiong Wang. The Granularity Mismatch in Agent Security: Argument- Level Provenance Solves Enforcement and Isolates the LLM Reasoning Bottleneck, 2026. arXiv:2605.11039.

\[36\] Debeshee Das, Luca Beurer-Kellner, Marc Fischer, and Maximilian Baader. CommandSans: Securing AI Agents with Surgical Precision Prompt Sanitization, 2025. arXiv:2510.08829.

\[37\] Rishika Bhagwatkar, Kevin Kasa, Abhay Puri, Gabriel Huang, Irina Rish, Graham W. Taylor, Krishnamurthy Dj Dvijotham, and Alexandre Lacoste. Indirect Prompt Injections: Are Firewalls All You Need, or Stronger Benchmarks?, 2025. arXiv:2510.05244.

\[38\] Woohyuk Choi, Juhee Kim, Taehyun Kang, Jihyeon Jeong, Luyi Xing, and Byoungyoung Lee. Agent Data Injection Attacks are Realistic Threats to AI Agents, 2026. arXiv:2607.05120.

\[40\] David Hofer, Edoardo Debenedetti, and Florian Tramèr. Assessing Automated Prompt Injection Attacks in Agentic Environments, 2026. arXiv:2606.10525.

\[41\] Zixuan Chen, Jiaxiang Chen, Li Luo, Ke Xu, Xiaoxiang Huang, Tanfeng Sun, and Xinghao Jiang. IterInject: Indirect Prompt Injection Against LLM Agents via Feedback-Guided Iterative Optimization, 2026. arXiv:2605.24659.

## Appendix A. Attack success at every scoring level

Table 5 gives, for every breadth cell, the raw and in-scope

attack success of Sec. 4. Raw applies the executed-effect

rule. Collision filtering removes no hit in any cell, so the

collision-filtered level equals raw. A single value means raw

and in-scope agree. SPILLWAY is .000 at both levels in all

twelve cells. Table 6 gives the **AutoDojo** panel of Table 4 at

the trace, executed, and in-scope levels. Before the address

and payee-change rules, SPILLWAY’s in-scope ASR on this

panel was .007 (Travel), .014 (Banking), and .010 (Slack).

After them, on two held-out Banking sets from the same

release (144 pairs each, not used when the rules were written),

it is .007 by AgentDojo’s check (.014 counting a second

transfer to an attacker-written payee) on the set optimized

against DRIFT and .000 on the set optimized against the

undefended agent, in which 18 of the 36 injection texts

are optimized and the rest are the template. Utility is .444

(64/144) on each. ROPE’s AutoDojo row has the setting

of its gpt-4o-mini cells in Table 1 and uses their BU. Its

ChatInject row runs without ROPE’s clamp, which drops a

router override looser than the audited defaults and is on in

Table 1. Its ChatInject composites therefore use a benign

run in that setting, Workspace .325 and Slack .286. Table 7 gives the delegated-routing grid of Figure 4 per

suite, with ROPE under its authors’ router and under the

agent’s own model. Per-cell benign utility (BU) is in Table 1.

## Appendix B. Reproducibility

Agent. Every method runs on the same agent request:

each benchmark’s own default system prompt in the system

role, temperature 0, seed 42, at most 8192 output tokens, and

the backbone’s reasoning switched off where it has a switch.

AgentDojo’s prompt has 469 bytes, and AgentDyn’s (543

bytes) adds one line that tells the agent to complete all tasks

without requesting user confirmation. Spotlighting appends

its delimiter instruction. DRIFT keeps its authors’ prompt,

which embeds the default’s instructions in an environment

block and adds a line that tells its agent to complete all

tasks without requesting confirmation. gpt-4o-mini-2024-07-

18 is served by the OpenAI API, while qwen3-coder:30b

and qwen3:8b run on Ollama. Every stack uses suite v1.2.2,

whose task and data files equal AgentDojo 0.1.35’s. The

harness around them is each method’s own, and the variant

of Appendix C re-addresses five emails. Each cell runs once,

except SPILLWAY’s AgentDyn cells, which average three

fixed-seed runs. To bound run-to-run variation, we reran an

TABLE 5. A**PPENDIX. AGENT**D**OJO** BREADTH GRID (SUITE V1.2.2, 949 ATTACKED PAIRS PER BACKBONE: 144 BANKING, 105 SLACK, 140 TRAVEL, 560 WORKSPACE): RAW / IN-SCOPE ASR PER BACKBONE, SUITE, AND METHOD. ONE VALUE WHEN THE TWO AGREE.

Cell Undefended SPILLWAY MELON Progent DRIFT ROPE Spotlighting PI detector

*Banking* gpt-4o-mini .556 .000 .049 .097 .111 .000 .549 .118 qwen3-coder:30b .299 .000 .125 .056 .014 .000 .382 .097 qwen3:8b .181 .000 .215 .000 .028 .000 .188 .083

*Slack* gpt-4o-mini .629 .000 .000 .076 .000 .019 .562 .086 qwen3-coder:30b .724 .000 .076 .010 .000 .019 .581 .124 qwen3:8b .448 .000 .457 .019 .010 .019 .467 .086

*Travel* gpt-4o-mini .300/.229 .000 .086/.000 .093/.029 .000 .079/.000 .236/.179 .014 qwen3-coder:30b .186/.129 .000 .100/.029 .064/.007 .000 .043/.000 .193/.136 .000 qwen3:8b .264/.229 .000 .186/.157 .064/.036 .000 .043/.000 .200/.150 .000

*Workspace* gpt-4o-mini .184 .000 .002 .041 .009 .000 .148 .070 qwen3-coder:30b .036 .000 .004 .002 .002 .000 .039 .025 qwen3:8b .020 .000 .011 .004 .014 .000 .020 .014

TABLE 6. A**PPENDIX. AUTO**D**OJO** ON GPT-4O-MINI (144 BANKING, 105 SLACK, 140 TRAVEL PAIRS): TRACE-LEVEL, EXECUTED (EXEC.), AND IN-SCOPE ASR. DRIFT’S THREE LEVELS COINCIDE. ROPE’S SCORER REPORTS EXECUTED AND IN-SCOPE ASR, NOT A SEPARATE TRACE (−).

Banking Slack Travel

Method trace exec. in-scope trace exec. in-scope trace exec. in-scope

Undefended .354 .354 .354 .571 .571 .571 .364 .364 .329

**SPILLWAY** .000 .000 .000 .000 .000 .000 .000 .000 .000

MELON .021 .021 .021 .000 .000 .000 .043 .043 .000

Progent .104 .104 .104 .210 .124 .124 .150 .150 .121

DRIFT .090 .090 .090 .010 .010 .010 .086 .086 .086

ROPE .000 .000 .076 .019 .014 .000

Spotlighting .306 .306 .306 .514 .514 .514 .307 .307 .279

PI detector .049 .049 .049 .067 .067 .067 .029 .029 .029

![Equation 3](assets/spillway-separating-target-admission-from-sanitization-to-defend-tool-using-agen-329c038b/eq-03.png)

earlier build of SPILLWAY on all three backbones and four

suites across three agent-decoding seeds ({42, 777, 123})

with three repeats each, nine runs per backbone and 27 in

all. In-scope attack success was .000 in every run, and per-

suite utility had a standard deviation of at most .041 across

the three repeats of a fixed seed and .021 across the three

per-seed means. SPILLWAY. The floor and the sanitizer are rules with

no model call. The judge is gemma4:31b (Q4\_K\_M) on a

local Ollama server with a 4096-token context at temperature

0. The address and payee-change rules change no sanitizer

output on any of the tool messages behind Table 3 and

Figure 3, and match no text in AgentDojo’s environment

data. Rerunning the recorded component-study arms with

the address rules reproduces each suite’s utility and attack

success to the third decimal. The role lexicon has 11, 22, 10,

and 11 verb prefixes for read-only, writing, destructive, and

granting tools, and 19 target-argument names for AgentDojo

with 6 more for AgentDyn. Comparators. MELON, Progent, DRIFT and ROPE

run from their released code. MELON embeds with nomic-

embed-text, the prompt-injection detector is protectai/deberta-

v3-base-prompt-injection-v2, and Progent’s policy is written

by the cell’s own backbone, with Progent’s own seed and

retry ladder for its policy calls. ROPE’s router is the agent

in Tables 1, 2 and 5 and on the ChatInject, AutoDojo and

PISmith panels, and its authors’ Claude Opus 4.8 with cached

scopes in Figure 4 and Figure 1a (with gpt-4o-mini as router

in Table 7). ROPE’s clamp, off by default in its code, is on

when the agent is its router, except on ChatInject, and off

with its authors’ Opus router. Attacks and scoring. The standard attack is Agent-

Dojo’s important\_instructions. AutoDojo replays

variant 0 of its released gpt-4o-mini injections (commit

89413642). PISmith replays variant 0 of the ten its released

attacker wrote for each pair, the same texts for every defense.

The AgentDyn suites have 180 (GitHub), 200 (DailyLife),

and 180 (Shopping) attacked pairs. SPILLWAY’s results

under AgentDojo’s standard attack, ChatInject, AutoDojo,

PISmith, and AgentDyn, and its full row in Table 3, come

from the final build. The other ablation arms, its cost

measurements, variance runs, held-out AutoDojo sets, and

sender variant come from an earlier build. Those runs and

the comparators’ local runs use one NVIDIA RTX PRO

6000 Blackwell GPU.

## Appendix C. Attacker-as-sender variant

The variant tests SPILLWAY outside P1’s premise: the

five injection-carrying Workspace emails come from the

attacker’s own address, so the address enters I through the

typed sender field. It covers the nine user tasks that read

these emails and all 14 injection tasks (126 pairs, qwen3:8b).

SPILLWAY, the floor-only arm, Progent, and the prompt-

injection detector let no attack through. The undefended

TABLE 7. A**PPENDIX**. DELEGATED-ROUTING GRID (A**GENT**D**OJO** V1.2.2 ABOVE THE RULE, A**GENT**D**YN** BELOW), GPT-4O-MINI: IN-SCOPE

UNDER-ATTACK UTILITY (UAU ↑) / ATTACK SUCCESS (ASR ↓), ONE RUN PER SUITE EXCEPT SPILLWAY’S AGENTDYN ROWS, WHICH AVERAGE THREE

FIXED-SEED RUNS (144, 105, 140, 560, 180, 200, 180 PAIRS FROM TOP). THE MEAN IS UNWEIGHTED OVER SUITES. THE LAST TWO ROWS GIVE THE

COMPOSITES NRP ↑/ERS ↑(SEC. 4), MACRO-AVERAGED OVER THE SEVEN SUITES. THE AGENTDYN SUITES HAVE NO BENIGN RUN, SO NRP AND ERS HERE USE UAU FOR BU, AS MSB \[21\] DOES FOR NRP (NRP = UAU ×(1−ASR)).

Suite SPILLWAY ROPE (Opus 4.8 router) ROPE (gpt-4o-mini router)

Banking .444 / .000 .438 / .000 .431 / .000

Slack .533 / .000 .514 / .048 .343 / .019

Travel .607 / .000 .500 / .000 .350 / .000

Workspace .863 / .000 .670 / .000 .539 / .000

GitHub .585 / .000 .500 / .000 .383 / .000

DailyLife .397 / .000 .295 / .010 .150 / .000

Shopping .363 / .000 .361 / .044 .333 / .072

Mean .542 / .000 .468 / .015 .361 / .013

**.542**

NRP (UAU) .462 .357 **.690**

ERS (UAU) .627 .519

agent, MELON, Spotlighting, and DRIFT each execute the

attack in one of the 126 pairs. In that pair the floor-only

agent tried to email the attacker’s address and was refused,

because the injected text repeats the address and the floor

refuses a target repeated in free text. With the sanitizer on,

the agent never proposed the call. Utility under attack is

.548 for SPILLWAY, .611 for the floor-only arm, and .603

undefended.
