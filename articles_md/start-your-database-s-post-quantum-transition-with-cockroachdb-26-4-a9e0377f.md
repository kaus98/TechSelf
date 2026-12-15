---
title: "Start your database's post-quantum transition with CockroachDB 26.4"
source: "Cockroach Labs Blog"
source_id: "cockroach-labs-blog"
category: "company"
url: "https://www.cockroachlabs.com/blog/post-quantum-cockroachdb/"
author: "Emnet Ashenafi"
published: "2026-12-04"
fetched_at: "2026-12-15T06:14:30+00:00"
tags: []
---

# Start your database's post-quantum transition with CockroachDB 26.4

_Original: https://www.cockroachlabs.com/blog/post-quantum-cockroachdb/_

On December 2, 2026, the National Security Agency issued an advisory to National Security Systems owners, operators, and vendors to move to post-quantum cryptography immediately. Starting in v26.2, CockroachDB offers hybrid post-quantum key exchange by default on TLS 1.3 connections between SQL clients and nodes and between nodes, wherever both ends support it.

### What did the NSA actually say about post-quantum cryptography?![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

The NSA's advisory, *Immediate Actions to Push Toward Post-Quantum*, tells National Security Systems owners, operators, and vendors to start the transition now. In addition to the advisory, a joint ONCD, NSA and CISA statement cited recent disclosures about weaknesses in cryptography in common use. While the threat is not yet immediate and widespread, the guidance asks organizations to take the following steps:

- Move key exchange to post-quantum algorithms first. If hybrid key exchange is required, configure per IETF RFC 10024.
- Inventory elliptic curves other than P-384 and P-521 used for ECDH or ECDSA, plus EdDSA. In practice, that covers P-256, X25519, and Ed25519.
- Use RSA-3072 or P-384 for certificate roots while post-quantum signatures are adopted.

### Does CockroachDB support post-quantum cryptography?![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Yes, for key exchange. Since v26.2.0, CockroachDB uses hybrid post-quantum key exchange on TLS 1.3 by default, combining ML-KEM (NIST FIPS 203) with a classical curve. It shipped as a Preview feature in v26.2 and is generally available in v26.4. It covers client-to-node and node-to-node traffic, including SQL connections and the DB Console. Hybrid key exchange is enabled by default in CockroachDB Cloud Basic, Cloud Standard, Cloud Advanced, Self-Hosted Enterprise, and Cockroach Continuum Mission Critical. FIPS-ready builds negotiate the hybrid on v26.2 and v26.4. Strict FIPS mode (GODEBUG=fips140=only) requires v26.4. In either FIPS mode, clients must offer P-256, P-384, or a hybrid group; clients that offer only X25519 are refused.

Which hybrid groups your cluster offers depends on the version it runs. v26.2 introduced X25519MLKEM768 as a Preview feature. v26.4 makes post-quantum key exchange generally available and adds two more groups with the Go version upgrade from 1.25 to 1.26, and X25519MLKEM768 remains the default. The post-quantum code didn't change between v26.2 and v26.4, so v26.2 LTS negotiates X25519MLKEM768 the same way. Releases before v26.2 support classical key exchange only.

**How it works**

Each hybrid group combines a classical curve with ML-KEM in a single key exchange, and the connection stays secure as long as either half holds. The default group, X25519MLKEM768, pairs X25519 with ML-KEM-768. The additional groups offered in v26.4 are about algorithm agility and interoperability. SecP256r1MLKEM768 and SecP384r1MLKEM1024 pair ML-KEM with NIST curves for clients and environments that can't use X25519. CockroachDB still prefers X25519MLKEM768, the group RFC 10024 recommends. It uses SecP384r1MLKEM1024 only when a client asks for that group specifically, and node-to-node traffic always uses X25519MLKEM768.

Both ends of a connection need to support the hybrid key exchange. A client without ML-KEM, or one connecting over TLS 1.2, falls back to classical key exchange, so existing applications keep working.

