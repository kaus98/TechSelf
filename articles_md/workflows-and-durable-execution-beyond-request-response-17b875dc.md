---
title: "Workflows and Durable Execution: Beyond Request-Response"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/workflows-and-durable-execution-beyond"
author: "ByteByteGo"
published: "2026-12-03"
fetched_at: "2026-12-14T14:30:41+00:00"
tags: []
---

# Workflows and Durable Execution: Beyond Request-Response

_Original: https://blog.bytebytego.com/p/workflows-and-durable-execution-beyond_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Dec 03, 2026

∙ Paid

Most applications start things with a similar pattern. A client system makes a request, a server does some work, and returns a response. Opening a product page on an e-commerce website or updating the display name on your social media profile both fit this pattern.

In this pattern, the work typically finishes quickly. But there are many other processes that have a much longer life. For example, generating a large file for export might take several minutes. Or the process of setting up a customer account might involve several services. These types of processes must continue even after the original HTTP connection is closed or the server handling it gets restarted.

In this article, we’ll look at these types of processes in detail. They typically involve workflows and durable execution principles. Here’s what we’ll cover:

- The common approach
- The simplest workflow
- How state machines make workflows easier
- How workflows can continue after a crash
- How to deal with duplicates
- How recovery happens in workflows
- The role of a person in a workflow
- Workflow orchestration or choreography

![](https://substackcdn.com/image/fetch/$s_!Ll0P!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7da17039-835d-4e56-9eea-04887d7f4476_2650x3068.png)

## The Common Approach

![User's avatar](https://substackcdn.com/image/fetch/$s_!90Cx!,w_64,h_64,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F10cd1afb-9a92-433e-bbf4-f726eb8ffdb3_375x375.jpeg)

## Continue reading this post for free, courtesy of Alex Xu.

[Or purchase a paid subscription.](https://blog.bytebytego.com/subscribe?simple=true&next=https%3A%2F%2Fblog.bytebytego.com%2Fp%2Fworkflows-and-durable-execution-beyond&utm_source=paywall&utm_medium=web&utm_content=227598236&just_signed_up=falsesimple=true&utm_source=paywall&utm_medium=email&utm_content=227598236&next=https://blog.bytebytego.com/p/workflows-and-durable-execution-beyond)
