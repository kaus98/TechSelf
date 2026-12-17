---
title: "How to Build an RCS Business Messaging Campaign with Twilio in Python"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/product/build-rcs-business-messaging-campaign-twilio-python"
author: "Dylan Frankcom"
published: "2026-12-13"
fetched_at: "2026-12-16T10:30:08+00:00"
tags: []
---

# How to Build an RCS Business Messaging Campaign with Twilio in Python

_Original: https://www.twilio.com/en-us/blog/developers/tutorials/product/build-rcs-business-messaging-campaign-twilio-python_

Time to read:

December 14, 2026

Written by

Dylan Frankcom

Twilion

Dhruv Patel

Twilion

---

## How to Build an RCS Business Messaging Campaign with Twilio in Python

Rich Communication Services (RCS) is the upgrade to SMS that turns everyday text messages into branded conversations with images, carousels, verified sender logos, suggested replies, and read receipts all delivered natively through the default messaging app on the recipient’s phone.

[Twilio Programmable Messaging](https://www.twilio.com/docs/messaging) supports [RCS Business Messaging](https://www.twilio.com/docs/rcs) as a first-class channel, which means you can reuse the same API you already use for SMS to deliver rich and interactive messages at scale.

In this tutorial, you’ll learn how to build an RCS Business Messaging campaign in Python. You’ll register an RCS Sender, design a rich card template in the [Twilio Content Template Builder](https://www.twilio.com/docs/content), broadcast the campaign to a list of recipients, track delivery status with a webhook, and capture replies when users tap a suggested reply button.

## Programming language support

This tutorial is geared toward Python developers. If you would like to build this project in a different programming language, see the following options:

- PHP
- C#
- Node.js

## Prerequisites

- A Twilio account - Sign up with Twilio for free here
- Set up Messaging Services with a phone number for SMS or MMS.
- An RCS Sender registered in Twilio; Check out our docs on enabling RCS or follow our  Getting Started with RCS tutorial.
- Python 3.10 or higher installed on your machine
- ngrok installed on your machine for exposing your local server to the internet
- A code editor of your choice

RCS Sender registration is a manual review process. Twilio's onboarding guide walks you through submitting your brand details, logo, and use case. While the sender is under review, you can add test devices that will receive messages immediately without waiting for full approval.

## How RCS campaigns work with Twilio

Before writing any code, it helps to understand how the pieces fit together:

- RCS Sender: Your verified brand identity on the RCS network. This is what recipients see at the top of the conversation (your logo, business name, and verified checkmark).
- Messaging Service: A Twilio resource that groups senders (RCS, SMS, WhatsApp, etc.) together. You send from the Messaging Service and Twilio picks the right sender based on the recipient’s capabilities.
- Content Template: A reusable message layout with dynamic variables. RCS supports rich cards, carousels, quick replies, and call-to-action buttons.
- Campaign script: Your Python code that loops over a recipient list and sends each person a personalized message using the Content Template.
- Status callback: A webhook that Twilio calls every time a message changes state (queued, sent, delivered, read, failed) so you can measure the campaign in real time.
- Inbound webhook: A webhook that Twilio calls when a recipient taps a suggested reply or sends a message back, so you can capture responses.

## Register an RCS Sender and add it to a Messaging Service

If you haven’t already registered an RCS Sender, do that first. Log in to your [Twilio Console](https://console.twilio.com/) and navigate to **Products & Services** > **Numbers & Senders** > **Overview** > **RCS.** Click **Create new Sender** and follow the prompts to submit your brand information.

![Twilio console showing the Numbers & Senders page with the RCS tab selected](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media0/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media0/_jcr_content/renditions/compressed-original.webp)

After adding in the public details,, add your test device to the **Tester sender** section on the Try it out page so you can start sending immediately.

![Twilio console showing an RCS sender test screen with a phone message preview](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media1/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media1/_jcr_content/renditions/compressed-original.webp)

Next, add the RCS Sender to a Messaging Service:

- Navigate to Configure and scroll down to the Add to a Messaging Service section
- Click an existing Messaging Service and click Save

Make note of the **Messaging Service SID** (starts with `MG`) from the service overview page of your messaging service. You’ll use it in your Python application.

## Step 1: Set up a Python application

You’ll start setting up your application by initializing a Python project and installing the dependencies you’ll need.

### Initialize a Python project

Open up your terminal, navigate to your preferred directory for Python projects, and enter the following commands to create a folder, change into it, and create and activate a virtual environment:

Copy code

```bash
mkdir rcs-campaign
cd rcs-campaign
python3 -m venv venv
source venv/bin/activate
```

On Windows, activate the virtual environment with `venv\Scripts\activate` instead.

### Install the required dependencies

Next, run the following command to install the dependencies you’ll need for this project:

Copy code

```bash
pip install twilio flask python-dotenv requests
```

- [twilio](https://pypi.org/project/twilio/): The official Twilio Python helper library. You’ll use it to send messages through the Programmable Messaging API.
- [flask](https://pypi.org/project/Flask/): A minimal web framework you’ll use to receive Twilio’s status callbacks and inbound message webhooks.
- [python-dotenv](https://pypi.org/project/python-dotenv/): Loads environment variables from a .env file so credentials stay out of your source code.
- [requests](https://pypi.org/project/requests/): An HTTP library you’ll use to create Content Templates through the Content API.

### Import environment variables

You’ll need your Twilio Account SID, Auth Token, and Messaging Service SID to send messages. Log in to your [Twilio Console](https://console.twilio.com/) and locate the **Account SID** and **Auth Token** on the homepage.

![Twilio dashboard showing account credentials, free usage, and health score](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media2/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media2/_jcr_content/renditions/compressed-original.webp)

Head back to your IDE and create a file named *.env* in the root of the project. Copy the following into your *.env* file:

Copy code

```text
TWILIO_ACCOUNT_SID=XXXXXX
TWILIO_AUTH_TOKEN=XXXXXX
MESSAGING_SERVICE_SID=XXXXXX
STATUS_CALLBACK_URL=XXXXXX
```

Replace each `XXXXXX` placeholder with the corresponding value:

- TWILIO_ACCOUNT_SID: Your Account SID from the Twilio Console.
- TWILIO_AUTH_TOKEN: Your Auth Token from the Twilio Console.
- MESSAGING_SERVICE_SID: The SID of the Messaging Service that you connected with your RCS Sender.
- STATUS_CALLBACK_URL: Leave this blank for now. You’ll fill it in once you start ngrok in a later step.

Save this file.

## Step 2: Create a rich RCS Content Template

RCS is at its best when the message includes a hero image, a headline, a body, and suggested reply buttons. You’ll create the template programmatically using the [Content API](https://www.twilio.com/docs/content/content-api-resources) so that your campaign setup is fully reproducible in code.

You can also create templates visually by navigating to **Messaging** > **Content Template Builder** in the Twilio Console. If you'd rather design your template through the web, follow along with [*How to Use Twilio's Content Template Builder for Messaging*](https://www.twilio.com/en-us/blog/developers/tutorials/product/how-to-use-twilio-content-template-builder-messaging) and then plug the resulting Content SID into the *.env* file.

Create a file called *create_template.py* in the root of your project and add the following code:

Copy code

```python
import os
import requests
from dotenv import load_dotenv
load_dotenv()
account_sid = os.getenv("TWILIO_ACCOUNT_SID")
auth_token = os.getenv("TWILIO_AUTH_TOKEN")
def create_campaign_template():
    try:
        response = requests.post(
            "https://content.twilio.com/v1/Content",
            auth=(account_sid, auth_token),
            json={
                "friendly_name": "fall-sale-rcs-campaign",
                "language": "en",
                "variables": {"1": "Alex"},
                "types": {
                    "twilio/card": {
                        "title": "Fall Sale is Here, {{1}}!",
                        "subtitle": "Save 25% storewide this weekend",
                        "body": "Refresh your wardrobe with our new fall collection. Tap below to browse or grab your promo code.",
                        "media": [
                            "https://demo.twilio.com/owl.png"
                        ],
                        "actions": [
                            {
                                "type": "URL",
                                "title": "Shop the sale",
                                "url": "https://example.com/fall-sale"
                            },
                            {
                                "type": "QUICK_REPLY",
                                "title": "Send my promo code",
                                "id": "send-promo-code"
                            },
                            {
                                "type": "QUICK_REPLY",
                                "title": "Unsubscribe",
                                "id": "unsubscribe"
                            }
                        ]
                    }
                }
            }
        )
        response.raise_for_status()
        content = response.json()
        print(f"Content Template created! SID: {content['sid']}")
        print("Save this SID in your .env file as CONTENT_SID.")
    except requests.exceptions.RequestException as error:
        print(f"Error creating template: {error}")
if __name__ == "__main__":
    create_campaign_template()
```

This script authenticates with Twilio using your credentials, then creates a Content Template using the `twilio/card` type. The `title`, `subtitle`, and `body` fields make up the visible copy on the card, `media` is the hero image at the top, and each entry in `actions` becomes a button underneath. The `{{1}}` placeholder in the title is a dynamic variable you’ll fill in when you send the campaign, so the greeting is personalized for every recipient.

Save the file and run the script from your terminal:

Copy code

```bash
python create_template.py
```

You should see output similar to:

Copy code

```apex
Content Template created! SID: HXaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
Save this SID in your .env file as CONTENT_SID.
```

Copy the Content SID and add it to your *.env* file:

Copy code

```text
CONTENT_SID=HXaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

## Step 3: Build the campaign recipient list

For this tutorial, you’ll store recipients in a simple JSON file. In a production system, this list would come from your CRM, database, or customer data platform.

Create a file called *recipients.json* in the root of your project and add the following:

Copy code

```json
[
    {
        "name": "Dhruv",
        "phoneNumber": "+15551234567"
    },
    {
        "name": "Dylan",
        "phoneNumber": "+15557654321"
    },
    {
        "name": "Matthew",
        "phoneNumber": "+15559876543"
    },
    {
        "name": "Amanda",
        "phoneNumber": "+15559832101"
    }
]
```

Replace the phone numbers with the E.164-formatted phone numbers of the test devices you registered on your RCS Sender. Any number that isn’t registered as a tester will fail to receive the message.

## Step 4: Send the campaign

With your template and recipient list in place, you’re ready to send the campaign. Create a file called *send_campaign.py* in the root of your project and add the following code:

Copy code

```python
import json
import os
from dotenv import load_dotenv
from twilio.base.exceptions import TwilioRestException
from twilio.rest import Client
load_dotenv()
client = Client(
    os.getenv("TWILIO_ACCOUNT_SID"),
    os.getenv("TWILIO_AUTH_TOKEN")
)
with open("recipients.json", encoding="utf-8") as file:
    recipients = json.load(file)
def send_campaign():
    print(f"Starting campaign for {len(recipients)} recipients...")
    for recipient in recipients:
        try:
            message = client.messages.create(
                messaging_service_sid=os.getenv("MESSAGING_SERVICE_SID"),
                to=recipient["phoneNumber"],
                content_sid=os.getenv("CONTENT_SID"),
                content_variables=json.dumps({
                    "1": recipient["name"]
                }),
                status_callback=os.getenv("STATUS_CALLBACK_URL")
            )
            print(f"Queued for {recipient['name']} ({recipient['phoneNumber']}) — SID: {message.sid}")
        except TwilioRestException as error:
            print(f"Failed to queue message for {recipient['phoneNumber']}: {error.msg}")
    print("Campaign submitted to Twilio.")
if __name__ == "__main__":
    send_campaign()
```

What this code does:

- The script reads recipients.json into memory and iterates over each entry.
- messaging_service_sid tells Twilio to send from the Messaging Service you configured, which contains your RCS Sender. Twilio automatically falls back to SMS if a recipient’s device does not support RCS, as long as the Messaging Service also has an SMS-capable sender. See Send an RCS message for how fallback works.
- content_sid references the Content Template you created in Step 2.
- content_variables is a JSON string that fills in the {{1}} placeholder with the recipient’s name for personalization.
- status_callback is the URL Twilio will hit whenever the message status changes. You’ll build that endpoint in the next step.

Next, you’ll need to spin up the webhook server that will receive delivery updates.

## Step 5: Track delivery with a status callback webhook

A campaign without measurement is a guess. Twilio can call your server every time a message moves from `queued` to `sent` to `delivered` to `read` (RCS supports read receipts) so you can build a live picture of how the campaign is performing.

Create a file called *server.py* in the root of your project and add the following code:

Copy code

```python
import os
from dotenv import load_dotenv
from flask import Flask, request
load_dotenv()
app = Flask(__name__)
stats = {
    "queued": 0,
    "sent": 0,
    "delivered": 0,
    "read": 0,
    "failed": 0,
    "undelivered": 0
}
@app.post("/status")
def status():
    message_sid = request.form.get("MessageSid")
    message_status = request.form.get("MessageStatus")
    to = request.form.get("To")
    error_code = request.form.get("ErrorCode")
    if message_status in stats:
        stats[message_status] += 1
    print(f"[{message_status}] {message_sid} → {to}{f' (error {error_code})' if error_code else ''}")
    print("Running totals:", stats)
    return "", 204
if __name__ == "__main__":
    port = int(os.getenv("PORT", 3000))
    print(f"Webhook server running at http://127.0.0.1:{port}/")
    app.run(port=port)
```

This code sets up a Flask server that listens for POST requests at */status*. Twilio sends status callbacks to this route and will capture message statuses. Of course in a production setting, you should store or send this data off to a database or a CRM for in-depth metric tracking for customers. Message statuses you can expect for RCS include:

- queued — Twilio has accepted the message.
- sent — Twilio has handed the message off to the carrier network.
- delivered — The message reached the recipient’s device.
- read — The recipient opened the message (RCS-only).
- failed / undelivered — Something went wrong. The ErrorCode field tells you why.

Start the server in a terminal window:

Copy code

```bash
python server.py
```

You should see:

Copy code

```apex
Webhook server running at http://127.0.0.1:3000/
```

Leave this terminal running.

## Step 6: Handle replies from your recipients

Your campaign template includes two suggested reply buttons: **Send my promo code** and **Unsubscribe**. When a recipient taps either one, Twilio delivers the button’s payload as an incoming message, which you can respond to with [TwiML](https://www.twilio.com/docs/messaging/twiml).

Open *server.py* and add the following route below the `/status` route:

Copy code

```python
@app.post("/incoming")
def incoming():
    from twilio.twiml.messaging_response import MessagingResponse
    from_number = request.form.get("From")
    reply = (request.form.get("Body") or "").strip()
    print(f'Inbound from {from_number}: "{reply}"')
    twiml = MessagingResponse()
    if "send my promo code" in reply.lower():
        twiml.message("Your promo code is FALL25. It expires Sunday at midnight.")
    elif "unsubscribe" in reply.lower():
        twiml.message("You have been unsubscribed. Reply START to opt back in.")
        # Process the unsubscription, e.g.
    else:
        twiml.message("Thanks for the message! A team member will get back to you shortly.")
        # Process the incoming message
    return str(twiml), 200, {"Content-Type": "text/xml"}
```

When a user taps a quick reply button, Twilio sends the button’s title as the `Body` of an inbound message webhook. This handler inspects the body and responds with the appropriate follow-up message using TwiML.

Restart the server so the new route is registered. In the terminal running *server.py*, press `Ctrl+C` and start it again:

Copy code

```bash
python server.py
```

## Step 7: Expose your server with ngrok

Twilio needs a public URL to call. Open a **new** terminal window and run:

Copy code

```bash
ngrok http 3000
```

ngrok will print a forwarding URL that looks like `https://abcd-1234.ngrok-free.app`.

![Black terminal displays ngrok online status forwarding to localhost](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media3/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media3/_jcr_content/renditions/compressed-original.webp)

Copy the `https://` forwarding URL and update the `STATUS_CALLBACK_URL` line in your *.env* file so it ends with */status*:

Copy code

```text
STATUS_CALLBACK_URL=https://abcd-1234.ngrok-free.app/status
```

Save the file. Your campaign script will now include this URL as the `status_callback` parameter on every message.

## Step 8: Wire up the webhooks in the Twilio Console

Now, you need to tell Twilio where to send delivery statuses and inbound messages:

- In the Twilio Console, navigate to your RCS sender you created: Products & Services > Numbers & Senders > Overview > RCS and open your RCS Sender.
- Click Configuration from the top.
- In the Status callback URL field, paste your ngrok URL followed by /status (for example, https://abcd-1234.ngrok-free.app/status).
- Click Save.

![Twilio console showing webhook and fallback URL settings for an RCS campaign](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media4/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media4/_jcr_content/renditions/compressed-original.webp)

Click **Save configuration**.

Next, for incoming messages navigate to [messaging services](https://1console.twilio.com/go?to=/account/__account__/us1/messaging/messaging-services) from your Twilio Console: **Products & Services** > **Messaging** > **Services.**

Then, click on your messaging service that is hooked up to your RCS sender. Navigate to the **Settings** tab.

![Twilio settings page showing radio options for handling incoming messages](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media5/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media5/_jcr_content/renditions/compressed-original.webp)

Under **Inbound messages,** click the **Send a webhook**. Scroll further and under **Request URL** paste your ngrok URL followed by */incoming* (for example, `[https://abcd-1234.ngrok-free.app/incoming](https://abcd-1234.ngrok-free.app/incoming)`). Select **HTTP** **POST** for **Method.**

![Browser showing Twilio webhook settings with request URL and HTTP POST method fields](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media6/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media6/_jcr_content/renditions/compressed-original.webp)

Scroll down and click **Save**.

## Test the Campaign

You now have the server running, ngrok forwarding traffic, and the webhook wired up. Open a **third** terminal window (leave *server.py* and ngrok running in their own windows) and send the campaign:

Copy code

```bash
python send_campaign.py
```

Switch to the terminal running *server.py*. Within a few seconds, you’ll see status callbacks streaming in as each message moves through the delivery pipeline.

Check your test device. You should see a rich RCS card with your hero image, the personalized greeting, the subtitle, the body, and three buttons.

![Phone screen showing a detailed owl drawing in a text message](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media7/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/a-c/build-rcs-business-messaging-campaign-twilio-python/media7/_jcr_content/renditions/compressed-original.webp)

Tap **Send my promo code**. In the server terminal, you’ll see:

Copy code

```text
Inbound from +15551234567: "Send my promo code"
```

And on the phone, you’ll receive the promo code follow-up message. Tap **Unsubscribe** to see the opt-out response, or send any freeform text to trigger the fallback reply.

## Troubleshooting

If something doesn’t behave as expected, work through these common causes:

- Messages are delivered as SMS instead of RCS. The recipient’s device may not support RCS, or the sender may still be pending approval. Confirm the device is a registered tester on your RCS Sender.
- `failed` status with error code 30001 or 63001. Your Messaging Service does not have a sender that can reach the recipient. Verify the RCS Sender is attached to the Messaging Service and the phone number is in E.164 format.
- Status callbacks never arrive. Confirm that STATUS_CALLBACK_URL in your .env file matches the current ngrok URL (ngrok assigns a new URL every time you restart it) and that the server is running.
- Inbound webhook not firing. Re-check the webhook URL saved in your Messaging Service’s Settings tab, and make sure the ngrok tunnel is still active.

## What’s next?

You’ve built an RCS Business Messaging campaign in Python: a rich Content Template, a personalized broadcast, live delivery tracking, and interactive reply handling. Here are some ways to take it further:

- Swap the recipient JSON file for a real audience source like Twilio Segment or your own database.
- Add a carousel template so a single message can showcase multiple products.
- Persist status events to a database and build a small dashboard on top of the running totals for real reporting.
- Secure webhooks with Twilio’s webhook request validation so your /status and /incoming endpoints only accept traffic that originated at Twilio.

For deeper reference material, check out the [RCS Business Messaging documentation](https://www.twilio.com/docs/rcs) and the [Content API resources](https://www.twilio.com/docs/content).

*Dylan Frankcom is a Software Engineer on Twilio’s Developer Content team. He’s passionate about building tools that help developers learn, create, and ship faster. You can reach him at dfrankcom [at] twilio.com, find him on* [LinkedIn](https://ca.linkedin.com/in/dylanfrankcom) *, or follow him on* [Github](https://github.com/dylanfrankcom) *.*

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
