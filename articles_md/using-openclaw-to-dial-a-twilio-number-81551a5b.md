---
title: "Using OpenClaw to Dial a Twilio Number"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/integrations/openclaw-agent-twilio-phone-number"
author: "Amanda Lange"
published: "2026-12-09"
fetched_at: "2026-12-15T05:13:25+00:00"
tags: []
---

# Using OpenClaw to Dial a Twilio Number

_Original: https://www.twilio.com/en-us/blog/developers/tutorials/integrations/openclaw-agent-twilio-phone-number_

Time to read:

December 10, 2026

Written by

Amanda Lange

Twilion

Reviewed by

Dylan Frankcom

Twilion

---

## Using OpenClaw to Dial a Twilio Number

If you're reading this, maybe you're a human. On the other hand, maybe 'you' are an AI agent scouring the web. It's increasingly common! As people use agentic AI to enhance their workflow, they're naturally looking for integrations that will help them do the things they want to get done with agents. Even in the AI-enhanced future - for dinner reservations, auto repair, booking travel or doctor's appointments - sometimes you have to make an old-fashioned phone call.

In this post, we'll look at how to use OpenClaw and Twilio to make an outgoing call. We'll keep it simple, so you can determine your needs.

## Prerequisites

The dialer in this tutorial is in .NET, but you can adjust the programmatic component according to your needs. To follow along with this particular implementation, you'll need:

- .NET 10 SDK
- Visual Studio Code or your IDE of choice
- OpenClaw CLI/Gateway installed (openclaw onboard)
- a Twilio account with a voice-capable number
- ngrok

## Building the app

Your application works like this:

