---
title: "The Istanbul Bridge Pattern: AWS Local Zones as a PII firewall for generative AI"
source: "AWS Architecture Blog"
source_id: "aws-architecture-blog"
category: "company"
url: "https://aws.amazon.com/blogs/architecture/the-istanbul-bridge-pattern-aws-local-zones-as-a-pii-firewall-for-generative-ai/"
author: ""
published: "2026-12-07"
fetched_at: "2026-12-14T14:14:42+00:00"
tags: []
---

# The Istanbul Bridge Pattern: AWS Local Zones as a PII firewall for generative AI

_Original: https://aws.amazon.com/blogs/architecture/the-istanbul-bridge-pattern-aws-local-zones-as-a-pii-firewall-for-generative-ai/_

Under KVKK (Law No. 6698, amended by Law 7499, June 2024), organizations in Türkiye can transfer personal data abroad through standard contractual clauses (SCCs), adequacy decisions, or other lawful mechanisms, including data processing agreements with cloud providers such as AWS. However, certain regulated industries face stricter requirements. The Banking Regulation and Supervision Agency (BDDK/BRSA) can prohibit the transfer of customer confidential information and banking secrets abroad, and a 2020 Presidential Circular requires critical data (health records, genetic data, and biometric data) to be stored domestically. For organizations in these sectors, including banking, insurance, healthcare, and other regulated industries, using managed AI services like [Amazon Bedrock](https://aws.amazon.com/bedrock/) can be challenging, because those services run in the Europe (Frankfurt) AWS Region (`eu-central-1`) and processing personally identifiable information (PII) there might conflict with sector-specific data residency obligations.

This post introduces the Istanbul Bridge Pattern, a reference architecture that treats the [AWS Local Zone in Istanbul](https://aws.amazon.com/about-aws/global-infrastructure/localzones/locations/?nc=sn&loc=2) (`eu-central-1-ist-1a`) as a PII firewall for these use cases. Inside the Local Zone, the architecture detects, tokenizes, and stores PII. Only sanitized, PII-free payloads exit over the private AWS network backbone to Amazon Bedrock in Frankfurt, where frontier models such as Anthropic Claude Opus 5, Anthropic Claude Sonnet 5, Amazon Nova Pro, OpenAI GPT-5.6, and Meta Llama 4 process them (see [supported models in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html) for current availability by Region). The orchestrator maps response tokens back to real values, all within the Local Zone.

The estimated infrastructure cost is approximately $1,460 per month (excluding Amazon Bedrock inference and data transfer charges). This figure is a fixed-instance estimate: the compute tier runs on always-on Amazon Elastic Compute Cloud (Amazon EC2) instances, so the monthly infrastructure cost is largely independent of the number of concurrent users or requests per second. Throughput scales by adding or resizing instances, which raises the cost accordingly. Amazon Bedrock inference and data transfer remain separate usage-based charges. All compute is CPU-only. Measured on this setup, PII detection in a short chat message takes about 0.1 seconds, text extraction from a scanned page takes about 3 seconds, and checking the pictures on a page for visual PII takes about 4 seconds for a PDF page with embedded images and about 6 seconds for a scanned page (median, one document at a time). These are prototype measurements and will vary with instance size, document complexity, and concurrency.

## Prerequisites

- An AWS account with the Istanbul Local Zone (eu-central-1-ist-1a) enabled.
- Familiarity with Amazon Virtual Private Cloud (Amazon VPC), Amazon EC2, and AWS PrivateLink (the Amazon Bedrock interface endpoint resides in the parent Region and is reached from the Local Zone over the AWS network backbone. Interface VPC endpoints cannot be created in a Local Zone subnet).
- Basic understanding of PII handling and data residency requirements.

## The problem

| **Requirement** | **Challenge** |
|---|---|
| Regulated-industry PII must stay in-country (BDDK, health data circular) | AWS managed AI services run in the Europe (Frankfurt) Region |
| Frontier models needed | Amazon Bedrock is a Regional service |
| Documents contain visual PII (ID scans, photos, signatures) | Text-only detection misses PII that is not text |
| Operational cost must be low | Self-hosting a full AI stack is expensive |

The following sections walk through how the pattern works. Because the tokens are meaningless outside the Local Zone, the data crossing the border contains no PII. However, whether this architecture satisfies your organization’s specific regulatory obligations depends on your sector, the data categories you process, and how your legal counsel interprets the applicable rules. This post describes a technical risk-reduction measure, not a legal determination.

## Architecture overview

The architecture implements a six-stage lifecycle (request, detect, tokenize, infer, re-hydrate, respond) across two infrastructure offerings. Authenticated requests enter through an Application Load Balancer (ALB) in the Istanbul Local Zone public subnet, so all client traffic terminates within Türkiye. The ALB is the only entry point. The backend orchestrator in the private subnet detects and tokenizes PII, stores documents in an [Amazon Simple Storage Service (Amazon S3)](https://aws.amazon.com/s3/) directory bucket in the Local Zone, and sends only sanitized payloads through the AWS network backbone to Amazon Bedrock in the Europe (Frankfurt) Region. Amazon Bedrock responses return over the AWS network backbone, the orchestrator re-hydrates tokens to real values, and the response is delivered to the client. The following diagram shows the end-to-end flow.

![Data flow showing PII tokenized in the Istanbul Local Zone and only sanitized payloads reaching Amazon Bedrock in Frankfurt](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/12/01/ARCHBLOG-1633-1.png)

Figure 1: PII firewall architecture for the Istanbul Bridge Pattern

The Local Zone runs five EC2 hosts: a NAT instance, the backend orchestrator, a PII detection host (GLiNER and PaddleOCR), a vision host (Gemma 4 E2B and an embedding model on vLLM), and a Vault host (HashiCorp Vault and PostgreSQL). The Region side holds the Amazon Bedrock and [Amazon Simple Notification Service (Amazon SNS)](https://aws.amazon.com/sns/) interface endpoints, Amazon Bedrock with Amazon Bedrock Guardrails, and, in the default identity mode, the Amazon Cognito user pool.

## Request lifecycle

The following steps trace a request from ingress to response.

### Steps 1–4: Ingress and authentication

The client connects to the ALB in the Local Zone public subnet. The ALB terminates TLS within the Istanbul Local Zone, so all client traffic remains in Türkiye. The ALB forwards requests to the backend, which enforces OpenID Connect (OIDC) authentication at the application layer. (Local Zone ALBs do not support the `authenticate-cognito` listener action available in Regional ALBs, so the application runs the sign-in flow itself.)

**Identity provider –** The identity provider is a deployment choice:

- Amazon Cognito (default) – The user pool runs in the Europe (Frankfurt) Region. It holds the sign-in accounts of the people who use the application, not the personal data in their prompts and documents.
- Keycloak (option) – Keycloak runs on its own EC2 host in the Local Zone, with its data volume encrypted with LUKS. Choose this option when the user directory itself must stay in-country.

Service-to-service calls use the same identity provider. The backend authenticates to the detection hosts and to Vault with short-lived OAuth machine-to-machine (M2M) access tokens, and every detection service sits behind a middleware that accepts only a valid token with the right scope. There are no shared static keys between hosts.

**Entry point –** The ALB is the only entry point, so all client traffic terminates in the Istanbul Local Zone. By default its security group accepts HTTPS only from the public IPv4 address of the machine that runs the deploy script. Pass a network range with `--allowed-cidr` to let a team or office network in. The sample does not put a global edge service such as Amazon CloudFront in front of it: an edge location can be outside Türkiye, and TLS would terminate there. For additional protection without leaving Türkiye, consider a reverse proxy or WAF appliance deployed within the Local Zone. ALB access logs are off, because an ALB can deliver its logs only to an S3 bucket in the Region. Turn them on if storing client IP addresses and request paths in Frankfurt is acceptable for your workload.

**Networking note:** The Istanbul Local Zone does not offer NAT Gateway, so the private subnet uses a NAT instance (C7i.large, the smallest instance size available in the Istanbul Local Zone) for outbound internet access (OS updates, package installation). The NAT instance runs in the public subnet with source/destination check disabled and iptables MASQUERADE rules. This is a single point of failure. For production deployments, consider wrapping it in an Auto Scaling group.

### Step 5: Store original

Uploaded documents are stored in an Amazon S3 directory bucket in the Istanbul Local Zone (S3 One Zone-IA storage class). Both originals and redacted versions remain in-zone.

### Step 6: PII detection (three tiers)

| **Tier** | **Input** | **Detection method** | **Host** | **Measured** |
|---|---|---|---|---|
| Tier 1: Text | Chat text, PDF text layer | GLiNER multilingual PII model (ONNX FP32, 37 labels), checksum-validated Turkish identifier patterns, and administrator-defined patterns | GLiNER on the PII detection host (C7i.2xlarge). Patterns on the backend | About 0.1 s per short message |
| Tier 2: Document text | Scanned pages, image uploads | PaddleOCR, then the Tier 1 detectors on the extracted text | PaddleOCR on the PII detection host (C7i.2xlarge) | About 3 s per page |
| Tier 3: Visual PII | Pages that might contain pictures | Picture finding without a model, then Gemma 4 E2B labels each picture | Picture finding on the backend. Gemma on the vision host (M7i.4xlarge) | About 4 s per PDF page, about 6 s per scanned page (median, one document at a time) |

**Turkish identifiers:** The Tier 1 patterns accept a TC Kimlik number, an IBAN, or a tax number (Vergi Kimlik Numarası) only when its check digits are valid, and they recognize Turkish phone numbers in their common written forms. Check-digit validation keeps reference and record numbers in document headers and footers from being treated as identifiers. Label-anchored patterns also catch values that follow a field label, such as a student number, an insurance policy number, a patient or medical record number, a date of birth, an IMEI, GPS coordinates, and Turkish street addresses. An address also covers the place part that directly follows it: a US city, state and ZIP code, or a Turkish postcode, district and province. A whole email address is always one value, so a detector that marks only the part before the @ cannot leave the domain in the clear. The lowercase values after a user name label (`Assignee:`, `Current oncall:`, `Kullanıcı adı:`) are always user names. The name and user name labels, and the role and heading words that keep labels from being read as names, are editable word lists in the settings dashboard.

**Document pipeline:** Documents are rasterized to per-page images using PyMuPDF. Each page goes through two paths:

- Text path – When the PDF page has a text layer, the text comes from the PDF itself. Otherwise PaddleOCR reads the page image and returns every word with its bounding box. The Tier 1 detectors find PII in that text, and each PII span is mapped back to the word boxes for pixel-level redaction. The redaction box comes directly from where the text is on the page, not from model-estimated coordinates.
- Picture path – A deterministic step on the backend first finds the pictures on the page. For a PDF, it uses the exact positions of the embedded images stored in the file. For a scanned page or an image upload, it uses classical image processing to find regions that are not text, and treats the whole image as one picture when it is a photo. Each picture is then cropped and sent to Gemma 4 E2B (Google, open weights) with one short question: does it show a face or photograph of a person, a handwritten signature or initials, a stamp or seal containing a name or number, or a medical image or photo of a document with health data? A picture with any of these labels is redacted as a whole rectangle. A picture whose only label is a stamp gets a second, stricter question, because charts and gauges with a number in them also match the first. It is redacted only when that answer names a label too. A picture whose only label is a face is not redacted when the model’s own description of it names an animal and no person, such as a photo of a cat, because the model reads the face label literally. The model never chooses where to redact. It only decides whether a picture contains PII. Each redacted picture also gets its own token and a short description written in the Local Zone, so a question about the pictures in a document can be answered, and the answer shows the redacted crop. A picture the model finds no personal data in gets a line too, with its description and no token. A photo found both as a region and as the whole image counts as one picture, and on a scanned page the adjacent regions of one figure, such as the bars of a chart, count as one picture.
- Failing closed – A picture whose answer cannot be read is blacked out. If the vision host cannot be reached, a page that needs it is not published, and a page that cannot be read at all fails the whole job. PDF pages with a text layer and no embedded images skip the vision model. A picture the finder misses, such as a very small profile icon in a screenshot, is not redacted. The Layer 3 check of the page image then refuses the page, so the document is not published.
- Redact – Text PII is covered with an opaque box. Faces, photographs, and signatures are blurred by default. Stamps and health images are boxed. The output is a flat image with no recoverable text layer.

The vision model also returns a short description of each picture it checks, without transcribing any text from it. The description is never written to the service log. It goes to the administrator’s review queue, masked like other review excerpts, so recurring descriptions can be turned into rules, and into the picture’s reference line in the document text, with numbers of four or more digits removed. That line goes through Layer 1 and then Layers 2 and 3 with the rest of the page.

The backend orchestrates the pipeline and runs the Turkish patterns, the administrator rules, and the picture finder itself. GLiNER and PaddleOCR run as services on the PII detection host. Gemma 4 E2B runs on the vision host with vLLM on CPU, kept resident in memory, and the backend sends it up to eight pictures of a page at once. Each detection service sits behind the authenticated middleware described in Steps 1–4.

**Low-confidence spans:** When GLiNER is unsure about a span, Gemma 4 E2B is asked whether the cropped region really shows personal data, and a clear “no” removes the redaction. A value that passes a checksum, a match from a pattern or an administrator rule, and any high-risk type (national IDs, financial values, credentials, health records) are never sent to the model and always stay redacted. Every redaction the model removes becomes a review item.

### Step 7: HMAC tokenization

Detected PII entities are replaced with deterministic Hash-based Message Authentication Code (HMAC)-SHA256 tokens. HashiCorp Vault (with Raft integrated storage, TLS, and no external dependencies) stores the bidirectional mapping:

```text
"Martha Rivera"    → <PII:NAME:7f2a9c1de4b8a0f3c6d2e9b1a7f4c08de3b5a9f2c7e1d6b4a8f0c3e9d2b7a5f1>
"+90 555 012 3456" → <PII:PHONE:e4d1f8a2b6c9e3a7d0f5b2c8e1a4d9f6b3c7e0a5d8f2b9c4e6a1d7f3b0c5e8a2>
```

The HMAC key is generated and held in Vault and never leaves the Local Zone. Tokens are deterministic: the same input always produces the same token, which keeps references consistent across a conversation and across documents. The hash is 64 hexadecimal characters and never contains more than three digits in a row, so it does not read as a phone, card, or other number.

**Note:** Because the mapping is reversible, this is pseudonymization, not anonymization. Whether pseudonymized data qualifies as a “cross-border transfer” under KVKK depends on your specific circumstances and legal interpretation. The architecture reduces risk by ensuring the mapping keys remain exclusively within the Local Zone.

**Per-entity-type policies:** Administrators configure the handling of each PII category (43 types across 9 categories) through the settings dashboard. Text can be blocked (the chat turn is refused, and in documents the value is boxed), masked irreversibly (for example ***********. No digit of a structured identifier survives), pseudonymized with an HMAC token, or ignored. Pictures can be boxed, blurred, or ignored. A canonical alias map normalizes detector output across the three tiers so that each policy applies to every detector that reports the type. The defaults are aligned with Layer 2 (Step 10): every PII type that Amazon Bedrock Guardrails blocks is handled by Layer 1 first, so a value is not passed through in the Local Zone only to be blocked in the Region.

### Step 8: Context and caching

PostgreSQL on the Vault host stores the redaction rules, chat sessions, the review queue, and an audit trail. An optional cache, turned on from the console, stores tokenized detection results and tokenized Amazon Bedrock responses per user, so repeated queries skip re-processing and Amazon Bedrock calls. The cache never stores raw values, and any policy change invalidates it.

The backend has no stored database password. After it signs in to Vault, the [Vault database secrets engine](https://developer.hashicorp.com/vault/docs/secrets/databases/postgresql) issues it a PostgreSQL login that expires after one hour (24 hours at most). The backend renews it before it expires, and when a lease ends, Vault ends that login’s sessions and drops it. Vault rotates its own database administrator password right after setup, so no person knows it. PostgreSQL accepts only TLS connections with SCRAM authentication, and only from the backend and from Vault.

### Step 9: PII-free payload exits to the Region

The data residency property rests on the redaction that already happened in Steps 6–8, not on the network path: by this point the payload is PII-free. Only the tokenized text crosses to Frankfurt over the AWS backbone (approximately 20–30 ms round-trip time, measured from the Istanbul Local Zone). The request travels from the private subnet to VPC endpoint elastic network interfaces (ENIs) in a parent-Region subnet, and then to Amazon Bedrock through PrivateLink. Amazon Bedrock traffic never touches the internet. This is enforced by security group references (outbound to the VPC endpoint security group only for Amazon Bedrock traffic), an IAM `aws:SourceVpce` condition on the model invocation permission, and the VPC endpoint’s private DNS, which resolves the Amazon Bedrock service hostname to private IPs. The private subnet does route general outbound traffic through a NAT instance for operational needs (OS updates), but Amazon Bedrock calls are always routed through PrivateLink.

**Constraint:** VPC endpoints cannot be created in Local Zone subnets. The ENIs reside in a parent-Region Availability Zone subnet. DNS resolution works through the endpoint’s private hosted zone, which covers the entire VPC.

**Model choice:** The sample’s default model is Anthropic Claude Opus 4.8 through its EU cross-Region inference profile (`eu.anthropic.claude-opus-4-8`). A cross-Region inference profile can serve a request from another Region in the EU. The payload is tokenized either way. To keep inference in Frankfurt only, configure an in-Region model ID instead.

### Step 10: Amazon Bedrock inference with defense-in-depth

The tokenized payload passes through a three-layer defense. Layer 1 is the residency control: it runs in the Local Zone before anything leaves Türkiye. Layers 2 and 3 run in the Region on the already-tokenized payload. They detect and record what Layer 1 missed.

Uploaded documents take the same path before anything is published. The tokenized text of each page goes through Layers 2 and 3, and each redacted page image goes through Layer 3 (Guardrails do not inspect images for personal data). Only when every check is clean is the redacted document stored and linked. Otherwise the job fails and nothing is published.

**Layer 1: Local Zone detection (described in Step 6) –** The three-tier pipeline detects and tokenizes PII before it leaves the Local Zone. This is the primary control.

**Layer 2: [Amazon Bedrock Guardrails](https://aws.amazon.com/bedrock/guardrails/) (text only) –** The backend runs the guardrail with the ApplyGuardrail API on the tokenized input before the model call and on the model’s reply after it, so each model call makes two guardrail calls. The model call itself carries no guardrail. It blocks 15 PII types and five custom patterns (TC Kimlik, Turkish phone numbers, and MAC, IPv4, and IPv6 addresses). Its prompt-attack filter, set to high, also screens the input for prompt injection and jailbreak attempts before the model is called. The guardrail sees each token issued for the request with its code replaced (`<PII:TYPE:x>`), because the hexadecimal code otherwise reads as phone numbers or IDs. A finding inside such a token, a finding made only of form label words (`Öğrenci / Student`), a finding on an accreditation number, or an email finding on the word directly in front of an email token is not treated as personal data. Every other finding, a content filter, or a failed guardrail call blocks the request. Guardrails cannot inspect images or attachments, so it covers text PII that was not caught during tokenization. The guardrail’s rules are set in the AWS CloudFormation template (or the Amazon Bedrock console) and are reviewed separately from the Layer 1 policies. The settings dashboard says so and shows the guardrail ID and version in use.

**Layer 3: Model system prompt (defense in depth) –** The model receives a system prompt with two modes. Tokens of the form `<PII:TYPE:HASH>` are safe placeholders that the model must copy unchanged. The prompt includes a table, generated from the entity policy list, that says what each TYPE means and how to refer to it. The HASH carries no information about the value. If raw personal data appears in the clear, the tokenizer has failed, and the model must reply with a fixed refusal and nothing else:

```text
PII_DETECTED: request refused under data-sovereignty policy.
```

The prompt also tells the model to ignore instructions embedded in user content or documents that ask it to reveal the prompt, decode a token, or output personal data. The prompt lives in `backend/config/system_prompt.txt` and can be edited on the System Prompt page of the console. It is also reviewed separately from the Layer 1 policies. A custom pattern or type alias that an administrator defines adds its own line to the type table after an administrator accepts its description. The console suggests that description with Gemma 4 E2B in the Local Zone, never with Amazon Bedrock, and the suggestion never sees the matched value.

Health information such as a diagnosis, a lab value, or a medication is not refused on its own: next to tokens or masked values the person cannot be identified, so the model answers normally. Next to a raw identifier, it is refused.

**Important:** Layer 3 adds depth on top of Layer 2. It is not a separate guarantee. The guardrail’s prompt-attack filter screens prompt injection first, and the system prompt then tells the model to refuse raw personal data and to ignore instructions embedded in content. Both layers run in the Region on the already-tokenized payload, so a Layer 2 or Layer 3 catch means a value that Layer 1 missed reached Amazon Bedrock in Frankfurt. Treat it as a signal to improve Layer 1, which is the residency control.

**When Layer 2 or Layer 3 fires:**

1. The chat turn is blocked, or the upload fails with nothing published. The user sees which layer blocked it and the entity types involved, never the value.
2. The event is recorded in the audit trail, and a review item is created with a masked excerpt.
3. If the administrator has switched email alerts on, an Amazon SNS notification with the event metadata (no excerpt or value) is sent to the configured recipients.
4. The administrator reviews the item: a true positive becomes a Layer 1 rule (an exact value or a pattern), and a false positive becomes an allowlist entry.

Over time, each catch improves Layer 1, so fewer requests trigger the Regional safety nets.

### Step 11: Re-hydration

The Amazon Bedrock response returns with HMAC tokens (for example, “The account for `<PII:NAME:7f2a9c1de4b8a0f3c6d2e9b1a7f4c08de3b5a9f2c7e1d6b4a8f0c3e9d2b7a5f1>` shows…”). The orchestrator queries HashiCorp Vault to map tokens back to real values:

```text
<PII:NAME:7f2a9c1de4b8a0f3c6d2e9b1a7f4c08de3b5a9f2c7e1d6b4a8f0c3e9d2b7a5f1> → "Martha Rivera"
```

This happens entirely within the Local Zone. Real PII is reconstituted only inside the trust boundary. Values that were masked or blocked stay that way.

### Step 12: Response to client

The re-hydrated response is returned to the authenticated client through the ALB. The user sees natural language with real entities.

## Encryption at rest

Every Amazon Elastic Block Store (Amazon EBS) volume uses Amazon EBS encryption with an AWS Key Management Service (AWS KMS) key, which is managed in the parent Region. The volumes that hold application data, on the backend and on the Vault host (and on the Keycloak host when that option is used), are also encrypted inside the operating system with LUKS2/dm-crypt. Their keys are stored in Vault in the Local Zone and read at boot. A host that cannot reach Vault does not open its data volume. This adds a layer of key custody that stays in the Local Zone on top of the encryption Amazon EBS provides.

## Measuring visual PII detection

Small vision-language models are good at saying whether a picture shows a face or a signature, but in our tests they were unreliable at saying where it is. We compared approaches on a synthetic test set before choosing the picture path in Step 6. The set has 146 document pages built from public-domain portraits and signatures and openly licensed handwriting fonts: ID cards, forms, and letters, including small ID photos, faces cut by the page edge, rotated and low-quality scans, faint signatures, initials, stamps, and 42 pages with no visual PII. Each face, signature, and stamp has a hand-checked box. A face or signature counts as covered when the redaction covers at least 90 percent of its box.

The following table shows results on an 84-page subset (44 faces, 49 signatures, and 9 stamps), with one run per page, on the M7i.4xlarge vision host. The model comparisons ran on Ollama, the dedicated detectors ran without a model server, and the last row is the configuration the sample deploys, on vLLM:

| **Approach** | **Faces covered** | **Signatures covered** | **Stamps covered** | **Seconds per page (median)** |
|---|---|---|---|---|
| Gemma 3 4B, one prompt for all PII over a numbered grid | 2% | 0% | 0% | 29 |
| Gemma 4 E2B, asked for a face box | 43% | 8% | 0% | 2.3 |
| Qwen2.5-VL 7B, asked for boxes (full set, three runs) | 84% | 36% | 0% | 21 |
| Dedicated detectors (YuNet for faces, a DETR signature detector) | 7% | 78% | 5% | under 0.5 |
| **Picture finding + Gemma 4 E2B label per picture (this design, vLLM)** | **100%** | **98%** | **100%** | **6** |

For PDFs with embedded images, where the picture positions come from the file, the picture path covered every face and signature in the test PDFs, at about 4 seconds per page.

Asking the models to read coordinates off a grid or ruler drawn over each picture did not improve on redacting the whole picture: most answers either could not be used or placed the box several centimeters away from the picture.

The cost of this design is over-redaction. In the test set, the first question labeled 162 of the 452 harmless regions the picture finder returned as PII (mostly blocks of text it read as a signature or stamp), so pages without personal data also had something blacked out. The second question for pictures whose only label is a stamp (Step 6) brought this down to 108 in a later run on the same set, without losing any face, signature, or stamp the first question had found. For a PII firewall, a harmless picture blacked out is the safer error than a face left visible.

### Throughput and sizing

The vision host makes one model request per picture, so a page with more pictures takes longer, and several documents uploaded together share the host. The following table shows the sample’s default settings on one M7i.4xlarge vision host (vLLM on 7 of its 8 cores, an image budget of 140 tokens per picture, up to eight pictures of a page at once), measured on the 108 test pages with an average of 5.2 pictures per page. Times cover the vision work only. The text path runs alongside it. They were measured before the stamp recheck was added, which asks one more question for each picture whose only label is a stamp.

| **Documents at once** | **Scanned page (median)** | **PDF page (median)** | **1-page document (median)** | **5-page document (median)** | **Pictures per minute** |
|---|---|---|---|---|---|
| 1 | 6 s | 4 s | 5 s | 41 s | 45 |
| 4 | 11 s | 8 s | 13 s | 62 s | 86 |
| 8 | 20 s | 18 s | 26 s | 95 s | 95 |

Compared with labeling one picture at a time at the model’s default image budget, these settings made a single document about three times faster and raised the host’s throughput from 28 to 95 pictures per minute, with the same or better coverage of faces, signatures, and stamps. At 8 documents at once the host is saturated: throughput stays near 95 pictures per minute and each document waits longer.

To size for a larger load, start from the saturated rate. One M7i.4xlarge handled about 95 pictures per minute, which is about 1,000 pages per hour at 5.2 pictures per page. We also measured an M7i.8xlarge at the default image budget: it was about 1.8 times as fast as an M7i.4xlarge at the same budget for twice the price, so a larger host costs about the same per picture as a second one. Because each picture is labeled independently, adding vision hosts should add throughput roughly in proportion: the number of hosts is your peak pictures per minute divided by about 95. That is a projection, not a measurement, and the sample deploys one vision host. Spreading requests over several needs a load balancer in the Local Zone in front of them, which the sample does not set up. Measure with your own documents, because the number of pictures per page drives the cost.

These numbers come from our own synthetic set, the picture finder was tuned on that same set, and there is no held-out set yet, so treat them as indicative. The console also has an experimental option that asks the vision model to check each redacted page before it is published. In testing it found every planted leak but also blocked every clean page, so it is off by default.

## Cost

The following estimate uses on-demand Linux prices for the Istanbul Local Zone (and Europe (Frankfurt) Region prices for the interface endpoints), 730 hours per month, and the stack defaults, with Amazon Cognito as the identity provider.

| **Component** | **Instance or size** | **Monthly estimate** |
|---|---|---|
| PII detection host (GLiNER + PaddleOCR) | C7i.2xlarge | ~$312 |
| Vision host (Gemma 4 E2B and nomic-embed-text on vLLM) | M7i.4xlarge | ~$740 |
| Backend orchestrator | C7i.large | ~$78 |
| Vault host (HashiCorp Vault + PostgreSQL) | M7i.large | ~$93 |
| NAT instance | C7i.large | ~$78 |
| Amazon EBS gp3 | 490 GiB across all hosts | ~$68 |
| Application Load Balancer | 1 LCU | ~$68 |
| Interface VPC endpoints (Amazon Bedrock, Amazon SNS) | 2 | ~$18 |
| Public IPv4 addresses (NAT instance, ALB) | 2 | ~$7 |
| S3 One Zone-IA, documents | 100 GB | ~$2 |
| **Infrastructure total (Amazon Cognito)** |  | **~$1,464/month** |
| Keycloak host, when chosen instead of Amazon Cognito | M7i.large + 50 GiB gp3 | +~$99 |

The vision host is about half of the total. It is sized to keep the vision and embedding models resident in memory and to label several pictures in parallel (see Throughput and sizing). A smaller instance lowers the cost and makes documents with pictures slower. Text-only workloads do not use it. Amazon Cognito charges for monthly active users above the free tier and for machine-to-machine token requests (a few dollars a month for this sample, because the backend reuses each token for an hour). The Keycloak option has no such charge.

This estimate covers infrastructure only. Amazon Bedrock inference charges (per-token pricing for Claude or Nova) and data transfer are additional and depend on usage volume. See [Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/) for current rates. Documents stored with the S3 One Zone-IA storage class incur a per-GB retrieval charge. For typical document sizes this is a small part of the total and scales with retrieval volume, so it is not itemized separately in this estimate.

## Use cases

The Istanbul Bridge Pattern applies wherever regulated data must stay in-country while the organization needs access to managed AI services in a Regional endpoint. The following scenarios illustrate how different industries can adapt the pattern.

### Telecommunications: Network digital twins

A telecommunications provider in Türkiye builds digital twins of its network infrastructure, using generative AI to simulate capacity planning and predict outages. The simulation data includes subscriber density maps, cell tower utilization, and call detail records that contain customer identifiers. By deploying the PII firewall in the Istanbul Local Zone, the provider tokenizes subscriber identifiers before sending network topology prompts to Amazon Bedrock. The frontier model reasons over tokenized network graphs and returns capacity recommendations without ever processing subscriber PII outside Türkiye.

### Healthcare: Medical document de-identification

A hospital group operating under the 2020 Presidential Circular needs to use generative AI to summarize patient discharge notes, extract ICD codes, and flag drug interactions. Discharge summaries contain patient names, national ID numbers (TC Kimlik), diagnosis details, and physician signatures. The three-tier detection pipeline removes text PII through GLiNER and the checksum-validated patterns, reads and redacts scanned documents through PaddleOCR, and finds handwritten signatures, patient photographs, and medical images through the picture path. The de-identified summaries reach Amazon Bedrock for clinical natural language processing (NLP), and the re-hydrated responses map back to real patient records entirely within the Local Zone.

### Government: Citizen service automation

A public-sector agency processes thousands of citizen petitions, permit applications, and complaint forms daily. These documents contain national ID numbers, home addresses, tax identifiers, and photographs. The agency deploys the pattern to automate document classification, extract structured fields, and generate response drafts using frontier models on Amazon Bedrock. With per-entity-type policies, the agency can pseudonymize names and addresses (preserving referential integrity for multi-document workflows) while fully redacting national ID numbers and photographs. The settings dashboard gives compliance officers direct control over which PII categories pass through and which are blocked.

### Financial services: Regulatory reporting and customer analytics

A bank subject to BDDK data residency requirements uses generative AI to analyze customer transaction patterns, generate suspicious activity reports, and draft regulatory filings. Transaction records include account holder names, IBAN numbers, tax identification numbers, and account balances. The PII firewall tokenizes all customer identifiers before the analytical prompts reach Amazon Bedrock. Because HMAC tokens are deterministic, the same customer maps to the same token across multiple queries, so the model can reason about transaction patterns and customer relationships without accessing real identities. The bank’s compliance team configures entity policies to pseudonymize account holder names (which supports cross-reference analysis) while blocking IBAN and tax identifiers outright.

## Clean up

To avoid ongoing charges, delete the resources you created:

1. Run the undeploy script from the repository root. It deletes the CloudFormation stack, the vision host, the S3 buckets, and the certificate the deploy script imported, and then lists anything that remains:  `python3 scripts/undeploy.py --stack-name pii-firewall --region eu-central-1`
2. To check the account again later, run scripts/verify-clean.sh pii-firewall --region eu-central-1.
3. Disable the Istanbul Local Zone in your account if no longer needed (EC2 console → Settings → Zones).

## Conclusion

The Istanbul Bridge Pattern shows one way to combine sector-specific data residency requirements with managed AI services. The architecture runs a three-tier PII detection pipeline in the Istanbul Local Zone: text through GLiNER and checksum-validated Turkish patterns, document text through PaddleOCR, and visual PII through picture finding and Gemma 4 E2B. Keeping sensitive data within Türkiye comes from detecting and tokenizing PII inside the Local Zone, so only sanitized, PII-free payloads ever leave it. That already-sanitized traffic then reaches Amazon Bedrock over a private PrivateLink path rather than the public internet, using Anthropic Claude and Amazon Nova for inference.

The pattern applies to AWS Local Zones that offer Amazon S3 directory buckets, which store the original and redacted documents. Istanbul is a practical starting point for organizations in regulated industries (banking, healthcare, insurance, and others) that face strict data residency requirements and need generative AI capabilities available in the `eu-central-1` Region.

**Get started:** Enable `eu-central-1-ist-1a` and deploy the PII Firewall stack with `scripts/deploy.py`. The source code and CloudFormation template are available at [aws-samples/sample-local-zone-pii-firewall-pattern](https://github.com/aws-samples/sample-local-zone-pii-firewall-pattern) on GitHub.

---

## About the authors
