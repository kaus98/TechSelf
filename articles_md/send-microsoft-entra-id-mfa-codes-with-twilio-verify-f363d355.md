---
title: "Send Microsoft Entra ID MFA Codes with Twilio Verify"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/integrations/send-microsoft-entra-id-codes-verify-byot"
author: "Kelley Robinson"
published: "2026-12-06"
fetched_at: "2026-12-15T05:14:11+00:00"
tags: ["Microsoft Entra ID MFA", "Twilio Verify + Entra ID", "Entra ID BYOT (Bring Your Own Telephony)", "External Phone Provider (EPP) for Entra ID", "Entra ID SMS / voice MFA replacement", "How to migrate from Microsoft-managed MFA codes", "Entra ID external phone provider setup", "Twilio Verify Azure Function integration", "Entra ID MFA SMS/voice provider replacement", "2027 Twilio Verify as external phone provider for Microsoft Entra"]
---

# Send Microsoft Entra ID MFA Codes with Twilio Verify

_Original: https://www.twilio.com/en-us/blog/developers/tutorials/integrations/send-microsoft-entra-id-codes-verify-byot_

Time to read:

December 07, 2026

Written by

Kelley Robinson

Twilion

Paul Kamp

Twilion

Reviewed by

Tim Gu

Twilion

Dmitry Velikodny

Twilion

Mazda Fatemi

Twilion

---

## Send Microsoft Entra ID MFA Codes with Twilio Verify

On February 1, 2027, [Microsoft will stop delivering SMS and voice codes for MFA in Microsoft Entra ID tenants](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement) for most users (delivery for Global Administrators or external users will stop July 1, 2027). To continue supporting user verification by text or phone call, your tenant needs to switch to its own telephony provider like Twilio.

