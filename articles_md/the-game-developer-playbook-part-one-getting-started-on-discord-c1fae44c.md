---
title: "The Game Developer Playbook, Part One: Getting Started on Discord"
source: "Discord Engineering"
source_id: "discord-engineering"
category: "company"
url: "https://discord.com/blog/the-game-developer-playbook-part-one-getting-started-on-discord"
author: "Nelly"
published: ""
fetched_at: "2026-12-15T11:08:08+00:00"
tags: []
---

# The Game Developer Playbook, Part One: Getting Started on Discord

_Original: https://discord.com/blog/the-game-developer-playbook-part-one-getting-started-on-discord_

*The beginning stages of game development offer the opportunity to nurture a small group of individuals within your community of players who could end up becoming your biggest supporters, advocates, and trusted insiders.*

*Discord was originally built for private conversations between small groups of friends, making it a fantastic tool for developing community relationships. You’ll be able to create a space where you can schedule and monitor playtests, gather feedback, gain insights and have conversations with players within your community who want to be part of your game’s success.*

*While it’s possible to establish a community at any stage of game development, it’s best to start the journey as early as possible.*

## **Getting Started**

Before getting into the how-to's, we recommend having a basic understanding of the following aspects of using Discord:

- Starting Your First Discord Server
- Server Setup
- Permissions on Discord
- Setting Up Roles
- Sharing Your Screen

The guiding principles of your new playtest community should always be simple and straightforward: let people easily test your game and provide their feedback. You may have a few other objectives in addition to observing user tests, but keep the server's scope as focused as possible.

We’ll be guiding you through how we set up a new playtesting server. Follow along with us by using [this Server Template](https://discord.new/6amSfahyD7KK)! You’re always welcome to expand upon our template as your needs evolve over time.

Below, you’ll see a screenshot of how we’ve structured an example “Game Playtest Server” using our template. (Lovely name, we know). We’ll be guiding you through how we set up this starting server. You’re always welcome to expand upon our template as your needs evolve over time.

#### **Categories**

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf60dac9924a88f4aac2a0_AD_4nXe0elhYrUajzy0ajAs-fQfHmUHRgpd_QSoNs1fEt5nEsGeicN3JXzZOgEGLxzIkRYwcpbz7V0GQ_0DIOqoGI7ROvWpJ299evLfOSh4T73WaSrOSo3jtHek2f21bjlv-YOjByGfHVg.png)

Our playtest server is set up between **read-only info, two-way discussion, staff-only communication, and individual voice channels** for voice, video, and screen sharing for playtests.

We recommend you keep an order similar to the example screenshot throughout all stages of your server’s life so members can clearly understand what info is most important (e.g., rules, announcements, and updates) and then discuss it in chat.

If your game has a wide variety of classes, kits, and heroes, you should make a forum channel for each so people can talk about them individually. Or, if your game has a lot of complex mechanics, breaking them down into channels could be helpful “dungeons, raiding, crafting, etc.”

#### **Roles and Permissions**

Our membership is set up between two primary Roles: @admin, which you should later rename to your Studio Name, and @playtest. Those without a role won’t be able to do anything until they’re given the ”@playtest” role.

The purpose of the two Roles are relatively straightforward. The Game Studio (@admin) should have access to every channel so they can see all activity, while your testers (@playtest) will have access to all channels except for the Admin-only category.

If you revoke all permissions from the @everyone role (a.k.a., someone without Roles), they won’t be able to see the contents of your community. Even if someone uninvited uses a rogue invite to gain access to your community, they’ll see an empty server until they have a role.

