# Ihsan Website

The website for [Ihsan](https://apps.apple.com/us/app/ihsan/id6498401513), a prayer-times iOS app with 1,000+ downloads. Live at **[ihsanpath.com](https://www.ihsanpath.com)**.

It has two parts: a marketing site for the app, and a public feature-request board where users submit ideas and bug reports, vote and comment, with a hidden admin dashboard for replying and updating status.

## Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS with a custom glass design system
- **Animation**: Framer Motion
- **Database**: Supabase (Postgres), queried server-side with the service-role key
- **Email**: Resend API for admin notifications (bug screenshots are attached, never stored)
- **Auth**: HMAC-signed session cookies for the admin dashboard
- **Hosting**: Cloudflare Workers via OpenNext, deployed by GitHub Actions on every push to `main`

## Quick start

```bash
npm install
# create .env.local with the values below
npm run dev
```

Open http://localhost:3000.

### Environment variables (`.env.local`)

| Var | Purpose |
|---|---|
| `SITE_URL` | Base URL used in notification emails to build `Open in admin: <url>/admin?highlight=<id>` links. Localhost in dev, the production URL in prod. |
| `SUPABASE_URL` | Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Service-role key. Server-only; it bypasses RLS, so never expose it. |
| `ADMIN_PASSWORD` | The password for `/admin/login`. |
| `ADMIN_SESSION_SECRET` | 32+ character random string that signs the admin session cookie. Rotate it to log every admin out. |
| `RESEND_API_KEY` | Resend API key. Without it, emails are skipped and logged. |
| `FEATURE_REQUEST_NOTIFY_TO` | Who receives notifications. Defaults to the app's support address. |
| `FEATURE_REQUEST_NOTIFY_FROM` | The `From:` header, e.g. `Ihsan <onboarding@resend.dev>`. |

## Database setup (one-time)

In the Supabase SQL editor, run [`supabase/schema.sql`](supabase/schema.sql) then [`supabase/seed.sql`](supabase/seed.sql). Re-running seeds is idempotent.

RLS can stay enabled on both tables: the server uses the service-role key, which bypasses RLS.

## Routes

### Public
- `/`: home (hero, phone showcase, download CTA)
- `/about`: story + Hadith of Jibrīl + principles + timeline
- `/privacy`: privacy policy
- `/feature-request`: browse / vote / comment / submit; list + board views

### Admin (hidden)
- `/admin/login`: password form; not linked anywhere on the public site
- `/admin`: dashboard. Returns a real 404 to unauthenticated visitors. Status changes, replies, delete, plus `?highlight=<id>` deep-link from emails.

### API
- `POST /api/feature-requests`: create request (JSON, or multipart when a bug screenshot is attached)
- `POST /api/feature-requests/[id]/vote`: upvote/downvote
- `POST /api/feature-requests/[id]/comments`: add public comment
- `POST /api/admin/login` / `POST /api/admin/logout`: admin session
- `PATCH /api/admin/feature-requests/[id]`: update status (admin)
- `DELETE /api/admin/feature-requests/[id]`: remove request (admin)
- `POST /api/admin/feature-requests/[id]/comments`: reply as Ihsan team (admin)
- `GET /api/keepalive`: cheap one-row read for an external cron to keep the Supabase free-tier project from auto-pausing

## Notifications

Every interaction emails `FEATURE_REQUEST_NOTIFY_TO`:
- **New submission**: body, label, attribution; bug screenshots are attached and never persisted.
- **Comment / reply**: sender and body.
- **Upvote**: fires on every `+1` (downvotes are silent).

Each email contains an `Open in admin: <SITE_URL>/admin?highlight=<id>` link.

## Folder structure

```
src/
├── app/
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home
│   ├── about/                   # /about
│   ├── privacy/                 # /privacy
│   ├── feature-request/         # /feature-request
│   ├── admin/                   # /admin + /admin/login (gated)
│   └── api/                     # API routes (public + admin + keepalive)
│
├── components/
│   ├── ui/                      # Design-system primitives (GlassCard, PageEnter, etc.)
│   ├── layout/                  # Navbar, Footer, FloatingDownloadCTA
│   ├── home/                    # Hero, PhoneShowcase, etc.
│   ├── about/                   # Principles, Timeline
│   ├── feature-request/         # Cards, SubmitForm, FeatureDetail
│   └── admin/                   # AdminApp, AdminFeatureRow, AdminLoginForm
│
└── lib/
    ├── supabase.ts              # Service-role client (server-only)
    ├── feature-requests.ts      # Types + label/status metadata
    ├── feature-requests-store.ts# Supabase queries
    ├── feature-requests-email.ts# Resend email notifications
    ├── admin-auth.ts            # HMAC-signed session cookies
    ├── constants.ts             # Site config
    └── ...                      # cn, features, timeline
supabase/
├── schema.sql
└── seed.sql
```

## Deployment

The site runs on Cloudflare Workers (the `ihsan-website` Worker, serving
www.ihsanpath.com), built with OpenNext. `.github/workflows/deploy.yml`
builds and deploys on every push to `main`.

One-time setup, in the Cloudflare account that owns ihsanpath.com:

1. Create an API token from the **Edit Cloudflare Workers** template.
2. Add two repository secrets: `CLOUDFLARE_API_TOKEN` and
   `CLOUDFLARE_ACCOUNT_ID` (from the account's Workers & Pages overview).
3. Runtime secrets (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`,
   `RESEND_API_KEY`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`) are Worker
   secrets, set once with `npx wrangler secret put <NAME>`. Deploys keep them.

To deploy by hand instead: `npm run cf:build && npm run cf:deploy`.

The keepalive workflow pings `/api/keepalive` every 3 days so the Supabase
free-tier project doesn't pause.

## Design system

- **Palette**: deep ink black (`ink.950` to `ink.700`) + warm gold (`gold.200` to `gold.600`). See `tailwind.config.ts`.
- **Material**: backdrop-blur glass cards (`<GlassCard>`), subtle borders, soft inner highlights.
- **Motion**: Framer Motion for hero/section reveals, page-enter fade-up (`<PageEnter>`), autoplay feature rotation, hover micro-interactions.
