# AI Internals

This folder defines the internal hint pipeline for Code Ally.

## Goal

Take user-provided code context and return intuition hints, not exact code.

## Flow

1. Collect the user context.
2. Normalize and inspect the code shape.
3. Detect likely language, structure, async boundaries, and API usage.
4. Generate short hints that explain what to inspect next.
5. Avoid full solutions, exact snippets, or copy-paste code.

## API

- `POST /ai/hints`
- `GET /ai/health`
- `GET /ai/overview`

## Output policy

- Give hints and debugging direction only.
- Do not return exact code.
- Do not fabricate hidden model behavior.
- Keep responses brief and useful.