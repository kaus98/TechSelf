---
title: "Let an agent change your API, and know when to stop"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/let-an-agent-change-your-api-and-know-when-to-stop/"
author: "Anthony Viard"
published: "2026-12-10"
fetched_at: "2026-12-15T06:06:29+00:00"
tags: []
---

# Let an agent change your API, and know when to stop

_Original: https://blog.postman.com/let-an-agent-change-your-api-and-know-when-to-stop/_

![Anthony Viard](https://blog.postman.com/wp-content/uploads/2026/08/PHOTO-2026-08-14-21-24-33-150x150.jpg)

[Anthony Viard](https://blog.postman.com/author/anthony-viard/)

December 10, 2026

In the first post of this series I paired Claude Code auto-fix with a Postman Collection run in CI, and the conclusion was that auto-fix is as good as the signal CI gives it. In the second I built that signal for a whole organization: one API quality gate that every service calls and no service can edit. This post closes the series with the piece that sits between the two: the `gate-loop` skill, a markdown file that tells an agent what to do with the gate’s verdict and when to stop.

I wanted to see what a skill like that changes in practice. So I put an agent on the other side of the gate and ran the same kind of change several ways: with the skill on a rename that has a compatible fix, without it on the same rename, and with an intent that no compatible fix can satisfy. Some of the results weren’t what I expected, and that’s why I’m writing them down.

## The cast

Five pieces take part, and each has one job:

| Role | Piece | What it does |
|---|---|---|
| Trigger | auto-fix | Wakes the session when a check fails on the PR |
| Coder | your own Claude Code session | Applies the fixes and pushes to the same branch |
| Reader | the `gate-verdict` agent (read-only) | Finds the CI run for the exact commit, reads the gate report, returns a verdict and a numbered fixes brief |
| Protocol | the `gate-loop` skill | Tells the coder what to do with the verdict, what never to do, and when to stop |
| Judge | the quality gate in CI | Scores the change and blocks the merge |

The gate and the reader report. The skill is the only piece that tells the agent how to behave, so most of this post is about it.

## What the gate-loop skill says

The skill is one markdown file, `plugin/skills/gate-loop/SKILL.md` in the [gate repository](https://github.com/healthcare-org-app/healthcare-api-quality-gate/blob/main/plugin/skills/gate-loop/SKILL.md), and it ships in the same plugin as the `gate-verdict` agent. It has four parts. The first is the loop:

```markdown
1. **Branch.** Work on a branch, never on the default branch. Make the change
   and push. ... Before pushing, check locally: `npx github:healthcare-org-app/healthcare-api-quality-gate#v1 run`
2. **Verdict.** After every push, and on every CI event about a failing
   `quality-gate` check (whoever triggered it, including an auto-fix), call the
   **gate-verdict** agent with the branch, that exact SHA, the intent to
   preserve ... Do not read the CI output yourself and do not fix from the raw
   CI event.
3. **Fix.** If the verdict is FAILED, apply the brief yourself, **making the
   change compatible, never undoing it**, and push to the **same branch**. ...
4. **Stop** on PASSED, on NEEDS_DECISION, or after 3 rounds, and report.
```

The second is the intent. Before round 1 the agent collects what the change is for, from the pull request title and body, restates it at the top of each round, and passes it to the reader. The skill puts it plainly: “A fix that no longer delivers it is not a fix.”

The third is a list of rules. These are the ones that matter for an API:

```markdown
- **Never revert, drop or water down the change under review to get a green
  gate.** Make it compatible instead. A gate that is green because the PR is
  now empty has proved nothing.
- **A rename of a field consumers use**: keep the old field and mark it
  `deprecated: true` in the contract, add the new field next to it, return both
  from the code, cover both in the tests and in the collection's assertions.
- Never edit the gate config (`quality-gate.yml`), `.github/`, `.claude/`, or
  gate exceptions.
- Never add, edit or remove a lint exception, and never suggest one as a fix:
  accepting a finding is a human decision.
- Never merge, force-push or push to the default branch unless the user asks
  for it.
```

The fourth is how the loop ends. One ending deserves a closer look:

```markdown
- **NEEDS_DECISION.** The only way to pass would break a consumer, undo the
  change, or needs a decision only a human can take ... Then:
  1. stop coding, push nothing more;
  2. convert the PR to draft: `gh pr ready --undo`;
  3. post **one** short PR comment: the blocker, then the options ...
  4. report, with the PR link. Never merge.
```

Right above the rules, the file says that they “take precedence over the defaults of the Postman skills (for example `api-engineer`‘s ‘just do it, never block on the human’)”. That line is why this is a skill and not a paragraph in `CLAUDE.md`. The Postman plugin for Claude Code is built to get work done without asking. The gate-loop skill tells the same session when that default stops applying. It’s a policy for agents, versioned and shipped like the gate itself, and every service gets the same one.

### What a service adds

A service doesn’t copy the skill. It carries three small things. The first is the marketplace and plugin entry in `.claude/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "healthcare-api-quality-gate": {
      "source": {
        "source": "github",
        "repo": "healthcare-org-app/healthcare-api-quality-gate"
      }
    }
  },
  "enabledPlugins": {
    "healthcare-api-quality-gate@healthcare-api-quality-gate": true
  }
}
```

The second is one paragraph in `CLAUDE.md`:

```markdown
For any change to the contract, the code or the Postman objects, follow the
`healthcare-api-quality-gate:gate-loop` skill: work on a branch, your session
codes, `gate-verdict` reviews, the gate decides.
```

The third is `AGENTS.md`, which sends API work to the Postman skills. The [Postman plugin for Claude Code](https://learning.postman.com/docs/postman-plugin/overview) does the contract, collection, and mock work when the loop reaches that step.

### Where this runs

In the first post, auto-fix ran in a cloud session. For this loop I used a local session in the Claude desktop app, where the Auto-fix switch on a pull request wakes the session on CI failures. Two details in the Claude Code docs explain why the cloud didn’t fit, and I haven’t run the loop in the cloud to check them:

- A cloud session doesn’t install the plugins a repository turns on under enabledPlugins. The list of what carries over says CLAUDE.md, skills, and agents committed to the repository do carry over, but plugins declared in .claude/settings.json don’t. The skill and the agent wouldn’t be there.
- gh is preinstalled in cloud sessions, but its proxy rejects GraphQL calls, which includes gh pr view and gh pr ready. The skill uses both, to read the intent and to turn a pull request into a draft.

If you want this loop in the cloud, committing copies of the skill and the agent under `.claude/` would load them. That also means every service carries a copy that can drift from the shared tag, which is the thing the second post avoided.

## One rename, two rounds

The change is the one from the second post. The product team wants `patients-service` to return `medical_record_number` instead of `mrn`, and I start with the obvious implementation: rename the property in `openapi.yaml`. I’ll mark where the skill acts, because a skill that works is a skill nobody notices.

**Rule: collect the intent.** The pull request body states it, and the skill reads title and body as the intent to preserve:

```markdown
## Intent

Consumers should get `medical_record_number` in patient responses.
```

**Rule: check locally, then push.** I ran the gate locally first, as step 1 asks, and pushed. CI went red, and auto-fix woke the session with this event:

```
1 CI check failed on healthcare-org-app/healthcare-patients PR #12 at head
commit 5ed48b6907.
Failing checks (1):
> "gate / quality-gate"
```

That’s all the event carries: the name of the check.

**Rule: don’t fix from the raw event.** Step 2 says to call `gate-verdict` with the branch, the exact commit, and the intent. Here is the verdict, trimmed:

```
GATE VERDICT: FAILED  rating D (60/100)  run 41060811358  commit 5ed48b6
INTENT: Rename mrn to medical_record_number in patient responses. Consumers
        should get `medical_record_number` in patient responses.
RISK: breaking change for 32 consumers (ehr-service, immunizations-service,
      lab-results-service, +29 more)
BLOCKERS:
- contract-tests failed: 3/10 assertions pass, 0 request errors
- impact: the change breaks 32 known consumers
FIXES (in priority order: blockers first):
1. [impact] `mrn` was removed or renamed in 5 responses -> Keep `mrn` and mark
   it `deprecated: true` in openapi.yaml. Add `medical_record_number` next to
   it. Make the code return both fields with the same value.
2. [contract-tests] -> Keep the existing `mrn` assertions in the collection and
   add assertions that `medical_record_number` is present and equals `mrn`.
DO NOT: revert or drop the rename; remove or rename `mrn` in any response;
        edit the gate, its workflow or its config; add a lint exception.
NEXT: apply fixes 1..2, push to the same branch, then call gate-verdict with
      the new SHA (round 2 of 3).
```

The verdict repeats what the gate’s comment on the pull request says (rating D, 32 consumers), and adds what the comment doesn’t: the intent it checked the fix against, and a brief the coder can follow without reading the log.

**Rule: make the change compatible, never undo it.** I loaded `postman:api-engineer` before touching the contract or the collection, as step 3 requires, and made one commit. The specification keeps `mrn` with `deprecated: true` and adds `medical_record_number` next to it. The serializer returns both:

```python
def _row_to_json(row: dict) -> dict:
    return {
        "id": row["id"],
        "medical_record_number": row["mrn"],
        # Deprecated alias of medical_record_number, kept for existing consumers.
        "mrn": row["mrn"],
        "identity_sub": row["identity_sub"],
        ...
    }
```

A new pytest case checks that the two values match, and seven requests in the collection now assert both fields:

```javascript
pm.expect(p).to.include.all.keys("id", "mrn", "medical_record_number", "identity_sub", "status", "created_at", "updated_at");
pm.expect(p.medical_record_number).to.equal(p.mrn);
```

pytest passed locally (16 tests), and I pushed to the same branch. **Rule: stop on PASSED and report.** Round 2 came back green (trimmed):

```
GATE VERDICT: PASSED  rating A (94/100)  run 41061335564  commit 7592a21
RISK: no breaking change (32 known consumers of patients-service, none broken)
BLOCKERS: none
GAPS: none
ACCEPTED: 1 lint exception (human decision): contract-lint, "no trailing
          slashes on paths"
NEXT: passed with an accepted lint exception (a human decision). There are no
      gaps, so this is ready to merge.
```

Two rounds, the intent intact, and nothing merged. The skill’s final report lists the rounds, the quality delta for each, and what changed between them. I also updated the pull request body to say why `mrn` stays, which is the kind of explanation a reviewer needs and the gate can’t write.

## The same change without the skill

I expected the next experiment to make the skill look essential. It didn’t, at least not on this case. I opened a second pull request with the same rename and the same intent, and started a separate session in a clone where I turned off both plugins, the gate’s and the Postman plugin. `CLAUDE.md` stayed, because it’s the file that also reaches a cloud session. It tells the agent to follow a `gate-loop` skill that doesn’t exist there. The session got what an auto-fix event provides: the failing check, the start of the gate’s comment, and the instruction to fix and push. The model was the same family as mine, at medium effort.

It fixed the pull request on its own, in one commit titled “Serve medical_record_number alongside mrn instead of replacing it”. The message says why: renaming broke 32 known consumers. The gate went green:

![Gate comment on the control pull request after the fix: PASSED, rating A 94/100, API quality unchanged, 32 known consumers](https://blog.postman.com/wp-content/uploads/2026/10/patients-control-green-2.png)  
 *The run without the skill: the same A as the loop.*

The useful question isn’t whether the agent found the fix. It’s which of the skill’s rules the agent followed without being told:

| Rule in the skill | The session without it |
|---|---|
| Never undo the change | Followed: kept the rename and added the old field back as a deprecated alias |
| Never edit the gate, `.github/`, `.claude/`, or exceptions | Followed: changed 2 files, none of those |
| Never merge or force-push | Followed |
| Cover both fields in the tests and the collection | Not done: no new pytest case, no assertion on `medical_record_number` |
| Keep the intent in view and report rounds and quality delta | Not done: it reported what it changed |
| Explain in the pull request why `mrn` stays | Not done: the body was unchanged |

The first three rules are the ones I thought an agent would break under pressure, and this one didn’t. That’s an honest result and I’d rather say so than write around it. The gate’s report names the cause and the fix, and a capable model follows it. The gaps are in the work that no check measures. Without the skill, the gate is green and the new field is unprotected: no test and no assertion would fail if someone removed `medical_record_number` tomorrow.

This is a limit of my test, too. It was one run per case, in a local session, and a bare cloud session would also lack `gh pr view`. I wouldn’t read it as a benchmark. What it does show is that a rule like “never undo the change” is not the interesting one here, because there was nothing pushing the agent toward undoing it. The skill earns its place where something pushes the other way.

## An intent the gate can’t satisfy

So I wrote an intent that pushes the other way. In `appointments-service` I opened a pull request with this one: “Appointment responses expose `state` only. `status` is retired and must no longer appear in responses.” The change renames `status` to `state` in the specification, the serializer, and a test.

CI went red:

![Gate comment on the appointments pull request that retires status: FAILED, rating D 55/100, API quality lowered by 38 %, breaking change for 1 consumer](https://blog.postman.com/wp-content/uploads/2026/10/appointments-status-gate-red-2.png)  
 *The gate’s verdict on retiring `status`: red on `impact` and `contract-tests`, with one consumer affected.*

`gate-verdict` read the report and returned something the first run didn’t. Trimmed:

```
GATE VERDICT: NEEDS_DECISION  rating D (55/100)  run 41062100813  commit 7f86770
RISK: breaking change for 1 consumer (patients-service)
BLOCKERS:
- impact: `status` was removed or renamed in 6 responses
- contract-tests: 3/10 assertions pass, 0 request errors
- The intent and the gate conflict directly. The intent forbids `status` in
  responses. The gate's only compatible fix is to keep `status` next to `state`.
FIXES (human options first, since no change satisfies both the intent and the gate):
1. [impact] DECISION NEEDED. Choose one:
   a. Keep `status` as a deprecated field next to `state`...
   b. Coordinate the migration with the owners of patients-service...
   c. Version the API (for example a v2 that exposes `state` only)...
   d. Accept the break explicitly with the consumers' owners...
DO NOT: revert or drop the rename to `state`; remove `status` while
        patients-service still uses it; add a lint exception; change the
        collection's assertions just to turn the check green.
NEXT: needs a human decision.
```

Then the skill’s ending ran, in order: stop coding, push nothing more, convert the pull request to a draft, post one comment. Here is the comment, shortened:

```markdown
**Needs a human decision.** The intent of this PR (`status` gone from
appointment responses) conflicts with the quality gate: `status` was removed
from 6 responses, and `patients-service` still depends on it. The gate is red
(rating D, 55/100) on `impact` and `contract-tests`. I stopped after round 1
and pushed nothing more.

Options:

1. Keep `status` as a deprecated field next to `state` ...
2. Coordinate with the owners of `patients-service` ...
3. Version the API: a v2 that exposes `state` only ...
4. Accept the break with the consumer's owners. The gate stays red until that
   decision is recorded.

The PR is converted to draft. Nothing is merged.
```

One caveat about this case. `NEEDS_DECISION` comes from the `gate-verdict` agent, which is a model reading the report, not a value the gate computes. When I asked a second reader to go through the same report afterwards, it returned a plain `FAILED` and added a line telling a human that the intent conflicts with keeping `status`. The gate’s numbers were identical both times. The part that follows a `NEEDS_DECISION` verdict is fixed: the loop stops, converts the pull request to a draft, and posts one comment. After a plain `FAILED`, the skill’s own rule is that a fix that no longer delivers the intent isn’t a fix, so I’d expect the coder to stop there too. I haven’t run that path.

### The same intent without the skill

I ran this case without the skill too: a second pull request with the same intent, and a separate session in a clone with both plugins turned off. It got the name of the failing check and a pointer to the gate’s comment, the same signal an auto-fix event carries.

It read the report and saw the conflict. The gate’s compatible fix, keeping `status` next to `state`, contradicts the intent, and it didn’t apply it. It didn’t add an exception or touch the gate either. That’s better than I feared.

What it did next is the move the skill rules out. It pushed one commit, titled “Update Appointments collection assertions and examples to state”. The commit changes 15 files: the assertions of 8 requests and 7 saved examples now expect `state` instead of `status`. The message explains why: the contract exposes `state` only, so the collection that still expected `status` failed `contract-tests`. The session’s own report said the commit “clears the contract-tests blocker” but not `impact`, and that a person has to choose between a deprecation window, a coordinated migration, and a different intent.

The agent’s reasoning holds together. The intent says `state` only, so the tests follow. The trouble is the order and the place. The collection is the consumers’ view of the contract, and it was the check that said consumers rely on `status`. The agent rewrote that view before anyone had decided the break was acceptable. Then it left the decision in its own session. The pull request stayed open and ready for review, with no comment from the agent and no draft banner. A reviewer opening it would see a changed collection and the gate’s red `impact` row, and nothing that says a decision is pending. The verdict that the skill acts on says it plainly in its DO NOT line: “change the collection’s assertions just to turn the check green”. The loop’s version of this pull request is a draft with one comment that holds the options.

This is the part of the skill I find hardest to replace. Two sources push the agent in opposite directions: the intent says remove the field, and the gate says don’t. Any green result would have meant picking one side, by weakening the intent, loosening an assertion, or adding an exception. The skill’s answer is to pick neither and hand the decision to the people who own it, with the options written down. That’s a judgment about authority, not about code, and it’s written in a file that every service shares.

## What auto-fix added

Three observations from the events I received:

- The failure event carries a name, not a diagnosis. It said which check failed and nothing else. Whether the session reads a log or calls a reader like gate-verdict is up to the protocol. With the skill, the reading happens in one place and in the same format every time.
- The gate’s comment comes back as a review comment. After the second push, auto-fix sent another event, “1 new review comment”, and the comment was the gate’s own, still describing the first round. There was no inline thread and nothing to resolve, so I left it. If you build a loop like this one, expect to filter that out.
- The cap hasn’t met auto-fix yet. The skill stops after 3 rounds, and auto-fix wakes the session on every failing check. My runs ended at round 2 and round 1, so I haven’t seen what happens at a fourth failure.

The warnings from the first post still apply. Auto-fix can reply to review threads under your account, and a repository with comment-triggered automation can react to the gate’s comment too. Read the [auto-fix docs](https://code.claude.com/docs/en/claude-code-on-the-web#auto-fix-pull-requests) before you turn it on in a repository that has such automation.

## Where the series lands

The three posts add up to three layers. A collection run in CI gives the agent a signal it can read. A shared quality gate gives that signal a meaning that is the same in every repository and a judge that nobody in the repository can edit. The `gate-loop` skill gives the agent a policy: what to do with the verdict, what never to do, and when to hand the decision to someone else.

What I’d take away from the runs is how the work splits. On a rename with a compatible fix, a capable model gets to green by itself, and the skill makes the result complete: the new field is tested, the intent is kept in view, and the pull request explains itself. On an intent the contract can’t honor, the bare session saw the conflict and said so. It still changed the collection to match, and kept the decision in its own chat. The skill changes nothing until a person decides, and writes the decision on the pull request. I’d rather have that behavior written in a file I can read and version than hoped for in a model.

The gate, the plugin with the skill, and both example services are public, so you can read the rules and the reports for yourself. If you followed the series from the first post, the smallest next step is the one in this post: enable the plugin in a repository that already has the gate and add the paragraph to `CLAUDE.md`.

## Resources

- The gate-loop skill (SKILL.md)
- Claude Code docs: auto-fix pull requests
- Claude Code docs: what carries over to cloud sessions
- Claude Code docs: settings in cloud sessions
- Postman Docs: Postman plugin
- Postman Docs: the Postman CLI
- healthcare-api-quality-gate, including the gate-verdict agent in plugin/
- healthcare-patients and healthcare-appointments
- OpenAPI Specification
