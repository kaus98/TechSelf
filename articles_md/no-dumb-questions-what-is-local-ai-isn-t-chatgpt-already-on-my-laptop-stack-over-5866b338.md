---
title: "No Dumb Questions: What is local AI? Isn't ChatGPT already on my laptop? - Stack Overflow"
source: "Stack Overflow Engineering"
source_id: "stack-overflow-engineering"
category: "company"
url: "https://stackoverflow.blog/2026/12/10/no-dumb-questions-local-ai/"
author: ""
published: "2026-12-10"
fetched_at: "2026-12-15T06:06:31+00:00"
tags: []
---

# No Dumb Questions: What is local AI? Isn't ChatGPT already on my laptop? - Stack Overflow

_Original: https://stackoverflow.blog/2026/12/10/no-dumb-questions-local-ai/_

Welcome to No Dumb Questions, a Q&A series where Stack Overflow's least technical writer, Phoebe Sajor, asks technical experts all the questions you’re itching to know, but too afraid to ask. Phoebe is joined by Parth Sareen, a member of technical staff at [Ollama](https://ollama.com/), whose work allows people to run open-weight AI models right on their own machines.

---

**Phoebe Sajor:** Thanks for joining us on *No Dumb Question*, Parth. Let’s jump right in—what is Ollama, and what do you do there?

**Parth Sareen:** I am a member of technical staff here at Ollama. Ollama's the easiest way to make use of open models. What that means is you have things like GPT, Gemini, and all these different kinds of products which are AI and AI assistants, and we help you run them either locally or on the cloud.

A big part of what we do is local models. What that means is you can actually run a model—smaller and maybe a little bit less capable—but you can run it fully on your computer. It's fully private because no data is sent to anyone else and it runs completely offline. And we work on open models, overall. We can deploy them on the cloud, so they can be shared freely amongst a lot of folks.

**Phoebe Sajor:** For a non-technical person like me, it feels like I’m already “running” ChatGPT on my laptop—it’s how I access it, right? So what is the actual technical difference between a local AI and the UI that's available on something like ChatGPT?

**Parth Sareen:** So there's a pretty big difference. ChatGPT is running on your computer, right? It's kind of like an application. But every time ChatGPT needs to do some kind of work—whether that's going through your email, whether that's looking at your files, whether it's helping you work on any kind of documents—every single time it needs to do that, it's sending your data over the internet to their servers to essentially run the AI.

Then AI is making the decisions of what to do next, and that’s what speaks back to you. But it can't run offline on your computer. It needs these big servers to work. That's why there's such a big craze on GPUs, because these big models run on GPUs in a data center somewhere, and the everyday person like you and I don't get access to that. So OpenAI, Anthropic, and the big inference folks is where you have to go to use this kind of AI.

From your perspective, you're using ChatGPT on your computer, but the actual AI that's running is not on your computer. It's running somewhere else where you don't get to touch it. The difference in what Ollama does, is we’re running the entire AI fully on your computer. Every single computer, especially MacBooks, comes with a portion which is capable enough to run a language model. That AI is a language model which can help you make these decisions fully offline.You don't need these giant data centers to do basic tasks like, "Okay, what was that email I needed to reply to?" or "How much money did I spend on Black Friday?" (Probably a little too much.)

It can do all the processing fully locally. With these big AI companies, people might think, "I don't know if I'm comfortable connecting my email to AI and having it sent somewhere I can’t access."

**Phoebe Sajor:** Yeah. Having Claude all up in your email.

**Parth Sareen:** Exactly. I will still do that, but I don't feel great about it at times. Having the option to run AI fully offline and fully locally is very empowering and very privacy-focused.

**Phoebe Sajor:**So what models exactly are available on Ollama? Can I run ChatGPT? Is it more like DeepSeek or something else?

