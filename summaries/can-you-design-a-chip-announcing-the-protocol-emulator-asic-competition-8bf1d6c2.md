---
title: "Can you design a chip? Announcing the protocol emulator ASIC competition"
article: "can-you-design-a-chip-announcing-the-protocol-emulator-asic-competition-8bf1d6c2.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/protocol-emulator-asic-competition/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:44:12+00:00"
---

# Summary: Can you design a chip? Announcing the protocol emulator ASIC competition

## Summary
Jane Street is hosting an ASIC competition challenging participants to design an open-source, general-purpose protocol emulator ASIC. The design must be flexible enough to support new protocols post-fabrication, starting with UART, SPI, and I2C. The competition targets the March 2027 shuttle using the 130nm CMOS5L process, with a submission deadline of January 18th, 2027. The outcome involves paying to fabricate the most novel designs, which winners will receive mounted on dev boards for real silicon testing.

## Key points
- **Goal:** Design an open-source, general-purpose protocol emulator ASIC.
- **Core Functionality:** Must support protocols like UART, SPI, and I2C, with stretch goals including low-speed USB and 10Mbit Ethernet.
- **Process/Rules:** Targeting IHP’s 130nm CMOS5L process via the Tiny Tapeout template.
- **Area Constraint:** Maximum area of 8x4 tiles (approximately 1.0 mm²).
- **I/O:** 24 digital pins (8 inputs, 8 outputs, 8 bidirectional) plus clock and reset.
- **Design Flexibility:** Must be reprogrammable post-fabrication (e.g., inspired by RP2040 PIO or TI PRU cores).
- **Deadline:** January 18th, 2027, at 11:59pm AoE.
- **Prize:** Fabrication on the March 2027 shuttle, resulting in a chip mounted on a Tiny Tapeout demo board.

## Why it matters
Software engineers and data practitioners interested in hardware design, verification, and ASIC flow should care because this competition offers a direct path to having their novel designs fabricated and tested in real silicon.
