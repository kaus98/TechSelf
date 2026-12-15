---
title: "Connecting Applications to Self-Service Datastores"
source: "Zendesk Engineering"
source_id: "zendesk-engineering"
category: "company"
url: "https://zendesk.engineering/connecting-applications-to-self-service-datastores-0c1853699dfb?source=rss----a88376ea904a---4"
author: "Jeffrey Theobald"
published: "2025-06-08"
fetched_at: "2026-12-15T06:11:13+00:00"
tags: []
---

# Connecting Applications to Self-Service Datastores

_Original: https://zendesk.engineering/connecting-applications-to-self-service-datastores-0c1853699dfb?source=rss----a88376ea904a---4_

[Storage](https://medium.com/tag/storage?source=post_page---header_tags--0c1853699dfb------------------------------------------)

[Self Service](https://medium.com/tag/self-service?source=post_page---header_tags--0c1853699dfb------------------------------------------)

[Credentials](https://medium.com/tag/credentials?source=post_page---header_tags--0c1853699dfb------------------------------------------)

[Kubernetes](https://medium.com/tag/kubernetes?source=post_page---header_tags--0c1853699dfb------------------------------------------)

[DevOps](https://medium.com/tag/devops?source=post_page---header_tags--0c1853699dfb------------------------------------------)

[Jeffrey Theobald](https://medium.com/@jtheobald?source=post_page---byline--0c1853699dfb------------------------------------------)

6 min read

·

Jun 8, 2025

--

Press enter or click to view image in full size

Are you ready for more self-service datastore adventures? If you haven’t already, have a look at our previous entries in this series:

- Unlocking Efficiency: A New Era for Datastore Provisioning
- Simplifying Datastore Provisioning with Kubernetes Operators
- Resolving Incidents With The Remote Incident Console

They’re a fun read.

## The story so far

Last time, in [Simplifying Datastore Provisioning with Kubernetes Operators](https://zendesk.engineering/simplifying-datastore-provisioning-with-kubernetes-operators-a403d9ecd99c), we talked about making datastores easy to provision by just writing a few lines of YAML in a file called service.yml, like this:

```
version: 1.0name: "Terrific Tents"description: "Comfortable Covering for Camping Champions"product: "Outdoors"team: "Burke and Wills"infrastructure:  aurora:  - name: "carpentaria"    attributes:    instanceType: "db.r6g.large"
```

So now we have a datastore, but the application we’ve made it for needs to both be able to connect to it and actually use it. We need to deliver credentials to the application somehow.

Press enter or click to view image in full size

How does this fit into the bigger picture?

## Getting credentials the old way

The usual way to get credentials for applications was a bit complex. For a new Aurora cluster, the process went something like this:

- Our Database Administrators (DBAs) would:- Log in with their admin credentials- Manually create a user for the application- Share the username and password via LastPass
- The application development team would then:- Insert the credentials into a HashiCorp Vault instance- Add the Vault path for the credentials as an environment variable- Add a Kubernetes sidecar to their deploy manifest which would fetch the secret from Vault and present it to the application.

It all felt very manual with lots of places where things could go wrong, where credentials could be leaked or lost. The worst part? At least once a year, these credentials had to be rotated using a similar process.

These inefficiencies had built up organically — an example of this being that the DBAs did not have direct access to Vault, so they put the secrets in LastPass.

Since there wasn’t really a reason for things to be this way, it felt less like we should optimize each step, and more that we should approach this from a completely different perspective.

## What is the self-service way?

If you’ve read our other blogs, you’ll already know what our design philosophy is. I like to call this “Don’t make me think”. An application developer shouldn’t have to care about Vault, or secrets or chains of trust, or anything like that. We wanted the new way, the self-service way, to be as low-touch as possible. Ideally zero-touch.

We also wanted to remove that troublesome need for manual credential rotation. If credential generation was completely automated, maybe it wouldn’t be so hard to have those credentials regularly rotated as well. If we did that, then everything would be more secure and no human would ever see the credentials that applications were using, minimizing the risk of leaked credentials and removing the need for manual rotation.

So, combining these ideas, we wanted credential delivery to look like this:

Press enter or click to view image in full size

Deploys should magically cause the application to get credentials. Somehow.

In this magic future, when the developer deploys their app, it magically gets credentials in the file system in a known, consistent place. That’s it. No other work to be done for the application engineers.

So how could we do that?

## MAGIC (technically Kubernetes) to the rescue

Zendesk was already using Kubernetes extensively, so we wanted to take advantage of its features. We briefly mentioned above that in the past sidecars were used to load secrets, but we wanted to do better. We wanted to use[init containers](https://kubernetes.io/docs/concepts/workloads/pods/init-containers/).

An init container is part of a Kubernetes Pod and runs before your application containers. It is intended to do “start-up”-style tasks such as retrieving your datastore credentials and putting them somewhere the application can read. In our case, this is a short-lived volume that both the application and init container can access.

We set up our init container to expect environment variables which tell the init container which secrets to fetch and from where. So the init container starts up, gets the secrets, and then exits.

But this wasn’t good enough. Instead of manually doing some work in Vault, developers would have to manually add the init container to their deploy. In other words, we’d just traded one type of manual work for another. That’s not magic. That’s not self-service; that’s too much thinking.

## Kubernetes mutating admission webhooks

What if, instead of having to add the init container to every single application, something else did it for them automatically? You’ve probably already guessed this, but this is what [Kubernetes mutating admissions webhooks](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/#mutatingadmissionwebhook) are for.

The name suggests something complex and messy, but don’t worry: the concept is straightforward. Kubernetes webhooks let you inspect Kubernetes resources as they are being created, and in the case of mutating webhooks, you can mutate those resources. So, we added a webhook that looks at each Kubernetes Pod as it is deployed and adds the init container that will get the credentials if they’re needed:

Press enter or click to view image in full size

The mutating webhook adds stuff, so the user doesn’t have to care.

And as if by magic, the application gets secrets with no extra work.

## But what about secret rotation?

We’ve nearly forgotten to discuss the other requirement with you! We wanted to remove the need for manual rotation entirely by automatically, regularly rotating the secrets.

We realized early on that we shouldn’t try to keep the same user and change the password, as that would lock out the existing application. Instead, when the time came to rotate credentials, we provided an entirely new user and password, or other type of credential.

Sure, we could’ve rotated these new credentials in place on the Kubernetes Pod, but that would have meant that the application needed to regularly scan for these new credentials. We had a lot of applications at Zendesk which are built to read configuration at start-up and never look at it again, making this approach a lot of work.

So instead we took advantage of the principles of Kubernetes: Expect your Pods to be disrupted.

When we know that the credentials are about to expire, **we evict the whole Pod.**

To do this, we inject a [sidecar container](https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/) — a secondary container that runs alongside the application. This sidecar calculates the minimum of the Time To Live (TTL) of all the secrets we have delivered and then tells Kubernetes to evict this Pod safely, by respecting Pod Disruption Budgets, when the credentials are close to expiring.

The Pod would then be recreated and the init container would perform its dance once again, providing the application with brand new credentials at start-up. By taking this approach, all applications were automatically compatible with regularly rotated credentials without any extra work!

## Getting credentials the self-service way

When we mix this magic together, the new self-service way looks like this:

Press enter or click to view image in full size

The full effect of the mutating admission webhook.

When the application is deployed, our mutating admission webhook inserts:

- the init container to fetch the secrets
- a sidecar to evict the Pod when the TTL on those secrets expires

The application then runs as normal, and will be restarted before the credentials are rotated. It doesn’t have to rescan the credentials or anything complicated — it’s that easy!

In fact, the application can’t even tell what environment it’s in, so your local dev instance, staging and production all work the same way, which is a breath of fresh air for developers and lets them focus on their business logic rather than debugging the connection to their datastore.

And even though there’s less work for the developer, it’s far more secure. The credentials are never seen by humans and are regularly rotated, there’s almost no chance that a username and password will get stored on someone’s laptop. It also means our dedicated Security team saves time since all datastore credentials are provisioned and delivered the same way.

So just as we wanted, developers no longer have to care about any of the complexities of accessing their datastore. With self-service authentication, they can focus on the code they care about writing, and not about the finer details of their datastores.
