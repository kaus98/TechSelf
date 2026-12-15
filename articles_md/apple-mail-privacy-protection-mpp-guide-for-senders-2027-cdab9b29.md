---
title: "Apple Mail Privacy Protection (MPP): Guide for senders 2027"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/insights/apple-mail-privacy-protection"
author: "Luke Martinez"
published: "2026-12-07"
fetched_at: "2026-12-15T05:14:01+00:00"
tags: ["SendGrid"]
---

# Apple Mail Privacy Protection (MPP): Guide for senders 2027

_Original: https://www.twilio.com/en-us/blog/insights/apple-mail-privacy-protection_

Time to read:

December 08, 2026

Written by

Luke Martinez

Twilion

Jesse Sumrak

Twilion

---

- MPP inflates opens: Apple preloads images for users who turn it on, so tracking pixels fire whether or not anyone reads the email.
- Clicks are your best engagement signal: Use clicks, filtered for bot activity, for automations, A/B tests, and list hygiene.
- You can spot Apple machine opens: Twilio SendGrid flags them with the sg_machine_open field in the Event Webhook.
- Apple Mail keeps changing: Inbox categories, AI summaries, and Link Tracking Protection all affect how your emails get seen and tracked.

## Apple Mail Privacy Protection (MPP): Guide for senders 2027

Apple Mail Privacy Protection (MPP) is a privacy setting in Apple Mail that preloads email content, including tracking pixels, through Apple's proxy servers and hides the recipient's IP address. For senders, that means an email can register as opened even if no one read it, so open rates from Apple Mail users are inflated and unreliable.

Apple launched MPP with iOS 15 on September 20, 2021, and it's only spread since. Add inbox categories, AI summaries, and Link Tracking Protection, and Apple Mail now shapes both how your emails get seen and how you measure them.

Here's what MPP does, what's changed in Apple Mail since, and how to adjust your email program.

## What is Apple Mail Privacy Protection (MPP)?

Mail Privacy Protection is a setting in Apple Mail on iOS 15, iPadOS 15, macOS Monterey, and every version since. When it's on, Apple downloads the remote content in each email, including images and tracking pixels, through its own proxy servers and hides the user's IP address. Senders can't tell when, or whether, the person opened the email, or where they were when they did. Apple asked each user to turn it on or off the first time they opened Mail after updating.

If the users decide to protect their privacy, this option enables MPP and hides their IP address. Users can change this anytime in Settings → Apps → Mail → Privacy Protection (Settings → Mail → Privacy Protection on iOS 17 and earlier), where they can choose to hide their IP address, protect Mail activity, or both.

Here's what each setting does:

- Protect Mail Activity: Hides the user's IP address and loads remote content privately in the background, whether or not they open the message. This is the setting that creates machine opens.
- Hide IP Address: Available when Protect Mail Activity is off. Masks the user's IP address but doesn't preload content.
- Block All Remote Content: Also available when Protect Mail Activity is off. Stops images, including tracking pixels, from loading at all unless the user chooses to load them.

## Who does Mail Privacy Protection affect?

MPP affects both email recipients and email senders. In order to enable MPP, users must have Apple devices, configure their email account to use Apple Mail applications, run iOS 15, iPadOS 15, macOS Monterey, or later, and turn MPP on. It applies to every account added to Apple Mail, including Gmail, Yahoo, and Outlook addresses.

MPP only affects a recipient when all four of these are true:

- Apple device: They use an iPhone, iPad, or Mac.
- Apple Mail app: They read email in Apple Mail, and an account from any provider counts.
- Supported OS: They run iOS 15, iPadOS 15, macOS Monterey, or later.
- MPP turned on: They chose Protect Mail Activity.

### How does Apple’s Mail Privacy Protection affect email senders?

By anonymizing open tracking, MPP prevents email senders from fully understanding how MPP-enabled recipients engage with their businesses’ emails. While senders can still look at click tracking, it's harder to recognize unengaged contacts or evaluate the success of an email campaign without reliable open data.

MPP is opt-in, so not every Apple Mail user has it on. But adoption has been high since launch, and Apple Mail accounts for a large share of opens for most senders. Your own data is the best guide. The share of your opens flagged as Apple machine opens tells you how much of your open rate to discount.

### When did Apple release Mail Privacy Protection?

Apple released MPP with iOS 15 on September 20, 2021.

### How does MPP anonymize opens?