**Parth Sareen:** So ChatGPT—like GPT-6 Astra—those are closed. They're private models, so they're not runnable by the average person. But there was a model even last year by OpenAI which was open weights, called GPT-OSS—that one you can run fully offline on your MacBook or your PC. You did correctly mention DeepSeek. There's a bunch of others. Google has Gemma, which can be run fully locally. Gemma is open weights, compared to Gemini which is closed. Google hosts it and it's a much, much, much larger model. So these models are slightly smaller, but are still very, very capable, especially now with some of the advancements that have happened over the last year. They're actually quite useful. There was a really new model that just came out a couple weeks ago called Inkling 2 Mini. And it's kind of taken Twitter—at least the tech Twitter world—by craze because it's extremely capable and it's runnable on a relatively small machine. So you can actually do a lot of different tasks fully locally without having to send your data literally anywhere.

**Phoebe Sajor:**You mentioned privacy as a key reason for building locally. Beyond privacy concerns with frontier models, why are technical and non-technical users choosing to build with local AI?

**Parth Sareen:** I think there's many different reasons. In a more privacy-focused way, it’s really that your data is never leaving your computer. From even a technical standpoint, that is really useful. As soon as any kind of data leaves your machine, you're not in control of it anymore. The biggest thing in being able to develop on local is that data never leaves. The issue that we've had for the last few years is that these smaller models weren't actually good enough to use the data on your computer. So you had to use a bigger model, you had to go outside.

And for some tasks that's still going to be true, right? We'll even host some of the big open-weight models when you need to do very difficult coding, for example. But for more daily use—maybe you're using an agent to help you draft some documents or go through your email—you can run that fully locally, and the models are quite, quite capable.That kind of data never leaves your computer. It’s quite a big deal from both a personal standpoint and even a technical standpoint, because it's a matter of control.

Why would someone want to get started on the local side? One reason is hardware. You probably have at least some hardware not being fully used, so why not make use of it? It's just sitting there. The biggest thing that's consuming it is probably your Chrome tabs, maybe watching too many YouTube videos all at once. But let's actually put that to use. Let's actually make use of the compute that's available to a lot of people. The other reason is that it's a great way to prototype and build things—see where things are going. Our big thing is giving people access to local models, and everything we support around them, totally free, so folks can just work with them locally without worrying about cost. As you're prototyping, building it out, maybe you discover more difficult tasks you want to do, and then you can reach for the cloud on those options. But a lot of stuff you can also run locally on your computer.

**Phoebe Sajor:** I'm realizing the more that you talk about it, the more I realize I don't quite understand the difference between the kinds of models. Could you clarify the differences between open-weight, open-source, and closed frontier models? What should non-technical users understand about them?

**Parth Sareen:** Yeah, sure. Let me tell you a little bit of the background on it first. Closed models are ones where you don't know how the model gets trained and you never get access to the weights. Think of it as the brain of the AI model, right? Our brains are all very different. Imagine we copied over a brain and we were like, "Okay, this is how it looks, these are the individual neuron connections, okay, go run it now." But let’s say you never get access to that brain and you never find out how the brain learned anything. That's what a closed model would look like. An open model would look like: you have the brain, but you don't necessarily know how it came to be. So to some degree you can actually disseminate information and people can run it themselves. That's a pretty big part of what we do, and that's the minimum requirement for it to be hosted on Ollama and to be run on Ollama.

And then you have very, very, very few folks who will do fully open-source models. I literally know one lab which does this, which I believe is Allen AI.

**Phoebe Sajor:**A very kind lab!

**Parth Sareen:** Yes, and they teach you how to do the training—how they gathered all the data and then how you do the entire training flow—instead of just giving you the weights. But that doesn't happen a lot, predominantly because this is a function of the market: people spend a lot of money trying to train these models, and there's obviously a competitive advantage for it to be good. Then they want to keep that "how do you make it better" information to themselves, and so they release the weights.

