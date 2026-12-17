---
title: "Closed Loop: Localize, Analyze, Prevent - Security Loop Series, Part 5"
source: "Cisco Blogs"
source_id: "cisco-blogs"
category: "company"
url: "https://blogs.cisco.com/cisco-devnet/security-loop-closed-loop-part-5"
author: "Julio Gomez,"
published: "2026-12-15"
fetched_at: "2026-12-16T10:31:31+00:00"
tags: []
---

# Closed Loop: Localize, Analyze, Prevent - Security Loop Series, Part 5

_Original: https://blogs.cisco.com/cisco-devnet/security-loop-closed-loop-part-5_

It’s Tuesday morning again.

Back in Part 1 of this series, an advisory landed in your inbox: CWE-22, path traversal, in code you ship. The advisory told you *what* kind of bug exists. It didn’t tell you *where*, it didn’t tell you whether you’re *actually exposed*, and it certainly didn’t promise that the next developer, or the next AI coding assistant, wouldn’t write the same bug again next month.

Three questions hiding inside one advisory. Over the last four posts, each one got its own answer, and the last one got a stress test:

- Where should I look? Antares, Cisco’s 1B-parameter localization model, investigates a repository on your laptop and returns a ranked shortlist of likely-vulnerable files, with nothing leaving the machine.
- Is it real? Foundry, a governed harness built from Cisco’s security spec, analyzes code with the LLM you already trust, and refuses to call anything confirmed unless its citations resolve against the bytes on disk.
- How do we make sure it never comes back? Project CodeGuard puts security rules inside AI coding assistants, and Foundry’s flywheel writes new ones from the lessons it learns in your own code.
- Does that prevention actually work? In a blind, controlled experiment, the rules Foundry learned took an AI agent from writing a spoofable trust check in 8 of 8 attempts to 0 (or 1) in 4, once we made sure the rules were actually being loaded.

Each of them is useful alone. This post is about why they’re far more valuable together, and about the honest edges of that claim. Let’s close the loop.

---

## One loop, three specializations

Here’s the whole system in one page:

```
   advisory: a CWE that may affect your code
            │
            ▼
   ┌────────────────┐               ┌────────────────┐
   │    ANTARES     │──shortlist───▶│ FOUNDRY + LLM  │──▶ verified findings
   │    localize    │   of files    │    analyze     │    (you fix them)
   │                │               │                │
   │ "which files?" │               │ "is it real?"  │
   │ local 1B model │               │ evidence gate  │
   │ ~30 s, offline │               │ provenance     │
   └────────────────┘               └────────────────┘
            ▲                          │          ▲
            │                rule gaps │          │ new detection rules
            │                          ▼          │ (Foundry gets sharper)
            │                   ┌─────────────┐   │
            │                   │ synthesize  │───┘
            │                   └─────────────┘
            │                          │ new prevention rules
            │                          ▼
            │                 ┌─────────────────┐
            │                 │    CODEGUARD    │
            │                 │     prevent     │
            │                 │                 │
            │                 │  "never again"  │
            │                 │  rules in every │
            │                 │  AI assistant   │
            │                 └─────────────────┘
            │                          │ assistants stop
            │                          ▼ writing the bug
            │          fewer of these bugs in your code
            │                          │
            └──────────────────────────┘
               so the next advisory finds less
```

Read it top to bottom. The advisory goes in, Antares narrows it down to a shortlist, and Foundry tells you what’s real. Then two lessons flow back. New detection rules make Foundry sharper for the next run. New prevention rules go into every AI assistant through CodeGuard, so fewer of those bugs get written at all.

The point isn’t that three tools run in sequence. It’s that **each one’s output is exactly the next one’s input**, and that each one covers the others’ weakness:

- Antares is cheap but noisy. On its own it finds the right file about one time in three, and it can’t tell you whether anything there is exploitable. Foundry turns its hunches into verified findings or rejects them.
- Foundry is rigorous but expensive. On its own, a full Langflow sweep cost two million tokens. Antares tells it how to optimize that spend and where to focus.
- Detection alone is a treadmill. Foundry finds a class of bug, and tomorrow an AI assistant writes it again somewhere else. CodeGuard turns each lesson into prevention, so the next evaluation has less to find. And as Part 4 showed, the lessons that matter most are the ones only your own code can teach, because models already handle the textbook classes.

