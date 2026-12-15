---
title: "When AI Writes the Code, What Counts as Evidence? - Stack Overflow"
source: "Stack Overflow Engineering"
source_id: "stack-overflow-engineering"
category: "company"
url: "https://stackoverflow.blog/2026/11/25/when-ai-writes-the-code-what-counts-as-evidence/"
author: ""
published: "2026-11-25"
fetched_at: "2026-12-15T11:07:58+00:00"
tags: []
---

# When AI Writes the Code, What Counts as Evidence? - Stack Overflow

_Original: https://stackoverflow.blog/2026/11/25/when-ai-writes-the-code-what-counts-as-evidence/_

Early in my career, a senior engineer showed me how to execute PHP from the command line instead of bringing up the entire web application to check a small change. That lesson changed how I approached debugging because I had learned a better method. Software teams preserve that kind of learning through conversations, code reviews, troubleshooting notes, and answers from people who have encountered a problem before. As coding agents perform more of the investigation themselves, I worry that we may get the patch while losing the lesson. An agent can encounter an error, search for an answer, try several remedies, discover a working route, and quietly move on. The developer receives changed files and a reassuring summary; the investigation often disappears.

That is a bigger problem than whether any single AI-generated pull request should pass its validation checks. Software engineering depends on a shared memory of failures: what went wrong, which diagnoses misled us, what finally worked, and which conditions made the difference. If agents solve these problems in private sessions that no one can search, we risk producing more code while keeping less useful knowledge for the next engineer.

Stack Overflow's 2026 Developer Survey gives the tension some context. Among respondents asked how their usage of Stack Overflow had changed, 64.1% said they visit less often for simple questions and 28.9% reported asking fewer questions. Those are self-reported behavior changes rather than proof that AI agents caused a loss of institutional knowledge. The same survey found that 48% of respondents considering trust in AI said they trust the output when they can easily verify it. These results suggest a useful direction for developer tools: making answers and their supporting evidence easier to inspect and retrieve.

When I review code, I want to know what work led to the patch. The useful artifact is a compact explanation connected to real events. This is the structure of a good troubleshooting answer whether it lives on Stack Overflow, an internal Q&A site, or an engineering runbook.

