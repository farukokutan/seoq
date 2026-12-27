# seoq Platform — Payload CMS 3 + Next.js (Coolify Ready)

Monochrome SaaS landing site, real multi-page Blog, **Payload CMS 3 `/admin` Panel**, feature toggles (**Newsletter ON/OFF**, **Waitlist ON/OFF**, **Announcement Bar**, **Navigation visibility**, **Hero copy**), and persistent **SQLite** email storage — all in **one single Docker container** on Coolify.

> **No payments:** All Pricing plans are preview-only and marked **Coming Soon** (editable inside `/admin`).

## Deploy to Coolify
1. Push `seoq-platform/` to a **GitHub / GitLab** repository.
2. In **Coolify**, click **New Resource → Application**:
   - **Build Pack:** `Dockerfile`
   - **Port:** `3000`
   - **Health Check Path:** `/api/health`
   - **Domain:** `https://seoq.net`
3. Add **Environment Variables**:
   - `PAYLOAD_SECRET` = strong random secret (`openssl rand -hex 32`)
   - `DATABASE_URI` = `file:/data/seoq.db`
   - `MEDIA_DIR` = `/data/media`
   - `NEXT_PUBLIC_SITE_URL` = `https://seoq.net`
   - `AUTO_SEED` = `true`
4. Add **Persistent Storage (Volume)** so your SQLite database, blog edits, uploaded images, and collected emails **never get wiped on redeploy**:
   - **Destination Path:** `/data`
5. Click **Deploy**.

## First Login to Admin Panel (`/admin`)
- Open `https://seoq.net/admin`
- On the first visit, Payload asks you to create your **Admin email & password** (only once!).
- On first boot, `src/seed.ts` automatically populates:
  - **12 Agents** (`/agents`)
  - **40 Integrations** (`/integrations` & home channel grid)
  - **3 Pricing Plans** (`/pricing` — all marked `Coming Soon`)
  - **6 Blog Posts** (`/blog` & `/blog/<slug>`)

## What You Can Edit in `/admin` (No Code Required)
- **Globals → Site Settings**
  - Turn **Newsletter Signup** ON/OFF across `/blog` and every article
  - Turn **Waitlist Signup** ON/OFF across Home & Header
  - Turn **Top Announcement Bar** ON/OFF + change text/link
  - Show/hide navigation items (`Agents`, `Integrations`, `Blog`, `Pricing`)
  - Edit Hero title, subtitle, Space Shuttle bubble text, footer copyright
- **Content → Posts:** Write, edit, draft/publish blog articles with the rich-text editor
- **Product → Agents / Integrations / Pricing Plans:** Add, edit, reorder, or hide items
- **Audience → Subscribers:** View, search, delete collected Waitlist & Newsletter emails
  - Download CSV anytime (while logged into `/admin`) at: `https://seoq.net/api/subscribers/export`
