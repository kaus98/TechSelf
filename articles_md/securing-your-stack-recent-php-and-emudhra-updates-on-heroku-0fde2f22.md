---
title: "Securing Your Stack: Recent PHP and eMudhra Updates on Heroku"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/securing-your-stack-recent-php-and-emudhra-updates-on-heroku/"
author: "Andy Smith"
published: "2026-10-29"
fetched_at: "2026-12-15T05:14:23+00:00"
tags: []
---

# Securing Your Stack: Recent PHP and eMudhra Updates on Heroku

_Original: https://www.heroku.com/blog/securing-your-stack-recent-php-and-emudhra-updates-on-heroku/_

[![Andy Smith](https://secure.gravatar.com/avatar/9c03905993243f3cd8a1a4db5da721acb238fc9ae0857c5a50b3c598952ad5ce?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/smith-andy/)

Posted By [Andy Smith](https://www.heroku.com/blog/author/smith-andy/)

- Last Updated: October 29, 2026

Keeping up with vulnerabilities and dependency updates takes a lot of engineering teams’ time.

Recently, two critical remote code execution vulnerabilities were disclosed in PHP: [CVE-2026-109618 and CVE-2026-109619](https://thephp.foundation/blog/2026/10/21/todays-php-security-release-and-how-were-strengthening-php-security/). Around the same time, teams were also responding to the [eMudhra private key compromise](https://emudhra.we-have-a-problem.com/), which required updating root certificates across base images and system packages.

Issues that impact both root certificates and language runtimes usually require separate patching workflows. Because Heroku manages your runtime images and base stacks, the update process is much more straightforward for our users. You can deploy the language runtime updates with a standard rebuild and the root certificates patch in Heroku-22, Heroku-24, and Heroku-26 required no action on your part.

### More details on the recent security updates

Two security issues recently prompted updates:

- The PHP Foundation released patches for CVE-2026-109618 and CVE-2026-109619. These two critical vulnerabilities stem from request cleanup and memory handling flaws, affecting PHP versions 5.4 through 8.5.11.
- A private key compromise at eMudhra required operating systems to distrust intermediate certificates, which prompted updates to the system ca-certificates package.
- Root certificate updates also reach runtimes. Libraries that bundle their own certificate authorities, such as Node.js, Go, and Ruby tools like Excon, require corresponding updates for outbound network calls.

## Why managed runtimes matter

On self-managed infrastructure, resolving runtime issues and certificate revocations requires auditing every server, updating base container images, and verifying individual trust stores. Heroku removes this low-level maintenance by managing the stack beneath your code. We have dedicated teams of language maintainers and security experts keeping our customers safe and buildpacks for supported languages up-to-date.

- Dyno containerization and runtime isolation keep applications separate, ensuring non-PHP apps remain secure from PHP-specific vulnerabilities.
- Managed base images (stack) receive system-level patches directly from Heroku, including updates to the ca-certificates package.
- Standard rebuilds apply language runtime updates and base image fixes together through your normal deployment pipeline.

## Action required for PHP apps and CLI users

If you have not already rebuilt your PHP applications, we strongly recommend deploying an update to pick up the patched runtimes: PHP 8.2.35, 8.3.36, 8.4.27, and 8.5.12.

For applications deployed directly to Heroku, trigger a rebuild with an empty commit:

```bash
git commit --allow-empty -m "rebuild app"
git push heroku main
```

If you deploy to Heroku through GitHub, push a new commit to trigger the build.

If you run end-of-life PHP 8.1 on Heroku-22, a backported mitigation is available in release 8.1.34. We recommend planning an upgrade to a fully supported PHP version.

### Updating the Heroku CLI

The Heroku CLI runs locally on developer machines and packages a bundled Node runtime. If you have not updated your CLI recently, update to release v11.12.1 so your local environment receives the patched Node version.

Run the update command in your terminal:

```bash
heroku update stable
```

## Checking your certificate dependencies

Heroku patched the `ca-certificates` system package in our base images, protecting your dynos from the eMudhra compromise with no action required on your part.

Some applications bundle their own root certificates inside specific language runtimes or third-party libraries. If your projects rely on Go packages, Node.js libraries, or Ruby gems like Excon that manage internal certificate stores, inspect those project dependencies directly. Make sure they are updated to versions that remove the compromised intermediate authorities and if changes are required, rebuild and redeploy your app.

## Protecting your applications moving forward

Running a firewall in front of your application adds an extra layer of defense against remote exploits. Several security providers quickly deployed WAF protections to block traffic targeting these PHP vulnerabilities.

For specific release notes and patch details, check the Heroku Changelog for [PHP runtime updates](https://devcenter.heroku.com/changelog-items/3845), [Node.js updates](https://devcenter.heroku.com/changelog-items/3844), and [base image certificate changes](https://devcenter.heroku.com/changelog-items/3842).

If you have questions about your application configurations or need assistance with upgrades, [reach out through Heroku Support](https://www.heroku.com/contact/).

- Originally Published:  October 29, 2026
- [Platform Updates](https://www.heroku.com/blog/tag/platform-updates/)[Security](https://www.heroku.com/blog/tag/security/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/9c03905993243f3cd8a1a4db5da721acb238fc9ae0857c5a50b3c598952ad5ce?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/smith-andy/)

[Andy Smith](https://www.heroku.com/blog/author/smith-andy/)

Growth Marketing Senior Manager at Heroku

Heroku Staff

---

- 6 Lesser-Known Heroku CLI Commands You Probably Aren’t Using
- How To Set Up a Staging Environment on Heroku in 3 Easy Steps
- A 15-Second Health Check for Your Heroku Connect Data Pipeline

Browse the archives for [News](https://www.heroku.com/blog/category/news/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [News](https://www.heroku.com/blog/category/news/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
