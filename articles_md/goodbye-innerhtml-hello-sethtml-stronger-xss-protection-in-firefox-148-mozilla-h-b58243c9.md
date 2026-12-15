---
title: "Goodbye innerHTML, Hello setHTML: Stronger XSS Protection in Firefox 148 – Mozilla Hacks - the Web developer blog"
source: "Mozilla Hacks"
source_id: "mozilla-hacks"
category: "company"
url: "https://hacks.mozilla.org/2026/02/goodbye-innerhtml-hello-sethtml-stronger-xss-protection-in-firefox-148/"
author: ""
published: "2026-02-24"
fetched_at: "2026-12-15T05:14:23+00:00"
tags: []
---

# Goodbye innerHTML, Hello setHTML: Stronger XSS Protection in Firefox 148 – Mozilla Hacks - the Web developer blog

_Original: https://hacks.mozilla.org/2026/02/goodbye-innerhtml-hello-sethtml-stronger-xss-protection-in-firefox-148/_

[Cross-site scripting (XSS)](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS) remains one of the most prevalent vulnerabilities on the web. The new standardized [Sanitizer API](https://wicg.github.io/sanitizer-api/) provides a straightforward way for web developers to sanitize untrusted HTML before inserting it into the [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model). Firefox 148 is the first browser to ship this standardized security enhancing API, advancing a safer web for everyone. We expect other browsers to follow soon.

An XSS vulnerability arises when a website inadvertently lets attackers inject arbitrary HTML or JavaScript through user-generated content. With this attack, an attacker could monitor and manipulate user interactions and continually steal user data for as long as the vulnerability remains exploitable. XSS has a long history of being notoriously difficult to prevent and has ranked among [the top three web vulnerabilities](https://nvd.nist.gov/general/visualizations/vulnerability-visualizations/cwe-over-time) (CWE-79) for nearly a decade.

[![](https://hacks.mozilla.org/wp-content/uploads/2026/02/sanitizer-diagram-optimized-2.svg)](https://hacks.mozilla.org/wp-content/uploads/2026/02/sanitizer-diagram-optimized-2.svg)Firefox has been deeply involved in solutions for XSS from the beginning, starting with spearheading the [Content-Security-Policy (CSP)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) standard in 2009. CSP allows websites to restrict which resources (scripts, styles, images, etc.) the browser can load and execute, providing a strong line of defense against XSS. Despite a steady stream of improvements and ongoing maintenance, [CSP did not gain sufficient adoption](https://almanac.httparchive.org/en/2024/security#content-security-policy) to protect the long tail of the web as it requires significant architectural changes for existing web sites and continuous review by security experts.

The [Sanitizer API](https://wicg.github.io/sanitizer-api/) is designed to help fill that gap by providing a standardized way to turn malicious HTML into harmless HTML — in other words, to sanitize it. The setHTML( ) method integrates sanitization directly into HTML insertion, providing safety by default. Here is an example of sanitizing a simple unsafe HTML:

```
document.body.setHTML(`<h1>Hello my name is <img src="x" 
onclick="alert('XSS')">`);
```

This sanitization will allow the HTML <h1> element while removing the embedded <img> element and its onclick attribute, thereby eliminating the XSS attack resulting in the following safe HTML:

```
<h1>Hello my name is</h1>
```

Developers can opt into stronger XSS protections with minimal code changes by replacing error-prone [innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML) assignments with [setHTML()](https://developer.mozilla.org/en-US/docs/Web/API/Element/setHTML). If the [default configuration](https://wicg.github.io/sanitizer-api/#built-in-safe-default-configuration) of setHTML( ) is too strict (or not strict enough) for a given use case, developers can provide a [custom configuration](https://developer.mozilla.org/en-US/docs/Web/API/Element/setHTML#options) that defines which HTML elements and attributes should be kept or removed. To experiment with the Sanitizer API before introducing it on a web page, we recommend exploring the [Sanitizer API playground](https://sanitizer-api.dev/).

For even stronger protections, the Sanitizer API can be combined with [Trusted Types](https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API), which centralize control over HTML parsing and injection. Once setHTML( ) is adopted, sites can enable Trusted Types enforcement more easily, often without requiring complex custom policies. A strict policy can allow setHTML( ) while blocking other unsafe HTML insertion methods, helping prevent future XSS regressions.

The Sanitizer API enables an easy replacement of innerHTML assignments with setHTML( ) in existing code, introducing a new safer default to protect users from XSS attacks on the web. Firefox 148 supports the Sanitizer API as well as Trusted Types, which creates a safer web experience. Adopting these standards will allow all developers to prevent XSS without the need for a dedicated security team or significant implementation changes.

---

Image credits for the illustration above: [Website, by Desi Ratna](https://thenounproject.com/icon/website-8288559/); [Person, by Made by Made](https://thenounproject.com/icon/person-7955970/); [Hacker by Andy Horvath](https://thenounproject.com/icon/hacker-8192186/).

## About Tom Schuster

[More articles by Tom Schuster…](https://hacks.mozilla.org/author/tschuster/)

## About [Frederik Braun](https://frederikbraun.de)

Frederik Braun manages the Firefox Application Security team. He builds security for the web and for Mozilla Firefox from Berlin. As a contributor to standards, Frederik is also improving the web platform by bringing security into the defaults with specifications like the Sanitizer API and Subresource Integrity. When not at work, Frederik likes reading a good novel or going on long bike treks across Europe.

- https://frederikbraun.de

[More articles by Frederik Braun…](https://hacks.mozilla.org/author/fbraunmozilla-com/)

## About [Christoph Kerschbaumer](https://christophkerschbaumer.com/)

Christoph has over two decades of experience in software engineering and computer security. His expertise includes designing secure systems with fail-safe defaults, mitigating cross-site scripting vulnerabilities, preventing machine-in-the-middle attacks, and advancing security foundations for trustworthy AI systems. He earned his Ph.D. in Computer Science from the University of California, Irvine, where his research focused on information flow tracking techniques in web browsers.

- https://christophkerschbaumer.com/

[More articles by Christoph Kerschbaumer…](https://hacks.mozilla.org/author/ckerschbaumermozilla-com/)
