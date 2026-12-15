---
title: "The Full Spectrum Of Data Consistency Models"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/the-full-spectrum-of-data-consistency"
author: "ByteByteGo"
published: "2026-12-10"
fetched_at: "2026-12-14T14:16:56+00:00"
tags: []
---

# The Full Spectrum Of Data Consistency Models

_Original: https://blog.bytebytego.com/p/the-full-spectrum-of-data-consistency_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Dec 10, 2026

When you have an application that saves a change, what should happen next?

You can expect the screen to refresh to show that change immediately. You might also expect another user to see that change. Or a different device to remember it. Also, you want related updates to appear in the correct order.

All of these are separate expectations. A distributed database can satisfy some of these expectations while relaxing others. A consistency model defines what applications are allowed to observe across a system.

This is what we’re going to look at in this article. Here’s what we’ll cover:

- Why replicated data needs a consistency contract
- What is eventual consistency
- What is linearizability
- The use of sequential consistency
- What is causal consistency
- The role of session guarantees
- Bounded staleness
- How to choose the right guarantees

![](https://substackcdn.com/image/fetch/$s_!StdJ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa6f83d55-2c1d-4db4-a4d8-757d8403e737_2650x3068.png)

## Why Replicated Data Needs a Consistency Contract

![Google Antigravity](https://substackcdn.com/image/fetch/$s_!fyCv!,h_57,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd4cc6d19-6408-4715-9114-eed6f7e90d99_3426x400.png)![Google Antigravity](https://substackcdn.com/image/fetch/$s_!tkrM!,h_57,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2123288a-7f08-4057-8d47-bac46aa9d164_3410x400.png)

## Keep reading for free, courtesy of Google Antigravity

This post is normally for paid subscribers. Google Antigravity unlocked it so everyone can read it and get inspired to create more. Build with Gemini on our agent-first development platform at [antigravity.google](https://substack.com/sponsorship-campaigns/36511efb-4d09-449f-aa03-aa1b71dddcfe/link?pub_id=817132&medium=web&post_id=228447750&url=http%3A%2F%2Fantigravity.google&placement_id=301652a3-2302-45f9-aff6-f3ac09209d6a&block_index=7&replaces_paywall=false).

You’re reading free, courtesy of Google Antigravity, our agent-first development platform. Build with Gemini at [antigravity.google](https://substack.com/sponsorship-campaigns/36511efb-4d09-449f-aa03-aa1b71dddcfe/link?pub_id=817132&medium=web&post_id=228447750&url=http%3A%2F%2Fantigravity.google&placement_id=301652a3-2302-45f9-aff6-f3ac09209d6a&block_index=7&replaces_paywall=false).

Already a paid subscriber? [Switch accounts](https://substack.com/sign-in?redirect=%2Fp%2Fthe-full-spectrum-of-data-consistency&for_pub=bytebytego&change_user=false)

Let’s say you store a customer’s delivery address on three database servers. These copies are called replicas, and they help the application deal with failures and serve requests closer to users.

Now, assume that the customer changes their address. One replica receives the update, but the other two have not received the update. If you read from the first replica, you get the new address. However, a read from another might still return the old address.

Both responses reflect a state that exists somewhere in the system. Whether both are acceptable depends on the consistency model.

Therefore, replication deals with several questions:

- When can a write be acknowledged as successful?
- Which replicas can answer subsequent reads?
- What happens when a server cannot communicate with the others?

A consistency model provides a contract for these situations. The replication protocol is the mechanism that implements that contract.

You can separate the three dimensions:

- **Freshness:** How far behind can a read be?
- **Ordering:** Which relationships between operations must every replica preserve?
- **Scope:** Does the guarantee cover one item, a client session, a partition, or an entire transaction?

These dimensions are key to understanding the fact that consistency models don’t form one simple ladder. For example, you might have a model that guarantees recent data without guaranteeing that successive reads move forward. Another model might preserve a client’s history without promising the latest changes from everyone else.

## What is Eventual Consistency

Eventual consistency promises convergence, but leaves questions open.

The main promise of eventual consistency is that if updates are stopped and replicas can successfully exchange their updates, the replicas eventually converge.

![](https://substackcdn.com/image/fetch/$s_!D1Q5!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd9768328-9cda-47cb-8e05-97bec34009d6_2584x1526.png)

This permits temporary disagreement. It doesn’t specify how long that disagreement can last. For example, let’s say you have a page-view counter that might show 820 on one request and 817 on the next because the requests have gone to different replicas. A recently created record might temporarily appear missing. Both behaviors can be compatible with the basic eventual consistency promise.

“Eventually” also doesn’t mean “within a few milliseconds.” Replication might happen quite fast. But normal performance is different from a guaranteed upper bound.

Another question is what happens when replicas accept conflicting updates. Let’s say you have two disconnected devices that change the same display name. When they reconnect, the system needs a rule for reconciling those changes. You can select one value, merge changes where possible, or ask the application to resolve the conflict.

Convergence doesn’t mean every user’s intended change survives. All replicas can agree on a result that might have discarded one competing update.

This is why “eventually consistent” often means a family of practical behaviors. You can have multiple systems converge while dealing with different guarantees during the period of disagreement. One might preserve each user’s writes. Another might preserve causal dependencies. A third might provide neither.

The benefit of eventual consistency is flexibility. You can have an operation that might complete locally while replication continues in the background. This can reduce coordination on the request path. The cost comes in conflict handling and application behavior. It’s the responsibility of the developers to decide how to handle missing updates, stale reads, and temporary disagreement.

To understand what stronger contracts add, you can start with linearizability and then relax its requirements.

## What is Linearizability

In very simple terms, linearizability makes operations behave like one current copy.

Linearizability gives the illusion that each operation takes effect at one instant between its request and its response. Although you might have requests that reach different machines, the results might fit a single sequence that respects real time.

![](https://substackcdn.com/image/fetch/$s_!LLOQ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9ab0c4e1-b258-47e8-b076-c23d7e9c84fc_2584x1526.png)

Let’s say you have an administrator that changes a configuration value from enabled to disabled. The write operation is successful. Then, another client starts reading that value. If no later write changes it again, a linearizable read must return disabled. It cannot return the earlier value merely because the request went to a replica that had fallen behind.

The timing is important to consider here. The write must finish before the read begins. If the operations overlap, returning either the earlier or the updated value can be valid, depending on where the operations fit in the permitted sequence.

However, linearizability doesn’t mean a response remains current forever. Another write can happen immediately after the read’s effective instant, potentially before its response reaches the client.

To give this illusion, the system has to prevent a server with insufficient information from answering as though it knows the latest state. Implementations commonly use leaders, replication quorums, or other coordination mechanisms.

This coordination is also costly. Communication across distant regions adds latency. At the time of network partition, some requests need to wait or fail because the system cannot decide on a fresh answer.

This is the relevant CAP trade-off. During a partition, a system cannot guarantee both linearizable behavior and successful completion of every request to every functioning node. If you return an error, it preserves the consistency contract but sacrifices availability.

The benefit of linearizability comes when a later operation respects an already completed decision. However, you can still apply it to the operations that are exposed by the database. A separate read followed by a separate write remains two operations, with room for another client to act between them.

## The Use of Sequential Consistency

Sequential consistency helps preserve a shared order without enforcing real time.

It also needs operations to fit one shared sequence by preserving the order of operations that are performed by each individual client. The difference is that it doesn’t require that shared sequence to respect the real-time ordering of operations from different clients.

Let’s say you have a configuration setting initially equal to normal. Client A changes it to maintenance and receives a successful response. Afterwards, Client B reads the setting and receives normal.

Linearizability would reject this outcome because it assumes no intervening update. However, sequential consistency can allow it. The shared sequence can place B’s read before A’s write, provided that doing so doesn’t contradict either client’s own operation order.

However, if A writes maintenance and then A reads the setting, the system must preserve that order. Without an intervening write, A cannot read the earlier value.

Therefore, sequential consistency imposes a significant restriction. The clients cannot each invent an incompatible history. All observations must fit a common sequence, even though that sequence may not match the wall-clock order between clients.

This also demonstrates why assigning one consistency label to an entire product can be misleading. Different operations within the same system can offer different guarantees.

## What is Causal Consistency

Causal consistency deals with dependencies between operations.

Sequential consistency requires one shared order for all operations. Causal consistency preserves the order of operations that depend on one another, while allowing unrelated operations to appear in different orders.

![](https://substackcdn.com/image/fetch/$s_!me6M!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F057555b0-8dbb-4160-864b-3595f681b5df_2584x1526.png)

For example, let’s say Alice publishes a discussion post on a social media platform. Bob reads it and writes a reply.

There is a dependency chain over here. Bob’s reply depends on the read, and that read depends on Alice’s post. A causally consistent view of the whole thing must respect that chain. After observing the reply, a client shouldn’t move to a database state that has not yet incorporated the original post.

Now let’s say you have two unrelated users publish posts independently. Neither has seen the other’s post. Causal consistency doesn’t require everyone to observe those two posts in the same order.

This distinction reduces the amount of ordering the system must impose. It preserves relationships that operations establish through their execution and reads, while allowing more freedom for independent work.

Causality can also extend across several clients. If a third user reads Bob’s reply and responds, the new response depends indirectly on Alice’s original post.

Implementations track these relationships using metadata, such as logical timestamps or dependency information. A receiving replica may delay exposing an update until it has incorporated the updates on which that update depends.

The costs associated are around metadata, dependency tracking, and possible waiting when required updates have not arrived. Independent work can often proceed without establishing one global order.

You also need to consider an application boundary. A database cannot automatically discover every dependency communicated through another service, a message, or a separate client. The application may need to pass causal context between those operations.

However, causal ordering doesn’t itself provide a freshness deadline. You can have a client observe an old but causally valid view.

## The Role of Session Guarantees

Session guarantees preserve a client’s own experience.

Many applications need guarantees centered on one client’s activity. When you change a profile, refresh a page, or save several edits, you can expect the application to remember your progress even if requests reach different replicas.

Session guarantees express these expectations. A session is a sequence of related operations whose context the system tracks. Don’t think of it as the same thing as a website login. There are four guarantees that cover different relationships between reads and writes.

![](https://substackcdn.com/image/fetch/$s_!tTmq!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3af58a7a-c118-4e50-80c5-654be15471c5_2584x1526.png)

### Read-your-writes

After a successful write, later reads in the same session must reflect that write or a subsequent update that supersedes it.

For example, if you upload a profile photo and refresh, you should not see the previous photo simply because the refresh reached an outdated replica.

This doesn’t guarantee that everyone else immediately sees the picture. It also doesn’t prevent another user or process from changing it afterwards.

### Monotonic Reads

Once you have a session that has observed a particular state, subsequent reads must not return an earlier state. For example, after a delivery application shows that a parcel has shipped, changing network connections must not make it return an older database version showing that the parcel is still being packed.

“Monotonic” refers to progress through database history. It doesn’t mean numeric values can only increase. A newer account balance can legitimately be lower than an older one.

### Monotonic Writes

Writes from the same session must preserve their order.

For example, let’s say we disable notifications, receive confirmation, then enable them again. Replication must preserve those writes in that order. The earlier disable operation must not be applied after the later enable operation merely because it arrived late.

This guarantee concerns the relationship between writes. It doesn’t guarantee that our next read includes them.

### Writes-follow-reads

A write must be ordered after the updates that the session previously observed.

For example, let’s say a reviewer reads a revised proposal and then approves it. The approval should follow the revision on which it was based. This way you can connect a read to a later write and help preserve dependencies across clients. It is closely related to the causal ordering part we talked about earlier.

## Bounded Staleness

Bounded staleness puts a limit on how far reads can lag.

Causal consistency and session guarantees primarily constrain ordering. Bounded staleness constrains freshness.

For example, a time-based bound might permit reads from a database snapshot no more than five seconds behind. In contrast, a version-based bound might permit a replica to lag by no more than a specified number of updates.

![](https://substackcdn.com/image/fetch/$s_!ETBj!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F887ace79-e675-4f2d-9b13-f8704aa59f71_2584x1088.png)

These bounds answer different questions. Ten versions could represent a tiny fraction of a second on a busy database record or a long period on a rarely updated record. For example, you might have an operational dashboard that can tolerate a snapshot that is several seconds old. This flexibility can let the database serve the request from a nearby replica instead of coordinating for the most fresh result.

The age of a snapshot is different from the age of a field’s last update. A record last changed a year ago can still be completely current if no newer change exists.

A staleness bound is also different from an observation that replication “usually finishes quickly.” If a guaranteed bound cannot be satisfied, the system must take action. Depending on the implementation, it may wait, route elsewhere, reject requests, or slow writes.

A freshness bound alone doesn’t establish every other guarantee. You can have two reads that both satisfy a 5-second bound while the second uses an older snapshot than the first.

## How to Choose the Right Guarantees

Choosing guarantees means choosing the behavior for each operation.

The main question is about what this operation must be able to assume. For example, a public popularity counter may be able to tolerate temporary disagreement. However, a profile editor needs read-your-writes. A discussion system may need causal ordering to preserve the order of messages. On the other hand, a reporting screen may accept bounded staleness. Lastly, when you have a decision that depends on an already completed update, it may require linearizability.

Different database products expose these choices through different combinations of account settings, request options, session state, and transaction APIs.

There are two further checks you need before turning these choices into application behavior.

First, consistent individual operations don’t make a sequence of operations atomic. Let’s say two customers each read that one seat remains. Both then attempt to reserve that seat. Even if every individual read and write is linearizable, both reads can occur before either write.

To prevent a double booking, you need an atomic conditional update or a suitable transaction. Serializable isolation makes transactions behave as though they ran one at a time. Strict serializability additionally preserves real-time ordering between completed transactions. These transaction guarantees address a broader unit of work than an individual read.

![](https://substackcdn.com/image/fetch/$s_!bSm3!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb62d58fe-7a4d-49d7-aaa2-f05d1c9f8df9_2584x1526.png)

Second, the application must preserve the guarantee along the entire request path. A strong database read cannot prevent a cache from returning an older response. A session-aware database cannot connect operations whose session context was discarded. An asynchronously updated search index may remain behind its source database.

Therefore, you should choose guarantees around specific consequences, then verify that every component involved supports them.
