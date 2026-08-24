# Al-Tasmim Engineering — Website + Admin CMS

Next.js + Tailwind CSS + Supabase site for Al-Tasmim Engineering (marble & tile
installation). Includes a password-protected `/admin` panel to manage
Services, Projects, Materials, Site Settings (phone/WhatsApp/address/hours),
and incoming Quotation Requests — no code changes needed for day-to-day updates.

## 1. Local setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` with your Supabase project URL and anon key (step 2).

```bash
npm run dev
```

Open http://localhost:3000

## 2. Create your Supabase project

1. Go to https://supabase.com → New project.
2. Once created, go to **Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Go to **SQL Editor → New query**, paste the entire contents of
   `supabase/schema.sql`, and click **Run**. This creates all tables,
   security rules, and seeds your 9 starter services.
4. Create your admin login: **Authentication → Users → Add user** — set an
   email and password. This is what you log into `/admin` with (there is no
   public sign-up form, by design).

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/al-tasmim-website.git
git push -u origin main
```

## 4. Deploy on Vercel

1. Go to https://vercel.com → **Add New Project** → import your GitHub repo.
2. In **Environment Variables**, add the same two Supabase variables from
   `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
   You can also set `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_BUSINESS_WHATSAPP`,
   `NEXT_PUBLIC_BUSINESS_ADDRESS` here as fallback values, though once you save
   Site Settings in `/admin` those take priority.
3. Click **Deploy**. Every future `git push` to `main` auto-deploys.

## 5. Add your custom domain

In your Vercel project → **Settings → Domains** → add your domain → follow
the DNS instructions shown (usually one `A` record or `CNAME` at your
domain registrar). HTTPS is issued automatically.

## 6. Using the admin panel

Visit `yourdomain.com/admin`, log in with the user you created in step 2.4.
From the dashboard you can:

- **Quotation Requests** — see every form submission from the Contact page,
  mark as Contacted/Closed, or delete.
- **Services** — add/edit/remove the service cards shown on Home & Services pages.
- **Projects** — add/edit/remove portfolio projects (paste an image URL —
  upload photos to Supabase Storage or any image host first, then paste the link).
- **Materials** — add/edit/remove the marble/tile/stone materials listed.
- **Site Settings** — update phone, WhatsApp number, address, and working
  hours shown across the whole site instantly, no redeploy needed.

## Project structure

```
app/                  Pages (App Router) — one folder per route
  admin/               Login + protected dashboard (CMS)
  contact/             Contact page + quotation form
  calculator/          Rough cost estimate tool
components/            Shared UI (Navbar, Footer, cards, ...)
components/admin/      CRUD managers used inside the dashboard
lib/                   Supabase client, shared types, data-fetch helpers
supabase/schema.sql    Run once in Supabase SQL Editor to set everything up
```

## Notes

- The **Calculator** page uses simple estimate rates hard-coded in
  `app/calculator/CalculatorClient.tsx` — edit the `SERVICE_RATES` object
  there to match your real pricing.
- All public tables are readable by anyone (needed for the site to display
  content) but only your logged-in admin account can add/edit/delete —
  enforced by Supabase Row Level Security policies in `schema.sql`.
- The floating WhatsApp button and footer automatically use whatever number
  is saved in Site Settings.
