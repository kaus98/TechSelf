---
title: "From \"Are We Ready?\" to \"Here's Our Plan\": Quantum Readiness Roadmap with Cisco IQ"
source: "Cisco Blogs"
source_id: "cisco-blogs"
category: "company"
url: "https://blogs.cisco.com/customerexperience/from-are-we-ready-to-heres-our-plan-quantum-readiness-roadmap-with-cisco-iq"
author: "Vikas Butaney, Bhaskar Jayakrishnan"
published: "2026-12-10"
fetched_at: "2026-12-15T05:14:20+00:00"
tags: []
---

# From "Are We Ready?" to "Here's Our Plan": Quantum Readiness Roadmap with Cisco IQ

_Original: https://blogs.cisco.com/customerexperience/from-are-we-ready-to-heres-our-plan-quantum-readiness-roadmap-with-cisco-iq_

On December 2, 2026, the National Security Agency (NSA) issued [an advisory for an immediate transition to post-quantum cryptography for national security systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/). The message was clear and undeniable: post-quantum migration is no longer a roadmap item; it is an immediate operational reality.

When that advisory hit, we’re sure your CIO or CISO asked their infrastructure leaders a very simple question: “*Are we ready?*”

When we launched Cisco IQ, we committed to unified, deterministic, AI-powered lifecycle intelligence for the infrastructure our customers depend on. Quantum readiness is a foundational part of that commitment. This recent advisory proved exactly why.

The only durable answer is crypto-agility, and agility starts with knowing exactly where your cryptography lives.

## 1. Resilient Infrastructure Services: A Framework, Not a One-Time Fix

