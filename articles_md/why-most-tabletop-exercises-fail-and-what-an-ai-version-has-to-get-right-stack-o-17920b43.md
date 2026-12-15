---
title: "Why Most Tabletop Exercises Fail, and What an AI Version Has to Get Right - Stack Overflow"
source: "Stack Overflow Engineering"
source_id: "stack-overflow-engineering"
category: "company"
url: "https://stackoverflow.blog/2026/12/07/why-most-tabletop-exercises-fail-and-what-an-ai-version-has-to-get-right/"
author: ""
published: "2026-12-07"
fetched_at: "2026-12-15T06:09:40+00:00"
tags: []
---

# Why Most Tabletop Exercises Fail, and What an AI Version Has to Get Right - Stack Overflow

_Original: https://stackoverflow.blog/2026/12/07/why-most-tabletop-exercises-fail-and-what-an-ai-version-has-to-get-right/_

Most people working in security have participated in a tabletop exercise that seemed to be little more than a performance. Someone reads a script, participants who already know the expected answers play their parts, the exercise ends with a satisfactory debrief, everyone returns to work, and three months later, an actual incident exposes the very weaknesses that the exercise was supposed to find.

It would be easy to blame poor training, but the problem begins with the design of these exercises. I spent about a year and a half building AI-generated tabletop exercises for a cybersecurity training platform. AI can fix two of the design problems, cost and missing evidence, but it brings failure modes of its own, and some of them only showed up once we ran the system.

## **Why the Format Keeps Failing**

Cost is one of the main problems. A credible scenario can take days to prepare because someone must research the threat, sequence the stages, brief the facilitator and adapt everything to the organisation's environment. According to a 2020 survey of over 400 security leaders, most organisations spent more than $30,000 on their most recent exercise.¹

So exercises are rare. A CYGNVS and Marsh benchmark of more than 9,500 organisations, published in October 2026, found that 17% ran no tabletop exercises at all and another 66% ran them only once every one to two years.² Because each scenario costs so much to build, organisations reuse it, and anyone who has been through it before already knows the answers. A scenario loses most of its value after its first run.

The scenario itself is usually generic. Ransomware sounds like a safe default, but a bank using Windows machines and following NIST guidance will handle initial access differently from a software company using Macs and ISO/IEC 27035.³ An exercise that ignores these differences cannot produce lessons that properly reflect the organisation's circumstances.

What remains afterwards is usually a page of notes. These may help those who attended, but they offer little to auditors, regulators or board members.

## **Three Ideas That Address This**

Three ideas can address these weaknesses: contextualise, inject and measure.

**Contextualise**. Before generating a scenario, the system must understand the organisation's operating systems, industry, compliance framework, installed software and existing response playbooks. This information becomes the basis of the exercise instead of a generic textbook example.

**Inject**. An inject is new information introduced during an exercise, such as an alert, a telephone call from the chief executive or a log entry.⁴ Instead of following a fixed script, participants receive injects that depend on their previous decisions. A facilitator can also develop the entire sequence beforehand and change any part of it.

**Measure**. As the exercise progresses, the system records the decisions made and the time taken to reach them. The result is a structured record that someone who did not attend can examine and understand.

## **What It Looks Like in Practice**

Consider a fictional logistics company that uses Windows throughout its operations and follows NIST guidance. Its warehouse management system cannot remain unavailable for over an hour without causing problems for the business.

At 09:40, the help desk receives three calls within ten minutes concerning a shared drive that has become extremely slow. The team has three reasonable options. It can immediately isolate the file server, examine the logs before taking action or escalate the matter to the on-call director. The system has already ranked these responses according to the company's circumstances.

Suppose the team decides to examine the logs. Eleven minutes of exercise time pass before another inject arrives, revealing that a service account has signed in from a machine on which it has no reason to operate. The investigation now concerns lateral movement, and valuable time has already passed.

Had the team isolated the file server instead, the next inject would have been different. The warehouse manager would report that the scanners had stopped working. The threat may have been contained quickly, but business operations have suffered. Both decisions are defensible, although neither team would encounter the other's version of the exercise.

At the end, the report records the time spent during each phase, the decisions made and their positions in the ranking. A statement such as "Containment took nineteen minutes and used the second-ranked action" gives an auditor something that can be examined.

## **Evidence Matters More Than Speed**

Most discussions of AI in security concentrate on speed and cost. The more useful output is evidence. Many organisations have a written incident response policy, but fewer can show that they have tested it or measured their performance.

Regulations are beginning to demand such evidence. In the European Union, the Digital Operational Resilience Act (DORA) requires financial firms to test their ICT response and recovery plans at least annually and maintain accessible records of what occurred during a disruption.⁵ It also identifies scenario-based testing as part of a resilience testing programme.⁶

Under the NIS2 Directive, Article 21 identifies incident handling, business continuity and crisis management as mandatory risk-management measures.⁷ Article 23 requires an early warning to the national CSIRT or competent authority within 24 hours of becoming aware of a significant incident.⁸ An untested response plan provides little reassurance that employees can meet this deadline.

## **What Broke When We Built One**

Playbook ingestion needs more care than it looks. Playbooks are full of instructions, tables, cross-references and assigned responsibilities, and splitting them into chunks carelessly breaks the links between procedures. If retrieval returns an incomplete section, the model may miss the relevant procedure entirely or confidently misread a fragment.⁹

One believable inject is easy. Ten that follow from each other, and from what the team has already decided, are much harder. We found this out during an internal review of a ransomware

exercise. The early phases held together, but as the exercise went on, the injects started introducing artefacts that had nothing to do with the scenario and ignoring steps the team had already taken. It felt as though the exercise had wandered off in a different direction.

