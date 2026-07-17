# Ad ? Landing Page Fit Analyzer

A compact, production-minded LLM application that tests whether a landing page fulfills the promise made in an advertisement. It turns an ad and a URL into evidence-led conversion findings, prioritized fixes, and copy-ready hero rewrites.

## Overview

Marketers often optimize ads and pages separately. This tool evaluates the click journey: message, offer, audience, product framing, above-the-fold continuity, trust, CTA alignment, objections, and friction. Findings are grounded in extracted page content and the supplied ad rather than generic optimization advice.

## Architecture

```text
Browser form (copy and/or screenshot + URL)
  ? POST /api/analyze
    ? safe, time-bounded page fetch + focused HTML extraction
    ? multimodal Gemini comparison with structured JSON instruction
    ? Zod validation
  ? typed report UI
```

The application is deliberately stateless: submitted page content is fetched for a single request and no reports are persisted.

## Features

- Paste ad copy or upload an ad screenshot (vision-capable model)
- Extracts focused landing-page evidence: metadata, headings, CTAs, image alt text, and main body content
- Scores message, CTA, and trust alignment
- Shows evidence-led strengths, gaps, conversion risks, and ordered recommendations
- Generates copy-ready hero headline, subheading, and CTA rewrites for critical issues
- Handles missing inputs, invalid URLs, timeouts, extraction failures, oversized images, and LLM failures gracefully
- Rejects obvious local/private URL targets and applies a fetch timeout

## Tech stack

- Next.js App Router, React, TypeScript
- Tailwind CSS
- Google Gemini API via the official @google/genai SDK (model selected by environment variable)
- Cheerio for focused HTML parsing
- Zod for runtime output validation

## Setup

```bash
npm install
copy .env.example .env.local
# add GEMINI_API_KEY to .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes | Gemini API key, used only server-side |
| `GEMINI_MODEL` | No | Vision-capable Gemini model; defaults to `gemini-2.5-flash` |
| `LANDING_PAGE_TIMEOUT_MS` | No | Page-fetch timeout; defaults to `12000` |

Gemini 2.5 Flash supports the screenshot workflow. The API route requests JSON output and validates every returned field, so model changes remain isolated to configuration.

## Deploy to Vercel

1. Push this directory to a Git repository and import it in Vercel.
2. Set `GEMINI_API_KEY` and, optionally, `GEMINI_MODEL` in Vercel project environment variables.
3. Deploy. No database, build-time secret, or custom server is needed.

`vercel.json` caps the API route at a sensible serverless duration.

## Folder structure

```text
app/                    # App Router page and API route
components/analyzer.tsx # client form and report presentation
lib/extract.ts          # focused page extraction and URL guardrails
lib/prompts.ts          # system and structured user prompts
lib/types.ts            # shared contracts and Zod schema
```

## Screenshots

_Add product screenshots here before submitting the assignment._

## Future improvements

- A DNS/IP resolution check to harden SSRF protection beyond hostname heuristics
- Playwright-based rendering for JavaScript-heavy pages
- Saved analysis history and authenticated workspaces
- PDF export and shareable reports
- Per-section source highlights and evaluation traces
- Automated regression fixtures for extraction and model-output contracts