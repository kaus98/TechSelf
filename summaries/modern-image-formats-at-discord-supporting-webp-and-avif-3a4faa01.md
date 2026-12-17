---
title: "Modern Image Formats at Discord: Supporting WebP and AVIF"
article: "modern-image-formats-at-discord-supporting-webp-and-avif-3a4faa01.md"
source: "Discord Engineering"
url: "https://discord.com/blog/modern-image-formats-at-discord-supporting-webp-and-avif"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:52:56+00:00"
---

# Summary: Modern Image Formats at Discord: Supporting WebP and AVIF

## Summary
Discord modernized its image pipeline by integrating support for animated WebP and AVIF formats, enabling higher quality and faster loading times for shared visual content. Key achievements include serving all animated emojis as animated WebP and supporting animated WebP/AVIF attachments and embeds. The outcome is a significantly improved user experience across all platforms due to drastic file size reductions and better animation fidelity.

## Key points
- Animated WebP and AVIF formats are now supported for attachments and embeds on Discord.
- All animated emojis are served specifically as animated WebP.
- WebP and AVIF support true alpha transparency, allowing for smooth edges essential for theme blending.
- WebP offers up to 16 million colors (8 bits per channel), while AVIF supports up to 12 bits per channel.
- Both formats use modern compression (inter-frame and prediction modes) leading to smaller file sizes (e.g., WebP at 43 KB vs. GIF at 302 KB).
- Discord prioritized WebP due to near-universal support and faster encode/decode times compared to AVIF.
- On iOS, switching from ImageIO to `libwebp` for decoding resolved frame timing inconsistencies in animated WebP.
- Animation detection requires analyzing file metadata, as WebP/AVIF lack extension-based animation indicators.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a complex, large-scale infrastructure migration involving format selection, cross-platform optimization, and deep library integration (like SDWebImage/libwebp).
