---
title: "Securing Heroku CLI Credentials with System Keychain Storage"
article: "securing-heroku-cli-credentials-with-system-keychain-storage-5bd248b5.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/securing-heroku-cli-credentials-with-system-keychain-storage/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:12:33+00:00"
---

# Summary: Securing Heroku CLI Credentials with System Keychain Storage

## Summary
Beginning with Heroku CLI version 11.8.0, authentication credentials are now stored in the system keychain by default, improving security by leveraging OS-native storage. The CLI maintains backward compatibility by using a four-tier lookup system, with the keychain taking precedence over `.netrc` files. This change means that subsequent `heroku login` commands will automatically use keychain storage, ensuring seamless operation for developers without requiring configuration changes.

## Key points
- Default credential storage is now the system keychain starting in CLI v11.8.0.
- The credential manager supports native storage on macOS (Keychain Access), Linux (Secret Service API via secret-tool), and Windows (PasswordVault API).
- A four-tier lookup precedence is enforced: `HEROKU_API_KEY` > `HEROKU_NETRC_WRITE` > System Keychain > `.netrc` file.
- The `HEROKU_NETRC_WRITE=true` environment variable can force storage/lookup in the `.netrc` file.
- A new Git credential helper ensures that workflows like `git push heroku main` remain unchanged.
- For CI/CD, existing automation works as expected because environment variables maintain top precedence.
- Linux users may need to install the `secret-tool` package for full Secret Service integration.

## Why it matters
Software engineers and data practitioners should care because this upgrade provides a more secure, native way to manage Heroku credentials without disrupting existing workflows, especially for Git integration and CI/CD pipelines.
