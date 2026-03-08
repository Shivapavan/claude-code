# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Commands

```bash
npm run setup        # Install deps, generate Prisma client, run migrations
npm run dev          # Start dev server with Turbopack
npm run build        # Production build
npm run lint         # ESLint
npm run test         # Vitest test suite
npm run db:reset     # Reset database
```

All `dev`/`build`/`start` scripts prepend `NODE_OPTIONS='--require ./node-compat.cjs'` for Node.js compatibility polyfills.

## Environment

- `DATABASE_URL` — set in `.env` (SQLite path)
- `ANTHROPIC_API_KEY` — loaded from `anthropic.env` at startup via `load-anthropic-env.js`

## Architecture

Next.js 15 App Router application with an Anthropic Claude chat interface.

**Frontend** (`app/chat/page.tsx`): Client component managing chat state (messages, loading, errors). Renders markdown responses via `react-markdown`.

**API** (`app/api/chat/route.ts`): POST handler that calls `@anthropic-ai/sdk` with the user's message. Uses `claude-opus-4-1-20250805` (hardcoded in route — update as needed). Returns `{ success, message, model, usage }`. GET handler returns API status.

**Database** (`prisma/`): SQLite via Prisma. Currently only a `User` model (id, email, name). Migrations tracked under `prisma/migrations/`.

**Node compat** (`node-compat.cjs`): Required polyfill shim loaded before Next.js — do not remove from scripts.

## Key Packages

- `@anthropic-ai/sdk` — direct Anthropic API client
- `@ai-sdk/anthropic` — Vercel AI SDK adapter (available if streaming needed)
- `@monaco-editor/react` — code editor component
- `react-resizable-panels` — resizable panel layouts
- `@radix-ui/react-*` — headless UI primitives
- `zod` — schema validation
- `jose` / `bcrypt` — auth utilities (JWT, password hashing)

## Testing

Uses Vitest with `@testing-library/react`. Run a single test file:

```bash
npx vitest run path/to/test.ts
```
