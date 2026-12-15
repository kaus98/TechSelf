---
title: "Apple Mail Privacy Protection (MPP): Guide for senders 2027"
article: "apple-mail-privacy-protection-mpp-guide-for-senders-2027-cdab9b29.md"
source: "Twilio Blog"
url: "https://www.twilio.com/en-us/blog/insights/apple-mail-privacy-protection"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:31:09+00:00"
---

# Summary: Apple Mail Privacy Protection (MPP): Guide for senders 2027

## Summary
Apple Mail Privacy Protection (MPP) preloads email content and hides the recipient's IP address through Apple's proxy servers, resulting in inflated and unreliable open rates for senders. Launched with iOS 15 on September 20, 2021, MPP causes tracking pixels to fire even if the email is unread, and data showed it accounted for 5% of all opens in its first week. Consequently, senders must adapt by filtering out these machine opens, making clicks the primary engagement metric, and adjusting workflow automations.

## Key points
*   MPP preloads remote content, including tracking pixels, via Apple's proxy servers, which fires the open event regardless of whether the user reads the email.
*   The setting hides the user's IP address, causing senders to lose location and device data associated with opens.
*   Users can choose three settings: "Protect Mail Activity" (creates machine opens), "Hide IP Address," or "Block All Remote Content."
*   Clicks are considered the strongest engagement signal, and they should be filtered for bot activity before use.
