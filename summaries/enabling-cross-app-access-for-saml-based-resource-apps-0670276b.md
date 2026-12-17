---
title: "Enabling Cross App Access for SAML-Based Resource Apps"
article: "enabling-cross-app-access-for-saml-based-resource-apps-0670276b.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/07/03/cross-app-access-saml/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:04:22+00:00"
---

# Summary: Enabling Cross App Access for SAML-Based Resource Apps

## Summary
Cross App Access (XAA) enables applications using Security Assertion Markup Language (SAML) to gain API access without migrating to OpenID Connect (OIDC). This is achieved by presenting an Identity Assertion Authorization Grant (ID-JAG), a short-lived JWT, to the resource authorization server. The server validates this ID-JAG, resolves the user from its claims, and issues a standard access token, keeping the existing SAML SSO flow intact. This allows SAML-federated customers to utilize modern API access patterns seamlessly.

## Key points
- XAA uses the Identity Assertion Authorization Grant (ID-JAG), which is a JWT issued by the customer's Identity Provider (IdP).
- The core process involves posting the ID-JAG to the resource authorization server, which resolves the `NameID` and issues an access token.
- Key ID-JAG claims include `sub_id` (primary for resolution), `aud` (endpoint URL), `client_id`, `email`, and `jti` (for replay protection).
- For SAML apps, user resolution must primarily use the combination of `NameID` + `sp_name_qualifier` due to the lack of a direct `sub` claim.
- Validation requires binding the ID-JAG's `iss` to a registered connection *before* verifying the signature against the connection's JWKS.
- The standard flow involves: Mapping identity $\rightarrow$ Validating ID-JAG/Resolving user $\rightarrow$ Issuing access token $\rightarrow$ Updating metadata.
- The ID-JAG replaces the need for a refresh token; clients resubmit the ID-JAG upon access token expiry.
- The authorization server metadata must include `grant_types_supported` as `urn:ietf:params:oauth:grant-type:jwt-bearer` and `authorization_grant_profiles_supported` as `urn:ietf:params:oauth:grant-profile:id-jag`.

## Why it matters
Software engineers building APIs for SAML-federated clients can support modern API access patterns without forcing a full protocol migration to OIDC. Data practitioners can leverage this to ensure consistent authentication and authorization across diverse application types.
