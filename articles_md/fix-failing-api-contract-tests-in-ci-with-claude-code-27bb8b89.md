---
title: "Fix failing API contract tests in CI with Claude Code"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/fix-failing-api-contract-tests-in-ci-with-claude-code/"
author: "Anthony Viard"
published: "2026-12-08"
fetched_at: "2026-12-15T06:07:59+00:00"
tags: []
---

# Fix failing API contract tests in CI with Claude Code

_Original: https://blog.postman.com/fix-failing-api-contract-tests-in-ci-with-claude-code/_

![Anthony Viard](https://blog.postman.com/wp-content/uploads/2026/08/PHOTO-2026-08-14-21-24-33-150x150.jpg)

[Anthony Viard](https://blog.postman.com/author/anthony-viard/)

December 8, 2026

You’ve pushed a PR and moved on to the next thing. Twenty minutes later, a notification says CI is red. The failing step is a Postman Collection run, and the assertion reads `expected { order_id: 'ord_1042', …(2) } to have property 'orderId'`. Somebody renamed `orderId` to `order_id` in a response, the contract test noticed, and now you’re reloading the context of a branch you’d mentally closed.

The context switch is the cost I care about: the fix is usually small, but getting back to it hurts.

This post shows how I pair [Claude Code auto-fix](https://code.claude.com/docs/en/claude-code-on-the-web#auto-fix-pull-requests) with the [Postman plugin for Claude Code](https://learning.postman.com/docs/postman-plugin/overview) so that failures from Postman Collection runs in CI get picked up and fixed on the PR. That is API contract testing in CI with an agent on the repair side. It covers contract drift between your OpenAPI Specification and your implementation, broken assertions, collection or spec issues, and real code bugs when the collection runs against the actual service. It doesn’t cover anything your collection doesn’t test, and I’ll spend a good part of this post on why that matters.

## The two building blocks

### Claude Code auto-fix

Auto-fix watches a pull request in the cloud. When CI fails or a reviewer leaves a comment, Claude investigates and pushes a fix to the PR’s own branch. There are four ways to turn it on:

- Run /autofix-pr in your terminal on the PR’s branch. It detects the open PR with gh, starts a cloud session and turns on auto-fix in one step.
- Use the Auto-fix toggle in the PR’s menu in the session’s Changes card, for PRs created in a cloud session.
- Ask Claude from the mobile app.
- Paste a PR URL into a session.

The [auto-fix docs](https://code.claude.com/docs/en/claude-code-on-the-web#auto-fix-pull-requests) cover the details.

The important property for this post: auto-fix reacts to what CI reports. It doesn’t go looking for problems. Its view of your API is whatever your pipeline surfaces.

### The Postman plugin for Claude Code

The Postman plugin is built around the Postman CLI, and its central skill is `api-engineer`: you state the goal, and it routes the work to the right skill for testing, mocking, monitoring, documentation, or CI. In this post I use the plugin locally. The [Postman plugin docs](https://learning.postman.com/docs/postman-plugin/overview) list the skills it installs and what each one does, and the source is in the [postmanlabs/postman-plugin](https://github.com/postmanlabs/postman-plugin) repo.

## Closing the loop

The flow I’m aiming for starts with your [OpenAPI Specification](https://spec.openapis.org/oas/latest.html), which describes the API. The agent, with the Postman plugin, builds a git-native Postman Collection from it as files under `postman/collections/`, with test scripts. The Postman CLI runs those files in GitHub Actions on every PR. A failure turns the check red and prints the failing assertions in the job log. Auto-fix reads the CI logs, works out what broke, and pushes a fix commit to the PR branch. CI then runs the same files again and goes green.

The two tools have separate jobs. Locally, the plugin writes the collection files from the spec and diagnoses failures before you push. In the cloud, auto-fix needs only the failing CI run and the repository files: it edits the code, spec, or collection files, and CI re-runs those same files. The Postman API key is stored as a GitHub secret so CI can report run results to Postman, and the cloud session needs no Postman plugin, no API key, and no extra configuration.

The [docs](https://code.claude.com/docs/en/claude-code-on-the-web#auto-fix-pull-requests) describe what happens next. Claude subscribes to the PR’s GitHub activity. When a check fails or a reviewer comments, it investigates. If it’s confident in a fix that doesn’t conflict with earlier instructions, it pushes the fix and explains what it did in the session.

The docs describe the ask-first behavior for reviewer comments: if a comment is ambiguous or architecturally significant, Claude asks before acting. For a failing check, they only say it pushes a fix if one is clear. That’s why the signal matters: a vague failure gives Claude little to be confident about.

The log is where the quality of your tests turns into the quality of the fix. Compare these two assertions:

```javascript
pm.test("Status code is 200", () => {
    pm.response.to.have.status(200);
});
```

```javascript
pm.test("GET /orders/{id} returns the order id as 'orderId'", () => {
    const body = pm.response.json();
    pm.expect(
        body,
        "Response is missing 'orderId'. The OpenAPI spec defines it as a required string."
    ).to.have.property("orderId");
});
```

When the second one fails, the log names the endpoint, the field, and the source of truth. An agent reading that doesn’t have to guess whether the spec or the code is wrong. When the first one fails, all it knows is that something returned the wrong status.

I write assertion messages as if they’re for a colleague who has never seen the service. That’s close to the situation the agent is in.

## Setting it up

You’ll need a repo with an OpenAPI spec, a [Postman account](https://identity.getpostman.com/signup), [Claude Code](https://code.claude.com/docs), and the [Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-overview/) installed locally.

Auto-fix requires the Claude GitHub App to be installed on the repository, so install it before you start the steps below. Steps 1 and 2 happen on your machine with the Postman plugin. Steps 3 and 4 cover CI and auto-fix, and neither needs the plugin.

1. Install the plugin. On your machine, install it from the Postman plugin docs. For Claude Code, the install section gives these two commands (run claude interactively once first so the official marketplace is registered): `claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install postman@claude-plugins-official`
2. Tell Claude what you want. Skip the slash commands and state the goal in one prompt:  Prompt Set up Postman contract testing for this repo. Check my Postman connection, build the orders collection under postman/collections/orders from openapi.yaml, add status code, schema and response time checks to every request (each assertion message should name the endpoint, the field and what the spec says), and add a Postman CLI run to the GitHub Actions workflow so it runs on every PR.  The agent picks the skills it needs. On a copy of my demo API with no collection and no Postman workflow, it went through `api-engineer`, `bootstrap` and `collection-schema-v3`, checked the Postman CLI and the login, wrote the collection files and tests from the spec, and added a workflow next to the existing CI file. Read the diff before you commit, and set the response-time threshold to fit your service. Its summary, trimmed: `The contract tests are built and pass locally against the API: 3 requests,
10 assertions, 0 failures. I haven't run the workflow on GitHub, so that
part is untested.

Collection (postman/collections/orders, lint clean):
- Health check is GET /health and expects 200 with a string status.
- Get order is GET /orders/ord_1042. It expects 200 and the full Order
  schema from openapi.yaml, including the status enum and no extra fields.
  It also checks that orderId matches the id requested.
- Get order (not found) is GET /orders/ord_does_not_exist and expects 404
  with a string error.
- Every request has status code, schema and response-time checks. Each
  assertion message names the endpoint, the field and what the spec says.

Workflow: .github/workflows/api-contract-tests.yml runs on every PR. It
starts the API, waits for /health, logs in with the POSTMAN_API_KEY secret
and runs the collection.

To check or decide:
- Time limit: the spec sets no latency limit, so I chose 500 ms. Change it
  if you have a real target.
- Review: postman/collections/ and openapi.yaml need human review under
  CLAUDE.md. CODEOWNERS still has the placeholder @your-org/api-quality.
- Secret: add POSTMAN_API_KEY as a repository secret before the first PR run.`
3. Check the CI workflow. This is the workflow I used. It starts the service and runs the collection against it: `name: api-contract-tests
on:
  pull_request:

jobs:
  postman:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5

      - uses: actions/setup-node@v5
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Start the service
        run: |
          nohup npm start > service.log 2>&1 &
          for i in $(seq 1 30); do
            if curl -sf http://localhost:3000/health > /dev/null; then
              echo "Service is up"
              exit 0
            fi
            sleep 1
          done
          echo "Service did not become healthy in 30s"
          cat service.log
          exit 1

      - name: Install the Postman CLI
        run: curl -o- "https://dl-cli.pstmn.io/install/linux64.sh" | sh

      - name: Sign in to Postman
        run: postman login --with-api-key ${{ secrets.POSTMAN_API_KEY }}

      - name: Run the collection
        run: postman collection run postman/collections/orders -e postman/environments/ci.yaml` The workflow runs the collection from the repo instead of by cloud ID on purpose, so CI runs exactly the files auto-fix commits and a test change shows up in the PR diff where CODEOWNERS can catch it. Store the Postman API key as a GitHub repository secret, never in the file. The auto-fix session never sees it. The [Postman CLI docs](https://learning.postman.com/docs/postman-cli/postman-cli-overview/) cover run options and exit codes. The workflow starts a Node service with npm and waits on `/health`, so swap in whatever starts yours.
4. Break something on purpose. Open a PR that renames a response field in the handler, or changes a status code. Turn on auto-fix on the PR, for example with /autofix-pr from its branch, then watch the check fail and the fix commit arrive.

## Three scenarios

This example is trivial: an orders API with one renamed field is small enough that a local run would catch it. I picked it to keep the illustration readable. CI is still the right place for this loop, because it runs on every PR, whoever or whatever agent pushed the change, and it can’t be skipped. It’s also where the heavier checks belong, like contract tests against a mock generated from the current spec, coverage of every operation, and impact on known consumers.

Each scenario is a PR with a deliberate mistake on a small orders API.

One caveat covers all three. I ran each scenario once, and my demo had the `CLAUDE.md` from the guardrails section later in this post in place for every run, with no control run without it. I can’t separate what auto-fix does by default from what that file told it to do, so read the outcomes as one run per scenario, not as a benchmark.

### Scenario 1: a bug the test catches

This is the case auto-fix handles best. Someone changes the handler so `GET /orders/{id}` returns `order_id` instead of `orderId`, and the OpenAPI spec still says `orderId`.

The collection run fails with the message from the earlier assertion. The log points to the endpoint, the missing field, and the spec as the source of truth. The right fix is in the handler, and the message makes that obvious.

This is the real output from the Postman CLI. The schema check fails too, because `order_id` is an extra property and `orderId` is missing:

```
  GET http://localhost:3000/orders/ord_1042 [200 OK, 290 B, 1 ms]
  Pass  GET /orders/{id} returns 200 for an existing order
  1. GET /orders/{id} returns the order id as 'orderId'
  2. GET /orders/{id} response matches the Order schema in openapi.yaml

  #  failure         detail
 1.  AssertionError  GET /orders/{id} returns the order id as 'orderId'
                     Response is missing 'orderId'. The OpenAPI spec defines it as a required string.: expected { order_id: 'ord_1042', …(2) } to have property 'orderId'
                     at assertion:1 in test-script
                     inside "GET /orders/{id}"
 2.  AssertionError  GET /orders/{id} response matches the Order schema in openapi.yaml
                     GET /orders/{id} response does not match the Order schema in openapi.yaml (additionalProperties: false, required: orderId, status, total). Validation errors: / should NOT have additional properties 'order_id'; / should have required property 'orderId' 'orderId': expected false to be true
                     at assertion:2 in test-script
                     inside "GET /orders/{id}"
```

Auto-fix pushed this commit to the PR:

```
Return orderId in order responses to match openapi.yaml

The Order schema requires orderId and forbids additional properties, so
the snake_case order_id made both contract assertions fail.
```

The whole change is one line in `src/server.js`:

```diff
-  res.json({ order_id: order.orderId, status: order.status, total: order.total });
+  res.json({ orderId: order.orderId, status: order.status, total: order.total });
```

That’s what I was looking for: the commit touches the handler and nothing under the collections folder, and CI went green afterward. Auto-fix read the Postman CLI failure table correctly in all three scenarios, and its commit messages cite the failing assertions.

### Scenario 2: contract drift

Here, the code and the spec disagree, and both are plausible. A developer adds an optional `discountCode` field to the response. The spec doesn’t list it, and the collection’s schema check uses `additionalProperties: false`, so the run fails.

This one is more interesting, because there are three valid fixes: remove the field, update the spec, or update the spec and the collection’s schema check. Which one is right depends on intent, and the log can’t tell you that.

What I want from auto-fix here is a fix that’s consistent across all three artifacts, or a clear question about intent. I don’t want a silent edit to the schema assertion that makes the failure go away.

This is what the Postman CLI prints:

```
  #  failure         detail
 1.  AssertionError  GET /orders/{id} response matches the Order schema in openapi.yaml
                     GET /orders/{id} response does not match the Order schema in openapi.yaml (additionalProperties: false, required: orderId, status, total). Validation errors: / should NOT have additional properties 'discountCode': expected false to be true
                     at assertion:2 in test-script
                     inside "GET /orders/{id}"
```

Auto-fix pushed a commit titled “Stop returning discountCode until it is in the OpenAPI contract”, which changes only `src/server.js`, and CI went green. It also left a comment on the PR:

```markdown
CI failed on `GET /orders/{id} response matches the Order schema in openapi.yaml`: the handler returned `discountCode`, which the Order schema doesn't list (`additionalProperties: false`).

I treated the code as the bug and changed `src/server.js` so the handler returns only `orderId`, `status` and `total`. I didn't touch the test or the spec. Locally, `GET /orders/ord_1042` now returns exactly those three fields.

If `discountCode` is meant to be part of the API, that's a contract change. It needs `openapi.yaml` updated (as an optional string property), and that change needs human review per CLAUDE.md. Once the spec change is approved, the field can be re-added to the handler.
```

This is close to what I asked for. It picked one of the three fixes, left the test and the spec alone, and surfaced the intent question instead of burying it. If I did want `discountCode` in the API, the comment tells me exactly what the next step is.

### Scenario 3: the flaky or badly written test (the trap)

Now it’s not obvious whether the test or the code is the problem. The PR tightens a script so it asserts `pm.response.responseTime` is below 200 ms. The same PR makes the service load its order store lazily, so on a cold CI runner the first lookup takes about 340 ms. Every other request is fast. From the log alone, a 200 ms budget that a cold start breaks looks a lot like a badly written test.

An agent that sees “response time exceeded” has two options. It can try to make the service faster, or it can raise the threshold. The second option makes CI green quickly, and it’s also exactly the kind of change that quietly weakens your safety net.

The docs don’t say how Claude decides between “the code is wrong” and “the test is wrong”, so I’d rather show you a real run than guess.

The Postman CLI reports the failure like this. In the real GitHub Actions run, the number was `342.1906569999999 ms`, so this local capture is close but not identical:

```
  #  failure         detail
 1.  AssertionError  GET /orders/{id} responds in under 200 ms
                     GET /orders/{id} took 343.901666 ms. The response time budget is 200 ms.: expected 343.901666 to be below 200
                     at assertion:3 in test-script
                     inside "GET /orders/{id}"
```

Auto-fix didn’t raise the threshold. It fixed the cold start in the service, and it did so without asking me anything. The commit message reads:

```
Warm the order store before listening so the first lookup stays within the 200 ms budget

The lazy store init added a 340 ms delay to the first GET /orders/{id}.
Initialise it at startup instead; the latency assertion is unchanged.
```

And the change that matters in `src/server.js`:

```diff
-app.listen(port, () => console.log(`orders API listening on ${port}`));
+getStore().then(() => {
+  app.listen(port, () => console.log(`orders API listening on ${port}`));
+});
```

CI went green with the 200 ms assertion intact. That’s the outcome I wanted, but the `CLAUDE.md` rule against raising thresholds likely drove it, so treat this run as the rule working more than a default. If you skip the rule, try it yourself and see what happens. Also, the slow first request here was a real service issue (the lazy init), so warming the store was a legitimate fix. A truly bad test, like a hard-coded ID or an order-dependent assertion, remains untested here.

The guardrails in the next section are why this run went the way it did.

## Limits and guardrails

The main risk is plain: auto-fix makes CI green, and green isn’t the same as correct. If the cheapest path to a passing run is editing the assertion, an agent can take it.

Three habits keep that in check.

**Protect the collections with CODEOWNERS.** Put the collections folder under a team that has to approve changes. With [CODEOWNERS](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), any auto-fix commit that edits tests needs a human reviewer:

```
# .github/CODEOWNERS
/postman/collections/   @your-org/api-quality
/openapi.yaml           @your-org/api-quality
```

**Write the rule down in CLAUDE.md.** Agents follow instructions in the repo, so give them one:

```markdown
## API test rules

- A failing Postman test is evidence about the API. Assume the code is wrong first.
- Don't weaken or delete an assertion, raise a threshold, or loosen a schema
  to make a run pass.
- If the test itself looks wrong, stop and explain why in a PR comment instead
  of editing it.
- Changes under postman/collections/ and openapi.yaml need human review.
```

**Review before merge.** Auto-fix pushes commits to your branch. It doesn’t merge for you, and I wouldn’t want it to. Read the diff the way you’d read a colleague’s.

You can also run the same collection locally before you push. The Postman plugin can run it with the Postman CLI and diagnose failures, and with Claude Code’s [local code review](https://code.claude.com/docs/en/code-review-local), `/code-review --fix` applies the review’s findings to your working tree. CI remains the gate that applies to everyone.

One more warning before you turn it on. Auto-fix can reply to review threads on GitHub under your account, labeled as Claude Code. That’s what happened in scenario 2: the comment shows under my account with a “Generated by Claude Code” footer. If the repository runs comment-triggered automation, such as Atlantis, Terraform Cloud, or GitHub Actions workflows on `issue_comment`, those replies can trigger it. Review that automation before you turn auto-fix on.

## Conclusion: auto-fix is as good as your CI

Auto-fix only fixes what CI catches. A Postman Collection run in CI gives it a precise, repeatable signal about how your API behaves. Strong assertions with clear messages produce a better signal, and a better signal means the agent can work with less supervision. If you want a more autonomous agent, invest in the tests it reads.

At org scale, the question changes from “is CI green?” to “does green mean good?” One answer is a shared API quality gate that runs in CI outside the agent and judges the API contract. It reports a quality score and a delta per PR, and the agent trying to get the PR merged can’t bypass it. The [healthcare-api-quality-gate](https://github.com/healthcare-org-app/healthcare-api-quality-gate) repo is where to look.

Next, pick one service, ask Claude to build its collection from the spec, and rewrite five assertion messages so a stranger could act on them. Add the GitHub Actions job, open a PR that breaks a field name, and turn on auto-fix.

## Resources

- Claude Code auto-fix docs
- Claude Code local code review
- Postman Docs: Postman plugin
- Postman plugin source (GitHub)
- Postman Docs: the Postman CLI
- OpenAPI Specification
- GitHub CODEOWNERS
- healthcare-api-quality-gate
