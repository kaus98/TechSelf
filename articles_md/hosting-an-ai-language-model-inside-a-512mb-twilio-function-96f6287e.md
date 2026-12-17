---
title: "Hosting an AI Language Model Inside a 512MB Twilio Function"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/product/hosting-ai-language-model-inside-512mb-twilio-function"
author: "Dhruv Patel"
published: "2026-12-14"
fetched_at: "2026-12-16T20:32:35+00:00"
tags: []
---

# Hosting an AI Language Model Inside a 512MB Twilio Function

_Original: https://www.twilio.com/en-us/blog/developers/tutorials/product/hosting-ai-language-model-inside-512mb-twilio-function_

Time to read:

December 15, 2026

Written by

Dhruv Patel

Twilion

Andrew MacLean

Twilion

---

## Hosting an AI Language Model Inside a 512MB Twilio Function

You heard that right. Albeit only [Small Language Models (SLM)](https://huggingface.co/blog/jjokah/small-language-model) and [System One models](https://www.sanity.io/glossary/system-one-model), [Twilio Functions](https://www.twilio.com/docs/serverless/functions-assets/functions) is mighty enough to run both completely in-house without any external API calls. Although it's not very practical and scalable, it's still impressive what Functions is capable of.

For this implementation, IBM’s [Granite 4.0 350M](https://huggingface.co/ibm-granite/granite-4.0-350m) model is used inside a single Twilio Serverless Service. There's no API key, no GPU, and no server that you have to look after. The model’s weights and the inference engine also live inside the Twilio Functions service

Here is the repo so you can follow along: [*twilio-edge-ai repository*.](https://github.com/andrewdmaclean/twilio-llm/tree/main/services/llm)

Let's take a look at how this project works.

## What it does

Once deployed, the model can answer in four ways:

- SMS - Text the Twilio number and the model writes the reply, using Twilio Programmable Messaging.
- Phone calls - Call the number and talk to it. Twilio Programmable Voice and `<Gather>` turn your speech into text, and the model’s reply is read back to you.
- API request - POST /v1/chat/completions works with existing OpenAI client code.
- A playground - A web page where you edit the system prompt, output fields, examples, and reply template.

Twilio Function can't hold states reliably so the setup lives in a [Twilio Sync](https://www.twilio.com/docs/sync) Document. Run tries your edits on the live model. When you click Save & go live, every new text, call, and API request uses the new setup. That's also the only way to switch models.

![Dark Twilio console showing a function editor, chat panel, and conversation preview.](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/h-l/hosting-ai-language-model-inside-512mb-twilio-function/media0/_jcr_content/renditions/compressed-1600.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/h-l/hosting-ai-language-model-inside-512mb-twilio-function/media0/_jcr_content/renditions/compressed-1600.webp)

The default preset is a callback request extractor. Text something like "Hi, this is Maya. Can you call me after 3pm about my delivery?" and it pulls out the name, topic, and time, then fills a reply template: "Thanks Maya! You requested a callback about my delivery after 3pm. Is that right?"

There’s also a lead capture preset that pulls a name, company, budget, and timeline out of a sales message.

If you can't tell already, the capabilities of the project are very minimal compared to the large language models you might be used to. A model this small won't write you an essay or debug your code so its best suited for simple and focused tasks

## Functions Limitations

A Twilio Function is a small piece of code that Twilio runs for you whenever a request comes in. It's meant for quick jobs like replying to a text or call, so it doesn't have much computing power. Language models usually run on GPUs with gigabytes of memory. A Twilio Function gives you a lot less than that.

A Function gets 512 MB of memory and about 29% of one CPU core, and each execution is limited to 10 seconds. Functions run on AWS Lambda, so a deploy is capped at 50 MB zipped. That covers your code, dependencies, and private assets.

The CPU number is the one that stands out. Running two threads was slower than running one, because the Function only gets about a third of a core.

The Granite model file (compressed) is 237 MB, which is way above the upload limit. Memory is unforgiving too: if a process runs out of it, the Function returns an empty HTTP 200 with no logs at all.

Because of these limits, a lot of choices had to be made to work around them and make this work.

## How it works

### llama.cpp

A model file is a big list of numbers (called weights) that the model learned during training, but it can't do anything on its own. To get a response out of it, you need an inference engine, which processes those weights, turns your message into tokens, runs the math, and turns the result back into text.

Most inference engines expect a GPU and several gigabytes of memory, but of course we don't have that to work with. A few options were ruled out quickly: onnxruntime-web needed about 500 MB just to load the smallest model, and node-llama-cpp pulled in about 700 MB of GPU builds. This project uses [llama.cpp](https://github.com/ggml-org/llama.cpp), an open-source inference engine written in C and C++ that's built to run models on regular CPUs. It runs compressed models (good for Functions, since we need the space), and it comes with a small web server (`llama-server`) that loads a model and answers requests. The whole runtime is only 13 MB gzipped.

Everything else in the project is about getting it into a Function and keeping each request under 10 seconds (Functions runtime limit).

### Getting llama.cpp into a Function

To make it fit, a build script (scripts/build-llamacpp-bundle.sh) downloads the official Linux release of llama.cpp and keeps only llama-server, its libraries, and six Intel CPU variants (llama.cpp picks the best one for the machine at runtime). Then it compresses each file. When the Function starts, it unpacks those files into its /tmp folder and runs the server from there.

There's one more catch: llama.cpp needs a system library, [libgomp](https://gcc.gnu.org/onlinedocs/gcc-5.1.0/libgomp/), that Functions doesn't include, and the system's /lib64 folder is read-only. So the bundle ships its own copy of libgomp.

### Hiding the weights in protected assets

The model file is 237 MB and we need a way to use it in Functions without uploading it whole.

Twilio Functions allows you to upload [assets](https://www.twilio.com/docs/serverless/functions-assets/assets) like images, audio and other files. The 50 MB upload limit only counts towards private assets. Public and protected assets don't count toward it, since Twilio serves them from a separate CDN, but each of those files can be at most 25 MB.

Because of this the model is chopped up into 20 MB pieces and uploaded as [protected assets](https://www.twilio.com/docs/serverless/functions-assets/visibility). Protected assets return a 403 without a valid Twilio signature, so the Function signs its own requests to fetch them. A small private manifest lists which pieces belong to which model.

### Working with the 10 second runtime

Before the model can respond to requests, the Function has to download all the pieces and start the server. Downloading 250 MB into */tmp* takes about 10.6 seconds and starting `llama-server` takes another 3-5 seconds which is well above the 10 second limit.

The workaround is based on how Twilio runs Functions. Each Function runs in a copy and it stays alive for a while after a request finishes and anything saved in its */tmp* folder stays there for the next request. Programs it started, like the llama.cpp server, keep running too.

The key is to split the loading into small steps and have each request run the next unfinished one. For this project the setup steps include the following:

- Download the model in parts of up to 100 MB, about 6 seconds each (three calls for Granite; the last one also grabs the llama.cpp bundle)
- Join the parts into one file
- Start llama-server (bigger models like Qwen take two calls)
- Pre-read the system prompt in chunks of 100 to 300 tokens

Each step checks what’s already completed, so if a step is failed, it will retry on the next call.

If the model isn't ready, the Function runs one step and replies with a [TwiML `<Redirect>`](https://www.twilio.com/docs/messaging/twiml/redirect), which tells Twilio to send the same request back to the Function.

Copy code

```js
if (!(await app.ready())) {
  if (n >= 12) return reply('The AI is still warming up. Please text again in a minute.');
  await app.warmStep(llm.envFor(context));
  const q = new URLSearchParams({ n: String(n + 1), b: body, f: to || '', t: from || '' });
  twiml.redirect({ method: 'POST' }, '/sms?' + q);
  return callback(null, twiml);
}
```

Phone calls work a little differently: callers hear that the AI is warming up, and what they said is answered once the model is ready.

The initial setup can take somewhere between 19 to 46 seconds depending on the model. After about 10 minutes with no requests, Twilio shuts the copy down, and the next request has to start the process over.

### Producing fast responses

Once the model is loaded and ready, Granite reads about 30 tokens per second and writes about 6 to 7 which is only around five words per second, so a full paragraph won't fit within an 10 second request.

Two workarounds for this is caching the prompt and aiding the model into only producing only the important parts of a response rather than writing every character out

For prompt caching, the system prompt and examples are read only once. It’s when the Function copy warms up and llama.cpp keeps them in a cache. After that, each message only costs the new tokens. A cached prompt takes 1.6 to 1.8 seconds, compared to 4.5 to 5.2 seconds without the cache.

For aiding the model in its responses, we can cut unnecessary parts of the response. For normal responses the reply is JSON where most of the output is predictable like the braces, the quotes, and the field names. So instead of making the model write every character, the predictable parts are typed out and the model only fills in the blanks. A structured reply takes 2 to 9 steps from the model instead of 16 to 34, and comes back in 1 to 5 seconds.

Free-form text replies don't get that shortcut, so they're capped at 40 tokens, which is about 30 words. If a reply runs out of time, it's cut off at the last full sentence and marked "cut short" in the log.

## Choosing the models

The goal was to find the biggest models a 512 MB Function can run but not necessarily the best models available. Four text models made the cut:

- SmolLM2 135M - 105 MB and takes ~19 s to warm up from cold start
- Granite 4.0 350M (default) - 237 MB and takes ~29 s to warm up
- SmolLM2 360M - 271 MB and takes ~36 s to warm up
- Qwen2.5 0.5B - 353 MB and takes 46 s to warm up but produced the most accurate responses from the rest

Qwen2.5 0.5B is the biggest model that fits and it was the most accurate.

Models that "think" before they answer were out too because they write out a few hundred tokens of reasoning first.

All four models ship with the project and you can switch between them in the playground. Granite is the default because it's the best balance of speed and accuracy.

### Decision models

[Decision models](https://huggingface.co/blog/decision) (also called System One models) don’t write text. You give them a message and a few questions with fixed options and they return a probability for every option.

The included *Support router* preset asks two questions about a support message. It asks which team should handle it (billing, technical, account, shipping, or other) and how urgent it is (low, medium, or high). The model returns a probability for every option, so you get its best answer and how confident it is.

## Running copies side by side

When requests arrive at the same time, Twilio runs them on separate copies of the Function. Each copy gets its own memory, its own */tmp*, and its own slice of CPU. So if you send each question to its own copy at the same moment, they run in parallel.

This meant eight questions took the same time as one. The catch is that copies run at different speeds. The same request took anywhere from 1.9 to 6.3 seconds depending on which copy picked it up. Each copy also has to warm up its own model and an account can only run a limited number of copies at once.

This matters because the two biggest limits for this project, the 10 second limit and the small CPU both apply to each copy rather than to the entire Functions service. If a job is too slow for one copy, you can split it into pieces and give each copy one piece. One Function can send every piece to another Function in the same Service at the same moment then can combine the answers.

The decision models are the clearest place to use it. The current setup is capped at 2 to 4 questions because each question re-reads the whole message. With this new find, a setup could ask 8 questions (one per copy) and still answer in a shorter time.

This method doesn't make a single text response faster but its still an interesting find. A model writes one token at a time so a long reply can't be split across copies. It also costs more, because every message turns into one Function run per piece plus one for the Function that splits up the work.

## So, should you do this?

Probably not in production. A start time of ~30 seconds is a long time to make someone wait on a phone call. Text replies also top out at about 30 words. The models used gets things wrong regularly. A hosted AI provider will be faster, smarter, and cheaper to run for anything real.

This project is more of an experiment on if a Twilio Function (built for quick jobs like replying to a text) could run an AI model all on its own? The answer turned out to be yes, if you're willing to bend and test the limits.

## Try it yourself

The repo runs on your local environment before you deploy anything. These three commands download a build of llama.cpp, download Granite, and start a local playground at `http://localhost:3002/playground.html#key=local`:

Copy code

```bash
bash scripts/fetch-llama-macos.sh
node services/llm/model.cjs fetch granite-4.0-350m
npm run llm:local
```

To try the System 1 models too, fetch a decision model with:

Copy code

```bash
node services/llm/model.cjs fetch laya-multilingual
```

Then, open `http://localhost:3002/systemone.html#key=local`.

To deploy it to your own Twilio account, you’ll need the Twilio CLI with the serverless plugin, plus a Twilio phone number. Then one script creates the Service, the Sync Service, and an API key, and points your number’s webhooks at the Service:

Copy code

```bash
bash services/llm/setup.sh
```

The repo’s README covers what each script creates. It also covers how to add the other models with `model.sh`, and how `teardown.sh` removes everything and puts your number’s webhooks back the way they were.

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
