---
title: "Authentication and Authorization: What's New in .NET 11"
article: "authentication-and-authorization-what-s-new-in-net-11-53104a10.md"
source: "Auth0 Blog"
url: "https://auth0.com/blog/authentication-and-authorization-what-s-new-in-net-11/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:28:00+00:00"
---

# Summary: Authentication and Authorization: What's New in .NET 11

## Summary
.NET 11 introduces several refinements to authentication and authorization, notably adding authentication refresh for SignalR connections, ensuring consistent authorization attribute enforcement across all endpoint types, and improving passkey usability by inferring meaningful names. The key outcomes include eliminating stale token issues on long-lived SignalR connections, allowing a single authorization attribute to govern MVC, SignalR, and Blazor components, and providing clearer passkey management interfaces. These changes allow developers to build more robust, consistent, and user-friendly security layers with less architectural compromise.

## Key points
- **SignalR Authentication Refresh:** Allows long-lived SignalR connections to swap their `ClaimsPrincipal` in place by hitting a dedicated `/refresh` endpoint, rather than closing and reconnecting.
- **Consistent Authorization Model:** Custom authorization attributes implementing `IAuthorizationRequirementData` are now honored uniformly across Minimal APIs, MVC controllers, SignalR hubs, and Blazor components via `AuthorizationPolicy.CombineAsync`.
- **Passkey Naming:** ASP.NET Core Identity now infers display names for passkeys based on the authenticator's AAGUID, supporting built-in mappings for providers like Google Password Manager and iCloud Keychain.
- **TimeProvider Usage:** ASP.NET Core Identity now uses `TimeProvider` instead of `DateTime`/`DateTimeOffset`, enabling easier unit testing of time-dependent security logic.
- **TLS Channel Binding:** Kestrel passes the TLS channel binding token to the Kerberos or NTLM exchange on HTTPS, defending against relay attacks without configuration.
- **`[ShortCircuit]` Attribute:** This attribute executes an endpoint immediately after routing, bypassing the rest of the pipeline (including AuthN and CORS), ideal for health checks.

## Why it matters
Software engineers and data practitioners working with modern ASP.NET Core applications should care because these updates eliminate common security edge cases and reduce the cognitive load of ensuring authorization policies behave consistently across different application models.
