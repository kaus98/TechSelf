---
title: "Shopify’s 2026 BFCM skate game - Shopify"
article: "shopify-s-2026-bfcm-skate-game-shopify-27debf08.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/bfcm-skate-game"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:14:24+00:00"
---

# Summary: Shopify’s 2026 BFCM skate game - Shopify

## Summary
Shopify developed a multiplayer skateboarding game built around its live globe for BFCM 2026, which ran at 4K 120fps and was under 20MB. Key metrics showed 95% of orders appearing in the globe within 2.2 seconds on Black Friday, with over 25,500 merchants achieving their first sale and 127,600+ hitting a best sales day. The outcome was a highly optimized, visually rich, and engaging interactive experience that celebrated the BFCM sales performance.

## Key points
- The game runs in the browser at 4K 120fps and supports mobile, built on three.js and r3f v10 alpha using the WebGPU renderer.
- Physics is handled by Rapier with a capsule collider, and controls include WASD for movement and Space for jumping.
- Optimization techniques include an uber shader with procedural patterns, triplanar mapping for surfaces, and KTX2 compression for textures.
- The level features under 500K triangles, mostly in one merged mesh, and utilizes a toon shader with an outline pass and uneven wobble.
- Virtual Shadow Mapping is implemented to render visible tiles on demand, achieving low rendering costs (0.1ms desktop / 1ms mobile).
- Characters are merged into a single skinned mesh (~0.15ms draw call) and use inverse kinematics for dynamic animations.
- Player positions are broadcast via the WebTransport API using UDP packets, supporting play in over 170 countries.

## Why it matters
Software engineers and data practitioners should care because this project showcases advanced real-time rendering, physics integration, and network optimization techniques within a consumer-facing application. It demonstrates how complex, high-fidelity features can be achieved while maintaining excellent performance metrics on diverse hardware.