When an email arrives, Apple Mail fetches the message and all its images through Apple's proxy servers, often well before the person reads it, if they ever do. That fires the tracking pixel, so your email service provider logs an open even if the email is still sitting unread. Because the proxy hides the user's IP address, you also lose the location and device data that used to come with opens.

## What's changed in Apple Mail since MPP

MPP was only the start. Here's how Apple Mail has changed since, and what each change means for senders:

- Link Tracking Protection (iOS 17, 2023): Mail and Messages strip user-identifying tracking parameters, like ad platforms' click IDs, from links. Standard UTM parameters still pass through, so campaign-level attribution keeps working.
- Categories, digests, and AI summaries (iOS 18.2, December 2024): Apple Mail sorts email into Primary, Transactions, Updates, and Promotions and can bundle messages from the same sender into a digest. On devices with Apple Intelligence, it shows an AI summary in place of your preview text.
- Branded Mail: Verified brands can show their logo next to their emails in Apple Mail through Apple Business (formerly Apple Business Connect). Your mail has to be DKIM-signed and meet DMARC requirements.
- iOS 26 (September 2025): Apple renumbered its operating systems to match the year. Categories came to Mail on iPad and Mac, and users got more control over how much preview and summary text they see.

## How MPP affects your email metrics

Mail Privacy Protection impacts engagement data from recipients who have configured their email account within the Apple Mail app on any of their devices and enabled MPP. This, however, isn’t limited to Apple Mail. If a user connects to the Apple Mail app, Gmail or Yahoo! Mail mailboxes could generate false opens if the user has enabled MPP. Here's what MPP does to the numbers you rely on:

- Open rates go up: Machine opens inflate unique opens, especially on lists with lots of iCloud and Yahoo addresses.
- Open timing gets noisy: Opens fire when Apple prefetches, not when people read, so send-time decisions based on opens stop working.
- Location and device data disappear: The proxy masks IP addresses, so geo and device reports built on opens aren't reliable.
- Open-based segments drift: "Engaged in the last 90 days" segments fill up with people who never read your mail.

MPP also shows up unevenly across mailbox providers. When MPP launched, our data showed it accounted for 5% of all opens in its first week, with the highest rates on Apple domains (icloud.com, me.com, mac.com) and Yahoo, and much lower rates on Gmail and Outlook. That's because fewer Gmail and Microsoft users read their mail in the Apple Mail app.

## How to adapt your email program

Our Twilio SendGrid Services team works with senders every day on what holds up after MPP. Here's what they recommend.

### Filter out Apple machine opens

Twilio SendGrid's [Event Webhook](https://www.twilio.com/en-us/blog/insights/the-nine-events-of-email) includes an [sg_machine_open field](https://www.twilio.com/docs/sendgrid/for-developers/tracking-events/understanding-apple-mail-privacy-protection-and-open-events) on every open event. It's set to true when Apple's systems triggered the open, whether or not the person also read the email. Filter those events out, and the opens that remain are ones you can trust.

You can, therefore, continue to rely on your open events that were not triggered by Apple machines as you have previously. Read on for recommendations for how to address recipients who are now returning machine opens from Apple.

Note: This is not a method of circumventing the MPP feature. We believe that privacy preferences should be honored. We do, however, want to make sure that your conventional engagement numbers are still useful.

### Make clicks your main engagement metric

Clicks are intentional, which makes them a much stronger signal of real engagement than opens ever were. Make them your north star:

- Sunsetting: Base your sunset policy on clicks instead of opens.
- A/B tests: Pick winners by click rate.
- Benchmarks: Pull your historical click rates so you know what normal looks like. Click rates always run lower than open rates.
- Dashboards: Swap open rates for click rates in the reports you review and present.
- Bot clicks: Corporate security tools often scan every link in an email the moment it arrives, which registers as a click. Clicks that land within seconds of delivery, or hit every link at once, are usually bots. Filter them out before you score engagement.

### Prepare more regular, multichannel reengagement campaigns

For more than a decade, senders have used engagement recency to determine when to send a reengagement campaign. For example, if a recipient hasn’t opened or clicked a message in 6 months, you might send them a reengagement campaign to see if they still want to receive your mail. If they don’t click the reengagement message, you would remove them from your mailing list.

It is time to rethink this strategy. Clicks are still a reliable signal of positive engagement after MPP. If someone is clicking, consider them engaged. However, if your data shows that some recipients open every message but never click, this should be your new signal for nonengagement.

