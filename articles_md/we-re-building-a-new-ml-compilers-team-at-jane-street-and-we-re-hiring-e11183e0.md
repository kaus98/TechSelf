---
title: "We’re building a new ML compilers team at Jane Street, and we’re hiring!"
source: "Jane Street Tech Blog"
source_id: "jane-street-tech"
category: "company"
url: "https://blog.janestreet.com/ml-compilers-at-js/"
author: ""
published: "2026-12-09"
fetched_at: "2026-12-15T06:04:11+00:00"
tags: []
---

# We’re building a new ML compilers team at Jane Street, and we’re hiring!

_Original: https://blog.janestreet.com/ml-compilers-at-js/_

Today, large neural net models running on our fleet of GPUs drive many of our trading strategies. These models span a wide range of architectures, from those that look similar to the LLMs the rest of the world is focused on to custom models specialized for trading. We accelerate all of these models using open-source ML compilers, which take models written in a high-level framework like PyTorch or JAX and turn them into sequences of fused GPU kernels. Unfortunately, the existing open-source ML compilers are built primarily with LLM-style models in mind. On our more unusual architectures, these compilers are often buggy and have unpredictable performance. We have searched high and low for a better alternative: an ML compiler that works well on a wide range of models, and gives us finer control over low-level performance details when we need it. In lieu of an existing tool that suits our needs, we have decided to build our own.

The path we’ll take is uncertain, and there are a ton of open questions. Our first priority is to fix the problems we’ve run into with existing tools and to build a compiler with predictable performance, where we have direct control over optimizations. But we also want to look further afield. Agent-authored megakernels and agentic formal verification seem more practical now than ever before, and we want to rethink what an ML compiler should look like in the time of AI.

## Why build our own ML compiler?

The optimization heuristics in open-source ML compilers, while reasonable much of the time, are very brittle, and our custom architectures test their limits. Fusion optimizations that are critical for some models can tank performance if applied in others, and the triggers for these optimizations can be extremely sensitive to small source-level changes. This lack of performance predictability has been a real challenge for us, and so we often end up writing [custom kernels](https://developer.nvidia.com/blog/accelerating-mamba-2-with-high-performance-forward-pass-kernels-in-nvidia-cuda-tile/) to pin down the performance of key primitives. Unfortunately, custom kernels become opaque to our compiler and block further optimizations, which can erase much of the performance benefit of writing the kernel. That leaves us back where we started.

What’s more, since some of our models reach uncommonly used compiler codepaths, we run into more bugs than the average user. Compiler bugs are hard to track down and harder to circumvent in any setting, but they are especially pernicious in ML compilers, where the notion of correctness is fuzzy (due to optimizations that change floating point numerics).

Last, changes to existing ML compilers that might make them better for our cases are likely to break the backwards compatibility requirements that those compilers’ authors must maintain. Internally, we have no such requirement: our codebase is a monorepo, and so we are free to change client code to be compiler-friendly.

## What should an ML compiler *do*?

We want to have our cake and eat it too: we want tools that give us good performance out of the box, but also provide source-level hooks into optimization decisions to ensure that users have recourse when the compiler makes a wrong decision. We were inspired by the success of [OxCaml](https://blog.janestreet.com/introducing-oxcaml/) at Jane Street, which has given us predictable control over low-level details of how our OCaml code is compiled. We plan to bring the same control to our codebase of ML models.

Of course, like everyone else, we are heavy users of coding agents. Agents are not only good at writing code, but they are also excellent at autonomously improving the performance of models—arguably better than any compiler! Because of this, we hope to integrate agentic hillclimbing *directly* into our compiler. Heuristic decisions that traditionally would be made by running a procedure that was tuned offline can instead be made by asking an agent. As a firm, we are excited about [Formal Methods](https://blog.janestreet.com/formal-methods-at-jane-street-index/), and the many recent demonstrations of the power of agentic proofs have led us to explore “compilers” where agents do *all* the codegen, and then prove their own code correct.

## Why build an ML compiler *here*?

First, our users sit next to us: ML compiler engineers work closely with researchers, GPU performance engineers, and software engineers from other teams. One major benefit of this close connection is that we can work directly to improve our user’s models, not benchmarks. When we don’t know which feature matters most, we can just walk over and ask.

Second, our users want fine-grained control over the code their compiler generates, and are willing to use powerful tools to get this. Our engineers are eager consumers of sophisticated programming languages, which makes proposing ambitious new designs an easier sell here than elsewhere.

Finally, Jane Street is an excellent place to work on compilers, generally. We have a long track record of developing and maintaining multiple compilers internally, including [OxCaml](https://blog.janestreet.com/introducing-oxcaml/) and [Hardcaml](https://hardcaml.org/), as well as DSLs like [Datafetcher](https://blog.janestreet.com/what-the-interns-have-wrought-2022/), [Flex Model](https://blog.janestreet.com/flex-model-an-event-driven-feature-engineering-system/) and [Bonsai](https://signalsandthreads.com/building-a-ui-framework/). This means there is an enormous reservoir of in-house compilers expertise to draw from. Similarly, our new and rapidly growing [Formal Methods](https://blog.janestreet.com/formal-methods-at-jane-street-index/) team is home to many combined years of expertise that we are excited to draw on as we consider agentic proofs.

## Join us!

If this seems exciting, please consider applying! We’re hiring in both [New York](https://www.janestreet.com/join-jane-street/position/8922042002/) and [London](https://www.janestreet.com/join-jane-street/position/8927588002/).
