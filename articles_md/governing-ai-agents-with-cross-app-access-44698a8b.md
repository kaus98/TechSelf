---
title: "Governing AI Agents with Cross-App Access"
source: "Zendesk Engineering"
source_id: "zendesk-engineering"
category: "company"
url: "https://zendesk.engineering/governing-ai-agents-with-cross-app-access-2eca0a161631?source=rss----a88376ea904a---4"
author: "Ralf Gueldemeister"
published: "2026-12-14"
fetched_at: "2026-12-15T06:04:26+00:00"
tags: []
---

# Governing AI Agents with Cross-App Access

_Original: https://zendesk.engineering/governing-ai-agents-with-cross-app-access-2eca0a161631?source=rss----a88376ea904a---4_

[Ralf Gueldemeister](https://medium.com/@rgueldem?source=post_page---byline--2eca0a161631------------------------------------------)

4 min read

·

5 hours ago

--

Many of our customers use OAuth to authorize third-party applications to access Zendesk on their behalf. This usually involves logging into Zendesk and reviewing requested permissions on a consent. This works well for individual users, but becomes difficult to manage when large organizations need to coordinate access across many users and dozens or hundreds of applications.

Press enter or click to view image in full size

AI Agents requesting access to a Zendesk account

[Cross-App Access](https://xaa.dev/?have=resource&want=test&via=oidc) instead lets administrators manage which users and applications can connect through their central identity providers. For approved integrations, users can then connect directly to Zendesk without another consent prompt. We want to ensure that large enterprises can streamline access controls, using Cross-App Access as a key building block. The [Enterprise-Managed Authorization](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization) extension for the Model Context Protocol uses this approach to centralize access to MCP servers.

### Cross App Access with Identity Assertions

Under the hood, Cross-App Access uses the [Identity Assertion JWT Authorization Grant](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-identity-assertion-authz-grant-06) (ID-JAG), an OAuth profile under development in the IETF. It combines OAuth token exchange, defined in RFC 8693, with the JWT bearer authorization grant defined in RFC 7523. The grant identifies the user, the requesting client and included the authorization by a trusted identity provider. At the core of the extension is the ID-JAG, a signed JWT of type `oauth-id-jag+jwt`. We are going to focus on the most relevant claims in the following example:

```
{  "jti": "ID.BnnZ-SzdH",  "iss": "https://acme.okta.com",  "aud": "https://acme.zendesk.com",  "iat": 1791494975,  "exp": 1791495275,  "sub": "00u1850",  "email": "acme-user@example.com",  "client_id": "client1",  "scope": "read"}
```

- The issuer (iss) and signer of the JWT. This is always an identity provider trusted by the resource application via its configured single sign-on setup.
- The audience (aud) of the JWT. ID-JAG mandates that JWTs are issued for a specific resource authorization server, which this claim captures. In our example, this always refers to a specific Zendesk account.
- The subject (sub) of the JWT represents the user that initiated the request and on whose behalf the client acts. The value is the identifier used by the identity provider.
- The email of the subject. Zendesk uses this optional claim to look up the user on the Zendesk account. Alternatively, an external ID could be used. This aligns with our single sign-on implementation for OpenID Connect (OIDC).
- The client ID of the AI agent that acts on behalf of the user, as configured in Zendesk.
- The scope as authorized by the identity provider, which may be more restricted than what the client initially requested. Zendesk can further restrict the scope based on access policies.

### Establishing Trust via Identity Federation

ID-JAG provides cross-domain access, involving two applications that run in two separate trust domains, federated via the identity provider. The requesting application acquires the ID-JAG JWT via token exchange and [presents the JWT to Zendesk](https://developer.zendesk.com/api-reference/ticketing/oauth/grant_type_tokens/#identity-assertion-jwt-authorization-grant), acting as the resource app. The identity provider authenticates the client before issuing an ID-JAG. The receiving authorization server requires client authentication. Newer drafts of the specification also allow for [proof of possession](https://www.rfc-editor.org/rfc/rfc9449.html) of a key bound to the ID-JAG. In the Zendesk flow described here, clients must be registered as confidential clients and authenticate in order to use Cross-App Access.

This flow builds on the existing trust relationship between Zendesk accounts and the identity provider. The identity provider acts as the mediator, establishing the link between the requesting app and resource app by attesting to the identities of the user and client. Administrators must configure the single sign-on integration and provision the OAuth client. Asserted users must map to existing user records on the receiving Zendesk account. User provisioning is separate from this flow.

Press enter or click to view image in full size

Full ID-JAG flow

The identity provider is responsible for authorizing the request and enforcing applicable restrictions, e.g. which users or clients may use the integration and which scopes may be used. In the flow shown here, the client authenticates separately to the identity provider and to Zendesk. The actual authorization grant with an ID-JAG assertion and client authentication looks as follows:

```
curl https://acme.zendesk.com/oauth/tokens \  --data-urlencode 'grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer' \  --data-urlencode "assertion=$ID_JAG_JWT" \  --data-urlencode 'client_id=client1' \  --data-urlencode "client_secret=$CLIENT_SECRET" \  --data-urlencode 'scope=read'
```

Before issuing an access token, Zendesk validates the JWT type, trusted issuer, audience, expiration and other claims. We also validate the assertion’s signature using public keys published at the `jwks_uri` URL obtained through OIDC discovery. If the assertion is valid, Zendesk maps the identity to an existing user and applies access policies.

Token renewal also matters. The ID-JAG profile recommends that the authorization server not issue refresh tokens, ensuring that the identity provider is in the loop when a new grant is required. Changes at the identity provider can restrict future grants. Existing access tokens should be revoked manually if necessary.

### Wrapping up: Cross-App Access for Centralized Governance

Cross-App Access provides enterprises with a central place to govern which applications can act on behalf of their users. For approved integrations, employees are no longer presented with repetitive and technical consent prompts. Resource applications such as Zendesk retain control over who gets access. You can utilize Cross-App Access for single sign-on configurations now, an easy starting point is the official [Okta integration](https://www.okta.com/integrations/zendesk/).
