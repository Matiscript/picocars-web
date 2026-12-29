<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Picocars Web — Agent Guidelines

## Product Scope (Phase 1)
Car dealership storefront + body & paint shop (`chapa-pintura`) web app.
- **Priority:** Backend & data flow first. Keep the current visual aesthetic intact; do NOT redesign pages unless explicitly asked.
- **Public pages:** `/` (home), `/compraventa` (catalog), `/compraventa/[id]` (vehicle detail), `/chapa-pintura` (services + WhatsApp quote contact).
- **Admin:** `/admin` protected via Supabase Auth (email + password, multiple admin accounts, public signups disabled) to manage vehicles and photos.
- **Storage:** Use Supabase Storage behind a single helper (`src/lib/storage.ts`) so it can be swapped to Cloudflare R2 later if needed.
- **Out of scope for Phase 1:** Interactive paint/bodywork quote calculator, Telegram/WhatsApp bots, n8n webhooks, AI/voice bulk imports, visual redesign.

## Tech Stack
- Next.js `16.2.11` (App Router), React `19.2.4`, `reactCompiler: true` in `next.config.ts`
- TypeScript `^5`, Tailwind CSS `^4`, ESLint `^9`
- Planned backend: Supabase (`@supabase/supabase-js`, `@supabase/ssr` — not installed yet)

## Repo Layout
- `src/app/` — App Router (`layout.tsx`, `globals.css`, `page.tsx`, `chapa-pintura/page.tsx`, `compraventa/page.tsx`)
- `old-html/` — Legacy static HTML reference (`detalleCoches.html`, `js/catalogo.js`, `img/`). Read-only; do NOT modify or delete.
- `public/` — Static assets (currently default Next.js SVGs).

## Database Schema (Supabase — `public`)
- `public.vehiculos`: `id` (uuid PK), `created_at` (timestamptz), `marca` (text), `modelo` (text), `"año"` (smallint), `kms` (int), `precio` (numeric), `tipomotor` (`public.tipomotores` enum), `vendido` (bool, default `false`), `potencia` (smallint, CHECK `> 0`), `matricula` (text).
- `public."vehiculo-fotos"`: `id` (bigint identity PK), `created_at` (timestamptz), `vehiculo_id` (uuid FK → `vehiculos.id` ON UPDATE/DELETE CASCADE), `foto_url` (text).
- Enum `public.tipomotores`: `'gasolina' | 'diesel' | 'hibrido' | 'electrico'` (all lowercase, no accents).
- RLS policies: `rowsecurity = true` on both `vehiculos` and `vehiculo-fotos`. Public `SELECT` enabled for catalog (`anon`/`authenticated`); write policies pending Phase 1 `/admin` block. `matricula` excluded from public queries.
- Storage bucket: `vehiculos` (public).

## Data & Security Rules
- Always quote `"año"` and `"vehiculo-fotos"` in raw SQL. Send `null` (never `0`) when `potencia` is empty.
- Link photos strictly via `vehiculo_id`. When deleting a vehicle, also remove its physical files from Storage on the server.
- Exclude `matricula` from public `SELECT` queries unless explicitly requested (admin only).
- Do NOT alter the existing DB schema (`ALTER TABLE`, rename/drop columns) without explicit approval; output SQL for the user to run manually if a change is needed.
- NEVER commit, print, or modify `.env*` files. Only reference variable names (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
- NEVER expose `SUPABASE_SERVICE_ROLE_KEY` in Client Components (`"use client"`) or `NEXT_PUBLIC_*`.
- Update `images.remotePatterns` in `next.config.ts` when loading external image URLs.

## Workflow & Checks
- Work on a new branch (`feat/...`), never push directly to `main`.
- Keep changes minimal and scoped to the task. Read `node_modules/next/dist/docs/` before using Next.js 16 APIs.
- Before finishing any task, run: `npm run lint`, `npx tsc --noEmit`, `npm run build`.