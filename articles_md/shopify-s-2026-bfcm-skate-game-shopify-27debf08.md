---
title: "Shopify’s 2026 BFCM skate game - Shopify"
source: "Shopify Engineering"
source_id: "shopify-engineering"
category: "company"
url: "https://shopify.engineering/bfcm-skate-game"
author: ""
published: "2026-12-02"
fetched_at: "2026-12-14T14:14:49+00:00"
tags: []
---

# Shopify’s 2026 BFCM skate game - Shopify

_Original: https://shopify.engineering/bfcm-skate-game_

*T’was the week after Black Friday and all through Shopify  
Each engineer exhaled a satisfied sigh*

*The orders had sprung from all ends of the world  
With nary a hitch (though for sure someone hurled)*

*We’ve shut down the war room, the live globe is gone  
So here lies its archive; may the shenanigans live on*

[Watch the video.](https://cdn.shopify.com/videos/c/o/v/d98611e47dba4615b4adb6017643c4b0.mp4)

## Watching the world shop

For BFCM 2026, we put our annual live globe inside a [skatepark](https://bfcm.shop/skate), with a multiplayer skateboarding game built around it.

The globe’s dashboard showed sales per minute, orders per minute, items per minute, unique shoppers, and a count labeled “Best sales day.” A running distance counter reported total kilometers in the last minute. On Black Friday, 95% of orders appeared in the live globe within 2.2 seconds of the “cha-ching.”

Merchant milestones got their own feed: First-sale notices and best-sales-day milestones, plus their location and the number of seconds since they happened. Overall during the BFCM weekend, more than 25,500 merchants got their first sale and 127,600+ had their best ever sales day. 🎉

![The BFCM dashboard in dark mode, with the globe, live order arcs, commerce counters, and merchant milestones.](https://cdn.shopify.com/s/files/1/0779/4361/files/bfcm-2026-live-dashboard.jpg?v=1796226207)

We love our live globe. This year, our skate game added some extra joy to the moment.

## How we built the skate game

*This technical breakdown was originally [shared on X](https://x.com/pushmatrix/status/2128134410180448618) by our Distinguished Engineer Daniel Beauchamp.*

This skate game runs in the browser at 4K 120fps. It’s under 20MB and supports mobile too!

We spent three months making it, with all 3D assets created by hand.

The base is three.js and r3f v10 alpha. That’s right, it’s a React app! We’re using the new WebGPU renderer and it works great.

Rapier is used as the physics engine with a capsule as the collider.

We worked closely with skate physics pro [KevKev](https://x.com/Der_Kevin) to get the feel just right. We wanted the controls as intuitive as possible

WASD = move, Space = jump

To get the best flow, we do trajectory prediction to make you land on the optimal spot, and automatically play sweet tricks.

[Watch the video.](https://cdn.shopify.com/videos/c/o/v/38fc537bba784424a369bdeb62594e8c.mp4)

To keep draw calls low, we use an uber shader with procedural patterns. Checkerboards, woods, concrete, and more.

It supports layering on grain and splotches for detail. We author these in Blender with a custom plugin. Many surfaces have no UVs and use triplanar mapping.

[Watch the video.](https://cdn.shopify.com/videos/c/o/v/b11bf2ba6d5b436b8b4b40222cac19fc.mp4)

There’s hardly any textures. This keeps the download small. The few textures we do have use KTX2 compression to prevent hitches on load and to lower VRAM usage.

Watch how loading a png texture blocks the render thread, while KTX2 does not.

[Watch the video.](https://cdn.shopify.com/videos/c/o/v/4fe2f0c1f31e469985e8bd1276d0505a.mp4)

We went through a ton of iterations on the level itself.

Over 300 versions were handmade by [Brennan Letkeman](https://x.com/letkma). It’s under 500K triangles and is mostly one giant merged mesh without LODs.

All assets get a simplified toon shader.

To achieve the hand-drawn look, we add an outline pass with thickness and a subtle uneven wobble.

The ink fades out in the distance so faraway details don’t turn into noise.

SMAA smooths out the jagged edges.

Hard shadows sell the toon look, but baking meant huge or blurry textures. Cascaded shadow maps were too costly for mobile.

So we implemented Virtual Shadow Mapping. The world is split onto a huge virtual grid of tiny tiles. WebGPU compute shaders inspect what the camera sees, render only the newly visible tiles on demand, and cache them on the GPU.

It’s wild the level of detail we were able to preserve, and it costs 0.1ms on desktop and 1ms on mobile.

[Watch the video.](https://cdn.shopify.com/videos/c/o/v/e6ce22afd48440849146a7ca3c5c68b5.mp4)

All characters and animations were modeled by [Marlon Epes](https://x.com/mjepezz) . To keep draw calls down, we merge the head, top, bottom, and shoes into a single skinned mesh on the fly (~0.15ms).

Characters also use inverse kinematics to add more dynamism to the animations.

Leaning left / right and crouching can all be added procedurally to base animations. It makes quite a difference to feel!

[Watch the video.](https://cdn.shopify.com/videos/c/o/v/9c5b6e4f02364c95a51e5a0fc18b915e.mp4)

It’s all about the details. Like using vertex shaders to simulate wind going through clothes & leaves, or having ropes sway back and forth when grinding them.

[Diego Macario](https://x.com/maca_graphics) rocked it here.

This is my favorite part. To make sure the game was as optimized as possible, I had multiple phones hooked up at all times constantly benchmarking.

Agents would run on a loop to identify where to trim & combine shaders while keeping memory low.

![Connected phones and a tablet run the skate game beside a larger monitor.](https://cdn.shopify.com/s/files/1/0779/4361/files/bfcm-2026-phone-benchmarking.jpg?v=1796226206)

The world has various billboards throughout visualizing Shopify’s Black Friday data. These all share a single shader! There’s no render textures.

There’s also a really sweet post processing effect to get back to the dashboard. Hat tip to [Andy Thelander](https://x.com/athlndr) for all the beautiful design.

One benefit of WebGPU is being able to use High Dynamic Range. That meant a brighter sun, more beautiful glows, and arcs that really stood out on our dashboard.

[(View this video on an HDR compatible device)](https://x.com/pushmatrix/status/2128134447325176251)

Of course we needed to have a bangin’ soundtrack to go with this game. We ended up working with the amazing [j3n2000](https://open.spotify.com/artist/1jd49YdIUsMdC1VyPE1RYs) to make a custom set of tracks. B-F-C-M has been stuck in my head all week.

Player positions are broadcast to a relay server using the new WebTransport API. Sending UDP packets seemed better for a fast paced skate game.

We added flags at the last minute, and it’s so cool seeing all the people around the world playing it. Over 170 countries so far!

## More cool shit we added for fun

- A private-room option lets you skate with friends.
- Tricks earn points, and you’re tasked with accomplishing eight quests and eight challenges, like collecting the letters B-F-C-M, or delivering a package.
- The dashboard’s light and dark modes have a transition sending bands of color and a checkerboard patter outward around the globe as the new background settles into place. [Watch the video.](https://cdn.shopify.com/videos/c/o/v/a7cb5a18972740c0a6e0e0d7595a8b8e.mp4)

*Into a post-BFCM coma we’ll be slipping (just kidding)  
Happy holidays to all, and to all, speedy shipping*
