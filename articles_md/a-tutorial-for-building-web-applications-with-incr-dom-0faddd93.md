---
title: "A tutorial for building web applications with Incr_dom"
source: "Jane Street Tech Blog"
source_id: "jane-street-tech"
category: "company"
url: "https://blog.janestreet.com/a-tutorial-for-building-web-applications-with-incrdom/"
author: ""
published: "2019-01-15"
fetched_at: "2026-12-16T20:39:28+00:00"
tags: []
---

# A tutorial for building web applications with Incr_dom

_Original: https://blog.janestreet.com/a-tutorial-for-building-web-applications-with-incrdom/_

At Jane Street, our web UIs are built on top of an in-house framework called [Incr_dom](https://github.com/janestreet/incr_dom), modeled in part on [React’s virtual DOM](https://reactjs.org/docs/faq-internals.html). Rendering different views efficiently in response to changes made to a shared model is a quintessentially incremental computation—so it should be no surprise that Incr_dom is built on top of [Incremental](https://blog.janestreet.com/introducing-incremental/).

To date, the documentation for Incr_dom has been limited to a few [blog](https://blog.janestreet.com/self-adjusting-dom/) [posts](https://blog.janestreet.com/what-the-interns-have-wrought-2018/), a [talk](https://www.janestreet.com/tech-talks/intro-to-incr-dom/) and the [API docs](https://ocaml.org/p/incr_dom/v0.15.0/doc/Incr_dom/index.html). If you’ve wanted to build an app with it, you’ve pretty much been on your own.

But we’re happy to announce that we’ve just released a couple of [example-driven tutorials](https://github.com/janestreet/incr_dom/blob/master/example/README.org) that walk through the basics of building an Incr_dom app via a teardown of sample applications. You’ll learn how to quickly get started with the framework and how to take advantage of some of its more sophisticated features.

You can find the tutorials on Github here: [https://github.com/janestreet/incr_dom/blob/master/example/README.org](https://github.com/janestreet/incr_dom/blob/master/example/README.org).
