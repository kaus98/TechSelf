---
title: "Using OpenClaw to Dial a Twilio Number"
article: "using-openclaw-to-dial-a-twilio-number-81551a5b.md"
source: "Twilio Blog"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/integrations/openclaw-agent-twilio-phone-number"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:35:15+00:00"
---

# Summary: Using OpenClaw to Dial a Twilio Number

## Summary
This article details how to use OpenClaw to trigger an outbound phone call via Twilio using a .NET application. The process involves an OpenClaw skill POSTing to a `/dial` endpoint, which initiates the call, and Twilio subsequently POSTs to a `/twiml` endpoint to receive instructions (like saying a message). Successfully testing this setup results in an immediate `callSid` response and a phone call ringing with the specified message.

## Key points
- The implementation is built using .NET and requires the Twilio NuGet package and DotNetEnv.
- The application exposes two main endpoints: `/dial` (to initiate the call) and `/twiml` (to return TwiML instructions).
- The `SKILL.md` file defines the `twilio-dialer` skill, instructing the agent to call `POST $DIALER_URL/dial`.
- The skill requires the `DIALER_URL` environment variable to point to the running server.
- Testing requires running `dotnet run` and exposing the application using `ngrok` to provide a public HTTPS URL.
- A successful test involves using `curl` to hit the public `/dial` endpoint, receiving a `callSid`, and hearing the message.
- For production, the article recommends validating incoming requests against Twilio's `X-Twilio-Signature` header.

## Why it matters
Software engineers and data practitioners building agentic AI workflows should care because this provides a concrete, executable method to bridge LLM instructions to real-world actions (making phone calls) using the popular OpenClaw framework and Twilio.