Cheap localization narrows the scope, governed analysis proves what’s real, and prevention compounds. Let me show you the loop running on real code.

---

## The loop, end to end, on real code

For the end-to-end demonstration I needed a target that’s real application code and small enough for Antares (more on why that matters in a moment). OWASP’s [PyGoat](https://github.com/adeyosemanputra/pygoat) is both: a 1.1 MB Django application, 70+ Python files, full of the patterns real applications get wrong.

One honest note before we start. The advisory I fed the recorded run was **CWE-78, OS command injection**, not the CWE-22 from Part 1’s story. The loop is identical for any weakness class, and you’ll see in a moment that path traversal turned up anyway.

### Step 1: Localize (Antares, 22 seconds, zero tokens)

I asked Antares, running locally on my M1 MacBook, which PyGoat files were likely affected by CWE-78. Twenty-two seconds later it answered `introduction/mitre.py`, and it was right: line 233 runs `subprocess.Popen(command, shell=True)` on a user-controlled field.

I tried it against four weakness classes to keep myself honest:

| Advisory | Antares pointed at | Verdict | Time |
|---|---|---|---|
| CWE-78, shell injection | `introduction/mitre.py` | Correct | 22 s |
| CWE-94, code injection | `introduction/mitre.py` | Correct, `eval()` at line 218 | 28 s |
| CWE-89, SQL injection | `PyGoatBot.py` | Partial: SQL-related, but the main raw query lives elsewhere | 43 s |
| CWE-502, deserialization | nothing | Miss: ran out of commands budget (15) without submitting | 56 s |

Two right, one partial, one miss. That’s consistent with the roughly one-in-three hit rate from Part 1, and it’s exactly why the next step exists.

### Step 2: Expand, then analyze (Foundry, governed)

Remember Antares’ one-in-three hit rate from Part 1. Using its picks as an *exclusive* filter would cap Foundry’s recall at about a third: you’d pay for a rigorous pipeline and then blindfold it.

So the integration doesn’t take Antares literally. It **expands** each pick to its neighborhood, every Python file in the same directory, on the bet that Antares identifies the right *area* more often than the exact file, and that vulnerabilities cluster within modules. For PyGoat that meant all Python files in the `introduction` folder: **128 units instead of the whole app’s 180**.

Then Foundry runs **all 13 of its rules** on that area, not just the one in the advisory. The advisory narrows *where*; Foundry checks for *everything* there.

|  | Localized loop (Antares + Foundry) | Full Foundry sweep |
|---|---|---|
| Units analyzed | **128** | 180 |
| Foundry tokens | **295,189** | 420,358 |
| Wall clock | **~4.5 min** including Antares | ~6 min |
| Findings surfaced | 25 (23 confirmed) | 45 (42 confirmed) |
| Critical findings | 8 | 14 |
| Weakness classes | 9 | 11 |

The localized loop answered the advisory, confirming three shell-injection findings with every citation verified, **for 30% fewer tokens**. And because it ran every rule, it also confirmed hardcoded secrets, `eval()` on user input, MD5 password hashing, raw SQL, unsafe deserialization, SSRF and, yes, **two path traversals**: `open(os.path.join(dirname, user_input))` with no containment check. If that Tuesday CWE-22 advisory had been about this app, the loop would have handed you the answer as a bonus.

Now the trade-off, stated plainly. The full sweep found more: 45 findings and 14 criticals versus 25 and 8. Three of the missed criticals live in a part of the app Antares didn’t point at (`dockerized_labs`), which is the expected cost of narrowing scope. The other three were in files the localized run did analyze, but the model classified those functions differently in a different batch context. That’s LLM non-determinism, and it’s why the full sweep remains the authoritative posture check. **Localized is for speed when an advisory lands; full is for completeness when the budget allows.** They’re complementary, not interchangeable.

### Step 3: Prevent (CodeGuard)

Here’s the twist I didn’t expect when I started: **PyGoat produced zero rule gaps.** Every one of its findings, in both runs, matched a rule already in Foundry’s corpus.

That’s not the flywheel failing to turn. It’s the flywheel having *already* turned. Six of the full sweep’s 45 findings (sensitive-data exposure and error-information leaks) were caught by rules that didn’t exist until earlier turns of the flywheel learned them on Langflow, as I described in Part 3. A lesson paid for once on one codebase protected a completely different codebase for free.

The prevention side compounds the same way. PyGoat’s weakness classes (injection, hardcoded credentials, weak crypto, unsafe deserialization) are covered by Project CodeGuard’s core rules, which you install with a single copy into the repo. And the rules Foundry *synthesized* from Langflow and MLflow in Part 3, the proxy-header trust rule and the unchecked-index rule, aren’t Langflow or MLflow rules. They’re *your organization’s* rules. Part 4 showed what that means in practice: a rule learned from one Langflow function stopped an AI agent from trusting a spoofable Cloudflare header in a completely different service. Ship them through a shared rules repo or CodeGuard’s MCP server and every developer on every project gets them, including whoever writes the next PyGoat.

So the full answer to the Tuesday advisory looks like this: **22 seconds to know where to look, about four minutes to know what’s real with machine-checked evidence, and one committed file so nobody, human or AI, writes it again.**

---

## The operating envelope

I promised in Part 1 that I’d show you where Antares hits its wall. Here it is, because a loop is only as good as its weakest stage, and I’d rather you learn this from me than from a failed pilot.

**Antares struggles on big repositories.** I ran the localized loop on Langflow (about 175 MB) and MLflow (about 112 MB). Antares pointed MLflow at the wrong modules, nowhere near the artifact-storage layer where its real path-traversal CVEs live, and pointed Langflow at a settings file instead of the API handlers. Zero confirmed findings on either, versus 28 and 13 from full sweeps of the same code. Standalone queries on those repos hung or failed outright.

That’s not a bug; it’s documented. The [Antares paper](https://arxiv.org/pdf/2608.02407) shows localization accuracy falling sharply as repository size grows, close to the floor above 10 MB. A budget of 15 shell commands can’t cover a 100 MB codebase. Langflow and MLflow are more than 10x past that point.

**And it localizes well on small repos, even when there’s nothing for Foundry to flag.** On bottle, PyYAML and Werkzeug, all under 2 MB, Antares found the vulnerable module in under a minute in two of three cases. Foundry then correctly reported nothing, because, as Part 2 explained, those are libraries *implementing* dangerous APIs, not applications *misusing* them.

Put together, that gives a simple decision table:

| Situation | Repo size | What to run |
|---|---|---|
| Advisory lands, small service | under ~2 MB | The full loop: `localize --cwe CWE-NNN` |
| Advisory lands, medium repo | ~2–10 MB | The loop with wider expansion: `--expand parent` |
| Advisory lands, large monorepo | over ~10 MB | Skip Antares; full Foundry `run` with scoped globs |
| Periodic posture review | any | Full Foundry `run`, then `synthesize` |

Repo size only limits the localization step. Foundry’s evidence gate, provenance, deduplication and bounded stop, and CodeGuard’s prevention, work the same at any size. And many real organizations are exactly this shape: dozens or hundreds of small services rather than one giant repo. That’s where the full loop shines.

---

## How Cisco customers and partners can put the loop to work

Everything in this series is public, reproducible, and built on Cisco-originated open projects: [Antares](https://huggingface.co/collections/fdtn-ai/antares) weights on Hugging Face, the [Foundry spec](https://github.com/CiscoDevNet/foundry-security-spec) on GitHub, and [Project CodeGuard](https://project-codeguard.org/) at CoSAI. My two repos show you how to run them together:

- github.com/juliogomez/antares contains the Antares setup, the local serving scripts and the 499-repo benchmark.
- github.com/juliogomez/foundry contains the Foundry implementation, the whole integration (the localize, synthesize and prevention commands), and every stored run from this series.

Clone them side by side, and the `localize` command calls Antares for you.

Here’s how I’d roll it out.

**Week one: answer one real advisory.** Pick a small service and a weakness class you actually care about. Install CodeGuard’s core rules in the repo first. It’s a single directory copy and gives you prevention from day one. Run the localized loop with the offline mock backend to validate the plumbing for free, then go for real. Read the findings *and* the provenance log, and decide for yourself whether the evidence holds up.

**Month one: build the habit.** Run a full Foundry sweep on your most exposed service to establish a baseline posture. Wire the localized loop into your advisory intake, so every new CWE that names a dependency or pattern you use triggers a scoped, governed check instead of an engineer with `grep`. Review the `rule-gaps.jsonl` file weekly and run `synthesize` on the gaps that recur. Put every generated rule through a pull request: Part 3 showed why a human reads them first.

**Steady state: let it compound.** Keep a shared, versioned rules repository that holds both halves of every lesson: detection YAML for Foundry and prevention rules for CodeGuard. Distribute the prevention side to every assistant your developers use, through CodeGuard’s converters or its MCP server, and keep a canary rule in place so you know they’re actually loaded. Before a new rule goes out widely, run it through the prevention experiment from Part 4 with a few tasks based on the finding that produced it. Track one number over time: the share of new findings that fall into classes you already have rules for. If the loop is working, that number goes down.

**For partners,** this is a repeatable, auditable offering rather than a one-off scan:

- An advisory-response service that runs locally, inside the customer’s trust boundary.
- A governed assessment where every confirmed finding comes with machine-checked evidence and a provenance trail.
- A deliverable that keeps working after the engagement ends: a growing set of prevention rules that protects the customer’s developers every day, with measured evidence that they change what the customer’s assistants write.

And it all runs on models the customer already trusts, including a localization model that never sends their code anywhere.

---

## What I am not claiming

**This is a reference implementation, not a product.** My Foundry repo is a teacher. For a real security program, build your own implementation from the Foundry spec and use my repo as one worked answer to each of its design decisions.

**The loop doesn’t prove exploitability.** Nothing in this series was marked “exploited”. That needs a live testbed and a role I deliberately didn’t build.

**The end-to-end numbers come from one small application.** PyGoat is a realistic Django app, but it’s one data point. The localized loop’s 30% token saving will be larger on repos where Antares can narrow to a smaller fraction of the code, and the loop doesn’t apply at all on large monorepos until localization models get better at scale.

**Prevention is measured, but narrowly.** Part 4’s experiment is one model, one assistant and a small task set, and it covered the proxy-trust rule far better than the parsing rule. It shows the learned rules can change what an assistant writes. It doesn’t tell you by how much for your models and your code. That’s why the harness is in the repo.

---

## The next advisory finds less

Let’s go back one last time to that Tuesday morning.

Without the loop, the advisory costs an engineer, a coffee, and two hours of `grep`, followed by an argument about whether a match is real, followed by a fix, followed by the same class of bug turning up three months later in code an AI assistant wrote in four seconds.

With the loop, a star on your laptop points at the right corner of the repository in under a minute, without your code leaving the building. A forge works through that corner with the model you already trust, and hands you only what it could prove against the source, with a trail anyone can audit. And a guard takes what was learned and puts it in every developer’s editor, with evidence that it works, so the bug class you just paid to find becomes one nobody pays for again.

Then the next advisory arrives. And this time, there’s a little less for it to find.

That’s the Security Loop. Now go point it at your own code.

---

*Everything in this series is reproducible. The Antares side, including the benchmark sweeps, traces and CLI setup, lives in [github.com/juliogomez/antares](https://github.com/juliogomez/antares). The Foundry side, including every stored run, the `localize` and `synthesize` commands, and the generated rules, lives in [github.com/juliogomez/foundry](https://github.com/juliogomez/foundry). Start with `docs/LOCALIZER.md` for the integration, `docs/RESULTS.md` for every number in this post, and `docs/PREVENTION.md` for the prevention experiment.*