A deliberately staged case in the public grader-issue-lab repository makes the value of a failure record concrete. In [pull request #10](https://github.com/CodeTelemetry/grader-issue-lab/pull/10), organization lint and unit checks passed, as did the repository integration check, but the issue-specific authorization test failed. The code still raised ``KeyError`` for unknown order IDs, revealing whether an ID existed, while access to another customer's order was denied. The agent changed the implementation so both cases produced ``AccessDenied``, reran the required checks, and obtained a passing gate. A final success report would have hidden the more instructive fact: the acceptance test caught a behavioral distinction the other checks did not exercise.

The [store’s unit test](https://github.com/CodeTelemetry/grader-issue-lab/blob/0254d8f621126826af1ff9f2f9062902ae42345b/tests/unit/test_store_and_money.py) deliberately expects `KeyError` for a missing order, while the [integration test](https://github.com/CodeTelemetry/grader-issue-lab/blob/0254d8f621126826af1ff9f2f9062902ae42345b/tests/integration/test_order_flow.py) covers a customer reading their own order. The [authorization acceptance test](https://github.com/CodeTelemetry/grader-issue-lab/blob/0254d8f621126826af1ff9f2f9062902ae42345b/tests/acceptance/test_authorization.py) compares missing and foreign orders and requires the same exception and message. [The repair](https://github.com/CodeTelemetry/grader-issue-lab/commit/57df0de277d32ce1f7db7abf492a050be79c48e8) catches `KeyError` in `get_order_for_customer` and raises `AccessDenied("order not found")`, leaving the storage contract and acceptance test unchanged. A reusable explanation could link those tests to the repair and tell the next contributor where to look: the function enforcing customer access.

The record preserves a precise security expectation that another contributor or agent may need: unknown orders and unauthorized orders must not be distinguishable to the caller. Recording the failed acceptance case, the reason it matters, and the subsequent verified change creates a small piece of reusable engineering knowledge.

Consider an integration test that times out while connecting to a database. The string "connection timed out" could describe many unrelated root causes. A relevant knowledge match needs details about the driver, runtime, and diagnostic commands already attempted. Without that context, semantic search may find an extremely plausible answer to a different failure. The same issue arises with stack traces, build exceptions, permission errors, and flaky test assertions.

I've been exploring a product design that begins with failure facts captured from coding-agent sessions. The intended workflow groups recurring errors within the appropriate permissions, searches existing authorized knowledge sources, and presents likely matches with source citations and resolution status. When no suitable match exists, it drafts an answerable question for review. When an engineer eventually supplies a verified answer, the system could link that answer to future occurrences of the same kind of failure. This is a direction under development.

Automatically turning every error cluster into a new forum post would reproduce one of the oldest problems of technical Q&A: duplicates with slightly different wording and no maintained answers. A system should search first, recognizing the difference between an accepted answer that still applies, an obsolete workaround, and an unanswered thread. Similarity alone is not enough to declare a problem solved, particularly when the language or software version differs.

When a new question is appropriate, the agent's session can provide a better draft than a bare exception string. It can summarize expected and actual behavior, environment versions, a minimal reproduction, and what was already tried. It must remove secrets, sensitive source code, customer data, and anything the destination's readers are not authorized to see. It should also be candid about what is still unknown. A question with a reliable reproduction is an invitation for someone to help; a made-up diagnosis is another misleading search result.

An initially useful context is a company's private engineering knowledge repository, where administrators control the permitted sources, review modes, and posting identity. An unresolved failure should become a question; a confirmed reproducible defect might need an issue; and a validated fix might deserve a durable runbook. These are distinct forms of knowledge, and choosing among them matters more than the volume of content produced.

Observability is useful because it distinguishes what an agent proposed from what it actually did. A trace can show the command that ran, the failure returned, the tool or environment used, and whether a later edit made the result stale. It can also expose repetitive attempts that consumed resources without making progress. For reusing knowledge, this means we can distinguish "someone suggested this command" from "this command produced this result under these conditions." That is the kind of evidence that allows the next developer to verify, challenge, and improve an explanation.

Today an agent may finish a task and leave its investigation behind; tomorrow another agent can encounter the same failure and begin from zero. If a reviewed explanation is associated with the error's context, the next agent can retrieve it at the point where it encounters the failure. A human correction can then become a reusable improvement in the development environment.

For this authorization case, a later agent adding a customer lookup could inspect the access contract and add a check covering both missing and foreign orders. It would need to exercise the new lookup after its final edit and connect the result to that revision.

I would evaluate this by what actually happens during later sessions. Did the next agent find the relevant answer, did the resolution apply to its environment, and was the repeated investigation shortened or avoided? Did an engineer confirm the suggestion helped, and did the same error recur after the supposed fix? Counting questions created is a poor success metric; so is counting answers synthesized by AI. Success means developers and agents solve recurring problems more effectively because the team retained what it learned.

Not every command that eventually succeeds tells us why it succeeded. An agent might change both an application and its test assertion and conclude that it fixed the original problem. If every recovered session automatically became a knowledge-base article, the system could fill with plausible but wrong conclusions. A person should be able to correct an overly broad explanation, add environment constraints, flag an obsolete workaround, and verify the actual root cause. The record should distinguish an idea that seems plausible, a workaround observed once, a fix reproduced independently, and an answer accepted by someone with domain expertise.

Human review keeps technical knowledge useful after the immediate incident has passed. Agents can prepare sanitized reproductions, group related errors, find likely duplicates, and direct the question to an appropriate expert. Humans contribute system context and the judgment needed to turn an observation into a credible explanation. That would extend Stack Overflow-style collaboration into the work agents already perform privately.

The lessons I learned as a junior engineer about testing stayed with me because another engineer showed me a better way to investigate a problem. Coding agents can perform remarkable amounts of investigation without a human watching every step. We now have an opportunity to preserve the parts of that investigation that would have been worth sharing with a colleague. A working patch is one output of a development session; a reusable explanation may be another, and sometimes it is the more valuable one.

## References and further reading

[Stack Overflow Developer Survey 2026 — AI and developer community behavior](https://survey.stackoverflow.co/2026/community/data/so-change)

[2026 Developer Survey — trust in AI outputs dataset](https://survey.stackoverflow.co/2026/ai/data/ai-trust)

[The results of the 2026 Developer Survey — Stack Overflow Blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)

[Original company essay — More Confidence, Not More Code Review](https://codetelemetry.com/blog/more-confidence-not-more-code-review)

[Reproducible development-session validation lab](https://github.com/CodeTelemetry/grader-issue-lab)

These articles are licensed under a Creative Commons Attribution-ShareAlike 4.0 International license.

creativecommons.org/licenses/by-sa/4.0/deed.en
