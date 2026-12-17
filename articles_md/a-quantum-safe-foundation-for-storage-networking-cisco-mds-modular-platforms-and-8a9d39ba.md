---
title: "A Quantum-Safe Foundation for Storage Networking: Cisco MDS Modular Platforms and 64G Fabric Switches"
source: "Cisco Blogs"
source_id: "cisco-blogs"
category: "company"
url: "https://blogs.cisco.com/datacenter/a-quantum-safe-foundation-for-storage-networking-cisco-mds-modular-platforms-and-64g-fabric-switches"
author: "Rahul Kumar,"
published: "2026-12-16"
fetched_at: "2026-12-16T20:33:27+00:00"
tags: []
---

# A Quantum-Safe Foundation for Storage Networking: Cisco MDS Modular Platforms and 64G Fabric Switches

_Original: https://blogs.cisco.com/datacenter/a-quantum-safe-foundation-for-storage-networking-cisco-mds-modular-platforms-and-64g-fabric-switches_

## The quantum threat

Quantum computers could tackle certain problems beyond the practical reach of even today’s most powerful classical computers. That potential is driving investment by companies and governments. But quantum computing may also challenge a foundation of digital security: widely used public-key cryptography.

Many systems rely on public-key cryptography. RSA and elliptic-curve algorithms support digital signatures, while Diffie–Hellman and elliptic-curve key exchange establish shared keys for protected communications. Depending on the protocol version and configuration, SSH and TLS use public-key cryptography for authentication, key establishment, or both. A sufficiently powerful, fault-tolerant quantum computer could undermine these mechanisms, putting the authenticity of digital identities and the confidentiality of protected data at risk.

AI-assisted cryptographic research adds another reason to keep cryptographic assumptions under review. In July 2026, Anthropic reported that its Claude Mythos Preview model helped researchers develop an improved key-recovery attack against HAWK, a candidate post-quantum signature scheme that was not deployed. Anthropic said the result did not affect production systems or other NIST Post Quantum Cryptography (PQC) signature candidates. There is no evidence that AI has broken widely used encryption, but it illustrates how AI-assisted analysis can surface weaknesses before deployment and reinforces the value of rigorous cryptographic review and a planned, standards-based PQC transition.

## How should organizations prepare?

Organizations should assess PQC across both the switch itself and the communications it handles. The following sections explain how the switch’s software trust path, management communications, and Fibre Channel security fit into the Cisco MDS PQC plan.

## Why act now?

The arrival date for quantum computers capable of breaking today’s public-key cryptography is not known, but sensitive data such as financial records, health information, manufacturing designs and government communications may need protection for many years. Meanwhile, cryptographic transitions take time and require changes across software and hardware.

That creates a risk today. In a “Harvest Now, Decrypt Later” (HNDL) attack, an adversary captures encrypted traffic today and stores it, hoping to decrypt it in the future with a sufficiently capable quantum computer. If the traffic’s session keys were established using quantum-vulnerable public-key cryptography, a future quantum computer could expose data that is still sensitive. Organizations need to begin the PQC transition while there is time to identify dependencies and plan the changes.

That is why governments and standards bodies are publishing PQC requirements, recommendations, and migration roadmaps now. On December 2, 2026, Anthropic and eight other technology companies issued a [joint statement](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) endorsing U.S. government guidance to accelerate migration to NIST’s PQC standards. The [joint government statement](https://www.whitehouse.gov/briefings-statements/2026/12/joint-statement-on-recent-advances-in-cryptographic-and-cybersecurity-capabilities/), issued by the Office of the National Cyber Director, NSA, and CISA, addressed recent cryptographic advances and called for faster upgrades to digital infrastructure. That same day, the NSA issued a [separate advisory](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) urging NSS owners, operators, and vendors to accelerate their PQC transition.

## CNSA 2.0

The Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) is the NSA’s suite of cryptographic algorithms for protecting U.S. National Security Systems (NSS). Its formal requirements apply to NSS, not to every commercial network. The NSA also says its guidance may help DoD and Defense Industrial Base organizations, vendors, and organizations that interoperate with NSS or pursue similar security and interoperability goals. CNSA 2.0 can therefore serve as a reference beyond its formal scope, while remaining distinct from a blanket commercial mandate.