Tip: Use the[View Server As](https://support.discord.com/hc/en-us/articles/360055709773-View-as-Role-FAQ#h_01EJT8TVX8P4K7SWMXVS2Z5901) feature to see what your Roles see and have access to.

![User-uploaded Image](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf60dbc06a76b738e9d8dc_AD_4nXdeB5j6LWUMx_vSSOgQeQWaybf_kAbWcfEK03kuVG4O9l2wB7G5YVfqkL7eIS1aRVcXlDbMh7-O6WHCwJ364rM1Ws8q4b-1UYJiEsrhzxTMKCOMWO4CBHD3nxl6Hy5fpIRzdmNZRA.png)

This is what an uninvited guest should see: Just their lonely selves.

#### **Consider Enabling “Community” in Server Settings**

By [enabling the “Community” feature set](https://support.discord.com/hc/en-us/articles/360047132851-Enabling-Your-Community-Server) for your game testing server, you’ll gain access to features designed for managing growing communities, and your server will become discoverable. If your server starts to get big over time, consider turning on Community to access the following features:

- **Announcement Channels**: A unique type of channel that allows users to follow your server’s updates on their servers. You can pick which messages get published.
- **Server Insights**: If your server reaches 500 members, you can receive detailed breakdowns of member engagement and retention. If your server ever grows this big, consider checking in from time to time.
- **Community Onboarding**: Let new members self-assign Roles and require them to agree to your server’s rules before they can participate.

You don’t have to use every feature at the beginning—if one of these features makes more sense to use down the road, you can use it later.

#### **Channels**

Each channel in our server has a core function. When naming your channels, make sure the channel name is descriptive enough to know what’s in it at a glance.

Your read-only channels should have a consistent format, utilize emotes and[markdown](https://support.discord.com/hc/en-us/articles/210298617-Markdown-Text-101-Chat-Formatting-Bold-Italic-Underline-) so readers can immediately identify important information and act on that info.

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf60dad808b91bce65056e_AD_4nXclmCH-lR8qK8ivISKs1WLaTer4iLCQiXMFWomXOYk32x0NvlRINysXEqOKcqcvSK30mPgMGUusd6-_LftfotUEHs-GCMykWrL8Qmld0-neX_29tHjy3NBAxXDZYnyeRZ6mEfuDzQ.png)

Rainbow 6's verified server is an excellent example of great formatting.

To give you some inspiration, here’s an explanation of how our test server channels are set up.

Note: Read-only channels = general Roles that do not have Send Message permissions.

- #rules-and-info - A read-only channel that holds all the rules and guidelines for server members. Learn more about developing your community rules here.
- #announcements - An Announcement channel that’s the source of news on the latest updates and announcements as they relate to your game or playtest group..
- #patch-notes - We assume you know what patch notes are, so we won’t go into too much detail—just remember to make it an Announcement channel!
- #game-discussion - A channel for conversation related to your game.
- #build-feedback - A spot for members to share feedback, observations, and critiques for the dev team to discuss.
- #report-issue - Create rules around how bugs and issues are reported using specific formatting, or offer a form.
- #admin-chat - A private channel for your team to talk amongst yourselves.
- #admin-log - Report info on the server for admins to see, usually filled by AutoMod or a server bot. Perhaps bad actors are forming within the server that should be monitored, or changes were made to the structure of the server with internal notes on why that happened
- Admin Voice - A private voice channel, accessible by admins only.
- Playtest Room - A series of voice channels where you can perform user testing via screen sharing, host demos, or have a dev team member talk with the community.
- (Optional) #off-topic - If your server is intentionally scaling, consider adding new channels that members can use to socialize so they don’t have to move away from your server. This helps support member retention.

Remember: *more channels does not always mean better*. Try to keep the amount of channels to a minimum until you have a specific need to add more. Otherwise, newer members entering your community will suffer from information overload. This principle remains true for all stages of game communities.

No matter what stage you’re in, there is no one way to set up the perfect server. We encourage you to look at other like-minded communities on Discord for inspiration and find the right format that works for you and your community.

You have your Roles, channels, and general playbook for how you want to engage with your testing group. There are several options available to help ensure your server is a secure space where only your most trusted members can communicate.

#### **Roles and Permissions**

As a reminder, make sure your Roles and permissions are set up in a way that is easy for admins to assign Roles to new members you’ve invited. Invite leaks can happen, but if your server is set up correctly, uninvited guests will not be able to access sensitive information.

Pro Tip: You can double-check how your server is seen to other members by using the “View Server As Role” option in **Server Settings > Roles**

#### **Establish Clear Terms and Conditions**

Prior to inviting new members to your playtest server, you may want to consider a way to ensure that willing participants understand that what goes on in this server stays in the server. For example, you can use an NDA or terms with the server invite. There’s always a degree of trust, so make sure you’ve vetted new members appropriately. We recommend you work with your legal counsel to determine what works for you.

#### **Game Detection**

Discord’s Game Detection is awesome—we’d normally never suggest turning it off. However, if you’ve already added [Rich Presence](https://discord.com/developers/docs/rich-presence/overview) or the game you’re testing is a secret, keep in mind that this will cause your game to be displayed on a user’s Discord status, meaning their members’ connections outside of your server will also be able to see that information.

*Note: Note: Discord's game detection will intentionally ignore a player's status if they are marked as Invisible or Offline on Steam.*

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf614ad808b91bce659988_AD_4nXf8Mrd1njVDYEBTeahI5sOXVUsDkE1D7Vos905Sw4cSzXIQniPL-bTqdBQeAR0QUXFzrN9KNlif5OgdiUm1LtKaVAz81Wxf7U3CKr6BneaswKx_PQ834JdGO69B010_822tlokW5A.png)

An example of Discord's Game and Music Detection

#### **Moderation Settings**

Verification Levels help set up guardrails for new members before they’re able to jump into participating. When these are enabled, the newest members will have to reach certain platform requirements before participating, such as having a verified email or phone number.

You will not have access to their email or phone number once they verify it. This simply means that a unique email or phone number has been verified on the user’s account, whatever it may be.

You’ll find the option in **Server Settings > Moderation > Safety Setup > DM and Spam Protection.**

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf614b606b0401bece1e52_AD_4nXd5gEzipdaSg5gIfr4ieRZB6OUKrrk_-IJMPi5o3slcUYY5JqmcGiL-jtunszbRI0iF_j9FCIGnubc2MugLcGrZGufSD3SoyS9Xsdoax7I8slriUh1d1tEQHliNlt71X_oraMR5.png)

‍

#### **Use Discord API to Add New Members at Scale**

![User-uploaded Image](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf614b7dbb4d44b89e7f01_AD_4nXcOi_dZZB607SbZmEPg1-x-zwtkUNv3OJEveFLGfVC3Zin7iBnwInU_6dpnK76nGSxwQkp5dUHje7rQemO60f-ektgzMGzq4VA2JPxrtC-yXnmh1mYeWhTfKh8P5Y8LVIzz17lHjw.png)

‍

Discord offers a[free API](https://discord.com/developers/docs/reference) that unlocks a number of automation opportunities through custom Discord apps.

A common question that comes up within game dev communities is: “How can a server admit and assign Roles at scale if you’re planning to invite hundreds or thousands at a time?” Our OAuth2 and bot creation tools give you the option to create a solution that works best for you.

We've created [a guide](https://gist.github.com/msciotti/eea63b3769dadaef481c8fb9189202cf) that is targeted towards events, but the solution is the same: when a new member joins the server, they’re asked to verify their credentials against a database via OAuth. If the linked Discord account meets the requirements, they’re assigned a role. If they don’t qualify, they’re kicked from the server.

You’ve checked out how the Roles are set up, which permissions they have access to, and have an understanding of why your categories and channels are the way they are. Now, here are some ways you can put all of those components to use:

## **Establishing Community Guidelines & Rules**

Your community should run through an established rule set before being able to participate in your server, even at the earliest stage in its life. You can use the [Rules Screening](https://support.discord.com/hc/en-us/articles/1500000466882-Rules-Screening-FAQ) feature to have all your members agree to a set of rules before they’re able to participate if [Community is enabled for your server](https://support.discord.com/hc/en-us/articles/360047132851-Enabling-Your-Community-Server).

Your rules should cover a few basic principles in stage one. When setting up Rules Screening, you can choose to include a handful of pre-written rules alongside your own:

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf61a9bfa95462e338b3f0_AD_4nXcT--B0d98nIeaLPBRby9uH2m_PTcf9cICeX-mYF7Cx6AiOnH_VeE9A3Qig1zs3ILlQkN0ljhy-RpFcq_4jXa9I43hiKZugcD4pgvuwLjQGj6gYUkSfsko2bQZ462t_NJmcpEkmjg.png)

Users who join your server will be required to agree to the server rules before participating in the community. If they break one, you’ll know that it’s something they already agreed to beforehand.

## **Playtesting & Feedback**

Playtesting is an integral part of running your server. It’s not a playtest server if you don’t, you know… playtest! With Discord, you can schedule playtest events with your community to gather tests and have them stream their gameplay within Voice channels.

- Schedule: You can use the Scheduled Events feature to plan out playtests and notify users when they begin. A Scheduled Event will take care of the timezone differences and show users the time it starts for them. Discord is a platform where everyone in the world can come together, so you’ll likely have users from more than one time zone in your server.
- Stream: Use screenshare to stream your game or application. This can be a handy tool to observe user interaction and intent in real-time.
- Feedback: Your server is a valuable tool for gathering feedback using a variation of the channels we listed above. When sourcing feedback, if Community is enabled, use Forum Channels to give each topic its own dedicated Thread to hold conversations with the development team.
- Listen: A two-way conversation is critical to success on Discord. Listen to what members have to say about your game, take notes, and acknowledge their participation.

Consider establishing a reporting template that all members should follow that includes a username, what type of bug it is, and how to reproduce it. Not only does this make your lives easier, it becomes readily apparent for new members to follow. (Remember to[pin it!](https://support.discord.com/hc/en-us/articles/221421867-How-do-I-pin-messages-))

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf61a90fca44eb72b111be_AD_4nXcY0WtPhJ7SQ9Jnfm1aGf3ararOMx_jW3TA4-5njxIZLgd9Mdf-t0sFlnHD658i78cQWNUuiPSLCKaIGdAV8oqVmW7qWuwspnkWqi3xhXfuBgvhjIt8ly_7PDm73WeXSciJgYWffg.png)

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf61a83cf05ae69f90a8df_AD_4nXdd_Gw8uC1pxGqmyys1bBPv845LZUSzf3pp_0yF98afNACTYhXhY81o211i2gbwLUnHqSsD5pPKxqV7BwCNna4cj5zcTyy9L5exlQ1_lINT7uLVOLXAF1jWfpE-Gtl6mW7PACIQbg.png)

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf61a96b6f9951420e6a7b_AD_4nXdhAfLPbV5nh4XaqJU83cxPaeWfz7AU3xs2c8_hX7jKy-jrY2xLu-K3_ViQ8UM6dI4MF7vJiWPS_Tgmq1jXK1lH6rcDdVtjSPF8pTyLrF3eWEdG0KGUfUVy7MnLMMPuHtOPgxh2.png)

Seeks of Skyveil's server is a great example of providing clear instructions, context, scheduling, and reminders of playtests with their community

## **Engage with your Community**

A successful community on Discord is where your server members can easily talk together and find belonging, which is why continued engagement with your community outside of playtests and updates is critical. Consider the following:

- Hang out: Depending on how your server has grown, consider off-topic channels for people to talk amongst themselves outside of your game. While people join a Discord server for a single shared interest, everyone has unique hobbies and interests outside of your server as well!
- Events: Run community events on your Discord server to connect directly with your fans and testers. AMAs (Ask Me Anything), Trivia, Dev Q&As, and fan art contests are a few ideas to start with. Use the Scheduled Events feature to help let members know when things begin!
- Play: Scheduling playtime with other games outside your playtests is another great way to engage with your small community. Consider a few pick-up games of Rocket League, Overwatch, or Among Us, or an Activity built directly in Discord to show your community that you’re more than just an employee—you like to play games and have fun, too!

## **Communicate Game Updates, Patch Notes, & Events**

Treat your Discord’s announcement channels as you would social media channels like X and Facebook. When posting updates on your server, double-check the following pointers before you post:

- Clarity: Does a message intended for other social platforms also make sense for Discord? Post or summarize the information directly within the text channel instead of depending on external links.
- Emphasis: Format your message to highlight what you want the reader to find most important, such as balance changes, new characters, or other new content. Use Markdown when necessary, like bolding and headers.
- Enhance: Add images, emojis, and flair to your announcements! Take a look through Server Discovery and see how other Discord servers format their news for inspiration on how to add images and emojis to make your posts shine.

Below, you’ll see some of these principles put to use in some Verified Servers:

![](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf61a9d3354a8ee50d5591_AD_4nXegwYx969TjlgQMfmrcpNXxS9zCGZM9E10LuNxjuJGptmGCY7XS5BB_K51hEaFiMV66tzrmMukVCgl0Qtmj4AGNmNj06lmK5MXQewJRRfBOtaADB3izXklc6U4wLZhnvdv6qM2O1A.png)

Borderlands' Announcement Channel

‍

![User-uploaded Image](https://cdn.prod.website-files.com/5f9072399b2640f14d6a2bf4/67cf61a8d808b91bce662352_AD_4nXev2sfCLUQFTg8WtPjKsUXuwFzltbmojwBkLnS023eXx2e9UIhZI9O7FYZlfokdV2dUfx_wTOWhWgyTWPUAv1B9JeHlweZIk9o38olFL80o1wK_SzesY5L29HAI2v6XGzrdqBCpKQ.png)

VALORANT's Announcement Channel

Acquaint yourself with the fundamentals of moderation on Discord. We recommend taking some time to familiarize yourself with our [Safety Library](https://discord.com/safety-library) curriculum to understand what it takes to start moderating a community.  
  
**Moderation Settings:** If you’ve set your server as a Community, it will already set your moderation settings to Low. Depending on your needs you can adjust them at **Server Settings > Moderation > Safety Setup > DM and Spam Protection**. Regardless, it’s always recommended you have some sort of Verification Level enabled and the Explicit Media Content Filter set to “Scan media from all members”.

**App Setup:**Adding new apps to your server may sound intimidating, but they’re relatively easy to set up! Check out the [App Directory](https://discord.com/discovery/applications) to discover thousands of apps for all sorts of use cases. There are moderation tools, helpful utilities, and even a few games to add. It’s ultimately up to you if you’d like to add a bot this early in your Discord’s life cycle, but here are a few general moderation bot recommendations for your server:

- DynoBot
- ProBot
- Ticket Tool

We aren’t done yet! We encourage you to check out Part 2 of our Game Devs Playbook to know what the next steps for your community are.

Before you launch, walk through the list below to make sure you’re ready to open the doors to your community:

- Use or modify our Playtest template
- Setup your rules channel for new members
- Confirm Roles are set up to your needs (make use of View Server As)
- Designate your server as a Community
- Review your Moderation Settings
- Develop a consistent format for announcements and updates
- Think through the schedule and events for your server in advance
- Launch!

‍
