# pages/case-studies/

Individual case study pages — one file per project.
Every file uses the shared base components from `src/components/case-study/`.

## How to Add a Case Study

1. Copy `_TEMPLATE.jsx` and rename it (e.g. `KarpStudy.jsx`).
2. Fill in the props and content blocks.
3. Add a route in `src/App.jsx`:
   ```jsx
   import KarpStudy from './pages/case-studies/KarpStudy.jsx';
   <Route path="/projects/karp" element={<KarpStudy />} />
   ```
4. Set `caseStudy: true` on the matching entry in `src/data/projects.js`.

## Image Storage
Put all case study images in `frontend/public/images/<project-slug>/`.
Reference them as `/images/karp/hero.png` (Vite serves `public/` at the root).
