---
title: "Devs guide to Nano Banana 3"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3"
author: "Katie Nguyen"
published: "2026-12-09"
fetched_at: "2026-12-14T14:28:53+00:00"
tags: []
---

# Devs guide to Nano Banana 3

_Original: https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/Developers_guide_hero__Nano_Banana_3_19201.max-2600x2600.png)

Nano Banana 3 is now available to developers in Gemini for business via the API. Building on the generation and editing foundations of earlier Nano Banana releases, this model introduces production-focused controls for resolution, layout, grounding, compositing, and post-processing.

Nano Banana 3 expands what you can build across new areas:

- **Higher resolution and flexible dimensions:**
- **Production-ready assets:** Generate images with **transparent backgrounds**.
- **Precision editing and layering:** Apply bounded edits with **binary masks**, **decompose** flat images into separate visual layers, and create **editable** **layered SVGs**.

Alongside these features, Nano Banana 3 is available via the [Interactions API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/models/interactions-api). While the samples in this guide are structured to transition to the Interactions API, existing `generateContent` integrations continue to work with `gemini-nano-banana-3``.`

**Get started:**Before running the code samples, make sure you have a Google Cloud project with the [API enabled](https://console.cloud.google.com/flows/enableapi?apiid=aiplatform.googleapis.com) in Gemini for business. Install the Google Gen AI SDK (`google-genai`):

```bash
pip install --upgrade google-genai
```

Import the SDK and initialize your client pointing to `gemini-nano-banana-3`:

```python
import base64
from google import genai
from google.genai import interactions

MODEL_ID = "gemini-nano-banana-3"
PROJECT_ID = "[your-project-id]"

client = genai.Client(enterprise=True, project=PROJECT_ID, location="global")
```

### Image generation

As with previous models, all generated images automatically include a [SynthID watermark](https://deepmind.google/technologies/synthid/) and [C2PA Content Credentials](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/content-credentials).

To generate an image, configure output formatting and generation behavior through response_format and `generation_config` in `client.interactions.create()`:

- `response_format`: Pass `interactions.ImageResponseFormat(...)` for image-only output, or `[interactions.TextResponseFormat(), interactions.ImageResponseFormat(...)]` to receive companion text alongside generated visuals.
- `generation_config`:

```
prompt = """
Grainy street photography. A woman in large dark sunglasses strides down a rain-slicked city sidewalk in late afternoon, dark overcoat with the collar up, scarf trailing. Shot on a 35mm lens at chest height with a slow panned exposure. She sits left of frame, walking into open space. Large white pillowy bubble lines curve around her to trace her silhouette. Along the lines, the word STYLE appears once along her silhouette in the same inflated white bubble lettering.
"""
interaction = client.interactions.create(
   model=MODEL_ID,
   input=prompt,
   response_format=[
       interactions.TextResponseFormat(),
       interactions.ImageResponseFormat(
           mime_type="image/png",
           aspect_ratio="3:2",
           image_size="4K",
       ),
   ],
   generation_config=interactions.GenerationConfig(
       thinking_level="medium",
       thinking_summaries="auto",
   ),
)

if interaction.status != "completed":
   raise ValueError(f"Prompt Content Error ({interaction.status})")

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("output.png", "wb") as f:
        f.write(output)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/01-Image-Gen.max-2200x2200.png)

**Note:** You can also configure people-generation guardrails inside` ``interactions.ImageConfig``:`

- `person_generation`: Controls whether people can be generated. Accepted values are "allow_all", "allow_adult", and "allow_none".
- `prominent_people`: Controls whether photo realistic depictions of prominent people are allowed. Accepted values are "allow" and "block".

#### Transparent backgrounds

To generate isolated images, set `background`` in ``interactions.ImageResponseFormat` to "transparent" (other options: "auto" and "opaque").

When the `background` is set to "auto" and `mime_type` is left unset, the model decides whether to generate a transparent or opaque background based on your prompt. Set` ``background`="transparent" (with `mime_type`="image/png" or unset) whenever you want to guarantee transparency.

```
prompt = "A die-cut sticker of a rocket launching"

interaction = client.interactions.create(
   model=MODEL_ID,
   input=prompt,
   response_format=[
       interactions.TextResponseFormat(),
       interactions.ImageResponseFormat(
           background="transparent",
           aspect_ratio="1:1",
           image_size="1K",
           mime_type="image/png",
       ),
   ],
)

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("sticker.png", "wb") as f:
        f.write(output)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/02-Sticker.max-2100x2100.png)

#### Tool use for image generation

In some cases, a prompt depends on live web content, recent events, or accurate real-world landmarks. Nano Banana 3 supports tool-grounded image generation across web search.

You can configure `interactions.GoogleSearch` with `search_types` (passed via `tools`=[...]) to ground generation in live search results:

- "web_search": Best for time-sensitive or factual prompts where the model needs current information to determine what to depict.
- "image_search": Best when visual fidelity to a specific real-world landmark, building, or object matters.

You can enable either search type individually or combine both in `search_types`, and inspect the returned queries, search suggestions, and url_citation annotations via `interaction.steps`.

```
prompt = "Generate a typographic flyer for Google Cloud Next 2027. Include only the event title, dates, and location, without any additional text, logos, or graphics, rendered in clean white Google Sans text centered against a solid plain black background."

google_search = interactions.GoogleSearch(
   search_types=["web_search", "image_search"],
)

interaction = client.interactions.create(
   model=MODEL_ID,
   input=prompt,
   response_format=[
       interactions.TextResponseFormat(),
       interactions.ImageResponseFormat(
           aspect_ratio="21:9",
           mime_type="image/png",
       ),
   ],
   generation_config=interactions.GenerationConfig(
       thinking_level="high",
       thinking_summaries="auto",
   ),
   tools=[google_search],
)

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("flyer.png", "wb") as f:
        f.write(output)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/03-Search.max-2200x2200.png)

#### Reference media to influence image generation

Beyond text prompts and web tools, you can steer Nano Banana 3 with rich visual inputs, ranging from full videos to large sets of reference images.

### Video-to-image generation

Nano Banana 3 can process video frames and synthesize new imagery based on what appears in the clip, which is useful for generating custom thumbnails, storyboards, stylized illustrations, or topic infographics. You can pass a YouTube URL or Cloud Storage video URI using `interactions.VideoContent(uri=..., mime_type="video/mp4")`, or read a local video file and send it as a base64-encoded string via` ``interactions.VideoContent(data=video_b64, mime_type="video/mp4")`.

```
youtube_link = "https://www.youtube.com/watch?v=Vv_sjpclsZ8"

interaction = client.interactions.create(
   model=MODEL_ID,
   input=[
       interactions.VideoContent(
           uri=youtube_link,
           mime_type="video/mp4",
       ),
       interactions.TextContent(
           text="Generate a graphic of all the search queries in this video. Use a light blue and white color theme.",
       ),
   ],
   response_format=interactions.ImageResponseFormat(
       mime_type="image/png",
   ),
)

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("video_info.png", "wb") as f:
        f.write(output)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/04-Video.max-2200x2200.png)

