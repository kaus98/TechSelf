---
title: "Opt-in and opt-out text messages: definition, examples, and guidelines"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/insights/compliance/opt-in-opt-out-text-messages"
author: "Ravleen Kaur"
published: "2026-11-24"
fetched_at: "2026-12-15T11:10:53+00:00"
tags: []
---

# Opt-in and opt-out text messages: definition, examples, and guidelines

_Original: https://www.twilio.com/en-us/blog/insights/compliance/opt-in-opt-out-text-messages_

Time to read:

November 25, 2026

Written by

Ravleen Kaur

Twilion

Nathalia Velez Ryan

Twilion

Reviewed by

Ayanna Julien

Twilion

---

## Opt-in and opt-out text messages: definition, examples, and guidelines

SMS, or text messaging, is an increasingly popular channel for businesses to engage customers, thanks to its high open rate and timely nature. After all, we touch our smartphones more than [2,600 times a day](https://www.twilio.com/blog/sms-marketing-for-beginners), so customers will likely see your message shortly after you send it.

However, as a business, you must follow certain guidelines when adding and removing customers from your text message lists to ensure you only send messages customers want and comply with SMS regulations.

These are text message opt-in and opt-out guidelines, and this post will explain everything you need to know about them.

## What does "OPT" mean in a text?

In text messaging, "OPT" is shorthand for a recipient's option (choice) to subscribe to or unsubscribe from a business's SMS list—specifically through an "opt-in" (giving explicit permission to receive texts) or an "opt-out" (replying with a keyword like STOP to revoke consent). In short, opt-in means signing up for texts, while opt-out means unsubscribing. Occasionally, "OPT" is also used as a typo for "OTP" (one-time password), which is a temporary security code sent via SMS for two-factor authentication.

## What is an opt-in text message?

An opt-in SMS is a text message where a customer gives a business explicit consent to send them marketing messages. In many countries, including the U.S., there’s a legal requirement for businesses to obtain written consent before sending customers promotional text messages (more on this in a moment).

It's also best practice to use a double opt-in method to confirm the recipient wants to receive promotional messages from your business. A double opt-in process might look like this:

1. The customer provides their phone number on a form on a business’ website (or texts a keyword to a short code) in exchange for a discount on their first purchase (first opt-in).
2. The business sends them a text message that includes the instruction “Reply YES to receive promotional messages.”
3. The customer replies “YES” (second opt-in).
4. The business now has explicit written consent to send the customer promotional messages.

Double opt-in ensures customers receive messages they truly want.

## What is an opt-out text message?

An opt-out SMS is a text message a customer sends to tell a business they no longer want to receive promotional messages.

Businesses have a legal obligation to tell customers how to opt out of promotional messages when they first subscribe to an SMS list. For example, your welcome message may include “Reply STOP to unsubscribe.”

Once the customer replies with the opt-out keyword, businesses typically send a reply that confirms the customer won’t receive further promotional text messages. Additionally, the message may offer instructions on how to resubscribe to text messages at any time.

## SMS regulations and compliance

This information does not constitute legal advice. Every company has different policies, business needs, and compliance risks. We recommend seeking specific legal advice before adopting any of the compliance practices listed below.

Before we dive into the regulations that apply to promotional text messages, let’s define the difference between transactional and promotional messages.

### Transactional messages

Transactional messages contain information the customer needs, and the customer triggers these by taking an action like making a purchase. These messages are usually automated and include order confirmations, [two-factor authentication](https://www.twilio.com/docs/glossary/what-is-two-factor-authentication-2fa), and password resets. Generally, businesses don’t need to provide a double opt-in text message for transactional SMS. The customer can give the appropriate consent when they provide their phone number, such as during the checkout process when placing an order online. Regardless of how the customer opts in, the business should be clear that if the customer provides their phone number, it'll only use it to send them relevant transactional text messages.

### Promotional messages

Promotional messages prompt the recipient to make a purchase or take another action. This includes messages about discounts, flash sales, and promotions. However, before a business sends a promotional SMS, it needs express written consent from the recipient. That’s because there are regulations to protect consumers from unwanted promotional messages.

Different governments and carriers have requirements for businesses sending promotional messages. As a sender, you need to understand which regulations apply to you or risk negatively impacting your deliverability. For example, carriers [will filter](https://support.twilio.com/hc/en-us/articles/1260803966670-How-do-I-prevent-my-Twilio-messages-from-being-filtered-blocked-) fraudulent, spam, or otherwise unwanted messages. Additionally, regulatory agencies may impose fines or penalties on businesses that don’t comply with the appropriate regulations.

The main U.S. regulations businesses should be aware of are:

- Senders must collect consent before sending recipients SMS messages. U.S. senders should follow the [Cellular Telecommunications Industry Association](https://www.twilio.com/blog/ctia-messaging-principles-and-best-practices) voluntary best practices, including:
  - Obtaining a consumer’s express consent to receive transactional messages
  - Obtaining a consumer’s express written consent to receive promotional messages
  - Giving consumers the ability to revoke consent
- Senders must give recipients the ability to opt out [with clear instructions](https://support.twilio.com/hc/en-us/articles/360034798533-Getting-Started-with-Advanced-Opt-Out-for-Messaging-Services) and honor unsubscribes. In the U.S., this means adhering to the [Telephone Consumer Protection Act (TCPA)](https://www.twilio.com/docs/glossary/what-is-telephone-consumer-protection-act-tcpa). Additionally, the TCPA stipulates that senders must disclose the terms of the business’ marketing communications, including:
  - Messaging purpose
  - Messaging frequency
  - Applicable data rates
  - Instructions to request help (such as “Reply HELP for help”)
- Senders using 10-digit local phone numbers to send SMS must [register under A2P 10DLC](https://support.twilio.com/hc/en-us/articles/1260801864489-How-do-I-register-to-use-A2P-10DLC-messaging-).

Additionally, there are [country-specific requirements](https://www.twilio.com/docs/sms/tutorials/sending-international-sms-guide) businesses should be aware of when messaging customers in those countries. For example, France and India limit the time of day when you can send promotional messages.

For a deeper dive into U.S. regulations, read our [Guide to U.S. SMS Compliance](https://interactive.twilio.com/sms-compliance-guide-ebook-namer-1). And for regulations in other countries, explore our [SMS guidelines](https://www.twilio.com/guidelines/sms) page.

## Compliant SMS opt-in verbiage, text message disclaimer examples, and opt-out templates

Need ready-to-use copy for your website sign-up forms, compliance disclaimers, or automated SMS replies? Use these compliant templates to satisfy CTIA and TCPA disclosure rules:

- Website SMS opt-in form & text message disclaimer example: "By entering your phone number and clicking Sign Up, you agree to receive recurring automated promotional and personalized marketing text messages from [Brand Name] at the cell number used when signing up. Consent is not a condition of any purchase. Reply HELP for help and STOP to cancel. Msg frequency varies. Msg & data rates may apply. View our [Terms] and [Privacy Policy]."
- Double opt-in confirmation SMS: "[Brand Name]: Thanks for signing up! Reply YES to confirm you want to receive exclusive offers and updates via text. Msg & data rates may apply. Reply STOP to opt out."
- "Text STOP to opt out" message footer (for promotional campaigns): "[Brand Name]: Flash sale! Take 20% off your order today with code SAVE20: [Link]. Text STOP to opt out / unsubscribe."
- Opt-out confirmation SMS (after user replies STOP): "[Brand Name]: You have been unsubscribed and will no longer receive marketing text messages from us. Reply START at any time to resubscribe, or HELP for support."
- 

## SMS opt-in message examples

There are many [ways to collect SMS list subscribers](https://www.twilio.com/en-us/blog/grow-sms-text-marketing-list), whether by offering a sign-up discount or exclusive access to products and services. No matter how you collect subscribers, you should always ask for explicit double opt-in consent even after the customer enters their phone number on your website or app.

Website form: In the opt-in text message example below, I entered my phone number on a sign-up form on the [Sugardoh](https://sugardoh.co/) website.

![opt in text message example](https://www.twilio.com/content/dam/twilio-com/global/en/blog/legacy/2023/opt-in-opt-out-text-messages/opt_in_text_message_example.png)

Then, Sugardoh sent me a text message asking for my consent to receive promotional messages.

![opt in text message double opt in](https://www.twilio.com/content/dam/twilio-com/global/en/blog/legacy/2023/opt-in-opt-out-text-messages/opt_in_text_message_double_opt_in.jpg)

Another common way to [grow your SMS marketing list](https://www.twilio.com/blog/grow-sms-text-marketing-list) is to encourage customers to text a keyword to your number. In the example below, I directly texted ULTA to 95637, triggering [Ulta Beauty](https://www.ulta.com/) to add me to their SMS subscribers list.

![Text message from Ulta Beauty asking to reply Y for marketing messages, with a link to the terms and conditions.](https://www.twilio.com/content/dam/twilio-com/global/en/blog/insights/digital-insights-imagery-by-post/m-o/opt-in-and-opt-out-text-messages/IMG_1977.jpg/_jcr_content/renditions/compressed-original.webp)

![Text message from Ulta Beauty asking to reply Y for marketing messages, with a link to the terms and conditions.](https://www.twilio.com/content/dam/twilio-com/global/en/blog/insights/digital-insights-imagery-by-post/m-o/opt-in-and-opt-out-text-messages/IMG_1977.jpg/_jcr_content/renditions/compressed-original.webp)

Once I replied to confirm I wanted to be added, Ulta Beauty immediately confirmed my subscription and sent me the promised discount for new SMS subscribers.

![Ulta Beauty text message sign-up confirmation and discount offer code.](https://www.twilio.com/content/dam/twilio-com/global/en/blog/insights/digital-insights-imagery-by-post/m-o/opt-in-and-opt-out-text-messages/IMG_1976.jpg/_jcr_content/renditions/compressed-original.webp)

![Ulta Beauty text message sign-up confirmation and discount offer code.](https://www.twilio.com/content/dam/twilio-com/global/en/blog/insights/digital-insights-imagery-by-post/m-o/opt-in-and-opt-out-text-messages/IMG_1976.jpg/_jcr_content/renditions/compressed-original.webp)

In another smart move, the company also recommended I save their contact details so I know it’s them whenever I get a text!

![Ulta Beauty promotional message encouraging contact saving and offers a link for special offers and events.](https://www.twilio.com/content/dam/twilio-com/global/en/blog/insights/digital-insights-imagery-by-post/m-o/opt-in-and-opt-out-text-messages/IMG_1978.jpg/_jcr_content/renditions/compressed-original.webp)

![Ulta Beauty promotional message encouraging contact saving and offers a link for special offers and events.](https://www.twilio.com/content/dam/twilio-com/global/en/blog/insights/digital-insights-imagery-by-post/m-o/opt-in-and-opt-out-text-messages/IMG_1978.jpg/_jcr_content/renditions/compressed-original.webp)

This level of transparency ensures that your subscribers are always on the loop and have a clear way to opt-out of messages, too.

## How to opt out of text messages (for consumers and businesses)

Opting out of text messages should be a simple process for all SMS subscribers.

Oftentimes, brands will add clear instructions on how to unsubscribe to their SMS list to the bottom of each text they send subscribers. This usually comes in the form of “To unsubscribe, reply STOP.”

In the opt-out text message example below, I replied “STOP” to the [Victoria Beckham Beauty](https://www.victoriabeckhambeauty.com/) promotional messages. Then, I received a message confirming my opt-out and instructing me how to resubscribe.

![opt out text message example](https://www.twilio.com/content/dam/twilio-com/global/en/blog/legacy/2023/opt-in-opt-out-text-messages/opt_out_text_message_example.jpg)

Providing instructions on how to resubscribe ensures customers can opt back in if they change their mind.

## How to opt back into text messages (Resubscribing after STOP)

If you previously replied STOP to a business's text messages and want to start receiving texts again—such as order alerts, two-factor authentication codes, or brand discounts—you can opt back into text messages in seconds:

1. Open the existing text thread from the brand or short code you previously unsubscribed from.
2. Reply with START or UNSTOP (some platforms also accept SUBSCRIBE or YES).
3. Wait for the confirmation text. Compliant SMS systems will immediately lift the carrier block and send a confirmation message letting you know you are re-subscribed.

Note: If replying START does not work, you may need to re-enter your phone number on the company's website opt-in form or contact their customer support to manually re-enable SMS notifications.

## Send messages customers want with Twilio

Businesses must comply with the regulations we just discussed, but manually keeping track of who you can and can’t text leaves room for human error. The most effective way to manage your SMS subscriber list is by using a business messaging platform with native tools that help you remain compliant.

[Twilio Messaging](https://www.twilio.com/en-us/messaging) has your back with all the tools you need to send messages customers want, including [default opt-out keywords](https://support.twilio.com/hc/en-us/articles/223134027-Twilio-support-for-opt-out-keywords-SMS-STOP-filtering-) and resubscribe keywords. Learn more about how we ensure businesses send wanted messages in the [Twilio Messaging Policy](https://www.twilio.com/legal/messaging-policy).

We also offer resources to help you grow your messaging list and send promotional text messages, starting with our complete guide to [SMS Marketing for Beginners](https://www.twilio.com/blog/sms-marketing-for-beginners).

Ready to start sending? Sign up for a [free Twilio account](https://www.twilio.com/try-twilio) to try it today.

## SMS opt-in and opt-out FAQs

### What is the difference between SMS opt-in and opt-out?

An SMS opt-in occurs when a user gives explicit permission to receive text messages from a business (such as submitting a phone number on a sign-up form or texting a keyword). An SMS opt-out occurs when a user revokes that permission, typically by replying STOP, requiring the business to immediately stop sending promotional texts.

### What are the standard SMS opt-out and opt-in keywords?

Under CTIA and TCPA guidelines, standard SMS opt-out keywords include STOP, UNSUBSCRIBE, CANCEL, END, and QUIT. Standard opt-in and resubscribe keywords include START, UNSTOP, YES, and SUBSCRIBE, while HELP or INFO triggers customer support details.

### How does Twilio handle SMS opt-outs and unsubscribes?

Twilio Messaging automatically handles standard opt-out keywords (STOP, UNSUBSCRIBE, CANCEL, END, QUIT) and resubscribe keywords (START, UNSTOP) at the platform level. When a recipient replies STOP, Twilio blocks future messages to that number until the user replies START, and lets businesses customize confirmation replies.

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
