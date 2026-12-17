---
title: "Build a Flask App with Okta for Secure OIDC Login and Authorized API Calls"
article: "build-a-flask-app-with-okta-for-secure-oidc-login-and-authorized-api-calls-933b0d2c.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/07/28/flask-oauth-web-app/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:38:53+00:00"
---

# Summary: Build a Flask App with Okta for Secure OIDC Login and Authorized API Calls

## Summary
This tutorial demonstrates how to build a Flask web application that securely handles user authentication and authorizes API calls using Okta via OpenID Connect (OIDC). The implementation utilizes Authlib to manage the Authorization Code flow with Proof Key for Code Exchange (PKCE), ensuring adherence to OAuth 2.1 best practices. The outcome is a functional dashboard app where users can sign in with Okta, view their profile, and interact with a protected backend API using the resulting access token.

## Key points
- The application is built using Flask and leverages Authlib as the OIDC client library.
- Authentication is secured using the Authorization Code flow with PKCE (`code_challenge_method: 'S256'`).
- Configuration is managed by loading credentials (Client ID, Secret, Base URL) from a `.env` file into `config.py`.
- Key routes implemented are `/login` (initiates redirect to Okta), `/authorization-code/callback` (exchanges code for tokens), and `/logout` (clears session and redirects to Okta's end-session endpoint).
- The application supports self-service user registration by requiring configuration of a user profile policy in Okta.
- The access token, along with user info, is stored in the Flask session upon successful callback.
- Custom scopes (`openid profile email offline_access`) are added to the access token request.

## Why it matters
Software engineers and data practitioners building modern web services should care because this pattern provides a robust, standardized, and secure way to manage user identity and authorize access to backend resources using industry-standard OIDC/OAuth 2.0 flows.
