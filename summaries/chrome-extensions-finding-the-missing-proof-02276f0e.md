---
title: "Chrome extensions: Finding the missing proof"
article: "chrome-extensions-finding-the-missing-proof-02276f0e.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/chrome-extensions-finding-the-missing-proof/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:03:26+00:00"
---

# Summary: Chrome extensions: Finding the missing proof

## Summary
The article details the process of hosting and installing custom Chrome extensions from an internal web server, specifically addressing the cryptic `CRX_REQUIRED_PROOF_MISSING` error encountered on Linux. The solution involves generating a CRX file, configuring a web server with SSL, and correctly setting up manifest and update XML files to allow Chrome to trust and load the extension. The outcome is a fully functional internal extension deployment, even when bypassing the Chrome Web Store.

## Key points
- **Error Encountered:** `CRX_REQUIRED_PROOF_MISSING` when installing extensions from an internal server on Linux.
- **Packaging:** Extensions can be packed using `$ chrome --pack-extension=<extension directory>` to generate a `.crx` and `.pem` file.
- **Linux Requirement:** The `--pack-extension` command often requires an X display, which can be bypassed using `Xvfb`.
- **Web Server Setup:** Requires an SSL-configured web server (e.g., nginx) listening on port 443.
- **MIME Types:** Must correctly map `application/x-chrome-extension` to `crx`.
- **SSL Certificates:** Requires a CA certificate (`ca.conf`) and a server certificate (`server.conf`) with a `subjectAltName` attribute.
- **Update Manifest:** An XML file (`gupdate`) pointing to the CRX file is needed, and the `manifest.json` must include the `"update_url"` pointing to this XML.
- **Policies:** `ExtensionInstallSources` must be configured with both the extension URL and the referrer URL for successful installation.

## Why it matters
Software engineers and data practitioners deploying internal tools should care because this guides them through the complex steps of self-hosting Chrome extensions, resolving common installation errors, and ensuring proper update mechanisms function correctly.
