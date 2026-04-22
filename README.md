# Trounce — Social Media Management Platform

A multi-tenant social-media scheduler: agencies → workspaces → team members
→ scheduled posts, with a Create-Post flow (AI caption + hashtags + stock
media library), a calendar, a settings area, and a full superadmin panel.

> **Portfolio rebuild.** I worked on this app as a **frontend developer**.
> The original production backend was a separate service owned by the company,
> which I don't have access to for this public demo. To make the app runnable
> end-to-end on a free stack, I added a lightweight self-hosted backend
> (Next.js API routes + MongoDB) under [`src/lib/backend/`](src/lib/backend/)
> that implements just enough of the original API to exercise every screen.
> Everything the user touches — the frontend, the UX, the state management,
> the forms, the layouts — is the frontend work I'm showcasing.

## Live demo

https://<your-vercel-domain>.vercel.app

Two zero-friction entry points for visitors:

- **User dashboard** — on `/login`, click **Explore as demo user**. No signup,
  no email required. A demo account with an agency and workspace is seeded on
  first click.
- **Superadmin panel** — on `/superadminlogin`, click **Explore as demo
  superadmin**. No password, no captcha. You can also reach it from the
  "Try superadmin" button in the demo-mode banner on the user dashboard.

## Tech stack

| Layer         | Tools                                                                    |
| ------------- | ------------------------------------------------------------------------ |
| Framework     | Next.js 15 (App Router), React 19, TypeScript 5                          |
| Styling       | Tailwind v4, shadcn/ui, Radix primitives, `tw-animate-css`, Framer Motion |
| Data fetching | TanStack React Query, Axios                                              |
| State         | Zustand (persist), React Hook Form + Zod                                 |
| Demo backend  | Next.js API routes, Mongoose, JWT (jsonwebtoken), bcryptjs                |
| Database      | MongoDB Atlas (free tier)                                                |
| AI            | Groq (free, OpenAI-compatible) with deterministic mock fallback           |
| Media search  | Unsplash, Pexels, Pixabay, Giphy, Openverse (public APIs)                 |
| Deploy        | Vercel                                                                    |

## Features

- **Auth** — email/password signup + login, JWT session, persistent via `localStorage`
- **Dashboard** — workspace switcher, analytics placeholders, nav sidebar
- **Create post** — multi-platform selector, media upload, stock-media library tabs, emoji picker, voice-note recording, AI caption + hashtag generation, schedule-to-calendar
- **Calendar** — monthly view of scheduled posts per workspace
- **Accounts** — connect Facebook / Twitter / LinkedIn (mocked — see below)
- **Team** — invite members, role management
- **Settings** — profile, agency logo upload, password update, theme editor with custom colour picker
- **Superadmin panel** — agencies / workspaces / users / payment plans CRUD with IP allowlist gate
- **Marketing site** — home, pricing, testimonials, integrations, help center, contact, privacy/terms

## What's mocked vs. real

Because this is a portfolio deploy on a free stack, anything that required a
paid account or a real OAuth app is mocked. The UI flows are fully wired:

| Feature              | In this demo                                                                  |
| -------------------- | ----------------------------------------------------------------------------- |
| Payments (Stripe)    | Demo form accepts any input, returns success. No real card processing.        |
| Social OAuth         | Connecting Facebook / Twitter / LinkedIn creates a mock `SocialAccount` row. No OAuth round-trip. |
| Email / magic link   | No mail service — the signup page surfaces a "Continue registration" button instead. |
| AI caption / hashtags | Uses Groq's free tier when `GROQ_API_KEY` is set; falls back to deterministic mock output otherwise. |
| Voice-to-text        | Placeholder message (Whisper isn't on the Groq free tier).                    |
| Superadmin IP gate   | Bypassed when `NEXT_PUBLIC_SUPERADMIN_ALLOWED_IPS` is empty (this demo). In a real deployment, set that variable to restrict access. |

A small "Demo mode" banner in the dashboard explains this to visitors.

## Local setup

```bash
git clone https://github.com/<you>/trounce.git
cd trounce
cp .env.example .env.local
# fill MONGODB_URI and JWT_SECRET in .env.local
npm install
npm run dev
```

Open http://localhost:3000 and click **Explore as demo user**.

### Required environment variables

| Variable       | Description                                                              |
| -------------- | ------------------------------------------------------------------------ |
| `MONGODB_URI`  | MongoDB connection string. The free M0 tier at [MongoDB Atlas](https://www.mongodb.com/atlas) is plenty. |
| `JWT_SECRET`   | Any long random string. `openssl rand -hex 48` is fine.                  |

### Optional

| Variable         | Description                                                            |
| ---------------- | ---------------------------------------------------------------------- |
| `GROQ_API_KEY`   | Free key from [console.groq.com](https://console.groq.com) — enables real AI captions. Without it, mocks are used. |
| `NEXT_PUBLIC_*` media keys | Unsplash / Pexels / Pixabay / Giphy keys. See `.env.example`. |

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import the project into Vercel.
3. Add `MONGODB_URI` and `JWT_SECRET` in Project → Settings → Environment Variables.
4. Deploy. The same deployment serves both the Next.js app and the API — no
   separate backend server to host.

## Project structure

```
src/
├── app/
│   ├── (auth)/          login, signup, billing, OAuth callbacks
│   ├── (dashboard)/     dashboard, create, calendar, accounts, team, settings
│   ├── (web)/           marketing site (home, pricing, help, contact, …)
│   ├── superadmin/      multi-tenant admin panel
│   ├── api/[...path]/   catch-all that forwards to src/lib/backend
│   └── uploads/         serves agency images out of MongoDB
├── components/          UI (shadcn + app-specific)
├── lib/
│   ├── axios.ts         same-origin /api client
│   └── backend/         demo backend: router, models, handlers
├── routes/              typed API route helpers
├── services/            React Query hooks around routes/
├── store/               Zustand stores (auth, workspace, theme)
└── hooks/               custom hooks
```

See [`BACKEND.md`](./BACKEND.md) for more on the demo backend.

## Screenshots

_Add screenshots or a short Loom walkthrough here once the app is deployed._

## Credits

Built as part of my work at the company that owns the Trounce product. This
repository is a **frontend showcase** — the design, flows, and UI code reflect
what I shipped as a frontend developer on that team. The production backend is
proprietary; the thin backend in this repo exists only so the UI is
interactive for portfolio viewers.

## License

MIT for my own code in this portfolio build. See [`LICENSE`](./LICENSE).
