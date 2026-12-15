---
title: "AI coding agents on Amazon EC2 Mac: How Cognition scales Devin for macOS"
article: "ai-coding-agents-on-amazon-ec2-mac-how-cognition-scales-devin-for-macos-7ee8d646.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/ai-coding-agents-on-amazon-ec2-mac-how-cognition-scales-devin-for-macos/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:08:08+00:00"
---

# Summary: AI coding agents on Amazon EC2 Mac: How Cognition scales Devin for macOS

## Summary
Cognition implemented macOS environments on Amazon EC2 Mac instances to enable its AI software engineer, Devin, to build and test Apple applications. Cognition launches a fresh macOS virtual machine in under a minute using a fleet of hosts across six AWS Regions, which is estimated to be 15–20 times faster than manual setup. This architecture allows Devin to build iOS apps, run them in the iOS Simulator, and deliver merge-ready changes directly from the cloud. The outcome is a scalable, high-performance platform that extends Devin's capabilities beyond Linux and Windows development environments.

## Key points
*   Devin runs on macOS environments hosted on Amazon EC2 Mac instances, which utilize Apple silicon hardware.
*   A fresh macOS VM is launched in under a minute using a fleet of hosts across six AWS Regions.
*   The solution leverages EC2 Dedicated Hosts, running on the AWS Nitro System, to separate session life from host life.
*   Cognition uses the Apple Virtualization framework to run macOS guest VMs, with
