# Frontend — React + Vite

This is the React application for Isha's portfolio. You build out the UI here.

## Stack
- **React 18** — component-based UI
- **Vite 5** — dev server + bundler
- **Tailwind CSS** — utility-first styling
- **React Router v6** — client-side routing
- **Lucide React** — icon library

## Running Locally
```bash
npm install
npm run dev      # starts at http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Folder Structure
```
src/
├── App.jsx              # Root component; sets up routes
├── main.jsx             # Entry point; mounts React into index.html
├── global.css           # Global Tailwind imports + base styles
│
├── components/          # Reusable pieces — READ components/README.md
│   ├── layout/          # Navbar, Footer (wrap every page)
│   ├── ui/              # Small atoms: Button, Tag, Card
│   └── case-study/      # Base template for all case study pages
│
├── pages/               # One file per route — READ pages/README.md
│   ├── HomePage.jsx
│   ├── AboutPage.jsx
│   ├── ProjectsPage.jsx
│   ├── ResumePage.jsx
│   └── case-studies/    # Individual case study pages (use CaseStudyLayout)
│
├── data/                # Static content — READ data/README.md
│   ├── projects.js      # Project metadata array
│   ├── experiences.js   # Work experience array
│   └── about.js         # About me copy + skills list
│
└── hooks/               # Custom React hooks
    └── useFetch.js      # Generic data-fetching hook (hits the backend API)
```

## Adding a New Page
1. Create `src/pages/YourPage.jsx`
2. Add a `<Route>` in `src/App.jsx`
3. Add a link in `src/components/layout/Navbar.jsx`

## Adding a New Case Study
1. Copy the template at `src/pages/case-studies/_TEMPLATE.jsx`
2. Rename it to match your project (e.g. `KarpStudy.jsx`)
3. Fill in the props — all structure comes from `src/components/case-study/`
4. Add the route in `src/App.jsx`

## Connecting to the Backend
The `useFetch` hook points to `http://localhost:3001/api` by default.
Set `VITE_API_URL` in a `.env` file at the root of `frontend/` to override:
```
VITE_API_URL=https://your-deployed-api.com/api
```
