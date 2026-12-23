# Isha Madhusudhan — Portfolio

A personal portfolio site built with **React + Vite** (frontend) and **Node.js + Express** (backend), backed by a **MySQL** database via Docker.

## Project Structure

```
Isha-Madhusudhan-s-Portfolio/
├── frontend/          # React + Vite app (you build this!)
│   └── src/
│       ├── components/        # Reusable UI components
│       │   ├── layout/        # Navbar, Footer
│       │   ├── ui/            # Atoms: Button, Tag, etc.
│       │   └── case-study/    # Base template for all case studies
│       ├── pages/             # Route-level page components
│       │   └── case-studies/  # Individual case study pages
│       ├── data/              # Static/seed content (edit here first)
│       └── hooks/             # Custom React hooks
│
├── backend/           # Node.js + Express REST API
│   ├── config/        # DB connection
│   ├── routes/        # API route handlers
│   └── db/            # SQL schema + seed files
│
├── docs/              # Architecture notes
├── docker-compose.yml # Spins up MySQL + backend together
└── README.md          # You are here
```

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

### Backend + Database
```bash
# From root — starts MySQL + Express API
docker compose up

# Or run backend alone (needs a running MySQL instance)
cd backend
npm install
npm run dev        # http://localhost:3001
```

## Tech Stack
| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite 5, Tailwind CSS    |
| Backend   | Node.js, Express 4                |
| Database  | MySQL 8 (Docker)                  |
| Routing   | React Router v6                   |

## Environment Variables
Copy `backend/.env.example` to `backend/.env` and fill in your values.

## Deployment
- Frontend: deploy `frontend/` to Vercel or Netlify (`npm run build` → `dist/`)
- Backend: deploy to Railway, Render, or any Node host
