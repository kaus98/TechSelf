---
title: "Improved Static Website Support on Heroku with Front-End Web Cloud Native Buildpack"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/improved-static-website-support-with-front-end-web-cloud-native-buildpack/"
author: "Mars Hall"
published: "2026-10-14"
fetched_at: "2026-12-15T05:14:38+00:00"
tags: []
---

# Improved Static Website Support on Heroku with Front-End Web Cloud Native Buildpack

_Original: https://www.heroku.com/blog/improved-static-website-support-with-front-end-web-cloud-native-buildpack/_

[![Mars Hall](https://secure.gravatar.com/avatar/ccf20b5ceadda1538b8784389be034b10c0b2e39775f9125d390951fa37f13e4?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/mars-hall/)

Posted By [Mars Hall](https://www.heroku.com/blog/author/mars-hall/)

- Last Updated: October 14, 2026

Recently, we expanded Heroku’s industry-shaping primitives, adding support for client-side browser apps, composed of HTML, CSS, and JavaScript. This built-in support for static web apps joins the existing Heroku Buildpacks: Ruby, Python, Go, Java, Clojure, Scala, Node.js, PHP, and .NET.

With the new Front-End Web Cloud Native Buildpack (CNB), you get a complete static web deployment solution:

- Easy default web hosting of a public/index.html file
- A high-performance static web server
- JavaScript builds powered by Heroku’s Node.js Cloud Native Buildpack
- Build-time web server configuration with project.toml
- Runtime app configuration with env as HTML data.

This is static web hosting the Heroku way, designed to fulfill the needs of front-end developers, with deployment from git and GitHub, twelve-factor app configuration, and collaborative workflow through Heroku Pipelines and Review Apps, all running in Heroku’s trusted, scalable dynos.

## Cloud Native Buildpack (CNB) exclusive

This new Front-End Web support is exclusively available as a [Cloud Native Buildpack](https://devcenter.heroku.com/articles/buildpacks#cloud-native-buildpacks). With the recent support for CNB added for Cedar-generation apps, it is now available for all Heroku customers, and is an open, standardized buildpack system that:

- Builds & runs [OCI](https://opencontainers.org) container images that are interoperable with other cloud providers and support local development, replacing brittle Dockerfiles with the elegance of Buildpacks
- Provides a composable, open architecture, allowing buildpacks to configure each other
- Leads toward higher supply chain trust with SBOMs
- Runs natively on Heroku, with Base image updates via CNB rebase, keeping each container’s OS up-to-date, including patches against security vulnerabilities.

## Purpose-built to deliver websites

Front-End Web Cloud Native Buildpacks on Heroku solves common website requirements, all configured with `project.toml`. In addition to the fundamentals of static web app deployment, additional front-end conveniences include:

- Client-side routing support via Not Found fallback
- Response headers to enforce security and control caching
- Error responses for custom error pages
- Static responses for site redirects, health checks, or any other custom HTTP server responses
- Clean URLs to drop .html extensions from URLs
- HTTP basic authorization to hide site contents before going public
- Static build command to support static site generators.

See the details in the [technical usage reference](https://github.com/heroku/buildpacks-frontend-web/blob/main/buildpacks/static-web-server/README.md#build-time-configuration) of the static web server.

Since the beginning, developers have been finding ways to deploy static websites on Heroku. If you’re one of many who currently run static web apps on Heroku using existing community buildpacks, consider migrating to this new CNB. Checkout the migration guides for [heroku-community/nginx](https://devcenter.heroku.com/articles/migrating-from-the-nginx-buildpack-to-front-end-web-cnb) and [create-react-app-buildpack](https://devcenter.heroku.com/articles/migrating-from-create-react-app-buildpack-to-front-end-web-cnb).

## Try out the new Front-End Web Cloud Native Buildpack

Using a unix-like terminal shell, start in a directory where you’ve created a web page in `public/index.html`, create a `project.toml` containing:

```bash
[_]
schema-version = "0.2"

[[io.buildpacks.group]]
id = "heroku/static-web-server"

[com.heroku.static-web-server]
root = "public"
index = "index.html"
```

Initialize the git repo, and commit these files:

```bash
git init
git commit -a -m "Trying it out"
```

Next, create a Heroku CNB app using [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli), and then deploy with a push:

```bash
heroku apps:create my-web-app --stack cnb
git push heroku
```

Visit the app’s `herokuapp.com` URL in a web browser.

To go further by setting up Node.js build and more, dive into [using the buildpacks](https://devcenter.heroku.com/articles/deploying-front-end-web#using-the-buildpacks).

## A product of our own experience

At Heroku, our own front-end engineering team is adopting the Front-End Web Cloud Native Buildpack (CNB) to deliver customer-facing interfaces like dashboard.heroku.com. We’d love to hear your feedback and ideas in the Front-end Web Cloud Native Buildpack’s [GitHub issues](https://github.com/heroku/buildpacks-frontend-web/issues).

- Originally Published:  October 14, 2026
- [Buildpacks](https://www.heroku.com/blog/tag/buildpacks/)[Cloud Native Buildpacks](https://www.heroku.com/blog/tag/cloud-native-buildpacks/)[Front End](https://www.heroku.com/blog/tag/front-end/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/ccf20b5ceadda1538b8784389be034b10c0b2e39775f9125d390951fa37f13e4?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/mars-hall/)

[Mars Hall](https://www.heroku.com/blog/author/mars-hall/)

Software Engineering Architect at Heroku

Heroku Staff

---

- Front-End Web Deep Dive: Runtime Config
- Improved Browser Testing on Heroku with Chrome
- Reactive Programming with Salesforce Data

Browse the archives for [News](https://www.heroku.com/blog/category/news/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [News](https://www.heroku.com/blog/category/news/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