This guide shows you how to use [Twilio Verify](https://www.twilio.com/en-us/user-authentication-identity/verify) to deliver codes. Entra will keep generating and checking each one-time passcode (OTP), while Twilio Verify will deliver codes by SMS or voice call. You'll also have the full benefits of Verify's managed senders, fraud protection, geo permissions, and our other features you've come to rely on behind every send.

Using the reference architecture provided in this post, you'll take the "Bring Your Own Telephony" (BYOT) path to bring Twilio Verify to Entra. Microsoft documents the general setup in [Set up SMS and voice with your own telephony provider by using APIs (BYOT)](https://learn.microsoft.com/en-us/entra/identity/authentication/bring-your-own-telephony-set-up), while this post follows that guide and fills in the Twilio-specific values.

*Let's verify!*

Twilio is not currently a listed CYOT provider in the Microsoft Security Store. Please use this BYOT path in the meantime. This guide is only applicable to Microsoft Entra ID (*workforce*) tenants, not Entra External ID tenants (*CIAM*) tenants.

## **How it works**

[![Architecture diagram linking Azure Functions, Entra ID, and Twilio](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media1/_jcr_content/renditions/compressed-1600.webp)](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media1) [![Architecture diagram linking Azure Functions, Entra ID, and Twilio](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media1/_jcr_content/renditions/compressed-1600.webp)](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media1)

Copy code

```text
Entra ID --> Easy Auth --> Azure Function (SendOtp) --> Twilio Verify --> user's phone
```

- Entra ID sends your Azure Function – Microsoft's External Phone Provider (EPP) sample plus Twilio's adapter – an encrypted request containing the phone number and the code it generated. (In this guide, "SendOtp" always means this Azure Function, not Twilio Functions.)
- Azure Easy Auth confirms the caller is Microsoft. Then, the Function decrypts the request.
- Using Verify's CustomCode parameter, the Twilio adapter asks Verify to deliver Entra's code by SMS or voice call.
- The Function returns 200 to Entra once Verify accepts the request. Warning: Verify accepting the request is not proof the handset received the message. Track deliverability with message status events.

### **What your users receive from Verify**

Verify can use the user's Entra language when [Verify supports it](https://www.twilio.com/docs/verify/supported-languages); defaults are set by the destination phone number's country code. In English, that SMS reads:

Copy code

```text
Your <service friendly name> verification code is: <code>
```

By voice, Verify calls the user and reads the code aloud (also in the user's Entra language, when Verify supports it).

- Verify does not accept custom message text, so Entra's message wording is not used.
- The friendly name is your Verify Service's name (up to 32 characters). You should name it something your users would recognize, for example, your company name.

This adapter doesn't use Verify's custom templates. Using your own wording means changing the adapter to send a `TemplateSid` and deploying your own package. See [Verify templates](https://www.twilio.com/docs/verify/api/templates) and Microsoft's [Add a provider adapter](https://github.com/Azure-Samples/ExternalPhoneProvider-AzureFunction-Sample/blob/main/docs/BRING-YOUR-OWN-PROVIDER.md) guide.

## **Prerequisites**

- A Twilio account (if you don't have one yet, you can sign up for free here).
- A Microsoft Entra ID workforce tenant in the public Azure cloud and an account that can register applications, grant app permissions, and update authentication method policy
  - Permission to register applications
  - Subscription Owner, or Contributor plus Role Based Access Control Administrator
  - Privileged Role Administrator to run setup
  - Authentication Policy Administrator to update the policy
- An Azure subscription with a payment method
- Optionally, the Twilio CLI
- A test user with a phone number registered for SMS (and optionally voice), and a way to require MFA for them (see Step 6: Prepare a test user).
  - (Optional) For voice, a tenant with at least one paid Microsoft Entra ID or Microsoft 365 license.

## **Set up Twilio**

### **Step 1: Create a Verify Service**

First up, you'll create a [Verify service](https://www.twilio.com/docs/verify/api/service) which will allow custom codes – the codes from Entra – and *doesn't* require key presses on voice calls. The **friendly name** is the name of your company and will appear in the SMS body ("Your **COMPANY NAME**verification code is…").

Copy code

```bash
twilio api:verify:v2:services:create \
  --friendly-name "COMPANY NAME" \
  --custom-code-enabled \
  --no-dtmf-input-required
```

Alternatively, you can do it in the [Twilio Console](https://console.twilio.com/). Go to **Verify > Services > Create new**. On the **General** tab, enable **Custom Verification Code** and make sure **DTMF input required** is off.

A service created through the API or CLI has **DTMF input required** on by default.

Note the Service SID for later (starting with `VA`). Also, while you are here, you can check the service's **Geo permissions** and **Fraud Guard** settings.

![Six-digit code dropdown and enabled custom verification code option](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media2/_jcr_content/renditions/compressed-original.webp)

![Six-digit code dropdown and enabled custom verification code option](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media2/_jcr_content/renditions/compressed-original.webp)

![Checkbox setting requiring users to press a number before receiving a security code](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media3/_jcr_content/renditions/compressed-1600.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media3/_jcr_content/renditions/compressed-1600.webp)

### **Step 2: Create a restricted API key**

A [restricted key](https://www.twilio.com/docs/iam/api-keys/restricted-api-keys) limits what a key can do if it leaks. Following the principle of least privilege, the key we are walking you through generating here can only *start* and *update* verifications.

Restricted keys are only available in the United States (US1) region. Elsewhere, you can use a [Standard API key](https://www.twilio.com/docs/iam/api-keys) instead, but guard it carefully.

In the Twilio Console, go to **Settings > Account settings > API keys & auth tokens > Create API key**:

- Region: United States (US1).
- Key type: Restricted
- Permissions: under Verify, select only Verification > Create and Verification > Update

Or, with the CLI:

Copy code

```bash
twilio api:iam:v1:keys:create \
  --account-sid ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx \
  --friendly-name "entra-verify" \
  --key-type restricted \
  --policy '{"allow":["/twilio/verify/verification/create","/twilio/verify/verification/update"]}'
```

Copy the resulting key SID (`SK...`) and the secret. Note that the secret is **shown only once**.

## **Deploy to Azure**

Microsoft's setup script does the heavy lifting from here. It will create the Azure resources, register your endpoint app, grant Microsoft's caller access, turn on [Easy Auth](https://learn.microsoft.com/en-us/azure/app-service/overview-authentication-authorization), and deploy the Function with Twilio's adapter included. You will run it in [Azure Cloud Shell](https://learn.microsoft.com/en-us/azure/cloud-shell/overview).

You'll need:

- An Entra account with Privileged Role Administrator for the Microsoft Graph permissions the script grants.
- Permission to create resources and assign roles in your Azure subscription.

### **Step 3: Run Microsoft's setup script**

These commands use the steps, source, and package versions we tested on November 25 and December 1, 2026.

In the [Azure portal](https://portal.azure.com), open **Cloud Shell** (the >_ icon in the top bar) and choose **PowerShell**. If Cloud Shell asks about storage, choose **No storage account required**, then save the **endpoint URL** and **Application (client) ID** before you close it.

![Browser dashboard welcoming Paul above a blue PowerShell console window](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media4/_jcr_content/renditions/compressed-1600.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media4/_jcr_content/renditions/compressed-1600.webp)

Download Microsoft's launcher from the branch with Twilio:

Copy code

```powershell
Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/Azure-Samples/ExternalPhoneProvider-AzureFunction-Sample/b2fa43a1cea5a6693313a462e7064cf287a76152/setup/Setup-Epp.ps1' -OutFile .\Setup-Epp.ps1
```

Next, review the script and run it:

Copy code

```powershell
.\Setup-Epp.ps1 -SourceRef b2fa43a1cea5a6693313a462e7064cf287a76152 -Provider twilio -Language javascript -PackagePath 'https://github.com/Azure-Samples/ExternalPhoneProvider-AzureFunction-Sample/releases/download/byot-packages-336-1-javascript/released-package-byot.zip'
```

Note that `-PackagePath` points at the Function package with Twilio's adapter, from Microsoft's [releases](https://github.com/Azure-Samples/ExternalPhoneProvider-AzureFunction-Sample/releases). Newer builds will appear there as `byot-packages-<run>-<attempt>-javascript`.

Answer the prompts, if you get them:

| Prompt | What to choose |
|---|---|
| Tenant and subscription | Your Entra tenant and the Azure subscription where you want to deploy |
| Application | **Create a new application**. Accept the suggested name, or enter your own. Don't reuse an app from another provider's setup: setup stops if an existing app is multi-tenant. |
| Azure region | One near your users that meets your requirements |
| Hosting plan | **FC1** (Flex Consumption) scales to zero, which suits testing. **EP1** keeps warm capacity for a fixed monthly cost. See Microsoft's [service plan selection](https://github.com/Azure-Samples/ExternalPhoneProvider-AzureFunction-Sample/blob/main/setup/docs/README.md#service-plan-selection) – Microsoft recommends Flex Consumption with one always-ready instance to avoid cold starts. |
| Resource prefix | 2–8 lowercase letters or digits, starting with a letter |
| Twilio Verify Service SID | The `VA...` SID from Step 1 |
| Certificate | **Create** |

The script then shows a deployment plan. Read it, then enter **Y** if you agree. After about 10–15 minutes, you should see:

Copy code

```text
Infrastructure and Function deployment completed successfully.
```

![Blue terminal screenshot showing deployment success, endpoint details, and policy update instructions](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media5/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media5/_jcr_content/renditions/compressed-original.webp)

Copy the **Function endpoint** URL and the **Application (client) ID** from the output. You'll need both in Step 7. The script also saves them in `epp-output/deployment-*.json`.

Setup grants Microsoft's caller (shown in your tenant as **MFA CYOT Service**) two application permissions: `Epp.Invoke` on your endpoint app, and Microsoft Graph `Application.Read.All` to read your public encryption certificate. `Application.Read.All` lets that app read every application in your tenant. Review it with your security team before production.

Twilio Verify does not currently have a separate EU endpoint or region for EU data residency. If your Microsoft tenant is in the EU Data Boundary, Verify still processes your users' phone numbers and codes outside the EU.

### **Step 4: Add your Twilio API key to Key Vault**

The script creates two empty, disabled secrets in the new Key Vault. You will next add the real values in the portal:

- Open the Key Vault the script created (<prefix>-epp-kv-<suffix>), then in the left sidebar, go to Objects > Secrets. You will see two entries labeled Disabled.
- Select twilio-api-key-id, click + New Version, and paste your API key SID from Step 2 (SK...). Leave Enabled on, then click Create.
- Do the same for twilio-api-key-secret, using your API key secret.

![Azure portal Keys page showing two listed keys in a table](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media6/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media6/_jcr_content/renditions/compressed-original.webp)

![Form with fields for secret name, value, type, dates, status, and tags](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media7/_jcr_content/renditions/compressed-original.webp)

![Form with fields for secret name, value, type, dates, status, and tags](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media7/_jcr_content/renditions/compressed-original.webp)

Paste only the value. Use the API key SID (`SK...`). Don't enable the placeholder versions the script created.

If you need to rotate your Twilio API key later, add a new version of each secret the same way.

### **Step 5: Check the endpoint**

First, check the endpoint. Start with sending a request without a token, which should be rejected. You can do this from the command line with a tool like `curl`:

Copy code

```bash
curl -s -o /dev/null -w '%{http_code}\n' -X POST <Function endpoint URL from Step 3>
```

Or, open the Function App's **Settings > Authentication** and confirm authentication is on and unauthenticated requests get **HTTP 401**.

![Azure portal page showing app authentication settings and Microsoft platform configuration](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media8/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media8/_jcr_content/renditions/compressed-original.webp)

See Microsoft's [endpoint checks](https://github.com/Azure-Samples/ExternalPhoneProvider-AzureFunction-Sample/blob/main/docs/ONBOARDING.md#validate-the-endpoint) for the full list of checks Microsoft recommends before you turn it on.

## **Turn it on in Entra**

### **Step 6: Prepare a test user**

401 in hand, you're ready to set up a test user to verify the end-to-end Entra-to-Verify flow.

We will use a member user – not a guest – with a phone number on their **Authentication methods** set in the Entra admin center. In a test tenant without Conditional Access, turn off security defaults and enforce per-user MFA for the test user.

Create a member user in **Entra ID > Users > New user > Create new user**:

![Create new user form with user principal name cyot-test](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media9/_jcr_content/renditions/compressed-original.webp)

![Create new user form with user principal name cyot-test](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media9/_jcr_content/renditions/compressed-original.webp)

Then, open the user. Go to **Authentication methods > Add authentication method**, and add a **Phone number** as **Primary mobile**:

![Add authentication method panel with Phone number selected and a mobile number entered](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media10/_jcr_content/renditions/compressed-original.webp)

![Add authentication method panel with Phone number selected and a mobile number entered](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media10/_jcr_content/renditions/compressed-original.webp)

(Again, please do this in a test tenant only) Turn off security defaults in **Entra ID > Overview > Properties > Manage security defaults**:

![Security defaults panel set to Disabled, with a reason for disabling](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media11/_jcr_content/renditions/compressed-original.webp)

![Security defaults panel set to Disabled, with a reason for disabling](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media11/_jcr_content/renditions/compressed-original.webp)

Then, enforce MFA for the test member user in **Entra ID > Users > Per-user MFA**:

![Per-user multifactor authentication list showing cyot-test as enforced](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media12/_jcr_content/renditions/compressed-original.webp)

![Per-user multifactor authentication list showing cyot-test as enforced](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media12/_jcr_content/renditions/compressed-original.webp)

### **Step 7: In evaluation mode, point Entra at your Function**

SMS and voice each have a [telecomProviderSettings](https://learn.microsoft.com/graph/api/resources/telecomprovidersettings?view=graph-rest-beta) object on their authentication method policy. Microsoft's CYOT customers set it with an admin center wizard; BYOT uses the same switch, set through Microsoft Graph as described in Microsoft's [Update the authentication method policy](https://learn.microsoft.com/en-us/entra/identity/authentication/bring-your-own-telephony-set-up#step-4-update-the-authentication-method-policy). We'll first do our setup in *evaluation mode*.

In **evaluation mode**, Entra calls your Function on SMS (or voice, if you choose to enable it) sign-ins but Microsoft still delivers the code. This way, we can be sure nothing breaks if a step is misconfigured.

#### **Step 7.1. Open Graph Explorer in your tenant**

Go to `https://developer.microsoft.com/en-us/graph/graph-explorer?tenant=<your-tenant>.onmicrosoft.com`, then sign in with your admin account. Check that **Tenant** at the top right shows your directory, not *Sample* or *Personal*.

![Browser screenshot of the Microsoft Graph Explorer page with navigation and account controls](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media13/_jcr_content/renditions/compressed-1600.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media13/_jcr_content/renditions/compressed-1600.webp)

#### **Step 7.2. Save your current SMS policy**

Set the method to **GET** and the version to **beta**, then enter:

Copy code

```text
https://graph.microsoft.com/beta/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/Sms
```

Open **Modify permissions**, select **Consent** for **Policy.ReadWrite.AuthenticationMethod**, and accept. Then select **Run query**. If the first run returns `accessDenied` after consenting, run again.

Copy the complete response and save it somewhere. It's your record of the current policy, and your rollback.

![Table listing authentication policy permissions with consent status controls](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media14/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media14/_jcr_content/renditions/compressed-original.webp)

#### **Step 7.3.** **Point SMS at your Function in evaluation mode**

Change the method to **PATCH**, keep the same URL, and paste this into **Request body**, using the exact same **Function endpoint** URL and **Application (client) ID** from Step 3:

Copy code

```text
{
  "@odata.type": "#microsoft.graph.smsAuthenticationMethodConfiguration",
  "state": "enabled",
  "telecomProviderSettings": {
    "url": "<Function endpoint URL from Step 3>",
    "appId": "<Application (client) ID from Step 3>",
    "isEvaluationModeEnabled": true,
    "migrationPercentage": 100
  }
}
```

Select **Run query**. A successful patch here will return `204`:

![Postman displays a PATCH request response with an InvalidRequest JSON error](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media15/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media15/_jcr_content/renditions/compressed-original.webp)

A few notes on the **PATCH**:

- `isEvaluationModeEnabled: true` turns on evaluation mode. Entra sends a copy of each SMS request to your Function to confirm it can authenticate and decrypt it, but Microsoft delivers the code. No messages are sent from your Twilio account yet.
- `migrationPercentage: 100` sets what share of eligible sign-ins use your Function. In evaluation mode, it's the share that sends an evaluation request – 100 tests every SMS sign-in. Once you turn evaluation mode off in Step 8, it becomes the share of sign-ins whose codes Twilio delivers, which is why you'll start lower there.
- SMS is disabled by default on new tenants, so this example includes "state": "enabled". In a production tenant where SMS is already on, leave state out so you don't change it. Your existing targets are shared with your current SMS configuration, so don't change those either.

For Microsoft's definitions of these settings, see [Configure BYOT settings](https://learn.microsoft.com/en-us/entra/identity/authentication/bring-your-own-telephony-set-up#configure-byot-settings).

#### **Step 7.4. Confirm the change**

Run the **GET** again and check the `url`, `appId`, `isEvaluationModeEnabled`, and `migrationPercentage`. You can also check in the portal, without Graph Explorer: open **Entra admin center > Authentication methods > Policies**, where **SMS** now appears under **External**. Select it to see your Function's URL and App ID.

![SMS profile page showing enabled status and Azure provider settings](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media16/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media16/_jcr_content/renditions/compressed-original.webp)

Note that a successful `PATCH` also shows up in **Monitoring & health > Audit logs** as **Authentication Methods Policy Update** (filter **Category: PolicyManagement**):

![Audit logs showing two Authentication Methods Policy Update entries with status Success](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media17/_jcr_content/renditions/compressed-original.webp)

![Audit logs showing two Authentication Methods Policy Update entries with status Success](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media17/_jcr_content/renditions/compressed-original.webp)

#### **Step 7.5. Test the change**

Now, sign in as your test user and complete SMS MFA. Then, in the Azure portal, go to your **Function App > Functions > SendOtp > Invocations**, open the latest one, and in **Invocation Details** confirm **Evaluation request completed** with HTTP `200`. This may take a few minutes to populate.

Or, check the logs You should see request_completed with "evaluation":true, "result":"evaluated" , and "httpStatus":200".

Setup created a Log Analytics workspace named <prefix>-epp-logs-<suffix> in your resource group.

In the portal, open the Log Analytics workspace setup created (<prefix>-epp-logs-<suffix>), select **Logs**, and run:

Copy code

```text
AppTraces | where TimeGenerated > ago(1h) | where Message has 'request_completed'
```

Or, optionally, in Cloud Shell you can run:

Copy code

```powershell
$ws = az monitor log-analytics workspace show -g <resource-group> -n <prefix>-epp-logs-<suffix> --query customerId -o tsv
az monitor log-analytics query -w $ws --analytics-query "AppTraces | where TimeGenerated > ago(1h) | where Message has 'request_completed'" -o table
```

Microsoft [documents](https://learn.microsoft.com/en-us/entra/identity/authentication/phone-providers-faq) that authentication method policy changes can take up to about an hour to apply. In Step 8 after you change `isEvaluationModeEnabled` again, you may continue to receive codes from Microsoft until the policy is applied.

#### **Step 7.6. (Optional) Add voice**

If you only need SMS, you can skip to Step 8. Note that Microsoft will stop delivering voice calls as well, though, so double check whether any of your users verify by phone call.

Enabling Voice with Verify works nearly the same way as SMS, with one extra setting. Still in **Graph Explorer**, set the method to **GET** and enter the Voice URL:

Copy code

```text
https://graph.microsoft.com/beta/policies/authenticationMethodsPolicy/authenticationMethodConfigurations/Voice
```

Select **Run query** and *save* the complete response somewhere.

Look at `includeTargets`: each target in the response has a `verificationMode`, and it's likely `voiceApproval`. In `voiceApproval` mode Microsoft places a call that asks the user to press #. A provider can only deliver voice in `voiceOneTimePasscode` mode, where the call reads out the code and the user types it in – we will change this in a moment.

Keep the Voice URL the same, change the method to **PATCH**, and paste this into the **Request body**. Then, paste in the `targetType`, `id`, and `isRegistrationRequired` from your saved GET response you did at the beginning of this step. Use the same Function endpoint URL and Application (client) ID as for SMS:

Copy code

```text
{
  "@odata.type": "#microsoft.graph.voiceAuthenticationMethodConfiguration",
  "state": "enabled",
  "includeTargets": [
    {
      "targetType": "group",
      "id": "all_users",
      "isRegistrationRequired": false,
      "verificationMode": "voiceOneTimePasscode"
    }
  ],
  "telecomProviderSettings": {
    "url": "<Function endpoint URL from Step 3>",
    "appId": "<Application (client) ID from Step 3>",
    "isEvaluationModeEnabled": true,
    "migrationPercentage": 100
  }
}
```

This sample **PATCH** replaces your whole `includeTargets` list. If your saved response has more than one target, include every one and add `"verificationMode": "voiceOneTimePasscode"` to each.

Select **Run query**. You should again see **No Content – 204**.

To test, sign in as your test user and complete MFA by phone call. Then, check the same Invocation details as you did in Step 7.5. If nothing shows up, allow up to an hour for the policy to apply.

##### Step 7.6.1. (Optional) Confirm the Voice change

Set the method back to **GET**, keep the Voice URL, and select **Run query**. In `telecomProviderSettings`, check that `url` and `appId` match your Function endpoint URL and Application (client) ID from Step 3, that `isEvaluationModeEnabled` is `true`, and that `migrationPercentage` is `100`. These should be the same values you used for SMS.

Then, check `includeTargets`. Each target should now show `"verificationMode": "voiceOneTimePasscode"`. The list should contain every target from the response you saved before the **PATCH**.

If any target still says `voiceApproval`, Entra keeps placing those users' calls and never sends them to your Function (even after you switch from Evaluation Mode and properly modify Migration Percentage). Run the **PATCH** again with that target included.

You can also confirm without Graph Explorer. In the Entra admin center, go to **Authentication methods > Policies**. **Voice call** should appear under **External**, next to SMS. Select it to see your Function's URL and App ID, similar to how you checked SMS in Step 7.4.

### **Step 8: Go live for each channel**

If you're seeing what you expect, we are ready to switch things live. Now, `PATCH` the Sms URL again – and the Voice URL if you set it up in Step 7.6 – with the same body but `"isEvaluationModeEnabled": false` and a (small) `migrationPercentage` to start.

Once that's done, sign in as the test user again. This time the code comes from Twilio Verify 🎉. (At a partial percentage, only some sign-ins route through Twilio, so try a few times.)

![Microsoft dialog asks user to verify identity by calling or texting a masked phone number](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media20/_jcr_content/renditions/compressed-original.webp)

![](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media20/_jcr_content/renditions/compressed-original.webp)

Next, you should confirm Twilio delivered the message:

- Azure Function logs: providerName: twilio, providerHttpStatus: 201, result: accepted.
- Verify logs: in the Console, go to Monitor > Logs > Verify. Alternatively, use the Attempts API and find the carrier confirmation message_status: DELIVERED.

If your Function fails (for example, the API key in Key Vault is wrong), Entra sends its own code instead, without telling the user. In our testing, it then stopped calling the Function for up to about 30 minutes. If your test user receives Microsoft's code, check the audit log for `CyotDeliveryFailed`.

Now in Entra, under **Monitoring & health > Sign-in logs**, open the sign-in. Then, go to the **Authentication details** tab:

![Sign-in log Authentication details showing Password and Text message steps with MFA completed](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media21/_jcr_content/renditions/compressed-original.webp)

![Sign-in log Authentication details showing Password and Text message steps with MFA completed](https://www.twilio.com/content/dam/twilio-com/global/en/blog/importer-images/p-s/send-microsoft-entra-id-codes-verify-byot/media21/_jcr_content/renditions/compressed-original.webp)

Sign-in logs in the Entra dashboard can take a while to show up. Entra's sign-in logs show that SMS or voice MFA succeeded but not the provider that delivered it. To confirm, use the Function logs, the Verify logs, or Entra's **Monitoring & health > Audit logs**, filtered to **Service: Azure MFA**. Each send through your Function should have DeliveryMethod as `Cyot`, or `CyotEvaluation` when in evaluation mode. The activity is listed as `CyotDeliverySucceeded` or `CyotDeliveryFailed`.

Once it works, increase `migrationPercentage` in steps until you reach 100 for each channel you set up.

## **How Verify responses map to Entra**

| Verify response | Function returns to Entra |
|---|---|
| `201` with a `sid` and `status: pending` | `200` accepted |
| Fraud Guard block (60410) or Geo Permissions block (60605) | `422` `provider_blocked` |
| `429` | `429` |
| Any other `4xx`, including bad credentials or a service without custom codes enabled | `400` |
| `5xx`, invalid JSON, missing `sid`, or an unrecognized status | `502` |
| The adapter couldn't build the request (bad OTP, phone number, or Service SID) or read its Key Vault credentials | `502` |
| No response within the timeout | `504` |

## **Before you go to production...**

Your test user is now getting MFA codes from your Twilio Verify service. Before you raise `migrationPercentage` for everyone, here are a few things to know:

- Verify logs won’t show verifications as “approved”. This is expected because Entra is checking the code itself and doesn't report the outcome back to Twilio. Attempts will show as "unconverted".
- Check that Verify Fraud Guard and Geo Permissions are configured properly based on your needs.
- What you own. The encryption certificate setup created is valid for 12 months and doesn't renew automatically. See Microsoft's certificate lifecycle notes here.
- The verification message body is fixed to Verify's template. If you'd like to set a custom message, see the section What your users receive from Verify.
- Timeouts: the Function allows Verify 1.5 s by default. You can raise it to 2.5 s with the EPP_PROVIDER_TIMEOUT_MS app setting ( Function App > Settings > Environment variables). A timeout (504) may still mean the code was sent; don't retry blindly.
- WhatsApp: Entra and this integration do not support specifying code delivery via the WhatsApp channel (instead of SMS) on a per-message basis. However, you can still configure Verify to deliver using WhatsApp for specific countries by using Verify’s WhatsApp no-code feature. See more in Verify Channel Selection.

### Updating the integration

From time to time, Twilio may update this adapter and tutorial to add enhancements or to fix issues. The adapter runs inside the Function in your Azure subscription, and it won’t update itself automatically. When we ship a new release in the future, [Microsoft will publish a new package on their releases page](https://github.com/Azure-Samples/ExternalPhoneProvider-AzureFunction-Sample/releases?q=byot&expanded=true).

To upgrade, download the setup script again with the Invoke-WebRequest command from Step 3, then rerun **Step 3** with the new `-SourceRef` and -PackagePath. Select your existing application and type the same resource prefix; don't accept defaults, which create new ones. For the certificate, choose **Keep one existing certificate**. If setup says it can't be reused, choose **Create a new certificate** and wait about 15 minutes before testing.

When you update, you do not need to change your Key Vault secrets. Changes to your Verify Service on the Twilio side (for example, for **Fraud Guard**, **Geo Permissions**, or **templates**), your API key, or app settings such as the timeout do not require a redeploy.

**When Twilio becomes a listed provider.** Twilio plans to join the Microsoft Security Store as a listed provider, using OAuth instead of an API key. Once that's available, you'll be able to switch by running Microsoft's setup.

## **Monitoring**

Once real users depend on this integration, you'll want to know quickly when something breaks. Here's where to look and monitor when in production:

- Azure Function logs (Application Insights). Application Insights records the request the Function handles. See Microsoft's Application Insights guide.
- Entra audit logs. Filter Service: Azure MFA for CyotDeliveryFailed, the signal that Entra fell back to delivering the message itself.
- Trace a send across systems. Each verification you send using this integration will send the Verify tag entra_byot_correlation_id, set to Entra's correlation ID. This will also appear in the Function's logs as x-ms-correlation-id. On the Twilio side, the tag values are visible via Verify Events.
- Verify logs in the Twilio Console. Go to Monitor > Logs > Verify. On the Verifications tab, search by verification ID or phone number. The Blocked Verifications tab lists verifications stopped by Fraud Guard or Geo Permissions, which the Function returns to Entra as 422. See Viewing Verify logs for more.
- Verify Events. Stream Verify activity to a webhook or Amazon Kinesis with Verify Events.

## **Troubleshooting**

If something isn't working, start here. These are the issues we ran into while testing, and the fix we found for each one:

- Entra gets a **400**and Verify returned error 60204? Custom codes aren't enabled on your Verify service.
- Voice calls ask the user to press a key? Turn off DTMF input required on the Verify service.
- Verify returns **401** with error 70051? Check that twilio-api-key-id and twilio-api-key-secret have enabled versions containing your real key SID and secret (Step 4), and that the key has both Verify permissions. (Entra sees 400.)
- The Function returns **502** with **credential_unavailable**? The Key Vault secrets are still the disabled placeholders. Add new versions (Step 4).
- Voice calls still come from Microsoft, and nothing reaches the Function? The Voice policy is still in voiceApproval mode. See Step 7.6 where we show how to PATCH it to voiceOneTimePasscode. Then, allow up to an hour for the change to apply.
- Graph returns "The tenant is only under trial subscriptions and is not allowed to enable voice policy"? Add a paid Microsoft Entra ID or Microsoft 365 license to the tenant.
- Graph returns "New free or trial tenants cannot enable native SMS without valid telecom provider settings or an active telecom extension." Send two PATCH requests to update the SMS policy in step 7.3: first telecomProviderSettings without state, then "state": "enabled" on its own.
- Your test user still gets Microsoft's code? See the warning in Step 8.
- Nothing reaches the Function? Policy changes can take up to an hour. GET the policy to confirm it, and make sure the test user is in includeTargets and has a phone number registered.
- Something else? See Microsoft's Monitor and troubleshoot your own telephony provider.

## **Verified!**

And that's it! Your workforce users now get their MFA codes from your own Twilio Verify service, ahead of Microsoft's February 1, 2027 deadline. Entra still generates and checks every code, and you get Verify's managed senders, delivery, fraud protection, and logs behind each one.

To keep going, here's where to look next:

- Twilio's adapter in Microsoft's sample
- Microsoft External Phone Provider sample and its Add a provider adapter guide
- Set up SMS and voice with your own telecom provider in the Microsoft Entra admin center (Microsoft's CYOT guide)
- Retirement of Microsoft-provided SMS and voice
- Twilio Verify Templates
- Verify custom codes, restricted API keys, and Fraud Guard

---

*Kelley Robinson is a developer evangelist focused on authentication and identity. According to her bank's security questions, her first pet's name was rLp6TpUHD. She can be reached at krobinson [at] twilio.com.*

*Paul Kamp is the Technical Editor-in-Chief at Twilio. He made a fake employee in his real Entra tenant to text himself, successfully. He can be reached at pkamp [at] twilio.com.*

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
