---
title: "Front-End Web Deep Dive: Runtime Config"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/front-end-web-deep-dive-runtime-config/"
author: "Mars Hall"
published: "2026-10-15"
fetched_at: "2026-12-15T05:14:31+00:00"
tags: []
---

# Front-End Web Deep Dive: Runtime Config

_Original: https://www.heroku.com/blog/front-end-web-deep-dive-runtime-config/_

[![Mars Hall](https://secure.gravatar.com/avatar/ccf20b5ceadda1538b8784389be034b10c0b2e39775f9125d390951fa37f13e4?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/mars-hall/)

Posted By [Mars Hall](https://www.heroku.com/blog/author/mars-hall/)

- Last Updated: October 15, 2026

Heroku introduced the [Twelve-Factor App](https://12factor.net) philosophy in 2009 for building modern, scalable, and maintainable cloud-native applications. One of its core tenets is [Config](https://12factor.net/config):

> An app’s
>
> config
>
> is everything that is likely to vary between deploys (staging, production, developer environments, etc).

While this is a solved problem for the server-side, it remains a challenge for the front-end. Most static web apps have configuration, such as environment variables accessed via `process.env`, compiled directly into their build artifacts. Because these values are “baked in” during the build, a full re-build is required just to change an API URL when an app is promoted from staging to production.

Ten years ago, we published [create-react-app-buildpack](https://devcenter.heroku.com/articles/migrating-from-create-react-app-buildpack-to-front-end-web-cnb) to solve this problem on Heroku for apps developed with the `create-react-app` tool. This buildpack performed a lot of magic to inject `REACT_` environment variables into the JavaScript bundle at runtime. Despite its popularity (with over 3.2K stars [on Github](https://github.com/mars/create-react-app-buildpack)), we never succeeded in generalizing the architecture because of the security risks involved in altering the final JavaScript bundle.

We have evolved that approach. Runtime configuration has been brought to the [Front-End Web Cloud Native Buildpack](https://devcenter.heroku.com/articles/deploying-front-end-web) in a way that is standard, secure, and requires zero re-builds. By revisiting Twelve-Factor principles through the lens of modern web standards, we have created a strategy that works for any framework.

## Env as HTML data

With the [Heroku Front-End Web CNB](https://devcenter.heroku.com/articles/deploying-front-end-web), runtime configuration is managed through a web-standard approach: writing environment variables directly into the HTML document as `data-*` attributes. This method avoids the pitfalls of bundle-injections by treating the HTML entry point as the configuration source of truth.

### How it works

To get started, set your runtime configuration of your static web app using the `PUBLIC_WEB_` prefix. For example:

```javascript
PUBLIC_WEB_API_URL=https://api-staging.example.com
```

Then, whenever the included static web server starts-up, whether using

docker run

or Heroku deployment, these variables will be written into the static HTML document

<head>

element as

data-*

attributes.

```html
<html>
<head data-public_web_api_url="https://api-staging.example.com">
  <title>Example</title>
</head>
<body>
  <h1>Example</h1>
</body>
</html>
```

You can even include default values for these attributes in your source document, and they will be overwritten at runtime by values set in the environment.

These attribute values are accessible directly within the JavaScript app via `document.head.dataset`.

```html
<html>
<head data-public_web_api_url="https://api-staging.example.com">

  <title>Example</title>

  <script>
    const response = await fetch(document.head.dataset.public_web_api_url, {
      method: "POST",
      // …
    });
  </script>

</head>
<body>
  <h1>Example</h1>
</body>
</html>
```

Every time the static web server starts, the current `PUBLIC_WEB_` configuration is loaded into the app. This supports instant environment variable changes without rebuilding.

For more about using runtime configuration, see [the Dev Center article](https://devcenter.heroku.com/articles/deploying-front-end-web#using-runtime-configuration).

## Universal compatibility and security

This Env-as-HTML-Data technique is universally compatible. It injects runtime configuration into browser apps as safe, standard, [HTML data-* attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*) without any framework or platform bias. Because the configuration is part of the HTML document itself, there is no conflict with Content-Security-Policy (CSP), Subresource Integrity (SRI), or other browser safeguards.

Adapting a pre-existing app to this new runtime configuration strategy may require refactoring how its environment values are read to avoid capturing them at build-time.

## Crafted from experience

At Heroku, our own front-end engineering team is adopting the Front-End Web Cloud Native Buildpack (CNB) to deliver customer-facing interfaces like [dashboard.heroku.com](https://dashboard.heroku.com). We’d love to hear your feedback and ideas in the Front-end Web Cloud Native Buildpack’s [GitHub issues](https://github.com/heroku/buildpacks-frontend-web/issues).

- Originally Published:  October 15, 2026
- [Cloud Native Buildpacks](https://www.heroku.com/blog/tag/cloud-native-buildpacks/)[Front End](https://www.heroku.com/blog/tag/front-end/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/ccf20b5ceadda1538b8784389be034b10c0b2e39775f9125d390951fa37f13e4?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/mars-hall/)

[Mars Hall](https://www.heroku.com/blog/author/mars-hall/)

Software Engineering Architect at Heroku

Heroku Staff

---

- Improved Static Website Support on Heroku with Front-End Web Cloud Native Buildpack
- Improved Browser Testing on Heroku with Chrome
- Reactive Programming with Salesforce Data

Browse the archives for [Engineering](https://www.heroku.com/blog/category/engineering/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [Engineering](https://www.heroku.com/blog/category/engineering/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
