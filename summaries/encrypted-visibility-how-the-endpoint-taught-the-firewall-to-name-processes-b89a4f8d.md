---
title: "Encrypted Visibility: How the Endpoint Taught the Firewall to Name Processes"
article: "encrypted-visibility-how-the-endpoint-taught-the-firewall-to-name-processes-b89a4f8d.md"
source: "Cisco Blogs"
url: "https://blogs.cisco.com/security/how-the-endpoint-taught-the-firewall-to-name-processes"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:10:12+00:00"
---

# Summary: Encrypted Visibility: How the Endpoint Taught the Firewall to Name Processes

## Summary
Encryption has shifted security power to endpoints, but network firewalls can now gain visibility into encrypted traffic using the Encrypted Visibility Engine (EVE). EVE infers client processes by combining rich network fingerprints with destination context, rather than relying solely on static TLS hashes. In analysis of 870 million sessions, EVE correctly named the client process 97.7% of the time, achieving 99.2% accuracy when its own confidence score was 90% or higher. This allows firewalls to block threats and prioritize decryption intelligently without decrypting everything.

## Key points
- Static TLS fingerprints (JA3/JA4) identify crypto libraries, not applications, limiting their use for automated blocking.
- EVE uses endpoint telemetry as "ground truth" to infer client processes and score threats in encrypted traffic without decryption.
- EVE combines a rich Network Protocol Fingerprint with destination context (IP, ASN, SNI/Host) to break ties.
- In Cisco's analysis of 870 million sessions, EVE achieved 97.7% correct client process naming.
- When EVE's confidence score is $\ge 90\%$, accuracy rises to 99.2%.
- EVE remains effective even with Encrypted Client Hello (ECH), as the client's fingerprint survives the encryption.
- EVE enables "Intelligent Decryption Bypass," steering decryption decisions based on client threat assessment.
- In Protect mode, EVE can drop connections based on a threat confidence threshold, even if the access rule is "Allow."

## Why it matters
Software engineers and data practitioners should care because this technology allows them to build more intelligent security controls that move beyond simple packet inspection. It enables automated threat blocking and optimized decryption strategies without overwhelming firewall resources.
