---
title: "Update to FCC's TCPA Consent Revocation Rules"
article: "update-to-fcc-s-tcpa-consent-revocation-rules-53be063f.md"
source: "Twilio Blog"
url: "https://www.twilio.com/en-us/blog/insights/best-practices/update-to-fcc-tcpa-consent-revocation-rules"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:33:48+00:00"
---

# Summary: Update to FCC's TCPA Consent Revocation Rules

## Summary
The FCC adopted new rules to revise the Telephone Consumer Protection Act (TCPA) consent revocation rules, effective November 25, 2026, replacing the previous "revoke all" requirement. Key changes include allowing category-specific revocations for informational messages, mandating the designation of exclusive opt-out methods, and expanding the fraud alert exemption for financial institutions. These updates provide greater compliance certainty by allowing consumers to opt out of specific message types rather than all communications from a sender.

## Key points
- **Category-Specific Revocation:** Opt-out requests can now apply only to a specific message category (e.g., appointment reminders), though marketing/telemarketing revocations still apply broadly.
- **Exclusive Opt-Out Methods:** Callers must designate one standardized method for revocation, with three approved options: automated voice/key press, replying with specific keywords, or a dedicated website/phone number.
- **Fraud Alert Exemption:** Financial institutions can now contact wireless numbers from "reliable sources" (e.g., spouse/family member, Caller ID).
- **Future Proposals:** The FCC is considering shortening the opt-out honor timeframe from 10 to 7 business days and mandating a single-step "revoke-all" option.
- **Required Actions:** Businesses must verify message footers disclose the designated opt-out method and ensure keyword handlers recognize the seven standard words (STOP, QUIT, END, REVOKE, OPTOUT, CANCEL, UNSUBSCRIBE).

## Why it matters
Software engineers and data practitioners managing communication workflows must update their logic to support category-specific preference tracking and ensure their systems prominently feature and honor a single, designated opt-out channel.