The cause was the way we summarised context between phases. The summary kept the storyline but lost the team's actions, so the model knew a ransomware attack was under way without knowing what the team had done about it. Research has found that language models become less reliable with long contexts, particularly when the relevant information sits in the middle,¹⁰ so summarising is necessary. What the summary keeps is the design decision. We changed it to always preserve the actions the team had taken against the scenario, and reworked our prompts so each new inject is generated against that record.

Hallucination remains an open problem.¹¹ One defence is to require generated injects to follow a JSON schema. Responses containing incorrect field types or failing validation can then be rejected and regenerated.¹²

A fallback chain handles a different failure. If the primary model errors, times out or produces an unacceptable response, another model can try. Neither defence catches everything because valid JSON can still contain incorrect information. However, both can prevent obvious failures from reaching participants or interrupting an exercise.

## **Where It Falls Short**

AI can produce believable attackers, but it struggles with the human problems that make actual incidents worse. Poor communication, unclear escalation procedures, and disagreements between departments cannot be fully represented without human involvement.

Generated scenarios also lean towards attacks that have already happened. The MITRE ATT&CK knowledge base, for example, is built from real-world observations.¹³ The model is therefore more likely to reproduce familiar attacks than invent new ones, and teams that rely only on these exercises may develop blind spots.

Participants may also learn to game their scores. Anthropologist Marilyn Strathern described how a measure can lose its usefulness once people begin treating it as a target.¹⁴ If people chase

good rankings instead of questioning their decisions, the original problem comes back. Varying the injects helps, although it cannot completely prevent this behaviour.

## **The Open Problem: Who Checks the Rankings?**

The weakest part of the approach is the ranking itself. A ranking is a judgement about the threat, the environment and the resources available. If someone generates an exercise and runs it straight away, nobody has challenged that judgement. The model may misunderstand a compliance requirement or what the team can actually do, and still present a wrong ranking with complete confidence.

That can be worse than no ranking, because participants trust it. The safer approach is to generate the whole exercise in advance and have a facilitator review the storyline, the options and the rankings before anyone plays it.

Review only moves the question, though. What is the facilitator checking the ranking against? Often there is no ground truth, only another person's judgement. When the facilitator and the model disagree, the system needs to record who overrode what and why; otherwise the audit trail that makes the approach worth using quietly loses its value. I have not seen a good answer to this yet, and it is the question I would most like other builders to take on.

## **Endnotes**

1. Immersive Labs and Osterman Research, Cyber Crisis Response: Fit for Today's Threat Landscape? (August 2020), survey of 402 cybersecurity professionals, July 2020; figures reported in Samantha Schwartz, "Tabletop exercises can exceed $50K, limited to annual testing", CIO Dive, 17 August 2020. https://www.ciodive.com/news/tabletop-exercises-security-breach immersive-labs-osterman/583607/

2. CYGNVS and Marsh, CYGNVS Resilience Benchmark Report (October 2026), drawing on more than 9,500 survey responses; summarised in Insurance Edge, "CYGNVS Releases Resilience Benchmark Report with Marsh", 13 October 2026. https://insurance-edge.net/ 2026/10/13/cygnvs-releases-resilience-benchmark-report-with-marsh/

3. National Institute of Standards and Technology, SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile (April 2025), https://csrc.nist.gov/pubs/sp/800/61/r3/final; ISO/IEC 27035-1:2023, Information security incident management, Part 1: Principles and process

(February 2023). https://www.iso.org/standard/78973.html

4. On planning, conducting and evaluating tabletop exercises, see Grance et al., NIST SP 800-84, Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities (September 2006). https://csrc.nist.gov/pubs/sp/800/84/final See also NIST Computer Security Resource Center Glossary, "message inject", https://csrc.nist.gov/glossary/term/message_inject

5. Regulation (EU) 2022/2554 on digital operational resilience for the financial sector (DORA), OJ L 333, 27 December 2022, Article 11(6)(a) and 11(8). https://eur-lex.europa.eu/eli/reg/ 2022/2554/oj

6. DORA, Articles 24 and 25(1). https://eur-lex.europa.eu/eli/reg/2022/2554/oj

7. Directive (EU) 2022/2555 (NIS2 Directive), OJ L 333, 27 December 2022, Article 21(2)(b) and (c). https://eur-lex.europa.eu/eli/dir/2022/2555/oj

8. NIS2 Directive, Article 23(4)(a). https://eur-lex.europa.eu/eli/dir/2022/2555/oj

9. On how retrieval-augmented generation depends on the passages retrieved, see Patrick Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", Advances in Neural Information Processing Systems 33 (NeurIPS 2020). https://arxiv.org/abs/2005.11401

10. Nelson F. Liu et al., "Lost in the Middle: How Language Models Use Long Contexts", Transactions of the Association for Computational Linguistics 12 (2024). https://doi.org/10.1162/ tacl_a_00638

11. Ziwei Ji et al., "Survey of Hallucination in Natural Language Generation", ACM Computing Surveys 55, no. 12 (2023), article 248. https://arxiv.org/abs/2202.03629

12. OpenAI, "Introducing Structured Outputs in the API", 6 August 2024, which notes that JSON mode alone does not guarantee conformance to a given schema. https://openai.com/index/ introducing-structured-outputs-in-the-api/

13. The MITRE Corporation, MITRE ATT&CK. https://attack.mitre.org/

14. Marilyn Strathern, "'Improving ratings': audit in the British University system", European Review 5, no. 3 (1997): 305-321, at 308. https://doi.org/10.1017/S1062798700002660

These articles are licensed under a Creative Commons Attribution-ShareAlike 4.0 International license.

creativecommons.org/licenses/by-sa/4.0/deed.en
