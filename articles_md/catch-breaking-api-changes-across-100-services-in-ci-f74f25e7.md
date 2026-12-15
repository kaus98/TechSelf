---
title: "Catch breaking API changes across 100+ services in CI"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/catch-breaking-api-changes-across-100-services-in-ci/"
author: "Anthony Viard"
published: "2026-12-09"
fetched_at: "2026-12-15T06:07:13+00:00"
tags: []
---

# Catch breaking API changes across 100+ services in CI

_Original: https://blog.postman.com/catch-breaking-api-changes-across-100-services-in-ci/_

![Anthony Viard](https://blog.postman.com/wp-content/uploads/2026/08/PHOTO-2026-08-14-21-24-33-150x150.jpg)

[Anthony Viard](https://blog.postman.com/author/anthony-viard/)

December 9, 2026

In my last post I paired Claude Code auto-fix with a Postman Collection run in CI, and ended on a question: does green mean good? On one service with one pipeline, you can check the answer by reading one pipeline. Across a hundred services it gets harder, because each pipeline answers that question in its own way. One team runs a collection on a service it starts in the job. Another only lints. A third skipped the step when it got slow. Every check is green, and nobody can say what green promises.

That matters most when a change crosses a service boundary. Someone renames a field in a response, the repository’s own checks pass, and 32 other services find out in production.

This post follows one answer to that problem: a shared API quality gate built on the Postman CLI. Every service calls it from its own GitHub Actions workflow, it judges the API contract the same way everywhere, and the team that owns a service can’t change how it’s judged. I’ll walk through what it checks, run one risky change through it twice, and then show the same gate on a second service.

The example organization is `healthcare-org-app`. It has about 105 services, and each one is meant to call the same gate. I’ll follow two of them in detail: `patients-service` and `appointments-service`. Both are contract-first Flask APIs with an `openapi.yaml` and a Postman Collection in the repository. The gate lives in [healthcare-api-quality-gate](https://github.com/healthcare-org-app/healthcare-api-quality-gate), and the services are [healthcare-patients](https://github.com/healthcare-org-app/healthcare-patients) and [healthcare-appointments](https://github.com/healthcare-org-app/healthcare-appointments).

## One definition, one tag

A service adopts the gate with one workflow file. This is the whole file in `healthcare-patients`:

```yaml
name: quality-gate

on:
  push:
  pull_request:
  workflow_dispatch:

jobs:
  gate:
    uses: healthcare-org-app/healthcare-api-quality-gate/.github/workflows/gate.yml@v1
    secrets:
      POSTMAN_API_KEY: ${{ secrets.POSTMAN_API_KEY }}
    permissions:
      contents: read
      pull-requests: write
      actions: read
```

This is a [reusable workflow](https://docs.github.com/en/actions/using-workflows/reusing-workflows). The logic, the weights, and the ratings live in the gate repository, and the service points at the major tag `v1`. When the platform team improves the gate, every service gets the change when the tag moves. No service copies pipeline code, so no service can drift away from the others.

What a service does configure is data. Here is the relevant part of `quality-gate.yml` in `patients`:

```yaml
impact:
  api: patients-service

pass_rating: B

blockers:
  contract-lint: on_fail
  contract-tests: on_fail
  impact: on_breaking
```

The first block names the service in the Postman Context Graph so the gate can find its consumers. The rest sets the bar: a rating of B or better, and three conditions that block the merge whatever the score says.

The gate doesn’t read application code. It finds its inputs in `.postman/resources.yaml`, which points to the API specification and the collection:

```yaml
localResources:
  specs:
    - ../openapi.yaml
  collections:
    - ../postman/collections/Patients API
workspace:
  id: ''
```

That’s why it’s platform-independent by design: it never builds the app, so it doesn’t care what language the app is written in. It also runs in CI, outside the coding agent’s session. An agent that opens a PR faces the same judge as a person does, and it has no way to skip it.

## What the Postman CLI checks

The gate runs six steps. Each one is a single command from the Postman CLI, and each one writes JSON or YAML that the gate reads, so the verdict never depends on scraping prose. Here are the steps with their default weights:

| Step | Question it answers | Command | Weight |
|---|---|---|---|
| `skills-check` | Are the Postman skills committed in the repo current? | `postman skills status --json` | 10 |
| `contract-lint` | Does the API specification follow the governance rules? | `postman spec lint` | 25 |
| `contract-tests` | Does the collection still pass on the current specification? | `postman mock generate`, then `postman collection run --use-mock` | 20 |
| `coverage` | Does every operation have a request in the collection? | compares the specification and the collection | 5 |
| `ai-readiness` | Can an AI agent find, understand, and call this API? | `postman spec ai-readiness` | 20 |
| `impact` | Does the change break a known consumer? | `postman context-graph ask` | 20 |

The weights add up to 100, and a rating comes from the weighted score: A at 90, B at 80, C at 70, D at 50, and E below that. I’ll go through the four steps that do the most work. The commands below ran on the `patients` repository with the Postman CLI 1.76.0, the version the gate pins.

### Lint the API specification

```bash
postman spec lint openapi.yaml -o json --no-report-events
```

```json
{
  "violations": [
    {
      "file": "openapi.yaml",
      "line number": "67",
      "path": "paths./api/patients/",
      "severity": "ERROR",
      "issue": "There should be no trailing slashes on paths.",
      "issue type": "Governance"
    }
  ]
}
```

This one finding will come back later, because the service accepts it on purpose. See [Postman Docs](https://learning.postman.com/docs/postman-cli/postman-cli-options) for the lint options.

### Run the collection on a mock of the current specification

This is the part that differs most from my previous post. There, the CI job started the service and waited for `/health`. The gate doesn’t start anything. It generates a mock server from the current OpenAPI specification and runs the collection on it:

```bash
postman mock generate openapi.yaml -n patients-mock -o ./mock --force

postman collection run "postman/collections/Patients API" \
  --use-mock "{{baseUrl}} mock:./mock/config.yaml" \
  --no-report-events
```

Here is the output on a branch where the specification and the collection agree, trimmed to the last requests and the summary:

```
Starting mock server...
Mock server started: patients-mock at http://localhost:58898
Redirecting {{baseUrl}} -> http://localhost:58898 (scenario: default)
Running your collection...

Sub-folder Get a patient summary

  GET http://localhost:58898/api/patients/9858/summary [200 OK, 760 B, 506 us]
  Pass  200 and the patient with its peer sections

Folder Health
Sub-folder Liveness probe

  GET http://localhost:58898/health [200 OK, 207 B, 534 us]
  Pass  200 and ok

--------------------------------------------------------------------
|                         |           executed |            failed |
--------------------------+--------------------+--------------------
|                requests |                 10 |                 0 |
--------------------------+--------------------+--------------------
|              assertions |                 10 |                 0 |
--------------------------+--------------------+--------------------
|         mocked requests |                 10 |                 0 |
--------------------------------------------------------------------
| total run duration: 159 ms                                       |
--------------------------------------------------------------------
Mock server stopped
```

Ten requests, ten assertions, 159 ms, and no service running. The collection acts as the consumers’ view of the contract. If the specification changes something the collection asserts, the run fails. Two details from the gate’s notes are worth knowing. Without `--no-report-events`, `collection run` uploads run data to Postman Cloud. And `--use-mock` starts the mock on a random free port, so there’s no port to configure or collide with. The [collection run docs](https://learning.postman.com/docs/postman-cli/postman-cli-collections) cover the rest.

### Check coverage and AI readiness

Coverage is a plain comparison: every operation in the specification needs a request in the collection. `patients` has 10 operations and 10 requests, so it scores 100.

AI readiness comes from the Postman CLI directly:

```bash
postman spec ai-readiness openapi.yaml -o json
```

Both services score 70 out of 100, rated Good, which the gate reports as a warning that doesn’t block the merge. The suggestions are concrete: document how pagination works, say for each error whether the caller can retry, and describe each parameter’s role. Since this API’s consumers include other services and agents, they read as a backlog, not as noise.

### Find the consumers of a change

The gate compares the base specification with the current one and looks for breaking changes: a removed or renamed property in a response, for example. When it finds one, it asks the Context Graph who is affected:

```bash
postman context-graph ask "<list the consumers of patients-service as JSON>" --wait --json --timeout 120
```

The [Context Graph commands](https://learning.postman.com/docs/postman-cli/postman-cli-context-graph) take natural-language questions, and the graph’s scope comes from your credentials. That detail bit me. When I ran the full gate on my laptop, my account’s graph knew no consumer of `patients-service`, so the impact step called the change breaking but harmless to anyone. In CI, with the organization’s API key, the same change reported 32 affected services. If the impact step looks too quiet on your machine, check which account you’re signed in with first.

## One change, two verdicts

The product team wants `patients-service` to return `medical_record_number` instead of `mrn`. A reasonable request, and the obvious implementation is a rename. I made it in `openapi.yaml` on a branch (the diff is 7 lines) and opened a pull request. The gate posted this comment:

![Gate comment on a pull request that renames mrn in patients-service: FAILED, rating D 60/100, API quality lowered by 36 %, breaking change for 32 consumers](https://blog.postman.com/wp-content/uploads/2026/10/patients-rename-red.png)  
 *The rename of `mrn`: rating D, API quality lowered by 36 % compared with `main`, and 32 known consumers affected.*

The headline gives the delta before anything else, so a reviewer knows where the PR leaves the API before reading a single row. The score is a weighted sum you can check by hand: `(100*10 + 100*25 + 30*20 + 100*5 + 70*20 + 0*20) / 100 = 60`. Two blockers stopped the merge, the failing contract tests and the breaking change for known consumers.

The 3 out of 10 is the interesting part. The mock now returns the new field, but the collection still asserts the old one, so seven requests fail with messages like this:

```
Patients / Get a patient: 200 and the patient envelope: expected { id: 3789, …(17) }
to contain keys 'id', 'mrn', 'identity_sub', 'status', 'created_at', and 'updated_at'
```

Nobody wrote a test for “don’t rename mrn”. The collection already encoded what consumers rely on, and the gate only had to run it on the new specification.

The report also tells the author what to do. For each affected endpoint it says: “Keep ‘mrn’ in POST /api/patients/ response 201 (add the new name next to it) so existing consumers keep working.” That is the standard compatible change, and it’s what I did on a second branch. The specification keeps `mrn`, marks it with the OpenAPI [`deprecated`](https://spec.openapis.org/oas/latest.html) field, and adds the new property next to it:

```yaml
medical_record_number:
  type: string
  description: Medical record number. Must be unique. Replaces the deprecated `mrn`.
mrn:
  deprecated: true
  type: string
  description: Deprecated, use `medical_record_number`. Still accepted; ignored when `medical_record_number` is also sent.
```

The serializer returns both fields, the request handlers accept both names, a pytest case asserts that the two values are equal, and the collection’s assertions check both. The gate’s verdict on that branch:

![Gate comment on the compatible version of the change: PASSED, rating A 94/100, API quality unchanged, no breaking change for 32 known consumers](https://blog.postman.com/wp-content/uploads/2026/10/patients-rename-green.png)  
 *The compatible version: rating A, API quality unchanged, and 32 known consumers untouched.*

Same service, same request from the product team, a 36 percent drop in one case and no change in the other. The gate rebuilds the base score by rerunning the steps on the merge-base commit when no earlier report exists, so the comparison always has something to stand on.

This is also where the first post and this one connect. An agent that reads this report gets what the first post asked for: a precise signal with the fix written in it. The gate repository ships a Claude Code plugin with a `gate-loop` skill that works through the report on a branch, stops after three rounds, and hands the decision back to a person when the only way to pass is to break a consumer. But the verdict doesn’t depend on it. A person reads the same comment.

## The same grid in another service

To see whether the gate treats services alike, I ran the same two kinds of change through `appointments-service`. Its workflow file is identical to the one above, character for character. Its `quality-gate.yml` differs in two places: the name in the Context Graph and the reason attached to its lint exception.

```yaml
impact:
  api: appointments-service

contract-lint:
  exceptions:
    - path: "paths./api/appointments/"
      issue: "trailing slash"
      reason: "Real route of appointments-service: the Flask blueprint declares /api/appointments/ and patients-service calls it. Removing the slash is a coordinated migration with that consumer, not a spec edit."
```

Renaming `status` to `state` in the appointment responses is the same kind of mistake as the `mrn` rename, and the gate judges it the same way:

![Gate comment on a pull request that renames status to state in appointments-service: FAILED, rating D 55/100, API quality lowered by 38 %, breaking change for 1 consumer](https://blog.postman.com/wp-content/uploads/2026/10/appointments-status-red.png)  
 *The rename of `status` in `appointments-service`: rating D, API quality lowered by 38 %, and one consumer affected.*

The grid is the same. The blast radius isn’t: the same kind of mistake threatens 32 services in one case and one service in the other, and only the Context Graph can tell you that. Here that one consumer is `patients-service`, so the two examples are connected.

Adding an optional, read-only `duration_minutes` field to the same responses passes:

![Gate comment on a pull request that adds an optional duration_minutes field to appointments-service: PASSED, rating B 89/100, API quality unchanged](https://blog.postman.com/wp-content/uploads/2026/10/appointments-additive-green.png)  
 *An additive change on `appointments-service`: rating B, API quality unchanged, no breaking change.*

Two details in these reports are worth a look:

- The additive change rates B, not A, only because skills-check scores 50. The report says “Skills are behind the published version: run ‘postman skills update'”. It’s a hygiene finding, visible but not blocking, and it explains the 5-point gap without any change to the API.
- The status rename also changed the handler in app/routes.py, while the mrn rename only touched the specification. The gate saw both the same way, from the specification and the collection alone.

## Guardrails that keep green meaningful

Consistency only helps if the verdict can’t be bent. The gate has a few rules built in.

**Policy is data.** Blockers, the minimum rating, and the required steps all live in config. A change to any of them is a visible edit to a versioned file, not an unwritten habit.

**Exceptions are explicit.** You saw the lint finding on the trailing slash. The route is real and other services call it, so removing the slash is a coordinated migration, and the service accepts the finding on purpose. An exception names one finding by its exact path and issue text, never a whole rule, and the reason is mandatory. The accepted finding leaves the score and the blockers, but it stays in the report, in a section titled “Accepted exceptions (human decisions)”, and the headline says “PASSED with 1 accepted lint exception”. A green gate never looks cleaner than it is. And only people write exceptions: the gate-loop skill and the `gate-verdict` agent never suggest one as a fix, because accepting a finding is a decision about risk.

**A gap is never a pass.** A step that can’t run, such as one that needs a specification format the gate doesn’t read, reports `not_available`. It’s left out of the score, and if the step was required, the rating is E whatever the other steps scored.

## One definition of green

What I like about this setup is where the judgment happens. A red check stops being something each team interprets and becomes a report that reads the same in every repository: the same six questions, answered by the same Postman CLI commands, with the same bar to clear. The service owner decides what the service is called and which findings it accepts. The platform team decides what good means.

The gate and both example services are public, so you can read the workflow, the config, and the pull requests themselves.

## Resources

- healthcare-api-quality-gate
- healthcare-patients and healthcare-appointments
- Postman Docs: the Postman CLI
- Postman Docs: collection commands
- Postman Docs: Context Graph commands
- Postman Docs: About Postman Context Graph
- GitHub Docs: reusing workflows
- OpenAPI Specification
