# Trounce Backend (API)

The backend is implemented as **Next.js API routes** in this repo, so you
deploy a single app to Vercel (frontend + API together). No separate backend
server or Heroku app is required.

## Environment variables

### Required

Add these to **Vercel** (Project → Settings → Environment Variables) and to
`.env.local` for local dev:

| Variable                   | Description                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------ |
| `MONGODB_URI` / `MONGO_URI`| MongoDB connection string (free M0 from [MongoDB Atlas](https://www.mongodb.com/atlas))          |
| `JWT_SECRET`               | Secret used to sign JWT tokens (any long random string — `openssl rand -hex 48` works)           |

### Optional

| Variable                              | Description                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `CRON_SECRET`                         | Protects the daily demo reset. When unset, `/api/demo/reset` refuses every request.                          |
| `GROQ_API_KEY` / `GROQ_MODEL`         | Free AI provider for caption/hashtag generation. When unset, `/api/ai/*` falls back to deterministic mocks.  |
| `NEXT_PUBLIC_SUPERADMIN_ALLOWED_IPS`  | Comma-separated IPs allowed to access the superadmin panel. When empty, all visitors are allowed (demo).    |
| `NEXT_PUBLIC_APP_URL` / `VERCEL_URL`  | Used by social OAuth redirect placeholders. Vercel sets `VERCEL_URL` automatically.                          |
| Media-API keys (Unsplash, Pexels…)    | Public, rate-limited. See `.env.example` for the full list.                                                  |

There is no `NEXT_PUBLIC_API_URL` — the frontend talks to `/api` on the same
origin, so there is nothing to configure.

## Demo login

Portfolio visitors can enter the dashboard in one click via the **Explore as
demo user** button on `/login`. The first click calls `POST /api/demo/login`,
which creates a `demo@trounce.dev` user + agency + workspace on demand and
returns a signed JWT. Safe to call repeatedly — it's idempotent. An empty demo
workspace is filled with sample accounts, posts and team members
(`src/lib/backend/demo-data.ts`).

A Vercel cron calls `GET /api/demo/reset` once a day with
`Authorization: Bearer <CRON_SECRET>`. It deletes only the demo agency's own data
and seeds it again, with post dates in the current month.

## API structure

All backend routes live under **`/api/...`** and are handled by the catch-all
route `src/app/api/[...path]/route.ts`, which forwards to handlers in
`src/lib/backend/`:

- **Demo:** `demo/login` (idempotent seed + token issue), `demo/reset` (daily cron)
- **AI:** `ai/caption`, `ai/hashtags`, `ai/transcribe` (Groq → mock fallback)
- **Users & auth:** `users`, `tempuser` (sign up, login, JWT)
- **Agency:** `agency` (get agency, upload image, workspace/user counts)
- **Workspace:** `workspace` (CRUD, accounts, counts)
- **Super Admin:** `superAdmin` (agencies, workspaces, users, payment plans)
- **Members:** `members` (per workspace)
- **Posts:** `posts` (create post, get monthly posts)
- **Payment:** `payment-plan`, `stripe` (stripe is a demo placeholder — accepts any card)
- **Social:** `facebook`, `twitter`, `linkedin` (OAuth placeholders for demo)

Uploaded agency images are stored in MongoDB and served at
**`/uploads/agency-image/:id`**.

## Local development

1. Set `MONGODB_URI` and `JWT_SECRET` in `.env.local`.
2. `npm install && npm run dev` — the app is at `http://localhost:3000`.
3. Click **Explore as demo user** on `/login` to skip registration.

## Deploying to Vercel

1. Push the repo and import it into Vercel.
2. Add `MONGODB_URI` and `JWT_SECRET` as environment variables.
3. (Optional) add `GROQ_API_KEY` to enable real AI caption generation.
4. Deploy — a single Vercel deployment serves both the Next.js app and the API.

## Superadmin access

First-time seed: insert a user document into the `users` collection with
`isSuperAdmin: true` and a bcrypt-hashed password (10 rounds). Then log in at
`/superadminlogin`. In the demo deploy the `NEXT_PUBLIC_SUPERADMIN_ALLOWED_IPS`
allowlist is empty, which means the page is reachable by any visitor — this is
intentional so reviewers can see the admin UI. Lock it down in a real
deployment by setting that variable.