In June 2026, we introduced Resilient Infrastructure Services as part of our strategy to [scale secure resilience](https://blogs.cisco.com/customerexperience/cisco-iq-scaling-secure-resilience). This framework is an iterative cycle in three phases, each delivered through Cisco IQ and Cisco Professional Services or Cisco Partners:

- Phase 1 – Exposure Assessment: Map the attack surface of your Cisco infrastructure and act on prioritized findings through the Resilient Infrastructure Playbook in Cisco IQ.
- Phase 2 – Infrastructure Modernization: Validate compliance, enforce segmentation, and assess cryptographic controls from edge to core.
- Phase 3 – Defense Resiliency: Hunt threats continuously and move toward automated, agentic policy enforcement.

Phase 1 is the prerequisite for everything else. You cannot modernize what you have not measured.

**Resilience is an architecture, not an event.**

## 2. A Holistic Architecture for Infrastructure Risk

We did not build Resilient Infrastructure Services as a set of point checks. We built it on the structural pillars that every network rests on: foundational integrity (asset lifecycle and capacity), architectural intelligence (connectivity, configuration, and conformance), system reliability (availability and resiliency), and security.

These pillars face three distinct pressures at once:

- Yesterday’s debt: Aging infrastructure is today’s open backdoor.
- Today’s reality: AI-driven threats map and exploit networks at machine speed.
- Tomorrow’s fight: Quantum computing will break current public-key encryption, and the clock is ticking.

A point solution addresses one of these. An architecture addresses all three from the same data. The risks to cryptographic security due to advances in quantum computing are already in motion.

- Harvest Now, Decrypt Later (HNDL): Adversaries record encrypted traffic today to decrypt it once a cryptographically relevant quantum computer exists.
- Trust Now, Forge Later (TNFL): Routers and switches live in the network for 7 to 10 years. A device that validates its firmware with RSA or ECDSA today can be fed a forged image tomorrow.
- Algorithmic lock-in: Cryptography hardcoded into a platform turns an algorithm change into a forklift upgrade.

The last few days have shown why the third threat matters as much as the first two. Cryptographic assumptions can shift faster than hardware refresh cycles. The organizations that respond best will be those that already know where their cryptography lives.

**Quantum readiness is not an event. It is a process: inventory today, upgrade tomorrow, secure the future.**

## 3. Quantum Readiness Assessment

In Cisco IQ, the same canonical asset model that drives lifecycle, configuration, and advisory assessments also carries the cryptographic posture of each device. We treated quantum readiness as a dimension of resilience, not a future add-on. That is why it runs as a standard assessment in Cisco IQ for every entitled asset, and why Resilient Infrastructure Services build the modernization work on the same results.

You cannot protect what you cannot see, and most organizations cannot see their cryptography. It is buried in firmware, certificates, protocol configurations, and secure-boot chains. [As recently highlighted regarding the acceleration of AI-driven cryptographic testing](https://blogs.cisco.com/security/ai-just-stress-tested-post-quantum-cryptography-dont-pause-accelerate), the first priority for any organization must be building a comprehensive inventory of exactly where their cryptography is used. Cisco IQ builds that exact cryptographic inventory for each device. It records what the device actually negotiates, protocol by protocol: key exchange, ciphers, key sizes, hashes, and authentication methods.

But an inventory alone is not enough; swapping one algorithm does not solve three different threats. Achieving post-quantum readiness is fundamentally a system-level modernization challenge. However, network-wide resilience relies entirely on the cryptographic integrity of every single device in the path. If one node is vulnerable, the system is exposed.

To solve for the system, you must measure the individual. As a starting point, we evaluate every device across three core pillars:

[![](https://blogs.cisco.com/wp-content/plugins/a3-lazy-load/assets/images/lazy_placeholder.gif)](https://blogs.cisco.com/gcs/ciscoblogs/1/2026/12/Quantum-readiness-scored-Cisco-IQ.png)

- Quantum-safe Communications disrupts “harvest now, decrypt later”. The SSH, TLS, and MACsec rules check whether each device’s software can protect traffic with post-quantum key exchange.
- Quantum-safe Products disrupts “trust now, forge later”. A true quantum-safe posture requires a full chain of trust, encompassing trust anchors, secure boot, secure storage, and secure runtime. The Secure Boot rule checks whether the device’s hardware root of trust can verify post-quantum signatures. As the NSA specifically warned in this recent advisory: “Prioritize quantum-resistant firmware signatures and hardware roots of trust, which may be difficult or impossible to update after acquisition.”
- Crypto Agility disrupts “algorithmic lock-in”. The Encryption Method Swapping rule checks whether the device can change its cryptography without a hardware redesign.

This matters because the answers lead to different actions on different timelines. Some gaps can be addressed with a software upgrade or configuration change. A root-of-trust gap is a lifecycle decision.

Consider the WAN edge: an aging ISR 4000 series router simply does not possess the hardware capabilities required to become quantum-safe. Software updates cannot rewrite silicon. Achieving true quantum readiness in this scenario requires a physical transition to modern hardware, such as the Cisco Secure Router 8000 series, which is engineered from the ground up with the necessary algorithms, hardware roots of trust, and crypto-agility as part of [Cisco’s comprehensive post-quantum cryptography strategy](https://www.cisco.com/site/us/en/about/why-cisco/secure-networking/post-quantum-cryptography.html).

**Device-level truth is indispensable for system-level resilience. Three threats mapped. Three pillars measured. One definitive baseline for action.**

## 4. The Path Forward: Unlocking Resilient Infrastructure Services

Visibility without a plan is just anxiety. Each of the Quantum Readiness rules returns a result for each device. The Quantum Readiness overview shows migration progress against the Commercial National Security Algorithm Suite (CNSA) 2.0 and ten additional national mandates (e.g., Australia, Canada, India, UK, Germany), readiness for each of the three pillars, and an infrastructure summary that splits the estate into: hardware refresh required, not eligible, and to be determined.

Cisco IQ deep Insights calls out the patterns behind those numbers, such as how many assets lack hardware support for Quantum-Safe Products and require immediate replacement.

The AI and quantum threat landscape is entirely dynamic. Rather than reacting to a new crisis every week, organizations must establish a holistic understanding of their infrastructure. Cisco IQ with IQ Link is that starting point. However, to truly operationalize this level of visibility, organizations need the right foundation.

The complete suite of Resilient Infrastructure Services, including the Quantum Ready Assessments and the proactive intelligence required to navigate the post-quantum transition, is available to customers with Cisco Support Standard or Signature entitlements. Moving to Standard or Signature Support unlocks the actionable visibility required to shift from a reactive scramble to a proactive strategy. It empowers you to walk into your CIO or CISO’s office with a concrete modernization plan, rather than a list of unanswered questions. Furthermore, these tiers unlock Peer Benchmarking, allowing you to see exactly where your cryptographic and security posture stands against your industry peers.

We recognize that many organizations are currently operating on Basic Support and need immediate visibility into their quantum exposure without waiting for a mid-cycle renewal. To bridge this gap, we introduced the Standard QuickStart SKU. This provides customers with instant access to the digital capabilities of Cisco IQ, accelerating their ability to address today’s complex threat landscape while they transition to full Standard Support.

But identifying the risk is just the start; fixing it requires expert execution. To move from insight to action, organizations can partner with Cisco Professional Services and our certified Cisco partners to help accelerate infrastructure modernization, automate complex changes, and safely transition your cryptographic foundation without disrupting critical business operations.

The quantum countdown has started. The tools to measure your exposure, map your migration, and execute your modernization are here. The next time your CISO asks, “*Are we ready?*”, Resilient Infrastructure Services will ensure your answer is yes.

## **Get Started**

- Establish Visibility: Activate your Cisco IQ account and deploy [Cisco IQ Link](https://iq.cisco.com/docs/link/index.html)
- Watch the [Cisco IQ Quantum Readiness Assessment in action](https://video.cisco.com/detail/video/6401931718112?q=cisco%20iq)
- Execute Structural Modernization: Learn more about [Resilient Infrastructure Services](https://www.cisco.com/site/us/en/services/resilient-infrastructure.html)
