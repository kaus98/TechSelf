---
title: "Your Agents Can Multitask. Can Your Staging Environment?"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/your-agents-can-multitask-can-your-staging-environment/"
author: "Chap Ambrose"
published: "2026-12-09"
fetched_at: "2026-12-15T05:13:28+00:00"
tags: []
---

# Your Agents Can Multitask. Can Your Staging Environment?

_Original: https://www.heroku.com/blog/your-agents-can-multitask-can-your-staging-environment/_

[![Chap Ambrose](https://secure.gravatar.com/avatar/a73bfe00a975f18a771ebc220abf42aa396ce3b6f5a99b87cc999766ad523465?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/chap-ambrose/)

Posted By [Chap Ambrose](https://www.heroku.com/blog/author/chap-ambrose/)

- Last Updated: December 09, 2026

## Key takeaways

- XP is an experimental Heroku CLI plugin and buildpack that routes live or mirrored staging traffic to multiple review apps on a single staging domain.
- Parallel coding agents and developers can test branches simultaneously without queuing or overwriting staging deploys by using custom routing rules like headers or query parameters.
- You can safely test branches against real staging traffic using mirror mode, which sends GET requests to your review app while still returning staging’s response to clients.
- Install the plugin with  heroku plugins:install https://github.com/heroku-examples/xp.
- Run heroku xp:watch to compare latency and HTTP status codes against the staging baseline.

[Review Apps](https://devcenter.heroku.com/articles/github-integration-review-apps) make it easy to spin up a disposable app for every pull request. But each review app lives on its own domain and only gets the traffic you send it: a few clicks, a test suite, a curl loop. Staging is where your real integrations, webhooks, and teammates point, yet the review app never sees any of that traffic.

XP is an experiment in closing that gap. It’s a Heroku CLI plugin that turns an existing review app into a review app experiment: a branch that gets routed traffic from your staging app, on your staging app’s domain.

XP is not an official Heroku feature. A few of us at Heroku built it to explore an idea, and we’re sharing it to get feedback. It comes with no compatibility guarantees and it may change or disappear at any time. Please [report issues on GitHub](https://github.com/heroku-examples/xp/issues), not through Heroku Support.

**Quick Start**: Install the [XP Heroku CLI Plugin](https://github.com/heroku-examples/xp) by running `heroku plugins:install https://github.com/heroku-examples/xp`.

## Run many branches on staging at once

Usually, staging runs one branch at a time, so teams queue up, take turns, or overwrite each other’s deploys. XP removes that bottleneck. Every review app experiment gets its own routing rule, such as a header or query parameter, so many branches can share a single staging URL.

This matters most for agent teams. When several coding agents work in parallel, each on its own branch, they can’t all deploy to staging. With XP, each agent gets its own review app experiment and its own routing key, similar to how git worktrees give each agent its own checkout of the same repo:

```bash
# Agent A's branch, reached with a header
$ heroku xp:create -a my-app-staging -b agent-a-search --header user-agent=agent-a
$ curl -H "user-agent: agent-a" https://my-app-staging.herokuapp.com

# Agent B's branch, reached with a query parameter
$ heroku xp:create -a my-app-staging -b agent-b-billing --query xp=agent-b
$ curl "https://my-app-staging.herokuapp.com?xp=agent-b"
```

## Getting started: Expose an existing review app to staging traffic

XP sits on top of the review apps you already have. Run `xp:create` against your staging app with a branch name, and XP looks up that branch’s review app in your pipeline. If the branch doesn’t have one yet, XP can create it.

```bash
# Install the XP plugin
$ heroku plugins:install https://github.com/heroku-examples/xp

# Turn the branch's review app into a review app experiment
$ heroku xp:create --app my-app-staging --branch new-checkout
```

Under the hood, XP adds its buildpack to the staging app. The buildpack runs a lightweight reverse proxy in each staging web dyno that sends each request to staging or to a review app, based on rules stored in a single `HEROKU_XP` config var. Your review app keeps its own URL and automatic deploys, so every push to the branch updates the experiment.

## Safely mirror traffic first

If you don’t pass any routing flags, XP proposes cautious defaults and asks you to confirm them: 10% of `GET` requests in *mirror* mode. Mirrored requests go to both apps, but staging’s response is the one returned, so a broken branch never interrupts anyone using staging. Pass `--traffic live` when you want the review app experiment’s responses returned to clients.

```bash
# Send 25% of staging traffic to the branch and return its responses
$ heroku xp:update -a my-app-staging -b new-checkout --weight 25 --traffic live
```

## Compare every branch side by side

`heroku xp:watch` shows a live table that puts each review app experiment beside the staging baseline and refreshes every few seconds:

```bash
$ heroku xp:watch --app my-app-staging
Traffic    Branch           Avg ms  2xx  3xx  4xx  5xx
---------- ---------------- ------- ---- ---- ---- ----
✓ live     agent-a-search   187     99%  0%   1%   0%
✓ live     agent-b-billing  240     96%  0%   3%   1%
- baseline                  198     98%  0%   2%   0%
```

When testing is done, `xp:stop` pauses its routing and `xp:destroy` removes its rule. The review app itself stays under your pipeline’s control. Run `heroku help xp` to see every command.

## Know the tradeoffs

Because XP is experimental, keep these in mind:

- It sits in your staging request path. The proxy handles every staging web request, so a proxy bug or a mistaken rule affects everyone using staging.
- Review apps don’t share staging’s config vars or add-ons. By default, review apps provision their own add-ons. This may cause requests to fail due to missing records or configuration. Pipelines can be configured with sensitive config vars inherited by all review apps.
- Changes to XP will update the HEROKU_XP config var on staging and trigger a restart of the app.
- Nothing is guaranteed. Commands, flags, and the HEROKU_XP format can change without notice, and XP may never become a product.

## XP Heroku CLI Plugin Demo

Watch a quick demo of the XP CLI plugin:

## Tell us what you think

If your team or agents are tired of waiting their turn on staging, give XP a try.

Share what worked, what broke, and what you’d want from a feature like this at [github.com/heroku-examples/xp](https://github.com/heroku-examples/xp).

- Originally Published:  December 9, 2026
- [CLI](https://www.heroku.com/blog/tag/cli/)[Review Apps](https://www.heroku.com/blog/tag/review-apps/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/a73bfe00a975f18a771ebc220abf42aa396ce3b6f5a99b87cc999766ad523465?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/chap-ambrose/)

[Chap Ambrose](https://www.heroku.com/blog/author/chap-ambrose/)

Heroku Staff

---

- Upgrade to Puma 7 and Unlock the Power of Fair Scheduled Keep-alive
- Learn How to Lower Heroku Dyno Latency through Persistent Connections (Keep-alive)

Browse the archives for [Engineering](https://www.heroku.com/blog/category/engineering/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [Engineering](https://www.heroku.com/blog/category/engineering/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
