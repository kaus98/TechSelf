---
title: "Turn primary-care consultations into reviewable SOAP notes with the Zoom Clinical Notes API - Zoom Developer Blog"
article: "turn-primary-care-consultations-into-reviewable-soap-notes-with-the-zoom-clinica-3b55036a.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/turn-primary-care-consultations-into-reviewable-soap-notes/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:31:20+00:00"
---

# Summary: Turn primary-care consultations into reviewable SOAP notes with the Zoom Clinical Notes API - Zoom Developer Blog

## Summary
The Zoom Clinical Notes API allows applications to convert consultation recordings into structured SOAP notes (Subjective, Objective, Assessment, Plan) by transcribing the audio and generating a draft note. Key features include synchronous generation for immediate results and asynchronous job processing for longer recordings, with support for specific templates like `SOAP` or `GENERAL_BEHAVIORAL_HEALTH`. The outcome is a reviewable draft note, complete with a transcript, which the clinician must approve before saving to the patient record.

## Key points
- The API transcribes consultation recordings and generates notes structured using templates, with `SOAP` being a primary option.
- Recordings can be up to two hours long and up to 300 MB for direct uploads, or up to 2 GB when using recording URLs.
- Synchronous generation uses a `POST` request to the `/generate` endpoint, accepting file uploads or JSON URIs.
- The response provides `transcript.text_display`, `clinical_notes.full_note`, and `clinical_notes.sections` for UI presentation.
- Asynchronous jobs are initiated via the `/job` endpoint, returning a `job_id` that must be polled for status (`QUEUED`, `PROCESSING`, `SUCCEEDED`, `FAILED`).
- For asynchronous processing, the job submission requires a JSON body containing the `file` URI and `template`.
- The API supports specialized templates, such as `GENERAL_BEHAVIORAL_HEALTH`, which includes a Mental Status Exam section.

## Why it matters
Software engineers and data practitioners building healthcare applications should care because this API automates the tedious process of note-taking, providing structured, AI-generated drafts ready for clinician review.
