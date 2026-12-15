---
title: "Twilio Voice Configurations: Define Settings Once, Apply Everywhere"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/products/launches/introducing-voice-configurations"
author: "Riley Scott"
published: "2026-12-01"
fetched_at: "2026-12-15T05:14:30+00:00"
tags: []
---

# Twilio Voice Configurations: Define Settings Once, Apply Everywhere

_Original: https://www.twilio.com/en-us/blog/products/launches/introducing-voice-configurations_

Time to read:

December 02, 2026

Written by

Riley Scott

Twilion

Jessica Rabin

Twilion

Reviewed by

Philip Borden

Twilion

Hadijah Creary

Twilion

Paul Kamp

Twilion

---

## Twilio Voice Configurations: Define Settings Once, Apply Everywhere

If you record and transcribe calls at scale, you've probably copy-pasted the same recording settings across dozens of TwiML snippets, REST calls, and webhooks, and then chased down the one that drifted.

We feel your pain. That’s why, today, we're excited to introduce [Voice Configurations](https://www.twilio.com/docs/configurations), a new Twilio ecosystem for defining and applying recording, transcription, and conversational intelligence across your workspace.. Voice Configurations let you define those settings once, store them in your account, and apply multiple voice services through a single API.

## **What is Voice Configuration?**

A *Voice Configuration* is a named, stored, typed set of settings for a voice capability.

Build your setup once in the Twilio Console or via the API, and you get a single ID. From that point on you just drop the ID into your workflows instead of copying and pasting the same parameters over and over.

Better yet, configurations can talk to each other. A recording configuration can link to a Batch Transcription, which can link to a Conversation configuration, meaning a single recorded call can kick off an entire chane of post-call magic automatically.

Think of Configurations as less of a replacement for what you are already doing, and more of a single source of truth. As your contact center scales across teams, regions, and flows, your voice settings end up scattered everywhere. Every extra TwiML doc, script or server is another chance for those rules to fall out of sync, and the last thing you want is a compliance gap or a broken customer experience.

## How they work

Setting up smarter call recordings doesn't mean rewriting your entire contact center architecture.

With Configurations, you can separate your recording and transcription policies from your application code, making it easy to adapt on the fly as your customer experience needs evolve.

Here is how to get them up and running in four simple steps.

### Step 1: Define your configurations

Think of a **Configuration** as a saved preset for your call settings. You can spin up to 1,000 of them per account via the API or the Twilio Console – giving you plenty of room to tailor setups for support queues, high-touch sales calls, or compliance-heavy lines.

You have two ways to put Recording Configurations to work:

- Recording Account Default Configuration: This is your account-wide default. Any call without specific instructions automatically inherits these settings, meaning you don't have to touch your TwiML or application code to get baseline coverage.
- Recording Configuration: When you need to break from the norm, pass a specific Configuration ID when starting a recording.

Twilio always prioritizes the most specific rule available, checking for an explicit configuration first before falling back to your account default. Simply put: set your baseline policy once with the default, and use explicit configurations for intentional, easy-to-track exceptions.

You can also create a **Batch Transcription Configuration** – a reusable resource that transcribes audio once a call wraps up. It lets you define your engine, language, and speech model, while mapping each channel of a dual-channel recording to a specific role (customer, human agent, or AI agent). That way, your post-call transcripts always know exactly who said what. Further, you can send your transcriptions to [Twilio Conversations](https://www.twilio.com/docs/conversations/orchestrator) using the `conversationConfigurationid` property to associate transcription results with a conversation and route them to [Conversation Intelligence](https://www.twilio.com/docs/conversations/intelligence) for post-call analysis.Under the hood, Voice Configurations give you everything you’re used to with existing programmatic parameters, plus new features to layer extra services right on top of your voice workflow.

### Step 2: Link your configurations

Linking lets you chain behavior automatically, taking a call from recording straight through to transcription without writing a single webhook handler or follow-up API call.

To connect them, just drop a Batch Transcription Configuration’s ID into the feature array of a Recording Configuration. `transcriptionConfiguration` is a supported feature type and automatically triggers batch transcription and if defined, [conversation services](https://www.twilio.com/docs/conversations/orchestrator/concepts/core#conversation-configuration), on every recording using that setup.

You can add up to three features per configuration, each pointing to its own setup. For example, if you're testing out a new AI agent workflow or expanding into a new market, you can run the exact same call audio through different transcription engines or language models side-by-side to compare accuracy, all without touching your core calling code.

### Step 3: Apply your configurations

Ready to put your preset into action? Just pass your Recording Configuration's ID into the recordingConfiguration parameter of your recording method – whether you’re capturing an outbound call or a specific conference participant.

Keep in mind that a configuration replaces the individual programmatic parameters in your code or TwiML, so you’ll need to pick one lane or the other. A single workflow can use a configuration ID or inline parameters, but not both at the same time.

### Step 4: Benefit

Place a quick test call and check out your recording, transcription, and conversational intelligence outputs to make sure everything looks right.

The real magic happens down the road when your needs change. Need to tweak a language model, adjust channel mapping, or update a compliance rule? Update the Recording or Transcription Configuration via the API. Every call tied to that configuration will instantly pick up the new settings – zero deployments or code changes required.

## Pricing

Voice Configurations can be used at no additional cost. Standard recording, transcription, and conversation costs apply.

If a Batch Transcription Configuration is triggered automatically from a Recording Configuration, Batch Transcription costs apply automatically. If multiple Batch Transcription Configurations are nested within a Recording Configuration, each one is billed separately.

So, for example, a recording with three transcription features is transcribed, and billed, three times.

## Unlock the power of Voice Configurations!

1. Create a [Conversation Configuration](https://www.twilio.com/docs/conversations/orchestrator/concepts/core#conversation-configuration).
2. Create a [Batch Transcription Configuration](https://www.twilio.com/docs/configurations/transcription-configuration-resource) and add the Conversation Configuration to its [conversationConfigurationId property](https://www.twilio.com/docs/configurations/transcription-configuration-resource#configuration-object-properties).
3. Create a [Recording Configuration](https://www.twilio.com/docs/configurations/recording-configuration-resource) and add the Batch Transcription configuration to its [features property](https://www.twilio.com/docs/configurations/recording-configuration-resource#features-properties).
4. Apply it to a test call with [recordingConfiguration.](https://www.twilio.com/docs/configurations/recording-configuration-resource#record-an-outbound-call-using-a-voice-recording-configuration)
5. When it behaves the way you expect, set a [Recording Account Default Configuration](https://www.twilio.com/docs/configurations/recording-account-default-configuration-resource) for your baseline.

---

*Jessica Rabin is a Product Manager at Twilio leading the Voice Recordings, Conference, and Configurations product suite. Outside of work, Jessica enjoys practicing balance by staying active and indulging her sweet tooth. Her email address is jrabin [at] twilio.com*

*Riley Scott has been a Twilion for nearly 10 years and is a Product Manager specializing in Voice AI with a specialization in STT and TTS. Outside of work, Riley enjoys spending time outdoors with his son Brooks, watching ‘Prestige TV’ with his wife Mary, and taking care of his 5 month old french bulldog Rocky (amaze, amaze!). His email address is rscott [at] twilio.com*

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
