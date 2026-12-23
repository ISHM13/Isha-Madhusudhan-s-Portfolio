# docs/

Architecture notes and decision records.

## Folder Cleanup (one-time)

After the new `frontend/` directory was scaffolded, these old files at the
repo root became redundant. You can delete them once you've confirmed
`frontend/` works (`cd frontend && npm install && npm run dev`):

- `src/`                (old frontend root — now `frontend/src/`)
- `postcss.config.js`   (now `frontend/postcss.config.js`)
- `tailwind.config.js`  (now `frontend/tailwind.config.js`)
- `package-lock.json`   (root-level; not needed — `frontend/` has its own)
- `backend/test-db.js`  (dev scratch file; safe to delete)
- `backend/config/database.js.save` (old save file; safe to delete)

## Architecture Decisions

### Why `frontend/` + `backend/` instead of a flat root?
Keeps the two runtimes cleanly separated. `cd frontend && npm run dev` and
`cd backend && npm run dev` are unambiguous. Deployment is simpler too —
Vercel/Netlify auto-detects a `frontend/` subfolder for the React build.

### Why static `data/` files in the frontend?
Lets the site work without the backend running locally (great for rapid
UI iteration). Pages import from `data/` directly while building; they can
swap to `useFetch` once the backend is deployed.

### Resume strategy
The PDF lives at `frontend/public/resume/resume.pdf` and is served by Vite
as a static asset. Export from Overleaf → drop in that folder → redeploy.
No DB changes needed for a resume update.

### Case study base components
All case studies share four components: `CaseStudyLayout`, `CaseStudyHero`,
`CaseStudySection`, `CaseStudyGallery`. Adding a new project is copy-paste
from `_TEMPLATE.jsx` — no layout code to write.
