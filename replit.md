# Zain Manzoor & Co — Construction Website

A fully dynamic, admin-editable website for a Pakistan-based commercial construction company.

## Architecture

Monorepo (pnpm) with three artifacts:
- `artifacts/zmc-website` — React + Vite public site & admin dashboard.
- `artifacts/api-server` — Express + express-session + Drizzle ORM API.
- `artifacts/mockup-sandbox` — Component preview surface.

Shared packages:
- `lib/db` — Drizzle schema (`projects`, `services`, `content_blocks`).
- `lib/api-spec` — OpenAPI source of truth (`openapi.yaml`).
- `lib/api-zod` — Generated zod schemas.
- `lib/api-client-react` — Generated react-query hooks (with `credentials: "include"` for session cookies).

## Features

- Dark architectural theme (Asphalt Black `#1E1E1E` primary, Steel `#7F8C8D`, Logo Blue `#3C7BBE` accent, white background).
- Sticky navbar: logo, nav links, Admin login button, hamburger dropdown with category quick-links (Completed / In Progress / Upcoming / Careers).
- Home page: hero, about teaser, three project carousels (one per category, embla + autoplay + arrows), services preview, CTA strip.
- Projects: index page with all 3 categories, per-category grid pages, detailed project pages with cover hero, sidebar (client/dates/value/progress), description, scope list, and gallery.
- Services: grid + detail pages.
- Editable About, Careers (with mailto application email), Contact, Footer.
- Admin dashboard at `/admin` (login at `/admin/login`): tabbed UI for Projects (CRUD + change category), Services (CRUD), and Content (5 editable blocks: hero, about, careers, contact, footer).

## Authentication

- Single admin password gated by the `ADMIN_PASSWORD` env var (default `zmc-admin-2026` for development — set a strong value before publishing).
- Session cookie (`zmc.sid`) signed with `SESSION_SECRET` env var.
- All mutating API routes require `requireAdmin` middleware.

## Database

- PostgreSQL via Replit-managed `DATABASE_URL`.
- Schema push: `pnpm --filter @workspace/db push`.
- Seed (idempotent): `pnpm --filter @workspace/api-server exec tsx src/seed.ts`.

## Deploy (Netlify + API)

- Netlify hosts the frontend only. Deploy `artifacts/api-server` separately (Render/Railway/Fly/etc).
- Set `VITE_API_BASE_URL` in Netlify to your API URL.
- Configure API env:
  - `DATABASE_URL`
  - `ADMIN_PASSWORD`
  - `SESSION_SECRET`
  - `FRONTEND_ORIGIN=https://<your-netlify-site>`
  - `SESSION_COOKIE_SAMESITE=none`
  - `SESSION_COOKIE_SECURE=true`

## Notes

- Seed images live at `artifacts/zmc-website/public/seed/*.jpg` and are referenced as `/seed/*.jpg` in DB rows.
- `lib/api-zod/src/index.ts` re-exports generated schemas with `LoginBody` aliased to avoid name conflict with the Login operation.

## Fixes Round 2 (2026-04-23)

- Hero overlay lightened so background image is clearly visible.
- ProjectCard: admin action buttons now have solid white background and are always visible on hover; image scale uses `transition-transform` only to eliminate jitter.
- ProjectDetailPage: removed sticky positioning on Project Details card (was causing overlap with "Discuss a Project" card).
- ScrollToTop component added; navigating between pages always returns to top.
- CareersPage "Apply" button now links to `/contact` instead of `mailto:`.
- Footer is fully dynamic: Services list pulls from `/api/services` (links to `/services/:id`); contact info from `content/contact`; tagline/copyright/social links from `content/footer` (LinkedIn, Facebook, Twitter, Instagram — empty fields hide icons).
- ContactPage: added "Send us a message" CTA card and Google Maps embed with editable `mapEmbedUrl` + `mapsLink` fields in the contact content block. Default embed targets Islamabad.
- Image upload: api-server now exposes `POST /api/uploads` (admin-only, multer disk storage in `artifacts/api-server/uploads/`, max 8MB, image/* only) and `GET /api/uploads/:filename`. New `<UploadField>` component used in HeroEditor (background), ProjectFormDialog (cover), ServiceFormDialog (cover), with a separate gallery uploader inside ProjectFormDialog.
- ContentEditor extended for `footer` (LinkedIn/Facebook/Twitter/Instagram URLs) and `contact` (mapEmbedUrl + mapsLink).

