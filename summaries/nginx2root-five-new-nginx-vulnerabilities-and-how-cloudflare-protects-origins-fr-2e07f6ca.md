---
title: "nginx2root: five new nginx vulnerabilities, and how Cloudflare protects origins from the worst of them"
article: "nginx2root-five-new-nginx-vulnerabilities-and-how-cloudflare-protects-origins-fr-2e07f6ca.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/nginx2root/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:55:16+00:00"
---

# Summary: nginx2root: five new nginx vulnerabilities, and how Cloudflare protects origins from the worst of them

## Summary
F5 and nginx.org disclosed ten vulnerabilities in nginx, five of which are categorized under **nginx2root** and are memory corruption flaws exploitable by unauthenticated attackers. These flaws include bugs in HTTP/2, HTTP/3, resolver, and mail proxy configurations, with CVE-2026-123007 being the most critical, requiring only HTTP/2 to be enabled. Cloudflare's edge protection shields origins behind its HTTP proxy from the HTTP/2 and HTTP/3 attacks, but patching is still necessary, especially for configurations not fully covered by the proxy.

## Key points
- **nginx2root** comprises five independent bugs, each requiring a specific configuration to be exploitable.
- The most severe bug, **CVE-2026-123007**, is an Integer overflow leading to out-of-bounds heap read/write, affecting all nginx releases since 1.9.5 if HTTP/2 is enabled.
- Cloudflare's edge terminates client HTTP/2 and HTTP/3 connections, preventing attacker frames from reaching the origin nginx.
- Protection is not absolute; configurations involving the `resolver` + `proxy_pass` (CVE-2026-123634) and mail proxy (CVE-2026-113425) require careful review.
- The Linux kernel bug (sixth part of nginx2root) allows an attacker who gains an nginx worker foothold to escalate to root on the host, even from within a Docker container.
- Origins must not be reachable directly by attackers for Cloudflare's proxy protection to apply; methods like Cloudflare Tunnel or IP whitelisting are recommended.
- The fixes are available in nginx 1.30.7 or 1.31.9 (or vendor-specific builds).

## Why it matters
Software engineers and data practitioners running nginx servers should care because these protocol-level bugs can lead to server crashes or remote code execution (especially CVE-2026-123007), making immediate patching a high priority.
