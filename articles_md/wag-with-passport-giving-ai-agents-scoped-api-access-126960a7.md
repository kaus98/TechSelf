---
title: "WAG with Passport: Giving AI Agents Scoped API Access"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/wag-with-passport-giving-ai-agents-scoped-api-access/"
author: "Arpit Kumar"
published: "2026-12-14"
fetched_at: "2026-12-15T06:05:02+00:00"
tags: []
---

# WAG with Passport: Giving AI Agents Scoped API Access

_Original: https://blog.postman.com/wag-with-passport-giving-ai-agents-scoped-api-access/_

![Arpit Kumar](https://blog.postman.com/wp-content/uploads/2026/12/Arpit-1-150x150.png)

[Arpit Kumar](https://blog.postman.com/author/arpit-kumar/)

December 14, 2026

Last week Anthropic announced [Workload Authorization Grant (WAG)](https://claude.com/blog/workload-authorization-grant), an open standard for giving AI agents their own identity. It is proposed as an [IETF draft](https://datatracker.ietf.org/doc/draft-carleton-workload-authz-grant/), co-authored by engineers from Anthropic, OpenAI, Okta, Ping Identity and Defakto, and Claude already supports it in beta.

The idea is simple. The platform where an agent runs signs a short-lived token that says which agent this is. The service the agent calls checks that token and decides what access to give. No API key stored in the agent, and no borrowing a person’s login.

In this post we’ll look at the problem WAG is solving, why real agent workflows still need more than WAG on its own, and how Passport with WAG makes it more powerful.

## The problem WAG is solving

Agents today mostly don’t have an identity of their own, they borrow someone else’s. A lot of our conversations with Passport customers end up here. When we ask “how does the agent authenticate?”, the answer is mostly “it uses my key” or “it runs with my token”.

Let’s take a simple example. Say we have Acme, and an engineer at Acme, Alice, builds an agent that looks at last week’s Stripe charges and posts a summary. To get this working today, Alice mostly has three options.

1. Put the Stripe key in the agent’s env. The quickest way. The key now sits in a .env file or the agent’s config, and every agent the team builds ends up using the same key. Stripe sees one caller, with no idea which agent made the call.
2. Let the agent run with Alice’s own token. The agent can now do whatever Alice can do. Read charges, yes, but also issue refunds, change payouts, anything. The task was only to summarise charges.
3. Create a service account for the agent. This is the right way, but it doesn’t scale. Every new agent needs an identity, a credential, rotation, and someone to clean it up when the agent is gone. At 50 agents most teams just give up and share one cert.

In all three cases, it’s Acme’s team that is left in the dark. When they ask “which agent made this call?”, all they see is the shared key, Alice, or a service account nobody keeps track of. Never the agent itself.

### Why this hurts agent workflows

This is not just a hygiene thing. It breaks a few things that agent workflows really depend on.

- Too much access. The agent gets every permission of the key or user it borrowed. A reporting agent should not be able to issue refunds, but with Alice’s token it can.
- No way to tell who did what. Logs show Alice, not the agent. If something goes wrong at 2am, Alice gets the blame while they were asleep.
- Leaked keys stay leaked. Agents put things in prompts, logs and tool output. If a long-lived key ends up there, it keeps working until someone rotates it.
- Onboarding doesn’t scale. Adding the 51st agent becomes a ticket, not a deploy.

The user token case is the one that worries us the most, because it looks safe. The agent has the same rights as Alice, so it feels like nothing new is exposed. But Alice uses those rights one action at a time, with judgement. The agent uses all of them at machine speed, and it is steered by whatever text lands in its context, including text someone else put there.

### What WAG fixes

With WAG, the reporting agent shows up as itself, not as Alice or as “the team key”. There is no long-lived secret in its env, and a new agent doesn’t need an account created by hand. The [Claude announcement](https://claude.com/blog/workload-authorization-grant) goes into the details.

## Even with WAG, agent workflows need [Passport](https://app.usepassport.ai/)

WAG answers one question really well: which agent is this? But an agent workflow running in production needs a few more things, and WAG leaves those to the service on the other end.

- Someone has to decide what the agent can do. WAG only carries identity. Each service has to build its own policy on top.
- Every API has to support WAG. The service has to validate the WAG and issue its own tokens. Stripe doesn’t, and neither do most of the APIs agents call today.
- Real credentials still exist. Stripe still needs a key. If that key ends up in the agent’s env, we are back to square one.
- Tenant pinning is on the service. One Anthropic issuer serves many customers. If the service doesn’t pin the tenant, another customer’s agent could get Acme’s access.
- Tokens are bearer tokens. A token pasted into an LLM context can be replayed until it expires.

So WAG is the right foundation, but on its own it is a building block. Something has to sit between the agent and the APIs and do the rest. That’s [Passport](https://app.usepassport.ai/).

## How Passport makes WAG more powerful

Passport with WAG takes the agent’s identity and turns it into scoped, safe access to any API.

**WAG becomes the agent’s identity in Passport.** Acme’s admin registers Anthropic’s issuer in Passport once, pinned to Acme’s tenant. From then on, any new Claude agent from Acme is recognised by Passport, with no per-agent setup.

**Passport adds everything WAG leaves to the service.**

|  | WAG on its own | WAG with Passport |
|---|---|---|
| **What the agent can call** | Left to each service | Policy per agent, e.g. `GET /v1/charges` only |
| **Real credential** | Each service still needs its own | Stays in the Secret Vault; the proxy injects it |
| **APIs that don’t support WAG** | Not covered | Any API behind the Passport proxy |
| **Token in the agent’s hands** | Bearer token, usable until it expires | Short-lived Passport token, scoped to policy |

The third row is the big one. For WAG to work on its own, every service the agent calls has to support it. Stripe doesn’t, and neither do most of the APIs agents call today. With Passport in front, Stripe doesn’t need to know WAG exists: Passport verifies the WAG, applies policy, and calls Stripe with the real key. Every API behind Passport gets WAG support on day one.

So WAG answers “which agent is this?”, and Passport answers “what can it do, and with which credential?”, for every API the agent touches.

## Putting it together

Back to Acme. Here is the reporting agent’s call to Stripe with WAG and Passport in the path.

![](https://blog.postman.com/wp-content/uploads/2026/12/image-20261211-134524-1-1024x482.png)

Compare this with where we started. No shared key, no Alice token, no service account to babysit. The agent has its own identity, only gets `GET /v1/charges`, and never sees the Stripe key.

## Where Passport takes it next

WAG is still an early draft, and a couple of gaps remain. Since Passport sits in the path of every call, it is the natural place to close them:

- Proof of possession. WAG tokens are bearer tokens today. If one gets pasted into an LLM context, it can be replayed until it expires. DPoP (RFC 9449) ties the token to a key only the agent holds, so a copied token is useless on its own.
- Acting on behalf of a user. WAG says which agent is calling, not which user it is working for. If the reporting agent issues a refund for a specific customer, we need to know who asked. That needs ID-JAG or token exchange on top of WAG.

We will share more as this takes shape in Passport. If you are running agents against real APIs today and want to try it, reach out to us.
