---
title: "RTMS on AWS: Capture Participant Photos in Real Time - Zoom Developer Blog"
article: "rtms-on-aws-capture-participant-photos-in-real-time-zoom-developer-blog-4cb8737c.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/rtms-on-aws/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:09:09+00:00"
---

# Summary: RTMS on AWS: Capture Participant Photos in Real Time - Zoom Developer Blog

## Summary
RTMS allows for the real-time capture of participant photos from Zoom meetings using a simple API, enabling identity verification with minimal coding. By configuring the SDK for JPEG output and subscribing to individual streams, the system captures one frame per participant. The provided Terraform sample deploys this entire solution on AWS, allowing users to capture and store these frames in S3 quickly.

## Key points
- RTMS streams real-time media out of Zoom meetings via a simple API.
- The solution uses the RTMS SDK, requiring only `rtms`, `boto3`, and `python-dotenv` dependencies (no Pillow, numpy, ffmpeg, or OpenCV needed).
- Configuration involves setting `params.codec = rtms.VideoCodec.JPG` and `params.data_opt = rtms.DataOption.VIDEO_SINGLE_INDIVIDUAL_STREAM` to get per-person streams.
- Participants must be subscribed to individually using the `on_user_update` callback.
- The `on_video_data` callback is used to receive the frame, and the process stops after capturing the first frame per participant.
- The AWS deployment uses an ALB in front of ECS Fargate services, which is necessary for long-lived WebSocket connections.
- Frames are stored deterministically in S3 under the path `frames/<meeting_uuid>/<user_id>.jpg`.
- Key callbacks include `on_user_update` (for joining/leaving), `on_participant_video` (for camera state), and `on_video_subscribed` (for subscription status).

## Why it matters
Software engineers and data practitioners should care because this approach drastically simplifies building robust, real-time identity verification features into their applications without managing complex media pipelines. It allows for rapid prototyping and deployment of "Proof of Human" capabilities on AWS.
