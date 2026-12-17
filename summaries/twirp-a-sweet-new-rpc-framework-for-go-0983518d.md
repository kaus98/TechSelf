---
title: "Twirp: a sweet new RPC framework for Go"
article: "twirp-a-sweet-new-rpc-framework-for-go-0983518d.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2018/01/16/twirp-a-sweet-new-rpc-framework-for-go-5f2febbf35f/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:32:00+00:00"
---

# Summary: Twirp: a sweet new RPC framework for Go

## Summary
Twirp is an RPC framework released by Twitch for Go backend servers, designed to offer simplicity over the complexity found in alternatives like gRPC and REST. It uses code generation from a protobuf definition to handle routing and serialization, allowing engineers to focus purely on business logic. Twirp is highly successful at Twitch, having tripled in usage every three months, and it operates on standard HTTP 1.1 (and HTTP 2), making it easy to use even via cURL.

## Key points
- Twirp is an RPC framework for Go, available under Apache 2 license.
- It is simpler than gRPC and structured RPCs are easier to maintain than URL-oriented REST APIs.
- Twirp emphasizes simplicity, working on HTTP 1.1 and choosing stability over an expansive feature set.
- It uses code generation from a protobuf definition to create Go interfaces, HTTP handlers, and clients.
- The protocol is plain HTTP 1.1, using POST requests with JSON or binary protobuf bodies.
- Twirp solves issues found in gRPC, notably its exclusive reliance on HTTP/2 and its large runtime library.
- The generated code for Twirp has very few runtime dependencies, containing routing and serialization internally.

## Why it matters
Software engineers building service-oriented architectures in Go should care because Twirp provides a standardized, simple, and robust way to define and consume APIs without the overhead of complex frameworks.