The NSA’s phased timeline calls for new NSS acquisitions to meet CNSA 2.0 requirements beginning January 1, 2027. Equipment and services that cannot support CNSA 2.0 are to be phased out by December 31, 2030, and CNSA 2.0 algorithms are to be mandated by December 31, 2031, subject to applicable profiles and exceptions. The broader goal is for NSS to be quantum-resistant by 2035.

CNSA 2.0 specifies AES-256 for symmetric encryption, ML-KEM-1024 for key establishment, and ML-DSA-87 for digital signatures. It specifies SHA-384 or SHA-512 for hashing. LMS and XMSS are permitted for software and firmware signing in specified cases. The [NSA CNSA Suite page](https://www.nsa.gov/Resources/CNSA-Suite/) provides further information.

Supporting CNSA 2.0 algorithms, or aligning with only some parts of the suite, does not by itself establish CNSA 2.0 certification, compliance, or protection against quantum threats. Compliance depends on the applicable security requirements and profiles, validation criteria, product configuration, and system authorization.

## Quantum Safe Cisco MDS Platforms

**Leading the way with CNSA 2.0**

With Supervisor-4A, Cisco MDS 9700 modular switches will be the industry’s first SAN switches designed with a hardware foundation for PQC. On MDS 9700 platforms, Supervisor-4A is designed to provide that PQC hardware foundation across all supported Fibre Channel modules. The portfolio will also include PQC-capable MDS 64G fabric switches with hardware-based quantum-resistant capabilities, distinct from the existing MDS 64G lineup.

Upcoming MDS NX-OS releases deliver software-based PQC capabilities in stages as they become available. With the required PQC capabilities installed and configured, supported MDS hardware and software combinations are designed to support applicable CNSA 2.0 compliance requirements. CNSA 2.0 compliance remains subject to applicable product validation.

**Investment Protection**

For customers with the required hardware in place, the supported PQC capabilities described here can be adopted through upcoming software updates, without a future chassis refresh, additional PQC-specific hardware components, or a separate PQC license. While MDS 9700 switches with earlier supervisors require an upgrade to Supervisor-4A to enable these software capabilities, all existing switching modules remain fully compatible and do not require replacement.

A future MDS NX-OS release that includes PQC capabilities will be IBM FICON-qualified for supported mainframe configurations.

## Cisco MDS approach to CNSA 2.0 compliance

On supported Cisco MDS platforms, PQC-ready hardware provides the foundation, while compatible MDS NX-OS releases deliver software-based PQC capabilities in stages. Support varies by platform and release. The planned coverage includes:

- Protect the boot chain: hardware-rooted PQC secure boot verifies signed code before it runs.
- Verify software images: PQC image signing provides quantum-resistant authenticity checks. Dual signing can support a managed transition across compatible systems.
- Protect management sessions: PQC key establishment and where applicable signatures extend quantum resistance to supported SSH, TLS, and related management protocols.
- Secure Fibre Channel communications: PQC extends quantum-resistant protection to FC-SP-3 and IPsec-protected FCIP; AES-256 protects Fibre Channel frames, where supported and configured.

The following sections explain why each layer matters in a storage fabric.

## Start with trust at boot

On Cisco MDS switches, secure boot establishes which software the switch is allowed to run. It begins when the system powers on and continues as each stage verifies the next. If that chain depends on cryptography that may become vulnerable to quantum attacks, the trust foundation can weaken even when the data path uses strong encryption.

The upcoming PQC-capable MDS 64G fabric switches and MDS 9700 modular switches equipped with Supervisor-4A are designed to support PQC signature verification in the hardware-rooted boot chain through compatible MDS NX-OS releases. This enables the switches to verify the boot software with quantum-resistant signatures before it runs, helping protect the switches themselves as well as traffic passing through the fabric.

## Verify the images that run on the switch

Before accepting an MDS NX-OS update, the Cisco MDS switch verifies that the image is authentic and has not been altered.

PQC image signing adds quantum-resistant signatures to that validation process. A dual-signed image carries both classical and post-quantum signatures, allowing supported MDS platforms to validate the signature types they support. This gives customers a path to introduce new PQC-compliant image validation while maintaining compatibility across supported MDS platforms.

## Extend PQC to management communications

Cisco MDS switches use Secure Shell (SSH) and Transport Layer Security (TLS) to secure administrative access and management traffic. Introducing PQC support for these protocols is an important part of extending quantum-resistant protection to the MDS management plane.

Compatible MDS NX-OS releases deliver PQC management capabilities in stages. The initial software phase includes PQC-enabled SSH for MDS NX-OS applications that use SSH, along with a PQC-capable TLS library. These SSH applications can use quantum-resistant key establishment. The TLS library provides the foundation for PQC support in TLS-based applications, which gain that capability as they are updated in a subsequent release.

## Preparing Fibre Channel security for the post-quantum era

FC-SP-3 brings security mechanisms into Fibre Channel communications. It defines how participating Fibre Channel entities authenticate one another, establish session keys, and negotiate frame-level integrity and confidentiality protection. This helps extend security into the storage data path, not just the switch’s management connections.

For MDS PQC support for FC-SP-3 is planned for an upcoming MDS NX-OS release. When available, it is designed to apply quantum-resistant algorithms to the public-key operations used for authentication and key establishment. Participating Fibre Channel peers can then establish security associations and negotiate frame-level protection.

These PQC capabilities complement AES-256, which encrypts Fibre Channel frames. MDS 64G switches support hardware-accelerated AES-256 FC link encryption on encryption-capable ports. The hardware supports line-rate encryption without affecting latency or throughput.

For SAN extension over IP, supported Cisco MDS platforms use FCIP to carry Fibre Channel traffic over IP, with IPsec protecting the tunnel. PQC support for IPsec-protected FCIP will be introduced in a future compatible MDS NX-OS release, extending quantum-resistant protection to FCIP tunnels.

## PQC migration guidance around the world

PQC migration guidance varies across jurisdictions and use cases. CNSA 2.0 defines algorithm requirements and transition timelines for U.S. National Security Systems (NSS). The European Union’s coordinated roadmap calls on Member States to begin the transition by the end of 2026 and move high-risk use cases to PQC by the end of 2030. The UK National Cyber Security Centre recommends completing discovery and initial migration planning by 2028, priority migration by 2031, and the full transition by 2035. Australia’s cyber security authority recommends a transition plan by the end of 2026, beginning critical-system migration by 2028, and completing the transition by the end of 2030.

India’s Department of Science and Technology and National Quantum Mission roadmap sets out milestones for critical information infrastructure: preparation by the end of 2027, high-priority system migration by the end of 2028, and full migration by the end of 2029. For other enterprises, it recommends milestones in 2028, 2030, and 2033. These are roadmap milestones; regulators and competent authorities may set separate adoption or enforcement requirements.

Financial services have additional migration resources. The G7 Cyber Expert Group’s roadmap sets out considerations for a coordinated transition, while FS-ISAC guidance encourages firms to prioritize based on data sensitivity, exposure, and migration time. These are non-prescriptive industry resources, not regulations, though financial institutions may also be subject to requirements from their regulators.

## Plan your SAN’s PQC transition with Cisco MDS

Whether you are preparing an existing Cisco MDS environment for PQC or transitioning from another SAN platform to Cisco MDS as part of your PQC migration, start by mapping your cryptographic dependencies, long-lived data, fabric topology, and connected endpoints. Work with your Cisco account team to identify the supported MDS platform, supervisor, software releases, and applicable PQC requirements for your environment. Compatible MDS NX-OS releases will deliver PQC capabilities in stages.

Cisco IQ’s Quantum Readiness Assessment is planned for MDS to help identify cryptographic exposures and legacy technology debt. [Watch the short demo](https://video.cisco.com/detail/video/6401931718112) to learn about the assessment; contact your Cisco account team for MDS availability.

![](https://blogs.cisco.com/wp-content/plugins/a3-lazy-load/assets/images/lazy_placeholder.gif)

### Explore Cisco’s Post-Quantum Cryptography

Explore now

Additional Resources

- Map the cryptography in your Cisco network: A PQC field guide
- NSA, CNSA Suite
- NSA, CNSA 2.0 and Quantum Computing FAQ
- European Commission, Post-Quantum Cryptography policy and EU roadmap
- UK NCSC, Timelines for migration to post-quantum cryptography
- Australian Signals Directorate, Planning for post-quantum cryptography
- U.S. Treasury, G7 financial-sector PQC roadmap announcement
- FS-ISAC, The timeline for post-quantum cryptographic migration
- Government of India, Department of Science & Technology / National Quantum Mission, Quantum Safe Ecosystem in India
- NIST, What Is Post-Quantum Cryptography?
