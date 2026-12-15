---
title: "Choosing the Right Auth0 Plan for Production Security"
source: "Auth0 Blog"
source_id: "auth0-blog"
category: "company"
url: "https://auth0.com/blog/selecting-right-auth0-plan-for-production-security/"
author: "@auth0"
published: "2026-12-02"
fetched_at: "2026-12-15T06:05:54+00:00"
tags: []
---

# Choosing the Right Auth0 Plan for Production Security

_Original: https://auth0.com/blog/selecting-right-auth0-plan-for-production-security/_

When engineering teams evaluate their Auth0 setup, scaling discussions usually begin with crossing the 25,000 monthly active user (MAU) limit. However, while the Free tier covers 25,000 MAUs, the Essentials and Professional (B2C and B2B) plans start at 500 MAUs and scale in predictable volume tiers as your user base grows. Because of this, teams rarely move to Essentials or Professional just for higher user counts. Instead, they make the switch when they need deeper observability, automated threat mitigation, and secure integrations for AI agents.

Relying on basic rate limiting and standard token endpoints is fine for development, but [production environments](https://auth0.com/blog/selecting-right-auth0-plan-for-production-security/customeradvocate@auth0.com) require automated responses to credential stuffing and real-time telemetry. Let’s look under the hood at how Essentials and Professional tiers actually implement these capabilities.

## Auth0 Breached Password Detection: Implementation and DX

[Brute Force Protection](https://auth0.com/docs/secure/attack-protection/brute-force-protection) blocks repeated failed logins against a single account, while [Suspicious IP Throttling](https://auth0.com/docs/secure/attack-protection/suspicious-ip-throttling) limits high-velocity login attempts originating from a single IP address. Modern credential-stuffing attacks bypass both by using distributed residential proxies to test valid, leaked email and password combinations at low velocity across thousands of different IPs.

On the Professional plan, [Breached Password Detection](https://auth0.com/docs/secure/attack-protection/breached-password-detection) intercepts the authentication flow at the identity provider level. Before issuing a token, Auth0 hashes the submitted password and checks it against a database of known compromised credentials.

### Developer experience

Instead of building custom middleware to check passwords against the [Have I Been Pwned API](https://haveibeenpwned.com), you enable a toggle in the dashboard. Native Breached Password Detection executes upstream of custom Actions; if a match is found, Auth0 automatically halts the token exchange, triggers a password reset flow, and [raises a `pwd_leak` event](https://auth0.com/docs/tenant-logs).

Because this protection runs upstream, your custom [Auth0 Actions](https://auth0.com/docs/customize/actions) (Node.js functions executed during the login pipeline) can focus on business logic, like enforcing strict MFA requirements on every login for privileged roles using the [`api.multifactor`](https://auth0.com/docs/customize/actions/flows-and-triggers/login-flow/api-object) object:

```javascript
exports.onExecutePostLogin = async (event, api) => {
  const isPrivileged = event.authorization?.roles?.includes('Admin');

  // Require MFA on every login for Admin users (disable browser remember)
  if (isPrivileged) {
    api.multifactor.enable('any', {
      allowRememberBrowser: false
    });
  }
};
```

This shifts the burden of credential auditing and access control off your backend and into the Auth0 pipeline.

## Real-Time Log Streaming and Telemetry Pipelines

When an anomalous token exchange occurs, polling an API for logs is an anti-pattern. Scaling your tier shifts your telemetry strategy from batch retrieval to event-driven architectures.

- Free Plan: 24-hour log retention.
- Essentials and Professional: 5- to 10-day retention, featuring native real-time log streaming.

The Essentials and Professional plans allow you to stream identity telemetry directly into your central observability stack via webhooks or native integrations (Datadog, AWS EventBridge, Azure Event Hubs, Splunk). The Essentials plan supports one concurrent stream, and Professional supports two.

Instead of manual exports, your infrastructure receives JSON event payloads in near real time. This allows you to configure Datadog monitors or EventBridge rules to trigger automated AWS Lambda functions the moment Auth0 logs critical security events, such as sensitive Management API operations (`sapi`), breached credentials (`pwd_leak`), or accounts blocked after repeated failed login attempts (`limit_wc`).

## Environment Isolation and Configuration

Transitioning to the Essentials or Professional plan unlocks two critical infrastructure capabilities:

- Environment Isolation: The Free tier limits you to a single tenant. Essentials provides three tenants, allowing proper environment separation (Dev, Staging, Prod) and enabling GitOps workflows. You can use the `auth0-deploy-cli` to securely synchronize configurations across environments. Professional gives you up to 12 tenants, which is ideal if your company runs multiple distinct products, regional deployments, or separate customer-facing brands that require completely isolated user databases and team access controls.
- Advanced MFA Factors: While the Free tier gives you passkeys for primary passwordless authentication, scaling up adds advanced programmatic MFA. The Essentials plan natively includes Pro MFA, allowing you to use Cisco Duo or one-time password apps (like Google Authenticator) as secondary factors. Upgrading to Professional natively includes Enterprise MFA (which is also available as an add-on specifically for the B2B Essentials plan). Enterprise MFA includes SMS/voice/email codes, WebAuthn (security keys and platform biometrics), and push notifications via the Auth0 Guardian app. This allows you to build step-up authentication flows directly into your sensitive API routes.

## Securing AI Agents: MCP, Token Vault, and CIBA

Deploying autonomous AI agents (using frameworks like LangGraph) can introduce an attack vector if agents are granted long-lived access tokens. Auth0 provides dedicated AI security capabilities, available across our self-service plans and expandable via add-ons, to govern these programmatic workflows:

- **Auth for Model Context Protocol (MCP)**: Auth for MCP secures remote MCP servers using OAuth 2.1. MCP clients obtain scoped access tokens for the user, and the MCP server validates them. When the MCP server needs to call your internal APIs on the user's behalf, it can use On-Behalf-Of Token Exchange to swap the client's token for a short-lived token scoped specifically to that downstream API (for example, read:documents).
- **Token Vault**: Storing third-party refresh tokens in your app database creates a major security liability. Token Vault acts as an isolated credential broker that securely stores the user's third-party access and refresh tokens. When your agent needs to call an external service like GitHub, it exchanges its Auth0 token for a GitHub access token, ensuring the agent never stores or handles the long-lived refresh token. (Essentials and Professional include up to three Token Vault integrations out of the box, with additional capacity available as an add-on.)
- **Client-Initiated Backchannel Authentication (CIBA)**: Available as an add-on on Essentials and Professional, CIBA enables out-of-band authorization for asynchronous or high-stakes agent actions (such as executing a financial transfer):

1. The agent pings your backend.
2. Your backend calls Auth0's CIBA endpoint.
3. Auth0 pushes an approval notification to the user’s authenticated mobile device.
4. The agent is strictly denied the downstream token until the user approves the transaction out of band.

## Architecture Summary: When to Scale Your Auth0 Deployment

Building production authentication is about pipeline extensibility, threat mitigation, and robust observability. Relying on basic tier limits forces your team to build custom log-polling scripts and handle credential stuffing manually. Adopting the Essentials or Professional architecture shifts this heavy lifting to our infrastructure, freeing your engineering resources for core product development.

| Capability | Free Plan | Essentials Plan | Professional Plan |
|---|---|---|---|
| **Attack Protection** | Brute Force Protection & Suspicious IP Throttling | Brute Force Protection & Suspicious IP Throttling | Breached Password Detection & Enhanced Password Protection |
| **Audit Log Retention** | 1 Day | 5 Days | 10 Days |
| **Log Streaming** | Not Included | 1 Log Stream | 2 Log Streams |
| **MFA Factors** | Passkeys & Passwordless | Pro MFA (Cisco Duo, OTP apps) + Enterprise MFA (Add-on for B2B Essentials) | Enterprise MFA (WebAuthn, Auth0 Guardian, SMS/Voice) |
| **AI Agent Security** | Auth for MCP Included & 2 Token Vault connections | Auth for MCP Included (Add-on available), 3 Token Vault connections (Add-on available) & CIBA (Add-on) | Auth for MCP Included (Add-on available), 3 Token Vault connections (Add-on available) & CIBA (Add-on) |
| **Environment Isolation** | 1 Tenant | 3 Tenants (Dev, Staging, Prod) | 12 Tenants (Separate Products/Teams) |
| **Support Coverage** | Community Forum | Standard Ticketed Support | Standard Ticketed Support |

To review the exact technical limits and feature flags available, check the **Settings > Subscriptions** tab in your Auth0 Dashboard, or email us at [customeradvocate@auth0.com](mailto:customeradvocate@auth0.com) for a deeper architectural review of your stack.

If you do not have an Auth0 account yet, [create one for free](https://a0.to/blog_signup).

About the author

Carlos Aguilar

Customer Advocate

[View Profile→](https://auth0.com/blog/authors/carlos-aguilar/)