#### Multi-reference image generation

You can pass multiple reference images in a single request to compose new scenes while keeping subjects, apparel, props, and brand details consistent across inputs. This makes workflows like catalog styling, virtual try-on, and multi-product compositing straightforward.

```
reference_uris = [
    "gs://cloud-samples-data/generative-ai/image/woman.jpeg",
    "gs://cloud-samples-data/generative-ai/image/black-boots.jpg",
    "gs://cloud-samples-data/generative-ai/image/black-bag.jpg",
    "gs://cloud-samples-data/generative-ai/image/shirt.jpg",
    "gs://cloud-samples-data/generative-ai/image/jacket.jpg",
    "gs://cloud-samples-data/generative-ai/image/white-pants.jpg",
]

inputs = [
    interactions.ImageContent(uri=uri, mime_type="image/jpeg")
    for uri in reference_uris
]
inputs.append(
    interactions.TextContent(
        text="Generate an image of a woman wearing white pants, a navy blue shirt, a cropped trench coat, and black boots. She's carrying a black bag. The outline of the woman is cropped against a piece of cardstock with a giant paperclip attached at the top."
    )
)

interaction = client.interactions.create(
    model=MODEL_ID,
    input=inputs,
    response_format=interactions.ImageResponseFormat(
        aspect_ratio="4:3",
        mime_type="image/png",
    ),
)

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("multi_ref_output.png", "wb") as f:
        f.write(output)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/05-Ref-Images.max-2200x2200.png)

### Image editing

Nano Banana 3 supports editing workflows spanning conversational refinements, bounded binary mask edits, multi-layer decomposition, and editable layered SVGs.

#### Chat-based iterative editing with text descriptions

Multi-turn editing lets you generate a starting asset and refine individual details with natural-language follow-ups while keeping the rest of the image consistent.

```
# Turn 1: Generate the initial concept 
message = "Professional sports logo for a fictitious Seattle basketball team called the Seattle Sasquatch. A stylized, fierce Bigfoot mascot bursting out from behind a basketball, holding a pine tree. Modern athletic branding, sharp angles, bold clean outlines. Color palette: moss green, cedar brown, and copper. Vector art, athletic typography, isolated on a solid black background."

