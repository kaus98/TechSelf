---
title: "The Invisible Systems: What Happens Between Services"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/the-invisible-systems-what-happens"
author: "ByteByteGo"
published: "2026-11-19"
fetched_at: "2026-12-15T11:05:14+00:00"
tags: []
---

# The Invisible Systems: What Happens Between Services

_Original: https://blog.bytebytego.com/p/the-invisible-systems-what-happens_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Nov 19, 2026

∙ Paid

When you draw a system architecture diagram, services are often shown as boxes, and arrows between them show the communication pathways. Most of the time, we pay the greatest attention to the boxes that contain the code, databases, CPU usage, and deployments. But every arrow also hides critical work, resources, and a bunch of assumptions.

You can have a failing request even when both services are running correctly. One service might be waiting for a connection. Or it might go to an outdated address. Or the request might reach the service after the calling service has already given up. All of this is part of the invisible system, and this is what we’re going to explore in this article.

Here’s what we’ll cover:

- The nature of a service call
- Why moving data is costly
- Why healthy services can have problems
- How downstream calls spend time
- How retries can cause issues
- How slow dependencies impact the requests
- How DNS changes impact requests

![](https://substackcdn.com/image/fetch/$s_!Yg5R!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F390602ab-4c07-45ac-b901-5089fd08f0b6_2650x3068.png)

## The Nature of a Service-to-Service Call

![User's avatar](https://substackcdn.com/image/fetch/$s_!90Cx!,w_64,h_64,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F10cd1afb-9a92-433e-bbf4-f726eb8ffdb3_375x375.jpeg)

## Continue reading this post for free, courtesy of Alex Xu.

[Or purchase a paid subscription.](https://blog.bytebytego.com/subscribe?simple=true&next=https%3A%2F%2Fblog.bytebytego.com%2Fp%2Fthe-invisible-systems-what-happens&utm_source=paywall&utm_medium=web&utm_content=225656914&just_signed_up=falsesimple=true&utm_source=paywall&utm_medium=email&utm_content=225656914&next=https://blog.bytebytego.com/p/the-invisible-systems-what-happens)
