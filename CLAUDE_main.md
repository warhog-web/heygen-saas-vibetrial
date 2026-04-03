# CLAUDE_main.md

## Project Vision & Context

### What this app is
- `SceneFlow` is a marketing site plus auth entry point for an AI avatar video operations product.
- The site is not a generic SaaS starter. It should present a clear operational product for teams shipping recurring video campaigns.
- The homepage is a marketing landing page designed to push users into account creation via Supabase email/password auth.

### Why it exists
- The product promise is: turn one campaign brief into repeatable, approved, channel-ready avatar video outputs.
- The target users are lean growth, lifecycle, product marketing, support, onboarding, and customer education teams.
- The app should communicate operational clarity: scripting, review, approvals, variants, and distribution in one workflow.

### Current product posture
- The current build is a polished landing page with authentication flows.
- A previous waitlist flow existed but was intentionally removed in favor of full auth.
- Logged-out users should be guided to `Sign up` / `Login`.
- Logged-in users should see an auth-aware header with avatar menu and `Logout`.

## Tech Stack & Blueprint

### Core stack
- Next.js `16.2.2` using App Router.
- React `19.2.4`.
- TypeScript.
- Tailwind CSS `4`.
- Supabase SSR auth with `@supabase/ssr` and `@supabase/supabase-js`.
- UI primitives from local `components/ui/*` files built on `radix-ui`.

### Key architectural decisions
- Follow Next.js 16 docs in `node_modules/next/dist/docs/` before making framework-level changes.
- Use `proxy.ts`, not deprecated `middleware.ts`.
- Use Supabase SSR auth patterns based on the official examples and current docs.
- Use `getClaims()` in proxy session refresh, not `getUser()` for that layer.
- Keep logout as a server component page at `/logout`.
- Auth callback uses `exchangeCodeForSession(code)` and optional `next` redirect handling.
- Do not modify Supabase email templates for this flow.

### Current auth file map
- `lib/supabase/client.ts`: browser Supabase client.
- `lib/supabase/server.ts`: server Supabase client with cookie wiring.
- `lib/supabase/proxy.ts`: session refresh helper.
- `proxy.ts`: root Next.js proxy hook.
- `app/auth/callback/route.ts`: code exchange route.
- `app/login/page.tsx`
- `app/signup/page.tsx`
- `app/forgot-password/page.tsx`
- `app/reset-password/page.tsx`
- `app/logout/page.tsx`

### Current landing page structure
- `components/landing/header.tsx`
- `components/landing/user-menu.tsx`
- `components/landing/hero.tsx`
- `components/landing/features.tsx`
- `components/landing/pricing.tsx`
- `components/landing/footer.tsx`
- `app/page.tsx` composes the landing sections and pulls auth state server-side.

## Vibe & Design Preferences

### Overall visual direction
- Avoid generic SaaS UI and “AI slop”.
- The brand should feel intentional, premium, operational, and slightly editorial.
- Current direction is warm neutrals plus deep charcoal, with orange as the action accent.
- No purple bias.
- No lazy default dark-mode aesthetic; preserve the current warm-light brand language unless explicitly changed.

### Design principles
- One strong promise above the fold.
- Visual hierarchy must feel tight and deliberate.
- Strong typography, not airy startup fluff.
- Operational product framing over vague AI messaging.
- Cards and panels should have a clear purpose, not decorative clutter.
- Hero graphics should feel like productized workflow previews, not abstract filler.

### Spacing and composition expectations
- Watch visual rhythm carefully. Uneven vertical spacing gets noticed.
- Preserve consistent gaps between stacked content blocks.
- Big headlines need enough line-height to breathe without losing density.
- Form layouts should not jump when errors/success messages appear.
- Supporting panels in the hero should read as a coherent system, not disconnected boxes.

## Initial Instructions & Goals

### Original mission
- Build a marketing landing page for a Next.js 16 App Router app.
- Add full Supabase email/password authentication.
- Use official Supabase auth patterns rather than custom inventions.

### Required landing sections
- Sticky header with logo, center nav, auth-aware right side.
- Hero with left-side headline/CTA and right-side product/graphic composition.
- Features grid with 6 cards.
- Pricing with 3 tiers and one highlighted recommendation.
- Footer with multi-column links and social icons.

### Required auth behavior
- Signup:
  - Email/password form on `/signup`.
  - Use `supabase.auth.signUp()`.
  - Use `emailRedirectTo` pointing to `/auth/callback`.
- Login:
  - Email/password form on `/login`.
  - Use `supabase.auth.signInWithPassword()`.
- Logout:
  - `/logout` is a server component.
  - Sign out and redirect home.
- Forgot/reset password:
  - Request reset from `/forgot-password`.
  - Use `resetPasswordForEmail()` with `next=/reset-password`.
  - Update password on `/reset-password` with `updateUser({ password })`.

## Development Rules

### Coding style
- Prefer functional React components.
- Prefer server components unless client behavior is required.
- Use TypeScript everywhere.
- Use Tailwind utility classes for styling.
- Keep solutions pragmatic and production-oriented.
- Do not over-engineer.
- Keep comments sparse and only where they add real clarity.

### UI conventions
- Reuse local UI primitives from `components/ui/*`.
- Preserve the established typography, spacing, and color language unless making a deliberate design improvement.
- Prefer rounded, structured, editorial-feeling layouts over default dashboard styling.
- Auth pages should feel like part of the same brand system as the homepage.

### Supabase rules
- Follow official SSR auth patterns closely.
- Do not add unnecessary token-hash/template complexity.
- Do not move logout to a client effect flow.
- Keep session refresh in `proxy.ts`.
- Environment variables currently in use:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Known issues / context
- A hydration mismatch warning appeared in dev because a browser extension injected `__processed_*` attributes into `<body>`.
- `suppressHydrationWarning` was added to the root `<body>` to avoid noisy false-positive overlay warnings caused by extensions.
- There was a signup form bug around `event.currentTarget.reset()` after async work; it was fixed by storing `form` before awaits.
- If a weird dev-only issue appears first, consider stale dev state or `.next` issues before rewriting working auth code.

### Naming and structure
- Keep landing sections in `components/landing/`.
- Keep Supabase helpers in `lib/supabase/`.
- Prefer descriptive component names matching the route/section purpose.
- Use `createClient` as the exported helper name for Supabase browser/server clients.

## Build, Test, and Run

### Commands
```bash
npm run dev
npm run lint
npm run build
```

### Validation standard
- Always run `npm run lint` and `npm run build` after meaningful UI or auth changes.
- If the dev server behaves oddly, hard refresh and confirm you are hitting the latest compiled page.

## Current State Snapshot

### What is done
- Landing page is implemented and split into reusable sections.
- Supabase auth flow is implemented end-to-end for login, signup, logout, forgot password, and reset password.
- Header is auth-aware.
- Build and lint are passing.

### What to protect
- Do not regress the official Supabase SSR auth structure.
- Do not reintroduce the old waitlist flow unless explicitly requested.
- Do not flatten the current design back into a generic starter layout.

### What future agents should optimize for
- Preserve the current brand direction.
- Improve polish through better hierarchy, spacing, and real product-feeling UI.
- Keep auth flows simple and official.
- Maintain momentum without adding unnecessary abstraction.
