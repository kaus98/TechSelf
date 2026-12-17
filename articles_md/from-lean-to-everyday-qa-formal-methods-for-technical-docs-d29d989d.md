---
title: "From Lean to everyday QA: Formal methods for technical docs"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/from-lean-to-everyday-qa-formal-methods-for-technical-docs"
author: "Karl Weinmeister"
published: "2026-12-15"
fetched_at: "2026-12-16T10:30:46+00:00"
tags: []
---

# From Lean to everyday QA: Formal methods for technical docs

_Original: https://cloud.google.com/blog/topics/developers-practitioners/from-lean-to-everyday-qa-formal-methods-for-technical-docs_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/formal-methods-for-tech-docs-hero.max-2500x2500.jpg)

#### How an SMT solver works with Gemini to catch subtle bugs in technical docs

You've probably seen [Lean](https://lean-lang.org/) in headlines about AI models solving hard math proofs, or recent research using proof assistants to verify library code. The same family of formal methods also works for everyday quality assurance on documentation. In this post, we show how you can pair a constraint solver with Gemini to catch subtle bugs in technical docs before they ship.

[Google Cloud documentation](https://docs.cloud.google.com/) covers more than 150 products and tens of thousands of code samples. At that size, a quota might change in one document while another stays stale, or a firewall example might miss an edge case. To catch those bugs automatically, we built a documentation checker that pairs Gemini with Z3, an open-source constraint solver. You can locally run the Python and [Z3](https://github.com/Z3Prover/z3) snippets in this post with the `pip install z3-solver` command. You can also point [Google Antigravity](https://antigravity.google) at this post to build a similar checker for your own docs.

### Proof assistants versus automated solvers

Proof assistants like Lean and Rocq verify step-by-step mathematical proofs against a small, trusted proof-checking core. They work well when you need a machine-checked certificate for a theorem or a security-critical parser, but it's heavy work to write proofs for every table or CLI snippet.

Automated constraint solvers that are based on [Satisfiability Modulo Theories (SMT)](https://theory.stanford.edu/~barrett/pubs/BT18.pdf) take a different path. They combine Boolean logic with math rules like arithmetic to hunt for contradictions or concrete counterexamples in milliseconds. With a solver like Z3, you encode the rules in code and call the [`check-sat`](https://microsoft.github.io/z3guide/docs/logic/basiccommands) command. It returns the `sat` result with an exact failing input if a bug exists, or the `unsat` result if no input can violate the rule.

### What an LLM catches and what it misses

To illustrate real bug patterns that an SMT solver has caught in Google Cloud documentation, we use a fictional cloud provider that's called Nimbus Cloud. This fictional provider keeps every example self-contained and runnable so you don't need access to internal Google Cloud configurations. First, we tested how far Gemini gets on its own with a plain doc-review prompt.

In short documents, Gemini caught every self-contained bug that we planted, such as a flipped throughput formula or a firewall rule that accidentally left SSH open. On longer guides, it still spotted prose contradictions. It missed a throughput cap that said "the greater of" instead of "the lesser of" and an alerting table where 7 days matched two rows, both of which were buried deeper in the document.

A plain review prompt also has no access to live backend configs or service catalogs. Because of that limitation, it missed a rate limit that had tripled since the doc was written, and a quickstart that tried to launch a GPU in a zone that doesn't carry that chip.

Checking contradictions across documents worked only because we could concatenate the whole test set into a single prompt. Across thousands of documents on every pull request, you can't fit the entire site into a context window, so you need a check that runs in milliseconds and gives the same answer every time.

In practice, a hybrid pipeline works best because each tool handles the work that it does best. As the following diagram shows, parsers extract structured data from tables, YAML files, and CLI flags, and Gemini extracts claims from prose into JSON. Z3 then verifies every invariant against your live specifications before a merge, and it returns counterexamples to Gemini so that Gemini can draft repairs and Z3 can verify them again.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/formal-methods-for-technical-docs-hybrid-pip.max-800x800.png)

### How Z3 solves a rule

Before we walk through full documentation checks, it helps to see how Z3 functions internally. Unlike a unit test or a fuzzer that throws random inputs at your code, Z3 doesn't brute-force values like `n = 1, 2, 3` in a loop. It reasons symbolically over the entire input space, whether that space covers unbounded integers or all of the 4 billion IPv4 addresses.

Z3 pairs a satisfiability (SAT) solver for pure Boolean logic (the operators `∧` for AND, `∨` for OR, `¬` for NOT, and `→` for implies) with specialized "theory" solvers for math, such as integer arithmetic and fixed-width bitvectors.

Say a Kubernetes cluster guide makes three statements about an integer node count n and two boolean flags, prod for production clusters and spot for low-cost preemptible virtual machines (VMs):

1. Production clusters require at least 3 nodes (`prod → n ≥ 3`).
2. Spot-only clusters are capped at 2 nodes (`spot → n ≤ 2`).
3. Enable Spot-only mode for production workloads (`prod → spot`).

To check whether a production cluster can follow all three rules at once, you encode them in Python:

```python
from z3 import Bool, Implies, Int, Solver

n = Int("nodes")
prod, spot = Bool("prod"), Bool("spot")

s = Solver()
s.add(prod)                       # Assume a production cluster
s.add(Implies(prod, n >= 3))      # Production requires >= 3 nodes
s.add(Implies(spot, n <= 2))      # Spot-only is capped at 2 nodes
s.add(Implies(prod, spot))        # Doc recommends Spot-only for prod
print(s.check())                  # unsat
```

When you call the `s.check()` method, Z3 runs a cooperative loop that's called [conflict-driven clause learning (CDCL)](https://en.wikipedia.org/wiki/Conflict-driven_clause_learning) between the SAT solver and the arithmetic theory solver. First, the SAT solver replaces each arithmetic check with a placeholder variable (`p₁` for `n ≥ 3`, `p₂` for `n ≤ 2`) and propagates implications: when the solver assumes that the `prod` flag is true, it forces the `spot` flag to be true, which forces both variables `p₁` and `p₂` to be true. Next, it hands the constraints `{n ≥ 3, n ≤ 2}` to the linear-arithmetic solver, which checks the bounds, sees that the inequality `3 ≤ n ≤ 2` is impossible, and sends back a learned conflict clause `¬(p₁ ∧ p₂)`. With no other branch left to try, Z3 returns the `unsat` result, proving the contradiction without ever testing a single concrete number.

When you flip the question and ask for a failing example instead (for example, "is there any valid input where the doc disagrees with the backend spec?"), the same loop finds a satisfying assignment across both solvers and returns the `sat` result along with an exact counterexample.

### Turning docs into constraints

You don't hand-translate thousands of Markdown documents into Python. Structured inputs like Markdown tables, fenced YAML and shell blocks, OpenAPI specs, and IAM catalogs each follow a defined syntax. Abstract syntax tree and schema parsers directly extract their rows, flags, and limits with no LLM call.

For freeform prose like "A vector index requires more than three rows," regexes break easily because the same limit can be phrased dozens of ways across sentences. Instead, Gemini reads the text and pulls out structured claims into a typed JSON schema:

```
{
  "metric": "vector_index_rows",
  "op": ">",
  "value": 3,
  "unit": "rows",
  "source": "analytics-quickstart.md:64"
}
```

A small compiler maps each JSON object into a Z3 constraint (`rows > 3`) and normalizes units like `TB` and `TiB` into bytes. Because Gemini only fills the claim schema and every counterexample keeps its original `file:line` location, you can check any flagged sentence against the source in seconds.

### Checking ranges, formulas, and units

Tier tables and performance limits are some of the easiest places for subtle arithmetic bugs to hide. Take an alerting lookback table in a fictional Nimbus Block Storage guide:

| Lookback window | Minimum evaluation interval |
|---|---|
| Up to 24 hours | 30 seconds |
| 24 hours to 7 days | 5 minutes |
| 7 days to 30 days | 1 hour |
| 30 days to 90 days | 6 hours |

Because the endpoints are written inclusively, "7 days" ends the second window and starts the third. An exact 7-day lookback, or 168 hours, matches both the 5-minute row and the 1-hour row.

Two other arithmetic bugs sit in the same fictional Nimbus Block Storage document:

- Max throughput: the greater of 2,000 MiB/s or provisioned input/output operations per second (IOPS) divided by 4
- Volume capacity: up to 10 TB (Overview) versus up to 10 TiB (Resizing)

The backend enforces "the lesser of," inverting min into max, and the 10 TB versus 10 TiB mismatch leaves a 9.95% gap.

In Z3, you can express both the documented rule and the backend spec as constraints and ask whether any valid input makes them disagree:

```python
from z3 import If, Int, Solver, sat

iops = Int("iops")
ratio = iops / 4

spec_max = If(ratio < 2000, ratio, 2000)   # min(2000, iops / 4)
doc_buggy = If(ratio > 2000, ratio, 2000)  # "the greater of"

s = Solver()
s.add(iops >= 1000, iops <= 100_000, doc_buggy != spec_max)
if s.check() == sat:
    m = s.model()
    print(f"iops={m[iops]}, doc={m.eval(doc_buggy)}, spec={m.eval(spec_max)}")
```

When you run all three checks, they print exact witnesses and verify the fixes against the spec:

### Checking firewall rules and policies

Networking and security docs can still be broken when every command and policy has valid syntax. One firewall rule can silently block another, or a security check can accidentally let forbidden traffic through.

Take an organization policy that's meant to block SSH (port 22) by using the `ports.all(p, p != "22")` expression. In the firewall API, when you leave the `ports` field empty, you allow all ports. Because the `all()` method over an empty list always returns true (there are no items to fail the check), an all-ports rule slips right past the policy.

Here's that empty-list bypass check in Z3:

```python
from z3 import Bool, Implies, Not, Or, Solver, sat

ports_empty = Bool("ports_empty")
explicit_port_22 = Bool("explicit_port_22")
policy_passes = Bool("policy_passes")
ssh_actually_allowed = Bool("ssh_actually_allowed")

s = Solver()
s.add(Implies(ports_empty, Not(explicit_port_22)))
s.add(policy_passes == Or(ports_empty, Not(explicit_port_22)))
s.add(ssh_actually_allowed == Or(ports_empty, explicit_port_22))
s.add(policy_passes, ssh_actually_allowed)
assert s.check() == sat
print(s.model())
```

Z3 returns the `ports_empty=True, explicit_port_22=False` assignment, where the policy passes while SSH stays wide open. When you add the `Not(ports_empty)` constraint, the bypass query returns an `unsat` result.

The same Boolean logic also catches subtle copy-paste errors. For example, a missing trailing backslash (`\`) before the `--priority=100` flag in a shell command silently drops the priority to the default `1000`, tying a `deny-all` rule where deny takes precedence and blocking all traffic. Similarly, a Kubernetes cost guide that recommends Auto Mode (always multi-zone) at the beginning of the document contradicts itself hundreds of lines later by recommending single-zone development clusters.

### Catching contradictions across documents

When you load numeric claims from dozens of documents and backend specs into one solver, you want to know which two statements disagree, even if you loaded hundreds of unrelated claims in the same run.

Z3's [`assert_and_track`](https://z3prover.github.io/api/html/classz3py_1_1_solver.html) method pairs every constraint with a `file:line` source label, and the [`unsat_core()`](https://z3prover.github.io/api/html/classz3py_1_1_solver.html) method returns a minimal conflicting subset:

```python
from z3 import Int, Solver, unsat

s = Solver()
s.set("unsat_core", True)

policy_writes_rpm = Int("policy_writes_rpm")
max_columns = Int("max_columns")

s.assert_and_track(max_columns == 10_000, "page_schema_limits:L42")
s.assert_and_track(max_columns >= 1_000, "page_quickstart:L18")
s.assert_and_track(policy_writes_rpm == 200, "page_api_limits:L72")
s.assert_and_track(policy_writes_rpm == 600, "spec_analytics_yaml:L140")

if s.check() == unsat:
    print(sorted(str(c) for c in s.unsat_core()))
```

Even with unrelated healthy claims in the solver, Z3 ignores the noise and isolates the exact pair:

For inequality drift (like a quickstart saying "more than three rows" while the quotas document enforces "at least 5,000 rows"), you can negate the stricter bound to produce a concrete gap witness (`table_rows = 4228`) that satisfies the quickstart prose yet fails in production.

Whether a mismatch comes from an exact equality contradiction or from inequality drift, Z3 isolates the minimal `unsat` core rather than an entire corpus of rules. As the following diagram shows, Z3 tracks claims from multiple sources, ignores unrelated limits (such as schema and retention rules), and it pinpoints the smallest conflict between the API limits document and the service specification:

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/formal-methods-for-technical-docs-unsat-core.max-800x800.png)

### Finding least-privilege roles and verified fixes

With the [`z3.Optimize()`](https://z3prover.github.io/api/html/classz3py_1_1_optimize.html) class, a solver can also compute the best fix over your real catalog.

Say a telemetry guide tells readers to grant the `roles/projectAdmin` role (12,000 permissions) for a task that only needs four permissions (`metrics.write`, `logs.write`, `storage.objects.get`, `storage.objects.create`). When you encode the predefined role catalog as a weighted set-cover problem, Z3 can simultaneously minimize total permissions and role count:

```python
from z3 import Bool, If, Optimize, Or, Sum, sat

required = {"metrics.write", "logs.write", "storage.objects.get", "storage.objects.create"}
catalog = {
    "roles/projectAdmin": (12_000, required),
    "roles/telemetryAdmin": (140, {"metrics.write", "logs.write"}),
    "roles/telemetryWriter": (8, {"metrics.write", "logs.write"}),
    "roles/storageAdmin": (95, {"storage.objects.get", "storage.objects.create"}),
    "roles/bucketWriter": (14, {"storage.objects.get", "storage.objects.create"}),
}

opt = Optimize()
pick = {role: Bool(role) for role in catalog}

for perm in sorted(required):
    opt.add(Or([pick[r] for r, (_, perms) in catalog.items() if perm in perms]))

total_perms = Sum([If(pick[r], count, 0) for r, (count, _) in catalog.items()])
opt.minimize(total_perms)
opt.minimize(Sum([If(pick[r], 1, 0) for r in catalog]))
assert opt.check() == sat

m = opt.model()
chosen = [r for r in catalog if bool(m[pick[r]])]
print(chosen, m.eval(total_perms))  # ['roles/telemetryWriter', 'roles/bucketWriter'] 22
```

Against the Nimbus role catalog, the `Optimize()` class replaces the 12,000-permission basic role with the `['roles/telemetryWriter', 'roles/bucketWriter']` role list, dropping the grant to 22 permissions with zero missing permissions.

The same pattern powers [counter-example guided inductive synthesis (CEGIS)](https://en.wikipedia.org/wiki/Program_synthesis#Counter-example_guided_inductive_synthesis) for broken commands. When a GPU quickstart requests the `vm-n1` VM and the `gpu-t4` GPU in the `east-1d` zone, which doesn't offer that pairing, the `Optimize()` class finds the closest same-region valid zone, `east-1b`, with an edit cost of 1. When Gemini proposes a prose or CLI fix, the solver first checks the proposed edit. The solver rejects an invalid attempt like the `(east-1d, vm-n1, gpu-l4)` configuration with an `unsat` counterexample before a human ever sees the pull request, and the `(east-1b, vm-n1, gpu-t4)` configuration passes.

### Try it yourself

Install the [z3-solver](https://github.com/Z3Prover/z3) package to locally run any of the preceding snippets. If you want to build a verification system for your own docs or configs, then open [Google Antigravity](https://antigravity.google), point it at this post, and ask it to build a Z3 check that's grounded in your real config files for one recurring drift class in your repo (like a pricing tier table or an API limits document).

Have you paired LLMs with constraint solvers or formal checks in your own quality assurance (QA) pipeline? Let's continue the conversation on [X](https://x.com/kweinmeister), [LinkedIn](https://www.linkedin.com/in/karlweinmeister/), or [Bluesky](https://bsky.app/profile/kweinmeister.bsky.social).

Posted in
