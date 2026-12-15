---
title: "Announcing Web Serial Support in Firefox – Mozilla Hacks - the Web developer blog"
article: "announcing-web-serial-support-in-firefox-mozilla-hacks-the-web-developer-blog-571a1bf7.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2026/05/web-serial-support-in-firefox/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:12:21+00:00"
---

# Summary: Announcing Web Serial Support in Firefox – Mozilla Hacks - the Web developer blog

## Summary
Firefox 151 now includes support for the Web Serial API, enabling web applications to communicate directly with various serial-connected hardware without needing native software. This support covers devices such as ESP-based boards, Raspberry Pi Picos, and 3D printers, with Adafruit demonstrating its value by using it to deliver CircuitPython firmware. The implementation ensures that websites only gain access to serial ports after explicit user permission via `navigator.serial.requestPort()`. The outcome is that Firefox becomes a more practical browser for programming and interacting with hardware directly using web technology.

## Key points
*   Web Serial is a web API allowing websites to read and write to serial devices using JavaScript.
*   Support for Web Serial was introduced in Firefox 151 for Desktop.
*   Compatible devices include Espressif ESP-based boards (like ESP32), Raspberry Pi Picos, 3D printers, and LEGO devices.
*   Adafruit uses Web Serial to facilitate the installation of CircuitPython firmware onto devices.
*   Security is enforced by requiring users to explicitly allow port access via `navigator.serial