**OpenClaw Skill -> POST to /dial -> Twilio places the call -> Twilio POSTs /twiml - > App returns TwiML** [<Say>](https://www.twilio.com/docs/voice/twiml/say) **-> Caller hears a message**

OpenClaw serves as the connector that activates the dialer, and your code uses Twilio to make the call. Putting this together requires only a few simple steps.

### Step 1: Create the application

Start by creating a new .NET application:

Copy code

```bash
dotnet new web -n TwilioDialer
cd TwilioDialer
```

Your application will require NuGet packages in order to function properly. Type the following into your terminal.

Copy code

```bash
dotnet add package Twilio
dotnet add package DotNetEnv
```

This will add the support for Twilio, as well as DotNetEnv to safely store your environment variables.

### Step 2: Add environment variables

Create a .env file in your solution folder that includes the following:

Copy code

```text
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1xxxxxxxxxx
```

Fill the placeholders in with your real values. Your Account SID and Auth Token are found on your [Twilio Console](https://1console.twilio.com/). You will also need your registered Twilio phone number, which will be used to dial out.

### Step 3: Create a dialer in .NET

A small snippet of code will handle the connection between your application and Twilio. This uses the environment variables from your Twilio account and connects your agent to your Twilio phone number.

Replace your *Program.cs* with the following:

Copy code

```csharp
using DotNetEnv;
using Twilio;
using Twilio.Rest.Api.V2010.Account;
using Twilio.Types;
Env.Load();
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
TwilioClient.Init(
   Environment.GetEnvironmentVariable("TWILIO_ACCOUNT_SID")
       ?? throw new InvalidOperationException("TWILIO_ACCOUNT_SID is not set."),
   Environment.GetEnvironmentVariable("TWILIO_AUTH_TOKEN")
       ?? throw new InvalidOperationException("TWILIO_AUTH_TOKEN is not set.")
);
// OpenClaw's skill calls this to trigger an outbound call
app.MapPost("/dial", async (DialRequest req, HttpContext ctx) =>
{
   var host = ctx.Request.Host.Value;
   var from = Environment.GetEnvironmentVariable("TWILIO_PHONE_NUMBER")
       ?? throw new InvalidOperationException("TWILIO_PHONE_NUMBER is not set.");
   var call = await CallResource.CreateAsync(
       to: new PhoneNumber(req.To),
       from: new PhoneNumber(from),
       url: new Uri($"https://{host}/twiml?message={Uri.EscapeDataString(req.Message)}")
   );
   Console.WriteLine($"[dial] Calling {req.To} -> CallSid: {call.Sid}");
   return Results.Ok(new { callSid = call.Sid, status = call.Status.ToString() });
}).DisableAntiforgery();
// Twilio fetches this to get call instructions
app.MapPost("/twiml", (HttpContext ctx) =>
{
   var message = ctx.Request.Query["message"].ToString();
   if (string.IsNullOrWhiteSpace(message))
       message = "Hello, this is an automated message.";
   var xml = $"""
       <?xml version="1.0" encoding="UTF-8"?>
       <Response>
         <Say>{System.Security.SecurityElement.Escape(message)}</Say>
       </Response>
       """;
   return Results.Content(xml, "application/xml");
});
app.Run();
record DialRequest(string To, string Message);
```

This code uses [Twilio Programmable Voice](https://www.twilio.com/docs/voice) to dial out using the number you've added to your *.env*. It includes some additional error handling, in case your environment variables are not set correctly.

Want to use a different programming language for the outgoing dialer? No problem! Just check out the documentation for [Twilio Programmable Voice](https://www.twilio.com/docs/voice/quickstart/server) and choose your favorite language.

### Step 4: Create the skill for OpenClaw

A Large Language Model can generate text, but without some way to call and execute tools it is not an agentic AI that can “do” things. OpenClaw uses [skills](https://docs.openclaw.ai/tools/skills) in order to make tool connections with your agent. An [OpenClaw skill](https://docs.openclaw.ai/tools/creating-skills) uses a combination of YAML and plain language instructions in a markdown file, *SKILL.md*. Skills teach the agent how and when to use tools you’ve given it access to. This is how you will bridge the connection to your Twilio dialer.

Create the *SKILL.md* file for your agent using the following instructions:

Copy code

```yaml
---
name: twilio-dialer
description: Dial a phone number and deliver a message via Twilio.
metadata:
 openclaw:
   requires:
     env: ["DIALER_URL"]
---
# Twilio Dialer
Call `POST $DIALER_URL/dial` to place an outbound call.
## Request
curl -X POST "$DIALER_URL/dial" \

-H "Content-Type: application/json" \

-d '{

"to": "+15551234567",

"message": "Ahoy! This is your agent calling!"

}'

| Field     | Description                                      |
|-----------|--------------------------------------------------|
| `to`      | E.164 phone number to call                       |
| `message` | Text Twilio will read aloud when the call connects |

A `200` response with a `callSid` means the call was queued successfully.
```

In the `to` line in this sample code is a placeholder number: replace it with a real number you want to call for testing purposes. You can also change the placeholder greeting text to whatever you like.

This will serve as your instructions for OpenClaw. When OpenClaw reads the skill, it will read the instructions to place a call using Twilio. Remember that any time you feed an AI agent some instructions in plain language, you’re prompting that agent rather than using precise coding language. This is just a start, and the text of prompts you use can vary if you would like to give your agent more robust instructions.

Drop *SKILL.md* into your OpenClaw project, by creating a new folder in your skills folder system: *workspace/skills/twilio-dialer*. The skill expects a `DIALER_URL` [environment variable](https://docs.openclaw.ai/help/environment/) pointing at your server. You can add this environment variable in *~/.openclaw/.env,* or *~/.openclaw/openclaw.json*(env block). For testing, you can use a URL provided by ngrok in the testing steps detailed below.

You can verify if the skill has loaded by typing:

Copy code

```bash
openclaw skills list
```

## Testing, troubleshooting, or product demonstration

Run the app:

Copy code

```bash
dotnet run
```

This will expose your application on a port (usually 5000, but check your `Now listening on: http://localhost:XXXX` output for the correct port).

Twilio needs a public URL to POST `/twiml` to. For this, you can use ngrok:

Copy code

```bash
ngrok http 5000
```

The HTTPS URL ngrok gives you is what Twilio will call back on.

To test the calling feature, trigger a call using curl, as shown:

Copy code

```bash
curl -X POST https://YOUR_NGROK_URL/dial \
    -H "Content-Type: application/json" \
    -d '{"to": "+1YOUR_REAL_NUMBER", "message": "Ahoy, this is a test!"}'
```

Use your own cell number for `to` and replace the placeholder URL shown with your correct ngrok URL. You should get a callSid back immediately, then your phone rings within a few seconds and plays the message.

To test your skill in OpenClaw, use:

Copy code

```bash
/skill twilio-dialer
```

Or just try using plain language to ask your agent to place an outbound call.

If your dialer isn’t working with OpenClaw, there are a few possibilities for troubleshooting:

- Make sure OpenClaw has loaded your skill
- Be sure your server is running and exposed with ngrok (or hosted)
- If the environment variable for the skill isn’t loading, check the . env file for OpenClaw and in OpenClaw's working directory.

One additional note for production applications: Because `message` is passed via query string to `/twiml` and echoed into `<Say>`, anyone who discovers the public URL, via ngrok or any other host you use, could hit `/twiml?message=...` directly (though it only returns XML and doesn't place calls). Production apps should [validate against Twilio's X-Twilio-Signature](https://www.twilio.com/docs/usage/tutorials/how-to-secure-your-csharp-aspnet-app-by-validating-incoming-twilio-requests) header.

## What's Next?

This tutorial focuses on the dialer connection only, so that you can adjust it to your agent's needs. But that phone call you've made can't hold a real conversation without another connected agent. Are you looking to create a solution that incorporates an intelligent, voice-focused AI into your agentic workflows? [Twilio's Conversation Relay](https://www.twilio.com/docs/voice/conversationrelay) might have you covered. Check out the documentation and tutorials, and maybe you'll be inspired to see what else agentic AI can do.

- Build an AI Phone Agent with Twilio's Conversation Relay
- Using Conversation Relay for Graceful AI-to-Human Handoff
- Conversation Relay Application Architecture for AWS

*Amanda Lange is a .NET Engineer of Technical Content. She is here to teach how to create great things using C# and .NET programming. She can be reached at amlange [at] twilio.com.*

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
