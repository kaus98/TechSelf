---
title: "Docker VMM GA: Faster Docker Desktop, Less Memory"
article: "docker-vmm-ga-faster-docker-desktop-less-memory-68f5336b.md"
source: "Docker Blog"
url: "https://www.docker.com/blog/announcing-docker-vmm-ga/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:00:09+00:00"
---

# Summary: Docker VMM GA: Faster Docker Desktop, Less Memory

## Summary
Docker VMM has reached General Availability (GA) as the new, optimized virtualization layer for Docker Desktop, resulting in common real-world tasks running about twice as fast while automatically reclaiming memory after container use. This new layer is available on macOS, Windows (x86), and Linux with Docker Desktop v4.101. The outcome is significant performance gains across file sharing, disk I/O, and memory management, providing a superior experience for container workloads.

## Key points
- Docker VMM is the new, self-built virtualization layer for Docker Desktop, replacing reliance on third-party VMMs.
- Performance improvements are substantial, with common tasks being about twice as fast.
- Memory is automatically reclaimed by Docker VMM when containers finish, unlike some fixed-allocation backends.
- On Windows, Docker VMM offers WSL 2's memory behavior with Hyper-V's isolation in a managed VM.
- File sharing (bind mounts) saw significant speedups: 2.6x on Mac, 19.5x on Windows vs WSL 2, and 7.0x vs Hyper-V for initial codebase search.
- Three file access types were optimized: small file metadata (up to 6.4x on Windows), mixed random reads/writes (up to 2.1x on Windows), and random reads from large files (up to 4.6x on Windows).
- Disk performance inside containers improved, showing up to 4.6x speedup on Windows for random reads from a large file.
- Docker VMM is the default for new installs, but users can switch back to other backends.

## Why it matters
Software engineers and data practitioners should care because this upgrade delivers tangible speed improvements across development workflows, allowing for faster builds, quicker local testing, and more efficient memory utilization on their machines.
