# SalaSchoolGist (`salaschoolgist.ng`)

Complete Nigerian education news platform built with Next.js, Tailwind CSS, JWT admin auth, Cloudinary uploads, and a local JSON data store (no MongoDB).

## Features

- Modern mobile-first responsive design
- Sticky header + dark/light mode
- Homepage with:
  - featured news slider
  - trending posts section
  - latest school updates
  - ad placement blocks
- Categories:
  - JAMB
  - WAEC
  - NECO
  - Post UTME
  - Scholarships
  - Universities
  - Polytechnics
  - NYSC
  - Admission Lists
- Search + pagination
- Full blog post detail pages
- WhatsApp sharing button
- Comment system
- Related posts
- Newsletter subscription
- Admin dashboard with:
  - JWT login
  - post creation/edit/delete
  - Cloudinary image upload
  - stats overview
- SEO optimization:
  - per-page metadata
  - Open Graph + Twitter cards
  - JSON-LD article schema
  - `sitemap.xml`
  - `robots.txt`
- Dummy articles and starter data included

## Tech Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- Node.js route handlers (backend API)
- File-based JSON datastore (`data/site-data.json`)
- JWT auth (`jsonwebtoken`)
- Password hashing (`bcryptjs`)
- Cloudinary image uploads

## Project Structure

```txt
src/
  app/
    api/
    admin/
    category/[slug]/
    post/[slug]/
    search/
  components/
    admin/
    home/
    post/
    shared/
  lib/
    auth.ts
    posts.ts
    store.ts
    constants.ts
  types/
data/
  site-data.json
public/
  sala-logo.png
scripts/
  seed.ts
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env file:

```bash
cp .env.example .env.local
```

3. Update values in `.env.local`:

- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- Cloudinary credentials

4. Seed starter data:

```bash
npm run seed
```

5. Start dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin Access

- URL: `/admin/login`
- Default (from env fallback):
  - Email: `admin@salaschoolgist.ng`
  - Password: `Admin@12345`

Change these in `.env.local` before production.

## API Endpoints

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/posts`
- `POST /api/posts` (admin)
- `GET /api/posts/:id` (admin)
- `PUT /api/posts/:id` (admin)
- `DELETE /api/posts/:id` (admin)
- `POST /api/comments`
- `GET /api/comments/:postId`
- `POST /api/newsletter`
- `POST /api/upload` (admin)
- `POST /api/seed` (requires `x-seed-token` header = `JWT_SECRET`)

## Deployment to Vercel

1. Push to GitHub.
2. Import repository in Vercel.
3. Set environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL=https://salaschoolgist.ng`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `ADMIN_NAME`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
4. Deploy.

### Important note for production storage

This template uses local JSON storage (`data/site-data.json`), which is fine for local/dev and simple self-hosting.  
On Vercel serverless, filesystem writes are not durable between deployments/executions.

For real production persistence on Vercel, switch `src/lib/store.ts` to a managed datastore such as:

- Vercel KV
- Supabase Postgres
- Neon Postgres
- PlanetScale

Everything else (UI/admin/API shape) is already structured to make that swap straightforward.

## GitHub Push

```bash
git init
git add .
git commit -m "feat: launch SalaSchoolGist education news platform"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