interaction = client.interactions.create(
   model=MODEL_ID,
   input=message,
)

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("sasquatch_v1.jpeg", "wb") as f:
        f.write(output)

# Turn 2: Refine a specific element via text description
message = "Change the tree to an umbrella."
interaction = client.interactions.create(
   model=MODEL_ID,
   input=message,
   previous_interaction_id=interaction.id,
)

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("sasquatch_v2.jpeg", "wb") as f:
        f.write(output)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/06-Chat.max-2200x2200.png)

#### Mask-based editing

When an edit should be focused on a specific region, supply a binary mask that separates the target edit area from the regions to retain. The mask guides the model to concentrate changes inside the masked region while strongly preserving the rest of the image. However, adjacent pixels along the mask boundary may still be intentionally adjusted for natural blending, lighting, and shadows. Any secondary details you want modified should still be included in the mask. Keep base images at 2K or under for binary mask edits, then upsample afterward if you need higher resolution.

Designate your user-supplied mask using `reference_type="mask"` in `ImageContent.annotations`, alongside a `reference_type="base_image"` and any additional reference images. A few things to note on mask requirements:

- **Mask format:** White pixels mark regions to edit and black pixels mark regions to keep. The mask must be a lossless PNG matching the base image's exact pixel dimensions; lossy formats are rejected.
- **Base image:** The base image must be **opaque**, transparent base images are not supported.
- **Per-turn pairing:** You can include at most one mask and one base_image per turn, and a base_image must always be paired with a mask in the same turn. You may also include additional unlabeled reference images in the same turn, as long as exactly one image is marked as base_image.

```
with open("bag.jpg", "rb") as f:
    base_b64 = base64.b64encode(f.read()).decode("utf-8")
with open("bag-mask.png", "rb") as f:
    mask_b64 = base64.b64encode(f.read()).decode("utf-8")

prompt = "Add vertical royal blue leather stripes with a narrower emerald green stripe centered inside each."

interaction = client.interactions.create(
    model=MODEL_ID,
    input=[
        interactions.ImageContent(
            mime_type="image/jpeg",
            data=base_b64,
            annotations=[interactions.ImageMetadata(reference_type="base_image")],
        ),
        interactions.ImageContent(
            mime_type="image/png",
            data=mask_b64,
            annotations=[interactions.ImageMetadata(reference_type="mask")],
        ),
        interactions.TextContent(text=prompt),
    ],
    response_format=[
        interactions.ImageResponseFormat(mime_type="image/png"),
    ],
)

if interaction.output_image:
    output = base64.b64decode(interaction.output_image.data)
    with open("edited.png", "wb") as f:
        f.write(output)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/07-Mask_v1.max-1800x1800.png)

**Soft-mask editing:** If you want more natural blending rather than strict pixel-level lockdown, you can also use soft-mask editing. Pass an image annotated directly with sketches, doodles, arrows, or boxes alongside a text prompt. Nano Banana 3 edits the indicated region while naturally blending surrounding lighting and shadows across the rest of the scene.

#### Layer decomposition

Layer decomposition separates an input image into a background layer and multiple transparent RGBA foreground object layers, allowing developers to reposition, recolor, replace, or animate individual elements independently. This capability is prompt-driven and requires no extra API parameter. Just ask the model to decompose the scene into separate background and foreground layers, then iterate over all image blocks in `model_output` steps of `interaction.steps``.`

```
with open("apartment-room.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model=MODEL_ID,
    input=[
        interactions.ImageContent(
            data=image_b64,
            mime_type="image/png",
        ),
        interactions.TextContent(
            text="Decompose the layers in this image.",
        ),
    ],
    response_format=[
        interactions.ImageResponseFormat(mime_type="image/png"),
    ],
    generation_config=interactions.GenerationConfig(
        thinking_level="high",
        thinking_summaries="auto",
    ),
)

