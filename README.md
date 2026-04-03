# SceneFlow

Marketing landing page for `SceneFlow`, built with Next.js 16 and Supabase email/password authentication.

## Stack

- Next.js 16.2.2
- React 19
- Tailwind CSS 4
- Supabase SSR auth

## Environment

Create `.env.local` with:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

## Auth Routes

The app includes these auth flows:

- `/signup`
- `/login`
- `/forgot-password`
- `/reset-password`
- `/auth/callback`
- `/logout`

## Development

```bash
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```