Because clicks are harder to come by, and some messages might legitimately be opened but not clicked, it's more important to nudge your users to take an affirmative engagement action. More frequent reengagement campaigns and using alternative channels like [SMS](https://www.twilio.com/en-us/blog/insights/best-practices/maximize-sms-marketing-roi) and push are good ways to do this.

### Increase the use of CTAs to drive more clicks

As we already mentioned, clicks are harder to come by compared to opens when sending emails. But, you don’t have to remain passive here. There are things you can do to encourage more click activity and [increase click rates](https://www.twilio.com/en-us/blog/insights/how-to-measure-and-improve-email-ctr). One easy step is to develop shorter, more concise emails with fewer but more prominent calls to action.

Develop shorter emails with fewer, but more prominent, calls to action.

This is not a new idea, but it matters more now that open rates are a less reliable signal of actual engagement. The added benefit goes far beyond giving you more engagement data.

When done correctly, getting recipients out of the email and onto your website or into your application allows for much richer, customizable experiences. You have far more options at your disposal on a webpage or in an application than you do in an email. And your website and app are where people buy.

### Audit your open-based workflow automations

Workflow automation has been an exciting development in the email world over the past 10 years or so. There are countless out-of-the-box or custom-built workflow automation tools out there. Most, if not all, of these tools use email engagement data to automatically determine what and when to send the next message.

If a significant portion of your email is opened automatically by MPP or similar features, it doesn't just disrupt your workflow automation. It can also create some very bizarre experiences for your recipients. If your automation triggers or engagement scores rely on opens, you can end up over-messaging recipients based on MPP opens.

Now is the time to audit your workflow automations that rely on open data to trigger or schedule email sends and adjust the workflows to use clicks or other signals instead, like site visits, purchases, or app activity. Ask yourself, “What would this automation look like if every message looked like it was opened?” If the answer is, “Not good,” you should consider tackling those workflows first.

### Write for AI summaries and inbox categories

On Apple Intelligence devices, Apple Mail shows an AI summary in place of your preview text and sorts your message into Primary, Transactions, Updates, or Promotions. A few adjustments help:

- Lead with the point: Put your main offer or CTA in the first lines of the email, since that's what the summary draws from.
- Write subject lines that stand alone: Your preheader may not show, so the subject line has to carry the message.
- Keep transactional mail transactional: Send receipts and shipping updates from a separate subdomain from your marketing mail, and keep promotions out of them, so each stream builds its own reputation and lands in the right place.
- Set up Branded Mail: Verify your brand in Apple Business so your logo shows next to your emails in Apple Mail.

## Keep your email metrics honest with Twilio SendGrid

MPP isn't going away, and Apple keeps changing how Mail works. Twilio SendGrid gives you what you need to keep up: machine-open flags in the Event Webhook, click and engagement analytics, and [deliverability experts](https://www.twilio.com/en-us/blog/insights/8-best-practices-to-improve-your-email-deliverability) who can help you rebuild your engagement strategy around signals you can trust.

Try for yourself. [Sign up for a free Twilio account](https://www.twilio.com/try-twilio) to get started.

## FAQs about Apple Mail Privacy Protection

### Should I turn on Mail Privacy Protection?

If you use Apple Mail and don't want senders to see when you open their emails or where you are, turning it on is a simple privacy win. Go to Settings → Apps → Mail → Privacy Protection and turn on Protect Mail Activity. The tradeoff is that some senders may keep emailing you as if you're engaged, since they can't tell whether you're reading.

### Does MPP affect click tracking?

No. MPP only affects opens. Link Tracking Protection, a separate Apple feature, strips some user-identifying parameters from links, but standard click tracking and UTM parameters still work.

### How do I know how many of my opens come from MPP?

If you send with Twilio SendGrid, check the sg_machine_open field on open events in your Event Webhook data. The share of opens where it's true shows how much MPP is inflating your open rate.

### Does MPP affect Gmail and Outlook recipients?

Only if they read their Gmail or Outlook email in the Apple Mail app with MPP turned on. MPP is a feature of the Mail app, so it applies to any account added there.

### Can I still use open rates?

Yes, with care. Filter out machine opens and use what's left for directional trends, like comparing subject lines among non-Apple recipients. Don't use raw opens to drive automations, sunsetting, or send-time decisions.

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
