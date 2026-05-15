# Ihsan Website

Marketing site for the Ihsan iOS app. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Folder structure

```
src/
├── app/                       # Next.js App Router pages
│   ├── layout.tsx             # Root layout (Navbar, Footer, ambient bg)
│   ├── page.tsx               # Home page
│   ├── globals.css            # Tailwind base + global styles
│   ├── feature-request/       # /feature-request page (stub for Phase 2 form)
│   └── privacy/               # /privacy page (stub)
│
├── components/
│   ├── ui/                    # Reusable design-system primitives
│   │   ├── GlassCard.tsx
│   │   ├── Button.tsx
│   │   └── AmbientBackground.tsx
│   ├── layout/                # Top-level layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── DownloadButton.tsx
│   │   └── FloatingDownloadCTA.tsx
│   └── home/                  # Home-page-specific sections
│       ├── Hero.tsx
│       ├── PhoneShowcase.tsx  # Phone + orbiting feature pills / mobile carousel
│       ├── PhoneFrame.tsx
│       └── FeatureOrb.tsx
│
└── lib/                       # Pure-data and helpers (no React)
    ├── constants.ts           # Site config: name, tagline, App Store URL, email
    ├── features.ts            # Feature data shown in the home showcase
    └── cn.ts                  # `cn()` className helper
```

## Placeholders to update

The following are marked with `TEMP` comments in code:

- `src/lib/constants.ts` — `tagline`, `description`, `email`, `appStoreUrl`
- `src/lib/features.ts` — feature copy and icons
- `src/app/privacy/page.tsx` — privacy policy body
- `public/icon.png` — drop the app icon here; it's referenced by the root layout

## Future phases

- **Phase 2** — feature-request form with backend (Next.js API route + DB/email service).
- **Phase 3** — analytics, blog/changelog, possibly auth for tracking requests.

Backend will live alongside the frontend in `src/app/api/*` (Next.js API routes), keeping a single deployable surface.

## Design system

- **Palette**: deep ink black (`ink.950` → `ink.700`) + warm gold (`gold.200` → `gold.600`). See `tailwind.config.ts`.
- **Material**: backdrop-blur glass cards (`<GlassCard>`), subtle borders, soft inner highlights.
- **Motion**: Framer Motion for hero/section reveals, autoplay feature rotation, hover micro-interactions.
