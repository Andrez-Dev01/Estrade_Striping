# Estrada Striping 2.0 (Next.js)

Customer-facing rebuild of the Estrada Striping marketing site, aligned to the Relume redesign (**Midnight Blue** theme).

## Run locally

```bash
cd next-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

From the repo root you can also run `npm run dev`.

## What’s included

- Home page sections from Relume: Hero, field videos, gallery, services, reviews, FAQ, free-estimate contact form
- Mobile navigation
- `/admin-demo` static owner preview (`noindex`)
- `POST /api/quotes` lead intake (logs locally; persists to Supabase when env vars are set)

## Supabase (optional)

Copy `.env.example` to `.env.local` and add:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Create the `quote_requests` table using the SQL in `.env.example`.

## Production note

Keep deploying the legacy static site from `master` until this app is staged and approved. Develop on `estrada-2.0-development`.
