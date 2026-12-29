<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Picocars Web — Agent Guidelines

## Project Overview
Web platform for **Picocars** (car dealership + body & paint shop).
Phase 1 goal: build a solid Next.js web application with a public catalog, vehicle detail view, an authenticated `/admin` panel, and a clean backend API backed by Supabase.

**Out of scope for Phase 1:** Telegram bot, WhatsApp integrations, n8n webhooks, voice/AI bulk import. Do NOT build or touch those yet.

## Tech Stack
- **Framework:** Next.js `16.2.11` (App Router) + React `19.2.4`
- **Compiler:** React Compiler enabled (`reactCompiler: true` in `next.config.ts`)
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `^4` (`@tailwindcss/postcss`)
- **Linting:** ESLint `^9` (`eslint-config-next` `16.2.11`)
- **Database & Auth (to be connected):** Supabase (PostgreSQL + Auth + Storage / future R2) — `@supabase/supabase-js` and `@supabase/ssr` are NOT installed yet.

## Current Repository Structure
- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx` — Home / root layout
- `src/app/chapa-pintura/page.tsx` — Body & paint service page
- `src/app/compraventa/page.tsx` — Public catalog page
- `old-html/` — Legacy static HTML reference (`index.html`, `compraventa.html`, `chapa-pintura.html`, `detalleCoches.html`, `js/catalogo.js`, and 10 reference images under `old-html/img/`). **Treat as read-only reference**; do not break or delete it without explicit approval.
- `public/` — Currently contains only default Next.js SVGs. Local assets moved from `old-html/img/` should be copied cleanly into `public/img/` (or served from Storage once connected).

## Planned Routes (Phase 1)
- `/compraventa/[id]` — Vehicle detail page (replacing `old-html/detalleCoches.html`)
- `/admin` — Protected dashboard for creating, editing, publishing, and deleting vehicles + managing images
- `/api/admin/vehicles` — Single REST gateway for vehicle CRUD and validation (future bots/automations will call this same endpoint to create drafts)

## Database Schema (Supabase)
Tables already exist in `public`:
- `vehicles`: [PENDIENTE — pegar columnas reales, tipos, defaults y constraints desde SQL Editor]
- `vehicles_images`: [PENDIENTE — pegar columnas reales, clave foránea a `vehicles` y orden de imágenes]
- RLS policies: [PENDIENTE — pegar salida de `pg_policies`]
- Storage bucket: [PENDIENTE — indicar nombre del bucket y si es público o privado]

**Important data rule:** Images MUST always be linked strictly via foreign key to the specific `vehicle_id` (never by "most recently created vehicle").

## Verification Commands
Run these before considering any task complete:
1. `npm run lint`
2. `npx tsc --noEmit`
3. `npm run build`

## Workflow & Security Rules
- Always work on a feature branch (`feat/...`), never commit directly to `main`.
- Keep changes small, scoped to the current task, and explain what files were modified.
- NEVER commit, print, or modify `.env*` files. Only reference variable names (e.g. `NEXT_PUBLIC_SUPABASE_URL`).
- NEVER expose `SUPABASE_SERVICE_ROLE_KEY` or admin secrets in Client Components (`"use client"`) or `NEXT_PUBLIC_*` variables.
- When adding external image domains (Supabase Storage / R2), update `images.remotePatterns` in `next.config.ts`.
- Read `src/app/compraventa/page.tsx` and `old-html/js/catalogo.js` before changing vehicle types or UI structure.
- Always follow Next.js 16 docs in `node_modules/next/dist/docs/` before introducing App Router APIs (`params`, `cookies`, `headers`, caching, Route Handlers).