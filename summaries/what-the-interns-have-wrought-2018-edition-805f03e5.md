---
title: "What the interns have wrought, 2018 edition"
article: "what-the-interns-have-wrought-2018-edition-805f03e5.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/what-the-interns-have-wrought-2018/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:50:38+00:00"
---

# Summary: What the interns have wrought, 2018 edition

## Summary
Forty-five interns across NY, London, and Hong Kong worked on various projects, including building a user-level TCP/IP stack and improving the OCaml framework `Incr_dom`. Key achievements include Sam Kim's successful, tested user-space TCP implementation and Cristian Banu's library for direct netlink socket interaction with Linux kernel subsystems. These efforts address critical performance and portability needs in trading systems, leading to promising, production-ready foundations for high-performance networking and UI rendering.

## Key points
- **User-level TCP/IP Stack:** Built by an intern to address performance limitations of kernel-based networking on high-throughput hardware.
- **Netlink Socket Support:** Cristian Banu developed an OCaml library to communicate directly with kernel subsystems (like `conntrack`) via netlink sockets.
- **`Incr_dom` Improvements:** Jeanne Luning Prak addressed limitations in the original framework by introducing a `derived_model` to share computed state between the view and action application.
- **TCP Implementation:** Sam Kim built a pure OCaml TCP implementation, leveraging existing APIs and testing frameworks, and successfully tested it against induced packet drops.
- **Netlink Abstraction:** Cristian's library uses an Atkey-style indexed monad to guarantee safe construction of generic Netlink messages.
- **Automated Testing:** Cristian implemented repeatable tests for the netlink library by running them in a network namespace with an owning user namespace.
- **Performance Context:** Trading demands high performance, with US equity markets peaking at roughly 5 million messages per second.

## Why it matters
Software engineers and data practitioners working on high-frequency trading or complex UI systems should care because these projects deliver robust, high-performance, and portable foundational code for networking and state management.