On Ollama's side, we care a lot about the ability for people to own what they're doing. A big thing we believe in is owning your AI. We want to empower individuals to do this. I've been here for a couple years, but I’d been using Ollama before I had even joined. When I started, a big thing for me was the fact that I was empowered to use it. It was made easy for me to do so without having to think about closed models or not really knowing where my data was going. Especially because one of the first things I built I thought, "Yeah, I'm going to connect my calendar to it and it's going to go through my emails." This was a few years ago, and I decided I wanted to run it fully on-device and in a privacy-focused manner. So even when we spend a lot of effort on our cloud work, it's still with thinking about privacy and how we make everything as safe as it can be.

**Phoebe Sajor:** I love that. In the super early days of AI, there were so many people who were just using one of the frontier AIs to be their therapist. Then long term there's a question of, "Oh, how safe is that actually to be sharing all of your health diagnoses?" I guess there have always been options for running things more privately.

You did say that, even on a MacBook, there is hardware that's not being used that could run models. I have a MacBook—if I wanted to build, say, a writing chatbot for myself using Ollama, is the hardware on my laptop strong enough? What hardware requirements are necessary to build and run a custom local AI chatbot on a standard laptop?

**Parth Sareen:** Honestly, for most chatbots, the answer is probably yeah. You could probably build something very simple, like any kind of document editing, you can pretty much do locally. The way you find out how good it's going to be is a little bit dependent on how much RAM and VRAM you have on your computer. In the Mac's case, especially if it's one of the M-series chips, it really just matters what the overall memory is. So the minimum that most folks will have is 16 GB. That's honestly, for a very simple chatbot use case, enough to get started with. Once you're looking for more capabilities—maybe you want to do web searches or you want a research agent which can do research for you—that's when you are bumping up the capability bar and you might need a little bit more memory.

So for the new Inkling Mini model, it requires about 20 GB of memory to run well, maybe a little bit more. So you'd need at least 24 GB on your MacBook for it to run well. But I think for the most part though, it's very, very doable on a typical MacBook setup.

**Phoebe Sajor:** Is that where the Mac Mini craze was coming from?

**Parth Sareen:** Yeah, that definitely contributed to the craze a non-zero amount. We grew quite a bit during the personal assistant OpenClaw wave as well. I think the biggest part of that was, "Oh, there's this always-on thing which is helping me out and it's always running something," but there's a lot of folks who are also running that with local models, especially because it can be connected to sensitive information. And so a big aspect of that is, yeah, you can buy a 24 GB Mac Mini or 32 GB Mac Mini, and you can run a local model which is actually able to do work for you in a pretty realistic manner.

**Phoebe Sajor:** Yeah. I remember everyone was just running to the store and I was like, "I don't understand what this is, but I'm easily influenced. Should I go buy a Mac Mini?" I'm glad that I didn't, because it sounds like I can do a lot of this just on my Stack Overflow laptop, which is really very exciting.

So into the sort of nitty-gritty of Ollama itself: How does a beginner get started with Ollama? What is the setup process for downloading and running a model?

