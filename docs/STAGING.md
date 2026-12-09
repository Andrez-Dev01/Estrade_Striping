# Staging the Estrada 2.0 Next.js app on Render

**Do not change the existing production Render service that deploys `master`.**  
That service serves the live static site (`index.html`, `gallarey/`, etc.).

Staging is a **separate** Web Service that builds the app in `next-app/` from `estrada-2.0-development` (or a feature branch).

## 1. Create a new Render Web Service

1. In [Render Dashboard](https://dashboard.render.com/) → **New** → **Web Service**.
2. Connect the `Andrez-Dev01/Estrade_Striping` GitHub repo.
3. Configure:
   - **Name:** `estrada-striping-2-staging` (or similar)
   - **Branch:** `estrada-2.0-development`
   - **Root Directory:** `next-app`
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
4. (Optional) Use Blueprint deploy from `next-app/render.yaml` **only** when creating this new staging service — never against the production static service.

## 2. Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `NODE_VERSION` | Recommended | `20` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Staging URL, e.g. `https://estrada-striping-2-staging.onrender.com` |
| `SUPABASE_URL` | Optional | Quote persistence; without it, leads log to Render logs |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-only; never expose as `NEXT_PUBLIC_*` |

## 3. Supabase (optional for staging)

1. Create a free Supabase project.
2. Run the SQL in `next-app/supabase/migrations/001_quote_requests.sql`.
3. Copy Project URL → `SUPABASE_URL`.
4. Copy **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`.
5. Redeploy the staging service.

Until those are set, `POST /api/quotes` still succeeds and writes `[quote_request]` lines to the service logs.

## 4. Smoke-check after deploy

- `/` — Home sections load (hero video, gallery, services, form)
- `/admin-demo` — static owner preview
- `POST /api/quotes` — submit the contact form; expect success toast
- Confirm production (`master` static site) is unchanged

## 5. Cutover (later — not now)

Only after client review: wire the custom domain to the Next.js service and merge into `master` under an explicit cutover plan. Keep legacy root static files until that approval.