layer_index = 0
for step in interaction.steps or []:
    if step.type == "model_output":
        for block in step.content or []:
            if block.type == "image" and block.data:
                with open(f"layer_{layer_index}.png", "wb") as f:
                    f.write(base64.b64decode(block.data))
                layer_index += 1
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/08-Layers.max-2200x2200.png)

#### Editable layered SVG

Nano Banana 3 can also generate SVG with live editable text and scene-aware effects. The response returns a self-contained SVG that’s complete with editable text, named layers, and embedded raster layers (as base64 data URIs), alongside a flattened composite preview PNG. That lets developers alter copy, swap products, or adjust layouts directly without another model call.

```
with open("style-guide.png", "rb") as f:
   source_b64 = base64.b64encode(f.read()).decode("utf-8")

prompt = "Generate a winter issue cover for VIBE magazine based on the style guide. The cover should feature a sketch illustration of a person wearing a winter coat. Aside from the VIBE title, include only these two subtitles with no other text: WARMTH MEETS WILD: Winter's New Palette and BOLD & BEAUTIFUL: The Return of Statement Patterns."

interaction = client.interactions.create(
   model=MODEL_ID,
   input=[
       interactions.ImageContent(data=source_b64, mime_type="image/png"),
       interactions.TextContent(text=prompt),
   ],
   response_modalities=["text", "image"],
   generation_config=interactions.GenerationConfig(
       image_config=interactions.ImageConfig(
           aspect_ratio="9:16",
           image_size="1K",
           task="svg_layering",
       ),
       thinking_level="high",
       thinking_summaries="auto",
   ),
)

for step in interaction.steps or []:
    if step.type == "model_output":
        for block in step.content or []:
            if block.type == "image" and block.data:
                raw_bytes = base64.b64decode(block.data)
                if block.mime_type == "image/svg+xml":
                    with open("magazine_cover.svg", "wb") as f:
                        f.write(raw_bytes)
                elif block.mime_type == "image/png":
                    with open("magazine_cover.png", "wb") as f:
                        f.write(raw_bytes)
                elif block.mime_type == "image/jpeg":
                    with open("magazine_cover.jpg", "wb") as f:
                        f.write(raw_bytes)
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/09-SVG.max-2200x2200.png)

#### Direct upsampling and saving large outputs to Cloud Storage

Already have a lower-resolution asset that needs sharpness? Nano Banana 3 can directly upsample existing images to "2K", "4K", or "8K" by setting `task`="upscale" in `interactions.ImageConfig`. For 8K upsampling, inputs must be at least ~2K and must be upsampled to 2K first if they’re smaller. Larger inputs (such as 4K) are accepted, but starting from a 2K asset gives the sharpest 8K detail.

At 8K resolution, lossless PNGs can reach tens of megabytes. Setting `delivery`="uri" and `gcs_uri` on `interactions.ImageResponseFormat` tells the API to write the rendered image directly to a Cloud Storage bucket and return its URI on `interaction.output_image.uri` instead of returning base64 bytes inline in the API response:

```
output_gcs = "gs://[your-bucket-path]"

with open("fish.png", "rb") as f:
   image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
   model=MODEL_ID,
   input=[
       interactions.ImageContent(
           data=image_b64,
           mime_type="image/png",
       ),
   ],
   response_format=interactions.ImageResponseFormat(
       image_size="8K",
       delivery="uri",
       gcs_uri=output_gcs,
   ),
   generation_config=interactions.GenerationConfig(
       image_config=interactions.ImageConfig(
           task="upscale",
       ),
   ),
)

if interaction.output_image:
    image_uri = interaction.output_image.uri
    print("Saved to:", image_uri)
```

To pull the saved file down locally for inspection:

```bash
gcloud storage cp gs://[your-bucket-path]/[generated-filename] .
```

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/10-Upscale.max-2200x2200.png)

### Next steps

With [gemini-nano-banana-3](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) in Gemini for business and the Interactions API, you can handle everything from tool-grounded concept generation to masked edits, layered outputs, and direct upsampling in one cohesive workflow. Point your Google Gen AI SDK client at `gemini-nano-banana-3` and start building. Check out this [notebook](https://github.com/GoogleCloudPlatform/generative-ai/blob/main/vision/getting-started/gemini_nano_banana_3_image_gen.ipynb) to get started generating these examples today, read the [launch announcement](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3) and [prompting guide](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana), and see full details (including Batch, Off-Peak PayGo, Provisioned Throughput, Priority PayGo, and Implicit Context Caching options at scale) on our [pricing page](https://cloud.google.com/model-garden/pricing).

Posted in