**Parth Sareen:** The first thing you have to do is download it. So you go to [ollama.com](http://ollama.com), you get it up and running. We have a few different ways you can install; the website will highlight which ones you can do.

Once you have it installed, you can first download a model. So go check how much memory you have on your computer. Even if you have 16 GB—regardless of how much memory you have—I think a pretty good model to get started with for a chat use case is Gemma 4. So you run a command in your terminal called ‘pull gemma 4’. If you don't feel like using the terminal, that's also okay—we have a little chat app and a UI, but at the very least we'll give you the command to run in your terminal. Same thing with all our models which are hosted on Ollama.

You can go see which models are available, and with each one we'll tell you how to download the model. But I would recommend getting started with Gemma 4 and see how it responds and get a feel for things. The next would be actually using it—actually putting it in some kind of application, depending on whatever you want to build—and it would work the same way as talking or building with any other AI. In our case, we have an API, you can use it through your terminal, you can use it through the desktop app. There's a bunch of different ways to use it, so whatever makes the most sense for you. It really just depends on what you're trying to build with it.

**Phoebe Sajor:** What are the primary use cases and most popular applications developers are building with local AI? What kind of data or tasks are people uncomfortable sending to cloud providers? How do you use it?

**Parth Sareen:** So actually, I have a Mac Mini which runs a personal agent and it goes through all my emails.

**Phoebe Sajor:** You’re influencing me towards Mac Minis again!

**Parth Sareen:** Currently that's running the new Inkling model, which has been pretty good. I used to run that off of one of the cloud models, and it used to be a closed model at one point. Then I went from a closed model to an open big model, which I used our cloud for.

But very, very recently, I thought, "Actually, wait, let me go try a closed model,” because I get it to do some relatively complicated tasks for me. But I was giving it what my bills were and all this extra sensitive information. I thought, "Maybe it's probably just better it stays on my Mini, and I don't really want to have it go anywhere else." And so for that I switched over to using a local model and it's been great so far.

That's the personal assistant use case which, especially around local, has been quite big—helping people do everyday tasks, a lot of document editing for very, very personal documents, very, very sensitive email writing. We're pretty popular in a lot of different companies for the most extremely sensitive tasks for that reason.

It's the same for builders too. Builders are always trying to push their local computers to do something more. And so some of the more fun ones I've seen are like, "Oh, I have a simple tool which can organize all the screenshots on my MacBook," for example. These models have the ability to see things, so if you give it the right tooling, it can actually just go through your entire MacBook and start cleaning your files up, or move all your pictures to one folder. That kind of stuff is what people really go for, especially because it's very, very sensitive data. What we find is that people's personal computers are something that they care a lot about, and they want to be able to operate on it without having to necessarily give that information up.

**Phoebe Sajor:** That screenshot idea—I had never thought about, but that would, personally, be a wonderful use case for an AI agent.

**Parth Sareen:** Yeah, there's too many screenshots.

**Phoebe Sajor:** And some of it's your personal text messages with your friends or your parents who are asking you for things like tax documents or shared passwords. That can be dangerous.

**Parth Sareen:** I've gotten credit card information before from loved ones over text. It is what it is.

**Phoebe Sajor:** So with local AI, sensitive information would be safe because it's all sitting within my own hard drive.

**Parth Sareen:** Exactly.

**Phoebe Sajor:** I love that. I'm starting to get some profound ideas about the importance of local AI. You said that you were using Ollama before you joined the team, and you had this lightbulb moment with your always-on agent when you thought, "Oh, I want to close this off from frontier models." Can you speak about why it is so important? Why is local AI critical for the future of artificial intelligence, and how do you see its role evolving alongside cloud AI models?

**Parth Sareen:** That's a great question. I've seen it grow so much in the last year. Around a year and a half ago, these very local models couldn't even take actions correctly on your computer, they were too small. We didn't know exactly what was happening. Even the model labs who were building them didn't have a really great understanding. With some of our deeper partnerships, I worked pretty closely with the Google DeepMind team after Gemma 3 launched, which was last year, and we were workshopping how we can make these better. And when Gemma 4 came out, it was a much, much better model. I was very excited about it, and that was a really big deal because a big thing for Google is that they take Gemma—which is their smaller open model—and then they tune it in a bunch of different ways. So there's things like MedGemma, which is for medical cases. Recently there was another—I think it was CellGemma—that was released, which is meant for cancer treatment. And again, all these things can run fully locally because it's the same architecture, just slightly different brain or weights, right? And I think what I see is, because of how AI is progressing and because of how capable a lot of our laptops are, you can do so much. It's truly going to be the era of research and infinite customization.

And I think local models are such a good spot for that because you not only take something that can run on your computer, but you can customize it infinitely. You can do a little training. For example, I do a lot of 3D printing and 3D design on the side. During my week of Thanksgiving, I took some time and used that Inkling model that I mentioned a couple times now. I took that base model and I trained it to get better at 3D design.

**Phoebe Sajor:** Whoa.

**Parth Sareen:** So now it runs on my Mac Mini, which I can text from my phone, and it can generate 3D designs for me, and it does it fully locally.

**Phoebe Sajor:** This is like you're personally training this model to do the things that are most important to you.

**Parth Sareen:** Yes, exactly. Now, I'm not saying everyone can do that just yet, but it's a world that I envision, and I think we're going to work towards that because it's so, so, so easy. I'm not a trained researcher by any means. I'm just an engineer, and I cobble things together for the most part. But the fact that I can, with some basic understanding of how things work, piece things together way, way faster than before and then actually make use of whatever I have lying around is so empowering. I don't need to go to closed or really big cloud models all the time. There's this hybrid future I envision emerging, and I even see it emerging in kind of my own work and what I see people do, which I'm really excited and very curious about.

**Phoebe Sajor:** I really love that because I think one of the big worries that folks have is that we’re handing over parts of our lives to AI, to machines that we have no control over. And with local AI, it turns that on its head. Now it's really a tool—truly a tool in our hands, our laptop that we're holding in our hands—that we can mold to help us do the things we love.

**Parth Sareen:** I'll even apply it to your example. Let's say in the next six months to a year it becomes so easy to customize these models infinitely, you can just go, "Oh, this is my writing style, this is what I like, when I write a piece this is how I want it to be critiqued." You train it over your existing work because we made it easy to grab that information and then train the model's behavior to follow that. Right now it's not a thing. Right now it gets plastered on usually. Right now you'll have something like a skill or some document you give it. You're basically prompting it versus it actually getting trained into the model. But for my 3D design example, it's getting trained into the model. What I envision is a year from now it might be really, really easy to train whatever you want into a model and have it run fully offline and it's personalized to you.

**Phoebe Sajor:** I tried to do that for a separate project that I was wanting to write for Stack. I gave it all the instructions on how I write and had it read a bunch of examples and the result was, like you said, sort of plastered on. It was just the AI’s writing, but it just added an adverb every so often.

**Parth Sareen:** I write a lot on the side too, so I use AI for doing a first draft, but then I have to keep going over it and over and over it. I will say, I think there's a human in the loop that's so important and critical to that because at the end of the day it's your voice. But at the same time, it doesn't mean we can't go faster or make it easier for us to write.

I think there's such a big thing around being able to lower the bar for people to produce good work, whatever that looks like to them, and empower people to do that. And I think I've just not found that, especially for a lot of creative things. But it's a whole philosophical debate around what that looks like.

The main thing to me is how can we make it easy for people to do the things that they love. That's a big thing that I follow. I work a lot on the product side for Ollama, where earlier this year I built something called Ollama Launch, which connects Ollama to any of your coding harnesses. So a lot of people were getting into coding and Claude Code was blowing up. So I just made a little wrapper thing which would make it easy for you to connect to Claude, and that was it. And then people just started going crazy over it because, "Oh, whoa, I can use this local model from my machine in Claude Code," and it wasn't necessarily about doing crazy coding work—it's just that you can get something done. And that's what we're kind of working more on and trying to improve the experience for.

**Phoebe Sajor:** Is there anything else our readers should know about Ollama or local AI? Any new models folks should be excited about?

**Parth Sareen:** I've mentioned this so many times, but the Inkling Mini model and Gemma is just a great all-around model. I think if you've never played around with local AI, that's such a great place to start because it's a great "wow" moment where you actually go, "Oh, whoa, this is running on my computer? It's not going anywhere," where you could turn your Wi-Fi off and it'll still respond.

And then when you're trying to actually push it a little bit more—when you're actually trying to build something on top which is a little bit more agentic, or you want it to take actions on behalf of you—that's when I would reach for something like Inkling Mini. It's just really such a good model, probably the best one I've seen in a very long time, and so very excited about that in particular.

From the Ollama side, we're working on a lot of different things, and the team is working really hard to, one, make these models faster on people's computers. And then I'm working a lot on trying to make the experience of it all feel way easier for someone who's just kind of getting started and trying to be like, "Okay, what do I do with this thing?" So really working on trying to make that a much, much better experience.

**Phoebe Sajor:** Sounds like you're working on making the experience better for someone exactly like me.

**Parth Sareen:** Exactly.
