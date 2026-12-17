---
title: "Java4Shell and the NGINX HTTP/2 Patched with DHI"
article: "java4shell-and-the-nginx-http-2-patched-with-dhi-7de5b9ea.md"
source: "Docker Blog"
url: "https://www.docker.com/blog/docker-patches-java4shell-and-the-nginx-http-2-with-docker-hardened-images/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:42:13+00:00"
---

# Summary: Java4Shell and the NGINX HTTP/2 Patched with DHI

## Summary
OpenJDK and Oracle disclosed Java4Shell (CVE-2026-114938), a memory-corruption bug in the Java runtime allowing unauthenticated code execution, while NGINX released fixes for two HTTP/2 flaws. Docker began publishing fixed images for these issues in the Hardened Images catalog, addressing vulnerabilities in runtimes like Amazon Corretto, SapMachine, and Azul Zulu. The outcome is that users must update their images to patched versions or apply a mitigation flag to secure their applications against this high-severity vulnerability.

## Key points
- **Java4Shell:** A memory-corruption bug in the Java runtime enabling code execution without credentials.
- **Affected Versions:** Java 17.0.6 and later, across all OpenJDK vendors.
- **Hardware Dependency:** The bug is only reachable when the JVM runs on x86-64 CPUs with AVX-512 VBMI support.
- **NGINX Fixes:** Patches are available in DHI for NGINX versions 1.30.7 and 1.31.9.
- **Fixed Runtimes in DHI:** Amazon Corretto, SapMachine, and Azul Zulu have fixed builds available.
- **Mitigation:** Until fixed images are used, set the flag `-XX:-UseBASE64Intrinsics` on every JVM.
- **Verification:** Use `java -version` to check the runtime and run CPU checks (`grep -m1 ‘^flags’ /proc/cpuinfo`) to confirm exposure.

## Why it matters
Software engineers and data practitioners should care because many container images rely on Java runtimes, meaning this vulnerability affects teams regardless of whether they write Java code. Immediate action is required to ensure the trusted foundation of their applications is patched against this critical flaw.
