---
title: "Encrypted Visibility: How the Endpoint Taught the Firewall to Name Processes"
source: "Cisco Blogs"
source_id: "cisco-blogs"
category: "company"
url: "https://blogs.cisco.com/security/how-the-endpoint-taught-the-firewall-to-name-processes"
author: "Anton Chuvakin,"
published: "2026-12-16"
fetched_at: "2026-12-16T20:32:26+00:00"
tags: []
---

# Encrypted Visibility: How the Endpoint Taught the Firewall to Name Processes

_Original: https://blogs.cisco.com/security/how-the-endpoint-taught-the-firewall-to-name-processes_

Encryption changed the balance of power between network and endpoint security.

For the past decade, endpoint teams have held a clear advantage over network teams. A network sensor sees every packet—but with nearly all traffic encrypted, it cannot tell which process sent it.

For a long time, that was true.

## Encryption won.

Most enterprise traffic is now encrypted, and a growing share runs over TLS 1.3 and QUIC. The standard industry advice has been to decrypt everything. In practice, “decrypt everything” breaks pinned certificates, collides with healthcare and financial privacy rules, and taxes firewall CPU.

At the Cisco Live 2026, EVE flagged likely Kazy C2 traffic with no blocklist hit and no decryption

That is why a Cisco Secure Firewall log from the Encrypted Visibility Engine (EVE) was created. For example, it names psiphon3.exe and chrome.exe inside encrypted traffic – from a host with no endpoint agent installed. That raises a fundamental question:

How does a device on the wire name a binary on a machine it doesn’t manage?

The answer starts with a limitation. Static TLS hashes mostly identify crypto libraries, not applications, which makes them useful for threat hunting and risky for automated blocking. By using endpoint telemetry as a training “answer key,” combined with destination context, a firewall can infer client processes and block high-confidence command-and-control (C2) and evasion tools without decrypting every session—even on segments with no endpoint agent.

## Key takeaways

- Static TLS fingerprints such as JA3 and JA4 identify libraries, not applications, which limits their value for inline blocking.
- Cisco Encrypted Visibility Engine uses endpoint telemetry as ground truth to infer client processes and score threats in encrypted traffic, without decryption.
- Process-level verdicts on the wire help block C2 hiding behind “allow 443,” focus decryption on the riskiest sessions, and extend visibility to devices no agent can reach.
- In Cisco’s analysis of roughly 870 million production firewall sessions, EVE named the client process correctly 97.7 percent of the time, rising to 99.2 percent when its own confidence score was 90 percent or higher.

## Static fingerprints name libraries, not applications

Security engineers have inferred client identity from the unencrypted parts of the TLS handshake for years. Open methods such as JA3 and JA4 proved the intuition: even when the payload is sealed, the way a client introduces itself—ClientHello cipher suites, extensions, and parameters—leaves a recognizable trail.

