# pages/

One file per route. These are the full-screen views wired up in `App.jsx`.

## Current Routes

| File                       | Route               | Description                             |
|----------------------------|---------------------|-----------------------------------------|
| `HomePage.jsx`             | `/`                 | Hero section + quick intro              |
| `AboutPage.jsx`            | `/about`            | Bio, skills, community involvement      |
| `ProjectsPage.jsx`         | `/projects`         | Grid of all projects with filter tags   |
| `ResumePage.jsx`           | `/resume`           | Embedded PDF viewer + download link     |
| `case-studies/`            | `/projects/:slug`   | Individual project deep-dives           |

## Rules
- Pages fetch their own data (via `useFetch` or directly from `src/data/`).
- Pages compose components — no raw HTML structure.
- Keep each page file under ~100 lines. If it grows, extract a component.
