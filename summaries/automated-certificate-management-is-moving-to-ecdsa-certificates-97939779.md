---
title: "Automated Certificate Management is Moving to ECDSA Certificates"
article: "automated-certificate-management-is-moving-to-ecdsa-certificates-97939779.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/automated-certificate-management-is-moving-to-ecdsa-certificates/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:28:32+00:00"
---

# Summary: Automated Certificate Management is Moving to ECDSA Certificates

## Summary
Heroku's Automated Certificate Management (ACM) is transitioning its TLS certificates from RSA keys to the more secure Elliptic Curve Digital Signature Algorithm (ECDSA) keys. This transition begins on December 21, 2026, with all eligible apps expected to use ECDSA by January 29, 2027. The move enhances security by providing forward secrecy on every connection and utilizing stronger keys, which also results in a better SSL Labs grade (A instead of B).

## Key points
- ECDSA certificates provide forward secrecy, meaning recorded traffic cannot be decrypted later even if the private key is compromised.
- An ECDSA P-256 key is rated by NIST as strong as a 3072-bit RSA key, surpassing current 2048-bit RSA keys.
- The transition starts on December 21, 2026, with all common runtime apps expected to be ECDSA by January 29, 2027.
- Users can manually keep RSA certificates using `heroku features:enable acm-rsa-cert` or switch early using `heroku features:enable acm-ec-cert`.
- Apps with clients that cannot use ECDSA will be automatically kept on RSA certificates by Heroku's monitoring.
- For apps in Fir Private Spaces, the default domain and custom domains will switch to ECDSA.
- Apps in Cedar-generation Private Spaces (including Shield) remain on RSA by default unless `acm-ec-cert` is enabled.

## Why it matters
Software engineers and data practitioners should care because this move automatically improves the security posture of their deployed applications without requiring immediate code changes. It ensures their services meet the strictest TLS guidelines maintained by TLS Ref and Mozilla.
