---
title: "Zoom Telehealth Starter Kit for web, powered by the Video SDK - Zoom Developer Blog"
article: "zoom-telehealth-starter-kit-for-web-powered-by-the-video-sdk-zoom-developer-blog-0fc3df61.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/video-sdk-telehealth-intro/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:48:03+00:00"
---

# Summary: Zoom Telehealth Starter Kit for web, powered by the Video SDK - Zoom Developer Blog

## Summary
The Zoom Telehealth Starter Kit is an open-source sample designed for building custom web-based virtual care experiences using the Zoom Video SDK. It covers the entire appointment flow, including onboarding, scheduling, video visits, notes, and file sharing. The kit is built with Next.js 16, React 19, and utilizes a modern stack featuring Drizzle ORM and PostgreSQL. The outcome is a fully functional, adaptable template that can be run locally or deployed to Vercel.

## Key points
- **Core Functionality:** Covers doctor/patient onboarding, scheduling, device preview, video visit, notes, recordings, and private file sharing.
- **Tech Stack:** Built on Next.js 16, React 19, TypeScript, Auth.js (GitHub OAuth), tRPC, TanStack Query, Drizzle ORM, and PostgreSQL.
- **Key Features:** Role-specific onboarding, SOAP note taking (Doctors), patient record viewing, and live captioning (Patients).
- **Local Setup:** Requires Node.js 20.9+, Bun, PostgreSQL, Zoom Video SDK account, and GitHub OAuth app.
- **Deployment:** Supports Vercel deployment, provisioning Neon Postgres and Vercel Blob storage by default.
- **Customization:** Theme tokens are in `src/styles/globals.css`, and authentication providers are configured in `src/server/auth.ts`.
- **Compliance Note:** The sample is not validated as HIPAA-compliant and requires independent review for PHI use.

## Why it matters
Software engineers and data practitioners should care because this kit provides a robust, modern, and pre-integrated foundation for rapidly prototyping or deploying telehealth applications. It minimizes boilerplate setup while offering a scalable architecture ready for production use.
