---
title: "Discord Developers, Here’s to 2023 and What’s to Come!"
source: "Discord Engineering"
source_id: "discord-engineering"
category: "company"
url: "https://discord.com/blog/discord-developers-heres-to-2023-and-whats-to-come"
author: "bitwisecat"
published: ""
fetched_at: "2026-12-16T20:33:49+00:00"
tags: []
---

# Discord Developers, Here’s to 2023 and What’s to Come!

_Original: https://discord.com/blog/discord-developers-heres-to-2023-and-whats-to-come_

Hi developers! As we bid farewell to 2023, it’s time to reflect on the incredible journey we’ve had together in the world of developing on Discord. From sharing groundbreaking updates to a thriving developer community that never stopped growing, this year has been nothing short of extraordinary.

A few weeks ago, the Discord Developers server, the official home for all devs on Discord (or “DDevs” for short) celebrated a huge milestone: [reaching a quarter million members](https://discord.com/blog/ddevs-celebrates-250k-members)! We offer resources for building and growing both on and off-platform, including peer support and Discord-led events. Past events include a *DDevs Buildathon*, recurring events called “*Code && Chat*s,” and held App Directory Peer Review sessions. We also host quarterly *Platform Updates* Stage Events with our amazing Developer Relations (DevRel) team and surprise staff guests.

DDevs, Discord Developers, developer communities… you figure out where I’m going with this? 👀If you guessed we’re hosting the end-of-year event in the Discord Developers community, *ding ding ding*! You’re right! Your award: an invitation to the event TODAY at noon Pacific! **cue fanfare**

During this special *Platform Updates: 2023 Recap* event, we’ll review platform highlights from the year and preview exciting content planned for 2024. We’ll also host a Q&A with DevRel and other Discord staff. You don’t want to miss this one — we got a LOT planned!

[RSVP to the Discord Developers Platform Updates Event](https://discord.gg/discord-developers?event=1182444104249000068)

## **Developer Tools**

Speaking of DevRel, I’ve brought in the help of a special friend from the DevRel team to add some event highlights below. Let’s go over to Shay, Senior Developer Advocate, with our 10-day weather foreca-…oops, wrong blog. Take it away, Shay!

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/6578bac72d2ddd4bd18848fb_tFCgt5lLWLs7Vm4D7sU0DPKMQqD4sQeFjZUkL-MST2StUUlSQadpiDxCk_-AVygpTtnc_Kj0EYx5vFhyM3s3qZM2CQLOYE-uK2dI_tvRwswkbpND8_ImkgUklDjcggXPc5wGBOj9ugl3e8EMXk3T5KA.png)

Shay here! This year, we invested a ton in building out new tools and resources that make it easier for developers on Discord to build and debug their apps.

We released a public preview of our [OpenAPI 3.1 spec](https://github.com/discord/discord-api-spec), which makes it easier and more reliable than ever before to build with our HTTP API. The OpenAPI spec is generated directly from our source code, providing a more accurate representation of the Discord API.

After that, we took our newly created OpenAPI spec for a spin by using it to generate a new [Postman collection](https://www.postman.com/discord-api), which makes it easier to test your apps and explore our API.

Last but not least, we released a new [Embed debugger](https://discord.com/developers/embeds) that lets you preview and debug how your site’s embed will appear in Discord. You could say it’s… embed-der for everyone!

## **Premium App Subscriptions**

In October, we announced Premium App Subscriptions natively within Discord. Now, developers within the US, UK, and European Union can offer additional features to their apps for a monthly subscription fee.

What sorts of features? Well, that’s up to you and your dev team to decide! We’ve already seen devs offer additional moderation features, or just as a way to donate without a new feature as a reward.

![An example of a user going through the purchase flow to subscribe to “Plant Pal Plus.”](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/657b9a0a8844db26de8bd02e_yLSwTf_GXlRC10wJM1QTtp5Xdo9iFoH4ONuC6LUusWt3uSH38R9evQU_6ne153t1I8NCxEA04707jBY7rrotlKndgbb5hBQcgLh5TMcJ52CftF4uqGWG1Krp_l2-GcPsyqJgvrH7Z-IOZirpTToWxLo.png)

There’s a whole ton more to Premium App Subscriptions — check out its [dedicated blog](https://discord.com/blog/premium-app-subscriptions-for-discord-developers) and [webpage](https://discord.com/build/premium-apps) for more deets.

## **Platform & API Updates**

We also made a bunch of small improvements to our API that might have not gotten their own blog post, but we think they’re pretty cool and we know developers have been asking for them. There are too many improvements to include everything, but to highlight a few:

- We added new team member roles in the Discord Developer Portal to dev teams, making it easier to manage dev team roles and permissions.
- You can now define default values when creating auto-populated select menus using the new `default_values` field.
- We let bot users start updating their activity state, allowing them to set their own custom statuses.
- And finally, we added new markdown formatting options, like masked links and headers, that can be used by apps and users alike.

## **Automod Updates**

We didn’t stop at releasing AutoMod APIs last year. Improvements were made to AutoMod for both users and apps, including [new fields](https://discord.com/developers/docs/change-log#add-join-raid-and-mention-raid-fields), [keyword limit increases](https://discord.com/developers/docs/change-log#increase-auto-moderation-keyword-limits), and a brand new shiny [“powered by AutoMod” badge](https://support-dev.discord.com/hc/en-us/articles/13847462843543-Introducing-the-AutoMod-Badge-) for bot users.

Back to you in the studio, bitwisecat! 😽

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/6578bac72d2ddd4bd18848fb_tFCgt5lLWLs7Vm4D7sU0DPKMQqD4sQeFjZUkL-MST2StUUlSQadpiDxCk_-AVygpTtnc_Kj0EYx5vFhyM3s3qZM2CQLOYE-uK2dI_tvRwswkbpND8_ImkgUklDjcggXPc5wGBOj9ugl3e8EMXk3T5KA.png)

Thanks, Shay! To everyone watching from home, we hope you can join us in the Discord Developers community for our *Platform Updates: 2023 Recap* event today at Noon Pacific. Can’t make it? No problem — a recording will be shared in DDevs after the event — you’ll find it in the #server-news announcement channel.

We’ll host one final event to cap off 2023, a DDevs *Activities Game Night*! Come play some Activities with Discord Staff on both Thursday, December 21st, and Friday, December 22nd in the DDevs server.  
  
From all of us at Discord, happy holidays and happy new year! We hope your New Year’s resolutions include building more on Discord, and we can’t wait to show you what’s in store for 2024!

[Join the Discord Developers server](https://discord.com/invite/discord-developers)