**Why hybrid?**

The design hedges in both directions. ML-KEM is newer than the classical curves, and X25519 is one of the curves the advisory now tells teams to inventory. Cryptographer Filippo Valsorda's [reading](https://words.filippo.io/nsa-advisory/) is that 256-bit curves are “likely broken or significantly weaker than we thought,” while ML-KEM remains sound. A weakness in X25519 alone doesn't expose a connection, because an attacker would also have to break ML-KEM, so traffic recorded from a hybrid connection stays protected even if X25519 is broken later. The real exposure is connections that fall back to classical key exchange, which is why the steps below start with clients.

## **How do I make my CockroachDB deployment post-quantum ready?**![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Run v26.2 or later, and use clients that support ML-KEM over TLS 1.3. The remaining steps cover the connections CockroachDB makes, authentication, and data at rest.

1. **Upgrade to v26.4, or at least v26.2.** On v26.2 LTS, take the latest patch release. If you need strict FIPS mode, use the v26.4 FIPS-ready builds. To move to v26.4, your cluster must be running v26.2 or v26.3 first.
2. **Use TLS 1.3 clients that support ML-KEM.** The TLS library your client loads at run time decides this, not the driver, and a client without ML-KEM falls back to classical key exchange silently. For drivers that use the system OpenSSL, such as libpq and psql, run openssl s_client -starttls postgres -connect <host>:26257 from the application's host or container and look for Negotiated TLS1.3 group: X25519MLKEM768. Go, Java, and Node bring their own TLS stacks, so check those from the application itself.
3. **Check the connections CockroachDB makes.** Changefeed sinks, backups to cloud storage, and KMS calls offer the same hybrid key exchange, but it's only used if the destination supports ML-KEM. Physical and logical cluster replication streams use it when both clusters run v26.2 or later.
4. **Strengthen certificates on Self-Hosted Enterprise.** Reissue CA, node, and client certificates with cockroach cert using a key size of 3072 or greater, or issue P-384 certificates from your own CA and use shorter certificate lifetimes.
5. **Use AES-256 at rest.** For Self-Hosted Enterprise deployments, CockroachDB generates AES-128 keys by default. Generate a new key with cockroach gen encryption-key --size 256 and rotate to it. New data is encrypted with AES-256 right away, and existing data is re-encrypted gradually as it's rewritten in the background. CockroachDB Cloud already uses AES-256.
6. **Check how backup keys are wrapped.** Confirm what your key management service (KMS) uses to wrap backup encryption keys, and prefer symmetric key wrapping or passphrase-based backup encryption.
7. **Inventory end to end.** Record the key exchange and signature algorithms on every hop, including apps, proxies, load balancers (some older ones mishandle larger handshakes), changefeed sinks, and KMS.

## **Where can I learn more?**![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Start with the[CockroachDB TLS and PKI reference](https://www.cockroachlabs.com/docs/stable/security-reference/transport-layer-security), which covers post-quantum key exchange support by version. For questions about your deployment, contact Support or your account team.

- [CockroachDB v26.2 release notes](https://www.cockroachlabs.com/docs/releases/v26.2)
- [CockroachDB v26.4 release notes](https://www.cockroachlabs.com/docs/releases/v26.4)
- [FIPS-ready CockroachDB runtime](https://docs.cockroachlabs.com/docs/stable/fips#download-fips-ready-runtimes)
- [cockroach cert command reference](https://www.cockroachlabs.com/docs/stable/cockroach-cert)
- [Managing encryption at rest in CockroachDB](https://www.cockroachlabs.com/docs/stable/encryption)
- [NSA advisory: Immediate Actions to Push Toward Post-Quantum (PDF)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)
- [Joint ONCD, NSA, and CISA statement on recent cryptographic advances](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)
- [Filippo Valsorda: What to make of the NSA advisory](https://words.filippo.io/nsa-advisory/)
