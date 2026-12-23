# Backend — Node.js + Express API

REST API serving portfolio data from MySQL via Docker.

## Running Locally

### Option A — Docker (recommended, from repo root)
```bash
docker compose up
# API available at http://localhost:3001
```

### Option B — Without Docker
```bash
npm install
cp .env.example .env     # fill in DB credentials
npm run dev              # http://localhost:3001
```

## Folder Structure
```
backend/
├── server.js          # Entry point; mounts all routes
├── .env.example       # Copy to .env and fill in values
├── config/
│   └── database.js    # MySQL connection pool
├── routes/            # One file per resource — see routes/README.md
│   ├── projects.js
│   ├── experiences.js
│   ├── tools.js
│   └── resume.js
└── db/                # SQL schema + seed files
    ├── schema.sql
    └── seed.sql
```

## API Endpoints

| Method | Path                  | Description             |
|--------|-----------------------|-------------------------|
| GET    | /api/health           | Health check            |
| GET    | /api/projects         | All projects            |
| GET    | /api/projects/:id     | Single project          |
| GET    | /api/experiences      | All work experiences    |
| GET    | /api/tools            | Skills / tools list     |
| GET    | /api/resume           | Resume metadata         |