Cisco has deep roots in this work. Cisco Fellow David McGrew co-authored AES-GCM, the cipher mode that helped seal payloads in the first place. He later pioneered the open-source Joy and [Mercury](https://github.com/cisco/mercury) research that EVE builds on.

The challenge emerges when security teams move from hunting to inline blocking.

A static hash mostly identifies the TLS library, not the application calling it. JA4 sorts extensions to withstand the extension shuffling of modern browsers—a smart design choice. Still, two different binaries calling Windows SChannel or OpenSSL produce the same hash, and sorting discards extension-ordering cues that a classifier can use.

Blocking on a static hash is **like detaining everyone in a black coat because the bank robber wore one.** On a busy network, that approach won’t just stop a beacon. It can break Windows Update or a core SaaS client.

**Hashes name libraries. Labels name processes.**

That is why JA4+ remains an excellent tool for analysts grouping sessions in Zeek or SIEM logs—and a risky foundation for automated drops.

## The endpoint provides the answer key

To move beyond library hashes without flooding the security operations center (SOC) with false positives, a network sensor needs two things: richer wire features and ground truth.

**A richer fingerprint, plus destination context.** EVE inspects the first packet of a connection. From the ClientHello, it builds a Network Protocol Fingerprint that preserves more of the client’s byte-level choices than a sorted hash does. It then pairs that fingerprint with destination context: server IP address and its autonomous system (ASN), port, and domain name (TLS SNI or HTTP Host). Coverage spans TLS and QUIC, plus HTTP, SSH, and STUN in recent releases, depending on software and VDB version. QUIC support matters because organizations don’t have to force browsers back to TCP to maintain visibility.

Context breaks the tie. Most traffic from the default Windows TLS library is benign, and so is most traffic to dl.dropbox.com. Cisco researchers [showed](https://blogs.cisco.com/security/how-eve-detects-malicious-uses-of-trustworthy-cloud-services) that the combination of the two skewed heavily toward malware, and EVE flagged a DarkKomet sample on that basis.

**Ground truth from the endpoint.** Labeling is the hardest part of any traffic classifier, because it requires knowing which process actually opened each session. Cisco gets that ground truth from the endpoint.

EVE’s training labels come from Cisco Network Visibility Module (NVM) telemetry, which ties flows on managed endpoints to the originating process. Cisco Secure Malware Analytics (formerly Threat Grid) adds features from known-malicious samples. Rebuilt daily over a rolling 15-day window that takes in hundreds of millions of new samples, the model draws on more than [10,000 known client process fingerprints and 35 billion connections](https://blogs.cisco.com/security/encrypted-visibility-engine) of destination context.

Heavy model training stays in the cloud, where it belongs—not on the firewall data plane. Cisco Secure Firewall running Snort 3 receives updated models through regular Vulnerability Database (VDB) updates and produces readable fields per session, chiefly a **client process name** (with its own process confidence score) and a **Threat Confidence Score** from 0 to 100 percent.

*Fingerprint → Add destination context → Name the process → Score the threat → Block, decrypt, or bypass*

## Grading the answer key

Claims about machine learning in security deserve numbers.

Cisco measured EVE’s process identification across roughly 870 million production sessions on Cisco Secure Firewall. EVE named the client process correctly in 97.7 percent of them. Averaged per process instead of per session—so a rare binary counts as much as chrome.exe—accuracy was 96.2 percent, a reminder that the long tail is harder than the head.

The more useful number is calibration. When EVE’s process confidence score was 90 percent or higher, it was right 99.2 percent of the time. Lower scores are right less often, and that is the point: the score tells an operator how much weight a given verdict can bear.

**A calibrated score knows when it doesn’t know.**

The model’s feature weights show where that confidence comes from. The starting point is the fingerprint itself and how often it has been seen in the training window. Prevalence is the strongest single signal, and rare or novel fingerprints stand out precisely because they are rare. On top of that prior, the server name (and, for cleartext HTTP, the User-Agent) carries the most weight. Destination IP address matters less, its ASN less still, and the destination port barely registers.

Two practical consequences follow. Moving C2 to a nonstandard port buys an attacker almost nothing. Hiding the server name—through Encrypted Client Hello (ECH), for example—removes the strongest destination signal. It leaves the fingerprint and its prevalence in place, which is why EVE still names the client on ECH sessions, as the next section shows.

## ECH hides the destination, not the client

Encrypted Client Hello, now standardized as RFC 9849, encrypts the real server name inside the TLS handshake. The client sends an outer ClientHello addressed to a shared, client-facing server—typically a CDN’s public name—while the real SNI travels encrypted inside it. Every network control that keys on SNI loses that signal: URL filtering, SNI-based decryption rules, destination categorization. EVE loses it too.

What ECH does not hide is the client. The outer ClientHello is still built by the client’s own TLS stack, and that is where EVE’s fingerprint lives. At [GovWare 2025](https://blogs.cisco.com/security/monitoring-encrypted-client-hello-ech-with-cisco-secure-firewall/), the Cisco SOC watched EVE name Firefox at 100 percent confidence on ECH sessions whose visible SNI read only cloudflare-ech.com. The fingerprint, its prevalence, the destination IP address, and its ASN all survive. The threat score does lean harder on the fingerprint when the server name is gone, so ECH sessions to a shared CDN carry less destination context than they used to.

**ECH hides where a session goes. It doesn’t hide who opened it.**

That makes process identity more valuable as ECH spreads, not less. A browser using ECH is expected. A non-browser process using ECH is a lead, and researchers have already documented malware that uses ECH for C2. Cisco Secure Firewall identifies connections to known ECH-capable providers (the ECH Servers application, VDB 416 and later), and a correlation rule can alert when that traffic carries an EVE process name other than a common browser.

On managed devices, browser policies can disable ECH, and a Decrypt – Resign rule on ECH Servers traffic pushes clients that trust the firewall’s CA back to cleartext SNI (see Cisco’s [ECH defense strategies](https://secure.cisco.com/secure-firewall/docs/encrypted-client-hello-defense-strategies-how-cisco-secure-firewall-tackles-ech)). Guest devices, unmanaged IoT, and malware ignore browser policy—and there, a process name inferred on the wire is the signal left standing.

## Three outcomes that matter to the SOC

The data science is compelling, but security teams measure value in operational outcomes. Three stand out.

### 1. A backstop behind “allow 443”

Almost every enterprise rule base allows outbound port 443 to reach the internet. A compromised host beaconing over TLS 1.3 to a clean, uncategorized domain—slowly, and across rotating IPs—can slip past volume-based detection and static access rules. So can shadow traffic: Fake TLS, or circumvention tools such as Psiphon and Tor tunneling over QUIC on unusual UDP ports.

In Protect mode, EVE drops connections whose threat confidence crosses a chosen threshold, even when the access control rule says Allow. Depending on the release, administrators block by category (High and above, or Very High only) or set an exact percentage in Advanced Mode (99 percent by default). Blocked sessions appear in Unified Events with the reason “Encrypted Visibility Block.”

The signal holds up in the field. At the [Cisco Live Amsterdam 2026 SOC](https://blogs.cisco.com/security/encrypted-visibility-engine), monitoring a passive SPAN copy rather than sitting inline, EVE flagged a Kazy Trojan C2 connection at 98 percent confidence—even though neither the server IP nor the SNI appeared on a blocklist. The same endpoint also opened Psiphon connections over QUIC on UDP port 917, with the entire attack sequence unfolding within 48 seconds.

**In a SOC, that verdict is a lead. In Protect mode, it’s a drop.**

### 2. Smarter decryption economics

Metadata does not eliminate the need for TLS decryption. It makes decryption decisions smarter.

**Metadata steers decryption. It doesn’t replace it.**

The practical move is to use EVE to decide what to decrypt. [Intelligent Decryption Bypass](https://secure.cisco.com/secure-firewall/docs/77-intelligent-decryption), introduced in Cisco Secure Firewall 7.7, pairs EVE’s client threat assessment with Cisco Talos URL reputation. A connection with a Very Low client threat going to a Trusted destination skips decryption, while unknown or riskier sessions still receive full inspection. Two independent signals must agree before anything bypasses inspection—preserving decryption capacity and keeping privacy-sensitive sessions intact.

### 3. Process names where agents can’t go

Endpoint agents never cover 100 percent of an enterprise. Every organization has blind spots: unmanaged IoT and medical devices, contractor laptops, a forgotten server running a 14-year-old batch script that ships data to SaaS, and short-lived developer VPCs where CLI scripts or local AI agents call external APIs without EDR.

EVE infers process identity on the wire—inline, or passively from a SPAN port—giving those segments process-level telemetry. Fields such as Encrypted Visibility Process Name and Threat Confidence Score flow into Splunk or any SIEM. Instead of raw packet noise, analysts receive readable signals such as python.exe on a server subnet: the kind of enrichment that saves hours of manual pivoting.

## Where the answer key stops

No security control is a magic wand, and practitioners deserve clear boundaries. Here are EVE’s:

- EVE never inspects payloads. It reveals which binary is talking, not what it is saying. It is not data loss prevention (DLP). If an insider uploads sensitive files through a legitimate Chrome session, EVE correctly reports chrome.exe, not the file contents.
- It sees only traffic that crosses the firewall. EVE excels at north-south egress, campuses, hospital and OT segments, data centers, and routed VPC egress. It won’t see a remote laptop on a split tunnel going directly from home Wi-Fi to SaaS, and it does not replace kernel or eBPF sensors inside east-west microservice meshes. The accuracy figures above also come from north-south traffic. East-west accuracy has not yet been measured at scale, and internal destinations strip away some context: a private RFC 1918 address says little, and it carries no meaningful ASN.
- Encapsulation and process injection can still hide activity. Traffic inside an outer IPsec or WireGuard tunnel conceals inner handshakes until the tunnel terminates. Code injected into a native process such as svchost.exe borrows that process’s fingerprint. Attackers using built-in OS TLS libraries to reach trusted cloud services are harder to catch, although destination context can still tip the score, as the Dropbox example shows.
- Malware is a rare event, and rare events are hard to call. In the same production dataset, malicious sessions made up about 1 in 70,000. EVE flagged fewer than 6 in every million benign sessions—a low false-positive rate, but at that base rate flagged sessions are still not all malicious, and some malicious sessions go unflagged. That is why the threat score works best as a backstop behind allow rules and as a signal for steering decryption, with blocking reserved for the highest scores.
- Handshake mimicry raises the bar. Some offensive tools use libraries such as uTLS to copy a browser’s handshake byte for byte, borrowing the browser’s fingerprint the way injected code borrows a native process’s. Paired with ECH to a large CDN, that leaves little on the wire to separate a beacon from a browser. Cross-check network verdicts against endpoint telemetry where it is available.

## When to invest elsewhere first

Wire-level process inference delivers the most value in specific architectures. Three situations call for prioritizing other controls first:

- The architecture has few north-south firewall choke points. If most critical workloads live in ephemeral cloud containers or service meshes communicating east-west, and remote users reach SaaS directly over split tunnels, a perimeter firewall sees too little of the risk surface. Start with workload and runtime identity, eBPF telemetry, and tighter egress policy.
- Handshake-forging adversaries dominate the threat model. If the actors you worry about most routinely forge browser handshakes down to the byte, handshake characteristics lose signal against them, and the emphasis shifts to endpoint and identity controls.
- No one owns exception tuning. Enabling inline blocking without a clear owner for false-positive triage and EVE exception rules can turn a promising safety net into a help desk outage.

## Getting started without disrupting production

For organizations running Cisco Secure Firewall with lean teams, a phased rollout works better than a big-bang deployment.

1. Verify licensing and choose real choke points. EVE runs on Cisco Secure Firewall Threat Defense with Snort 3 (managed by on-premises or cloud-delivered Firewall Management Center) and requires an IPS license. Confirm entitlements up front, keep VDB updates scheduled, and start at egress points covering unmanaged subnets, OT or medical VLANs, legacy server segments, or developer VPCs.
2. Start in Monitor mode and hunt in the SIEM. Before dropping a single packet, send Encrypted Visibility Process Name, Process Confidence Score, and Threat Confidence Score to Splunk or a managed detection and response (MDR) provider. Hunt for rogue VPNs and QUIC tunnels (psiphon3.exe, tor.exe), Fake TLS, and unexpected curl or python binaries on server subnets. Use the process confidence score to triage: treat names at 90 percent or higher as reliable, mid-range names as hunting leads, and low-confidence names as unknown. Add ECH to the hunt: flag ECH Servers traffic whose process name isn’t a common browser.
3. Define exception ownership, then enable high-confidence blocking. Agree up front on who owns adding EVE exception rules if an internal business tool trips a score. Once that workflow is clear, move to Protect mode at Very High (or keep the 99 percent default in Advanced Mode) behind broad outbound 443 rules, piloting on non-critical segments before touching regulated production flows.
4. Pilot Intelligent Decryption Bypass. Once the baseline is clean, test Intelligent Decryption Bypass on Cisco Secure Firewall 7.7 or later (requires both IPS and URL Filtering licenses). Let Very Low client threat traffic to Trusted destinations skip decryption, and focus decryption capacity on riskier outliers.

## Network and endpoint, checking each other’s work

This brings the story back to the long-standing rivalry between endpoint and network teams.

Teaching a firewall to infer process identity doesn’t make EDR obsolete. Far from it. Real resilience comes from pairing distinct visibility planes that don’t fail the same way at the same time.

The endpoint sees what runs. The network sees what leaves. When the two compare notes on which process opened an encrypted session, unmanaged subnets, rogue tunnels, and patient C2 beacons have far fewer places to hide. As ECH hides more destinations, knowing which process opened a session becomes one of the few signals left on the wire.

![](https://blogs.cisco.com/wp-content/plugins/a3-lazy-load/assets/images/lazy_placeholder.gif)

### The endpoint knows. The network verifies.

Learn more about the Encrypted Visibility Engine in Cisco Secure Firewall.

Learn more
