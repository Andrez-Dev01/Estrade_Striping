# Estrada Striping 2.0 (Next.js)

Customer-facing rebuild of the Estrada Striping marketing site, aligned to the Relume redesign (**Midnight Blue** theme: blue `#2563EB`, orange `#F2620C`, asphalt `#0D1117`, Outfit + Inter).

## Run locally

```bash
cd next-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

From the repo root you can also run `npm run dev`.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## What’s included

- Home page sections from Relume: Hero, field videos, gallery, services, reviews, FAQ, free-estimate contact form
- Mobile navigation + sticky mobile call / form CTA
- `/admin-demo` static owner preview (`noindex`)
- `POST /api/quotes` lead intake with validation, honeypot, and per-IP rate limiting
- `robots.ts` / `sitemap.ts` for SEO basics
- LocalBusiness JSON-LD on every page

## Supabase setup (quote storage)

Quotes work **without** Supabase: the API logs `[quote_request]` to the server console. Persist leads when you are ready:

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run:

   [`supabase/migrations/001_quote_requests.sql`](./supabase/migrations/001_quote_requests.sql)

3. Copy `.env.example` → `.env.local` and fill:

   ```bash
   SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. Restart `npm run dev`. Submit the contact form; the API response should include `"stored":"supabase"`.

**Security notes**

- Use the **service_role** key only on the server (Render env / `.env.local`). Never prefix it with `NEXT_PUBLIC_`.
- Row Level Security is enabled with **no public policies** — inserts go through this API only.
- Form protections: required fields, length caps, phone digit sanity, allowlisted services, honeypot (`company`), ~8 requests / 15 min / IP.

## Staging on Render

See [`../docs/STAGING.md`](../docs/STAGING.md). Summary:

- **Separate** Web Service (do not touch the live `master` static site)
- Root Directory: `next-app`
- Build: `npm install && npm run build`
- Start: `npm start`
- Branch: `estrada-2.0-development`

Blueprint reference: [`render.yaml`](./render.yaml).

## Production note

Keep deploying the legacy static site from `master` until this app is staged and approved. Develop on `estrada-2.0-development`. Do not delete root `index.html` / `gallarey/` until cutover is approved.
