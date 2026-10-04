# Ihsan Website

Marketing site and feedback portal for the Ihsan iOS app. Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Supabase.

## Stack

- **Framework**: Next.js 15 App Router, React 19, TypeScript
- **Styling**: Tailwind CSS + custom glass design system
- **Animation**: Framer Motion
- **Database**: Supabase (Postgres) via service-role client
- **Email**: Gmail SMTP via Nodemailer (bug screenshots attached, not stored)
- **Observability**: Vercel Analytics + Speed Insights
- **Hosting**: Cloudflare Workers via OpenNext

## Quick start

```bash
npm install
cp .env.local .env.local  # populate the values below
npm run dev
```

Open http://localhost:3000.

### Environment variables (`.env.local`)

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Base URL used inside notification emails to build the `Open in admin: <url>/admin?highlight=…` deep links. Localhost in dev, production URL in prod. |
| `SUPABASE_URL` | Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Service-role key — server-only, bypasses RLS. Never expose. |
| `ADMIN_PASSWORD` | What you type at `/admin/login`. |
| `ADMIN_SESSION_SECRET` | 32+ char random string used to sign the admin session cookie. Rotate to log all admins out. |
| `GMAIL_USER` | Gmail address that sends notifications (e.g. `ihsanreach@gmail.com`). Requires 2FA + an [App Password](https://myaccount.google.com/apppasswords). |
| `GMAIL_APP_PASSWORD` | The 16-character Gmail app password. |
| `FEATURE_REQUEST_NOTIFY_TO` | Recipient address — defaults to `ihsanreach@gmail.com`. |
| `FEATURE_REQUEST_NOTIFY_FROM_NAME` | Display name in the `From:` header. |

## Database setup (one-time)

In the Supabase SQL editor, run [`supabase/schema.sql`](supabase/schema.sql) then [`supabase/seed.sql`](supabase/seed.sql). Re-running seeds is idempotent.

RLS can stay enabled on both tables — the server uses the service-role key, which bypasses RLS.

## Routes

### Public
- `/` — home (hero, phone showcase, download CTA)
- `/about` — story + Hadith of Jibrīl + principles + timeline
- `/privacy` — privacy policy
- `/feature-request` — browse / vote / comment / submit; list + board views

### Admin (hidden)
- `/admin/login` — password form; not linked anywhere on the public site
- `/admin` — dashboard. Returns a real 404 to unauthenticated visitors. Status changes, replies, delete, plus `?highlight=<id>` deep-link from emails.

### API
- `POST /api/feature-requests` — create request (JSON, or multipart when a bug screenshot is attached)
- `POST /api/feature-requests/[id]/vote` — upvote/downvote
- `POST /api/feature-requests/[id]/comments` — add public comment
- `POST /api/admin/login` / `POST /api/admin/logout` — admin session
- `PATCH /api/admin/feature-requests/[id]` — update status (admin)
- `DELETE /api/admin/feature-requests/[id]` — remove request (admin)
- `POST /api/admin/feature-requests/[id]/comments` — reply as Ihsan team (admin)
- `GET /api/keepalive` — cheap one-row read for an external cron to keep the Supabase free-tier project from auto-pausing

## Notifications

Every interaction emails `FEATURE_REQUEST_NOTIFY_TO`:
- **New submission** — body, label, attribution; bug screenshots are attached and never persisted.
- **Comment / reply** — sender and body.
- **Upvote** — fires on every `+1` (downvotes are silent).

Each email contains an `Open in admin: <NEXT_PUBLIC_SITE_URL>/admin?highlight=<id>` link.

## Folder structure

```
src/
├── app/
│   ├── layout.tsx               # Root layout, Vercel Analytics + Speed Insights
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
    ├── feature-requests-email.ts# Gmail SMTP notifications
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

- **Palette**: deep ink black (`ink.950` → `ink.700`) + warm gold (`gold.200` → `gold.600`). See `tailwind.config.ts`.
- **Material**: backdrop-blur glass cards (`<GlassCard>`), subtle borders, soft inner highlights.
- **Motion**: Framer Motion for hero/section reveals, page-enter fade-up (`<PageEnter>`), autoplay feature rotation, hover micro-interactions.
