# Project Index

A two-part site for showing off your work:

- **Public page (`/`)** — a browsable catalog of your projects. Each card shows a cover
  image, title, description, tech-stack tags, and links straight to the live project.
- **Admin panel (`/admin`)** — password-protected. Add, edit, or delete project entries,
  including uploading a cover image (stored on Cloudinary).

Built with Next.js 15 (App Router, TypeScript), Tailwind CSS, MongoDB Atlas, and
Cloudinary — the same stack you've been using for your other projects.

## 1. Install dependencies

```powershell
npm install
```

## 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```powershell
copy .env.example .env.local
```

| Variable | Where to get it |
|---|---|
| `MONGODB_URI` | MongoDB Atlas → Connect → Drivers → connection string |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary dashboard, top-left |
| `CLOUDINARY_API_KEY` | Cloudinary dashboard → Settings → Access Keys |
| `CLOUDINARY_API_SECRET` | Same as above — keep this secret, never expose to the client |
| `ADMIN_PASSWORD` | Pick a strong password — this is what logs you into `/admin` |
| `AUTH_SECRET` | Generate with `openssl rand -base64 32` (or any random 32+ character string) |

## 3. Run locally

```powershell
npm run dev
```

- Public catalog: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin`

## 4. Deploy to Vercel

1. Push this project to a new GitHub repo.
2. Import it in Vercel.
3. Add the same environment variables from `.env.local` in the Vercel project settings
   (Settings → Environment Variables).
4. Deploy. Your admin panel will live at `your-domain.vercel.app/admin`.

## How the admin auth works

There's no user database — just one password (`ADMIN_PASSWORD`) since this is a
single-admin tool. On successful login, the server signs a JWT and sets it as an
`httpOnly` cookie. `middleware.ts` checks that cookie before allowing access to
`/admin/dashboard` or any project-modifying API call (`POST`/`PUT`/`DELETE` on
`/api/projects`, and all of `/api/upload`). The public `GET /api/projects` and the
homepage stay open to everyone.

## How image uploads work

The admin form sends the selected file to `/api/upload`, a server route that streams it
to Cloudinary using your API secret — the secret never touches the browser. Cloudinary
returns a `secure_url` and `public_id`; both get saved on the project so that deleting a
project also cleans up its image from Cloudinary.

## Project structure

```
app/
  page.tsx                 → public catalog (server component, reads DB directly)
  admin/page.tsx            → admin login
  admin/dashboard/page.tsx  → admin CRUD dashboard
  api/
    auth/login, logout, me  → session cookie handling
    projects/                → GET (public), POST (admin)
    projects/[id]/           → GET, PUT, DELETE (admin for mutations)
    upload/                  → Cloudinary upload (admin only)
components/
  ProjectCard.tsx      → catalog card shown to viewers
  GalleryGrid.tsx       → grid + tag filter (client component)
  ProjectForm.tsx        → shared add/edit form
  TagBadge.tsx            → tech-stack tag chip
models/Project.ts    → Mongoose schema
lib/
  mongodb.ts    → cached DB connection
  auth.ts       → JWT sign/verify (jose, edge-compatible for middleware)
  cloudinary.ts → Cloudinary SDK config
middleware.ts   → route protection
```

## Extending it later

- Swap the single-password admin auth for NextAuth if you ever want multiple admins.
- Add a "draft" vs "published" status if you want to stage projects before they go live.
- Add reordering (drag-and-drop) if the featured/date sort isn't enough control.
