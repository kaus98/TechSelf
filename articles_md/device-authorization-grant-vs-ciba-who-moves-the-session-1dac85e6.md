---
title: "Device Authorization Grant vs. CIBA: Who Moves the Session?"
source: "Auth0 Blog"
source_id: "auth0-blog"
category: "company"
url: "https://auth0.com/blog/device-authorization-grant-vs-ciba-who-moves-the-session/"
author: "@auth0"
published: "2026-12-15"
fetched_at: "2026-12-16T10:30:15+00:00"
tags: []
---

# Device Authorization Grant vs. CIBA: Who Moves the Session?

_Original: https://auth0.com/blog/device-authorization-grant-vs-ciba-who-moves-the-session/_

At a conference, during a conversation with a software engineer, it became clear that two flows blurred together in their head. In their words: "A smart TV shows a code, and I approve it on my phone. A call center agent asks for a payment, and I approve it on my phone. Same phone, similar approval screen, same feeling of *a thing somewhere else is waiting for me.* So what is the difference, and does it matter which one you pick?"

It matters a lot. Pick the wrong one and you either cannot ship on the device, or you hand attackers a phishing channel. Let's untangle the two, starting with what they share.

## What the Two Flows Have in Common

Both the [OAuth 2.0 Device Authorization Grant](https://auth0.com/docs/get-started/authentication-and-authorization-flow/device-authorization-flow) ([RFC 8628](https://datatracker.ietf.org/doc/html/rfc8628)) and [Client-Initiated Backchannel Authentication (CIBA)](https://auth0.com/docs/get-started/authentication-and-authorization-flow/client-initiated-backchannel-authentication-flow) are **cross-device flows**. [RFC 10027](https://www.rfc-editor.org/rfc/rfc10027), the Best Current Practice for the security of these flows, gives the two devices names:

- The Consumption Device is where the user starts the request (the TV, the kiosk, the CLI).
- The Authorization Device is a second, personally trusted device where the user approves it, usually a smartphone.

Three properties follow from that setup, and they are the same for both flows:

- The Consumption Device does not need a browser or a keyboard for the user to sign in.
- The two devices do not need a direct connection. They never talk to each other. Each talks to the Authorization Server.
- Neither flow is meant for same-device scenarios. If the user's app and browser live on the same device, use the Authorization Code flow with PKCE. RFC 10027 says it plainly: cross-device protocols should not be used when everything is on one device.

At first glance, then, they look like two names for one idea. The difference is hiding in one question: **how does the approval request find its way to the Authorization Device?**

## How the Device Authorization Grant Moves the Session

In the Device Authorization Grant, **the user moves the session**. The Authorization Server has no idea who is sitting in front of the TV. It only knows that some client asked for a code.

In short, here is how it works in Auth0:

1. The device calls the /oauth/device/code endpoint, as in the following example: `POST /oauth/device/code HTTP/1.1
Host: your-tenant.auth0.com
Content-Type: application/x-www-form-urlencoded

client_id=a4uFTLz6HjGRA8LM2opHBzcKHhCXFtMk8
&scope=openid profile offline_access
&audience=https://api.example.com`
2. The server returns a device_code, a user_code, a verification_uri and a polling interval, as shown below: `HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{
  "device_code": "GmRhmhcxhwAzkoEqiMEg_DnyEysNkuNhszIySk9eS",
  "user_code": "WDJB-MJHT",
  "verification_uri": "https://your-tenant.auth0.com/activate",
  "verification_uri_complete": "https://your-tenant.auth0.com/activate?user_code=WDJB-MJHT",
  "expires_in": 900,
  "interval": 5
}`
3. The device displays the user_code and the URI, or a QR code that encodes the complete URI.
4. The user scans the QR code or types the code on their phone, signs in, and confirms.
5. Meanwhile, the device polls /oauth/token until it gets tokens or the codes expire.

> Take a visual tour of the details of the [Device Authorization flow on identiflows.dev](https://identiflows.dev/diagrams/oauth-device-authorization/).

Notice who does the work in step 4. The human is the transport, while the code on the TV screen is the only thing linking the TV to the phone.

That is why the flow asks so little of the device. It needs to make HTTPS requests and display some text. It does not need to know the user, and **the user does not need to have registered anything beforehand**. A printer, a media console, and a CLI on a headless server all qualify.

It is also why the flow has a weakness. **The server cannot verify that the person who enters the code is the person who is standing at the device**. Anyone can ask for a code. Anyone can convince someone else to enter it.

## How CIBA Moves the Session

CIBA flips the arrangement. **The client already knows who the user is**, and the Authorization Server moves the request to them.

The client sends a request to the `/bc-authorize` endpoint with a hint that identifies the user, as in the following example:

```http
POST /bc-authorize HTTP/1.1
Host: your-tenant.auth0.com
Content-Type: application/x-www-form-urlencoded

client_id=a4uFTLz6HjGRA8LM2opHBzcKHhCXFtMk8
&client_secret=...
&scope=openid profile
&login_hint={"format":"iss_sub", "iss":"https://your-tenant.auth0.com/", "sub":"auth0|w3iere4nf..."}
&binding_message=Approve a USD 200 transfer to ACME
&requested_expiry=120
```

The Authorization Server then notifies the user on their Authorization Device. A binding message, such as "Approve a $200 transfer to ACME", tells the user exactly what they are approving. In Auth0, that notification is a [Guardian](https://auth0.com/docs/secure/multi-factor-authentication/auth0-guardian) push notification by default, or an email if you enable it. The CIBA specification allows other channels as well, such as SMS.

The user reviews the request and approves or denies it on their phone.

The client, in the meantime, waits for the token. Currently, Auth0 only supports poll mode, so the client polls the token endpoint. The [CIBA specs](https://openid.net/specs/openid-client-initiated-backchannel-authentication-core-1_0.html#rfc.section.5) also define ping and push modes. When the user approves, it receives tokens.

There is no code to copy and no QR code to scan. The user never has to carry anything from one device to another. In other words, **the Authorization Server does the transport that the human does in the Device Authorization Grant**.

> See how the [CIBA flow](https://identiflows.dev/diagrams/oidc-ciba/) works, step by step, on identiflows.dev.

That convenience has a price, and it is the price of knowing the user:

- The client needs a user identifier before it starts. Something like a username, an email address, or a phone number.
- The user needs a registered notification channel, such as an enrolled Guardian device.

If you cannot meet those requirements, CIBA is not an option, however attractive it sounds.

## Where the Two Flows Differ on Security

RFC 10027 describes the problem both flows share: the channel between the two devices is **unauthenticated**. The user is left to judge whether a request is legitimate, and attackers aim at that judgment.

The Device Authorization Grant is more exposed to this.

Picture an attacker who requests a device code, then sends the user code to a victim along with a convincing story ("Your streaming subscription needs verification, enter this code"). The victim signs in, approves, and the attacker's device receives tokens. Nothing in the flow proves that the person approving is in front of the device that asked.

The RFC says to use the Device Authorization Grant only if other cross-device protocols are not viable, and to avoid it when the protected resources are sensitive, high value, or business critical. It also says to deploy extra mitigations such as proximity checks or pre-registered devices.

CIBA removes that particular attack: there is no code to hand to a victim. The request goes to a user the Authorization Server already knows, on a device that user registered.

But CIBA has its own weak spot. If an attacker knows or can guess the user identifier, they can start requests that land on the victim's phone. They might flood the user with notifications until one gets approved, or pair a push notification with a phone call that pressures the user to say yes. A clear binding message and rate limits matter here, and so does initiating requests only from trusted clients.

RFC 10027 still recommends CIBA over the Device Authorization Grant when the client can obtain a user identifier and the Authorization Server can reach the user. Keep in mind, however, that CIBA also has its own weak points.

## Scenarios: Which Flow Fits Where

Here is how the typical scenarios line up.

|  | Device Authorization Grant | CIBA |
|---|---|---|
| **Who transfers the session?** | The user (QR code or typed code) | The Authorization Server (push notification, email, SMS) |
| **Does the client know the user?** | No | Yes, through a user identifier |
| **Device requirements** | Minimal | A known user and a registered notification channel |
| **Exposure to unauthenticated-channel attacks** | Higher | Lower |
| **Suitable for high-value resources?** | No | With extra mitigations |
| **Typical scenarios** | Smart TVs, media consoles, printers, kiosks, CLIs on headless servers | Call center interactions, online purchases on a PC, kiosks, smart TVs |

You will notice that kiosks and smart TVs show up in both columns. That is not a mistake. The deciding factor is not the hardware, it is what the client knows.

A kiosk that asks you to scan a QR code to sign in is using the Device Authorization Grant. A kiosk where you type your phone number or loyalty ID and then get a push notification is using CIBA. The same goes for a smart TV: a TV that lets you pick your profile and then pings your phone can use CIBA, while a TV that shows a code to a user it knows nothing about cannot.

Call centers are the classic CIBA case. The agent already has the caller on the line and has identified them. A push notification to the caller's phone, with a binding message like "Approve a $200 transfer to ACME," is much stronger than reading out a code over the phone. Online purchases on a PC work the same way: the shop knows who is checking out and can ask for approval on their phone.

CIBA also shows up in AI agent scenarios. When an AI agent needs a human to approve a sensitive action in the background, [asynchronous authorization](https://auth0.com/ai/docs/get-started/asynchronous-authorization) in Auth0 uses CIBA to push the request to the user's phone. The agent knows the user, and the user is not sitting at the agent's interface, which is the shape CIBA fits well. It helps keep humans in the loop for approving an agent's critical actions.

## Three Questions That Pick the Flow for You

When I am asked which flow to use, I walk through three questions:

1. Is the user on the same device as the app? Then neither. Use Authorization Code with PKCE.
2. Can the client identify the user before the request, and can the Authorization Server reach them? Then use CIBA. Add a binding message, rate limits and, where possible, proximity checks.
3. Does the device have no way to identify the user or reach them? Then use the Device Authorization Grant, and keep it away from high-value resources. Short-lived, single-use codes and a clear "confirm this code matches" step help.

And if the resource is truly high-stakes, such as payments or sensitive data, consider whether a cross-device flow belongs there at all. Profiles like [FAPI 2.0](https://auth0.com/blog/fapi-for-developers-guide/) exist for exactly that territory, and they set a much higher bar than a code typed on a phone by supporting sender-constrained tokens with [DPoP](https://auth0.com/blog/protect-your-access-tokens-with-dpop/) or mTLS, and [PAR](https://auth0.com/blog/what-are-oauth-push-authorization-requests-par/).

Ask who knows the user. If the client does, CIBA. If nobody does, a code is all you have, so treat what it unlocks accordingly.

About the author

Andrea Chiarelli

Principal Developer Advocate

[View Profile→](https://auth0.com/blog/authors/andrea-chiarelli/)
