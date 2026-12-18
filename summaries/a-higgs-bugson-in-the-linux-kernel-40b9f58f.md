---
title: "A Higgs-bugson in the Linux Kernel"
article: "a-higgs-bugson-in-the-linux-kernel-40b9f58f.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/a-higgs-bugson-in-the-linux-kernel/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:55:06+00:00"
---

# Summary: A Higgs-bugson in the Linux Kernel

## Summary
A difficult-to-reproduce "higgs-bugson" manifested in Gord, a critical system for storing and distributing trading activity data, causing rare `-EACCES (Permission denied)` errors during large file copies. The issue was strongly correlated with Kerberos usage, as disabling it eliminated the failures. The root cause was traced to a checksum mismatch between the request and response in Kerberized NFS packets, despite the packet capture showing the checksum was correct.

## Key points
- The bug caused rare `-EACCES` errors during large file copies in the Gord system.
- The failures were linked to Kerberos authentication, as disabling it resolved the issue.
- The kernel obtains Kerberos credentials via the `rpc_gssd` daemon communicating through the `rpc_pipefs` mountpoint.
- Reproduction was achieved by creating a custom in-memory FUSE filesystem containing large random files.
- Debugging involved using `bpftrace` to instrument kernel functions and capture stack traces upon an EACCES return.
- The final diagnosis pointed to a checksum mismatch between the request and response in the Kerberized NFS packet format.
- The checksum in the request is the HMAC of the header data, and in the response, it's the HMAC of the GSS sequence number.
- The issue was exacerbated by retransmissions, as seen in the packet capture.

## Why it matters
Software engineers and data practitioners working with high-throughput, security-sensitive systems utilizing NFS and Kerberos should care because this bug demonstrates how subtle protocol interactions (like retransmissions affecting XID matching) can lead to hard-to-debug failures.
