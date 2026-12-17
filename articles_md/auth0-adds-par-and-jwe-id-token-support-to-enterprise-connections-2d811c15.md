---
title: "Auth0 adds PAR and JWE ID Token Support to Enterprise Connections"
source: "Auth0 Blog"
source_id: "auth0-blog"
category: "company"
url: "https://auth0.com/blog/enterprise-connections-support-par-jwe-tokens-early-access/"
author: "@auth0"
published: "2026-12-16"
fetched_at: "2026-12-16T20:31:07+00:00"
tags: []
---

# Auth0 adds PAR and JWE ID Token Support to Enterprise Connections

_Original: https://auth0.com/blog/enterprise-connections-support-par-jwe-tokens-early-access/_

In November 2021, we showed how to [integrate Singpass with Auth0](https://auth0.com/blog/auth0-integration-with-singpass/). It took two workarounds: a customized Universal Login page that embedded Singpass's QR code SDK, and a proxy in front of Singpass's token endpoint that added a `nonce`, signed an ES256 client assertion, and verified the ES256-signed ID token.

Both sides have moved since. Singpass requires all of its APIs to comply with FAPI 2.0 by the end of December, 2026, and Auth0's OpenID Connect enterprise connection has closed the gaps one by one: ES256 Private Key JWT, back-channel `nonce`, DPoP, and, in December 2026, Pushed Authorization Requests (PAR) and encrypted (JWE) ID tokens. Auth0 now federates to Singpass as a standard OpenID Connect connection.

Note that Auth0 already supports PAR, DPoP, and encrypted (JWE) access tokens when acting as the OpenID Provider (OP) for your applications. This post is about the other side: enterprise connections, where Auth0 is the relying party (RP) and an upstream IdP, such as Singpass, is the OP.

![Same standards, both sides of Auth0: PAR and JWE ID tokens are new on enterprise connections.](https://images.ctfassets.net/23aumh6u8s0i/4YdWHpy6Ij0tutKyv4Ktw9/ba0bbe5038596d716ce3671a2110cbfb/roles.png) *Same standards, both sides of Auth0: PAR and JWE ID tokens are new on enterprise connections.*

## Singpass, FAPI 2.0, PAR and JWE

[Singpass](https://www.singpass.gov.sg) is Singapore's national digital identity. Singpass Login authenticates residents to government and private-sector services over OpenID Connect, and because it releases personal data such as the NRIC (national ID) number, it operates as a FAPI 2.0 OpenID Provider (OP).

The [FAPI 2.0 Security Profile](https://openid.net/specs/fapi-security-profile-2_0-final.html) hardens OAuth 2.0 for high-value APIs, such as open banking and government services. It requires clients to use:

- Pushed Authorization Requests (RFC 9126)
- PKCE with S256 (RFC 7636)
- Sender-constrained tokens with DPoP (RFC 9449) or mutual TLS
- Asymmetric client authentication with private_key_jwt or mutual TLS

### Learn FAPI to move beyond OAuth bearer tokens and implement top identity security.

[DOWNLOAD YOUR FREE EBOOK](https://auth0.com/resources/whitepapers/developers-guide-to-FAPI?utm_source=auth0_blog&utm_medium=sc&utm_campaign=banner_fapi_ebook)

Singpass adds one requirement that FAPI 2.0 does not mandate: its ID tokens are always encrypted.

**PAR** moves the authorization request off the browser. The client (here, Auth0) POSTs its authorization parameters to the IdP's PAR endpoint, authenticates with its client assertion, and receives a short-lived `request_uri`. The browser is redirected with only `client_id` and `request_uri`, so the parameters cannot be read or tampered with in transit, and the IdP authenticates the client *before* the user sees a login page.

**JWE ID tokens** keep claims confidential. The IdP signs the ID token as usual, then encrypts it ([per RFC 7516](https://www.rfc-editor.org/rfc/rfc7516)) using the client's public encryption key. The result is a nested JWT with five parts instead of three, which only the private key holder can read wherever it travels.

![Timeline from a custom proxy in 2021 to standard federation in 2026.](https://images.ctfassets.net/23aumh6u8s0i/4ukym0ezkMOI9x0Yafo2EF/9a12c18e9e7b245cde6591d49c8fc161/SingpassFAPI_Auth0.png) *From a custom proxy in 2021 to standard federation in 2026.*

## Setting Up Singpass as an OpenID Connect Connection

Each Singpass FAPI 2.0 requirement now maps to a standard connection option:

| Singpass requirement | Auth0 connection option | Available since |
|---|---|---|
| Client assertion and ID token signed with ES256 | `token_endpoint_auth_method: private_key_jwt token_endpoint_auth_signing_alg: ES256` | [Oct 2025](https://auth0.com/changelog#39RZCNYZg2waEwr5fLhd7d) |
| `nonce` in the authorization code flow | `send_back_channel_nonce: true` | Dec 2025 |
| DPoP-bound code and tokens | `dpop_signing_alg: ES256` | [May 2026](https://auth0.com/changelog#Bqn7JFXNtNpr5pK4SjNYF) |
| PKCE with `S256` | `connection_settings.pkce: S256` | Already supported |
| Pushed Authorization Requests | `enable_pushed_authorization_requests: true` | [Nov 2026](https://auth0.com/changelog#2GV1CS4tk0oooesEB3FJfW) (Beta)  
[Dec 2026 (EA)](https://auth0.com/docs/authenticate/enterprise-connections/par-enterprise-connections) |
| Encrypted ID token | `id_token_encrypted_response_alg: ECDH-ES+A128KW` | [Nov 2026](https://auth0.com/changelog#2GV1CS4tk0oooesEB3FJfW) (Beta)  
[Dec 2026 (EA)](https://auth0.com/docs/authenticate/enterprise-connections/jwe-enterprise-connections) |

### 1. Register a login app in the Singpass Developer Portal

In the [Singpass Developer Portal](https://developer.singpass.gov.sg), create a staging Login app. Its App ID is your `client_id`. Then configure:

- Redirect URL: https://{your-custom-domain}/login/callback
- JWKS endpoint: https://{your-custom-domain}/oauth/connection/{connection-name}/.well-known/jwks.json. Auth0 generates and hosts the keys behind this URL, so choose the connection name now.
- Scopes: openid, plus user.identity only if you need the NRIC or FIN (see below), as well as optional Email Address, Mobile Number, and Principal Name.

![Singpass developer portal for configuring a FAPI 2.0 client.](https://images.ctfassets.net/23aumh6u8s0i/7Lr8bBLDoZGN8dpqqtOuCX/d6543265fdb2bac8bcb2f84b6498a4ed/SingpassConfigurationScreen.png)

### 2. Create the OpenID Connect connection

In your [Auth0 dashboard](https://manage.auth0.com/), go to **Authentication > Enterprise > OpenID Connect**, create a connection with the name you chose, and configure the following settings:

- Discovery URL: https://stg-id.singpass.gov.sg/fapi/.well-known/openid-configuration (production: https://id.singpass.gov.sg/fapi/.well-known/openid-configuration)
- Scopes: openid user.identity email mobileno name
- Use Pushed Authorization Request (PAR): Enable the toggle
- Set PKCE explicitly. In the connection profile, set PKCE to S256. Singpass's discovery document does not advertise code_challenge_methods_supported, so the default auto setting turns PKCE off.

![Auth0 Dashboard OpenID Connect settings](https://images.ctfassets.net/23aumh6u8s0i/1L6YRg4u4twty4OrfjX6fC/7fc34c7f1561b1d14ffc1d533b5d5895/auth0-manage-conn-general.png)

On the **Credentials** tab:

- Client ID: the Singpass App ID from step 1
- Communication Channel: Back Channel
- Nonce: enable nonce for back-channel requests
- DPoP: enable Demonstrating Proof of Possession (DPoP) with DPoP signing algorithm ES256.
- Authentication Method: Private Key JWT with ES256. Pick it at creation: Singpass rejects a JWKS that contains any non-EC key.

![Auth0 Dashboard Authentication Settings](https://images.ctfassets.net/23aumh6u8s0i/7m7nejqTdo2XI9LGdWLZ3c/004e670967c90ba10d9289fd09ba8087/auth0-manage-conn-general-top.png)

If you manage your tenant as code, here is the equivalent Terraform resource. It also sets the Singpass-specific options from step 3:

```bash
resource "auth0_connection" "singpass-stg-fapi" {
  name     = "singpass-stg-fapi"
  strategy = "oidc"

  options {
    client_id                       = "{singpass-app-id}"
    scopes                          = ["openid", "user.identity", "email", "mobileno", "name"]
    type                            = "back_channel"
    discovery_url                   = "https://stg-id.singpass.gov.sg/fapi/.well-known/openid-configuration"
    token_endpoint_auth_method      = "private_key_jwt"
    token_endpoint_jwtca_aud_format = "issuer"
    token_endpoint_auth_signing_alg = "ES256"
    send_back_channel_nonce         = true
    dpop_signing_alg                = "ES256"
    connection_settings {
      pkce = "S256"
    }
    upstream_params = jsonencode({
      "authentication_context_type" : {
        "value" : "APP_AUTHENTICATION_DEFAULT"
      }
    })
  }
}
```

### 3. Enable PAR, JWE and Singpass's context parameter

In the Credentials tab, scroll down to set:

- ID Token Protection: set to Signed and Encrypted
- Require ID Token Encryption: Enable

![Auth0 Dashboard Credentials tab](https://images.ctfassets.net/23aumh6u8s0i/9jrnbQqexbgr1y4Z0SAR7/a0e873e6bb3972b24cfbc6103da3af45/auth0-manage-conn-general-buttom.png)

The changes we just did via the management dashboard are equivalent to the following update to the connection with the Management API. `PATCH` replaces the entire `options` object, so `GET` the connection first and merge these fields into its existing options:

```json
PATCH /api/v2/connections/{connection-id}

{
  "options": {
    "enable_pushed_authorization_requests": true,
    "id_token_encrypted_response_alg": "ECDH-ES+A128KW",
    "upstream_params": {
      "authentication_context_type": { "value": "APP_AUTHENTICATION_DEFAULT" }
    }
  }
}
```

- enable_pushed_authorization_requests: Auth0 pushes each authorization request to the pushed_authorization_request_endpoint in Singpass's discovery document.
- id_token_encrypted_response_alg: the switch for JWE. Auth0 provisions a current and a next encryption key, publishes them in the connection's JWKS, and decrypts the ID token before validating it. Any of Singpass's ECDH-ES+A128KW, ECDH-ES+A192KW, or ECDH-ES+A256KW works. Auth0 accepts all content encryption algorithms by default; to pin Singpass's A256CBC-HS512, set id_token_encrypted_response_encs to ["A256CBC-HS512"].
- authentication_context_type: a Singpass parameter, mandatory for Login apps, that feeds its anti-fraud checks. APP_AUTHENTICATION_DEFAULT covers general sign-in; Singpass lists values for payments, account changes, and other transactions. With PAR, upstream parameters travel in the PAR request body.

The connection's JWKS now holds both key types Singpass requires, an EC *signing key* and an EC *encryption key*, each with a current and a next key (next keys omitted for brevity):

```json
{
  "keys": [
    {
      "kty": "EC", "crv": "P-256",
      "use": "sig", "alg": "ES256",
      "kid": "bEVkcpRc...", "x": "...", "y": "..."
    },
    {
      "kty": "EC", "crv": "P-256",
      "use": "enc", "alg": "ECDH-ES+A128KW",
      "kid": "Hr-Z2wtA...", "x": "...", "y": "..."
    }
  ]
}
```

Here is the complete connection-level [jwks.json](https://id.abbaspour.net/oauth/connection/singpass-stg-fapi/.well-known/jwks.json) file we used for this blog post.

### 4. Test the flow

Enable the Singpass connection for an application and start a login with that connection:

- The browser redirects to Singpass's authorization endpoint with only two parameters: client_id and request_uri. Scope, state, nonce, the PKCE challenge, and the context type stay in the back channel.
- Singpass shows its own login page, so Universal Login needs no customization.
- Once the user approves the login with a passkey or by scanning a QR code in the Singpass app, Auth0 redeems the code with a client assertion and a DPoP proof, decrypts the ID token, verifies its signature and nonce, and signs the user in.

![Singpass login screen](https://images.ctfassets.net/23aumh6u8s0i/1HgcIvUkIxTtOlU2EIokuI/083564c0aaa83a19d2ad5d87852061cc/SingpassLoginScreen.png)

The resulting user profile:

![Auth0 Dashboard User Details](https://images.ctfassets.net/23aumh6u8s0i/ZyOYgaca3YMUsWneNBYGy/47365a34f40d483e6eb4fa6fb1d0c813/Auth0DashboardUserDetails.png)

## The sub Claim Changed

Singpass's FAPI 2.0 API also simplified the subject. The pre-FAPI `sub` packed key-value pairs, including the NRIC for some app profiles:

```json
{ "sub": "s=S8829314B,u=1c0cee38-3a8f-4f8a-83bc-7a0e4c59d6a9" }
```

The FAPI 2.0 `sub` is just the user's UUID. Identity attributes move to a new `sub_attributes` claim, returned only for the scopes you request: `user.identity` for the NRIC or FIN, and `name`, `email`, or `mobileno`.

```json
{
  "sub": "1c0cee38-3a8f-4f8a-83bc-7a0e4c59d6a9",
  "sub_type": "user",
  "sub_attributes": {
    "account_type": "standard",
    "identity_number": "S8829314B",
    "identity_coi": "SG"
  }
}
```

For Auth0, this means:

- No parsing. The 2021 integration needed a Fetch User Profile script to extract the UUID. Auth0 now uses sub as is, and the user ID becomes oidc|{connection-name}|{uuid}.
- Stable identifiers. The UUID is the same in both APIs. If you are moving from the 2021 custom connection, link or migrate existing users on the UUID.
- Minimal PII. With the default mapping, sub_attributes is stored in the user profile, including NRIC if you requested user.identity. Request that scope only if you need it.

## Not Just for Singpass

PAR and JWE ID tokens are standards and work with both OpenID Connect and Okta Workforce enterprise connections. They are worth enabling wherever ID tokens carry high-value data:

- Government and [national digital identity providers](https://auth0.com/blog/government-resident-services-ai-identity-infrastructure/), whose ID tokens carry national ID numbers and verified attributes.
- Open banking and open data [ecosystems built on FAPI 2.0](https://auth0.com/blog/common-fapi-misconceptions/), where PAR, DPoP, and private_key_jwt are baseline requirements.
- Healthcare and insurance IdPs that release regulated personal data as claims.
- Front-channel connections, where the ID token passes through the browser, and encryption keeps it opaque end-to-end.

Auth0 supports `RSA-OAEP-256`, `RSA-OAEP-384`, `RSA-OAEP-512`, and the `ECDH-ES` family for key management, as well as all six content encryption algorithms in [RFC 7518](https://www.rfc-editor.org/info/rfc7518/). If your IdP's discovery document lists `pushed_authorization_request_endpoint` or `id_token_encryption_alg_values_supported`, you can enable the matching feature without writing code.

## Learn More

- Configure Encrypted ID Tokens (JWE) for Enterprise Connections
- Configure Pushed Authorization Requests (PAR) for Enterprise Connections
- Private Key JWT client authentication for Okta and OIDC connections
- DPoP for enterprise connections
- Create connection keys in the Management API
- Rotate connection keys in the Management API
- Singpass FAPI 2.0 integration guide and migration guide
- FAPI 2.0 Security Profile

About the author

Amin Abbaspour

Product Architect

[View Profile→](https://auth0.com/blog/authors/amin-abbaspour/)
