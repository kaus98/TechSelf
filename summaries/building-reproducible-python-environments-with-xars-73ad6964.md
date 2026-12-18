---
title: "Building reproducible Python environments with XARs"
article: "building-reproducible-python-environments-with-xars-73ad6964.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/building-reproducible-python-environments-with-xars/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:02:27+00:00"
---

# Summary: Building reproducible Python environments with XARs

## Summary
Jane Street developed `js-python`, a system for building and deploying declarative, reproducible Python environments using the XAR file format, addressing limitations found in tools like Conda. Key improvements include solving slow startup times on NFS by packaging the filesystem into a single XAR file and ensuring full reproducibility by statically linking all components. This system allows for continuous deployment with distinct "nightly" and "stable" tags, resulting in environments that are fully described by their source code revision.

## Key points
- **Problem:** Notebooks outside the monorepo depend on internal libraries, requiring robust environment management.
- **Initial Tool:** Conda, which suffered from slow startup times on NFS (minutes vs. seconds) and lack of perfect reproducibility.
- **XAR Adoption:** Using the XAR format (a filesystem packed into one file with Zstd compression) solved the NFS performance issue.
- **Static Linking:** Libraries and OCaml bindings were statically linked into the environment, making XARs truly self-contained.
- **Versioning:** Introduced "nightly" and "stable" tags to allow users to switch between continuous updates and fixed, reliable versions.
- **Single-Revision World:** The environment is defined entirely by the code revision it was built from, enabling full rollback capability.
- **Architecture:** The system encourages putting code into the environment ("core") while allowing external, mutable scripts ("leaf") for last-mile agility.

## Why it matters
Software engineers and data practitioners using Python in complex, networked, or ML-heavy workflows should care because this system provides a robust, fast, and version-controlled mechanism to ensure their code runs identically everywhere.
